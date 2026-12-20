import{aF as U,ac as _,cE as L,cr as I,ae as O,aq as q,cl as P,i as Q}from"./finish-N1JoOBGh.js";function T(p,o){return p.colorSpace=U,new _({uniforms:{capture:{value:p}},defines:o?{MARK:1}:{},vertexShader:`
      varying vec3 eye,n;
      varying vec2 st;
      varying float front,depth;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        eye=isOrthographic?vec3(0.,0.,1.):-mv.xyz;
        n=normalMatrix*normal;
        st=uv;
        depth=position.z;
        front=normalize(normalMatrix[2]).z;
      }`,fragmentShader:`
      uniform sampler2D capture;
      varying vec3 eye,n;
      varying vec2 st;
      varying float front,depth;
      ${L}

      // Neutralise the blue matte in the six exports, including their
      // lower mip levels. The larger sign already has an alpha channel.
      vec3 sampleFoil(float bias){
        vec4 src=texture2D(capture,st,bias);
        #ifdef MARK
          return mix(vec3(.64,.66,.70),src.rgb,smoothstep(.35,.95,src.a));
        #else
          float coverage=clamp(1.-(src.b-src.r),0.,1.);
          float grey=src.r/max(.16,coverage);
          return vec3(mix(.66,grey,smoothstep(.20,.83,coverage)));
        #endif
      }

      vec3 studioSilver(vec3 normal,vec3 V){
        vec3 R=reflect(-V,normal);
        float nv=clamp(dot(normal,V),0.,1.);
        vec3 panels=studio(R,.205);
        float shade=dot(panels,vec3(.3,.6,.1));
        float window=card(.28,R.x+.53*R.y+.46,.245)*smoothstep(-.22,.54,R.z);
        float flag=card(.17,R.y-.29*R.x+.27,.22)*smoothstep(-.82,.33,R.z);
        float reflection=.46+.30*shade+.20*window-.22*flag+.09*R.y;
        float rim=pow(1.-nv,2.);
        float key=card(.068,R.x+.31*R.y-.42,.106)*smoothstep(-.25,.84,R.z);
        float strip=card(.075,R.y-.77-.18*R.x,.09)*smoothstep(-.83,.48,R.z);
        float gloss=pow(max(0.,dot(R,normalize(vec3(-.6,.68,.52)))),32.);
        #ifdef MARK
          reflection+=.07*(shade-.92)+.10*key+.12*strip;
        #endif
        vec3 color=vec3(reflection)+.065*(panels-shade);
        color+=.17*key+.135*strip+.18*gloss;
        color=mix(color,vec3(.41,.44,.49),rim*.73);
        color+=vec3(.96,.98,1.)*(.25*card(.042,nv-.21,.075)+.18*rim);
        return compressLight(color);
      }

      void main(){
        vec3 N=normalize(n),V=normalize(eye);
        float flank=1.-smoothstep(.012,.065,abs(depth));
        vec3 photo=sampleFoil(0.);
        vec3 base=sampleFoil(3.2);
        // Keep the seams, dimples and small creases attached to the foil.
        // Broad baked highlights yield to view-dependent reflected panels.
        float detail=clamp(photo.g-base.g,-.21,.21);
        vec3 moving=studioSilver(N,V);
        #ifdef MARK
          moving*=vec3(.943,.969,1.015);
        #endif
        moving+=(.23*(base-.70)+.83*detail)*smoothstep(.015,.095,abs(depth));
        // A weld continues around the back of the sheet, where the capture
        // is edge-on and cannot supply any usable surface information.
        float fold=abs(depth);
        float lip=card(.005,fold-.019,.007);
        float groove=card(.006,fold-.033,.009);
        moving+=flank*(.16*lip-.16*groove-.035);
        float weight=smoothstep(.39,1.,front);
        float direct=smoothstep(.935,1.,front);
        vec3 result=mix(moving,photo,.60*weight+.40*direct);
        result+=weight*(1.-direct)*.10*(moving-.68);
        gl_FragColor=vec4(clamp(result,0.,1.),1.);
      }`})}function $(p,o,g=!1){const R=document.createElement("canvas");R.width=R.height=o;const A=R.getContext("2d");A.imageSmoothingQuality="high",A.drawImage(p.image,0,0,o,o);const w=A.getImageData(0,0,o,o).data,d=new Float32Array(o*o),l=new Float32Array(o*o),z=[];for(let e=o+1;e<o*(o-1)-1;e++){const t=w[e*4+2]-(w[e*4]+w[e*4+1])*.5;l[e]=g?w[e*4+3]/255-.5:I.clamp(.5-t/222,-.5,.5),l[e]>0&&z.push(e)}const f=new Float32Array(o*o*5);function x(e,t){return l[t]>0?1:Math.max(.035,l[e]/(l[e]-l[t]))}for(const e of z){const t=x(e,e-1),a=x(e,e+1),r=x(e,e-o),s=x(e,e+o),n=1/(2/(t*a)+2/(r*s));f[5*e]=n,f[5*e+1]=2*n/(t*(t+a)),f[5*e+2]=2*n/(a*(t+a)),f[5*e+3]=2*n/(r*(r+s)),f[5*e+4]=2*n/(s*(r+s))}const E=g?1.84:1.9;for(let e=0;e<(g?84:132);e++)for(const t of z){const a=t*5,r=f[a]+f[a+1]*d[t-1]+f[a+2]*d[t+1]+f[a+3]*d[t-o]+f[a+4]*d[t+o];d[t]+=E*(r-d[t])}const i=[],F=[],v=[],k=new Map,S=[];function N(e,t,a){const r=e!==t,s=r?o*o+Math.min(e,t)*o*o+Math.max(e,t):a*(e+1),n=k.get(s);if(n!==void 0)return n;const c=r?l[e]/(l[e]-l[t]):0,h=(e%o+.5+c*(t%o-e%o))/o,y=1-(Math.floor(e/o)+.5+c*(Math.floor(t/o)-Math.floor(e/o)))/o,C=r?0:Math.sqrt(Math.max(0,d[e]))*(g?2.86:2.6)/o,G=.0018*Math.sin(173*h+21*y)*Math.sin(127*y-45*h)*Math.exp(-C*15),D=i.length/3;return i.push((h-.5)*2,(y-.5)*2,a*(C+G)),S.push(r),k.set(s,D),D}function V(e,t,a){if(!(l[e]<=0&&l[t]<=0&&l[a]<=0))for(const r of[1,-1]){const s=r===1?[e,t,a]:[e,a,t],n=[];for(let c=0;c<3;c++){const h=s[c],y=s[(c+1)%3];l[h]>0&&n.push(N(h,h,r)),l[h]>0!=l[y]>0&&n.push(N(h,y,r))}for(let c=2;c<n.length;c++)v.push(n[0],n[c-1],n[c])}}for(let e=0;e<o-1;e++)for(let t=0;t<o-1;t++){const a=e*o+t;V(a,a+o,a+1),V(a+o,a+o+1,a+1)}const u=new Float32Array(i.length),b=new Uint16Array(i.length/3);for(const e of v)b[e]++;function K(e){u.fill(0);for(let t=0;t<v.length;t++){const a=3*v[t],r=3*v[t%3===2?t-2:t+1];u[a]+=e[r],u[a+1]+=e[r+1],u[a+2]+=e[r+2]}}for(let e=0;e<6;e++){K(i);for(let t=0;t<b.length;t++){const a=b[t];if(!a)continue;const r=S[t]?.08:.78;for(let s=3*t;s<3*t+3;s++)i[s]+=(u[s]/a-i[s])*(s===3*t+2?.22:r)}}for(let e=0;e<i.length;e+=3)F.push(.5+.5*i[e],.5+.5*i[e+1]);const m=new O;m.setAttribute("position",new q(i,3)),m.setAttribute("uv",new q(F,2)),m.setIndex(v),m.computeVertexNormals();const M=m.getAttribute("normal").array;for(let e=0;e<6;e++){K(M);for(let t=0;t<M.length;t+=3){const a=b[t/3];if(!a||Math.abs(i[t+2])>=.18)continue;const r=.78*(1-I.smoothstep(Math.abs(i[t+2]),.04,.18));for(let s=t;s<t+3;s++)M[s]+=r*(u[s]/a-M[s])}m.normalizeNormals()}g||m.center();const B=new P;return B.add(new Q(m,T(p,g))),B}function J(p,o=156){return{group:$(p,o),base:-1,height:2,yaw:0,pitch:0}}export{J as m,$ as s};
