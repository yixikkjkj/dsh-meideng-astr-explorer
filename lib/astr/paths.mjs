/**
 * 路径解析：把「从根开始的路径」翻译成稳定的脚本 id。
 *
 * 为什么需要它：astr 的接口全部以 `_id` 为键，但模型天然想用
 * `临时代码/王毅钧Temp123/foo` 这种方式说话。这里负责把后者解析成前者。
 *
 * 关键约束（来自 astr 的实际行为）：**同一目录下允许重名**。
 * 所以解析遇到多个同名候选时绝不猜测，一律抛 `AMBIGUOUS_PATH` 并列出候选 id。
 *
 * @module astr/paths
 */

import { AstrError } from './errors.mjs'

/** astr 的 id 形如 24 位十六进制（MongoDB ObjectId）。 */
const ID_PATTERN = /^[0-9a-f]{24}$/i

/**
 * 判断一个字符串是否像 astr 的 id。
 * @param {string} value
 * @returns {boolean}
 */
export function looksLikeId(value) {
  return ID_PATTERN.test(value)
}

/**
 * 把路径切成非空片段，容忍 `/a/b`、`a/b`、`a//b/` 等写法。
 * @param {string} path
 * @returns {string[]}
 */
export function splitPath(path) {
  return String(path)
    .split('/')
    .map((part) => part.trim())
    .filter((part) => part !== '' && part !== '.')
}

/**
 * 把脚本完整路径拼成可读文本。
 * @param {Array<{ name: string }>} ancestors - 从根到父目录的分组链。
 * @param {string} name - 叶子名称。
 * @returns {string}
 */
export function joinPath(ancestors, name) {
  return `/${[...ancestors.map((ancestor) => ancestor.name), name].join('/')}`
}

/**
 * 目录项的标准形状，供工具结果直接使用。
 * @typedef {object} Entry
 * @property {string} id - 稳定主键。
 * @property {string} name - 显示名。
 * @property {'group'|'task'|'hook'|'comment'} type - 条目类型。
 * @property {string} path - 从根开始的完整路径。
 */

/**
 * 在目录列表里按名字找唯一匹配。
 *
 * @param {Array<{ _id?: unknown, name?: unknown, type?: unknown }>} entries - 同一层的条目。
 * @param {string} name - 目标名字（精确匹配）。
 * @param {string} path - 当前正在解析的完整路径（仅用于报错）。
 * @returns {{ _id: string, name: string, type: string }} 唯一命中的条目。
 * @throws {AstrError} 找不到抛 NOT_FOUND，重名抛 AMBIGUOUS_PATH。
 */
export function pickUnique(entries, name, path) {
  const hits = entries.filter((entry) => entry?.name === name)
  if (hits.length === 0) {
    const available = entries
      .map((entry) => entry?.name)
      .filter((candidate) => typeof candidate === 'string')
      .slice(0, 50)
    throw new AstrError('NOT_FOUND', `路径不存在: ${path}`, {
      details: { missing: name, parentCandidates: available },
    })
  }
  if (hits.length > 1) {
    throw new AstrError('AMBIGUOUS_PATH', `路径重名，无法确定指向哪个脚本: ${path}`, {
      details: {
        name,
        candidates: hits.map((hit) => ({ id: hit?._id, type: hit?._type ?? hit?.type })),
      },
      hint: 'astr 允许同目录重名；请改用候选 id 调用。',
    })
  }
  const hit = hits[0]
  if (typeof hit?._id !== 'string') {
    throw new AstrError('UPSTREAM_ERROR', `服务端返回的条目缺少 _id: ${path}`, {
      details: { entry: { name: hit?.name } },
    })
  }
  return /** @type {{ _id: string, name: string, type: string }} */ (hit)
}