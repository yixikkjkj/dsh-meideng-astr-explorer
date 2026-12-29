/**
 * Meideng Astr Explorer — generated DSH Client bundle.
 * Source: src/client/entry.js
 * Rebuild: npm run build
 * Bundled third-party licenses: THIRD_PARTY_NOTICES/.
 */
window.__ModuleLoader__.load({
  id: '@yixikkjkj/dsh-meideng-astr-explorer',
  factory(require) {
var __astrExplorerBundle=(()=>{var Gi=Object.create;var Xn=Object.defineProperty;var qi=Object.getOwnPropertyDescriptor;var Zi=Object.getOwnPropertyNames;var Vi=Object.getPrototypeOf,Xi=Object.prototype.hasOwnProperty;var Yi=(t,n)=>()=>{try{return n||t((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},Ki=(t,n)=>{for(var e in n)Xn(t,e,{get:n[e],enumerable:!0})},ds=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of Zi(n))!Xi.call(t,s)&&s!==e&&Xn(t,s,{get:()=>n[s],enumerable:!(r=qi(n,s))||r.enumerable});return t};var Qi=(t,n,e)=>(e=t!=null?Gi(Vi(t)):{},ds(n||!t||!t.__esModule?Xn(e,"default",{value:t,enumerable:!0}):e,t)),Ji=t=>ds(Xn({},"__esModule",{value:!0}),t);var Ti=Yi((xc,Ei)=>{var lr=class{constructor(n){n.data===void 0&&(n.data={}),this.data=n.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function fi(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function Zt(t,...n){let e=Object.create(null);for(let r in t)e[r]=t[r];return n.forEach(function(r){for(let s in r)e[s]=r[s]}),e}function gi(t){if(t===null||typeof t!="object"||Object.isFrozen(t))return t;Object.freeze(t);for(let n of Object.getOwnPropertyNames(t))gi(t[n]);return t}var cl="</span>",li=t=>!!t.scope,ul=(t,{prefix:n})=>{if(t.startsWith("language:"))return t.replace("language:","language-");if(t.includes(".")){let e=t.split(".");return[`${n}${e.shift()}`,...e.map((r,s)=>`${r}${"_".repeat(s+1)}`)].join(" ")}return`${n}${t}`},Xr=class{constructor(n,e){this.buffer="",this.classPrefix=e.classPrefix,n.walk(this)}addText(n){this.buffer+=fi(n)}openNode(n){if(!li(n))return;let e=ul(n.scope,{prefix:this.classPrefix});this.span(e)}closeNode(n){li(n)&&(this.buffer+=cl)}value(){return this.buffer}span(n){this.buffer+=`<span class="${n}">`}},ci=(t={})=>{let n={children:[]};return Object.assign(n,t),n},Yr=class t{constructor(){this.rootNode=ci(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(n){this.top.children.push(n)}openNode(n){let e=ci({scope:n});this.add(e),this.stack.push(e)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(n){return this.constructor._walk(n,this.rootNode)}static _walk(n,e){return typeof e=="string"?n.addText(e):e.children&&(n.openNode(e),e.children.forEach(r=>this._walk(n,r)),n.closeNode(e)),n}static _collapse(n){typeof n!="string"&&n.children&&(n.children.every(e=>typeof e=="string")?n.children=[n.children.join("")]:n.children.forEach(e=>{t._collapse(e)}))}},Kr=class extends Yr{constructor(n){super(),this.options=n}addText(n){n!==""&&this.add(n)}startScope(n){this.openNode(n)}endScope(){this.closeNode()}__addSublanguage(n,e){let r=n.root;e&&(r.scope=`language:${e}`),this.add(r)}toHTML(){return new Xr(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function Dn(t){return t?typeof t=="string"?t:t.source:null}function mi(t){return cn("(?=",t,")")}function dl(t){return cn("(?:",t,")*")}function pl(t){return cn("(?:",t,")?")}function cn(...t){return t.map(e=>Dn(e)).join("")}function hl(t){let n=t[t.length-1];return typeof n=="object"&&n.constructor===Object?(t.splice(t.length-1,1),n):{}}function ur(...t){return"("+(hl(t).capture?"":"?:")+t.map(r=>Dn(r)).join("|")+")"}function bi(t){return new RegExp(t.toString()+"|").exec("").length-1}function fl(t,n){let e=t&&t.exec(n);return e&&e.index===0}var gl=new RegExp(ur(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function Jr(t,{joinWith:n}){let e=0;return t.map(r=>{e+=1;let s=e,o=Dn(r),a="";for(;o.length>0;){let l=gl.exec(o);if(!l){a+=o;break}a+=o.substring(0,l.index),o=o.substring(l.index+l[0].length),l[0][0]==="\\"&&l[1]?a+="\\"+String(Number(l[1])+s):(a+=l[0],(l[0]==="("||/^\(\?[<']/.test(l[0]))&&e++)}return a}).map(r=>`(${r})`).join(n)}var ml=/\b\B/,xi="[a-zA-Z]\\w*",es="[a-zA-Z_]\\w*",wi="\\b\\d+(\\.\\d+)?",ki="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",yi="\\b(0b[01]+)",bl="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",xl=(t={})=>{let n=/^#![ ]*\//;return t.binary&&(t.begin=cn(n,/.*\b/,t.binary,/\b.*/)),Zt({scope:"meta",begin:n,end:/$/,relevance:0,"on:begin":(e,r)=>{e.index!==0&&r.ignoreMatch()}},t)},Pn={begin:"\\\\[\\s\\S]",relevance:0},wl={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[Pn]},kl={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[Pn]},yl={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},dr=function(t,n,e={}){let r=Zt({scope:"comment",begin:t,end:n,contains:[]},e);r.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let s=ur("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:cn(/[ ]+/,"(",s,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),r},vl=dr("//","$"),Sl=dr("/\\*","\\*/"),_l=dr("#","$"),Al={scope:"number",begin:wi,relevance:0},El={scope:"number",begin:ki,relevance:0},Tl={scope:"number",begin:yi,relevance:0},Rl={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[Pn,{begin:/\[/,end:/\]/,relevance:0,contains:[Pn]}]},Nl={scope:"title",begin:xi,relevance:0},Ml={scope:"title",begin:es,relevance:0},Ol={begin:"\\.\\s*"+es,relevance:0},Cl=function(t){return Object.assign(t,{"on:begin":(n,e)=>{e.data._beginMatch=n[1]},"on:end":(n,e)=>{e.data._beginMatch!==n[1]&&e.ignoreMatch()}})},or=Object.freeze({__proto__:null,APOS_STRING_MODE:wl,BACKSLASH_ESCAPE:Pn,BINARY_NUMBER_MODE:Tl,BINARY_NUMBER_RE:yi,COMMENT:dr,C_BLOCK_COMMENT_MODE:Sl,C_LINE_COMMENT_MODE:vl,C_NUMBER_MODE:El,C_NUMBER_RE:ki,END_SAME_AS_BEGIN:Cl,HASH_COMMENT_MODE:_l,IDENT_RE:xi,MATCH_NOTHING_RE:ml,METHOD_GUARD:Ol,NUMBER_MODE:Al,NUMBER_RE:wi,PHRASAL_WORDS_MODE:yl,QUOTE_STRING_MODE:kl,REGEXP_MODE:Rl,RE_STARTERS_RE:bl,SHEBANG:xl,TITLE_MODE:Nl,UNDERSCORE_IDENT_RE:es,UNDERSCORE_TITLE_MODE:Ml});function Il(t,n){t.input[t.index-1]==="."&&n.ignoreMatch()}function Ll(t,n){t.className!==void 0&&(t.scope=t.className,delete t.className)}function Dl(t,n){n&&t.beginKeywords&&(t.begin="\\b("+t.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",t.__beforeBegin=Il,t.keywords=t.keywords||t.beginKeywords,delete t.beginKeywords,t.relevance===void 0&&(t.relevance=0))}function Pl(t,n){Array.isArray(t.illegal)&&(t.illegal=ur(...t.illegal))}function zl(t,n){if(t.match){if(t.begin||t.end)throw new Error("begin & end are not supported with match");t.begin=t.match,delete t.match}}function $l(t,n){t.relevance===void 0&&(t.relevance=1)}var Bl=(t,n)=>{if(!t.beforeMatch)return;if(t.starts)throw new Error("beforeMatch cannot be used with starts");let e=Object.assign({},t);Object.keys(t).forEach(r=>{delete t[r]}),t.keywords=e.keywords,t.begin=cn(e.beforeMatch,mi(e.begin)),t.starts={relevance:0,contains:[Object.assign(e,{endsParent:!0})]},t.relevance=0,delete e.beforeMatch},Ul=["of","and","for","in","not","or","if","then","parent","list","value"],Fl="keyword";function vi(t,n,e=Fl){let r=Object.create(null);return typeof t=="string"?s(e,t.split(" ")):Array.isArray(t)?s(e,t):Object.keys(t).forEach(function(o){Object.assign(r,vi(t[o],n,o))}),r;function s(o,a){n&&(a=a.map(l=>l.toLowerCase())),a.forEach(function(l){let c=l.split("|");r[c[0]]=[o,jl(c[0],c[1])]})}}function jl(t,n){return n?Number(n):Hl(t)?0:1}function Hl(t){return Ul.includes(t.toLowerCase())}var ui={},ln=t=>{console.error(t)},di=(t,...n)=>{console.log(`WARN: ${t}`,...n)},Sn=(t,n)=>{ui[`${t}/${n}`]||(console.log(`Deprecated as of ${t}. ${n}`),ui[`${t}/${n}`]=!0)},cr=new Error;function Si(t,n,{key:e}){let r=0,s=t[e],o={},a={};for(let l=1;l<=n.length;l++)a[l+r]=s[l],o[l+r]=!0,r+=bi(n[l-1]);t[e]=a,t[e]._emit=o,t[e]._multi=!0}function Wl(t){if(Array.isArray(t.begin)){if(t.skip||t.excludeBegin||t.returnBegin)throw ln("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),cr;if(typeof t.beginScope!="object"||t.beginScope===null)throw ln("beginScope must be object"),cr;Si(t,t.begin,{key:"beginScope"}),t.begin=Jr(t.begin,{joinWith:""})}}function Gl(t){if(Array.isArray(t.end)){if(t.skip||t.excludeEnd||t.returnEnd)throw ln("skip, excludeEnd, returnEnd not compatible with endScope: {}"),cr;if(typeof t.endScope!="object"||t.endScope===null)throw ln("endScope must be object"),cr;Si(t,t.end,{key:"endScope"}),t.end=Jr(t.end,{joinWith:""})}}function ql(t){t.scope&&typeof t.scope=="object"&&t.scope!==null&&(t.beginScope=t.scope,delete t.scope)}function Zl(t){ql(t),typeof t.beginScope=="string"&&(t.beginScope={_wrap:t.beginScope}),typeof t.endScope=="string"&&(t.endScope={_wrap:t.endScope}),Wl(t),Gl(t)}function Vl(t){function n(a,l){return new RegExp(Dn(a),"m"+(t.case_insensitive?"i":"")+(t.unicodeRegex?"u":"")+(l?"g":""))}class e{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(l,c){c.position=this.position++,this.matchIndexes[this.matchAt]=c,this.regexes.push([c,l]),this.matchAt+=bi(l)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let l=this.regexes.map(c=>c[1]);this.matcherRe=n(Jr(l,{joinWith:"|"}),!0),this.lastIndex=0}exec(l){this.matcherRe.lastIndex=this.lastIndex;let c=this.matcherRe.exec(l);if(!c)return null;let x=c.findIndex((h,A)=>A>0&&h!==void 0),p=this.matchIndexes[x];return c.splice(0,x),Object.assign(c,p)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(l){if(this.multiRegexes[l])return this.multiRegexes[l];let c=new e;return this.rules.slice(l).forEach(([x,p])=>c.addRule(x,p)),c.compile(),this.multiRegexes[l]=c,c}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(l,c){this.rules.push([l,c]),c.type==="begin"&&this.count++}exec(l){let c=this.getMatcher(this.regexIndex);c.lastIndex=this.lastIndex;let x=c.exec(l);if(this.resumingScanAtSamePosition()&&!(x&&x.index===this.lastIndex)){let p=this.getMatcher(0);p.lastIndex=this.lastIndex+1,x=p.exec(l)}return x&&(this.regexIndex+=x.position+1,this.regexIndex===this.count&&this.considerAll()),x}}function s(a){let l=new r;return a.contains.forEach(c=>l.addRule(c.begin,{rule:c,type:"begin"})),a.terminatorEnd&&l.addRule(a.terminatorEnd,{type:"end"}),a.illegal&&l.addRule(a.illegal,{type:"illegal"}),l}function o(a,l){let c=a;if(a.isCompiled)return c;[Ll,zl,Zl,Bl].forEach(p=>p(a,l)),t.compilerExtensions.forEach(p=>p(a,l)),a.__beforeBegin=null,[Dl,Pl,$l].forEach(p=>p(a,l)),a.isCompiled=!0;let x=null;return typeof a.keywords=="object"&&a.keywords.$pattern&&(a.keywords=Object.assign({},a.keywords),x=a.keywords.$pattern,delete a.keywords.$pattern),x=x||/\w+/,a.keywords&&(a.keywords=vi(a.keywords,t.case_insensitive)),c.keywordPatternRe=n(x,!0),l&&(a.begin||(a.begin=/\B|\b/),c.beginRe=n(c.begin),!a.end&&!a.endsWithParent&&(a.end=/\B|\b/),a.end&&(c.endRe=n(c.end)),c.terminatorEnd=Dn(c.end)||"",a.endsWithParent&&l.terminatorEnd&&(c.terminatorEnd+=(a.end?"|":"")+l.terminatorEnd)),a.illegal&&(c.illegalRe=n(a.illegal)),a.contains||(a.contains=[]),a.contains=[].concat(...a.contains.map(function(p){return Xl(p==="self"?a:p)})),a.contains.forEach(function(p){o(p,c)}),a.starts&&o(a.starts,l),c.matcher=s(c),c}if(t.compilerExtensions||(t.compilerExtensions=[]),t.contains&&t.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return t.classNameAliases=Zt(t.classNameAliases||{}),o(t)}function _i(t){return t?t.endsWithParent||_i(t.starts):!1}function Xl(t){return t.variants&&!t.cachedVariants&&(t.cachedVariants=t.variants.map(function(n){return Zt(t,{variants:null},n)})),t.cachedVariants?t.cachedVariants:_i(t)?Zt(t,{starts:t.starts?Zt(t.starts):null}):Object.isFrozen(t)?Zt(t):t}var Yl="11.13.0",Qr=class extends Error{constructor(n,e){super(n),this.name="HTMLInjectionError",this.html=e}},Vr=fi,pi=Zt,hi=Symbol("nomatch"),Kl=7,Ai=function(t){let n=Object.create(null),e=Object.create(null),r=[],s=!0,o="Could not find the language '{}', did you forget to load/include a language module?",a={disableAutodetect:!0,name:"Plain text",contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:Kr};function c(b){return l.noHighlightRe.test(b)}function x(b){let T=b.className+" ";T+=b.parentNode?b.parentNode.className:"";let O=l.languageDetectRe.exec(T);if(O){let L=ae(O[1]);return L||(di(o.replace("{}",O[1])),di("Falling back to no-highlight mode for this block.",b)),L?O[1]:"no-highlight"}return T.split(/\s+/).find(L=>c(L)||ae(L))}function p(b,T,O){let L="",ee="";typeof T=="object"?(L=b,O=T.ignoreIllegals,ee=T.language):(Sn("10.7.0","highlight(lang, code, ...args) has been deprecated."),Sn("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),ee=b,L=T),O===void 0&&(O=!0);let he={code:L,language:ee};le("before:highlight",he);let Le=he.result?he.result:h(he.language,he.code,O);return Le.code=he.code,le("after:highlight",Le),Le}function h(b,T,O,L){let ee=Object.create(null);function he(_,D){return _.keywords[D]}function Le(){if(!re.keywords){Q.addText(ge);return}let _=0;re.keywordPatternRe.lastIndex=0;let D=re.keywordPatternRe.exec(ge),Y="";for(;D;){Y+=ge.substring(_,D.index);let d=ct.case_insensitive?D[0].toLowerCase():D[0],m=he(re,d);if(m){let[I,N]=m;if(Q.addText(Y),Y="",ee[d]=(ee[d]||0)+1,ee[d]<=Kl&&(me+=N),I.startsWith("_"))Y+=D[0];else{let K=ct.classNameAliases[I]||I;C(D[0],K)}}else Y+=D[0];_=re.keywordPatternRe.lastIndex,D=re.keywordPatternRe.exec(ge)}Y+=ge.substring(_),Q.addText(Y)}function oe(){if(ge==="")return;let _=null;if(typeof re.subLanguage=="string"){if(!n[re.subLanguage]){Q.addText(ge);return}_=h(re.subLanguage,ge,!0,Vt[re.subLanguage]),Vt[re.subLanguage]=_._top}else _=S(ge,re.subLanguage.length?re.subLanguage:null);re.relevance>0&&(me+=_.relevance),Q.__addSublanguage(_._emitter,_.language)}function v(){re.subLanguage!=null?oe():Le(),ge=""}function C(_,D){_!==""&&(Q.startScope(D),Q.addText(_),Q.endScope())}function q(_,D){let Y=1,d=D.length-1;for(;Y<=d;){if(!_._emit[Y]){Y++;continue}let m=ct.classNameAliases[_[Y]]||_[Y],I=D[Y];m?C(I,m):(ge=I,Le(),ge=""),Y++}}function j(_,D){return _.scope&&typeof _.scope=="string"&&Q.openNode(ct.classNameAliases[_.scope]||_.scope),_.beginScope&&(_.beginScope._wrap?(C(ge,ct.classNameAliases[_.beginScope._wrap]||_.beginScope._wrap),ge=""):_.beginScope._multi&&(q(_.beginScope,D),ge="")),Fe.push(_),re=_,re}function _e(_,D,Y){let d=Fe[_],m=fl(d.endRe,Y);if(m){if(d["on:end"]){let I=new lr(d);d["on:end"](D,I),I.isMatchIgnored&&(m=!1)}if(m){for(;Fe[_].endsParent&&_>0;)_--;return _}}return d.endsWithParent&&_>0?_e(_-1,D,Y):null}function Ae(_){return re.matcher.regexIndex===0?(ge+=_[0],1):(wt=!0,0)}function it(_){let D=_[0],Y=_.rule,d=new lr(Y),m=[Y.__beforeBegin,Y["on:begin"]];for(let I of m)if(I&&(I(_,d),d.isMatchIgnored))return Ae(D);return Y.skip?ge+=D:(Y.excludeBegin&&(ge+=D),v(),!Y.returnBegin&&!Y.excludeBegin&&(ge=D)),j(Y,_),Y.returnBegin?0:D.length}function fe(_){let D=_[0],Y=T.substring(_.index),d=_e(Fe.length-1,_,Y);if(d===null)return hi;let m=Fe[d],I=re;for(re.endScope&&re.endScope._wrap?(v(),C(D,re.endScope._wrap)):re.endScope&&re.endScope._multi?(v(),q(re.endScope,_)):I.skip?ge+=D:(I.returnEnd||I.excludeEnd||(ge+=D),v(),I.excludeEnd&&(ge=D));Fe.length>d;)re.scope&&Q.closeNode(),!re.skip&&!re.subLanguage&&(me+=re.relevance),Fe.pop(),re=Fe[Fe.length-1];return m.starts&&j(m.starts,_),I.returnEnd?0:D.length}function lt(){for(let _=1;_<Fe.length;_++){let D=Fe[_].scope;D&&Q.openNode(D)}}let Qe={};function Pt(_,D){let Y=D&&D[0];if(ge+=_,Y==null)return v(),0;if(Qe.type==="begin"&&D.type==="end"&&Qe.index===D.index&&Y===""){if(ge+=T.slice(D.index,D.index+1),!s){let d=new Error(`0 width match regex (${b})`);throw d.languageName=b,d.badRule=Qe.rule,d}return 1}if(Qe=D,D.type==="begin")return it(D);if(D.type==="illegal"&&!O){let d=new Error('Illegal lexeme "'+Y+'" for mode "'+(re.scope||"<unnamed>")+'"');throw d.mode=re,d}else if(D.type==="end"){let d=fe(D);if(d!==hi)return d}if(D.type==="illegal"&&Y==="")return D.index===T.length||(ge+=`
`),1;if(Ye>1e5&&Ye>D.index*3)throw new Error("potential infinite loop, way more iterations than matches");return ge+=Y,Y.length}let ct=ae(b);if(!ct)throw ln(o.replace("{}",b)),new Error('Unknown language: "'+b+'"');let un=Vl(ct),zt="",Fe=L?L.slice():[un],re=Fe[Fe.length-1],Vt={},Q=new l.__emitter(l);lt();let ge="",me=0,ut=0,Ye=0,wt=!1;try{if(ct.__emitTokens)ct.__emitTokens(T,Q);else{for(re.matcher.considerAll();;){Ye++,wt?wt=!1:re.matcher.considerAll(),re.matcher.lastIndex=ut;let _=re.matcher.exec(T);if(!_)break;let D=T.substring(ut,_.index),Y=Pt(D,_);ut=_.index+Y}Pt(T.substring(ut))}return Q.finalize(),zt=Q.toHTML(),{language:b,value:zt,relevance:me,illegal:!1,_emitter:Q,_top:Fe}}catch(_){if(_.message&&_.message.includes("Illegal"))return{language:b,value:Vr(T),illegal:!0,relevance:0,_illegalBy:{message:_.message,index:ut,context:T.slice(ut-100,ut+100),mode:_.mode,resultSoFar:zt},_emitter:Q};if(s)return{language:b,value:Vr(T),illegal:!1,relevance:0,errorRaised:_,_emitter:Q,_top:Fe};throw _}}function A(b){let T={value:Vr(b),illegal:!1,relevance:0,_top:[a],_emitter:new l.__emitter(l)};return T._emitter.addText(b),T}function S(b,T){T=T||l.languages||Object.keys(n);let O=A(b),L=T.filter(ae).filter(Ie).map(v=>h(v,b,!1));L.unshift(O);let ee=L.sort((v,C)=>{if(v.relevance!==C.relevance)return C.relevance-v.relevance;if(v.language&&C.language){if(ae(v.language).supersetOf===C.language)return 1;if(ae(C.language).supersetOf===v.language)return-1}return 0}),[he,Le]=ee,oe=he;return oe.secondBest=Le,oe}function R(b,T,O){let L=T&&e[T]||O;b.classList.add("hljs"),b.classList.add(`language-${L}`)}function W(b){let T=null,O=x(b);if(c(O))return;if(le("before:highlightElement",{el:b,language:O}),b.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",b);return}if(b.children.length>0&&(l.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(b)),l.throwUnescapedHTML))throw new Qr("One of your code blocks includes unescaped HTML.",b.innerHTML);T=b;let L=T.textContent,ee=O?p(L,{language:O,ignoreIllegals:!0}):S(L);b.innerHTML=ee.value,b.dataset.highlighted="yes",R(b,O,ee.language),b.result={language:ee.language,re:ee.relevance,relevance:ee.relevance},ee.secondBest&&(b.secondBest={language:ee.secondBest.language,relevance:ee.secondBest.relevance}),le("after:highlightElement",{el:b,result:ee,text:L})}function z(b){l=pi(l,b)}let y=()=>{F(),Sn("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function M(){F(),Sn("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let B=!1;function F(b){let T=b&&b.root||document;function O(){F(b)}if(T===document&&document.readyState==="loading"){B||window.addEventListener("DOMContentLoaded",O,!1),B=!0;return}T.querySelectorAll(l.cssSelector).forEach(W)}function ue(b,T){let O=null;try{O=T(t)}catch(L){if(ln("Language definition for '{}' could not be registered.".replace("{}",b)),s)ln(L);else throw L;O=a}O.name||(O.name=b),n[b]=O,O.rawDefinition=T.bind(null,t),O.aliases&&Re(O.aliases,{languageName:b})}function Te(b){delete n[b];for(let T of Object.keys(e))e[T]===b&&delete e[T]}function ie(){return Object.keys(n)}function ae(b){return b=(b||"").toLowerCase(),n[b]||n[e[b]]}function Re(b,{languageName:T}){typeof b=="string"&&(b=[b]),b.forEach(O=>{e[O.toLowerCase()]=T})}function Ie(b){let T=ae(b);return T&&!T.disableAutodetect}function Ve(b){b["before:highlightBlock"]&&!b["before:highlightElement"]&&(b["before:highlightElement"]=T=>{b["before:highlightBlock"](Object.assign({block:T.el},T))}),b["after:highlightBlock"]&&!b["after:highlightElement"]&&(b["after:highlightElement"]=T=>{b["after:highlightBlock"](Object.assign({block:T.el},T))})}function ve(b){Ve(b),r.push(b)}function ze(b){let T=r.indexOf(b);T!==-1&&r.splice(T,1)}function le(b,T){let O=b;r.forEach(function(L){L[O]&&L[O](T)})}function Se(b){return Sn("10.7.0","highlightBlock will be removed entirely in v12.0"),Sn("10.7.0","Please use highlightElement now."),W(b)}Object.assign(t,{highlight:p,highlightAuto:S,highlightAll:F,highlightElement:W,highlightBlock:Se,configure:z,initHighlighting:y,initHighlightingOnLoad:M,registerLanguage:ue,unregisterLanguage:Te,listLanguages:ie,getLanguage:ae,registerAliases:Re,autoDetection:Ie,inherit:pi,addPlugin:ve,removePlugin:ze}),t.debugMode=function(){s=!1},t.safeMode=function(){s=!0},t.versionString=Yl,t.regex={concat:cn,lookahead:mi,either:ur,optional:pl,anyNumberOfTimes:dl};for(let b in or)typeof or[b]=="object"&&gi(or[b]);return Object.assign(t,or),t},_n=Ai({});_n.newInstance=()=>Ai({});Ei.exports=_n;_n.HighlightJS=_n;_n.default=_n});var rc={};Ki(rc,{createPlugin:()=>nc});function Er(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var sn=Er();function _s(t){sn=t}var nn={exec:()=>null};function en(t){let n=[];return e=>{let r=Math.max(0,Math.min(3,e-1)),s=n[r];return s||(s=t(r),n[r]=s),s}}function $(t,n=""){let e=typeof t=="string"?t:t.source,r={replace:(s,o)=>{let a=typeof o=="string"?o:o.source;return a=a.replace(de.caret,"$1"),e=e.replace(s,a),r},getRegex:()=>new RegExp(e,n)};return r}var yr=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),As="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",de={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,leadingSpaceTabGlobal:/^[ \t]+/gm,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,setextContinuationIndent:/\n[ \t]+/g,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(As+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:en(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:en(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:en(t=>new RegExp(`^ {0,${t}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:en(t=>new RegExp(`^ {0,${t}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:en(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:en(t=>new RegExp(`^ {0,${t}}(?:</?(?:${Rr})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:en(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},ea=/^(?:[ \t]*(?:\n|$))+/,ta=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,na=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Mn=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,ra=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,On=/ {0,3}#{1,6}(?:[ \t\n]|$)/,Tr=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Rr="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",Cn=$(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",Rr).getRegex(),Es=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,Ts=(t,n=de.listInterruptsParagraph)=>$(Es).replace("listInterrupt",n).replace(/bull/g,Tr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,Cn).getRegex(),ps=Ts(On),hs=$(Es).replace("listInterrupt",de.listInterruptsParagraph).replace(/bull/g,Tr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,On).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,Cn).getRegex(),Nr=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,sa=/^[^\n]+/,Mr=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,ia=$(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Mr).replace("title",/(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(),aa=$(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,Tr).getRegex(),Or=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,oa=$("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Or).replace("tag",Rr).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Cr=(t,n=On)=>$(Nr).replace("hr",Mn).replace("heading",n).replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",Cn).getRegex(),la=Cr(de.listInterruptsParagraph),Ir=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,ca=Cr(Ir),fs=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Rs=t=>$(/^(first)(?:next)*/).replace("first",$(fs).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",$(fs).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,t).getRegex(),ua=Rs(ca),Lr={blockquote:ua,code:ta,def:ia,fences:na,heading:ra,hr:Mn,html:oa,lheading:ps,lheadingAfterDef:$(ps).replace("(?: {4}| {0,3}\\t)|","").getRegex(),list:aa,newline:ea,paragraph:la,table:nn,text:sa},da=$(As+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Mn).replace("heading",On).replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",Ir).replace("html",Cn).getRegex(),pa={...Lr,lheading:hs,lheadingAfterDef:$(hs).replace("(?: {4}| {0,3}\\t)|","").getRegex(),table:da,paragraph:$(Nr).replace("hr",Mn).replace("heading",On).replace("|lheading","").replace("table",de.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",de.listInterruptsParagraph).replace("html",Cn).getRegex()},Ns=/ {0,3}#{1,6}(?:\s|$)/,ha=Ts(Ns,/bull /),fa={...Lr,blockquote:Rs(Cr(Ir,Ns)),html:$(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",Or).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:nn,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:$(Nr).replace("hr",Mn).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("lheading",ha).getRegex()},ga=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,ma=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ms=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,ba=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Dt=/[\p{P}\p{S}]/u,xn=/[\s\p{P}\p{S}]/u,wn=/[^\s\p{P}\p{S}]/u,xa=$(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,xn).getRegex(),wa=/[\p{Pi}\p{Ps}"']/u,Os=/(?!~)[\p{P}\p{S}]/u,ka=/(?!~)[\s\p{P}\p{S}]/u,ya=/(?:[^\s\p{P}\p{S}]|~)/u,va=$(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",yr?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(),Cs=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Sa=$(Cs,"u").replace(/punct/g,Dt).getRegex(),_a=$(Cs,"u").replace(/punct/g,Os).getRegex(),Aa=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,Ea=$(Aa,"u").replace(/openQuote/g,wa).replace(/punct/g,Dt).getRegex(),Is="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Ta=$(Is,"gu").replace(/notPunctSpace/g,wn).replace(/punctSpace/g,xn).replace(/punct/g,Dt).getRegex(),Ra=$(Is,"gu").replace(/\(\?=\[\\s\]\|\$\)/g,"(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g,"(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g,`(?=~*${wn.source})`).replace(/\(\?=punct\)/g,"(?=~*punct)").replace(/notPunctSpace/g,ya).replace(/punctSpace/g,ka).replace(/punct/g,Os).getRegex(),Na="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Ma=$(Na,"gu").replace(/notPunctSpace/g,wn).replace(/punctSpace/g,xn).replace(/punct/g,Dt).getRegex(),Oa=$("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,wn).replace(/punctSpace/g,xn).replace(/punct/g,Dt).getRegex(),Ca="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",Ia=$(Ca,"gu").replace(/notPunctSpace/g,wn).replace(/punctSpace/g,xn).replace(/punct/g,Dt).getRegex(),La=$(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Dt).getRegex(),Da="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Pa=$(Da,"gu").replace(/notPunctSpace/g,wn).replace(/punctSpace/g,xn).replace(/punct/g,Dt).getRegex(),za=/\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g,$a=$(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,Dt).getRegex(),Ba=$(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ua=$(Or).replace("(?:-->|$)","-->").getRegex(),Fa=$("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ua).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Ls=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Kn=$(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",Ls).getRegex(),er=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,ja=$(/\((?:char)*\)/).replace("char",er).getRegex(),Ha=$(/\((?:char|p1)*\)/).replace("char",er).replace("p1",ja).getRegex(),Wa=$(/\((?:char|p2)*\)/).replace("char",er).replace("p2",Ha).getRegex(),Ga=$(/(?!<)(?:char|p3)+/).replace("char",er).replace("p3",Wa).getRegex(),qa=$(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",Kn).replace("href",$(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",Ga).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),Za=$(/^!?\[(label)\]\[(ref)\]/).replace("label",Kn).replace("ref",Mr).getRegex(),Va=$(/^!?\[(ref)\](?:\[\])?/).replace("ref",Mr).getRegex(),gs=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Xa=$(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",Ls).getRegex(),Ya=$("reflink|nolink(?!\\()","g").replace("reflink",$(/^!?\[(label)\]\[(ref)\]/).replace("label",Xa).replace("ref",gs).getRegex()).replace("nolink",$(/^!?\[(ref)\](?:\[\])?/).replace("ref",gs).getRegex()).getRegex(),Dr=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Ds=/[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,Ps=$(/[A-Za-z0-9._+-]+@domain/).replace("domain",Ds).getRegex(),Ka=$(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,Ps).getRegex(),Pr={_backpedal:nn,anyPunctuation:za,anyPunctuationOutsideCode:$a,autolink:Ba,blockSkip:va,br:Ms,code:ma,del:nn,delLDelim:nn,delRDelim:nn,emStrongLDelim:Sa,emStrongRDelimAst:Ta,emStrongRDelimUnd:Oa,escape:ga,link:qa,nolink:Va,punctuation:xa,reflink:Za,reflinkSearch:Ya,tag:Fa,text:ba,url:nn},Qa={...Pr,emStrongLDelim:Ea,emStrongRDelimAst:Ma,emStrongRDelimUnd:Ia,link:$(/^!?\[(label)\]\((.*?)\)/).replace("label",Kn).getRegex(),reflink:$(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Kn).getRegex()};function zs(t){return $(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead",t?/[A-Za-z0-9.+-]+(?=@)|/:"").replace("emailAhead",t?/(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/:"").replace("emailTail",t?/|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/:"").replace("protocolStart",yr?"(?<![a-zA-Z])":"").replace("protocol",Dr).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",yr?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()}function $s(t){return $(t).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()}var Nn={...Pr,emStrongRDelimAst:Ra,emStrongLDelim:_a,delLDelim:La,delRDelim:Pa,url:$(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",Ka).replace("protocol",Dr).replace("email",$(Ps).replace("@","(@)").getRegex()).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:zs(!0)},Bs={...Nn,br:$(Ms).replace("{2,}","*").getRegex(),text:$s(Nn.text)},vr={bare:$(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/,"g").replace("domain",Ds).getRegex(),urlStart:$(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol",Dr).getRegex(),text:zs(!1)},Ja={...vr,text:$s(vr.text)};function eo(t){if(t.url===Nn.url){if(t.text===Nn.text)return vr;if(t.text===Bs.text)return Ja}}var Yn={normal:Lr,gfm:pa,pedantic:fa},Rn={normal:Pr,gfm:Nn,breaks:Bs,pedantic:Qa},to={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ms=t=>to[t];function nt(t,n){if(n){if(de.escapeTest.test(t))return t.replace(de.escapeReplace,ms)}else if(de.escapeTestNoEncode.test(t))return t.replace(de.escapeReplaceNoEncode,ms);return t}function no(t){return de.numericCharacterReference.test(t)?t.replace(de.numericCharacterReferenceOrAmpersand,(n,e,r)=>{if(e===void 0&&r===void 0)return"&amp;";let s=e===void 0?Number.parseInt(r,16):Number.parseInt(e,10);return s===0||s>1114111||s>=55296&&s<=57343?"�":s===38?"&amp;":String.fromCodePoint(s)}):t}function bs(t){try{t=encodeURI(t).replace(de.percentDecode,"%")}catch{return null}return t}function wr(t,n){let e=t.replace(de.findPipe,(r,s,o)=>{let a=!1,l=s;for(;--l>=0&&o[l]==="\\";)a=!a;return a?"|":" |"}).split(de.splitPipe);if(de.tableContent.test(e[0])||e.shift(),e.length>0&&!de.tableContent.test(e[e.length-1])&&e.pop(),n)if(e.length>n)e.splice(n);else for(;e.length<n;)e.push("");for(let r=0;r<e.length;r++){let s=e[r],o=s.search(de.tableContent);if(o===-1){e[r]="";continue}let a=s.length;for(;!de.tableContent.test(s[a-1]);)a--;e[r]=s.slice(o,a).replace(de.slashPipe,"|")}return e}function It(t,n,e){let r=t.length;if(r===0)return"";let s=0;for(;s<r;){let o=t.charAt(r-s-1);if(o===n&&!e)s++;else if(o!==n&&e)s++;else break}return t.slice(0,r-s)}function kr(t){let n=t.length;for(;n>0;){let e=t.charCodeAt(n-1);if(e!==32&&e!==9&&e!==10)break;n--}return t.slice(0,n)}function xs(t){let n=t.split(`
`),e=n.length-1;for(;e>=0&&de.blankLine.test(n[e]);)e--;return n.length-e<=2?t:n.slice(0,e+1).join(`
`)}function Qn(t,n=!1){let e=n?de.multipleSpaceGlobal:de.multipleSpaceTabGlobal;return t.trim().replace(e," ").toLowerCase().toUpperCase().toLowerCase()}function ws(t,n){if(t.indexOf(n[0])===-1&&t.indexOf(n[1])===-1)return-1;let e=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===n[0])e++;else if(t[r]===n[1]&&(e--,e<0))return r;return e>0?-2:-1}var bn=new WeakMap;function zr(t){let n={"*":-1,_:-1},e=-1,r=t.length;for(let s=0;s<r;s++){let o=t[s];if(o!=="*"&&o!=="_"&&o!=="~")continue;let a=s===0?`
`:t[s-1],l=s+1;for(;l<r&&t[l]===o;)l++;a!==" "&&a!=="	"&&a!==`
`&&a!=="\r"&&a!=="\f"&&(o==="~"?e=s:n[o]=s),s=l-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:n,lastPossibleDelCloserIndex:e}}function ro(t,n){let e=zr(n),r=bn.get(t);r?r.push(e):bn.set(t,[e])}function so(t){let n=bn.get(t);n&&(n.pop(),n.length===0&&bn.delete(t))}function Us(t,n,e){let r=bn.get(t)?.at(-1);return r&&r.maskedSrc===n?r.lastPossibleEmStrongCloserIndex[e]:zr(n).lastPossibleEmStrongCloserIndex[e]}function Fs(t,n){let e=bn.get(t)?.at(-1);return e&&e.maskedSrc===n?e.lastPossibleDelCloserIndex:zr(n).lastPossibleDelCloserIndex}function mn(t,n=0){let e=n,r="";for(let s of t)if(s==="	"){let o=4-e%4;r+=" ".repeat(o),e+=o}else r+=s,e++;return r}function io(t){let n,e=!1;return t.map(r=>{if(e)return r;let{depth:s,expanded:o,keptIndent:a,content:l}=ao(r,n?.depth??1/0);if(n?.depth!==s&&(n=void 0),n){let x=de.blockquoteFenceClose.exec(l)?.[1];return!x||x[0]!==n.marker[0]||x.length<n.marker.length?a:(n=void 0,o)}if(e=de.blockquoteListItemStart.test(l),e)return r;let c=de.blockquoteFenceOpen.exec(l)?.[1];return c&&(n={marker:c,depth:s}),o}).join(`
`)}function ao(t,n){let e=0,r=0,s=0,o=0,a="";for(;s<n;){let p=e,h=r;for(;t[p]===" "||t[p]==="	";)h+=ks(t[p],h),p++;if(t[p]!==">"||h-o>3)break;a+=" ".repeat(h-r)+">",s++,e=p+1,r=h+1,o=t[e]===" "||t[e]==="	"?r+1:r}if(s===0)return{depth:s,expanded:t,keptIndent:t,content:t};let l="",c="";for(;(t[e]===" "||t[e]==="	")&&r<o+4;){let p=ks(t[e],r);l+=" ".repeat(p),c+=r<o&&p>1?" ".repeat(p):t[e],r+=p,e++}let x=t.slice(e);return{depth:s,expanded:a+l+x,keptIndent:a+c+x,content:" ".repeat(Math.max(0,r-o))+x}}function ks(t,n){return t==="	"?4-n%4:1}function oo(t,n){let e="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let s=n.inline.code.exec(t.slice(r));if(s){e+=s[0],r+=s[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){e+=t[r+1],r++;continue}e+=t[r]}return e}function ys(t,n,e,r,s){let o=n.href,a=n.title||null,l=oo(t[1],s),c=t[0].charAt(0)==="!",x=r.state.inLink,p=r.state.linkEmitted,h=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let A=r.inlineTokens(t[1]),S=r.state.linkEmitted;if(r.state.linkEmitted=p,r.state.inLink=x,!c){if(S){r.state.inRawBlock=h;return}r.state.linkEmitted=!0}return{type:c?"image":"link",raw:e,href:o,title:a,text:l,tokens:A}}function lo(t,n,e,r){let s=e.other.indentCodeCompensation.exec(t);if(s===null)return n;let o=s[1].length;return n.split(`
`).map(a=>{let l=e.other.beginningSpace.exec(a);if(l===null)return a;let[c]=l,x=c.indexOf("	");if(x!==-1&&x<o){if(r)return" ".repeat(4-o)+a.slice(x+1);if(t[o]==="~")return a}return a.slice(Math.min(c.length,o))}).join(`
`)}function co(t,n,e){if(t==="?")return t;if(t){let s=e.other.blockquoteFenceClose.exec(n);return s&&s[1][0]===t[0]&&s[1].length>=t.length?"":t}let r=0;for(;r<3&&n[r]===" ";)r++;return n[r]==="<"||e.other.blockquoteStart.test(n)||e.other.blockquoteListItemStart.test(n)?"?":n[r]!=="`"&&n[r]!=="~"?"":e.other.blockquoteFenceOpen.exec(n)?.[1]??""}function vs(t,n,e){let r=t,s;for(;!n.test(r)&&(s=e.other.nestedBlockMarker.exec(r));)r=r.slice(s[0].length);return r}function Ss(t,n,e,r){if(!n.includes("<"))return!1;for(let s=0;s<n.length;s++){if(n[s]==="\\"){s++;continue}if(n[s]==="`"){let l=r.inline.code.exec(n.slice(s));if(l){s+=l[0].length-1;continue}}if(n[s]!=="<")continue;let o=t.slice(e+s),a=r.inline.tag.exec(o)||r.inline.autolink.exec(o);if(a){if(a[0].length>n.length-s)return!0;s+=a[0].length-1}}return!1}var Lt=class{options;rules;lexer;constructor(t){this.options=t||sn}space(t){let n=this.rules.block.newline.exec(t);if(n&&n[0].length>0)return{type:"space",raw:n[0]}}code(t){if(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def")return;let n=this.rules.block.code.exec(t);if(n){let e=this.options.pedantic?n[0]:xs(n[0]),r=e.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:e,codeBlockStyle:"indented",text:r}}}fences(t){let n=this.rules.block.fences.exec(t);if(n){let e=n[0],r=lo(e,n[3]||"",this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);n[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`);let s=n[2];if(s){let o=0,a=s.length;for(;o<a&&(s[o]===" "||s[o]==="	");)o++;for(;a>o&&(s[a-1]===" "||s[a-1]==="	");)a--;s=s.slice(o,a).replace(this.rules.inline.anyPunctuation,"$1")}return{type:"code",raw:e,lang:s,text:r}}}heading(t){let n=this.rules.block.heading.exec(t);if(n){let e=n[2].trim();if(this.rules.other.endingHash.test(e)){let r=It(e,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(e=r.trim())}return{type:"heading",raw:It(n[0],`
`),depth:n[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(t){let n=this.rules.block.hr.exec(t);if(n)return{type:"hr",raw:It(n[0],`
`)}}blockquote(t){let n=this.rules.block.blockquote.exec(t);if(n){let e=It(n[0],`
`).split(`
`),r="",s="",o=[];for(;e.length>0;){let a=!1,l=[],c;for(c=0;c<e.length;c++)if(this.rules.other.blockquoteStart.test(e[c]))l.push(e[c]),a=!0;else if(!a)l.push(e[c]);else break;e=e.slice(c);let x=l.join(`
`),p=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&x.includes("	")?io(l):x).replace(this.rules.other.blockquoteMarkerWhitespace,(y,M,B)=>B.startsWith(" ")?M+" "+B.slice(1):M+mn(B,M.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${x}`:x,s=s?`${s}
${p}`:p;let h=this.lexer.state.top,A=this.lexer.state.inBlockquote,S=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(p,o,!0),this.lexer.state.top=h,this.lexer.state.inBlockquote=A,e.length===0)break;let R=o.length-1;for(;!this.options.pedantic&&R>=0&&o[R].type==="space";)R--;let W=o[R],z=o.slice(R+1).map(y=>y.raw).join("");if(W?.type==="code"||W?.type==="heading"||W?.type==="hr"||W?.type==="html"||W?.type==="table")break;if(W?.type==="blockquote"){let y=W,M=e.join(`
`),B=y.raw+z+`
`+M.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[R-1];let F=this.blockquote(B);this.lexer.state.inBlockquote=A,this.lexer.state.lastToken=S,o.splice(R,o.length-R,F);let ue=B.slice(F.raw.length),Te=ue.startsWith(`
`)?ue.slice(1):ue,ie=Te?Te.split(`
`).length:0,ae=ie?e.slice(0,-ie):e;if(ae.length>0&&(r=`${r}
${ae.join(`
`)}`),s=s.substring(0,s.length-z.length-y.text.length)+F.text,e=e.slice(ae.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}else if(W?.type==="list"){let y=W,M=ie=>(ie.includes("	")?ie.replace(this.rules.other.blockquoteMarkerWhitespace,(ae,Re,Ie)=>Ie.startsWith(" ")?Re+" "+Ie.slice(1):Re+mn(Ie,Re.length)):ie).replace(this.rules.other.blockquoteSetextReplace2,""),B=y.raw+z+`
`+M(e.join(`
`));this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=o[R-1];let F=this.list(B);this.lexer.state.top=h,this.lexer.state.inBlockquote=A,this.lexer.state.lastToken=S,o.splice(R,o.length-R,F);let ue=y.raw.length+z.length,Te=F.raw.length>ue?B.slice(ue+1,F.raw.length).split(`
`).length:0;if(Te>0){let ie=e.slice(0,Te).join(`
`);r=`${r}
${ie}`,s=`${s}
${M(ie)}`}if(e=e.slice(Te),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break;continue}}return{type:"blockquote",raw:r,tokens:o,text:s}}}list(t){let n=this.rules.block.list.exec(t);if(n){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let e=t,r=()=>e.length-t.length,s=n[1].trim(),o=s.length>1,a={type:"list",raw:"",ordered:o,start:o?+s.slice(0,-1):"",loose:!1,items:[]};s=o?`\\d{1,9}\\${s.slice(-1)}`:`\\${s}`,this.options.pedantic&&(s=o?s:"[*+-]");let l=this.rules.other.listItemRegex(s),c=!1;for(;t;){let A=!1,S="";if(!(n=l.exec(t))||this.rules.block.hr.test(t))break;let R=r();t=t.substring(n[0].length);let W=n[2].split(`
`,1)[0],z=n[1].length,y=this.options.pedantic?mn(W,z):W.replace(this.rules.other.leadingSpaceTab,Te=>mn(Te,z)),M=t.split(`
`,1)[0],B=this.rules.other.blankLine.test(y),F=0;if(this.options.pedantic?(F=2,S=y.replace(this.rules.other.leadingSpaceTab,"")):B?F=z+1:(F=y.search(this.rules.other.nonSpaceChar),F=F>4?1:F,S=y.slice(F),y=S,F+=z),B&&this.rules.other.blankLine.test(M)){do t=t.substring(M.length+1),M=t.split(`
`,1)[0];while(t&&this.rules.other.blankLine.test(M));A=!0}if(!A){let Te=this.rules.other.nextBulletRegex(F),ie=this.rules.other.hrRegex(F),ae=this.rules.other.fencesBeginRegex(F),Re=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(F):this.rules.other.headingBeginRegex(F),Ie=this.rules.other.htmlBeginRegex(F),Ve=this.rules.other.blockquoteBeginRegex(F),ve=!1,ze=this.options.pedantic?-2:-1,le=0,Se=0,b="",T=0;for(;t;){let O=t.split(`
`,1)[0],L;if(M=O,this.options.pedantic?(M=M.replace(this.rules.other.listReplaceNesting,"  "),L=M):L=M.replace(this.rules.other.leadingSpaceTab,ee=>mn(ee)),ae.test(M)||Re.test(M)||Ie.test(M)||Ve.test(M)||Te.test(M)||ie.test(M))break;if(L.search(this.rules.other.nonSpaceChar)>=F||this.rules.other.blankLine.test(M))S+=`
`+L.slice(F),ve=!1;else{if(B)break;if(!this.options.pedantic&&!ve&&b!=="?"){for(let v of S.slice(T).split(`
`))b=co(b,v,this.rules);if(T=S.length+1,b&&b!=="?")break}if(ze>-2&&Se<=S.length){for(let v of S.slice(Se).split(`
`)){let C=v.search(this.rules.other.nonSpaceChar);if(ze>=0&&C>=0&&(C>=ze+4||!this.rules.other.listTextInterrupt.test(v.slice(C))))continue;ze=-1;let q=v.includes("	")?v:vs(v,ie,this.rules),j=q.search(this.rules.other.nonSpaceChar);if(j<0||j>3)continue;let _e=q.slice(j);if(!this.rules.other.listTextInterrupt.test(_e))ze=v.length-_e.length,le=q===v?ze+4:0;else if("`~<".includes(_e[0])){ze=-2;break}}Se=S.length+1}let ee=y;if(!this.options.pedantic&&!S.includes(`
`)&&!y.includes("	")&&(ee=vs(y,ie,this.rules),this.rules.other.blankLine.test(ee)))break;let he=!ve&&ee.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4;if(!ve){if(he&&ze<0||ae.test(ee)||Re.test(ee)||Ie.test(ee)||ie.test(ee))break;if(!this.options.pedantic){let v=y.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(v)||this.rules.block.heading.test(v)||this.rules.block.hr.test(v))break}}let Le=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(M)&&(he||ve||!M.includes("	")&&this.rules.block.lheading.test(`${y}
${M}`))?" ".repeat(he?le:ze>=0&&!le?0:4)+M.trimStart():M,oe=!this.options.pedantic&&!ve&&L.startsWith("    ")?this.rules.block.list.exec(y):null;if(oe?.[2]){let v=oe[1].length,C=oe[2].replace(this.rules.other.leadingSpaceTab,j=>mn(j,v)),q=C.search(this.rules.other.nonSpaceChar);q>0&&q<=4&&!this.rules.other.nestedBlockMarker.test(C.slice(q))&&L.search(this.rules.other.nonSpaceChar)>=v+q&&this.rules.other.listInterruptsParagraph.test(L.slice(v+q))&&(Le=`    ${L}`)}S+=`
`+Le,Se=S.length+1,T=Se,ve=!0}B=this.rules.other.blankLine.test(M),t=t.substring(O.length+1),y=L.slice(F)}}let ue=e.slice(R,r());a.loose||(c?a.loose=!0:this.rules.other.doubleBlankLine.test(ue)&&(c=!0)),a.items.push({type:"list_item",raw:ue,task:!!this.options.gfm&&this.rules.other.listIsTask.test(S),loose:!1,text:S,tokens:[]})}let x=a.items.at(-1);if(x)x.raw=kr(x.raw),x.text=kr(x.text);else return;a.raw=kr(e.slice(0,r()));let p=[],h=this.lexer.state.top;for(let A of a.items)if(this.lexer.state.top=!1,p.push(this.lexer.inlineQueue.length),A.tokens=this.lexer.blockTokens(A.text,[]),!a.loose){let S=A.tokens.filter(W=>W.type==="space"),R=S.length>0&&S.some(W=>this.rules.other.anyLine.test(W.raw));a.loose=R}this.lexer.state.top=h;for(let A=0;A<a.items.length;A++){let S=a.items[A],R=S.tokens[0];if(S.task&&(R?.type==="text"||R?.type==="paragraph")){S.text=S.text.replace(this.rules.other.listReplaceTask,""),R.raw=R.raw.replace(this.rules.other.listReplaceTask,""),R.text=R.text.replace(this.rules.other.listReplaceTask,"");let W=this.lexer.inlineQueue;for(let y=p[A];y<W.length;y++)if(W[y].tokens===R.tokens){W[y].src=W[y].src.replace(this.rules.other.listReplaceTask,"");break}let z=this.rules.other.listTaskCheckbox.exec(S.raw);if(z){let y={type:"checkbox",raw:z[0]+" ",checked:z[0]!=="[ ]"};S.checked=y.checked,a.loose?R.tokens?(R.raw=y.raw+R.raw,R.text=y.raw+R.text,R.tokens.unshift(y)):S.tokens.unshift({type:"paragraph",raw:y.raw,text:y.raw,tokens:[y]}):S.tokens.unshift(y)}}else S.task&&(S.task=!1)}if(a.loose)for(let A of a.items){A.loose=!0;for(let S of A.tokens)S.type==="text"&&(S.type="paragraph")}return a}}html(t){let n=this.rules.block.html.exec(t);if(n){let e=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(e==="paragraph"||e==="text")&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=xs(n[0]);return{type:"html",block:!0,raw:r,pre:n[1]==="pre"||n[1]==="script"||n[1]==="style",text:r}}}def(t){let n=this.rules.block.def.exec(t);if(n){if(!this.rules.other.startAngleBracket.test(n[2])&&ws(n[2],"()")!==-1)return;let e=Qn(n[1],this.options.pedantic),r=n[2]?n[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",s=n[3]?n[3].substring(1,n[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):n[3];return{type:"def",tag:e,raw:It(n[0],`
`),href:r,title:s}}}table(t){let n,e;if(this.options.gfm&&!this.options.pedantic){let a=this.rules.other.tableHeader.exec(t);if(!a||!this.rules.other.tableDelimiter.test(a[2])||(n=wr(a[1]),e=a[2].replace(this.rules.other.tableAlignChars,"").split("|"),n.length!==e.length))return}let r=this.rules.block.table.exec(t);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;n??=wr(r[1]),e??=r[2].replace(this.rules.other.tableAlignChars,"").split("|");let s=this.rules.other.tableContent.test(r[3]??"")?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:It(r[0],`
`),header:[],align:[],rows:[]};if(n.length===e.length){for(let a of e)this.rules.other.tableAlignRight.test(a)?o.align.push("right"):this.rules.other.tableAlignCenter.test(a)?o.align.push("center"):this.rules.other.tableAlignLeft.test(a)?o.align.push("left"):o.align.push(null);for(let a=0;a<n.length;a++)o.header.push({text:n[a],tokens:this.lexer.inline(n[a]),header:!0,align:o.align[a]});for(let a of s)o.rows.push(wr(a,o.header.length).map((l,c)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:o.align[c]})));return o}}lheading(t){let n=(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def"?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(t);if(n){let e=n[1].trim();return!this.options.pedantic&&e.includes(`
`)&&(e=e.replace(this.rules.other.setextContinuationIndent,`
`)),{type:"heading",raw:It(n[0],`
`),depth:n[2].charAt(0)==="="?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(t){let n=this.rules.block.paragraph.exec(t);if(n){let e=n[1].charAt(n[1].length-1)===`
`?n[1].slice(0,-1):n[1],r=e.indexOf(`
`)===-1&&e.charCodeAt(0)>32?e:e.replace(this.rules.other.leadingSpaceTabGlobal,"");return{type:"paragraph",raw:n[0],text:r,tokens:this.lexer.inline(r)}}}text(t){let n=this.rules.block.text.exec(t);if(n){let e=n[0],r=n[0],s=this.rules.other.textIndentedContinuation.exec(t.slice(e.length));return s&&(e+=s[0],r+=s[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:e,text:r,tokens:this.lexer.inline(r)}}}escape(t){if(t.charCodeAt(0)!==92)return;let n=this.rules.inline.escape.exec(t);if(n)return{type:"escape",raw:n[0],text:n[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let n=this.rules.inline.tag.exec(t);if(n)return!this.lexer.state.inLink&&this.rules.other.startATag.test(n[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(n[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(n[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(n[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:n[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:n[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let e=this.rules.inline.link.exec(t);if(e){let r=e[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Ss(t,e[1],r,this.rules))return;let s=e[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let c=It(s.slice(0,-1),"\\");if((s.length-c.length)%2===0)return}else{let c=ws(e[2],"()");if(c===-2)return;if(c>-1){let x=(e[0].charAt(0)==="!"?5:4)+e[1].length+c;e[2]=e[2].substring(0,c),e[0]=e[0].substring(0,x).trim(),e[3]=""}}let o=It(e[0].slice(0,-1),"\\");if((e[0].length-o.length)%2===0)return;let a=e[2],l="";if(this.options.pedantic){let c=this.rules.other.pedanticHrefTitle.exec(a);c&&(a=c[1],l=c[3])}else l=e[3]?e[3].slice(1,-1):"";return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?a=a.slice(1):a=a.slice(1,-1)),ys(e,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:l&&l.replace(this.rules.inline.anyPunctuation,"$1")},e[0],this.lexer,this.rules)}}reflink(t,n){let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let s=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Ss(t,r[1],s,this.rules))return;let o=n[Qn(r[2]||r[1],this.options.pedantic)];if(!o){let a=r[0].charAt(0);return{type:"text",raw:a,text:a}}return ys(r,o,r[0],this.lexer,this.rules)}}emStrong(t,n,e=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let s=r[0][0],o=e===s,a=n.length-t.length,l=a;for(;!this.options.pedantic&&l>0&&n[l-1]===s;)l--;let c=[...n.slice(Math.max(0,l-2),l)].at(-1)??"",x=c==="*"||c==="_"||this.rules.inline.punctuation.test(c);l<a&&(e=c);let p=l<a?x:e==="*"||e==="_"||this.rules.inline.punctuation.test(e);if(r[4]&&this.rules.other.unicodeAlphaNumeric.test(e))return;let h=r[1]||r[3]||"";if(!h||!e||p){let A=[...r[0]].length-1,S,R,W=A,z=0,y=0,M=0,B=0,F=s==="*"?"_":"*",ue=a-l+A,Te=!this.options.pedantic&&!!c.trim()&&(!!h||s==="*"&&!x);if(s!=="*"&&s!=="_")return;let ie=s==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,ae=Us(this,n,s),Re=n.length-t.length+A;if(ae<Re)return;n=n.slice(-1*t.length+A);let Ie=ae-Re;for(ie.lastIndex=0;(r=ie.exec(n))!==null&&!(r.index>Ie);){if(S=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!S)continue;R=[...S].length;let Ve=R>W-A,ve=R<=y&&!!((M+R)%3||!(M%3||R%3));if(ve){for(;B<r.index&&n[B]!==F;)B++;ve=B>=r.index}if(r[3]||r[4]){W+=R;continue}else if((r[5]||r[6]||Te&&Ve)&&ue%3&&!((ue+R)%3)){if(o&&(r[5]||r[6]))break;ve?(z-=R,y-=R):(z+=R,!this.options.pedantic&&(r[5]||r[6])&&(y+=R,M=R));continue}if(ve&&W<=R)break;if(W-=R,Ve&&(y=0),W>0)continue;R=Math.min(R,R+W+z);let ze=[...r[0]][0].length,le=t.slice(0,A+r.index+ze+R);if(Math.min(A,R)%2){let b=le.slice(1,-1);return{type:"em",raw:le,text:b,tokens:this.lexer.inlineTokens(b)}}let Se=le.slice(2,-2);return{type:"strong",raw:le,text:Se,tokens:this.lexer.inlineTokens(Se)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let n=this.rules.inline.code.exec(t);if(n){let e=n[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(e),s=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return r&&s&&(e=e.substring(1,e.length-1)),{type:"codespan",raw:n[0],text:e}}}br(t){let n=t.charCodeAt(0);if(n!==32&&n!==92&&n!==10)return;let e=this.rules.inline.br.exec(t);if(e)return{type:"br",raw:e[0]}}del(t,n,e=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!e||this.rules.inline.punctuation.test(e))){let s=[...r[0]].length-1,o,a,l=s,c=this.rules.inline.delRDelim,x=Fs(this,n),p=n.length-t.length+s;if(x<p)return;n=n.slice(-1*t.length+s);let h=x-p;for(c.lastIndex=0;(r=c.exec(n))!==null&&!(r.index>h);){if(o=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!o||(a=[...o].length,a!==s))continue;if(r[3]||r[4]){l+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l);let A=[...r[0]][0].length,S=t.slice(0,s+r.index+A+a),R=S.slice(s,-s);return{type:"del",raw:S,text:R,tokens:this.lexer.inlineTokens(R)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let n=this.rules.inline.autolink.exec(t);if(n){let e,r;return n[2]==="@"?(e=n[1],r="mailto:"+e):(e=n[1],r=e),{type:"link",raw:n[0],text:e,href:r,autolink:!0,tokens:[{type:"text",raw:e,text:e}]}}}url(t){let n;if(n=this.rules.inline.url.exec(t)){let e,r;if(n[2]==="@")e=n[0],r="mailto:"+e;else{let s;do s=n[0],n[0]=this.rules.inline._backpedal.exec(n[0])?.[0]??"";while(s!==n[0]);e=n[0],n[1]==="www."?r="http://"+n[0]:r=n[0]}return{type:"link",raw:n[0],text:e,href:r,autolink:!0,tokens:[{type:"text",raw:e,text:e}]}}}inlineText(t){return js(t,this.rules.inline.text,this.lexer.state.inRawBlock)}};function js(t,n,e){let r=n.exec(t);if(r)return{type:"text",raw:r[0],text:e?r[0]:no(r[0]),escaped:e}}var Et=class Sr{tokens;options;state;inlineQueue;tokenizer;constructor(n){this.tokens=[],this.tokens.links=Object.create(null),this.options=n||sn,this.options.tokenizer=this.options.tokenizer||new Lt,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let e={other:de,block:Yn.normal,inline:Rn.normal};this.options.pedantic?(e.block=Yn.pedantic,e.inline=Rn.pedantic):this.options.gfm&&(e.block=Yn.gfm,this.options.breaks?e.inline=Rn.breaks:e.inline=Rn.gfm),this.tokenizer.rules=e}static get rules(){return{block:Yn,inline:Rn}}static lex(n,e){return new Sr(e).lex(n)}static lexInline(n,e){let r=new Sr(e);return n.includes("\r")&&(n=n.replace(de.carriageReturn,`
`)),r.inlineTokens(n)}lex(n){n=n.replace(de.carriageReturn,`
`),this.blockTokens(n,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let r=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(n,e=[],r=!1){this.tokenizer.lexer=this;let s=this.state.lastToken;this.options.pedantic&&(n=n.replace(de.tabCharGlobal,"    ").replace(de.spaceLine,""));let o=1/0,a,l=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===Lt.prototype.paragraph;for(;n;){if(n.length<o)o=n.length;else{this.#r(n.charCodeAt(0));break}this.state.lastToken=e.at(-1);let c;if(this.options.extensions?.block?.some(p=>(c=p.call({lexer:this},n,e))?(n=n.substring(c.raw.length),e.push(c),!0):!1))continue;if(c=this.tokenizer.space(n)){n=n.substring(c.raw.length);let p=e.at(-1);c.raw.length===1&&p!==void 0?p.raw+=`
`:e.push(c);continue}if(c=this.tokenizer.code(n)){n=n.substring(c.raw.length);let p=e.at(-1);p?.type==="paragraph"||p?.type==="text"?(p.raw+=(p.raw.endsWith(`
`)?"":`
`)+c.raw,p.text+=`
`+c.text,this.inlineQueue.at(-1).src=p.text):e.push(c);continue}if(c=this.tokenizer.fences(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.heading(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.hr(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.blockquote(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.list(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.html(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.def(n)){n=n.substring(c.raw.length);let p=e.at(-1);p?.type==="paragraph"||p?.type==="text"?(p.raw+=(p.raw.endsWith(`
`)?"":`
`)+c.raw,p.text+=`
`+c.raw,this.inlineQueue.at(-1).src=p.text):(this.tokens.links[c.tag]||(this.tokens.links[c.tag]={href:c.href,title:c.title}),e.push(c));continue}if(c=this.tokenizer.table(n)){n=n.substring(c.raw.length),e.push(c);continue}if(c=this.tokenizer.lheading(n)){n=n.substring(c.raw.length),e.push(c);continue}let x=n;if(this.options.extensions?.startBlock){let p=1/0,h=n.slice(1),A;this.options.extensions.startBlock.forEach(S=>{A=S.call({lexer:this},h),typeof A=="number"&&A>=0&&(p=Math.min(p,A))}),p<1/0&&p>=0&&(x=n.substring(0,p+1))}if(this.state.top&&(c=this.tokenizer.paragraph(x))){let p=e.at(-1);(r||p===a&&l)&&p?.type==="paragraph"?(p.raw+=(p.raw.endsWith(`
`)?"":`
`)+c.raw,p.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=p.text,a=p):(e.push(c),a=c),r=x.length!==n.length,n=n.substring(c.raw.length);continue}if(c=this.tokenizer.text(n)){n=n.substring(c.raw.length);let p=e.at(-1);p?.type==="text"?(p.raw+=(p.raw.endsWith(`
`)?"":`
`)+c.raw,p.text+=`
`+c.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=p.text):e.push(c);continue}if(n){this.#r(n.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=s,e}inline(n,e=[]){return this.inlineQueue.push({src:n,tokens:e}),e}#e(n){if(!n.includes("["))return!1;let e=this.tokenizer.rules.inline.link;for(let r of n.matchAll(this.tokenizer.rules.inline.blockSkip))if(e.test(r[0])&&n.charAt(r.index-1)!=="!")return!0;for(let r of n.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let s=r[0],o=s.lastIndexOf("[");if(!(s.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,Qn(s.slice(o+1,-1),this.options.pedantic)))&&!(o>1&&this.#e(s.slice(1,o-1))))return!0}return!1}inlineTokens(n,e=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=n.includes(")");try{return this.#t(n,e)}finally{this.state.linkParenPossible=r}}#t(n,e){let r=n.includes("*")||n.includes("_")||n.includes("~"),s=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Lt.prototype.emStrong||this.tokenizer.del!==Lt.prototype.del?this.#i(n):n;if(!r)return this.#n(n,s,e);ro(this.tokenizer,s);try{return this.#n(n,s,e)}finally{so(this.tokenizer)}}#n(n,e,r){let s=this.tokenizer.url===Lt.prototype.url&&this.tokenizer.inlineText===Lt.prototype.inlineText&&eo(this.tokenizer.rules.inline),o=n.length,a=s&&n.includes("@")?n.matchAll(s.bare):void 0,l=a?.next().value,c=!1,x="",p=1/0;for(;n;){if(n.length<p)p=n.length;else{this.#r(n.charCodeAt(0));break}c||(x=""),c=!1;let h;if(this.options.extensions?.inline?.some(z=>(h=z.call({lexer:this},n,r))?(n=n.substring(h.raw.length),r.push(h),!0):!1))continue;if(h=this.tokenizer.escape(n)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.tag(n)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.link(n)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.reflink(n,this.tokens.links)){n=n.substring(h.raw.length);let z=r.at(-1);h.type==="text"&&z?.type==="text"?(z.raw+=h.raw,z.text+=h.text):r.push(h);continue}let A=n[0];if(A==="*"||A==="_"){let z=e.length-n.length;if(Us(this.tokenizer,e,A)<=z){let y=1;for(;y<n.length&&n.charCodeAt(y)===A.charCodeAt(0);)y++;let M=n.substring(0,y),B=r.at(-1);B?.type==="text"&&!!B.escaped===this.state.inRawBlock?(B.raw+=M,B.text+=M):r.push({type:"text",raw:M,text:M,escaped:this.state.inRawBlock}),n=n.substring(y),x=A,c=!0;continue}}else if(A==="~"){let z=e.length-n.length;if(Fs(this.tokenizer,e)<=z){let y=1;for(;y<n.length&&n.charCodeAt(y)===126;)y++;let M=n.substring(0,y),B=r.at(-1);B?.type==="text"&&!!B.escaped===this.state.inRawBlock?(B.raw+=M,B.text+=M):r.push({type:"text",raw:M,text:M,escaped:this.state.inRawBlock}),n=n.substring(y),x=A,c=!0;continue}}if(h=this.tokenizer.emStrong(n,e,x)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.codespan(n)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.br(n)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.del(n,e,x)){n=n.substring(h.raw.length),r.push(h);continue}if(h=this.tokenizer.autolink(n)){n=n.substring(h.raw.length),r.push(h);continue}let S=1/0,R=1/0;if(a&&!this.state.inLink){let z=o-n.length;for(;l&&l.index+l[0].length<=z;)l=a.next().value;l&&(S=l.index+l[1].length-z,R=l.index+l[0].length-z)}if(!this.state.inLink&&(!s||S<=0||s.urlStart.test(n))&&(h=this.tokenizer.url(n))){n=n.substring(h.raw.length),r.push(h);continue}let W=n;if(this.options.extensions?.startInline){let z=1/0,y=n.slice(1),M;this.options.extensions.startInline.forEach(B=>{M=B.call({lexer:this},y),typeof M=="number"&&M>=0&&(z=Math.min(z,M))}),z<1/0&&z>=0&&(W=n.substring(0,z+1))}if(S>0&&R<W.length&&(W=W.slice(0,S)),h=s?js(W,s.text,this.state.inRawBlock):this.tokenizer.inlineText(W),h){if(n=n.substring(h.raw.length),h.raw.slice(-1)!=="_"){let y=h.raw,M=y.charCodeAt(y.length-1);x=M>=56320&&M<=57343&&y.length>=2&&y.charCodeAt(y.length-2)>=55296&&y.charCodeAt(y.length-2)<=56319?y.slice(-2):y.slice(-1)}c=!0;let z=r.at(-1);z?.type==="text"?(z.raw+=h.raw,z.text+=h.text):r.push(h);continue}if(n){this.#r(n.charCodeAt(0));break}}return r}#s(n,e){let{blockSkip:r,tag:s,autolink:o}=this.tokenizer.rules.inline,a="",l=0,c,x=e.lastIndexOf(">"),p;for(r.lastIndex=0;c=r.exec(n);){let h=c.index+(c[2]?c[2].length:0),A=c.index+c[0].length;if(n.charAt(h)==="<"){if(c[0]==="<"&&(p??=[e.lastIndexOf("-->"),e.lastIndexOf("?>"),e.lastIndexOf("]]>")]),h>x||p&&c[0]==="<"&&(e.startsWith("<!--",h)&&p[0]<h||e.startsWith("<?",h)&&p[1]<h||e.startsWith("<![CDATA[",h)&&p[2]<h)){r.lastIndex=h+1;continue}let S=e.slice(h),R=s.exec(S)||o.exec(S);if(!R){r.lastIndex=h+1;continue}A=h+R[0].length,r.lastIndex=A}a+=n.slice(l,h)+"["+"a".repeat(A-h-2)+"]",l=A}return a+n.slice(l)}#i(n){let e=n;if(this.tokens.links&&n.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,s=o=>{let a=o.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,Qn(o.slice(a+1,-1),this.options.pedantic)))return o;if(a>1&&o.charAt(0)!=="!"){let l=o.slice(1,a-1);if(this.#e(l))return"["+l.replace(r,s)+"]["+"a".repeat(o.length-a-2)+"]"}return"["+"a".repeat(o.length-2)+"]"};e=e.replace(r,s)}return e=e.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,s,o)=>o?"+".repeat(r.length):s?s+r.slice(s.length,-s.length).replaceAll("`","+")+s:r),e=this.#s(e,n),e=this.options.hooks?.emStrongMask?.call({lexer:this},e)??e,e}#r(n){let e="Infinite loop on byte: "+n;if(this.options.silent)console.error(e);else throw new Error(e)}};function _r(t,n=!1){let e;for(let r=0;r<t.length;r++){let s=t[r],o=s;if(s.type==="codespan"||s.type==="escape"||n&&s.type==="text"){let a=nt(s.text,!0);a!==s.text&&(o={...s,text:a})}else if(s.type==="link"&&s.autolink){let a=nt(s.text,!0),l=s.tokens,c=l&&(l.length===1&&l[0].type==="text"&&l[0].text===s.text?a!==s.text?[{...l[0],text:a}]:l:_r(l,!0));(a!==s.text||c!==l)&&(o=c!==l?{...s,text:a,tokens:c}:{...s,text:a})}else if("tokens"in s&&s.tokens){let a=_r(s.tokens,n);a!==s.tokens&&(o={...s,tokens:a})}o!==s?(e||(e=t.slice(0,r)),e.push(o)):e&&e.push(s)}return e||t}var Jn=class{options;parser;constructor(t){this.options=t||sn}space(t){return""}code({text:t,lang:n,escaped:e}){let r=(n||"").trim().match(de.notSpaceStart)?.[0],s=t?t.replace(de.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+nt(r)+'">'+(e?s:nt(s,!0))+`</code></pre>
`:"<pre><code>"+(e?s:nt(s,!0))+`</code></pre>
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
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${nt(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:n,text:e,tokens:r,autolink:s}){let o=s?nt(e,!0):this.parser.parseInline(r),a=bs(t);if(a===null)return o;t=nt(a,s);let l='<a href="'+t+'"';return n&&(l+=' title="'+nt(n)+'"'),l+=">"+o+"</a>",l}image({href:t,title:n,text:e,tokens:r}){r&&(e=this.parser.parseInline(_r(r),this.parser.textRenderer));let s=bs(t);if(s===null)return nt(e);t=s;let o=`<img src="${nt(t)}" alt="${nt(e)}"`;return n&&(o+=` title="${nt(n)}"`),o+=">",o}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:nt(t.text)}},$r=class{parser;strong({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}em({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}codespan({text:t}){return t}del({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}image({text:t,tokens:n}){return n?this.parser.parseInline(n,this):t}br(){return`
`}checkbox({raw:t}){return t}},Tt=class Ar{options;renderer;textRenderer;constructor(n){this.options=n||sn,this.options.renderer=this.options.renderer||new Jn,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new $r,this.textRenderer.parser=this}static parse(n,e){return new Ar(e).parse(n)}static parseInline(n,e){return new Ar(e).parseInline(n)}parse(n){this.renderer.parser=this;let e="";for(let r=0;r<n.length;r++){let s=n[r],o=this.options.extensions?.renderers;if(o&&Object.hasOwn(o,s.type)&&o[s.type]){let l=s,c=o[l.type].call({parser:this},l);if(c!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(l.type)){e+=c===!1?"":c??"";continue}}let a=s;switch(a.type){case"space":{e+=this.renderer.space(a);break}case"hr":{e+=this.renderer.hr(a);break}case"heading":{e+=this.renderer.heading(a);break}case"code":{e+=this.renderer.code(a);break}case"table":{e+=this.renderer.table(a);break}case"blockquote":{e+=this.renderer.blockquote(a);break}case"list":{e+=this.renderer.list(a);break}case"checkbox":{e+=this.renderer.checkbox(a);break}case"html":{e+=this.renderer.html(a);break}case"def":{e+=this.renderer.def(a);break}case"paragraph":{e+=this.renderer.paragraph(a);break}case"text":{e+=this.renderer.text(a);break}default:{let l='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return e}parseInline(n,e=this.renderer){e.parser=this;let r="";for(let s=0;s<n.length;s++){let o=n[s],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,o.type)&&a[o.type]){let c=a[o.type].call({parser:this},o);if(c!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(o.type)){r+=c===!1?"":c??"";continue}}let l=o;switch(l.type){case"escape":{r+=e.text(l);break}case"html":{r+=e.html(l);break}case"link":{r+=e.link(l);break}case"image":{r+=e.image(l);break}case"checkbox":{r+=e.checkbox(l);break}case"strong":{r+=e.strong(l);break}case"em":{r+=e.em(l);break}case"codespan":{r+=e.codespan(l);break}case"br":{r+=e.br(l);break}case"del":{r+=e.del(l);break}case"text":{r+=e.text(l);break}default:{let c='Token with "'+l.type+'" type was not found.';if(this.options.silent)return console.error(c),"";throw new Error(c)}}}return r}},tn=class{options;block;constructor(t){this.options=t||sn}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?Et.lex:Et.lexInline}provideParser(t=this.block){return t?Tt.parse:Tt.parseInline}},uo=new Set(["options","parser"]),po=new Set(["options","rules","lexer"]),ho=new Set(["options","block"]);function Gt(t,n){if(Array.isArray(n))for(let e=0;e<n.length;e++)t.push(n[e]);else t.push(n)}var fo=class{#e=0;defaults=Er();options=this.setOptions;parse=this.#t(!0);parseInline=this.#t(!1);Parser=Tt;Renderer=Jn;TextRenderer=$r;Lexer=Et;Tokenizer=Lt;Hooks=tn;constructor(...t){this.use(...t)}walkTokens(t,n){return this.walkTokensWithExtensions(t,n,this.defaults.extensions)}walkTokensWithExtensions(t,n,e){let r=[];for(let s of t)switch(Gt(r,n.call(this,s)),s.type){case"table":{let o=s;for(let a of o.header)Gt(r,this.walkTokensWithExtensions(a.tokens,n,e));for(let a of o.rows)for(let l of a)Gt(r,this.walkTokensWithExtensions(l.tokens,n,e));break}case"list":{let o=s;Gt(r,this.walkTokensWithExtensions(o.items,n,e));break}default:{let o=s,a=e?.childTokens&&Object.hasOwn(e.childTokens,o.type)?e.childTokens[o.type]:void 0;a?a.forEach(l=>{if(o[l]){let c=o[l].flat(1/0);Gt(r,this.walkTokensWithExtensions(c,n,e))}}):o.tokens&&Gt(r,this.walkTokensWithExtensions(o.tokens,n,e))}}return r}use(...t){let n=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(e=>{let r={...e};if(r.async=this.defaults.async||r.async||!1,e.extensions&&(e.extensions.forEach(s=>{if(!s.name)throw new Error("extension name required");if("renderer"in s&&s.renderer){let o=s.renderer,a=n.renderers[s.name];a?n.renderers[s.name]=function(...l){let c=o.apply(this,l);return c===!1&&(c=a.apply(this,l)),c}:n.renderers[s.name]=o}if("tokenizer"in s&&s.tokenizer){if(!s.level||s.level!=="block"&&s.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=n[s.level];o?o.unshift(s.tokenizer):n[s.level]=[s.tokenizer],s.start&&(s.level==="block"?n.startBlock?n.startBlock.push(s.start):n.startBlock=[s.start]:s.level==="inline"&&(n.startInline?n.startInline.push(s.start):n.startInline=[s.start]))}"childTokens"in s&&s.childTokens&&(n.childTokens[s.name]=s.childTokens)}),r.extensions=n),e.renderer){let s=this.defaults.renderer||new Jn(this.defaults);for(let o in e.renderer){if(!(o in s)||o in Object.prototype)throw new Error(`renderer '${o}' does not exist`);if(uo.has(o))continue;let a=o,l=e.renderer[a];if(l===void 0)continue;let c=s[a];s[a]=(...x)=>{let p=l.apply(s,x);return p===!1&&(p=c.apply(s,x)),p===!1?"":p??""}}r.renderer=s}if(e.tokenizer){let s=this.defaults.tokenizer||new Lt(this.defaults);for(let o in e.tokenizer){if(!(o in s)||o in Object.prototype)throw new Error(`tokenizer '${o}' does not exist`);if(po.has(o))continue;let a=o,l=e.tokenizer[a];if(l===void 0)continue;let c=s[a];s[a]=(...x)=>{let p=l.apply(s,x);return p===!1&&(p=c.apply(s,x)),p}}r.tokenizer=s}if(e.hooks){let s=this.defaults.hooks||new tn;for(let o in e.hooks){if(!(o in s)||o in Object.prototype)throw new Error(`hook '${o}' does not exist`);if(ho.has(o))continue;let a=o,l=e.hooks[a];if(l===void 0)continue;let c=s[a];if(tn.passThroughHooks.has(o)){let x=tn.passThroughHooksRespectAsync.has(o);s[a]=function(p){let h=(this&&typeof this=="object"?"options"in this&&this.options?this:"lexer"in this?this.lexer?.options?.hooks:void 0:void 0)??s;if(x&&h.options.async)return(async()=>{let S=await l.call(h,p);return c.call(h,S)})();let A=l.call(h,p);return c.call(h,A)}}else s[a]=function(...x){let p=this&&typeof this=="object"&&this.options?this:s;if(p.options.async)return(async()=>{let A=await l.apply(p,x);return A===!1&&(A=await c.apply(p,x)),A})();let h=l.apply(p,x);return h===!1&&(h=c.apply(p,x)),h}}r.hooks=s}if(e.walkTokens){let s=this.defaults.walkTokens,o=e.walkTokens;r.walkTokens=function(a){let l=[];return Gt(l,o.call(this,a)),s&&Gt(l,s.call(this,a)),l}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,n){return Et.lex(t,n??this.defaults)}parser(t,n){return Tt.parse(t,n??this.defaults)}#t(t){return(n,e)=>{let r={...e},s={...this.defaults,...r},o=this.#n(!!s.silent,!!s.async);if(this.defaults.async===!0&&r.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof n>"u"||n===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof n!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(s.hooks&&((s.async||this.#e||s.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(s.hooks)===tn.prototype&&(s.hooks=Object.assign(Object.create(tn.prototype),s.hooks)),s.hooks.options=s,s.hooks.block=t),s.async)return(async()=>{let l=s.hooks?await s.hooks.preprocess(n):n,c=await(s.hooks?await s.hooks.provideLexer(t):t?Et.lex:Et.lexInline)(l,s),x=s.hooks?await s.hooks.processAllTokens(c):c;s.walkTokens&&await Promise.all(this.walkTokensWithExtensions(x,s.walkTokens,s.extensions));let p=await(s.hooks?await s.hooks.provideParser(t):t?Tt.parse:Tt.parseInline)(x,s);return s.hooks?await s.hooks.postprocess(p):p})().catch(o);let a=s.hooks;try{a&&(this.#e++,n=a.preprocess(n));let l=(s.hooks?s.hooks.provideLexer(t):t?Et.lex:Et.lexInline)(n,s);s.hooks&&(l=s.hooks.processAllTokens(l)),s.walkTokens&&this.walkTokensWithExtensions(l,s.walkTokens,s.extensions);let c=(s.hooks?s.hooks.provideParser(t):t?Tt.parse:Tt.parseInline)(l,s);return s.hooks&&(c=s.hooks.postprocess(c)),c}catch(l){return o(l)}finally{a&&this.#e--}}}#n(t,n){return e=>{let r=e instanceof Error?e:new Error(String(e)),s=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(t){let o="<p>An error occurred:</p><pre>"+nt(s,!0)+"</pre>";return n?Promise.resolve(o):o}try{r.message=s}catch{}if(n)return Promise.reject(r);throw r}}},rn=new fo;function we(t,n){return rn.parse(t,n)}function go(t,n){return rn.parseInline(t,n)}we.options=we.setOptions=function(t){return rn.setOptions(t),we.defaults=rn.defaults,_s(we.defaults),we};we.getDefaults=Er;we.defaults=sn;function mo(...t){return rn.use(...t),we.defaults=rn.defaults,_s(we.defaults),we}we.use=mo;we.walkTokens=function(t,n){return rn.walkTokens(t,n)};we.parseInline=go;we.Parser=Tt;we.parser=Tt.parse;we.Renderer=Jn;we.TextRenderer=$r;we.Lexer=Et;we.lexer=Et.lex;we.Tokenizer=Lt;we.Hooks=tn;we.parse=we;var ic=we.options,ac=we.setOptions,oc=we.walkTokens,lc=we.parseInline;var cc=Tt.parse,uc=Et.lex;function bo(t,n){this.v=t,this.k=n}function Hs(t,n){(n==null||n>t.length)&&(n=t.length);for(var e=0,r=Array(n);e<n;e++)r[e]=t[e];return r}function xo(t,n){var e=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(e==null||e===(typeof Symbol<"u"&&[][Symbol.iterator])||e===[]["@@iterator"]))return t;if(e!=null){var r,s,o,a,l=[],c=!0,x=!1;try{if(o=(e=e.call(t)).next,n===0){if(Object(e)!==e)return;c=!1}else for(;!(c=(r=o.call(e)).done)&&(l.push(r.value),l.length!==n);c=!0);}catch(p){x=!0,s=p}finally{try{if(!c&&(a=e.return)!=null&&(a=a.call(e),Object(a)!==a))return}finally{if(x)throw s}}return l}}function wo(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ko(t,n){return xo(t,n)||yo(t,n)||wo()}function yo(t,n){if(t){if(typeof t=="string")return Hs(t,n);var e={}.toString.call(t).slice(8,-1);return e==="Object"&&t.constructor&&(e=t.constructor.name),e==="Map"||e==="Set"?Array.from(t):e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?Hs(t,n):void 0}}function tr(t){var n,e;function r(o,a){try{var l=t[o](a),c=l.value,x=c instanceof bo;Promise.resolve(x?c.v:c).then(function(p){if(x){var h=o==="return"&&c.k?o:"next";if(!c.k||p.done)return r(h,p);p=t[h](p).value}s(!!l.done,p)},function(p){r("throw",p)})}catch(p){s(2,p)}}function s(o,a){o===2?n.reject(a):n.resolve({value:a,done:o}),(n=n.next)?r(n.key,n.arg):e=null}this._invoke=function(o,a){return new Promise(function(l,c){var x={key:o,arg:a,resolve:l,reject:c,next:null};e?e=e.next=x:(n=e=x,r(o,a))})},typeof t.return!="function"&&(this.return=void 0)}tr.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},tr.prototype.next=function(t){return this._invoke("next",t)},tr.prototype.throw=function(t){return this._invoke("throw",t)},tr.prototype.return=function(t){return this._invoke("return",t)};var vo=Object.entries,So=Object.keys,_o=Object.setPrototypeOf,si=Object.getPrototypeOf,ii=Object.getOwnPropertyDescriptor,Ze=Object.freeze,Pe=Object.seal,an=Object.create,ai=Reflect.apply,Ao=Reflect.construct,Ee={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},qe=Ne(Array.prototype.forEach),Eo=Ne(Array.prototype.lastIndexOf),Ws=Ne(Array.prototype.pop),on=Ne(Array.prototype.push),qr=Ne(Array.prototype.slice),To=Ne(Array.prototype.splice),vn=Array.isArray,rr=Zr(Set),sr=Ne(Set.prototype.add),yn=Ne(Set.prototype.has),Ro=Ne(Set.prototype.delete),No=Zr(Map),Gs=Ne(Map.prototype.get),qs=Ne(Map.prototype.set),bt=Ne(String.prototype.toLowerCase),Br=Ne(String.prototype.toString),Mo=Ne(String.prototype.match),kn=Ne(String.prototype.replace),rt=Ne(String.prototype.indexOf),Oo=Ne(String.prototype.trim),Co=Ne(Number.prototype.toString),Io=Ne(Boolean.prototype.toString),Zs=typeof BigInt>"u"?null:Ne(BigInt.prototype.toString),Vs=typeof Symbol>"u"?null:Ne(Symbol.prototype.toString),st=Ne(Object.prototype.hasOwnProperty),In=Ne(Object.prototype.toString),Lo=RegExp.prototype.test,Be=function(n,e){return n instanceof RegExp&&(n.lastIndex=0),ai(Lo,n,[e])},Mt=Zr(TypeError);function Ne(t){return function(n){for(var e=arguments.length,r=new Array(e>1?e-1:0),s=1;s<e;s++)r[s-1]=arguments[s];return ai(t,n,r)}}function Zr(t){return function(){for(var n=arguments.length,e=new Array(n),r=0;r<n;r++)e[r]=arguments[r];return Ao(t,e)}}function pe(t,n){let e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:bt;if(_o(t,null),!vn(n))return t;let r=n.length;for(;r--;){let s=n[r];t[typeof s=="string"?e(s):s]=!0}return t}function Do(t){let n=[];for(let e=0;e<t.length;e++)n[e]=st(t,e)?t[e]:null;return n}function ir(t){let n=an(null);for(let r of vo(t)){var e=ko(r,2);let s=e[0],o=e[1];vn(o)?n[s]=Do(o):o&&typeof o=="object"&&o.constructor===Object?n[s]=ir(o):n[s]=o}return n}function Ln(t){let n=an(null),e=So(t),r=e.length;for(;r--;)n[e[r]]=t[e[r]];return n}function Po(t){switch(typeof t){case"string":return t;case"number":return Co(t);case"boolean":return Io(t);case"bigint":return Zs?Zs(t):"0";case"symbol":return Vs?Vs(t):"Symbol()";case"undefined":return In(t);case"function":case"object":{if(t===null)return In(t);let n=t,e=xt(n,"toString");if(typeof e=="function"){let r=e(n);return typeof r=="string"?r:In(r)}return In(t)}default:return In(t)}}function xt(t,n){for(;t!==null;){let r=ii(t,n);if(r){if(r.get)return Ne(r.get);if(typeof r.value=="function")return Ne(r.value)}t=si(t)}function e(){return null}return e}function zo(t,n){for(;t!==null;){let e=ii(t,n);if(e)return e.get?Ne(e.get):null;t=si(t)}return null}function $o(t){if(!t)return!1;try{return Be(t,""),!0}catch{return!1}}var Xs=Ze(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Ur=Ze(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Fr=Ze(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Bo=Ze(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),jr=Ze(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Uo=Ze(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","none"]),Ys=Ze(["#text"]),Ks=Ze(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Hr=Ze(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Qs=Ze(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),nr=Ze(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Fo=Pe(/{{[\w\W]*|^[\w\W]*}}/g),jo=Pe(/<%[\w\W]*|^[\w\W]*%>/g),Ho=Pe(/\${[\w\W]*/g),Js=Pe(/{{|}}|\${|<%|%>/),Wo=Pe(/[{}%$<]+$/g),Go=Pe(/[^\t\n\f\r ]/),ei=Pe(/\u0000/g),qo=Pe(/^data-[\-\w.\u00B7-\uFFFF]+$/),Zo=Pe(/^aria-[\-\w]+$/),ti=Pe(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Vo=Pe(/^(?:\w+script|data):/i),Xo=Pe(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Yo=Pe(/^html$/i),Ko=Pe(/^[a-z][.\w]*(-[.\w]+)+$/i),Wr=Pe(/<[/\w!]/g),Qo=Pe(/<[/\w]/g),Jo=Pe(/<[/\w]|^-?>|--!?>|<!-$/g),el=Pe(/<\/no(script|embed|frames)/i),ni=Pe(/\/>/i),tl=Pe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),nl=Pe(/^[\r\n\t ]+/);function rl(t){let n=t.getAttributes,e=t.getChildNodes,r=t.getParentNode,s=t.getShadowRoot,o=t.removeChild,a=t.MutationObserver,l=t.readNodeType,c=t.readNodeName,x=t.isDocumentFragment,p=t.stripAttributeNode,h=t.isPatchLinkageAttribute,A=t.transformCase,S=t.isAllowedAttribute,R=t.isSafeForXml,W=t.getRemoved,z=t.createNodeIterator,y=t.sanitizeNode,M=t.runShadowNodeHooks,B=null,F=null,ue=function(){return{visitedNodes:B,returnCounts:F}},Te=function(){B=rr(),F=No()},ie=function(v){B=v.visitedNodes,F=v.returnCounts},ae=function(v,C){let q=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,j=[v];for(;j.length>0;){let _e=j.pop();if(C(_e)===!1)continue;if(q&&l(_e)===Ee.element){let it=s(_e);x(it)&&j.push(it)}let Ae=e(_e);if(Ae)for(let it=Ae.length-1;it>=0;--it)j.push(Ae[it])}},Re=function(v,C){let q=n(v);if(q)for(let j=q.length-1;j>=0;--j){let _e=q[j],Ae=_e&&_e.name;typeof Ae=="string"&&!(C&&S(Ae))&&p(v,_e,Ae)}},Ie=function(v){ae(v,C=>{l(C)===Ee.element&&Re(C,!0)})},Ve=function(v){Ie(v);let C=e(v);C&&qe(qr(C),q=>{try{o(v,q)}catch{}}),l(v)===Ee.element&&Re(v,!1)},ve=function(v){let C=[];return ae(v,q=>{C.push(q)},!0),C},ze=function(v){let C=null;return a&&qe(v,q=>{l(q)===Ee.element&&A(c(q))==="selectedcontent"&&(C=C||new a(()=>{}),C.observe(q,{childList:!0}))}),C},le=function(v){qe(v.takeRecords(),C=>{qe(C.addedNodes,Ie),qe(C.removedNodes,Ie)}),v.disconnect()},Se=function(v,C){let q=rr();qe(ve(v),j=>{l(j)===Ee.element&&sr(q,j)}),qe(C,j=>{l(j)===Ee.element&&!yn(q,j)&&Re(j,!0)})},b=function(v,C){let q=!1;return qe(W(),j=>{j.element&&(q=q||j.element===v,Ie(j.element))}),Se(v,C),q},T=function(v,C){Ve(v),b(v,C)},O=8,L="the tree kept changing during in-place sanitization; refusing to return it",ee=function(v){if(!B)return;sr(B,v);let C=Gs(F,v);if(C!==void 0){if(C>=O)throw Mt(L);qs(F,v,C+1)}},he=function(v){B&&(Ro(B,v),Gs(F,v)===void 0&&qs(F,v,0))},Le=function(v,C,q,j){let _e=z(v),Ae;for(;Ae=_e.nextNode();)!yn(j,Ae)||yn(B,Ae)||(C&&M(Ae),y(Ae,q))};return{saveTracking:ue,startTracking:Te,restoreTracking:ie,markVisited:ee,unmarkVisited:he,neutralizeSubtree:Ie,neutralizePatchLinkage:function(v){R()&&ae(v,C=>{let q=l(C);if(q===Ee.processingInstruction||q===Ee.comment&&Be(Qo,C.data)){let j=C===v?null:r(C);return j&&(on(W(),{element:C}),o(j,C)),!1}if(q===Ee.element){let j=C,_e=A(c(C));try{j.hasAttribute&&j.hasAttribute("patchsrc")&&j.removeAttribute("patchsrc"),j.hasAttribute&&j.hasAttribute("for")&&h("for",_e)&&j.removeAttribute("for")}catch{}}return!0})},collectLiveNodes:ve,observeMirrorTargets:ze,neutralizeMirrorCopies:le,sanitizeUnvisitedNodes:function(v,C){let q=B,j=null,_e=()=>(j||(j=rr(),qe(C,Ae=>{sr(j,Ae)})),j);for(let Ae=0;;Ae++){let it=ve(v),fe=[v],lt=!1;if(qe(it,Qe=>{l(Qe)===Ee.documentFragment?on(fe,Qe):!lt&&!yn(q,Qe)&&(lt=yn(_e(),Qe))}),!lt)return;if(Ae>=O)throw Mt(L);qe(fe,(Qe,Pt)=>{Le(Qe,Pt>0,v,_e())})}},neutralizeDiscarded:b,failClosed:T}}var sl=Ze(pe({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),il=Ze(pe({},["textarea","title"])),al=Ze(pe({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),ol=function(){return typeof window>"u"?null:window},ll=function(n,e){if(typeof n!="object"||typeof n.createPolicy!="function")return null;let r=null,s="data-tt-policy-suffix";e&&e.hasAttribute(s)&&(r=e.getAttribute(s));let o="dompurify"+(r?"#"+r:"");try{return n.createPolicy(o,{createHTML(a){return a},createScriptURL(a){return a}})}catch{return console.warn("TrustedTypes policy "+o+" could not be created."),null}},ri=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},qt=function(n,e,r,s){return st(n,e)&&vn(n[e])?pe(s.base?Ln(s.base):{},n[e],s.transform):r},Gr=function(n,e,r){let s=st(n,e)?n[e]:void 0;return s&&typeof s=="object"?ir(s):r};function oi(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ol(),n=k=>oi(k);if(n.version="3.5.2",n.removed=[],!t||!t.document||t.document.nodeType!==Ee.document||!t.Element)return n.isSupported=!1,n;let e=t.document,r=e,s=t.HTMLTemplateElement,o=t.Node,a=t.Element,l=t.NodeFilter,c=t.DOMParser,x=t.MutationObserver,p=t.trustedTypes,h=a.prototype,A=xt(h,"removeChild"),S=xt(h,"removeAttributeNode"),R=xt(h,"nextSibling"),W=xt(h,"closest"),z=xt(h,"childNodes"),y=xt(h,"parentNode"),M=xt(h,"shadowRoot"),B=xt(h,"attributes"),F=o&&o.prototype?xt(o.prototype,"nodeType"):null,ue=o&&o.prototype?xt(o.prototype,"nodeName"):null,Te=o&&o.prototype?xt(o.prototype,"ownerDocument"):null,ie=function(i){return F?F(i):i.nodeType},ae=function(i){return ue?ue(i):i.nodeName},Re=r.currentScript,Ie=Re&&ue&&bt(ue(Re))==="script"?Re:null,Ve=zo(h,"namespaceURI"),ve=function(i){return Ve?Ve(i):i.namespaceURI},ze=function(i){return ie(i)===Ee.element?B(i):null};if(typeof s=="function"){let k=e.createElement("template");k.content&&k.content.ownerDocument&&(e=k.content.ownerDocument)}let le,Se="",b,T=!1,O=0,L=function(){if(O>0)throw Mt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},ee=function(i,u){L(),O++;try{return le[i](u)}finally{O--}},he=function(i){return ee("createHTML",i)},Le=function(i){return ee("createScriptURL",i)},oe=function(i){return le&&xe?he(i):i},v=function(){return T||(b=ll(p,Ie),T=!0),b},C=e,q=C.implementation,j=C.createNodeIterator,_e=C.createDocumentFragment,Ae=C.getElementsByTagName,it=r.importNode,fe=ri();n.isSupported=!!q&&typeof q.createDocument=="function";let lt=Fo,Qe=jo,Pt=Ho,ct=qo,un=Zo,zt=Vo,Fe=Xo,re=Ko,Vt=ti,Q=null,ge=pe({},[...Xs,...Ur,...Fr,...jr,...Ys]),me=null,ut=pe({},[...Ks,...Hr,...Qs,...nr]),Ye=null,wt=null,_=null,D=null,Y=null,d=!0,m=!0,I=!1,N=!0,K=!1,Z=!0,E=!1,te=!1,ce=null,ke=null,Me=!1,G=!1,be=!1,xe=!1,at=!0,We=!1,kt="user-content-",yt=!0,ht=!1,dt=null,ft=!1,Oe=null,dn=pe({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),vt=null,$t=pe({},["audio","video","img","source","image","track"]),Xt=null,pn=pe({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Yt="http://www.w3.org/1998/Math/MathML",Ot="http://www.w3.org/2000/svg",Xe="http://www.w3.org/1999/xhtml",Je=Xe,Rt=null,gt=pe({},[Yt,Ot,Xe],Br),St=Ze(pe({},["mi","mo","mn","ms","mtext"])),Ke=null,$n=Ze(pe({},["annotation-xml"])),hn=null,Bt=Ze(an(null)),Kt=pe({},["title","style","font","a","script"]),_t=null,Bn=["application/xhtml+xml","text/html"],Un="text/html",Ce=null,Nt=null,et=null,Ut=e.createElement("form"),Qt=function(i){return i instanceof RegExp||i instanceof Function},fn=function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!i||typeof i!="object")&&(i={}),i=ir(i),_t=Bn.indexOf(i.PARSER_MEDIA_TYPE)===-1?Un:i.PARSER_MEDIA_TYPE,Ce=_t==="application/xhtml+xml"?Br:bt,Q=qt(i,"ALLOWED_TAGS",ge,{transform:Ce}),me=qt(i,"ALLOWED_ATTR",ut,{transform:Ce}),Rt=qt(i,"ALLOWED_NAMESPACES",gt,{transform:Br}),Xt=qt(i,"ADD_URI_SAFE_ATTR",pn,{transform:Ce,base:pn}),vt=qt(i,"ADD_DATA_URI_TAGS",$t,{transform:Ce,base:$t}),Oe=qt(i,"FORBID_CONTENTS",dn,{transform:Ce}),wt=qt(i,"FORBID_TAGS",an(null),{transform:Ce}),_=qt(i,"FORBID_ATTR",an(null),{transform:Ce}),ft=st(i,"USE_PROFILES")?i.USE_PROFILES&&typeof i.USE_PROFILES=="object"?ir(i.USE_PROFILES):i.USE_PROFILES:!1,d=i.ALLOW_ARIA_ATTR!==!1,m=i.ALLOW_DATA_ATTR!==!1,I=i.ALLOW_UNKNOWN_PROTOCOLS||!1,N=i.ALLOW_SELF_CLOSE_IN_ATTR!==!1,K=i.SAFE_FOR_TEMPLATES||!1,Z=i.SAFE_FOR_XML!==!1,E=i.WHOLE_DOCUMENT||!1,G=i.RETURN_DOM||!1,be=i.RETURN_DOM_FRAGMENT||!1,xe=i.RETURN_TRUSTED_TYPE||!1,Me=i.FORCE_BODY||!1,at=i.SANITIZE_DOM!==!1,We=i.SANITIZE_NAMED_PROPS||!1,yt=i.KEEP_CONTENT!==!1,ht=i.IN_PLACE||!1,Vt=$o(i.ALLOWED_URI_REGEXP)?i.ALLOWED_URI_REGEXP:ti,Je=typeof i.NAMESPACE=="string"?i.NAMESPACE:Xe,Ke=Gr(i,"MATHML_TEXT_INTEGRATION_POINTS",St),hn=Gr(i,"HTML_INTEGRATION_POINTS",$n);let u=Gr(i,"CUSTOM_ELEMENT_HANDLING",Bt);if(Ye=an(null),st(u,"tagNameCheck")&&Qt(u.tagNameCheck)&&(Ye.tagNameCheck=u.tagNameCheck),st(u,"attributeNameCheck")&&Qt(u.attributeNameCheck)&&(Ye.attributeNameCheck=u.attributeNameCheck),st(u,"allowCustomizedBuiltInElements")&&typeof u.allowCustomizedBuiltInElements=="boolean"&&(Ye.allowCustomizedBuiltInElements=u.allowCustomizedBuiltInElements),Pe(Ye),K&&(m=!1),be&&(G=!0),ft&&((st(i,"ALLOWED_TAGS")||st(i,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Q=pe({},Ys),me=an(null),ft.html===!0&&(pe(Q,Xs),pe(me,Ks)),ft.svg===!0&&(pe(Q,Ur),pe(me,Hr),pe(me,nr)),ft.svgFilters===!0&&(pe(Q,Fr),pe(me,Hr),pe(me,nr)),ft.mathMl===!0&&(pe(Q,jr),pe(me,Qs),pe(me,nr))),D=null,Y=null,st(i,"ADD_TAGS")&&(typeof i.ADD_TAGS=="function"?D=i.ADD_TAGS:vn(i.ADD_TAGS)&&(Q===ge&&(Q=Ln(Q)),pe(Q,i.ADD_TAGS,Ce))),st(i,"ADD_ATTR")&&(typeof i.ADD_ATTR=="function"?Y=i.ADD_ATTR:vn(i.ADD_ATTR)&&(me===ut&&(me=Ln(me)),pe(me,i.ADD_ATTR,Ce))),st(i,"ADD_FORBID_CONTENTS")&&vn(i.ADD_FORBID_CONTENTS)&&(Oe===dn&&(Oe=Ln(Oe)),pe(Oe,i.ADD_FORBID_CONTENTS,Ce)),yt&&(Q["#text"]=!0),E&&pe(Q,["html","head","body"]),Q.table&&(Q.tbody=!0,delete wt.tbody),i.TRUSTED_TYPES_POLICY){if(typeof i.TRUSTED_TYPES_POLICY.createHTML!="function")throw Mt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof i.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Mt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let f=le;le=i.TRUSTED_TYPES_POLICY;try{Se=he("")}catch(w){throw le=f,w}}else i.TRUSTED_TYPES_POLICY===null?(le=void 0,Se=""):(le===void 0&&(le=v()),le&&typeof Se=="string"&&(Se=he("")));Nt=Ze(i)},Fn=pe({},[...Ur,...Fr,...Bo]),jn=pe({},[...jr,...Uo]),hr=function(i,u,f){return u===Xe?i==="svg":u===Yt?i==="svg"&&(f==="annotation-xml"||Ke[f]):!!Fn[i]},fr=function(i,u,f){return u===Xe?i==="math":u===Ot?i==="math"&&hn[f]:!!jn[i]},gr=function(i,u,f){return u===Ot&&!hn[f]||u===Yt&&!Ke[f]?!1:!jn[i]&&(Kt[i]||!Fn[i])},Hn=function(i){let u=ve(i),f=bt(ae(i)),w=y(i),X=Je,ne="template";return w&&ie(w)===Ee.element&&(X=ve(w),ne=bt(ae(w))),Rt[u]?u===Ot?hr(f,X,ne):u===Yt?fr(f,X,ne):u===Xe?gr(f,X,ne):_t==="application/xhtml+xml":!1},At=function(i){on(n.removed,{element:i}),Ge.unmarkVisited(i);let u=i?y(i):null;if(!u)throw Mt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");A(u,i)},Wn=function(i,u,f){try{S(i,u)}catch{try{i.removeAttribute(f)}catch{}}},Ft=function(i,u,f){if(!f)try{f=u.getAttributeNode(i)}catch{f=null}if(on(n.removed,{attribute:f||null,from:u}),f)Wn(u,f,i);else try{u.removeAttribute(i)}catch{}if(i==="is")if(G||be)try{At(u)}catch{}else try{u.setAttribute(i,"")}catch{}},Gn=function(i,u){return Z?i==="patchsrc"?!0:i==="for"&&u!=="label"&&u!=="output":!1},Ge=rl({getAttributes:B,getChildNodes:z,getParentNode:y,getShadowRoot:M,removeChild:A,MutationObserver:x,readNodeType:ie,readNodeName:ae,isDocumentFragment:k=>De(k),stripAttributeNode:Wn,isPatchLinkageAttribute:Gn,transformCase:k=>Ce(k),isAllowedAttribute:k=>!!me[Ce(k)],isSafeForXml:()=>Z,getRemoved:()=>n.removed,createNodeIterator:k=>mt(k),sanitizeNode(k,i){Vn(k,i)},runShadowNodeHooks(k){$e(fe.uponSanitizeShadowNode,k,null)}}),ss=function(i){let u=z(i)[0];u&&bt(ae(u))==="remove"&&At(u)},qn=function(i){let u=null,f=null;if(Me)i="<remove></remove>"+i;else{let ne=Mo(i,nl);f=ne&&ne[0]}_t==="application/xhtml+xml"&&Je===Xe&&(i='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+i+"</body></html>");let w=le?he(i):i;if(Je===Xe)try{u=new c().parseFromString(w,_t)}catch{}if(!u||!u.documentElement){u=q.createDocument(Je,"template",null);try{u.documentElement.innerHTML=w}catch{}}let X=u.body||u.documentElement;return Me&&ss(X),i&&f&&X.insertBefore(e.createTextNode(f),X.childNodes[0]||null),Je===Xe?Ae.call(u,E?"html":"body")[0]:E?u.documentElement:X},mt=function(i){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,f=Te?Te(i):i.ownerDocument;return j.call(f||i,i,(u?0:l.SHOW_ELEMENT)|l.SHOW_COMMENT|l.SHOW_TEXT|l.SHOW_PROCESSING_INSTRUCTION|l.SHOW_CDATA_SECTION,null)},tt=function(i){return i=kn(i,lt," "),i=kn(i,Qe," "),i=kn(i,Pt," "),i},An=function(i){var u;je(i);let f=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,"template");f&&qe(f,w=>{De(w.content)&&An(w.content)})},En="table,tbody,thead,tfoot,tr,colgroup",gn="caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr",mr=pe({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),g=function(i){var u;if(_t==="application/xhtml+xml")return;let f=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,En);!f||f.length===0||qe(f,w=>{qe(qr(z(w)),X=>{let ne=ie(X);if(!(ne===Ee.text?Be(Go,X.data):ne===Ee.element&&!mr[bt(ae(X))]))return;let U=w;for(;U&&bt(ae(U))!=="table";)U=U===i?null:y(U);let se=U&&U!==i?y(U):null;if(se)try{se.insertBefore(X,U)}catch{}})})},H=function(i){var u;if(_t==="application/xhtml+xml")return!1;let f=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,gn);if(!f||f.length===0)return!1;let w=!1;return qe(f,X=>{if(w)return;let ne=y(X),U=ne&&ie(ne)===Ee.element?W(ne,"table,caption,td,th"):null;U&&bt(ae(U))!=="table"&&(w=!0)}),w},P="{}%$<",V="{}%>",J=function(i,u){return rt(i,"{")!==-1&&rt(u,"{")!==-1||rt(i,"}")!==-1&&rt(u,"}")!==-1||rt(i,"$")!==-1&&rt(u,"{")!==-1||rt(i,"<")!==-1&&rt(u,"%")!==-1||rt(i,"%")!==-1&&rt(u,">")!==-1},je=function(i){g(i),i.normalize();let u=mt(i,!0),f=null,w=[],X="",ne="",U=u.nextNode();for(;U;){let se=U.data;if(Be(ei,se)&&(se=kn(se,ei,""),U.data=se),Be(Js,se)&&(se=tt(se),U.data=se),se&&ie(U)===Ee.text){let Ht=se[0],Jt=se.slice(-1);if(rt(P,Jt)!==-1&&(X+=Jt,on(w,U)),rt(V,Ht)!==-1&&(ne+=Ht),f){let pt=f.data,Ct=pt[pt.length-1]+se[0];Be(Js,Ct)&&(f.data=tt(pt+se[0]))}f=U}U=u.nextNode()}J(X,ne)&&H(i)&&qe(w,se=>{se.data=kn(se.data,Wo,"")})},ot=function(i){let u=ue?ue(i):null;return typeof u!="string"||Ce(u)!=="form"?!1:typeof i.nodeName!="string"||typeof i.textContent!="string"||typeof i.removeChild!="function"||i.attributes!==B(i)||typeof i.removeAttribute!="function"||typeof i.removeAttributeNode!="function"||typeof i.getAttributeNode!="function"||typeof i.setAttribute!="function"||typeof i.namespaceURI!="string"||typeof i.insertBefore!="function"||typeof i.hasChildNodes!="function"||i.nodeType!==F(i)||i.childNodes!==z(i)},He=function(i){if(!F||typeof i!="object"||i===null)return null;try{let u=F(i);return typeof u=="number"?u:null}catch{return null}},De=function(i){return He(i)===Ee.documentFragment},Ue=function(i){return He(i)!==null};function $e(k,i,u){k.length!==0&&qe(k,f=>{f.call(n,i,u,Nt)})}let jt=function(i,u){let f=!!al[u],w=!!sl[u];return!f&&!w&&!il[u]||ve(i)!==Xe?!1:f?i.hasChildNodes():Ue(i.firstElementChild)?!0:w&&typeof i.textContent=="string"&&Be(Wr,i.textContent)},zi=function(i,u,f,w){return!!(Z&&f===Ee.element&&!(u==="body"&&y(i)===w)&&i.hasChildNodes()&&!Ue(i.firstElementChild)&&Be(Wr,i.textContent)&&Be(Wr,i.innerHTML)||Z&&f===Ee.element&&jt(i,u)||f===Ee.processingInstruction||Z&&f===Ee.comment&&Be(Jo,i.data))},Zn=function(i,u){if(i instanceof RegExp)return Be(i,u);if(i instanceof Function){for(var f=arguments.length,w=new Array(f>2?f-2:0),X=2;X<f;X++)w[X-2]=arguments[X];return!!i(u,...w)}return!1},$i=function(i,u,f){if(!wt[u]&&os(u)&&Zn(Ye.tagNameCheck,u))return!1;if(yt&&!Oe[u]&&!Oe[bt(u)]){let w=y(i),X=z(i);if(X&&w&&i!==f){let ne=X.length;for(let U=ne-1;U>=0;--U)w.insertBefore(X[U],R(i))}}return At(i),!0},is=function(i,u,f,w){return i.length===0?u:u===f||u===w?Ln(u):u},Tn=function(i,u){return i===u||y(i)!==null?!1:(ht&&Ge.neutralizeSubtree(i),Ge.unmarkVisited(i),!0)},Bi=function(i,u){if(Ge.markVisited(i),$e(fe.beforeSanitizeElements,i,null),Tn(i,u))return!0;if(ot(i))return At(i),!0;let f=Ce(ae(i)),w=ie(i);if(Q=is(fe.uponSanitizeElement,Q,ge,ce),$e(fe.uponSanitizeElement,i,{tagName:f,allowedTags:Q}),Tn(i,u))return!0;if(zi(i,f,w,u))return At(i),!0;if((wt[f]||!Q[f]&&!(D&&D(f)))&&$i(i,f,u))return!0;if(w===Ee.element&&!Hn(i)||(f==="noscript"||f==="noembed"||f==="noframes")&&Be(el,i.innerHTML))return At(i),!0;if(K&&w===Ee.text){let X=i.textContent,ne=tt(X);X!==ne&&(on(n.removed,{element:i.cloneNode()}),i.textContent=ne)}return $e(fe.afterSanitizeElements,i,null),Tn(i,u)},as=function(i,u,f){if(_[u]||Gn(u,i)||at&&(u==="id"||u==="name")&&(f in e||f in Ut))return!1;if(m&&Be(ct,u)||d&&Be(un,u))return!0;if(!(me[u]||Y&&Y(u,i)))return os(i)&&Zn(Ye.tagNameCheck,i)&&Zn(Ye.attributeNameCheck,u,i)||u==="is"&&Ye.allowCustomizedBuiltInElements&&Zn(Ye.tagNameCheck,f);if(Xt[u])return!0;let w=kn(f,Fe,"");return Be(Vt,w)||(u==="src"||u==="xlink:href"||u==="href")&&i!=="script"&&rt(f,"data:")===0&&vt[i]||I&&!Be(zt,w)?!0:!f},Ui=pe({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),os=function(i){return!Ui[bt(i)]&&Be(re,i)},Fi=function(i,u,f,w){if(le&&typeof p=="object"&&typeof p.getAttributeType=="function"&&!f)switch(p.getAttributeType(i,u)){case"TrustedHTML":return he(w);case"TrustedScriptURL":return Le(w)}return w},ji=function(i,u,f,w){try{return f?i.setAttributeNS(f,u,w):i.setAttribute(u,w),ot(i)?(At(i),!1):!0}catch{return Ft(u,i),!1}},ls=function(i,u){return Z&&Be(tl,u)?!0:bt(i)==="attributename"&&rt(u,"href")!==-1},Hi=function(i,u){if($e(fe.beforeSanitizeAttributes,i,null),Tn(i,u))return;let f=ze(i);if(!f||ot(i))return;me=is(fe.uponSanitizeAttribute,me,ut,ke);let w={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:me,forceKeepAttr:void 0},X=f.length,ne=Ce(ae(i));for(;X--;){let U=f[X];if(!U)continue;let se=U.name,Ht=U.namespaceURI,Jt=U.value,pt=Ce(se),Ct=Jt,ye=se==="value"?Ct:Oo(Ct),Wt=!1;if(w.attrName=pt,w.attrValue=ye,w.keepAttr=!0,w.forceKeepAttr=void 0,$e(fe.uponSanitizeAttribute,i,w),ye=w.attrValue,We&&(pt==="id"||pt==="name")&&rt(ye,kt)!==0&&(Ft(se,i,U),ye=kt+ye,Wt=!0),ls(se,ye)){Ft(se,i,U);continue}if(!w.forceKeepAttr){if(!w.keepAttr){Ft(se,i,U);continue}if(!N&&Be(ni,ye)){Ft(se,i,U);continue}if(K&&(ye=tt(ye)),!as(ne,pt,ye)){Ft(se,i,U);continue}ye=Fi(ne,pt,Ht,ye),ye!==Ct&&ji(i,se,Ht,ye)&&Wt&&Ws(n.removed)}}$e(fe.afterSanitizeAttributes,i,null),Tn(i,u)},Vn=function(i,u){Bi(i,u),Hi(i,u),De(i.content)&&br(i.content)},cs=function(i){var u;if(!Q.selectedcontent&&!D)return;let f=(u=i.querySelectorAll)===null||u===void 0?void 0:u.call(i,"selectedcontent");!f||f.length===0||qe(qr(f),w=>{let X=mt(w),ne=X.nextNode();for(;ne=X.nextNode();)Vn(ne,w)})},us=function(i){return dt!==null&&yn(dt,i)},br=function(i){dt&&sr(dt,i);let u=null,f=mt(i);for($e(fe.beforeSanitizeShadowDOM,i,null);u=f.nextNode();)if($e(fe.uponSanitizeShadowNode,u,null),Vn(u,i),ie(u)===Ee.element){let w=M(u);De(w)&&!us(w)&&(xr(w),br(w))}cs(i),K&&je(i),$e(fe.afterSanitizeShadowDOM,i,null)},xr=function(i){let u=[{node:i,shadow:null}];for(;u.length>0;){let f=u.pop();if(f.shadow){us(f.shadow)||br(f.shadow);continue}let w=f.node,X=ie(w)===Ee.element,ne=z(w);if(ne)for(let U=ne.length-1;U>=0;--U)u.push({node:ne[U],shadow:null});if(X){let U=ue?ue(w):null;if(typeof U=="string"&&Ce(U)==="template"){let se=w.content;De(se)&&u.push({node:se,shadow:null})}}if(X){let U=M(w);De(U)&&u.push({node:null,shadow:U},{node:U,shadow:null})}}},Wi=function(i){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},f=null,w=null,X=null,ne=null;if(i||(i=""),typeof i!="string"&&!Ue(i)&&(i=Po(i),typeof i!="string"))throw Mt("dirty is not a string, aborting");if(!n.isSupported)return i;te?(Q=ce,me=ke):fn(u),et=Nt,n.removed=[];let U=ht&&typeof i!="string"&&Ue(i),se=[],Ht=Ge.saveTracking();if(dt=Ue(i)?rr():null,U){Ge.neutralizePatchLinkage(i),se=Ge.collectLiveNodes(i);let ye=ae(i);if(typeof ye=="string"){let Wt=Ce(ye);if(!Q[Wt]||wt[Wt])throw Ge.failClosed(i,se),Mt("root node is forbidden and cannot be sanitized in-place")}if(ot(i))throw Ge.failClosed(i,se),Mt("root node is clobbered and cannot be sanitized in-place");Ge.startTracking()}else if(Ue(i)){f=qn("<!---->");let ye=f.ownerDocument;w=ye.importNode(i,!0);let Wt=w.nodeType===Ee.element&&ve(w)===Xe;Wt&&ye.body&&w.nodeName==="BODY"?(ye.documentElement.replaceChild(w,ye.body),f=w):Wt&&w.nodeName==="HTML"?(ye.replaceChild(w,ye.documentElement),f=w):f.appendChild(w),xr(f)}else{if(!G&&!K&&!E&&i.indexOf("<")===-1)return oe(i);if(f=qn(i),!f)return G?null:xe?Se:""}let Jt=U?i:f,pt=null;try{U&&(pt=Ge.observeMirrorTargets(se),xr(i));let ye=mt(Jt);for(;X=ye.nextNode();)Vn(X,Jt);U?Ge.sanitizeUnvisitedNodes(i,se):cs(f)}catch(ye){throw U&&Ge.failClosed(i,se),ye}finally{pt&&Ge.neutralizeMirrorCopies(pt),Ge.restoreTracking(Ht)}if(U){if(Ge.neutralizeDiscarded(i,se))throw Mt("a node selected for removal could not be safely returned; refusing to sanitize in place");return K&&An(i),i}if(G){if(K&&An(f),be)for(ne=_e.call(f.ownerDocument);f.firstChild;)ne.appendChild(f.firstChild);else ne=f;return(me.shadowroot||me.shadowrootmode)&&(ne=it.call(r,ne,!0)),ne}K&&je(f);let Ct=E?f.outerHTML:f.innerHTML;return E&&Q["!doctype"]&&f.ownerDocument&&f.ownerDocument.doctype&&f.ownerDocument.doctype.name&&Be(Yo,f.ownerDocument.doctype.name)&&(Ct="<!DOCTYPE "+f.ownerDocument.doctype.name+`>
`+Ct),oe(Ct)};return n.sanitize=function(k){let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},u=et,f=Q,w=me,X=n.removed,ne=dt;et=null;try{return Wi(k,i)}finally{et=u,dt=ne,u&&(te||fn(u),Q=f,me=w,n.removed=X)}},n.setConfig=function(){let k=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};fn(k),te=!0,ce=Q,ke=me},n.clearConfig=function(){Nt=null,te=!1,ce=null,ke=null,le=b,Se=""},n.isValidAttribute=function(k,i,u){Nt||fn({});let f=Ce(k),w=Ce(i);return typeof u=="string"&&(ls(i,u)||!N&&Be(ni,u))?!1:as(f,w,u)},n.addHook=function(k,i){typeof i=="function"&&st(fe,k)&&on(fe[k],i)},n.removeHook=function(k,i){if(st(fe,k)){if(i!==void 0){let u=Eo(fe[k],i);return u===-1?void 0:To(fe[k],u,1)[0]}return Ws(fe[k])}},n.removeHooks=function(k){st(fe,k)&&(fe[k]=[])},n.removeAllHooks=function(){fe=ri()},n}var ar=oi();var Ri=Qi(Ti(),1);var ts=Ri.default;var Ni="[A-Za-z$_][0-9A-Za-z$_]*",Ql=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Jl=["true","false","null","undefined","NaN","Infinity"],Mi=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Oi=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Ci=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],ec=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],tc=[].concat(Ci,Mi,Oi);function Ii(t){let n=t.regex,e=(L,{after:ee})=>{let he="</"+L[0].slice(1);return L.input.indexOf(he,ee)!==-1},r=Ni,s={begin:"<>",end:"</>"},o=/<[A-Za-z0-9\\._:-]+\s*\/>/,a={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(L,ee)=>{let he=L[0].length+L.index,Le=L.input[he];if(Le==="<"||Le===","||Le==="["){ee.ignoreMatch();return}Le===">"&&(e(L,{after:he})||ee.ignoreMatch());let oe,v=L.input.substring(he);if(oe=v.match(/^\s*=/)){ee.ignoreMatch();return}if((oe=v.match(/^\s+extends\s+/))&&oe.index===0){ee.ignoreMatch();return}}},l={$pattern:Ni,keyword:Ql,literal:Jl,built_in:tc,"variable.language":ec},c="[0-9](_?[0-9])*",x=`\\.(${c})`,p="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",h={className:"number",variants:[{begin:`(\\b(${p})((${x})|\\.)?|(${x}))[eE][+-]?(${c})\\b`},{begin:`\\b(${p})\\b((${x})\\b|\\.)?|(${x})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},A={className:"subst",begin:"\\$\\{",end:"\\}",keywords:l,contains:[]},S={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,A],subLanguage:"xml"}},R={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,A],subLanguage:"css"}},W={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[t.BACKSLASH_ESCAPE,A],subLanguage:"graphql"}},z={className:"string",begin:"`",end:"`",contains:[t.BACKSLASH_ESCAPE,A]},M={className:"comment",variants:[t.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:r+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),t.C_BLOCK_COMMENT_MODE,t.C_LINE_COMMENT_MODE]},B="("+t.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",F=[t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,S,R,W,z,{match:/\$\d+/},h];A.contains=F.concat({begin:/\{/,end:/\}/,keywords:l,contains:["self",M,{match:/\+\+|--/,skip:!0},{begin:n.concat(B,/(?=\/)/),end:/(?=\S)/,keywords:"return throw case",contains:[M,t.inherit(t.REGEXP_MODE,{endsParent:!0})]}].concat(F)});let ue=[].concat(M,A.contains),Te=ue.concat([{begin:/(\s*)\(/,end:/\)/,keywords:l,contains:["self"].concat(ue)}]),ie={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:l,contains:Te},ae={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,n.concat(r,"(",n.concat(/\./,r),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,r],scope:{1:"keyword",3:"title.class"}}]},Re={relevance:0,match:n.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d[a-z]+|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),scope:"title.class",keywords:{_:[...Mi,...Oi]}},Ie={label:"use_strict",scope:"meta",relevance:10,match:/^[^\S\r\n\u2028\u2029]*['"]use (strict|asm)['"]/},Ve={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[ie],illegal:/%/},ve={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function ze(L){return n.concat("(?!",L.join("|"),")")}let le={match:n.concat(/\b/,ze([...Ci,"super","import","await"].map(L=>`${L}\\s*\\(`)),r,n.lookahead(/\s*\(/)),className:"title.function",relevance:0},Se={begin:n.concat(/\./,n.lookahead(n.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},b={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},ie]},T="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+t.UNDERSCORE_IDENT_RE+")\\s*=>",O={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,n.lookahead(T)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[ie]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:l,exports:{PARAMS_CONTAINS:Te,CLASS_REFERENCE:Re,TEMPLATE_STRING:z},illegal:/#(?![$_A-Za-z])/,contains:[t.SHEBANG({label:"shebang",binary:"node",relevance:5}),Ie,t.APOS_STRING_MODE,t.QUOTE_STRING_MODE,S,R,W,z,M,{match:/\$\d+/},h,Re,{scope:"attr",match:r+n.lookahead(":"),relevance:0},O,{begin:B,keywords:"return throw case",relevance:0,contains:[M,t.REGEXP_MODE,{className:"function",begin:T,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:t.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:l,contains:Te}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:s.begin,end:s.end},{match:o},{begin:a.begin,"on:begin":a.isTrulyOpeningTag,end:a.end}],subLanguage:"xml",contains:[{begin:a.begin,end:a.end,skip:!0,contains:["self"]}]}]},Ve,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+t.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[ie,t.inherit(t.TITLE_MODE,{begin:r,className:"title.function"})]},{match:/\.\.\./,relevance:0},Se,{match:"\\$"+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[ie]},le,ve,ae,b,{match:/\$[(.]/}]}}var zn="dsh.meideng-astr-explorer.navigation.v1";function pr(t,n){return typeof t=="string"&&t!==""&&t.length<=n&&!/[\u0000-\u001f\u007f]/.test(t)?t:void 0}function ns(t){let n=[],e=new Set,r=Array.isArray(t?.expanded)?t.expanded:[];for(let p of r){let h=pr(p,256);if(!(h===void 0||e.has(h))&&(e.add(h),n.push(h),n.length>=500))break}let s=p=>{if(typeof p!="object"||p===null||Array.isArray(p))return null;let h=pr(p.id,256),A=pr(p.name,1024),S=pr(p.path,8192),R=p.type==="task"||p.type==="hook"||p.type==="comment"?p.type:void 0;return h!==void 0&&A!==void 0&&S!==void 0&&R!==void 0?{id:h,name:A,type:R,path:S}:null},o=[],a=new Set,l=Array.isArray(t?.tabs)?t.tabs:t?.selected===void 0?[]:[t.selected];for(let p of l){let h=s(p);if(!(h===null||a.has(h.id))&&(a.add(h.id),o.push(h),o.length>=32))break}let c=null,x=s(t?.selected);return x!==null&&(c=o.find(p=>p.id===x.id)??null,c===null&&o.length<32&&(o.unshift(x),c=o[0])),c===null&&o.length>0&&(c=o[0]),{expanded:n,selected:c,tabs:o}}function rs(t){return typeof t?.getItem=="function"&&typeof t?.setItem=="function"?t:void 0}function Li(t,n){let e=ns(void 0);if(rs(t)===void 0)return e;try{let r=JSON.parse(t.getItem(zn)??"null");if(r?.version!==1&&r?.version!==2||!Array.isArray(r.entries))return e;let s=r.entries.find(o=>Array.isArray(o)&&o[0]===n);return ns(s?.[1])}catch{return e}}function Di(t,n,e){let r=ns(e);if(rs(t)===void 0)return r;try{let s=[];try{let o=JSON.parse(t.getItem(zn)??"null");(o?.version===1||o?.version===2)&&Array.isArray(o.entries)&&(s=o.entries.filter(a=>Array.isArray(a)&&typeof a[0]=="string"&&a[0]!==n))}catch{}for(s.push([n,r]);s.length>64;)s.shift();t.setItem(zn,JSON.stringify({version:2,entries:s}))}catch{}return r}function Pi(t,n){if(rs(t)!==void 0)try{let e=JSON.parse(t.getItem(zn)??"null");if(e?.version!==1&&e?.version!==2||!Array.isArray(e.entries))return;let r=e.entries.filter(s=>!Array.isArray(s)||s[0]!==n);t.setItem(zn,JSON.stringify({version:2,entries:r}))}catch{}}ts.registerLanguage("javascript",Ii);function nc(t){"use strict";let n=t("react"),e=n.createElement,{Fragment:r,useCallback:s,useEffect:o,useMemo:a,useRef:l,useState:c}=n,x="@yixikkjkj/dsh-meideng-astr-explorer",p="astr-explorer",h="astrExplorer",A="/api/astr-explorer",S="",R=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),W=3e4,z=24,y=new Map;function M(){try{return window.localStorage}catch{return}}function B(){return{status:"checking",configured:!1,username:null,source:"missing",canLogout:!1,error:null}}function F(d){let m=y.get(d);if(m!==void 0)return y.delete(d),y.set(d,m),m;if(y.size>=z){let Z=y.keys().next().value;y.delete(Z)}let I=Li(M(),d),N=new Map;for(let Z of I.tabs)N.set(Z.id,{status:Z.id===I.selected?.id?"loading":"idle",data:null,error:null});let K={levels:new Map([[S,{status:"loading",entries:null,error:null}]]),expanded:new Set(I.expanded),selected:I.selected,openTabs:I.tabs,fileStates:N,browsingTree:I.selected===null,authState:B(),levelLoadedAt:new Map,fileLoadedAt:new Map,treeScrollTop:0};return y.set(d,K),K}function ue(d,m){return typeof d=="number"&&m>=d&&m-d<W}let Te={"tab.title":"Meideng Astr","guide.title":"Meideng Astr","guide.description":"只读浏览 meideng-astr 分组和脚本，不占用编辑锁",refresh:"刷新文件树和当前脚本","tree.label":"meideng-astr 脚本目录","tree.loading":"正在读取脚本目录…","tree.failed":"脚本目录读取失败","tabs.label":"已打开的脚本","tabs.close":"关闭 {name}","status.busy":"正在读取…","status.ready":"读取完成","bridge.unavailable":"请确认 Meideng Astr Explorer 插件已在 DSH 中启用，且当前窗口仍与 DSH 连接。","account.checking":"正在检查登录状态…","account.notSignedIn":"未登录","account.signedIn":"已登录","account.open":"打开账号菜单","account.title":"meideng-astr 账号","account.sourceStored":"凭据已保存在 DSH 凭据库","account.sourceMixed":"当前凭据部分来自 DSH 凭据库，部分来自环境配置","account.sourceExternal":"当前凭据由环境变量或 PowerShell 配置提供","account.externalNote":"当前登录不来自 DSH 凭据库，无法在这里退出。","account.logout":"退出登录","account.loggingOut":"正在退出…","account.logoutFailed":"退出失败","login.title":"登录 meideng-astr","login.description":"输入 meideng-astr（LDAP）用户名和密码即可查看脚本。用户名和密码会分别保存到 DSH 凭据库，只在 DSH Host 端使用。","login.username":"用户名","login.password":"密码","login.usernamePlaceholder":"请输入 meideng-astr 用户名","login.passwordPlaceholder":"请输入密码","login.submit":"登录","login.submitting":"正在登录…","login.required":"请输入用户名和密码。","login.footnote":"只读浏览 · 不占用编辑锁 · 密码不会回显或写入日志","node.loading":"正在读取…","node.empty":"空分组","node.retry":"重试","node.refreshFailed":"刷新失败","empty.title":"选择一个脚本开始阅读","empty.description":"展开左侧分组，点击 task、hook 或 comment 脚本。查看操作不会向 astr 申请加锁。","viewer.loading":"正在读取脚本内容…","viewer.failed":"脚本读取失败","viewer.retry":"重新读取","viewer.copy":"复制源码","viewer.copied":"已复制","viewer.copyFailed":"复制失败","viewer.back":"返回文件树","viewer.stale":"刷新失败，仍显示上次读取的内容","viewer.readonly":"只读","viewer.emptyMarkdown":"这个 comment 脚本还没有内容。","viewer.lines":"{count} 行","type.task":"task 任务脚本","type.hook":"hook 脚本","type.comment":"comment 注释","type.group":"分组"},ie={"tab.title":"Meideng Astr","guide.title":"Meideng Astr","guide.description":"Read meideng-astr folders and scripts without taking edit locks",refresh:"Refresh the tree and current script","tree.label":"meideng-astr script folders","tree.loading":"Reading script folders…","tree.failed":"Could not read the script folders","tabs.label":"Open scripts","tabs.close":"Close {name}","status.busy":"Reading…","status.ready":"Reading finished","bridge.unavailable":"Make sure Meideng Astr Explorer is enabled in DSH and this window is still connected.","account.checking":"Checking sign-in…","account.notSignedIn":"Not signed in","account.signedIn":"Signed in","account.open":"Open account menu","account.title":"meideng-astr account","account.sourceStored":"Credentials are saved in the DSH credential store","account.sourceMixed":"Credentials partly come from the DSH store and partly from the environment","account.sourceExternal":"Credentials come from environment variables or PowerShell configuration","account.externalNote":"This sign-in does not come from the DSH credential store, so it cannot be ended here.","account.logout":"Sign out","account.loggingOut":"Signing out…","account.logoutFailed":"Sign-out failed","login.title":"Sign in to meideng-astr","login.description":"Enter your meideng-astr (LDAP) username and password to read scripts. They are saved separately in the DSH credential store and used only on the DSH Host.","login.username":"Username","login.password":"Password","login.usernamePlaceholder":"Enter your meideng-astr username","login.passwordPlaceholder":"Enter your password","login.submit":"Sign in","login.submitting":"Signing in…","login.required":"Enter both your username and password.","login.footnote":"Read-only · no edit locks · password is never echoed or logged","node.loading":"Reading…","node.empty":"Empty folder","node.retry":"Retry","node.refreshFailed":"Refresh failed","empty.title":"Select a script to start reading","empty.description":"Expand a folder on the left and open a task, hook, or comment. Viewing never asks astr for a lock.","viewer.loading":"Reading script content…","viewer.failed":"Could not read the script","viewer.retry":"Read again","viewer.copy":"Copy source","viewer.copied":"Copied","viewer.copyFailed":"Copy failed","viewer.back":"Back to the file tree","viewer.stale":"Refresh failed; still showing the last content read","viewer.readonly":"Read-only","viewer.emptyMarkdown":"This comment script is empty.","viewer.lines":"{count} lines","type.task":"task script","type.hook":"hook script","type.comment":"comment","type.group":"folder"};function ae(d,m,I){let N=d(m);if(I!==void 0)for(let[K,Z]of Object.entries(I))N=N.split(`{${K}}`).join(String(Z));return N}function Re(d){return typeof d!="string"||d===""?1:d.split(`
`).length}function Ie(d){if(d==="")return"";try{return ts.highlight(d,{language:"javascript",ignoreIllegals:!0}).value}catch{return Ve(d)}}function Ve(d){return String(d).split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;").split("'").join("&#39;")}function ve(d,m){if(d.trim()==="")return`<p class="astr-markdown-empty">${Ve(m("viewer.emptyMarkdown"))}</p>`;try{let I=we.parse(d,{async:!1,gfm:!0,breaks:!1});if(typeof I!="string")throw new TypeError("Markdown parser did not return text");return(typeof ar?.sanitize=="function"?ar:ar(window)).sanitize(I,{USE_PROFILES:{html:!0},FORBID_TAGS:["style","form","button","textarea","select","option","iframe","object","embed","svg","math","audio","video","source","track","link","meta","base"],FORBID_ATTR:["style","id","name","autofocus","contenteditable","tabindex","formaction"],ALLOW_DATA_ATTR:!1})}catch{return`<pre>${Ve(d)}</pre>`}}function ze(d){let m=d.target;if(m===null||typeof m?.closest!="function")return;let I=m.closest("a");if(I==null)return;d.preventDefault();let N=I.getAttribute("href")??"";/^(?:https?:|mailto:)/i.test(N.trim())&&window.open(N.trim(),"_blank","noopener,noreferrer")}class le extends Error{constructor(m,I){super(typeof m?.message=="string"&&m.message!==""?m.message:"The Meideng Astr Explorer host bridge is unavailable"),this.name="ExplorerApiError",this.code=typeof m?.code=="string"?m.code:"BRIDGE_UNAVAILABLE",this.hint=typeof m?.hint=="string"?m.hint:void 0,this.status=I}}function Se(d,m){return m?.aborted===!0||d?.name==="AbortError"||d?.code==="ABORTED"}function b(d){return d instanceof le?{code:d.code,message:d.message,...d.hint===void 0?{}:{hint:d.hint}}:{code:"BRIDGE_UNAVAILABLE",message:d instanceof Error?d.message:String(d)}}async function T(d,m,I){let N;try{N=await fetch(`${A}/${d}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},credentials:"same-origin",cache:"no-store",body:JSON.stringify(m),signal:I})}catch(Z){throw Se(Z,I)?Z:new le({code:"BRIDGE_UNAVAILABLE",message:Z instanceof Error?Z.message:String(Z)},0)}let K;try{K=await N.json()}catch(Z){throw Se(Z,I)?Z:new le({code:"BRIDGE_UNAVAILABLE",message:`HTTP ${N.status}`},N.status)}if(!N.ok||K?.ok!==!0)throw new le(K?.error,N.status);return K.value}let O={fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"};function L({size:d=16}){return e("svg",{width:d,height:d,viewBox:"0 0 36 36","aria-hidden":!0,focusable:!1,className:"astr-mark"},e("rect",{x:7,y:12,width:7,height:12,rx:2,fill:"currentColor"}),e("rect",{x:22,y:12,width:7,height:12,rx:2,fill:"currentColor"}),e("path",{d:"M14 18h8m-3-3 3 3-3 3",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"}))}function ee({size:d=36,className:m}){return e("svg",{xmlns:"http://www.w3.org/2000/svg",width:d,height:d,viewBox:"0 0 36 36",className:m,"aria-hidden":!0,focusable:!1},e("path",{d:"M5 11.5A2.5 2.5 0 0 1 7.5 9h5.7c.66 0 1.3.26 1.77.73l1.63 1.77h11.9A2.5 2.5 0 0 1 31 14v3H5v-5.5Z",fill:"#3b8fd4"}),e("rect",{x:5,y:14,width:26,height:15,rx:2.7,fill:"#247bbf"}),e("path",{d:"M13.2 18.2 10.4 21l2.8 2.8M22.8 18.2 25.6 21l-2.8 2.8M19.8 17.2l-3.6 7.6",fill:"none",stroke:"#fbbf5a",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round"}))}function he(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m6 3.5 4.5 4.5L6 12.5",...O,strokeWidth:1.6}))}function Le(){return e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M2 4.4A1.4 1.4 0 0 1 3.4 3h3.1l1.5 1.5h4.6A1.4 1.4 0 0 1 14 5.9v5.7A1.4 1.4 0 0 1 12.6 13H3.4A1.4 1.4 0 0 1 2 11.6V4.4Z",...O,strokeWidth:1.35}))}function oe({type:d}){return d==="hook"?e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-hook"},e("path",{d:"M9.1 1.6 3.4 9h3.8l-.6 5.4L12.6 7H8.5l.6-5.4Z",fill:"currentColor"})):d==="comment"?e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-comment"},e("path",{d:"M3 3.2h10a1.4 1.4 0 0 1 1.4 1.4v5.2a1.4 1.4 0 0 1-1.4 1.4H8.6L5.8 13.7v-2.5H3a1.4 1.4 0 0 1-1.4-1.4V4.6A1.4 1.4 0 0 1 3 3.2Z",...O,strokeWidth:1.35}),e("path",{d:"M4.8 6.5h6.4M4.8 8.7h4.2",...O,strokeWidth:1.25})):e("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1,className:"astr-type-icon astr-type-task"},e("rect",{x:2,y:2.25,width:12,height:11.5,rx:2.25,...O,strokeWidth:1.35}),e("path",{d:"M6.3 6 4.6 8l1.7 2M9.7 6 11.4 8l-1.7 2M8.6 5.4l-1.2 5.2",...O,strokeWidth:1.25}))}function v(){return e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M13.25 8a5.25 5.25 0 1 1-1.54-3.71",...O}),e("path",{d:"M13.3 2.6v3.3H10",...O}))}function C(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m3.8 3.8 8.4 8.4M12.2 3.8l-8.4 8.4",...O,strokeWidth:1.55}))}function q(){return e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m9.6 3.4-4.6 4.6 4.6 4.6",...O,strokeWidth:1.6}))}function j({state:d}){return d==="copied"?e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"m3.1 8.3 3.1 3.1 6.7-7",...O,strokeWidth:1.7})):d==="failed"?e(fe,{size:15}):e("svg",{width:15,height:15,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("rect",{x:5.4,y:5.4,width:8.1,height:8.1,rx:1.5,...O,strokeWidth:1.35}),e("path",{d:"M10.6 5.4V4A1.5 1.5 0 0 0 9.1 2.5H4A1.5 1.5 0 0 0 2.5 4v5.1a1.5 1.5 0 0 0 1.5 1.5h1.4",...O,strokeWidth:1.35}))}function _e(){return e("svg",{width:12,height:12,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("rect",{x:3,y:7,width:10,height:6.8,rx:1.6,...O,strokeWidth:1.35}),e("path",{d:"M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7",...O,strokeWidth:1.35}))}function Ae({size:d=14}){return e("svg",{width:d,height:d,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("circle",{cx:8,cy:5.2,r:2.65,...O,strokeWidth:1.4}),e("path",{d:"M2.9 13.3c.45-2.35 2.45-3.85 5.1-3.85s4.65 1.5 5.1 3.85",...O,strokeWidth:1.4}))}function it(){return e("svg",{width:14,height:14,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M6.4 2.6H3.8A1.3 1.3 0 0 0 2.5 3.9v8.2a1.3 1.3 0 0 0 1.3 1.3h2.6",...O,strokeWidth:1.4}),e("path",{d:"M6.5 8h6.9M10.6 5.2 13.4 8l-2.8 2.8",...O,strokeWidth:1.4}))}function fe({size:d=16}){return e("svg",{width:d,height:d,viewBox:"0 0 16 16","aria-hidden":!0,focusable:!1},e("path",{d:"M8 2.1 14.2 13H1.8L8 2.1Z",...O,strokeWidth:1.4}),e("path",{d:"M8 6.1v3.4",...O,strokeWidth:1.5}),e("circle",{cx:8,cy:11.35,r:.8,fill:"currentColor"}))}function lt(){return e("span",{className:"astr-spinner","aria-hidden":!0})}function Qe(d){let m=d.filter(N=>N.kind==="group"),I=d.filter(N=>N.kind!=="group");return m.sort((N,K)=>R.compare(N.name,K.name)||N.id.localeCompare(K.id)),I.sort((N,K)=>R.compare(N.name,K.name)||N.id.localeCompare(K.id)),[...m,...I]}function Pt(d){let m=Array.isArray(d?.groups)?d.groups.filter(N=>typeof N?.id=="string"&&N.id!=="").map(N=>({id:N.id,name:String(N.name??N.id),type:"group",kind:"group"})):[],I=Array.isArray(d?.scripts)?d.scripts.filter(N=>typeof N?.id=="string"&&N.id!=="").map(N=>({id:N.id,name:String(N.name??N.id),type:N.type==="hook"||N.type==="comment"?N.type:"task",kind:"file"})):[];return[...m,...I]}function ct({onClick:d,t:m}){return e("button",{type:"button",className:"astr-button astr-button-small",onClick:d},m("node.retry"))}function un({error:d,onRetry:m,title:I,retryLabel:N,t:K}){return e("div",{className:"astr-state astr-state-error",role:"alert","data-astr-error":d.code},e("div",{className:"astr-state-art is-error"},e(fe,{size:20})),e("p",{className:"astr-state-title"},I),e("p",{className:"astr-state-message"},d.message),(d.hint!==void 0||d.code==="BRIDGE_UNAVAILABLE")&&e("p",{className:"astr-state-hint"},d.hint??K("bridge.unavailable")),typeof m=="function"&&e("button",{type:"button",className:"astr-button",onClick:m,"data-astr-retry":""},N??K("node.retry")))}function zt({groupId:d,depth:m,levels:I,expanded:N,loadLevel:K,trail:Z,selectedId:E,onToggle:te,onOpen:ce,rememberRow:ke,t:Me}){let G=I.get(d);if(G===void 0||G.status==="loading"&&G.entries===null)return e("p",{className:"astr-note",role:"status","data-astr-level-loading":d},e(lt),e("span",null,Me("node.loading")));let be=G.entries===null?[]:Qe(G.entries);return e(r,null,be.length>0&&e("ul",{className:"astr-level"},be.map(xe=>xe.kind==="group"?e(Fe,{key:`group:${xe.id}`,entry:xe,depth:m,levels:I,expanded:N,loadLevel:K,trail:Z,selectedId:E,onToggle:te,onOpen:ce,rememberRow:ke,t:Me}):e(re,{key:`script:${xe.id}`,entry:xe,depth:m,trail:Z,selectedId:E,onOpen:ce,rememberRow:ke,t:Me}))),G.status==="error"&&e("div",{className:"astr-note is-error",role:"status","data-astr-level-error":d},e(fe,{size:13}),e("span",{className:"astr-note-text"},be.length>0?`${Me("node.refreshFailed")}: ${G.error.message}`:G.error.message),e(ct,{onClick:()=>{K(d)},t:Me})),G.status!=="error"&&G.entries!==null&&be.length===0&&e("p",{className:"astr-note astr-note-empty",role:"status"},Me("node.empty")))}function Fe({entry:d,depth:m,levels:I,expanded:N,loadLevel:K,trail:Z,selectedId:E,onToggle:te,onOpen:ce,rememberRow:ke,t:Me}){let G=N.has(d.id),be=[...Z,d];return e("li",{className:"astr-item"},e("button",{type:"button",className:"astr-row astr-group-row","aria-expanded":G,title:`${d.name} · ${Me("type.group")}`,"data-astr-group":d.id,onClick:()=>{te(d)}},e("span",{className:G?"astr-chevron is-open":"astr-chevron"},e(he)),e("span",{className:"astr-folder-icon"},e(Le)),e("span",{className:"astr-name"},d.name)),G&&e("div",{className:"astr-children"},e(zt,{groupId:d.id,depth:m+1,levels:I,expanded:N,loadLevel:K,trail:be,selectedId:E,onToggle:te,onOpen:ce,rememberRow:ke,t:Me})))}function re({entry:d,trail:m,selectedId:I,onOpen:N,rememberRow:K,t:Z}){let E=I===d.id;return e("li",{className:"astr-item"},e("button",{type:"button",className:E?"astr-row astr-script-row is-current":"astr-row astr-script-row","aria-current":E||void 0,title:`${d.name} · ${Z(`type.${d.type}`)}`,"data-astr-script":d.id,"data-astr-kind":d.type,onClick:te=>{K(te.currentTarget),N(d,m)}},e("span",{className:"astr-script-icon"},e(oe,{type:d.type})),e("span",{className:"astr-name"},d.name)))}function Vt({onSubmit:d,t:m}){let[I,N]=c(""),[K,Z]=c(""),[E,te]=c(!1),[ce,ke]=c(null),Me=l(null);o(()=>{let be=Me.current;be!==null&&typeof be.focus=="function"&&be.focus()},[]);async function G(be){if(be.preventDefault(),E)return;let xe=I.trim();if(xe===""||K===""){ke({code:"INVALID_INPUT",message:m("login.required")});return}let at=K;Z(""),te(!0),ke(null);try{await d({username:xe,password:at})}catch(We){te(!1),ke(b(We))}}return e("div",{className:"astr-auth-pane","data-astr-auth-pane":""},e("form",{className:"astr-login",onSubmit:G,noValidate:!0,"data-astr-login":"","aria-busy":E},e("div",{className:"astr-login-art"},e(L,{size:30})),e("h2",{className:"astr-login-title"},m("login.title")),e("p",{className:"astr-login-description"},m("login.description")),ce!==null&&e("div",{className:"astr-login-error",role:"alert","data-astr-login-error":ce.code},e(fe,{size:15}),e("div",{className:"astr-login-error-copy"},e("span",{className:"astr-login-error-message"},ce.message),ce.hint!==void 0&&e("span",{className:"astr-login-error-hint"},ce.hint))),e("label",{className:"astr-field"},e("span",{className:"astr-field-label"},m("login.username")),e("input",{ref:Me,className:"astr-input",type:"text",name:"username",autoComplete:"username",autoCapitalize:"none",autoCorrect:"off",spellCheck:!1,placeholder:m("login.usernamePlaceholder"),value:I,disabled:E,"data-astr-login-username":"",onChange:be=>{N(be.target.value),ce!==null&&ke(null)}})),e("label",{className:"astr-field"},e("span",{className:"astr-field-label"},m("login.password")),e("input",{className:"astr-input",type:"password",name:"password",autoComplete:"current-password",placeholder:m("login.passwordPlaceholder"),value:K,disabled:E,"data-astr-login-password":"",onChange:be=>{Z(be.target.value),ce!==null&&ke(null)}})),e("button",{type:"submit",className:"astr-login-submit",disabled:E,"data-astr-login-submit":""},E?e(r,null,e(lt),e("span",null,m("login.submitting"))):e("span",null,m("login.submit"))),e("p",{className:"astr-login-footnote"},e(_e),e("span",null,m("login.footnote")))))}function Q({t:d}){return e("div",{className:"astr-state astr-empty","data-astr-empty":""},e("div",{className:"astr-empty-art"},e(L,{size:30})),e("p",{className:"astr-empty-title"},d("empty.title")),e("p",{className:"astr-empty-description"},d("empty.description")))}function ge({t:d}){return e("div",{className:"astr-state",role:"status","data-astr-viewer-loading":""},e(lt),e("p",{className:"astr-state-message"},d("viewer.loading")))}function me({selected:d,fileState:m,onBack:I,onRetry:N,onCopy:K,copied:Z,backRef:E,t:te}){let ce=m.data,ke=ce!==null&&typeof ce.code=="string"?ce.code:"",Me=ce?.type||d?.type||"task",G=Me==="comment",be=a(()=>G?ve(ke,te):Ie(ke),[ke,G,te]);if(d===null)return e(Q,{t:te});let xe=m.error,at=ce?.name||d.name,We=d.path,kt=We.lastIndexOf("/"),yt=kt<=0?"/":We.slice(0,kt),ht=te(Z==="copied"?"viewer.copied":Z==="failed"?"viewer.copyFailed":"viewer.copy"),dt=G?"Markdown":"JavaScript";return e(r,null,e("div",{className:"astr-viewer-head"},e("button",{type:"button",className:"astr-tool astr-back",ref:E,onClick:I,"aria-label":te("viewer.back"),title:te("viewer.back"),"data-astr-back":""},e(q)),e("div",{className:"astr-file-identity",title:We},e("span",{className:"astr-script-icon"},e(oe,{type:Me})),e("span",{className:"astr-file-name","data-astr-file-name":at},at),e("span",{className:`astr-kind-badge is-${Me}`,title:te(`type.${Me}`)},Me),ce!==null&&e("span",{className:"astr-file-meta"},ae(te,"viewer.lines",{count:Re(ce.code)}))),ce!==null&&e("button",{type:"button",className:Z==="copied"?"astr-tool is-success":Z==="failed"?"astr-tool is-error":"astr-tool",title:ht,"aria-label":ht,"data-astr-copy":Z,onClick:K},e(j,{state:Z})),e("span",{className:"astr-sr-only",role:"status","aria-live":"polite"},Z==="copied"?te("viewer.copied"):Z==="failed"?te("viewer.copyFailed"):"")),e("div",{className:"astr-doc-meta"},e("span",{className:"astr-doc-path",title:We},yt),e("span",{className:"astr-doc-facts"},e("span",{className:"astr-doc-language","data-astr-language":G?"markdown":"javascript"},dt),e("span",{className:"astr-doc-readonly"},e(_e),e("span",null,te("viewer.readonly"))))),e("div",{className:"astr-viewer-body","data-astr-viewer":d.id,"data-astr-render":G?"markdown":"javascript"},ce===null&&m.status==="loading"&&e(ge,{t:te}),ce===null&&xe!==null&&e(un,{error:xe,onRetry:N,title:te("viewer.failed"),retryLabel:te("viewer.retry"),t:te}),ce!==null&&e(r,null,xe!==null&&e("div",{className:"astr-stale-banner",role:"status"},e(fe,{size:14}),e("span",{className:"astr-stale-text"},`${te("viewer.stale")}: ${xe.message}`),e("button",{type:"button",className:"astr-link-button",onClick:N},te("viewer.retry"))),G?e("div",{className:"astr-markdown-scroll",tabIndex:0,role:"region","aria-label":`${at} · ${dt} · ${te("viewer.readonly")}`,"data-astr-markdown":""},e("article",{className:"astr-markdown",onClick:ze,dangerouslySetInnerHTML:{__html:be}})):e("div",{className:"astr-code-scroll",tabIndex:0,role:"region","aria-label":`${at} · ${dt} · ${te("viewer.readonly")}`,"data-astr-code":""},e("div",{className:"astr-code-table"},e("pre",{className:"astr-gutter","aria-hidden":!0},ut(ke)),e("pre",{className:"astr-code"},e("code",{dangerouslySetInnerHTML:{__html:be}})))))))}function ut(d){let m=Math.max(1,Re(d)),I=new Array(m);for(let N=0;N<m;N+=1)I[N]=String(N+1);return I.join(`
`)}let Ye=`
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
.astr-doc-tabs {
  display: flex;
  flex: 0 0 auto;
  align-items: stretch;
  gap: 2px;
  min-width: 0;
  height: 36px;
  padding: 4px 6px 0;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  scrollbar-width: thin;
  overscroll-behavior-x: contain;
}
.astr-doc-tab {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  min-width: 76px;
  max-width: 220px;
  height: 31px;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border-radius: var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0 0;
  transition: color 120ms ease, background 120ms ease;
}
@media (hover: hover) {
  .astr-doc-tab:not(.is-active):hover {
    color: var(--dsw-alias-label-primary);
    background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  }
}
.astr-doc-tab.is-active {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 -2px 0 var(--astr-code-accent);
}
.astr-doc-tab-main {
  display: inline-flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 100%;
  padding: 0 3px 0 8px;
  color: inherit;
  font: inherit;
  font-size: 12px;
  line-height: 1;
  text-align: left;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px) 0 0 0;
  cursor: pointer;
}
.astr-doc-tab.is-active .astr-doc-tab-main { font-weight: 500; }
.astr-doc-tab-main:focus-visible, .astr-doc-tab-close:focus-visible {
  outline: 1.5px solid var(--astr-code-accent);
  outline-offset: -1.5px;
}
.astr-doc-tab-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
}
.astr-doc-tab[data-state="loading"] .astr-doc-tab-icon { opacity: 0.55; }
.astr-doc-tab-name {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.astr-doc-tab-close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 25px;
  margin-right: 3px;
  padding: 0;
  color: var(--dsw-alias-label-secondary);
  line-height: 1;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
}
.astr-doc-tab-close:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
}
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
  .astr-chevron, .astr-account-caret, .astr-input, .astr-doc-tab { transition: none; }
}
`;function wt(d){let m=typeof d?.t=="function"?d.t:_,I=typeof d?.useTabInfo=="function"?d.useTabInfo():void 0,N=typeof d?.sessionId=="string"&&d.sessionId!==""?d.sessionId:void 0,K=I?.tab?.id,Z=N!==void 0?`session:${N}`:K!==void 0?`tab:${String(K)}`:"default",E=F(Z),[te,ce]=c(()=>E.levels),[ke,Me]=c(()=>E.expanded),[G,be]=c(()=>E.selected),[xe,at]=c(()=>E.openTabs),[We,kt]=c(()=>E.fileStates),[yt,ht]=c(()=>E.browsingTree),[dt,ft]=c("idle"),[Oe,dn]=c(()=>E.authState),[vt,$t]=c(!1),[Xt,pn]=c(!1),[Yt,Ot]=c(null),Xe=l(new Map),Je=l(new Map),Rt=l(new Map),gt=l(new Map),St=l(null),Ke=l(!1),$n=l(null),hn=l(null),Bt=l(null),Kt=l(0),_t=l(null),Bn=l(null),Un=l(null),Ce=l(null),Nt=l(new Map),et=s(async(g,H)=>{let P=(Xe.current.get(g)??0)+1;Xe.current.set(g,P);let V=Je.current.get(g);V!==void 0&&V.abort();let J=new AbortController;Je.current.set(g,J);let je=()=>{J.abort()};H?.aborted?J.abort():H?.addEventListener("abort",je,{once:!0}),ce(ot=>{let He=new Map(ot),De=He.get(g);return He.set(g,{status:"loading",entries:De?.entries??null,error:null}),He});try{let ot=await T("list",{groupId:g},J.signal);if(J.signal.aborted||Xe.current.get(g)!==P)return;let He=Pt(ot);if(!Ke.current)return;E.levelLoadedAt.set(g,Date.now()),ce(De=>{let Ue=new Map(De);return Ue.set(g,{status:"ready",entries:He,error:null}),Ue})}catch(ot){if(J.signal.aborted||Se(ot,J.signal)||Xe.current.get(g)!==P||!Ke.current)return;E.levelLoadedAt.delete(g),ce(He=>{let De=new Map(He),Ue=De.get(g);return De.set(g,{status:"error",entries:Ue?.entries??null,error:b(ot)}),De})}finally{H?.removeEventListener("abort",je),Je.current.get(g)===J&&Je.current.delete(g)}},[E]),Ut=s(async(g,H)=>{let P=g.id,V=(Rt.current.get(P)??0)+1;Rt.current.set(P,V);let J=gt.current.get(P);J!==void 0&&J.abort();let je=new AbortController;gt.current.set(P,je);let ot=()=>{je.abort()};H?.aborted?je.abort():H?.addEventListener("abort",ot,{once:!0}),kt(He=>{let De=new Map(He),Ue=De.get(P);return De.set(P,{status:"loading",data:Ue?.data??null,error:null}),De}),ft("idle");try{let He=await T("read",{scriptId:P},je.signal);if(je.signal.aborted||Rt.current.get(P)!==V||!Ke.current)return;E.fileLoadedAt.set(P,Date.now());let De=He.name||g.name,Ue=He.type||g.type;kt($e=>{let jt=new Map($e);return jt.set(P,{status:"ready",data:He,error:null}),jt}),at($e=>$e.map(jt=>jt.id===P?{...jt,name:De,type:Ue}:jt)),be($e=>$e===null||$e.id!==P?$e:{...$e,name:De,type:Ue})}catch(He){if(je.signal.aborted||Se(He,je.signal)||Rt.current.get(P)!==V||!Ke.current)return;E.fileLoadedAt.delete(P),kt(De=>{let Ue=new Map(De),$e=Ue.get(P);return Ue.set(P,{status:"error",data:$e?.data??null,error:b(He)}),Ue})}finally{H?.removeEventListener("abort",ot),gt.current.get(P)===je&&gt.current.delete(P)}},[E]),Qt=s(async g=>{let H=Kt.current+1;Kt.current=H;try{let P=await T("auth/status",{},g);if(g?.aborted||Kt.current!==H||!Ke.current)return;dn({status:"ready",configured:P?.configured===!0,username:typeof P?.username=="string"&&P.username!==""?P.username:null,source:typeof P?.source=="string"?P.source:"external",canLogout:P?.canLogout===!0,error:null})}catch(P){if(g?.aborted||Se(P,g)||Kt.current!==H||!Ke.current)return;dn({status:"error",configured:!1,username:null,source:"missing",canLogout:!1,error:b(P)})}},[]);o(()=>{Ke.current=!0;let g=new AbortController,H=Date.now();E.levels.get(S)?.status==="ready"&&ue(E.levelLoadedAt.get(S),H)||et(S,g.signal);for(let V of E.expanded)E.levels.get(V)?.status==="ready"&&ue(E.levelLoadedAt.get(V),H)||et(V,g.signal);for(let V of E.openTabs){let J=E.fileStates.get(V.id);J?.status==="ready"&&J.data!==null&&ue(E.fileLoadedAt.get(V.id),H)||Ut(V,g.signal)}return Qt(g.signal),()=>{Ke.current=!1,Kt.current+=1,g.abort();for(let V of Je.current.values())V.abort();Je.current.clear();for(let V of gt.current.values())V.abort();gt.current.clear(),St.current!==null&&clearTimeout(St.current)}},[et,Ut,Qt,E]),o(()=>{E.levels=te},[te,E]),o(()=>{E.fileStates=We},[We,E]),o(()=>{E.openTabs=xe},[xe,E]),o(()=>{E.browsingTree=yt},[yt,E]),o(()=>{E.authState=Oe},[Oe,E]),o(()=>{E.expanded=ke,E.selected=G,Di(M(),Z,{expanded:[...ke],selected:G,tabs:xe})},[ke,G,xe,Z,E]),o(()=>{if(G===null)return;let g=Nt.current.get(G.id);g!==void 0&&typeof g.scrollIntoView=="function"&&g.scrollIntoView({block:"nearest",inline:"nearest"})},[G,xe.length]),o(()=>{let g=Ce.current;g!==null&&E.treeScrollTop>0&&(g.scrollTop=E.treeScrollTop)},[te,ke,E]),o(()=>{let g=Bt.current;if(g===null)return;Bt.current=null;let H=g==="viewer"?hn.current:$n.current;H!=null&&H.offsetParent!==null&&typeof H.focus=="function"&&H.focus()},[G,yt]),o(()=>{if(!vt)return;let g=setTimeout(()=>{let V=Un.current;V!==null&&typeof V.focus=="function"&&V.focus()},0),H=V=>{_t.current!==null&&!_t.current.contains(V.target)&&$t(!1)},P=V=>{if(V.key!=="Escape")return;V.stopPropagation(),$t(!1);let J=Bn.current;J!==null&&typeof J.focus=="function"&&J.focus()};return document.addEventListener("pointerdown",H),document.addEventListener("keydown",P),()=>{clearTimeout(g),document.removeEventListener("pointerdown",H),document.removeEventListener("keydown",P)}},[vt]),o(()=>{!Oe.configured&&vt&&$t(!1)},[Oe.configured,vt]);function fn(g){$n.current=g}function Fn(g){let H=!ke.has(g.id);Me(P=>{let V=new Set(P);return H?V.add(g.id):V.delete(g.id),V}),H&&et(g.id)}function jn(g,H){let P={id:g.id,name:g.name,type:g.type,path:`/${[...H.map(V=>V.name),g.name].join("/")}`};Bt.current="viewer",ht(!1),at(V=>V.some(J=>J.id===P.id)?V.map(J=>J.id===P.id?P:J):[...V,P]),be(P),Ut(P)}function hr(g){let H=xe.find(J=>J.id===g);if(H===void 0)return;Bt.current=null,ht(!1),be(H);let P=We.get(g);!(P?.status==="ready"&&P.data!==null&&ue(E.fileLoadedAt.get(g),Date.now()))&&P?.status!=="loading"&&Ut(H)}function fr(g){let H=xe.findIndex(J=>J.id===g);if(H<0)return;Rt.current.set(g,(Rt.current.get(g)??0)+1);let P=gt.current.get(g);P!==void 0&&P.abort(),gt.current.delete(g),E.fileLoadedAt.delete(g);let V=xe.filter(J=>J.id!==g);if(at(V),kt(J=>{if(!J.has(g))return J;let je=new Map(J);return je.delete(g),je}),G?.id===g){let J=V[Math.min(H,V.length-1)]??null;be(J),ht(J===null),ft("idle")}}function gr(){Bt.current="tree",ht(!0)}function Hn(){for(let P of Je.current.values())P.abort();Je.current.clear(),Xe.current=new Map;for(let P of gt.current.values())P.abort();gt.current.clear(),Rt.current=new Map,St.current!==null&&(clearTimeout(St.current),St.current=null),Bt.current=null;let g=new Map([[S,{status:"loading",entries:null,error:null}]]),H=new Map;E.levels=g,E.expanded=new Set,E.selected=null,E.openTabs=[],E.fileStates=H,E.browsingTree=!0,E.levelLoadedAt=new Map,E.fileLoadedAt=new Map,E.treeScrollTop=0,Nt.current.clear(),Pi(M(),Z),ce(g),Me(E.expanded),be(null),at([]),kt(H),ht(!0),ft("idle"),$t(!1),pn(!1),Ot(null)}function At(g){dn({status:"ready",configured:g?.configured===!0,username:typeof g?.username=="string"&&g.username!==""?g.username:null,source:typeof g?.source=="string"?g.source:"external",canLogout:g?.canLogout===!0,error:null})}async function Wn(g){let H=await T("auth/login",g);Ke.current&&(At(H),Hn(),et(S))}async function Ft(){if(!Xt){pn(!0),Ot(null);try{let g=await T("auth/logout",{});if(!Ke.current)return;At(g),Hn(),et(S)}catch(g){if(!Ke.current)return;pn(!1),Ot(b(g).message)}}}function Gn(){Qt(),et(S);for(let g of ke)et(g);for(let g of xe)Ut(g)}async function Ge(){let g=G===null?void 0:We.get(G.id)?.data?.code;if(typeof g!="string")return;let H="copied";try{await navigator.clipboard.writeText(g)}catch{H="failed"}ft(H),St.current!==null&&clearTimeout(St.current),St.current=setTimeout(()=>{St.current=null,Ke.current&&ft("idle")},H==="failed"?3500:1600)}let qn=G===null?{status:"idle",data:null,error:null}:We.get(G.id)??{status:"loading",data:null,error:null},mt=[...We.values()].some(g=>g.status==="loading")||[...te.values()].some(g=>g.status==="loading"),tt=te.get(S),An=G!==null&&!yt,En=Oe.status==="ready"&&!Oe.configured||tt?.status==="error"&&tt.error?.code==="AUTH_MISSING"||[...We.values()].some(g=>g.status==="error"&&g.error?.code==="AUTH_MISSING"),gn=Oe.configured?Oe.username??m("account.signedIn"):Oe.status==="checking"?m("account.checking"):m("account.notSignedIn"),mr=Oe.source==="stored"?m("account.sourceStored"):Oe.source==="mixed"?m("account.sourceMixed"):m("account.sourceExternal");return e(r,null,e("style",null,Ye),e("div",{className:"astr-root","data-astr-explorer":"","data-has-selection":An?"true":"false","data-browsing-tree":yt?"true":"false","data-open-tabs":xe.length,"data-astr-busy":mt?"true":"false","data-auth-missing":En?"true":"false"},e("div",{className:"astr-header"},e("div",{className:"astr-header-label"},e(L,{size:16}),e("span",null,m("tab.title"))),e("button",{type:"button",className:mt?"astr-tool astr-refresh is-busy":"astr-tool astr-refresh",title:m(mt?"status.busy":"refresh"),"aria-label":m("refresh"),"aria-busy":mt,"data-astr-refresh":"",onClick:Gn},e("span",{className:mt?"astr-refresh-glyph astr-spinning":"astr-refresh-glyph"},e(v))),e("span",{className:"astr-sr-only",role:"status","aria-live":"polite"},m(mt?"status.busy":"status.ready"))),!En&&xe.length>0&&e("div",{className:"astr-doc-tabs",role:"tablist","aria-label":m("tabs.label"),"data-astr-tabs":""},xe.map(g=>{let H=G?.id===g.id,P=We.get(g.id),V=ae(m,"tabs.close",{name:g.name});return e("div",{key:`tab:${g.id}`,className:H?"astr-doc-tab is-active":"astr-doc-tab","data-astr-doc-tab":g.id,"data-state":P?.status??"idle"},e("button",{type:"button",role:"tab","aria-selected":H,className:"astr-doc-tab-main",title:g.path,ref:J=>{J!==null?Nt.current.set(g.id,J):Nt.current.delete(g.id)},onClick:()=>hr(g.id)},e("span",{className:"astr-doc-tab-icon"},e(oe,{type:g.type})),e("span",{className:"astr-doc-tab-name"},g.name)),e("button",{type:"button",className:"astr-doc-tab-close",title:V,"aria-label":V,"data-astr-doc-close":g.id,onClick:J=>{J.stopPropagation(),fr(g.id)}},e(C)))})),En?e(Vt,{onSubmit:Wn,t:m}):e("div",{className:"astr-body"},e("div",{className:"astr-tree-pane",role:"navigation","aria-label":m("tree.label")},e("div",{className:"astr-tree-scroll",ref:Ce,onScroll:g=>{E.treeScrollTop=g.currentTarget.scrollTop}},tt!==void 0&&tt.status==="error"&&(tt.entries===null||tt.entries.length===0)?e(un,{error:tt.error,onRetry:()=>{Qt(),et(S)},title:m("tree.failed"),t:m}):tt===void 0||tt.status==="loading"&&tt.entries===null?e("p",{className:"astr-note",role:"status"},e(lt),e("span",null,m("tree.loading"))):e("div",{className:"astr-tree"},e(zt,{groupId:S,depth:0,levels:te,expanded:ke,loadLevel:et,trail:[],selectedId:G?.id??null,onToggle:Fn,onOpen:jn,rememberRow:fn,t:m})))),e("section",{className:"astr-viewer","aria-label":m("tab.title")},e(me,{selected:G,fileState:qn,onBack:gr,onRetry:()=>{G!==null&&Ut(G)},onCopy:Ge,copied:dt,backRef:hn,t:m}))),e("div",{className:"astr-footer",ref:_t,"data-astr-footer":""},Oe.configured?e("button",{type:"button",ref:Bn,className:"astr-account-trigger",title:m("account.open"),"aria-haspopup":"dialog","aria-expanded":vt,"aria-controls":vt?"astr-account-popover":void 0,"data-astr-account":"","data-astr-source":Oe.source,onClick:()=>{Ot(null),$t(g=>!g)}},e(Ae),e("span",{className:"astr-account-name","data-astr-username":Oe.username??""},gn),e("span",{className:vt?"astr-account-caret is-open":"astr-account-caret"},e(he))):e("span",{className:"astr-account-anonymous","data-astr-account-state":Oe.status},e(Ae),e("span",{"data-astr-username":""},gn)),vt&&Oe.configured&&e("div",{id:"astr-account-popover",className:"astr-account-popover",role:"dialog","aria-label":m("account.title"),"data-astr-account-popover":""},e("div",{className:"astr-popover-head"},e("span",{className:"astr-popover-avatar"},e(Ae,{size:17})),e("div",{className:"astr-popover-info"},e("div",{className:"astr-popover-name",title:gn},gn),e("div",{className:"astr-popover-source"},mr))),Oe.canLogout?e("div",{className:"astr-popover-actions"},e("button",{type:"button",ref:Un,className:"astr-logout-button",disabled:Xt,"data-astr-logout":"",onClick:Ft},e(Xt?lt:it),e("span",null,m(Xt?"account.loggingOut":"account.logout")))):e("p",{className:"astr-popover-note"},m("account.externalNote")),Yt!==null&&e("p",{className:"astr-popover-error",role:"alert"},`${m("account.logoutFailed")}: ${Yt}`)))))}function _(d){return Te[d]??d}function D(d){let m=typeof d?.t=="function"?d.t:_;return e(r,null,e("span",{className:"astr-title-mark",style:{display:"inline-flex",flex:"none",color:"var(--dsw-alias-brand-primary)"}},e(L,{size:16})),e("span",null,m("tab.title")))}function Y(d){let m=d.locale.bind(h);d.effect(()=>d.locale.register(h,{zh:Te,en:ie}),"astr-explorer: dictionaries"),d.effect(()=>d.sidebarRightTabs.register({id:x,kind:p,priority:"extension",title:()=>m("tab.title"),guide:[{id:"astr",order:30,title:()=>m("guide.title"),description:()=>m("guide.description"),icon:ee}]}),"astr-explorer: tab type"),d.effect(()=>d.slots.inject("sidebar.right.pane.tab",()=>d.slots.register({name:"sidebar.right.pane.tab",key:x,locale:h},wt)),"astr-explorer: tab body"),d.effect(()=>d.slots.inject("sidebar.right.pane.tab.title",()=>d.slots.register({name:"sidebar.right.pane.tab.title",key:x,locale:h},D)),"astr-explorer: tab title")}return{inject:["slots","sidebarRightTabs","locale"],apply:Y}}return Ji(rc);})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
    return __astrExplorerBundle.createPlugin(require);
  },
})
