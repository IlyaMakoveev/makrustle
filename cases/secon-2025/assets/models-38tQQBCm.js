const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./enamel-0LXVuCBw.js","./three.module-Df3eDC2g.js"])))=>i.map(i=>d[i]);
import{C as e,E as t,S as n,_ as r,c as i,f as a,g as o,h as s,i as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h,v as g,y as _}from"./three.module-Df3eDC2g.js";import{t as v}from"./index-8WCG4465.js";function y(e){let r=.125,i=r*.994,a=i/Math.sqrt(12),o=Math.PI*2/3,s={value:0};return{faces:e.map((e,l)=>{let u=new c,d=[],f=[],p=[],m=[];for(let e=0;e<48;e++){let t=e*4,n=-3+r*(e+.5);for(let t=0;t<4;t++){let r=t%2,o=Math.floor(t/2);d.push((r-.5)*i,-a,(o-.5)*2.999),f.push((e+r)/48,o),p.push(n,e/47,r)}m.push(t,t+1,t+2,t+2,t+1,t+3)}u.setAttribute(`position`,new h(d,3)),u.setAttribute(`uv`,new h(f,2)),u.setAttribute(`axle`,new h(p,3)),u.setIndex(m);let g=new _({uniforms:{poster:{value:e},clock:s,offset:{value:l},turn:{value:o},pivot:{value:.035}},vertexShader:`
   attribute vec3 axle;
   uniform float clock,offset,turn,pivot;
   centroid varying vec2 coord;
   varying float shade,edge;
   void main(){
    float delay=.31*axle.y;
    float phase=floor(clock)+smoothstep(delay,delay+.69,fract(clock));
    float a=turn*(phase-offset);
    float c=cos(a), s=sin(a);
    vec3 loc=vec3(mat2(c,s,-s,c)*position.xy+vec2(axle.x,pivot),position.z);
    shade=.17+.83*max(0.,c-.22*s);
    edge=axle.z;
    coord=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
   }`,fragmentShader:`
   uniform sampler2D poster;
   centroid varying vec2 coord;
   varying float shade,edge;
   void main(){
    float seam=1.-.24*(1.-smoothstep(.0,.012,min(edge,1.-edge)));
    vec3 rgb=texture2D(poster,coord).rgb*seam*shade;
    gl_FragColor=vec4(rgb,1.);
    #include <colorspace_fragment>
   }`});return u.boundingSphere=new n(new t,3.4),{geometry:u,material:g}}),clock:s}}var b=new URL(`./models/`,document.baseURI),x=Math.PI/180;function S(e){let t=new DataView(e).getUint32(0,!0),n=new Int16Array(e,4,t*3),r=new Int8Array(e,4+t*6,t*4),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t*3),s=[[.035,.037,.04],[.46,.47,.49],[.15,.16,.18],[.32,.32,.33]];for(let e=0;e<t;e++){let t=r[e*4+3]&255,c=1-(t>>>2)/63;for(let l=0;l<3;l++)i[e*3+l]=n[e*3+l]/5e3,!(t&3)&&l===1&&(i[e*3+l]=.113+i[e*3+l]*.15),a[e*3+l]=r[e*4+l]/127,o[e*3+l]=s[t&3][l]*(.105+.895*c**1.7)}let l=new c;return l.setAttribute(`position`,new f(i,3)),l.setAttribute(`normal`,new f(a,3)),l.setAttribute(`color`,new f(o,3)),l.setIndex(new f(new Uint16Array(e,4+t*10),1)),l}function C(e){let t=new Int16Array(e),n=Math.sqrt(t.length/3),r=Float32Array.from(t,e=>e/26e3),i=new Float32Array(n*n*2),a=new Uint16Array((n-1)*(n-1)*6);for(let e=0,t=0;e<n*n;e++)i[2*e]=.5+r[3*e]/2.48,i[2*e+1]=.5+r[3*e+1]/2.48,e%n===n-1||e>=n*(n-1)||(a.set([e,e+1,e+n,e+n,e+1,e+n+1],t),t+=6);let o=new c;return o.setAttribute(`position`,new f(r,3)),o.setAttribute(`uv`,new f(i,2)),o.setIndex(new f(a,1)),o.computeVertexNormals(),o}function w(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=t.array.slice(),a=n.array.slice(),o=[],s=Math.SQRT1_2;for(let e=0;e<t.count;e++)(t.getX(e)-t.getY(e))*s>.81&&o.push(e*3);for(let e of[t,n])e.setUsage(i);let c=0;return e=>{if(c===e)return;c=e;let i=e*1.65;for(let e of o){let o=r[e],c=r[e+1],l=r[e+2],u=(o-c)*s-.81,d=i*u,f=Math.sin(d),p=Math.cos(d),m=i?f/i-u-l*f:0;t.setXYZ(e/3,o+s*m,c-s*m,l*p+(i?(1-p)/i:0));let h=a[e],g=a[e+1],_=a[e+2],v=(h-g)*s,y=s*(v*(p-1)-_*f);n.setXYZ(e/3,h+y,g-y,v*f+_*p)}for(let e of[t,n])e.clearUpdateRanges(),e.addUpdateRange(o[0],o[o.length-1]-o[0]+3),e.needsUpdate=!0}}async function T(n,i,c,f=!1){if(i!==`scarf`&&i!==`board`)return(await v(async()=>{let{makeEnamel:e}=await import(`./enamel-0LXVuCBw.js`);return{makeEnamel:e}},__vite__mapDeps([0,1]),import.meta.url)).makeEnamel(n,i,c);let h=i===`scarf`,T=n.getContext(`webgl2`,{alpha:f,antialias:!0,powerPreference:`low-power`});if(!T)throw Error(`WebGL 2 unavailable`);let E=h?[`twill.webp`,`shadow.webp`]:[`../art/bill-3000.webp`,`../art/date-3000.webp`,`../art/type-3000.webp`],D=async e=>{let t=await fetch(new URL(e,b),{signal:c});if(!t.ok)throw Error(e);return t},[O,k]=await Promise.all([D(i+`.bin`).then(e=>e.arrayBuffer()),Promise.all(E.map(async e=>{let t=new Image,n=await(await D(e)).blob();if(!h&&typeof createImageBitmap==`function`)try{return await createImageBitmap(n,{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{}let r=URL.createObjectURL(n);try{return t.src=r,await t.decode(),t}finally{URL.revokeObjectURL(r)}}))]);c.throwIfAborted();let A=new m({canvas:n,context:T,antialias:!0,alpha:f}),j=new g,M=new s(40,1,.05,60);M.up.set(0,0,1),A.setClearColor(h?0xf7f4ef:330256,+!f);let N=k.map(t=>{let n=new e(t);return`close`in t&&(n.flipY=!1),n.colorSpace=r,n.anisotropy=Math.min(8,A.capabilities.getMaxAnisotropy()),n.needsUpdate=!0,n}),P,F,I=[];function L(e,t){let n=new a(e,t);return I.push(n),j.add(n),n}function R(e,t,n,r){let i=new p(0xffffff,r);i.position.set(e,t,n),j.add(i)}if(h){L(new o(3.6,3.6),new _({uniforms:{shadowMapTex:{value:N[1]},paper:{value:new u(0xf7f4ef)}},vertexShader:`
       varying vec2 coord;
       void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:`
       uniform sampler2D shadowMapTex;
       uniform vec3 paper;
       varying vec2 coord;
       void main(){
         vec2 edge=abs(coord-.5);
         float mask=1.-smoothstep(.31,.499,max(edge.x,edge.y));
         gl_FragColor=vec4(mix(paper,texture2D(shadowMapTex,coord).rgb,mask),1.);
         #include <colorspace_fragment>
       }`}));let e=C(O);F=w(e),L(e,new d({map:N[0],roughness:.64,side:2})),j.add(new l(0xffffff,2.52)),R(-2,3,4,.83),R(3,-1,1,.24)}else{L(S(O),new _({vertexColors:!0,vertexShader:`
    centroid varying vec3 normalW,point,metalColor;
    void main(){
      normalW = normal;
      point = position;
      metalColor = color;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,fragmentShader:`
    centroid varying vec3 normalW,point,metalColor;
    float boxLight(vec3 r,vec3 axis,float width,float height){
      vec3 direction = normalize(axis);
      vec3 side = normalize(cross(direction,vec3(0.,0.,1.)));
      vec3 up = cross(side,direction);
      vec2 uv = vec2(dot(r,side)/width,dot(r,up)/height);
      float facing = smoothstep(0.,.16,dot(r,direction));
      return facing * (1.-smoothstep(.42,1.3,length(uv)));
    }
    void main(){
      vec3 n=normalize(normalW),v=normalize(cameraPosition-point);
      vec3 r=reflect(-v,n);
      float diffuse=.105+.13*n.z+.34*max(0.,dot(n,normalize(vec3(-4.,-3.,6.))))+.19*max(0.,dot(n,normalize(vec3(2.,5.,4.))));
      float light=.06+.16*max(r.z,0.);
      light+=2.35*boxLight(r,vec3(-1.,-.51,.14),.19,.98);
      light+=1.35*boxLight(r,vec3(.54,.87,.21),.34,.88);
      light+=1.9*boxLight(r,vec3(-.84,.55,.09),.125,.78);
      light+=1.55*boxLight(r,vec3(.74,-.55,-.12),.11,.76);
      light+=1.4*boxLight(r,vec3(.04,-.7,.98),.75,.28);
      light+=.8*boxLight(r,vec3(.2,.3,-1.),.86,.52);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
      // Limit the contrast of reflections too narrow to resolve on the railing.
      float footprint = max(length(dFdx(n)), length(dFdy(n)));
      light = mix(light, .48, .72 * smoothstep(.16, .86, footprint));
      vec3 radiance = metalColor * (diffuse + light*(.83+.5*rim)) + rim * .027;
      if(point.y>.12 && point.y<.14 && n.y>.99){
        // Soft contact of the nine uprights against the neutral backing sheet.
        float dx=abs(mod(point.x+.3675,.735)-.3675);
        radiance*=.56+.44*smoothstep(.02,.135,dx);
      }
      gl_FragColor=vec4(radiance,1.);
      #include <colorspace_fragment>
    }`}));let e=new _({transparent:!0,depthWrite:!1,vertexShader:`
       varying vec2 floorPos;
       void main(){
        floorPos=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:`
       varying vec2 floorPos;
       void main(){
        vec2 d=vec2(abs(floorPos.x)-1.05,floorPos.y);
        float shoe=length(max(abs(d)-.43,0.));
        float a=.64*exp(-9.*shoe)+.27*exp(-.65*dot(floorPos,floorPos));
        gl_FragColor=vec4(0.,0.,0.,a);
       }`});L(new o(10,9),e).position.set(0,.48,-6.151),P=y(N);for(let{geometry:e,material:t}of P.faces)L(e,t)}let z=new t(0,0,0),B=[];if(!h)for(let e of[-3.18,3.18])for(let n of[-.54,.72])for(let r of[-2.26,1.58])B.push(new t(e,n,r));let V=new t,H=0,U=0;if(f&&P){let e=A.compileAsync(j,M);for(let e of N){if(await new Promise(e=>requestAnimationFrame(()=>e())),c.aborted||T.isContextLost())break;A.initTexture(e)}await e}return{draw:function(e,t,r,i=0,a=0,o=0){P&&(P.clock.value=a),F?.(i);let s=n.clientWidth,c=n.clientHeight;if(!s||!c||T.isContextLost())return;let l=s/c;if(s!==H||c!==U){H=s,U=c;let e=window.innerWidth<=760||matchMedia(`(pointer: coarse)`).matches,t=h?Math.min(e?1.75:2,window.devicePixelRatio,Math.sqrt((e?18e5:3e6)/(H*U))):Math.min(e?Math.min(1.75,Math.max(1.25,window.devicePixelRatio)):Math.max(2,window.devicePixelRatio),e?1.75:3,Math.sqrt((e?22e5:f?48e5:8e6)/(H*U)));A.setDrawingBufferSize(H,U,t),M.aspect=l}let u=e*x,d=t*x,p=h?5.3:11.2,m=h?2.99/Math.min(l,1):Math.max(5.85,7.72/l);z.z=h?.045:-Math.min(2.12,.66+Math.max(0,m-5.85)*.35),M.position.set(p*Math.sin(u)*Math.cos(d),-p*Math.cos(u)*Math.cos(d),p*Math.sin(d)).add(z),M.lookAt(z),M.updateMatrixWorld();let g=m;for(let e of B)V.copy(e).applyMatrix4(M.matrixWorldInverse),g=Math.max(g,2.1*p*Math.max(Math.abs(V.x)/l,Math.abs(V.y))/-V.z);M.fov=2*Math.atan(g/(2*p*r))/x,f&&M.setViewOffset(s,c,o*s,0,s,c),M.updateProjectionMatrix(),A.render(j,M)},dispose:function(){I.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),N.forEach(e=>e.dispose()),k.forEach(e=>{`close`in e&&e.close()}),j.clear(),A.dispose(),A.forceContextLoss()}}}export{T as makeModel};