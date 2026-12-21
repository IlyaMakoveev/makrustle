const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./unpack-BscmN7LW.js","./finish-N1JoOBGh.js"])))=>i.map(i=>d[i]);
import{_ as Br}from"./index-CHPXm2oU.js";import{U as Wt,c as Gr,N as qt,S as za,C as Xe,R as Hr,e as et,w as ze,V as Pt,l as wi,M as gn,F as Vr,a as ka,W as Li,b as zt,d as it,L as rn,H as Kt,D as yt,B as xt,f as vn,g as Ce,p as Wr,h as fi,i as rt,j as dn,k as zr,m as Xn,n as Ln,o as Di,q as kr,r as Xr,A as Tn,O as Yr,s as qr,t as Kr,u as Zr,v as $r,x as Qr,y as Jr,z as jr,E as eo,G as to,I as no,J as io,K as ao,P as ro,Z as oo,Q as so,T as di,X as lo,Y as Jn,_ as Bt,$ as Bn,a0 as co,a1 as on,a2 as fo,a3 as uo,a4 as Xa,a5 as po,a6 as Ya,a7 as ho,a8 as qa,a9 as mo,aa as _o,ab as go,ac as ln,ad as mt,ae as qn,af as jt,ag as Vn,ah as vo,ai as _n,aj as bn,ak as Sn,al as Dn,am as Qt,an as Un,ao as Ka,ap as cn,aq as Ui,ar as So,as as Za,at as sn,au as En,av as Ke,aw as Eo,ax as Wn,ay as Mo,az as jn,aA as Jt,aB as xo,aC as To,aD as $a,aE as Ao,aF as hn,aG as Be,aH as Ro,aI as Qa,aJ as Ja,aK as ja,aL as Yn,aM as er,aN as tr,aO as bo,aP as Co,aQ as Po,aR as wo,aS as Lo,aT as Do,aU as Uo,aV as Io,aW as Ii,aX as No,aY as zn,aZ as yo,a_ as Ni,a$ as yi,b0 as Oi,b1 as Oo,b2 as Fi,b3 as Fo,b4 as ui,b5 as fn,b6 as nr,b7 as ir,b8 as ar,b9 as Bo,ba as Go,bb as Ho,bc as Vo,bd as rr,be as Wo,bf as zo,bg as ko,bh as ei,bi as ti,bj as ni,bk as ii,bl as Bi,bm as Gi,bn as Hi,bo as Vi,bp as Wi,bq as zi,br as ki,bs as Xi,bt as Yi,bu as pi,bv as qi,bw as Ki,bx as Zi,by as $i,bz as Qi,bA as Ji,bB as ji,bC as ea,bD as ta,bE as na,bF as ia,bG as aa,bH as ra,bI as oa,bJ as sa,bK as la,bL as ca,bM as fa,bN as da,bO as ua,bP as hi,bQ as pa,bR as or,bS as ha,bT as sr,bU as Xo,bV as Yo,bW as ma,bX as bt,bY as qo,bZ as lr,b_ as cr,b$ as fr,c0 as dr,c1 as ur,c2 as pr,c3 as hr,c4 as ai,c5 as ri,c6 as Ko,c7 as Zo,c8 as $o,c9 as Qo,ca as Jo,cb as jo,cc as es,cd as ts,ce as ns,cf as mr,cg as Qe,ch as is,ci as as,cj as rs,ck as _r,cl as Ot,cm as Cn,cn as gr,co as vr,cp as _a,cq as os,cr as Yt,cs as Sr,ct as Er,cu as oi,cv as Mr,cw as ga,cx as ss,cy as ls,cz as cs,cA as va,cB as fs,cC as si,cD as ds}from"./finish-N1JoOBGh.js";import{m as us}from"./balloon-ecsGUNzj.js";function xr(){let e=null,n=!1,t=null,i=null;function r(o,c){i=e.requestAnimationFrame(r),t(o,c)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function ps(e){const n=new WeakMap;function t(p,b){const S=p.array,P=p.usage,w=S.byteLength,_=e.createBuffer();e.bindBuffer(b,_),e.bufferData(b,S,P),p.onUploadCallback();let u;if(S instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&S instanceof Float16Array)u=e.HALF_FLOAT;else if(S instanceof Uint16Array)p.isFloat16BufferAttribute?u=e.HALF_FLOAT:u=e.UNSIGNED_SHORT;else if(S instanceof Int16Array)u=e.SHORT;else if(S instanceof Uint32Array)u=e.UNSIGNED_INT;else if(S instanceof Int32Array)u=e.INT;else if(S instanceof Int8Array)u=e.BYTE;else if(S instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(S instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+S);return{buffer:_,type:u,bytesPerElement:S.BYTES_PER_ELEMENT,version:p.version,size:w}}function i(p,b,S){const P=b.array,w=b.updateRanges;if(e.bindBuffer(S,p),w.length===0)e.bufferSubData(S,0,P);else{w.sort((u,v)=>u.start-v.start);let _=0;for(let u=1;u<w.length;u++){const v=w[_],T=w[u];T.start<=v.start+v.count+1?v.count=Math.max(v.count,T.start+T.count-v.start):(++_,w[_]=T)}w.length=_+1;for(let u=0,v=w.length;u<v;u++){const T=w[u];e.bufferSubData(S,T.start*P.BYTES_PER_ELEMENT,P,T.start,T.count)}b.clearUpdateRanges()}b.onUploadCallback()}function r(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function o(p){p.isInterleavedBufferAttribute&&(p=p.data);const b=n.get(p);b&&(e.deleteBuffer(b.buffer),n.delete(p))}function c(p,b){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const P=n.get(p);(!P||P.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const S=n.get(p);if(S===void 0)n.set(p,t(p,b));else if(S.version<p.version){if(S.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(S.buffer,p,b),S.version=p.version}}return{get:r,remove:o,update:c}}var hs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ms=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_s=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ss=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Es=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ms=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ts=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,As=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bs=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cs=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ps=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ws=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ls=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ds=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Us=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Is=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ns=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ys=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Os=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fs=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bs=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Gs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ws=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zs="gl_FragColor = linearToOutputTexel( gl_FragColor );",ks=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xs=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ys=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qs=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ks=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zs=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$s=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Js=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,js=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,el=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,il=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,al=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,rl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ol=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ll=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cl=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dl=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ul=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ml=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_l=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,El=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ml=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Al=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cl=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ll=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ul=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ol=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wl=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ql=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$l=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ql=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ec=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ic=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ac=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oc=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_c=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ec=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ac=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Uc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ic=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vc=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:hs,alphahash_pars_fragment:ms,alphamap_fragment:_s,alphamap_pars_fragment:gs,alphatest_fragment:vs,alphatest_pars_fragment:Ss,aomap_fragment:Es,aomap_pars_fragment:Ms,batching_pars_vertex:xs,batching_vertex:Ts,begin_vertex:As,beginnormal_vertex:Rs,bsdfs:bs,iridescence_fragment:Cs,bumpmap_pars_fragment:Ps,clipping_planes_fragment:ws,clipping_planes_pars_fragment:Ls,clipping_planes_pars_vertex:Ds,clipping_planes_vertex:Us,color_fragment:Is,color_pars_fragment:Ns,color_pars_vertex:ys,color_vertex:Os,common:Fs,defaultnormal_vertex:Bs,displacementmap_pars_vertex:Gs,displacementmap_vertex:Hs,emissivemap_fragment:Vs,emissivemap_pars_fragment:Ws,colorspace_fragment:zs,colorspace_pars_fragment:ks,envmap_fragment:Xs,envmap_common_pars_fragment:Ys,envmap_pars_fragment:qs,envmap_pars_vertex:Ks,envmap_physical_pars_fragment:rl,envmap_vertex:Zs,fog_vertex:$s,fog_pars_vertex:Qs,fog_fragment:Js,fog_pars_fragment:js,gradientmap_pars_fragment:el,lightmap_pars_fragment:tl,lights_lambert_fragment:nl,lights_lambert_pars_fragment:il,lights_pars_begin:al,lights_toon_fragment:ol,lights_toon_pars_fragment:sl,lights_phong_fragment:ll,lights_phong_pars_fragment:cl,lights_physical_fragment:fl,lights_physical_pars_fragment:dl,lights_fragment_begin:ul,lights_fragment_maps:pl,lights_fragment_end:hl,lightprobes_pars_fragment:ml,logdepthbuf_fragment:_l,logdepthbuf_pars_fragment:gl,logdepthbuf_pars_vertex:vl,logdepthbuf_vertex:Sl,map_fragment:El,map_pars_fragment:Ml,map_particle_fragment:xl,map_particle_pars_fragment:Tl,metalnessmap_fragment:Al,metalnessmap_pars_fragment:Rl,morphinstance_vertex:bl,morphcolor_vertex:Cl,morphnormal_vertex:Pl,morphtarget_pars_vertex:wl,morphtarget_vertex:Ll,normal_fragment_begin:Dl,normal_fragment_maps:Ul,normal_pars_fragment:Il,normal_pars_vertex:Nl,normal_vertex:yl,normalmap_pars_fragment:Ol,clearcoat_normal_fragment_begin:Fl,clearcoat_normal_fragment_maps:Bl,clearcoat_pars_fragment:Gl,iridescence_pars_fragment:Hl,opaque_fragment:Vl,packing:Wl,premultiplied_alpha_fragment:zl,project_vertex:kl,dithering_fragment:Xl,dithering_pars_fragment:Yl,roughnessmap_fragment:ql,roughnessmap_pars_fragment:Kl,shadowmap_pars_fragment:Zl,shadowmap_pars_vertex:$l,shadowmap_vertex:Ql,shadowmask_pars_fragment:Jl,skinbase_vertex:jl,skinning_pars_vertex:ec,skinning_vertex:tc,skinnormal_vertex:nc,specularmap_fragment:ic,specularmap_pars_fragment:ac,tonemapping_fragment:rc,tonemapping_pars_fragment:oc,transmission_fragment:sc,transmission_pars_fragment:lc,uv_pars_fragment:cc,uv_pars_vertex:fc,uv_vertex:dc,worldpos_vertex:uc,background_vert:pc,background_frag:hc,backgroundCube_vert:mc,backgroundCube_frag:_c,cube_vert:gc,cube_frag:vc,depth_vert:Sc,depth_frag:Ec,distance_vert:Mc,distance_frag:xc,equirect_vert:Tc,equirect_frag:Ac,linedashed_vert:Rc,linedashed_frag:bc,meshbasic_vert:Cc,meshbasic_frag:Pc,meshlambert_vert:wc,meshlambert_frag:Lc,meshmatcap_vert:Dc,meshmatcap_frag:Uc,meshnormal_vert:Ic,meshnormal_frag:Nc,meshphong_vert:yc,meshphong_frag:Oc,meshphysical_vert:Fc,meshphysical_frag:Bc,meshtoon_vert:Gc,meshtoon_frag:Hc,points_vert:Vc,points_frag:Wc,shadow_vert:zc,shadow_frag:kc,sprite_vert:Xc,sprite_frag:Yc},pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Vt={basic:{uniforms:bt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:bt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:bt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:bt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:bt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:bt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:bt([pe.points,pe.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:bt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:bt([pe.common,pe.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:bt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:bt([pe.sprite,pe.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:bt([pe.common,pe.displacementmap,{referencePosition:{value:new Ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:bt([pe.lights,pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Vt.physical={uniforms:bt([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const Gn={r:0,b:0,g:0},qc=new gn,Tr=new Be;Tr.set(-1,0,0,0,1,0,0,0,1);function Kc(e,n,t,i,r,o){const c=new Xe(0);let p=r===!0?0:1,b,S,P=null,w=0,_=null;function u(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){const x=m.backgroundBlurriness>0;M=n.get(M,x)}return M}function v(m){let M=!1;const x=u(m);x===null?d(c,p):x&&x.isColor&&(d(x,1),M=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(m,M){const x=u(M);x&&x.isCubeTexture?(S===void 0&&(S=new rt(new dn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ui(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(R,E,a){this.matrixWorld.copyPosition(a.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(S)),S.material.uniforms.envMap.value=x,S.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(qc.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&S.material.uniforms.backgroundRotation.value.premultiply(Tr),S.material.toneMapped=it.getTransfer(x.colorSpace)!==Ke,(P!==x||w!==x.version||_!==e.toneMapping)&&(S.material.needsUpdate=!0,P=x,w=x.version,_=e.toneMapping),S.layers.enableAll(),m.unshift(S,S.geometry,S.material,0,0,null)):x&&x.isTexture&&(b===void 0&&(b=new rt(new fn(2,2),new ln({name:"BackgroundMaterial",uniforms:ui(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),Object.defineProperty(b.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(b)),b.material.uniforms.t2D.value=x,b.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,b.material.toneMapped=it.getTransfer(x.colorSpace)!==Ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),b.material.uniforms.uvTransform.value.copy(x.matrix),(P!==x||w!==x.version||_!==e.toneMapping)&&(b.material.needsUpdate=!0,P=x,w=x.version,_=e.toneMapping),b.layers.enableAll(),m.unshift(b,b.geometry,b.material,0,0,null))}function d(m,M){m.getRGB(Gn,nr(e)),t.buffers.color.setClear(Gn.r,Gn.g,Gn.b,M,o)}function s(){S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0),b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0)}return{getClearColor:function(){return c},setClearColor:function(m,M=1){c.set(m),p=M,d(c,p)},getClearAlpha:function(){return p},setClearAlpha:function(m){p=m,d(c,p)},render:v,addToRenderList:T,dispose:s}}function Zc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let o=r,c=!1;function p(y,G,$,L,k){let W=!1;const H=w(y,L,$,G);o!==H&&(o=H,S(o.object)),W=u(y,L,$,k),W&&v(y,L,$,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(W||c)&&(c=!1,x(y,G,$,L),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function b(){return e.createVertexArray()}function S(y){return e.bindVertexArray(y)}function P(y){return e.deleteVertexArray(y)}function w(y,G,$,L){const k=L.wireframe===!0;let W=i[G.id];W===void 0&&(W={},i[G.id]=W);const H=y.isInstancedMesh===!0?y.id:0;let ne=W[H];ne===void 0&&(ne={},W[H]=ne);let Z=ne[$.id];Z===void 0&&(Z={},ne[$.id]=Z);let J=Z[k];return J===void 0&&(J=_(b()),Z[k]=J),J}function _(y){const G=[],$=[],L=[];for(let k=0;k<t;k++)G[k]=0,$[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:$,attributeDivisors:L,object:y,attributes:{},index:null}}function u(y,G,$,L){const k=o.attributes,W=G.attributes;let H=0;const ne=$.getAttributes();for(const Z in ne)if(ne[Z].location>=0){const ee=k[Z];let xe=W[Z];if(xe===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),ee===void 0||ee.attribute!==xe||xe&&ee.data!==xe.data)return!0;H++}return o.attributesNum!==H||o.index!==L}function v(y,G,$,L){const k={},W=G.attributes;let H=0;const ne=$.getAttributes();for(const Z in ne)if(ne[Z].location>=0){let ee=W[Z];ee===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));const xe={};xe.attribute=ee,ee&&ee.data&&(xe.data=ee.data),k[Z]=xe,H++}o.attributes=k,o.attributesNum=H,o.index=L}function T(){const y=o.newAttributes;for(let G=0,$=y.length;G<$;G++)y[G]=0}function d(y){s(y,0)}function s(y,G){const $=o.newAttributes,L=o.enabledAttributes,k=o.attributeDivisors;$[y]=1,L[y]===0&&(e.enableVertexAttribArray(y),L[y]=1),k[y]!==G&&(e.vertexAttribDivisor(y,G),k[y]=G)}function m(){const y=o.newAttributes,G=o.enabledAttributes;for(let $=0,L=G.length;$<L;$++)G[$]!==y[$]&&(e.disableVertexAttribArray($),G[$]=0)}function M(y,G,$,L,k,W,H){H===!0?e.vertexAttribIPointer(y,G,$,k,W):e.vertexAttribPointer(y,G,$,L,k,W)}function x(y,G,$,L){T();const k=L.attributes,W=$.getAttributes(),H=G.defaultAttributeValues;for(const ne in W){const Z=W[ne];if(Z.location>=0){let J=k[ne];if(J===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const ee=J.normalized,xe=J.itemSize,Ue=n.get(J);if(Ue===void 0)continue;const X=Ue.buffer,de=Ue.type,_e=Ue.bytesPerElement,Ae=de===e.INT||de===e.UNSIGNED_INT||J.gpuType===rr;if(J.isInterleavedBufferAttribute){const me=J.data,we=me.isInterleavedBuffer===!0?me.stride:me.itemSize,tt=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<Z.locationSize;be++)s(Z.location+be,me.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<Z.locationSize;be++)d(Z.location+be);e.bindBuffer(e.ARRAY_BUFFER,X);for(let be=0;be<Z.locationSize;be++)M(Z.location+be,xe/Z.locationSize,de,ee,we*_e,(tt+xe/Z.locationSize*be)*_e,Ae)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<Z.locationSize;me++)s(Z.location+me,J.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<Z.locationSize;me++)d(Z.location+me);e.bindBuffer(e.ARRAY_BUFFER,X);for(let me=0;me<Z.locationSize;me++)M(Z.location+me,xe/Z.locationSize,de,ee,xe*_e,xe/Z.locationSize*me*_e,Ae)}}else if(H!==void 0){const ee=H[ne];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(Z.location,ee);break;case 3:e.vertexAttrib3fv(Z.location,ee);break;case 4:e.vertexAttrib4fv(Z.location,ee);break;default:e.vertexAttrib1fv(Z.location,ee)}}}}m()}function R(){F();for(const y in i){const G=i[y];for(const $ in G){const L=G[$];for(const k in L){const W=L[k];for(const H in W)P(W[H].object),delete W[H];delete L[k]}}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const G=i[y.id];for(const $ in G){const L=G[$];for(const k in L){const W=L[k];for(const H in W)P(W[H].object),delete W[H];delete L[k]}}delete i[y.id]}function a(y){for(const G in i){const $=i[G];for(const L in $){const k=$[L];if(k[y.id]===void 0)continue;const W=k[y.id];for(const H in W)P(W[H].object),delete W[H];delete k[y.id]}}}function h(y){for(const G in i){const $=i[G],L=y.isInstancedMesh===!0?y.id:0,k=$[L];if(k!==void 0){for(const W in k){const H=k[W];for(const ne in H)P(H[ne].object),delete H[ne];delete k[W]}delete $[L],Object.keys($).length===0&&delete i[G]}}}function F(){U(),c=!0,o!==r&&(o=r,S(o.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:p,reset:F,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:h,releaseStatesOfProgram:a,initAttributes:T,enableAttribute:d,disableUnusedAttributes:m}}function $c(e,n,t){let i;function r(b){i=b}function o(b,S){e.drawArrays(i,b,S),t.update(S,i,1)}function c(b,S,P){P!==0&&(e.drawArraysInstanced(i,b,S,P),t.update(S,i,P))}function p(b,S,P){if(P===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,b,0,S,0,P);let _=0;for(let u=0;u<P;u++)_+=S[u];t.update(_,i,1)}this.setMode=r,this.render=o,this.renderInstances=c,this.renderMultiDraw=p}function Qc(e,n,t,i){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const a=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function c(a){return!(a!==Jt&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(a){const h=a===Kt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(a!==Wt&&a!==Qt&&!h&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function b(a){if(a==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";a="mediump"}return a==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let S=t.precision!==void 0?t.precision:"highp";const P=b(S);P!==S&&(ze("WebGLRenderer:",S,"not supported, using",P,"instead."),S=P);const w=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&w===!1;t.reversedDepthBuffer===!0&&w===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&w===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),s=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:b,textureFormatReadable:c,textureTypeReadable:p,precision:S,logarithmicDepthBuffer:_,reversedDepthBuffer:w,maxTextures:u,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:d,maxAttributes:s,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:x,maxSamples:R,samples:E}}function Jc(e){const n=this;let t=null,i=0,r=!1,o=!1;const c=new Ro,p=new Be,b={value:null,needsUpdate:!1};this.uniform=b,this.numPlanes=0,this.numIntersection=0,this.init=function(w,_){const u=w.length!==0||_||i!==0||r;return r=_,i=w.length,u},this.beginShadows=function(){o=!0,P(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(w,_){t=P(w,_,0)},this.setState=function(w,_,u){const v=w.clippingPlanes,T=w.clipIntersection,d=w.clipShadows,s=e.get(w);if(!r||v===null||v.length===0||o&&!d)o?P(null):S();else{const m=o?0:i,M=m*4;let x=s.clippingState||null;b.value=x,x=P(v,_,M,u);for(let R=0;R!==M;++R)x[R]=t[R];s.clippingState=x,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=m}};function S(){b.value!==t&&(b.value=t,b.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function P(w,_,u,v){const T=w!==null?w.length:0;let d=null;if(T!==0){if(d=b.value,v!==!0||d===null){const s=u+T*4,m=_.matrixWorldInverse;p.getNormalMatrix(m),(d===null||d.length<s)&&(d=new Float32Array(s));for(let M=0,x=u;M!==T;++M,x+=4)c.copy(w[M]).applyMatrix4(m,p),c.normal.toArray(d,x),d[x+3]=c.constant}b.value=d,b.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,d}}class _i extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new ir(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new dn(5,5,5),o=new ln({name:"CubemapFromEquirect",uniforms:ui(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xt,blending:_n});o.uniforms.tEquirect.value=t;const c=new rt(r,o),p=t.minFilter;return t.minFilter===rn&&(t.minFilter=Bt),new fi(1,10,this).update(n,c),t.minFilter=p,c.geometry.dispose(),c.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const o=n.getRenderTarget();for(let c=0;c<6;c++)n.setRenderTarget(this,c),n.clear(t,i,r);n.setRenderTarget(o)}}const Sa=256,jc=3,ef=20,Ar=256,Rr=16,tf=3,nf=new Ce,af=new Xe;class In{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fi(1,10,null),this._boxMesh=new rt(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,o={}){const{size:c=256,position:p=nf}=o,b=this._renderer;this._setSize(c);const S=this._allocateTarget(),P=this._getSourceTarget(!0);t>0&&(P.texture.mipmapsAutoUpdate=!1);const w=b.autoClear,_=b.autoClearColor,u=b.autoClearDepth,v=b.autoClearStencil,T=n.background;b.autoClear=!0,b.autoClearColor=!0,b.autoClearDepth=!0,b.autoClearStencil=!0,T===null&&(n.background=b.getClearColor(af));const d=new fi(i,r,P);return d.position.copy(p),d.update(b,n),b.autoClear=w,b.autoClearColor=_,b.autoClearDepth=u,b.autoClearStencil=v,n.background=T,t>0&&(P.texture.mipmapsAutoUpdate=!0,this._blur(S,t)),this._applyPMREM(S),S}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ma(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Sa,zr(n))}_fromTexture(n,t){n.mapping===Xn||n.mapping===Ln?this._setSize(n.image.length===0?Sa:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Ea(n,!1,!1),i=Math.log2(n)-jc;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ea(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=n,o.activeMipmapLevel=t;const c=n.width>>t;n.viewport.set(0,0,c,c),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Xn||n.mapping===Ln?(this._cubemapMaterial===null&&(this._cubemapMaterial=xa()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ma()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=rf(),this._integrationMaterial=of());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Rr);for(let c=0;c<=i;c++){const p=In.lodToRoughness(c,i);if(c>i-tf)o.roughness.value=p,this._renderCube(n,c,this._integrationMaterial);else{const b=p>0?Math.log2(t)+.5*Math.log2(6/(Ar*Math.pow(p,4)))+.5:0;r.roughness.value=p,r.lodBias.value=b,this._renderCube(n,c,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=sf());const i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(o,0,i)}}function Ea(e,n,t){return new _i(e,{minFilter:rn,generateMipmaps:n,type:Kt,colorSpace:$a,depthBuffer:t})}function yn(e,n,t){return new ln({name:e,uniforms:n,vertexShader:Ne.cube_vert,fragmentShader:t,side:xt,blending:_n,depthTest:!1,depthWrite:!1})}function rf(){return yn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ar}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function of(){return yn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sf(){return yn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ef}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ma(){return yn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xa(){return yn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lf(e){let n=new WeakMap,t=new WeakMap,i=null;function r(_,u=!1){return _==null?null:u?c(_):o(_)}function o(_){if(_&&_.isTexture){const u=_.mapping;if(u===ai||u===ri)if(n.has(_)){const v=n.get(_).texture;return p(v,_.mapping)}else{const v=_.image;if(v&&v.height>0){const T=new _i(v.height);return T.fromEquirectangularTexture(e,_),n.set(_,T),_.addEventListener("dispose",S),p(T.texture,_.mapping)}else return null}}return _}function c(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const u=_.mapping,v=u===ai||u===ri,T=u===Xn||u===Ln;if(v||T){let d=t.get(_);const s=d!==void 0?d.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==s)return i===null&&(i=new In(e)),d=v?i.fromEquirectangular(_,d):i.fromCubemap(_,d),d.texture.pmremVersion=_.pmremVersion,t.set(_,d),d.texture;if(d!==void 0)return d.texture;{const m=_.image;return v&&m&&m.height>0||T&&m&&b(m)?(i===null&&(i=new In(e)),d=v?i.fromEquirectangular(_):i.fromCubemap(_),d.texture.pmremVersion=_.pmremVersion,t.set(_,d),_.addEventListener("dispose",P),d.texture):null}}}return _}function p(_,u){return u===ai?_.mapping=Xn:u===ri&&(_.mapping=Ln),_}function b(_){let u=0;const v=6;for(let T=0;T<v;T++)_[T]!==void 0&&u++;return u===v}function S(_){const u=_.target;u.removeEventListener("dispose",S);const v=n.get(u);v!==void 0&&(n.delete(u),v.dispose())}function P(_){const u=_.target;u.removeEventListener("dispose",P);const v=t.get(u);v!==void 0&&(t.delete(u),v.dispose())}function w(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:w}}function cf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ao("WebGLRenderer: "+i+" extension not supported."),r}}}function ff(e,n,t,i){const r={},o=new WeakMap,c=new FinalizationRegistry(v=>delete r[v]);function p(v){b(v.target)}function b(v){v.index!==null&&n.remove(v.index);for(const d in v.attributes)n.remove(v.attributes[d]);v.removeEventListener("dispose",p),delete r[v.id],c.unregister(v);const T=o.get(v);T&&(n.remove(T),o.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function S(v,T){return r[T.id]!==void 0||(T.addEventListener("dispose",p),r[T.id]=new WeakRef(T),c.register(T,T.id,T),t.memory.geometries++),T}function P(v){const T=v.attributes;for(const d in T)n.update(T[d],e.ARRAY_BUFFER)}function w(v){const T=v.index,d=v.attributes.position;let s=0;if(d===void 0)return;const m=T!==null?T.array.length:d.array.length/3-1,M=d.count>=65535?Xo:Yo,x=new M(Math.ceil(m/3)*6,1),R=x.array;if(T!==null){const a=T.array;s=T.version;for(let h=0,F=0;h<m;h+=3){const U=a[h+0],y=a[h+1],G=a[h+2];R[F++]=U,R[F++]=y,R[F++]=y,R[F++]=G,R[F++]=G,R[F++]=U}}else{s=d.version;for(let a=0,h=0;a<m;a+=3){const F=a+0,U=a+1,y=a+2;R[h++]=F,R[h++]=U,R[h++]=U,R[h++]=y,R[h++]=y,R[h++]=F}}x.version=s;const E=o.get(v);E&&n.remove(E),o.set(v,x)}function _(v){const T=o.get(v);if(T){const d=v.index;d!==null&&T.version<d.version&&w(v)}else w(v);return o.get(v)}function u(){for(const v in r){const T=r[v].deref();T!==void 0&&b(T)}}return{get:S,update:P,getWireframeAttribute:_,dispose:u}}function df(e,n,t){let i;function r(w){i=w}let o,c;function p(w){o=w.type,c=w.bytesPerElement}function b(w,_){e.drawElements(i,_,o,w*c),t.update(_,i,1)}function S(w,_,u){u!==0&&(e.drawElementsInstanced(i,_,o,w*c,u),t.update(_,i,u))}function P(w,_,u){if(u===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,w,0,u);let T=0;for(let d=0;d<u;d++)T+=_[d];t.update(T,i,1)}this.setMode=r,this.setIndex=p,this.render=b,this.renderInstances=S,this.renderMultiDraw=P}function uf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,p){switch(t.calls++,c){case e.TRIANGLES:t.triangles+=p*(o/3);break;case e.LINES:t.lines+=p*(o/2);break;case e.LINE_STRIP:t.lines+=p*(o-1);break;case e.LINE_LOOP:t.lines+=p*o;break;case e.POINTS:t.points+=p*o;break;default:et("WebGLInfo: Unknown draw mode:",c);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function pf(e,n,t){const i=new WeakMap,r=new Pt;function o(c,p,b){const S=c.morphTargetInfluences,P=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,w=P!==void 0?P.length:0;let _=i.get(p);if(_===void 0||_.count!==w){let F=function(){a.dispose(),i.delete(p),p.removeEventListener("dispose",F)};_!==void 0&&_.texture.dispose();const u=p.morphAttributes.position!==void 0,v=p.morphAttributes.normal!==void 0,T=p.morphAttributes.color!==void 0,d=p.morphAttributes.position||[],s=p.morphAttributes.normal||[],m=p.morphAttributes.color||[];let M=0;u===!0&&(M=1),v===!0&&(M=2),T===!0&&(M=3);let x=p.attributes.position.count*M,R=1;x>n.maxTextureSize&&(R=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const E=new Float32Array(x*R*4*w),a=new or(E,x,R,w);a.type=Qt,a.needsUpdate=!0;const h=M*4;for(let U=0;U<w;U++){const y=d[U],G=s[U],$=m[U],L=x*R*4*U;for(let k=0;k<y.count;k++){const W=k*h;u===!0&&(r.fromBufferAttribute(y,k),E[L+W+0]=r.x,E[L+W+1]=r.y,E[L+W+2]=r.z,E[L+W+3]=0),v===!0&&(r.fromBufferAttribute(G,k),E[L+W+4]=r.x,E[L+W+5]=r.y,E[L+W+6]=r.z,E[L+W+7]=0),T===!0&&(r.fromBufferAttribute($,k),E[L+W+8]=r.x,E[L+W+9]=r.y,E[L+W+10]=r.z,E[L+W+11]=$.itemSize===4?r.w:1)}}_={count:w,texture:a,size:new mt(x,R)},i.set(p,_),p.addEventListener("dispose",F)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)b.getUniforms().setValue(e,"morphTexture",c.morphTexture,t);else{let u=0;for(let T=0;T<S.length;T++)u+=S[T];const v=p.morphTargetsRelative?1:1-u;b.getUniforms().setValue(e,"morphTargetBaseInfluence",v),b.getUniforms().setValue(e,"morphTargetInfluences",S)}b.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),b.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:o}}function hf(e,n,t,i,r){let o=new WeakMap;function c(S){const P=r.render.frame,w=S.geometry,_=n.get(S,w);if(o.get(_)!==P&&(n.update(_),o.set(_,P)),S.isInstancedMesh&&(S.hasEventListener("dispose",b)===!1&&S.addEventListener("dispose",b),o.get(S)!==P&&(t.update(S.instanceMatrix,e.ARRAY_BUFFER),S.instanceColor!==null&&t.update(S.instanceColor,e.ARRAY_BUFFER),o.set(S,P))),S.isSkinnedMesh){const u=S.skeleton;o.get(u)!==P&&(u.update(),o.set(u,P))}return _}function p(){o=new WeakMap}function b(S){const P=S.target;P.removeEventListener("dispose",b),i.releaseStatesOfObject(P),t.remove(P.instanceMatrix),P.instanceColor!==null&&t.remove(P.instanceColor)}return{update:c,dispose:p}}const mf={[hr]:"LINEAR_TONE_MAPPING",[pr]:"REINHARD_TONE_MAPPING",[ur]:"CINEON_TONE_MAPPING",[dr]:"ACES_FILMIC_TONE_MAPPING",[fr]:"AGX_TONE_MAPPING",[cr]:"NEUTRAL_TONE_MAPPING",[lr]:"CUSTOM_TONE_MAPPING"};function _f(e,n,t,i,r,o){const c=new zt(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,b=null,S=null;const P=new qn;P.setAttribute("position",new Ui([-1,3,0,-1,-1,0,3,-1,0],3)),P.setAttribute("uv",new Ui([0,2,0,0,2,0],2));const w=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new rt(P,w),u=new Za(-1,1,1,-1,0,1);let v=null,T=null,d=!1,s,m=null,M=[],x=!1;this.setSize=function(R,E){c.setSize(R,E),p!==null&&p.setSize(R,E),b!==null&&b.setSize(R,E);for(let a=0;a<M.length;a++){const h=M[a];h.setSize&&h.setSize(R,E)}},this.setEffects=function(R){M=R,x=M.length>0&&M[0].isRenderPass===!0;const E=c.width,a=c.height;M.length>0&&p===null&&(p=new zt(E,a,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),b=new zt(E,a,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));const h=r===!0&&M.some(F=>F.needsDepthTexture===!0);h!==(c.depthTexture!==null)&&(h===!0&&S===null&&(S=new Dn(E,a),o===!0&&(S.format=sn,S.type=En)),c.dispose(),c.depthTexture=h?S:null,c.resolveDepthBuffer=h,c.storeMultisampledDepthBuffer=h);for(let F=0;F<M.length;F++){const U=M[F];U.setSize&&U.setSize(E,a),h&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(S)}},this.begin=function(R,E){if(d||R.toneMapping===qt&&M.length===0)return!1;if(m=E,E!==null){const a=E.width,h=E.height;(c.width!==a||c.height!==h)&&this.setSize(a,h)}return x===!1&&R.setRenderTarget(c),s=R.toneMapping,R.toneMapping=qt,!0},this.hasRenderPass=function(){return x},this.end=function(R,E){R.toneMapping=s,d=!0;let a=c,h=p;for(let F=0;F<M.length;F++){const U=M[F];U.enabled!==!1&&(U.render(R,h,a,E),U.needsSwap!==!1&&(a=h,h=h===p?b:p))}if(v!==R.outputColorSpace||T!==R.toneMapping){v=R.outputColorSpace,T=R.toneMapping,w.defines={},it.getTransfer(v)===Ke&&(w.defines.SRGB_TRANSFER="");const F=mf[T];F&&(w.defines[F]=""),w.needsUpdate=!0}w.uniforms.tDiffuse.value=a.texture,R.setRenderTarget(m),R.render(_,u),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){c.dispose(),p!==null&&p.dispose(),b!==null&&b.dispose(),P.dispose(),w.dispose()}}const br=new jo,Cr=new Dn(1,1),Pr=new Ka(1),wr=new or,Lr=new Jo,Dr=new ir,Ta=[],Aa=[],Ra=new Float32Array(16),ba=new Float32Array(9),Ca=new Float32Array(4);function Mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let o=Ta[r];if(o===void 0&&(o=new Float32Array(r),Ta[r]=o),n!==0){i.toArray(o,0);for(let c=1,p=0;c!==n;++c)p+=t,e[c].toArray(o,p)}return o}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Kn(e,n){let t=Aa[n];t===void 0&&(t=new Int32Array(n),Aa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function gf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function Ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function Mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;Ca.set(i),e.uniformMatrix2fv(this.addr,!1,Ca),ft(t,i)}}function xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;ba.set(i),e.uniformMatrix3fv(this.addr,!1,ba),ft(t,i)}}function Tf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;Ra.set(i),e.uniformMatrix4fv(this.addr,!1,Ra),ft(t,i)}}function Af(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function Cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function Pf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function Lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function Df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function Zn(e){return e.version===0&&(e.compareFunction=qa,e.needsUpdate=!0),e}function Uf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=Zn(Cr):o=br,t.setTexture2D(n||o,r)}function If(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Lr,r)}function Nf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Zn(Pr):o=Dr,t.setTextureCube(n||o,r)}function yf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||wr,r)}function Of(e){switch(e){case 5126:return gf;case 35664:return vf;case 35665:return Sf;case 35666:return Ef;case 35674:return Mf;case 35675:return xf;case 35676:return Tf;case 5124:case 35670:return Af;case 35667:case 35671:return Rf;case 35668:case 35672:return bf;case 35669:case 35673:return Cf;case 5125:return Pf;case 36294:return wf;case 36295:return Lf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return yf}}function Ff(e,n){e.uniform1fv(this.addr,n)}function Bf(e,n){const t=Mn(n,this.size,2);e.uniform2fv(this.addr,t)}function Gf(e,n){const t=Mn(n,this.size,3);e.uniform3fv(this.addr,t)}function Hf(e,n){const t=Mn(n,this.size,4);e.uniform4fv(this.addr,t)}function Vf(e,n){const t=Mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Wf(e,n){const t=Mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function zf(e,n){const t=Mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function kf(e,n){e.uniform1iv(this.addr,n)}function Xf(e,n){e.uniform2iv(this.addr,n)}function Yf(e,n){e.uniform3iv(this.addr,n)}function qf(e,n){e.uniform4iv(this.addr,n)}function Kf(e,n){e.uniform1uiv(this.addr,n)}function Zf(e,n){e.uniform2uiv(this.addr,n)}function $f(e,n){e.uniform3uiv(this.addr,n)}function Qf(e,n){e.uniform4uiv(this.addr,n)}function Jf(e,n,t){const i=this.cache,r=n.length,o=Kn(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),ft(i,o));let c;this.type===e.SAMPLER_2D_SHADOW?c=Zn(Cr):c=br;for(let p=0;p!==r;++p)t.setTexture2D(n[p]||c,o[p])}function jf(e,n,t){const i=this.cache,r=n.length,o=Kn(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),ft(i,o));for(let c=0;c!==r;++c)t.setTexture3D(n[c]||Lr,o[c])}function ed(e,n,t){const i=this.cache,r=n.length,o=Kn(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),ft(i,o));let c;this.type===e.SAMPLER_CUBE_SHADOW?c=Zn(Pr):c=Dr;for(let p=0;p!==r;++p)t.setTextureCube(n[p]||c,o[p])}function td(e,n,t){const i=this.cache,r=n.length,o=Kn(t,r);ct(i,o)||(e.uniform1iv(this.addr,o),ft(i,o));for(let c=0;c!==r;++c)t.setTexture2DArray(n[c]||wr,o[c])}function nd(e){switch(e){case 5126:return Ff;case 35664:return Bf;case 35665:return Gf;case 35666:return Hf;case 35674:return Vf;case 35675:return Wf;case 35676:return zf;case 5124:case 35670:return kf;case 35667:case 35671:return Xf;case 35668:case 35672:return Yf;case 35669:case 35673:return qf;case 5125:return Kf;case 36294:return Zf;case 36295:return $f;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return ed;case 36289:case 36303:case 36311:case 36292:return td}}class id{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Of(t.type)}}class ad{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nd(t.type)}}class rd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let o=0,c=r.length;o!==c;++o){const p=r[o];p.setValue(n,t[p.id],i)}}}const li=/(\w+)(\])?(\[|\.)?/g;function Pa(e,n){e.seq.push(n),e.map[n.id]=n}function od(e,n,t){const i=e.name,r=i.length;for(li.lastIndex=0;;){const o=li.exec(i),c=li.lastIndex;let p=o[1];const b=o[2]==="]",S=o[3];if(b&&(p=p|0),S===void 0||S==="["&&c+2===r){Pa(t,S===void 0?new id(p,e,n):new ad(p,e,n));break}else{let w=t.map[p];w===void 0&&(w=new rd(p),Pa(t,w)),t=w}}}class kn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const p=n.getActiveUniform(t,c),b=n.getUniformLocation(t,p.name);od(p,b,this)}const r=[],o=[];for(const c of this.seq)c.type===n.SAMPLER_2D_SHADOW||c.type===n.SAMPLER_CUBE_SHADOW||c.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(c):o.push(c);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let o=0,c=t.length;o!==c;++o){const p=t[o],b=i[p.id];b.needsUpdate!==!1&&p.setValue(n,b.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,o=n.length;r!==o;++r){const c=n[r];c.id in t&&i.push(c)}return i}}function wa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const sd=37297;let ld=0;function cd(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let c=r;c<o;c++){const p=c+1;i.push(`${p===n?">":" "} ${p}: ${t[c]}`)}return i.join(`
`)}const La=new Be;function fd(e){it._getMatrix(La,it.workingColorSpace,e);const n=`mat3( ${La.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case sr:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Da(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const p=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+cd(e.getShaderSource(n),p)}else return o}function dd(e,n){const t=fd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ud={[hr]:"Linear",[pr]:"Reinhard",[ur]:"Cineon",[dr]:"ACESFilmic",[fr]:"AgX",[cr]:"Neutral",[lr]:"Custom"};function pd(e,n){const t=ud[n];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hn=new Ce;function hd(){it.getLuminanceCoefficients(Hn);const e=Hn.x.toFixed(4),n=Hn.y.toFixed(4),t=Hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function md(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pn).join(`
`)}function _d(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function gd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=e.getActiveAttrib(n,r),c=o.name;let p=1;o.type===e.FLOAT_MAT2&&(p=2),o.type===e.FLOAT_MAT3&&(p=3),o.type===e.FLOAT_MAT4&&(p=4),t[c]={type:o.type,location:e.getAttribLocation(n,c),locationSize:p}}return t}function Pn(e){return e!==""}function Ua(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Ia(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const vd=/^[ \t]*#include +<([\w\d./]+)>/gm;function mi(e){return e.replace(vd,Sd)}function Sd(e,n){const t=Ne[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return mi(t)}const Ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Na(e){return e.replace(Ed,Md)}function Md(e,n,t,i){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ya(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const xd={[Vn]:"SHADOWMAP_TYPE_PCF",[bn]:"SHADOWMAP_TYPE_VSM"};function Td(e){return xd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ad={[Ln]:"ENVMAP_MODE_REFRACTION"};function Rd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ad[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bd={[Qo]:"ENVMAP_BLENDING_MULTIPLY",[$o]:"ENVMAP_BLENDING_MIX",[Zo]:"ENVMAP_BLENDING_ADD"};function Cd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bd[e.combine]||"ENVMAP_BLENDING_NONE"}function Pd(e,n,t,i){const r=e.getContext(),o=t.defines;let c=t.vertexShader,p=t.fragmentShader;const b=Td(t),S=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",P=Rd(t),w=Cd(t),_=md(t),u=_d(o),v=r.createProgram();let T,d,s=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Pn).join(`
`),T.length>0&&(T+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Pn).join(`
`),d.length>0&&(d+=`
`)):(T=[ya(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+P:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),d=[ya(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+S:"",t.envMap?"#define "+P:"",t.envMap?"#define "+w:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qt?"#define TONE_MAPPING":"",t.toneMapping!==qt?Ne.tonemapping_pars_fragment:"",t.toneMapping!==qt?pd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,dd("linearToOutputTexel",t.outputColorSpace),hd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pn).join(`
`)),c=mi(c),c=Ua(c,t),c=Ia(c,t),p=mi(p),p=Ua(p,t),p=Ia(p,t),c=Na(c),p=Na(p),t.isRawShaderMaterial!==!0&&(s=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,d=["#define varying in",t.glslVersion===ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const m=s+T+c,M=s+d+p,x=wa(r,r.VERTEX_SHADER,m),R=wa(r,r.FRAGMENT_SHADER,M);r.attachShader(v,x),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(U){if(e.debug.checkShaderErrors){const y=r.getProgramInfoLog(v)||"",G=r.getShaderInfoLog(x)||"",$=r.getShaderInfoLog(R)||"",L=y.trim(),k=G.trim(),W=$.trim();let H=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,v,x,R);else{const Z=Da(r,x,"vertex"),J=Da(r,R,"fragment");et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+L+`
`+Z+`
`+J)}else L!==""?ze("WebGLProgram: Program Info Log:",L):(k===""||W==="")&&(ne=!1);ne&&(U.diagnostics={runnable:H,programLog:L,vertexShader:{log:k,prefix:T},fragmentShader:{log:W,prefix:d}})}r.deleteShader(x),r.deleteShader(R),a=new kn(r,v),h=gd(r,v)}let a;this.getUniforms=function(){return a===void 0&&E(this),a};let h;this.getAttributes=function(){return h===void 0&&E(this),h};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(v,sd)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ld++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=R,this}let wd=0;class Ld{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Dd(n),t.set(n,i)),i}}class Dd{constructor(n){this.id=wd++,this.code=n,this.usedTimes=0}}function Ud(e){return e===Sn||e===pi||e===hi}function Id(e,n,t,i,r,o){const c=new qo,p=new Ld,b=new Set,S=[],P=new Map,w=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(a){return b.add(a),a===0?"uv":`uv${a}`}function v(a,h,F,U,y,G){const $=U.fog,L=y.geometry,k=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?U.environment:null,W=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,H=n.get(a.envMap||k,W),ne=_[a.type];let Z=i.precision;a.precision!==null&&(Z=i.getMaxPrecision(a.precision),Z!==a.precision&&ze("WebGLProgram.getParameters:",a.precision,"not supported, using",Z,"instead."));const J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=J!==void 0?J.length:0;let xe=0;L.morphAttributes.position!==void 0&&(xe=1),L.morphAttributes.normal!==void 0&&(xe=2),L.morphAttributes.color!==void 0&&(xe=3);let Ue,X,de,_e;if(ne){const ue=Vt[ne];Ue=ue.vertexShader,X=ue.fragmentShader}else{Ue=a.vertexShader,X=a.fragmentShader;const ue=p.getVertexShaderStage(a),We=p.getFragmentShaderStage(a);p.update(a,ue,We),de=ue.id,_e=We.id}const Ae=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),we=y.isInstancedMesh===!0,tt=y.isBatchedMesh===!0,be=!!a.map,ke=!!a.matcap,Ge=!!H,ye=Ge&&H.isPMREMTexture===!0,dt=!!a.aoMap,at=!!a.lightMap,vt=!!a.bumpMap&&a.wireframe===!1,Ze=!!a.normalMap,wt=!!a.displacementMap,ot=!!a.emissiveMap,Rt=!!a.metalnessMap,ut=!!a.roughnessMap,Dt=a.anisotropy>0,D=a.clearcoat>0,Ut=a.diffuseRoughness>0,Je=a.dispersion>0,je=a.retroreflectivity>0,fe=a.iridescence>0,lt=a.sheen>0,Re=a.transmission>0,Pe=Dt&&!!a.anisotropyMap,g=D&&!!a.clearcoatMap,l=D&&!!a.clearcoatNormalMap,N=D&&!!a.clearcoatRoughnessMap,Q=Ut&&!!a.diffuseRoughnessMap,K=fe&&!!a.iridescenceMap,ie=fe&&!!a.iridescenceThicknessMap,le=lt&&!!a.sheenColorMap,z=lt&&!!a.sheenRoughnessMap,Y=!!a.specularMap,re=!!a.specularColorMap,A=!!a.specularIntensityMap,q=Re&&!!a.transmissionMap,V=Re&&!!a.thicknessMap,oe=!!a.gradientMap,te=!!a.alphaMap,ae=a.alphaTest>0,Me=!!a.alphaHash,Ie=!!a.extensions;let j=qt;a.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(j=e.toneMapping);const Te=ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,De={shaderID:ne,shaderType:a.type,shaderName:a.name,vertexShader:Ue,fragmentShader:X,defines:a.defines,customVertexShaderID:de,customFragmentShaderID:_e,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:Z,batching:tt,batchingColor:tt&&y._colorsTexture!==null,instancing:we,instancingColor:we&&y.instanceColor!==null,instancingMorph:we&&y.morphTexture!==null,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:be,matcap:ke,envMap:Ge,envMapMode:Ge&&H.mapping,envMapPMREM:ye,envMapMaxLod:ye?Te.length-1:null,envMapSize:ye?Te[0].width:null,aoMap:dt,lightMap:at,bumpMap:vt,normalMap:Ze,displacementMap:wt,emissiveMap:ot,normalMapObjectSpace:Ze&&a.normalMapType===Fo,normalMapTangentSpace:Ze&&a.normalMapType===Fi,packedNormalMap:Ze&&a.normalMapType===Fi&&Ud(a.normalMap.format),metalnessMap:Rt,roughnessMap:ut,anisotropy:Dt,anisotropyMap:Pe,clearcoat:D,clearcoatMap:g,clearcoatNormalMap:l,clearcoatRoughnessMap:N,diffuseRoughness:Ut,diffuseRoughnessMap:Q,dispersion:Je,retroreflection:je,iridescence:fe,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:lt,sheenColorMap:le,sheenRoughnessMap:z,specularMap:Y,specularColorMap:re,specularIntensityMap:A,transmission:Re,transmissionMap:q,thicknessMap:V,gradientMap:oe,opaque:a.transparent===!1&&a.blending===zn&&a.alphaToCoverage===!1,alphaMap:te,alphaTest:ae,alphaHash:Me,combine:a.combine,mapUv:be&&u(a.map.channel),aoMapUv:dt&&u(a.aoMap.channel),lightMapUv:at&&u(a.lightMap.channel),bumpMapUv:vt&&u(a.bumpMap.channel),normalMapUv:Ze&&u(a.normalMap.channel),displacementMapUv:wt&&u(a.displacementMap.channel),emissiveMapUv:ot&&u(a.emissiveMap.channel),metalnessMapUv:Rt&&u(a.metalnessMap.channel),roughnessMapUv:ut&&u(a.roughnessMap.channel),anisotropyMapUv:Pe&&u(a.anisotropyMap.channel),clearcoatMapUv:g&&u(a.clearcoatMap.channel),clearcoatNormalMapUv:l&&u(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&u(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&u(a.diffuseRoughnessMap.channel),iridescenceMapUv:K&&u(a.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&u(a.iridescenceThicknessMap.channel),sheenColorMapUv:le&&u(a.sheenColorMap.channel),sheenRoughnessMapUv:z&&u(a.sheenRoughnessMap.channel),specularMapUv:Y&&u(a.specularMap.channel),specularColorMapUv:re&&u(a.specularColorMap.channel),specularIntensityMapUv:A&&u(a.specularIntensityMap.channel),transmissionMapUv:q&&u(a.transmissionMap.channel),thicknessMapUv:V&&u(a.thicknessMap.channel),alphaMapUv:te&&u(a.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ze||Dt),vertexNormals:!!L.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!L.attributes.uv&&(be||te),fog:!!$,useFog:a.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||L.attributes.normal===void 0&&Ze===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:w,reversedDepthBuffer:me,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:xe,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:G.filter(ue=>ue.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&F.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:be&&a.map.isVideoTexture===!0&&it.getTransfer(a.map.colorSpace)===Ke,decodeVideoTextureEmissive:ot&&a.emissiveMap.isVideoTexture===!0&&it.getTransfer(a.emissiveMap.colorSpace)===Ke,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===yt,flipSided:a.side===xt,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ie&&a.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&a.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:a.customProgramCacheKey()};return De.vertexUv1s=b.has(1),De.vertexUv2s=b.has(2),De.vertexUv3s=b.has(3),b.clear(),De}function T(a){const h=[];if(a.shaderID?h.push(a.shaderID):(h.push(a.customVertexShaderID),h.push(a.customFragmentShaderID)),a.defines!==void 0)for(const F in a.defines)h.push(F),h.push(a.defines[F]);return a.isRawShaderMaterial===!1&&(d(h,a),s(h,a),h.push(e.outputColorSpace)),h.push(a.customProgramCacheKey),h.join()}function d(a,h){a.push(h.precision),a.push(h.outputColorSpace),a.push(h.envMapMode),a.push(h.envMapPMREM),a.push(h.envMapMaxLod),a.push(h.envMapSize),a.push(h.mapUv),a.push(h.alphaMapUv),a.push(h.lightMapUv),a.push(h.aoMapUv),a.push(h.bumpMapUv),a.push(h.normalMapUv),a.push(h.displacementMapUv),a.push(h.emissiveMapUv),a.push(h.metalnessMapUv),a.push(h.roughnessMapUv),a.push(h.anisotropyMapUv),a.push(h.clearcoatMapUv),a.push(h.clearcoatNormalMapUv),a.push(h.clearcoatRoughnessMapUv),a.push(h.diffuseRoughnessMapUv),a.push(h.iridescenceMapUv),a.push(h.iridescenceThicknessMapUv),a.push(h.sheenColorMapUv),a.push(h.sheenRoughnessMapUv),a.push(h.specularMapUv),a.push(h.specularColorMapUv),a.push(h.specularIntensityMapUv),a.push(h.transmissionMapUv),a.push(h.thicknessMapUv),a.push(h.combine),a.push(h.fogExp2),a.push(h.sizeAttenuation),a.push(h.morphTargetsCount),a.push(h.numSunLights),a.push(h.numDirLights),a.push(h.numPointLights),a.push(h.numSpotLights),a.push(h.numSpotLightMaps),a.push(h.numHemiLights),a.push(h.numRectAreaLights),a.push(h.numSunLightShadows),a.push(h.numDirLightShadows),a.push(h.numPointLightShadows),a.push(h.numSpotLightShadows),a.push(h.numSpotLightShadowsWithMaps),a.push(h.numLightProbes),a.push(h.numLightProbeGrids),a.push(h.shadowMapType),a.push(h.toneMapping),a.push(h.numClippingPlanes),a.push(h.numClipIntersection),a.push(h.depthPacking)}function s(a,h){c.disableAll(),h.instancing&&c.enable(0),h.instancingColor&&c.enable(1),h.instancingMorph&&c.enable(2),h.matcap&&c.enable(3),h.envMap&&c.enable(4),h.normalMapObjectSpace&&c.enable(5),h.normalMapTangentSpace&&c.enable(6),h.clearcoat&&c.enable(7),h.iridescence&&c.enable(8),h.alphaTest&&c.enable(9),h.vertexColors&&c.enable(10),h.vertexAlphas&&c.enable(11),h.vertexUv1s&&c.enable(12),h.vertexUv2s&&c.enable(13),h.vertexUv3s&&c.enable(14),h.vertexTangents&&c.enable(15),h.anisotropy&&c.enable(16),h.alphaHash&&c.enable(17),h.batching&&c.enable(18),h.dispersion&&c.enable(19),h.retroreflection&&c.enable(24),h.diffuseRoughness&&c.enable(25),h.batchingColor&&c.enable(20),h.gradientMap&&c.enable(21),h.packedNormalMap&&c.enable(22),h.vertexNormals&&c.enable(23),a.push(c.mask),c.disableAll(),h.fog&&c.enable(0),h.useFog&&c.enable(1),h.flatShading&&c.enable(2),h.logarithmicDepthBuffer&&c.enable(3),h.reversedDepthBuffer&&c.enable(4),h.skinning&&c.enable(5),h.morphTargets&&c.enable(6),h.morphNormals&&c.enable(7),h.morphColors&&c.enable(8),h.premultipliedAlpha&&c.enable(9),h.shadowMapEnabled&&c.enable(10),h.doubleSided&&c.enable(11),h.flipSided&&c.enable(12),h.useDepthPacking&&c.enable(13),h.dithering&&c.enable(14),h.transmission&&c.enable(15),h.sheen&&c.enable(16),h.opaque&&c.enable(17),h.pointsUvs&&c.enable(18),h.decodeVideoTexture&&c.enable(19),h.decodeVideoTextureEmissive&&c.enable(20),h.alphaToCoverage&&c.enable(21),h.numLightProbeGrids>0&&c.enable(22),h.hasPositionAttribute&&c.enable(23),a.push(c.mask)}function m(a){const h=_[a.type];let F;if(h){const U=Vt[h];F=Oo.clone(U.uniforms)}else F=a.uniforms;return F}function M(a,h){let F=P.get(h);return F!==void 0?++F.usedTimes:(F=new Pd(e,h,a,r),S.push(F),P.set(h,F)),F}function x(a){if(--a.usedTimes===0){const h=S.indexOf(a);S[h]=S[S.length-1],S.pop(),P.delete(a.cacheKey),a.destroy()}}function R(a){p.remove(a)}function E(){p.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:m,acquireProgram:M,releaseProgram:x,releaseShaderCache:R,programs:S,dispose:E}}function Nd(){let e=new WeakMap;function n(c){return e.has(c)}function t(c){let p=e.get(c);return p===void 0&&(p={},e.set(c,p)),p}function i(c){e.delete(c)}function r(c,p,b){e.get(c)[p]=b}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:o}}function yd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Oa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Fa(){const e=[];let n=0;const t=[],i=[],r=[];function o(){n=0,t.length=0,i.length=0,r.length=0}function c(_){let u=0;return _.isInstancedMesh&&(u+=2),_.isSkinnedMesh&&(u+=1),u}function p(_,u,v,T,d,s){let m=e[n];return m===void 0?(m={id:_.id,object:_,geometry:u,material:v,materialVariant:c(_),groupOrder:T,renderOrder:_.renderOrder,z:d,group:s},e[n]=m):(m.id=_.id,m.object=_,m.geometry=u,m.material=v,m.materialVariant=c(_),m.groupOrder=T,m.renderOrder=_.renderOrder,m.z=d,m.group=s),n++,m}function b(_,u,v,T,d,s,m){m.reversedDepth===!0&&(d=-d);const M=p(_,u,v,T,d,s);v.transmission>0?i.push(M):v.transparent===!0?r.push(M):t.push(M)}function S(_,u,v,T,d,s){const m=p(_,u,v,T,d,s);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):t.unshift(m)}function P(_,u){t.length>1&&t.sort(_||yd),i.length>1&&i.sort(u||Oa),r.length>1&&r.sort(u||Oa)}function w(){for(let _=n,u=e.length;_<u;_++){const v=e[_];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:b,unshift:S,finish:w,sort:P}}function Od(){let e=new WeakMap;function n(i,r){const o=e.get(i);let c;return o===void 0?(c=new Fa,e.set(i,[c])):r>=o.length?(c=new Fa,o.push(c)):c=o[r],c}function t(){e=new WeakMap}return{get:n,dispose:t}}function Fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ce,color:new Xe};break;case"SpotLight":t={position:new Ce,direction:new Ce,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ce,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ce,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new Ce,halfWidth:new Ce,halfHeight:new Ce};break}return e[n.id]=t,t}}}function Bd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Gd=0;function Hd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Vd(e){const n=new Fd,t=Bd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let S=0;S<9;S++)i.probe.push(new Ce);const r=new Ce,o=new gn,c=new gn;function p(S){let P=0,w=0,_=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let u=0,v=0,T=0,d=0,s=0,m=0,M=0,x=0,R=0,E=0,a=0,h=0,F=0,U=0;S.sort(Hd);for(let G=0,$=S.length;G<$;G++){const L=S[G],k=L.color,W=L.intensity,H=L.distance;let ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Sn?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)P+=k.r*W,w+=k.g*W,_+=k.b*W;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],W);U++}else if(L.isSunLight){const Z=n.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[v]=ee,i.sunShadowMap[v]=ne;const xe=J.getViewportCount();for(let Ue=0;Ue<xe;Ue++)i.sunShadowMatrix[T+Ue]=J.getMatrix(Ue),i.sunShadowCascade[T+Ue]=J._cascadeData[Ue];T+=xe,v++}i.sun[u]=Z,u++}else if(L.isDirectionalLight){const Z=n.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.directionalShadow[d]=ee,i.directionalShadowMap[d]=ne,i.directionalShadowMatrix[d]=L.shadow.matrix,R++}i.directional[d]=Z,d++}else if(L.isSpotLight){const Z=n.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(k).multiplyScalar(W),Z.distance=H,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[m]=Z;const J=L.shadow;if(L.map&&(i.spotLightMap[h]=L.map,h++,J.updateMatrices(L),L.castShadow&&F++),i.spotLightMatrix[m]=J.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.spotShadow[m]=ee,i.spotShadowMap[m]=ne,a++}m++}else if(L.isRectAreaLight){const Z=n.get(L);Z.color.copy(k).multiplyScalar(W),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=Z,M++}else if(L.isPointLight){const Z=n.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){const J=L.shadow,ee=t.get(L);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,i.pointShadow[s]=ee,i.pointShadowMap[s]=ne,i.pointShadowMatrix[s]=L.shadow.matrix,E++}i.point[s]=Z,s++}else if(L.isHemisphereLight){const Z=n.get(L);Z.skyColor.copy(L.color).multiplyScalar(W),Z.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[x]=Z,x++}}M>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=P,i.ambient[1]=w,i.ambient[2]=_;const y=i.hash;(y.sunLength!==u||y.directionalLength!==d||y.pointLength!==s||y.spotLength!==m||y.rectAreaLength!==M||y.hemiLength!==x||y.numSunShadows!==v||y.numDirectionalShadows!==R||y.numPointShadows!==E||y.numSpotShadows!==a||y.numSpotMaps!==h||y.numLightProbes!==U)&&(i.sun.length=u,i.directional.length=d,i.spot.length=m,i.rectArea.length=M,i.point.length=s,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=a,i.spotShadowMap.length=a,i.spotLightMatrix.length=a+h-F,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=U,y.sunLength=u,y.directionalLength=d,y.pointLength=s,y.spotLength=m,y.rectAreaLength=M,y.hemiLength=x,y.numSunShadows=v,y.numDirectionalShadows=R,y.numPointShadows=E,y.numSpotShadows=a,y.numSpotMaps=h,y.numLightProbes=U,i.version=Gd++)}function b(S,P){let w=0,_=0,u=0,v=0,T=0,d=0;const s=P.matrixWorldInverse;for(let m=0,M=S.length;m<M;m++){const x=S[m];if(x.isSunLight){const R=i.sun[w];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(s),w++}else if(x.isDirectionalLight){const R=i.directional[_];R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(s),_++}else if(x.isSpotLight){const R=i.spot[v];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(s),R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(s),v++}else if(x.isRectAreaLight){const R=i.rectArea[T];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(s),c.identity(),o.copy(x.matrixWorld),o.premultiply(s),c.extractRotation(o),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(c),R.halfHeight.applyMatrix4(c),T++}else if(x.isPointLight){const R=i.point[u];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(s),u++}else if(x.isHemisphereLight){const R=i.hemi[d];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(s),d++}}}return{setup:p,setupView:b,state:i}}function Ba(e){const n=new Vd(e),t=[],i=[],r=[];function o(w){P.camera=w,t.length=0,i.length=0,r.length=0}function c(w){w.isLightProbeGrid?r.push(w):t.push(w)}function p(w){i.push(w)}function b(){n.setup(t),r.sort((w,_)=>w.priority-_.priority||w.id-_.id)}function S(w){n.setupView(t,w)}const P={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:P,setupLights:b,setupLightsView:S,pushLight:c,pushShadow:p}}function Wd(e){let n=new WeakMap;function t(r,o=0){const c=n.get(r);let p;return c===void 0?(p=new Ba(e),n.set(r,[p])):o>=c.length?(p=new Ba(e),c.push(p)):p=c[o],p}function i(){n=new WeakMap}return{get:t,dispose:i}}const zd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xd=[new Ce(1,0,0),new Ce(-1,0,0),new Ce(0,1,0),new Ce(0,-1,0),new Ce(0,0,1),new Ce(0,0,-1)],Yd=[new Ce(0,-1,0),new Ce(0,-1,0),new Ce(0,0,1),new Ce(0,0,-1),new Ce(0,-1,0),new Ce(0,-1,0)],Ga=new gn,An=new Ce,ci=new Ce;function qd(e,n,t){let i=new ka;const r=new mt,o=new mt,c=new Pt,p=new _o,b=new go,S={},P=t.maxTextureSize,w={[vn]:xt,[xt]:vn,[yt]:yt},_=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:zd,fragmentShader:kd}),u=_.clone();u.defines.HORIZONTAL_PASS=1;const v=new qn;v.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new rt(v,_),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn;let s=this.type;this.render=function(E,a,h){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===vo&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vn);const F=e.getRenderTarget(),U=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),G=e.state;G.setBlending(_n),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const $=s!==this.type;$&&a.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=E.length;L<k;L++){const W=E[L],H=W.shadow;if(H===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ne=H.getFrameExtents();r.multiply(ne),o.copy(H.mapSize),(r.x>P||r.y>P)&&(r.x>P&&(o.x=Math.floor(P/ne.x),r.x=o.x*ne.x,H.mapSize.x=o.x),r.y>P&&(o.y=Math.floor(P/ne.y),r.y=o.y*ne.y,H.mapSize.y=o.y));const Z=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||$===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===bn){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zt(r.x,r.y,{format:Sn,type:Kt,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Dn(r.x,r.y,Qt),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Un,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else W.isPointLight?(H.map=new _i(r.x),H.map.depthTexture=new Ka(r.x,cn)):(H.map=new zt(r.x,r.y),H.map.depthTexture=new Dn(r.x,r.y,cn)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Un,this.type===Vn?(H.map.depthTexture.compareFunction=Z?Xa:Ya,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const J=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,h);const ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:h.layers;for(let xe=0;xe<J;xe++){const Ue=H.getCamera(xe);if(W.isPointLight){const X=H.camera,de=H.matrix,_e=W.distance||X.far;_e!==X.far&&(X.far=_e,X.updateProjectionMatrix()),An.setFromMatrixPosition(W.matrixWorld),X.position.copy(An),ci.copy(X.position),ci.add(Xd[xe]),X.up.copy(Yd[xe]),X.lookAt(ci),X.updateMatrixWorld(),de.makeTranslation(-An.x,-An.y,-An.z),Ga.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ga,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(H.map),e.clear());const X=H.getViewport(xe);c.set(o.x*X.x,o.y*X.y,o.x*X.z,o.y*X.w),G.viewport(c)}i=H.getFrustum(xe),x(a,h,Ue,W,ee,this.type)}H.isPointLightShadow!==!0&&this.type===bn&&m(H,h),H.needsUpdate=!1}s=this.type,d.needsUpdate=!1,e.setRenderTarget(F,U,y)};function m(E,a){const h=n.update(T);_.defines.VSM_SAMPLES!==E.blurSamples&&(_.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,_.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new zt(r.x,r.y,{format:Sn,type:Kt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),_.uniforms.shadow_pass.value=E.map.depthTexture,_.uniforms.resolution.value.set(E.map.width,E.map.height),_.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(a,null,h,_,T,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(a,null,h,u,T,null)}function M(E,a,h,F){let U=null;const y=h.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(y!==void 0)U=y;else if(U=h.isPointLight===!0?b:p,e.localClippingEnabled&&a.clipShadows===!0&&Array.isArray(a.clippingPlanes)&&a.clippingPlanes.length!==0||a.displacementMap&&a.displacementScale!==0||a.alphaMap&&a.alphaTest>0||a.map&&a.alphaTest>0||a.alphaToCoverage===!0){const G=U.uuid,$=a.uuid;let L=S[G];L===void 0&&(L={},S[G]=L);let k=L[$];k===void 0&&(k=U.clone(),L[$]=k,a.addEventListener("dispose",R)),U=k}if(U.visible=a.visible,U.wireframe=a.wireframe,F===bn?U.side=a.shadowSide!==null?a.shadowSide:a.side:U.side=a.shadowSide!==null?a.shadowSide:w[a.side],U.alphaMap=a.alphaMap,U.alphaTest=a.alphaToCoverage===!0?.5:a.alphaTest,U.map=a.map,U.clipShadows=a.clipShadows,U.clippingPlanes=a.clippingPlanes,U.clipIntersection=a.clipIntersection,U.displacementMap=a.displacementMap,U.displacementScale=a.displacementScale,U.displacementBias=a.displacementBias,U.wireframeLinewidth=a.wireframeLinewidth,U.linewidth=a.linewidth,h.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const G=e.properties.get(U);G.light=h}return U}function x(E,a,h,F,U,y){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===bn)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,E.matrixWorld);const L=n.update(E),k=E.material;if(Array.isArray(k)){const W=L.groups;for(let H=0,ne=W.length;H<ne;H++){const Z=W[H],J=k[Z.materialIndex];if(J&&J.visible){const ee=M(E,J,F,y);E.onBeforeShadow(e,E,a,h,L,ee,Z),e.renderBufferDirect(h,null,L,ee,E,Z),E.onAfterShadow(e,E,a,h,L,ee,Z)}}}else if(k.visible){const W=M(E,k,F,y);E.onBeforeShadow(e,E,a,h,L,W,null),e.renderBufferDirect(h,null,L,W,E,null),E.onAfterShadow(e,E,a,h,L,W,null)}}const $=E.children;for(let L=0,k=$.length;L<k;L++)x($[L],a,h,F,U,y)}function R(E){E.target.removeEventListener("dispose",R);for(const h in S){const F=S[h],U=E.target.uuid;U in F&&(F[U].dispose(),delete F[U])}}}function Kd(e,n){function t(){let A=!1;const q=new Pt;let V=null;const oe=new Pt(0,0,0,0);return{setMask:function(te){V!==te&&!A&&(e.colorMask(te,te,te,te),V=te)},setLocked:function(te){A=te},setClear:function(te,ae,Me,Ie,j){j===!0&&(te*=Ie,ae*=Ie,Me*=Ie),q.set(te,ae,Me,Ie),oe.equals(q)===!1&&(e.clearColor(te,ae,Me,Ie),oe.copy(q))},reset:function(){A=!1,V=null,oe.set(-1,0,0,0)}}}function i(){let A=!1,q=!1,V=null,oe=null,te=null;return{setReversed:function(ae){if(q!==ae){const Me=n.get("EXT_clip_control");ae?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),q=ae;const Ie=te;te=null,this.setClear(Ie)}},getReversed:function(){return q},setTest:function(ae){ae?me(e.DEPTH_TEST):we(e.DEPTH_TEST)},setMask:function(ae){V!==ae&&!A&&(e.depthMask(ae),V=ae)},setFunc:function(ae){if(q&&(ae=es[ae]),oe!==ae){switch(ae){case Uo:e.depthFunc(e.NEVER);break;case Do:e.depthFunc(e.ALWAYS);break;case Lo:e.depthFunc(e.LESS);break;case Di:e.depthFunc(e.LEQUAL);break;case wo:e.depthFunc(e.EQUAL);break;case Po:e.depthFunc(e.GEQUAL);break;case Co:e.depthFunc(e.GREATER);break;case bo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=ae}},setLocked:function(ae){A=ae},setClear:function(ae){te!==ae&&(te=ae,q&&(ae=1-ae),e.clearDepth(ae))},reset:function(){A=!1,V=null,oe=null,te=null,q=!1}}}function r(){let A=!1,q=null,V=null,oe=null,te=null,ae=null,Me=null,Ie=null,j=null;return{setTest:function(Te){A||(Te?me(e.STENCIL_TEST):we(e.STENCIL_TEST))},setMask:function(Te){q!==Te&&!A&&(e.stencilMask(Te),q=Te)},setFunc:function(Te,De,ue){(V!==Te||oe!==De||te!==ue)&&(e.stencilFunc(Te,De,ue),V=Te,oe=De,te=ue)},setOp:function(Te,De,ue){(ae!==Te||Me!==De||Ie!==ue)&&(e.stencilOp(Te,De,ue),ae=Te,Me=De,Ie=ue)},setLocked:function(Te){A=Te},setClear:function(Te){j!==Te&&(e.clearStencil(Te),j=Te)},reset:function(){A=!1,q=null,V=null,oe=null,te=null,ae=null,Me=null,Ie=null,j=null}}}const o=new t,c=new i,p=new r;let b={};const S=new WeakMap;let P={},w={},_={},u=new WeakMap,v=[],T=null,d=!1,s=null,m=null,M=null,x=null,R=null,E=null,a=null,h=new Xe(0,0,0),F=0,U=!1,y=null,G=null,$=null,L=null,k=null;const W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ne=0;const Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=ne>=2);let J=null,ee={};const xe=e.getParameter(e.SCISSOR_BOX),Ue=e.getParameter(e.VIEWPORT),X=new Pt().fromArray(xe),de=new Pt().fromArray(Ue);function _e(A,q,V,oe){const te=new Uint8Array(4),ae=e.createTexture();e.bindTexture(A,ae),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Me=0;Me<V;Me++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(q,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,te):e.texImage2D(q+Me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,te);return ae}const Ae={};Ae[e.TEXTURE_2D]=_e(e.TEXTURE_2D,e.TEXTURE_2D,1),Ae[e.TEXTURE_CUBE_MAP]=_e(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[e.TEXTURE_2D_ARRAY]=_e(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ae[e.TEXTURE_3D]=_e(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),p.setClear(0),me(e.DEPTH_TEST),c.setFunc(Di),vt(!1),Ze(Ii),me(e.CULL_FACE),dt(_n);function me(A){P[A]!==!0&&(e.enable(A),P[A]=!0)}function we(A){P[A]!==!1&&(e.disable(A),P[A]=!1)}function tt(A,q){return _[A]!==q?(e.bindFramebuffer(A,q),_[A]=q,A===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=q),A===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=q),!0):!1}function be(A,q){let V=v,oe=!1;if(A){V=u.get(q),V===void 0&&(V=[],u.set(q,V));const te=A.textures;if(V.length!==te.length||V[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,Me=te.length;ae<Me;ae++)V[ae]=e.COLOR_ATTACHMENT0+ae;V.length=te.length,oe=!0}}else V[0]!==e.BACK&&(V[0]=e.BACK,oe=!0);oe&&e.drawBuffers(V)}function ke(A){return T!==A?(e.useProgram(A),T=A,!0):!1}const Ge={[Tn]:e.FUNC_ADD,[Xr]:e.FUNC_SUBTRACT,[kr]:e.FUNC_REVERSE_SUBTRACT};Ge[ts]=e.MIN,Ge[ns]=e.MAX;const ye={[oo]:e.ZERO,[ro]:e.ONE,[ao]:e.SRC_COLOR,[io]:e.SRC_ALPHA,[no]:e.SRC_ALPHA_SATURATE,[to]:e.DST_COLOR,[eo]:e.DST_ALPHA,[jr]:e.ONE_MINUS_SRC_COLOR,[Jr]:e.ONE_MINUS_SRC_ALPHA,[Qr]:e.ONE_MINUS_DST_COLOR,[$r]:e.ONE_MINUS_DST_ALPHA,[Zr]:e.CONSTANT_COLOR,[Kr]:e.ONE_MINUS_CONSTANT_COLOR,[qr]:e.CONSTANT_ALPHA,[Yr]:e.ONE_MINUS_CONSTANT_ALPHA};function dt(A,q,V,oe,te,ae,Me,Ie,j,Te){if(A===_n){d===!0&&(we(e.BLEND),d=!1);return}if(d===!1&&(me(e.BLEND),d=!0),A!==yo){if(A!==s||Te!==U){if((m!==Tn||R!==Tn)&&(e.blendEquation(e.FUNC_ADD),m=Tn,R=Tn),Te)switch(A){case zn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Oi:e.blendFunc(e.ONE,e.ONE);break;case yi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ni:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",A);break}else switch(A){case zn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Oi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yi:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ni:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",A);break}M=null,x=null,E=null,a=null,h.set(0,0,0),F=0,s=A,U=Te}return}te=te||q,ae=ae||V,Me=Me||oe,(q!==m||te!==R)&&(e.blendEquationSeparate(Ge[q],Ge[te]),m=q,R=te),(V!==M||oe!==x||ae!==E||Me!==a)&&(e.blendFuncSeparate(ye[V],ye[oe],ye[ae],ye[Me]),M=V,x=oe,E=ae,a=Me),(Ie.equals(h)===!1||j!==F)&&(e.blendColor(Ie.r,Ie.g,Ie.b,j),h.copy(Ie),F=j),s=A,U=!1}function at(A,q){A.side===yt?we(e.CULL_FACE):me(e.CULL_FACE);let V=A.side===xt;q&&(V=!V),vt(V),A.blending===zn&&A.transparent===!1?dt(_n):dt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),c.setFunc(A.depthFunc),c.setTest(A.depthTest),c.setMask(A.depthWrite),o.setMask(A.colorWrite);const oe=A.stencilWrite;p.setTest(oe),oe&&(p.setMask(A.stencilWriteMask),p.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),p.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ot(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):we(e.SAMPLE_ALPHA_TO_COVERAGE)}function vt(A){y!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),y=A)}function Ze(A){A!==Io?(me(e.CULL_FACE),A!==G&&(A===Ii?e.cullFace(e.BACK):A===No?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):we(e.CULL_FACE),G=A}function wt(A){A!==$&&(H&&e.lineWidth(A),$=A)}function ot(A,q,V){A?(me(e.POLYGON_OFFSET_FILL),(L!==q||k!==V)&&(L=q,k=V,c.getReversed()&&(q=-q,V=-V),e.polygonOffset(q,V))):we(e.POLYGON_OFFSET_FILL)}function Rt(A){A?me(e.SCISSOR_TEST):we(e.SCISSOR_TEST)}function ut(A){A===void 0&&(A=e.TEXTURE0+W-1),J!==A&&(e.activeTexture(A),J=A)}function Dt(A,q,V){V===void 0&&(J===null?V=e.TEXTURE0+W-1:V=J);let oe=ee[V];oe===void 0&&(oe={type:void 0,texture:void 0},ee[V]=oe),(oe.type!==A||oe.texture!==q)&&(J!==V&&(e.activeTexture(V),J=V),e.bindTexture(A,q||Ae[A]),oe.type=A,oe.texture=q)}function D(){const A=ee[J];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ut(){try{e.compressedTexImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function Je(){try{e.compressedTexImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function je(){try{e.texSubImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function fe(){try{e.texSubImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function lt(){try{e.compressedTexSubImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function Re(){try{e.compressedTexSubImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function Pe(){try{e.texStorage2D(...arguments)}catch(A){et("WebGLState:",A)}}function g(){try{e.texStorage3D(...arguments)}catch(A){et("WebGLState:",A)}}function l(){try{e.texImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function N(){try{e.texImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function Q(A){return w[A]!==void 0?w[A]:e.getParameter(A)}function K(A,q){w[A]!==q&&(e.pixelStorei(A,q),w[A]=q)}function ie(A){X.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),X.copy(A))}function le(A){de.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),de.copy(A))}function z(A,q){let V=S.get(q);V===void 0&&(V=new WeakMap,S.set(q,V));let oe=V.get(A);oe===void 0&&(oe=e.getUniformBlockIndex(q,A.name),e.uniformBlockBinding(q,oe,oe),V.set(A,oe))}function Y(A,q,V){const te=S.get(q).get(A);b[te]!==V&&(e.bindBufferBase(e.UNIFORM_BUFFER,te,V),b[te]=V)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),c.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),P={},w={},J=null,ee={},_={},b={},u=new WeakMap,v=[],T=null,d=!1,s=null,m=null,M=null,x=null,R=null,E=null,a=null,h=new Xe(0,0,0),F=0,U=!1,y=null,G=null,$=null,L=null,k=null,X.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),o.reset(),c.reset(),p.reset()}return{buffers:{color:o,depth:c,stencil:p},enable:me,disable:we,bindFramebuffer:tt,drawBuffers:be,useProgram:ke,setBlending:dt,setMaterial:at,setFlipSided:vt,setCullFace:Ze,setLineWidth:wt,setPolygonOffset:ot,setScissorTest:Rt,activeTexture:ut,bindTexture:Dt,unbindTexture:D,compressedTexImage2D:Ut,compressedTexImage3D:Je,texImage2D:l,texImage3D:N,pixelStorei:K,getParameter:Q,updateUBOMapping:z,uniformBlockBinding:Y,texStorage2D:Pe,texStorage3D:g,texSubImage2D:je,texSubImage3D:fe,compressedTexSubImage2D:lt,compressedTexSubImage3D:Re,scissor:ie,viewport:le,reset:re}}function Zd(e,n,t,i,r,o,c){const p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,b=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),S=new mt,P=new WeakMap,w=new Set;let _;const u=new WeakMap,v=new Set,T=new FinalizationRegistry(g=>v.delete(g));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function s(g,l){return d?new OffscreenCanvas(g,l):Ko("canvas")}function m(g,l,N){let Q=1;const K=Pe(g);if((K.width>N||K.height>N)&&(Q=N/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){const ie=Math.floor(Q*K.width),le=Math.floor(Q*K.height);_===void 0&&(_=s(ie,le));const z=l?s(ie,le):_;return z.width=ie,z.height=le,z.getContext("2d").drawImage(g,0,0,ie,le),ze("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+le+")."),z}else return"data"in g&&ze("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),g;return g}function M(g){return g.generateMipmaps}function x(g){e.generateMipmap(g)}function R(g){return g.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:g.isWebGL3DRenderTarget?e.TEXTURE_3D:g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(g,l,N,Q,K,ie=!1){if(g!==null){if(e[g]!==void 0)return e[g];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let le;Q&&(le=n.get("EXT_texture_norm16"),le||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=l;if(l===e.RED&&(N===e.FLOAT&&(z=e.R32F),N===e.HALF_FLOAT&&(z=e.R16F),N===e.UNSIGNED_BYTE&&(z=e.R8),N===e.UNSIGNED_SHORT&&le&&(z=le.R16_EXT),N===e.SHORT&&le&&(z=le.R16_SNORM_EXT)),l===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(z=e.R8UI),N===e.UNSIGNED_SHORT&&(z=e.R16UI),N===e.UNSIGNED_INT&&(z=e.R32UI),N===e.BYTE&&(z=e.R8I),N===e.SHORT&&(z=e.R16I),N===e.INT&&(z=e.R32I)),l===e.RG&&(N===e.FLOAT&&(z=e.RG32F),N===e.HALF_FLOAT&&(z=e.RG16F),N===e.UNSIGNED_BYTE&&(z=e.RG8),N===e.UNSIGNED_SHORT&&le&&(z=le.RG16_EXT),N===e.SHORT&&le&&(z=le.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(z=e.RG8UI),N===e.UNSIGNED_SHORT&&(z=e.RG16UI),N===e.UNSIGNED_INT&&(z=e.RG32UI),N===e.BYTE&&(z=e.RG8I),N===e.SHORT&&(z=e.RG16I),N===e.INT&&(z=e.RG32I)),l===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(z=e.RGB8UI),N===e.UNSIGNED_SHORT&&(z=e.RGB16UI),N===e.UNSIGNED_INT&&(z=e.RGB32UI),N===e.BYTE&&(z=e.RGB8I),N===e.SHORT&&(z=e.RGB16I),N===e.INT&&(z=e.RGB32I)),l===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),N===e.UNSIGNED_INT&&(z=e.RGBA32UI),N===e.BYTE&&(z=e.RGBA8I),N===e.SHORT&&(z=e.RGBA16I),N===e.INT&&(z=e.RGBA32I)),l===e.RGB&&(N===e.UNSIGNED_SHORT&&le&&(z=le.RGB16_EXT),N===e.SHORT&&le&&(z=le.RGB16_SNORM_EXT),N===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),l===e.RGBA){const Y=ie?sr:it.getTransfer(K);N===e.FLOAT&&(z=e.RGBA32F),N===e.HALF_FLOAT&&(z=e.RGBA16F),N===e.UNSIGNED_BYTE&&(z=Y===Ke?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT&&le&&(z=le.RGBA16_EXT),N===e.SHORT&&le&&(z=le.RGBA16_SNORM_EXT),N===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),z}function a(g,l){let N;return g?l===null||l===cn||l===En?N=e.DEPTH24_STENCIL8:l===Qt?N=e.DEPTH32F_STENCIL8:l===Yn&&(N=e.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===cn||l===En?N=e.DEPTH_COMPONENT24:l===Qt?N=e.DEPTH_COMPONENT32F:l===Yn&&(N=e.DEPTH_COMPONENT16),N}function h(g,l){return M(g)===!0||g.isFramebufferTexture&&g.minFilter!==on&&g.minFilter!==Bt?Math.log2(Math.max(l.width,l.height))+1:g.mipmaps.length>0?g.mipmaps.length:g.isCompressedTexture&&Array.isArray(g.image)?l.mipmaps.length:1}function F(g){const l=new WeakRef(g);i.get(g).__ref=l,v.add(l),T.register(g,l,l)}function U(g){const l=i.get(g).__ref;l!==void 0&&(v.delete(l),T.unregister(l))}function y(g){$(g.target)}function G(g){L(g.target)}function $(g){g.removeEventListener("dispose",y),U(g),W(g),g.isVideoTexture&&P.delete(g),g.isHTMLTexture&&w.delete(g)}function L(g){g.removeEventListener("dispose",G),U(g),ne(g)}function k(){for(const g of v){const l=g.deref();l!==void 0&&(l.isRenderTarget===!0?L(l):$(l))}v.clear(),w.clear()}function W(g){const l=i.get(g);if(l.__webglInit===void 0)return;const N=g.source,Q=u.get(N);if(Q){const K=Q[l.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(g),Object.keys(Q).length===0&&u.delete(N)}i.remove(g)}function H(g){const l=i.get(g);e.deleteTexture(l.__webglTexture);const N=g.source,Q=u.get(N);delete Q[l.__cacheKey],c.memory.textures--}function ne(g){const l=i.get(g);l.__depthDisposeCallback&&l.__depthDisposeCallback();const N=g.depthTexture;if(N&&N.renderTarget===g&&$(N),g.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(l.__webglFramebuffer[K]))for(let ie=0;ie<l.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(l.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(l.__webglFramebuffer[K]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[K])}else{if(Array.isArray(l.__webglFramebuffer))for(let K=0;K<l.__webglFramebuffer.length;K++)e.deleteFramebuffer(l.__webglFramebuffer[K]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let K=0;K<l.__webglColorRenderbuffer.length;K++)l.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[K]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const Q=g.textures;for(let K=0,ie=Q.length;K<ie;K++){const le=i.get(Q[K]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),c.memory.textures--),i.remove(Q[K])}i.remove(g)}let Z=0;function J(){Z=0}function ee(){return Z}function xe(g){Z=g}function Ue(){const g=Z;return g>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,g}function X(g){const l=[];return l.push(g.wrapS),l.push(g.wrapT),l.push(g.wrapR||0),l.push(g.magFilter),l.push(g.minFilter),l.push(g.anisotropy),l.push(g.internalFormat),l.push(g.format),l.push(g.type),l.push(g.generateMipmaps),l.push(g.mipmapsAutoUpdate),l.push(g.premultiplyAlpha),l.push(g.flipY),l.push(g.unpackAlignment),l.push(g.colorSpace),l.join()}function de(g,l){const N=i.get(g);if(g.isVideoTexture&&lt(g),g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&N.__version!==g.version){const Q=g.image;if(Q===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{at(N,g,l);return}}else g.isExternalTexture&&(N.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+l)}function _e(g,l){const N=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&N.__version!==g.version){at(N,g,l);return}else g.isExternalTexture&&(N.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+l)}function Ae(g,l){const N=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&N.__version!==g.version){at(N,g,l);return}t.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+l)}function me(g,l){const N=i.get(g);if(g.version>0&&N.__version!==g.version){vt(N,g,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+l)}const we={[lo]:e.REPEAT,[di]:e.CLAMP_TO_EDGE,[so]:e.MIRRORED_REPEAT},tt={[on]:e.NEAREST,[co]:e.NEAREST_MIPMAP_NEAREST,[Bn]:e.NEAREST_MIPMAP_LINEAR,[Bt]:e.LINEAR,[Jn]:e.LINEAR_MIPMAP_NEAREST,[rn]:e.LINEAR_MIPMAP_LINEAR},be={[mo]:e.NEVER,[qa]:e.ALWAYS,[ho]:e.LESS,[Ya]:e.LEQUAL,[po]:e.EQUAL,[Xa]:e.GEQUAL,[uo]:e.GREATER,[fo]:e.NOTEQUAL};function ke(g,l){if(l.type===Qt&&n.has("OES_texture_float_linear")===!1&&(l.magFilter===Bt||l.magFilter===Jn||l.magFilter===Bn||l.magFilter===rn||l.minFilter===Bt||l.minFilter===Jn||l.minFilter===Bn||l.minFilter===rn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(g,e.TEXTURE_WRAP_S,we[l.wrapS]),e.texParameteri(g,e.TEXTURE_WRAP_T,we[l.wrapT]),(g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY)&&e.texParameteri(g,e.TEXTURE_WRAP_R,we[l.wrapR]),e.texParameteri(g,e.TEXTURE_MAG_FILTER,tt[l.magFilter]),e.texParameteri(g,e.TEXTURE_MIN_FILTER,tt[l.minFilter]),l.compareFunction&&(e.texParameteri(g,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(g,e.TEXTURE_COMPARE_FUNC,be[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===on||l.minFilter!==Bn&&l.minFilter!==rn||l.type===Qt&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const N=n.get("EXT_texture_filter_anisotropic");e.texParameterf(g,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,r.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function Ge(g,l){let N=!1;g.__webglInit===void 0&&(g.__webglInit=!0,l.addEventListener("dispose",y),F(l));const Q=l.source;let K=u.get(Q);K===void 0&&(K={},u.set(Q,K));const ie=X(l);if(ie!==g.__cacheKey){K[ie]===void 0&&(K[ie]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,N=!0),K[ie].usedTimes++;const le=K[g.__cacheKey];le!==void 0&&(K[g.__cacheKey].usedTimes--,le.usedTimes===0&&H(l)),g.__cacheKey=ie,g.__webglTexture=K[ie].texture}return N}function ye(g,l,N){return Math.floor(Math.floor(g/N)/l)}function dt(g,l,N,Q){const ie=g.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,N,Q,l.data);else{ie.sort((A,q)=>A.start-q.start);let le=0;for(let A=1;A<ie.length;A++){const q=ie[le],V=ie[A],oe=q.start+q.count,te=ye(V.start,l.width,4),ae=ye(q.start,l.width,4);V.start<=oe+1&&te===ae&&ye(V.start+V.count-1,l.width,4)===te?q.count=Math.max(q.count,V.start+V.count-q.start):(++le,ie[le]=V)}ie.length=le+1;const z=t.getParameter(e.UNPACK_ROW_LENGTH),Y=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let A=0,q=ie.length;A<q;A++){const V=ie[A],oe=Math.floor(V.start/4),te=Math.ceil(V.count/4),ae=oe%l.width,Me=Math.floor(oe/l.width),Ie=te,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(e.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(e.TEXTURE_2D,0,ae,Me,Ie,j,N,Q,l.data)}g.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function at(g,l,N){let Q=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(Q=e.TEXTURE_3D);const K=Ge(g,l),ie=l.source;t.bindTexture(Q,g.__webglTexture,e.TEXTURE0+N);const le=i.get(ie);if(ie.version!==le.__version||K===!0){if(t.activeTexture(e.TEXTURE0+N),(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)===!1){const j=it.getPrimaries(it.workingColorSpace),Te=l.colorSpace===hn?null:it.getPrimaries(l.colorSpace),De=l.colorSpace===hn||j===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let Y=m(l.image,!1,r.maxTextureSize);Y=Re(l,Y);const re=o.convert(l.format,l.colorSpace),A=o.convert(l.type);let q=E(l.internalFormat,re,A,l.normalized,l.colorSpace,l.isVideoTexture);ke(Q,l);let V;const oe=l.mipmaps,te=l.isVideoTexture!==!0,ae=le.__version===void 0||K===!0,Me=ie.dataReady,Ie=h(l,Y);if(l.isDepthTexture)q=a(l.format===sn,l.type),ae&&(te?t.texStorage2D(e.TEXTURE_2D,1,q,Y.width,Y.height):t.texImage2D(e.TEXTURE_2D,0,q,Y.width,Y.height,0,re,A,null));else if(l.isDataTexture)if(oe.length>0){te&&ae&&t.texStorage2D(e.TEXTURE_2D,Ie,q,oe[0].width,oe[0].height);for(let j=0,Te=oe.length;j<Te;j++)V=oe[j],te?Me&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,V.width,V.height,re,A,V.data):t.texImage2D(e.TEXTURE_2D,j,q,V.width,V.height,0,re,A,V.data);l.generateMipmaps=!1}else te?(ae&&t.texStorage2D(e.TEXTURE_2D,Ie,q,Y.width,Y.height),Me&&dt(l,Y,re,A)):t.texImage2D(e.TEXTURE_2D,0,q,Y.width,Y.height,0,re,A,Y.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){te&&ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,q,oe[0].width,oe[0].height,Y.depth);for(let j=0,Te=oe.length;j<Te;j++)if(V=oe[j],l.format!==Jt)if(re!==null)if(te){if(Me)if(l.layerUpdates.size>0){const De=ha(V.width,V.height,l.format,l.type);for(const ue of l.layerUpdates){const We=V.data.subarray(ue*De/V.data.BYTES_PER_ELEMENT,(ue+1)*De/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,ue,V.width,V.height,1,re,We)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,V.width,V.height,Y.depth,re,V.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,q,V.width,V.height,Y.depth,0,V.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Me&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,V.width,V.height,Y.depth,re,A,V.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,q,V.width,V.height,Y.depth,0,re,A,V.data);l.layerUpdates.size>0&&l.clearLayerUpdates()}else{te&&ae&&t.texStorage2D(e.TEXTURE_2D,Ie,q,oe[0].width,oe[0].height);for(let j=0,Te=oe.length;j<Te;j++)V=oe[j],l.format!==Jt?re!==null?te?Me&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,V.width,V.height,re,V.data):t.compressedTexImage2D(e.TEXTURE_2D,j,q,V.width,V.height,0,V.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Me&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,V.width,V.height,re,A,V.data):t.texImage2D(e.TEXTURE_2D,j,q,V.width,V.height,0,re,A,V.data)}else if(l.isDataArrayTexture)if(te){if(ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,q,Y.width,Y.height,Y.depth),Me)if(l.layerUpdates.size>0){const j=ha(Y.width,Y.height,l.format,l.type);for(const Te of l.layerUpdates){const De=Y.data.subarray(Te*j/Y.data.BYTES_PER_ELEMENT,(Te+1)*j/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Te,Y.width,Y.height,1,re,A,De)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,A,Y.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,q,Y.width,Y.height,Y.depth,0,re,A,Y.data);else if(l.isData3DTexture)te?(ae&&t.texStorage3D(e.TEXTURE_3D,Ie,q,Y.width,Y.height,Y.depth),Me&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,re,A,Y.data)):t.texImage3D(e.TEXTURE_3D,0,q,Y.width,Y.height,Y.depth,0,re,A,Y.data);else if(l.isFramebufferTexture){if(ae)if(te)t.texStorage2D(e.TEXTURE_2D,Ie,q,Y.width,Y.height);else{let j=Y.width,Te=Y.height;for(let De=0;De<Ie;De++)t.texImage2D(e.TEXTURE_2D,De,q,j,Te,0,re,A,null),j>>=1,Te>>=1}}else if(l.isHTMLTexture){if("texElementImage2D"in e){const j=e.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Y.parentNode!==j){j.appendChild(Y),w.add(l),j.onpaint=Te=>{const De=Te.changedElements;for(const ue of w)De.includes(ue.image)&&(ue.needsUpdate=!0)},j.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Y);else{const De=e.RGBA,ue=e.RGBA,We=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,De,ue,We,Y)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(te&&ae){const j=Pe(oe[0]);t.texStorage2D(e.TEXTURE_2D,Ie,q,j.width,j.height)}for(let j=0,Te=oe.length;j<Te;j++)V=oe[j],te?Me&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,re,A,V):t.texImage2D(e.TEXTURE_2D,j,q,re,A,V);l.generateMipmaps=!1}else if(te){if(ae){const j=Pe(Y);t.texStorage2D(e.TEXTURE_2D,Ie,q,j.width,j.height)}Me&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,A,Y)}else t.texImage2D(e.TEXTURE_2D,0,q,re,A,Y);M(l)&&l.mipmapsAutoUpdate===!0&&x(Q),le.__version=ie.version,l.onUpdate&&l.onUpdate(l)}g.__version=l.version}function vt(g,l,N){if(l.image.length!==6)return;const Q=Ge(g,l),K=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,g.__webglTexture,e.TEXTURE0+N);const ie=i.get(K);if(K.version!==ie.__version||Q===!0){t.activeTexture(e.TEXTURE0+N);const le=it.getPrimaries(it.workingColorSpace),z=l.colorSpace===hn?null:it.getPrimaries(l.colorSpace),Y=l.colorSpace===hn||le===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const re=l.isCompressedTexture||l.image[0].isCompressedTexture,A=l.image[0]&&l.image[0].isDataTexture,q=[];for(let ue=0;ue<6;ue++)!re&&!A?q[ue]=m(l.image[ue],!0,r.maxCubemapSize):q[ue]=A?l.image[ue].image:l.image[ue],q[ue]=Re(l,q[ue]);const V=q[0],oe=o.convert(l.format,l.colorSpace),te=o.convert(l.type);let ae=E(l.internalFormat,oe,te,l.normalized,l.colorSpace);const Me=l.isVideoTexture!==!0,Ie=ie.__version===void 0||Q===!0,j=K.dataReady;let Te=h(l,V);ke(e.TEXTURE_CUBE_MAP,l);let De;if(l.isDepthTexture){if(ae=a(l.format===sn,l.type),Ie)if(Me)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ae,V.width,V.height);else for(let ue=0;ue<6;ue++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ae,V.width,V.height,0,oe,te,null)}else if(re){Me&&Ie&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Te,ae,V.width,V.height);for(let ue=0;ue<6;ue++){De=q[ue].mipmaps;for(let We=0;We<De.length;We++){const pt=De[We];l.format!==Jt?oe!==null?Me?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,0,0,pt.width,pt.height,oe,pt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,ae,pt.width,pt.height,0,pt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,0,0,pt.width,pt.height,oe,te,pt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,ae,pt.width,pt.height,0,oe,te,pt.data)}}}else{if(De=l.mipmaps,Me&&Ie){De.length>0&&Te++;const ue=Pe(q[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Te,ae,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(A){Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,q[ue].width,q[ue].height,oe,te,q[ue].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ae,q[ue].width,q[ue].height,0,oe,te,q[ue].data);for(let We=0;We<De.length;We++){const Zt=De[We].image[ue].image;Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,0,0,Zt.width,Zt.height,oe,te,Zt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,ae,Zt.width,Zt.height,0,oe,te,Zt.data)}}else{Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,oe,te,q[ue]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ae,oe,te,q[ue]);for(let We=0;We<De.length;We++){const pt=De[We];Me?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,0,0,oe,te,pt.image[ue]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,ae,oe,te,pt.image[ue])}}}M(l)&&l.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ie.__version=K.version,l.onUpdate&&l.onUpdate(l)}g.__version=l.version}function Ze(g,l,N,Q,K,ie){const le=o.convert(N.format,N.colorSpace),z=o.convert(N.type),Y=E(N.internalFormat,le,z,N.normalized,N.colorSpace),re=i.get(l),A=i.get(N);if(A.__renderTarget=l,!re.__hasExternalTextures){const q=Math.max(1,l.width>>ie),V=Math.max(1,l.height>>ie);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,Y,q,V,l.depth,0,le,z,null):t.texImage2D(K,ie,Y,q,V,0,le,z,null)}t.bindFramebuffer(e.FRAMEBUFFER,g),fe(l)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,K,A.__webglTexture,0,je(l)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,K,A.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(g,l,N){if(e.bindRenderbuffer(e.RENDERBUFFER,g),l.depthBuffer){const Q=l.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,ie=a(l.stencilBuffer,K),le=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(l)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(l),ie,l.width,l.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(l),ie,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,ie,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,g)}else{const Q=l.textures;for(let K=0;K<Q.length;K++){const ie=Q[K],le=o.convert(ie.format,ie.colorSpace),z=o.convert(ie.type),Y=E(ie.internalFormat,le,z,ie.normalized,ie.colorSpace);fe(l)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(l),Y,l.width,l.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(l),Y,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,Y,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(g,l,N){const Q=l.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,g),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=i.get(l.depthTexture);K.__renderTarget=l;const ie=Q?l.depthTexture.image[0]:l.depthTexture.image;(!K.__webglTexture||ie.width!==l.width||ie.height!==l.height)&&(ie.width=l.width,ie.height=l.height,l.depthTexture.needsUpdate=!0),Q?me(l.depthTexture,0):de(l.depthTexture,0);const le=K.__webglTexture,z=je(l),Y=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+N:e.TEXTURE_2D,re=l.depthTexture.format===sn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===Un)fe(l)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Y,le,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,re,Y,le,0);else if(l.depthTexture.format===sn)fe(l)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Y,le,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,re,Y,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(g){const l=i.get(g),N=g.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==g.depthTexture){const Q=g.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),Q){const K=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),l.__depthDisposeCallback=K}l.__boundDepthTexture=Q}if(g.depthTexture&&!l.__autoAllocateDepthBuffer)if(N)for(let Q=0;Q<6;Q++)ot(l.__webglFramebuffer[Q],g,Q);else g.texture.mipmaps.length>0?ot(l.__webglFramebuffer[0],g,0):ot(l.__webglFramebuffer,g,0);else if(N){l.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[Q]),l.__webglDepthbuffer[Q]===void 0)l.__webglDepthbuffer[Q]=e.createRenderbuffer(),wt(l.__webglDepthbuffer[Q],g,!1);else{const K=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=l.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ie)}}else if(g.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),wt(l.__webglDepthbuffer,g,!1);else{const K=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(g,l,N){const Q=i.get(g);l!==void 0&&Ze(Q.__webglFramebuffer,g,g.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&Rt(g)}function Dt(g){const l=g.texture,N=i.get(g),Q=i.get(l);g.addEventListener("dispose",G),F(g);const K=g.textures,ie=g.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=l.version,c.memory.textures++),ie){N.__webglFramebuffer=[];for(let z=0;z<6;z++)if(l.mipmaps.length>0){N.__webglFramebuffer[z]=[];for(let Y=0;Y<l.mipmaps.length;Y++)N.__webglFramebuffer[z][Y]=e.createFramebuffer()}else N.__webglFramebuffer[z]=e.createFramebuffer()}else{if(l.mipmaps.length>0){N.__webglFramebuffer=[];for(let z=0;z<l.mipmaps.length;z++)N.__webglFramebuffer[z]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(le)for(let z=0,Y=K.length;z<Y;z++){const re=i.get(K[z]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),c.memory.textures++)}if(g.samples>0&&fe(g)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let z=0;z<K.length;z++){const Y=K[z];N.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[z]);const re=o.convert(Y.format,Y.colorSpace),A=o.convert(Y.type),q=E(Y.internalFormat,re,A,Y.normalized,Y.colorSpace,g.isXRRenderTarget===!0),V=je(g);e.renderbufferStorageMultisample(e.RENDERBUFFER,V,q,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,N.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),g.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),wt(N.__webglDepthRenderbuffer,g,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),ke(e.TEXTURE_CUBE_MAP,l);for(let z=0;z<6;z++)if(l.mipmaps.length>0)for(let Y=0;Y<l.mipmaps.length;Y++)Ze(N.__webglFramebuffer[z][Y],g,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y);else Ze(N.__webglFramebuffer[z],g,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);M(l)?x(e.TEXTURE_CUBE_MAP):l.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),t.unbindTexture()}else if(le){for(let z=0,Y=K.length;z<Y;z++){const re=K[z],A=i.get(re);let q=e.TEXTURE_2D;(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(q=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(q,A.__webglTexture),ke(q,re),Ze(N.__webglFramebuffer,g,re,e.COLOR_ATTACHMENT0+z,q,0),M(re)&&x(q)}t.unbindTexture()}else{let z=e.TEXTURE_2D;if((g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(z=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(z,Q.__webglTexture),ke(z,l),l.mipmaps.length>0)for(let Y=0;Y<l.mipmaps.length;Y++)Ze(N.__webglFramebuffer[Y],g,l,e.COLOR_ATTACHMENT0,z,Y);else Ze(N.__webglFramebuffer,g,l,e.COLOR_ATTACHMENT0,z,0);M(l)?x(z):l.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),t.unbindTexture()}g.depthBuffer&&Rt(g)}function D(g){const l=g.textures;for(let N=0,Q=l.length;N<Q;N++){const K=l[N];if(M(K)&&K.mipmapsAutoUpdate===!0){const ie=R(g),le=i.get(K).__webglTexture;t.bindTexture(ie,le),x(ie),t.unbindTexture()}}}const Ut=[];function Je(g){if(g.samples>0){if(fe(g)===!1){const l=g.textures,N=g.width,Q=g.height;let K=e.COLOR_BUFFER_BIT;const ie=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(g),z=l.length>1;if(z)for(let re=0;re<l.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<l.length;re++){if(g.resolveDepthBuffer&&(g.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),g.stencilBuffer&&g.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const A=i.get(l[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0)}e.blitFramebuffer(0,0,N,Q,0,0,N,Q,K,e.NEAREST),b===!0&&(Ut.length=0,Ut.push(e.COLOR_ATTACHMENT0+re),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&Ut.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let re=0;re<l.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const A=i.get(l[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,A,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&b){const l=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function je(g){return Math.min(r.maxSamples,g.samples)}function fe(g){const l=i.get(g);return g.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function lt(g){const l=c.render.frame;P.get(g)!==l&&(P.set(g,l),g.update())}function Re(g,l){const N=g.colorSpace,Q=g.format,K=g.type;return g.isCompressedTexture===!0||g.isVideoTexture===!0||N!==$a&&N!==hn&&(it.getTransfer(N)===Ke?(Q!==Jt||K!==Wt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",N)),l}function Pe(g){return typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement?(S.width=g.naturalWidth||g.width,S.height=g.naturalHeight||g.height):typeof VideoFrame<"u"&&g instanceof VideoFrame?(S.width=g.displayWidth,S.height=g.displayHeight):(S.width=g.width,S.height=g.height),S}this.allocateTextureUnit=Ue,this.resetTextureUnits=J,this.getTextureUnits=ee,this.setTextureUnits=xe,this.setTexture2D=de,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=ut,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=fe,this.dispose=k}function $d(e,n){function t(i,r=hn){let o;const c=it.getTransfer(r);if(i===Wt)return e.UNSIGNED_BYTE;if(i===er)return e.UNSIGNED_SHORT_4_4_4_4;if(i===tr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Bo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Go)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ho)return e.BYTE;if(i===Vo)return e.SHORT;if(i===Yn)return e.UNSIGNED_SHORT;if(i===rr)return e.INT;if(i===cn)return e.UNSIGNED_INT;if(i===Qt)return e.FLOAT;if(i===Kt)return e.HALF_FLOAT;if(i===Wo)return e.ALPHA;if(i===zo)return e.RGB;if(i===Jt)return e.RGBA;if(i===Un)return e.DEPTH_COMPONENT;if(i===sn)return e.DEPTH_STENCIL;if(i===ko)return e.RED;if(i===ja)return e.RED_INTEGER;if(i===Sn)return e.RG;if(i===Ja)return e.RG_INTEGER;if(i===Qa)return e.RGBA_INTEGER;if(i===ei||i===ti||i===ni||i===ii)if(c===Ke)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ei)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ti)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ni)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ii)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ei)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ti)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ni)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ii)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bi||i===Gi||i===Hi||i===Vi)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Bi)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gi)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hi)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vi)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wi||i===zi||i===ki||i===Xi||i===Yi||i===pi||i===qi)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Wi||i===zi)return c===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ki)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xi)return o.COMPRESSED_R11_EAC;if(i===Yi)return o.COMPRESSED_SIGNED_R11_EAC;if(i===pi)return o.COMPRESSED_RG11_EAC;if(i===qi)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ki||i===Zi||i===$i||i===Qi||i===Ji||i===ji||i===ea||i===ta||i===na||i===ia||i===aa||i===ra||i===oa||i===sa)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ki)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zi)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$i)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qi)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ji)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ji)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===aa)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ra)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oa)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sa)return c===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===la||i===ca||i===fa)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===la)return c===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ca)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===da||i===ua||i===hi||i===pa)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===da)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ua)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hi)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===En?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Qd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ar(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new ln({vertexShader:Qd,fragmentShader:Jd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eu extends Eo{constructor(n,t){super();const i=this;let r=null,o=1,c=null,p="local-floor",b=1,S=null,P=null,w=null,_=null,u=null,v=null;const T=typeof XRWebGLBinding<"u",d=new jd,s={},m=t.getContextAttributes();let M=null,x=null;const R=[],E=[],a=new mt;let h=null,F=null;const U=new Wn;U.viewport=new Pt;const y=new Wn;y.viewport=new Pt;const G=[U,y],$=new Mo;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=R[X];return de===void 0&&(de=new jn,R[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=R[X];return de===void 0&&(de=new jn,R[X]=de),de.getGripSpace()},this.getHand=function(X){let de=R[X];return de===void 0&&(de=new jn,R[X]=de),de.getHandSpace()};function W(X){const de=E.indexOf(X.inputSource);if(de===-1)return;const _e=R[de];_e!==void 0&&(_e.update(X.inputSource,X.frame,S||c),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",ne);for(let X=0;X<R.length;X++){const de=E[X];de!==null&&(E[X]=null,R[X].disconnect(de))}L=null,k=null,d.reset();for(const X in s)delete s[X];if(n.setRenderTarget(M),u=null,_=null,w=null,r=null,x=null,Ue.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(a.width,a.height,!1),F!==null){const X=F.camera;X.fov=F.fov,X.zoom=F.zoom,X.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){p=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return S||c},this.setReferenceSpace=function(X){S=X},this.getBaseLayer=function(){return _!==null?_:u},this.getBinding=function(){return w===null&&T&&(w=new XRWebGLBinding(r,t)),w},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(M=n.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",H),r.addEventListener("inputsourceschange",ne),m.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(a),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=m.stencil?sn:Un,Ae=m.stencil?En:cn);const we={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:o};w=this.getBinding(),_=w.createProjectionLayer(we),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),x=new zt(_.textureWidth,_.textureHeight,{format:Jt,type:Wt,depthTexture:new Dn(_.textureWidth,_.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:n.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:u}),n.setPixelRatio(1),n.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new zt(u.framebufferWidth,u.framebufferHeight,{format:Jt,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(b),S=null,c=await r.requestReferenceSpace(p),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ne(X){for(let de=0;de<X.removed.length;de++){const _e=X.removed[de],Ae=E.indexOf(_e);Ae>=0&&(E[Ae]=null,R[Ae].disconnect(_e))}for(let de=0;de<X.added.length;de++){const _e=X.added[de];let Ae=E.indexOf(_e);if(Ae===-1){for(let we=0;we<R.length;we++)if(we>=E.length){E.push(_e),Ae=we;break}else if(E[we]===null){E[we]=_e,Ae=we;break}if(Ae===-1)break}const me=R[Ae];me&&me.connect(_e)}}function Z(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let de=X.near,_e=X.far;d.texture!==null&&(d.depthNear>0&&(de=d.depthNear),d.depthFar>0&&(_e=d.depthFar)),$.near=y.near=U.near=de,$.far=y.far=U.far=_e,(L!==$.near||k!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),L=$.near,k=$.far),$.layers.mask=X.layers.mask|6,U.layers.mask=$.layers.mask&-5,y.layers.mask=$.layers.mask&-3;const Ae=X.parent,me=$.cameras;Z($,Ae);for(let we=0;we<me.length;we++)Z(me[we],Ae);$.projectionMatrix.copy(U.projectionMatrix),$.projectionMatrixInverse.copy(U.projectionMatrixInverse),F===null&&X.isPerspectiveCamera&&(F={camera:X,fov:X.fov,zoom:X.zoom}),J(X,$,Ae)};function J(X,de,_e){_e===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=xo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&u===null))return b},this.setFoveation=function(X){b=X,_!==null&&(_.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh($)},this.getCameraTexture=function(X){return s[X]};let ee=null;function xe(X,de){if(P=de.getViewerPose(S||c),v=de,P!==null){const _e=P.views;u!==null&&(n.setRenderTargetFramebuffer(x,u.framebuffer),n.setRenderTarget(x));let Ae=!1;_e.length!==$.cameras.length&&($.cameras.length=0,Ae=!0);for(let be=0;be<_e.length;be++){const ke=_e[be];let Ge=null;if(u!==null)Ge=u.getViewport(ke);else{const dt=w.getViewSubImage(_,ke);Ge=dt.viewport,be===0&&(n.setRenderTargetTextures(x,dt.colorTexture,dt.depthStencilTexture),n.setRenderTarget(x))}let ye=G[be];ye===void 0&&(ye=new Wn,ye.layers.enable(be),ye.viewport=new Pt,G[be]=ye),ye.matrix.fromArray(ke.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ke.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),be===0&&($.matrix.copy(ye.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ae===!0&&$.cameras.push(ye)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){w=i.getBinding();const be=w.getDepthInformation(_e[0]);be&&be.isValid&&be.texture&&d.init(be,r.renderState)}if(me&&me.includes("camera-access")&&T){n.state.unbindTexture(),w=i.getBinding();for(let be=0;be<_e.length;be++){const ke=_e[be].camera;if(ke){let Ge=s[ke];Ge||(Ge=new ar,s[ke]=Ge);const ye=w.getCameraImage(ke);Ge.sourceTexture=ye}}}}for(let _e=0;_e<R.length;_e++){const Ae=E[_e],me=R[_e];Ae!==null&&me!==void 0&&me.update(Ae,de,S||c)}ee&&ee(X,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),v=null}const Ue=new xr;Ue.setAnimationLoop(xe),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}}const tu=new gn,Ur=new Be;Ur.set(-1,0,0,0,1,0,0,0,1);function nu(e,n){function t(d,s){d.matrixAutoUpdate===!0&&d.updateMatrix(),s.value.copy(d.matrix)}function i(d,s){s.color.getRGB(d.fogColor.value,nr(e)),s.isFog?(d.fogNear.value=s.near,d.fogFar.value=s.far):s.isFogExp2&&(d.fogDensity.value=s.density)}function r(d,s,m,M,x){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?o(d,s):s.isMeshLambertMaterial?(o(d,s),s.envMap&&(d.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(o(d,s),w(d,s)):s.isMeshPhongMaterial?(o(d,s),P(d,s),s.envMap&&(d.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(o(d,s),_(d,s),s.isMeshPhysicalMaterial&&u(d,s,x)):s.isMeshMatcapMaterial?(o(d,s),v(d,s)):s.isMeshDepthMaterial?o(d,s):s.isMeshDistanceMaterial?(o(d,s),T(d,s)):s.isMeshNormalMaterial?o(d,s):s.isLineBasicMaterial?(c(d,s),s.isLineDashedMaterial&&p(d,s)):s.isPointsMaterial?b(d,s,m,M):s.isSpriteMaterial?S(d,s):s.isShadowMaterial?(d.color.value.copy(s.color),d.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}function o(d,s){d.opacity.value=s.opacity,s.color&&d.diffuse.value.copy(s.color),s.emissive&&d.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(d.map.value=s.map,t(s.map,d.mapTransform)),s.alphaMap&&(d.alphaMap.value=s.alphaMap,t(s.alphaMap,d.alphaMapTransform)),s.bumpMap&&(d.bumpMap.value=s.bumpMap,t(s.bumpMap,d.bumpMapTransform),d.bumpScale.value=s.bumpScale,s.side===xt&&(d.bumpScale.value*=-1)),s.normalMap&&(d.normalMap.value=s.normalMap,t(s.normalMap,d.normalMapTransform),d.normalScale.value.copy(s.normalScale),s.side===xt&&d.normalScale.value.negate()),s.displacementMap&&(d.displacementMap.value=s.displacementMap,t(s.displacementMap,d.displacementMapTransform),d.displacementScale.value=s.displacementScale,d.displacementBias.value=s.displacementBias),s.emissiveMap&&(d.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,d.emissiveMapTransform)),s.specularMap&&(d.specularMap.value=s.specularMap,t(s.specularMap,d.specularMapTransform)),s.alphaTest>0&&(d.alphaTest.value=s.alphaTest);const m=n.get(s),M=m.envMap,x=m.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(tu.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ur),d.reflectivity.value=s.reflectivity,d.ior.value=s.ior,d.refractionRatio.value=s.refractionRatio),s.lightMap&&(d.lightMap.value=s.lightMap,d.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,d.lightMapTransform)),s.aoMap&&(d.aoMap.value=s.aoMap,d.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,d.aoMapTransform))}function c(d,s){d.diffuse.value.copy(s.color),d.opacity.value=s.opacity,s.map&&(d.map.value=s.map,t(s.map,d.mapTransform))}function p(d,s){d.dashSize.value=s.dashSize,d.totalSize.value=s.dashSize+s.gapSize,d.scale.value=s.scale}function b(d,s,m,M){d.diffuse.value.copy(s.color),d.opacity.value=s.opacity,d.size.value=s.size*m,d.scale.value=M*.5,s.map&&(d.map.value=s.map,t(s.map,d.uvTransform)),s.alphaMap&&(d.alphaMap.value=s.alphaMap,t(s.alphaMap,d.alphaMapTransform)),s.alphaTest>0&&(d.alphaTest.value=s.alphaTest)}function S(d,s){d.diffuse.value.copy(s.color),d.opacity.value=s.opacity,d.rotation.value=s.rotation,s.map&&(d.map.value=s.map,t(s.map,d.mapTransform)),s.alphaMap&&(d.alphaMap.value=s.alphaMap,t(s.alphaMap,d.alphaMapTransform)),s.alphaTest>0&&(d.alphaTest.value=s.alphaTest)}function P(d,s){d.specular.value.copy(s.specular),d.shininess.value=Math.max(s.shininess,1e-4)}function w(d,s){s.gradientMap&&(d.gradientMap.value=s.gradientMap)}function _(d,s){d.metalness.value=s.metalness,s.metalnessMap&&(d.metalnessMap.value=s.metalnessMap,t(s.metalnessMap,d.metalnessMapTransform)),d.roughness.value=s.roughness,s.roughnessMap&&(d.roughnessMap.value=s.roughnessMap,t(s.roughnessMap,d.roughnessMapTransform)),s.envMap&&(d.envMapIntensity.value=s.envMapIntensity)}function u(d,s,m){d.ior.value=s.ior,s.diffuseRoughness>0&&(d.diffuseRoughness.value=s.diffuseRoughness,s.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=s.diffuseRoughnessMap,t(s.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),s.sheen>0&&(d.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),d.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(d.sheenColorMap.value=s.sheenColorMap,t(s.sheenColorMap,d.sheenColorMapTransform)),s.sheenRoughnessMap&&(d.sheenRoughnessMap.value=s.sheenRoughnessMap,t(s.sheenRoughnessMap,d.sheenRoughnessMapTransform))),s.clearcoat>0&&(d.clearcoat.value=s.clearcoat,d.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(d.clearcoatMap.value=s.clearcoatMap,t(s.clearcoatMap,d.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,t(s.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(d.clearcoatNormalMap.value=s.clearcoatNormalMap,t(s.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===xt&&d.clearcoatNormalScale.value.negate())),s.dispersion>0&&(d.dispersion.value=s.dispersion),s.retroreflectivity>0&&(d.retroreflectivity.value=s.retroreflectivity),s.iridescence>0&&(d.iridescence.value=s.iridescence,d.iridescenceIOR.value=s.iridescenceIOR,d.iridescenceThicknessMinimum.value=s.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=s.iridescenceThicknessMaximum,s.iridescenceMap&&(d.iridescenceMap.value=s.iridescenceMap,t(s.iridescenceMap,d.iridescenceMapTransform)),s.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=s.iridescenceThicknessMap,t(s.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),s.transmission>0&&(d.transmission.value=s.transmission,d.transmissionSamplerMap.value=m.texture,d.transmissionSamplerSize.value.set(m.width,m.height),s.transmissionMap&&(d.transmissionMap.value=s.transmissionMap,t(s.transmissionMap,d.transmissionMapTransform)),d.thickness.value=s.thickness,s.thicknessMap&&(d.thicknessMap.value=s.thicknessMap,t(s.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=s.attenuationDistance,d.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(d.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(d.anisotropyMap.value=s.anisotropyMap,t(s.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=s.specularIntensity,d.specularColor.value.copy(s.specularColor),s.specularColorMap&&(d.specularColorMap.value=s.specularColorMap,t(s.specularColorMap,d.specularColorMapTransform)),s.specularIntensityMap&&(d.specularIntensityMap.value=s.specularIntensityMap,t(s.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,s){s.matcap&&(d.matcap.value=s.matcap)}function T(d,s){const m=n.get(s).light;d.referencePosition.value.setFromMatrixPosition(m.matrixWorld),d.nearDistance.value=m.shadow.camera.near,d.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function iu(e,n,t,i){let r={},o={};function c(m,M){const x=M.program;i.uniformBlockBinding(m,x,r[m.id])}function p(m,M){let x=r[m.id];x===void 0&&(v(m),x=b(m),r[m.id]=x,m.addEventListener("dispose",d));const R=M.program;i.updateUBOMapping(m,R);const E=n.render.frame;o[m.id]!==E&&(S(m),o[m.id]=E)}function b(m){const M=e.createBuffer(),x=m.__size,R=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,x,R),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function S(m){const M=r[m.id],x=m.uniforms,R=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,a=x.length;E<a;E++){const h=x[E];if(Array.isArray(h))for(let F=0,U=h.length;F<U;F++)P(h[F],E,F,R);else P(h,E,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function P(m,M,x,R){if(_(m,M,x,R)===!0){const E=m.__offset,a=m.value;if(Array.isArray(a)){let h=0;for(let F=0;F<a.length;F++){const U=a[F],y=T(U,!0);w(U,m.__data,h),h+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else w(a,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,m.__data)}}function w(m,M,x){typeof m=="number"||typeof m=="boolean"?M[x]=m:m.isMatrix3?(M[x]=m.elements[0],M[x+1]=m.elements[1],M[x+2]=m.elements[2],M[x+3]=0,M[x+4]=m.elements[3],M[x+5]=m.elements[4],M[x+6]=m.elements[5],M[x+7]=0,M[x+8]=m.elements[6],M[x+9]=m.elements[7],M[x+10]=m.elements[8],M[x+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-x),x):m.toArray(M,x)}function _(m,M,x,R){const E=m.value,a=M+"_"+x;if(Array.isArray(E)){R[a]===void 0&&(R[a]=[]);const h=R[a];let F=!1;for(let U=0;U<E.length;U++)u(E[U],h,U)===!0&&(F=!0);return F}return u(E,R,a)}function u(m,M,x){if(M[x]===void 0)return typeof m=="number"||typeof m=="boolean"?M[x]=m:ArrayBuffer.isView(m)?M[x]=m.slice():M[x]=m.clone(),!0;{const R=M[x];if(typeof m=="number"||typeof m=="boolean"){if(R!==m)return M[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(R.equals(m)===!1)return R.copy(m),!0}}return!1}function v(m){const M=m.uniforms;let x=0;const R=16;for(let a=0,h=M.length;a<h;a++){const F=Array.isArray(M[a])?M[a]:[M[a]];for(let U=0,y=F.length;U<y;U++){const G=F[U],$=Array.isArray(G.value)?G.value:[G.value],L=Array.isArray(M[a])||Array.isArray(G.value);let k=x;for(let H=0,ne=$.length;H<ne;H++){const Z=$[H],J=T(Z,L),ee=x%R,xe=ee%J.boundary,Ue=ee+xe;x+=xe,Ue!==0&&R-Ue<J.storage&&(x+=R-Ue),H===0&&(k=x),x+=J.storage}const W=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new W((x-k)/Float32Array.BYTES_PER_ELEMENT),G.__offset=k}}const E=x%R;return E>0&&(x+=R-E),m.__size=x,m.__cache={},this}function T(m,M){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(m){const M=m.target;M.removeEventListener("dispose",d),e.deleteBuffer(r[M.id]),delete r[M.id],delete o[M.id]}function s(){for(const m in r)e.deleteBuffer(r[m]);r={},o={}}return{bind:c,update:p,dispose:s}}const au=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gt=null;function ru(){return Gt===null&&(Gt=new To(au,16,16,Sn,Kt),Gt.name="DFG_LUT",Gt.minFilter=Bt,Gt.magFilter=Bt,Gt.wrapS=di,Gt.wrapT=di,Gt.generateMipmaps=!1,Gt.needsUpdate=!0),Gt}class ou{constructor(n={}){const{canvas:t=Gr(),context:i=null,depth:r=!0,stencil:o=!1,alpha:c=!1,antialias:p=!1,premultipliedAlpha:b=!0,preserveDrawingBuffer:S=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:w=!1,reversedDepthBuffer:_=!1,outputBufferType:u=Wt}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=c;const T=u,d=new Set([Qa,Ja,ja]),s=new Set([Wt,cn,Yn,En,er,tr]),m=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let R=null,E=null;const a=[],h=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let y=!1,G=null,$=null,L=null,k=null;this._outputColorSpace=za;let W=0,H=0,ne=null,Z=-1,J=null;const ee=new Pt,xe=new Pt;let Ue=null;const X=new Xe(0);let de=0,_e=t.width,Ae=t.height,me=1,we=null,tt=null;const be=new Pt(0,0,_e,Ae),ke=new Pt(0,0,_e,Ae);let Ge=!1;const ye=new ka,dt=new Vr;let at=!1,vt=!1;const Ze=new gn,wt=new Ce,ot=new Pt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Dt(){return ne===null?me:1}let D=i;function Ut(f,C){return t.getContext(f,C)}let Je,je,fe,lt,Re,Pe,g,l,N,Q,K,ie,le,z,Y,re,A,q,V,oe,te,ae,Me;try{const f={alpha:!0,depth:r,stencil:o,antialias:p,premultipliedAlpha:b,preserveDrawingBuffer:S,powerPreference:P,failIfMajorPerformanceCaveat:w};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hr}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const C="webgl2";if(D=Ut(C,f),D===null)throw Ut(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(f){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),et("WebGLRenderer: "+f.message),f}function Ie(){Je=new cf(D),Je.init(),te=new $d(D,Je),je=new Qc(D,Je,n,te),fe=new Kd(D,Je),je.reversedDepthBuffer&&_&&fe.buffers.depth.setReversed(!0),$=D.createFramebuffer(),L=D.createFramebuffer(),k=D.createFramebuffer(),lt=new uf(D),Re=new Nd,Pe=new Zd(D,Je,fe,Re,je,te,lt),g=new lf(U),l=new ps(D),ae=new Zc(D,l),N=new ff(D,l,lt,ae),Q=new hf(D,N,l,ae,lt),q=new pf(D,je,Pe),Y=new Jc(Re),K=new Id(U,g,Je,je,ae,Y),ie=new nu(U,Re),le=new Od,z=new Wd(Je),A=new Kc(U,g,fe,Q,v,b),re=new qd(U,Q,je),Me=new iu(D,lt,je,fe),V=new $c(D,Je,lt),oe=new df(D,Je,lt),lt.programs=K.programs,U.capabilities=je,U.extensions=Je,U.properties=Re,U.renderLists=le,U.shadowMap=re,U.state=fe,U.info=lt}T!==Wt&&(F=new _f(T,t.width,t.height,p,r,o));const j=new eu(U,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const f=Je.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){const f=Je.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(f){f!==void 0&&(me=f,this.setSize(_e,Ae,!1))},this.getSize=function(f){return f.set(_e,Ae)},this.setSize=function(f,C,B=!0){if(j.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=f,Ae=C,t.width=Math.floor(f*me),t.height=Math.floor(C*me),B===!0&&(t.style.width=f+"px",t.style.height=C+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,f,C)},this.getDrawingBufferSize=function(f){return f.set(_e*me,Ae*me).floor()},this.setDrawingBufferSize=function(f,C,B){_e=f,Ae=C,me=B,t.width=Math.floor(f*B),t.height=Math.floor(C*B),this.setViewport(0,0,f,C)},this.setEffects=function(f){if(T===Wt){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let C=0;C<f.length;C++)if(f[C].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(ee)},this.getViewport=function(f){return f.copy(be)},this.setViewport=function(f,C,B,I){f.isVector4?be.set(f.x,f.y,f.z,f.w):be.set(f,C,B,I),fe.viewport(ee.copy(be).multiplyScalar(Dt()).round())},this.getScissor=function(f){return f.copy(ke)},this.setScissor=function(f,C,B,I){f.isVector4?ke.set(f.x,f.y,f.z,f.w):ke.set(f,C,B,I),fe.scissor(xe.copy(ke).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(f){fe.setScissorTest(Ge=f)},this.setOpaqueSort=function(f){we=f},this.setTransparentSort=function(f){tt=f},this.getClearColor=function(f){return f.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(f=!0,C=!0,B=!0){let I=0;if(f){let O=!1;if(ne!==null){const ce=ne.texture.format;O=d.has(ce)}if(O){const ce=ne.texture.type,ge=s.has(ce),se=A.getClearColor(),he=A.getClearAlpha(),Ee=se.r,Le=se.g,Oe=se.b;ge?(m[0]=Ee,m[1]=Le,m[2]=Oe,m[3]=he,D.clearBufferuiv(D.COLOR,0,m)):(M[0]=Ee,M[1]=Le,M[2]=Oe,M[3]=he,D.clearBufferiv(D.COLOR,0,M))}else I|=D.COLOR_BUFFER_BIT}C&&(I|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(I|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&D.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),G=f},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),A.dispose(),le.dispose(),z.dispose(),Pe.dispose(),Re.dispose(),g.dispose(),Q.dispose(),N.dispose(),ae.dispose(),Me.dispose(),K.dispose(),j.dispose(),j.removeEventListener("sessionstart",Si),j.removeEventListener("sessionend",Ei),en.stop()};function Te(f){f.preventDefault(),wi("WebGLRenderer: Context Lost."),y=!0}function De(){wi("WebGLRenderer: Context Restored."),y=!1;const f=lt.autoReset,C=re.enabled,B=re.autoUpdate,I=re.needsUpdate,O=re.type;Ie(),lt.autoReset=f,re.enabled=C,re.autoUpdate=B,re.needsUpdate=I,re.type=O}function ue(f){et("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function We(f){const C=f.target;C.removeEventListener("dispose",We),pt(C)}function pt(f){Zt(f),Re.remove(f)}function Zt(f){const C=Re.get(f).programs;C!==void 0&&(C.forEach(function(B){K.releaseProgram(B)}),f.isShaderMaterial&&K.releaseShaderCache(f))}this.renderBufferDirect=function(f,C,B,I,O,ce){C===null&&(C=Rt);const ge=O.isMesh&&O.matrixWorld.determinantAffine()<0,se=yr(f,C,B,I,O);fe.setMaterial(I,ge);let he=B.index,Ee=1;if(I.wireframe===!0){if(he=N.getWireframeAttribute(B),he===void 0)return;Ee=2}const Le=B.drawRange,Oe=B.attributes.position;let ve=Le.start*Ee,Fe=(Le.start+Le.count)*Ee;ce!==null&&(ve=Math.max(ve,ce.start*Ee),Fe=Math.min(Fe,(ce.start+ce.count)*Ee)),he!==null?(ve=Math.max(ve,0),Fe=Math.min(Fe,he.count)):Oe!=null&&(ve=Math.max(ve,0),Fe=Math.min(Fe,Oe.count));const st=Fe-ve;if(st<0||st===1/0)return;ae.setup(O,I,se,B,he);let qe,Ye=V;if(he!==null&&(qe=l.get(he),Ye=oe,Ye.setIndex(qe)),O.isMesh)I.wireframe===!0?(fe.setLineWidth(I.wireframeLinewidth*Dt()),Ye.setMode(D.LINES)):Ye.setMode(D.TRIANGLES);else if(O.isLine){let St=I.linewidth;St===void 0&&(St=1),fe.setLineWidth(St*Dt()),O.isLineSegments?Ye.setMode(D.LINES):O.isLineLoop?Ye.setMode(D.LINE_LOOP):Ye.setMode(D.LINE_STRIP)}else O.isPoints?Ye.setMode(D.POINTS):O.isSprite&&Ye.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const St=O._multiDrawStarts,Se=O._multiDrawCounts,Tt=O._multiDrawCount,Ve=he?l.get(he).bytesPerElement:1,tn=Re.get(I).currentProgram.getUniforms();for(let Et=0;Et<Tt;Et++)tn.setValue(D,"_gl_DrawID",Et),Ye.render(St[Et]/Ve,Se[Et])}else if(O.isInstancedMesh)Ye.renderInstances(ve,st,O.count);else if(B.isInstancedBufferGeometry){const St=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Se=Math.min(B.instanceCount,St);Ye.renderInstances(ve,st,Se)}else Ye.render(ve,st)};function vi(f,C,B,I){G!==null&&f.isNodeMaterial&&G.setObject(I,f),at===!0&&Y.setState(f,B,!1),f.transparent===!0&&f.side===yt&&f.forceSinglePass===!1?(f.side=xt,f.needsUpdate=!0,xn(f,C,I),f.side=vn,f.needsUpdate=!0,xn(f,C,I),f.side=yt):xn(f,C,I)}this.compile=function(f,C,B=null){B===null&&(B=f),G!==null&&G.renderStart(f,C,B),E=z.get(B),E.init(C),h.push(E),B.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),f!==B&&f.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,at=Y.init(this.clippingPlanes,vt),at===!0&&Y.setGlobalState(this.clippingPlanes,C),G!==null&&re.render(E.state.shadowsArray,B,C);const I=new Set;return f.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ce=O.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){const se=ce[ge];vi(se,B,C,O),I.add(se)}else vi(ce,B,C,O),I.add(ce)}),E=h.pop(),G!==null&&G.renderEnd(),I},this.compileAsync=function(f,C,B=null){const I=this.compile(f,C,B);return new Promise(O=>{function ce(){if(I.forEach(function(ge){const he=Re.get(ge).currentProgram;(he===void 0||he.isReady())&&I.delete(ge)}),I.size===0){O(f);return}setTimeout(ce,10)}Je.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let $n=null;function Ir(f){$n&&$n(f)}function Si(){en.stop()}function Ei(){en.start()}const en=new xr;en.setAnimationLoop(Ir),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(f){$n=f,j.setAnimationLoop(f),f===null?en.stop():en.start()},j.addEventListener("sessionstart",Si),j.addEventListener("sessionend",Ei),this.render=function(f,C){if(C!==void 0&&C.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;G!==null&&G.renderStart(f,C);const B=j.enabled===!0&&j.isPresenting===!0,I=F!==null&&(ne===null||B)&&F.begin(U,ne);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(C),C=j.getCamera()),f.isScene===!0&&f.onBeforeRender(U,f,C,ne),E=z.get(f,h.length),E.init(C),E.state.textureUnits=Pe.getTextureUnits(),h.push(E),Ze.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?dt.setFromArrayCamera(C):ye.setFromProjectionMatrix(Ze,Li,C.reversedDepth),vt=this.localClippingEnabled,at=Y.init(this.clippingPlanes,vt),R=le.get(f,a.length),R.init(),a.push(R),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const ge=U.xr.getDepthSensingMesh();ge!==null&&Qn(ge,C,-1/0,U.sortObjects)}Qn(f,C,0,U.sortObjects),R.finish(),G!==null&&G.updateLights(E.state.lightsArray),U.sortObjects===!0&&R.sort(we,tt),ut=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ut&&A.addToRenderList(R,f),this.info.autoReset===!0&&this.info.reset(),at===!0&&Y.beginShadows();const O=E.state.shadowsArray;if(re.render(O,f,C),at===!0&&Y.endShadows(),(I&&F.hasRenderPass())===!1){const ge=R.opaque,se=R.transmissive;if(E.setupLights(),C.isArrayCamera){const he=C.cameras;if(se.length>0)for(let Ee=0,Le=he.length;Ee<Le;Ee++){const Oe=he[Ee];xi(ge,se,f,Oe)}ut&&A.render(f);for(let Ee=0,Le=he.length;Ee<Le;Ee++){const Oe=he[Ee];Mi(R,f,Oe,Oe.viewport)}}else se.length>0&&xi(ge,se,f,C),ut&&A.render(f),Mi(R,f,C)}ne!==null&&H===0&&(Pe.updateMultisampleRenderTarget(ne),Pe.updateRenderTargetMipmap(ne)),I&&F.end(U),f.isScene===!0&&f.onAfterRender(U,f,C),ae.resetDefaultState(),Z=-1,J=null,h.pop(),h.length>0?(E=h[h.length-1],Pe.setTextureUnits(E.state.textureUnits),at===!0&&Y.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,a.pop(),a.length>0?R=a[a.length-1]:R=null,G!==null&&G.renderEnd()};function Qn(f,C,B,I){if(f.visible===!1)return;if(f.layers.test(C.layers)){if(f.isGroup)B=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(C);else if(f.isLight)E.pushLight(f),f.castShadow&&E.pushShadow(f);else if(f.isSprite){const ge=C.isArrayCamera?dt:ye;if(!f.frustumCulled||f.intersectsFrustum(ge)){I&&ot.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Ze);const se=Q.update(f),he=f.material;he.visible&&R.push(f,se,he,B,ot.z,null,C)}}else if(f.isMesh||f.isLine||f.isPoints){const ge=C.isArrayCamera?dt:ye;if(!f.frustumCulled||f.intersectsFrustum(ge)){const se=Q.update(f),he=f.material;if(I&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),ot.copy(f.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ot.copy(se.boundingSphere.center)),ot.applyMatrix4(f.matrixWorld).applyMatrix4(Ze)),Array.isArray(he)){const Ee=se.groups;for(let Le=0,Oe=Ee.length;Le<Oe;Le++){const ve=Ee[Le],Fe=he[ve.materialIndex];Fe&&Fe.visible&&R.push(f,se,Fe,B,ot.z,ve,C)}}else he.visible&&R.push(f,se,he,B,ot.z,null,C)}}}const ce=f.children;for(let ge=0,se=ce.length;ge<se;ge++)Qn(ce[ge],C,B,I)}function Mi(f,C,B,I){const{opaque:O,transmissive:ce,transparent:ge}=f;E.setupLightsView(B),at===!0&&Y.setGlobalState(U.clippingPlanes,B),I&&fe.viewport(ee.copy(I)),O.length>0&&On(O,C,B),ce.length>0&&On(ce,C,B),ge.length>0&&On(ge,C,B),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function xi(f,C,B,I){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[I.id]===void 0){const ve=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[I.id]=new zt(1,1,{generateMipmaps:!0,type:ve?Kt:Wt,minFilter:rn,samples:Math.max(4,je.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const ce=E.state.transmissionRenderTarget[I.id],ge=I.viewport||ee;ce.setSize(ge.z*U.transmissionResolutionScale,ge.w*U.transmissionResolutionScale);const se=U.getRenderTarget(),he=U.getActiveCubeFace(),Ee=U.getActiveMipmapLevel();U.setRenderTarget(ce),U.getClearColor(X),de=U.getClearAlpha(),de<1&&U.setClearColor(16777215,.5),U.clear(),ut&&A.render(B);const Le=U.toneMapping;U.toneMapping=qt;const Oe=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),E.setupLightsView(I),at===!0&&Y.setGlobalState(U.clippingPlanes,I),On(f,B,I),Pe.updateMultisampleRenderTarget(ce),Pe.updateRenderTargetMipmap(ce),Je.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Fe=0,st=C.length;Fe<st;Fe++){const qe=C[Fe],{object:Ye,geometry:St,material:Se,group:Tt}=qe;if(Se.side===yt&&Ye.layers.test(I.layers)){const Ve=Se.side;Se.side=xt,Se.needsUpdate=!0,Ti(Ye,B,I,St,Se,Tt),Se.side=Ve,Se.needsUpdate=!0,ve=!0}}ve===!0&&(Pe.updateMultisampleRenderTarget(ce),Pe.updateRenderTargetMipmap(ce))}U.setRenderTarget(se,he,Ee),U.setClearColor(X,de),Oe!==void 0&&(I.viewport=Oe),U.toneMapping=Le}function On(f,C,B){const I=C.isScene===!0?C.overrideMaterial:null;for(let O=0,ce=f.length;O<ce;O++){const ge=f[O],{object:se,geometry:he,group:Ee}=ge;let Le=ge.material;Le.allowOverride===!0&&I!==null&&(Le=I),se.layers.test(B.layers)&&Ti(se,C,B,he,Le,Ee)}}function Ti(f,C,B,I,O,ce){G!==null&&O.isNodeMaterial&&G.setObject(f,O),f.onBeforeRender(U,C,B,I,O,ce),f.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),O.onBeforeRender(U,C,B,I,f,ce),O.transparent===!0&&O.side===yt&&O.forceSinglePass===!1?(O.side=xt,O.needsUpdate=!0,U.renderBufferDirect(B,C,I,O,f,ce),O.side=vn,O.needsUpdate=!0,U.renderBufferDirect(B,C,I,O,f,ce),O.side=yt):U.renderBufferDirect(B,C,I,O,f,ce),f.onAfterRender(U,C,B,I,O,ce)}function Ai(f){let C=0;for(const B of f)B.texture!==null&&C++;return C}function xn(f,C,B){C.isScene!==!0&&(C=Rt);const I=Re.get(f),O=E.state.lights,ce=E.state.shadowsArray,ge=O.state.version,se=K.getParameters(f,O.state,ce,C,B,E.state.lightProbeGridArray),he=K.getProgramCacheKey(se);let Ee=I.programs;I.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,I.fog=C.fog;const Le=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;I.envMap=g.get(f.envMap||I.environment,Le),I.envMapRotation=I.environment!==null&&f.envMap===null?C.environmentRotation:f.envMapRotation,Ee===void 0&&(f.addEventListener("dispose",We),Ee=new Map,I.programs=Ee,I.programVariants=new Map);let Oe=Ee.get(he);if(Oe!==void 0){if(I.currentProgram===Oe&&I.lightsStateVersion===ge)return bi(f,se),Oe}else se.uniforms=K.getUniforms(f),G!==null&&f.isNodeMaterial&&G.build(f,B,se),f.onBeforeCompile(se,U),Oe=K.acquireProgram(se,he),Ee.set(he,Oe),I.uniforms=se.uniforms;const ve=I.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(ve.clippingPlanes=Y.uniform),bi(f,se),I.needsLights=Fr(f),I.lightsStateVersion=ge,I.needsLights&&(ve.ambientLightColor.value=O.state.ambient,ve.lightProbe.value=O.state.probe,ve.sunLights.value=O.state.sun,ve.sunLightShadows.value=O.state.sunShadow,ve.directionalLights.value=O.state.directional,ve.directionalLightShadows.value=O.state.directionalShadow,ve.spotLights.value=O.state.spot,ve.spotLightShadows.value=O.state.spotShadow,ve.rectAreaLights.value=O.state.rectArea,ve.ltc_1.value=O.state.rectAreaLTC1,ve.ltc_2.value=O.state.rectAreaLTC2,ve.pointLights.value=O.state.point,ve.pointLightShadows.value=O.state.pointShadow,ve.hemisphereLights.value=O.state.hemi,ve.sunShadowMatrix.value=O.state.sunShadowMatrix,ve.sunShadowCascade.value=O.state.sunShadowCascade,ve.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ve.spotLightMatrix.value=O.state.spotLightMatrix,ve.spotLightMap.value=O.state.spotLightMap,ve.pointShadowMatrix.value=O.state.pointShadowMatrix),I.numLightProbeGrids=Ai(E.state.lightProbeGridArray),I.currentProgram=Oe,I.uniformsList=null,Oe}function Nr(f,C,B,I,O){const ce=Re.get(f),ge=ce.currentProgram.id+","+I+","+O;let se=ce.programVariants.get(ge);return se===void 0?(se=xn(f,C,B),ce.programVariants.set(ge,se)):(ce.currentProgram=se,ce.uniformsList=null,ce.outputColorSpace=I,ce.toneMapping=O),se}function Ri(f){if(f.uniformsList===null){const C=f.currentProgram.getUniforms();f.uniformsList=kn.seqWithValue(C.seq,f.uniforms)}return f.uniformsList}function bi(f,C){const B=Re.get(f);B.outputColorSpace=C.outputColorSpace,B.batching=C.batching,B.batchingColor=C.batchingColor,B.instancing=C.instancing,B.instancingColor=C.instancingColor,B.instancingMorph=C.instancingMorph,B.skinning=C.skinning,B.morphTargets=C.morphTargets,B.morphNormals=C.morphNormals,B.morphColors=C.morphColors,B.morphTargetsCount=C.morphTargetsCount,B.numClippingPlanes=C.numClippingPlanes,B.numIntersection=C.numClipIntersection,B.vertexAlphas=C.vertexAlphas,B.vertexTangents=C.vertexTangents,B.toneMapping=C.toneMapping}function yr(f,C,B,I,O){C.isScene!==!0&&(C=Rt),Pe.resetTextureUnits();const ce=C.fog,ge=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?C.environment:null,se=ne===null?U.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,he=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Ee=g.get(I.envMap||ge,he),Le=I.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Oe=!!B.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),ve=!!B.morphAttributes.position,Fe=!!B.morphAttributes.normal,st=!!B.morphAttributes.color;let qe=qt;I.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(qe=U.toneMapping);const Ye=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,St=Ye!==void 0?Ye.length:0,Se=Re.get(I),Tt=E.state.lights;if(at===!0&&(vt===!0||f!==J)){const nt=f===J&&I.id===Z;Y.setState(I,f,nt)}let Ve=!1,tn=!1;I.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Tt.state.version||O.isBatchedMesh&&Se.batching===!1||!O.isBatchedMesh&&Se.batching===!0||O.isBatchedMesh&&Se.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Se.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Se.instancing===!1||!O.isInstancedMesh&&Se.instancing===!0||O.isSkinnedMesh&&Se.skinning===!1||!O.isSkinnedMesh&&Se.skinning===!0||O.isInstancedMesh&&Se.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Se.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Se.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Se.instancingMorph===!1&&O.morphTexture!==null||Se.envMap!==Ee||I.fog===!0&&Se.fog!==ce||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Y.numPlanes||Se.numIntersection!==Y.numIntersection)||Se.vertexAlphas!==Le||Se.vertexTangents!==Oe||Se.morphTargets!==ve||Se.morphNormals!==Fe||Se.morphColors!==st||Se.morphTargetsCount!==St||Se.numLightProbeGrids!==Ai(E.state.lightProbeGridArray)?Ve=!0:(Se.outputColorSpace!==se||Se.toneMapping!==qe)&&(tn=!0):(Ve=!0,Se.__version=I.version);let Et=Se.currentProgram;(Ve===!0||tn===!0)&&(Et=tn===!0?Nr(I,C,O,se,qe):xn(I,C,O),G&&I.isNodeMaterial&&G.onUpdateProgram(I,Et,Se));let Fn=!1,$t=!1,nn=!1;const He=Et.getUniforms(),_t=Se.uniforms;if(fe.useProgram(Et.program)&&(Fn=!0,$t=!0,nn=!0),I.id!==Z&&(Z=I.id,$t=!0),Fn||J!==f){fe.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),He.setValue(D,"projectionMatrix",f.projectionMatrix),He.setValue(D,"viewMatrix",f.matrixWorldInverse);const ht=He.map.cameraPosition;ht!==void 0&&ht.setValue(D,wt.setFromMatrixPosition(f.matrixWorld)),je.logarithmicDepthBuffer&&He.setValue(D,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&He.setValue(D,"isOrthographic",f.isOrthographicCamera===!0),J!==f&&(J=f,$t=!0,nn=!0)}if(Se.needsLights&&(Tt.state.sunShadowMap.length>0&&He.setValue(D,"sunShadowMap",Tt.state.sunShadowMap,Pe),Tt.state.directionalShadowMap.length>0&&He.setValue(D,"directionalShadowMap",Tt.state.directionalShadowMap,Pe),Tt.state.spotShadowMap.length>0&&He.setValue(D,"spotShadowMap",Tt.state.spotShadowMap,Pe),Tt.state.pointShadowMap.length>0&&He.setValue(D,"pointShadowMap",Tt.state.pointShadowMap,Pe)),O.isSkinnedMesh){He.setOptional(D,O,"bindMatrix"),He.setOptional(D,O,"bindMatrixInverse");const nt=O.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),He.setValue(D,"boneTexture",nt.boneTexture,Pe))}O.isBatchedMesh&&(He.setOptional(D,O,"batchingTexture"),He.setValue(D,"batchingTexture",O._matricesTexture,Pe),He.setOptional(D,O,"batchingIdTexture"),He.setValue(D,"batchingIdTexture",O._indirectTexture,Pe),He.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&He.setValue(D,"batchingColorTexture",O._colorsTexture,Pe));const Ft=B.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&q.update(O,B,Et),($t||Se.receiveShadow!==O.receiveShadow)&&(Se.receiveShadow=O.receiveShadow,He.setValue(D,"receiveShadow",O.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&C.environment!==null&&(_t.envMapIntensity.value=C.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=ru()),$t){if(He.setValue(D,"toneMappingExposure",U.toneMappingExposure),Se.needsLights&&Or(_t,nn),ce&&I.fog===!0&&ie.refreshFogUniforms(_t,ce),ie.refreshMaterialUniforms(_t,I,me,Ae,E.state.transmissionRenderTarget[f.id]),Se.needsLights&&Se.numLightProbeGrids>0){const nt=x;let ht=0;for(const kt of E.state.lightProbeGridArray)kt.texture!==null&&(nt.textures[ht]=kt.texture,nt.min[ht]=kt.boundingBox.min,nt.max[ht]=kt.boundingBox.max,nt.resolution[ht]=kt.resolution,ht++);for(const kt in nt)nt[kt].length=ht;_t.probesSH.value=nt.textures,_t.probesMin.value=nt.min,_t.probesMax.value=nt.max,_t.probesResolution.value=nt.resolution}kn.upload(D,Ri(Se),_t,Pe)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(kn.upload(D,Ri(Se),_t,Pe),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&He.setValue(D,"center",O.center),He.setValue(D,"modelViewMatrix",O.modelViewMatrix),He.setValue(D,"normalMatrix",O.normalMatrix),He.setValue(D,"modelMatrix",O.matrixWorld),I.uniformsGroups!==void 0){const nt=I.uniformsGroups;for(let ht=0,kt=nt.length;ht<kt;ht++){const Pi=nt[ht];Me.update(Pi,Et),Me.bind(Pi,Et)}}return Et}function Or(f,C){f.ambientLightColor.needsUpdate=C,f.lightProbe.needsUpdate=C,f.sunLights.needsUpdate=C,f.sunLightShadows.needsUpdate=C,f.directionalLights.needsUpdate=C,f.directionalLightShadows.needsUpdate=C,f.pointLights.needsUpdate=C,f.pointLightShadows.needsUpdate=C,f.spotLights.needsUpdate=C,f.spotLightShadows.needsUpdate=C,f.rectAreaLights.needsUpdate=C,f.hemisphereLights.needsUpdate=C}function Fr(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(f,C,B){const I=Re.get(f);I.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),Re.get(f.texture).__webglTexture=C,Re.get(f.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:B,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,C){const B=Re.get(f);B.__webglFramebuffer=C,B.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(f,C=0,B=0){ne=f,W=C,H=B;let I=null,O=!1,ce=!1;if(f){const se=Re.get(f);if(se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,se.__webglFramebuffer),ee.copy(f.viewport),xe.copy(f.scissor),Ue=f.scissorTest,fe.viewport(ee),fe.scissor(xe),fe.setScissorTest(Ue),Z=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(f);else if(se.__hasExternalTextures)Pe.rebindTextures(f,Re.get(f.texture).__webglTexture,Re.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){const Le=f.depthTexture;if(se.__boundDepthTexture!==Le){if(Le!==null&&Re.has(Le)&&(f.width!==Le.image.width||f.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(f)}}const he=f.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(ce=!0);const Ee=Re.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Ee[C])?I=Ee[C][B]:I=Ee[C],O=!0):f.samples>0&&Pe.useMultisampledRTT(f)===!1?I=Re.get(f).__webglMultisampledFramebuffer:Array.isArray(Ee)?I=Ee[B]:I=Ee,ee.copy(f.viewport),xe.copy(f.scissor),Ue=f.scissorTest}else ee.copy(be).multiplyScalar(me).floor(),xe.copy(ke).multiplyScalar(me).floor(),Ue=Ge;if(B!==0&&(I=$),fe.bindFramebuffer(D.FRAMEBUFFER,I)&&fe.drawBuffers(f,I),fe.viewport(ee),fe.scissor(xe),fe.setScissorTest(Ue),O){const se=Re.get(f.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+C,se.__webglTexture,B)}else if(ce){const se=C;for(let he=0;he<f.textures.length;he++){const Ee=Re.get(f.textures[he]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+he,Ee.__webglTexture,B,se)}}else if(f!==null&&B!==0){const se=Re.get(f.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,se.__webglTexture,B)}Z=-1};function Ci(f){const C=Re.get(f);return(C.__readFormat!==f.format||C.__readType!==f.type)&&(C.__readFormat=f.format,C.__readType=f.type,C.__formatReadable=je.textureFormatReadable(f.format),C.__typeReadable=je.textureTypeReadable(f.type)),C}this.readRenderTargetPixels=function(f,C,B,I,O,ce,ge,se=0){if(!(f&&f.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Re.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&ge!==void 0&&(he=he[ge],Array.isArray(he)&&(he=he[0])),he){fe.bindFramebuffer(D.FRAMEBUFFER,he);try{const Ee=f.textures[se],Le=Ee.format,Oe=Ee.type;f.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+se);const ve=Ci(Ee);if(ve.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=f.width-I&&B>=0&&B<=f.height-O&&D.readPixels(C,B,I,O,te.convert(Le),te.convert(Oe),ce)}finally{const Ee=ne!==null?Re.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(f,C,B,I,O,ce,ge,se=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Re.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&ge!==void 0&&(he=he[ge],Array.isArray(he)&&(he=he[0])),he)if(C>=0&&C<=f.width-I&&B>=0&&B<=f.height-O){fe.bindFramebuffer(D.FRAMEBUFFER,he);const Ee=f.textures[se],Le=Ee.format,Oe=Ee.type;f.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+se);const ve=Ci(Ee);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels(C,B,I,O,te.convert(Le),te.convert(Oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const st=ne!==null?Re.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,st);const qe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Wr(D,qe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Fe),D.deleteSync(qe),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,C=null,B=0){const I=Math.pow(2,-B),O=Math.floor(f.image.width*I),ce=Math.floor(f.image.height*I),ge=C!==null?C.x:0,se=C!==null?C.y:0;Pe.setTexture2D(f,0),D.copyTexSubImage2D(D.TEXTURE_2D,B,0,0,ge,se,O,ce),fe.unbindTexture()},this.copyTextureToTexture=function(f,C,B=null,I=null,O=0,ce=0){let ge,se,he,Ee,Le,Oe,ve,Fe,st;const qe=f.isCompressedTexture?f.mipmaps[ce]:f.image;if(B!==null)ge=B.max.x-B.min.x,se=B.max.y-B.min.y,he=B.isBox3?B.max.z-B.min.z:1,Ee=B.min.x,Le=B.min.y,Oe=B.isBox3?B.min.z:0;else{const He=Math.pow(2,-O);ge=Math.floor(qe.width*He),se=Math.floor(qe.height*He),f.isDataArrayTexture?he=qe.depth:f.isData3DTexture?he=Math.floor(qe.depth*He):he=1,Ee=0,Le=0,Oe=0}I!==null?(ve=I.x,Fe=I.y,st=I.z):(ve=0,Fe=0,st=0);const Ye=te.convert(C.format),St=te.convert(C.type);let Se;C.isData3DTexture?(Pe.setTexture3D(C,0),Se=D.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Pe.setTexture2DArray(C,0),Se=D.TEXTURE_2D_ARRAY):(Pe.setTexture2D(C,0),Se=D.TEXTURE_2D),fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,C.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,C.unpackAlignment);const Tt=fe.getParameter(D.UNPACK_ROW_LENGTH),Ve=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),tn=fe.getParameter(D.UNPACK_SKIP_PIXELS),Et=fe.getParameter(D.UNPACK_SKIP_ROWS),Fn=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,qe.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qe.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ee),fe.pixelStorei(D.UNPACK_SKIP_ROWS,Le),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const $t=f.isDataArrayTexture||f.isData3DTexture,nn=C.isDataArrayTexture||C.isData3DTexture;if(f.isDepthTexture){const He=Re.get(f),_t=Re.get(C),Ft=Re.get(He.__renderTarget),nt=Re.get(_t.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ft.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let ht=0;ht<he;ht++)$t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(f).__webglTexture,O,Oe+ht),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(C).__webglTexture,ce,st+ht)),D.blitFramebuffer(Ee,Le,Ee+ge,Le+se,ve,Fe,ve+ge,Fe+se,D.DEPTH_BUFFER_BIT,D.NEAREST);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||f.isRenderTargetTexture||Re.has(f)){const He=Re.get(f),_t=Re.get(C);fe.bindFramebuffer(D.READ_FRAMEBUFFER,L),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let Ft=0;Ft<he;Ft++)$t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,O,Oe+Ft):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,O),nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,ce,st+Ft):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,ce),O!==0?D.blitFramebuffer(Ee,Le,Ee+ge,Le+se,ve,Fe,ve+ge,Fe+se,D.COLOR_BUFFER_BIT,D.NEAREST):nn?D.copyTexSubImage3D(Se,ce,ve,Fe,st+Ft,Ee,Le,ge,se):D.copyTexSubImage2D(Se,ce,ve,Fe,Ee,Le,ge,se);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else nn?f.isDataTexture||f.isData3DTexture?D.texSubImage3D(Se,ce,ve,Fe,st,ge,se,he,Ye,St,qe.data):C.isCompressedArrayTexture?D.compressedTexSubImage3D(Se,ce,ve,Fe,st,ge,se,he,Ye,qe.data):D.texSubImage3D(Se,ce,ve,Fe,st,ge,se,he,Ye,St,qe):f.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ce,ve,Fe,ge,se,Ye,St,qe.data):f.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ce,ve,Fe,qe.width,qe.height,Ye,qe.data):D.texSubImage2D(D.TEXTURE_2D,ce,ve,Fe,ge,se,Ye,St,qe);fe.pixelStorei(D.UNPACK_ROW_LENGTH,Tt),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ve),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,tn),fe.pixelStorei(D.UNPACK_SKIP_ROWS,Et),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,Fn),ce===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&D.generateMipmap(Se),fe.unbindTexture()},this.initRenderTarget=function(f){Re.get(f).__webglFramebuffer===void 0&&Pe.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Pe.setTextureCube(f,0):f.isData3DTexture?Pe.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Pe.setTexture2DArray(f,0):Pe.setTexture2D(f,0),fe.unbindTexture()},this.resetState=function(){W=0,H=0,ne=null,fe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(n),t.unpackColorSpace=it._getUnpackColorSpace()}}class su extends mr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const n=new dn;n.deleteAttribute("uv");const t=new Qe({side:xt}),i=new Qe,r=new is(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const o=new rt(n,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const c=new as(n,i,6),p=new rs;p.position.set(-10.906,2.009,1.846),p.rotation.set(0,-.195,0),p.scale.set(2.328,7.905,4.651),p.updateMatrix(),c.setMatrixAt(0,p.matrix),p.position.set(-5.607,-.754,-.758),p.rotation.set(0,.994,0),p.scale.set(1.97,1.534,3.955),p.updateMatrix(),c.setMatrixAt(1,p.matrix),p.position.set(6.167,.857,7.803),p.rotation.set(0,.561,0),p.scale.set(3.927,6.285,3.687),p.updateMatrix(),c.setMatrixAt(2,p.matrix),p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),p.updateMatrix(),c.setMatrixAt(3,p.matrix),p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),p.updateMatrix(),c.setMatrixAt(4,p.matrix),p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),p.updateMatrix(),c.setMatrixAt(5,p.matrix),this.add(c);const b=new rt(n,un(50));b.position.set(-16.116,14.37,8.208),b.scale.set(.1,2.428,2.739),this.add(b);const S=new rt(n,un(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);const P=new rt(n,un(17));P.position.set(14.904,12.198,-1.832),P.scale.set(.15,4.265,6.331),this.add(P);const w=new rt(n,un(43));w.position.set(-.462,8.89,14.52),w.scale.set(4.38,5.441,.088),this.add(w);const _=new rt(n,un(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);const u=new rt(n,un(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const n=new Set;this.traverse(t=>{t.isMesh&&(n.add(t.geometry),n.add(t.material))});for(const t of n)t.dispose()}}function un(e){return new _r({color:0,emissive:16777215,emissiveIntensity:e})}const Rn=new Ce;function It(e,n,t,i,r,o){const c=2*Math.PI*r/4,p=Math.max(o-2*r,0),b=Math.PI/4;Rn.copy(n),Rn[i]=0,Rn.normalize();const S=.5*c/(c+p),P=1-Rn.angleTo(e)/b;return Math.sign(Rn[t])===1?P*S:p/(c+p)+S+S*(1-P)}class Nt extends dn{constructor(n=1,t=1,i=1,r=2,o=.1){const c=r*2+1;if(o=Math.min(n/2,t/2,i/2,o),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:r,radius:o},c===1)return;const p=this.toNonIndexed();this.index=null,this.attributes.position=p.attributes.position,this.attributes.normal=p.attributes.normal,this.attributes.uv=p.attributes.uv;const b=new Ce,S=new Ce,P=new Ce(n,t,i).divideScalar(2).subScalar(o),w=this.attributes.position.array,_=this.attributes.normal.array,u=this.attributes.uv.array,v=w.length/6,T=new Ce,d=.5/c;for(let s=0,m=0;s<w.length;s+=3,m+=2)switch(b.fromArray(w,s),S.copy(b),S.x-=Math.sign(S.x)*d,S.y-=Math.sign(S.y)*d,S.z-=Math.sign(S.z)*d,S.normalize(),w[s+0]=P.x*Math.sign(b.x)+S.x*o,w[s+1]=P.y*Math.sign(b.y)+S.y*o,w[s+2]=P.z*Math.sign(b.z)+S.z*o,_[s+0]=S.x,_[s+1]=S.y,_[s+2]=S.z,Math.floor(s/v)){case 0:T.set(1,0,0),u[m+0]=It(T,S,"z","y",o,i),u[m+1]=1-It(T,S,"y","z",o,t);break;case 1:T.set(-1,0,0),u[m+0]=1-It(T,S,"z","y",o,i),u[m+1]=1-It(T,S,"y","z",o,t);break;case 2:T.set(0,1,0),u[m+0]=1-It(T,S,"x","z",o,n),u[m+1]=It(T,S,"z","x",o,i);break;case 3:T.set(0,-1,0),u[m+0]=1-It(T,S,"x","z",o,n),u[m+1]=1-It(T,S,"z","x",o,i);break;case 4:T.set(0,0,1),u[m+0]=1-It(T,S,"x","y",o,n),u[m+1]=1-It(T,S,"y","x",o,t);break;case 5:T.set(0,0,-1),u[m+0]=It(T,S,"x","y",o,n),u[m+1]=1-It(T,S,"y","x",o,t);break}}static fromJSON(n){return new Nt(n.width,n.height,n.depth,n.segments,n.radius)}}function lu(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},c={},p=e[0].morphTargetsRelative,b=new qn;b.morphTargetsRelative=p;let S=0;for(let P=0;P<e.length;++P){const w=e[P];let _=0,u=0;if(t!==(w.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in w.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(w.attributes[v]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". Make sure all geometries have the same number of attributes."),null;if(p!==w.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in w.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+".  .morphAttributes must be consistent throughout all geometries."),null;if(w.morphAttributes[v].length!==e[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;c[v]===void 0&&(c[v]=[]),c[v].push(w.morphAttributes[v]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". Make sure all geometries have the same number of morph attributes."),null;if(n){let v;if(t)v=w.index.count;else if(w.attributes.position!==void 0)v=w.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". The geometry must have either an index or a position attribute"),null;b.addGroup(S,v,P),S+=v}}if(t){let P=0;const w=[];for(let _=0;_<e.length;++_){const u=e[_].index;for(let v=0;v<u.count;++v)w.push(u.getX(v)+P);P+=e[_].attributes.position.count}b.setIndex(w)}for(const P in o){const w=Ha(o[P]);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+P+" attribute."),null;b.setAttribute(P,w)}for(const P in c){const w=c[P][0].length;if(w!==0){b.morphAttributes=b.morphAttributes||{},b.morphAttributes[P]=[];for(let _=0;_<w;++_){const u=[];for(let T=0;T<c[P].length;++T)u.push(c[P][T][_]);const v=Ha(u);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+P+" morphAttribute."),null;b.morphAttributes[P].push(v)}}}return b}function Ha(e){let n,t,i,r=-1,o=0;for(let S=0;S<e.length;++S){const P=e[S];if(n===void 0&&(n=P.array.constructor),n!==P.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=P.itemSize),t!==P.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=P.normalized),i!==P.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=P.gpuType),r!==P.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=P.count*t}const c=new n(o),p=new jt(c,t,i);let b=0;for(let S=0;S<e.length;++S){const P=e[S];if(P.isInterleavedBufferAttribute){const w=b/t;for(let _=0,u=P.count;_<u;_++)for(let v=0;v<t;v++){const T=P.getComponent(_,v);p.setComponent(_+w,v,T)}}else c.set(P.array,b);b+=P.count*t}return r!==void 0&&(p.gpuType=r),p}const Nn=4,an=2,At=.735,cu=.033,Lt=-1.825,gt=-.06,Mt=32,mn=Nn/Mt,pn=mn/Math.sqrt(12),Va=2*Math.PI/3;function fu(e,n){const t=new qn,i=12*Mt,r=new jt(new Float32Array(Mt*18*3),3),o=new jt(new Float32Array(r.array.length),3),c=new jt(new Float32Array(Mt*18*2),2),p=[];t.setAttribute("position",r.setUsage(_a)),t.setAttribute("normal",o.setUsage(_a)),t.setAttribute("uv",c);const b=[];for(let _=0;_<3;_++){const u=n[_%n.length];b.push(new _r({map:u,color:15592941,emissiveMap:u,emissive:16777215,emissiveIntensity:.31})),t.addGroup(p.length,Mt*6,_);for(let v=0;v<Mt;v++){const T=(_*Mt+v)*4;c.setXY(T,v/Mt,0),c.setXY(T+1,(v+1)/Mt,0),c.setXY(T+2,(v+1)/Mt,1),c.setXY(T+3,v/Mt,1),p.push(T,T+1,T+2,T,T+2,T+3)}}b.push(new Qe({color:3421754,roughness:.68})),t.addGroup(p.length,Mt*6,3);for(let _=0;_<Mt;_++){const u=i+_*6;p.push(u,u+2,u+1,u+3,u+4,u+5);for(let v=0;v<6;v++)o.setXYZ(u+v,0,v<3?-1:1,0)}t.setIndex(p),t.boundingSphere=new os(new Ce,Math.hypot(Nn/2,an/2,pn*2));const S=new rt(t,b);S.name="Rotating triangular print carriers",S.position.set(0,At,cu),e.add(S);let P=NaN;function w(_){if(_===P)return;P=_;const u=Math.floor(_),v=_-u,T=.39;for(let d=0;d<Mt;d++){const s=T*d/(Mt-1),m=Yt.smoothstep(v,s,s+1-T),M=-Va*(u%3+m),x=-pn/3*Math.sin(3*M),R=-Nn/2+(d+.5)*mn+x;for(let E=0;E<3;E++){const a=M+E*Va,h=Math.sin(a),F=Math.cos(a),U=R+h*pn-F*mn/2,y=R+h*pn+F*mn/2,G=F*pn+h*mn/2,$=F*pn-h*mn/2,L=(E*Mt+d)*4;r.setXYZ(L,U,-an/2,G),r.setXYZ(L+1,y,-an/2,$),r.setXYZ(L+2,y,an/2,$),r.setXYZ(L+3,U,an/2,G);for(let W=0;W<4;W++)o.setXYZ(L+W,h,0,F);const k=i+d*6+E;r.setXYZ(k,U,-an/2,G),r.setXYZ(k+3,U,an/2,G)}}r.needsUpdate=!0,o.needsUpdate=!0}return w(0),w}function du(e,n){const t=e.getAttribute("position"),i=new jt(new Float32Array(t.count*3),3);for(let r=0;r<t.count;r++){const o=n(t.getX(r),t.getY(r),t.getZ(r));i.setXYZ(r,o,o,o)}e.setAttribute("color",i)}function uu(e){const n=new Qe({color:12830668,roughness:.25,metalness:.93}),t=new Qe({color:8225930,roughness:.33,metalness:.85}),i=new Qe({color:6646386,roughness:.44,metalness:.68}),r=new Qe({color:1579806,roughness:.65,metalness:.24});n.name="aluminium profiles and mast",t.name="steel framework and flange",i.name="galvanised backing",r.name="insets and fastener seats";const o=new Map,c=At-1.09;function p(u,v,T){if(v<c-.001){const s=Math.abs(v-(c-.51)),m=Yt.smoothstep(c-v,0,.28),M=Yt.smoothstep(v-Lt,.055,.23),x=Yt.smoothstep(s,.05,.14),R=Yt.smoothstep(Math.hypot(u,T-gt),.164,.295);return(.46+.54*m)*(.44+.56*x)*(.31+.69*Math.max(M,R))}const d=Math.abs(v-At);if(T<-.051&&T>-.11&&Math.abs(u)<2){const s=Yt.smoothstep(Math.abs(d-.675),.048,.17),m=Yt.smoothstep(Math.abs(u-.92*Math.round(u/.92)),.015,.13),M=Yt.smoothstep(1-d,0,.1);return(.15+.85*s)*(.49+.51*m)*(.4+.6*M)}return 1}function b(u,v,T,d,s){const m=o.get(u)??[];v.translate(T,d,s),du(v,p),m.push(v.index?v.toNonIndexed():v),o.set(u,m)}function S(u,v,T,d,s,m,M,x=.003){const R=u===i?new dn(s,m,M,5,36,1):new Nt(s,m,M,1,x);b(u,R,v,T,d)}function P(u,v,T,d,s,m,M=48){const x=new Cn(m,m,s-d,M,s-d>1?36:1);b(u,x,v,(s+d)/2,T)}function w(u,v,T,d,s){const m=new Cn(s,s,.008,6);m.rotateX(Math.PI/2).rotateY(d);const M=new Cn(s*1.28,s*1.28,.005,12);M.rotateX(Math.PI/2).rotateY(d),b(r,M,u-Math.sin(d)*.002,v,T-Math.cos(d)*.002),b(n,m,u,v,T)}for(const u of[-1,1]){const v=At+u*1.045;S(t,0,v,-.01,4.16,.09,.24,.008),S(r,0,v-u*.03,.113,4.14,.026,.006),S(n,0,v+u*.01,.115,4.15,.052,.01,.004),S(n,0,v,-.137,4.15,.073,.014);const T=u*2.04;S(t,T,At,-.01,.08,2,.24,.006),S(r,T-u*.027,At,.113,.024,2,.006),S(n,T+u*.009,At,.115,.052,2,.01),S(n,u*2.08,At,-.015,.009,1.99,.125);for(const d of[-.92,-.48,0,.48,.92])w(u*2.088,At+d,-.015,u*Math.PI/2,.011)}S(r,0,At,-.066,4,2,.024);for(let u=0;u<12;u++){const v=(u-5.5)*Nn/12;S(i,v,At,-.088,Nn/12-.003,2,.02,.005)}for(const u of[-.675,.675]){const v=At+u;S(t,0,v,-.138,3.99,.084,.08);for(const T of[-1,1])S(n,0,v+T*.048,-.138,3.99,.012,.08)}for(const u of[-1.84,-.92,0,.92,1.84]){S(t,u,At,-.199,.071,1.94,.042);for(const v of[-.675,.675]){S(n,u,At+v,-.226,.13,.096,.012);for(const T of[-1,1])w(u+T*.041,At+v,-.236,Math.PI,.013)}}S(t,0,c-.036,gt,1.86,.072,.212,.006),S(n,0,c-.086,gt,.54,.028,.35),P(n,0,gt,Lt+.05,c-.1,.128),P(t,0,gt,c-.157,c-.1,.152),P(t,0,gt,c-.562,c-.455,.153);for(const u of[.562,.455])P(n,0,gt,c-u-.004,c-u+.004,.157);for(const u of[-1,1]){const v=new Ce(u*.146,c-.51,gt),T=new Ce(u*.78,c-.086,gt),d=new Cn(.032,.032,v.distanceTo(T),18,12),s=v.clone().lerp(T,.5);d.rotateZ(-u*Math.atan2(Math.abs(T.x-v.x),T.y-v.y)),b(t,d,s.x,s.y,gt),S(t,T.x,T.y-.012,gt,.087,.052,.092),w(T.x,T.y-.012,gt+.05,0,.015)}S(t,0,Lt+.025,gt,.68,.05,.58,.007),P(t,0,gt,Lt+.05,Lt+.094,.171);for(const u of[-.27,.27])for(const v of[gt-.22,gt+.22])P(r,u,v,Lt+.05,Lt+.057,.041,20),P(n,u,v,Lt+.057,Lt+.091,.032,6),P(t,u,v,Lt+.091,Lt+.106,.017,16);const _=new gr;_.moveTo(.128,.05),_.lineTo(.255,.05),_.lineTo(.255,.077),_.lineTo(.147,.296),_.lineTo(.128,.296),_.closePath();for(let u=0;u<4;u++){const v=new vr(_,{depth:.018,bevelSize:.0018,bevelThickness:.0018,bevelSegments:1});v.translate(0,0,-.009).rotateY(Math.PI*u/2),b(t,v,0,Lt,gt)}for(const[u,v]of o){u.vertexColors=!0;const T=new rt(lu(v),u);T.name="Billboard "+u.name,e.add(T);for(const d of v)d.dispose()}}function pu(e){const n=new Ot;uu(n);const t=fu(n,e);return{group:n,turnPanels:t,base:Lt,height:3.65,yaw:.27,pitch:.07}}function hu(e){const n=new Ot,t=[];function i(m,M,x){const R=m.getAttribute("position").clone();for(let E=0;E<R.count;E++){const a=R.getX(E)/o+.5,h=R.getY(E)/c+.5,F=r((h-.49)/.34)*Math.max(0,Math.sin(Math.PI*a)),U=x?0:Math.max(0,h-p)*c;R.setXYZ(E,R.getX(E),R.getY(E)-.084*F-.73*U,R.getZ(E)+(x?.31:-.29)*F-U*.96)}m.morphAttributes.position=[R],t.push($e(n,m,M))}const r=m=>Yt.smoothstep(m,0,1),o=1.48,c=2.3,p=.83;function b(m,M,x){const R=Math.min(m,1-m),E=r((R-.037)/.095)*r(M/.085)*r((p-M)/.1),a=r(R/.036)*r(M/.023),h=.044*Math.sin(m*Math.PI)*Math.sin(M*4.3),F=.004*Math.sin(52*m+13*M)*Math.sin(61*M-m*18)+.002*Math.sin(m*93-23*M),U=Math.sin(m*Math.PI)**.5*Math.sin(Math.min(1,M/p)*Math.PI),y=h+F-.68*Math.max(0,M-.81)**1.55,G=r((M-.68)/.17)*r(R/.17),$=.0035+.01*a+E*(.044+.061*U)+.061*G,L=x===1?$:-$;return new Ce((m-.5)*(o-.035*U)+.008*Math.sin(M*13),(M-.5)*c+.012*Math.sin(7*m)*M,y+L)}const S=new Qe({map:e,metalness:.46,roughness:.31,side:yt,color:new Xe(.75,.76,.81)});S.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
      vec4 face=texture2D(map,vMapUv);
      // The blue sticker is printed vinyl, not silver film.
      float label=smoothstep(.04,.53,face.b-face.r);
      diffuseColor*=vec4(mix(face.rgb,face.rgb*1.35,label),1.);
    `).replace("#include <opaque_fragment>",`
      vec3 compressed=outgoingLight/(1.+max(outgoingLight-.48,0.)*.83);
      outgoingLight=mix(compressed,outgoingLight,label);
      #include <opaque_fragment>
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor*=1.-label;`)};const P=.2005,w=.791,_=.041,u=.958;function v(m){const M=m?S:new Qe({map:e,metalness:.64,roughness:.31,side:yt,color:new Xe(.72,.73,.77)});m||(M.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float flap=smoothstep(.793,.806,vMapUv.y);
        vec3 paperInk=texture2D(map,vMapUv).rgb;
        outgoingLight=mix(outgoingLight*.89,paperInk*(.69+.14*abs(normal.z)),flap*.96);
        #include <opaque_fragment>
      `)});const x=new fn(1,1,196,m?224:272),{position:R,uv:E}=x.attributes;for(let a=0;a<R.count;a++){const h=E.getX(a),F=E.getY(a)*(m?p:1),U=b(h,F,m?1:-1),y=F*29.1,G=(17*h+.25+.5*(Math.round(y)%2))%1-.5,$=y-Math.round(y),L=1-r(Math.sqrt(G*G+$*$)/.46),k=Math.min(h,1-h),W=L*r((k-.045)/.06)*r(F/.038),H=.002*Math.cos(F*780)*(1-r(k/.062)),ne=m?r((h-.145)/.024)*r((.363-h)/.024)*r((F-.05)/.018)*r((.51-F)/.015):0;U.z+=(m?1:-1)*(.0055*W*(1-ne)+H),R.setXYZ(a,U.x,U.y,U.z);const Z=m||F>.81?h:.64+Math.asin(Math.sin((h-.5)*Math.PI*2))*.146;E.setXY(a,P+(w-P)*Z,_+(u-_)*F)}x.computeVertexNormals(),i(x,M,m)}v(!0),v(!1);const T=new Qe({color:12567758,metalness:.78,roughness:.35,side:yt});function d(m){const M=new fn(1,1,192,1),{uv:x,position:R}=M.attributes;for(let E=0;E<R.count;E++){const a=x.getX(E),h=b(m??a,m===null?0:a*p,x.getY(E)===0?1:-1);R.setXYZ(E,h.x,h.y,h.z)}M.computeVertexNormals(),$e(n,M,T)}d(0),d(1),d(null);const s=new Sr(Array.from({length:80},(m,M)=>b(M/79,p,1)));return i(new Er(s,100,.006,8,!1),T,!0),{group:n,base:-c/2-.012,height:c,yaw:-.31,pitch:.11,unwrap(m){for(const M of t)M.morphTargetInfluences[0]=m}}}const Xt=[[.477,-1.054,132,722,73],[.488,-1.052,135,723,74],[.493,-1.045,137,721,74],[.507,-.953,140,698,73],[.511,-.948,141,698,73],[.519,-.94,142,694,72],[.532,-.788,147,655,76],[.538,-.78,148,654,75],[.546,-.775,150,650,78],[.561,-.64,155,613,81],[.58,-.48,160,573,84],[.6,-.3,166,526,87],[.62,-.13,171,482,90],[.639,.04,177,437,93],[.66,.22,183,390,95],[.683,.41,190,347,99],[.703,.59,196,310,104],[.72,.746,202,280,110],[.73,.811,205,238,111]];function Wa(e,n=!1){const t=new Ot,i=new oi(Xt.map(([M,x])=>new mt(M,x)),160,-Math.PI),r=i.attributes.uv;for(let M=0;M<r.count;M++){const x=(Math.floor(M/Xt.length)/160-.5)*Math.PI*2,[,,R,E,a]=Xt[M%Xt.length],h=Math.abs(x),F=x>0?1:-1,U=h<1.12?Math.sin(h):.9+.025*Math.sin((h-1.12)*5.5),y=Math.cos(Math.min(1.12,h));r.setXY(M,(311+F*R*U)/600,1-(E+a*y)/900)}const o=new Float32Array(r.count),c=new Float32Array(r.count);for(let M=0;M<o.length;M++){const x=Math.max(0,Math.abs(Math.floor(M/Xt.length)/80-1)*Math.PI-1.6)/(Math.PI-1.6);o[M]=.5*x*x*(3-2*x),c[M]=Math.abs(Math.floor(M/Xt.length)/80-1)*Math.PI}i.setAttribute("azimuth",new jt(c,1)),i.setAttribute("edgeMix",new jt(o,1));const p=i.attributes.uv.clone();for(let M=0;M<r.count;M++)p.setXY(M,Math.floor(M/Xt.length)/160,(Xt[M%Xt.length][1]+1.054)/1.865);i.setAttribute("cylinder",p);const b=new Qe({map:e,color:new Xe(1.11,1.11,1.11),roughness:.72,envMapIntensity:.12});b.customProgramCacheKey=()=>n?"tea":"coffee",b.onBeforeCompile=M=>{M.vertexShader=`attribute vec2 cylinder; varying vec2 vPaper; attribute float edgeMix,azimuth; varying float vMix,vAngle;
`+M.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vPaper=cylinder; vMix = edgeMix; vAngle=azimuth;`),M.fragmentShader=`varying vec2 vPaper; varying float vMix,vAngle;
`+M.fragmentShader.replace("#include <map_fragment>",`
      vec4 texel=texture2D(map, vMapUv);
      vec4 otherEdge=texture2D(map, vec2(622./600.-vMapUv.x,vMapUv.y));
      // End the projected photograph at the unprinted shoulder.
      float back=smoothstep(.99,1.43,vAngle);
      vec3 stock=${n?"mix(vec3(.35,.235,.225),vec3(.081,.014,.042),smoothstep(.10,.31,vMapUv.y))":"mix(vec3(.29,.418,.65),vec3(.39,.505,.72),vMapUv.y)"};
      // Fine matte grain anchored to the cylinder, including at the seam.
      vec2 cell=floor(vPaper*vec2(970.,530.));
      vec3 seed=fract(vec3(cell.xyx)*.1031);
      seed+=dot(seed,seed.yzx+33.33);
      float grain=fract((seed.x+seed.y)*seed.z)-.5;
      stock*=1.+grain*${n?".19":".035"};
      vec4 front=mix(texel,otherEdge,vMix);
      diffuseColor*=mix(front,vec4(stock,1.),back);
    `)},$e(t,i,b);const S=new Qe({color:n?11769753:13358824,metalness:.06,roughness:.33,envMapIntensity:.52}),P=new Qe({color:15462394,roughness:.26,envMapIntensity:.8});function w(M,x){$e(t,new oi(M.map(([R,E])=>new mt(R,E)),160,-Math.PI),x)}const _=[[.712,.696,404],[.722,.696,404],[.728,.704,402],[.747,.775,385],[.77,.855,369],[.778,.877,363],[.797,.899,357],[.789,.92,352],[.773,.922,352],[.76,.905,354],[.749,.855,361],[.74,.81,366]],u=new oi(_.map(([M,x])=>new mt(M,x)),160),v=u.attributes.uv;for(let M=0;M<v.count;M++){const[x,,R]=_[M%_.length],E=.82*Math.sin(Math.floor(M/_.length)*Math.PI/80);v.setXY(M,(311+x*290*Math.sin(E))/600,1-(R-(n?5:0)-x*154*(1-Math.cos(E)))/900)}$e(t,u,new Qe({map:e,roughness:.36,color:new Xe(1.16,1.16,1.16)}));const T=$e(t,new Mr(.786,.016,24,160),P,0,.91);T.rotation.x=Math.PI/2,w([[.01,-1.026],[.435,-1.026],[.459,-1.052],[.477,-1.054]],S);const d=$e(t,new ga(.46,120),S,0,-1.025);d.rotation.x=Math.PI/2;const s=new ga(.76,160),m=s.attributes.position;for(let M=0;M<m.count;M++)s.attributes.uv.setXY(M,(310+m.getX(M)*219/.756)/600,1-(230-m.getY(M)*109/.756)/900);return $e(t,s,new Qe({map:e,roughness:n?.27:.58,envMapIntensity:.16}),0,.864).rotation.x=-Math.PI/2,{group:t,base:-1.055,height:2.44,yaw:0,pitch:.578}}function $e(e,n,t,i=0,r=0,o=0){const c=new rt(n,t);return c.position.set(i,r,o),e.add(c),c}function wn(e,n=.23){return new Qe({color:e,roughness:n,metalness:.93,envMapIntensity:1.55})}function gi(e){return new Qe({map:e,roughness:.74,envMapIntensity:.12})}const mu=new Ce(0,1,0);function Ct(e,n,t,i,r){const o=new Ce(...i),c=new Ce(...r),p=$e(e,new Cn(t,t,o.distanceTo(c),24),n);return p.position.lerpVectors(o,c,.5),p.quaternion.setFromUnitVectors(mu,c.sub(o).normalize()),p}function _u([e,n]){const t=new Ot,i=gi(e),r=1.36,o=r*2480/1748,c=o+.219,p=Math.PI/12,b=c*Math.cos(p)+.016,S=.027,P=wn(15000806),w=wn(10000539,.32),_=wn(4802896,.34),u=new Qe({color:2105379,roughness:.72}),v=new Qe({color:4408134,roughness:.46,metalness:.36}),T=[],d=[],s=new Ot;t.add(s);for(const R of[1,-1]){const E=new Ot;E.position.set(0,b,R*S),E.rotation.y=R===1?0:Math.PI,t.add(E);const a=new Ot;if(T.push(a),a.rotation.x=-p,E.add(a),$e(a,new Nt(r+.018,o+.018,.025,2,.005),v,0,-o/2-.022),R>0)$e(a,new fn(r,o),i,0,-o/2-.022,.013);else{const h=new Qe({color:8750472,metalness:.55,roughness:.48});$e(a,new Nt(r,o,.004,2,.002),h,0,-o/2-.022,.014);for(const F of[-r/2+.028,r/2-.028])for(const U of[-.055,-o+.011])Ct(a,w,.013,[F,U,.015],[F,U,.019]),Ct(a,P,.008,[F,U,.019],[F,U,.021])}for(const h of[-r/2-.025,r/2+.025]){Ct(a,P,.026,[h,.003,0],[h,-c,0]),Ct(a,u,.0275,[h,-c+.045,0],[h,-c-.009,0]),Ct(a,w,.005,[h,-.01,.024],[h,-c+.05,.024]),Ct(a,_,.0266,[h,.006,0],[h,-.013,0]);const F=Math.sign(h);$e(a,new Nt(.006,.072,.054,3,.009),w,h+F*.026,-.012,-.003),Ct(a,_,.013,[h,-.012,0],[h+F*.032,-.012,0]),Ct(a,P,.007,[h+F*.031,-.012,0],[h+F*.035,-.012,0])}for(const h of[0,-o-.044])$e(a,new Nt(r+.009,.044,.043,3,.008),P,0,h,.003),Ct(a,w,.003,[-r/2,h-.013,.025],[r/2,h-.013,.025])}for(const R of[-r/2-.025,r/2+.025]){Ct(s,P,.026,[R,b,-S],[R,b,S]);const E=S+c*.64*Math.sin(p),a=b-c*.64*Math.cos(p);$e(s,new Nt(.014,.028,2*E,2,.004),w,R,a,0);for(const h of[-E,0,E])Ct(s,_,.011,[R-.029,a,h],[R+.029,a,h])}const m=S+c*.64*Math.sin(p);for(const R of s.children)R.position.y<b-.01&&d.push(R);const M=T.flatMap((R,E)=>R.children.filter((a,h)=>E!==0||h!==1)),x=R=>{const E=p*R;for(const h of T)h.rotation.x=-E;const a=S+c*.64*Math.sin(E);for(const h of d)h.position.y=b-c*.64*Math.cos(E),h.geometry instanceof Nt?h.scale.z=a/m:h.position.z&&(h.position.z=Math.sign(h.position.z)*a);s.visible=R>0;for(const h of M)h.visible=R>0,h instanceof rt&&(h.material.transparent=R<.3,h.material.opacity=Math.min(1,R/.3))};return t.children.forEach(R=>R.position.y-=b/2),{group:t,openStand:x,flavor:R=>{i.map=R?n:e},base:-b/2+.006,height:b+.065,yaw:.52,pitch:.092}}function gu(e,n){const t=new Ot,i=.96,r=2.4,o=new Qe({color:14277076,roughness:.89,side:xt}),c=e.map((S,P)=>{S.offset.set(1/98,1/242),S.repeat.set(96/98,240/242);const w=$e(t,new fn(i,r),gi(S));return w.name="panel-"+(P+1),$e(w,w.geometry,o),w}),p=$e(t,new dn(i-.002,.002,i-.002),new Qe({color:13684685}),0,r/2-.002);function b(S){const P=S*Math.PI/2;let w=0,_=0,u=0,v=0;for(let T=0;T<4;T++){const d=(T-1.5)*P,s=i*Math.cos(d),m=-i*Math.sin(d),M=c[T];M.rotation.y=d,M.position.set(w+s/2,0,_+m/2),u+=M.position.x,v+=M.position.z,w+=s,_+=m}for(const T of c)T.position.x-=u/4,T.position.z-=v/4;p.rotation.y=P/2,p.visible=S>=.9999}return b(1),{group:t,height:r,base:-r/2,yaw:n?Math.PI-.17:-Math.PI/2-.17,pitch:.062,fold:b}}function vu([e,n],t){const i=new Ot,r=1.75,o=r*(t?1748/2480:1240/1748),c=o/2,p=r/2,b=new gr,S=.014;b.moveTo(-c+S,-p),b.lineTo(c-S,-p),b.quadraticCurveTo(c,-p,c,-p+S),b.lineTo(c,p-S),b.quadraticCurveTo(c,p,c-S,p),b.lineTo(-c+S,p),b.quadraticCurveTo(-c,p,-c,p-S),b.lineTo(-c,-p+S),b.quadraticCurveTo(-c,-p,-c+S,-p);const P=new ss,w=p-.0445*r,_=.0132*r,u=.008*o,v=.071*o;P.moveTo(u-v,w+_),P.lineTo(u+v,w+_),P.absarc(u+v,w,_,Math.PI/2,-Math.PI/2,!0),P.lineTo(u-v,w-_),P.absarc(u-v,w,_,-Math.PI/2,Math.PI/2,!0),b.holes.push(P);const T=new Qe({color:14013391,roughness:.62}),d=new vr(b,{depth:.012,bevelSegments:2,bevelThickness:.001,bevelSize:.001,curveSegments:16});$e(i,d,T,0,0,-.006);for(const[E,a]of[[1,e],[-1,n]]){const h=new ls(b,24),F=h.attributes.position,U=h.attributes.uv;for(let G=0;G<F.count;G++)U.setXY(G,.5+E*F.getX(G)/o,.5+F.getY(G)/r);const y=gi(a);y.side=E===1?vn:xt,y.roughness=.5,$e(i,h,y,0,0,E*.0071)}const s=wn(15132130,.19),m=wn(10197920,.3),M=new Qe({color:404430,roughness:.85});M.onBeforeCompile=E=>{E.vertexShader=`varying vec2 vBand;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBand=position.xy;`),E.fragmentShader=`varying vec2 vBand;
`+E.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBand*vec2(128.,160.);
      vec2 detail=1.-smoothstep(vec2(.2),vec2(.65),fwidth(thread));
      vec2 weave=cos(thread*6.283185)*detail;
      diffuseColor.rgb*=1.+dot(weave,vec2(.24,.18))+.05*weave.x*weave.y;
    `)};const x=new Sr([new Ce(u,p+.104,.008),new Ce(u,p+.046,.045),new Ce(u,p-.042,.039),new Ce(u,w-.005,0),new Ce(u,p-.051,-.039),new Ce(u,p+.032,-.037),new Ce(u,p+.092,-.005)]);$e(i,new Er(x,42,.014,14,!1),s),Ct(i,m,.025,[u,p+.064,0],[u,p+.137,0]),Ct(i,s,.03,[u,p+.101,0],[u,p+.131,0]),$e(i,new Mr(.074,.012,12,56),s,u,p+.204).scale.set(1.35,1,1);for(const E of[-1,1]){const a=new Ot;i.add(a),a.position.set(u,p+.303,E*.004),a.rotation.z=E*(t?.38:.31),a.rotation.y=E*.25,$e(a,new Nt(.134,1.42,.013,2,.003),M,0,.71);const h=new Qe({color:1255846,roughness:.94});for(const F of[-.058,.058])Ct(a,h,.0016,[F,.006,.007],[F,1.4,.007])}return $e(i,new Nt(.19,.084,.077,3,.009),s,u,p+.302),$e(i,new Nt(.176,.021,.082,3,.004),m,u,p+.311),i.children.forEach(E=>E.position.y-=.14),{group:i,base:-1.17,height:2.22,yaw:t?-.26:.28,pitch:.012}}function Su(e,n){if(e==="billboard")return pu(n);if(e==="first"||e==="second")return gu(n,e==="second");if(e==="stand")return _u(n);if(e==="balloon")return us(n[0]);if(e==="parcel")return hu(n[0]);if(e==="cup"){const t=Wa(n[0]),i=Wa(n[1],!0),r=new Ot;return r.add(t.group,i.group),i.group.visible=!1,{...t,group:r,flavor:o=>{t.group.visible=o===0,i.group.visible=o===1}}}return vu(n,e==="vip")}const Ht=e=>{const n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)};function Tu(e){const n=new ou({antialias:!0,alpha:!0,powerPreference:"low-power"});n.domElement.addEventListener("webglcontextlost",e),n.setClearColor(0,0);const t=new In(n),i=new su,r=t.fromScene(i,.03);i.dispose(),t.dispose();const o=new cs,c=Math.min(n.capabilities.getMaxAnisotropy(),window.innerWidth<=700?4:8),p=new Wn(20,1,.6,120),b=new Za(-1,1,1,-1,.1,20),S=new Set;async function P(_,u,v){const T=u.getContext("2d"),d=await Promise.all(v.map(async k=>{const W=await o.loadAsync(k);return W.colorSpace=za,W.anisotropy=c,W})),s=new mr;s.environment=r.texture,s.environmentIntensity=.052;const m=Su(_,d),M=m.group,x=_==="parcel"?(await Br(async()=>{const{presents:k}=await import("./unpack-BscmN7LW.js");return{presents:k}},__vite__mapDeps([0,1]),import.meta.url)).presents(s,d.slice(1)):null;M.traverse(k=>{k instanceof rt&&k.material.metalness>.3&&(k.material.envMap=r.texture,k.material.envMapIntensity=_==="parcel"?.38:_==="balloon"?.41:.67)}),va(s),va(M);const R=_==="vip"||_==="volunteer",E=new fs(16776703,15066868,1.13),a=new si(16776698,1.95);a.position.set(-3.2,4.1,5.5);const h=new si(14937087,.4);h.position.set(4,1.3,1);const F=new si(16777215,.64);F.position.set(2,4,-3),s.add(M,E,a,h,F);const U=new mt,y=new Ot;s.add(y);function G(k,W,H,ne,Z,J,ee){const xe=new rt(new fn(H*4,ne*4),new ln({transparent:!0,depthWrite:!1,uniforms:{extent:{value:U},clip:{value:_==="first"?.25:0},amount:{value:J*.66},radius:{value:Z},roundness:{value:ee?1:0}},vertexShader:"varying vec2 v; void main(){v=(uv-.5)*4.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; uniform vec2 extent; uniform float clip,amount,radius,roundness;
         void main(){vec2 p=abs(v); float dist=mix(length(max(p-.45,0.)),max(0.,length(p)-.45),roundness);
          vec2 xy=gl_FragCoord.xy/extent;
          float falloff=smoothstep(0.,.16,(.5-abs(xy.x-.5)-clip)/(1.-2.*clip))*smoothstep(0.,.08,xy.y);
          gl_FragColor=vec4(.012,.012,.02,amount*falloff*(1.-smoothstep(0.,radius,dist)));}`}));xe.rotation.x=-Math.PI/2,xe.position.set(k,m.base-.002,W),y.add(xe)}if(_==="billboard")G(0,-.06,.705,.605,.085,.54,!1),G(0,-.06,.82,.72,.56,.2,!1),G(.24,-.56,2.52,1.05,.55,.13,!0);else if(_==="stand"){for(const k of[-.705,.705])for(const W of[-.586,.586])G(k,W,.06,.062,.76,.56,!0),G(k,W,.32,.28,1,.24,!0);G(.25,-.15,1.62,1.22,.68,.33,!1)}else if(_==="parcel")G(0,0,1.52,.17,.42,.52,!1),G(.24,-.11,1.58,.46,.74,.27,!0);else if(!R&&_!=="balloon"){const k=_==="cup";G(0,0,.98,.98,.11,.68,k),G(0,0,1.05,1.05,.4,.32,k),G(.23,-.19,1.28,1.12,.62,.31,!0)}const $=()=>{const k=new Set,W=new Set;s.traverse(H=>{if(H instanceof rt||H instanceof ds){H instanceof rt&&k.add(H.geometry);for(const ne of[H.material].flat())W.add(ne)}}),k.forEach(H=>H.dispose()),W.forEach(H=>H.dispose()),d.forEach(H=>H.dispose()),S.delete($)};return S.add($),{paint:({burst:k=0,entry:W=0,flavor:H=0,yaw:ne,pitch:Z,zoom:J,progress:ee,phase:xe,swing:Ue})=>{const X=u.width,de=u.height;if(!X||!de)return;U.set(X,de);const _e=X/de;(n.domElement.width!==X||n.domElement.height!==de)&&n.setSize(X,de,!1);const Ae=x?Ht(k/.2)*(1-Ht((k-.78)/.22)):0;x&&(x(k,_e),m.unwrap(Ae),J*=1-.355*Ae);const me=_==="billboard",we=_==="stand",tt=m.fold?Ht((ee-.06)/.43):we?Ht((ee-.06)/.33):1,be=m.fold?Ht((ee-.45)/.22):we?Ht((ee-.26)/.22):1;m.flavor?.(H),m.fold?.(tt),m.openStand?.(tt),m.turnPanels?.(xe);const ke=ne*(m.fold?Ht((tt-.69)/.31):1)+m.yaw*be;M.rotation.set(0,ke,Ue,"ZYX"),_==="parcel"&&M.position.set(.9*W,-3.9*W,0),R&&M.position.set(Math.sin(Ue)*1.13,1.13*(1-Math.cos(Ue)),0),y.rotation.y=_==="cup"?0:ke+(m.fold?Math.PI/4:0),y.visible=tt>.92;for(const Rt of y.children){const ut=Rt.material;ut.userData.alpha===void 0&&(ut.userData.alpha=ut.uniforms.amount.value),ut.uniforms.amount.value=ut.userData.alpha*Ht((tt-.92)/.08)*(1-Ht(W*4))}const Ge=Z+m.pitch*tt+.105*Ae;if(_==="balloon"){b.position.set(0,5*Math.sin(Ge),5*Math.cos(Ge)),b.lookAt(0,0,0),w(u,s,b);return}const at=Math.max(me?4.06:we?2.74:R?2.48:_==="cup"?2.86:2.96,(me?4.52:we?2.18:R?1.67:_==="cup"?1.98:1.88)*(_==="first"?2:1)/_e),vt=we?Math.max(2.33,1.57/_e):Math.max(2.78,4.16/_e),Ze=at+(vt-at)*(1-Ht((tt-.2)/.8));p.fov=_==="cup"?5:20;const wt=Ze/(2*Math.tan(p.fov*Math.PI/360))/J,ot=me?.04:_==="cup"?-.016*Math.cos(Ge):we?.064*(1-tt):.78*Ae;p.aspect=_e,p.position.set(0,ot+Math.sin(Ge)*wt,Math.cos(Ge)*wt),p.lookAt(0,ot,0),p.updateProjectionMatrix(),n.render(s,p),T.clearRect(0,0,X,de),T.drawImage(n.domElement,0,0)},dispose:$}}function w(_,u,v){const{width:T,height:d}=_;if(!T||!d)return;(n.domElement.width!==T||n.domElement.height!==d)&&n.setSize(T,d,!1),n.render(u,v);const s=_.getContext("2d");s.clearRect(0,0,T,d),s.drawImage(n.domElement,0,0)}return{load:P,project:w,environment:r.texture,dispose:()=>{S.forEach(_=>_()),r.dispose(),n.domElement.removeEventListener("webglcontextlost",e),n.dispose()}}}export{Ht as ease,Tu as studio};
