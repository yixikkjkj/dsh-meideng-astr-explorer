/**
 * Meideng Astr Explorer — generated DSH Client bundle.
 * Source: src/client/entry.js
 * Rebuild: npm run build
 * Bundled third-party licenses: THIRD_PARTY_NOTICES/.
 */
window.__ModuleLoader__.load({
  id: '@yixikkjkj/dsh-meideng-astr-explorer',
  factory(require) {
var __astrExplorerBundle=(()=>{var Gi=Object.create;var jn=Object.defineProperty;var qi=Object.getOwnPropertyDescriptor;var Zi=Object.getOwnPropertyNames;var Vi=Object.getPrototypeOf,Xi=Object.prototype.hasOwnProperty;var Yi=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},Ki=(t,n)=>{for(var e in n)jn(t,e,{get:n[e],enumerable:!0})},is=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of Zi(n))!Xi.call(t,s)&&s!==e&&jn(t,s,{get:()=>n[s],enumerable:!(r=qi(n,s))||r.enumerable});return t};var Qi=(t,n,e)=>(e=t!=null?Gi(Vi(t)):{},is(n||!t||!t.__esModule?jn(e,"default",{value:t,enumerable:!0}):e,t)),Ji=t=>is(jn({},"__esModule",{value:!0}),t);var yi=Yi((xc,ki)=>{var nr=class{constructor(n){n.data===void 0&&(n.data={}),this.data=n.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function li(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function $t(t,...n){let e=Object.create(null);for(let r in t)e[r]=t[r];return n.forEach(function(r){for(let s in r)e[s]=r[s]}),e}function ci(t){if(t===null||typeof t!="object"||Object.isFrozen(t))return t;Object.freeze(t);for(let n of Object.getOwnPropertyNames(t))ci(t[n]);return t}var cl="</span>",ni=t=>!!t.scope,ul=(t,{prefix:n})=>{if(t.startsWith("language:"))return t.replace("language:","language-");if(t.includes(".")){let e=t.split(".");return[`${n}${e.shift()}`,...e.map((r,s)=>`${r}${"_".repeat(s+1)}`)].join(" ")}return`${n}${t}`},jr=class{constructor(n,e){this.buffer="",this.classPrefix=e.classPrefix,n.walk(this)}addText(n){this.buffer+=li(n)}openNode(n){if(!ni(n))return;let e=ul(n.scope,{prefix:this.classPrefix});this.span(e)}closeNode(n){ni(n)&&(this.buffer+=cl)}value(){return this.buffer}span(n){this.buffer+=`<span class="${n}">`}},ri=(t={})=>{let n={children:[]};return Object.assign(n,t),n},Wr=class t{constructor(){this.rootNode=ri(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(n){this.top.children.push(n)}openNode(n){let e=ri({scope:n});this.add(e),this.stack.push(e)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(n){return this.constructor._walk(n,this.rootNode)}static _walk(n,e){return typeof e=="string"?n.addText(e):e.children&&(n.openNode(e),e.children.forEach(r=>this._walk(n,r)),n.closeNode(e)),n}static _collapse(n){typeof n!="string"&&n.children&&(n.children.every(e=>typeof e=="string")?n.children=[n.children.join("")]:n.children.forEach(e=>{t._collapse(e)}))}},Gr=class extends Wr{constructor(n){super(),this.options=n}addText(n){n!==""&&this.add(n)}startScope(n){this.openNode(n)}endScope(){this.closeNode()}__addSublanguage(n,e){let r=n.root;e&&(r.scope=`language:${e}`),this.add(r)}toHTML(){return new jr(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function Cn(t){return t?typeof t=="string"?t:t.source:null}function ui(t){return nn("(?=",t,")")}function pl(t){return nn("(?:",t,")*")}function dl(t){return nn("(?:",t,")?")}function nn(...t){return t.map(e=>Cn(e)).join("")}function hl(t){let n=t[t.length-1];return typeof n=="object"&&n.constructor===Object?(t.splice(t.length-1,1),n):{}}function sr(...t){return"("+(hl(t).capture?"":"?:")+t.map(r=>Cn(r)).join("|")+")"}function pi(t){return new RegExp(t.toString()+"|").exec("").length-1}function fl(t,n){let e=t&&t.exec(n);return e&&e.index===0}var gl=new RegExp(sr(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function Zr(t,{joinWith:n}){let e=0;return t.map(r=>{e+=1;let s=e,o=Cn(r),a="";for(;o.length>0;){let l=gl.exec(o);if(!l){a+=o;break}a+=o.substring(0,l.index),o=o.substring(l.index+l[0].length),l[0][0]==="\\"&&l[1]?a+="\\"+String(Number(l[1])+s):(a+=l[0],(l[0]==="("||/^\(\?[<']/.test(l[0]))&&e++)}return a}).map(r=>`(${r})`).join(n)}var ml=/\b\B/,di="[a-zA-Z]\\w*",Vr="[a-zA-Z_]\\w*",hi="\\b\\d+(\\.\\d+)?",fi="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",gi="\\b(0b[01]+)",bl="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",xl=(t={})=>{let n=/^#![ ]*\//;return t.binary&&(t.begin=nn(n,/.*\b/,t.binary,/\b.*/)),$t({scope:"meta",begin:n,end:/$/,relevance:0,"on:begin":(e,r)=>{e.index!==0&&r.ignoreMatch()}},t)},In={begin:"\\\\[\\s\\S]",relevance:0},wl={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[In]},kl={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[In]},yl={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},ir=function(t,n,e={}){let r=$t({scope:"comment",begin:t,end:n,contains:[]},e);r.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let s=sr("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:nn(/[ ]+/,"(",s,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),r},Sl=ir("//","$"),_l=ir("/\\*","\\*/"),Al=ir("#","$"),vl={scope:"number",begin:hi,relevance:0},El={scope:"number",begin:fi,relevance:0},Tl={scope:"number",begin:gi,relevance:0},Rl={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[In,{begin:/\[/,end:/\]/,relevance:0,contains:[In]}]},Nl={scope:"title",begin:di,relevance:0},Ol={scope:"title",begin:Vr,relevance:0},Ml={begin:"\\.\\s*"+Vr,relevance:0},Cl=function(t){return Object.assign(t,{"on:begin":(n,e)=>{e.data._beginMatch=n[1]},"on:end":(n,e)=>{e.data._beginMatch!==n[1]&&e.ignoreMatch()}})},tr=Object.freeze({__proto__:null,APOS_STRING_MODE:wl,BACKSLASH_ESCAPE:In,BINARY_NUMBER_MODE:Tl,BINARY_NUMBER_RE:gi,COMMENT:ir,C_BLOCK_COMMENT_MODE:_l,C_LINE_COMMENT_MODE:Sl,C_NUMBER_MODE:El,C_NUMBER_RE:fi,END_SAME_AS_BEGIN:Cl,HASH_COMMENT_MODE:Al,IDENT_RE:di,MATCH_NOTHING_RE:ml,METHOD_GUARD:Ml,NUMBER_MODE:vl,NUMBER_RE:hi,PHRASAL_WORDS_MODE:yl,QUOTE_STRING_MODE:kl,REGEXP_MODE:Rl,RE_STARTERS_RE:bl,SHEBANG:xl,TITLE_MODE:Nl,UNDERSCORE_IDENT_RE:Vr,UNDERSCORE_TITLE_MODE:Ol});function Il(t,n){t.input[t.index-1]==="."&&n.ignoreMatch()}function Ll(t,n){t.className!==void 0&&(t.scope=t.className,delete t.className)}function Dl(t,n){n&&t.beginKeywords&&(t.begin="\\b("+t.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",t.__beforeBegin=Il,t.keywords=t.keywords||t.beginKeywords,delete t.beginKeywords,t.relevance===void 0&&(t.relevance=0))}function Pl(t,n){Array.isArray(t.illegal)&&(t.illegal=sr(...t.illegal))}function zl(t,n){if(t.match){if(t.begin||t.end)throw new Error("begin & end are not supported with match");t.begin=t.match,delete t.match}}function $l(t,n){t.relevance===void 0&&(t.relevance=1)}var Bl=(t,n)=>{if(!t.beforeMatch)return;if(t.starts)throw new Error("beforeMatch cannot be used with starts");let e=Object.assign({},t);Object.keys(t).forEach(r=>{delete t[r]}),t.keywords=e.keywords,t.begin=nn(e.beforeMatch,ui(e.begin)),t.starts={relevance:0,contains:[Object.assign(e,{endsParent:!0})]},t.relevance=0,delete e.beforeMatch},Ul=["of","and","for","in","not","or","if","then","parent","list","value"],Hl="keyword";function mi(t,n,e=Hl){let r=Object.create(null);return typeof t=="string"?s(e,t.split(" ")):Array.isArray(t)?s(e,t):Object.keys(t).forEach(function(o){Object.assign(r,mi(t[o],n,o))}),r;function s(o,a){n&&(a=a.map(l=>l.toLowerCase())),a.forEach(function(l){let c=l.split("|");r[c[0]]=[o,Fl(c[0],c[1])]})}}function Fl(t,n){return n?Number(n):jl(t)?0:1}function jl(t){return Ul.includes(t.toLowerCase())}var si={},tn=t=>{console.error(t)},ii=(t,...n)=>{console.log(`WARN: ${t}`,...n)},wn=(t,n)=>{si[`${t}/${n}`]||(console.log(`Deprecated as of ${t}. ${n}`),si[`${t}/${n}`]=!0)},rr=new Error;function bi(t,n,{key:e}){let r=0,s=t[e],o={},a={};for(let l=1;l<=n.length;l++)a[l+r]=s[l],o[l+r]=!0,r+=pi(n[l-1]);t[e]=a,t[e]._emit=o,t[e]._multi=!0}function Wl(t){if(Array.isArray(t.begin)){if(t.skip||t.excludeBegin||t.returnBegin)throw tn("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),rr;if(typeof t.beginScope!="object"||t.beginScope===null)throw tn("beginScope must be object"),rr;bi(t,t.begin,{key:"beginScope"}),t.begin=Zr(t.begin,{joinWith:""})}}function Gl(t){if(Array.isArray(t.end)){if(t.skip||t.excludeEnd||t.returnEnd)throw tn("skip, excludeEnd, returnEnd not compatible with endScope: {}"),rr;if(typeof t.endScope!="object"||t.endScope===null)throw tn("endScope must be object"),rr;bi(t,t.end,{key:"endScope"}),t.end=Zr(t.end,{joinWith:""})}}function ql(t){t.scope&&typeof t.scope=="object"&&t.scope!==null&&(t.beginScope=t.scope,delete t.scope)}function Zl(t){ql(t),typeof t.beginScope=="string"&&(t.beginScope={_wrap:t.beginScope}),typeof t.endScope=="string"&&(t.endScope={_wrap:t.endScope}),Wl(t),Gl(t)}function Vl(t){function n(a,l){return new RegExp(Cn(a),"m"+(t.case_insensitive?"i":"")+(t.unicodeRegex?"u":"")+(l?"g":""))}class e{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(l,c){c.position=this.position++,this.matchIndexes[this.matchAt]=c,this.regexes.push([c,l]),this.matchAt+=pi(l)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let l=this.regexes.map(c=>c[1]);this.matcherRe=n(Zr(l,{joinWith:"|"}),!0),this.lastIndex=0}exec(l){this.matcherRe.lastIndex=this.lastIndex;let c=this.matcherRe.exec(l);if(!c)return null;let b=c.findIndex((g,T)=>T>0&&g!==void 0),d=this.matchIndexes[b];return c.splice(0,b),Object.assign(c,d)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(l){if(this.multiRegexes[l])return this.multiRegexes[l];let c=new e;return this.rules.slice(l).forEach(([b,d])=>c.addRule(b,d)),c.compile(),this.multiRegexes[l]=c,c}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(l,c){this.rules.push([l,c]),c.type==="begin"&&this.count++}exec(l){let c=this.getMatcher(this.regexIndex);c.lastIndex=this.lastIndex;let b=c.exec(l);if(this.resumingScanAtSamePosition()&&!(b&&b.index===this.lastIndex)){let d=this.getMatcher(0);d.lastIndex=this.lastIndex+1,b=d.exec(l)}return b&&(this.regexIndex+=b.position+1,this.regexIndex===this.count&&this.considerAll()),b}}function s(a){let l=new r;return a.contains.forEach(c=>l.addRule(c.begin,{rule:c,type:"begin"})),a.terminatorEnd&&l.addRule(a.terminatorEnd,{type:"end"}),a.illegal&&l.addRule(a.illegal,{type:"illegal"}),l}function o(a,l){let c=a;if(a.isCompiled)return c;[Ll,zl,Zl,Bl].forEach(d=>d(a,l)),t.compilerExtensions.forEach(d=>d(a,l)),a.__beforeBegin=null,[Dl,Pl,$l].forEach(d=>d(a,l)),a.isCompiled=!0;let b=null;return typeof a.keywords=="object"&&a.keywords.$pattern&&(a.keywords=Object.assign({},a.keywords),b=a.keywords.$pattern,delete a.keywords.$pattern),b=b||/\w+/,a.keywords&&(a.keywords=mi(a.keywords,t.case_insensitive)),c.keywordPatternRe=n(b,!0),l&&(a.begin||(a.begin=/\B|\b/),c.beginRe=n(c.begin),!a.end&&!a.endsWithParent&&(a.end=/\B|\b/),a.end&&(c.endRe=n(c.end)),c.terminatorEnd=Cn(c.end)||"",a.endsWithParent&&l.terminatorEnd&&(c.terminatorEnd+=(a.end?"|":"")+l.terminatorEnd)),a.illegal&&(c.illegalRe=n(a.illegal)),a.contains||(a.contains=[]),a.contains=[].concat(...a.contains.map(function(d){return Xl(d==="self"?a:d)})),a.contains.forEach(function(d){o(d,c)}),a.starts&&o(a.starts,l),c.matcher=s(c),c}if(t.compilerExtensions||(t.compilerExtensions=[]),t.contains&&t.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return t.classNameAliases=$t(t.classNameAliases||{}),o(t)}function xi(t){return t?t.endsWithParent||xi(t.starts):!1}function Xl(t){return t.variants&&!t.cachedVariants&&(t.cachedVariants=t.variants.map(function(n){return $t(t,{variants:null},n)})),t.cachedVariants?t.cachedVariants:xi(t)?$t(t,{starts:t.starts?$t(t.starts):null}):Object.isFrozen(t)?$t(t):t}var Yl="11.13.0",qr=class extends Error{constructor(n,e){super(n),this.name="HTMLInjectionError",this.html=e}},Fr=li,ai=$t,oi=Symbol("nomatch"),Kl=7,wi=function(t){let n=Object.create(null),e=Object.create(null),r=[],s=!0,o="Could not find the language '{}', did you forget to load/include a language module?",a={disableAutodetect:!0,name:"Plain text",contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:Gr};function c(m){return l.noHighlightRe.test(m)}function b(m){let E=m.className+" ";E+=m.parentNode?m.parentNode.className:"";let O=l.languageDetectRe.exec(E);if(O){let L=re(O[1]);return L||(ii(o.replace("{}",O[1])),ii("Falling back to no-highlight mode for this block.",m)),L?O[1]:"no-highlight"}return E.split(/\s+/).find(L=>c(L)||re(L))}function d(m,E,O){let L="",X="";typeof E=="object"?(L=m,O=E.ignoreIllegals,X=E.language):(wn("10.7.0","highlight(lang, code, ...args) has been deprecated."),wn("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),X=m,L=E),O===void 0&&(O=!0);let ue={code:L,language:X};ie("before:highlight",ue);let Me=ue.result?ue.result:g(ue.language,ue.code,O);return Me.code=ue.code,ie("after:highlight",Me),Me}function g(m,E,O,L){let X=Object.create(null);function ue(v,D){return v.keywords[D]}function Me(){if(!K.keywords){V.addText(de);return}let v=0;K.keywordPatternRe.lastIndex=0;let D=K.keywordPatternRe.exec(de),u="";for(;D;){u+=de.substring(v,D.index);let h=Je.case_insensitive?D[0].toLowerCase():D[0],I=ue(K,h);if(I){let[y,te]=I;if(V.addText(u),u="",X[h]=(X[h]||0)+1,X[h]<=Kl&&(he+=te),y.startsWith("_"))u+=D[0];else{let q=Je.classNameAliases[y]||y;M(D[0],q)}}else u+=D[0];v=K.keywordPatternRe.lastIndex,D=K.keywordPatternRe.exec(de)}u+=de.substring(v),V.addText(u)}function se(){if(de==="")return;let v=null;if(typeof K.subLanguage=="string"){if(!n[K.subLanguage]){V.addText(de);return}v=g(K.subLanguage,de,!0,Ut[K.subLanguage]),Ut[K.subLanguage]=v._top}else v=A(de,K.subLanguage.length?K.subLanguage:null);K.relevance>0&&(he+=v.relevance),V.__addSublanguage(v._emitter,v.language)}function _(){K.subLanguage!=null?se():Me(),de=""}function M(v,D){v!==""&&(V.startScope(D),V.addText(v),V.endScope())}function W(v,D){let u=1,h=D.length-1;for(;u<=h;){if(!v._emit[u]){u++;continue}let I=Je.classNameAliases[v[u]]||v[u],y=D[u];I?M(y,I):(de=y,Me(),de=""),u++}}function F(v,D){return v.scope&&typeof v.scope=="string"&&V.openNode(Je.classNameAliases[v.scope]||v.scope),v.beginScope&&(v.beginScope._wrap?(M(de,Je.classNameAliases[v.beginScope._wrap]||v.beginScope._wrap),de=""):v.beginScope._multi&&(W(v.beginScope,D),de="")),Be.push(v),K=v,K}function be(v,D,u){let h=Be[v],I=fl(h.endRe,u);if(I){if(h["on:end"]){let y=new nr(h);h["on:end"](D,y),y.isMatchIgnored&&(I=!1)}if(I){for(;Be[v].endsParent&&v>0;)v--;return v}}return h.endsWithParent&&v>0?be(v-1,D,u):null}function Re(v){return K.matcher.regexIndex===0?(de+=v[0],1):(it=!0,0)}function He(v){let D=v[0],u=v.rule,h=new nr(u),I=[u.__beforeBegin,u["on:begin"]];for(let y of I)if(y&&(y(v,h),h.isMatchIgnored))return Re(D);return u.skip?de+=D:(u.excludeBegin&&(de+=D),_(),!u.returnBegin&&!u.excludeBegin&&(de=D)),F(u,v),u.returnBegin?0:D.length}function pe(v){let D=v[0],u=E.substring(v.index),h=be(Be.length-1,v,u);if(h===null)return oi;let I=Be[h],y=K;for(K.endScope&&K.endScope._wrap?(_(),M(D,K.endScope._wrap)):K.endScope&&K.endScope._multi?(_(),W(K.endScope,v)):y.skip?de+=D:(y.returnEnd||y.excludeEnd||(de+=D),_(),y.excludeEnd&&(de=D));Be.length>h;)K.scope&&V.closeNode(),!K.skip&&!K.subLanguage&&(he+=K.relevance),Be.pop(),K=Be[Be.length-1];return I.starts&&F(I.starts,v),y.returnEnd?0:D.length}function yt(){for(let v=1;v<Be.length;v++){let D=Be[v].scope;D&&V.openNode(D)}}let Ve={};function Nt(v,D){let u=D&&D[0];if(de+=v,u==null)return _(),0;if(Ve.type==="begin"&&D.type==="end"&&Ve.index===D.index&&u===""){if(de+=E.slice(D.index,D.index+1),!s){let h=new Error(`0 width match regex (${m})`);throw h.languageName=m,h.badRule=Ve.rule,h}return 1}if(Ve=D,D.type==="begin")return He(D);if(D.type==="illegal"&&!O){let h=new Error('Illegal lexeme "'+u+'" for mode "'+(K.scope||"<unnamed>")+'"');throw h.mode=K,h}else if(D.type==="end"){let h=pe(D);if(h!==oi)return h}if(D.type==="illegal"&&u==="")return D.index===E.length||(de+=`
`),1;if(Ge>1e5&&Ge>D.index*3)throw new Error("potential infinite loop, way more iterations than matches");return de+=u,u.length}let Je=re(m);if(!Je)throw tn(o.replace("{}",m)),new Error('Unknown language: "'+m+'"');let rn=Vl(Je),Bt="",Be=L?L.slice():[rn],K=Be[Be.length-1],Ut={},V=new l.__emitter(l);yt();let de="",he=0,tt=0,Ge=0,it=!1;try{if(Je.__emitTokens)Je.__emitTokens(E,V);else{for(K.matcher.considerAll();;){Ge++,it?it=!1:K.matcher.considerAll(),K.matcher.lastIndex=tt;let v=K.matcher.exec(E);if(!v)break;let D=E.substring(tt,v.index),u=Nt(D,v);tt=v.index+u}Nt(E.substring(tt))}return V.finalize(),Bt=V.toHTML(),{language:m,value:Bt,relevance:he,illegal:!1,_emitter:V,_top:Be}}catch(v){if(v.message&&v.message.includes("Illegal"))return{language:m,value:Fr(E),illegal:!0,relevance:0,_illegalBy:{message:v.message,index:tt,context:E.slice(tt-100,tt+100),mode:v.mode,resultSoFar:Bt},_emitter:V};if(s)return{language:m,value:Fr(E),illegal:!1,relevance:0,errorRaised:v,_emitter:V,_top:Be};throw v}}function T(m){let E={value:Fr(m),illegal:!1,relevance:0,_top:[a],_emitter:new l.__emitter(l)};return E._emitter.addText(m),E}function A(m,E){E=E||l.languages||Object.keys(n);let O=T(m),L=E.filter(re).filter(Oe).map(_=>g(_,m,!1));L.unshift(O);let X=L.sort((_,M)=>{if(_.relevance!==M.relevance)return M.relevance-_.relevance;if(_.language&&M.language){if(re(_.language).supersetOf===M.language)return 1;if(re(M.language).supersetOf===_.language)return-1}return 0}),[ue,Me]=X,se=ue;return se.secondBest=Me,se}function N(m,E,O){let L=E&&e[E]||O;m.classList.add("hljs"),m.classList.add(`language-${L}`)}function j(m){let E=null,O=b(m);if(c(O))return;if(ie("before:highlightElement",{el:m,language:O}),m.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",m);return}if(m.children.length>0&&(l.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(m)),l.throwUnescapedHTML))throw new qr("One of your code blocks includes unescaped HTML.",m.innerHTML);E=m;let L=E.textContent,X=O?d(L,{language:O,ignoreIllegals:!0}):A(L);m.innerHTML=X.value,m.dataset.highlighted="yes",N(m,O,X.language),m.result={language:X.language,re:X.relevance,relevance:X.relevance},X.secondBest&&(m.secondBest={language:X.secondBest.language,relevance:X.secondBest.relevance}),ie("after:highlightElement",{el:m,result:X,text:L})}function P(m){l=ai(l,m)}let k=()=>{H(),wn("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function R(){H(),wn("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let B=!1;function H(m){let E=m&&m.root||document;function O(){H(m)}if(E===document&&document.readyState==="loading"){B||window.addEventListener("DOMContentLoaded",O,!1),B=!0;return}E.querySelectorAll(l.cssSelector).forEach(j)}function ce(m,E){let O=null;try{O=E(t)}catch(L){if(tn("Language definition for '{}' could not be registered.".replace("{}",m)),s)tn(L);else throw L;O=a}O.name||(O.name=m),n[m]=O,O.rawDefinition=E.bind(null,t),O.aliases&&Ae(O.aliases,{languageName:m})}function _e(m){delete n[m];for(let E of Object.keys(e))e[E]===m&&delete e[E]}function ee(){return Object.keys(n)}function re(m){return m=(m||"").toLowerCase(),n[m]||n[e[m]]}function Ae(m,{languageName:E}){typeof m=="string"&&(m=[m]),m.forEach(O=>{e[O.toLowerCase()]=E})}function Oe(m){let E=re(m);return E&&!E.disableAutodetect}function We(m){m["before:highlightBlock"]&&!m["before:highlightElement"]&&(m["before:highlightElement"]=E=>{m["before:highlightBlock"](Object.assign({block:E.el},E))}),m["after:highlightBlock"]&&!m["after:highlightElement"]&&(m["after:highlightElement"]=E=>{m["after:highlightBlock"](Object.assign({block:E.el},E))})}function ke(m){We(m),r.push(m)}function Pe(m){let E=r.indexOf(m);E!==-1&&r.splice(E,1)}function ie(m,E){let O=m;r.forEach(function(L){L[O]&&L[O](E)})}function ye(m){return wn("10.7.0","highlightBlock will be removed entirely in v12.0"),wn("10.7.0","Please use highlightElement now."),j(m)}Object.assign(t,{highlight:d,highlightAuto:A,highlightAll:H,highlightElement:j,highlightBlock:ye,configure:P,initHighlighting:k,initHighlightingOnLoad:R,registerLanguage:ce,unregisterLanguage:_e,listLanguages:ee,getLanguage:re,registerAliases:Ae,autoDetection:Oe,inherit:ai,addPlugin:ke,removePlugin:Pe}),t.debugMode=function(){s=!1},t.safeMode=function(){s=!0},t.versionString=Yl,t.regex={concat:nn,lookahead:ui,either:sr,optional:dl,anyNumberOfTimes:pl};for(let m in tr)typeof tr[m]=="object"&&ci(tr[m]);return Object.assign(t,tr),t},kn=wi({});kn.newInstance=()=>wi({});ki.exports=kn;kn.HighlightJS=kn;kn.default=kn});var rc={};Ki(rc,{createPlugin:()=>nc});function kr(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Qt=kr();function xs(t){Qt=t}var Yt={exec:()=>null};function Vt(t){let n=[];return e=>{let r=Math.max(0,Math.min(3,e-1)),s=n[r];return s||(s=t(r),n[r]=s),s}}function z(t,n=""){let e=typeof t=="string"?t:t.source,r={replace:(s,o)=>{let a=typeof o=="string"?o:o.source;return a=a.replace(oe.caret,"$1"),e=e.replace(s,a),r},getRegex:()=>new RegExp(e,n)};return r}var gr=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),ws="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",oe={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,leadingSpaceTabGlobal:/^[ \t]+/gm,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,setextContinuationIndent:/\n[ \t]+/g,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(ws+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:Vt(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:Vt(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:Vt(t=>new RegExp(`^ {0,${t}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:Vt(t=>new RegExp(`^ {0,${t}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:Vt(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:Vt(t=>new RegExp(`^ {0,${t}}(?:</?(?:${Sr})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:Vt(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},ea=/^(?:[ \t]*(?:\n|$))+/,ta=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,na=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Tn=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,ra=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,Rn=/ {0,3}#{1,6}(?:[ \t\n]|$)/,yr=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Sr="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Nn=z(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",Sr).getRegex(),ks=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,ys=(t,n=oe.listInterruptsParagraph)=>z(ks).replace("listInterrupt",n).replace(/bull/g,yr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,Nn).getRegex(),as=ys(Rn),os=z(ks).replace("listInterrupt",oe.listInterruptsParagraph).replace(/bull/g,yr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,Rn).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,Nn).getRegex(),_r=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,sa=/^[^\n]+/,Ar=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,ia=z(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Ar).replace("title",/(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(),aa=z(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,yr).getRegex(),vr=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,oa=z("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",vr).replace("tag",Sr).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Er=(t,n=Rn)=>z(_r).replace("hr",Tn).replace("heading",n).replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",Nn).getRegex(),la=Er(oe.listInterruptsParagraph),Tr=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,ca=Er(Tr),ls=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Ss=t=>z(/^(first)(?:next)*/).replace("first",z(ls).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",z(ls).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,t).getRegex(),ua=Ss(ca),Rr={blockquote:ua,code:ta,def:ia,fences:na,heading:ra,hr:Tn,html:oa,lheading:as,lheadingAfterDef:z(as).replace("(?: {4}| {0,3}\\t)|","").getRegex(),list:aa,newline:ea,paragraph:la,table:Yt,text:sa},pa=z(ws+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Tn).replace("heading",Rn).replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",Tr).replace("html",Nn).getRegex(),da={...Rr,lheading:os,lheadingAfterDef:z(os).replace("(?: {4}| {0,3}\\t)|","").getRegex(),table:pa,paragraph:z(_r).replace("hr",Tn).replace("heading",Rn).replace("|lheading","").replace("table",oe.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",oe.listInterruptsParagraph).replace("html",Nn).getRegex()},_s=/ {0,3}#{1,6}(?:\s|$)/,ha=ys(_s,/bull /),fa={...Rr,blockquote:Ss(Er(Tr,_s)),html:z(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",vr).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Yt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:z(_r).replace("hr",Tn).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("lheading",ha).getRegex()},ga=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,ma=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,As=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,ba=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Rt=/[\p{P}\p{S}]/u,fn=/[\s\p{P}\p{S}]/u,gn=/[^\s\p{P}\p{S}]/u,xa=z(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,fn).getRegex(),wa=/[\p{Pi}\p{Ps}"']/u,vs=/(?!~)[\p{P}\p{S}]/u,ka=/(?!~)[\s\p{P}\p{S}]/u,ya=/(?:[^\s\p{P}\p{S}]|~)/u,Sa=z(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",gr?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(),Es=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,_a=z(Es,"u").replace(/punct/g,Rt).getRegex(),Aa=z(Es,"u").replace(/punct/g,vs).getRegex(),va=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Ea=z(va,"u").replace(/openQuote/g,wa).replace(/punct/g,Rt).getRegex(),Ts="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Ta=z(Ts,"gu").replace(/notPunctSpace/g,gn).replace(/punctSpace/g,fn).replace(/punct/g,Rt).getRegex(),Ra=z(Ts,"gu").replace(/\(\?=\[\\s\]\|\$\)/g,"(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g,"(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g,`(?=~*${gn.source})`).replace(/\(\?=punct\)/g,"(?=~*punct)").replace(/notPunctSpace/g,ya).replace(/punctSpace/g,ka).replace(/punct/g,vs).getRegex(),Na="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Oa=z(Na,"gu").replace(/notPunctSpace/g,gn).replace(/punctSpace/g,fn).replace(/punct/g,Rt).getRegex(),Ma=z("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,gn).replace(/punctSpace/g,fn).replace(/punct/g,Rt).getRegex(),Ca="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",Ia=z(Ca,"gu").replace(/notPunctSpace/g,gn).replace(/punctSpace/g,fn).replace(/punct/g,Rt).getRegex(),La=z(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Rt).getRegex(),Da="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Pa=z(Da,"gu").replace(/notPunctSpace/g,gn).replace(/punctSpace/g,fn).replace(/punct/g,Rt).getRegex(),za=/\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g,$a=z(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,Rt).getRegex(),Ba=z(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ua=z(vr).replace("(?:-->|$)","-->").getRegex(),Ha=z("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ua).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Rs=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Gn=z(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",Rs).getRegex(),Vn=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,Fa=z(/\((?:char)*\)/).replace("char",Vn).getRegex(),ja=z(/\((?:char|p1)*\)/).replace("char",Vn).replace("p1",Fa).getRegex(),Wa=z(/\((?:char|p2)*\)/).replace("char",Vn).replace("p2",ja).getRegex(),Ga=z(/(?!<)(?:char|p3)+/).replace("char",Vn).replace("p3",Wa).getRegex(),qa=z(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",Gn).replace("href",z(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",Ga).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),Za=z(/^!?\[(label)\]\[(ref)\]/).replace("label",Gn).replace("ref",Ar).getRegex(),Va=z(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ar).getRegex(),cs=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Xa=z(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",Rs).getRegex(),Ya=z("reflink|nolink(?!\\()","g").replace("reflink",z(/^!?\[(label)\]\[(ref)\]/).replace("label",Xa).replace("ref",cs).getRegex()).replace("nolink",z(/^!?\[(ref)\](?:\[\])?/).replace("ref",cs).getRegex()).getRegex(),Nr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Ns=/[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,Os=z(/[A-Za-z0-9._+-]+@domain/).replace("domain",Ns).getRegex(),Ka=z(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,Os).getRegex(),Or={_backpedal:Yt,anyPunctuation:za,anyPunctuationOutsideCode:$a,autolink:Ba,blockSkip:Sa,br:As,code:ma,del:Yt,delLDelim:Yt,delRDelim:Yt,emStrongLDelim:_a,emStrongRDelimAst:Ta,emStrongRDelimUnd:Ma,escape:ga,link:qa,nolink:Va,punctuation:xa,reflink:Za,reflinkSearch:Ya,tag:Ha,text:ba,url:Yt},Qa={...Or,emStrongLDelim:Ea,emStrongRDelimAst:Oa,emStrongRDelimUnd:Ia,link:z(/^!?\[(label)\]\((.*?)\)/).replace("label",Gn).getRegex(),reflink:z(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Gn).getRegex()};function Ms(t){return z(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead",t?/[A-Za-z0-9.+-]+(?=@)|/:"").replace("emailAhead",t?/(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/:"").replace("emailTail",t?/|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/:"").replace("protocolStart",gr?"(?<![a-zA-Z])":"").replace("protocol",Nr).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",gr?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()}function Cs(t){return z(t).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()}var En={...Or,emStrongRDelimAst:Ra,emStrongLDelim:Aa,delLDelim:La,delRDelim:Pa,url:z(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",Ka).replace("protocol",Nr).replace("email",z(Os).replace("@","(@)").getRegex()).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:Ms(!0)},Is={...En,br:z(As).replace("{2,}","*").getRegex(),text:Cs(En.text)},mr={bare:z(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/,"g").replace("domain",Ns).getRegex(),urlStart:z(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol",Nr).getRegex(),text:Ms(!1)},Ja={...mr,text:Cs(mr.text)};function eo(t){if(t.url===En.url){if(t.text===En.text)return mr;if(t.text===Is.text)return Ja}}var Wn={normal:Rr,gfm:da,pedantic:fa},vn={normal:Or,gfm:En,breaks:Is,pedantic:Qa},to={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},us=t=>to[t];function Ye(t,n){if(n){if(oe.escapeTest.test(t))return t.replace(oe.escapeReplace,us)}else if(oe.escapeTestNoEncode.test(t))return t.replace(oe.escapeReplaceNoEncode,us);return t}function no(t){return oe.numericCharacterReference.test(t)?t.replace(oe.numericCharacterReferenceOrAmpersand,(n,e,r)=>{if(e===void 0&&r===void 0)return"&amp;";let s=e===void 0?Number.parseInt(r,16):Number.parseInt(e,10);return s===0||s>1114111||s>=55296&&s<=57343?"�":s===38?"&amp;":String.fromCodePoint(s)}):t}function ps(t){try{t=encodeURI(t).replace(oe.percentDecode,"%")}catch{return null}return t}function hr(t,n){let e=t.replace(oe.findPipe,(r,s,o)=>{let a=!1,l=s;for(;--l>=0&&o[l]==="\\";)a=!a;return a?"|":" |"}).split(oe.splitPipe);if(oe.tableContent.test(e[0])||e.shift(),e.length>0&&!oe.tableContent.test(e[e.length-1])&&e.pop(),n)if(e.length>n)e.splice(n);else for(;e.length<n;)e.push("");for(let r=0;r<e.length;r++){let s=e[r],o=s.search(oe.tableContent);if(o===-1){e[r]="";continue}let a=s.length;for(;!oe.tableContent.test(s[a-1]);)a--;e[r]=s.slice(o,a).replace(oe.slashPipe,"|")}return e}function Et(t,n,e){let r=t.length;if(r===0)return"";let s=0;for(;s<r;){let o=t.charAt(r-s-1);if(o===n&&!e)s++;else if(o!==n&&e)s++;else break}return t.slice(0,r-s)}function fr(t){let n=t.length;for(;n>0;){let e=t.charCodeAt(n-1);if(e!==32&&e!==9&&e!==10)break;n--}return t.slice(0,n)}function ds(t){let n=t.split(`
`),e=n.length-1;for(;e>=0&&oe.blankLine.test(n[e]);)e--;return n.length-e<=2?t:n.slice(0,e+1).join(`
`)}function qn(t,n=!1){let e=n?oe.multipleSpaceGlobal:oe.multipleSpaceTabGlobal;return t.trim().replace(e," ").toLowerCase().toUpperCase().toLowerCase()}function hs(t,n){if(t.indexOf(n[0])===-1&&t.indexOf(n[1])===-1)return-1;let e=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===n[0])e++;else if(t[r]===n[1]&&(e--,e<0))return r;return e>0?-2:-1}var hn=new WeakMap;function Mr(t){let n={"*":-1,_:-1},e=-1,r=t.length;for(let s=0;s<r;s++){let o=t[s];if(o!=="*"&&o!=="_"&&o!=="~")continue;let a=s===0?`
`:t[s-1],l=s+1;for(;l<r&&t[l]===o;)l++;a!==" "&&a!=="	"&&a!==`
`&&a!=="\r"&&a!=="\f"&&(o==="~"?e=s:n[o]=s),s=l-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:n,lastPossibleDelCloserIndex:e}}function ro(t,n){let e=Mr(n),r=hn.get(t);r?r.push(e):hn.set(t,[e])}function so(t){let n=hn.get(t);n&&(n.pop(),n.length===0&&hn.delete(t))}function Ls(t,n,e){let r=hn.get(t)?.at(-1);return r&&r.maskedSrc===n?r.lastPossibleEmStrongCloserIndex[e]:Mr(n).lastPossibleEmStrongCloserIndex[e]}function Ds(t,n){let e=hn.get(t)?.at(-1);return e&&e.maskedSrc===n?e.lastPossibleDelCloserIndex:Mr(n).lastPossibleDelCloserIndex}function dn(t,n=0){let e=n,r="";for(let s of t)if(s==="	"){let o=4-e%4;r+=" ".repeat(o),e+=o}else r+=s,e++;return r}function io(t){let n,e=!1;return t.map(r=>{if(e)return r;let{depth:s,expanded:o,keptIndent:a,content:l}=ao(r,n?.depth??1/0);if(n?.depth!==s&&(n=void 0),n){let b=oe.blockquoteFenceClose.exec(l)?.[1];return!b||b[0]!==n.marker[0]||b.length<n.marker.length?a:(n=void 0,o)}if(e=oe.blockquoteListItemStart.test(l),e)return r;let c=oe.blockquoteFenceOpen.exec(l)?.[1];return c&&(n={marker:c,depth:s}),o}).join(`
`)}function ao(t,n){let e=0,r=0,s=0,o=0,a="";for(;s<n;){let d=e,g=r;for(;t[d]===" "||t[d]==="	";)g+=fs(t[d],g),d++;if(t[d]!==">"||g-o>3)break;a+=" ".repeat(g-r)+">",s++,e=d+1,r=g+1,o=t[e]===" "||t[e]==="	"?r+1:r}if(s===0)return{depth:s,expanded:t,keptIndent:t,content:t};let l="",c="";for(;(t[e]===" "||t[e]==="	")&&r<o+4;){let d=fs(t[e],r);l+=" ".repeat(d),c+=r<o&&d>1?" ".repeat(d):t[e],r+=d,e++}let b=t.slice(e);return{depth:s,expanded:a+l+b,keptIndent:a+c+b,content:" ".repeat(Math.max(0,r-o))+b}}function fs(t,n){return t==="	"?4-n%4:1}function oo(t,n){let e="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let s=n.inline.code.exec(t.slice(r));if(s){e+=s[0],r+=s[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){e+=t[r+1],r++;continue}e+=t[r]}return e}function gs(t,n,e,r,s){let o=n.href,a=n.title||null,l=oo(t[1],s),c=t[0].charAt(0)==="!",b=r.state.inLink,d=r.state.linkEmitted,g=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let T=r.inlineTokens(t[1]),A=r.state.linkEmitted;if(r.state.linkEmitted=d,r.state.inLink=b,!c){if(A){r.state.inRawBlock=g;return}r.state.linkEmitted=!0}return{type:c?"image":"link",raw:e,href:o,title:a,text:l,tokens:T}}function lo(t,n,e,r){let s=e.other.indentCodeCompensation.exec(t);if(s===null)return n;let o=s[1].length;return n.split(`
`).map(a=>{let l=e.other.beginningSpace.exec(a);if(l===null)return a;let[c]=l,b=c.indexOf("	");if(b!==-1&&b<o){if(r)return" ".repeat(4-o)+a.slice(b+1);if(t[o]==="~")return a}return a.slice(Math.min(c.length,o))}).join(`
`)}function co(t,n,e){if(t==="?")return t;if(t){let s=e.other.blockquoteFenceClose.exec(n);return s&&s[1][0]===t[0]&&s[1].length>=t.length?"":t}let r=0;for(;r<3&&n[r]===" ";)r++;return n[r]==="<"||e.other.blockquoteStart.test(n)||e.other.blockquoteListItemStart.test(n)?"?":n[r]!=="`"&&n[r]!=="~"?"":e.other.blockquoteFenceOpen.exec(n)?.[1]??""}function ms(t,n,e){let r=t,s;for(;!n.test(r)&&(s=e.other.nestedBlockMarker.exec(r));)r=r.slice(s[0].length);return r}function bs(t,n,e,r){if(!n.includes("<"))return!1;for(let s=0;s<n.length;s++){if(n[s]==="\\"){s++;continue}if(n[s]==="`"){let l=r.inline.code.exec(n.slice(s));if(l){s+=l[0].length-1;continue}}if(n[s]!=="<")continue;let o=t.slice(e+s),a=r.inline.tag.exec(o)||r.inline.autolink.exec(o);if(a){if(a[0].length>n.length-s)return!0;s+=a[0].length-1}}return!1}var Tt=class{options;rules;lexer;constructor(t){this.options=t||Qt}space(t){let n=this.rules.block.newline.exec(t);if(n&&n[0].length>0)return{type:"space",raw:n[0]}}code(t){if(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def")return;let n=this.rules.block.code.exec(t);if(n){let e=this.options.pedantic?n[0]:ds(n[0]),r=e.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e,codeBlockStyle:"indented",text:r}}}fences(t){let n=this.rules.block.fences.exec(t);if(n){let e=n[0],r=lo(e,n[3]||"",this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);n[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`);let s=n[2];if(s){let o=0,a=s.length;for(;o<a&&(s[o]===" "||s[o]==="	");)o++;for(;a>o&&(s[a-1]===" "||s[a-1]==="	");)a--;s=s.slice(o,a).replace(this.rules.inline.anyPunctuation,"$1")}return{type:"code",raw:e,lang:s,text:r}}}heading(t){let n=this.rules.block.heading.exec(t);if(n){let e=n[2].trim();if(this.rules.other.endingHash.test(e)){let r=Et(e,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(e=r.trim())}return{type:"heading",raw:Et(n[0],`
`),depth:n[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(t){let n=this.rules.block.hr.exec(t);if(n)return{type:"hr",raw:Et(n[0],`
`)}}blockquote(t){let n=this.rules.block.blockquote.exec(t);if(n){let e=Et(n[0],`
`).split(`
`),r="",s="",o=[];for(;e.length>0;){let a=!1,l=[],c;for(c=0;c<e.length;c++)if(this.rules.other.blockquoteStart.test(e[c]))l.push(e[c]),a=!0;else if(!a)l.push(e[c]);else break;e=e.slice(c);let b=l.join(`
`),d=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&b.includes("	")?io(l):b).replace(this.rules.other.blockquoteMarkerWhitespace,(k,R,B)=>B.startsWith(" ")?R+" "+B.slice(1):R+dn(B,R.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${b}`:b,s=s?`${s}
${d}`:d;let g=this.lexer.state.top,T=this.lexer.state.inBlockquote,A=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(d,o,!0),this.lexer.state.top=g,this.lexer.state.inBlockquote=T,e.length===0)break;let N=o.length-1;for(;!this.options.pedantic&&N>=0&&o[N].type==="space";)N--;let j=o[N],P=o.slice(N+1).map(k=>k.raw).join("");if(j?.type==="code"||j?.type==="heading"||j?.type==="hr"||j?.type==="html"||j?.type==="table")break;if(j?.type==="blockquote"){let k=j,R=e.join(`
`),B=k.raw+P+`
`+R.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[N-1];let H=this.blockquote(B);this.lexer.state.inBlockquote=T,this.lexer.state.lastToken=A,o.splice(N,o.length-N,H);let ce=B.slice(H.raw.length),_e=ce.startsWith(`
`)?ce.slice(1):ce,ee=_e?_e.split(`
`).length:0,re=ee?e.slice(0,-ee):e;if(re.length>0&&(r=`${r}
${re.join(`
`)}`),s=s.substring(0,s.length-P.length-k.text.length)+H.text,e=e.slice(re.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}else if(j?.type==="list"){let k=j,R=ee=>(ee.includes("	")?ee.replace(this.rules.other.blockquoteMarkerWhitespace,(re,Ae,Oe)=>Oe.startsWith(" ")?Ae+" "+Oe.slice(1):Ae+dn(Oe,Ae.length)):ee).replace(this.rules.other.blockquoteSetextReplace2,""),B=k.raw+P+`
`+R(e.join(`
`));this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[N-1];let H=this.list(B);this.lexer.state.top=g,this.lexer.state.inBlockquote=T,this.lexer.state.lastToken=A,o.splice(N,o.length-N,H);let ce=k.raw.length+P.length,_e=H.raw.length>ce?B.slice(ce+1,H.raw.length).split(`
`).length:0;if(_e>0){let ee=e.slice(0,_e).join(`
`);r=`${r}
${ee}`,s=`${s}
${R(ee)}`}if(e=e.slice(_e),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break;continue}}return{type:"blockquote",raw:r,tokens:o,text:s}}}list(t){let n=this.rules.block.list.exec(t);if(n){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let e=t,r=()=>e.length-t.length,s=n[1].trim(),o=s.length>1,a={type:"list",raw:"",ordered:o,start:o?+s.slice(0,-1):"",loose:!1,items:[]};s=o?`\\d{1,9}\\${s.slice(-1)}`:`\\${s}`,this.options.pedantic&&(s=o?s:"[*+-]");let l=this.rules.other.listItemRegex(s),c=!1;for(;t;){let T=!1,A="";if(!(n=l.exec(t))||this.rules.block.hr.test(t))break;let N=r();t=t.substring(n[0].length);let j=n[2].split(`
`,1)[0],P=n[1].length,k=this.options.pedantic?dn(j,P):j.replace(this.rules.other.leadingSpaceTab,_e=>dn(_e,P)),R=t.split(`
`,1)[0],B=this.rules.other.blankLine.test(k),H=0;if(this.options.pedantic?(H=2,A=k.replace(this.rules.other.leadingSpaceTab,"")):B?H=P+1:(H=k.search(this.rules.other.nonSpaceChar),H=H>4?1:H,A=k.slice(H),k=A,H+=P),B&&this.rules.other.blankLine.test(R)){do t=t.substring(R.length+1),R=t.split(`
`,1)[0];while(t&&this.rules.other.blankLine.test(R));T=!0}if(!T){let _e=this.rules.other.nextBulletRegex(H),ee=this.rules.other.hrRegex(H),re=this.rules.other.fencesBeginRegex(H),Ae=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(H):this.rules.other.headingBeginRegex(H),Oe=this.rules.other.htmlBeginRegex(H),We=this.rules.other.blockquoteBeginRegex(H),ke=!1,Pe=this.options.pedantic?-2:-1,ie=0,ye=0,m="",E=0;for(;t;){let O=t.split(`
`,1)[0],L;if(R=O,this.options.pedantic?(R=R.replace(this.rules.other.listReplaceNesting,"  "),L=R):L=R.replace(this.rules.other.leadingSpaceTab,X=>dn(X)),re.test(R)||Ae.test(R)||Oe.test(R)||We.test(R)||_e.test(R)||ee.test(R))break;if(L.search(this.rules.other.nonSpaceChar)>=H||this.rules.other.blankLine.test(R))A+=`
`+L.slice(H),ke=!1;else{if(B)break;if(!this.options.pedantic&&!ke&&m!=="?"){for(let _ of A.slice(E).split(`
`))m=co(m,_,this.rules);if(E=A.length+1,m&&m!=="?")break}if(Pe>-2&&ye<=A.length){for(let _ of A.slice(ye).split(`
`)){let M=_.search(this.rules.other.nonSpaceChar);if(Pe>=0&&M>=0&&(M>=Pe+4||!this.rules.other.listTextInterrupt.test(_.slice(M))))continue;Pe=-1;let W=_.includes("	")?_:ms(_,ee,this.rules),F=W.search(this.rules.other.nonSpaceChar);if(F<0||F>3)continue;let be=W.slice(F);if(!this.rules.other.listTextInterrupt.test(be))Pe=_.length-be.length,ie=W===_?Pe+4:0;else if("`~<".includes(be[0])){Pe=-2;break}}ye=A.length+1}let X=k;if(!this.options.pedantic&&!A.includes(`
`)&&!k.includes("	")&&(X=ms(k,ee,this.rules),this.rules.other.blankLine.test(X)))break;let ue=!ke&&X.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4;if(!ke){if(ue&&Pe<0||re.test(X)||Ae.test(X)||Oe.test(X)||ee.test(X))break;if(!this.options.pedantic){let _=k.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(_)||this.rules.block.heading.test(_)||this.rules.block.hr.test(_))break}}let Me=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(R)&&(ue||ke||!R.includes("	")&&this.rules.block.lheading.test(`${k}
${R}`))?" ".repeat(ue?ie:Pe>=0&&!ie?0:4)+R.trimStart():R,se=!this.options.pedantic&&!ke&&L.startsWith("    ")?this.rules.block.list.exec(k):null;if(se?.[2]){let _=se[1].length,M=se[2].replace(this.rules.other.leadingSpaceTab,F=>dn(F,_)),W=M.search(this.rules.other.nonSpaceChar);W>0&&W<=4&&!this.rules.other.nestedBlockMarker.test(M.slice(W))&&L.search(this.rules.other.nonSpaceChar)>=_+W&&this.rules.other.listInterruptsParagraph.test(L.slice(_+W))&&(Me=`    ${L}`)}A+=`
`+Me,ye=A.length+1,E=ye,ke=!0}B=this.rules.other.blankLine.test(R),t=t.substring(O.length+1),k=L.slice(H)}}let ce=e.slice(N,r());a.loose||(c?a.loose=!0:this.rules.other.doubleBlankLine.test(ce)&&(c=!0)),a.items.push({type:"list_item",raw:ce,task:!!this.options.gfm&&this.rules.other.listIsTask.test(A),loose:!1,text:A,tokens:[]})}let b=a.items.at(-1);if(b)b.raw=fr(b.raw),b.text=fr(b.text);else return;a.raw=fr(e.slice(0,r()));let d=[],g=this.lexer.state.top;for(let T of a.items)if(this.lexer.state.top=!1,d.push(this.lexer.inlineQueue.length),T.tokens=this.lexer.blockTokens(T.text,[]),!a.loose){let A=T.tokens.filter(j=>j.type==="space"),N=A.length>0&&A.some(j=>this.rules.other.anyLine.test(j.raw));a.loose=N}this.lexer.state.top=g;for(let T=0;T<a.items.length;T++){let A=a.items[T],N=A.tokens[0];if(A.task&&(N?.type==="text"||N?.type==="paragraph")){A.text=A.text.replace(this.rules.other.listReplaceTask,""),N.raw=N.raw.replace(this.rules.other.listReplaceTask,""),N.text=N.text.replace(this.rules.other.listReplaceTask,"");let j=this.lexer.inlineQueue;for(let k=d[T];k<j.length;k++)if(j[k].tokens===N.tokens){j[k].src=j[k].src.replace(this.rules.other.listReplaceTask,"");break}let P=this.rules.other.listTaskCheckbox.exec(A.raw);if(P){let k={type:"checkbox",raw:P[0]+" ",checked:P[0]!=="[ ]"};A.checked=k.checked,a.loose?N.tokens?(N.raw=k.raw+N.raw,N.text=k.raw+N.text,N.tokens.unshift(k)):A.tokens.unshift({type:"paragraph",raw:k.raw,text:k.raw,tokens:[k]}):A.tokens.unshift(k)}}else A.task&&(A.task=!1)}if(a.loose)for(let T of a.items){T.loose=!0;for(let A of T.tokens)A.type==="text"&&(A.type="paragraph")}return a}}html(t){let n=this.rules.block.html.exec(t);if(n){let e=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(e==="paragraph"||e==="text")&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=ds(n[0]);return{type:"html",block:!0,raw:r,pre:n[1]==="pre"||n[1]==="script"||n[1]==="style",text:r}}}def(t){let n=this.rules.block.def.exec(t);if(n){if(!this.rules.other.startAngleBracket.test(n[2])&&hs(n[2],"()")!==-1)return;let e=qn(n[1],this.options.pedantic),r=n[2]?n[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",s=n[3]?n[3].substring(1,n[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):n[3];return{type:"def",tag:e,raw:Et(n[0],`
`),href:r,title:s}}}table(t){let n,e;if(this.options.gfm&&!this.options.pedantic){let a=this.rules.other.tableHeader.exec(t);if(!a||!this.rules.other.tableDelimiter.test(a[2])||(n=hr(a[1]),e=a[2].replace(this.rules.other.tableAlignChars,"").split("|"),n.length!==e.length))return}let r=this.rules.block.table.exec(t);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;n??=hr(r[1]),e??=r[2].replace(this.rules.other.tableAlignChars,"").split("|");let s=this.rules.other.tableContent.test(r[3]??"")?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:Et(r[0],`
`),header:[],align:[],rows:[]};if(n.length===e.length){for(let a of e)this.rules.other.tableAlignRight.test(a)?o.align.push("right"):this.rules.other.tableAlignCenter.test(a)?o.align.push("center"):this.rules.other.tableAlignLeft.test(a)?o.align.push("left"):o.align.push(null);for(let a=0;a<n.length;a++)o.header.push({text:n[a],tokens:this.lexer.inline(n[a]),header:!0,align:o.align[a]});for(let a of s)o.rows.push(hr(a,o.header.length).map((l,c)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:o.align[c]})));return o}}lheading(t){let n=(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def"?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(t);if(n){let e=n[1].trim();return!this.options.pedantic&&e.includes(`
`)&&(e=e.replace(this.rules.other.setextContinuationIndent,`
`)),{type:"heading",raw:Et(n[0],`
`),depth:n[2].charAt(0)==="="?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(t){let n=this.rules.block.paragraph.exec(t);if(n){let e=n[1].charAt(n[1].length-1)===`
`?n[1].slice(0,-1):n[1],r=e.indexOf(`
`)===-1&&e.charCodeAt(0)>32?e:e.replace(this.rules.other.leadingSpaceTabGlobal,"");return{type:"paragraph",raw:n[0],text:r,tokens:this.lexer.inline(r)}}}text(t){let n=this.rules.block.text.exec(t);if(n){let e=n[0],r=n[0],s=this.rules.other.textIndentedContinuation.exec(t.slice(e.length));return s&&(e+=s[0],r+=s[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:e,text:r,tokens:this.lexer.inline(r)}}}escape(t){if(t.charCodeAt(0)!==92)return;let n=this.rules.inline.escape.exec(t);if(n)return{type:"escape",raw:n[0],text:n[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let n=this.rules.inline.tag.exec(t);if(n)return!this.lexer.state.inLink&&this.rules.other.startATag.test(n[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(n[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(n[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(n[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:n[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:n[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let e=this.rules.inline.link.exec(t);if(e){let r=e[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&bs(t,e[1],r,this.rules))return;let s=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let c=Et(s.slice(0,-1),"\\");if((s.length-c.length)%2===0)return}else{let c=hs(e[2],"()");if(c===-2)return;if(c>-1){let b=(e[0].charAt(0)==="!"?5:4)+e[1].length+c;e[2]=e[2].substring(0,c),e[0]=e[0].substring(0,b).trim(),e[3]=""}}let o=Et(e[0].slice(0,-1),"\\");if((e[0].length-o.length)%2===0)return;let a=e[2],l="";if(this.options.pedantic){let c=this.rules.other.pedanticHrefTitle.exec(a);c&&(a=c[1],l=c[3])}else l=e[3]?e[3].slice(1,-1):"";return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?a=a.slice(1):a=a.slice(1,-1)),gs(e,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:l&&l.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,n){let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let s=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&bs(t,r[1],s,this.rules))return;let o=n[qn(r[2]||r[1],this.options.pedantic)];if(!o){let a=r[0].charAt(0);return{type:"text",raw:a,text:a}}return gs(r,o,r[0],this.lexer,this.rules)}}emStrong(t,n,e=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let s=r[0][0],o=e===s,a=n.length-t.length,l=a;for(;!this.options.pedantic&&l>0&&n[l-1]===s;)l--;let c=[...n.slice(Math.max(0,l-2),l)].at(-1)??"",b=c==="*"||c==="_"||this.rules.inline.punctuation.test(c);l<a&&(e=c);let d=l<a?b:e==="*"||e==="_"||this.rules.inline.punctuation.test(e);if(r[4]&&this.rules.other.unicodeAlphaNumeric.test(e))return;let g=r[1]||r[3]||"";if(!g||!e||d){let T=[...r[0]].length-1,A,N,j=T,P=0,k=0,R=0,B=0,H=s==="*"?"_":"*",ce=a-l+T,_e=!this.options.pedantic&&!!c.trim()&&(!!g||s==="*"&&!b);if(s!=="*"&&s!=="_")return;let ee=s==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,re=Ls(this,n,s),Ae=n.length-t.length+T;if(re<Ae)return;n=n.slice(-1*t.length+T);let Oe=re-Ae;for(ee.lastIndex=0;(r=ee.exec(n))!==null&&!(r.index>Oe);){if(A=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!A)continue;N=[...A].length;let We=N>j-T,ke=N<=k&&!!((R+N)%3||!(R%3||N%3));if(ke){for(;B<r.index&&n[B]!==H;)B++;ke=B>=r.index}if(r[3]||r[4]){j+=N;continue}else if((r[5]||r[6]||_e&&We)&&ce%3&&!((ce+N)%3)){if(o&&(r[5]||r[6]))break;ke?(P-=N,k-=N):(P+=N,!this.options.pedantic&&(r[5]||r[6])&&(k+=N,R=N));continue}if(ke&&j<=N)break;if(j-=N,We&&(k=0),j>0)continue;N=Math.min(N,N+j+P);let Pe=[...r[0]][0].length,ie=t.slice(0,T+r.index+Pe+N);if(Math.min(T,N)%2){let m=ie.slice(1,-1);return{type:"em",raw:ie,text:m,tokens:this.lexer.inlineTokens(m)}}let ye=ie.slice(2,-2);return{type:"strong",raw:ie,text:ye,tokens:this.lexer.inlineTokens(ye)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let n=this.rules.inline.code.exec(t);if(n){let e=n[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(e),s=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return r&&s&&(e=e.substring(1,e.length-1)),{type:"codespan",raw:n[0],text:e}}}br(t){let n=t.charCodeAt(0);if(n!==32&&n!==92&&n!==10)return;let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,n,e=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!e||this.rules.inline.punctuation.test(e))){let s=[...r[0]].length-1,o,a,l=s,c=this.rules.inline.delRDelim,b=Ds(this,n),d=n.length-t.length+s;if(b<d)return;n=n.slice(-1*t.length+s);let g=b-d;for(c.lastIndex=0;(r=c.exec(n))!==null&&!(r.index>g);){if(o=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!o||(a=[...o].length,a!==s))continue;if(r[3]||r[4]){l+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l);let T=[...r[0]][0].length,A=t.slice(0,s+r.index+T+a),N=A.slice(s,-s);return{type:"del",raw:A,text:N,tokens:this.lexer.inlineTokens(N)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let n=this.rules.inline.autolink.exec(t);if(n){let e,r;return n[2]==="@"?(e=n[1],r="mailto:"+e):(e=n[1],r=e),{type:"link",raw:n[0],text:e,href:r,autolink:!0,tokens:[{type:"text",raw:e,text:e}]}}}url(t){let n;if(n=this.rules.inline.url.exec(t)){let e,r;if(n[2]==="@")e=n[0],r="mailto:"+e;else{let s;do s=n[0],n[0]=this.rules.inline._backpedal.exec(n[0])?.[0]??"";while(s!==n[0]);e=n[0],n[1]==="www."?r="http://"+n[0]:r=n[0]}return{type:"link",raw:n[0],text:e,href:r,autolink:!0,tokens:[{type:"text",raw:e,text:e}]}}}inlineText(t){return Ps(t,this.rules.inline.text,this.lexer.state.inRawBlock)}};function Ps(t,n,e){let r=n.exec(t);if(r)return{type:"text",raw:r[0],text:e?r[0]:no(r[0]),escaped:e}}var gt=class br{tokens;options;state;inlineQueue;tokenizer;constructor(n){this.tokens=[],this.tokens.links=Object.create(null),this.options=n||Qt,this.options.tokenizer=this.options.tokenizer||new Tt,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let e={other:oe,block:Wn.normal,inline:vn.normal};this.options.pedantic?(e.block=Wn.pedantic,e.inline=vn.pedantic):this.options.gfm&&(e.block=Wn.gfm,this.options.breaks?e.inline=vn.breaks:e.inline=vn.gfm),this.tokenizer.rules=e}static get rules(){return{block:Wn,inline:vn}}static lex(n,e){return new br(e).lex(n)}static lexInline(n,e){let r=new br(e);return n.includes("\r")&&(n=n.replace(oe.carriageReturn,`
`)),r.inlineTokens(n)}lex(n){n=n.replace(oe.carriageReturn,`
`),this.blockTokens(n,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let r=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(n,e=[],r=!1){this.tokenizer.lexer=this;let s=this.state.lastToken;this.options.pedantic&&(n=n.replace(oe.tabCharGlobal,"    ").replace(oe.spaceLine,""));let o=1/0,a,l=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===Tt.prototype.paragraph;for(;n;){if(n.length<o)o=n.length;else{this.#r(n.charCodeAt(0));break}this.state.lastToken=e.at(-1);let c;if(this.options.extensions?.block?.some(d=>(c=d.call({lexer:this},n,e))?(n=n.substring(c.raw.length),e.push(c),!0):!1))continue;if(c=this.tokenizer.space(n)){n=n.substring(c.raw.length);let d=e.at(-1);c.raw.length===1&&d!==void 0?d.raw+=`
`:e.push(c);continue}if(c=this.tokenizer.code(n)){n=n.substring(c.raw.length);let d=e.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.at(-1).src=d.text):e.push(c);continue}if(c=this.tokenizer.fences(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.heading(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.hr(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.blockquote(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.list(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.html(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.def(n)){n=n.substring(c.raw.length);let d=e.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.raw,this.inlineQueue.at(-1).src=d.text):(this.tokens.links[c.tag]||(this.tokens.links[c.tag]={href:c.href,title:c.title}),e.push(c));continue}if(c=this.tokenizer.table(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.lheading(n)){n=n.substring(c.raw.length),e.push(c);continue}let b=n;if(this.options.extensions?.startBlock){let d=1/0,g=n.slice(1),T;this.options.extensions.startBlock.forEach(A=>{T=A.call({lexer:this},g),typeof T=="number"&&T>=0&&(d=Math.min(d,T))}),d<1/0&&d>=0&&(b=n.substring(0,d+1))}if(this.state.top&&(c=this.tokenizer.paragraph(b))){let d=e.at(-1);(r||d===a&&l)&&d?.type==="paragraph"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text,a=d):(e.push(c),a=c),r=b.length!==n.length,n=n.substring(c.raw.length);continue}if(c=this.tokenizer.text(n)){n=n.substring(c.raw.length);let d=e.at(-1);d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text):e.push(c);continue}if(n){this.#r(n.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=s,e}inline(n,e=[]){return this.inlineQueue.push({src:n,tokens:e}),e}#e(n){if(!n.includes("["))return!1;let e=this.tokenizer.rules.inline.link;for(let r of n.matchAll(this.tokenizer.rules.inline.blockSkip))if(e.test(r[0])&&n.charAt(r.index-1)!=="!")return!0;for(let r of n.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let s=r[0],o=s.lastIndexOf("[");if(!(s.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,qn(s.slice(o+1,-1),this.options.pedantic)))&&!(o>1&&this.#e(s.slice(1,o-1))))return!0}return!1}inlineTokens(n,e=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=n.includes(")");try{return this.#t(n,e)}finally{this.state.linkParenPossible=r}}#t(n,e){let r=n.includes("*")||n.includes("_")||n.includes("~"),s=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Tt.prototype.emStrong||this.tokenizer.del!==Tt.prototype.del?this.#i(n):n;if(!r)return this.#n(n,s,e);ro(this.tokenizer,s);try{return this.#n(n,s,e)}finally{so(this.tokenizer)}}#n(n,e,r){let s=this.tokenizer.url===Tt.prototype.url&&this.tokenizer.inlineText===Tt.prototype.inlineText&&eo(this.tokenizer.rules.inline),o=n.length,a=s&&n.includes("@")?n.matchAll(s.bare):void 0,l=a?.next().value,c=!1,b="",d=1/0;for(;n;){if(n.length<d)d=n.length;else{this.#r(n.charCodeAt(0));break}c||(b=""),c=!1;let g;if(this.options.extensions?.inline?.some(P=>(g=P.call({lexer:this},n,r))?(n=n.substring(g.raw.length),r.push(g),!0):!1))continue;if(g=this.tokenizer.escape(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.tag(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.link(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.reflink(n,this.tokens.links)){n=n.substring(g.raw.length);let P=r.at(-1);g.type==="text"&&P?.type==="text"?(P.raw+=g.raw,P.text+=g.text):r.push(g);continue}let T=n[0];if(T==="*"||T==="_"){let P=e.length-n.length;if(Ls(this.tokenizer,e,T)<=P){let k=1;for(;k<n.length&&n.charCodeAt(k)===T.charCodeAt(0);)k++;let R=n.substring(0,k),B=r.at(-1);B?.type==="text"&&!!B.escaped===this.state.inRawBlock?(B.raw+=R,B.text+=R):r.push({type:"text",raw:R,text:R,escaped:this.state.inRawBlock}),n=n.substring(k),b=T,c=!0;continue}}else if(T==="~"){let P=e.length-n.length;if(Ds(this.tokenizer,e)<=P){let k=1;for(;k<n.length&&n.charCodeAt(k)===126;)k++;let R=n.substring(0,k),B=r.at(-1);B?.type==="text"&&!!B.escaped===this.state.inRawBlock?(B.raw+=R,B.text+=R):r.push({type:"text",raw:R,text:R,escaped:this.state.inRawBlock}),n=n.substring(k),b=T,c=!0;continue}}if(g=this.tokenizer.emStrong(n,e,b)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.codespan(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.br(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.del(n,e,b)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.autolink(n)){n=n.substring(g.raw.length),r.push(g);continue}let A=1/0,N=1/0;if(a&&!this.state.inLink){let P=o-n.length;for(;l&&l.index+l[0].length<=P;)l=a.next().value;l&&(A=l.index+l[1].length-P,N=l.index+l[0].length-P)}if(!this.state.inLink&&(!s||A<=0||s.urlStart.test(n))&&(g=this.tokenizer.url(n))){n=n.substring(g.raw.length),r.push(g);continue}let j=n;if(this.options.extensions?.startInline){let P=1/0,k=n.slice(1),R;this.options.extensions.startInline.forEach(B=>{R=B.call({lexer:this},k),typeof R=="number"&&R>=0&&(P=Math.min(P,R))}),P<1/0&&P>=0&&(j=n.substring(0,P+1))}if(A>0&&N<j.length&&(j=j.slice(0,A)),g=s?Ps(j,s.text,this.state.inRawBlock):this.tokenizer.inlineText(j),g){if(n=n.substring(g.raw.length),g.raw.slice(-1)!=="_"){let k=g.raw,R=k.charCodeAt(k.length-1);b=R>=56320&&R<=57343&&k.length>=2&&k.charCodeAt(k.length-2)>=55296&&k.charCodeAt(k.length-2)<=56319?k.slice(-2):k.slice(-1)}c=!0;let P=r.at(-1);P?.type==="text"?(P.raw+=g.raw,P.text+=g.text):r.push(g);continue}if(n){this.#r(n.charCodeAt(0));break}}return r}#s(n,e){let{blockSkip:r,tag:s,autolink:o}=this.tokenizer.rules.inline,a="",l=0,c,b=e.lastIndexOf(">"),d;for(r.lastIndex=0;c=r.exec(n);){let g=c.index+(c[2]?c[2].length:0),T=c.index+c[0].length;if(n.charAt(g)==="<"){if(c[0]==="<"&&(d??=[e.lastIndexOf("-->"),e.lastIndexOf("?>"),e.lastIndexOf("]]>")]),g>b||d&&c[0]==="<"&&(e.startsWith("<!--",g)&&d[0]<g||e.startsWith("<?",g)&&d[1]<g||e.startsWith("<![CDATA[",g)&&d[2]<g)){r.lastIndex=g+1;continue}let A=e.slice(g),N=s.exec(A)||o.exec(A);if(!N){r.lastIndex=g+1;continue}T=g+N[0].length,r.lastIndex=T}a+=n.slice(l,g)+"["+"a".repeat(T-g-2)+"]",l=T}return a+n.slice(l)}#i(n){let e=n;if(this.tokens.links&&n.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,s=o=>{let a=o.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,qn(o.slice(a+1,-1),this.options.pedantic)))return o;if(a>1&&o.charAt(0)!=="!"){let l=o.slice(1,a-1);if(this.#e(l))return"["+l.replace(r,s)+"]["+"a".repeat(o.length-a-2)+"]"}return"["+"a".repeat(o.length-2)+"]"};e=e.replace(r,s)}return e=e.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,s,o)=>o?"+".repeat(r.length):s?s+r.slice(s.length,-s.length).replaceAll("`","+")+s:r),e=this.#s(e,n),e=this.options.hooks?.emStrongMask?.call({lexer:this},e)??e,e}#r(n){let e="Infinite loop on byte: "+n;if(this.options.silent)console.error(e);else throw new Error(e)}};function xr(t,n=!1){let e;for(let r=0;r<t.length;r++){let s=t[r],o=s;if(s.type==="codespan"||s.type==="escape"||n&&s.type==="text"){let a=Ye(s.text,!0);a!==s.text&&(o={...s,text:a})}else if(s.type==="link"&&s.autolink){let a=Ye(s.text,!0),l=s.tokens,c=l&&(l.length===1&&l[0].type==="text"&&l[0].text===s.text?a!==s.text?[{...l[0],text:a}]:l:xr(l,!0));(a!==s.text||c!==l)&&(o=c!==l?{...s,text:a,tokens:c}:{...s,text:a})}else if("tokens"in s&&s.tokens){let a=xr(s.tokens,n);a!==s.tokens&&(o={...s,tokens:a})}o!==s?(e||(e=t.slice(0,r)),e.push(o)):e&&e.push(s)}return e||t}var Zn=class{options;parser;constructor(t){this.options=t||Qt}space(t){return""}code({text:t,lang:n,escaped:e}){let r=(n||"").trim().match(oe.notSpaceStart)?.[0],s=t?t.replace(oe.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+Ye(r)+'">'+(e?s:Ye(s,!0))+`</code></pre>
`:"<pre><code>"+(e?s:Ye(s,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:n}){return`<h${n}>${this.parser.parseInline(t)}</h${n}>
`}hr(t){return`<hr>
`}list(t){let n=t.ordered,e=t.start,r="";for(let a=0;a<t.items.length;a++){let l=t.items[a];r+=this.listitem(l)}let s=n?"ol":"ul",o=n&&e!==1?' start="'+e+'"':"";return"<"+s+o+`>
`+r+"</"+s+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let n="",e="";for(let s=0;s<t.header.length;s++)e+=this.tablecell(t.header[s]);n+=this.tablerow({text:e});let r="";for(let s=0;s<t.rows.length;s++){let o=t.rows[s];e="";for(let a=0;a<o.length;a++)e+=this.tablecell(o[a]);r+=this.tablerow({text:e})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+n+`</thead>
`+r+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let n=this.parser.parseInline(t.tokens),e=t.header?"th":"td";return(t.align?`<${e} align="${t.align}">`:`<${e}>`)+n+`</${e}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${Ye(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:n,text:e,tokens:r,autolink:s}){let o=s?Ye(e,!0):this.parser.parseInline(r),a=ps(t);if(a===null)return o;t=Ye(a,s);let l='<a href="'+t+'"';return n&&(l+=' title="'+Ye(n)+'"'),l+=">"+o+"</a>",l}image({href:t,title:n,text:e,tokens:r}){r&&(e=this.parser.parseInline(xr(r),this.parser.textRenderer));let s=ps(t);if(s===null)return Ye(e);t=s;let o=`<img src="${Ye(t)}" alt="${Ye(e)}"`;return n&&(o+=` title="${Ye(n)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:Ye(t.text)}},Cr=class{parser;strong({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}em({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}codespan({text:t}){return t}del({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}image({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}br(){return`
`}checkbox({raw:t}){return t}},mt=class wr{options;renderer;textRenderer;constructor(n){this.options=n||Qt,this.options.renderer=this.options.renderer||new Zn,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Cr,this.textRenderer.parser=this}static parse(n,e){return new wr(e).parse(n)}static parseInline(n,e){return new wr(e).parseInline(n)}parse(n){this.renderer.parser=this;let e="";for(let r=0;r<n.length;r++){let s=n[r],o=this.options.extensions?.renderers;if(o&&Object.hasOwn(o,s.type)&&o[s.type]){let l=s,c=o[l.type].call({parser:this},l);if(c!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(l.type)){e+=c===!1?"":c??"";continue}}let a=s;switch(a.type){case"space":{e+=this.renderer.space(a);break}case"hr":{e+=this.renderer.hr(a);break}case"heading":{e+=this.renderer.heading(a);break}case"code":{e+=this.renderer.code(a);break}case"table":{e+=this.renderer.table(a);break}case"blockquote":{e+=this.renderer.blockquote(a);break}case"list":{e+=this.renderer.list(a);break}case"checkbox":{e+=this.renderer.checkbox(a);break}case"html":{e+=this.renderer.html(a);break}case"def":{e+=this.renderer.def(a);break}case"paragraph":{e+=this.renderer.paragraph(a);break}case"text":{e+=this.renderer.text(a);break}default:{let l='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return e}parseInline(n,e=this.renderer){e.parser=this;let r="";for(let s=0;s<n.length;s++){let o=n[s],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,o.type)&&a[o.type]){let c=a[o.type].call({parser:this},o);if(c!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(o.type)){r+=c===!1?"":c??"";continue}}let l=o;switch(l.type){case"escape":{r+=e.text(l);break}case"html":{r+=e.html(l);break}case"link":{r+=e.link(l);break}case"image":{r+=e.image(l);break}case"checkbox":{r+=e.checkbox(l);break}case"strong":{r+=e.strong(l);break}case"em":{r+=e.em(l);break}case"codespan":{r+=e.codespan(l);break}case"br":{r+=e.br(l);break}case"del":{r+=e.del(l);break}case"text":{r+=e.text(l);break}default:{let c='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(c),"";throw new Error(c)}}}return r}},Xt=class{options;block;constructor(t){this.options=t||Qt}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?gt.lex:gt.lexInline}provideParser(t=this.block){return t?mt.parse:mt.parseInline}},uo=new Set(["options","parser"]),po=new Set(["options","rules","lexer"]),ho=new Set(["options","block"]);function Pt(t,n){if(Array.isArray(n))for(let e=0;e<n.length;e++)t.push(n[e]);else t.push(n)}var fo=class{#e=0;defaults=kr();options=this.setOptions;parse=this.#t(!0);parseInline=this.#t(!1);Parser=mt;Renderer=Zn;TextRenderer=Cr;Lexer=gt;Tokenizer=Tt;Hooks=Xt;constructor(...t){this.use(...t)}walkTokens(t,n){return this.walkTokensWithExtensions(t,n,this.defaults.extensions)}walkTokensWithExtensions(t,n,e){let r=[];for(let s of t)switch(Pt(r,n.call(this,s)),s.type){case"table":{let o=s;for(let a of o.header)Pt(r,this.walkTokensWithExtensions(a.tokens,n,e));for(let a of o.rows)for(let l of a)Pt(r,this.walkTokensWithExtensions(l.tokens,n,e));break}case"list":{let o=s;Pt(r,this.walkTokensWithExtensions(o.items,n,e));break}default:{let o=s,a=e?.childTokens&&Object.hasOwn(e.childTokens,o.type)?e.childTokens[o.type]:void 0;a?a.forEach(l=>{if(o[l]){let c=o[l].flat(1/0);Pt(r,this.walkTokensWithExtensions(c,n,e))}}):o.tokens&&Pt(r,this.walkTokensWithExtensions(o.tokens,n,e))}}return r}use(...t){let n=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(e=>{let r={...e};if(r.async=this.defaults.async||r.async||!1,e.extensions&&(e.extensions.forEach(s=>{if(!s.name)throw new Error("extension name required");if("renderer"in s&&s.renderer){let o=s.renderer,a=n.renderers[s.name];a?n.renderers[s.name]=function(...l){let c=o.apply(this,l);return c===!1&&(c=a.apply(this,l)),c}:n.renderers[s.name]=o}if("tokenizer"in s&&s.tokenizer){if(!s.level||s.level!=="block"&&s.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=n[s.level];o?o.unshift(s.tokenizer):n[s.level]=[s.tokenizer],s.start&&(s.level==="block"?n.startBlock?n.startBlock.push(s.start):n.startBlock=[s.start]:s.level==="inline"&&(n.startInline?n.startInline.push(s.start):n.startInline=[s.start]))}"childTokens"in s&&s.childTokens&&(n.childTokens[s.name]=s.childTokens)}),r.extensions=n),e.renderer){let s=this.defaults.renderer||new Zn(this.defaults);for(let o in e.renderer){if(!(o in s)||o in Object.prototype)throw new Error(`renderer '${o}' does not exist`);if(uo.has(o))continue;let a=o,l=e.renderer[a];if(l===void 0)continue;let c=s[a];s[a]=(...b)=>{let d=l.apply(s,b);return d===!1&&(d=c.apply(s,b)),d===!1?"":d??""}}r.renderer=s}if(e.tokenizer){let s=this.defaults.tokenizer||new Tt(this.defaults);for(let o in e.tokenizer){if(!(o in s)||o in Object.prototype)throw new Error(`tokenizer '${o}' does not exist`);if(po.has(o))continue;let a=o,l=e.tokenizer[a];if(l===void 0)continue;let c=s[a];s[a]=(...b)=>{let d=l.apply(s,b);return d===!1&&(d=c.apply(s,b)),d}}r.tokenizer=s}if(e.hooks){let s=this.defaults.hooks||new Xt;for(let o in e.hooks){if(!(o in s)||o in Object.prototype)throw new Error(`hook '${o}' does not exist`);if(ho.has(o))continue;let a=o,l=e.hooks[a];if(l===void 0)continue;let c=s[a];if(Xt.passThroughHooks.has(o)){let b=Xt.passThroughHooksRespectAsync.has(o);s[a]=function(d){let g=(this&&typeof this=="object"?"options"in this&&this.options?this:"lexer"in this?this.lexer?.options?.hooks:void 0:void 0)??s;if(b&&g.options.async)return(async()=>{let A=await l.call(g,d);return c.call(g,A)})();let T=l.call(g,d);return c.call(g,T)}}else s[a]=function(...b){let d=this&&typeof this=="object"&&this.options?this:s;if(d.options.async)return(async()=>{let T=await l.apply(d,b);return T===!1&&(T=await c.apply(d,b)),T})();let g=l.apply(d,b);return g===!1&&(g=c.apply(d,b)),g}}r.hooks=s}if(e.walkTokens){let s=this.defaults.walkTokens,o=e.walkTokens;r.walkTokens=function(a){let l=[];return Pt(l,o.call(this,a)),s&&Pt(l,s.call(this,a)),l}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,n){return gt.lex(t,n??this.defaults)}parser(t,n){return mt.parse(t,n??this.defaults)}#t(t){return(n,e)=>{let r={...e},s={...this.defaults,...r},o=this.#n(!!s.silent,!!s.async);if(this.defaults.async===!0&&r.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof n>"u"||n===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof n!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(s.hooks&&((s.async||this.#e||s.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(s.hooks)===Xt.prototype&&(s.hooks=Object.assign(Object.create(Xt.prototype),s.hooks)),s.hooks.options=s,s.hooks.block=t),s.async)return(async()=>{let l=s.hooks?await s.hooks.preprocess(n):n,c=await(s.hooks?await s.hooks.provideLexer(t):t?gt.lex:gt.lexInline)(l,s),b=s.hooks?await s.hooks.processAllTokens(c):c;s.walkTokens&&await Promise.all(this.walkTokensWithExtensions(b,s.walkTokens,s.extensions));let d=await(s.hooks?await s.hooks.provideParser(t):t?mt.parse:mt.parseInline)(b,s);return s.hooks?await s.hooks.postprocess(d):d})().catch(o);let a=s.hooks;try{a&&(this.#e++,n=a.preprocess(n));let l=(s.hooks?s.hooks.provideLexer(t):t?gt.lex:gt.lexInline)(n,s);s.hooks&&(l=s.hooks.processAllTokens(l)),s.walkTokens&&this.walkTokensWithExtensions(l,s.walkTokens,s.extensions);let c=(s.hooks?s.hooks.provideParser(t):t?mt.parse:mt.parseInline)(l,s);return s.hooks&&(c=s.hooks.postprocess(c)),c}catch(l){return o(l)}finally{a&&this.#e--}}}#n(t,n){return e=>{let r=e instanceof Error?e:new Error(String(e)),s=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(t){let o="<p>An error occurred:</p><pre>"+Ye(s,!0)+"</pre>";return n?Promise.resolve(o):o}try{r.message=s}catch{}if(n)return Promise.reject(r);throw r}}},Kt=new fo;function me(t,n){return Kt.parse(t,n)}function go(t,n){return Kt.parseInline(t,n)}me.options=me.setOptions=function(t){return Kt.setOptions(t),me.defaults=Kt.defaults,xs(me.defaults),me};me.getDefaults=kr;me.defaults=Qt;function mo(...t){return Kt.use(...t),me.defaults=Kt.defaults,xs(me.defaults),me}me.use=mo;me.walkTokens=function(t,n){return Kt.walkTokens(t,n)};me.parseInline=go;me.Parser=mt;me.parser=mt.parse;me.Renderer=Zn;me.TextRenderer=Cr;me.Lexer=gt;me.lexer=gt.lex;me.Tokenizer=Tt;me.Hooks=Xt;me.parse=me;var ic=me.options,ac=me.setOptions,oc=me.walkTokens,lc=me.parseInline;var cc=mt.parse,uc=gt.lex;function bo(t,n){this.v=t,this.k=n}function zs(t,n){(n==null||n>t.length)&&(n=t.length);for(var e=0,r=Array(n);e<n;e++)r[e]=t[e];return r}function xo(t,n){var e=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(e==null||e===(typeof Symbol<"u"&&[][Symbol.iterator])||e===[]["@@iterator"]))return t;if(e!=null){var r,s,o,a,l=[],c=!0,b=!1;try{if(o=(e=e.call(t)).next,n===0){if(Object(e)!==e)return;c=!1}else for(;!(c=(r=o.call(e)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(d){b=!0,s=d}finally{try{if(!c&&(a=e.return)!=null&&(a=a.call(e),Object(a)!==a))return}finally{if(b)throw s}}return l}}function wo(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ko(t,n){return xo(t,n)||yo(t,n)||wo()}function yo(t,n){if(t){if(typeof t=="string")return zs(t,n);var e={}.toString.call(t).slice(8,-1);return e==="Object"&&t.constructor&&(e=t.constructor.name),e==="Map"||e==="Set"?Array.from(t):e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?zs(t,n):void 0}}function Xn(t){var n,e;function r(o,a){try{var l=t[o](a),c=l.value,b=c instanceof bo;Promise.resolve(b?c.v:c).then(function(d){if(b){var g=o==="return"&&c.k?o:"next";if(!c.k||d.done)return r(g,d);d=t[g](d).value}s(!!l.done,d)},function(d){r("throw",d)})}catch(d){s(2,d)}}function s(o,a){o===2?n.reject(a):n.resolve({value:a,done:o}),(n=n.next)?r(n.key,n.arg):e=null}this._invoke=function(o,a){return new Promise(function(l,c){var b={key:o,arg:a,resolve:l,reject:c,next:null};e?e=e.next=b:(n=e=b,r(o,a))})},typeof t.return!="function"&&(this.return=void 0)}Xn.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},Xn.prototype.next=function(t){return this._invoke("next",t)},Xn.prototype.throw=function(t){return this._invoke("throw",t)},Xn.prototype.return=function(t){return this._invoke("return",t)};var So=Object.entries,_o=Object.keys,Ao=Object.setPrototypeOf,Qs=Object.getPrototypeOf,Js=Object.getOwnPropertyDescriptor,je=Object.freeze,De=Object.seal,Jt=Object.create,ei=Reflect.apply,vo=Reflect.construct,Se={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Fe=Te(Array.prototype.forEach),Eo=Te(Array.prototype.lastIndexOf),$s=Te(Array.prototype.pop),en=Te(Array.prototype.push),Ur=Te(Array.prototype.slice),To=Te(Array.prototype.splice),xn=Array.isArray,Kn=Hr(Set),Qn=Te(Set.prototype.add),bn=Te(Set.prototype.has),Ro=Te(Set.prototype.delete),No=Hr(Map),Bs=Te(Map.prototype.get),Us=Te(Map.prototype.set),lt=Te(String.prototype.toLowerCase),Ir=Te(String.prototype.toString),Oo=Te(String.prototype.match),mn=Te(String.prototype.replace),Ke=Te(String.prototype.indexOf),Mo=Te(String.prototype.trim),Co=Te(Number.prototype.toString),Io=Te(Boolean.prototype.toString),Hs=typeof BigInt>"u"?null:Te(BigInt.prototype.toString),Fs=typeof Symbol>"u"?null:Te(Symbol.prototype.toString),Qe=Te(Object.prototype.hasOwnProperty),On=Te(Object.prototype.toString),Lo=RegExp.prototype.test,$e=function(n,e){return n instanceof RegExp&&(n.lastIndex=0),ei(Lo,n,[e])},kt=Hr(TypeError);function Te(t){return function(n){for(var e=arguments.length,r=new Array(e>1?e-1:0),s=1;s<e;s++)r[s-1]=arguments[s];return ei(t,n,r)}}function Hr(t){return function(){for(var n=arguments.length,e=new Array(n),r=0;r<n;r++)e[r]=arguments[r];return vo(t,e)}}function le(t,n){let e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:lt;if(Ao(t,null),!xn(n))return t;let r=n.length;for(;r--;){let s=n[r];t[typeof s=="string"?e(s):s]=!0}return t}function Do(t){let n=[];for(let e=0;e<t.length;e++)n[e]=Qe(t,e)?t[e]:null;return n}function Jn(t){let n=Jt(null);for(let r of So(t)){var e=ko(r,2);let s=e[0],o=e[1];xn(o)?n[s]=Do(o):o&&typeof o=="object"&&o.constructor===Object?n[s]=Jn(o):n[s]=o}return n}function Mn(t){let n=Jt(null),e=_o(t),r=e.length;for(;r--;)n[e[r]]=t[e[r]];return n}function Po(t){switch(typeof t){case"string":return t;case"number":return Co(t);case"boolean":return Io(t);case"bigint":return Hs?Hs(t):"0";case"symbol":return Fs?Fs(t):"Symbol()";case"undefined":return On(t);case"function":case"object":{if(t===null)return On(t);let n=t,e=ct(n,"toString");if(typeof e=="function"){let r=e(n);return typeof r=="string"?r:On(r)}return On(t)}default:return On(t)}}function ct(t,n){for(;t!==null;){let r=Js(t,n);if(r){if(r.get)return Te(r.get);if(typeof r.value=="function")return Te(r.value)}t=Qs(t)}function e(){return null}return e}function zo(t,n){for(;t!==null;){let e=Js(t,n);if(e)return e.get?Te(e.get):null;t=Qs(t)}return null}function $o(t){if(!t)return!1;try{return $e(t,""),!0}catch{return!1}}var js=je(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Lr=je(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Dr=je(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Bo=je(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Pr=je(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Uo=je(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","none"]),Ws=je(["#text"]),Gs=je(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),zr=je(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),qs=je(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Yn=je(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Ho=De(/{{[\w\W]*|^[\w\W]*}}/g),Fo=De(/<%[\w\W]*|^[\w\W]*%>/g),jo=De(/\${[\w\W]*/g),Zs=De(/{{|}}|\${|<%|%>/),Wo=De(/[{}%$<]+$/g),Go=De(/[^\t\n\f\r ]/),Vs=De(/\u0000/g),qo=De(/^data-[\-\w.\u00B7-\uFFFF]+$/),Zo=De(/^aria-[\-\w]+$/),Xs=De(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Vo=De(/^(?:\w+script|data):/i),Xo=De(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Yo=De(/^html$/i),Ko=De(/^[a-z][.\w]*(-[.\w]+)+$/i),$r=De(/<[/\w!]/g),Qo=De(/<[/\w]/g),Jo=De(/<[/\w]|^-?>|--!?>|<!-$/g),el=De(/<\/no(script|embed|frames)/i),Ys=De(/\/>/i),tl=De(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),nl=De(/^[\r\n\t ]+/);function rl(t){let n=t.getAttributes,e=t.getChildNodes,r=t.getParentNode,s=t.getShadowRoot,o=t.removeChild,a=t.MutationObserver,l=t.readNodeType,c=t.readNodeName,b=t.isDocumentFragment,d=t.stripAttributeNode,g=t.isPatchLinkageAttribute,T=t.transformCase,A=t.isAllowedAttribute,N=t.isSafeForXml,j=t.getRemoved,P=t.createNodeIterator,k=t.sanitizeNode,R=t.runShadowNodeHooks,B=null,H=null,ce=function(){return{visitedNodes:B,returnCounts:H}},_e=function(){B=Kn(),H=No()},ee=function(_){B=_.visitedNodes,H=_.returnCounts},re=function(_,M){let W=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,F=[_];for(;F.length>0;){let be=F.pop();if(M(be)===!1)continue;if(W&&l(be)===Se.element){let He=s(be);b(He)&&F.push(He)}let Re=e(be);if(Re)for(let He=Re.length-1;He>=0;--He)F.push(Re[He])}},Ae=function(_,M){let W=n(_);if(W)for(let F=W.length-1;F>=0;--F){let be=W[F],Re=be&&be.name;typeof Re=="string"&&!(M&&A(Re))&&d(_,be,Re)}},Oe=function(_){re(_,M=>{l(M)===Se.element&&Ae(M,!0)})},We=function(_){Oe(_);let M=e(_);M&&Fe(Ur(M),W=>{try{o(_,W)}catch{}}),l(_)===Se.element&&Ae(_,!1)},ke=function(_){let M=[];return re(_,W=>{M.push(W)},!0),M},Pe=function(_){let M=null;return a&&Fe(_,W=>{l(W)===Se.element&&T(c(W))==="selectedcontent"&&(M=M||new a(()=>{}),M.observe(W,{childList:!0}))}),M},ie=function(_){Fe(_.takeRecords(),M=>{Fe(M.addedNodes,Oe),Fe(M.removedNodes,Oe)}),_.disconnect()},ye=function(_,M){let W=Kn();Fe(ke(_),F=>{l(F)===Se.element&&Qn(W,F)}),Fe(M,F=>{l(F)===Se.element&&!bn(W,F)&&Ae(F,!0)})},m=function(_,M){let W=!1;return Fe(j(),F=>{F.element&&(W=W||F.element===_,Oe(F.element))}),ye(_,M),W},E=function(_,M){We(_),m(_,M)},O=8,L="the tree kept changing during in-place sanitization; refusing to return it",X=function(_){if(!B)return;Qn(B,_);let M=Bs(H,_);if(M!==void 0){if(M>=O)throw kt(L);Us(H,_,M+1)}},ue=function(_){B&&(Ro(B,_),Bs(H,_)===void 0&&Us(H,_,0))},Me=function(_,M,W,F){let be=P(_),Re;for(;Re=be.nextNode();)!bn(F,Re)||bn(B,Re)||(M&&R(Re),k(Re,W))};return{saveTracking:ce,startTracking:_e,restoreTracking:ee,markVisited:X,unmarkVisited:ue,neutralizeSubtree:Oe,neutralizePatchLinkage:function(_){N()&&re(_,M=>{let W=l(M);if(W===Se.processingInstruction||W===Se.comment&&$e(Qo,M.data)){let F=M===_?null:r(M);return F&&(en(j(),{element:M}),o(F,M)),!1}if(W===Se.element){let F=M,be=T(c(M));try{F.hasAttribute&&F.hasAttribute("patchsrc")&&F.removeAttribute("patchsrc"),F.hasAttribute&&F.hasAttribute("for")&&g("for",be)&&F.removeAttribute("for")}catch{}}return!0})},collectLiveNodes:ke,observeMirrorTargets:Pe,neutralizeMirrorCopies:ie,sanitizeUnvisitedNodes:function(_,M){let W=B,F=null,be=()=>(F||(F=Kn(),Fe(M,Re=>{Qn(F,Re)})),F);for(let Re=0;;Re++){let He=ke(_),pe=[_],yt=!1;if(Fe(He,Ve=>{l(Ve)===Se.documentFragment?en(pe,Ve):!yt&&!bn(W,Ve)&&(yt=bn(be(),Ve))}),!yt)return;if(Re>=O)throw kt(L);Fe(pe,(Ve,Nt)=>{Me(Ve,Nt>0,_,be())})}},neutralizeDiscarded:m,failClosed:E}}var sl=je(le({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),il=je(le({},["textarea","title"])),al=je(le({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),ol=function(){return typeof window>"u"?null:window},ll=function(n,e){if(typeof n!="object"||typeof n.createPolicy!="function")return null;let r=null,s="data-tt-policy-suffix";e&&e.hasAttribute(s)&&(r=e.getAttribute(s));let o="dompurify"+(r?"#"+r:"");try{return n.createPolicy(o,{createHTML(a){return a},createScriptURL(a){return a}})}catch{return console.warn("TrustedTypes policy "+o+" could not be created."),null}},Ks=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},zt=function(n,e,r,s){return Qe(n,e)&&xn(n[e])?le(s.base?Mn(s.base):{},n[e],s.transform):r},Br=function(n,e,r){let s=Qe(n,e)?n[e]:void 0;return s&&typeof s=="object"?Jn(s):r};function ti(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ol(),n=w=>ti(w);if(n.version="3.5.2",n.removed=[],!t||!t.document||t.document.nodeType!==Se.document||!t.Element)return n.isSupported=!1,n;let e=t.document,r=e,s=t.HTMLTemplateElement,o=t.Node,a=t.Element,l=t.NodeFilter,c=t.DOMParser,b=t.MutationObserver,d=t.trustedTypes,g=a.prototype,T=ct(g,"removeChild"),A=ct(g,"removeAttributeNode"),N=ct(g,"nextSibling"),j=ct(g,"closest"),P=ct(g,"childNodes"),k=ct(g,"parentNode"),R=ct(g,"shadowRoot"),B=ct(g,"attributes"),H=o&&o.prototype?ct(o.prototype,"nodeType"):null,ce=o&&o.prototype?ct(o.prototype,"nodeName"):null,_e=o&&o.prototype?ct(o.prototype,"ownerDocument"):null,ee=function(i){return H?H(i):i.nodeType},re=function(i){return ce?ce(i):i.nodeName},Ae=r.currentScript,Oe=Ae&&ce&&lt(ce(Ae))==="script"?Ae:null,We=zo(g,"namespaceURI"),ke=function(i){return We?We(i):i.namespaceURI},Pe=function(i){return ee(i)===Se.element?B(i):null};if(typeof s=="function"){let w=e.createElement("template");w.content&&w.content.ownerDocument&&(e=w.content.ownerDocument)}let ie,ye="",m,E=!1,O=0,L=function(){if(O>0)throw kt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},X=function(i,p){L(),O++;try{return ie[i](p)}finally{O--}},ue=function(i){return X("createHTML",i)},Me=function(i){return X("createScriptURL",i)},se=function(i){return ie&&Xe?ue(i):i},_=function(){return E||(m=ll(d,Oe),E=!0),m},M=e,W=M.implementation,F=M.createNodeIterator,be=M.createDocumentFragment,Re=M.getElementsByTagName,He=r.importNode,pe=Ks();n.isSupported=!!W&&typeof W.createDocument=="function";let yt=Ho,Ve=Fo,Nt=jo,Je=qo,rn=Zo,Bt=Vo,Be=Xo,K=Ko,Ut=Xs,V=null,de=le({},[...js,...Lr,...Dr,...Pr,...Ws]),he=null,tt=le({},[...Gs,...zr,...qs,...Yn]),Ge=null,it=null,v=null,D=null,u=null,h=!0,I=!0,y=!1,te=!0,q=!1,C=!0,Z=!1,ae=!1,xe=null,ve=null,Q=!1,fe=!1,Ee=!1,Xe=!1,ut=!0,bt=!1,Le="user-content-",xt=!0,qe=!1,nt=null,pt=!1,dt=null,yn=le({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),Ht=null,Ot=le({},["audio","video","img","source","image","track"]),ht=null,Mt=le({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Ze="http://www.w3.org/1998/Math/MathML",et="http://www.w3.org/2000/svg",Ne="http://www.w3.org/1999/xhtml",St=Ne,Sn=null,Ft=le({},[Ze,et,Ne],Ir),jt=je(le({},["mi","mo","mn","ms","mtext"])),Wt=null,Dn=je(le({},["annotation-xml"])),sn=null,Pn=je(Jt(null)),at=le({},["title","style","font","a","script"]),rt=null,an=["application/xhtml+xml","text/html"],or="text/html",Ce=null,Gt=null,on=null,zn=e.createElement("form"),_n=function(i){return i instanceof RegExp||i instanceof Function},ln=function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!i||typeof i!="object")&&(i={}),i=Jn(i),rt=an.indexOf(i.PARSER_MEDIA_TYPE)===-1?or:i.PARSER_MEDIA_TYPE,Ce=rt==="application/xhtml+xml"?Ir:lt,V=zt(i,"ALLOWED_TAGS",de,{transform:Ce}),he=zt(i,"ALLOWED_ATTR",tt,{transform:Ce}),Sn=zt(i,"ALLOWED_NAMESPACES",Ft,{transform:Ir}),ht=zt(i,"ADD_URI_SAFE_ATTR",Mt,{transform:Ce,base:Mt}),Ht=zt(i,"ADD_DATA_URI_TAGS",Ot,{transform:Ce,base:Ot}),dt=zt(i,"FORBID_CONTENTS",yn,{transform:Ce}),it=zt(i,"FORBID_TAGS",Jt(null),{transform:Ce}),v=zt(i,"FORBID_ATTR",Jt(null),{transform:Ce}),pt=Qe(i,"USE_PROFILES")?i.USE_PROFILES&&typeof i.USE_PROFILES=="object"?Jn(i.USE_PROFILES):i.USE_PROFILES:!1,h=i.ALLOW_ARIA_ATTR!==!1,I=i.ALLOW_DATA_ATTR!==!1,y=i.ALLOW_UNKNOWN_PROTOCOLS||!1,te=i.ALLOW_SELF_CLOSE_IN_ATTR!==!1,q=i.SAFE_FOR_TEMPLATES||!1,C=i.SAFE_FOR_XML!==!1,Z=i.WHOLE_DOCUMENT||!1,fe=i.RETURN_DOM||!1,Ee=i.RETURN_DOM_FRAGMENT||!1,Xe=i.RETURN_TRUSTED_TYPE||!1,Q=i.FORCE_BODY||!1,ut=i.SANITIZE_DOM!==!1,bt=i.SANITIZE_NAMED_PROPS||!1,xt=i.KEEP_CONTENT!==!1,qe=i.IN_PLACE||!1,Ut=$o(i.ALLOWED_URI_REGEXP)?i.ALLOWED_URI_REGEXP:Xs,St=typeof i.NAMESPACE=="string"?i.NAMESPACE:Ne,Wt=Br(i,"MATHML_TEXT_INTEGRATION_POINTS",jt),sn=Br(i,"HTML_INTEGRATION_POINTS",Dn);let p=Br(i,"CUSTOM_ELEMENT_HANDLING",Pn);if(Ge=Jt(null),Qe(p,"tagNameCheck")&&_n(p.tagNameCheck)&&(Ge.tagNameCheck=p.tagNameCheck),Qe(p,"attributeNameCheck")&&_n(p.attributeNameCheck)&&(Ge.attributeNameCheck=p.attributeNameCheck),Qe(p,"allowCustomizedBuiltInElements")&&typeof p.allowCustomizedBuiltInElements=="boolean"&&(Ge.allowCustomizedBuiltInElements=p.allowCustomizedBuiltInElements),De(Ge),q&&(I=!1),Ee&&(fe=!0),pt&&((Qe(i,"ALLOWED_TAGS")||Qe(i,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),V=le({},Ws),he=Jt(null),pt.html===!0&&(le(V,js),le(he,Gs)),pt.svg===!0&&(le(V,Lr),le(he,zr),le(he,Yn)),pt.svgFilters===!0&&(le(V,Dr),le(he,zr),le(he,Yn)),pt.mathMl===!0&&(le(V,Pr),le(he,qs),le(he,Yn))),D=null,u=null,Qe(i,"ADD_TAGS")&&(typeof i.ADD_TAGS=="function"?D=i.ADD_TAGS:xn(i.ADD_TAGS)&&(V===de&&(V=Mn(V)),le(V,i.ADD_TAGS,Ce))),Qe(i,"ADD_ATTR")&&(typeof i.ADD_ATTR=="function"?u=i.ADD_ATTR:xn(i.ADD_ATTR)&&(he===tt&&(he=Mn(he)),le(he,i.ADD_ATTR,Ce))),Qe(i,"ADD_FORBID_CONTENTS")&&xn(i.ADD_FORBID_CONTENTS)&&(dt===yn&&(dt=Mn(dt)),le(dt,i.ADD_FORBID_CONTENTS,Ce)),xt&&(V["#text"]=!0),Z&&le(V,["html","head","body"]),V.table&&(V.tbody=!0,delete it.tbody),i.TRUSTED_TYPES_POLICY){if(typeof i.TRUSTED_TYPES_POLICY.createHTML!="function")throw kt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof i.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw kt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let f=ie;ie=i.TRUSTED_TYPES_POLICY;try{ye=ue("")}catch(x){throw ie=f,x}}else i.TRUSTED_TYPES_POLICY===null?(ie=void 0,ye=""):(ie===void 0&&(ie=_()),ie&&typeof ye=="string"&&(ye=ue("")));Gt=je(i)},$n=le({},[...Lr,...Dr,...Bo]),Bn=le({},[...Pr,...Uo]),lr=function(i,p,f){return p===Ne?i==="svg":p===Ze?i==="svg"&&(f==="annotation-xml"||Wt[f]):!!$n[i]},Ct=function(i,p,f){return p===Ne?i==="math":p===et?i==="math"&&sn[f]:!!Bn[i]},ot=function(i,p,f){return p===et&&!sn[f]||p===Ze&&!Wt[f]?!1:!Bn[i]&&(at[i]||!$n[i])},cr=function(i){let p=ke(i),f=lt(re(i)),x=k(i),G=St,Y="template";return x&&ee(x)===Se.element&&(G=ke(x),Y=lt(re(x))),Sn[p]?p===et?lr(f,G,Y):p===Ze?Ct(f,G,Y):p===Ne?ot(f,G,Y):rt==="application/xhtml+xml":!1},ft=function(i){en(n.removed,{element:i}),$.unmarkVisited(i);let p=i?k(i):null;if(!p)throw kt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");T(p,i)},qt=function(i,p,f){try{A(i,p)}catch{try{i.removeAttribute(f)}catch{}}},It=function(i,p,f){if(!f)try{f=p.getAttributeNode(i)}catch{f=null}if(en(n.removed,{attribute:f||null,from:p}),f)qt(p,f,i);else try{p.removeAttribute(i)}catch{}if(i==="is")if(fe||Ee)try{ft(p)}catch{}else try{p.setAttribute(i,"")}catch{}},S=function(i,p){return C?i==="patchsrc"?!0:i==="for"&&p!=="label"&&p!=="output":!1},$=rl({getAttributes:B,getChildNodes:P,getParentNode:k,getShadowRoot:R,removeChild:T,MutationObserver:b,readNodeType:ee,readNodeName:re,isDocumentFragment:w=>un(w),stripAttributeNode:qt,isPatchLinkageAttribute:S,transformCase:w=>Ce(w),isAllowedAttribute:w=>!!he[Ce(w)],isSafeForXml:()=>C,getRemoved:()=>n.removed,createNodeIterator:w=>Ie(w),sanitizeNode(w,i){Fn(w,i)},runShadowNodeHooks(w){wt(pe.uponSanitizeShadowNode,w,null)}}),ge=function(i){let p=P(i)[0];p&&lt(re(p))==="remove"&&ft(p)},ne=function(i){let p=null,f=null;if(Q)i="<remove></remove>"+i;else{let Y=Oo(i,nl);f=Y&&Y[0]}rt==="application/xhtml+xml"&&St===Ne&&(i='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+i+"</body></html>");let x=ie?ue(i):i;if(St===Ne)try{p=new c().parseFromString(x,rt)}catch{}if(!p||!p.documentElement){p=W.createDocument(St,"template",null);try{p.documentElement.innerHTML=x}catch{}}let G=p.body||p.documentElement;return Q&&ge(G),i&&f&&G.insertBefore(e.createTextNode(f),G.childNodes[0]||null),St===Ne?Re.call(p,Z?"html":"body")[0]:Z?p.documentElement:G},Ie=function(i){let p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,f=_e?_e(i):i.ownerDocument;return F.call(f||i,i,(p?0:l.SHOW_ELEMENT)|l.SHOW_COMMENT|l.SHOW_TEXT|l.SHOW_PROCESSING_INSTRUCTION|l.SHOW_CDATA_SECTION,null)},Ue=function(i){return i=mn(i,yt," "),i=mn(i,Ve," "),i=mn(i,Nt," "),i},ze=function(i){var p;ur(i);let f=(p=i.querySelectorAll)===null||p===void 0?void 0:p.call(i,"template");f&&Fe(f,x=>{un(x.content)&&ze(x.content)})},_t="table,tbody,thead,tfoot,tr,colgroup",At="caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr",cn=le({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Mi=function(i){var p;if(rt==="application/xhtml+xml")return;let f=(p=i.querySelectorAll)===null||p===void 0?void 0:p.call(i,_t);!f||f.length===0||Fe(f,x=>{Fe(Ur(P(x)),G=>{let Y=ee(G);if(!(Y===Se.text?$e(Go,G.data):Y===Se.element&&!cn[lt(re(G))]))return;let U=x;for(;U&&lt(re(U))!=="table";)U=U===i?null:k(U);let J=U&&U!==i?k(U):null;if(J)try{J.insertBefore(G,U)}catch{}})})},Ci=function(i){var p;if(rt==="application/xhtml+xml")return!1;let f=(p=i.querySelectorAll)===null||p===void 0?void 0:p.call(i,At);if(!f||f.length===0)return!1;let x=!1;return Fe(f,G=>{if(x)return;let Y=k(G),U=Y&&ee(Y)===Se.element?j(Y,"table,caption,td,th"):null;U&&lt(re(U))!=="table"&&(x=!0)}),x},Ii="{}%$<",Li="{}%>",Di=function(i,p){return Ke(i,"{")!==-1&&Ke(p,"{")!==-1||Ke(i,"}")!==-1&&Ke(p,"}")!==-1||Ke(i,"$")!==-1&&Ke(p,"{")!==-1||Ke(i,"<")!==-1&&Ke(p,"%")!==-1||Ke(i,"%")!==-1&&Ke(p,">")!==-1},ur=function(i){Mi(i),i.normalize();let p=Ie(i,!0),f=null,x=[],G="",Y="",U=p.nextNode();for(;U;){let J=U.data;if($e(Vs,J)&&(J=mn(J,Vs,""),U.data=J),$e(Zs,J)&&(J=Ue(J),U.data=J),J&&ee(U)===Se.text){let Lt=J[0],Zt=J.slice(-1);if(Ke(Ii,Zt)!==-1&&(G+=Zt,en(x,U)),Ke(Li,Lt)!==-1&&(Y+=Lt),f){let st=f.data,vt=st[st.length-1]+J[0];$e(Zs,vt)&&(f.data=Ue(st+J[0]))}f=U}U=p.nextNode()}Di(G,Y)&&Ci(i)&&Fe(x,J=>{J.data=mn(J.data,Wo,"")})},Un=function(i){let p=ce?ce(i):null;return typeof p!="string"||Ce(p)!=="form"?!1:typeof i.nodeName!="string"||typeof i.textContent!="string"||typeof i.removeChild!="function"||i.attributes!==B(i)||typeof i.removeAttribute!="function"||typeof i.removeAttributeNode!="function"||typeof i.getAttributeNode!="function"||typeof i.setAttribute!="function"||typeof i.namespaceURI!="string"||typeof i.insertBefore!="function"||typeof i.hasChildNodes!="function"||i.nodeType!==H(i)||i.childNodes!==P(i)},Qr=function(i){if(!H||typeof i!="object"||i===null)return null;try{let p=H(i);return typeof p=="number"?p:null}catch{return null}},un=function(i){return Qr(i)===Se.documentFragment},pn=function(i){return Qr(i)!==null};function wt(w,i,p){w.length!==0&&Fe(w,f=>{f.call(n,i,p,Gt)})}let Pi=function(i,p){let f=!!al[p],x=!!sl[p];return!f&&!x&&!il[p]||ke(i)!==Ne?!1:f?i.hasChildNodes():pn(i.firstElementChild)?!0:x&&typeof i.textContent=="string"&&$e($r,i.textContent)},zi=function(i,p,f,x){return!!(C&&f===Se.element&&!(p==="body"&&k(i)===x)&&i.hasChildNodes()&&!pn(i.firstElementChild)&&$e($r,i.textContent)&&$e($r,i.innerHTML)||C&&f===Se.element&&Pi(i,p)||f===Se.processingInstruction||C&&f===Se.comment&&$e(Jo,i.data))},Hn=function(i,p){if(i instanceof RegExp)return $e(i,p);if(i instanceof Function){for(var f=arguments.length,x=new Array(f>2?f-2:0),G=2;G<f;G++)x[G-2]=arguments[G];return!!i(p,...x)}return!1},$i=function(i,p,f){if(!it[p]&&ts(p)&&Hn(Ge.tagNameCheck,p))return!1;if(xt&&!dt[p]&&!dt[lt(p)]){let x=k(i),G=P(i);if(G&&x&&i!==f){let Y=G.length;for(let U=Y-1;U>=0;--U)x.insertBefore(G[U],N(i))}}return ft(i),!0},Jr=function(i,p,f,x){return i.length===0?p:p===f||p===x?Mn(p):p},An=function(i,p){return i===p||k(i)!==null?!1:(qe&&$.neutralizeSubtree(i),$.unmarkVisited(i),!0)},Bi=function(i,p){if($.markVisited(i),wt(pe.beforeSanitizeElements,i,null),An(i,p))return!0;if(Un(i))return ft(i),!0;let f=Ce(re(i)),x=ee(i);if(V=Jr(pe.uponSanitizeElement,V,de,xe),wt(pe.uponSanitizeElement,i,{tagName:f,allowedTags:V}),An(i,p))return!0;if(zi(i,f,x,p))return ft(i),!0;if((it[f]||!V[f]&&!(D&&D(f)))&&$i(i,f,p))return!0;if(x===Se.element&&!cr(i)||(f==="noscript"||f==="noembed"||f==="noframes")&&$e(el,i.innerHTML))return ft(i),!0;if(q&&x===Se.text){let G=i.textContent,Y=Ue(G);G!==Y&&(en(n.removed,{element:i.cloneNode()}),i.textContent=Y)}return wt(pe.afterSanitizeElements,i,null),An(i,p)},es=function(i,p,f){if(v[p]||S(p,i)||ut&&(p==="id"||p==="name")&&(f in e||f in zn))return!1;if(I&&$e(Je,p)||h&&$e(rn,p))return!0;if(!(he[p]||u&&u(p,i)))return ts(i)&&Hn(Ge.tagNameCheck,i)&&Hn(Ge.attributeNameCheck,p,i)||p==="is"&&Ge.allowCustomizedBuiltInElements&&Hn(Ge.tagNameCheck,f);if(ht[p])return!0;let x=mn(f,Be,"");return $e(Ut,x)||(p==="src"||p==="xlink:href"||p==="href")&&i!=="script"&&Ke(f,"data:")===0&&Ht[i]||y&&!$e(Bt,x)?!0:!f},Ui=le({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),ts=function(i){return!Ui[lt(i)]&&$e(K,i)},Hi=function(i,p,f,x){if(ie&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!f)switch(d.getAttributeType(i,p)){case"TrustedHTML":return ue(x);case"TrustedScriptURL":return Me(x)}return x},Fi=function(i,p,f,x){try{return f?i.setAttributeNS(f,p,x):i.setAttribute(p,x),Un(i)?(ft(i),!1):!0}catch{return It(p,i),!1}},ns=function(i,p){return C&&$e(tl,p)?!0:lt(i)==="attributename"&&Ke(p,"href")!==-1},ji=function(i,p){if(wt(pe.beforeSanitizeAttributes,i,null),An(i,p))return;let f=Pe(i);if(!f||Un(i))return;he=Jr(pe.uponSanitizeAttribute,he,tt,ve);let x={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:he,forceKeepAttr:void 0},G=f.length,Y=Ce(re(i));for(;G--;){let U=f[G];if(!U)continue;let J=U.name,Lt=U.namespaceURI,Zt=U.value,st=Ce(J),vt=Zt,we=J==="value"?vt:Mo(vt),Dt=!1;if(x.attrName=st,x.attrValue=we,x.keepAttr=!0,x.forceKeepAttr=void 0,wt(pe.uponSanitizeAttribute,i,x),we=x.attrValue,bt&&(st==="id"||st==="name")&&Ke(we,Le)!==0&&(It(J,i,U),we=Le+we,Dt=!0),ns(J,we)){It(J,i,U);continue}if(!x.forceKeepAttr){if(!x.keepAttr){It(J,i,U);continue}if(!te&&$e(Ys,we)){It(J,i,U);continue}if(q&&(we=Ue(we)),!es(Y,st,we)){It(J,i,U);continue}we=Hi(Y,st,Lt,we),we!==vt&&Fi(i,J,Lt,we)&&Dt&&$s(n.removed)}}wt(pe.afterSanitizeAttributes,i,null),An(i,p)},Fn=function(i,p){Bi(i,p),ji(i,p),un(i.content)&&pr(i.content)},rs=function(i){var p;if(!V.selectedcontent&&!D)return;let f=(p=i.querySelectorAll)===null||p===void 0?void 0:p.call(i,"selectedcontent");!f||f.length===0||Fe(Ur(f),x=>{let G=Ie(x),Y=G.nextNode();for(;Y=G.nextNode();)Fn(Y,x)})},ss=function(i){return nt!==null&&bn(nt,i)},pr=function(i){nt&&Qn(nt,i);let p=null,f=Ie(i);for(wt(pe.beforeSanitizeShadowDOM,i,null);p=f.nextNode();)if(wt(pe.uponSanitizeShadowNode,p,null),Fn(p,i),ee(p)===Se.element){let x=R(p);un(x)&&!ss(x)&&(dr(x),pr(x))}rs(i),q&&ur(i),wt(pe.afterSanitizeShadowDOM,i,null)},dr=function(i){let p=[{node:i,shadow:null}];for(;p.length>0;){let f=p.pop();if(f.shadow){ss(f.shadow)||pr(f.shadow);continue}let x=f.node,G=ee(x)===Se.element,Y=P(x);if(Y)for(let U=Y.length-1;U>=0;--U)p.push({node:Y[U],shadow:null});if(G){let U=ce?ce(x):null;if(typeof U=="string"&&Ce(U)==="template"){let J=x.content;un(J)&&p.push({node:J,shadow:null})}}if(G){let U=R(x);un(U)&&p.push({node:null,shadow:U},{node:U,shadow:null})}}},Wi=function(i){let p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},f=null,x=null,G=null,Y=null;if(i||(i=""),typeof i!="string"&&!pn(i)&&(i=Po(i),typeof i!="string"))throw kt("dirty is not a string, aborting");if(!n.isSupported)return i;ae?(V=xe,he=ve):ln(p),on=Gt,n.removed=[];let U=qe&&typeof i!="string"&&pn(i),J=[],Lt=$.saveTracking();if(nt=pn(i)?Kn():null,U){$.neutralizePatchLinkage(i),J=$.collectLiveNodes(i);let we=re(i);if(typeof we=="string"){let Dt=Ce(we);if(!V[Dt]||it[Dt])throw $.failClosed(i,J),kt("root node is forbidden and cannot be sanitized in-place")}if(Un(i))throw $.failClosed(i,J),kt("root node is clobbered and cannot be sanitized in-place");$.startTracking()}else if(pn(i)){f=ne("<!---->");let we=f.ownerDocument;x=we.importNode(i,!0);let Dt=x.nodeType===Se.element&&ke(x)===Ne;Dt&&we.body&&x.nodeName==="BODY"?(we.documentElement.replaceChild(x,we.body),f=x):Dt&&x.nodeName==="HTML"?(we.replaceChild(x,we.documentElement),f=x):f.appendChild(x),dr(f)}else{if(!fe&&!q&&!Z&&i.indexOf("<")===-1)return se(i);if(f=ne(i),!f)return fe?null:Xe?ye:""}let Zt=U?i:f,st=null;try{U&&(st=$.observeMirrorTargets(J),dr(i));let we=Ie(Zt);for(;G=we.nextNode();)Fn(G,Zt);U?$.sanitizeUnvisitedNodes(i,J):rs(f)}catch(we){throw U&&$.failClosed(i,J),we}finally{st&&$.neutralizeMirrorCopies(st),$.restoreTracking(Lt)}if(U){if($.neutralizeDiscarded(i,J))throw kt("a node selected for removal could not be safely returned; refusing to sanitize in place");return q&&ze(i),i}if(fe){if(q&&ze(f),Ee)for(Y=be.call(f.ownerDocument);f.firstChild;)Y.appendChild(f.firstChild);else Y=f;return(he.shadowroot||he.shadowrootmode)&&(Y=He.call(r,Y,!0)),Y}q&&ur(f);let vt=Z?f.outerHTML:f.innerHTML;return Z&&V["!doctype"]&&f.ownerDocument&&f.ownerDocument.doctype&&f.ownerDocument.doctype.name&&$e(Yo,f.ownerDocument.doctype.name)&&(vt="<!DOCTYPE "+f.ownerDocument.doctype.name+`>
`+vt),se(vt)};return n.sanitize=function(w){let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},p=on,f=V,x=he,G=n.removed,Y=nt;on=null;try{return Wi(w,i)}finally{on=p,nt=Y,p&&(ae||ln(p),V=f,he=x,n.removed=G)}},n.setConfig=function(){let w=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};ln(w),ae=!0,xe=V,ve=he},n.clearConfig=function(){Gt=null,ae=!1,xe=null,ve=null,ie=m,ye=""},n.isValidAttribute=function(w,i,p){Gt||ln({});let f=Ce(w),x=Ce(i);return typeof p=="string"&&(ns(i,p)||!te&&$e(Ys,p))?!1:es(f,x,p)},n.addHook=function(w,i){typeof i=="function"&&Qe(pe,w)&&en(pe[w],i)},n.removeHook=function(w,i){if(Qe(pe,w)){if(i!==void 0){let p=Eo(pe[w],i);return p===-1?void 0:To(pe[w],p,1)[0]}return $s(pe[w])}},n.removeHooks=function(w){Qe(pe,w)&&(pe[w]=[])},n.removeAllHooks=function(){pe=Ks()},n}var er=ti();var Si=Qi(yi(),1);var Xr=Si.default;var _i="[A-Za-z$_][0-9A-Za-z$_]*",Ql=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Jl=["true","false","null","undefined","NaN","Infinity"],Ai=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],vi=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Ei=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],ec=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],tc=[].concat(Ei,Ai,vi);function Ti(t){let n=t.regex,e=(L,{after:X})=>{let ue="</"+L[0].slice(1);return L.input.indexOf(ue,X)!==-1},r=_i,s={begin:"<>",end:"</>"},o=/<[A-Za-z0-9\\._:-]+\s*\/>/,a={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(L,X)=>{let ue=L[0].length+L.index,Me=L.input[ue];if(Me==="<"||Me===","||Me==="["){X.ignoreMatch();return}Me===">"&&(e(L,{after:ue})||X.ignoreMatch());let se,_=L.input.substring(ue);if(se=_.match(/^\s*=/)){X.ignoreMatch();return}if((se=_.match(/^\s+extends\s+/))&&se.index===0){X.ignoreMatch();return}}},l={$pattern:_i,keyword:Ql,literal:Jl,built_in:tc,"variable.language":ec},c="[0-9](_?[0-9])*",b=`\\.(${c})`,d="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",g={className:"number",variants:[{begin:`(\\b(${d})((${b})|\\.)?|(${b}))[eE][+-]?(${c})\\b`},{begin:`\\b(${d})\\b((${b})\\b|\\.)?|(${b})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},T={className:"subst",begin:"\\$\\{",end:"\\}",keywords:l,contains:[]},A={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,T],subLanguage:"xml"}},N={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,T],subLanguage:"css"}},j={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,T],subLanguage:"graphql"}},P={className:"string",begin:"`",end:"`",contains:[t.BACKSLASH_ESCAPE,T]},R={className:"comment",variants:[t.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:r+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),t.C_BLOCK_COMMENT_MODE,t.C_LINE_COMMENT_MODE]},B="("+t.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",H=[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,A,N,j,P,{match:/\$\d+/},g];T.contains=H.concat({begin:/\{/,end:/\}/,keywords:l,contains:["self",R,{match:/\+\+|--/,skip:!0},{begin:n.concat(B,/(?=\/)/),end:/(?=\S)/,keywords:"return throw case",contains:[R,t.inherit(t.REGEXP_MODE,{endsParent:!0})]}].concat(H)});let ce=[].concat(R,T.contains),_e=ce.concat([{begin:/(\s*)\(/,end:/\)/,keywords:l,contains:["self"].concat(ce)}]),ee={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:l,contains:_e},re={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,n.concat(r,"(",n.concat(/\./,r),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,r],scope:{1:"keyword",3:"title.class"}}]},Ae={relevance:0,match:n.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d[a-z]+|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),scope:"title.class",keywords:{_:[...Ai,...vi]}},Oe={label:"use_strict",scope:"meta",relevance:10,match:/^[^\S\r\n\u2028\u2029]*['"]use (strict|asm)['"]/},We={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[ee],illegal:/%/},ke={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function Pe(L){return n.concat("(?!",L.join("|"),")")}let ie={match:n.concat(/\b/,Pe([...Ei,"super","import","await"].map(L=>`${L}\\s*\\(`)),r,n.lookahead(/\s*\(/)),className:"title.function",relevance:0},ye={begin:n.concat(/\./,n.lookahead(n.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},m={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},ee]},E="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+t.UNDERSCORE_IDENT_RE+")\\s*=>",O={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,n.lookahead(E)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[ee]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:l,exports:{PARAMS_CONTAINS:_e,CLASS_REFERENCE:Ae,TEMPLATE_STRING:P},illegal:/#(?![$_A-Za-z])/,contains:[t.SHEBANG({label:"shebang",binary:"node",relevance:5}),Oe,t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,A,N,j,P,R,{match:/\$\d+/},g,Ae,{scope:"attr",match:r+n.lookahead(":"),relevance:0},O,{begin:B,keywords:"return throw case",relevance:0,contains:[R,t.REGEXP_MODE,{className:"function",begin:E,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:t.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:l,contains:_e}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:s.begin,end:s.end},{match:o},{begin:a.begin,"on:begin":a.isTrulyOpeningTag,end:a.end}],subLanguage:"xml",contains:[{begin:a.begin,end:a.end,skip:!0,contains:["self"]}]}]},We,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+t.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[ee,t.inherit(t.TITLE_MODE,{begin:r,className:"title.function"})]},{match:/\.\.\./,relevance:0},ye,{match:"\\$"+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[ee]},ie,ke,re,m,{match:/\$[(.]/}]}}var Ln="dsh.meideng-astr-explorer.navigation.v1";function ar(t,n){return typeof t=="string"&&t!==""&&t.length<=n&&!/[\u0000-\u001f\u007f]/.test(t)?t:void 0}function Yr(t){let n=[],e=new Set,r=Array.isArray(t?.expanded)?t.expanded:[];for(let a of r){let l=ar(a,256);if(!(l===void 0||e.has(l))&&(e.add(l),n.push(l),n.length>=500))break}let s=null,o=t?.selected;if(typeof o=="object"&&o!==null&&!Array.isArray(o)){let a=ar(o.id,256),l=ar(o.name,1024),c=ar(o.path,8192),b=o.type==="task"||o.type==="hook"||o.type==="comment"?o.type:void 0;a!==void 0&&l!==void 0&&c!==void 0&&b!==void 0&&(s={id:a,name:l,type:b,path:c})}return{expanded:n,selected:s}}function Kr(t){return typeof t?.getItem=="function"&&typeof t?.setItem=="function"?t:void 0}function Ri(t,n){let e=Yr(void 0);if(Kr(t)===void 0)return e;try{let r=JSON.parse(t.getItem(Ln)??"null");if(r?.version!==1||!Array.isArray(r.entries))return e;let s=r.entries.find(o=>Array.isArray(o)&&o[0]===n);return Yr(s?.[1])}catch{return e}}function Ni(t,n,e){let r=Yr(e);if(Kr(t)===void 0)return r;try{let s=[];try{let o=JSON.parse(t.getItem(Ln)??"null");o?.version===1&&Array.isArray(o.entries)&&(s=o.entries.filter(a=>Array.isArray(a)&&typeof a[0]=="string"&&a[0]!==n))}catch{}for(s.push([n,r]);s.length>64;)s.shift();t.setItem(Ln,JSON.stringify({version:1,entries:s}))}catch{}return r}function Oi(t,n){if(Kr(t)!==void 0)try{let e=JSON.parse(t.getItem(Ln)??"null");if(e?.version!==1||!Array.isArray(e.entries))return;let r=e.entries.filter(s=>!Array.isArray(s)||s[0]!==n);t.setItem(Ln,JSON.stringify({version:1,entries:r}))}catch{}}Xr.registerLanguage("javascript",Ti);function nc(t){"use strict";let n=t("react"),e=n.createElement,{Fragment:r,useCallback:s,useEffect:o,useMemo:a,useRef:l,useState:c}=n,b="@yixikkjkj/dsh-meideng-astr-explorer",d="astr-explorer",g="astrExplorer",T="/api/astr-explorer",A="",N=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),j=3e4,P=24,k=new Map;function R(){try{return window.localStorage}catch{return}}function B(){return{status:"checking",configured:!1,username:null,source:"missing",canLogout:!1,error:null}}function H(u){let h=k.get(u);if(h!==void 0)return k.delete(u),k.set(u,h),h;if(k.size>=P){let te=k.keys().next().value;k.delete(te)}let I=Ri(R(),u),y={levels:new Map([[A,{status:"loading",entries:null,error:null}]]),expanded:new Set(I.expanded),selected:I.selected,fileState:{id:I.selected?.id??null,status:I.selected===null?"idle":"loading",data:null,error:null},authState:B(),levelLoadedAt:new Map,fileLoadedAt:0,treeScrollTop:0};return k.set(u,y),y}function ce(u,h){return typeof u=="number"&&h>=u&&h-u<j}let _e={"tab.title":"Meideng Astr","guide.title":"Meideng Astr","guide.description":"只读浏览 meideng-astr 分组和脚本，不占用编辑锁",refresh:"刷新文件树和当前脚本","tree.label":"meideng-astr 脚本目录","tree.loading":"正在读取脚本目录…","tree.failed":"脚本目录读取失败","status.busy":"正在读取…","status.ready":"读取完成","bridge.unavailable":"请确认 Meideng Astr Explorer 插件已在 DSH 中启用，且当前窗口仍与 DSH 连接。","account.checking":"正在检查登录状态…","account.notSignedIn":"未登录","account.signedIn":"已登录","account.open":"打开账号菜单","account.title":"meideng-astr 账号","account.sourceStored":"凭据已保存在 DSH 凭据库","account.sourceMixed":"当前凭据部分来自 DSH 凭据库，部分来自环境配置","account.sourceExternal":"当前凭据由环境变量或 PowerShell 配置提供","account.externalNote":"当前登录不来自 DSH 凭据库，无法在这里退出。","account.logout":"退出登录","account.loggingOut":"正在退出…","account.logoutFailed":"退出失败","login.title":"登录 meideng-astr","login.description":"输入 meideng-astr（LDAP）用户名和密码即可查看脚本。用户名和密码会分别保存到 DSH 凭据库，只在 DSH Host 端使用。","login.username":"用户名","login.password":"密码","login.usernamePlaceholder":"请输入 meideng-astr 用户名","login.passwordPlaceholder":"请输入密码","login.submit":"登录","login.submitting":"正在登录…","login.required":"请输入用户名和密码。","login.footnote":"只读浏览 · 不占用编辑锁 · 密码不会回显或写入日志","node.loading":"正在读取…","node.empty":"空分组","node.retry":"重试","node.refreshFailed":"刷新失败","empty.title":"选择一个脚本开始阅读","empty.description":"展开左侧分组，点击 task、hook 或 comment 脚本。查看操作不会向 astr 申请加锁。","viewer.loading":"正在读取脚本内容…","viewer.failed":"脚本读取失败","viewer.retry":"重新读取","viewer.copy":"复制源码","viewer.copied":"已复制","viewer.copyFailed":"复制失败","viewer.back":"返回文件树","viewer.stale":"刷新失败，仍显示上次读取的内容","viewer.readonly":"只读","viewer.emptyMarkdown":"这个 comment 脚本还没有内容。","viewer.lines":"{count} 行","type.task":"task 任务脚本","type.hook":"hook 脚本","type.comment":"comment 注释","type.group":"分组"},ee={"tab.title":"Meideng Astr","guide.title":"Meideng Astr","guide.description":"Read meideng-astr folders and scripts without taking edit locks",refresh:"Refresh the tree and current script","tree.label":"meideng-astr script folders","tree.loading":"Reading script folders…","tree.failed":"Could not read the script folders","status.busy":"Reading…","status.ready":"Reading finished","bridge.unavailable":"Make sure Meideng Astr Explorer is enabled in DSH and this window is still connected.","account.checking":"Checking sign-in…","account.notSignedIn":"Not signed in","account.signedIn":"Signed in","account.open":"Open account menu","account.title":"meideng-astr account","account.sourceStored":"Credentials are saved in the DSH credential store","account.sourceMixed":"Credentials partly come from the DSH store and partly from the environment","account.sourceExternal":"Credentials come from environment variables or PowerShell configuration","account.externalNote":"This sign-in does not come from the DSH credential store, so it cannot be ended here.","account.logout":"Sign out","account.loggingOut":"Signing out…","account.logoutFailed":"Sign-out failed","login.title":"Sign in to meideng-astr","login.description":"Enter your meideng-astr (LDAP) username and password to read scripts. They are saved separately in the DSH credential store and used only on the DSH Host.","login.username":"Username","login.password":"Password","login.usernamePlaceholder":"Enter your meideng-astr username","login.passwordPlaceholder":"Enter your password","login.submit":"Sign in","login.submitting":"Signing in…","login.required":"Enter both your username and password.","login.footnote":"Read-only · no edit locks · password is never echoed or logged","node.loading":"Reading…","node.empty":"Empty folder","node.retry":"Retry","node.refreshFailed":"Refresh failed","empty.title":"Select a script to start reading","empty.description":"Expand a folder on the left and open a task, hook, or comment. Viewing never asks astr for a lock.","viewer.loading":"Reading script content…","viewer.failed":"Could not read the script","viewer.retry":"Read again","viewer.copy":"Copy source","viewer.copied":"Copied","viewer.copyFailed":"Copy failed","viewer.back":"Back to the file tree","viewer.stale":"Refresh failed; still showing the last content read","viewer.readonly":"Read-only","viewer.emptyMarkdown":"This comment script is empty.","viewer.lines":"{count} lines","type.task":"task script","type.hook":"hook script","type.comment":"comment","type.group":"folder"};function re(u,h,I){let y=u(h);if(I!==void 0)for(let[te,q]of Object.entries(I))y=y.split(`{${te}}`).join(String(q));return y}function Ae(u){return typeof u!="string"||u===""?1:u.split(`
`).length}function Oe(u){if(u==="")return"";try{return Xr.highlight(u,{language:"javascript",ignoreIllegals:!0}).value}catch{return We(u)}}function We(u){return String(u).split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;").split("'").join("&#39;")}function ke(u,h){if(u.trim()==="")return`<p class="astr-markdown-empty">${We(h("viewer.emptyMarkdown"))}</p>`;try{let I=me.parse(u,{async:!1,gfm:!0,breaks:!1});if(typeof I!="string")throw new TypeError("Markdown parser did not return text");return(typeof er?.sanitize=="function"?er:er(window)).sanitize(I,{USE_PROFILES:{html:!0},FORBID_TAGS:["style","form","button","textarea","select","option","iframe","object","embed","svg","math","audio","video","source","track","link","meta","base"],FORBID_ATTR:["style","id","name","autofocus","contenteditable","tabindex","formaction"],ALLOW_DATA_ATTR:!1})}catch{return`<pre>${We(u)}</pre>`}}function Pe(u){let h=u.target;if(h===null||typeof h?.closest!="function")return;let I=h.closest("a");if(I==null)return;u.preventDefault();let y=I.getAttribute("href")??"";/^(?:https?:|mailto:)/i.test(y.trim())&&window.open(y.trim(),"_blank","noopener,noreferrer")}class ie extends Error{constructor(h,I){super(typeof h?.message=="string"&&h.message!==""?h.message:"The Meideng Astr Explorer host bridge is unavailable"),this.name="ExplorerApiError",this.code=typeof h?.code=="string"?h.code:"BRIDGE_UNAVAILABLE",this.hint=typeof h?.hint=="string"?h.hint:void 0,this.status=I}}function ye(u,h){return h?.aborted===!0||u?.name==="AbortError"||u?.code==="ABORTED"}function m(u){return u instanceof ie?{code:u.code,message:u.message,...u.hint===void 0?{}:{hint:u.hint}}:{code:"BRIDGE_UNAVAILABLE",message:u instanceof Error?u.message:String(u)}}async function E(u,h,I){let y;try{y=await fetch(`${T}/${u}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},credentials:"same-origin",cache:"no-store",body:JSON.stringify(h),signal:I})}catch(q){throw ye(q,I)?q:new ie({code:"BRIDGE_UNAVAILABLE",message:q instanceof Error?q.message:String(q)},0)}let te;try{te=await y.json()}catch(q){throw ye(q,I)?q:new ie({code:"BRIDGE_UNAVAILABLE",message:`HTTP ${y.status}`},y.status)}if(!y.ok||te?.ok!==!0)throw new ie(te?.error,y.status);return te.value}let O={fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"};function L({size:u=16}){return e("svg",{width:u,height:u,viewBox:"0 0 36 36","aria-hidden":!0,focusable:!1,className:"astr-mark"},e("rect",{x:7,y:12,width:7,height:12,rx:2,fill:"currentColor"}),e("rect",{x:22,y:12,width:7,height:12,rx:2,fill:"currentColor"}),e("path",{d:"M14 18h8m-3-3 3 3-3 3",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"}))}function X({size:u=36,className:h}){return e("svg",{xmlns:"http://www.w3.org/2000/svg",width:u,height:u,viewBox:"0 0 36 36",className:h,"aria-hidden":!0,focusable:!1},e("path",{d:"M5 11.5A2.5 2.5 0 0 1 7.5 9h5.7c.66 0 1.3.26 1.77.73l1.63 1.77h11.9A2.5 2.5 0 0 1 31 14v3H5v-5.5Z",fill:"#3b8fd4"}),e("rect",{x:5,y:14,width:26,height:15,rx:2.7,fill:"#247bbf"}),e("path",{d:"M13.2 18.2 10.4 21l2.8 2.8M22.8 18.2 25.6 21l-2.8 2.8M19.8 17.2l-3.6 7.6",fill:"none",stroke:"#fbbf5a",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round"}))}function ue(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m6 3.5 4.5 4.5L6 12.5",...O,strokeWidth:1.6}))}function Me(){return e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M2 4.4A1.4 1.4 0 0 1 3.4 3h3.1l1.5 1.5h4.6A1.4 1.4 0 0 1 14 5.9v5.7A1.4 1.4 0 0 1 12.6 13H3.4A1.4 1.4 0 0 1 2 11.6V4.4Z",...O,strokeWidth:1.35}))}function se({type:u}){return u==="hook"?e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-hook"},e("path",{d:"M9.1 1.6 3.4 9h3.8l-.6 5.4L12.6 7H8.5l.6-5.4Z",fill:"currentColor"})):u==="comment"?e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-comment"},e("path",{d:"M3 3.2h10a1.4 1.4 0 0 1 1.4 1.4v5.2a1.4 1.4 0 0 1-1.4 1.4H8.6L5.8 13.7v-2.5H3a1.4 1.4 0 0 1-1.4-1.4V4.6A1.4 1.4 0 0 1 3 3.2Z",...O,strokeWidth:1.35}),e("path",{d:"M4.8 6.5h6.4M4.8 8.7h4.2",...O,strokeWidth:1.25})):e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-task"},e("rect",{x:2,y:2.25,width:12,height:11.5,rx:2.25,...O,strokeWidth:1.35}),e("path",{d:"M6.3 6 4.6 8l1.7 2M9.7 6 11.4 8l-1.7 2M8.6 5.4l-1.2 5.2",...O,strokeWidth:1.25}))}function _(){return e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M13.25 8a5.25 5.25 0 1 1-1.54-3.71",...O}),e("path",{d:"M13.3 2.6v3.3H10",...O}))}function M(){return e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m9.6 3.4-4.6 4.6 4.6 4.6",...O,strokeWidth:1.6}))}function W({state:u}){return u==="copied"?e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m3.1 8.3 3.1 3.1 6.7-7",...O,strokeWidth:1.7})):u==="failed"?e(He,{size:15}):e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("rect",{x:5.4,y:5.4,width:8.1,height:8.1,rx:1.5,...O,strokeWidth:1.35}),e("path",{d:"M10.6 5.4V4A1.5 1.5 0 0 0 9.1 2.5H4A1.5 1.5 0 0 0 2.5 4v5.1a1.5 1.5 0 0 0 1.5 1.5h1.4",...O,strokeWidth:1.35}))}function F(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("rect",{x:3,y:7,width:10,height:6.8,rx:1.6,...O,strokeWidth:1.35}),e("path",{d:"M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7",...O,strokeWidth:1.35}))}function be({size:u=14}){return e("svg",{width:u,height:u,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("circle",{cx:8,cy:5.2,r:2.65,...O,strokeWidth:1.4}),e("path",{d:"M2.9 13.3c.45-2.35 2.45-3.85 5.1-3.85s4.65 1.5 5.1 3.85",...O,strokeWidth:1.4}))}function Re(){return e("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M6.4 2.6H3.8A1.3 1.3 0 0 0 2.5 3.9v8.2a1.3 1.3 0 0 0 1.3 1.3h2.6",...O,strokeWidth:1.4}),e("path",{d:"M6.5 8h6.9M10.6 5.2 13.4 8l-2.8 2.8",...O,strokeWidth:1.4}))}function He({size:u=16}){return e("svg",{width:u,height:u,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M8 2.1 14.2 13H1.8L8 2.1Z",...O,strokeWidth:1.4}),e("path",{d:"M8 6.1v3.4",...O,strokeWidth:1.5}),e("circle",{cx:8,cy:11.35,r:.8,fill:"currentColor"}))}function pe(){return e("span",{className:"astr-spinner","aria-hidden":!0})}function yt(u){let h=u.filter(y=>y.kind==="group"),I=u.filter(y=>y.kind!=="group");return h.sort((y,te)=>N.compare(y.name,te.name)||y.id.localeCompare(te.id)),I.sort((y,te)=>N.compare(y.name,te.name)||y.id.localeCompare(te.id)),[...h,...I]}function Ve(u){let h=Array.isArray(u?.groups)?u.groups.filter(y=>typeof y?.id=="string"&&y.id!=="").map(y=>({id:y.id,name:String(y.name??y.id),type:"group",kind:"group"})):[],I=Array.isArray(u?.scripts)?u.scripts.filter(y=>typeof y?.id=="string"&&y.id!=="").map(y=>({id:y.id,name:String(y.name??y.id),type:y.type==="hook"||y.type==="comment"?y.type:"task",kind:"file"})):[];return[...h,...I]}function Nt({onClick:u,t:h}){return e("button",{type:"button",className:"astr-button astr-button-small",onClick:u},h("node.retry"))}function Je({error:u,onRetry:h,title:I,retryLabel:y,t:te}){return e("div",{className:"astr-state astr-state-error",role:"alert","data-astr-error":u.code},e("div",{className:"astr-state-art is-error"},e(He,{size:20})),e("p",{className:"astr-state-title"},I),e("p",{className:"astr-state-message"},u.message),(u.hint!==void 0||u.code==="BRIDGE_UNAVAILABLE")&&e("p",{className:"astr-state-hint"},u.hint??te("bridge.unavailable")),typeof h=="function"&&e("button",{type:"button",className:"astr-button",onClick:h,"data-astr-retry":""},y??te("node.retry")))}function rn({groupId:u,depth:h,levels:I,expanded:y,loadLevel:te,trail:q,selectedId:C,onToggle:Z,onOpen:ae,rememberRow:xe,t:ve}){let Q=I.get(u);if(Q===void 0||Q.status==="loading"&&Q.entries===null)return e("p",{className:"astr-note",role:"status","data-astr-level-loading":u},e(pe),e("span",null,ve("node.loading")));let fe=Q.entries===null?[]:yt(Q.entries);return e(r,null,fe.length>0&&e("ul",{className:"astr-level"},fe.map(Ee=>Ee.kind==="group"?e(Bt,{key:`group:${Ee.id}`,entry:Ee,depth:h,levels:I,expanded:y,loadLevel:te,trail:q,selectedId:C,onToggle:Z,onOpen:ae,rememberRow:xe,t:ve}):e(Be,{key:`script:${Ee.id}`,entry:Ee,depth:h,trail:q,selectedId:C,onOpen:ae,rememberRow:xe,t:ve}))),Q.status==="error"&&e("div",{className:"astr-note is-error",role:"status","data-astr-level-error":u},e(He,{size:13}),e("span",{className:"astr-note-text"},fe.length>0?`${ve("node.refreshFailed")}: ${Q.error.message}`:Q.error.message),e(Nt,{onClick:()=>{te(u)},t:ve})),Q.status!=="error"&&Q.entries!==null&&fe.length===0&&e("p",{className:"astr-note astr-note-empty",role:"status"},ve("node.empty")))}function Bt({entry:u,depth:h,levels:I,expanded:y,loadLevel:te,trail:q,selectedId:C,onToggle:Z,onOpen:ae,rememberRow:xe,t:ve}){let Q=y.has(u.id),fe=[...q,u];return e("li",{className:"astr-item"},e("button",{type:"button",className:"astr-row astr-group-row","aria-expanded":Q,title:`${u.name} · ${ve("type.group")}`,"data-astr-group":u.id,onClick:()=>{Z(u)}},e("span",{className:Q?"astr-chevron is-open":"astr-chevron"},e(ue)),e("span",{className:"astr-folder-icon"},e(Me)),e("span",{className:"astr-name"},u.name)),Q&&e("div",{className:"astr-children"},e(rn,{groupId:u.id,depth:h+1,levels:I,expanded:y,loadLevel:te,trail:fe,selectedId:C,onToggle:Z,onOpen:ae,rememberRow:xe,t:ve})))}function Be({entry:u,trail:h,selectedId:I,onOpen:y,rememberRow:te,t:q}){let C=I===u.id;return e("li",{className:"astr-item"},e("button",{type:"button",className:C?"astr-row astr-script-row is-current":"astr-row astr-script-row","aria-current":C||void 0,title:`${u.name} · ${q(`type.${u.type}`)}`,"data-astr-script":u.id,"data-astr-kind":u.type,onClick:Z=>{te(Z.currentTarget),y(u,h)}},e("span",{className:"astr-script-icon"},e(se,{type:u.type})),e("span",{className:"astr-name"},u.name)))}function K({onSubmit:u,t:h}){let[I,y]=c(""),[te,q]=c(""),[C,Z]=c(!1),[ae,xe]=c(null),ve=l(null);o(()=>{let fe=ve.current;fe!==null&&typeof fe.focus=="function"&&fe.focus()},[]);async function Q(fe){if(fe.preventDefault(),C)return;let Ee=I.trim();if(Ee===""||te===""){xe({code:"INVALID_INPUT",message:h("login.required")});return}let Xe=te;q(""),Z(!0),xe(null);try{await u({username:Ee,password:Xe})}catch(ut){Z(!1),xe(m(ut))}}return e("div",{className:"astr-auth-pane","data-astr-auth-pane":""},e("form",{className:"astr-login",onSubmit:Q,noValidate:!0,"data-astr-login":"","aria-busy":C},e("div",{className:"astr-login-art"},e(L,{size:30})),e("h2",{className:"astr-login-title"},h("login.title")),e("p",{className:"astr-login-description"},h("login.description")),ae!==null&&e("div",{className:"astr-login-error",role:"alert","data-astr-login-error":ae.code},e(He,{size:15}),e("div",{className:"astr-login-error-copy"},e("span",{className:"astr-login-error-message"},ae.message),ae.hint!==void 0&&e("span",{className:"astr-login-error-hint"},ae.hint))),e("label",{className:"astr-field"},e("span",{className:"astr-field-label"},h("login.username")),e("input",{ref:ve,className:"astr-input",type:"text",name:"username",autoComplete:"username",autoCapitalize:"none",autoCorrect:"off",spellCheck:!1,placeholder:h("login.usernamePlaceholder"),value:I,disabled:C,"data-astr-login-username":"",onChange:fe=>{y(fe.target.value),ae!==null&&xe(null)}})),e("label",{className:"astr-field"},e("span",{className:"astr-field-label"},h("login.password")),e("input",{className:"astr-input",type:"password",name:"password",autoComplete:"current-password",placeholder:h("login.passwordPlaceholder"),value:te,disabled:C,"data-astr-login-password":"",onChange:fe=>{q(fe.target.value),ae!==null&&xe(null)}})),e("button",{type:"submit",className:"astr-login-submit",disabled:C,"data-astr-login-submit":""},C?e(r,null,e(pe),e("span",null,h("login.submitting"))):e("span",null,h("login.submit"))),e("p",{className:"astr-login-footnote"},e(F),e("span",null,h("login.footnote")))))}function Ut({t:u}){return e("div",{className:"astr-state astr-empty","data-astr-empty":""},e("div",{className:"astr-empty-art"},e(L,{size:30})),e("p",{className:"astr-empty-title"},u("empty.title")),e("p",{className:"astr-empty-description"},u("empty.description")))}function V({t:u}){return e("div",{className:"astr-state",role:"status","data-astr-viewer-loading":""},e(pe),e("p",{className:"astr-state-message"},u("viewer.loading")))}function de({selected:u,fileState:h,onBack:I,onRetry:y,onCopy:te,copied:q,backRef:C,t:Z}){let ae=h.data,xe=ae!==null&&typeof ae.code=="string"?ae.code:"",ve=ae?.type||u?.type||"task",Q=ve==="comment",fe=a(()=>Q?ke(xe,Z):Oe(xe),[xe,Q,Z]);if(u===null)return e(Ut,{t:Z});let Ee=h.error,Xe=ae?.name||u.name,ut=u.path,bt=ut.lastIndexOf("/"),Le=bt<=0?"/":ut.slice(0,bt),xt=Z(q==="copied"?"viewer.copied":q==="failed"?"viewer.copyFailed":"viewer.copy"),qe=Q?"Markdown":"JavaScript";return e(r,null,e("div",{className:"astr-viewer-head"},e("button",{type:"button",className:"astr-tool astr-back",ref:C,onClick:I,"aria-label":Z("viewer.back"),title:Z("viewer.back"),"data-astr-back":""},e(M)),e("div",{className:"astr-file-identity",title:ut},e("span",{className:"astr-script-icon"},e(se,{type:ve})),e("span",{className:"astr-file-name","data-astr-file-name":Xe},Xe),e("span",{className:`astr-kind-badge is-${ve}`,title:Z(`type.${ve}`)},ve),ae!==null&&e("span",{className:"astr-file-meta"},re(Z,"viewer.lines",{count:Ae(ae.code)}))),ae!==null&&e("button",{type:"button",className:q==="copied"?"astr-tool is-success":q==="failed"?"astr-tool is-error":"astr-tool",title:xt,"aria-label":xt,"data-astr-copy":q,onClick:te},e(W,{state:q})),e("span",{className:"astr-sr-only",role:"status","aria-live":"polite"},q==="copied"?Z("viewer.copied"):q==="failed"?Z("viewer.copyFailed"):"")),e("div",{className:"astr-doc-meta"},e("span",{className:"astr-doc-path",title:ut},Le),e("span",{className:"astr-doc-facts"},e("span",{className:"astr-doc-language","data-astr-language":Q?"markdown":"javascript"},qe),e("span",{className:"astr-doc-readonly"},e(F),e("span",null,Z("viewer.readonly"))))),e("div",{className:"astr-viewer-body","data-astr-viewer":u.id,"data-astr-render":Q?"markdown":"javascript"},ae===null&&h.status==="loading"&&e(V,{t:Z}),ae===null&&Ee!==null&&e(Je,{error:Ee,onRetry:y,title:Z("viewer.failed"),retryLabel:Z("viewer.retry"),t:Z}),ae!==null&&e(r,null,Ee!==null&&e("div",{className:"astr-stale-banner",role:"status"},e(He,{size:14}),e("span",{className:"astr-stale-text"},`${Z("viewer.stale")}: ${Ee.message}`),e("button",{type:"button",className:"astr-link-button",onClick:y},Z("viewer.retry"))),Q?e("div",{className:"astr-markdown-scroll",tabIndex:0,role:"region","aria-label":`${Xe} · ${qe} · ${Z("viewer.readonly")}`,"data-astr-markdown":""},e("article",{className:"astr-markdown",onClick:Pe,dangerouslySetInnerHTML:{__html:fe}})):e("div",{className:"astr-code-scroll",tabIndex:0,role:"region","aria-label":`${Xe} · ${qe} · ${Z("viewer.readonly")}`,"data-astr-code":""},e("div",{className:"astr-code-table"},e("pre",{className:"astr-gutter","aria-hidden":!0},he(xe)),e("pre",{className:"astr-code"},e("code",{dangerouslySetInnerHTML:{__html:fe}})))))))}function he(u){let h=Math.max(1,Ae(u)),I=new Array(h);for(let y=0;y<h;y+=1)I[y]=String(y+1);return I.join(`
`)}let tt=`
.astr-root {
  container-type: inline-size;
  container-name: astr-explorer;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: 1.5;
  background: var(--dsw-alias-bg-base);
  --astr-code-accent: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
}
.astr-root *, .astr-root *::before, .astr-root *::after { box-sizing: border-box; }
.astr-header {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 4px;
  height: 38px;
  padding: 0 6px 0 16px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-header-label {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 7px;
  min-width: 0;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.astr-header-label .astr-mark { flex: none; color: var(--dsw-alias-brand-primary); }
.astr-tool {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 6px;
  color: var(--dsw-alias-label-secondary);
  line-height: 1;
  background: transparent;
  border: none;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
@media (hover: hover) {
  .astr-tool:hover { color: var(--dsw-alias-label-primary); background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent); }
}
.astr-tool:active { background: color-mix(in srgb, var(--dsw-alias-label-primary) 11%, transparent); }
.astr-tool:focus-visible, .astr-row:focus-visible, .astr-button:focus-visible, .astr-link-button:focus-visible {
  outline: 1.5px solid var(--dsw-alias-brand-primary);
  outline-offset: -1.5px;
}
.astr-tool.is-success { color: var(--dsw-alias-state-success-primary); }
.astr-tool.is-error { color: var(--dsw-alias-state-error-primary); }
.astr-body { display: flex; flex: 1 1 auto; min-width: 0; min-height: 0; }
.astr-tree-pane {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: auto;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
}
.astr-tree-scroll {
  flex: 1 1 auto;
  min-height: 0;
  margin-right: 2px;
  padding: 8px 0 8px 8px;
  overflow: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}
.astr-footer {
  position: relative;
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  min-width: 0;
  height: 32px;
  padding: 0 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.4;
  background: var(--dsw-alias-bg-base);
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-account-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 4px 7px;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  line-height: 1.4;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
.astr-account-trigger svg { flex: none; }
.astr-account-trigger:hover, .astr-account-trigger[aria-expanded="true"] {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
.astr-account-trigger:focus-visible, .astr-logout-button:focus-visible {
  outline: 1.5px solid var(--dsw-alias-brand-primary);
  outline-offset: -1.5px;
}
.astr-account-name {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-account-caret {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-secondary);
  transform: rotate(-90deg);
  transition: transform 120ms ease;
}
.astr-account-caret.is-open { transform: rotate(90deg); }
.astr-account-anonymous {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 4px 7px;
  color: var(--dsw-alias-label-secondary);
}
.astr-account-anonymous svg { flex: none; }
.astr-account-popover {
  position: absolute;
  left: 8px;
  bottom: calc(100% + 6px);
  z-index: 30;
  width: min(264px, calc(100% - 16px));
  padding: 6px;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 1.5;
  background: var(--dsw-alias-bg-overlay);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 10px);
  box-shadow: var(--dsw-elevation-prominent);
}
.astr-popover-head {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 8px 8px 9px;
}
.astr-popover-avatar {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  color: var(--astr-code-accent);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 50%;
}
.astr-popover-info { flex: 1 1 auto; min-width: 0; }
.astr-popover-name {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-popover-source {
  margin-top: 1px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.45;
}
.astr-popover-actions {
  padding-top: 5px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-logout-button {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 6px 8px;
  color: var(--dsw-alias-state-error-primary);
  font: inherit;
  font-weight: 500;
  line-height: 1.45;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
.astr-logout-button svg { flex: none; }
.astr-logout-button:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent);
}
.astr-logout-button:disabled { opacity: 0.6; cursor: default; }
.astr-logout-button:focus-visible { outline-color: var(--dsw-alias-state-error-primary); }
.astr-popover-note {
  margin: 0;
  padding: 6px 8px 7px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.55;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-popover-error {
  margin: 0;
  padding: 4px 8px 7px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

/* Sign-in shown in place of the browser whenever the Host reports AUTH_MISSING. */
.astr-auth-pane {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  padding: 24px 20px;
  overflow: auto;
  background: var(--dsw-alias-bg-base);
}
.astr-login {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 340px;
  color: var(--dsw-alias-label-primary);
}
.astr-login-art {
  display: flex;
  align-self: center;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  margin-bottom: 10px;
  color: var(--astr-code-accent);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 16px;
}
.astr-login-art .astr-mark { color: inherit; }
.astr-login-title {
  margin: 0 0 6px;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
}
.astr-login-description {
  margin: 0 0 16px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.65;
  text-align: center;
}
.astr-login-error {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 0 0 12px;
  padding: 7px 9px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11.5px;
  line-height: 1.55;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
  border-radius: var(--dsw-radius-md, 8px);
}
.astr-login-error > svg { flex: none; margin-top: 1px; }
.astr-login-error-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.astr-login-error-message { font-weight: 500; overflow-wrap: anywhere; }
.astr-login-error-hint { color: var(--dsw-alias-label-secondary); font-size: 11px; }
.astr-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  margin: 0 0 12px;
}
.astr-field-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
}
.astr-input {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  padding: 0 10px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: normal;
  background: var(--dsw-alias-bg-base);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
  outline: none;
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.astr-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.78; }
.astr-input:hover:not(:disabled) { border-color: var(--astr-code-accent); }
.astr-input:focus {
  border-color: var(--astr-code-accent);
  box-shadow: 0 0 0 1px var(--astr-code-accent);
}
.astr-input:disabled { opacity: 0.6; cursor: default; }
.astr-login-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  height: 34px;
  margin-top: 2px;
  padding: 0 14px;
  color: var(--dsw-alias-bg-base);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  background: var(--dsw-alias-brand-primary);
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
}
.astr-login-submit:hover:not(:disabled) { opacity: 0.88; }
.astr-login-submit:disabled { opacity: 0.58; cursor: default; }
.astr-login-submit:focus-visible { outline: 2px solid var(--astr-code-accent); outline-offset: 2px; }
.astr-login-submit .astr-spinner { border-color: currentColor; border-right-color: transparent; }
.astr-login-footnote {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 5px;
  margin: 12px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.55;
  text-align: center;
}
.astr-login-footnote svg { flex: none; margin-top: 2px; }
.astr-sidebar-note { display: none; }
.astr-viewer {
  display: none;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
}
.astr-root[data-has-selection="true"] .astr-tree-pane { display: none; }
.astr-root[data-has-selection="true"] .astr-viewer { display: flex; }

@container astr-explorer (min-width: 620px) {
  .astr-tree-pane,
  .astr-root[data-has-selection="true"] .astr-tree-pane {
    display: flex;
    flex: 0 0 240px;
    width: 240px;
    border-right: 0.5px solid var(--dsw-alias-border-l1);
  }
  .astr-viewer, .astr-root[data-has-selection="true"] .astr-viewer { display: flex; }
  .astr-back { display: none; }
  .astr-sidebar-note { display: none; }
}
.astr-viewer-head {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 3px;
  height: 38px;
  padding: 0 6px 0 3px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-file-identity {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding-left: 1px;
}
.astr-file-name {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-file-meta {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  white-space: nowrap;
}
.astr-kind-badge {
  flex: none;
  padding: 0 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  font-weight: 500;
  line-height: 17px;
  letter-spacing: 0.02em;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 9px;
}
.astr-doc-meta {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 10px;
  height: 24px;
  padding: 0 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.4;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-doc-path {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 10.5px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-doc-facts {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}
.astr-doc-language {
  padding: 0 5px;
  color: var(--dsw-alias-label-secondary);
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 10px;
  line-height: 16px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  border-radius: 4px;
}
.astr-doc-readonly {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.astr-viewer-body {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.astr-code-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  outline: none;
  overscroll-behavior: contain;
}
.astr-code-scroll:focus-visible, .astr-markdown-scroll:focus-visible { box-shadow: inset 0 0 0 1.5px var(--dsw-alias-brand-primary); }
.astr-code-table {
  display: flex;
  align-items: stretch;
  width: max-content;
  min-width: 100%;
  padding: 10px 0 16px;
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 12px;
  font-variant-ligatures: none;
  line-height: 1.65;
  tab-size: 2;
}
.astr-gutter {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: 42px;
  margin: 0;
  padding: 0 10px 0 12px;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  text-align: right;
  white-space: pre;
  user-select: none;
  background: var(--dsw-alias-bg-base);
  border-right: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-code {
  margin: 0;
  padding: 0 16px 0 12px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  white-space: pre;
}
.astr-code code { font: inherit; }

/* JavaScript tokens (task / hook): semantic theme inks, never literal hex. */
.astr-code .hljs-comment, .astr-code .hljs-quote { color: var(--dsw-alias-label-secondary); font-style: italic; }
.astr-code .hljs-keyword, .astr-code .hljs-selector-tag, .astr-code .hljs-doctag,
.astr-code .hljs-variable.language_, .astr-code .hljs-meta .hljs-keyword { color: var(--astr-code-accent); font-weight: 600; }
.astr-code .hljs-title, .astr-code .hljs-title.function_, .astr-code .hljs-title.class_,
.astr-code .hljs-section, .astr-code .hljs-built_in { color: var(--astr-code-accent); }
.astr-code .hljs-title.function_, .astr-code .hljs-title.class_ { font-weight: 500; }
.astr-code .hljs-string, .astr-code .hljs-template-tag, .astr-code .hljs-template-variable,
.astr-code .hljs-link { color: var(--dsw-alias-state-success-primary); }
.astr-code .hljs-number, .astr-code .hljs-literal, .astr-code .hljs-symbol,
.astr-code .hljs-bullet, .astr-code .hljs-regexp { color: var(--dsw-alias-state-warn-primary); }
.astr-code .hljs-attr, .astr-code .hljs-attribute, .astr-code .hljs-property { color: var(--astr-code-accent); }
.astr-code .hljs-meta, .astr-code .hljs-operator, .astr-code .hljs-punctuation { color: var(--dsw-alias-label-secondary); }
.astr-code .hljs-subst { color: var(--dsw-alias-label-primary); }
.astr-code .hljs-addition { color: var(--dsw-alias-state-success-primary); }
.astr-code .hljs-deletion { color: var(--dsw-alias-state-error-primary); }
.astr-code .hljs-emphasis { font-style: italic; }
.astr-code .hljs-strong { font-weight: 600; }

/* Rendered Markdown (comment): all prose, code and tables use theme inks. */
.astr-markdown-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  outline: none;
  overscroll-behavior: contain;
}
.astr-markdown {
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  padding: 16px 24px 36px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.72;
  overflow-wrap: anywhere;
}
.astr-markdown > :first-child { margin-top: 0; }
.astr-markdown > :last-child { margin-bottom: 0; }
.astr-markdown h1, .astr-markdown h2, .astr-markdown h3,
.astr-markdown h4, .astr-markdown h5, .astr-markdown h6 {
  margin: 1.35em 0 0.55em;
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  line-height: 1.35;
}
.astr-markdown h1 { padding-bottom: 0.32em; font-size: 21px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.astr-markdown h2 { padding-bottom: 0.26em; font-size: 17px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.astr-markdown h3 { font-size: 15px; }
.astr-markdown h4 { font-size: 13.5px; }
.astr-markdown h5 { font-size: 13px; }
.astr-markdown h6 { font-size: 12.5px; color: var(--dsw-alias-label-secondary); }
.astr-markdown p, .astr-markdown ul, .astr-markdown ol, .astr-markdown blockquote,
.astr-markdown pre, .astr-markdown table, .astr-markdown dl { margin: 0 0 0.9em; }
.astr-markdown ul, .astr-markdown ol { padding-left: 1.6em; }
.astr-markdown ul ul, .astr-markdown ul ol, .astr-markdown ol ul, .astr-markdown ol ol { margin-bottom: 0; }
.astr-markdown li + li { margin-top: 0.22em; }
.astr-markdown li > p { margin: 0.3em 0; }
.astr-markdown li::marker { color: var(--dsw-alias-label-secondary); }
.astr-markdown a { color: var(--astr-code-accent); text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }
.astr-markdown strong { font-weight: 600; }
.astr-markdown del { color: var(--dsw-alias-label-secondary); }
.astr-markdown hr { height: 0; margin: 1.25em 0; border: 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.astr-markdown blockquote {
  margin-left: 0;
  margin-right: 0;
  padding: 0.1em 0 0.1em 12px;
  color: var(--dsw-alias-label-secondary);
  border-left: 2px solid var(--dsw-alias-border-l2);
}
.astr-markdown blockquote > :last-child { margin-bottom: 0; }
.astr-markdown code {
  padding: 0.12em 0.36em;
  color: var(--dsw-alias-label-primary);
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 0.92em;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  border-radius: 4px;
}
.astr-markdown pre {
  padding: 10px 12px;
  overflow: auto;
  color: var(--dsw-alias-label-primary);
  font-family: "Cascadia Mono", "Cascadia Code", Consolas, "SFMono-Regular", Menlo, monospace;
  font-size: 12px;
  line-height: 1.65;
  tab-size: 2;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-md, 8px);
}
.astr-markdown pre code {
  padding: 0;
  font-size: inherit;
  line-height: inherit;
  background: transparent;
  border-radius: 0;
}
.astr-markdown table {
  display: block;
  width: max-content;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 12px;
  line-height: 1.55;
}
.astr-markdown th, .astr-markdown td {
  padding: 5px 10px;
  text-align: left;
  border: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-markdown th {
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.astr-markdown img { max-width: 100%; height: auto; border-radius: var(--dsw-radius-sm, 6px); }
.astr-markdown input[type="checkbox"] { margin: 0 0.35em 0 0; vertical-align: middle; accent-color: var(--astr-code-accent); }
.astr-markdown .astr-markdown-empty { color: var(--dsw-alias-label-secondary); }
.astr-level { margin: 0; padding: 0; list-style: none; }
.astr-item { margin: 0; padding: 0; }
.astr-row {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  min-width: 0;
  padding: 5px 10px;
  color: inherit;
  font: inherit;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
}
@media (hover: hover) {
  .astr-row:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); }
}
.astr-row.is-current {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
  box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary);
}
.astr-chevron {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 16px;
  color: var(--dsw-alias-label-secondary);
  transition: transform 120ms ease;
}
.astr-chevron.is-open { transform: rotate(90deg); }
.astr-folder-icon, .astr-script-icon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 16px; height: 16px; }
.astr-folder-icon { color: var(--dsw-alias-label-secondary); }
.astr-group-row { padding-left: 6px; }
.astr-type-task { color: var(--dsw-alias-brand-primary); }
.astr-type-hook { color: var(--dsw-alias-state-warn-primary); }
.astr-type-comment { color: var(--dsw-alias-state-success-primary); }
.astr-children { padding-left: 18px; }
.astr-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.astr-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 4px 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.45;
}
.astr-note-empty { padding-left: 29px; }
.astr-note.is-error { color: var(--dsw-alias-state-error-primary); align-items: flex-start; flex-wrap: wrap; }
.astr-note.is-error > svg { flex: none; margin-top: 2px; }
.astr-note-text { flex: 1 1 120px; min-width: 0; overflow-wrap: anywhere; }
.astr-state {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 0;
  padding: 28px 24px;
  text-align: center;
}
.astr-state-title { margin: 4px 0 0; color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 500; }
.astr-state-message { max-width: 360px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.astr-state-hint { max-width: 340px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.6; }
.astr-state-art {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 12px;
}
.astr-state-art.is-error { color: var(--dsw-alias-state-error-primary); }
.astr-empty-art {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  margin-bottom: 4px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border-radius: 16px;
}
.astr-empty-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 500; }
.astr-empty-description { max-width: 300px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.65; }
.astr-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  margin-top: 4px;
  padding: 3px 12px;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
}
.astr-button:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 13%, transparent); }
.astr-button-small { min-height: 24px; margin-top: 0; padding: 1px 8px; font-size: 11px; }
.astr-link-button {
  flex: none;
  padding: 0;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 11px;
  font-weight: 500;
  background: transparent;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.astr-stale-banner {
  display: flex;
  flex: 0 0 auto;
  align-items: flex-start;
  gap: 6px;
  padding: 6px 12px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 11px;
  line-height: 1.55;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.astr-stale-banner > svg { flex: none; margin-top: 1px; }
.astr-stale-text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.astr-stale-banner .astr-link-button { color: inherit; }
.astr-spinner {
  display: inline-block;
  flex: none;
  width: 12px;
  height: 12px;
  border: 1.5px solid var(--dsw-alias-brand-primary);
  border-right-color: transparent;
  border-radius: 50%;
  animation: astr-spin 0.75s linear infinite;
}
.astr-spinning { animation: astr-spin 0.75s linear infinite; }
.astr-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@keyframes astr-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .astr-spinner { animation: none; opacity: 0.6; }
  .astr-spinning { animation: none; opacity: 0.5; }
  .astr-chevron, .astr-account-caret, .astr-input { transition: none; }
}
`;function Ge(u){let h=typeof u?.t=="function"?u.t:it,I=typeof u?.useTabInfo=="function"?u.useTabInfo():void 0,y=typeof u?.sessionId=="string"&&u.sessionId!==""?u.sessionId:void 0,te=I?.tab?.id,q=y!==void 0?`session:${y}`:te!==void 0?`tab:${String(te)}`:"default",C=H(q),[Z,ae]=c(()=>C.levels),[xe,ve]=c(()=>C.expanded),[Q,fe]=c(()=>C.selected),[Ee,Xe]=c(()=>C.fileState),[ut,bt]=c("idle"),[Le,xt]=c(()=>C.authState),[qe,nt]=c(!1),[pt,dt]=c(!1),[yn,Ht]=c(null),Ot=l(new Map),ht=l(new Map),Mt=l(0),Ze=l(null),et=l(null),Ne=l(!1),St=l(null),Sn=l(null),Ft=l(null),jt=l(0),Wt=l(null),Dn=l(null),sn=l(null),Pn=l(null),at=s(async(S,$)=>{let ge=(Ot.current.get(S)??0)+1;Ot.current.set(S,ge);let ne=ht.current.get(S);ne!==void 0&&ne.abort();let Ie=new AbortController;ht.current.set(S,Ie);let Ue=()=>{Ie.abort()};$?.aborted?Ie.abort():$?.addEventListener("abort",Ue,{once:!0}),ae(ze=>{let _t=new Map(ze),At=_t.get(S);return _t.set(S,{status:"loading",entries:At?.entries??null,error:null}),_t});try{let ze=await E("list",{groupId:S},Ie.signal);if(Ie.signal.aborted||Ot.current.get(S)!==ge)return;let _t=Ve(ze);if(!Ne.current)return;C.levelLoadedAt.set(S,Date.now()),ae(At=>{let cn=new Map(At);return cn.set(S,{status:"ready",entries:_t,error:null}),cn})}catch(ze){if(Ie.signal.aborted||ye(ze,Ie.signal)||Ot.current.get(S)!==ge||!Ne.current)return;C.levelLoadedAt.delete(S),ae(_t=>{let At=new Map(_t),cn=At.get(S);return At.set(S,{status:"error",entries:cn?.entries??null,error:m(ze)}),At})}finally{$?.removeEventListener("abort",Ue),ht.current.get(S)===Ie&&ht.current.delete(S)}},[C]),rt=s(async(S,$)=>{let ge=Mt.current+1;Mt.current=ge,Ze.current!==null&&Ze.current.abort();let ne=new AbortController;Ze.current=ne;let Ie=()=>{ne.abort()};$?.aborted?ne.abort():$?.addEventListener("abort",Ie,{once:!0}),Xe(Ue=>Ue.id===S.id&&Ue.data!==null?{id:S.id,status:"loading",data:Ue.data,error:null}:{id:S.id,status:"loading",data:null,error:null}),bt("idle");try{let Ue=await E("read",{scriptId:S.id},ne.signal);if(ne.signal.aborted||Mt.current!==ge||!Ne.current)return;C.fileLoadedAt=Date.now(),Xe({id:S.id,status:"ready",data:Ue,error:null}),fe(ze=>ze===null||ze.id!==S.id?ze:{...ze,name:Ue.name||ze.name,type:Ue.type||ze.type})}catch(Ue){if(ne.signal.aborted||ye(Ue,ne.signal)||Mt.current!==ge||!Ne.current)return;C.fileLoadedAt=0,Xe(ze=>ze.id===S.id&&ze.data!==null?{id:S.id,status:"error",data:ze.data,error:m(Ue)}:{id:S.id,status:"error",data:null,error:m(Ue)})}finally{$?.removeEventListener("abort",Ie),Ze.current===ne&&(Ze.current=null)}},[C]),an=s(async S=>{let $=jt.current+1;jt.current=$;try{let ge=await E("auth/status",{},S);if(S?.aborted||jt.current!==$||!Ne.current)return;xt({status:"ready",configured:ge?.configured===!0,username:typeof ge?.username=="string"&&ge.username!==""?ge.username:null,source:typeof ge?.source=="string"?ge.source:"external",canLogout:ge?.canLogout===!0,error:null})}catch(ge){if(S?.aborted||ye(ge,S)||jt.current!==$||!Ne.current)return;xt({status:"error",configured:!1,username:null,source:"missing",canLogout:!1,error:m(ge)})}},[]);o(()=>{Ne.current=!0;let S=new AbortController,$=Date.now();C.levels.get(A)?.status==="ready"&&ce(C.levelLoadedAt.get(A),$)||at(A,S.signal);for(let ne of C.expanded)C.levels.get(ne)?.status==="ready"&&ce(C.levelLoadedAt.get(ne),$)||at(ne,S.signal);if(C.selected!==null){let ne=C.fileState;ne.id===C.selected.id&&ne.status==="ready"&&ne.data!==null&&ce(C.fileLoadedAt,$)||rt(C.selected,S.signal)}return an(S.signal),()=>{Ne.current=!1,jt.current+=1,S.abort();for(let ne of ht.current.values())ne.abort();ht.current.clear(),Ze.current!==null&&Ze.current.abort(),Ze.current=null,et.current!==null&&clearTimeout(et.current)}},[at,rt,an,C]),o(()=>{C.levels=Z},[Z,C]),o(()=>{C.fileState=Ee},[Ee,C]),o(()=>{C.authState=Le},[Le,C]),o(()=>{C.expanded=xe,C.selected=Q,Ni(R(),q,{expanded:[...xe],selected:Q})},[xe,Q,q,C]),o(()=>{let S=Pn.current;S!==null&&C.treeScrollTop>0&&(S.scrollTop=C.treeScrollTop)},[Z,xe,C]),o(()=>{let S=Ft.current;if(S===null)return;Ft.current=null;let $=S==="viewer"?Sn.current:St.current;$!=null&&$.offsetParent!==null&&typeof $.focus=="function"&&$.focus()},[Q]),o(()=>{if(!qe)return;let S=setTimeout(()=>{let ne=sn.current;ne!==null&&typeof ne.focus=="function"&&ne.focus()},0),$=ne=>{Wt.current!==null&&!Wt.current.contains(ne.target)&&nt(!1)},ge=ne=>{if(ne.key!=="Escape")return;ne.stopPropagation(),nt(!1);let Ie=Dn.current;Ie!==null&&typeof Ie.focus=="function"&&Ie.focus()};return document.addEventListener("pointerdown",$),document.addEventListener("keydown",ge),()=>{clearTimeout(S),document.removeEventListener("pointerdown",$),document.removeEventListener("keydown",ge)}},[qe]),o(()=>{!Le.configured&&qe&&nt(!1)},[Le.configured,qe]);function or(S){St.current=S}function Ce(S){let $=!xe.has(S.id);ve(ge=>{let ne=new Set(ge);return $?ne.add(S.id):ne.delete(S.id),ne}),$&&at(S.id)}function Gt(S,$){let ge={id:S.id,name:S.name,type:S.type,path:`/${[...$.map(ne=>ne.name),S.name].join("/")}`};Ft.current="viewer",fe(ge),rt(ge)}function on(){Ft.current="tree",fe(null)}function zn(){for(let ge of ht.current.values())ge.abort();ht.current.clear(),Ot.current=new Map,Ze.current!==null&&Ze.current.abort(),Ze.current=null,Mt.current+=1,et.current!==null&&(clearTimeout(et.current),et.current=null),Ft.current=null;let S=new Map([[A,{status:"loading",entries:null,error:null}]]),$={id:null,status:"idle",data:null,error:null};C.levels=S,C.expanded=new Set,C.selected=null,C.fileState=$,C.levelLoadedAt=new Map,C.fileLoadedAt=0,C.treeScrollTop=0,Oi(R(),q),ae(S),ve(C.expanded),fe(null),Xe($),bt("idle"),nt(!1),dt(!1),Ht(null)}function _n(S){xt({status:"ready",configured:S?.configured===!0,username:typeof S?.username=="string"&&S.username!==""?S.username:null,source:typeof S?.source=="string"?S.source:"external",canLogout:S?.canLogout===!0,error:null})}async function ln(S){let $=await E("auth/login",S);Ne.current&&(_n($),zn(),at(A))}async function $n(){if(!pt){dt(!0),Ht(null);try{let S=await E("auth/logout",{});if(!Ne.current)return;_n(S),zn(),at(A)}catch(S){if(!Ne.current)return;dt(!1),Ht(m(S).message)}}}function Bn(){an(),at(A);for(let S of xe)at(S);Q!==null&&rt(Q)}async function lr(){let S=Ee.data?.code;if(typeof S!="string")return;let $="copied";try{await navigator.clipboard.writeText(S)}catch{$="failed"}bt($),et.current!==null&&clearTimeout(et.current),et.current=setTimeout(()=>{et.current=null,Ne.current&&bt("idle")},$==="failed"?3500:1600)}let Ct=Ee.status==="loading"||[...Z.values()].some(S=>S.status==="loading"),ot=Z.get(A),cr=Q!==null,ft=Le.status==="ready"&&!Le.configured||ot?.status==="error"&&ot.error?.code==="AUTH_MISSING"||Q!==null&&Ee.status==="error"&&Ee.error?.code==="AUTH_MISSING",qt=Le.configured?Le.username??h("account.signedIn"):Le.status==="checking"?h("account.checking"):h("account.notSignedIn"),It=Le.source==="stored"?h("account.sourceStored"):Le.source==="mixed"?h("account.sourceMixed"):h("account.sourceExternal");return e(r,null,e("style",null,tt),e("div",{className:"astr-root","data-astr-explorer":"","data-has-selection":cr?"true":"false","data-astr-busy":Ct?"true":"false","data-auth-missing":ft?"true":"false"},e("div",{className:"astr-header"},e("div",{className:"astr-header-label"},e(L,{size:16}),e("span",null,h("tab.title"))),e("button",{type:"button",className:Ct?"astr-tool astr-refresh is-busy":"astr-tool astr-refresh",title:h(Ct?"status.busy":"refresh"),"aria-label":h("refresh"),"aria-busy":Ct,"data-astr-refresh":"",onClick:Bn},e("span",{className:Ct?"astr-refresh-glyph astr-spinning":"astr-refresh-glyph"},e(_))),e("span",{className:"astr-sr-only",role:"status","aria-live":"polite"},h(Ct?"status.busy":"status.ready"))),ft?e(K,{onSubmit:ln,t:h}):e("div",{className:"astr-body"},e("div",{className:"astr-tree-pane",role:"navigation","aria-label":h("tree.label")},e("div",{className:"astr-tree-scroll",ref:Pn,onScroll:S=>{C.treeScrollTop=S.currentTarget.scrollTop}},ot!==void 0&&ot.status==="error"&&(ot.entries===null||ot.entries.length===0)?e(Je,{error:ot.error,onRetry:()=>{an(),at(A)},title:h("tree.failed"),t:h}):ot===void 0||ot.status==="loading"&&ot.entries===null?e("p",{className:"astr-note",role:"status"},e(pe),e("span",null,h("tree.loading"))):e("div",{className:"astr-tree"},e(rn,{groupId:A,depth:0,levels:Z,expanded:xe,loadLevel:at,trail:[],selectedId:Q?.id??null,onToggle:Ce,onOpen:Gt,rememberRow:or,t:h})))),e("section",{className:"astr-viewer","aria-label":h("tab.title")},e(de,{selected:Q,fileState:Ee,onBack:on,onRetry:()=>{Q!==null&&rt(Q)},onCopy:lr,copied:ut,backRef:Sn,t:h}))),e("div",{className:"astr-footer",ref:Wt,"data-astr-footer":""},Le.configured?e("button",{type:"button",ref:Dn,className:"astr-account-trigger",title:h("account.open"),"aria-haspopup":"dialog","aria-expanded":qe,"aria-controls":qe?"astr-account-popover":void 0,"data-astr-account":"","data-astr-source":Le.source,onClick:()=>{Ht(null),nt(S=>!S)}},e(be),e("span",{className:"astr-account-name","data-astr-username":Le.username??""},qt),e("span",{className:qe?"astr-account-caret is-open":"astr-account-caret"},e(ue))):e("span",{className:"astr-account-anonymous","data-astr-account-state":Le.status},e(be),e("span",{"data-astr-username":""},qt)),qe&&Le.configured&&e("div",{id:"astr-account-popover",className:"astr-account-popover",role:"dialog","aria-label":h("account.title"),"data-astr-account-popover":""},e("div",{className:"astr-popover-head"},e("span",{className:"astr-popover-avatar"},e(be,{size:17})),e("div",{className:"astr-popover-info"},e("div",{className:"astr-popover-name",title:qt},qt),e("div",{className:"astr-popover-source"},It))),Le.canLogout?e("div",{className:"astr-popover-actions"},e("button",{type:"button",ref:sn,className:"astr-logout-button",disabled:pt,"data-astr-logout":"",onClick:$n},e(pt?pe:Re),e("span",null,h(pt?"account.loggingOut":"account.logout")))):e("p",{className:"astr-popover-note"},h("account.externalNote")),yn!==null&&e("p",{className:"astr-popover-error",role:"alert"},`${h("account.logoutFailed")}: ${yn}`)))))}function it(u){return _e[u]??u}function v(u){let h=typeof u?.t=="function"?u.t:it;return e(r,null,e("span",{className:"astr-title-mark",style:{display:"inline-flex",flex:"none",color:"var(--dsw-alias-brand-primary)"}},e(L,{size:16})),e("span",null,h("tab.title")))}function D(u){let h=u.locale.bind(g);u.effect(()=>u.locale.register(g,{zh:_e,en:ee}),"astr-explorer: dictionaries"),u.effect(()=>u.sidebarRightTabs.register({id:b,kind:d,priority:"extension",title:()=>h("tab.title"),guide:[{id:"astr",order:30,title:()=>h("guide.title"),description:()=>h("guide.description"),icon:X}]}),"astr-explorer: tab type"),u.effect(()=>u.slots.inject("sidebar.right.pane.tab",()=>u.slots.register({name:"sidebar.right.pane.tab",key:b,locale:g},Ge)),"astr-explorer: tab body"),u.effect(()=>u.slots.inject("sidebar.right.pane.tab.title",()=>u.slots.register({name:"sidebar.right.pane.tab.title",key:b,locale:g},v)),"astr-explorer: tab title")}return{inject:["slots","sidebarRightTabs","locale"],apply:D}}return Ji(rc);})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
    return __astrExplorerBundle.createPlugin(require);
  },
})
