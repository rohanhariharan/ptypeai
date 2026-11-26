(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[98657,e=>{var t=e.i(43476),r=e.i(71645);let a=["Ambient","House","Techno","Jazz","Lo-Fi","Synthwave","Trance","Funk","Disco","Hip-Hop","Chillwave","Drum & Bass"],o=({items:e=a,defaultSelected:o=3,onChange:l,textColor:i="#a6a6a6",activeColor:n="#ffffff",side:u="left",fontSize:c=3,spacing:s=1.4,curve:f=1,tilt:d=6,blur:m=2,fade:h=.25,minOpacity:p=.05,smoothing:x=200,inset:v=80,loop:g=!1,draggable:y=!0,soundUrl:w="",soundVolume:E=.5,className:b=""})=>{let T=(0,r.useRef)(null),M=(0,r.useRef)([]),_=(0,r.useRef)(o),R=(0,r.useRef)(o),A=(0,r.useRef)(null),S=(0,r.useRef)(0),F=(0,r.useRef)({}),C=(0,r.useRef)(l),k=(0,r.useRef)(o),U=(0,r.useRef)(null),P=(0,r.useRef)(null),G=(0,r.useRef)(!1),I=(0,r.useRef)(null),N=(0,r.useRef)(""),D=(0,r.useRef)(0),[L,O]=(0,r.useState)(o),[j,q]=(0,r.useState)(!1),X=parseFloat(getComputedStyle(document.documentElement).fontSize)||16;C.current=l,F.current={count:e.length,items:e,rowH:Math.max(c*s*X,1),curve:f,tilt:d,blur:m,fade:h,minOpacity:p,side:u,loop:g,smoothing:x,draggable:y,soundUrl:w,soundVolume:E};let B=(0,r.useCallback)(e=>{let t=Math.min((e-S.current)/1e3,.05);S.current=e;let r=F.current,a=1-Math.exp(-t/(Math.max(r.smoothing,1)/1e3)),o=R.current,l=_.current,i=l+(o-l)*a,n=.001>Math.abs(o-i);n&&(i=o),_.current=i;let u=M.current,c=r.count,s="right"===r.side?-1:1,f=r.tilt*Math.PI/180,d=f>5e-4?r.rowH/f:0;for(let e=0;e<c;e++){let t=u[e];if(!t)continue;let a=e-i;r.loop&&c>1&&(a=(a%c+c)%c)>c/2&&(a-=c);let o=Math.abs(a),l=0,n=a*r.rowH,m=0;if(d>0){let e=Math.max(-Math.PI/2,Math.min(Math.PI/2,a*f));n=d*Math.sin(e),l=-s*d*(1-Math.cos(e))*r.curve,m=s*e*180/Math.PI}t.style.transform=`translate(${l.toFixed(2)}px, calc(${n.toFixed(2)}px - 50%)) rotate(${m.toFixed(3)}deg)`,t.style.opacity=String(Math.max(r.minOpacity,1-o*r.fade)),t.style.filter=r.blur>0?`blur(${(o*r.blur).toFixed(2)}px)`:"none",t.style.setProperty("--ow-p",Math.max(0,1-Math.min(o,1)).toFixed(4))}A.current=n?null:requestAnimationFrame(B)},[]),z=(0,r.useCallback)(()=>{null!=A.current&&cancelAnimationFrame(A.current),S.current=performance.now(),A.current=requestAnimationFrame(B)},[B]),$=(0,r.useCallback)(()=>{let{soundUrl:e,soundVolume:t}=F.current;if(!e)return;let r=performance.now();if(r-D.current<70)return;D.current=r,I.current&&N.current===e||(I.current=new Audio(e),I.current.preload="auto",N.current=e);let a=I.current;a.volume=Math.min(Math.max(t,0),1),a.currentTime=0,a.play()?.catch(()=>{})},[]),H=(0,r.useCallback)((e,t)=>{let r=F.current,a=e;r.loop||(a=Math.min(Math.max(a,0),Math.max(r.count-1,0))),t&&(a=Math.round(a)),R.current=a;let o=(Math.round(a)%r.count+r.count)%r.count;o!==k.current&&(k.current=o,O(o),C.current?.(o,r.items[o]),$()),z()},[z,$]);(0,r.useEffect)(()=>{let e=T.current;if(!e)return;let t=e=>{e.preventDefault();let t=F.current,r=Math.max(-1,Math.min(1,(1===e.deltaMode?24*e.deltaY:e.deltaY)/t.rowH));H(R.current+r,!1),U.current&&clearTimeout(U.current),U.current=setTimeout(()=>H(R.current,!0),140)};return e.addEventListener("wheel",t,{passive:!1}),()=>{e.removeEventListener("wheel",t),U.current&&clearTimeout(U.current)}},[H]);let V=(0,r.useCallback)(e=>{F.current.draggable&&(P.current={y:e.clientY,start:R.current,id:e.pointerId},G.current=!1,q(!0))},[]),W=(0,r.useCallback)(e=>{let t=P.current;if(!t)return;let r=e.clientY-t.y;!G.current&&Math.abs(r)>4&&(G.current=!0,T.current?.setPointerCapture(t.id)),G.current&&H(t.start-r/F.current.rowH,!1)},[H]),Y=(0,r.useCallback)(()=>{P.current&&(P.current=null,q(!1),G.current&&H(R.current,!0))},[H]),K=(0,r.useCallback)(e=>{if(G.current)return;let t=F.current,r=R.current,a=e-(r%t.count+t.count)%t.count;t.loop&&t.count>1&&(a>t.count/2?a-=t.count:a<-t.count/2&&(a+=t.count)),H(r+a,!0)},[H]),J=(0,r.useCallback)(e=>{let t=null;"ArrowUp"===e.key||"ArrowLeft"===e.key?t=-1:("ArrowDown"===e.key||"ArrowRight"===e.key)&&(t=1),null!=t&&(e.preventDefault(),H(Math.round(R.current)+t,!0))},[H]);return(0,r.useEffect)(()=>{H(R.current,!1)},[e,c,s,f,d,m,h,p,u,g,x,H]),(0,r.useEffect)(()=>()=>{null!=A.current&&cancelAnimationFrame(A.current),A.current=null,I.current?.pause()},[]),(0,t.jsx)("div",{ref:T,role:"listbox",tabIndex:0,"aria-label":"Option wheel",className:`option-wheel${"right"===u?" option-wheel--right":""}${j?" option-wheel--dragging":""}${b?` ${b}`:""}`,style:{"--ow-text-color":i,"--ow-active-color":n,"--ow-font-size":`${c}rem`,"--ow-inset":`${v}px`},onPointerDown:V,onPointerMove:W,onPointerUp:Y,onPointerCancel:Y,onKeyDown:J,children:e.map((e,r)=>(0,t.jsx)("div",{ref:e=>{M.current[r]=e},role:"option","aria-selected":L===r,className:`option-wheel__item${L===r?" option-wheel__item--selected":""}`,"data-label":e,onClick:()=>K(r),children:e},`${e}-${r}`))})};var l=e.i(19292),i=e.i(37859);function n({className:e}){return(0,t.jsx)("span",{className:e,"aria-hidden":"true",children:(0,t.jsxs)("svg",{className:i.default.svg,viewBox:"0 0 100 120",fill:"none",children:[(0,t.jsx)("path",{className:i.default.shackle,d:"M32 56V40a18 18 0 0 1 36 0v16",strokeWidth:"11",strokeLinecap:"round",strokeLinejoin:"round"}),(0,t.jsxs)("g",{className:i.default.body,children:[(0,t.jsx)("rect",{x:"18",y:"52",width:"64",height:"52",rx:"13",className:i.default.face}),(0,t.jsx)("circle",{cx:"50",cy:"72",r:"6",className:i.default.hole}),(0,t.jsx)("rect",{x:"48",y:"75",width:"4",height:"11",rx:"2",className:i.default.hole})]})]})})}var u=e.i(7270);let c=["your repo","your laptop","your models","your team","your data","you"],s={fontFamily:"Switzer",fontWeight:700,color:"#eef2f8",density:.42,softness:.42,dispersion:.35,angle:38,speed:.22,scale:.98,mouseTilt:.4,dpr:1.5};e.s(["default",0,function(){let[e,a]=(0,r.useState)("for"),[i,f]=(0,r.useState)("light"),[d,m]=(0,r.useState)(!1),[h,p]=(0,r.useState)("shown"),[x,v]=(0,r.useState)(!1),g=(0,r.useRef)(null),y=(0,r.useRef)([]);(0,r.useEffect)(()=>{let e=!0;return Promise.resolve(document.fonts?.ready).then(()=>{requestAnimationFrame(()=>{e&&m(!0)})}),()=>{e=!1}},[]),(0,r.useEffect)(()=>{if("ai"!==e)return void p("shown");if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return void p("gone");p("shown");let t=window.setTimeout(()=>p("fading"),2040),r=window.setTimeout(()=>p("gone"),2460);return()=>{clearTimeout(t),clearTimeout(r)}},[e]),(0,r.useEffect)(()=>{let e=()=>f("dark"===document.documentElement.dataset.theme?"dark":"light");e();let t=new MutationObserver(e);return t.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),()=>t.disconnect()},[]),(0,r.useEffect)(()=>{if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return void a("ai");let e=(e,t)=>{y.current.push(window.setTimeout(t,e))},t=()=>{let e=g.current?.querySelector(".option-wheel");e?.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown",bubbles:!0}))};for(let r=0;r<c.length-1;r++)e(900+1050*r,t);let r=900+(c.length-2)*1050;return e(r+1900,()=>a("leaving")),e(r+1900+500,()=>a("ai")),()=>{y.current.forEach(clearTimeout),y.current=[]}},[]);let w="for"===e||"leaving"===e;return(0,t.jsxs)("div",{className:u.default.seq,"data-stage":e,"data-lock":h,children:[(0,t.jsxs)("span",{className:u.default.line,"aria-hidden":"true",children:[(0,t.jsx)("span",{className:u.default.word,children:"ptype"}),(0,t.jsxs)("span",{className:u.default.suffix,children:[(0,t.jsx)("span",{className:u.default.slot,"data-on":"for"===e||"leaving"===e,children:"for"}),(0,t.jsxs)("span",{className:u.default.slot,"data-on":"ai"===e,children:[(0,t.jsx)("span",{className:u.default.plate,"data-lock":"ai"===e&&"fading"!==h&&"gone"!==h,"aria-hidden":"true"}),"ai"===e&&"gone"!==h?(0,t.jsx)("span",{className:u.default.lock,"data-fade":"fading"===h,children:(0,t.jsx)(n,{})}):null,(0,t.jsx)("span",{className:u.default.ghostText,"aria-hidden":"true",children:"AI"}),(0,t.jsx)("span",{className:u.default.metalLayer,"data-show":"fading"===h||"gone"===h,"aria-hidden":"true",children:(0,t.jsx)(l.default,{...s,text:"AI",backgroundColor:"transparent",lightMode:"dark"===i},d?"ready":"first")})]})]})]}),w?(0,t.jsx)("div",{className:u.default.wheel,ref:g,"aria-hidden":"true","data-leaving":"leaving"===e,"data-landed":x,children:(0,t.jsx)(o,{items:c,defaultSelected:0,loop:!1,draggable:!1,side:"left",fontSize:2.7,spacing:1.55,curve:1,tilt:6,blur:1.3,fade:.55,minOpacity:.16,inset:0,smoothing:9,textColor:"dark"===i?"#8f8b82":"#9a978f",activeColor:"dark"===i?"#f4f1e9":"#14151a",className:u.default.wheelInner,onChange:e=>v(e===c.length-1)})}):null]})}],98657)},62284,e=>{var t=e.i(43476),r=e.i(71645),a=e.i(90919),o=e.i(29596),l=e.i(72898);let i=[["Local by default","Ollama on this machine, or any OpenAI-compatible endpoint you point it at. Your files, the model and the record of what changed stay on your disk."],["Checked, not claimed","Running a check and passing one are recorded separately. Work that nobody verified is marked as such instead of left standing."],["Rewind restores files","Going back forks the conversation and puts every file written since that point back where it was. Not just the transcript."]],n=[o.u,o.v,o.k];e.s(["default",0,function(){let[e,u]=(0,r.useState)("light");(0,r.useEffect)(()=>{let e=()=>u("dark"===document.documentElement.dataset.theme?"dark":"light");e();let t=new MutationObserver(e);return t.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),()=>t.disconnect()},[]);let c="dark"===e;return(0,t.jsx)("div",{className:l.default.cardGrid,children:i.map(([r,i],u)=>{let s=n[u]??o.u;return(0,t.jsx)("div",{className:l.default.cardSlot,children:(0,t.jsx)(a.f,{theme:e,variant:"default",colors:c?["#f4f1e9","#5f88c6"]:["#14151a","#5f88c6"],gap:9,speed:16,pixelSize:2.8,opacity:.55,shape:"square",trigger:"hover",intro:!1,spotlight:.35,glow:.2,radius:20,style:{width:"100%",height:"100%"},children:(0,t.jsxs)("div",{className:l.default.cardBody,children:[(0,t.jsx)(s,{className:l.default.cardIcon}),(0,t.jsxs)("div",{className:l.default.cardText,children:[(0,t.jsx)("h3",{className:l.default.cardTitle,children:r}),(0,t.jsx)("p",{className:l.default.cardCopy,children:i})]})]})})},r)})})}])},91786,e=>{var t=e.i(43476),r=e.i(71645);let a=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],o=" =+xX0S8#@",l='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',i={horizon:0,pinch:1,rise:2,eclipse:3},n={none:0,wave:1,burst:2},u=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,c=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,s=`#version 300 es
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uRamp[8];
uniform int uCount;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec2 uSeed;
uniform vec4 uTrail[24];
uniform float uRadius;
uniform vec4 uClicks[4];
uniform int uClickEffect;
uniform float uIntro;
uniform float uFrame;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${c}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec4 tone(float t) {
  float x = smoothstep(0.3, 1.0, t) * float(uCount - 1);
  int index = int(floor(x));
  return vec4(mix(uRamp[index], uRamp[min(index + 1, uCount - 1)], fract(x)), smoothstep(0.0, 0.38, t));
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + uSeed + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + uSeed.yx + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < 24; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    if (uClickEffect == 1) {
      scramble = max(scramble, exp(-pow((d - c.z * 0.75) / 0.06, 2.0)) * c.w);
    } else if (uClickEffect == 2) {
      float size = 0.08 + 0.22 * (1.0 - exp(-c.z * 5.0));
      scramble = max(scramble, (1.0 - smoothstep(size * 0.6, size, d)) * c.w);
    }
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  vec4 mixed = mix(tone(t.x), tone(t.y), shape.z);
  vec3 color = encode(labToRgb(mixed.rgb));
  float alpha = mixed.a * reveal;
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(color * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`,f=`
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uDepth;
uniform float uGlyphTime;
uniform float uSeedValue;
uniform float uLight;
${c}
float sampleGlyph(float index, vec2 local, vec2 coord, float soft) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  float scale = exp2(soft);
  return textureGrad(uAtlas, atlasUv, dFdx(continuous) * scale, dFdy(continuous) * scale).a;
}

vec4 glyphAt(vec2 px) {
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  vec3 visible = uLight > 0.5 ? field.rgb + (1.0 - field.a) : field.rgb;
  float luma = dot(visible, vec3(0.2126, 0.7152, 0.0722));
  float value = uLight > 0.5 ? clamp((1.0 - luma) * 1.5, 0.0, 1.0) : luma;
  float pick = hash12(cell + uSeedValue * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeedValue);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeedValue), uDepth);
  float coverage = sampleGlyph(index, local, coord, focus * 1.2);
  float alpha = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.5);
  if (uLight < 0.5) {
    vec3 light = field.rgb * 0.55 + vec3(0.03) * field.a;
    return vec4(light * alpha, 0.6 * field.a * alpha);
  }
  vec3 ink = visible * 0.8;
  return vec4(ink * alpha, alpha);
}
`,d=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${f}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,m=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 sum = texture(uSource, vUv) * 0.2270270270;
  sum += texture(uSource, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, vUv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`,h=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${f}
void main() {
  vec4 base = texture(uField, vUv) * uGradient;
  vec4 glyph = glyphAt(gl_FragCoord.xy);
  vec4 halo = texture(uHalo, vUv) * uGlow;
  vec4 color;
  if (uLight < 0.5) {
    color = base + glyph + halo;
  } else {
    color = glyph + base * (1.0 - glyph.a);
    color += halo * 0.6 * (1.0 - color.a);
  }
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  float body = clamp(color.a, 0.0, 1.0);
  color.rgb += grain * (0.25 + body) * 0.5;
  color.a = clamp(color.a, 0.0, 1.0);
  color.rgb = clamp(color.rgb, 0.0, color.a);
  outColor = color;
}`,p=(e,t,r)=>Math.min(r,Math.max(t,e)),x=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,v=(e,t,r)=>{let a=e.createShader(t);return a?(e.shaderSource(a,r),e.compileShader(a),a):null},g=(e,t)=>{let r=v(e,e.VERTEX_SHADER,u),a=v(e,e.FRAGMENT_SHADER,t),o=e.createProgram();return r&&a&&o?(e.attachShader(o,r),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(r),e.deleteShader(a),{program:o,uniforms:{}}):null},y=(e,t)=>{if(!e.getProgramParameter(t.program,e.LINK_STATUS))return!1;let r=e.getProgramParameter(t.program,e.ACTIVE_UNIFORMS);for(let a=0;a<r;a++){let r=e.getActiveUniform(t.program,a);if(!r)continue;let o=r.name.replace(/\[0\]$/,"");t.uniforms[o]=e.getUniformLocation(t.program,o)}return!0},w=(e,t)=>({textures:Array.from({length:t},()=>{let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}),framebuffer:e.createFramebuffer(),width:0,height:0}),E=(e,t,r,a)=>{(t.width!==r||t.height!==a)&&(t.width=r,t.height=a,e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),t.textures.forEach((t,o)=>{e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,r,a,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+o,e.TEXTURE_2D,t,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null))},b=(e,t,r)=>{let a=[...new Set([...t].filter(e=>"\n"!==e&&"\r"!==e))];a.length||a.push(" ");let o=`300 78px ${r}`,l=Math.min(16,a.length),i=Math.ceil(a.length/l),n=document.createElement("canvas");n.width=60*l,n.height=100*i;let u=n.getContext("2d");u&&(u.font=o,u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fff",a.forEach((e,t)=>{let r=Math.floor(t/l);u.fillText(e,t%l*60+30,100*r+50+3)}));let c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,n),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:c,count:a.length,grid:[l,i]}};e.s(["default",0,({colors:e=a,shape:u="horizon",characters:c=o,cellSize:f=18,density:v=.8,glyphOpacity:T=.85,glow:M=.2,depthOfField:_=0,flicker:R=.2,softness:A=.5,scale:S=1,flow:F=.5,speed:C=1,gradientOpacity:k=.9,grain:U=.08,variation:P=0,mouseInteraction:G=!0,scrambleRadius:I=.1,clickEffect:N="wave",intro:D=!0,lightMode:L=!1,fontFamily:O=l,dpr:j,className:q="",style:X,...B})=>{let z=(0,r.useRef)(null),$=(0,r.useRef)(null),H=(0,r.useRef)(null),V=(Array.isArray(e)&&e.length?e:a).slice(0,8),W={colors:V.length>1?V:[V[0],V[0]],shape:i[u]??0,characters:c||o,cellSize:p(f,6,64),density:p(v,0,1),glyphOpacity:p(T,0,1),glow:p(M,0,2),depthOfField:p(_,0,1),flicker:p(R,0,1),softness:p(A,0,1),scale:p(S,.4,2.5),flow:p(F,0,2),speed:Math.max(0,C),gradientOpacity:p(k,0,1),grain:p(U,0,.4),variation:Math.max(0,P),mouseInteraction:G,scrambleRadius:p(I,.02,.4),clickEffect:n[N]??1,intro:D,lightMode:L,fontFamily:O||l,dpr:j},Y=(0,r.useRef)(W);return Y.current=W,(0,r.useEffect)(()=>{let e=z.current,t=$.current,r=t?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e||!t||!r)return;let a=r.getExtension("KHR_parallel_shader_compile"),o=g(r,s),l=g(r,d),i=g(r,m),n=g(r,h);if(!o||!l||!i||!n)return;let u=[o,l,i,n];if(!a&&!u.every(e=>y(r,e)))return void u.forEach(e=>r.deleteProgram(e.program));let c=r.createVertexArray(),f=w(r,2),v=w(r,1),T=w(r,1),M=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),_=new Map,R=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,A={width:1,height:1,ratio:1},S=new Float32Array(24),F=new Float32Array(16),C=[],k=new Float32Array(96),U=[],P={x:0,y:0,inside:!1},G=null,I="",N="",D=0,L=0,O=Y.current.intro&&!R?0:1,j=0,q=0,X=0,B=0,V=!0,W=!1,K=!a,J=()=>!a||u.every(e=>r.getProgramParameter(e.program,a.COMPLETION_STATUS_KHR)),Q=()=>{if(!r.isContextLost()){if(!K&&!J())return void requestAnimationFrame(Q);u.forEach(e=>r.deleteProgram(e.program))}},Z=(e,t,a)=>{if(!G)return;let o=Y.current,l=e.uniforms,i=o.cellSize*A.ratio,n=.6*i;r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,f.textures[0]),r.uniform1i(l.uField,0),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,f.textures[1]),r.uniform1i(l.uAux,1),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,G.texture),r.uniform1i(l.uAtlas,2),r.uniform2f(l.uResolution,t,a),r.uniform2f(l.uCell,n,i),r.uniform2f(l.uOffset,(t-Math.ceil(t/n)*n)/2,(a-Math.ceil(a/i)*i)/2),r.uniform2f(l.uAtlasGrid,G.grid[0],G.grid[1]),r.uniform1f(l.uCount,G.count),r.uniform1f(l.uDensity,o.density),r.uniform1f(l.uOpacity,o.glyphOpacity),r.uniform1f(l.uFlicker,R?0:o.flicker),r.uniform1f(l.uDepth,o.depthOfField),r.uniform1f(l.uGlyphTime,L),r.uniform1f(l.uSeedValue,o.variation),r.uniform1f(l.uLight,+!!o.lightMode)},ee=()=>{let e,a,u,s;if(!K)return;let d=Y.current,m=A.width/A.height;e=Y.current,(a=`${e.fontFamily}|${e.characters}`)===I&&G||(I=a,G&&r.deleteTexture(G.texture),G=b(r,e.characters,e.fontFamily),document.fonts?.load?.(`300 64px ${e.fontFamily}`,e.characters).then(()=>{W||I!==a||(G&&r.deleteTexture(G.texture),G=b(r,e.characters,e.fontFamily),ee())},()=>{})),(s=(u=Y.current).colors.join(","))!==N&&(N=s,u.colors.forEach((e,t)=>S.set((([e,t,r])=>{let a=x(e),o=x(t),l=x(r),i=Math.cbrt(.4122214708*a+.5363325363*o+.0514459929*l),n=Math.cbrt(.2119034982*a+.6806995451*o+.1073969566*l),u=Math.cbrt(.0883024619*a+.2817188376*o+.6299787005*l);return[.2104542553*i+.793617785*n-.0040720468*u,1.9779984951*i-2.428592205*n+.4505937099*u,.0259040371*i+.7827717662*n-.808675766*u]})((e=>{let t=String(e),r=_.get(t);if(r)return r;let a=[0,0,0];if(M){M.clearRect(0,0,1,1),M.fillStyle="#000000",M.fillStyle=t,M.fillRect(0,0,1,1);let[e,r,o]=M.getImageData(0,0,1,1).data;a=[e/255,r/255,o/255]}return _.set(t,a),a})(e)),3*t))),r.bindVertexArray(c),r.disable(r.BLEND),r.bindFramebuffer(r.FRAMEBUFFER,f.framebuffer),r.drawBuffers([r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1]),r.viewport(0,0,f.width,f.height),r.useProgram(o.program);let h=o.uniforms;r.uniform1f(h.uAspect,m),r.uniform1f(h.uTime,D),r.uniform1i(h.uShape,d.shape),r.uniform3fv(h.uRamp,S),r.uniform1i(h.uCount,d.colors.length),r.uniform1f(h.uScale,d.scale),r.uniform1f(h.uSoftness,d.softness),r.uniform1f(h.uFlow,d.flow),r.uniform2f(h.uSeed,3.17*d.variation,1.91*d.variation),r.uniform4fv(h.uTrail,k),r.uniform1f(h.uRadius,d.scrambleRadius),r.uniform4fv(h.uClicks,F),r.uniform1i(h.uClickEffect,d.clickEffect),r.uniform1f(h.uIntro,O),r.uniform1f(h.uFrame,j),r.drawArrays(r.TRIANGLES,0,3);let p=d.glow>.001;p&&(r.bindFramebuffer(r.FRAMEBUFFER,v.framebuffer),r.drawBuffers([r.COLOR_ATTACHMENT0]),r.viewport(0,0,v.width,v.height),r.useProgram(l.program),Z(l,t.width,t.height),r.uniform1f(l.uniforms.uDownscale,t.width/v.width),r.drawArrays(r.TRIANGLES,0,3),r.useProgram(i.program),r.activeTexture(r.TEXTURE0),r.uniform1i(i.uniforms.uSource,0),r.bindFramebuffer(r.FRAMEBUFFER,T.framebuffer),r.bindTexture(r.TEXTURE_2D,v.textures[0]),r.uniform2f(i.uniforms.uStep,1/v.width,0),r.drawArrays(r.TRIANGLES,0,3),r.bindFramebuffer(r.FRAMEBUFFER,v.framebuffer),r.bindTexture(r.TEXTURE_2D,T.textures[0]),r.uniform2f(i.uniforms.uStep,0,1/v.height),r.drawArrays(r.TRIANGLES,0,3)),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,t.width,t.height),r.useProgram(n.program),Z(n,t.width,t.height);let g=n.uniforms;r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,v.textures[0]),r.uniform1i(g.uHalo,3),r.uniform1f(g.uGlow,p?d.glow:0),r.uniform1f(g.uGradient,d.gradientOpacity),r.uniform1f(g.uGrain,d.grain),r.uniform1f(g.uFrame,j),r.drawArrays(r.TRIANGLES,0,3)},et=()=>{let a=Y.current;A.width=Math.max(1,e.clientWidth),A.height=Math.max(1,e.clientHeight),A.ratio=Math.min(a.dpr||window.devicePixelRatio||1,2),t.width=Math.max(1,Math.round(A.width*A.ratio)),t.height=Math.max(1,Math.round(A.height*A.ratio)),E(r,f,Math.max(1,Math.round(t.width/2)),Math.max(1,Math.round(t.height/2)));let o=Math.max(1,Math.round(t.width/4)),l=Math.max(1,Math.round(t.height/4));E(r,v,o,l),E(r,T,o,l),ee(),ea()},er=e=>{if(X=0,W||!V||document.hidden)return;if(!K){if(!r.isContextLost()&&!J()){X=requestAnimationFrame(er);return}if(!u.every(e=>y(r,e)))return void es();K=!0}let t=Y.current,a=B?p((e-B)/1e3,.001,.05):1/60;B=e,R||(D+=a*t.speed*.5,L+=a*Math.max(t.speed,.15)),O<1&&(O=Math.min(1,O+a/2.4)),q+=a,!R&&q>1/24&&(q=0,j=(j+1)%97),(e=>{for(U.forEach(t=>{t.age+=e});U.length&&U[U.length-1].age>.7;)U.pop();for(let e=0;e<24;e++){let t=U[e];if(!t){k[4*e+2]=0;continue}let r=1-t.age/.7;k.set([t.x,t.y,r*r,0],4*e)}for(C.forEach(t=>{t.age+=e});C.length&&C[C.length-1].age>1.2;)C.pop();for(let e=0;e<4;e++){let t=C[e];if(!t){F[4*e+3]=0;continue}let r=t.age/1.2,a=Math.min(1,t.age/.08)*(1-r)*(1-r);F.set([t.x,t.y,t.age,a],4*e)}})(a),ee(),!R||O<1||C.length>0||U.length>0?X=requestAnimationFrame(er):B=0};function ea(){X||W||!V||document.hidden||(X=requestAnimationFrame(er))}let eo=t=>{let r=e.getBoundingClientRect(),a=(t.clientX-r.left)/Math.max(1,r.width),o=1-(t.clientY-r.top)/Math.max(1,r.height),l=r.width/Math.max(1,r.height);P.inside=a>=0&&a<=1&&o>=0&&o<=1,P.x=(a-.5)*l,P.y=o-.5},el=e=>{eo(e);let t=Y.current;if(!P.inside||!t.mouseInteraction||R)return;let r=U[0],a=r?Math.hypot(P.x-r.x,P.y-r.y):1/0;if(!(a<.015)){if(r&&r.age<.1){let e=Math.min(6,Math.floor(a/.03));for(let t=1;t<=e;t++){let a=t/(e+1);U.unshift({x:r.x+(P.x-r.x)*a,y:r.y+(P.y-r.y)*a,age:0})}}U.unshift({x:P.x,y:P.y,age:0}),U.length=Math.min(U.length,24),ea()}},ei=e=>{eo(e);let t=Y.current;P.inside&&t.clickEffect&&!R&&(C.unshift({x:P.x,y:P.y,age:0}),C.length>4&&C.pop(),ea())},en=()=>{B=0,ea()},eu=new ResizeObserver(et);eu.observe(e);let ec=new IntersectionObserver(e=>{(V=e.some(e=>e.isIntersecting))&&(B=0,ea())});ec.observe(e),window.addEventListener("pointermove",el,{passive:!0}),window.addEventListener("pointerdown",ei,{passive:!0}),document.addEventListener("visibilitychange",en),et(),H.current=ea;let es=()=>{W||(W=!0,cancelAnimationFrame(X),H.current=null,eu.disconnect(),ec.disconnect(),window.removeEventListener("pointermove",el),window.removeEventListener("pointerdown",ei),document.removeEventListener("visibilitychange",en),[f,v,T].forEach(e=>{e.textures.forEach(e=>r.deleteTexture(e)),r.deleteFramebuffer(e.framebuffer)}),G&&r.deleteTexture(G.texture),r.deleteVertexArray(c),t.isConnected?Q():(u.forEach(e=>r.deleteProgram(e.program)),r.getExtension("WEBGL_lose_context")?.loseContext()))};return es},[]),(0,r.useEffect)(()=>{H.current?.()}),(0,t.jsx)("div",{ref:z,className:`gradient-ascii-container${q?` ${q}`:""}`,style:X,...B,children:(0,t.jsx)("canvas",{ref:$,className:"gradient-ascii-canvas","aria-hidden":"true"})})}])}],72898,e=>{e.v({band:"txgM7a_band",bandBg:"txgM7a_bandBg",bandInner:"txgM7a_bandInner",body:"txgM7a_body",cardBody:"txgM7a_cardBody",cardCopy:"txgM7a_cardCopy",cardGrid:"txgM7a_cardGrid",cardIcon:"txgM7a_cardIcon",cardSlot:"txgM7a_cardSlot",cardText:"txgM7a_cardText",cardTitle:"txgM7a_cardTitle",cards:"txgM7a_cards",close:"txgM7a_close",closeTitle:"txgM7a_closeTitle",cta:"txgM7a_cta",ghost:"txgM7a_ghost",hero:"txgM7a_hero",lede:"txgM7a_lede",note:"txgM7a_note",page:"txgM7a_page",primary:"txgM7a_primary",pxBreathe:"txgM7a_pxBreathe",pxDraw:"txgM7a_pxDraw",pxNudge:"txgM7a_pxNudge",seq:"txgM7a_seq",srOnly:"txgM7a_srOnly",statement:"txgM7a_statement",step:"txgM7a_step",stepBody:"txgM7a_stepBody",stepList:"txgM7a_stepList",stepNum:"txgM7a_stepNum",stepTitle:"txgM7a_stepTitle",steps:"txgM7a_steps"})},7270,e=>{e.v({ghostText:"lnPb6G_ghostText",line:"lnPb6G_line",lock:"lnPb6G_lock",metalLayer:"lnPb6G_metalLayer",plate:"lnPb6G_plate",seq:"lnPb6G_seq",slot:"lnPb6G_slot",suffix:"lnPb6G_suffix",sweep:"lnPb6G_sweep",wheel:"lnPb6G_wheel",wheelIn:"lnPb6G_wheelIn",wheelInStacked:"lnPb6G_wheelInStacked",wheelInner:"lnPb6G_wheelInner",wheelOut:"lnPb6G_wheelOut",wheelOutStacked:"lnPb6G_wheelOutStacked",word:"lnPb6G_word",wordIn:"lnPb6G_wordIn"})},37859,e=>{e.v({body:"mIfc-a_body",click:"mIfc-a_click",drop:"mIfc-a_drop",face:"mIfc-a_face",hole:"mIfc-a_hole",shackle:"mIfc-a_shackle",svg:"mIfc-a_svg"})}]);