import{t as e}from"./three.module-BmEiAv-S.js";import{a as t,c as n,f as r,i,l as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./plants-97M88YGR.js";import{A as p,Dr as m,F as h,Hn as g,Ln as _,Rn as v,U as y,Yt as b,ar as x,do as S,ea as C,ir as w,j as T,jr as E,no as D,oa as O,ro as k,sn as A,ta as j}from"./three.core-BWZCJZ3q.js";import{b as M}from"./geo-DjjIdkug.js";import{r as N}from"./style-1Cjc6FuW.js";var P=1300,F=640,I=2048,L=`
uniform sampler2D heights; uniform vec2 middle; uniform float halfWide;
float sky(vec3 p, vec3 n, float level) {
  vec2 uv = (p.xy - middle) / (2.0 * halfWide) + 0.5;
  float edge = max(abs(uv.x - 0.5), abs(uv.y - 0.5)) * 2.0;
  if (edge >= 1.0) return 1.0;
  float texel = 2.0 * halfWide / ${I}.0;
  float seen = 0.0; float all = 0.0;
  for (int i = 0; i < DIRECTIONS; i++) {
    float a = (float(i) + 0.35) * 6.2831853 / float(DIRECTIONS);
    vec2 d = vec2(cos(a), sin(a));
    float w = mix(max(dot(n.xy, d), 0.0) * 1.3, 1.0, max(n.z, 0.0));
    if (w <= 0.01) continue;
    float rise = 0.0; float far = 1.3;
    for (int j = 0; j < 7; j++) {
      float h = textureLod(heights, uv + d * far / (2.0 * halfWide), max(level, log2(far * 0.38 / texel))).r;
      rise = max(rise, (h - p.z) / far * (1.0 - far / 95.0));
      far *= 1.85;
    }
    float s = rise / sqrt(1.0 + rise * rise);
    seen += w * mix(1.0 - s, 1.0 - s * s, max(n.z, 0.0));
    all += w;
  }
  return mix(all > 0.0 ? seen / all : 1.0, 1.0, smoothstep(0.85, 1.0, edge));
}`,R=`
#ifdef GROUND
#define tint vec3(0.0)
#else
attribute vec3 color;
#endif
varying vec3 vAt; varying vec3 vOut; varying vec3 vColor; varying float vSky;
uniform float pull;
#ifdef PLANT
${L}
#endif
void main() {
  vec4 at = vec4(position, 1.0); vec3 n = normal;
  #ifdef GROUND
  vColor = vec3(0.0);
  #else
  vColor = color;
  #endif
  #ifdef USE_INSTANCING
  at = instanceMatrix * at; n = normalize(mat3(instanceMatrix) * n);
  #endif
  #ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
  #endif
  vSky = 1.0;
  #ifdef PLANT
  vSky = sky(at.xyz + vec3(n.xy * 2.0, 1.5), normalize(n + vec3(0.0, 0.0, 0.8)), 1.0);
  #endif
  vAt = at.xyz; vOut = n;
  gl_Position = projectionMatrix * at;
  gl_Position.z -= pull * gl_Position.w;
}`,z=`
varying vec3 vAt; varying vec3 vOut; varying vec3 vColor; varying float vSky; uniform float opacity;
#ifndef PLANT
${L}
#endif
void main() {
  vec3 n = normalize(vOut);
  #ifdef PLANT
  float light = 0.74 + 0.32 * max(dot(n, normalize(vec3(-0.5, -0.45, 0.75))), 0.0);
  float seen = vSky;
  #else
  float light = n.z > 0.5 ? 1.0 : 0.875 + 0.075 * dot(n.xy, normalize(vec2(-0.75, -0.55)));
  float seen = sky(vAt + n * 0.7, n, 0.0);
  if (n.z < 0.5) seen *= 0.88 + 0.12 * (1.0 - exp(-vAt.z / 5.0));
  #endif
  vec3 shaded = vColor * light * mix(vec3(0.50, 0.53, 0.60), vec3(1.0), seen);
  gl_FragColor = vec4(shaded * opacity, opacity);
}`,B=`
varying vec3 vAt;
${L}
void main() {
  float dark = 1.0 - sky(vec3(vAt.xy, 0.05), vec3(0.0, 0.0, 1.0), 0.0);
  float a = min(dark * 0.72, 0.6);
  gl_FragColor = vec4(vec3(0.13, 0.16, 0.24) * a, a);
}`,V=e=>{let t=parseInt(e.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function H(e,t,n,r,i,a,o){let[s,c,l]=V(i),u=(t,n,r,i,a,o)=>{e.position.push(t,n,r),e.normal.push(i,a,o),e.color.push(s,c,l)},d=t.map(e=>e.map(([e,t])=>new D(e,t))),f=d.flat();for(let e of O.triangulateShape(d[0],d.slice(1)))for(let t of e)u(f[t].x,f[t].y,r,0,0,1);t.forEach((t,i)=>{let s=(O.area(d[i])>0?1:-1)*(i?-1:1);t.forEach(([i,c],l)=>{let[d,f]=t[(l+1)%t.length],p=Math.hypot(d-i,f-c);if(p<.01)return;let[m,h]=[(f-c)/p*s,-(d-i)/p*s];for(let[e,t,a]of[[i,c,n],[d,f,n],[d,f,r],[i,c,n],[d,f,r],[i,c,r]])u(e,t,a,m,h,0);if(o?.([i,c],[d,f]))return;a===`all`&&(e.edges.push(i,c,r,d,f,r),n>.1&&e.edges.push(i,c,n,d,f,n));let[g,_]=t.at(l-1),v=Math.hypot(i-g,c-_)||1;Math.abs((i-g)*(f-c)-(c-_)*(d-i))/v/p>.38&&e.edges.push(i,c,n,i,c,r)})})}var U=({position:e,normal:t,color:n})=>{let r=new T;return r.setAttribute(`position`,new p(new Float32Array(e),3)),r.setAttribute(`normal`,new p(new Float32Array(t),3)),r.setAttribute(`color`,new p(new Float32Array(n),3)),r},W=()=>({position:[],normal:[],color:[],edges:[]}),G=class{map;content;id=`model`;type=`custom`;renderingMode=`3d`;renderer;scene=new C;camera=new h;above=new m(-640,F,F,-640,1,2e3);target=new S(I,I,{type:b,generateMipmaps:!0,minFilter:g,magFilter:v});shared={heights:{value:this.target.texture},middle:{value:new D},halfWide:{value:F}};origin;stale=!0;dirty=!0;drawnFor=``;centre=[0,0];plants=f();bench=o();lamp=i();material(e){return new j({vertexShader:R,fragmentShader:e.fragmentShader??z,side:2,defines:{DIRECTIONS:12,...e.defines},uniforms:{...this.shared,pull:{value:e.pull??0},opacity:{value:e.opacity??1}},...e.clear?{transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}:{}})}paint={solid:this.material({pull:4e-5}),glass:this.material({pull:4e-5,opacity:.25,clear:!0}),plant:this.material({defines:{PLANT:1,DIRECTIONS:6}}),ground:this.material({defines:{GROUND:1},fragmentShader:B,clear:!0}),height:this.material({fragmentShader:`varying vec3 vAt; void main() { gl_FragColor = vec4(vAt.z, 0.0, 0.0, 1.0); }`}),line:new j({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{near:{value:1},metre:{value:1},color:{value:new y().setStyle(`#8a8a84`,``)}},vertexShader:`uniform float near; uniform float metre; varying float strong; void main() { gl_Position = projectionMatrix * vec4(position, 1.0); strong = smoothstep(0.45, 2.2, metre * near / gl_Position.w); gl_Position.z -= 1.4e-4 * gl_Position.w; }`,fragmentShader:`uniform vec3 color; varying float strong; void main() { float a = 0.75 * strong; gl_FragColor = vec4(color * a, a); }`})};floor=new x(new E(F*2,F*2),this.paint.ground);constructor(e,t){this.map=e,this.content=t;let{lng:n,lat:r}=e.getCenter();this.origin=[n,r],this.scene.matrixWorldAutoUpdate=!1,e.on(`data`,e=>{e.sourceId===`base`&&e.tile&&(this.dirty=!0)}),e.on(`idle`,()=>this.update()),e.on(`style.load`,()=>this.join()),e.on(`styledata`,()=>this.join()),e.once(`remove`,()=>this.close()),this.join()}join(){if(!this.map.style||this.map.getLayer(this.id)||!this.map.getLayer(`volumes`))return;let e=this.map.getStyle().layers;this.map.addLayer(this,e.slice(e.findIndex(e=>e.id===`volumes`)).find(e=>e.type===`symbol`)?.id)}set(e){this.content=e,this.dirty=!0,this.update()}onAdd(t,n){this.renderer??=new e({canvas:t.getCanvas(),context:n,antialias:!0}),this.renderer.autoClear=!1,this.renderer.info.autoReset=!1}to=e=>{let[t,n]=M(this.origin),r=Math.cos(this.origin[1]*Math.PI/180),[i,a]=M(e);return[(i-t)*r,(a-n)*r]};update(){let{map:e,content:i}=this,{lng:o,lat:f}=e.getCenter(),m=this.to([o,f]),h=Math.hypot(m[0]-this.centre[0],m[1]-this.centre[1])>260;if(!e.getLayer(`volumes`)||!this.dirty&&!h)return!1;this.dirty=!1;let g=(e,t=P)=>Math.hypot(e[0]-m[0],e[1]-m[1])<t,v=e.getLayer(`buildings-up`)&&e.getZoom()>=13.4?e.querySourceFeatures(`base`,{sourceLayer:`building`,filter:e.getFilter(`buildings-up`)??void 0}):[],b=i.parkTrees?e.querySourceFeatures(`base`,{sourceLayer:`trees`}):[],S=JSON.stringify([i.volumes,i.tints,i.trees,i.parks,i.byOrigin,i.chosen,i.selected,v.length,b.length,v[0]?.properties.lng,v.at(-1)?.properties.lng,h&&m]);if(S===this.drawnFor)return!1;this.drawnFor=S,this.centre=m,this.clear();let C=N(i),[E,k]=[W(),W()],j=e=>e.cut===!1?void 0:(e,t)=>Math.abs(e[0]-t[0])<.02||Math.abs(e[1]-t[1])<.02,M=new Set;for(let{properties:e,geometry:t}of v){if(!g(this.to([Number(e.lng),Number(e.lat)])))continue;let n=t.type===`Polygon`?[t.coordinates]:t.type===`MultiPolygon`?t.coordinates:[],[r,i]=[Number(e.render_min_height??0),Math.max(3.5,Number(e.render_height??6))];for(let t of n){let n=`${t[0][0]}/${t[0].length}/${r}/${i}`;M.has(n)||(M.add(n),H(E,t.map(e=>e.slice(0,-1).map(this.to)),r,i,C(e,t[0]),`all`,j(e)))}}for(let{shape:e,base:t=0,height:n,color:r,ghost:a}of i.volumes??[])for(let i of e.coordinates)H(a?k:E,i.map(e=>e.slice(0,-1).map(this.to)),t,n,r,n-t<.5?`upright`:`all`);let F=[...b.flatMap(e=>e.geometry.type===`Point`?[c(this.to(e.geometry.coordinates))]:[]).filter(e=>g(e.at)).sort((e,t)=>e.tone-t.tone).slice(0,5e3),...(i.trees??[]).map(e=>{let t=this.to(e);return{...c(t),kind:`broad`}})],I=[],L=[],R=(e,t,n)=>{let r=V(n);for(let[n,i]of e)E.position.push(n,i,t),E.normal.push(0,0,1),E.color.push(...r)},z=(i.cleared??[]).slice(i.parksFrom??0).flatMap(e=>e.coordinates.map(e=>e[0].slice(0,-1).map(this.to)));for(let{ring:e,seed:n,trees:a}of i.parks??[]){let i=r({ring:e.map(this.to),seed:n,trees:a},z),o=i.grass.map(([e,t])=>new D(e,t));R(O.triangulateShape(o,[]).flat().map(e=>i.grass[e]),.12,t.grass);for(let e of i.paths)R(d(e),.24,t.path);i.plaza&&R(l(i.plaza),.28,t.path),F.push(...i.trees),I.push(...i.benches.map(u)),L.push(...i.lamps.map(e=>s(e,0)))}let B=(e,t)=>{e.renderOrder=t,e.frustumCulled=!1,this.scene.add(e)},G=e=>{let t=new T;return t.setAttribute(`position`,new p(new Float32Array(e),3)),new _(t,this.paint.line)};E.position.length&&B(new x(U(E),this.paint.solid),1);let K=(e,t,n)=>{if(!t.length)return;let r=new A(e,this.paint.plant,t.length);t.forEach((e,t)=>{r.setMatrixAt(t,new w().fromArray(e)),n&&r.setColorAt(t,new y(...n[t]))}),B(r,2)};for(let e of[`broad`,`olive`,`cypress`]){let t=F.filter(t=>t.kind===e);K(this.plants[e],t.map(n),t.map(a))}return K(this.bench,I),K(this.lamp,L),E.edges.length&&B(G(E.edges),4),k.position.length&&(B(new x(U(k),this.paint.glass),5),B(G(k.edges),6)),this.stale=!0,e.triggerRepaint(),!0}prerender(){if(!this.stale||!this.renderer)return;this.stale=!1;let[e,t]=this.centre;this.shared.middle.value.set(e,t),this.above.position.set(e,t,1e3),this.above.updateMatrixWorld();let n=new h;n.projectionMatrix.multiplyMatrices(this.above.projectionMatrix,this.above.matrixWorldInverse);let r=this.scene.children.filter(e=>e.renderOrder>2);r.forEach(e=>{e.visible=!1}),this.floor.removeFromParent(),this.scene.overrideMaterial=this.paint.height,this.renderer.resetState(),this.renderer.setRenderTarget(this.target),this.renderer.setClearColor(0,0),this.renderer.clear(),this.renderer.render(this.scene,n),this.renderer.setRenderTarget(null),this.scene.overrideMaterial=null,r.forEach(e=>{e.visible=!0}),this.floor.position.set(e,t,0),this.floor.geometry.dispose(),this.floor.geometry=new E(F*2,F*2).translate(e,t,0),this.floor.renderOrder=0,this.floor.frustumCulled=!1,this.scene.add(this.floor),this.renderer.resetState()}render(e,{defaultProjectionData:t}){if(!this.renderer||!this.scene.children.length)return;let n=2*Math.PI*6378137,[r,i]=M(this.origin),a=1/(n*Math.cos(this.origin[1]*Math.PI/180)),o=new w().makeTranslation(r/n+.5,.5-i/n,0).scale(new k(a,-a,a));this.camera.projectionMatrix.fromArray(t.mainMatrix).multiply(o);let{lng:s,lat:c}=this.map.getCenter(),[l,u]=this.to([s,c]),d=this.camera.projectionMatrix.elements;this.paint.line.uniforms.near.value=d[3]*l+d[7]*u+d[15],this.paint.line.uniforms.metre.value=512*2**this.map.getZoom()*a*this.map.getPixelRatio(),this.renderer.resetState(),this.renderer.setViewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),this.renderer.render(this.scene,this.camera),this.renderer.resetState()}clear(){for(let e of[...this.scene.children])e.removeFromParent(),e instanceof A?e.dispose():e!==this.floor&&e.geometry.dispose()}close(){this.clear();for(let e of[this.target,this.floor.geometry,this.bench,this.lamp,...Object.values(this.plants),...Object.values(this.paint)])e.dispose();this.renderer?.dispose(),this.renderer=void 0}};export{G as Model};