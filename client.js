/**
 * Meideng Astr Explorer — generated DSH Client bundle.
 * Source: src/client/entry.js
 * Rebuild: npm run build
 * Bundled third-party licenses: THIRD_PARTY_NOTICES/.
 */
window.__ModuleLoader__.load({
  id: '@yixikkjkj/dsh-meideng-astr-explorer',
  factory(require) {
var __astrExplorerBundle=(()=>{var $i=Object.create;var Ln=Object.defineProperty;var Bi=Object.getOwnPropertyDescriptor;var Ui=Object.getOwnPropertyNames;var Hi=Object.getPrototypeOf,ji=Object.prototype.hasOwnProperty;var Fi=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},Wi=(t,n)=>{for(var e in n)Ln(t,e,{get:n[e],enumerable:!0})},Kr=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of Ui(n))!ji.call(t,s)&&s!==e&&Ln(t,s,{get:()=>n[s],enumerable:!(r=Bi(n,s))||r.enumerable});return t};var Gi=(t,n,e)=>(e=t!=null?$i(Hi(t)):{},Kr(n||!t||!t.__esModule?Ln(e,"default",{value:t,enumerable:!0}):e,t)),qi=t=>Kr(Ln({},"__esModule",{value:!0}),t);var hi=Fi((pc,di)=>{var Zn=class{constructor(n){n.data===void 0&&(n.data={}),this.data=n.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function ei(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function Ct(t,...n){let e=Object.create(null);for(let r in t)e[r]=t[r];return n.forEach(function(r){for(let s in r)e[s]=r[s]}),e}function ti(t){if(t===null||typeof t!="object"||Object.isFrozen(t))return t;Object.freeze(t);for(let n of Object.getOwnPropertyNames(t))ti(t[n]);return t}var nl="</span>",Vs=t=>!!t.scope,rl=(t,{prefix:n})=>{if(t.startsWith("language:"))return t.replace("language:","language-");if(t.includes(".")){let e=t.split(".");return[`${n}${e.shift()}`,...e.map((r,s)=>`${r}${"_".repeat(s+1)}`)].join(" ")}return`${n}${t}`},Lr=class{constructor(n,e){this.buffer="",this.classPrefix=e.classPrefix,n.walk(this)}addText(n){this.buffer+=ei(n)}openNode(n){if(!Vs(n))return;let e=rl(n.scope,{prefix:this.classPrefix});this.span(e)}closeNode(n){Vs(n)&&(this.buffer+=nl)}value(){return this.buffer}span(n){this.buffer+=`<span class="${n}">`}},Xs=(t={})=>{let n={children:[]};return Object.assign(n,t),n},Dr=class t{constructor(){this.rootNode=Xs(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(n){this.top.children.push(n)}openNode(n){let e=Xs({scope:n});this.add(e),this.stack.push(e)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(n){return this.constructor._walk(n,this.rootNode)}static _walk(n,e){return typeof e=="string"?n.addText(e):e.children&&(n.openNode(e),e.children.forEach(r=>this._walk(n,r)),n.closeNode(e)),n}static _collapse(n){typeof n!="string"&&n.children&&(n.children.every(e=>typeof e=="string")?n.children=[n.children.join("")]:n.children.forEach(e=>{t._collapse(e)}))}},Pr=class extends Dr{constructor(n){super(),this.options=n}addText(n){n!==""&&this.add(n)}startScope(n){this.openNode(n)}endScope(){this.closeNode()}__addSublanguage(n,e){let r=n.root;e&&(r.scope=`language:${e}`),this.add(r)}toHTML(){return new Lr(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function Sn(t){return t?typeof t=="string"?t:t.source:null}function ni(t){return Gt("(?=",t,")")}function sl(t){return Gt("(?:",t,")*")}function il(t){return Gt("(?:",t,")?")}function Gt(...t){return t.map(e=>Sn(e)).join("")}function al(t){let n=t[t.length-1];return typeof n=="object"&&n.constructor===Object?(t.splice(t.length-1,1),n):{}}function Xn(...t){return"("+(al(t).capture?"":"?:")+t.map(r=>Sn(r)).join("|")+")"}function ri(t){return new RegExp(t.toString()+"|").exec("").length-1}function ol(t,n){let e=t&&t.exec(n);return e&&e.index===0}var ll=new RegExp(Xn(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function $r(t,{joinWith:n}){let e=0;return t.map(r=>{e+=1;let s=e,o=Sn(r),a="";for(;o.length>0;){let l=ll.exec(o);if(!l){a+=o;break}a+=o.substring(0,l.index),o=o.substring(l.index+l[0].length),l[0][0]==="\\"&&l[1]?a+="\\"+String(Number(l[1])+s):(a+=l[0],(l[0]==="("||/^\(\?[<']/.test(l[0]))&&e++)}return a}).map(r=>`(${r})`).join(n)}var cl=/\b\B/,si="[a-zA-Z]\\w*",Br="[a-zA-Z_]\\w*",ii="\\b\\d+(\\.\\d+)?",ai="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",oi="\\b(0b[01]+)",ul="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",pl=(t={})=>{let n=/^#![ ]*\//;return t.binary&&(t.begin=Gt(n,/.*\b/,t.binary,/\b.*/)),Ct({scope:"meta",begin:n,end:/$/,relevance:0,"on:begin":(e,r)=>{e.index!==0&&r.ignoreMatch()}},t)},En={begin:"\\\\[\\s\\S]",relevance:0},dl={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[En]},hl={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[En]},fl={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},Yn=function(t,n,e={}){let r=Ct({scope:"comment",begin:t,end:n,contains:[]},e);r.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let s=Xn("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:Gt(/[ ]+/,"(",s,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),r},gl=Yn("//","$"),ml=Yn("/\\*","\\*/"),bl=Yn("#","$"),xl={scope:"number",begin:ii,relevance:0},wl={scope:"number",begin:ai,relevance:0},kl={scope:"number",begin:oi,relevance:0},yl={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[En,{begin:/\[/,end:/\]/,relevance:0,contains:[En]}]},_l={scope:"title",begin:si,relevance:0},vl={scope:"title",begin:Br,relevance:0},Sl={begin:"\\.\\s*"+Br,relevance:0},El=function(t){return Object.assign(t,{"on:begin":(n,e)=>{e.data._beginMatch=n[1]},"on:end":(n,e)=>{e.data._beginMatch!==n[1]&&e.ignoreMatch()}})},qn=Object.freeze({__proto__:null,APOS_STRING_MODE:dl,BACKSLASH_ESCAPE:En,BINARY_NUMBER_MODE:kl,BINARY_NUMBER_RE:oi,COMMENT:Yn,C_BLOCK_COMMENT_MODE:ml,C_LINE_COMMENT_MODE:gl,C_NUMBER_MODE:wl,C_NUMBER_RE:ai,END_SAME_AS_BEGIN:El,HASH_COMMENT_MODE:bl,IDENT_RE:si,MATCH_NOTHING_RE:cl,METHOD_GUARD:Sl,NUMBER_MODE:xl,NUMBER_RE:ii,PHRASAL_WORDS_MODE:fl,QUOTE_STRING_MODE:hl,REGEXP_MODE:yl,RE_STARTERS_RE:ul,SHEBANG:pl,TITLE_MODE:_l,UNDERSCORE_IDENT_RE:Br,UNDERSCORE_TITLE_MODE:vl});function Al(t,n){t.input[t.index-1]==="."&&n.ignoreMatch()}function Tl(t,n){t.className!==void 0&&(t.scope=t.className,delete t.className)}function Rl(t,n){n&&t.beginKeywords&&(t.begin="\\b("+t.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",t.__beforeBegin=Al,t.keywords=t.keywords||t.beginKeywords,delete t.beginKeywords,t.relevance===void 0&&(t.relevance=0))}function Nl(t,n){Array.isArray(t.illegal)&&(t.illegal=Xn(...t.illegal))}function Ol(t,n){if(t.match){if(t.begin||t.end)throw new Error("begin & end are not supported with match");t.begin=t.match,delete t.match}}function Ml(t,n){t.relevance===void 0&&(t.relevance=1)}var Cl=(t,n)=>{if(!t.beforeMatch)return;if(t.starts)throw new Error("beforeMatch cannot be used with starts");let e=Object.assign({},t);Object.keys(t).forEach(r=>{delete t[r]}),t.keywords=e.keywords,t.begin=Gt(e.beforeMatch,ni(e.begin)),t.starts={relevance:0,contains:[Object.assign(e,{endsParent:!0})]},t.relevance=0,delete e.beforeMatch},Il=["of","and","for","in","not","or","if","then","parent","list","value"],Ll="keyword";function li(t,n,e=Ll){let r=Object.create(null);return typeof t=="string"?s(e,t.split(" ")):Array.isArray(t)?s(e,t):Object.keys(t).forEach(function(o){Object.assign(r,li(t[o],n,o))}),r;function s(o,a){n&&(a=a.map(l=>l.toLowerCase())),a.forEach(function(l){let c=l.split("|");r[c[0]]=[o,Dl(c[0],c[1])]})}}function Dl(t,n){return n?Number(n):Pl(t)?0:1}function Pl(t){return Il.includes(t.toLowerCase())}var Ys={},Wt=t=>{console.error(t)},Ks=(t,...n)=>{console.log(`WARN: ${t}`,...n)},ln=(t,n)=>{Ys[`${t}/${n}`]||(console.log(`Deprecated as of ${t}. ${n}`),Ys[`${t}/${n}`]=!0)},Vn=new Error;function ci(t,n,{key:e}){let r=0,s=t[e],o={},a={};for(let l=1;l<=n.length;l++)a[l+r]=s[l],o[l+r]=!0,r+=ri(n[l-1]);t[e]=a,t[e]._emit=o,t[e]._multi=!0}function zl(t){if(Array.isArray(t.begin)){if(t.skip||t.excludeBegin||t.returnBegin)throw Wt("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),Vn;if(typeof t.beginScope!="object"||t.beginScope===null)throw Wt("beginScope must be object"),Vn;ci(t,t.begin,{key:"beginScope"}),t.begin=$r(t.begin,{joinWith:""})}}function $l(t){if(Array.isArray(t.end)){if(t.skip||t.excludeEnd||t.returnEnd)throw Wt("skip, excludeEnd, returnEnd not compatible with endScope: {}"),Vn;if(typeof t.endScope!="object"||t.endScope===null)throw Wt("endScope must be object"),Vn;ci(t,t.end,{key:"endScope"}),t.end=$r(t.end,{joinWith:""})}}function Bl(t){t.scope&&typeof t.scope=="object"&&t.scope!==null&&(t.beginScope=t.scope,delete t.scope)}function Ul(t){Bl(t),typeof t.beginScope=="string"&&(t.beginScope={_wrap:t.beginScope}),typeof t.endScope=="string"&&(t.endScope={_wrap:t.endScope}),zl(t),$l(t)}function Hl(t){function n(a,l){return new RegExp(Sn(a),"m"+(t.case_insensitive?"i":"")+(t.unicodeRegex?"u":"")+(l?"g":""))}class e{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(l,c){c.position=this.position++,this.matchIndexes[this.matchAt]=c,this.regexes.push([c,l]),this.matchAt+=ri(l)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let l=this.regexes.map(c=>c[1]);this.matcherRe=n($r(l,{joinWith:"|"}),!0),this.lastIndex=0}exec(l){this.matcherRe.lastIndex=this.lastIndex;let c=this.matcherRe.exec(l);if(!c)return null;let x=c.findIndex((g,R)=>R>0&&g!==void 0),d=this.matchIndexes[x];return c.splice(0,x),Object.assign(c,d)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(l){if(this.multiRegexes[l])return this.multiRegexes[l];let c=new e;return this.rules.slice(l).forEach(([x,d])=>c.addRule(x,d)),c.compile(),this.multiRegexes[l]=c,c}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(l,c){this.rules.push([l,c]),c.type==="begin"&&this.count++}exec(l){let c=this.getMatcher(this.regexIndex);c.lastIndex=this.lastIndex;let x=c.exec(l);if(this.resumingScanAtSamePosition()&&!(x&&x.index===this.lastIndex)){let d=this.getMatcher(0);d.lastIndex=this.lastIndex+1,x=d.exec(l)}return x&&(this.regexIndex+=x.position+1,this.regexIndex===this.count&&this.considerAll()),x}}function s(a){let l=new r;return a.contains.forEach(c=>l.addRule(c.begin,{rule:c,type:"begin"})),a.terminatorEnd&&l.addRule(a.terminatorEnd,{type:"end"}),a.illegal&&l.addRule(a.illegal,{type:"illegal"}),l}function o(a,l){let c=a;if(a.isCompiled)return c;[Tl,Ol,Ul,Cl].forEach(d=>d(a,l)),t.compilerExtensions.forEach(d=>d(a,l)),a.__beforeBegin=null,[Rl,Nl,Ml].forEach(d=>d(a,l)),a.isCompiled=!0;let x=null;return typeof a.keywords=="object"&&a.keywords.$pattern&&(a.keywords=Object.assign({},a.keywords),x=a.keywords.$pattern,delete a.keywords.$pattern),x=x||/\w+/,a.keywords&&(a.keywords=li(a.keywords,t.case_insensitive)),c.keywordPatternRe=n(x,!0),l&&(a.begin||(a.begin=/\B|\b/),c.beginRe=n(c.begin),!a.end&&!a.endsWithParent&&(a.end=/\B|\b/),a.end&&(c.endRe=n(c.end)),c.terminatorEnd=Sn(c.end)||"",a.endsWithParent&&l.terminatorEnd&&(c.terminatorEnd+=(a.end?"|":"")+l.terminatorEnd)),a.illegal&&(c.illegalRe=n(a.illegal)),a.contains||(a.contains=[]),a.contains=[].concat(...a.contains.map(function(d){return jl(d==="self"?a:d)})),a.contains.forEach(function(d){o(d,c)}),a.starts&&o(a.starts,l),c.matcher=s(c),c}if(t.compilerExtensions||(t.compilerExtensions=[]),t.contains&&t.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return t.classNameAliases=Ct(t.classNameAliases||{}),o(t)}function ui(t){return t?t.endsWithParent||ui(t.starts):!1}function jl(t){return t.variants&&!t.cachedVariants&&(t.cachedVariants=t.variants.map(function(n){return Ct(t,{variants:null},n)})),t.cachedVariants?t.cachedVariants:ui(t)?Ct(t,{starts:t.starts?Ct(t.starts):null}):Object.isFrozen(t)?Ct(t):t}var Fl="11.13.0",zr=class extends Error{constructor(n,e){super(n),this.name="HTMLInjectionError",this.html=e}},Ir=ei,Qs=Ct,Js=Symbol("nomatch"),Wl=7,pi=function(t){let n=Object.create(null),e=Object.create(null),r=[],s=!0,o="Could not find the language '{}', did you forget to load/include a language module?",a={disableAutodetect:!0,name:"Plain text",contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:Pr};function c(m){return l.noHighlightRe.test(m)}function x(m){let N=m.className+" ";N+=m.parentNode?m.parentNode.className:"";let H=l.languageDetectRe.exec(N);if(H){let D=K(H[1]);return D||(Ks(o.replace("{}",H[1])),Ks("Falling back to no-highlight mode for this block.",m)),D?H[1]:"no-highlight"}return N.split(/\s+/).find(D=>c(D)||K(D))}function d(m,N,H){let D="",V="";typeof N=="object"?(D=m,H=N.ignoreIllegals,V=N.language):(ln("10.7.0","highlight(lang, code, ...args) has been deprecated."),ln("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),V=m,D=N),H===void 0&&(H=!0);let le={code:D,language:V};oe("before:highlight",le);let Re=le.result?le.result:g(le.language,le.code,H);return Re.code=le.code,oe("after:highlight",Re),Re}function g(m,N,H,D){let V=Object.create(null);function le(b,_){return b.keywords[_]}function Re(){if(!ee.keywords){Z.addText(p);return}let b=0;ee.keywordPatternRe.lastIndex=0;let _=ee.keywordPatternRe.exec(p),S="";for(;_;){S+=p.substring(b,_.index);let I=Ye.case_insensitive?_[0].toLowerCase():_[0],re=le(ee,I);if(re){let[J,ae]=re;if(Z.addText(S),S="",V[I]=(V[I]||0)+1,V[I]<=Wl&&(f+=ae),J.startsWith("_"))S+=_[0];else{let G=Ye.classNameAliases[J]||J;C(_[0],G)}}else S+=_[0];b=ee.keywordPatternRe.lastIndex,_=ee.keywordPatternRe.exec(p)}S+=p.substring(b),Z.addText(S)}function ne(){if(p==="")return;let b=null;if(typeof ee.subLanguage=="string"){if(!n[ee.subLanguage]){Z.addText(p);return}b=g(ee.subLanguage,p,!0,Lt[ee.subLanguage]),Lt[ee.subLanguage]=b._top}else b=T(p,ee.subLanguage.length?ee.subLanguage:null);ee.relevance>0&&(f+=b.relevance),Z.__addSublanguage(b._emitter,b.language)}function k(){ee.subLanguage!=null?ne():Re(),p=""}function C(b,_){b!==""&&(Z.startScope(_),Z.addText(b),Z.endScope())}function W(b,_){let S=1,I=_.length-1;for(;S<=I;){if(!b._emit[S]){S++;continue}let re=Ye.classNameAliases[b[S]]||b[S],J=_[S];re?C(J,re):(p=J,Re(),p=""),S++}}function F(b,_){return b.scope&&typeof b.scope=="string"&&Z.openNode(Ye.classNameAliases[b.scope]||b.scope),b.beginScope&&(b.beginScope._wrap?(C(p,Ye.classNameAliases[b.beginScope._wrap]||b.beginScope._wrap),p=""):b.beginScope._multi&&(W(b.beginScope,_),p="")),Ie.push(b),ee=b,ee}function ke(b,_,S){let I=Ie[b],re=ol(I.endRe,S);if(re){if(I["on:end"]){let J=new Zn(I);I["on:end"](_,J),J.isMatchIgnored&&(re=!1)}if(re){for(;Ie[b].endsParent&&b>0;)b--;return b}}return I.endsWithParent&&b>0?ke(b-1,_,S):null}function _e(b){return ee.matcher.regexIndex===0?(p+=b[0],1):(Q=!0,0)}function Ve(b){let _=b[0],S=b.rule,I=new Zn(S),re=[S.__beforeBegin,S["on:begin"]];for(let J of re)if(J&&(J(b,I),I.isMatchIgnored))return _e(_);return S.skip?p+=_:(S.excludeBegin&&(p+=_),k(),!S.returnBegin&&!S.excludeBegin&&(p=_)),F(S,b),S.returnBegin?0:_.length}function be(b){let _=b[0],S=N.substring(b.index),I=ke(Ie.length-1,b,S);if(I===null)return Js;let re=Ie[I],J=ee;for(ee.endScope&&ee.endScope._wrap?(k(),C(_,ee.endScope._wrap)):ee.endScope&&ee.endScope._multi?(k(),W(ee.endScope,b)):J.skip?p+=_:(J.returnEnd||J.excludeEnd||(p+=_),k(),J.excludeEnd&&(p=_));Ie.length>I;)ee.scope&&Z.closeNode(),!ee.skip&&!ee.subLanguage&&(f+=ee.relevance),Ie.pop(),ee=Ie[Ie.length-1];return re.starts&&F(re.starts,b),J.returnEnd?0:_.length}function ft(){for(let b=1;b<Ie.length;b++){let _=Ie[b].scope;_&&Z.openNode(_)}}let Fe={};function vt(b,_){let S=_&&_[0];if(p+=b,S==null)return k(),0;if(Fe.type==="begin"&&_.type==="end"&&Fe.index===_.index&&S===""){if(p+=N.slice(_.index,_.index+1),!s){let I=new Error(`0 width match regex (${m})`);throw I.languageName=m,I.badRule=Fe.rule,I}return 1}if(Fe=_,_.type==="begin")return Ve(_);if(_.type==="illegal"&&!H){let I=new Error('Illegal lexeme "'+S+'" for mode "'+(ee.scope||"<unnamed>")+'"');throw I.mode=ee,I}else if(_.type==="end"){let I=be(_);if(I!==Js)return I}if(_.type==="illegal"&&S==="")return _.index===N.length||(p+=`
`),1;if(E>1e5&&E>_.index*3)throw new Error("potential infinite loop, way more iterations than matches");return p+=S,S.length}let Ye=K(m);if(!Ye)throw Wt(o.replace("{}",m)),new Error('Unknown language: "'+m+'"');let un=Hl(Ye),It="",Ie=D?D.slice():[un],ee=Ie[Ie.length-1],Lt={},Z=new l.__emitter(l);ft();let p="",f=0,B=0,E=0,Q=!1;try{if(Ye.__emitTokens)Ye.__emitTokens(N,Z);else{for(ee.matcher.considerAll();;){E++,Q?Q=!1:ee.matcher.considerAll(),ee.matcher.lastIndex=B;let b=ee.matcher.exec(N);if(!b)break;let _=N.substring(B,b.index),S=vt(_,b);B=b.index+S}vt(N.substring(B))}return Z.finalize(),It=Z.toHTML(),{language:m,value:It,relevance:f,illegal:!1,_emitter:Z,_top:Ie}}catch(b){if(b.message&&b.message.includes("Illegal"))return{language:m,value:Ir(N),illegal:!0,relevance:0,_illegalBy:{message:b.message,index:B,context:N.slice(B-100,B+100),mode:b.mode,resultSoFar:It},_emitter:Z};if(s)return{language:m,value:Ir(N),illegal:!1,relevance:0,errorRaised:b,_emitter:Z,_top:Ie};throw b}}function R(m){let N={value:Ir(m),illegal:!1,relevance:0,_top:[a],_emitter:new l.__emitter(l)};return N._emitter.addText(m),N}function T(m,N){N=N||l.languages||Object.keys(n);let H=R(m),D=N.filter(K).filter(we).map(k=>g(k,m,!1));D.unshift(H);let V=D.sort((k,C)=>{if(k.relevance!==C.relevance)return C.relevance-k.relevance;if(k.language&&C.language){if(K(k.language).supersetOf===C.language)return 1;if(K(C.language).supersetOf===k.language)return-1}return 0}),[le,Re]=V,ne=le;return ne.secondBest=Re,ne}function O(m,N,H){let D=N&&e[N]||H;m.classList.add("hljs"),m.classList.add(`language-${D}`)}function j(m){let N=null,H=x(m);if(c(H))return;if(oe("before:highlightElement",{el:m,language:H}),m.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",m);return}if(m.children.length>0&&(l.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(m)),l.throwUnescapedHTML))throw new zr("One of your code blocks includes unescaped HTML.",m.innerHTML);N=m;let D=N.textContent,V=H?d(D,{language:H,ignoreIllegals:!0}):T(D);m.innerHTML=V.value,m.dataset.highlighted="yes",O(m,H,V.language),m.result={language:V.language,re:V.relevance,relevance:V.relevance},V.secondBest&&(m.secondBest={language:V.secondBest.language,relevance:V.secondBest.relevance}),oe("after:highlightElement",{el:m,result:V,text:D})}function L(m){l=Qs(l,m)}let v=()=>{z(),ln("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function M(){z(),ln("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let $=!1;function z(m){let N=m&&m.root||document;function H(){z(m)}if(N===document&&document.readyState==="loading"){$||window.addEventListener("DOMContentLoaded",H,!1),$=!0;return}N.querySelectorAll(l.cssSelector).forEach(j)}function de(m,N){let H=null;try{H=N(t)}catch(D){if(Wt("Language definition for '{}' could not be registered.".replace("{}",m)),s)Wt(D);else throw D;H=a}H.name||(H.name=m),n[m]=H,H.rawDefinition=N.bind(null,t),H.aliases&&he(H.aliases,{languageName:m})}function Ee(m){delete n[m];for(let N of Object.keys(e))e[N]===m&&delete e[N]}function Y(){return Object.keys(n)}function K(m){return m=(m||"").toLowerCase(),n[m]||n[e[m]]}function he(m,{languageName:N}){typeof m=="string"&&(m=[m]),m.forEach(H=>{e[H.toLowerCase()]=N})}function we(m){let N=K(m);return N&&!N.disableAutodetect}function ie(m){m["before:highlightBlock"]&&!m["before:highlightElement"]&&(m["before:highlightElement"]=N=>{m["before:highlightBlock"](Object.assign({block:N.el},N))}),m["after:highlightBlock"]&&!m["after:highlightElement"]&&(m["after:highlightElement"]=N=>{m["after:highlightBlock"](Object.assign({block:N.el},N))})}function fe(m){ie(m),r.push(m)}function Me(m){let N=r.indexOf(m);N!==-1&&r.splice(N,1)}function oe(m,N){let H=m;r.forEach(function(D){D[H]&&D[H](N)})}function Te(m){return ln("10.7.0","highlightBlock will be removed entirely in v12.0"),ln("10.7.0","Please use highlightElement now."),j(m)}Object.assign(t,{highlight:d,highlightAuto:T,highlightAll:z,highlightElement:j,highlightBlock:Te,configure:L,initHighlighting:v,initHighlightingOnLoad:M,registerLanguage:de,unregisterLanguage:Ee,listLanguages:Y,getLanguage:K,registerAliases:he,autoDetection:we,inherit:Qs,addPlugin:fe,removePlugin:Me}),t.debugMode=function(){s=!1},t.safeMode=function(){s=!0},t.versionString=Fl,t.regex={concat:Gt,lookahead:ni,either:Xn,optional:il,anyNumberOfTimes:sl};for(let m in qn)typeof qn[m]=="object"&&ti(qn[m]);return Object.assign(t,qn),t},cn=pi({});cn.newInstance=()=>pi({});di.exports=cn;cn.HighlightJS=cn;cn.default=cn});var Yl={};Wi(Yl,{createPlugin:()=>Xl});function pr(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Ht=pr();function us(t){Ht=t}var Bt={exec:()=>null};function zt(t){let n=[];return e=>{let r=Math.max(0,Math.min(3,e-1)),s=n[r];return s||(s=t(r),n[r]=s),s}}function P(t,n=""){let e=typeof t=="string"?t:t.source,r={replace:(s,o)=>{let a=typeof o=="string"?o:o.source;return a=a.replace(ce.caret,"$1"),e=e.replace(s,a),r},getRegex:()=>new RegExp(e,n)};return r}var ar=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),ps="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",ce={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,leadingSpaceTabGlobal:/^[ \t]+/gm,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,setextContinuationIndent:/\n[ \t]+/g,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(ps+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:zt(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:zt(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:zt(t=>new RegExp(`^ {0,${t}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:zt(t=>new RegExp(`^ {0,${t}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:zt(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:zt(t=>new RegExp(`^ {0,${t}}(?:</?(?:${hr})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:zt(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},Zi=/^(?:[ \t]*(?:\n|$))+/,Vi=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Xi=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,wn=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Yi=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,kn=/ {0,3}#{1,6}(?:[ \t\n]|$)/,dr=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,hr="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",yn=P(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",hr).getRegex(),ds=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,hs=(t,n=ce.listInterruptsParagraph)=>P(ds).replace("listInterrupt",n).replace(/bull/g,dr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,yn).getRegex(),Qr=hs(kn),Jr=P(ds).replace("listInterrupt",ce.listInterruptsParagraph).replace(/bull/g,dr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,kn).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,yn).getRegex(),fr=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Ki=/^[^\n]+/,gr=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Qi=P(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",gr).replace("title",/(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(),Ji=P(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,dr).getRegex(),mr=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,ea=P("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",mr).replace("tag",hr).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),br=(t,n=kn)=>P(fr).replace("hr",wn).replace("heading",n).replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",yn).getRegex(),ta=br(ce.listInterruptsParagraph),xr=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,na=br(xr),es=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,fs=t=>P(/^(first)(?:next)*/).replace("first",P(es).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",P(es).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,t).getRegex(),ra=fs(na),wr={blockquote:ra,code:Vi,def:Qi,fences:Xi,heading:Yi,hr:wn,html:ea,lheading:Qr,lheadingAfterDef:P(Qr).replace("(?: {4}| {0,3}\\t)|","").getRegex(),list:Ji,newline:Zi,paragraph:ta,table:Bt,text:Ki},sa=P(ps+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",wn).replace("heading",kn).replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",xr).replace("html",yn).getRegex(),ia={...wr,lheading:Jr,lheadingAfterDef:P(Jr).replace("(?: {4}| {0,3}\\t)|","").getRegex(),table:sa,paragraph:P(fr).replace("hr",wn).replace("heading",kn).replace("|lheading","").replace("table",ce.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",ce.listInterruptsParagraph).replace("html",yn).getRegex()},gs=/ {0,3}#{1,6}(?:\s|$)/,aa=hs(gs,/bull /),oa={...wr,blockquote:fs(br(xr,gs)),html:P(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",mr).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Bt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:P(fr).replace("hr",wn).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("lheading",aa).getRegex()},la=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,ca=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,ms=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,ua=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,_t=/[\p{P}\p{S}]/u,nn=/[\s\p{P}\p{S}]/u,rn=/[^\s\p{P}\p{S}]/u,pa=P(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,nn).getRegex(),da=/[\p{Pi}\p{Ps}"']/u,bs=/(?!~)[\p{P}\p{S}]/u,ha=/(?!~)[\s\p{P}\p{S}]/u,fa=/(?:[^\s\p{P}\p{S}]|~)/u,ga=P(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",ar?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(),xs=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,ma=P(xs,"u").replace(/punct/g,_t).getRegex(),ba=P(xs,"u").replace(/punct/g,bs).getRegex(),xa=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,wa=P(xa,"u").replace(/openQuote/g,da).replace(/punct/g,_t).getRegex(),ws="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",ka=P(ws,"gu").replace(/notPunctSpace/g,rn).replace(/punctSpace/g,nn).replace(/punct/g,_t).getRegex(),ya=P(ws,"gu").replace(/\(\?=\[\\s\]\|\$\)/g,"(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g,"(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g,`(?=~*${rn.source})`).replace(/\(\?=punct\)/g,"(?=~*punct)").replace(/notPunctSpace/g,fa).replace(/punctSpace/g,ha).replace(/punct/g,bs).getRegex(),_a="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",va=P(_a,"gu").replace(/notPunctSpace/g,rn).replace(/punctSpace/g,nn).replace(/punct/g,_t).getRegex(),Sa=P("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,rn).replace(/punctSpace/g,nn).replace(/punct/g,_t).getRegex(),Ea="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",Aa=P(Ea,"gu").replace(/notPunctSpace/g,rn).replace(/punctSpace/g,nn).replace(/punct/g,_t).getRegex(),Ta=P(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,_t).getRegex(),Ra="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Na=P(Ra,"gu").replace(/notPunctSpace/g,rn).replace(/punctSpace/g,nn).replace(/punct/g,_t).getRegex(),Oa=/\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g,Ma=P(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,_t).getRegex(),Ca=P(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ia=P(mr).replace("(?:-->|$)","-->").getRegex(),La=P("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ia).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),ks=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Pn=P(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",ks).getRegex(),Bn=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,Da=P(/\((?:char)*\)/).replace("char",Bn).getRegex(),Pa=P(/\((?:char|p1)*\)/).replace("char",Bn).replace("p1",Da).getRegex(),za=P(/\((?:char|p2)*\)/).replace("char",Bn).replace("p2",Pa).getRegex(),$a=P(/(?!<)(?:char|p3)+/).replace("char",Bn).replace("p3",za).getRegex(),Ba=P(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",Pn).replace("href",P(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",$a).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),Ua=P(/^!?\[(label)\]\[(ref)\]/).replace("label",Pn).replace("ref",gr).getRegex(),Ha=P(/^!?\[(ref)\](?:\[\])?/).replace("ref",gr).getRegex(),ts=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,ja=P(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",ks).getRegex(),Fa=P("reflink|nolink(?!\\()","g").replace("reflink",P(/^!?\[(label)\]\[(ref)\]/).replace("label",ja).replace("ref",ts).getRegex()).replace("nolink",P(/^!?\[(ref)\](?:\[\])?/).replace("ref",ts).getRegex()).getRegex(),kr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,ys=/[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,_s=P(/[A-Za-z0-9._+-]+@domain/).replace("domain",ys).getRegex(),Wa=P(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,_s).getRegex(),yr={_backpedal:Bt,anyPunctuation:Oa,anyPunctuationOutsideCode:Ma,autolink:Ca,blockSkip:ga,br:ms,code:ca,del:Bt,delLDelim:Bt,delRDelim:Bt,emStrongLDelim:ma,emStrongRDelimAst:ka,emStrongRDelimUnd:Sa,escape:la,link:Ba,nolink:Ha,punctuation:pa,reflink:Ua,reflinkSearch:Fa,tag:La,text:ua,url:Bt},Ga={...yr,emStrongLDelim:wa,emStrongRDelimAst:va,emStrongRDelimUnd:Aa,link:P(/^!?\[(label)\]\((.*?)\)/).replace("label",Pn).getRegex(),reflink:P(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Pn).getRegex()};function vs(t){return P(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead",t?/[A-Za-z0-9.+-]+(?=@)|/:"").replace("emailAhead",t?/(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/:"").replace("emailTail",t?/|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/:"").replace("protocolStart",ar?"(?<![a-zA-Z])":"").replace("protocol",kr).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",ar?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()}function Ss(t){return P(t).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()}var xn={...yr,emStrongRDelimAst:ya,emStrongLDelim:ba,delLDelim:Ta,delRDelim:Na,url:P(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",Wa).replace("protocol",kr).replace("email",P(_s).replace("@","(@)").getRegex()).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:vs(!0)},Es={...xn,br:P(ms).replace("{2,}","*").getRegex(),text:Ss(xn.text)},or={bare:P(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/,"g").replace("domain",ys).getRegex(),urlStart:P(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol",kr).getRegex(),text:vs(!1)},qa={...or,text:Ss(or.text)};function Za(t){if(t.url===xn.url){if(t.text===xn.text)return or;if(t.text===Es.text)return qa}}var Dn={normal:wr,gfm:ia,pedantic:oa},bn={normal:yr,gfm:xn,breaks:Es,pedantic:Ga},Va={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ns=t=>Va[t];function Ge(t,n){if(n){if(ce.escapeTest.test(t))return t.replace(ce.escapeReplace,ns)}else if(ce.escapeTestNoEncode.test(t))return t.replace(ce.escapeReplaceNoEncode,ns);return t}function Xa(t){return ce.numericCharacterReference.test(t)?t.replace(ce.numericCharacterReferenceOrAmpersand,(n,e,r)=>{if(e===void 0&&r===void 0)return"&amp;";let s=e===void 0?Number.parseInt(r,16):Number.parseInt(e,10);return s===0||s>1114111||s>=55296&&s<=57343?"�":s===38?"&amp;":String.fromCodePoint(s)}):t}function rs(t){try{t=encodeURI(t).replace(ce.percentDecode,"%")}catch{return null}return t}function sr(t,n){let e=t.replace(ce.findPipe,(r,s,o)=>{let a=!1,l=s;for(;--l>=0&&o[l]==="\\";)a=!a;return a?"|":" |"}).split(ce.splitPipe);if(ce.tableContent.test(e[0])||e.shift(),e.length>0&&!ce.tableContent.test(e[e.length-1])&&e.pop(),n)if(e.length>n)e.splice(n);else for(;e.length<n;)e.push("");for(let r=0;r<e.length;r++){let s=e[r],o=s.search(ce.tableContent);if(o===-1){e[r]="";continue}let a=s.length;for(;!ce.tableContent.test(s[a-1]);)a--;e[r]=s.slice(o,a).replace(ce.slashPipe,"|")}return e}function kt(t,n,e){let r=t.length;if(r===0)return"";let s=0;for(;s<r;){let o=t.charAt(r-s-1);if(o===n&&!e)s++;else if(o!==n&&e)s++;else break}return t.slice(0,r-s)}function ir(t){let n=t.length;for(;n>0;){let e=t.charCodeAt(n-1);if(e!==32&&e!==9&&e!==10)break;n--}return t.slice(0,n)}function ss(t){let n=t.split(`
`),e=n.length-1;for(;e>=0&&ce.blankLine.test(n[e]);)e--;return n.length-e<=2?t:n.slice(0,e+1).join(`
`)}function zn(t,n=!1){let e=n?ce.multipleSpaceGlobal:ce.multipleSpaceTabGlobal;return t.trim().replace(e," ").toLowerCase().toUpperCase().toLowerCase()}function is(t,n){if(t.indexOf(n[0])===-1&&t.indexOf(n[1])===-1)return-1;let e=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===n[0])e++;else if(t[r]===n[1]&&(e--,e<0))return r;return e>0?-2:-1}var tn=new WeakMap;function _r(t){let n={"*":-1,_:-1},e=-1,r=t.length;for(let s=0;s<r;s++){let o=t[s];if(o!=="*"&&o!=="_"&&o!=="~")continue;let a=s===0?`
`:t[s-1],l=s+1;for(;l<r&&t[l]===o;)l++;a!==" "&&a!=="	"&&a!==`
`&&a!=="\r"&&a!=="\f"&&(o==="~"?e=s:n[o]=s),s=l-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:n,lastPossibleDelCloserIndex:e}}function Ya(t,n){let e=_r(n),r=tn.get(t);r?r.push(e):tn.set(t,[e])}function Ka(t){let n=tn.get(t);n&&(n.pop(),n.length===0&&tn.delete(t))}function As(t,n,e){let r=tn.get(t)?.at(-1);return r&&r.maskedSrc===n?r.lastPossibleEmStrongCloserIndex[e]:_r(n).lastPossibleEmStrongCloserIndex[e]}function Ts(t,n){let e=tn.get(t)?.at(-1);return e&&e.maskedSrc===n?e.lastPossibleDelCloserIndex:_r(n).lastPossibleDelCloserIndex}function en(t,n=0){let e=n,r="";for(let s of t)if(s==="	"){let o=4-e%4;r+=" ".repeat(o),e+=o}else r+=s,e++;return r}function Qa(t){let n,e=!1;return t.map(r=>{if(e)return r;let{depth:s,expanded:o,keptIndent:a,content:l}=Ja(r,n?.depth??1/0);if(n?.depth!==s&&(n=void 0),n){let x=ce.blockquoteFenceClose.exec(l)?.[1];return!x||x[0]!==n.marker[0]||x.length<n.marker.length?a:(n=void 0,o)}if(e=ce.blockquoteListItemStart.test(l),e)return r;let c=ce.blockquoteFenceOpen.exec(l)?.[1];return c&&(n={marker:c,depth:s}),o}).join(`
`)}function Ja(t,n){let e=0,r=0,s=0,o=0,a="";for(;s<n;){let d=e,g=r;for(;t[d]===" "||t[d]==="	";)g+=as(t[d],g),d++;if(t[d]!==">"||g-o>3)break;a+=" ".repeat(g-r)+">",s++,e=d+1,r=g+1,o=t[e]===" "||t[e]==="	"?r+1:r}if(s===0)return{depth:s,expanded:t,keptIndent:t,content:t};let l="",c="";for(;(t[e]===" "||t[e]==="	")&&r<o+4;){let d=as(t[e],r);l+=" ".repeat(d),c+=r<o&&d>1?" ".repeat(d):t[e],r+=d,e++}let x=t.slice(e);return{depth:s,expanded:a+l+x,keptIndent:a+c+x,content:" ".repeat(Math.max(0,r-o))+x}}function as(t,n){return t==="	"?4-n%4:1}function eo(t,n){let e="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let s=n.inline.code.exec(t.slice(r));if(s){e+=s[0],r+=s[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){e+=t[r+1],r++;continue}e+=t[r]}return e}function os(t,n,e,r,s){let o=n.href,a=n.title||null,l=eo(t[1],s),c=t[0].charAt(0)==="!",x=r.state.inLink,d=r.state.linkEmitted,g=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let R=r.inlineTokens(t[1]),T=r.state.linkEmitted;if(r.state.linkEmitted=d,r.state.inLink=x,!c){if(T){r.state.inRawBlock=g;return}r.state.linkEmitted=!0}return{type:c?"image":"link",raw:e,href:o,title:a,text:l,tokens:R}}function to(t,n,e,r){let s=e.other.indentCodeCompensation.exec(t);if(s===null)return n;let o=s[1].length;return n.split(`
`).map(a=>{let l=e.other.beginningSpace.exec(a);if(l===null)return a;let[c]=l,x=c.indexOf("	");if(x!==-1&&x<o){if(r)return" ".repeat(4-o)+a.slice(x+1);if(t[o]==="~")return a}return a.slice(Math.min(c.length,o))}).join(`
`)}function no(t,n,e){if(t==="?")return t;if(t){let s=e.other.blockquoteFenceClose.exec(n);return s&&s[1][0]===t[0]&&s[1].length>=t.length?"":t}let r=0;for(;r<3&&n[r]===" ";)r++;return n[r]==="<"||e.other.blockquoteStart.test(n)||e.other.blockquoteListItemStart.test(n)?"?":n[r]!=="`"&&n[r]!=="~"?"":e.other.blockquoteFenceOpen.exec(n)?.[1]??""}function ls(t,n,e){let r=t,s;for(;!n.test(r)&&(s=e.other.nestedBlockMarker.exec(r));)r=r.slice(s[0].length);return r}function cs(t,n,e,r){if(!n.includes("<"))return!1;for(let s=0;s<n.length;s++){if(n[s]==="\\"){s++;continue}if(n[s]==="`"){let l=r.inline.code.exec(n.slice(s));if(l){s+=l[0].length-1;continue}}if(n[s]!=="<")continue;let o=t.slice(e+s),a=r.inline.tag.exec(o)||r.inline.autolink.exec(o);if(a){if(a[0].length>n.length-s)return!0;s+=a[0].length-1}}return!1}var yt=class{options;rules;lexer;constructor(t){this.options=t||Ht}space(t){let n=this.rules.block.newline.exec(t);if(n&&n[0].length>0)return{type:"space",raw:n[0]}}code(t){if(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def")return;let n=this.rules.block.code.exec(t);if(n){let e=this.options.pedantic?n[0]:ss(n[0]),r=e.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e,codeBlockStyle:"indented",text:r}}}fences(t){let n=this.rules.block.fences.exec(t);if(n){let e=n[0],r=to(e,n[3]||"",this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);n[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`);let s=n[2];if(s){let o=0,a=s.length;for(;o<a&&(s[o]===" "||s[o]==="	");)o++;for(;a>o&&(s[a-1]===" "||s[a-1]==="	");)a--;s=s.slice(o,a).replace(this.rules.inline.anyPunctuation,"$1")}return{type:"code",raw:e,lang:s,text:r}}}heading(t){let n=this.rules.block.heading.exec(t);if(n){let e=n[2].trim();if(this.rules.other.endingHash.test(e)){let r=kt(e,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(e=r.trim())}return{type:"heading",raw:kt(n[0],`
`),depth:n[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(t){let n=this.rules.block.hr.exec(t);if(n)return{type:"hr",raw:kt(n[0],`
`)}}blockquote(t){let n=this.rules.block.blockquote.exec(t);if(n){let e=kt(n[0],`
`).split(`
`),r="",s="",o=[];for(;e.length>0;){let a=!1,l=[],c;for(c=0;c<e.length;c++)if(this.rules.other.blockquoteStart.test(e[c]))l.push(e[c]),a=!0;else if(!a)l.push(e[c]);else break;e=e.slice(c);let x=l.join(`
`),d=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&x.includes("	")?Qa(l):x).replace(this.rules.other.blockquoteMarkerWhitespace,(v,M,$)=>$.startsWith(" ")?M+" "+$.slice(1):M+en($,M.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${x}`:x,s=s?`${s}
${d}`:d;let g=this.lexer.state.top,R=this.lexer.state.inBlockquote,T=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(d,o,!0),this.lexer.state.top=g,this.lexer.state.inBlockquote=R,e.length===0)break;let O=o.length-1;for(;!this.options.pedantic&&O>=0&&o[O].type==="space";)O--;let j=o[O],L=o.slice(O+1).map(v=>v.raw).join("");if(j?.type==="code"||j?.type==="heading"||j?.type==="hr"||j?.type==="html"||j?.type==="table")break;if(j?.type==="blockquote"){let v=j,M=e.join(`
`),$=v.raw+L+`
`+M.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[O-1];let z=this.blockquote($);this.lexer.state.inBlockquote=R,this.lexer.state.lastToken=T,o.splice(O,o.length-O,z);let de=$.slice(z.raw.length),Ee=de.startsWith(`
`)?de.slice(1):de,Y=Ee?Ee.split(`
`).length:0,K=Y?e.slice(0,-Y):e;if(K.length>0&&(r=`${r}
${K.join(`
`)}`),s=s.substring(0,s.length-L.length-v.text.length)+z.text,e=e.slice(K.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}else if(j?.type==="list"){let v=j,M=Y=>(Y.includes("	")?Y.replace(this.rules.other.blockquoteMarkerWhitespace,(K,he,we)=>we.startsWith(" ")?he+" "+we.slice(1):he+en(we,he.length)):Y).replace(this.rules.other.blockquoteSetextReplace2,""),$=v.raw+L+`
`+M(e.join(`
`));this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[O-1];let z=this.list($);this.lexer.state.top=g,this.lexer.state.inBlockquote=R,this.lexer.state.lastToken=T,o.splice(O,o.length-O,z);let de=v.raw.length+L.length,Ee=z.raw.length>de?$.slice(de+1,z.raw.length).split(`
`).length:0;if(Ee>0){let Y=e.slice(0,Ee).join(`
`);r=`${r}
${Y}`,s=`${s}
${M(Y)}`}if(e=e.slice(Ee),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break;continue}}return{type:"blockquote",raw:r,tokens:o,text:s}}}list(t){let n=this.rules.block.list.exec(t);if(n){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let e=t,r=()=>e.length-t.length,s=n[1].trim(),o=s.length>1,a={type:"list",raw:"",ordered:o,start:o?+s.slice(0,-1):"",loose:!1,items:[]};s=o?`\\d{1,9}\\${s.slice(-1)}`:`\\${s}`,this.options.pedantic&&(s=o?s:"[*+-]");let l=this.rules.other.listItemRegex(s),c=!1;for(;t;){let R=!1,T="";if(!(n=l.exec(t))||this.rules.block.hr.test(t))break;let O=r();t=t.substring(n[0].length);let j=n[2].split(`
`,1)[0],L=n[1].length,v=this.options.pedantic?en(j,L):j.replace(this.rules.other.leadingSpaceTab,Ee=>en(Ee,L)),M=t.split(`
`,1)[0],$=this.rules.other.blankLine.test(v),z=0;if(this.options.pedantic?(z=2,T=v.replace(this.rules.other.leadingSpaceTab,"")):$?z=L+1:(z=v.search(this.rules.other.nonSpaceChar),z=z>4?1:z,T=v.slice(z),v=T,z+=L),$&&this.rules.other.blankLine.test(M)){do t=t.substring(M.length+1),M=t.split(`
`,1)[0];while(t&&this.rules.other.blankLine.test(M));R=!0}if(!R){let Ee=this.rules.other.nextBulletRegex(z),Y=this.rules.other.hrRegex(z),K=this.rules.other.fencesBeginRegex(z),he=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(z):this.rules.other.headingBeginRegex(z),we=this.rules.other.htmlBeginRegex(z),ie=this.rules.other.blockquoteBeginRegex(z),fe=!1,Me=this.options.pedantic?-2:-1,oe=0,Te=0,m="",N=0;for(;t;){let H=t.split(`
`,1)[0],D;if(M=H,this.options.pedantic?(M=M.replace(this.rules.other.listReplaceNesting,"  "),D=M):D=M.replace(this.rules.other.leadingSpaceTab,V=>en(V)),K.test(M)||he.test(M)||we.test(M)||ie.test(M)||Ee.test(M)||Y.test(M))break;if(D.search(this.rules.other.nonSpaceChar)>=z||this.rules.other.blankLine.test(M))T+=`
`+D.slice(z),fe=!1;else{if($)break;if(!this.options.pedantic&&!fe&&m!=="?"){for(let k of T.slice(N).split(`
`))m=no(m,k,this.rules);if(N=T.length+1,m&&m!=="?")break}if(Me>-2&&Te<=T.length){for(let k of T.slice(Te).split(`
`)){let C=k.search(this.rules.other.nonSpaceChar);if(Me>=0&&C>=0&&(C>=Me+4||!this.rules.other.listTextInterrupt.test(k.slice(C))))continue;Me=-1;let W=k.includes("	")?k:ls(k,Y,this.rules),F=W.search(this.rules.other.nonSpaceChar);if(F<0||F>3)continue;let ke=W.slice(F);if(!this.rules.other.listTextInterrupt.test(ke))Me=k.length-ke.length,oe=W===k?Me+4:0;else if("`~<".includes(ke[0])){Me=-2;break}}Te=T.length+1}let V=v;if(!this.options.pedantic&&!T.includes(`
`)&&!v.includes("	")&&(V=ls(v,Y,this.rules),this.rules.other.blankLine.test(V)))break;let le=!fe&&V.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4;if(!fe){if(le&&Me<0||K.test(V)||he.test(V)||we.test(V)||Y.test(V))break;if(!this.options.pedantic){let k=v.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(k)||this.rules.block.heading.test(k)||this.rules.block.hr.test(k))break}}let Re=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(M)&&(le||fe||!M.includes("	")&&this.rules.block.lheading.test(`${v}
${M}`))?" ".repeat(le?oe:Me>=0&&!oe?0:4)+M.trimStart():M,ne=!this.options.pedantic&&!fe&&D.startsWith("    ")?this.rules.block.list.exec(v):null;if(ne?.[2]){let k=ne[1].length,C=ne[2].replace(this.rules.other.leadingSpaceTab,F=>en(F,k)),W=C.search(this.rules.other.nonSpaceChar);W>0&&W<=4&&!this.rules.other.nestedBlockMarker.test(C.slice(W))&&D.search(this.rules.other.nonSpaceChar)>=k+W&&this.rules.other.listInterruptsParagraph.test(D.slice(k+W))&&(Re=`    ${D}`)}T+=`
`+Re,Te=T.length+1,N=Te,fe=!0}$=this.rules.other.blankLine.test(M),t=t.substring(H.length+1),v=D.slice(z)}}let de=e.slice(O,r());a.loose||(c?a.loose=!0:this.rules.other.doubleBlankLine.test(de)&&(c=!0)),a.items.push({type:"list_item",raw:de,task:!!this.options.gfm&&this.rules.other.listIsTask.test(T),loose:!1,text:T,tokens:[]})}let x=a.items.at(-1);if(x)x.raw=ir(x.raw),x.text=ir(x.text);else return;a.raw=ir(e.slice(0,r()));let d=[],g=this.lexer.state.top;for(let R of a.items)if(this.lexer.state.top=!1,d.push(this.lexer.inlineQueue.length),R.tokens=this.lexer.blockTokens(R.text,[]),!a.loose){let T=R.tokens.filter(j=>j.type==="space"),O=T.length>0&&T.some(j=>this.rules.other.anyLine.test(j.raw));a.loose=O}this.lexer.state.top=g;for(let R=0;R<a.items.length;R++){let T=a.items[R],O=T.tokens[0];if(T.task&&(O?.type==="text"||O?.type==="paragraph")){T.text=T.text.replace(this.rules.other.listReplaceTask,""),O.raw=O.raw.replace(this.rules.other.listReplaceTask,""),O.text=O.text.replace(this.rules.other.listReplaceTask,"");let j=this.lexer.inlineQueue;for(let v=d[R];v<j.length;v++)if(j[v].tokens===O.tokens){j[v].src=j[v].src.replace(this.rules.other.listReplaceTask,"");break}let L=this.rules.other.listTaskCheckbox.exec(T.raw);if(L){let v={type:"checkbox",raw:L[0]+" ",checked:L[0]!=="[ ]"};T.checked=v.checked,a.loose?O.tokens?(O.raw=v.raw+O.raw,O.text=v.raw+O.text,O.tokens.unshift(v)):T.tokens.unshift({type:"paragraph",raw:v.raw,text:v.raw,tokens:[v]}):T.tokens.unshift(v)}}else T.task&&(T.task=!1)}if(a.loose)for(let R of a.items){R.loose=!0;for(let T of R.tokens)T.type==="text"&&(T.type="paragraph")}return a}}html(t){let n=this.rules.block.html.exec(t);if(n){let e=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(e==="paragraph"||e==="text")&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=ss(n[0]);return{type:"html",block:!0,raw:r,pre:n[1]==="pre"||n[1]==="script"||n[1]==="style",text:r}}}def(t){let n=this.rules.block.def.exec(t);if(n){if(!this.rules.other.startAngleBracket.test(n[2])&&is(n[2],"()")!==-1)return;let e=zn(n[1],this.options.pedantic),r=n[2]?n[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",s=n[3]?n[3].substring(1,n[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):n[3];return{type:"def",tag:e,raw:kt(n[0],`
`),href:r,title:s}}}table(t){let n,e;if(this.options.gfm&&!this.options.pedantic){let a=this.rules.other.tableHeader.exec(t);if(!a||!this.rules.other.tableDelimiter.test(a[2])||(n=sr(a[1]),e=a[2].replace(this.rules.other.tableAlignChars,"").split("|"),n.length!==e.length))return}let r=this.rules.block.table.exec(t);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;n??=sr(r[1]),e??=r[2].replace(this.rules.other.tableAlignChars,"").split("|");let s=this.rules.other.tableContent.test(r[3]??"")?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:kt(r[0],`
`),header:[],align:[],rows:[]};if(n.length===e.length){for(let a of e)this.rules.other.tableAlignRight.test(a)?o.align.push("right"):this.rules.other.tableAlignCenter.test(a)?o.align.push("center"):this.rules.other.tableAlignLeft.test(a)?o.align.push("left"):o.align.push(null);for(let a=0;a<n.length;a++)o.header.push({text:n[a],tokens:this.lexer.inline(n[a]),header:!0,align:o.align[a]});for(let a of s)o.rows.push(sr(a,o.header.length).map((l,c)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:o.align[c]})));return o}}lheading(t){let n=(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def"?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(t);if(n){let e=n[1].trim();return!this.options.pedantic&&e.includes(`
`)&&(e=e.replace(this.rules.other.setextContinuationIndent,`
`)),{type:"heading",raw:kt(n[0],`
`),depth:n[2].charAt(0)==="="?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(t){let n=this.rules.block.paragraph.exec(t);if(n){let e=n[1].charAt(n[1].length-1)===`
`?n[1].slice(0,-1):n[1],r=e.indexOf(`
`)===-1&&e.charCodeAt(0)>32?e:e.replace(this.rules.other.leadingSpaceTabGlobal,"");return{type:"paragraph",raw:n[0],text:r,tokens:this.lexer.inline(r)}}}text(t){let n=this.rules.block.text.exec(t);if(n){let e=n[0],r=n[0],s=this.rules.other.textIndentedContinuation.exec(t.slice(e.length));return s&&(e+=s[0],r+=s[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:e,text:r,tokens:this.lexer.inline(r)}}}escape(t){if(t.charCodeAt(0)!==92)return;let n=this.rules.inline.escape.exec(t);if(n)return{type:"escape",raw:n[0],text:n[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let n=this.rules.inline.tag.exec(t);if(n)return!this.lexer.state.inLink&&this.rules.other.startATag.test(n[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(n[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(n[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(n[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:n[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:n[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let e=this.rules.inline.link.exec(t);if(e){let r=e[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&cs(t,e[1],r,this.rules))return;let s=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let c=kt(s.slice(0,-1),"\\");if((s.length-c.length)%2===0)return}else{let c=is(e[2],"()");if(c===-2)return;if(c>-1){let x=(e[0].charAt(0)==="!"?5:4)+e[1].length+c;e[2]=e[2].substring(0,c),e[0]=e[0].substring(0,x).trim(),e[3]=""}}let o=kt(e[0].slice(0,-1),"\\");if((e[0].length-o.length)%2===0)return;let a=e[2],l="";if(this.options.pedantic){let c=this.rules.other.pedanticHrefTitle.exec(a);c&&(a=c[1],l=c[3])}else l=e[3]?e[3].slice(1,-1):"";return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?a=a.slice(1):a=a.slice(1,-1)),os(e,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:l&&l.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,n){let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let s=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&cs(t,r[1],s,this.rules))return;let o=n[zn(r[2]||r[1],this.options.pedantic)];if(!o){let a=r[0].charAt(0);return{type:"text",raw:a,text:a}}return os(r,o,r[0],this.lexer,this.rules)}}emStrong(t,n,e=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let s=r[0][0],o=e===s,a=n.length-t.length,l=a;for(;!this.options.pedantic&&l>0&&n[l-1]===s;)l--;let c=[...n.slice(Math.max(0,l-2),l)].at(-1)??"",x=c==="*"||c==="_"||this.rules.inline.punctuation.test(c);l<a&&(e=c);let d=l<a?x:e==="*"||e==="_"||this.rules.inline.punctuation.test(e);if(r[4]&&this.rules.other.unicodeAlphaNumeric.test(e))return;let g=r[1]||r[3]||"";if(!g||!e||d){let R=[...r[0]].length-1,T,O,j=R,L=0,v=0,M=0,$=0,z=s==="*"?"_":"*",de=a-l+R,Ee=!this.options.pedantic&&!!c.trim()&&(!!g||s==="*"&&!x);if(s!=="*"&&s!=="_")return;let Y=s==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,K=As(this,n,s),he=n.length-t.length+R;if(K<he)return;n=n.slice(-1*t.length+R);let we=K-he;for(Y.lastIndex=0;(r=Y.exec(n))!==null&&!(r.index>we);){if(T=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!T)continue;O=[...T].length;let ie=O>j-R,fe=O<=v&&!!((M+O)%3||!(M%3||O%3));if(fe){for(;$<r.index&&n[$]!==z;)$++;fe=$>=r.index}if(r[3]||r[4]){j+=O;continue}else if((r[5]||r[6]||Ee&&ie)&&de%3&&!((de+O)%3)){if(o&&(r[5]||r[6]))break;fe?(L-=O,v-=O):(L+=O,!this.options.pedantic&&(r[5]||r[6])&&(v+=O,M=O));continue}if(fe&&j<=O)break;if(j-=O,ie&&(v=0),j>0)continue;O=Math.min(O,O+j+L);let Me=[...r[0]][0].length,oe=t.slice(0,R+r.index+Me+O);if(Math.min(R,O)%2){let m=oe.slice(1,-1);return{type:"em",raw:oe,text:m,tokens:this.lexer.inlineTokens(m)}}let Te=oe.slice(2,-2);return{type:"strong",raw:oe,text:Te,tokens:this.lexer.inlineTokens(Te)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let n=this.rules.inline.code.exec(t);if(n){let e=n[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(e),s=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return r&&s&&(e=e.substring(1,e.length-1)),{type:"codespan",raw:n[0],text:e}}}br(t){let n=t.charCodeAt(0);if(n!==32&&n!==92&&n!==10)return;let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,n,e=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!e||this.rules.inline.punctuation.test(e))){let s=[...r[0]].length-1,o,a,l=s,c=this.rules.inline.delRDelim,x=Ts(this,n),d=n.length-t.length+s;if(x<d)return;n=n.slice(-1*t.length+s);let g=x-d;for(c.lastIndex=0;(r=c.exec(n))!==null&&!(r.index>g);){if(o=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!o||(a=[...o].length,a!==s))continue;if(r[3]||r[4]){l+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l);let R=[...r[0]][0].length,T=t.slice(0,s+r.index+R+a),O=T.slice(s,-s);return{type:"del",raw:T,text:O,tokens:this.lexer.inlineTokens(O)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let n=this.rules.inline.autolink.exec(t);if(n){let e,r;return n[2]==="@"?(e=n[1],r="mailto:"+e):(e=n[1],r=e),{type:"link",raw:n[0],text:e,href:r,autolink:!0,tokens:[{type:"text",raw:e,text:e}]}}}url(t){let n;if(n=this.rules.inline.url.exec(t)){let e,r;if(n[2]==="@")e=n[0],r="mailto:"+e;else{let s;do s=n[0],n[0]=this.rules.inline._backpedal.exec(n[0])?.[0]??"";while(s!==n[0]);e=n[0],n[1]==="www."?r="http://"+n[0]:r=n[0]}return{type:"link",raw:n[0],text:e,href:r,autolink:!0,tokens:[{type:"text",raw:e,text:e}]}}}inlineText(t){return Rs(t,this.rules.inline.text,this.lexer.state.inRawBlock)}};function Rs(t,n,e){let r=n.exec(t);if(r)return{type:"text",raw:r[0],text:e?r[0]:Xa(r[0]),escaped:e}}var ot=class lr{tokens;options;state;inlineQueue;tokenizer;constructor(n){this.tokens=[],this.tokens.links=Object.create(null),this.options=n||Ht,this.options.tokenizer=this.options.tokenizer||new yt,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let e={other:ce,block:Dn.normal,inline:bn.normal};this.options.pedantic?(e.block=Dn.pedantic,e.inline=bn.pedantic):this.options.gfm&&(e.block=Dn.gfm,this.options.breaks?e.inline=bn.breaks:e.inline=bn.gfm),this.tokenizer.rules=e}static get rules(){return{block:Dn,inline:bn}}static lex(n,e){return new lr(e).lex(n)}static lexInline(n,e){let r=new lr(e);return n.includes("\r")&&(n=n.replace(ce.carriageReturn,`
`)),r.inlineTokens(n)}lex(n){n=n.replace(ce.carriageReturn,`
`),this.blockTokens(n,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let r=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(n,e=[],r=!1){this.tokenizer.lexer=this;let s=this.state.lastToken;this.options.pedantic&&(n=n.replace(ce.tabCharGlobal,"    ").replace(ce.spaceLine,""));let o=1/0,a,l=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===yt.prototype.paragraph;for(;n;){if(n.length<o)o=n.length;else{this.#r(n.charCodeAt(0));break}this.state.lastToken=e.at(-1);let c;if(this.options.extensions?.block?.some(d=>(c=d.call({lexer:this},n,e))?(n=n.substring(c.raw.length),e.push(c),!0):!1))continue;if(c=this.tokenizer.space(n)){n=n.substring(c.raw.length);let d=e.at(-1);c.raw.length===1&&d!==void 0?d.raw+=`
`:e.push(c);continue}if(c=this.tokenizer.code(n)){n=n.substring(c.raw.length);let d=e.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.at(-1).src=d.text):e.push(c);continue}if(c=this.tokenizer.fences(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.heading(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.hr(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.blockquote(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.list(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.html(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.def(n)){n=n.substring(c.raw.length);let d=e.at(-1);d?.type==="paragraph"||d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.raw,this.inlineQueue.at(-1).src=d.text):(this.tokens.links[c.tag]||(this.tokens.links[c.tag]={href:c.href,title:c.title}),e.push(c));continue}if(c=this.tokenizer.table(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.lheading(n)){n=n.substring(c.raw.length),e.push(c);continue}let x=n;if(this.options.extensions?.startBlock){let d=1/0,g=n.slice(1),R;this.options.extensions.startBlock.forEach(T=>{R=T.call({lexer:this},g),typeof R=="number"&&R>=0&&(d=Math.min(d,R))}),d<1/0&&d>=0&&(x=n.substring(0,d+1))}if(this.state.top&&(c=this.tokenizer.paragraph(x))){let d=e.at(-1);(r||d===a&&l)&&d?.type==="paragraph"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text,a=d):(e.push(c),a=c),r=x.length!==n.length,n=n.substring(c.raw.length);continue}if(c=this.tokenizer.text(n)){n=n.substring(c.raw.length);let d=e.at(-1);d?.type==="text"?(d.raw+=(d.raw.endsWith(`
`)?"":`
`)+c.raw,d.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=d.text):e.push(c);continue}if(n){this.#r(n.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=s,e}inline(n,e=[]){return this.inlineQueue.push({src:n,tokens:e}),e}#e(n){if(!n.includes("["))return!1;let e=this.tokenizer.rules.inline.link;for(let r of n.matchAll(this.tokenizer.rules.inline.blockSkip))if(e.test(r[0])&&n.charAt(r.index-1)!=="!")return!0;for(let r of n.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let s=r[0],o=s.lastIndexOf("[");if(!(s.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,zn(s.slice(o+1,-1),this.options.pedantic)))&&!(o>1&&this.#e(s.slice(1,o-1))))return!0}return!1}inlineTokens(n,e=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=n.includes(")");try{return this.#t(n,e)}finally{this.state.linkParenPossible=r}}#t(n,e){let r=n.includes("*")||n.includes("_")||n.includes("~"),s=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==yt.prototype.emStrong||this.tokenizer.del!==yt.prototype.del?this.#i(n):n;if(!r)return this.#n(n,s,e);Ya(this.tokenizer,s);try{return this.#n(n,s,e)}finally{Ka(this.tokenizer)}}#n(n,e,r){let s=this.tokenizer.url===yt.prototype.url&&this.tokenizer.inlineText===yt.prototype.inlineText&&Za(this.tokenizer.rules.inline),o=n.length,a=s&&n.includes("@")?n.matchAll(s.bare):void 0,l=a?.next().value,c=!1,x="",d=1/0;for(;n;){if(n.length<d)d=n.length;else{this.#r(n.charCodeAt(0));break}c||(x=""),c=!1;let g;if(this.options.extensions?.inline?.some(L=>(g=L.call({lexer:this},n,r))?(n=n.substring(g.raw.length),r.push(g),!0):!1))continue;if(g=this.tokenizer.escape(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.tag(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.link(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.reflink(n,this.tokens.links)){n=n.substring(g.raw.length);let L=r.at(-1);g.type==="text"&&L?.type==="text"?(L.raw+=g.raw,L.text+=g.text):r.push(g);continue}let R=n[0];if(R==="*"||R==="_"){let L=e.length-n.length;if(As(this.tokenizer,e,R)<=L){let v=1;for(;v<n.length&&n.charCodeAt(v)===R.charCodeAt(0);)v++;let M=n.substring(0,v),$=r.at(-1);$?.type==="text"&&!!$.escaped===this.state.inRawBlock?($.raw+=M,$.text+=M):r.push({type:"text",raw:M,text:M,escaped:this.state.inRawBlock}),n=n.substring(v),x=R,c=!0;continue}}else if(R==="~"){let L=e.length-n.length;if(Ts(this.tokenizer,e)<=L){let v=1;for(;v<n.length&&n.charCodeAt(v)===126;)v++;let M=n.substring(0,v),$=r.at(-1);$?.type==="text"&&!!$.escaped===this.state.inRawBlock?($.raw+=M,$.text+=M):r.push({type:"text",raw:M,text:M,escaped:this.state.inRawBlock}),n=n.substring(v),x=R,c=!0;continue}}if(g=this.tokenizer.emStrong(n,e,x)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.codespan(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.br(n)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.del(n,e,x)){n=n.substring(g.raw.length),r.push(g);continue}if(g=this.tokenizer.autolink(n)){n=n.substring(g.raw.length),r.push(g);continue}let T=1/0,O=1/0;if(a&&!this.state.inLink){let L=o-n.length;for(;l&&l.index+l[0].length<=L;)l=a.next().value;l&&(T=l.index+l[1].length-L,O=l.index+l[0].length-L)}if(!this.state.inLink&&(!s||T<=0||s.urlStart.test(n))&&(g=this.tokenizer.url(n))){n=n.substring(g.raw.length),r.push(g);continue}let j=n;if(this.options.extensions?.startInline){let L=1/0,v=n.slice(1),M;this.options.extensions.startInline.forEach($=>{M=$.call({lexer:this},v),typeof M=="number"&&M>=0&&(L=Math.min(L,M))}),L<1/0&&L>=0&&(j=n.substring(0,L+1))}if(T>0&&O<j.length&&(j=j.slice(0,T)),g=s?Rs(j,s.text,this.state.inRawBlock):this.tokenizer.inlineText(j),g){if(n=n.substring(g.raw.length),g.raw.slice(-1)!=="_"){let v=g.raw,M=v.charCodeAt(v.length-1);x=M>=56320&&M<=57343&&v.length>=2&&v.charCodeAt(v.length-2)>=55296&&v.charCodeAt(v.length-2)<=56319?v.slice(-2):v.slice(-1)}c=!0;let L=r.at(-1);L?.type==="text"?(L.raw+=g.raw,L.text+=g.text):r.push(g);continue}if(n){this.#r(n.charCodeAt(0));break}}return r}#s(n,e){let{blockSkip:r,tag:s,autolink:o}=this.tokenizer.rules.inline,a="",l=0,c,x=e.lastIndexOf(">"),d;for(r.lastIndex=0;c=r.exec(n);){let g=c.index+(c[2]?c[2].length:0),R=c.index+c[0].length;if(n.charAt(g)==="<"){if(c[0]==="<"&&(d??=[e.lastIndexOf("-->"),e.lastIndexOf("?>"),e.lastIndexOf("]]>")]),g>x||d&&c[0]==="<"&&(e.startsWith("<!--",g)&&d[0]<g||e.startsWith("<?",g)&&d[1]<g||e.startsWith("<![CDATA[",g)&&d[2]<g)){r.lastIndex=g+1;continue}let T=e.slice(g),O=s.exec(T)||o.exec(T);if(!O){r.lastIndex=g+1;continue}R=g+O[0].length,r.lastIndex=R}a+=n.slice(l,g)+"["+"a".repeat(R-g-2)+"]",l=R}return a+n.slice(l)}#i(n){let e=n;if(this.tokens.links&&n.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,s=o=>{let a=o.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,zn(o.slice(a+1,-1),this.options.pedantic)))return o;if(a>1&&o.charAt(0)!=="!"){let l=o.slice(1,a-1);if(this.#e(l))return"["+l.replace(r,s)+"]["+"a".repeat(o.length-a-2)+"]"}return"["+"a".repeat(o.length-2)+"]"};e=e.replace(r,s)}return e=e.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,s,o)=>o?"+".repeat(r.length):s?s+r.slice(s.length,-s.length).replaceAll("`","+")+s:r),e=this.#s(e,n),e=this.options.hooks?.emStrongMask?.call({lexer:this},e)??e,e}#r(n){let e="Infinite loop on byte: "+n;if(this.options.silent)console.error(e);else throw new Error(e)}};function cr(t,n=!1){let e;for(let r=0;r<t.length;r++){let s=t[r],o=s;if(s.type==="codespan"||s.type==="escape"||n&&s.type==="text"){let a=Ge(s.text,!0);a!==s.text&&(o={...s,text:a})}else if(s.type==="link"&&s.autolink){let a=Ge(s.text,!0),l=s.tokens,c=l&&(l.length===1&&l[0].type==="text"&&l[0].text===s.text?a!==s.text?[{...l[0],text:a}]:l:cr(l,!0));(a!==s.text||c!==l)&&(o=c!==l?{...s,text:a,tokens:c}:{...s,text:a})}else if("tokens"in s&&s.tokens){let a=cr(s.tokens,n);a!==s.tokens&&(o={...s,tokens:a})}o!==s?(e||(e=t.slice(0,r)),e.push(o)):e&&e.push(s)}return e||t}var $n=class{options;parser;constructor(t){this.options=t||Ht}space(t){return""}code({text:t,lang:n,escaped:e}){let r=(n||"").trim().match(ce.notSpaceStart)?.[0],s=t?t.replace(ce.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+Ge(r)+'">'+(e?s:Ge(s,!0))+`</code></pre>
`:"<pre><code>"+(e?s:Ge(s,!0))+`</code></pre>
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
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${Ge(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:n,text:e,tokens:r,autolink:s}){let o=s?Ge(e,!0):this.parser.parseInline(r),a=rs(t);if(a===null)return o;t=Ge(a,s);let l='<a href="'+t+'"';return n&&(l+=' title="'+Ge(n)+'"'),l+=">"+o+"</a>",l}image({href:t,title:n,text:e,tokens:r}){r&&(e=this.parser.parseInline(cr(r),this.parser.textRenderer));let s=rs(t);if(s===null)return Ge(e);t=s;let o=`<img src="${Ge(t)}" alt="${Ge(e)}"`;return n&&(o+=` title="${Ge(n)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:Ge(t.text)}},vr=class{parser;strong({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}em({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}codespan({text:t}){return t}del({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}image({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}br(){return`
`}checkbox({raw:t}){return t}},lt=class ur{options;renderer;textRenderer;constructor(n){this.options=n||Ht,this.options.renderer=this.options.renderer||new $n,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new vr,this.textRenderer.parser=this}static parse(n,e){return new ur(e).parse(n)}static parseInline(n,e){return new ur(e).parseInline(n)}parse(n){this.renderer.parser=this;let e="";for(let r=0;r<n.length;r++){let s=n[r],o=this.options.extensions?.renderers;if(o&&Object.hasOwn(o,s.type)&&o[s.type]){let l=s,c=o[l.type].call({parser:this},l);if(c!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(l.type)){e+=c===!1?"":c??"";continue}}let a=s;switch(a.type){case"space":{e+=this.renderer.space(a);break}case"hr":{e+=this.renderer.hr(a);break}case"heading":{e+=this.renderer.heading(a);break}case"code":{e+=this.renderer.code(a);break}case"table":{e+=this.renderer.table(a);break}case"blockquote":{e+=this.renderer.blockquote(a);break}case"list":{e+=this.renderer.list(a);break}case"checkbox":{e+=this.renderer.checkbox(a);break}case"html":{e+=this.renderer.html(a);break}case"def":{e+=this.renderer.def(a);break}case"paragraph":{e+=this.renderer.paragraph(a);break}case"text":{e+=this.renderer.text(a);break}default:{let l='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return e}parseInline(n,e=this.renderer){e.parser=this;let r="";for(let s=0;s<n.length;s++){let o=n[s],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,o.type)&&a[o.type]){let c=a[o.type].call({parser:this},o);if(c!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(o.type)){r+=c===!1?"":c??"";continue}}let l=o;switch(l.type){case"escape":{r+=e.text(l);break}case"html":{r+=e.html(l);break}case"link":{r+=e.link(l);break}case"image":{r+=e.image(l);break}case"checkbox":{r+=e.checkbox(l);break}case"strong":{r+=e.strong(l);break}case"em":{r+=e.em(l);break}case"codespan":{r+=e.codespan(l);break}case"br":{r+=e.br(l);break}case"del":{r+=e.del(l);break}case"text":{r+=e.text(l);break}default:{let c='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(c),"";throw new Error(c)}}}return r}},$t=class{options;block;constructor(t){this.options=t||Ht}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?ot.lex:ot.lexInline}provideParser(t=this.block){return t?lt.parse:lt.parseInline}},ro=new Set(["options","parser"]),so=new Set(["options","rules","lexer"]),io=new Set(["options","block"]);function Ot(t,n){if(Array.isArray(n))for(let e=0;e<n.length;e++)t.push(n[e]);else t.push(n)}var ao=class{#e=0;defaults=pr();options=this.setOptions;parse=this.#t(!0);parseInline=this.#t(!1);Parser=lt;Renderer=$n;TextRenderer=vr;Lexer=ot;Tokenizer=yt;Hooks=$t;constructor(...t){this.use(...t)}walkTokens(t,n){return this.walkTokensWithExtensions(t,n,this.defaults.extensions)}walkTokensWithExtensions(t,n,e){let r=[];for(let s of t)switch(Ot(r,n.call(this,s)),s.type){case"table":{let o=s;for(let a of o.header)Ot(r,this.walkTokensWithExtensions(a.tokens,n,e));for(let a of o.rows)for(let l of a)Ot(r,this.walkTokensWithExtensions(l.tokens,n,e));break}case"list":{let o=s;Ot(r,this.walkTokensWithExtensions(o.items,n,e));break}default:{let o=s,a=e?.childTokens&&Object.hasOwn(e.childTokens,o.type)?e.childTokens[o.type]:void 0;a?a.forEach(l=>{if(o[l]){let c=o[l].flat(1/0);Ot(r,this.walkTokensWithExtensions(c,n,e))}}):o.tokens&&Ot(r,this.walkTokensWithExtensions(o.tokens,n,e))}}return r}use(...t){let n=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(e=>{let r={...e};if(r.async=this.defaults.async||r.async||!1,e.extensions&&(e.extensions.forEach(s=>{if(!s.name)throw new Error("extension name required");if("renderer"in s&&s.renderer){let o=s.renderer,a=n.renderers[s.name];a?n.renderers[s.name]=function(...l){let c=o.apply(this,l);return c===!1&&(c=a.apply(this,l)),c}:n.renderers[s.name]=o}if("tokenizer"in s&&s.tokenizer){if(!s.level||s.level!=="block"&&s.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=n[s.level];o?o.unshift(s.tokenizer):n[s.level]=[s.tokenizer],s.start&&(s.level==="block"?n.startBlock?n.startBlock.push(s.start):n.startBlock=[s.start]:s.level==="inline"&&(n.startInline?n.startInline.push(s.start):n.startInline=[s.start]))}"childTokens"in s&&s.childTokens&&(n.childTokens[s.name]=s.childTokens)}),r.extensions=n),e.renderer){let s=this.defaults.renderer||new $n(this.defaults);for(let o in e.renderer){if(!(o in s)||o in Object.prototype)throw new Error(`renderer '${o}' does not exist`);if(ro.has(o))continue;let a=o,l=e.renderer[a];if(l===void 0)continue;let c=s[a];s[a]=(...x)=>{let d=l.apply(s,x);return d===!1&&(d=c.apply(s,x)),d===!1?"":d??""}}r.renderer=s}if(e.tokenizer){let s=this.defaults.tokenizer||new yt(this.defaults);for(let o in e.tokenizer){if(!(o in s)||o in Object.prototype)throw new Error(`tokenizer '${o}' does not exist`);if(so.has(o))continue;let a=o,l=e.tokenizer[a];if(l===void 0)continue;let c=s[a];s[a]=(...x)=>{let d=l.apply(s,x);return d===!1&&(d=c.apply(s,x)),d}}r.tokenizer=s}if(e.hooks){let s=this.defaults.hooks||new $t;for(let o in e.hooks){if(!(o in s)||o in Object.prototype)throw new Error(`hook '${o}' does not exist`);if(io.has(o))continue;let a=o,l=e.hooks[a];if(l===void 0)continue;let c=s[a];if($t.passThroughHooks.has(o)){let x=$t.passThroughHooksRespectAsync.has(o);s[a]=function(d){let g=(this&&typeof this=="object"?"options"in this&&this.options?this:"lexer"in this?this.lexer?.options?.hooks:void 0:void 0)??s;if(x&&g.options.async)return(async()=>{let T=await l.call(g,d);return c.call(g,T)})();let R=l.call(g,d);return c.call(g,R)}}else s[a]=function(...x){let d=this&&typeof this=="object"&&this.options?this:s;if(d.options.async)return(async()=>{let R=await l.apply(d,x);return R===!1&&(R=await c.apply(d,x)),R})();let g=l.apply(d,x);return g===!1&&(g=c.apply(d,x)),g}}r.hooks=s}if(e.walkTokens){let s=this.defaults.walkTokens,o=e.walkTokens;r.walkTokens=function(a){let l=[];return Ot(l,o.call(this,a)),s&&Ot(l,s.call(this,a)),l}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,n){return ot.lex(t,n??this.defaults)}parser(t,n){return lt.parse(t,n??this.defaults)}#t(t){return(n,e)=>{let r={...e},s={...this.defaults,...r},o=this.#n(!!s.silent,!!s.async);if(this.defaults.async===!0&&r.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof n>"u"||n===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof n!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(s.hooks&&((s.async||this.#e||s.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(s.hooks)===$t.prototype&&(s.hooks=Object.assign(Object.create($t.prototype),s.hooks)),s.hooks.options=s,s.hooks.block=t),s.async)return(async()=>{let l=s.hooks?await s.hooks.preprocess(n):n,c=await(s.hooks?await s.hooks.provideLexer(t):t?ot.lex:ot.lexInline)(l,s),x=s.hooks?await s.hooks.processAllTokens(c):c;s.walkTokens&&await Promise.all(this.walkTokensWithExtensions(x,s.walkTokens,s.extensions));let d=await(s.hooks?await s.hooks.provideParser(t):t?lt.parse:lt.parseInline)(x,s);return s.hooks?await s.hooks.postprocess(d):d})().catch(o);let a=s.hooks;try{a&&(this.#e++,n=a.preprocess(n));let l=(s.hooks?s.hooks.provideLexer(t):t?ot.lex:ot.lexInline)(n,s);s.hooks&&(l=s.hooks.processAllTokens(l)),s.walkTokens&&this.walkTokensWithExtensions(l,s.walkTokens,s.extensions);let c=(s.hooks?s.hooks.provideParser(t):t?lt.parse:lt.parseInline)(l,s);return s.hooks&&(c=s.hooks.postprocess(c)),c}catch(l){return o(l)}finally{a&&this.#e--}}}#n(t,n){return e=>{let r=e instanceof Error?e:new Error(String(e)),s=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(t){let o="<p>An error occurred:</p><pre>"+Ge(s,!0)+"</pre>";return n?Promise.resolve(o):o}try{r.message=s}catch{}if(n)return Promise.reject(r);throw r}}},Ut=new ao;function me(t,n){return Ut.parse(t,n)}function oo(t,n){return Ut.parseInline(t,n)}me.options=me.setOptions=function(t){return Ut.setOptions(t),me.defaults=Ut.defaults,us(me.defaults),me};me.getDefaults=pr;me.defaults=Ht;function lo(...t){return Ut.use(...t),me.defaults=Ut.defaults,us(me.defaults),me}me.use=lo;me.walkTokens=function(t,n){return Ut.walkTokens(t,n)};me.parseInline=oo;me.Parser=lt;me.parser=lt.parse;me.Renderer=$n;me.TextRenderer=vr;me.Lexer=ot;me.lexer=ot.lex;me.Tokenizer=yt;me.Hooks=$t;me.parse=me;var Ql=me.options,Jl=me.setOptions,ec=me.walkTokens,tc=me.parseInline;var nc=lt.parse,rc=ot.lex;function co(t,n){this.v=t,this.k=n}function Ns(t,n){(n==null||n>t.length)&&(n=t.length);for(var e=0,r=Array(n);e<n;e++)r[e]=t[e];return r}function uo(t,n){var e=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(e==null||e===(typeof Symbol<"u"&&[][Symbol.iterator])||e===[]["@@iterator"]))return t;if(e!=null){var r,s,o,a,l=[],c=!0,x=!1;try{if(o=(e=e.call(t)).next,n===0){if(Object(e)!==e)return;c=!1}else for(;!(c=(r=o.call(e)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(d){x=!0,s=d}finally{try{if(!c&&(a=e.return)!=null&&(a=a.call(e),Object(a)!==a))return}finally{if(x)throw s}}return l}}function po(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ho(t,n){return uo(t,n)||fo(t,n)||po()}function fo(t,n){if(t){if(typeof t=="string")return Ns(t,n);var e={}.toString.call(t).slice(8,-1);return e==="Object"&&t.constructor&&(e=t.constructor.name),e==="Map"||e==="Set"?Array.from(t):e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?Ns(t,n):void 0}}function Un(t){var n,e;function r(o,a){try{var l=t[o](a),c=l.value,x=c instanceof co;Promise.resolve(x?c.v:c).then(function(d){if(x){var g=o==="return"&&c.k?o:"next";if(!c.k||d.done)return r(g,d);d=t[g](d).value}s(!!l.done,d)},function(d){r("throw",d)})}catch(d){s(2,d)}}function s(o,a){o===2?n.reject(a):n.resolve({value:a,done:o}),(n=n.next)?r(n.key,n.arg):e=null}this._invoke=function(o,a){return new Promise(function(l,c){var x={key:o,arg:a,resolve:l,reject:c,next:null};e?e=e.next=x:(n=e=x,r(o,a))})},typeof t.return!="function"&&(this.return=void 0)}Un.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},Un.prototype.next=function(t){return this._invoke("next",t)},Un.prototype.throw=function(t){return this._invoke("throw",t)},Un.prototype.return=function(t){return this._invoke("return",t)};var go=Object.entries,mo=Object.keys,bo=Object.setPrototypeOf,Ws=Object.getPrototypeOf,Gs=Object.getOwnPropertyDescriptor,$e=Object.freeze,Oe=Object.seal,jt=Object.create,qs=Reflect.apply,xo=Reflect.construct,ye={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},ze=Se(Array.prototype.forEach),wo=Se(Array.prototype.lastIndexOf),Os=Se(Array.prototype.pop),Ft=Se(Array.prototype.push),Mr=Se(Array.prototype.slice),ko=Se(Array.prototype.splice),on=Array.isArray,jn=Cr(Set),Fn=Se(Set.prototype.add),an=Se(Set.prototype.has),yo=Se(Set.prototype.delete),_o=Cr(Map),Ms=Se(Map.prototype.get),Cs=Se(Map.prototype.set),it=Se(String.prototype.toLowerCase),Sr=Se(String.prototype.toString),vo=Se(String.prototype.match),sn=Se(String.prototype.replace),qe=Se(String.prototype.indexOf),So=Se(String.prototype.trim),Eo=Se(Number.prototype.toString),Ao=Se(Boolean.prototype.toString),Is=typeof BigInt>"u"?null:Se(BigInt.prototype.toString),Ls=typeof Symbol>"u"?null:Se(Symbol.prototype.toString),Ze=Se(Object.prototype.hasOwnProperty),_n=Se(Object.prototype.toString),To=RegExp.prototype.test,Ce=function(n,e){return n instanceof RegExp&&(n.lastIndex=0),qs(To,n,[e])},ht=Cr(TypeError);function Se(t){return function(n){for(var e=arguments.length,r=new Array(e>1?e-1:0),s=1;s<e;s++)r[s-1]=arguments[s];return qs(t,n,r)}}function Cr(t){return function(){for(var n=arguments.length,e=new Array(n),r=0;r<n;r++)e[r]=arguments[r];return xo(t,e)}}function ue(t,n){let e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:it;if(bo(t,null),!on(n))return t;let r=n.length;for(;r--;){let s=n[r];t[typeof s=="string"?e(s):s]=!0}return t}function Ro(t){let n=[];for(let e=0;e<t.length;e++)n[e]=Ze(t,e)?t[e]:null;return n}function Wn(t){let n=jt(null);for(let r of go(t)){var e=ho(r,2);let s=e[0],o=e[1];on(o)?n[s]=Ro(o):o&&typeof o=="object"&&o.constructor===Object?n[s]=Wn(o):n[s]=o}return n}function vn(t){let n=jt(null),e=mo(t),r=e.length;for(;r--;)n[e[r]]=t[e[r]];return n}function No(t){switch(typeof t){case"string":return t;case"number":return Eo(t);case"boolean":return Ao(t);case"bigint":return Is?Is(t):"0";case"symbol":return Ls?Ls(t):"Symbol()";case"undefined":return _n(t);case"function":case"object":{if(t===null)return _n(t);let n=t,e=at(n,"toString");if(typeof e=="function"){let r=e(n);return typeof r=="string"?r:_n(r)}return _n(t)}default:return _n(t)}}function at(t,n){for(;t!==null;){let r=Gs(t,n);if(r){if(r.get)return Se(r.get);if(typeof r.value=="function")return Se(r.value)}t=Ws(t)}function e(){return null}return e}function Oo(t,n){for(;t!==null;){let e=Gs(t,n);if(e)return e.get?Se(e.get):null;t=Ws(t)}return null}function Mo(t){if(!t)return!1;try{return Ce(t,""),!0}catch{return!1}}var Ds=$e(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Er=$e(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Ar=$e(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Co=$e(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Tr=$e(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Io=$e(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","none"]),Ps=$e(["#text"]),zs=$e(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Rr=$e(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),$s=$e(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Hn=$e(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Lo=Oe(/{{[\w\W]*|^[\w\W]*}}/g),Do=Oe(/<%[\w\W]*|^[\w\W]*%>/g),Po=Oe(/\${[\w\W]*/g),Bs=Oe(/{{|}}|\${|<%|%>/),zo=Oe(/[{}%$<]+$/g),$o=Oe(/[^\t\n\f\r ]/),Us=Oe(/\u0000/g),Bo=Oe(/^data-[\-\w.\u00B7-\uFFFF]+$/),Uo=Oe(/^aria-[\-\w]+$/),Hs=Oe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Ho=Oe(/^(?:\w+script|data):/i),jo=Oe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Fo=Oe(/^html$/i),Wo=Oe(/^[a-z][.\w]*(-[.\w]+)+$/i),Nr=Oe(/<[/\w!]/g),Go=Oe(/<[/\w]/g),qo=Oe(/<[/\w]|^-?>|--!?>|<!-$/g),Zo=Oe(/<\/no(script|embed|frames)/i),js=Oe(/\/>/i),Vo=Oe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),Xo=Oe(/^[\r\n\t ]+/);function Yo(t){let n=t.getAttributes,e=t.getChildNodes,r=t.getParentNode,s=t.getShadowRoot,o=t.removeChild,a=t.MutationObserver,l=t.readNodeType,c=t.readNodeName,x=t.isDocumentFragment,d=t.stripAttributeNode,g=t.isPatchLinkageAttribute,R=t.transformCase,T=t.isAllowedAttribute,O=t.isSafeForXml,j=t.getRemoved,L=t.createNodeIterator,v=t.sanitizeNode,M=t.runShadowNodeHooks,$=null,z=null,de=function(){return{visitedNodes:$,returnCounts:z}},Ee=function(){$=jn(),z=_o()},Y=function(k){$=k.visitedNodes,z=k.returnCounts},K=function(k,C){let W=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,F=[k];for(;F.length>0;){let ke=F.pop();if(C(ke)===!1)continue;if(W&&l(ke)===ye.element){let Ve=s(ke);x(Ve)&&F.push(Ve)}let _e=e(ke);if(_e)for(let Ve=_e.length-1;Ve>=0;--Ve)F.push(_e[Ve])}},he=function(k,C){let W=n(k);if(W)for(let F=W.length-1;F>=0;--F){let ke=W[F],_e=ke&&ke.name;typeof _e=="string"&&!(C&&T(_e))&&d(k,ke,_e)}},we=function(k){K(k,C=>{l(C)===ye.element&&he(C,!0)})},ie=function(k){we(k);let C=e(k);C&&ze(Mr(C),W=>{try{o(k,W)}catch{}}),l(k)===ye.element&&he(k,!1)},fe=function(k){let C=[];return K(k,W=>{C.push(W)},!0),C},Me=function(k){let C=null;return a&&ze(k,W=>{l(W)===ye.element&&R(c(W))==="selectedcontent"&&(C=C||new a(()=>{}),C.observe(W,{childList:!0}))}),C},oe=function(k){ze(k.takeRecords(),C=>{ze(C.addedNodes,we),ze(C.removedNodes,we)}),k.disconnect()},Te=function(k,C){let W=jn();ze(fe(k),F=>{l(F)===ye.element&&Fn(W,F)}),ze(C,F=>{l(F)===ye.element&&!an(W,F)&&he(F,!0)})},m=function(k,C){let W=!1;return ze(j(),F=>{F.element&&(W=W||F.element===k,we(F.element))}),Te(k,C),W},N=function(k,C){ie(k),m(k,C)},H=8,D="the tree kept changing during in-place sanitization; refusing to return it",V=function(k){if(!$)return;Fn($,k);let C=Ms(z,k);if(C!==void 0){if(C>=H)throw ht(D);Cs(z,k,C+1)}},le=function(k){$&&(yo($,k),Ms(z,k)===void 0&&Cs(z,k,0))},Re=function(k,C,W,F){let ke=L(k),_e;for(;_e=ke.nextNode();)!an(F,_e)||an($,_e)||(C&&M(_e),v(_e,W))};return{saveTracking:de,startTracking:Ee,restoreTracking:Y,markVisited:V,unmarkVisited:le,neutralizeSubtree:we,neutralizePatchLinkage:function(k){O()&&K(k,C=>{let W=l(C);if(W===ye.processingInstruction||W===ye.comment&&Ce(Go,C.data)){let F=C===k?null:r(C);return F&&(Ft(j(),{element:C}),o(F,C)),!1}if(W===ye.element){let F=C,ke=R(c(C));try{F.hasAttribute&&F.hasAttribute("patchsrc")&&F.removeAttribute("patchsrc"),F.hasAttribute&&F.hasAttribute("for")&&g("for",ke)&&F.removeAttribute("for")}catch{}}return!0})},collectLiveNodes:fe,observeMirrorTargets:Me,neutralizeMirrorCopies:oe,sanitizeUnvisitedNodes:function(k,C){let W=$,F=null,ke=()=>(F||(F=jn(),ze(C,_e=>{Fn(F,_e)})),F);for(let _e=0;;_e++){let Ve=fe(k),be=[k],ft=!1;if(ze(Ve,Fe=>{l(Fe)===ye.documentFragment?Ft(be,Fe):!ft&&!an(W,Fe)&&(ft=an(ke(),Fe))}),!ft)return;if(_e>=H)throw ht(D);ze(be,(Fe,vt)=>{Re(Fe,vt>0,k,ke())})}},neutralizeDiscarded:m,failClosed:N}}var Ko=$e(ue({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Qo=$e(ue({},["textarea","title"])),Jo=$e(ue({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),el=function(){return typeof window>"u"?null:window},tl=function(n,e){if(typeof n!="object"||typeof n.createPolicy!="function")return null;let r=null,s="data-tt-policy-suffix";e&&e.hasAttribute(s)&&(r=e.getAttribute(s));let o="dompurify"+(r?"#"+r:"");try{return n.createPolicy(o,{createHTML(a){return a},createScriptURL(a){return a}})}catch{return console.warn("TrustedTypes policy "+o+" could not be created."),null}},Fs=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Mt=function(n,e,r,s){return Ze(n,e)&&on(n[e])?ue(s.base?vn(s.base):{},n[e],s.transform):r},Or=function(n,e,r){let s=Ze(n,e)?n[e]:void 0;return s&&typeof s=="object"?Wn(s):r};function Zs(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:el(),n=y=>Zs(y);if(n.version="3.5.2",n.removed=[],!t||!t.document||t.document.nodeType!==ye.document||!t.Element)return n.isSupported=!1,n;let e=t.document,r=e,s=t.HTMLTemplateElement,o=t.Node,a=t.Element,l=t.NodeFilter,c=t.DOMParser,x=t.MutationObserver,d=t.trustedTypes,g=a.prototype,R=at(g,"removeChild"),T=at(g,"removeAttributeNode"),O=at(g,"nextSibling"),j=at(g,"closest"),L=at(g,"childNodes"),v=at(g,"parentNode"),M=at(g,"shadowRoot"),$=at(g,"attributes"),z=o&&o.prototype?at(o.prototype,"nodeType"):null,de=o&&o.prototype?at(o.prototype,"nodeName"):null,Ee=o&&o.prototype?at(o.prototype,"ownerDocument"):null,Y=function(i){return z?z(i):i.nodeType},K=function(i){return de?de(i):i.nodeName},he=r.currentScript,we=he&&de&&it(de(he))==="script"?he:null,ie=Oo(g,"namespaceURI"),fe=function(i){return ie?ie(i):i.namespaceURI},Me=function(i){return Y(i)===ye.element?$(i):null};if(typeof s=="function"){let y=e.createElement("template");y.content&&y.content.ownerDocument&&(e=y.content.ownerDocument)}let oe,Te="",m,N=!1,H=0,D=function(){if(H>0)throw ht('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},V=function(i,u){D(),H++;try{return oe[i](u)}finally{H--}},le=function(i){return V("createHTML",i)},Re=function(i){return V("createScriptURL",i)},ne=function(i){return oe&&tt?le(i):i},k=function(){return N||(m=tl(d,we),N=!0),m},C=e,W=C.implementation,F=C.createNodeIterator,ke=C.createDocumentFragment,_e=C.getElementsByTagName,Ve=r.importNode,be=Fs();n.isSupported=!!W&&typeof W.createDocument=="function";let ft=Lo,Fe=Do,vt=Po,Ye=Bo,un=Uo,It=Ho,Ie=jo,ee=Wo,Lt=Hs,Z=null,p=ue({},[...Ds,...Er,...Ar,...Tr,...Ps]),f=null,B=ue({},[...zs,...Rr,...$s,...Hn]),E=null,Q=null,b=null,_=null,S=null,I=!0,re=!0,J=!1,ae=!0,G=!1,Ae=!0,Ne=!1,Be=!1,et=null,ct=null,gt=!1,We=!1,ut=!1,tt=!1,St=!0,Xe=!1,nt="user-content-",He=!0,qt=!1,pt=null,rt=!1,Ke=null,Zt=ue({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),pn=null,dn=ue({},["audio","video","img","source","image","track"]),st=null,Vt=ue({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),mt="http://www.w3.org/1998/Math/MathML",Xt="http://www.w3.org/2000/svg",Qe="http://www.w3.org/1999/xhtml",Et=Qe,An=null,Tn=ue({},[mt,Xt,Qe],Sr),Rn=$e(ue({},["mi","mo","mn","ms","mtext"])),hn=null,Kn=$e(ue({},["annotation-xml"])),fn=null,Qn=$e(jt(null)),At=ue({},["title","style","font","a","script"]),De=null,Jn=["application/xhtml+xml","text/html"],Nn="text/html",ve=null,Dt=null,A=null,se=e.createElement("form"),ge=function(i){return i instanceof RegExp||i instanceof Function},pe=function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!i||typeof i!="object")&&(i={}),i=Wn(i),De=Jn.indexOf(i.PARSER_MEDIA_TYPE)===-1?Nn:i.PARSER_MEDIA_TYPE,ve=De==="application/xhtml+xml"?Sr:it,Z=Mt(i,"ALLOWED_TAGS",p,{transform:ve}),f=Mt(i,"ALLOWED_ATTR",B,{transform:ve}),An=Mt(i,"ALLOWED_NAMESPACES",Tn,{transform:Sr}),st=Mt(i,"ADD_URI_SAFE_ATTR",Vt,{transform:ve,base:Vt}),pn=Mt(i,"ADD_DATA_URI_TAGS",dn,{transform:ve,base:dn}),Ke=Mt(i,"FORBID_CONTENTS",Zt,{transform:ve}),Q=Mt(i,"FORBID_TAGS",jt(null),{transform:ve}),b=Mt(i,"FORBID_ATTR",jt(null),{transform:ve}),rt=Ze(i,"USE_PROFILES")?i.USE_PROFILES&&typeof i.USE_PROFILES=="object"?Wn(i.USE_PROFILES):i.USE_PROFILES:!1,I=i.ALLOW_ARIA_ATTR!==!1,re=i.ALLOW_DATA_ATTR!==!1,J=i.ALLOW_UNKNOWN_PROTOCOLS||!1,ae=i.ALLOW_SELF_CLOSE_IN_ATTR!==!1,G=i.SAFE_FOR_TEMPLATES||!1,Ae=i.SAFE_FOR_XML!==!1,Ne=i.WHOLE_DOCUMENT||!1,We=i.RETURN_DOM||!1,ut=i.RETURN_DOM_FRAGMENT||!1,tt=i.RETURN_TRUSTED_TYPE||!1,gt=i.FORCE_BODY||!1,St=i.SANITIZE_DOM!==!1,Xe=i.SANITIZE_NAMED_PROPS||!1,He=i.KEEP_CONTENT!==!1,qt=i.IN_PLACE||!1,Lt=Mo(i.ALLOWED_URI_REGEXP)?i.ALLOWED_URI_REGEXP:Hs,Et=typeof i.NAMESPACE=="string"?i.NAMESPACE:Qe,hn=Or(i,"MATHML_TEXT_INTEGRATION_POINTS",Rn),fn=Or(i,"HTML_INTEGRATION_POINTS",Kn);let u=Or(i,"CUSTOM_ELEMENT_HANDLING",Qn);if(E=jt(null),Ze(u,"tagNameCheck")&&ge(u.tagNameCheck)&&(E.tagNameCheck=u.tagNameCheck),Ze(u,"attributeNameCheck")&&ge(u.attributeNameCheck)&&(E.attributeNameCheck=u.attributeNameCheck),Ze(u,"allowCustomizedBuiltInElements")&&typeof u.allowCustomizedBuiltInElements=="boolean"&&(E.allowCustomizedBuiltInElements=u.allowCustomizedBuiltInElements),Oe(E),G&&(re=!1),ut&&(We=!0),rt&&((Ze(i,"ALLOWED_TAGS")||Ze(i,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Z=ue({},Ps),f=jt(null),rt.html===!0&&(ue(Z,Ds),ue(f,zs)),rt.svg===!0&&(ue(Z,Er),ue(f,Rr),ue(f,Hn)),rt.svgFilters===!0&&(ue(Z,Ar),ue(f,Rr),ue(f,Hn)),rt.mathMl===!0&&(ue(Z,Tr),ue(f,$s),ue(f,Hn))),_=null,S=null,Ze(i,"ADD_TAGS")&&(typeof i.ADD_TAGS=="function"?_=i.ADD_TAGS:on(i.ADD_TAGS)&&(Z===p&&(Z=vn(Z)),ue(Z,i.ADD_TAGS,ve))),Ze(i,"ADD_ATTR")&&(typeof i.ADD_ATTR=="function"?S=i.ADD_ATTR:on(i.ADD_ATTR)&&(f===B&&(f=vn(f)),ue(f,i.ADD_ATTR,ve))),Ze(i,"ADD_FORBID_CONTENTS")&&on(i.ADD_FORBID_CONTENTS)&&(Ke===Zt&&(Ke=vn(Ke)),ue(Ke,i.ADD_FORBID_CONTENTS,ve)),He&&(Z["#text"]=!0),Ne&&ue(Z,["html","head","body"]),Z.table&&(Z.tbody=!0,delete Q.tbody),i.TRUSTED_TYPES_POLICY){if(typeof i.TRUSTED_TYPES_POLICY.createHTML!="function")throw ht('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof i.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw ht('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let h=oe;oe=i.TRUSTED_TYPES_POLICY;try{Te=le("")}catch(w){throw oe=h,w}}else i.TRUSTED_TYPES_POLICY===null?(oe=void 0,Te=""):(oe===void 0&&(oe=k()),oe&&typeof Te=="string"&&(Te=le("")));Dt=$e(i)},Pe=ue({},[...Er,...Ar,...Co]),Ue=ue({},[...Tr,...Io]),Le=function(i,u,h){return u===Qe?i==="svg":u===mt?i==="svg"&&(h==="annotation-xml"||hn[h]):!!Pe[i]},bt=function(i,u,h){return u===Qe?i==="math":u===Xt?i==="math"&&fn[h]:!!Ue[i]},xt=function(i,u,h){return u===Xt&&!fn[h]||u===mt&&!hn[h]?!1:!Ue[i]&&(At[i]||!Pe[i])},Yt=function(i){let u=fe(i),h=it(K(i)),w=v(i),q=Et,X="template";return w&&Y(w)===ye.element&&(q=fe(w),X=it(K(w))),An[u]?u===Xt?Le(h,q,X):u===mt?bt(h,q,X):u===Qe?xt(h,q,X):De==="application/xhtml+xml":!1},Tt=function(i){Ft(n.removed,{element:i}),je.unmarkVisited(i);let u=i?v(i):null;if(!u)throw ht("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");R(u,i)},Hr=function(i,u,h){try{T(i,u)}catch{try{i.removeAttribute(h)}catch{}}},Kt=function(i,u,h){if(!h)try{h=u.getAttributeNode(i)}catch{h=null}if(Ft(n.removed,{attribute:h||null,from:u}),h)Hr(u,h,i);else try{u.removeAttribute(i)}catch{}if(i==="is")if(We||ut)try{Tt(u)}catch{}else try{u.setAttribute(i,"")}catch{}},jr=function(i,u){return Ae?i==="patchsrc"?!0:i==="for"&&u!=="label"&&u!=="output":!1},je=Yo({getAttributes:$,getChildNodes:L,getParentNode:v,getShadowRoot:M,removeChild:R,MutationObserver:x,readNodeType:Y,readNodeName:K,isDocumentFragment:y=>Qt(y),stripAttributeNode:Hr,isPatchLinkageAttribute:jr,transformCase:y=>ve(y),isAllowedAttribute:y=>!!f[ve(y)],isSafeForXml:()=>Ae,getRemoved:()=>n.removed,createNodeIterator:y=>gn(y),sanitizeNode(y,i){In(y,i)},runShadowNodeHooks(y){dt(be.uponSanitizeShadowNode,y,null)}}),ki=function(i){let u=L(i)[0];u&&it(K(u))==="remove"&&Tt(u)},Fr=function(i){let u=null,h=null;if(gt)i="<remove></remove>"+i;else{let X=vo(i,Xo);h=X&&X[0]}De==="application/xhtml+xml"&&Et===Qe&&(i='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+i+"</body></html>");let w=oe?le(i):i;if(Et===Qe)try{u=new c().parseFromString(w,De)}catch{}if(!u||!u.documentElement){u=W.createDocument(Et,"template",null);try{u.documentElement.innerHTML=w}catch{}}let q=u.body||u.documentElement;return gt&&ki(q),i&&h&&q.insertBefore(e.createTextNode(h),q.childNodes[0]||null),Et===Qe?_e.call(u,Ne?"html":"body")[0]:Ne?u.documentElement:q},gn=function(i){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,h=Ee?Ee(i):i.ownerDocument;return F.call(h||i,i,(u?0:l.SHOW_ELEMENT)|l.SHOW_COMMENT|l.SHOW_TEXT|l.SHOW_PROCESSING_INSTRUCTION|l.SHOW_CDATA_SECTION,null)},On=function(i){return i=sn(i,ft," "),i=sn(i,Fe," "),i=sn(i,vt," "),i},er=function(i){var u;tr(i);let h=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,"template");h&&ze(h,w=>{Qt(w.content)&&er(w.content)})},yi="table,tbody,thead,tfoot,tr,colgroup",_i="caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr",vi=ue({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Si=function(i){var u;if(De==="application/xhtml+xml")return;let h=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,yi);!h||h.length===0||ze(h,w=>{ze(Mr(L(w)),q=>{let X=Y(q);if(!(X===ye.text?Ce($o,q.data):X===ye.element&&!vi[it(K(q))]))return;let U=w;for(;U&&it(K(U))!=="table";)U=U===i?null:v(U);let te=U&&U!==i?v(U):null;if(te)try{te.insertBefore(q,U)}catch{}})})},Ei=function(i){var u;if(De==="application/xhtml+xml")return!1;let h=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,_i);if(!h||h.length===0)return!1;let w=!1;return ze(h,q=>{if(w)return;let X=v(q),U=X&&Y(X)===ye.element?j(X,"table,caption,td,th"):null;U&&it(K(U))!=="table"&&(w=!0)}),w},Ai="{}%$<",Ti="{}%>",Ri=function(i,u){return qe(i,"{")!==-1&&qe(u,"{")!==-1||qe(i,"}")!==-1&&qe(u,"}")!==-1||qe(i,"$")!==-1&&qe(u,"{")!==-1||qe(i,"<")!==-1&&qe(u,"%")!==-1||qe(i,"%")!==-1&&qe(u,">")!==-1},tr=function(i){Si(i),i.normalize();let u=gn(i,!0),h=null,w=[],q="",X="",U=u.nextNode();for(;U;){let te=U.data;if(Ce(Us,te)&&(te=sn(te,Us,""),U.data=te),Ce(Bs,te)&&(te=On(te),U.data=te),te&&Y(U)===ye.text){let Rt=te[0],Pt=te.slice(-1);if(qe(Ai,Pt)!==-1&&(q+=Pt,Ft(w,U)),qe(Ti,Rt)!==-1&&(X+=Rt),h){let Je=h.data,wt=Je[Je.length-1]+te[0];Ce(Bs,wt)&&(h.data=On(Je+te[0]))}h=U}U=u.nextNode()}Ri(q,X)&&Ei(i)&&ze(w,te=>{te.data=sn(te.data,zo,"")})},Mn=function(i){let u=de?de(i):null;return typeof u!="string"||ve(u)!=="form"?!1:typeof i.nodeName!="string"||typeof i.textContent!="string"||typeof i.removeChild!="function"||i.attributes!==$(i)||typeof i.removeAttribute!="function"||typeof i.removeAttributeNode!="function"||typeof i.getAttributeNode!="function"||typeof i.setAttribute!="function"||typeof i.namespaceURI!="string"||typeof i.insertBefore!="function"||typeof i.hasChildNodes!="function"||i.nodeType!==z(i)||i.childNodes!==L(i)},Wr=function(i){if(!z||typeof i!="object"||i===null)return null;try{let u=z(i);return typeof u=="number"?u:null}catch{return null}},Qt=function(i){return Wr(i)===ye.documentFragment},Jt=function(i){return Wr(i)!==null};function dt(y,i,u){y.length!==0&&ze(y,h=>{h.call(n,i,u,Dt)})}let Ni=function(i,u){let h=!!Jo[u],w=!!Ko[u];return!h&&!w&&!Qo[u]||fe(i)!==Qe?!1:h?i.hasChildNodes():Jt(i.firstElementChild)?!0:w&&typeof i.textContent=="string"&&Ce(Nr,i.textContent)},Oi=function(i,u,h,w){return!!(Ae&&h===ye.element&&!(u==="body"&&v(i)===w)&&i.hasChildNodes()&&!Jt(i.firstElementChild)&&Ce(Nr,i.textContent)&&Ce(Nr,i.innerHTML)||Ae&&h===ye.element&&Ni(i,u)||h===ye.processingInstruction||Ae&&h===ye.comment&&Ce(qo,i.data))},Cn=function(i,u){if(i instanceof RegExp)return Ce(i,u);if(i instanceof Function){for(var h=arguments.length,w=new Array(h>2?h-2:0),q=2;q<h;q++)w[q-2]=arguments[q];return!!i(u,...w)}return!1},Mi=function(i,u,h){if(!Q[u]&&Zr(u)&&Cn(E.tagNameCheck,u))return!1;if(He&&!Ke[u]&&!Ke[it(u)]){let w=v(i),q=L(i);if(q&&w&&i!==h){let X=q.length;for(let U=X-1;U>=0;--U)w.insertBefore(q[U],O(i))}}return Tt(i),!0},Gr=function(i,u,h,w){return i.length===0?u:u===h||u===w?vn(u):u},mn=function(i,u){return i===u||v(i)!==null?!1:(qt&&je.neutralizeSubtree(i),je.unmarkVisited(i),!0)},Ci=function(i,u){if(je.markVisited(i),dt(be.beforeSanitizeElements,i,null),mn(i,u))return!0;if(Mn(i))return Tt(i),!0;let h=ve(K(i)),w=Y(i);if(Z=Gr(be.uponSanitizeElement,Z,p,et),dt(be.uponSanitizeElement,i,{tagName:h,allowedTags:Z}),mn(i,u))return!0;if(Oi(i,h,w,u))return Tt(i),!0;if((Q[h]||!Z[h]&&!(_&&_(h)))&&Mi(i,h,u))return!0;if(w===ye.element&&!Yt(i)||(h==="noscript"||h==="noembed"||h==="noframes")&&Ce(Zo,i.innerHTML))return Tt(i),!0;if(G&&w===ye.text){let q=i.textContent,X=On(q);q!==X&&(Ft(n.removed,{element:i.cloneNode()}),i.textContent=X)}return dt(be.afterSanitizeElements,i,null),mn(i,u)},qr=function(i,u,h){if(b[u]||jr(u,i)||St&&(u==="id"||u==="name")&&(h in e||h in se))return!1;if(re&&Ce(Ye,u)||I&&Ce(un,u))return!0;if(!(f[u]||S&&S(u,i)))return Zr(i)&&Cn(E.tagNameCheck,i)&&Cn(E.attributeNameCheck,u,i)||u==="is"&&E.allowCustomizedBuiltInElements&&Cn(E.tagNameCheck,h);if(st[u])return!0;let w=sn(h,Ie,"");return Ce(Lt,w)||(u==="src"||u==="xlink:href"||u==="href")&&i!=="script"&&qe(h,"data:")===0&&pn[i]||J&&!Ce(It,w)?!0:!h},Ii=ue({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Zr=function(i){return!Ii[it(i)]&&Ce(ee,i)},Li=function(i,u,h,w){if(oe&&typeof d=="object"&&typeof d.getAttributeType=="function"&&!h)switch(d.getAttributeType(i,u)){case"TrustedHTML":return le(w);case"TrustedScriptURL":return Re(w)}return w},Di=function(i,u,h,w){try{return h?i.setAttributeNS(h,u,w):i.setAttribute(u,w),Mn(i)?(Tt(i),!1):!0}catch{return Kt(u,i),!1}},Vr=function(i,u){return Ae&&Ce(Vo,u)?!0:it(i)==="attributename"&&qe(u,"href")!==-1},Pi=function(i,u){if(dt(be.beforeSanitizeAttributes,i,null),mn(i,u))return;let h=Me(i);if(!h||Mn(i))return;f=Gr(be.uponSanitizeAttribute,f,B,ct);let w={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:f,forceKeepAttr:void 0},q=h.length,X=ve(K(i));for(;q--;){let U=h[q];if(!U)continue;let te=U.name,Rt=U.namespaceURI,Pt=U.value,Je=ve(te),wt=Pt,xe=te==="value"?wt:So(wt),Nt=!1;if(w.attrName=Je,w.attrValue=xe,w.keepAttr=!0,w.forceKeepAttr=void 0,dt(be.uponSanitizeAttribute,i,w),xe=w.attrValue,Xe&&(Je==="id"||Je==="name")&&qe(xe,nt)!==0&&(Kt(te,i,U),xe=nt+xe,Nt=!0),Vr(te,xe)){Kt(te,i,U);continue}if(!w.forceKeepAttr){if(!w.keepAttr){Kt(te,i,U);continue}if(!ae&&Ce(js,xe)){Kt(te,i,U);continue}if(G&&(xe=On(xe)),!qr(X,Je,xe)){Kt(te,i,U);continue}xe=Li(X,Je,Rt,xe),xe!==wt&&Di(i,te,Rt,xe)&&Nt&&Os(n.removed)}}dt(be.afterSanitizeAttributes,i,null),mn(i,u)},In=function(i,u){Ci(i,u),Pi(i,u),Qt(i.content)&&nr(i.content)},Xr=function(i){var u;if(!Z.selectedcontent&&!_)return;let h=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,"selectedcontent");!h||h.length===0||ze(Mr(h),w=>{let q=gn(w),X=q.nextNode();for(;X=q.nextNode();)In(X,w)})},Yr=function(i){return pt!==null&&an(pt,i)},nr=function(i){pt&&Fn(pt,i);let u=null,h=gn(i);for(dt(be.beforeSanitizeShadowDOM,i,null);u=h.nextNode();)if(dt(be.uponSanitizeShadowNode,u,null),In(u,i),Y(u)===ye.element){let w=M(u);Qt(w)&&!Yr(w)&&(rr(w),nr(w))}Xr(i),G&&tr(i),dt(be.afterSanitizeShadowDOM,i,null)},rr=function(i){let u=[{node:i,shadow:null}];for(;u.length>0;){let h=u.pop();if(h.shadow){Yr(h.shadow)||nr(h.shadow);continue}let w=h.node,q=Y(w)===ye.element,X=L(w);if(X)for(let U=X.length-1;U>=0;--U)u.push({node:X[U],shadow:null});if(q){let U=de?de(w):null;if(typeof U=="string"&&ve(U)==="template"){let te=w.content;Qt(te)&&u.push({node:te,shadow:null})}}if(q){let U=M(w);Qt(U)&&u.push({node:null,shadow:U},{node:U,shadow:null})}}},zi=function(i){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},h=null,w=null,q=null,X=null;if(i||(i=""),typeof i!="string"&&!Jt(i)&&(i=No(i),typeof i!="string"))throw ht("dirty is not a string, aborting");if(!n.isSupported)return i;Be?(Z=et,f=ct):pe(u),A=Dt,n.removed=[];let U=qt&&typeof i!="string"&&Jt(i),te=[],Rt=je.saveTracking();if(pt=Jt(i)?jn():null,U){je.neutralizePatchLinkage(i),te=je.collectLiveNodes(i);let xe=K(i);if(typeof xe=="string"){let Nt=ve(xe);if(!Z[Nt]||Q[Nt])throw je.failClosed(i,te),ht("root node is forbidden and cannot be sanitized in-place")}if(Mn(i))throw je.failClosed(i,te),ht("root node is clobbered and cannot be sanitized in-place");je.startTracking()}else if(Jt(i)){h=Fr("<!---->");let xe=h.ownerDocument;w=xe.importNode(i,!0);let Nt=w.nodeType===ye.element&&fe(w)===Qe;Nt&&xe.body&&w.nodeName==="BODY"?(xe.documentElement.replaceChild(w,xe.body),h=w):Nt&&w.nodeName==="HTML"?(xe.replaceChild(w,xe.documentElement),h=w):h.appendChild(w),rr(h)}else{if(!We&&!G&&!Ne&&i.indexOf("<")===-1)return ne(i);if(h=Fr(i),!h)return We?null:tt?Te:""}let Pt=U?i:h,Je=null;try{U&&(Je=je.observeMirrorTargets(te),rr(i));let xe=gn(Pt);for(;q=xe.nextNode();)In(q,Pt);U?je.sanitizeUnvisitedNodes(i,te):Xr(h)}catch(xe){throw U&&je.failClosed(i,te),xe}finally{Je&&je.neutralizeMirrorCopies(Je),je.restoreTracking(Rt)}if(U){if(je.neutralizeDiscarded(i,te))throw ht("a node selected for removal could not be safely returned; refusing to sanitize in place");return G&&er(i),i}if(We){if(G&&er(h),ut)for(X=ke.call(h.ownerDocument);h.firstChild;)X.appendChild(h.firstChild);else X=h;return(f.shadowroot||f.shadowrootmode)&&(X=Ve.call(r,X,!0)),X}G&&tr(h);let wt=Ne?h.outerHTML:h.innerHTML;return Ne&&Z["!doctype"]&&h.ownerDocument&&h.ownerDocument.doctype&&h.ownerDocument.doctype.name&&Ce(Fo,h.ownerDocument.doctype.name)&&(wt="<!DOCTYPE "+h.ownerDocument.doctype.name+`>
`+wt),ne(wt)};return n.sanitize=function(y){let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},u=A,h=Z,w=f,q=n.removed,X=pt;A=null;try{return zi(y,i)}finally{A=u,pt=X,u&&(Be||pe(u),Z=h,f=w,n.removed=q)}},n.setConfig=function(){let y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};pe(y),Be=!0,et=Z,ct=f},n.clearConfig=function(){Dt=null,Be=!1,et=null,ct=null,oe=m,Te=""},n.isValidAttribute=function(y,i,u){Dt||pe({});let h=ve(y),w=ve(i);return typeof u=="string"&&(Vr(i,u)||!ae&&Ce(js,u))?!1:qr(h,w,u)},n.addHook=function(y,i){typeof i=="function"&&Ze(be,y)&&Ft(be[y],i)},n.removeHook=function(y,i){if(Ze(be,y)){if(i!==void 0){let u=wo(be[y],i);return u===-1?void 0:ko(be[y],u,1)[0]}return Os(be[y])}},n.removeHooks=function(y){Ze(be,y)&&(be[y]=[])},n.removeAllHooks=function(){be=Fs()},n}var Gn=Zs();var fi=Gi(hi(),1);var Ur=fi.default;var gi="[A-Za-z$_][0-9A-Za-z$_]*",Gl=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],ql=["true","false","null","undefined","NaN","Infinity"],mi=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],bi=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],xi=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Zl=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],Vl=[].concat(xi,mi,bi);function wi(t){let n=t.regex,e=(D,{after:V})=>{let le="</"+D[0].slice(1);return D.input.indexOf(le,V)!==-1},r=gi,s={begin:"<>",end:"</>"},o=/<[A-Za-z0-9\\._:-]+\s*\/>/,a={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(D,V)=>{let le=D[0].length+D.index,Re=D.input[le];if(Re==="<"||Re===","||Re==="["){V.ignoreMatch();return}Re===">"&&(e(D,{after:le})||V.ignoreMatch());let ne,k=D.input.substring(le);if(ne=k.match(/^\s*=/)){V.ignoreMatch();return}if((ne=k.match(/^\s+extends\s+/))&&ne.index===0){V.ignoreMatch();return}}},l={$pattern:gi,keyword:Gl,literal:ql,built_in:Vl,"variable.language":Zl},c="[0-9](_?[0-9])*",x=`\\.(${c})`,d="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",g={className:"number",variants:[{begin:`(\\b(${d})((${x})|\\.)?|(${x}))[eE][+-]?(${c})\\b`},{begin:`\\b(${d})\\b((${x})\\b|\\.)?|(${x})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},R={className:"subst",begin:"\\$\\{",end:"\\}",keywords:l,contains:[]},T={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,R],subLanguage:"xml"}},O={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,R],subLanguage:"css"}},j={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,R],subLanguage:"graphql"}},L={className:"string",begin:"`",end:"`",contains:[t.BACKSLASH_ESCAPE,R]},M={className:"comment",variants:[t.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:r+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),t.C_BLOCK_COMMENT_MODE,t.C_LINE_COMMENT_MODE]},$="("+t.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",z=[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,T,O,j,L,{match:/\$\d+/},g];R.contains=z.concat({begin:/\{/,end:/\}/,keywords:l,contains:["self",M,{match:/\+\+|--/,skip:!0},{begin:n.concat($,/(?=\/)/),end:/(?=\S)/,keywords:"return throw case",contains:[M,t.inherit(t.REGEXP_MODE,{endsParent:!0})]}].concat(z)});let de=[].concat(M,R.contains),Ee=de.concat([{begin:/(\s*)\(/,end:/\)/,keywords:l,contains:["self"].concat(de)}]),Y={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:l,contains:Ee},K={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,n.concat(r,"(",n.concat(/\./,r),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,r],scope:{1:"keyword",3:"title.class"}}]},he={relevance:0,match:n.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d[a-z]+|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),scope:"title.class",keywords:{_:[...mi,...bi]}},we={label:"use_strict",scope:"meta",relevance:10,match:/^[^\S\r\n\u2028\u2029]*['"]use (strict|asm)['"]/},ie={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[Y],illegal:/%/},fe={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function Me(D){return n.concat("(?!",D.join("|"),")")}let oe={match:n.concat(/\b/,Me([...xi,"super","import","await"].map(D=>`${D}\\s*\\(`)),r,n.lookahead(/\s*\(/)),className:"title.function",relevance:0},Te={begin:n.concat(/\./,n.lookahead(n.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},m={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},Y]},N="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+t.UNDERSCORE_IDENT_RE+")\\s*=>",H={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,n.lookahead(N)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[Y]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:l,exports:{PARAMS_CONTAINS:Ee,CLASS_REFERENCE:he,TEMPLATE_STRING:L},illegal:/#(?![$_A-Za-z])/,contains:[t.SHEBANG({label:"shebang",binary:"node",relevance:5}),we,t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,T,O,j,L,M,{match:/\$\d+/},g,he,{scope:"attr",match:r+n.lookahead(":"),relevance:0},H,{begin:$,keywords:"return throw case",relevance:0,contains:[M,t.REGEXP_MODE,{className:"function",begin:N,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:t.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:l,contains:Ee}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:s.begin,end:s.end},{match:o},{begin:a.begin,"on:begin":a.isTrulyOpeningTag,end:a.end}],subLanguage:"xml",contains:[{begin:a.begin,end:a.end,skip:!0,contains:["self"]}]}]},ie,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+t.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[Y,t.inherit(t.TITLE_MODE,{begin:r,className:"title.function"})]},{match:/\.\.\./,relevance:0},Te,{match:"\\$"+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[Y]},oe,fe,K,m,{match:/\$[(.]/}]}}Ur.registerLanguage("javascript",wi);function Xl(t){"use strict";let n=t("react"),e=n.createElement,{Fragment:r,useCallback:s,useEffect:o,useMemo:a,useRef:l,useState:c}=n,x="@yixikkjkj/dsh-meideng-astr-explorer",d="astr-explorer",g="astrExplorer",R="/api/astr-explorer",T="",O=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),j={"tab.title":"Meideng Astr","guide.title":"Meideng Astr","guide.description":"只读浏览 meideng-astr 分组和脚本，不占用编辑锁",refresh:"刷新文件树和当前脚本","tree.label":"meideng-astr 脚本目录","tree.loading":"正在读取脚本目录…","tree.failed":"脚本目录读取失败","status.busy":"正在读取…","status.ready":"读取完成","bridge.unavailable":"请确认 Meideng Astr Explorer 插件已在 DSH 中启用，且当前窗口仍与 DSH 连接。","account.checking":"正在检查登录状态…","account.notSignedIn":"未登录","account.signedIn":"已登录","account.open":"打开账号菜单","account.title":"meideng-astr 账号","account.sourceStored":"凭据已保存在 DSH 凭据库","account.sourceMixed":"当前凭据部分来自 DSH 凭据库，部分来自环境配置","account.sourceExternal":"当前凭据由环境变量或 PowerShell 配置提供","account.externalNote":"当前登录不来自 DSH 凭据库，无法在这里退出。","account.logout":"退出登录","account.loggingOut":"正在退出…","account.logoutFailed":"退出失败","login.title":"登录 meideng-astr","login.description":"输入 meideng-astr（LDAP）用户名和密码即可查看脚本。用户名和密码会分别保存到 DSH 凭据库，只在 DSH Host 端使用。","login.username":"用户名","login.password":"密码","login.usernamePlaceholder":"请输入 meideng-astr 用户名","login.passwordPlaceholder":"请输入密码","login.submit":"登录","login.submitting":"正在登录…","login.required":"请输入用户名和密码。","login.footnote":"只读浏览 · 不占用编辑锁 · 密码不会回显或写入日志","node.loading":"正在读取…","node.empty":"空分组","node.retry":"重试","node.refreshFailed":"刷新失败","empty.title":"选择一个脚本开始阅读","empty.description":"展开左侧分组，点击 task、hook 或 comment 脚本。查看操作不会向 astr 申请加锁。","viewer.loading":"正在读取脚本内容…","viewer.failed":"脚本读取失败","viewer.retry":"重新读取","viewer.copy":"复制源码","viewer.copied":"已复制","viewer.copyFailed":"复制失败","viewer.back":"返回文件树","viewer.stale":"刷新失败，仍显示上次读取的内容","viewer.readonly":"只读","viewer.emptyMarkdown":"这个 comment 脚本还没有内容。","viewer.lines":"{count} 行","type.task":"task 任务脚本","type.hook":"hook 脚本","type.comment":"comment 注释","type.group":"分组"},L={"tab.title":"Meideng Astr","guide.title":"Meideng Astr","guide.description":"Read meideng-astr folders and scripts without taking edit locks",refresh:"Refresh the tree and current script","tree.label":"meideng-astr script folders","tree.loading":"Reading script folders…","tree.failed":"Could not read the script folders","status.busy":"Reading…","status.ready":"Reading finished","bridge.unavailable":"Make sure Meideng Astr Explorer is enabled in DSH and this window is still connected.","account.checking":"Checking sign-in…","account.notSignedIn":"Not signed in","account.signedIn":"Signed in","account.open":"Open account menu","account.title":"meideng-astr account","account.sourceStored":"Credentials are saved in the DSH credential store","account.sourceMixed":"Credentials partly come from the DSH store and partly from the environment","account.sourceExternal":"Credentials come from environment variables or PowerShell configuration","account.externalNote":"This sign-in does not come from the DSH credential store, so it cannot be ended here.","account.logout":"Sign out","account.loggingOut":"Signing out…","account.logoutFailed":"Sign-out failed","login.title":"Sign in to meideng-astr","login.description":"Enter your meideng-astr (LDAP) username and password to read scripts. They are saved separately in the DSH credential store and used only on the DSH Host.","login.username":"Username","login.password":"Password","login.usernamePlaceholder":"Enter your meideng-astr username","login.passwordPlaceholder":"Enter your password","login.submit":"Sign in","login.submitting":"Signing in…","login.required":"Enter both your username and password.","login.footnote":"Read-only · no edit locks · password is never echoed or logged","node.loading":"Reading…","node.empty":"Empty folder","node.retry":"Retry","node.refreshFailed":"Refresh failed","empty.title":"Select a script to start reading","empty.description":"Expand a folder on the left and open a task, hook, or comment. Viewing never asks astr for a lock.","viewer.loading":"Reading script content…","viewer.failed":"Could not read the script","viewer.retry":"Read again","viewer.copy":"Copy source","viewer.copied":"Copied","viewer.copyFailed":"Copy failed","viewer.back":"Back to the file tree","viewer.stale":"Refresh failed; still showing the last content read","viewer.readonly":"Read-only","viewer.emptyMarkdown":"This comment script is empty.","viewer.lines":"{count} lines","type.task":"task script","type.hook":"hook script","type.comment":"comment","type.group":"folder"};function v(p,f,B){let E=p(f);if(B!==void 0)for(let[Q,b]of Object.entries(B))E=E.split(`{${Q}}`).join(String(b));return E}function M(p){return typeof p!="string"||p===""?1:p.split(`
`).length}function $(p){if(p==="")return"";try{return Ur.highlight(p,{language:"javascript",ignoreIllegals:!0}).value}catch{return z(p)}}function z(p){return String(p).split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;").split("'").join("&#39;")}function de(p,f){if(p.trim()==="")return`<p class="astr-markdown-empty">${z(f("viewer.emptyMarkdown"))}</p>`;try{let B=me.parse(p,{async:!1,gfm:!0,breaks:!1});if(typeof B!="string")throw new TypeError("Markdown parser did not return text");return(typeof Gn?.sanitize=="function"?Gn:Gn(window)).sanitize(B,{USE_PROFILES:{html:!0},FORBID_TAGS:["style","form","button","textarea","select","option","iframe","object","embed","svg","math","audio","video","source","track","link","meta","base"],FORBID_ATTR:["style","id","name","autofocus","contenteditable","tabindex","formaction"],ALLOW_DATA_ATTR:!1})}catch{return`<pre>${z(p)}</pre>`}}function Ee(p){let f=p.target;if(f===null||typeof f?.closest!="function")return;let B=f.closest("a");if(B==null)return;p.preventDefault();let E=B.getAttribute("href")??"";/^(?:https?:|mailto:)/i.test(E.trim())&&window.open(E.trim(),"_blank","noopener,noreferrer")}class Y extends Error{constructor(f,B){super(typeof f?.message=="string"&&f.message!==""?f.message:"The Meideng Astr Explorer host bridge is unavailable"),this.name="ExplorerApiError",this.code=typeof f?.code=="string"?f.code:"BRIDGE_UNAVAILABLE",this.hint=typeof f?.hint=="string"?f.hint:void 0,this.status=B}}function K(p,f){return f?.aborted===!0||p?.name==="AbortError"||p?.code==="ABORTED"}function he(p){return p instanceof Y?{code:p.code,message:p.message,...p.hint===void 0?{}:{hint:p.hint}}:{code:"BRIDGE_UNAVAILABLE",message:p instanceof Error?p.message:String(p)}}async function we(p,f,B){let E;try{E=await fetch(`${R}/${p}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},credentials:"same-origin",cache:"no-store",body:JSON.stringify(f),signal:B})}catch(b){throw K(b,B)?b:new Y({code:"BRIDGE_UNAVAILABLE",message:b instanceof Error?b.message:String(b)},0)}let Q;try{Q=await E.json()}catch(b){throw K(b,B)?b:new Y({code:"BRIDGE_UNAVAILABLE",message:`HTTP ${E.status}`},E.status)}if(!E.ok||Q?.ok!==!0)throw new Y(Q?.error,E.status);return Q.value}let ie={fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"};function fe({size:p=16}){return e("svg",{width:p,height:p,viewBox:"0 0 36 36","aria-hidden":!0,focusable:!1,className:"astr-mark"},e("rect",{x:7,y:12,width:7,height:12,rx:2,fill:"currentColor"}),e("rect",{x:22,y:12,width:7,height:12,rx:2,fill:"currentColor"}),e("path",{d:"M14 18h8m-3-3 3 3-3 3",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"}))}function Me({size:p=36,className:f}){return e("svg",{xmlns:"http://www.w3.org/2000/svg",width:p,height:p,viewBox:"0 0 36 36",className:f,"aria-hidden":!0,focusable:!1},e("path",{d:"M5 11.5A2.5 2.5 0 0 1 7.5 9h5.7c.66 0 1.3.26 1.77.73l1.63 1.77h11.9A2.5 2.5 0 0 1 31 14v3H5v-5.5Z",fill:"#3b8fd4"}),e("rect",{x:5,y:14,width:26,height:15,rx:2.7,fill:"#247bbf"}),e("path",{d:"M13.2 18.2 10.4 21l2.8 2.8M22.8 18.2 25.6 21l-2.8 2.8M19.8 17.2l-3.6 7.6",fill:"none",stroke:"#fbbf5a",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round"}))}function oe(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m6 3.5 4.5 4.5L6 12.5",...ie,strokeWidth:1.6}))}function Te(){return e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M2 4.4A1.4 1.4 0 0 1 3.4 3h3.1l1.5 1.5h4.6A1.4 1.4 0 0 1 14 5.9v5.7A1.4 1.4 0 0 1 12.6 13H3.4A1.4 1.4 0 0 1 2 11.6V4.4Z",...ie,strokeWidth:1.35}))}function m({type:p}){return p==="hook"?e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-hook"},e("path",{d:"M9.1 1.6 3.4 9h3.8l-.6 5.4L12.6 7H8.5l.6-5.4Z",fill:"currentColor"})):p==="comment"?e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-comment"},e("path",{d:"M3 3.2h10a1.4 1.4 0 0 1 1.4 1.4v5.2a1.4 1.4 0 0 1-1.4 1.4H8.6L5.8 13.7v-2.5H3a1.4 1.4 0 0 1-1.4-1.4V4.6A1.4 1.4 0 0 1 3 3.2Z",...ie,strokeWidth:1.35}),e("path",{d:"M4.8 6.5h6.4M4.8 8.7h4.2",...ie,strokeWidth:1.25})):e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-task"},e("rect",{x:2,y:2.25,width:12,height:11.5,rx:2.25,...ie,strokeWidth:1.35}),e("path",{d:"M6.3 6 4.6 8l1.7 2M9.7 6 11.4 8l-1.7 2M8.6 5.4l-1.2 5.2",...ie,strokeWidth:1.25}))}function N(){return e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M13.25 8a5.25 5.25 0 1 1-1.54-3.71",...ie}),e("path",{d:"M13.3 2.6v3.3H10",...ie}))}function H(){return e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m9.6 3.4-4.6 4.6 4.6 4.6",...ie,strokeWidth:1.6}))}function D({state:p}){return p==="copied"?e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m3.1 8.3 3.1 3.1 6.7-7",...ie,strokeWidth:1.7})):p==="failed"?e(ne,{size:15}):e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("rect",{x:5.4,y:5.4,width:8.1,height:8.1,rx:1.5,...ie,strokeWidth:1.35}),e("path",{d:"M10.6 5.4V4A1.5 1.5 0 0 0 9.1 2.5H4A1.5 1.5 0 0 0 2.5 4v5.1a1.5 1.5 0 0 0 1.5 1.5h1.4",...ie,strokeWidth:1.35}))}function V(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("rect",{x:3,y:7,width:10,height:6.8,rx:1.6,...ie,strokeWidth:1.35}),e("path",{d:"M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7",...ie,strokeWidth:1.35}))}function le({size:p=14}){return e("svg",{width:p,height:p,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("circle",{cx:8,cy:5.2,r:2.65,...ie,strokeWidth:1.4}),e("path",{d:"M2.9 13.3c.45-2.35 2.45-3.85 5.1-3.85s4.65 1.5 5.1 3.85",...ie,strokeWidth:1.4}))}function Re(){return e("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M6.4 2.6H3.8A1.3 1.3 0 0 0 2.5 3.9v8.2a1.3 1.3 0 0 0 1.3 1.3h2.6",...ie,strokeWidth:1.4}),e("path",{d:"M6.5 8h6.9M10.6 5.2 13.4 8l-2.8 2.8",...ie,strokeWidth:1.4}))}function ne({size:p=16}){return e("svg",{width:p,height:p,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M8 2.1 14.2 13H1.8L8 2.1Z",...ie,strokeWidth:1.4}),e("path",{d:"M8 6.1v3.4",...ie,strokeWidth:1.5}),e("circle",{cx:8,cy:11.35,r:.8,fill:"currentColor"}))}function k(){return e("span",{className:"astr-spinner","aria-hidden":!0})}function C(p){let f=p.filter(E=>E.kind==="group"),B=p.filter(E=>E.kind!=="group");return f.sort((E,Q)=>O.compare(E.name,Q.name)||E.id.localeCompare(Q.id)),B.sort((E,Q)=>O.compare(E.name,Q.name)||E.id.localeCompare(Q.id)),[...f,...B]}function W(p){let f=Array.isArray(p?.groups)?p.groups.filter(E=>typeof E?.id=="string"&&E.id!=="").map(E=>({id:E.id,name:String(E.name??E.id),type:"group",kind:"group"})):[],B=Array.isArray(p?.scripts)?p.scripts.filter(E=>typeof E?.id=="string"&&E.id!=="").map(E=>({id:E.id,name:String(E.name??E.id),type:E.type==="hook"||E.type==="comment"?E.type:"task",kind:"file"})):[];return[...f,...B]}function F({onClick:p,t:f}){return e("button",{type:"button",className:"astr-button astr-button-small",onClick:p},f("node.retry"))}function ke({error:p,onRetry:f,title:B,retryLabel:E,t:Q}){return e("div",{className:"astr-state astr-state-error",role:"alert","data-astr-error":p.code},e("div",{className:"astr-state-art is-error"},e(ne,{size:20})),e("p",{className:"astr-state-title"},B),e("p",{className:"astr-state-message"},p.message),(p.hint!==void 0||p.code==="BRIDGE_UNAVAILABLE")&&e("p",{className:"astr-state-hint"},p.hint??Q("bridge.unavailable")),typeof f=="function"&&e("button",{type:"button",className:"astr-button",onClick:f,"data-astr-retry":""},E??Q("node.retry")))}function _e({groupId:p,depth:f,levels:B,expanded:E,loadLevel:Q,trail:b,selectedId:_,onToggle:S,onOpen:I,rememberRow:re,t:J}){let ae=B.get(p);if(ae===void 0||ae.status==="loading"&&ae.entries===null)return e("p",{className:"astr-note",role:"status","data-astr-level-loading":p},e(k),e("span",null,J("node.loading")));let G=ae.entries===null?[]:C(ae.entries);return e(r,null,G.length>0&&e("ul",{className:"astr-level"},G.map(Ae=>Ae.kind==="group"?e(Ve,{key:`group:${Ae.id}`,entry:Ae,depth:f,levels:B,expanded:E,loadLevel:Q,trail:b,selectedId:_,onToggle:S,onOpen:I,rememberRow:re,t:J}):e(be,{key:`script:${Ae.id}`,entry:Ae,depth:f,trail:b,selectedId:_,onOpen:I,rememberRow:re,t:J}))),ae.status==="error"&&e("div",{className:"astr-note is-error",role:"status","data-astr-level-error":p},e(ne,{size:13}),e("span",{className:"astr-note-text"},G.length>0?`${J("node.refreshFailed")}: ${ae.error.message}`:ae.error.message),e(F,{onClick:()=>{Q(p)},t:J})),ae.status!=="error"&&ae.entries!==null&&G.length===0&&e("p",{className:"astr-note astr-note-empty",role:"status"},J("node.empty")))}function Ve({entry:p,depth:f,levels:B,expanded:E,loadLevel:Q,trail:b,selectedId:_,onToggle:S,onOpen:I,rememberRow:re,t:J}){let ae=E.has(p.id),G=[...b,p];return e("li",{className:"astr-item"},e("button",{type:"button",className:"astr-row astr-group-row","aria-expanded":ae,title:`${p.name} · ${J("type.group")}`,"data-astr-group":p.id,onClick:()=>{S(p)}},e("span",{className:ae?"astr-chevron is-open":"astr-chevron"},e(oe)),e("span",{className:"astr-folder-icon"},e(Te)),e("span",{className:"astr-name"},p.name)),ae&&e("div",{className:"astr-children"},e(_e,{groupId:p.id,depth:f+1,levels:B,expanded:E,loadLevel:Q,trail:G,selectedId:_,onToggle:S,onOpen:I,rememberRow:re,t:J})))}function be({entry:p,trail:f,selectedId:B,onOpen:E,rememberRow:Q,t:b}){let _=B===p.id;return e("li",{className:"astr-item"},e("button",{type:"button",className:_?"astr-row astr-script-row is-current":"astr-row astr-script-row","aria-current":_||void 0,title:`${p.name} · ${b(`type.${p.type}`)}`,"data-astr-script":p.id,"data-astr-kind":p.type,onClick:S=>{Q(S.currentTarget),E(p,f)}},e("span",{className:"astr-script-icon"},e(m,{type:p.type})),e("span",{className:"astr-name"},p.name)))}function ft({onSubmit:p,t:f}){let[B,E]=c(""),[Q,b]=c(""),[_,S]=c(!1),[I,re]=c(null),J=l(null);o(()=>{let G=J.current;G!==null&&typeof G.focus=="function"&&G.focus()},[]);async function ae(G){if(G.preventDefault(),_)return;let Ae=B.trim();if(Ae===""||Q===""){re({code:"INVALID_INPUT",message:f("login.required")});return}let Ne=Q;b(""),S(!0),re(null);try{await p({username:Ae,password:Ne})}catch(Be){S(!1),re(he(Be))}}return e("div",{className:"astr-auth-pane","data-astr-auth-pane":""},e("form",{className:"astr-login",onSubmit:ae,noValidate:!0,"data-astr-login":"","aria-busy":_},e("div",{className:"astr-login-art"},e(fe,{size:30})),e("h2",{className:"astr-login-title"},f("login.title")),e("p",{className:"astr-login-description"},f("login.description")),I!==null&&e("div",{className:"astr-login-error",role:"alert","data-astr-login-error":I.code},e(ne,{size:15}),e("div",{className:"astr-login-error-copy"},e("span",{className:"astr-login-error-message"},I.message),I.hint!==void 0&&e("span",{className:"astr-login-error-hint"},I.hint))),e("label",{className:"astr-field"},e("span",{className:"astr-field-label"},f("login.username")),e("input",{ref:J,className:"astr-input",type:"text",name:"username",autoComplete:"username",autoCapitalize:"none",autoCorrect:"off",spellCheck:!1,placeholder:f("login.usernamePlaceholder"),value:B,disabled:_,"data-astr-login-username":"",onChange:G=>{E(G.target.value),I!==null&&re(null)}})),e("label",{className:"astr-field"},e("span",{className:"astr-field-label"},f("login.password")),e("input",{className:"astr-input",type:"password",name:"password",autoComplete:"current-password",placeholder:f("login.passwordPlaceholder"),value:Q,disabled:_,"data-astr-login-password":"",onChange:G=>{b(G.target.value),I!==null&&re(null)}})),e("button",{type:"submit",className:"astr-login-submit",disabled:_,"data-astr-login-submit":""},_?e(r,null,e(k),e("span",null,f("login.submitting"))):e("span",null,f("login.submit"))),e("p",{className:"astr-login-footnote"},e(V),e("span",null,f("login.footnote")))))}function Fe({t:p}){return e("div",{className:"astr-state astr-empty","data-astr-empty":""},e("div",{className:"astr-empty-art"},e(fe,{size:30})),e("p",{className:"astr-empty-title"},p("empty.title")),e("p",{className:"astr-empty-description"},p("empty.description")))}function vt({t:p}){return e("div",{className:"astr-state",role:"status","data-astr-viewer-loading":""},e(k),e("p",{className:"astr-state-message"},p("viewer.loading")))}function Ye({selected:p,fileState:f,onBack:B,onRetry:E,onCopy:Q,copied:b,backRef:_,t:S}){let I=f.data,re=I!==null&&typeof I.code=="string"?I.code:"",J=I?.type||p?.type||"task",ae=J==="comment",G=a(()=>ae?de(re,S):$(re),[re,ae,S]);if(p===null)return e(Fe,{t:S});let Ae=f.error,Ne=I?.name||p.name,Be=p.path,et=Be.lastIndexOf("/"),ct=et<=0?"/":Be.slice(0,et),gt=S(b==="copied"?"viewer.copied":b==="failed"?"viewer.copyFailed":"viewer.copy"),We=ae?"Markdown":"JavaScript";return e(r,null,e("div",{className:"astr-viewer-head"},e("button",{type:"button",className:"astr-tool astr-back",ref:_,onClick:B,"aria-label":S("viewer.back"),title:S("viewer.back"),"data-astr-back":""},e(H)),e("div",{className:"astr-file-identity",title:Be},e("span",{className:"astr-script-icon"},e(m,{type:J})),e("span",{className:"astr-file-name","data-astr-file-name":Ne},Ne),e("span",{className:`astr-kind-badge is-${J}`,title:S(`type.${J}`)},J),I!==null&&e("span",{className:"astr-file-meta"},v(S,"viewer.lines",{count:M(I.code)}))),I!==null&&e("button",{type:"button",className:b==="copied"?"astr-tool is-success":b==="failed"?"astr-tool is-error":"astr-tool",title:gt,"aria-label":gt,"data-astr-copy":b,onClick:Q},e(D,{state:b})),e("span",{className:"astr-sr-only",role:"status","aria-live":"polite"},b==="copied"?S("viewer.copied"):b==="failed"?S("viewer.copyFailed"):"")),e("div",{className:"astr-doc-meta"},e("span",{className:"astr-doc-path",title:Be},ct),e("span",{className:"astr-doc-facts"},e("span",{className:"astr-doc-language","data-astr-language":ae?"markdown":"javascript"},We),e("span",{className:"astr-doc-readonly"},e(V),e("span",null,S("viewer.readonly"))))),e("div",{className:"astr-viewer-body","data-astr-viewer":p.id,"data-astr-render":ae?"markdown":"javascript"},I===null&&f.status==="loading"&&e(vt,{t:S}),I===null&&Ae!==null&&e(ke,{error:Ae,onRetry:E,title:S("viewer.failed"),retryLabel:S("viewer.retry"),t:S}),I!==null&&e(r,null,Ae!==null&&e("div",{className:"astr-stale-banner",role:"status"},e(ne,{size:14}),e("span",{className:"astr-stale-text"},`${S("viewer.stale")}: ${Ae.message}`),e("button",{type:"button",className:"astr-link-button",onClick:E},S("viewer.retry"))),ae?e("div",{className:"astr-markdown-scroll",tabIndex:0,role:"region","aria-label":`${Ne} · ${We} · ${S("viewer.readonly")}`,"data-astr-markdown":""},e("article",{className:"astr-markdown",onClick:Ee,dangerouslySetInnerHTML:{__html:G}})):e("div",{className:"astr-code-scroll",tabIndex:0,role:"region","aria-label":`${Ne} · ${We} · ${S("viewer.readonly")}`,"data-astr-code":""},e("div",{className:"astr-code-table"},e("pre",{className:"astr-gutter","aria-hidden":!0},un(re)),e("pre",{className:"astr-code"},e("code",{dangerouslySetInnerHTML:{__html:G}})))))))}function un(p){let f=Math.max(1,M(p)),B=new Array(f);for(let E=0;E<f;E+=1)B[E]=String(E+1);return B.join(`
`)}let It=`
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
`;function Ie(p){let f=typeof p?.t=="function"?p.t:ee,[B,E]=c(()=>new Map([[T,{status:"loading",entries:null,error:null}]])),[Q,b]=c(()=>new Set),[_,S]=c(null),[I,re]=c({id:null,status:"idle",data:null,error:null}),[J,ae]=c("idle"),[G,Ae]=c({status:"checking",configured:!1,username:null,source:"missing",canLogout:!1,error:null}),[Ne,Be]=c(!1),[et,ct]=c(!1),[gt,We]=c(null),ut=l(new Map),tt=l(new Map),St=l(0),Xe=l(null),nt=l(null),He=l(!1),qt=l(null),pt=l(null),rt=l(null),Ke=l(0),Zt=l(null),pn=l(null),dn=l(null),st=s(async(A,se)=>{let ge=(ut.current.get(A)??0)+1;ut.current.set(A,ge);let pe=tt.current.get(A);pe!==void 0&&pe.abort();let Pe=new AbortController;tt.current.set(A,Pe);let Ue=()=>{Pe.abort()};se?.aborted?Pe.abort():se?.addEventListener("abort",Ue,{once:!0}),E(Le=>{let bt=new Map(Le),xt=bt.get(A);return bt.set(A,{status:"loading",entries:xt?.entries??null,error:null}),bt});try{let Le=await we("list",{groupId:A},Pe.signal);if(Pe.signal.aborted||ut.current.get(A)!==ge)return;let bt=W(Le);if(!He.current)return;E(xt=>{let Yt=new Map(xt);return Yt.set(A,{status:"ready",entries:bt,error:null}),Yt})}catch(Le){if(Pe.signal.aborted||K(Le,Pe.signal)||ut.current.get(A)!==ge||!He.current)return;E(bt=>{let xt=new Map(bt),Yt=xt.get(A);return xt.set(A,{status:"error",entries:Yt?.entries??null,error:he(Le)}),xt})}finally{se?.removeEventListener("abort",Ue),tt.current.get(A)===Pe&&tt.current.delete(A)}},[]),Vt=s(async(A,se)=>{let ge=St.current+1;St.current=ge,Xe.current!==null&&Xe.current.abort();let pe=new AbortController;Xe.current=pe;let Pe=()=>{pe.abort()};se?.aborted?pe.abort():se?.addEventListener("abort",Pe,{once:!0}),re(Ue=>Ue.id===A.id&&Ue.data!==null?{id:A.id,status:"loading",data:Ue.data,error:null}:{id:A.id,status:"loading",data:null,error:null}),ae("idle");try{let Ue=await we("read",{scriptId:A.id},pe.signal);if(pe.signal.aborted||St.current!==ge||!He.current)return;re({id:A.id,status:"ready",data:Ue,error:null}),S(Le=>Le===null||Le.id!==A.id?Le:{...Le,name:Ue.name||Le.name,type:Ue.type||Le.type})}catch(Ue){if(pe.signal.aborted||K(Ue,pe.signal)||St.current!==ge||!He.current)return;re(Le=>Le.id===A.id&&Le.data!==null?{id:A.id,status:"error",data:Le.data,error:he(Ue)}:{id:A.id,status:"error",data:null,error:he(Ue)})}finally{se?.removeEventListener("abort",Pe),Xe.current===pe&&(Xe.current=null)}},[]),mt=s(async A=>{let se=Ke.current+1;Ke.current=se;try{let ge=await we("auth/status",{},A);if(A?.aborted||Ke.current!==se||!He.current)return;Ae({status:"ready",configured:ge?.configured===!0,username:typeof ge?.username=="string"&&ge.username!==""?ge.username:null,source:typeof ge?.source=="string"?ge.source:"external",canLogout:ge?.canLogout===!0,error:null})}catch(ge){if(A?.aborted||K(ge,A)||Ke.current!==se||!He.current)return;Ae({status:"error",configured:!1,username:null,source:"missing",canLogout:!1,error:he(ge)})}},[]);o(()=>{He.current=!0;let A=new AbortController;return st(T,A.signal),mt(A.signal),()=>{He.current=!1,Ke.current+=1,A.abort();for(let se of tt.current.values())se.abort();tt.current.clear(),Xe.current!==null&&Xe.current.abort(),Xe.current=null,nt.current!==null&&clearTimeout(nt.current)}},[st,mt]),o(()=>{let A=rt.current;if(A===null)return;rt.current=null;let se=A==="viewer"?pt.current:qt.current;se!=null&&se.offsetParent!==null&&typeof se.focus=="function"&&se.focus()},[_]),o(()=>{if(!Ne)return;let A=setTimeout(()=>{let pe=dn.current;pe!==null&&typeof pe.focus=="function"&&pe.focus()},0),se=pe=>{Zt.current!==null&&!Zt.current.contains(pe.target)&&Be(!1)},ge=pe=>{if(pe.key!=="Escape")return;pe.stopPropagation(),Be(!1);let Pe=pn.current;Pe!==null&&typeof Pe.focus=="function"&&Pe.focus()};return document.addEventListener("pointerdown",se),document.addEventListener("keydown",ge),()=>{clearTimeout(A),document.removeEventListener("pointerdown",se),document.removeEventListener("keydown",ge)}},[Ne]),o(()=>{!G.configured&&Ne&&Be(!1)},[G.configured,Ne]);function Xt(A){qt.current=A}function Qe(A){let se=!Q.has(A.id);b(ge=>{let pe=new Set(ge);return se?pe.add(A.id):pe.delete(A.id),pe}),se&&st(A.id)}function Et(A,se){let ge={id:A.id,name:A.name,type:A.type,path:`/${[...se.map(pe=>pe.name),A.name].join("/")}`};rt.current="viewer",S(ge),Vt(ge)}function An(){rt.current="tree",S(null)}function Tn(){for(let A of tt.current.values())A.abort();tt.current.clear(),ut.current=new Map,Xe.current!==null&&Xe.current.abort(),Xe.current=null,St.current+=1,nt.current!==null&&(clearTimeout(nt.current),nt.current=null),rt.current=null,E(new Map([[T,{status:"loading",entries:null,error:null}]])),b(new Set),S(null),re({id:null,status:"idle",data:null,error:null}),ae("idle"),Be(!1),ct(!1),We(null)}function Rn(A){Ae({status:"ready",configured:A?.configured===!0,username:typeof A?.username=="string"&&A.username!==""?A.username:null,source:typeof A?.source=="string"?A.source:"external",canLogout:A?.canLogout===!0,error:null})}async function hn(A){let se=await we("auth/login",A);He.current&&(Rn(se),Tn(),st(T))}async function Kn(){if(!et){ct(!0),We(null);try{let A=await we("auth/logout",{});if(!He.current)return;Rn(A),Tn(),st(T)}catch(A){if(!He.current)return;ct(!1),We(he(A).message)}}}function fn(){mt(),st(T);for(let A of Q)st(A);_!==null&&Vt(_)}async function Qn(){let A=I.data?.code;if(typeof A!="string")return;let se="copied";try{await navigator.clipboard.writeText(A)}catch{se="failed"}ae(se),nt.current!==null&&clearTimeout(nt.current),nt.current=setTimeout(()=>{nt.current=null,He.current&&ae("idle")},se==="failed"?3500:1600)}let At=I.status==="loading"||[...B.values()].some(A=>A.status==="loading"),De=B.get(T),Jn=_!==null,Nn=G.status==="ready"&&!G.configured||De?.status==="error"&&De.error?.code==="AUTH_MISSING"||_!==null&&I.status==="error"&&I.error?.code==="AUTH_MISSING",ve=G.configured?G.username??f("account.signedIn"):G.status==="checking"?f("account.checking"):f("account.notSignedIn"),Dt=G.source==="stored"?f("account.sourceStored"):G.source==="mixed"?f("account.sourceMixed"):f("account.sourceExternal");return e(r,null,e("style",null,It),e("div",{className:"astr-root","data-astr-explorer":"","data-has-selection":Jn?"true":"false","data-astr-busy":At?"true":"false","data-auth-missing":Nn?"true":"false"},e("div",{className:"astr-header"},e("div",{className:"astr-header-label"},e(fe,{size:16}),e("span",null,f("tab.title"))),e("button",{type:"button",className:At?"astr-tool astr-refresh is-busy":"astr-tool astr-refresh",title:f(At?"status.busy":"refresh"),"aria-label":f("refresh"),"aria-busy":At,"data-astr-refresh":"",onClick:fn},e("span",{className:At?"astr-refresh-glyph astr-spinning":"astr-refresh-glyph"},e(N))),e("span",{className:"astr-sr-only",role:"status","aria-live":"polite"},f(At?"status.busy":"status.ready"))),Nn?e(ft,{onSubmit:hn,t:f}):e("div",{className:"astr-body"},e("div",{className:"astr-tree-pane",role:"navigation","aria-label":f("tree.label")},e("div",{className:"astr-tree-scroll"},De!==void 0&&De.status==="error"&&(De.entries===null||De.entries.length===0)?e(ke,{error:De.error,onRetry:()=>{mt(),st(T)},title:f("tree.failed"),t:f}):De===void 0||De.status==="loading"&&De.entries===null?e("p",{className:"astr-note",role:"status"},e(k),e("span",null,f("tree.loading"))):e("div",{className:"astr-tree"},e(_e,{groupId:T,depth:0,levels:B,expanded:Q,loadLevel:st,trail:[],selectedId:_?.id??null,onToggle:Qe,onOpen:Et,rememberRow:Xt,t:f})))),e("section",{className:"astr-viewer","aria-label":f("tab.title")},e(Ye,{selected:_,fileState:I,onBack:An,onRetry:()=>{_!==null&&Vt(_)},onCopy:Qn,copied:J,backRef:pt,t:f}))),e("div",{className:"astr-footer",ref:Zt,"data-astr-footer":""},G.configured?e("button",{type:"button",ref:pn,className:"astr-account-trigger",title:f("account.open"),"aria-haspopup":"dialog","aria-expanded":Ne,"aria-controls":Ne?"astr-account-popover":void 0,"data-astr-account":"","data-astr-source":G.source,onClick:()=>{We(null),Be(A=>!A)}},e(le),e("span",{className:"astr-account-name","data-astr-username":G.username??""},ve),e("span",{className:Ne?"astr-account-caret is-open":"astr-account-caret"},e(oe))):e("span",{className:"astr-account-anonymous","data-astr-account-state":G.status},e(le),e("span",{"data-astr-username":""},ve)),Ne&&G.configured&&e("div",{id:"astr-account-popover",className:"astr-account-popover",role:"dialog","aria-label":f("account.title"),"data-astr-account-popover":""},e("div",{className:"astr-popover-head"},e("span",{className:"astr-popover-avatar"},e(le,{size:17})),e("div",{className:"astr-popover-info"},e("div",{className:"astr-popover-name",title:ve},ve),e("div",{className:"astr-popover-source"},Dt))),G.canLogout?e("div",{className:"astr-popover-actions"},e("button",{type:"button",ref:dn,className:"astr-logout-button",disabled:et,"data-astr-logout":"",onClick:Kn},e(et?k:Re),e("span",null,f(et?"account.loggingOut":"account.logout")))):e("p",{className:"astr-popover-note"},f("account.externalNote")),gt!==null&&e("p",{className:"astr-popover-error",role:"alert"},`${f("account.logoutFailed")}: ${gt}`)))))}function ee(p){return j[p]??p}function Lt(p){let f=typeof p?.t=="function"?p.t:ee;return e(r,null,e("span",{className:"astr-title-mark",style:{display:"inline-flex",flex:"none",color:"var(--dsw-alias-brand-primary)"}},e(fe,{size:16})),e("span",null,f("tab.title")))}function Z(p){let f=p.locale.bind(g);p.effect(()=>p.locale.register(g,{zh:j,en:L}),"astr-explorer: dictionaries"),p.effect(()=>p.sidebarRightTabs.register({id:x,kind:d,priority:"extension",title:()=>f("tab.title"),guide:[{id:"astr",order:30,title:()=>f("guide.title"),description:()=>f("guide.description"),icon:Me}]}),"astr-explorer: tab type"),p.effect(()=>p.slots.inject("sidebar.right.pane.tab",()=>p.slots.register({name:"sidebar.right.pane.tab",key:x,locale:g},Ie)),"astr-explorer: tab body"),p.effect(()=>p.slots.inject("sidebar.right.pane.tab.title",()=>p.slots.register({name:"sidebar.right.pane.tab.title",key:x,locale:g},Lt)),"astr-explorer: tab title")}return{inject:["slots","sidebarRightTabs","locale"],apply:Z}}return qi(Yl);})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
    return __astrExplorerBundle.createPlugin(require);
  },
})
