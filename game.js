(()=>{var Zs=Object.create;var Gr=Object.defineProperty;var Qs=Object.getOwnPropertyDescriptor;var js=Object.getOwnPropertyNames;var Js=Object.getPrototypeOf,el=Object.prototype.hasOwnProperty;var Dn=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var tl=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of js(n))!el.call(e,r)&&r!==t&&Gr(e,r,{get:()=>n[r],enumerable:!(a=Qs(n,r))||a.enumerable});return e};var Jt=(e,n,t)=>(t=e!=null?Zs(Js(e)):{},tl(n||!e||!e.__esModule?Gr(t,"default",{value:e,enumerable:!0}):t,e));var Ca=Dn((Np,Vr)=>{Vr.exports=__three});var wo=Dn((Vp,Ao)=>{Ao.exports=__three.$music});var Ji=Dn((qp,zo)=>{zo.exports=__three.$levels});var ir=Dn((Yp,Wo)=>{Wo.exports=__three.$track});var qo=Dn(($p,Xo)=>{Xo.exports=__three.$sim});var $o=Dn((Kp,Yo)=>{Yo.exports=__three.$shop});var ea=Dn((Zp,Ko)=>{Ko.exports=__three.$paint});var jo=Dn((Jp,Qo)=>{Qo.exports=__three.$lights});var es=Dn((eh,Jo)=>{Jo.exports=__three.$places});var i=Jt(Ca(),1),l=Jt(Ca(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function co(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function nl(e){let n=new WeakMap;function t(p,_){let M=p.array,b=p.usage,g=M.byteLength,A=e.createBuffer();e.bindBuffer(_,A),e.bufferData(_,M,b),p.onUploadCallback();let T;if(M instanceof Float32Array)T=e.FLOAT;else if(typeof Float16Array<"u"&&M instanceof Float16Array)T=e.HALF_FLOAT;else if(M instanceof Uint16Array)T=e.UNSIGNED_SHORT;else if(M instanceof Int16Array)T=e.SHORT;else if(M instanceof Uint32Array)T=e.UNSIGNED_INT;else if(M instanceof Int32Array)T=e.INT;else if(M instanceof Int8Array)T=e.BYTE;else if(M instanceof Uint8Array)T=e.UNSIGNED_BYTE;else if(M instanceof Uint8ClampedArray)T=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+M);return{buffer:A,type:T,bytesPerElement:M.BYTES_PER_ELEMENT,version:p.version,size:g}}function a(p,_,M){let b=_.array,g=_.updateRanges;if(e.bindBuffer(M,p),g.length===0)e.bufferSubData(M,0,b);else{g.sort(r);let A=0;for(let T=1;T<g.length;T++){let L=g[A],u=g[T];u.start<=L.start+L.count+1?L.count=Math.max(L.count,u.start+u.count-L.start):(++A,g[A]=u)}g.length=A+1;for(let T=0,L=g.length;T<L;T++){let u=g[T];e.bufferSubData(M,u.start*b.BYTES_PER_ELEMENT,b,u.start,u.count)}_.clearUpdateRanges()}_.onUploadCallback()}function r(p,_){return p.start-_.start}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);let _=n.get(p);_&&(e.deleteBuffer(_.buffer),n.delete(p))}function f(p,_){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let b=n.get(p);(!b||b.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let M=n.get(p);if(M===void 0)n.set(p,t(p,_));else if(M.version<p.version){if(M.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(M.buffer,p,_),M.version=p.version}}return{get:o,remove:s,update:f}}var il=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,al=`#ifdef USE_ALPHAHASH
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
#endif`,rl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ol=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ll=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cl=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,fl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dl=`#ifdef USE_BATCHING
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
#endif`,ul=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ml=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gl=`#ifdef USE_IRIDESCENCE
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
#endif`,_l=`#ifdef USE_BUMPMAP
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
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,El=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ml=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Al=`#define PI 3.141592653589793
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
} // validated`,wl=`vec3 transformedNormal = objectNormal;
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
#endif`,yl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ll=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Il=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ul=`#ifdef USE_ENVMAP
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
#endif`,Nl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fl=`#ifdef USE_ENVMAP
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
#endif`,Ol=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Bl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ql=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yl=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$l=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ql=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jl=`PhysicalMaterial material;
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
#endif`,ec=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tc=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ic=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ac=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,rc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uc=`#if defined( USE_POINTS_UV )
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
#endif`,pc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gc=`#if defined( USE_MORPHCOLORS )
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
#endif`,_c=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vc=`#ifdef USE_MORPHTARGETS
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
#endif`,Ec=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bc=`#ifdef USE_NORMALMAP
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
#endif`,Ac=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ic=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vc=`float getShadowMask() {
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
}`,kc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zc=`#ifdef USE_SKINNING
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
#endif`,Wc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xc=`#ifdef USE_SKINNING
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
#endif`,qc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$c=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zc=`#ifdef USE_TRANSMISSION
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
#endif`,Qc=`#ifdef USE_TRANSMISSION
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
#endif`,jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,af=`uniform sampler2D t2D;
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,of=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`#include <common>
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
}`,ff=`#if DEPTH_PACKING == 3200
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
}`,df=`#define DISTANCE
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
}`,uf=`#define DISTANCE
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mf=`uniform float scale;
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#include <common>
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
}`,vf=`uniform vec3 diffuse;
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
}`,Ef=`#define LAMBERT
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
}`,xf=`#define LAMBERT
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
}`,Mf=`#define MATCAP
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
}`,Sf=`#define MATCAP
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
}`,Tf=`#define NORMAL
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
}`,Rf=`#define NORMAL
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
}`,bf=`#define PHONG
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
}`,Af=`#define PHONG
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
}`,wf=`#define STANDARD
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
}`,yf=`#define STANDARD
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
}`,Cf=`#define TOON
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
}`,Lf=`#define TOON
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
}`,Pf=`uniform float size;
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
}`,Df=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Uf=`uniform vec3 color;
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
}`,Nf=`uniform float rotation;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:il,alphahash_pars_fragment:al,alphamap_fragment:rl,alphamap_pars_fragment:ol,alphatest_fragment:sl,alphatest_pars_fragment:ll,aomap_fragment:cl,aomap_pars_fragment:fl,batching_pars_vertex:dl,batching_vertex:ul,begin_vertex:pl,beginnormal_vertex:hl,bsdfs:ml,iridescence_fragment:gl,bumpmap_pars_fragment:_l,clipping_planes_fragment:vl,clipping_planes_pars_fragment:El,clipping_planes_pars_vertex:xl,clipping_planes_vertex:Ml,color_fragment:Sl,color_pars_fragment:Tl,color_pars_vertex:Rl,color_vertex:bl,common:Al,defaultnormal_vertex:wl,displacementmap_pars_vertex:yl,displacementmap_vertex:Cl,emissivemap_fragment:Ll,emissivemap_pars_fragment:Pl,colorspace_fragment:Dl,colorspace_pars_fragment:Il,envmap_fragment:Ul,envmap_common_pars_fragment:Nl,envmap_pars_fragment:Fl,envmap_pars_vertex:Ol,envmap_physical_pars_fragment:$l,envmap_vertex:Hl,fog_vertex:Bl,fog_pars_vertex:Gl,fog_fragment:Vl,fog_pars_fragment:kl,gradientmap_pars_fragment:zl,lightmap_pars_fragment:Wl,lights_lambert_fragment:Xl,lights_lambert_pars_fragment:ql,lights_pars_begin:Yl,lights_toon_fragment:Kl,lights_toon_pars_fragment:Zl,lights_phong_fragment:Ql,lights_phong_pars_fragment:jl,lights_physical_fragment:Jl,lights_physical_pars_fragment:ec,lights_fragment_begin:tc,lights_fragment_maps:nc,lights_fragment_end:ic,lightprobes_pars_fragment:ac,logdepthbuf_fragment:rc,logdepthbuf_pars_fragment:oc,logdepthbuf_pars_vertex:sc,logdepthbuf_vertex:lc,map_fragment:cc,map_pars_fragment:fc,map_particle_fragment:dc,map_particle_pars_fragment:uc,metalnessmap_fragment:pc,metalnessmap_pars_fragment:hc,morphinstance_vertex:mc,morphcolor_vertex:gc,morphnormal_vertex:_c,morphtarget_pars_vertex:vc,morphtarget_vertex:Ec,normal_fragment_begin:xc,normal_fragment_maps:Mc,normal_pars_fragment:Sc,normal_pars_vertex:Tc,normal_vertex:Rc,normalmap_pars_fragment:bc,clearcoat_normal_fragment_begin:Ac,clearcoat_normal_fragment_maps:wc,clearcoat_pars_fragment:yc,iridescence_pars_fragment:Cc,opaque_fragment:Lc,packing:Pc,premultiplied_alpha_fragment:Dc,project_vertex:Ic,dithering_fragment:Uc,dithering_pars_fragment:Nc,roughnessmap_fragment:Fc,roughnessmap_pars_fragment:Oc,shadowmap_pars_fragment:Hc,shadowmap_pars_vertex:Bc,shadowmap_vertex:Gc,shadowmask_pars_fragment:Vc,skinbase_vertex:kc,skinning_pars_vertex:zc,skinning_vertex:Wc,skinnormal_vertex:Xc,specularmap_fragment:qc,specularmap_pars_fragment:Yc,tonemapping_fragment:$c,tonemapping_pars_fragment:Kc,transmission_fragment:Zc,transmission_pars_fragment:Qc,uv_pars_fragment:jc,uv_pars_vertex:Jc,uv_vertex:ef,worldpos_vertex:tf,background_vert:nf,background_frag:af,backgroundCube_vert:rf,backgroundCube_frag:of,cube_vert:sf,cube_frag:lf,depth_vert:cf,depth_frag:ff,distance_vert:df,distance_frag:uf,equirect_vert:pf,equirect_frag:hf,linedashed_vert:mf,linedashed_frag:gf,meshbasic_vert:_f,meshbasic_frag:vf,meshlambert_vert:Ef,meshlambert_frag:xf,meshmatcap_vert:Mf,meshmatcap_frag:Sf,meshnormal_vert:Tf,meshnormal_frag:Rf,meshphong_vert:bf,meshphong_frag:Af,meshphysical_vert:wf,meshphysical_frag:yf,meshtoon_vert:Cf,meshtoon_frag:Lf,points_vert:Pf,points_frag:Df,shadow_vert:If,shadow_frag:Uf,sprite_vert:Nf,sprite_frag:Ff},xi=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),f=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=f,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},Wi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=zr(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kr(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xi(e,n,t){return new xi(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function ai(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:tt.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function kr(e){return ai(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zr(e){return ai(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Of=256,Wr=256,Hf=512,Da=class{constructor(n){this._cubeMapGenerator=new Wi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),Of),f=Math.min(2*s,Wr),p=2/f,_=2/s,M=Math.max(Math.sqrt(Math.max(o*o-_*_/3-p*p/6,0)),.25*_);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=Xi(s,!1,!1),a.texture.minFilter=i.LinearFilter);let b=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Bf());let g=this._blurMaterial.uniforms;return g.envMap.value=b.texture,g.falloff.value=-.5/(M*M),g.level.value=Math.log2(b.width/f),g.sourceSize.value=f,g.radius.value=s>16?Math.ceil(4*M/p):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),Wr),Hf);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xi(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function Bf(){return ai("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},An={basic:{uniforms:(0,i.mergeUniforms)([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([we.common,we.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([we.lights,we.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};An.physical={uniforms:(0,i.mergeUniforms)([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ki={r:0,b:0,g:0},Gf=new i.Matrix4,fo=new i.Matrix3;fo.set(-1,0,0,0,1,0,0,0,1);function Vf(e,n,t,a,r,o){let s=new i.Color(0),f=r===!0?0:1,p,_,M=null,b=0,g=null,A=new WeakMap,T=null;function L(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let c=S.mapping;(c===i.CubeReflectionMapping||c===i.CubeRefractionMapping||c===i.EquirectangularReflectionMapping||c===i.EquirectangularRefractionMapping)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=u(R):S=n.get(S)}return S}function u(R){let S=R.background,c=A.get(R);c===void 0&&(c={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){c.texture.removeEventListener("dispose",c.onTextureDispose),c.texture=null,c.renderTarget.dispose(),c.renderTarget=null}},A.set(R,c));let v=R.backgroundBlurriness;if(c.texture!==S||c.version!==S.pmremVersion||c.blurriness!==v){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;T===null&&(T=new Da(e)),c.renderTarget=T.fromTexture(S,v,c.renderTarget),c.texture!==S&&(c.texture!==null&&c.texture.removeEventListener("dispose",c.onTextureDispose),S.addEventListener("dispose",c.onTextureDispose),c.texture=S),c.version=S.pmremVersion,c.blurriness=v}return c.renderTarget.texture}function d(R){let S=!1,c=L(R);c===null?y(s,f):c&&c.isColor&&(y(c,1),S=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(R,S){let c=L(S);c&&c.isCubeTexture?(_===void 0&&(_=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(v,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),_.material.uniforms.envMap.value=c,_.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(S.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&_.material.uniforms.backgroundRotation.value.premultiply(fo),_.material.toneMapped=i.ColorManagement.getTransfer(c.colorSpace)!==i.SRGBTransfer,(M!==c||b!==c.version||g!==e.toneMapping)&&(_.material.needsUpdate=!0,M=c,b=c.version,g=e.toneMapping),_.layers.enableAll(),R.unshift(_,_.geometry,_.material,0,0,null)):c&&c.isTexture&&(p===void 0&&(p=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=c,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.toneMapped=i.ColorManagement.getTransfer(c.colorSpace)!==i.SRGBTransfer,c.matrixAutoUpdate===!0&&c.updateMatrix(),p.material.uniforms.uvTransform.value.copy(c.matrix),(M!==c||b!==c.version||g!==e.toneMapping)&&(p.material.needsUpdate=!0,M=c,b=c.version,g=e.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function y(R,S){R.getRGB(ki,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(ki.r,ki.g,ki.b,S,o)}function C(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),A=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return s},setClearColor:function(R,S=1){s.set(R),f=S,y(s,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,y(s,f)},render:d,addToRenderList:E,dispose:C}}function kf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=g(null),o=r,s=!1;function f(N,q,O,W,V){let j=!1,B=b(N,W,O,q);o!==B&&(o=B,_(o.object)),j=A(N,W,O,V),j&&T(N,W,O,V),V!==null&&n.update(V,e.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,C(N,q,O,W),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(V).buffer))}function p(){return e.createVertexArray()}function _(N){return e.bindVertexArray(N)}function M(N){return e.deleteVertexArray(N)}function b(N,q,O,W){let V=W.wireframe===!0,j=a[q.id];j===void 0&&(j={},a[q.id]=j);let B=N.isInstancedMesh===!0?N.id:0,Q=j[B];Q===void 0&&(Q={},j[B]=Q);let Y=Q[O.id];Y===void 0&&(Y={},Q[O.id]=Y);let Z=Y[V];return Z===void 0&&(Z=g(p()),Y[V]=Z),Z}function g(N){let q=[],O=[],W=[];for(let V=0;V<t;V++)q[V]=0,O[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:O,attributeDivisors:W,object:N,attributes:{},index:null}}function A(N,q,O,W){let V=o.attributes,j=q.attributes,B=0,Q=O.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ie=V[Y],ue=j[Y];if(ue===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),ie===void 0||ie.attribute!==ue||ue&&ie.data!==ue.data)return!0;B++}return o.attributesNum!==B||o.index!==W}function T(N,q,O,W){let V={},j=q.attributes,B=0,Q=O.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ie=j[Y];ie===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let ue={};ue.attribute=ie,ie&&ie.data&&(ue.data=ie.data),V[Y]=ue,B++}o.attributes=V,o.attributesNum=B,o.index=W}function L(){let N=o.newAttributes;for(let q=0,O=N.length;q<O;q++)N[q]=0}function u(N){d(N,0)}function d(N,q){let O=o.newAttributes,W=o.enabledAttributes,V=o.attributeDivisors;O[N]=1,W[N]===0&&(e.enableVertexAttribArray(N),W[N]=1),V[N]!==q&&(e.vertexAttribDivisor(N,q),V[N]=q)}function E(){let N=o.newAttributes,q=o.enabledAttributes;for(let O=0,W=q.length;O<W;O++)q[O]!==N[O]&&(e.disableVertexAttribArray(O),q[O]=0)}function y(N,q,O,W,V,j,B){B===!0?e.vertexAttribIPointer(N,q,O,V,j):e.vertexAttribPointer(N,q,O,W,V,j)}function C(N,q,O,W){L();let V=W.attributes,j=O.getAttributes(),B=q.defaultAttributeValues;for(let Q in j){let Y=j[Q];if(Y.location>=0){let Z=V[Q];if(Z===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let ie=Z.normalized,ue=Z.itemSize,qe=n.get(Z);if(qe===void 0)continue;let k=qe.buffer,G=qe.type,K=qe.bytesPerElement,fe=G===e.INT||G===e.UNSIGNED_INT||Z.gpuType===i.IntType;if(Z.isInterleavedBufferAttribute){let oe=Z.data,Ce=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,je=Z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Re=0;Re<Y.locationSize;Re++)d(Y.location+Re,oe.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<Y.locationSize;Re++)u(Y.location+Re);e.bindBuffer(e.ARRAY_BUFFER,k);for(let Re=0;Re<Y.locationSize;Re++)y(Y.location+Re,ue/Y.locationSize,G,ie,Ce*K,(je+ue/Y.locationSize*Re)*K,fe)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)d(Y.location+oe,Z.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<Y.locationSize;oe++)u(Y.location+oe);e.bindBuffer(e.ARRAY_BUFFER,k);for(let oe=0;oe<Y.locationSize;oe++)y(Y.location+oe,ue/Y.locationSize,G,ie,ue*K,ue/Y.locationSize*oe*K,fe)}}else if(B!==void 0){let ie=B[Q];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(Y.location,ie);break;case 3:e.vertexAttrib3fv(Y.location,ie);break;case 4:e.vertexAttrib4fv(Y.location,ie);break;default:e.vertexAttrib1fv(Y.location,ie)}}}}E()}function R(){I();for(let N in a){let q=a[N];for(let O in q){let W=q[O];for(let V in W){let j=W[V];for(let B in j)M(j[B].object),delete j[B];delete W[V]}}delete a[N]}}function S(N){if(a[N.id]===void 0)return;let q=a[N.id];for(let O in q){let W=q[O];for(let V in W){let j=W[V];for(let B in j)M(j[B].object),delete j[B];delete W[V]}}delete a[N.id]}function c(N){for(let q in a){let O=a[q];for(let W in O){let V=O[W];if(V[N.id]===void 0)continue;let j=V[N.id];for(let B in j)M(j[B].object),delete j[B];delete V[N.id]}}}function v(N){for(let q in a){let O=a[q],W=N.isInstancedMesh===!0?N.id:0,V=O[W];if(V!==void 0){for(let j in V){let B=V[j];for(let Q in B)M(B[Q].object),delete B[Q];delete V[j]}delete O[W],Object.keys(O).length===0&&delete a[q]}}}function I(){P(),s=!0,o!==r&&(o=r,_(o.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:f,reset:I,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:c,initAttributes:L,enableAttribute:u,disableUnusedAttributes:E}}function zf(e,n,t){let a;function r(p){a=p}function o(p,_){e.drawArrays(a,p,_),t.update(_,a,1)}function s(p,_,M){M!==0&&(e.drawArraysInstanced(a,p,_,M),t.update(_,a,M))}function f(p,_,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,_,0,M);let g=0;for(let A=0;A<M;A++)g+=_[A];t.update(g,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=f}function Wf(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let c=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(c){return!(c!==i.RGBAFormat&&a.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(c){let v=c===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(c!==i.UnsignedByteType&&c!==i.FloatType&&!v&&a.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(c){if(c==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=t.precision!==void 0?t.precision:"highp",M=p(_);M!==_&&((0,i.warn)("WebGLRenderer:",_,"not supported, using",M,"instead."),_=M);let b=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&b===!1;t.reversedDepthBuffer===!0&&b===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&b===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:f,precision:_,logarithmicDepthBuffer:g,reversedDepthBuffer:b,maxTextures:A,maxVertexTextures:T,maxTextureSize:L,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:C,maxSamples:R,samples:S}}function Xf(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,f=new i.Matrix3,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(b,g){let A=b.length!==0||g||a!==0||r;return r=g,a=b.length,A},this.beginShadows=function(){o=!0,M(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(b,g){t=M(b,g,0)},this.setState=function(b,g,A){let T=b.clippingPlanes,L=b.clipIntersection,u=b.clipShadows,d=e.get(b);if(!r||T===null||T.length===0||o&&!u)o?M(null):_();else{let E=o?0:a,y=E*4,C=d.clippingState||null;p.value=C,C=M(T,g,y,A);for(let R=0;R!==y;++R)C[R]=t[R];d.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=E}};function _(){p.value!==t&&(p.value=t,p.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function M(b,g,A,T){let L=b!==null?b.length:0,u=null;if(L!==0){if(u=p.value,T!==!0||u===null){let d=A+L*4,E=g.matrixWorldInverse;f.getNormalMatrix(E),(u===null||u.length<d)&&(u=new Float32Array(d));for(let y=0,C=A;y!==L;++y,C+=4)s.copy(b[y]).applyMatrix4(E,f),s.normal.toArray(u,C),u[C+3]=s.constant}p.value=u,p.needsUpdate=!0}return n.numPlanes=L,n.numIntersection=0,u}}var Xr=256,qf=3,Yf=20,uo=256,po=16,$f=3,Kf=new i.Vector3,Zf=new i.Color,ii=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:f=Kf}=o,p=this._renderer;this._setSize(s);let _=this._allocateTarget(),M=this._getSourceTarget(!0);t>0&&(M.texture.mipmapsAutoUpdate=!1);let b=p.autoClear,g=p.autoClearColor,A=p.autoClearDepth,T=p.autoClearStencil,L=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(n.background=p.getClearColor(Zf));let u=new i.CubeCamera(a,r,M);return u.position.copy(f),u.update(p,n),p.autoClear=b,p.autoClearColor=g,p.autoClearDepth=A,p.autoClearStencil=T,n.background=L,t>0&&(M.texture.mipmapsAutoUpdate=!0,this._blur(_,t)),this._applyPMREM(_),_}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Xr,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?Xr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=Xi(n,!1,!1),a=Math.log2(n)-qf;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Xi(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Qf(),this._integrationMaterial=jf());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/po);for(let s=0;s<=a;s++){let f=e.lodToRoughness(s,a);if(s>a-$f)o.roughness.value=f,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let p=f>0?Math.log2(t)+.5*Math.log2(6/(uo*Math.pow(f,4)))+.5:0;r.roughness.value=f,r.lodBias.value=p,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Jf());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function Qf(){return ai("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uo}u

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
	`)}function jf(){return ai("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:po}},`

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
	`)}function Jf(){return ai("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yf}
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
	`)}function ed(e){let n=new WeakMap,t=new WeakMap,a=null;function r(g,A=!1){return g==null?null:A?s(g):o(g)}function o(g){if(g&&g.isTexture){let A=g.mapping;if(A===i.EquirectangularReflectionMapping||A===i.EquirectangularRefractionMapping)if(n.has(g)){let T=n.get(g).texture;return f(T,g.mapping)}else{let T=g.image;if(T&&T.height>0){let L=new xi(T.height);return L.fromEquirectangularTexture(e,g),n.set(g,L),g.addEventListener("dispose",_),f(L.texture,g.mapping)}else return null}}return g}function s(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let A=g.mapping,T=A===i.EquirectangularReflectionMapping||A===i.EquirectangularRefractionMapping,L=A===i.CubeReflectionMapping||A===i.CubeRefractionMapping;if(T||L){let u=t.get(g),d=u!==void 0?u.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==d)return a===null&&(a=new ii(e)),u=T?a.fromEquirectangular(g,u):a.fromCubemap(g,u),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),u.texture;if(u!==void 0)return u.texture;{let E=g.image;return T&&E&&E.height>0||L&&E&&p(E)?(a===null&&(a=new ii(e)),u=T?a.fromEquirectangular(g):a.fromCubemap(g),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),g.addEventListener("dispose",M),u.texture):null}}}return g}function f(g,A){return A===i.EquirectangularReflectionMapping?g.mapping=i.CubeReflectionMapping:A===i.EquirectangularRefractionMapping&&(g.mapping=i.CubeRefractionMapping),g}function p(g){let A=0,T=6;for(let L=0;L<T;L++)g[L]!==void 0&&A++;return A===T}function _(g){let A=g.target;A.removeEventListener("dispose",_);let T=n.get(A);T!==void 0&&(n.delete(A),T.dispose())}function M(g){let A=g.target;A.removeEventListener("dispose",M);let T=t.get(A);T!==void 0&&(t.delete(A),T.dispose())}function b(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:b}}function td(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function nd(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(T=>delete r[T]);function f(T){p(T.target)}function p(T){T.index!==null&&n.remove(T.index);for(let u in T.attributes)n.remove(T.attributes[u]);T.removeEventListener("dispose",f),delete r[T.id],s.unregister(T);let L=o.get(T);L&&(n.remove(L),o.delete(T)),a.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function _(T,L){return r[L.id]!==void 0||(L.addEventListener("dispose",f),r[L.id]=new WeakRef(L),s.register(L,L.id,L),t.memory.geometries++),L}function M(T){let L=T.attributes;for(let u in L)n.update(L[u],e.ARRAY_BUFFER)}function b(T){let L=T.index,u=T.attributes.position,d=0;if(u===void 0)return;let E=L!==null?L.count:u.count-1,y=u.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,C=new y(Math.ceil(E/3)*6,1),R=C.array;if(L!==null){let c=L.array;d=L.version;for(let v=0,I=0;v<E;v+=3){let P=c[v+0],N=c[v+1],q=c[v+2];R[I++]=P,R[I++]=N,R[I++]=N,R[I++]=q,R[I++]=q,R[I++]=P}}else{d=u.version;for(let c=0,v=0;c<E;c+=3){let I=c+0,P=c+1,N=c+2;R[v++]=I,R[v++]=P,R[v++]=P,R[v++]=N,R[v++]=N,R[v++]=I}}C.version=d;let S=o.get(T);S&&n.remove(S),o.set(T,C)}function g(T){let L=o.get(T);if(L){let u=T.index;u!==null&&L.version<u.version&&b(T)}else b(T);return o.get(T)}function A(){for(let T in r){let L=r[T].deref();L!==void 0&&p(L)}}return{get:_,update:M,getWireframeAttribute:g,dispose:A}}function id(e,n,t){let a;function r(b){a=b}let o,s;function f(b){o=b.type,s=b.bytesPerElement}function p(b,g){e.drawElements(a,g,o,b*s),t.update(g,a,1)}function _(b,g,A){A!==0&&(e.drawElementsInstanced(a,g,o,b*s,A),t.update(g,a,A))}function M(b,g,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,g,0,o,b,0,A);let L=0;for(let u=0;u<A;u++)L+=g[u];t.update(L,a,1)}this.setMode=r,this.setIndex=f,this.render=p,this.renderInstances=_,this.renderMultiDraw=M}function ad(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,f){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=f*(o/3);break;case e.LINES:t.lines+=f*(o/2);break;case e.LINE_STRIP:t.lines+=f*(o-1);break;case e.LINE_LOOP:t.lines+=f*o;break;case e.POINTS:t.points+=f*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function rd(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,f,p){let _=s.morphTargetInfluences,M=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,b=M!==void 0?M.length:0,g=a.get(f);if(g===void 0||g.count!==b){let I=function(){c.dispose(),a.delete(f),f.removeEventListener("dispose",I)};g!==void 0&&g.texture.dispose();let A=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,L=f.morphAttributes.color!==void 0,u=f.morphAttributes.position||[],d=f.morphAttributes.normal||[],E=f.morphAttributes.color||[],y=0;A===!0&&(y=1),T===!0&&(y=2),L===!0&&(y=3);let C=f.attributes.position.count*y,R=1;C>n.maxTextureSize&&(R=Math.ceil(C/n.maxTextureSize),C=n.maxTextureSize);let S=new Float32Array(C*R*4*b),c=new i.DataArrayTexture(S,C,R,b);c.type=i.FloatType,c.needsUpdate=!0;let v=y*4;for(let P=0;P<b;P++){let N=u[P],q=d[P],O=E[P],W=C*R*4*P;for(let V=0;V<N.count;V++){let j=V*v;A===!0&&(r.fromBufferAttribute(N,V),S[W+j+0]=r.x,S[W+j+1]=r.y,S[W+j+2]=r.z,S[W+j+3]=0),T===!0&&(r.fromBufferAttribute(q,V),S[W+j+4]=r.x,S[W+j+5]=r.y,S[W+j+6]=r.z,S[W+j+7]=0),L===!0&&(r.fromBufferAttribute(O,V),S[W+j+8]=r.x,S[W+j+9]=r.y,S[W+j+10]=r.z,S[W+j+11]=O.itemSize===4?r.w:1)}}g={count:b,texture:c,size:new i.Vector2(C,R)},a.set(f,g),f.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let A=0;for(let L=0;L<_.length;L++)A+=_[L];let T=f.morphTargetsRelative?1:1-A;p.getUniforms().setValue(e,"morphTargetBaseInfluence",T),p.getUniforms().setValue(e,"morphTargetInfluences",_)}p.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:o}}function od(e,n,t,a,r){let o=new WeakMap;function s(_){let M=r.render.frame,b=_.geometry,g=n.get(_,b);if(o.get(g)!==M&&(n.update(g),o.set(g,M)),_.isInstancedMesh&&(_.hasEventListener("dispose",p)===!1&&_.addEventListener("dispose",p),o.get(_)!==M&&(t.update(_.instanceMatrix,e.ARRAY_BUFFER),_.instanceColor!==null&&t.update(_.instanceColor,e.ARRAY_BUFFER),o.set(_,M))),_.isSkinnedMesh){let A=_.skeleton;o.get(A)!==M&&(A.update(),o.set(A,M))}return g}function f(){o=new WeakMap}function p(_){let M=_.target;M.removeEventListener("dispose",p),a.releaseStatesOfObject(M),t.remove(M.instanceMatrix),M.instanceColor!==null&&t.remove(M.instanceColor)}return{update:s,dispose:f}}var sd={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function ld(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,_=null,M=new i.BufferGeometry;M.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),M.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let b=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new i.Mesh(M,b),A=new i.OrthographicCamera(-1,1,1,-1,0,1),T=null,L=null,u=!1,d,E=null,y=[],C=!1,R=performance.now();this.setSize=function(S,c){s.setSize(S,c),f!==null&&f.setSize(S,c),p!==null&&p.setSize(S,c);for(let v=0;v<y.length;v++){let I=y[v];I.setSize&&I.setSize(S,c)}},this.setEffects=function(S){y=S,C=y.length>0&&y[0].isRenderPass===!0;let c=s.width,v=s.height;y.length>0&&f===null&&(f=new i.WebGLRenderTarget(c,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),p=new i.WebGLRenderTarget(c,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&y.some(P=>P.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&_===null&&(_=new i.DepthTexture(c,v),o===!0&&(_.format=i.DepthStencilFormat,_.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=I?_:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let P=0;P<y.length;P++){let N=y[P];N.setSize&&N.setSize(c,v),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(_)}},this.begin=function(S,c){if(u||S.toneMapping===i.NoToneMapping&&y.length===0)return!1;if(E=c,c!==null){let v=c.width,I=c.height;(s.width!==v||s.height!==I)&&this.setSize(v,I)}return C===!1&&S.setRenderTarget(s),d=S.toneMapping,S.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return C},this.end=function(S){S.toneMapping=d,u=!0;let c=performance.now(),v=(c-R)/1e3;R=c;let I=s,P=f;for(let N=0;N<y.length;N++){let q=y[N];q.enabled!==!1&&(q.render(S,P,I,v),q.needsSwap!==!1&&(I=P,P=P===f?p:f))}if(T!==S.outputColorSpace||L!==S.toneMapping){T=S.outputColorSpace,L=S.toneMapping,b.defines={},i.ColorManagement.getTransfer(T)===i.SRGBTransfer&&(b.defines.SRGB_TRANSFER="");let N=sd[L];N&&(b.defines[N]=""),b.needsUpdate=!0}b.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(E),S.render(g,A),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){s.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),_!==null&&_.dispose(),M.dispose(),b.dispose()}}var ho=new i.Texture,mo=new i.DepthTexture(1,1),go=new i.CubeDepthTexture(1),_o=new i.DataArrayTexture,vo=new i.Data3DTexture,Eo=new i.CubeTexture,qr=[],Yr=[],$r=new Float32Array(16),Kr=new Float32Array(9),Zr=new Float32Array(4);function ri(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=qr[r];if(o===void 0&&(o=new Float32Array(r),qr[r]=o),n!==0){a.toArray(o,0);for(let s=1,f=0;s!==n;++s)f+=t,e[s].toArray(o,f)}return o}function Ht(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function Bt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function Yi(e,n){let t=Yr[n];t===void 0&&(t=new Int32Array(n),Yr[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function cd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function fd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ht(t,n))return;e.uniform2fv(this.addr,n),Bt(t,n)}}function dd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Ht(t,n))return;e.uniform3fv(this.addr,n),Bt(t,n)}}function ud(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ht(t,n))return;e.uniform4fv(this.addr,n),Bt(t,n)}}function pd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ht(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Bt(t,n)}else{if(Ht(t,a))return;Zr.set(a),e.uniformMatrix2fv(this.addr,!1,Zr),Bt(t,a)}}function hd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ht(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Bt(t,n)}else{if(Ht(t,a))return;Kr.set(a),e.uniformMatrix3fv(this.addr,!1,Kr),Bt(t,a)}}function md(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ht(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Bt(t,n)}else{if(Ht(t,a))return;$r.set(a),e.uniformMatrix4fv(this.addr,!1,$r),Bt(t,a)}}function gd(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function _d(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ht(t,n))return;e.uniform2iv(this.addr,n),Bt(t,n)}}function vd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ht(t,n))return;e.uniform3iv(this.addr,n),Bt(t,n)}}function Ed(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ht(t,n))return;e.uniform4iv(this.addr,n),Bt(t,n)}}function xd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Md(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ht(t,n))return;e.uniform2uiv(this.addr,n),Bt(t,n)}}function Sd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ht(t,n))return;e.uniform3uiv(this.addr,n),Bt(t,n)}}function Td(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ht(t,n))return;e.uniform4uiv(this.addr,n),Bt(t,n)}}function $i(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function Rd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=$i(mo):o=ho,t.setTexture2D(n||o,r)}function bd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||vo,r)}function Ad(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=$i(go):o=Eo,t.setTextureCube(n||o,r)}function wd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||_o,r)}function yd(e){switch(e){case 5126:return cd;case 35664:return fd;case 35665:return dd;case 35666:return ud;case 35674:return pd;case 35675:return hd;case 35676:return md;case 5124:case 35670:return gd;case 35667:case 35671:return _d;case 35668:case 35672:return vd;case 35669:case 35673:return Ed;case 5125:return xd;case 36294:return Md;case 36295:return Sd;case 36296:return Td;case 35678:case 36198:case 36298:case 36306:case 35682:return Rd;case 35679:case 36299:case 36307:return bd;case 35680:case 36300:case 36308:case 36293:return Ad;case 36289:case 36303:case 36311:case 36292:return wd}}function Cd(e,n){e.uniform1fv(this.addr,n)}function Ld(e,n){let t=ri(n,this.size,2);e.uniform2fv(this.addr,t)}function Pd(e,n){let t=ri(n,this.size,3);e.uniform3fv(this.addr,t)}function Dd(e,n){let t=ri(n,this.size,4);e.uniform4fv(this.addr,t)}function Id(e,n){let t=ri(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ud(e,n){let t=ri(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Nd(e,n){let t=ri(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Fd(e,n){e.uniform1iv(this.addr,n)}function Od(e,n){e.uniform2iv(this.addr,n)}function Hd(e,n){e.uniform3iv(this.addr,n)}function Bd(e,n){e.uniform4iv(this.addr,n)}function Gd(e,n){e.uniform1uiv(this.addr,n)}function Vd(e,n){e.uniform2uiv(this.addr,n)}function kd(e,n){e.uniform3uiv(this.addr,n)}function zd(e,n){e.uniform4uiv(this.addr,n)}function Wd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ht(a,o)||(e.uniform1iv(this.addr,o),Bt(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=$i(mo):s=ho;for(let f=0;f!==r;++f)t.setTexture2D(n[f]||s,o[f])}function Xd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ht(a,o)||(e.uniform1iv(this.addr,o),Bt(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||vo,o[s])}function qd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ht(a,o)||(e.uniform1iv(this.addr,o),Bt(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=$i(go):s=Eo;for(let f=0;f!==r;++f)t.setTextureCube(n[f]||s,o[f])}function Yd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ht(a,o)||(e.uniform1iv(this.addr,o),Bt(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||_o,o[s])}function $d(e){switch(e){case 5126:return Cd;case 35664:return Ld;case 35665:return Pd;case 35666:return Dd;case 35674:return Id;case 35675:return Ud;case 35676:return Nd;case 5124:case 35670:return Fd;case 35667:case 35671:return Od;case 35668:case 35672:return Hd;case 35669:case 35673:return Bd;case 5125:return Gd;case 36294:return Vd;case 36295:return kd;case 36296:return zd;case 35678:case 36198:case 36298:case 36306:case 35682:return Wd;case 35679:case 36299:case 36307:return Xd;case 35680:case 36300:case 36308:case 36293:return qd;case 36289:case 36303:case 36311:case 36292:return Yd}}var Ia=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=yd(t.type)}},Ua=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$d(t.type)}},Na=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let f=r[o];f.setValue(n,t[f.id],a)}}},La=/(\w+)(\])?(\[|\.)?/g;function Qr(e,n){e.seq.push(n),e.map[n.id]=n}function Kd(e,n,t){let a=e.name,r=a.length;for(La.lastIndex=0;;){let o=La.exec(a),s=La.lastIndex,f=o[1],p=o[2]==="]",_=o[3];if(p&&(f=f|0),_===void 0||_==="["&&s+2===r){Qr(t,_===void 0?new Ia(f,e,n):new Ua(f,e,n));break}else{let b=t.map[f];b===void 0&&(b=new Na(f),Qr(t,b)),t=b}}}var ni=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let f=n.getActiveUniform(t,s),p=n.getUniformLocation(t,f.name);Kd(f,p,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let f=t[o],p=a[f.id];p.needsUpdate!==!1&&f.setValue(n,p.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function jr(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var Zd=37297,Qd=0;function jd(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let f=s+1;a.push(`${f===n?">":" "} ${f}: ${t[s]}`)}return a.join(`
`)}var Jr=new i.Matrix3;function Jd(e){i.ColorManagement._getMatrix(Jr,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${Jr.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function eo(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let f=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+jd(e.getShaderSource(n),f)}else return o}function eu(e,n){let t=Jd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tu={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function nu(e,n){let t=tu[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zi=new i.Vector3;function iu(){i.ColorManagement.getLuminanceCoefficients(zi);let e=zi.x.toFixed(4),n=zi.y.toFixed(4),t=zi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function au(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ei).join(`
`)}function ru(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function ou(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,f=1;o.type===e.FLOAT_MAT2&&(f=2),o.type===e.FLOAT_MAT3&&(f=3),o.type===e.FLOAT_MAT4&&(f=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:f}}return t}function Ei(e){return e!==""}function to(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function no(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var su=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(e){return e.replace(su,lu)}function lu(e,n){let t=tt[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Fa(t)}var cu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function io(e){return e.replace(cu,fu)}function fu(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ao(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var du={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function uu(e){return du[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pu={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function hu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":pu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mu={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function gu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":mu[e.combine]||"ENVMAP_BLENDING_NONE"}function _u(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,f=t.fragmentShader,p=uu(t),_=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",M=hu(t),b=gu(t),g=au(t),A=ru(o),T=r.createProgram(),L,u,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(L=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Ei).join(`
`),L.length>0&&(L+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Ei).join(`
`),u.length>0&&(u+=`
`)):(L=[ao(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ei).join(`
`),u=[ao(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.envMap?"#define "+M:"",t.envMap?"#define "+b:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?tt.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?nu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,eu("linearToOutputTexel",t.outputColorSpace),iu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ei).join(`
`)),s=Fa(s),s=to(s,t),s=no(s,t),f=Fa(f),f=to(f,t),f=no(f,t),s=io(s),f=io(f),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,L=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,u=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=d+L+s,y=d+u+f,C=jr(r,r.VERTEX_SHADER,E),R=jr(r,r.FRAGMENT_SHADER,y);r.attachShader(T,C),r.attachShader(T,R),t.index0AttributeName!==void 0?r.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function S(P){if(e.debug.checkShaderErrors){let N=r.getProgramInfoLog(T)||"",q=r.getShaderInfoLog(C)||"",O=r.getShaderInfoLog(R)||"",W=N.trim(),V=q.trim(),j=O.trim(),B=!0,Q=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,T,C,R);else{let Y=eo(r,C,"vertex"),Z=eo(r,R,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+Y+`
`+Z)}else W!==""?(0,i.warn)("WebGLProgram: Program Info Log:",W):(V===""||j==="")&&(Q=!1);Q&&(P.diagnostics={runnable:B,programLog:W,vertexShader:{log:V,prefix:L},fragmentShader:{log:j,prefix:u}})}r.deleteShader(C),r.deleteShader(R),c=new ni(r,T),v=ou(r,T)}let c;this.getUniforms=function(){return c===void 0&&S(this),c};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(T,Zd)),I},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qd++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=R,this}var vu=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new Ha(n),t.set(n,a)),a}},Ha=class{constructor(n){this.id=vu++,this.code=n,this.usedTimes=0}};function Eu(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function xu(e,n,t,a,r,o){let s=new i.Layers,f=new Oa,p=new Set,_=[],M=new Map,b=a.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(c){return p.add(c),c===0?"uv":`uv${c}`}function T(c,v,I,P,N,q){let O=P.fog,W=N.geometry,V=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?P.environment:null,j=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,B=n.get(c.envMap||V,j),Q=g[c.type],Y=a.precision;c.precision!==null&&(Y=a.getMaxPrecision(c.precision),Y!==c.precision&&(0,i.warn)("WebGLProgram.getParameters:",c.precision,"not supported, using",Y,"instead."));let Z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=Z!==void 0?Z.length:0,ue=0;W.morphAttributes.position!==void 0&&(ue=1),W.morphAttributes.normal!==void 0&&(ue=2),W.morphAttributes.color!==void 0&&(ue=3);let qe,k,G,K;if(Q){let Ae=An[Q];qe=Ae.vertexShader,k=Ae.fragmentShader}else{qe=c.vertexShader,k=c.fragmentShader;let Ae=f.getVertexShaderStage(c),et=f.getFragmentShaderStage(c);f.update(c,Ae,et),G=Ae.id,K=et.id}let fe=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,je=N.isBatchedMesh===!0,Re=!!c.map,ce=!!c.matcap,We=!!B,Ge=We&&B.isPMREMTexture===!0,St=!!c.aoMap,ft=!!c.lightMap,wt=!!c.bumpMap&&c.wireframe===!1,it=!!c.normalMap,ht=!!c.displacementMap,lt=!!c.emissiveMap,Et=!!c.metalnessMap,Zt=!!c.roughnessMap,Qt=c.anisotropy>0,H=c.clearcoat>0,me=c.diffuseRoughness>0,Pe=c.dispersion>0,De=c.retroreflectivity>0,J=c.iridescence>0,Ze=c.sheen>0,Me=c.transmission>0,ge=Qt&&!!c.anisotropyMap,x=H&&!!c.clearcoatMap,h=H&&!!c.clearcoatNormalMap,F=H&&!!c.clearcoatRoughnessMap,ee=me&&!!c.diffuseRoughnessMap,ne=J&&!!c.iridescenceMap,pe=J&&!!c.iridescenceThicknessMap,_e=Ze&&!!c.sheenColorMap,ae=Ze&&!!c.sheenRoughnessMap,re=!!c.specularMap,ve=!!c.specularColorMap,Ie=!!c.specularIntensityMap,D=Me&&!!c.transmissionMap,te=Me&&!!c.thicknessMap,se=!!c.gradientMap,de=!!c.alphaMap,Se=c.alphaTest>0,be=!!c.alphaHash,Ye=!!c.extensions,le=i.NoToneMapping;c.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(le=e.toneMapping);let Je=Ge?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Be={shaderID:Q,shaderType:c.type,shaderName:c.name,vertexShader:qe,fragmentShader:k,defines:c.defines,customVertexShaderID:G,customFragmentShaderID:K,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:Y,batching:je,batchingColor:je&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:fe===null?e.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:Re,matcap:ce,envMap:We,envMapMode:We&&B.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Je.length-1:null,envMapSize:Ge?Je[0].width:null,aoMap:St,lightMap:ft,bumpMap:wt,normalMap:it,displacementMap:ht,emissiveMap:lt,normalMapObjectSpace:it&&c.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:it&&c.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:it&&c.normalMapType===i.TangentSpaceNormalMap&&Eu(c.normalMap.format),metalnessMap:Et,roughnessMap:Zt,anisotropy:Qt,anisotropyMap:ge,clearcoat:H,clearcoatMap:x,clearcoatNormalMap:h,clearcoatRoughnessMap:F,diffuseRoughness:me,diffuseRoughnessMap:ee,dispersion:Pe,retroreflection:De,iridescence:J,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:Ze,sheenColorMap:_e,sheenRoughnessMap:ae,specularMap:re,specularColorMap:ve,specularIntensityMap:Ie,transmission:Me,transmissionMap:D,thicknessMap:te,gradientMap:se,opaque:c.transparent===!1&&c.blending===i.NormalBlending&&c.alphaToCoverage===!1,alphaMap:de,alphaTest:Se,alphaHash:be,combine:c.combine,mapUv:Re&&A(c.map.channel),aoMapUv:St&&A(c.aoMap.channel),lightMapUv:ft&&A(c.lightMap.channel),bumpMapUv:wt&&A(c.bumpMap.channel),normalMapUv:it&&A(c.normalMap.channel),displacementMapUv:ht&&A(c.displacementMap.channel),emissiveMapUv:lt&&A(c.emissiveMap.channel),metalnessMapUv:Et&&A(c.metalnessMap.channel),roughnessMapUv:Zt&&A(c.roughnessMap.channel),anisotropyMapUv:ge&&A(c.anisotropyMap.channel),clearcoatMapUv:x&&A(c.clearcoatMap.channel),clearcoatNormalMapUv:h&&A(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&A(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&A(c.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&A(c.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&A(c.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&A(c.sheenColorMap.channel),sheenRoughnessMapUv:ae&&A(c.sheenRoughnessMap.channel),specularMapUv:re&&A(c.specularMap.channel),specularColorMapUv:ve&&A(c.specularColorMap.channel),specularIntensityMapUv:Ie&&A(c.specularIntensityMap.channel),transmissionMapUv:D&&A(c.transmissionMap.channel),thicknessMapUv:te&&A(c.thicknessMap.channel),alphaMapUv:de&&A(c.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||Qt),vertexNormals:!!W.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Re||de),fog:!!O,useFog:c.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||W.attributes.normal===void 0&&it===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ue,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:le,decodeVideoTexture:Re&&c.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(c.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:lt&&c.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(c.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===i.DoubleSide,flipSided:c.side===i.BackSide,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:Ye&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&c.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Be.vertexUv1s=p.has(1),Be.vertexUv2s=p.has(2),Be.vertexUv3s=p.has(3),p.clear(),Be}function L(c){let v=[];if(c.shaderID?v.push(c.shaderID):(v.push(c.customVertexShaderID),v.push(c.customFragmentShaderID)),c.defines!==void 0)for(let I in c.defines)v.push(I),v.push(c.defines[I]);return c.isRawShaderMaterial===!1&&(u(v,c),d(v,c)),v.push(c.customProgramCacheKey),v.join()}function u(c,v){c.push(v.precision),c.push(v.outputColorSpace),c.push(v.envMapMode),c.push(v.envMapPMREM),c.push(v.envMapMaxLod),c.push(v.envMapSize),c.push(v.mapUv),c.push(v.alphaMapUv),c.push(v.lightMapUv),c.push(v.aoMapUv),c.push(v.bumpMapUv),c.push(v.normalMapUv),c.push(v.displacementMapUv),c.push(v.emissiveMapUv),c.push(v.metalnessMapUv),c.push(v.roughnessMapUv),c.push(v.anisotropyMapUv),c.push(v.clearcoatMapUv),c.push(v.clearcoatNormalMapUv),c.push(v.clearcoatRoughnessMapUv),c.push(v.diffuseRoughnessMapUv),c.push(v.iridescenceMapUv),c.push(v.iridescenceThicknessMapUv),c.push(v.sheenColorMapUv),c.push(v.sheenRoughnessMapUv),c.push(v.specularMapUv),c.push(v.specularColorMapUv),c.push(v.specularIntensityMapUv),c.push(v.transmissionMapUv),c.push(v.thicknessMapUv),c.push(v.combine),c.push(v.fogExp2),c.push(v.sizeAttenuation),c.push(v.morphTargetsCount),c.push(v.numSunLights),c.push(v.numDirLights),c.push(v.numPointLights),c.push(v.numSpotLights),c.push(v.numSpotLightMaps),c.push(v.numHemiLights),c.push(v.numRectAreaLights),c.push(v.numSunLightShadows),c.push(v.numDirLightShadows),c.push(v.numPointLightShadows),c.push(v.numSpotLightShadows),c.push(v.numSpotLightShadowsWithMaps),c.push(v.numLightProbeGrids),c.push(v.shadowMapType),c.push(v.toneMapping),c.push(v.numClippingPlanes),c.push(v.numClipIntersection),c.push(v.depthPacking)}function d(c,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),c.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),c.push(s.mask)}function E(c){let v=g[c.type],I;if(v){let P=An[v];I=i.UniformsUtils.clone(P.uniforms)}else I=c.uniforms;return I}function y(c,v){let I=M.get(v);return I!==void 0?++I.usedTimes:(I=new _u(e,v,c,r),_.push(I),M.set(v,I)),I}function C(c){if(--c.usedTimes===0){let v=_.indexOf(c);_[v]=_[_.length-1],_.pop(),M.delete(c.cacheKey),c.destroy()}}function R(c){f.remove(c)}function S(){f.dispose()}return{getParameters:T,getProgramCacheKey:L,getUniforms:E,acquireProgram:y,releaseProgram:C,releaseShaderCache:R,programs:_,dispose:S}}function Mu(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let f=e.get(s);return f===void 0&&(f={},e.set(s,f)),f}function a(s){e.delete(s)}function r(s,f,p){e.get(s)[f]=p}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function Su(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ro(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function oo(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(g){let A=0;return g.isInstancedMesh&&(A+=2),g.isSkinnedMesh&&(A+=1),A}function f(g,A,T,L,u,d){let E=e[n];return E===void 0?(E={id:g.id,object:g,geometry:A,material:T,materialVariant:s(g),groupOrder:L,renderOrder:g.renderOrder,z:u,group:d},e[n]=E):(E.id=g.id,E.object=g,E.geometry=A,E.material=T,E.materialVariant=s(g),E.groupOrder=L,E.renderOrder=g.renderOrder,E.z=u,E.group=d),n++,E}function p(g,A,T,L,u,d,E){E.reversedDepth===!0&&(u=-u);let y=f(g,A,T,L,u,d);T.transmission>0?a.push(y):T.transparent===!0?r.push(y):t.push(y)}function _(g,A,T,L,u,d){let E=f(g,A,T,L,u,d);T.transmission>0?a.unshift(E):T.transparent===!0?r.unshift(E):t.unshift(E)}function M(g,A){t.length>1&&t.sort(g||Su),a.length>1&&a.sort(A||ro),r.length>1&&r.sort(A||ro)}function b(){for(let g=n,A=e.length;g<A;g++){let T=e[g];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:p,unshift:_,finish:b,sort:M}}function Tu(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new oo,e.set(a,[s])):r>=o.length?(s=new oo,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ru(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function bu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Au=0;function wu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function yu(e){let n=new Ru,t=bu(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function f(_){let M=0,b=0,g=0,A=0,T=0,L=0,u=0,d=0,E=0,y=0,C=0,R=0,S=0,c=0,v=0,I=0;_.sort(wu);for(let N=0,q=_.length;N<q;N++){let O=_[N],W=O.color,V=O.intensity,j=O.distance,B=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===i.RGFormat?B=O.shadow.map.texture:B=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)M+=W.r*V,b+=W.g*V,g+=W.b*V;else if(O.isSunLight){let Q=n.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,Z=t.get(O);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),a.sunShadow[T]=Z,a.sunShadowMap[T]=B;let ie=Y.getViewportCount();for(let ue=0;ue<ie;ue++)a.sunShadowMatrix[L+ue]=Y.getMatrix(ue),a.sunShadowCascade[L+ue]=Y._cascadeData[ue];L+=ie,T++}a.sun[A]=Q,A++}else if(O.isDirectionalLight){let Q=n.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,Z=t.get(O);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,a.directionalShadow[u]=Z,a.directionalShadowMap[u]=B,a.directionalShadowMatrix[u]=O.shadow.matrix,R++}a.directional[u]=Q,u++}else if(O.isSpotLight){let Q=n.get(O);Q.position.setFromMatrixPosition(O.matrixWorld),Q.color.copy(W).multiplyScalar(V),Q.distance=j,Q.coneCos=Math.cos(O.angle),Q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Q.decay=O.decay,a.spot[E]=Q;let Y=O.shadow;if(O.map&&(a.spotLightMap[v]=O.map,v++,Y.updateMatrices(O),O.castShadow&&I++),a.spotLightMatrix[E]=Y.matrix,O.castShadow){let Z=t.get(O);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,a.spotShadow[E]=Z,a.spotShadowMap[E]=B,c++}E++}else if(O.isRectAreaLight){let Q=n.get(O);Q.color.copy(W).multiplyScalar(V),Q.halfWidth.set(O.width*.5,0,0),Q.halfHeight.set(0,O.height*.5,0),a.rectArea[y]=Q,y++}else if(O.isPointLight){let Q=n.get(O);if(Q.color.copy(O.color).multiplyScalar(O.intensity),Q.distance=O.distance,Q.decay=O.decay,O.castShadow){let Y=O.shadow,Z=t.get(O);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,a.pointShadow[d]=Z,a.pointShadowMap[d]=B,a.pointShadowMatrix[d]=O.shadow.matrix,S++}a.point[d]=Q,d++}else if(O.isHemisphereLight){let Q=n.get(O);Q.skyColor.copy(O.color).multiplyScalar(V),Q.groundColor.copy(O.groundColor).multiplyScalar(V),a.hemi[C]=Q,C++}}y>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=we.LTC_FLOAT_1,a.rectAreaLTC2=we.LTC_FLOAT_2):(a.rectAreaLTC1=we.LTC_HALF_1,a.rectAreaLTC2=we.LTC_HALF_2)),a.ambient[0]=M,a.ambient[1]=b,a.ambient[2]=g;let P=a.hash;(P.sunLength!==A||P.directionalLength!==u||P.pointLength!==d||P.spotLength!==E||P.rectAreaLength!==y||P.hemiLength!==C||P.numSunShadows!==T||P.numDirectionalShadows!==R||P.numPointShadows!==S||P.numSpotShadows!==c||P.numSpotMaps!==v)&&(a.sun.length=A,a.directional.length=u,a.spot.length=E,a.rectArea.length=y,a.point.length=d,a.hemi.length=C,a.sunShadow.length=T,a.sunShadowMap.length=T,a.sunShadowMatrix.length=L,a.sunShadowCascade.length=L,a.directionalShadow.length=R,a.directionalShadowMap.length=R,a.directionalShadowMatrix.length=R,a.pointShadow.length=S,a.pointShadowMap.length=S,a.pointShadowMatrix.length=S,a.spotShadow.length=c,a.spotShadowMap.length=c,a.spotLightMatrix.length=c+v-I,a.spotLightMap.length=v,a.numSpotLightShadowsWithMaps=I,P.sunLength=A,P.directionalLength=u,P.pointLength=d,P.spotLength=E,P.rectAreaLength=y,P.hemiLength=C,P.numSunShadows=T,P.numDirectionalShadows=R,P.numPointShadows=S,P.numSpotShadows=c,P.numSpotMaps=v,a.version=Au++)}function p(_,M){let b=0,g=0,A=0,T=0,L=0,u=0,d=M.matrixWorldInverse;for(let E=0,y=_.length;E<y;E++){let C=_[E];if(C.isSunLight){let R=a.sun[b];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(d),b++}else if(C.isDirectionalLight){let R=a.directional[g];R.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),g++}else if(C.isSpotLight){let R=a.spot[T];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),T++}else if(C.isRectAreaLight){let R=a.rectArea[L];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(d),s.identity(),o.copy(C.matrixWorld),o.premultiply(d),s.extractRotation(o),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),L++}else if(C.isPointLight){let R=a.point[A];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(d),A++}else if(C.isHemisphereLight){let R=a.hemi[u];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(d),u++}}}return{setup:f,setupView:p,state:a}}function so(e){let n=new yu(e),t=[],a=[],r=[];function o(b){M.camera=b,t.length=0,a.length=0,r.length=0}function s(b){b.isLightProbeGrid?r.push(b):t.push(b)}function f(b){a.push(b)}function p(){n.setup(t),r.sort((b,g)=>b.priority-g.priority||b.id-g.id)}function _(b){n.setupView(t,b)}let M={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:M,setupLights:p,setupLightsView:_,pushLight:s,pushShadow:f}}function Cu(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),f;return s===void 0?(f=new so(e),n.set(r,[f])):o>=s.length?(f=new so(e),s.push(f)):f=s[o],f}function a(){n=new WeakMap}return{get:t,dispose:a}}var Lu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pu=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Du=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],Iu=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],lo=new i.Matrix4,vi=new i.Vector3,Pa=new i.Vector3;function Uu(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,f=new i.MeshDepthMaterial,p=new i.MeshDistanceMaterial,_={},M=t.maxTextureSize,b={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},g=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:Lu,fragmentShader:Pu}),A=g.clone();A.defines.HORIZONTAL_PASS=1;let T=new i.BufferGeometry;T.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new i.Mesh(T,g),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let d=this.type;this.render=function(S,c,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let I=e.getRenderTarget(),P=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),q=e.state;q.setBlending(i.NoBlending),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let O=d!==this.type;O&&c.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=S.length;W<V;W++){let j=S[W],B=j.shadow;if(B===void 0){(0,i.warn)("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Q=B.getFrameExtents();r.multiply(Q),o.copy(B.mapSize),(r.x>M||r.y>M)&&(r.x>M&&(o.x=Math.floor(M/Q.x),r.x=o.x*Q.x,B.mapSize.x=o.x),r.y>M&&(o.y=Math.floor(M/Q.y),r.y=o.y*Q.y,B.mapSize.y=o.y));let Y=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===i.VSMShadowMap){if(j.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=i.DepthFormat,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=i.NearestFilter,B.map.depthTexture.magFilter=i.NearestFilter}else j.isPointLight?(B.map=new xi(r.x),B.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(B.map=new i.WebGLRenderTarget(r.x,r.y),B.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(B.map.depthTexture.compareFunction=Y?i.GreaterEqualCompare:i.LessEqualCompare,B.map.depthTexture.minFilter=i.LinearFilter,B.map.depthTexture.magFilter=i.LinearFilter):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=i.NearestFilter,B.map.depthTexture.magFilter=i.NearestFilter);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,v);let ie=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let ue=0;ue<Z;ue++){let qe=B.getCamera(ue);if(j.isPointLight){let k=B.camera,G=B.matrix,K=j.distance||k.far;K!==k.far&&(k.far=K,k.updateProjectionMatrix()),vi.setFromMatrixPosition(j.matrixWorld),k.position.copy(vi),Pa.copy(k.position),Pa.add(Du[ue]),k.up.copy(Iu[ue]),k.lookAt(Pa),k.updateMatrixWorld(),G.makeTranslation(-vi.x,-vi.y,-vi.z),lo.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(lo,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,ue),e.clear();else{ue===0&&(e.setRenderTarget(B.map),e.clear());let k=B.getViewport(ue);s.set(o.x*k.x,o.y*k.y,o.x*k.z,o.y*k.w),q.viewport(s)}a=B.getFrustum(ue),C(c,v,qe,j,ie,this.type)}B.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&E(B,v),B.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(I,P,N)};function E(S,c){let v=n.update(L);g.defines.VSM_SAMPLES!==S.blurSamples&&(g.defines.VSM_SAMPLES=S.blurSamples,A.defines.VSM_SAMPLES=S.blurSamples,g.needsUpdate=!0,A.needsUpdate=!0),S.mapPass===null?S.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),g.uniforms.shadow_pass.value=S.map.depthTexture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(c,null,v,g,L,null),A.uniforms.shadow_pass.value=S.mapPass.texture,A.uniforms.resolution.value.set(S.map.width,S.map.height),A.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(c,null,v,A,L,null)}function y(S,c,v,I){let P=null,N=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=v.isPointLight===!0?p:f,e.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let q=P.uuid,O=c.uuid,W=_[q];W===void 0&&(W={},_[q]=W);let V=W[O];V===void 0&&(V=P.clone(),W[O]=V,c.addEventListener("dispose",R)),P=V}if(P.visible=c.visible,P.wireframe=c.wireframe,I===i.VSMShadowMap?P.side=c.shadowSide!==null?c.shadowSide:c.side:P.side=c.shadowSide!==null?c.shadowSide:b[c.side],P.alphaMap=c.alphaMap,P.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,P.map=c.map,P.clipShadows=c.clipShadows,P.clippingPlanes=c.clippingPlanes,P.clipIntersection=c.clipIntersection,P.displacementMap=c.displacementMap,P.displacementScale=c.displacementScale,P.displacementBias=c.displacementBias,P.wireframeLinewidth=c.wireframeLinewidth,P.linewidth=c.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=e.properties.get(P);q.light=v}return P}function C(S,c,v,I,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===i.VSMShadowMap)&&(!S.frustumCulled||S.intersectsFrustum(a))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let W=n.update(S),V=S.material;if(Array.isArray(V)){let j=W.groups;for(let B=0,Q=j.length;B<Q;B++){let Y=j[B],Z=V[Y.materialIndex];if(Z&&Z.visible){let ie=y(S,Z,I,N);S.onBeforeShadow(e,S,c,v,W,ie,Y),e.renderBufferDirect(v,null,W,ie,S,Y),S.onAfterShadow(e,S,c,v,W,ie,Y)}}}else if(V.visible){let j=y(S,V,I,N);S.onBeforeShadow(e,S,c,v,W,j,null),e.renderBufferDirect(v,null,W,j,S,null),S.onAfterShadow(e,S,c,v,W,j,null)}}let O=S.children;for(let W=0,V=O.length;W<V;W++)C(O[W],c,v,I,P,N)}function R(S){S.target.removeEventListener("dispose",R);for(let v in _){let I=_[v],P=S.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function Nu(e,n){function t(){let D=!1,te=new i.Vector4,se=null,de=new i.Vector4(0,0,0,0);return{setMask:function(Se){se!==Se&&!D&&(e.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){D=Se},setClear:function(Se,be,Ye,le,Je){Je===!0&&(Se*=le,be*=le,Ye*=le),te.set(Se,be,Ye,le),de.equals(te)===!1&&(e.clearColor(Se,be,Ye,le),de.copy(te))},reset:function(){D=!1,se=null,de.set(-1,0,0,0)}}}function a(){let D=!1,te=!1,se=null,de=null,Se=null;return{setReversed:function(be){if(te!==be){let Ye=n.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),te=be;let le=Se;Se=null,this.setClear(le)}},getReversed:function(){return te},setTest:function(be){be?oe(e.DEPTH_TEST):Ce(e.DEPTH_TEST)},setMask:function(be){se!==be&&!D&&(e.depthMask(be),se=be)},setFunc:function(be){if(te&&(be=i.ReversedDepthFuncs[be]),de!==be){switch(be){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=be}},setLocked:function(be){D=be},setClear:function(be){Se!==be&&(Se=be,te&&(be=1-be),e.clearDepth(be))},reset:function(){D=!1,se=null,de=null,Se=null,te=!1}}}function r(){let D=!1,te=null,se=null,de=null,Se=null,be=null,Ye=null,le=null,Je=null;return{setTest:function(Be){D||(Be?oe(e.STENCIL_TEST):Ce(e.STENCIL_TEST))},setMask:function(Be){te!==Be&&!D&&(e.stencilMask(Be),te=Be)},setFunc:function(Be,Ae,et){(se!==Be||de!==Ae||Se!==et)&&(e.stencilFunc(Be,Ae,et),se=Be,de=Ae,Se=et)},setOp:function(Be,Ae,et){(be!==Be||Ye!==Ae||le!==et)&&(e.stencilOp(Be,Ae,et),be=Be,Ye=Ae,le=et)},setLocked:function(Be){D=Be},setClear:function(Be){Je!==Be&&(e.clearStencil(Be),Je=Be)},reset:function(){D=!1,te=null,se=null,de=null,Se=null,be=null,Ye=null,le=null,Je=null}}}let o=new t,s=new a,f=new r,p={},_=new WeakMap,M={},b={},g={},A=new WeakMap,T=[],L=null,u=!1,d=null,E=null,y=null,C=null,R=null,S=null,c=null,v=new i.Color(0,0,0),I=0,P=!1,N=null,q=null,O=null,W=null,V=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=Q>=2);let Z=null,ie={},ue=e.getParameter(e.SCISSOR_BOX),qe=e.getParameter(e.VIEWPORT),k=new i.Vector4().fromArray(ue),G=new i.Vector4().fromArray(qe);function K(D,te,se,de){let Se=new Uint8Array(4),be=e.createTexture();e.bindTexture(D,be),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ye=0;Ye<se;Ye++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(te+Ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return be}let fe={};fe[e.TEXTURE_2D]=K(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=K(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=K(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=K(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),f.setClear(0),oe(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),it(!1),ht(i.CullFaceBack),oe(e.CULL_FACE),ft(i.NoBlending);function oe(D){M[D]!==!0&&(e.enable(D),M[D]=!0)}function Ce(D){M[D]!==!1&&(e.disable(D),M[D]=!1)}function je(D,te){return D===e.FRAMEBUFFER?g[e.DRAW_FRAMEBUFFER]===te&&g[e.READ_FRAMEBUFFER]===te?!1:(e.bindFramebuffer(e.FRAMEBUFFER,te),g[e.DRAW_FRAMEBUFFER]=te,g[e.READ_FRAMEBUFFER]=te,!0):g[D]===te?!1:(e.bindFramebuffer(D,te),g[D]=te,!0)}function Re(D){return D===e.FRAMEBUFFER&&(D=e.DRAW_FRAMEBUFFER),g[D]||null}function ce(D,te){let se=T,de=!1;if(D){se=A.get(te),se===void 0&&(se=[],A.set(te,se));let Se=D.textures;if(se.length!==Se.length||se[0]!==e.COLOR_ATTACHMENT0){for(let be=0,Ye=Se.length;be<Ye;be++)se[be]=e.COLOR_ATTACHMENT0+be;se.length=Se.length,de=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,de=!0);de&&e.drawBuffers(se)}function We(D){return L!==D?(e.useProgram(D),L=D,!0):!1}let Ge={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};Ge[i.MinEquation]=e.MIN,Ge[i.MaxEquation]=e.MAX;let St={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ft(D,te,se,de,Se,be,Ye,le,Je,Be){if(D===i.NoBlending){u===!0&&(Ce(e.BLEND),u=!1);return}if(u===!1&&(oe(e.BLEND),u=!0),D!==i.CustomBlending){if(D!==d||Be!==P){if((E!==i.AddEquation||R!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),E=i.AddEquation,R=i.AddEquation),Be)switch(D){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",D);break}else switch(D){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",D);break}y=null,C=null,S=null,c=null,v.set(0,0,0),I=0,d=D,P=Be}return}Se=Se||te,be=be||se,Ye=Ye||de,(te!==E||Se!==R)&&(e.blendEquationSeparate(Ge[te],Ge[Se]),E=te,R=Se),(se!==y||de!==C||be!==S||Ye!==c)&&(e.blendFuncSeparate(St[se],St[de],St[be],St[Ye]),y=se,C=de,S=be,c=Ye),(le.equals(v)===!1||Je!==I)&&(e.blendColor(le.r,le.g,le.b,Je),v.copy(le),I=Je),d=D,P=!1}function wt(D,te){D.side===i.DoubleSide?Ce(e.CULL_FACE):oe(e.CULL_FACE);let se=D.side===i.BackSide;te&&(se=!se),it(se),D.blending===i.NormalBlending&&D.transparent===!1?ft(i.NoBlending):ft(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),o.setMask(D.colorWrite);let de=D.stencilWrite;f.setTest(de),de&&(f.setMask(D.stencilWriteMask),f.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),f.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function it(D){N!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),N=D)}function ht(D){D!==i.CullFaceNone?(oe(e.CULL_FACE),D!==q&&(D===i.CullFaceBack?e.cullFace(e.BACK):D===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ce(e.CULL_FACE),q=D}function lt(D){D!==O&&(B&&e.lineWidth(D),O=D)}function Et(D,te,se){D?(oe(e.POLYGON_OFFSET_FILL),(W!==te||V!==se)&&(W=te,V=se,s.getReversed()&&(te=-te,se=-se),e.polygonOffset(te,se))):Ce(e.POLYGON_OFFSET_FILL)}function Zt(D){D?oe(e.SCISSOR_TEST):Ce(e.SCISSOR_TEST)}function Qt(D){D===void 0&&(D=e.TEXTURE0+j-1),Z!==D&&(e.activeTexture(D),Z=D)}function H(D,te,se){se===void 0&&(Z===null?se=e.TEXTURE0+j-1:se=Z);let de=ie[se];de===void 0&&(de={type:void 0,texture:void 0},ie[se]=de),(de.type!==D||de.texture!==te)&&(Z!==se&&(e.activeTexture(se),Z=se),e.bindTexture(D,te||fe[D]),de.type=D,de.texture=te)}function me(){let D=ie[Z];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pe(){try{e.compressedTexImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function J(){try{e.texSubImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function Ze(){try{e.texSubImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function ge(){try{e.compressedTexSubImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function x(){try{e.texStorage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function h(){try{e.texStorage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function F(){try{e.texImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function ee(){try{e.texImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function ne(D){return b[D]!==void 0?b[D]:e.getParameter(D)}function pe(D,te){b[D]!==te&&(e.pixelStorei(D,te),b[D]=te)}function _e(D){k.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),k.copy(D))}function ae(D){G.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),G.copy(D))}function re(D,te){let se=_.get(te);se===void 0&&(se=new WeakMap,_.set(te,se));let de=se.get(D);de===void 0&&(de=e.getUniformBlockIndex(te,D.name),e.uniformBlockBinding(te,de,de),se.set(D,de))}function ve(D,te,se){let Se=_.get(te).get(D);p[Se]!==se&&(e.bindBufferBase(e.UNIFORM_BUFFER,Se,se),p[Se]=se)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),M={},b={},Z=null,ie={},g={},p={},A=new WeakMap,T=[],L=null,u=!1,d=null,E=null,y=null,C=null,R=null,S=null,c=null,v=new i.Color(0,0,0),I=0,P=!1,N=null,q=null,O=null,W=null,V=null,k.set(0,0,e.canvas.width,e.canvas.height),G.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),f.reset()}return{buffers:{color:o,depth:s,stencil:f},enable:oe,disable:Ce,bindFramebuffer:je,getBoundFramebuffer:Re,drawBuffers:ce,useProgram:We,setBlending:ft,setMaterial:wt,setFlipSided:it,setCullFace:ht,setLineWidth:lt,setPolygonOffset:Et,setScissorTest:Zt,activeTexture:Qt,bindTexture:H,unbindTexture:me,compressedTexImage2D:Pe,compressedTexImage3D:De,texImage2D:F,texImage3D:ee,pixelStorei:pe,getParameter:ne,updateUBOMapping:re,uniformBlockBinding:ve,texStorage2D:x,texStorage3D:h,texSubImage2D:J,texSubImage3D:Ze,compressedTexSubImage2D:Me,compressedTexSubImage3D:ge,scissor:_e,viewport:ae,reset:Ie}}function Fu(e,n,t,a,r,o,s){let f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new i.Vector2,M=new WeakMap,b=new Set,g,A=new WeakMap,T=new Set,L=new FinalizationRegistry(x=>T.delete(x)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(x,h){return u?new OffscreenCanvas(x,h):(0,i.createElementNS)("canvas")}function E(x,h,F){let ee=1,ne=ge(x);if((ne.width>F||ne.height>F)&&(ee=F/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let pe=Math.floor(ee*ne.width),_e=Math.floor(ee*ne.height);g===void 0&&(g=d(pe,_e));let ae=h?d(pe,_e):g;return ae.width=pe,ae.height=_e,ae.getContext("2d").drawImage(x,0,0,pe,_e),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+_e+")."),ae}else return"data"in x&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),x;return x}function y(x){return x.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:x.generateMipmaps}function C(x){e.generateMipmap(x)}function R(x){return x.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?e.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(x,h,F,ee,ne,pe=!1){if(x!==null){if(e[x]!==void 0)return e[x];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let _e;ee&&(_e=n.get("EXT_texture_norm16"),_e||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=h;if(h===e.RED&&(F===e.FLOAT&&(ae=e.R32F),F===e.HALF_FLOAT&&(ae=e.R16F),F===e.UNSIGNED_BYTE&&(ae=e.R8),F===e.UNSIGNED_SHORT&&_e&&(ae=_e.R16_EXT),F===e.SHORT&&_e&&(ae=_e.R16_SNORM_EXT)),h===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(ae=e.R8UI),F===e.UNSIGNED_SHORT&&(ae=e.R16UI),F===e.UNSIGNED_INT&&(ae=e.R32UI),F===e.BYTE&&(ae=e.R8I),F===e.SHORT&&(ae=e.R16I),F===e.INT&&(ae=e.R32I)),h===e.RG&&(F===e.FLOAT&&(ae=e.RG32F),F===e.HALF_FLOAT&&(ae=e.RG16F),F===e.UNSIGNED_BYTE&&(ae=e.RG8),F===e.UNSIGNED_SHORT&&_e&&(ae=_e.RG16_EXT),F===e.SHORT&&_e&&(ae=_e.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(ae=e.RG8UI),F===e.UNSIGNED_SHORT&&(ae=e.RG16UI),F===e.UNSIGNED_INT&&(ae=e.RG32UI),F===e.BYTE&&(ae=e.RG8I),F===e.SHORT&&(ae=e.RG16I),F===e.INT&&(ae=e.RG32I)),h===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(ae=e.RGB8UI),F===e.UNSIGNED_SHORT&&(ae=e.RGB16UI),F===e.UNSIGNED_INT&&(ae=e.RGB32UI),F===e.BYTE&&(ae=e.RGB8I),F===e.SHORT&&(ae=e.RGB16I),F===e.INT&&(ae=e.RGB32I)),h===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(ae=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(ae=e.RGBA16UI),F===e.UNSIGNED_INT&&(ae=e.RGBA32UI),F===e.BYTE&&(ae=e.RGBA8I),F===e.SHORT&&(ae=e.RGBA16I),F===e.INT&&(ae=e.RGBA32I)),h===e.RGB&&(F===e.UNSIGNED_SHORT&&_e&&(ae=_e.RGB16_EXT),F===e.SHORT&&_e&&(ae=_e.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(ae=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(ae=e.R11F_G11F_B10F)),h===e.RGBA){let re=pe?i.LinearTransfer:i.ColorManagement.getTransfer(ne);F===e.FLOAT&&(ae=e.RGBA32F),F===e.HALF_FLOAT&&(ae=e.RGBA16F),F===e.UNSIGNED_BYTE&&(ae=re===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&_e&&(ae=_e.RGBA16_EXT),F===e.SHORT&&_e&&(ae=_e.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(ae=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(ae=e.RGB5_A1)}return(ae===e.R16F||ae===e.R32F||ae===e.RG16F||ae===e.RG32F||ae===e.RGBA16F||ae===e.RGBA32F)&&n.get("EXT_color_buffer_float"),ae}function c(x,h){let F;return x?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?F=e.DEPTH24_STENCIL8:h===i.FloatType?F=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(F=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?F=e.DEPTH_COMPONENT24:h===i.FloatType?F=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(F=e.DEPTH_COMPONENT16),F}function v(x,h){return y(x)===!0||x.isFramebufferTexture&&x.minFilter!==i.NearestFilter&&x.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?h.mipmaps.length:1}function I(x){let h=new WeakRef(x);a.get(x).__ref=h,T.add(h),L.register(x,h,h)}function P(x){let h=a.get(x).__ref;h!==void 0&&(T.delete(h),L.unregister(h))}function N(x){O(x.target)}function q(x){W(x.target)}function O(x){x.removeEventListener("dispose",N),P(x),j(x),x.isVideoTexture&&M.delete(x),x.isHTMLTexture&&b.delete(x)}function W(x){x.removeEventListener("dispose",q),P(x),Q(x)}function V(){for(let x of T){let h=x.deref();h!==void 0&&(h.isRenderTarget===!0?W(h):O(h))}T.clear(),b.clear()}function j(x){let h=a.get(x);if(h.__webglInit===void 0)return;let F=x.source,ee=A.get(F);if(ee){let ne=ee[h.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(x),Object.keys(ee).length===0&&A.delete(F)}a.remove(x)}function B(x){let h=a.get(x);e.deleteTexture(h.__webglTexture);let F=x.source,ee=A.get(F);delete ee[h.__cacheKey],s.memory.textures--}function Q(x){let h=a.get(x);h.__depthDisposeCallback&&h.__depthDisposeCallback();let F=x.depthTexture;if(F&&F.renderTarget===x&&O(F),x.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(h.__webglFramebuffer[ne]))for(let pe=0;pe<h.__webglFramebuffer[ne].length;pe++)e.deleteFramebuffer(h.__webglFramebuffer[ne][pe]);else e.deleteFramebuffer(h.__webglFramebuffer[ne]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[ne])}else{if(Array.isArray(h.__webglFramebuffer))for(let ne=0;ne<h.__webglFramebuffer.length;ne++)e.deleteFramebuffer(h.__webglFramebuffer[ne]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let ne=0;ne<h.__webglColorRenderbuffer.length;ne++)h.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[ne]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ee=x.textures;for(let ne=0,pe=ee.length;ne<pe;ne++){let _e=a.get(ee[ne]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),a.remove(ee[ne])}a.remove(x)}let Y=0;function Z(){Y=0}function ie(){return Y}function ue(x){Y=x}function qe(){let x=Y;return x>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(x+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,x}function k(x){let h=[];return h.push(x.wrapS),h.push(x.wrapT),h.push(x.wrapR||0),h.push(x.magFilter),h.push(x.minFilter),h.push(x.anisotropy),h.push(x.internalFormat),h.push(x.format),h.push(x.type),h.push(x.generateMipmaps),h.push(x.mipmapsAutoUpdate),h.push(x.premultiplyAlpha),h.push(x.flipY),h.push(x.unpackAlignment),h.push(x.colorSpace),h.join()}function G(x,h){let F=a.get(x);if(x.isVideoTexture&&Ze(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&F.__version!==x.version){let ee=x.image;if(ee===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(F,x,h);return}}else x.isExternalTexture&&(F.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+h)}function K(x,h){let F=a.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&F.__version!==x.version){ft(F,x,h);return}else x.isExternalTexture&&(F.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+h)}function fe(x,h){let F=a.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&F.__version!==x.version){ft(F,x,h);return}t.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+h)}function oe(x,h){let F=a.get(x);if(x.version>0&&F.__version!==x.version){wt(F,x,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+h)}let Ce={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},je={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},Re={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function ce(x,h){let F=h.magFilter,ee=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((F!==i.NearestFilter||ee!==i.NearestFilter&&ee!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=i.NearestFilter,ee=ee!==i.NearestFilter&&ee!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(x,e.TEXTURE_WRAP_S,Ce[h.wrapS]),e.texParameteri(x,e.TEXTURE_WRAP_T,Ce[h.wrapT]),(x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY)&&e.texParameteri(x,e.TEXTURE_WRAP_R,Ce[h.wrapR]),e.texParameteri(x,e.TEXTURE_MAG_FILTER,je[F]),e.texParameteri(x,e.TEXTURE_MIN_FILTER,je[ee]),h.compareFunction&&(e.texParameteri(x,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(x,e.TEXTURE_COMPARE_FUNC,Re[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let ne=n.get("EXT_texture_filter_anisotropic");e.texParameterf(x,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function We(x,h){let F=!1;x.__webglInit===void 0&&(x.__webglInit=!0,h.addEventListener("dispose",N),I(h));let ee=h.source,ne=A.get(ee);ne===void 0&&(ne={},A.set(ee,ne));let pe=k(h);if(pe!==x.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,F=!0),ne[pe].usedTimes++;let _e=ne[x.__cacheKey];_e!==void 0&&(ne[x.__cacheKey].usedTimes--,_e.usedTimes===0&&B(h)),x.__cacheKey=pe,x.__webglTexture=ne[pe].texture}return F}function Ge(x,h,F){return Math.floor(Math.floor(x/F)/h)}function St(x,h,F,ee){let pe=x.updateRanges;if(pe.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,F,ee,h.data);else{pe.sort((Ie,D)=>Ie.start-D.start);let _e=0;for(let Ie=1;Ie<pe.length;Ie++){let D=pe[_e],te=pe[Ie],se=D.start+D.count,de=Ge(te.start,h.width,4),Se=Ge(D.start,h.width,4);te.start<=se+1&&de===Se&&Ge(te.start+te.count-1,h.width,4)===de?D.count=Math.max(D.count,te.start+te.count-D.start):(++_e,pe[_e]=te)}pe.length=_e+1;let ae=t.getParameter(e.UNPACK_ROW_LENGTH),re=t.getParameter(e.UNPACK_SKIP_PIXELS),ve=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Ie=0,D=pe.length;Ie<D;Ie++){let te=pe[Ie],se=Math.floor(te.start/4),de=Math.ceil(te.count/4),Se=se%h.width,be=Math.floor(se/h.width),Ye=de,le=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(e.UNPACK_SKIP_ROWS,be),t.texSubImage2D(e.TEXTURE_2D,0,Se,be,Ye,le,F,ee,h.data)}x.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,ae),t.pixelStorei(e.UNPACK_SKIP_PIXELS,re),t.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function ft(x,h,F){let ee=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ee=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ee=e.TEXTURE_3D);let ne=We(x,h),pe=h.source;t.bindTexture(ee,x.__webglTexture,e.TEXTURE0+F);let _e=a.get(pe);if(pe.version!==_e.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let le=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),Je=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),Be=h.colorSpace===i.NoColorSpace||le===Je?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let re=E(h.image,!1,r.maxTextureSize);re=Me(h,re);let ve=o.convert(h.format,h.colorSpace),Ie=o.convert(h.type),D=S(h.internalFormat,ve,Ie,h.normalized,h.colorSpace,h.isVideoTexture);ce(ee,h);let te,se=h.mipmaps,de=h.isVideoTexture!==!0,Se=_e.__version===void 0||ne===!0,be=pe.dataReady,Ye=v(h,re);if(h.isDepthTexture)D=c(h.format===i.DepthStencilFormat,h.type),Se&&(de?t.texStorage2D(e.TEXTURE_2D,1,D,re.width,re.height):t.texImage2D(e.TEXTURE_2D,0,D,re.width,re.height,0,ve,Ie,null));else if(h.isDataTexture)if(se.length>0){de&&Se&&t.texStorage2D(e.TEXTURE_2D,Ye,D,se[0].width,se[0].height);for(let le=0,Je=se.length;le<Je;le++)te=se[le],de?be&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,te.width,te.height,ve,Ie,te.data):t.texImage2D(e.TEXTURE_2D,le,D,te.width,te.height,0,ve,Ie,te.data);h.generateMipmaps=!1}else de?(Se&&t.texStorage2D(e.TEXTURE_2D,Ye,D,re.width,re.height),be&&St(h,re,ve,Ie)):t.texImage2D(e.TEXTURE_2D,0,D,re.width,re.height,0,ve,Ie,re.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){de&&Se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,D,se[0].width,se[0].height,re.depth);for(let le=0,Je=se.length;le<Je;le++)if(te=se[le],h.format!==i.RGBAFormat)if(ve!==null)if(de){if(be)if(h.layerUpdates.size>0){let Be=(0,i.getByteLength)(te.width,te.height,h.format,h.type);for(let Ae of h.layerUpdates){let et=te.data.subarray(Ae*Be/te.data.BYTES_PER_ELEMENT,(Ae+1)*Be/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,Ae,te.width,te.height,1,ve,et)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,re.depth,ve,te.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,D,te.width,te.height,re.depth,0,te.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?be&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,re.depth,ve,Ie,te.data):t.texImage3D(e.TEXTURE_2D_ARRAY,le,D,te.width,te.height,re.depth,0,ve,Ie,te.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{de&&Se&&t.texStorage2D(e.TEXTURE_2D,Ye,D,se[0].width,se[0].height);for(let le=0,Je=se.length;le<Je;le++)te=se[le],h.format!==i.RGBAFormat?ve!==null?de?be&&t.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(e.TEXTURE_2D,le,D,te.width,te.height,0,te.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?be&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,te.width,te.height,ve,Ie,te.data):t.texImage2D(e.TEXTURE_2D,le,D,te.width,te.height,0,ve,Ie,te.data)}else if(h.isDataArrayTexture)if(de){if(Se&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,D,re.width,re.height,re.depth),be)if(h.layerUpdates.size>0){let le=(0,i.getByteLength)(re.width,re.height,h.format,h.type);for(let Je of h.layerUpdates){let Be=re.data.subarray(Je*le/re.data.BYTES_PER_ELEMENT,(Je+1)*le/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Je,re.width,re.height,1,ve,Ie,Be)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Ie,re.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,D,re.width,re.height,re.depth,0,ve,Ie,re.data);else if(h.isData3DTexture)de?(Se&&t.texStorage3D(e.TEXTURE_3D,Ye,D,re.width,re.height,re.depth),be&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Ie,re.data)):t.texImage3D(e.TEXTURE_3D,0,D,re.width,re.height,re.depth,0,ve,Ie,re.data);else if(h.isFramebufferTexture){if(Se)if(de)t.texStorage2D(e.TEXTURE_2D,Ye,D,re.width,re.height);else{let le=re.width,Je=re.height;for(let Be=0;Be<Ye;Be++)t.texImage2D(e.TEXTURE_2D,Be,D,le,Je,0,ve,Ie,null),le>>=1,Je>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let le=e.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==le){le.appendChild(re),b.add(h),le.onpaint=et=>{let Ft=et.changedElements;for(let hn of b)Ft.includes(hn.image)&&(hn.needsUpdate=!0)},le.requestPaint();return}let Je;try{Je=le.getElementImageDefaultSize(re)}catch(et){if(et.name!=="InvalidStateError")throw et;le.requestPaint();return}let Be=Math.ceil(Je.width),Ae=Math.ceil(Je.height);if(Be===0||Ae===0)return;(Se||x.__width!==Be||x.__height!==Ae)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,Ae,0,e.RGBA,e.UNSIGNED_BYTE,null),x.__width=Be,x.__height=Ae),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,re,{width:Be,height:Ae}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(de&&Se){let le=ge(se[0]);t.texStorage2D(e.TEXTURE_2D,Ye,D,le.width,le.height)}for(let le=0,Je=se.length;le<Je;le++)te=se[le],de?be&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,ve,Ie,te):t.texImage2D(e.TEXTURE_2D,le,D,ve,Ie,te);h.generateMipmaps=!1}else if(de){if(Se){let le=ge(re);t.texStorage2D(e.TEXTURE_2D,Ye,D,le.width,le.height)}be&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,Ie,re)}else t.texImage2D(e.TEXTURE_2D,0,D,ve,Ie,re);y(h)&&h.mipmapsAutoUpdate===!0&&C(ee),_e.__version=pe.version,h.onUpdate&&h.onUpdate(h)}x.__version=h.version}function wt(x,h,F){if(h.image.length!==6)return;let ee=We(x,h),ne=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,x.__webglTexture,e.TEXTURE0+F);let pe=a.get(ne);if(ne.version!==pe.__version||ee===!0){t.activeTexture(e.TEXTURE0+F);let _e=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),ae=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),re=h.colorSpace===i.NoColorSpace||_e===ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ve=h.isCompressedTexture||h.image[0].isCompressedTexture,Ie=h.image[0]&&h.image[0].isDataTexture,D=[];for(let Ae=0;Ae<6;Ae++)!ve&&!Ie?D[Ae]=E(h.image[Ae],!0,r.maxCubemapSize):D[Ae]=Ie?h.image[Ae].image:h.image[Ae],D[Ae]=Me(h,D[Ae]);let te=D[0],se=o.convert(h.format,h.colorSpace),de=o.convert(h.type),Se=S(h.internalFormat,se,de,h.normalized,h.colorSpace),be=h.isVideoTexture!==!0,Ye=pe.__version===void 0||ee===!0,le=ne.dataReady,Je=v(h,te);ce(e.TEXTURE_CUBE_MAP,h);let Be;if(h.isDepthTexture){if(Se=c(h.format===i.DepthStencilFormat,h.type),Ye)if(be)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,Se,te.width,te.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,te.width,te.height,0,se,de,null)}else if(ve){be&&Ye&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Je,Se,te.width,te.height);for(let Ae=0;Ae<6;Ae++){Be=D[Ae].mipmaps;for(let et=0;et<Be.length;et++){let Ft=Be[et];h.format!==i.RGBAFormat?se!==null?be?le&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,Ft.width,Ft.height,se,Ft.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,Se,Ft.width,Ft.height,0,Ft.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,Ft.width,Ft.height,se,de,Ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,Se,Ft.width,Ft.height,0,se,de,Ft.data)}}}else{if(Be=h.mipmaps,be&&Ye){Be.length>0&&Je++;let Ae=ge(D[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Je,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ie){be?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,D[Ae].width,D[Ae].height,se,de,D[Ae].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,D[Ae].width,D[Ae].height,0,se,de,D[Ae].data);for(let et=0;et<Be.length;et++){let hn=Be[et].image[Ae].image;be?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,hn.width,hn.height,se,de,hn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,Se,hn.width,hn.height,0,se,de,hn.data)}}else{be?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se,de,D[Ae]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,se,de,D[Ae]);for(let et=0;et<Be.length;et++){let Ft=Be[et];be?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,se,de,Ft.image[Ae]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,Se,se,de,Ft.image[Ae])}}}y(h)&&h.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),pe.__version=ne.version,h.onUpdate&&h.onUpdate(h)}x.__version=h.version}function it(x,h,F,ee,ne,pe){let _e=o.convert(F.format,F.colorSpace),ae=o.convert(F.type),re=S(F.internalFormat,_e,ae,F.normalized,F.colorSpace),ve=a.get(h),Ie=a.get(F);if(Ie.__renderTarget=h,!ve.__hasExternalTextures){let D=Math.max(1,h.width>>pe),te=Math.max(1,h.height>>pe);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,re,D,te,h.depth,0,_e,ae,null):t.texImage2D(ne,pe,re,D,te,0,_e,ae,null)}t.bindFramebuffer(e.FRAMEBUFFER,x),J(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,ne,Ie.__webglTexture,0,De(h)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ee,ne,Ie.__webglTexture,pe),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ht(x,h,F){if(e.bindRenderbuffer(e.RENDERBUFFER,x),h.depthBuffer){let ee=h.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,pe=c(h.stencilBuffer,ne),_e=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;J(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(h),pe,h.width,h.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(h),pe,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,pe,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,x)}else{let ee=h.textures;for(let ne=0;ne<ee.length;ne++){let pe=ee[ne],_e=o.convert(pe.format,pe.colorSpace),ae=o.convert(pe.type),re=S(pe.internalFormat,_e,ae,pe.normalized,pe.colorSpace);J(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(h),re,h.width,h.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(h),re,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,re,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function lt(x,h,F){let ee=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,x),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=a.get(h.depthTexture);ne.__renderTarget=h;let pe=ee?h.depthTexture.image[0]:h.depthTexture.image;(!ne.__webglTexture||pe.width!==h.width||pe.height!==h.height)&&(pe.width=h.width,pe.height=h.height,h.depthTexture.needsUpdate=!0),ee?oe(h.depthTexture,0):G(h.depthTexture,0);let _e=ne.__webglTexture,ae=De(h),re=ee?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,ve=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)J(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,re,_e,0,ae):e.framebufferTexture2D(e.FRAMEBUFFER,ve,re,_e,0);else if(h.depthTexture.format===i.DepthStencilFormat)J(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,re,_e,0,ae):e.framebufferTexture2D(e.FRAMEBUFFER,ve,re,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(x){let h=a.get(x),F=x.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==x.depthTexture){let ee=x.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ee){let ne=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),h.__depthDisposeCallback=ne}h.__boundDepthTexture=ee}if(x.depthTexture&&!h.__autoAllocateDepthBuffer)if(F)for(let ee=0;ee<6;ee++)lt(h.__webglFramebuffer[ee],x,ee);else x.texture.mipmaps.length>0?lt(h.__webglFramebuffer[0],x,0):lt(h.__webglFramebuffer,x,0);else if(F){h.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[ee]),h.__webglDepthbuffer[ee]===void 0)h.__webglDepthbuffer[ee]=e.createRenderbuffer(),ht(h.__webglDepthbuffer[ee],x,!1);else{let ne=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=h.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,pe)}}else if(x.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),ht(h.__webglDepthbuffer,x,!1);else{let ne=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,pe)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Zt(x,h,F){let ee=a.get(x);h!==void 0&&it(ee.__webglFramebuffer,x,x.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Et(x)}function Qt(x){let h=x.texture,F=a.get(x),ee=a.get(h);x.addEventListener("dispose",q),I(x);let ne=x.textures,pe=x.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture()),ee.__version=h.version,s.memory.textures++),pe){F.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(h.mipmaps.length>0){F.__webglFramebuffer[ae]=[];for(let re=0;re<h.mipmaps.length;re++)F.__webglFramebuffer[ae][re]=e.createFramebuffer()}else F.__webglFramebuffer[ae]=e.createFramebuffer()}else{if(h.mipmaps.length>0){F.__webglFramebuffer=[];for(let ae=0;ae<h.mipmaps.length;ae++)F.__webglFramebuffer[ae]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(_e)for(let ae=0,re=ne.length;ae<re;ae++){let ve=a.get(ne[ae]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),s.memory.textures++)}if(x.samples>0&&J(x)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ae=0;ae<ne.length;ae++){let re=ne[ae];F.__webglColorRenderbuffer[ae]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[ae]);let ve=o.convert(re.format,re.colorSpace),Ie=o.convert(re.type),D=S(re.internalFormat,ve,Ie,re.normalized,re.colorSpace,x.isXRRenderTarget===!0),te=De(x);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,D,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,F.__webglColorRenderbuffer[ae])}e.bindRenderbuffer(e.RENDERBUFFER,null),x.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),ht(F.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){t.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),ce(e.TEXTURE_CUBE_MAP,h);for(let ae=0;ae<6;ae++)if(h.mipmaps.length>0)for(let re=0;re<h.mipmaps.length;re++)it(F.__webglFramebuffer[ae][re],x,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,re);else it(F.__webglFramebuffer[ae],x,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(h)?C(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ae=0,re=ne.length;ae<re;ae++){let ve=ne[ae],Ie=a.get(ve),D=e.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(D=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(D,Ie.__webglTexture),ce(D,ve),it(F.__webglFramebuffer,x,ve,e.COLOR_ATTACHMENT0+ae,D,0),y(ve)&&C(D)}t.unbindTexture()}else{let ae=e.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ae=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ae,ee.__webglTexture),ce(ae,h),h.mipmaps.length>0)for(let re=0;re<h.mipmaps.length;re++)it(F.__webglFramebuffer[re],x,h,e.COLOR_ATTACHMENT0,ae,re);else it(F.__webglFramebuffer,x,h,e.COLOR_ATTACHMENT0,ae,0);y(h)?C(ae):h.mipmaps.length>0&&e.texParameteri(ae,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}x.depthBuffer&&Et(x)}function H(x){let h=x.textures;for(let F=0,ee=h.length;F<ee;F++){let ne=h[F];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let pe=R(x),_e=a.get(ne).__webglTexture;t.bindTexture(pe,_e),C(pe),t.unbindTexture()}}}let me=[];function Pe(x){if(x.samples>0){if(J(x)===!1){let h=x.textures,F=x.width,ee=x.height,ne=e.COLOR_BUFFER_BIT,pe=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=a.get(x),ae=h.length>1;if(ae)for(let ve=0;ve<h.length;ve++)t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),x.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<h.length;ve++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),ae){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Ie=a.get(h[ve]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ie,0)}e.blitFramebuffer(0,0,F,ee,0,0,F,ee,ne,e.NEAREST),p===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+ve),x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&me.push(pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ae)for(let ve=0;ve<h.length;ve++){t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Ie=a.get(h[ve]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,Ie,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&p){let h=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function De(x){return Math.min(r.maxSamples,x.samples)}function J(x){let h=a.get(x);return x.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Ze(x){let h=s.render.frame;M.get(x)!==h&&(M.set(x,h),x.update())}function Me(x,h){let F=x.colorSpace,ee=x.format,ne=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||F!==i.LinearSRGBColorSpace&&F!==i.NoColorSpace&&(i.ColorManagement.getTransfer(F)===i.SRGBTransfer?(ee!==i.RGBAFormat||ne!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",F)),h}function ge(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(_.width=x.naturalWidth||x.width,_.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(_.width=x.displayWidth,_.height=x.displayHeight):(_.width=x.width,_.height=x.height),_}this.allocateTextureUnit=qe,this.resetTextureUnits=Z,this.getTextureUnits=ie,this.setTextureUnits=ue,this.setTexture2D=G,this.setTexture2DArray=K,this.setTexture3D=fe,this.setTextureCube=oe,this.rebindTextures=Zt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=it,this.useMultisampledRTT=J,this.dispose=V}function Ou(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var Hu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bu=`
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

}`,Ba=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:Hu,fragmentShader:Bu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ga=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,f="local-floor",p=1,_=null,M=null,b=null,g=null,A=null,T=null,L=typeof XRWebGLBinding<"u",u=new Ba,d={},E=t.getContextAttributes(),y=null,C=null,R=[],S=[],c=new i.Vector2,v=null,I=null,P=new i.PerspectiveCamera;P.viewport=new i.Vector4;let N=new i.PerspectiveCamera;N.viewport=new i.Vector4;let q=[P,N],O=new i.ArrayCamera,W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let G=R[k];return G===void 0&&(G=new i.WebXRController,R[k]=G),G.getTargetRaySpace()},this.getControllerGrip=function(k){let G=R[k];return G===void 0&&(G=new i.WebXRController,R[k]=G),G.getGripSpace()},this.getHand=function(k){let G=R[k];return G===void 0&&(G=new i.WebXRController,R[k]=G),G.getHandSpace()};function j(k){let G=S.indexOf(k.inputSource);if(G===-1)return;let K=R[G];K!==void 0&&(K.update(k.inputSource,k.frame,_||s),K.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Q);for(let k=0;k<R.length;k++){let G=S[k];G!==null&&(S[k]=null,R[k].disconnect(G))}W=null,V=null,u.reset();for(let k in d)delete d[k];if(n.setRenderTarget(y),A=null,g=null,b=null,r=null,C=null,qe.stop(),a.isPresenting=!1,n.setPixelRatio(v),n.setSize(c.width,c.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){f=k,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||s},this.setReferenceSpace=function(k){_=k},this.getBaseLayer=function(){return g!==null?g:A},this.getBinding=function(){return b===null&&L&&(b=new XRWebGLBinding(r,t)),b},this.getFrame=function(){return T},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(y=n.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(c),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,fe=null,oe=null;E.depth&&(oe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=E.stencil?i.DepthStencilFormat:i.DepthFormat,fe=E.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:o};b=this.getBinding(),g=b.createProjectionLayer(Ce),r.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),C=new i.WebGLRenderTarget(g.textureWidth,g.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(g.textureWidth,g.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let K={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};A=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:A}),n.setPixelRatio(1),n.setSize(A.framebufferWidth,A.framebufferHeight,!1),C=new i.WebGLRenderTarget(A.framebufferWidth,A.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),_=null,s=await r.requestReferenceSpace(f),qe.setContext(r),qe.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Q(k){for(let G=0;G<k.removed.length;G++){let K=k.removed[G],fe=S.indexOf(K);fe>=0&&(S[fe]=null,R[fe].disconnect(K))}for(let G=0;G<k.added.length;G++){let K=k.added[G],fe=S.indexOf(K);if(fe===-1){for(let Ce=0;Ce<R.length;Ce++)if(Ce>=S.length){S.push(K),fe=Ce;break}else if(S[Ce]===null){S[Ce]=K,fe=Ce;break}if(fe===-1)break}let oe=R[fe];oe&&oe.connect(K)}}function Y(k,G){G===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(G.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let G=k.near,K=k.far;u.texture!==null&&(u.depthNear>0&&(G=u.depthNear),u.depthFar>0&&(K=u.depthFar)),O.near=N.near=P.near=G,O.far=N.far=P.far=K,(W!==O.near||V!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,V=O.far),O.layers.mask=k.layers.mask|6,P.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let fe=k.parent,oe=O.cameras;Y(O,fe);for(let Ce=0;Ce<oe.length;Ce++)Y(oe[Ce],fe);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),Z(k,O,fe)};function Z(k,G,K){K===null?k.matrix.copy(G.matrixWorld):(k.matrix.copy(K.matrixWorld),k.matrix.invert(),k.matrix.multiply(G.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=i.RAD2DEG*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(g===null&&A===null))return p},this.setFoveation=function(k){p=k,g!==null&&(g.fixedFoveation=k),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=k)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(O)},this.getCameraTexture=function(k){return d[k]};let ie=null;function ue(k,G){if(M=G.getViewerPose(_||s),T=G,M!==null){let K=M.views;A!==null&&(n.setRenderTargetFramebuffer(C,A.framebuffer),n.setRenderTarget(C));let fe=!1;K.length!==O.cameras.length&&(O.cameras.length=0,fe=!0);for(let Re=0;Re<K.length;Re++){let ce=K[Re],We=null;if(A!==null)We=A.getViewport(ce);else{let St=b.getViewSubImage(g,ce);We=St.viewport,Re===0&&(n.setRenderTargetTextures(C,St.colorTexture,St.depthStencilTexture),n.setRenderTarget(C))}let Ge=q[Re];Ge===void 0&&(Ge=new i.PerspectiveCamera,Ge.layers.enable(Re),Ge.viewport=new i.Vector4,q[Re]=Ge),Ge.matrix.fromArray(ce.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(ce.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(We.x,We.y,We.width,We.height),Re===0&&(O.matrix.copy(Ge.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),fe===!0&&O.cameras.push(Ge)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&L){b=a.getBinding();let Re=b.getDepthInformation(K[0]);Re&&Re.isValid&&Re.texture&&u.init(Re,r.renderState)}if(oe&&oe.includes("camera-access")&&L){n.state.unbindTexture(),b=a.getBinding();for(let Re=0;Re<K.length;Re++){let ce=K[Re].camera;if(ce){let We=d[ce];We||(We=new i.ExternalTexture,d[ce]=We);let Ge=b.getCameraImage(ce);We.sourceTexture=Ge}}}}for(let K=0;K<R.length;K++){let fe=S[K],oe=R[K];fe!==null&&oe!==void 0&&oe.update(fe,G,_||s)}ie&&ie(k,G),G.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:G}),T=null}let qe=new co;qe.setAnimationLoop(ue),this.setAnimationLoop=function(k){ie=k},this.dispose=function(){}}},Gu=new i.Matrix4,xo=new i.Matrix3;xo.set(-1,0,0,0,1,0,0,0,1);function Vu(e,n){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function a(u,d){d.color.getRGB(u.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function r(u,d,E,y,C){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(u,d):d.isMeshLambertMaterial?(o(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(u,d),b(u,d)):d.isMeshPhongMaterial?(o(u,d),M(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(u,d),g(u,d),d.isMeshPhysicalMaterial&&A(u,d,C)):d.isMeshMatcapMaterial?(o(u,d),T(u,d)):d.isMeshDepthMaterial?o(u,d):d.isMeshDistanceMaterial?(o(u,d),L(u,d)):d.isMeshNormalMaterial?o(u,d):d.isLineBasicMaterial?(s(u,d),d.isLineDashedMaterial&&f(u,d)):d.isPointsMaterial?p(u,d,E,y):d.isSpriteMaterial?_(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===i.BackSide&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===i.BackSide&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let E=n.get(d),y=E.envMap,C=E.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(C)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(xo),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function s(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function f(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function p(u,d,E,y){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*E,u.scale.value=y*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function _(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function M(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function b(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function g(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function A(u,d,E){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===i.BackSide&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function T(u,d){d.matcap&&(u.matcap.value=d.matcap)}function L(u,d){let E=n.get(d).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function ku(e,n,t,a){let r={},o={};function s(E,y){let C=y.program;a.uniformBlockBinding(E,C,r[E.id])}function f(E,y){let C=r[E.id];C===void 0&&(T(E),C=p(E),r[E.id]=C,E.addEventListener("dispose",u));let R=y.program;a.updateUBOMapping(E,R);let S=n.render.frame;o[E.id]!==S&&(_(E),o[E.id]=S)}function p(E){let y=e.createBuffer(),C=E.__size,R=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,C,R),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function _(E){let y=r[E.id],C=E.uniforms,R=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let S=0,c=C.length;S<c;S++){let v=C[S];if(Array.isArray(v))for(let I=0,P=v.length;I<P;I++)M(v[I],S,I,R);else M(v,S,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function M(E,y,C,R){if(g(E,y,C,R)===!0){let S=E.__offset,c=E.value;if(Array.isArray(c)){let v=0;for(let I=0;I<c.length;I++){let P=c[I],N=L(P,!0);b(P,E.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else b(c,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,E.__data)}}function b(E,y,C){typeof E=="number"||typeof E=="boolean"?y[C]=E:E.isMatrix3?(y[C]=E.elements[0],y[C+1]=E.elements[1],y[C+2]=E.elements[2],y[C+3]=0,y[C+4]=E.elements[3],y[C+5]=E.elements[4],y[C+6]=E.elements[5],y[C+7]=0,y[C+8]=E.elements[6],y[C+9]=E.elements[7],y[C+10]=E.elements[8],y[C+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-C),C):E.toArray(y,C)}function g(E,y,C,R){let S=E.value,c=y+"_"+C;if(Array.isArray(S)){R[c]===void 0&&(R[c]=[]);let v=R[c],I=!1;for(let P=0;P<S.length;P++)A(S[P],v,P)===!0&&(I=!0);return I}return A(S,R,c)}function A(E,y,C){if(y[C]===void 0)return typeof E=="number"||typeof E=="boolean"?y[C]=E:ArrayBuffer.isView(E)?y[C]=E.slice():y[C]=E.clone(),!0;{let R=y[C];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return y[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(R.equals(E)===!1)return R.copy(E),!0}}return!1}function T(E){let y=E.uniforms,C=0,R=16;for(let c=0,v=y.length;c<v;c++){let I=Array.isArray(y[c])?y[c]:[y[c]];for(let P=0,N=I.length;P<N;P++){let q=I[P],O=Array.isArray(q.value)?q.value:[q.value],W=Array.isArray(y[c])||Array.isArray(q.value),V=C;for(let B=0,Q=O.length;B<Q;B++){let Y=O[B],Z=L(Y,W),ie=C%R,ue=ie%Z.boundary,qe=ie+ue;C+=ue,qe!==0&&R-qe<Z.storage&&(C+=R-qe),B===0&&(V=C),C+=Z.storage}let j=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new j((C-V)/Float32Array.BYTES_PER_ELEMENT),q.__offset=V}}let S=C%R;return S>0&&(C+=R-S),E.__size=C,E.__cache={},this}function L(E,y){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function u(E){let y=E.target;y.removeEventListener("dispose",u),e.deleteBuffer(r[y.id]),delete r[y.id],delete o[y.id]}function d(){for(let E in r)e.deleteBuffer(r[E]);r={},o={}}return{bind:s,update:f,dispose:d}}var zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Wu(){return bn===null&&(bn=new i.DataTexture(zu,16,16,i.RGFormat,i.HalfFloatType),bn.name="DFG_LUT",bn.minFilter=i.LinearFilter,bn.magFilter=i.LinearFilter,bn.wrapS=i.ClampToEdgeWrapping,bn.wrapT=i.ClampToEdgeWrapping,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var qi=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:M="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:g=!1,outputBufferType:A=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let T;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=a.getContextAttributes().alpha}else T=s;let L=A,u=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),d=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),E=new Uint32Array(4),y=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,c=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,q=null,O=null,W=null,V=null;this._outputColorSpace=i.SRGBColorSpace;let j=0,B=0,Q=null,Y=-1,Z=null,ie=new i.Vector4,ue=new i.Vector4,qe=null,k=new i.Color(0),G=0,K=t.width,fe=t.height,oe=1,Ce=null,je=null,Re=new i.Vector4(0,0,K,fe),ce=new i.Vector4(0,0,K,fe),We=!1,Ge=new i.Frustum,St=new i.FrustumArray,ft=!1,wt=!1,it=new i.Matrix4,ht=new i.Vector3,lt=new i.Vector4,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Qt(){return Q===null?oe:1}let H=a;function me(m,U){return t.getContext(m,U)}let Pe,De,J,Ze,Me,ge,x,h,F,ee,ne,pe,_e,ae,re,ve,Ie,D,te,se,de,Se,be;try{let m={alpha:!0,depth:r,stencil:o,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:M,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let U="webgl2";if(H=me(U,m),H===null)throw me(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(m){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),(0,i.error)("WebGLRenderer: "+m.message),m}function Ye(){Pe=new td(H),Pe.init(),de=new Ou(H,Pe),De=new Wf(H,Pe,n,de),J=new Nu(H,Pe),De.reversedDepthBuffer&&g&&J.buffers.depth.setReversed(!0),O=H.createFramebuffer(),W=H.createFramebuffer(),V=H.createFramebuffer(),Ze=new ad(H),Me=new Mu,ge=new Fu(H,Pe,J,Me,De,de,Ze),x=new ed(P),h=new nl(H),Se=new kf(H,h),F=new nd(H,h,Ze,Se),ee=new od(H,F,h,Se,Ze),D=new rd(H,De,ge),re=new Xf(Me),ne=new xu(P,x,Pe,De,Se,re),pe=new Vu(P,Me),_e=new Tu,ae=new Cu(Pe),Ie=new Vf(P,x,J,ee,T,p),ve=new Uu(P,ee,De),be=new ku(H,Ze,De,J),te=new zf(H,Pe,Ze),se=new id(H,Pe,Ze),Ze.programs=ne.programs,P.capabilities=De,P.extensions=Pe,P.properties=Me,P.renderLists=_e,P.shadowMap=ve,P.state=J,P.info=Ze}L!==i.UnsignedByteType&&(I=new ld(L,t.width,t.height,f,r,o));let le=new Ga(P,H);this.xr=le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let m=Pe.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=Pe.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(m){m===void 0||m===oe||(oe=m,this.setSize(K,fe,!1))},this.getSize=function(m){return m.set(K,fe)},this.setSize=function(m,U,$=!0){if(le.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}K=m,fe=U,t.width=Math.floor(m*oe),t.height=Math.floor(U*oe),$===!0&&(t.style.width=m+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,m,U)},this.getDrawingBufferSize=function(m){return m.set(K*oe,fe*oe).floor()},this.setDrawingBufferSize=function(m,U,$){K=m,fe=U,oe=$,t.width=Math.floor(m*$),t.height=Math.floor(U*$),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,m,U)},this.setEffects=function(m){if(L===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let U=0;U<m.length;U++)if(m[U].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(ie)},this.getViewport=function(m){return m.copy(Re)},this.setViewport=function(m,U,$,z){m.isVector4?Re.set(m.x,m.y,m.z,m.w):Re.set(m,U,$,z),J.viewport(ie.copy(Re).multiplyScalar(Qt()).round())},this.getScissor=function(m){return m.copy(ce)},this.setScissor=function(m,U,$,z){m.isVector4?ce.set(m.x,m.y,m.z,m.w):ce.set(m,U,$,z),J.scissor(ue.copy(ce).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(m){J.setScissorTest(We=m)},this.setOpaqueSort=function(m){Ce=m},this.setTransparentSort=function(m){je=m},this.getClearColor=function(m){return m.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(m=!0,U=!0,$=!0){let z=0;if(m){let X=!1;if(Q!==null){let Ee=Q.texture.format;X=u.has(Ee)}if(X){let Ee=Q.texture.type,Ne=d.has(Ee),xe=Ie.getClearColor(),ye=Ie.getClearAlpha(),ke=xe.r,$e=xe.g,st=xe.b;Ne?(E[0]=ke,E[1]=$e,E[2]=st,E[3]=ye,H.clearBufferuiv(H.COLOR,0,E)):(y[0]=ke,y[1]=$e,y[2]=st,y[3]=ye,H.clearBufferiv(H.COLOR,0,y))}else z|=H.COLOR_BUFFER_BIT}U&&(z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&H.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),q=m},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),I!==null&&I.dispose(),Ie.dispose(),_e.dispose(),ae.dispose(),ge.dispose(),Me.dispose(),x.dispose(),ee.dispose(),F.dispose(),Se.dispose(),be.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Lr),le.removeEventListener("sessionend",Pr),Yn.stop()};function Je(m){m.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),N=!0}function Be(){(0,i.log)("WebGLRenderer: Context Restored."),N=!1;let m=Ze.autoReset,U=ve.enabled,$=ve.autoUpdate,z=ve.needsUpdate,X=ve.type;Ye(),Ze.autoReset=m,ve.enabled=U,ve.autoUpdate=$,ve.needsUpdate=z,ve.type=X}function Ae(m){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function et(m){let U=m.target;U.removeEventListener("dispose",et),Ft(U)}function Ft(m){hn(m),Me.remove(m)}function hn(m){let U=Me.get(m).programs;U!==void 0&&(U.forEach(function($){ne.releaseProgram($)}),(m.isShaderMaterial||m.isNodeMaterial)&&ne.releaseShaderCache(m))}this.renderBufferDirect=function(m,U,$,z,X,Ee){U===null&&(U=Et);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=Ys(m,U,$,z,X);J.setMaterial(z,Ne);let ye=$.index,ke=1;if(z.wireframe===!0){if(ye=F.getWireframeAttribute($),ye===void 0)return;ke=2}let $e=$.drawRange,st=$.attributes.position,Oe=$e.start*ke,at=($e.start+$e.count)*ke;Ee!==null&&(Oe=Math.max(Oe,Ee.start*ke),at=Math.min(at,(Ee.start+Ee.count)*ke)),ye!==null?(Oe=Math.max(Oe,0),at=Math.min(at,ye.count)):st!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,st.count));let Lt=at-Oe;if(Lt<0||Lt===1/0)return;Se.setup(X,z,xe,$,ye);let Tt,xt=te;if(ye!==null&&(Tt=h.get(ye),xt=se,xt.setIndex(Tt)),X.isMesh)z.wireframe===!0?(J.setLineWidth(z.wireframeLinewidth*Qt()),xt.setMode(H.LINES)):xt.setMode(H.TRIANGLES);else if(X.isLine){let Xt=z.linewidth;Xt===void 0&&(Xt=1),J.setLineWidth(Xt*Qt()),X.isLineSegments?xt.setMode(H.LINES):X.isLineLoop?xt.setMode(H.LINE_LOOP):xt.setMode(H.LINE_STRIP)}else X.isPoints?xt.setMode(H.POINTS):X.isSprite&&xt.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xt=X._multiDrawStarts,Fe=X._multiDrawCounts,jt=X._multiDrawCount,mt=ye?h.get(ye).bytesPerElement:1,$n=Me.get(z).currentProgram.getUniforms();for(let qt=0;qt<jt;qt++)$n.setValue(H,"_gl_DrawID",qt),xt.render(Xt[qt]/mt,Fe[qt])}else if(X.isInstancedMesh)xt.renderInstances(Oe,Lt,X.count);else if($.isInstancedBufferGeometry){let Xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,Xt);xt.renderInstances(Oe,Lt,Fe)}else xt.render(Oe,Lt)};function Cr(m,U,$,z){q!==null&&m.isNodeMaterial&&q.setObject(z,m),ft===!0&&re.setState(m,$,!1),m.transparent===!0&&m.side===i.DoubleSide&&m.forceSinglePass===!1?(m.side=i.BackSide,m.needsUpdate=!0,_i(m,U,z),m.side=i.FrontSide,m.needsUpdate=!0,_i(m,U,z),m.side=i.DoubleSide):_i(m,U,z)}this.compile=function(m,U,$=null){$===null&&($=m),q!==null&&q.renderStart(m,U,$),S=ae.get($),S.init(U),v.push(S),$.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),m!==$&&m.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),q!==null&&q.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,ft=re.init(this.clippingPlanes,wt),ft===!0&&re.setGlobalState(this.clippingPlanes,U),q!==null&&ve.render(S.state.shadowsArray,$,U);let z=new Set;return m.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ee=X.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){let xe=Ee[Ne];Cr(xe,$,U,X),z.add(xe)}else Cr(Ee,$,U,X),z.add(Ee)}),S=v.pop(),q!==null&&q.renderEnd(),z},this.compileAsync=function(m,U,$=null){let z=this.compile(m,U,$);return new Promise(X=>{function Ee(){if(z.forEach(function(Ne){let ye=Me.get(Ne).currentProgram;(ye===void 0||ye.isReady())&&z.delete(Ne)}),z.size===0){X(m);return}setTimeout(Ee,10)}Pe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let wa=null;function Xs(m){wa&&wa(m)}function Lr(){Yn.stop()}function Pr(){Yn.start()}let Yn=new co;Yn.setAnimationLoop(Xs),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(m){wa=m,le.setAnimationLoop(m),m===null?Yn.stop():Yn.start()},le.addEventListener("sessionstart",Lr),le.addEventListener("sessionend",Pr),this.render=function(m,U){if(U!==void 0&&U.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;q!==null&&q.renderStart(m,U);let $=le.enabled===!0&&le.isPresenting===!0,z=I!==null&&(Q===null||$)&&I.begin(P,Q);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),m.isScene===!0&&m.onBeforeRender(P,m,U,Q),S=ae.get(m,v.length),S.init(U),S.state.textureUnits=ge.getTextureUnits(),v.push(S),it.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?St.setFromArrayCamera(U):Ge.setFromProjectionMatrix(it,i.WebGLCoordinateSystem,U.reversedDepth),wt=this.localClippingEnabled,ft=re.init(this.clippingPlanes,wt),R=_e.get(m,c.length),R.init(),c.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&ya(Ne,U,-1/0,P.sortObjects)}ya(m,U,0,P.sortObjects),R.finish(),q!==null&&q.updateLights(S.state.lightsArray),P.sortObjects===!0&&R.sort(Ce,je),Zt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Zt&&Ie.addToRenderList(R,m),this.info.autoReset===!0&&this.info.reset(),ft===!0&&re.beginShadows();let X=S.state.shadowsArray;if(ve.render(X,m,U),ft===!0&&re.endShadows(),(z&&I.hasRenderPass())===!1){let Ne=R.opaque,xe=R.transmissive;if(S.setupLights(),U.isArrayCamera){let ye=U.cameras;if(xe.length>0)for(let ke=0,$e=ye.length;ke<$e;ke++){let st=ye[ke];Ir(Ne,xe,m,st)}Zt&&Ie.render(m);for(let ke=0,$e=ye.length;ke<$e;ke++){let st=ye[ke];Dr(R,m,st,st.viewport)}}else xe.length>0&&Ir(Ne,xe,m,U),Zt&&Ie.render(m),Dr(R,m,U)}Q!==null&&B===0&&(ge.updateMultisampleRenderTarget(Q),ge.updateRenderTargetMipmap(Q)),z&&I.end(P),m.isScene===!0&&m.onAfterRender(P,m,U),Se.resetDefaultState(),Y=-1,Z=null,v.pop(),v.length>0?(S=v[v.length-1],ge.setTextureUnits(S.state.textureUnits),ft===!0&&re.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,c.pop(),c.length>0?R=c[c.length-1]:R=null,q!==null&&q.renderEnd()};function ya(m,U,$,z){if(m.visible===!1)return;if(m.layers.test(U.layers)){if(m.isGroup)$=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(U);else if(m.isLight)S.pushLight(m),m.castShadow&&S.pushShadow(m);else if(m.isSprite){let Ne=U.isArrayCamera?St:Ge;if(!m.frustumCulled||m.intersectsFrustum(Ne)){z&&lt.setFromMatrixPosition(m.matrixWorld).applyMatrix4(it);let xe=ee.update(m),ye=m.material;ye.visible&&R.push(m,xe,ye,$,lt.z,null,U)}}else if(m.isMesh||m.isLine||m.isPoints){let Ne=U.isArrayCamera?St:Ge;if(!m.frustumCulled||m.intersectsFrustum(Ne)){let xe=ee.update(m),ye=m.material;if(z&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),lt.copy(m.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),lt.copy(xe.boundingSphere.center)),lt.applyMatrix4(m.matrixWorld).applyMatrix4(it)),Array.isArray(ye)){let ke=xe.groups;for(let $e=0,st=ke.length;$e<st;$e++){let Oe=ke[$e],at=ye[Oe.materialIndex];at&&at.visible&&R.push(m,xe,at,$,lt.z,Oe,U)}}else ye.visible&&R.push(m,xe,ye,$,lt.z,null,U)}}}let Ee=m.children;for(let Ne=0,xe=Ee.length;Ne<xe;Ne++)ya(Ee[Ne],U,$,z)}function Dr(m,U,$,z){let{opaque:X,transmissive:Ee,transparent:Ne}=m;S.setupLightsView($),ft===!0&&re.setGlobalState(P.clippingPlanes,$),z&&J.viewport(ie.copy(z)),X.length>0&&Gi(X,U,$),Ee.length>0&&Gi(Ee,U,$),Ne.length>0&&Gi(Ne,U,$),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ir(m,U,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Oe=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Oe?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,De.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let Ee=S.state.transmissionRenderTarget[z.id],Ne=z.viewport||ie;Ee.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let xe=P.getRenderTarget(),ye=P.getActiveCubeFace(),ke=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(k),G=P.getClearAlpha(),G<1&&P.setClearColor(16777215,.5),P.clear(),Zt&&Ie.render($);let $e=P.toneMapping;P.toneMapping=i.NoToneMapping;let st=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ft===!0&&re.setGlobalState(P.clippingPlanes,z),Gi(m,$,z),ge.updateMultisampleRenderTarget(Ee),ge.updateRenderTargetMipmap(Ee),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Lt=U.length;at<Lt;at++){let Tt=U[at],{object:xt,geometry:Xt,material:Fe,group:jt}=Tt;if(Fe.side===i.DoubleSide&&xt.layers.test(z.layers)){let mt=Fe.side;Fe.side=i.BackSide,Fe.needsUpdate=!0,Ur(xt,$,z,Xt,Fe,jt),Fe.side=mt,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(ge.updateMultisampleRenderTarget(Ee),ge.updateRenderTargetMipmap(Ee))}P.setRenderTarget(xe,ye,ke),P.setClearColor(k,G),st!==void 0&&(z.viewport=st),P.toneMapping=$e}function Gi(m,U,$){let z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Ee=m.length;X<Ee;X++){let Ne=m[X],{object:xe,geometry:ye,group:ke}=Ne,$e=Ne.material;$e.allowOverride===!0&&z!==null&&($e=z),xe.layers.test($.layers)&&Ur(xe,U,$,ye,$e,ke)}}function Ur(m,U,$,z,X,Ee){q!==null&&X.isNodeMaterial&&q.setObject(m,X),m.onBeforeRender(P,U,$,z,X,Ee),m.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),X.onBeforeRender(P,U,$,z,m,Ee),X.transparent===!0&&X.side===i.DoubleSide&&X.forceSinglePass===!1?(X.side=i.BackSide,X.needsUpdate=!0,P.renderBufferDirect($,U,z,X,m,Ee),X.side=i.FrontSide,X.needsUpdate=!0,P.renderBufferDirect($,U,z,X,m,Ee),X.side=i.DoubleSide):P.renderBufferDirect($,U,z,X,m,Ee),m.onAfterRender(P,U,$,z,X,Ee)}function Nr(m){let U=0;for(let $ of m)$.texture!==null&&U++;return U}function _i(m,U,$){U.isScene!==!0&&(U=Et);let z=Me.get(m),X=S.state.lights,Ee=S.state.shadowsArray,Ne=X.state.version,xe=ne.getParameters(m,X.state,Ee,U,$,S.state.lightProbeGridArray),ye=ne.getProgramCacheKey(xe),ke=z.programs;z.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let $e=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;z.envMap=x.get(m.envMap||z.environment,$e),z.envMapRotation=z.environment!==null&&m.envMap===null?U.environmentRotation:m.envMapRotation,ke===void 0&&(m.addEventListener("dispose",et),ke=new Map,z.programs=ke,z.programVariants=new Map);let st=ke.get(ye);if(st!==void 0){if(z.currentProgram===st&&z.lightsStateVersion===Ne)return Or(m,xe),st}else xe.uniforms=ne.getUniforms(m),q!==null&&m.isNodeMaterial&&q.build(m,$,xe),m.onBeforeCompile(xe,P),st=ne.acquireProgram(xe,ye),ke.set(ye,st),z.uniforms=xe.uniforms;let Oe=z.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Oe.clippingPlanes=re.uniform),Or(m,xe),z.needsLights=Ks(m),z.lightsStateVersion=Ne,z.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),z.numLightProbeGrids=Nr(S.state.lightProbeGridArray),z.currentProgram=st,z.uniformsList=null,st}function qs(m,U,$,z,X){let Ee=Me.get(m),Ne=Ee.currentProgram.id+","+z+","+X,xe=Ee.programVariants.get(Ne);return xe===void 0?(xe=_i(m,U,$),Ee.programVariants.set(Ne,xe)):(Ee.currentProgram=xe,Ee.uniformsList=null,Ee.outputColorSpace=z,Ee.toneMapping=X),xe}function Fr(m){if(m.uniformsList===null){let U=m.currentProgram.getUniforms();m.uniformsList=ni.seqWithValue(U.seq,m.uniforms)}return m.uniformsList}function Or(m,U){let $=Me.get(m);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Ys(m,U,$,z,X){U.isScene!==!0&&(U=Et),ge.resetTextureUnits();let Ee=U.fog,Ne=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,xe=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:i.ColorManagement.workingColorSpace,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ke=x.get(z.envMap||Ne,ye),$e=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,st=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Oe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color,Tt=i.NoToneMapping;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=P.toneMapping);let xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Xt=xt!==void 0?xt.length:0,Fe=Me.get(z),jt=S.state.lights;if(ft===!0&&(wt===!0||m!==Z)){let bt=m===Z&&z.id===Y;re.setState(z,m,bt)}let mt=!1,$n=!1;z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==jt.state.version||X.isBatchedMesh&&Fe.batching===!1||!X.isBatchedMesh&&Fe.batching===!0||X.isBatchedMesh&&Fe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Fe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Fe.instancing===!1||!X.isInstancedMesh&&Fe.instancing===!0||X.isSkinnedMesh&&Fe.skinning===!1||!X.isSkinnedMesh&&Fe.skinning===!0||X.isInstancedMesh&&Fe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Fe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Fe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Fe.instancingMorph===!1&&X.morphTexture!==null||Fe.envMap!==ke||z.fog===!0&&Fe.fog!==Ee||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==re.numPlanes||Fe.numIntersection!==re.numIntersection)||Fe.vertexAlphas!==$e||Fe.vertexTangents!==st||Fe.morphTargets!==Oe||Fe.morphNormals!==at||Fe.morphColors!==Lt||Fe.morphTargetsCount!==Xt||Fe.numLightProbeGrids!==Nr(S.state.lightProbeGridArray)?mt=!0:(Fe.outputColorSpace!==xe||Fe.toneMapping!==Tt)&&($n=!0):(mt=!0,Fe.__version=z.version);let qt=Fe.currentProgram;(mt===!0||$n===!0)&&(qt=$n===!0?qs(z,U,X,xe,Tt):_i(z,U,X),q&&z.isNodeMaterial&&q.onUpdateProgram(z,qt,Fe));let Vi=!1,Vn=!1,Kn=!1,dt=qt.getUniforms(),zt=Fe.uniforms;if(J.useProgram(qt.program)&&(Vi=!0,Vn=!0,Kn=!0),z.id!==Y&&(Y=z.id,Vn=!0),Vi||Z!==m){J.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",m.projectionMatrix),dt.setValue(H,"viewMatrix",m.matrixWorldInverse);let Ot=dt.map.cameraPosition;Ot!==void 0&&Ot.setValue(H,ht.setFromMatrixPosition(m.matrixWorld)),De.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(H,"isOrthographic",m.isOrthographicCamera===!0),Z!==m&&(Z=m,Vn=!0,Kn=!0)}if(Fe.needsLights&&(jt.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",jt.state.sunShadowMap,ge),jt.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",jt.state.directionalShadowMap,ge),jt.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",jt.state.spotShadowMap,ge),jt.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",jt.state.pointShadowMap,ge)),X.isSkinnedMesh){dt.setOptional(H,X,"bindMatrix"),dt.setOptional(H,X,"bindMatrixInverse");let bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),dt.setValue(H,"boneTexture",bt.boneTexture,ge))}X.isBatchedMesh&&(dt.setOptional(H,X,"batchingTexture"),dt.setValue(H,"batchingTexture",X._matricesTexture,ge),dt.setOptional(H,X,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",X._indirectTexture,ge),dt.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",X._colorsTexture,ge));let mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&D.update(X,$,qt),(Vn||Fe.receiveShadow!==X.receiveShadow)&&(Fe.receiveShadow=X.receiveShadow,dt.setValue(H,"receiveShadow",X.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(zt.envMapIntensity.value=U.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Wu()),Vn){if(dt.setValue(H,"toneMappingExposure",P.toneMappingExposure),Fe.needsLights&&$s(zt,Kn),Ee&&z.fog===!0&&pe.refreshFogUniforms(zt,Ee),pe.refreshMaterialUniforms(zt,z,oe,fe,S.state.transmissionRenderTarget[m.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let bt=C,Ot=0;for(let Rn of S.state.lightProbeGridArray)Rn.texture!==null&&(bt.textures[Ot]=Rn.texture,bt.min[Ot]=Rn.boundingBox.min,bt.max[Ot]=Rn.boundingBox.max,bt.resolution[Ot]=Rn.resolution,bt.intensity[Ot]=Rn.intensity,Ot++);for(let Rn in bt)bt[Rn].length=Ot;zt.probesSH.value=bt.textures,zt.probesMin.value=bt.min,zt.probesMax.value=bt.max,zt.probesResolution.value=bt.resolution,zt.probesIntensity.value=bt.intensity}ni.upload(H,Fr(Fe),zt,ge)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ni.upload(H,Fr(Fe),zt,ge),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(H,"center",X.center),dt.setValue(H,"modelViewMatrix",X.modelViewMatrix),dt.setValue(H,"normalMatrix",X.normalMatrix),dt.setValue(H,"modelMatrix",X.matrixWorld),z.uniformsGroups!==void 0){let bt=z.uniformsGroups;for(let Ot=0,Rn=bt.length;Ot<Rn;Ot++){let Br=bt[Ot];be.update(Br,qt),be.bind(Br,qt)}}return qt}function $s(m,U){m.ambientLightColor.needsUpdate=U,m.sunLights.needsUpdate=U,m.sunLightShadows.needsUpdate=U,m.directionalLights.needsUpdate=U,m.directionalLightShadows.needsUpdate=U,m.pointLights.needsUpdate=U,m.pointLightShadows.needsUpdate=U,m.spotLights.needsUpdate=U,m.spotLightShadows.needsUpdate=U,m.rectAreaLights.needsUpdate=U,m.hemisphereLights.needsUpdate=U}function Ks(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(m,U,$){let z=Me.get(m);z.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Me.get(m.texture).__webglTexture=U,Me.get(m.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,U){let $=Me.get(m);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(m,U=0,$=0){Q=m,j=U,B=$;let z=null,X=!1,Ee=!1;if(m){let xe=Me.get(m);if(xe.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(H.FRAMEBUFFER,xe.__webglFramebuffer),ie.copy(m.viewport),ue.copy(m.scissor),qe=m.scissorTest,J.viewport(ie),J.scissor(ue),J.setScissorTest(qe),Y=-1;return}else if(xe.__webglFramebuffer===void 0)ge.setupRenderTarget(m);else if(xe.__hasExternalTextures)ge.rebindTextures(m,Me.get(m.texture).__webglTexture,Me.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let $e=m.depthTexture;if(xe.__boundDepthTexture!==$e){if($e!==null&&Me.has($e)&&(m.width!==$e.image.width||m.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(m)}}let ye=m.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(Ee=!0);let ke=Me.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?z=ke[U][$]:z=ke[U],X=!0):m.samples>0&&ge.useMultisampledRTT(m)===!1?z=Me.get(m).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[$]:z=ke,ie.copy(m.viewport),ue.copy(m.scissor),qe=m.scissorTest}else ie.copy(Re).multiplyScalar(oe).round(),ue.copy(ce).multiplyScalar(oe).round(),qe=We;if($!==0&&(z=O),J.bindFramebuffer(H.FRAMEBUFFER,z)&&J.drawBuffers(m,z),J.viewport(ie),J.scissor(ue),J.setScissorTest(qe),X){let xe=Me.get(m.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,$)}else if(Ee){let xe=U;for(let ye=0;ye<m.textures.length;ye++){let ke=Me.get(m.textures[ye]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ye,ke.__webglTexture,$,xe)}}else if(m!==null&&$!==0){let xe=Me.get(m.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xe.__webglTexture,$)}Y=-1};function Hr(m){let U=Me.get(m);return(U.__readFormat!==m.format||U.__readType!==m.type)&&(U.__readFormat=m.format,U.__readType=m.type,U.__formatReadable=De.textureFormatReadable(m.format),U.__typeReadable=De.textureTypeReadable(m.type)),U}this.readRenderTargetPixels=function(m,U,$,z,X,Ee,Ne,xe=0){if(!(m&&m.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Me.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ne!==void 0&&(ye=ye[Ne]),Array.isArray(ye)&&(ye=ye[0]),ye){let ke=J.getBoundFramebuffer(H.READ_FRAMEBUFFER);J.bindFramebuffer(H.READ_FRAMEBUFFER,ye);try{let $e=m.textures[xe],st=$e.format,Oe=$e.type;m.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xe);let at=Hr($e);if(at.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=m.width-z&&$>=0&&$<=m.height-X&&H.readPixels(U,$,z,X,de.convert(st),de.convert(Oe),Ee)}finally{J.bindFramebuffer(H.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(m,U,$,z,X,Ee,Ne,xe=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Me.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ne!==void 0&&(ye=ye[Ne]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=m.width-z&&$>=0&&$<=m.height-X){let ke=J.getBoundFramebuffer(H.READ_FRAMEBUFFER);J.bindFramebuffer(H.READ_FRAMEBUFFER,ye);let $e=m.textures[xe],st=$e.format,Oe=$e.type;m.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xe);let at=Hr($e);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.bufferData(H.PIXEL_PACK_BUFFER,Ee.byteLength,H.STREAM_READ),H.readPixels(U,$,z,X,de.convert(st),de.convert(Oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(H.READ_FRAMEBUFFER,ke);let Tt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await(0,i.probeAsync)(H,Tt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ee),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Lt),H.deleteSync(Tt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,U=null,$=0){let z=Math.pow(2,-$),X=Math.floor(m.image.width*z),Ee=Math.floor(m.image.height*z),Ne=U!==null?U.x:0,xe=U!==null?U.y:0;ge.setTexture2D(m,0),J.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Ne,xe,X,Ee),J.unbindTexture()},this.copyTextureToTexture=function(m,U,$=null,z=null,X=0,Ee=0){let Ne,xe,ye,ke,$e,st,Oe,at,Lt,Tt=m.isCompressedTexture?m.mipmaps[Ee]:m.image;if($!==null)Ne=$.max.x-$.min.x,xe=$.max.y-$.min.y,ye=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,$e=$.min.y,st=$.isBox3?$.min.z:0;else{let dt=Math.pow(2,-X);Ne=Math.floor(m.width*dt),xe=Math.floor(m.height*dt),m.isDataArrayTexture?ye=Tt.depth:m.isData3DTexture?ye=Math.floor(Tt.depth*dt):ye=1,ke=0,$e=0,st=0}z!==null?(Oe=z.x,at=z.y,Lt=z.z):(Oe=0,at=0,Lt=0);let xt=de.convert(U.format),Xt=de.convert(U.type),Fe;U.isData3DTexture?(ge.setTexture3D(U,0),Fe=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ge.setTexture2DArray(U,0),Fe=H.TEXTURE_2D_ARRAY):(ge.setTexture2D(U,0),Fe=H.TEXTURE_2D),J.activeTexture(H.TEXTURE0),J.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),J.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),J.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let jt=J.getParameter(H.UNPACK_ROW_LENGTH),mt=J.getParameter(H.UNPACK_IMAGE_HEIGHT),$n=J.getParameter(H.UNPACK_SKIP_PIXELS),qt=J.getParameter(H.UNPACK_SKIP_ROWS),Vi=J.getParameter(H.UNPACK_SKIP_IMAGES);J.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),J.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),J.pixelStorei(H.UNPACK_SKIP_PIXELS,ke),J.pixelStorei(H.UNPACK_SKIP_ROWS,$e),J.pixelStorei(H.UNPACK_SKIP_IMAGES,st);let Vn=m.isDataArrayTexture||m.isData3DTexture,Kn=U.isDataArrayTexture||U.isData3DTexture;if(m.isDepthTexture){let dt=Me.get(m),zt=Me.get(U),mn=Me.get(dt.__renderTarget),bt=Me.get(zt.__renderTarget);J.bindFramebuffer(H.READ_FRAMEBUFFER,mn.__webglFramebuffer),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ot=0;Ot<ye;Ot++)Vn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.get(m).__webglTexture,X,st+Ot),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,Ee,Lt+Ot)),H.blitFramebuffer(ke,$e,ke+Ne,$e+xe,Oe,at,Oe+Ne,at+xe,H.DEPTH_BUFFER_BIT,H.NEAREST);J.bindFramebuffer(H.READ_FRAMEBUFFER,null),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||m.isRenderTargetTexture||Me.has(m)){let dt=Me.get(m),zt=Me.get(U);J.bindFramebuffer(H.READ_FRAMEBUFFER,W),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<ye;mn++)Vn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,X,st+mn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,X),Kn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.__webglTexture,Ee,Lt+mn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,zt.__webglTexture,Ee),X!==0?H.blitFramebuffer(ke,$e,ke+Ne,$e+xe,Oe,at,Oe+Ne,at+xe,H.COLOR_BUFFER_BIT,H.NEAREST):Kn?H.copyTexSubImage3D(Fe,Ee,Oe,at,Lt+mn,ke,$e,Ne,xe):H.copyTexSubImage2D(Fe,Ee,Oe,at,ke,$e,Ne,xe);J.bindFramebuffer(H.READ_FRAMEBUFFER,null),J.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Kn?m.isDataTexture||m.isData3DTexture?H.texSubImage3D(Fe,Ee,Oe,at,Lt,Ne,xe,ye,xt,Xt,Tt.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(Fe,Ee,Oe,at,Lt,Tt.width,Tt.height,ye,xt,Tt.data):H.texSubImage3D(Fe,Ee,Oe,at,Lt,Ne,xe,ye,xt,Xt,Tt):m.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ee,Oe,at,Ne,xe,xt,Xt,Tt.data):m.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ee,Oe,at,Tt.width,Tt.height,xt,Tt.data):H.texSubImage2D(H.TEXTURE_2D,Ee,Oe,at,Ne,xe,xt,Xt,Tt);J.pixelStorei(H.UNPACK_ROW_LENGTH,jt),J.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mt),J.pixelStorei(H.UNPACK_SKIP_PIXELS,$n),J.pixelStorei(H.UNPACK_SKIP_ROWS,qt),J.pixelStorei(H.UNPACK_SKIP_IMAGES,Vi),Ee===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(Fe),J.unbindTexture()},this.initRenderTarget=function(m){Me.get(m).__webglFramebuffer===void 0&&ge.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?ge.setTextureCube(m,0):m.isData3DTexture?ge.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?ge.setTexture2DArray(m,0):ge.setTexture2D(m,0),J.unbindTexture()},this.resetState=function(){j=0,B=0,Q=null,J.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function on(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},f=e[0].morphTargetsRelative,p=new i.BufferGeometry;p.morphTargetsRelative=f;let _=0;for(let M=0;M<e.length;++M){let b=e[M],g=0,A=0;if(t!==(b.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let T in b.attributes){if(!a.has(T))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have compatible attributes; make sure "'+T+'" attribute exists among all geometries, or in none of them.'),null;o[T]===void 0&&(o[T]=[]),o[T].push(b.attributes[T]),g++}if(g!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of attributes."),null;if(f!==b.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let T in b.morphAttributes){if(!r.has(T))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+".  .morphAttributes must be consistent throughout all geometries."),null;if(b.morphAttributes[T].length!==e[0].morphAttributes[T].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have the same number of morph targets for the "'+T+'" morph attribute.'),null;s[T]===void 0&&(s[T]=[]),s[T].push(b.morphAttributes[T]),A++}if(A!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of morph attributes."),null;if(n){let T;if(t)T=b.index.count;else if(b.attributes.position!==void 0)T=b.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". The geometry must have either an index or a position attribute"),null;p.addGroup(_,T,M),_+=T}}if(t){let M=0,b=[];for(let g=0;g<e.length;++g){let A=e[g].index;for(let T=0;T<A.count;++T)b.push(A.getX(T)+M);M+=e[g].attributes.position.count}p.setIndex(b)}for(let M in o){let b=Mo(o[M]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" attribute."),null;p.setAttribute(M,b)}for(let M in s){let b=s[M][0].length;if(b!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[M]=[];for(let g=0;g<b;++g){let A=[];for(let L=0;L<s[M].length;++L)A.push(s[M][L][g]);let T=Mo(A);if(!T)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" morphAttribute."),null;p.morphAttributes[M].push(T)}}}return p}function Mo(e){let n,t,a,r=-1,o=0;for(let _=0;_<e.length;++_){let M=e[_];if(n===void 0&&(n=M.array.constructor),n!==M.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=M.itemSize),t!==M.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=M.normalized),a!==M.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let b=M.isInterleavedBufferAttribute?i.FloatType:M.gpuType;if(r===-1&&(r=b),r!==b)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=M.count*t}let s=new n(o),f=new i.BufferAttribute(s,t,a),p=0;for(let _=0;_<e.length;++_){let M=e[_];if(M.isInterleavedBufferAttribute){let b=p/t;for(let g=0,A=M.count;g<A;g++)for(let T=0;T<t;T++){let L=M.getComponent(g,T);f.setComponent(g+b,T,L)}}else s.set(M.array,p);p+=M.count*t}return r!==void 0&&(f.gpuType=r),f}var Xu=new Float64Array(1),Op=new Int32Array(Xu.buffer);function So(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let R=0;R<o;R++)s[3*R+0]=r.getX(R),s[3*R+1]=r.getY(R),s[3*R+2]=r.getZ(R)}let f=Math.cos(n),p=(1+1e-10)/t,_=o/3,M=new Float64Array(_*3);for(let R=0;R<_;R++){let S=9*R,c=s[S+0],v=s[S+1],I=s[S+2],P=s[S+3],N=s[S+4],q=s[S+5],O=s[S+6],W=s[S+7],V=s[S+8],j=O-P,B=W-N,Q=V-q,Y=c-P,Z=v-N,ie=I-q,ue=B*ie-Q*Z,qe=Q*Y-j*ie,k=j*Z-B*Y,G=1/(Math.sqrt(ue*ue+qe*qe+k*k)||1);M[3*R+0]=ue*G,M[3*R+1]=qe*G,M[3*R+2]=k*G}let b=new Int32Array(o),g=new Float64Array(o*3),A=1;for(;A<o*2;)A<<=1;let T=A-1,L=new Int32Array(A),u=0;for(let R=0;R<o;R++){let S=3*R,c=Math.trunc(s[S+0]*p),v=Math.trunc(s[S+1]*p),I=Math.trunc(s[S+2]*p),P=(Math.imul(c,73856093)^Math.imul(v,19349663)^Math.imul(I,83492791))&T;for(;;){let N=L[P];if(N===0){let O=3*u;g[O+0]=c,g[O+1]=v,g[O+2]=I,L[P]=u+1,b[R]=u++;break}let q=3*(N-1);if(g[q+0]===c&&g[q+1]===v&&g[q+2]===I){b[R]=N-1;break}P=P+1&T}}let d=new Int32Array(u+1);for(let R=0;R<o;R++)d[b[R]+1]++;for(let R=0;R<u;R++)d[R+1]+=d[R];let E=new Int32Array(o),y=d.slice(0,u);for(let R=0;R<_;R++){let S=3*R;E[y[b[S+0]]++]=R,E[y[b[S+1]]++]=R,E[y[b[S+2]]++]=R}let C=new Float32Array(o*3);for(let R=0;R<_;R++){let S=3*R,c=M[S+0],v=M[S+1],I=M[S+2];for(let P=0;P<3;P++){let N=S+P,q=b[N],O=0,W=0,V=0;for(let B=d[q],Q=d[q+1];B<Q;B++){let Y=3*E[B],Z=M[Y+0],ie=M[Y+1],ue=M[Y+2];c*Z+v*ie+I*ue>f&&(O+=Z,W+=ie,V+=ue)}let j=1/(Math.sqrt(O*O+W*W+V*V)||1);C[3*N+0]=O*j,C[3*N+1]=W*j,C[3*N+2]=V*j}}return a.setAttribute("normal",new i.BufferAttribute(C,3,!1)),a}var Gt=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,To=!1;var tn={firstFrame(){Gt?.game.firstFrameReady()},ready(){Gt?.game.gameReady()},audioOn:()=>Gt?Gt.system.isAudioEnabled():!0,onAudio(e){Gt?.system.onAudioEnabledChange(e)},onPause(e){Gt?.system.onPause(e)},onResume(e){Gt?.system.onResume(e)},score(e){try{Gt?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Gt?.ads||!1,async breakAd(){Gt&&await Gt.ads?.requestInterstitialAd()},async rewardAd(e){return Gt?await Gt.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Gt){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Gt.game.loadData();return To=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Gt.health?.logWarning(),{}}},save(e){if(Gt)To&&Gt.game.saveData(JSON.stringify(e)).catch(()=>Gt.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var Ro=[{name:"Car crusher",thump:[128,46,.07,.5],folds:34,over:.34,early:1.6,band:[260,1500],dec:[.004,.018],q:1.3,wave:0,top:3600},{name:"Tin can",thump:[170,78,.035,.25],folds:64,over:.3,early:1.2,band:[650,2100],dec:[.0018,.007],q:1.1,wave:0,top:4200},{name:"Gravel",thump:[120,55,.045,.3],folds:150,over:.34,early:1,band:[380,1700],dec:[.0014,.006],q:.8,wave:3,top:3200}];function bo(e,n,t,a=0,r=0,o=Math.random){let s=e.length,f=1-r*.3,p=t.over*(1+r*.8),_=Math.round(t.folds*(1+r*.8));for(let R=0;R<_;R++){let S=R?o()**t.early:0;if(t.wave){let V=S*t.wave;S=(Math.floor(V)+(V%1)**1.7)/t.wave}let c=S*p,v=Math.floor(c*n),I=(t.dec[0]+o()**2*(t.dec[1]-t.dec[0]))*(1+r*.6),P=Math.min(s-v,Math.floor(I*6*n)),N=2*Math.sin(Math.PI*Math.min(.16,t.band[0]*(t.band[1]/t.band[0])**o()*f*(1+a*.03)/n)),q=(R?.25+1.5*o()**3:1.6)*(1-.72*S),O=0,W=0;for(let V=0;V<P;V++){let j=(o()*2-1)*Math.exp(-V/(I*n))*Math.min(1,V/12);O+=N*W,W+=N*(j-O-W/t.q),e[v+V]+=(W*1.1+O*.5)*q}}let M=1-Math.exp(-2*Math.PI*t.top*(1-r*.25)/n),b=0,g=0;for(let R=0;R<s;R++)b+=(e[R]-b)*M,g+=(b-g)*M,e[R]=g;let A=0,T=Math.floor(n*Math.min(.3,p));for(let R=0;R<T;R++)A+=e[R]*e[R];let L=.2/Math.sqrt(A/T||1),[u,d,E,y]=t.thump,C=0;for(let R=0;R<s;R++){let S=R/n,c=Math.exp(-S/(E*(1+r*.7)));C+=2*Math.PI*(d+(u-d)*Math.exp(-S*28))*f/n,e[R]=Math.tanh((e[R]*L+Math.sin(C)*c*y*Math.min(1,R/40))*1.25)*Math.min(1,(s-R)/400)}return e}var Jn=Jt(wo(),1),Ke,In,yo,Va,Co,Lo,oi,Ki,ka,fn=[],Po=[],Do=[],gn=[],za=[],Io=0,Wa=0,wn=null,Qi=!0,Qa=!1,Xa=0,Zi=0,Uo=0,qa=0,qu={home:[.9,0,0],run:[1,1,1],end:[.75,1,0],tease:[.4,0,0],done:[.9,.35,0]},Ka=.6,jn,kn=-1,si=-1,Mi=-1,Si=null,li=null,ci=[],Za="",No=!0,Fo=()=>{let e=Ke?.currentTime;for(let[n,t]of ci)t.gain.cancelScheduledValues(e),t.gain.setTargetAtTime(0,e,.25),n.stop(e+1.5);ci=[],Za=""},Yu=()=>{let e=Ke.currentTime+.06;ci=["bed","beat","lead"].map(n=>{let t=Ke.createBuffer(1,li.length,Jn.RATE),a=Ke.createBufferSource(),r=Ke.createGain();return t.copyToChannel(li[n],0),a.buffer=t,a.loop=!0,r.gain.value=0,a.connect(r).connect(jn),a.start(e),[a,r]}),li=null},Ya=(e,n)=>{if(!ci.length)return;let t=Ke.currentTime;jn.gain.cancelScheduledValues(t),jn.gain.setTargetAtTime(Ka*e,t,.012),jn.gain.setTargetAtTime(Ka,t+n,.16)},$a=()=>{Ke&&(In.gain.setTargetAtTime(Qi?.85:0,Ke.currentTime,.02),Qa||!Qi?Ke.suspend():Ke.resume())},_t=()=>Ke&&Qi&&!Qa,ot=Math.random,Ti=32e3;function Ri(e,n){let t=Math.floor(Ti*e),a=new Float32Array(t);n(a,t,Ti);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var Qn=e=>{let n=Ke.createBuffer(1,e.length,Ti);return n.copyToChannel(e,0),n},Oo=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(r*5*n)),p=a*2*Math.PI/n;for(let _=0;_<f;_++)e[s+_]+=Math.sin(_*p)*Math.exp(-_/(r*n))*o},Ho=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(a*5*n)),p=0;for(let _=0;_<f;_++)p+=(ot()*2-1-p)*o,e[s+_]+=p*Math.exp(-_/(a*n))*r},Bo=(e,n=0)=>Ri(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let f=0;f<r*(.22+n*.2);f++){let p=f/r;o+=2*Math.PI*(46+90*Math.exp(-p*28))*s/r,t[f]+=Math.sin(o)*Math.exp(-p*(15-n*7))*(1.1+n*.4)}Ho(t,r,0,.05,1.5,.35);for(let f=0;f<26+n*26;f++){let p=(.34+n*.4)*ot()**1.5;Ho(t,r,p,.004+ot()*(.016+n*.014),(.9-p*(1.8-n))*(.4+ot()),.2+ot()*.6),f%3===0&&Oo(t,r,p,(240+ot()*900+e*60)*s,.02+ot()*.05,.2)}for(let f of[173,291,437,688])Oo(t,r,.01,f*s*(.9+ot()*.25),.07+n*.08,.16)}),$u=e=>Ri(.6,(n,t,a)=>{let r=0,o=0;for(let s=0;s<t;s++){let f=s/a,p=.04+.35*Math.exp(-f*16);r+=(ot()*2-1-r)*p,o+=2*Math.PI*(70+330*Math.exp(-f*26))/a,n[s]=r*Math.exp(-f*9)*2.4+Math.sin(o)*Math.exp(-f*17)}for(let s=0;s<9+e*3;s++){let f=Math.floor((.05+ot()*.38)*a),p=240+ot()*420,_=Math.floor((.03+ot()*.05)*a),M=0;for(let b=0;b<_&&f+b<t;b++){let g=b/_;M+=2*Math.PI*p*(1+g*1.4)/a,n[f+b]+=Math.sin(M)*Math.sin(g*Math.PI)*.42*(1-s*.04)}}}),Ku=()=>Ri(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let f=s/t,p=ot()*2-1;a+=(p-a)*(.03+.4*Math.exp(-f*9)),r+=(p-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-f*10))/t,e[s]=a*Math.exp(-f*4.2)*1.5+r*Math.exp(-f*2)*5+Math.sin(o)*Math.exp(-f*5)}}),Zu=()=>Ri(2,(e,n,t)=>{let a=(o,s,f,p)=>{let _=Math.floor(o*n),M=Math.floor(f*5*t),b=s*2*Math.PI/t;for(let g=0;g<M;g++)e[(_+g)%n]+=Math.sin(g*b)*Math.exp(-g/(f*t))*p},r=(o,s,f,p)=>{let _=Math.floor(o*n),M=Math.floor(s*5*t),b=0;for(let g=0;g<M;g++)b+=(ot()*2-1-b)*p,e[(_+g)%n]+=b*Math.min(1,g/60)*Math.exp(-g/(s*t))*f};for(let[o,s]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let f=0;f<n;f++){let p=f/n*2*Math.PI;e[f]+=Math.sin(p*o*2)*s*(.7+.3*Math.sin(p*6+o))}for(let o=0;o<150;o++)r((o+ot())/150,.02+ot()*.03,.9+ot()*.8,.05+ot()*.05);for(let o=0;o<12;o++){let s=(o+ot()*.12)/12,f=o%3?.55:1;a(s,58,.07,1.1*f);for(let p of[186,262,411,596])a(s,p*(.96+ot()*.08),.035+ot()*.03,.42*f);r(s,.012,1.6*f,.3)}for(let o=0;o<46;o++)a(ot(),300+ot()*620,.012+ot()*.03,.09)}),Qu=e=>[112,171,268,391].forEach((n,t)=>At(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function Pt(e,n,t=1,a,r=0){if(Xa>14)return;let o=Ke.createBufferSource(),s=Ke.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let f=Ke.createBiquadFilter();f.type="lowpass",f.frequency.value=a,o.connect(f).connect(s)}else o.connect(s);s.connect(In),Xa++,o.onended=()=>Xa--,o.start(r)}function At(e,n,t,a,r="triangle",o){let s=Ke.createOscillator(),f=Ke.createGain(),p=Ke.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,p),o&&s.frequency.exponentialRampToValueAtTime(o,p+t),f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(a,p+.006),f.gain.exponentialRampToValueAtTime(1e-4,p+t),s.connect(f).connect(In),s.start(p),s.stop(p+t+.02)}var Ue={prepare(){wn??(wn={noise:Ri(2,e=>{for(let n=0;n<e.length;n++)e[n]=ot()*2-1}),crunch:[0,1,2,3,4].map(e=>Bo(e)),heavy:[0,1].map(e=>Bo(e,1)),crisps:[0,1,2].flatMap(e=>Ro.map(n=>bo(new Float32Array(Math.floor(Ti*(n.over+.22))),Ti,n,e,0))),bangs:[Ku()],steel:Zu(),splats:[0,1,2].map($u)})},setEnabled(e){Qi=e,$a()},setPaused(e){Qa=e,$a()},unlock(){if(Ke){Ke.state!=="running"&&_t()&&Ke.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Ke=new e,In=Ke.createGain(),In.gain.value=0;let n=Ke.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,In.connect(n).connect(Ke.destination),jn=Ke.createGain(),jn.gain.value=Ka,jn.connect(Ke.destination),Ue.prepare(),yo=Qn(wn.noise),fn=wn.crunch.map(Qn),Po=wn.heavy.map(Qn),Do=wn.crisps.map(Qn),gn=wn.bangs.map(Qn),Va=Qn(wn.steel),za=wn.splats.map(Qn),wn={};let t=(a,r,o)=>{let s=Ke.createBufferSource(),f=Ke.createBiquadFilter(),p=Ke.createGain();return s.buffer=yo,s.loop=!0,f.type=a,f.frequency.value=r,f.Q.value=o,p.gain.value=0,s.connect(f).connect(p).connect(In),s.start(0,ot()),[f,p]};[Co,Lo]=t("lowpass",120,1.4),oi=Ke.createBufferSource(),Ki=Ke.createGain(),oi.buffer=Va,oi.loop=!0,Ki.gain.value=0,oi.connect(Ki).connect(In),oi.start(0),ka=t("bandpass",2300,1.2)[1],$a()},music(e,n,t,a=e){if(t!==No&&(No=t,t||(Ke&&Fo(),kn=si=Mi=-1,Si=li=null)),!t)return;let r=e%Jn.SONGS.length,o=kn===r?a%Jn.SONGS.length:r;if(kn>=0&&kn!==r&&(Fo(),kn=-1),o!==kn&&o!==si&&o!==Mi&&(Mi=o,si=-1,li=null,Si=(0,Jn.renderSong)(o)),Si){let s=performance.now(),f=n==="home"||n==="done"?3:1.5,p;do p=Si.next();while(!p.done&&performance.now()-s<f);p.done&&(li=p.value,si=Mi,Mi=-1,Si=null)}if(si===r&&kn!==r&&_t()&&Ke.state==="running"&&(Yu(),kn=r,si=-1),ci.length&&n!==Za){Za=n;let s=Ke.currentTime;ci.forEach(([,f],p)=>f.gain.setTargetAtTime(qu[n][p],s,n==="run"?.12:.35))}},roll(e,n,t,a,r,o){if(!_t())return;let s=Ke.currentTime;Co.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),s,.05),oi.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),s,.08),Lo.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),Ki.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,s,.05),ka.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!_t())return;let a=Ke.currentTime,r=Math.max(a,Zi+.03),o=t>.5?Po:fn;r>a+.1||(Zi=r,Ya(t>.5?.4:.6,t>.5?.35:.16),qa=(qa+1+Math.floor(ot()*(o.length-1)))%o.length,Pt(o[qa],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+ot()*.12)*(1+Math.min(n,24)*.008),0,r),ka.gain.setTargetAtTime(.12,a,.01))},slam(e){_t()&&Ke.currentTime>Uo+.12&&(Uo=Ke.currentTime,Pt(gn[0],.5*e,1.5,380),Pt(fn[0],.35*e,.7,1800))},boost(e=1){if(!_t())return;let n=Ke.currentTime,t=Ke.createBufferSource(),a=Ke.createBiquadFilter(),r=Ke.createGain();t.buffer=Va,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),a.type="lowpass",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(a).connect(r).connect(In),t.start(n),t.stop(n+4.4),Pt(gn[0],.45+.4*e,.8,600),Qu(e),At(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(_t()){At(130,0,1.5,.1,"sawtooth",520),At(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)At(78,n,.16,.4,"sine",46)}},short(){_t()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>At(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){_t()&&[180,271,433,690].forEach(e=>At(e,0,.9,.09,"triangle",e*.98))},coin(e){if(_t()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);At(n,0,.07,.04,"square"),At(n*1.5,.05,.18,.04,"square")}},pad(){_t()&&(At(140,0,.5,.12,"sawtooth",620),Pt(gn[0],.3,1.9))},crisp(){if(!_t())return;let e=Ke.currentTime,n=Math.max(e,Zi+.03);n>e+.1||(Zi=n,Ya(.7,.14),Wa=(Wa+1+Math.floor(ot()*2)+3*Math.floor(ot()*3))%9,Pt(Do[Wa],.8,.94+ot()*.14,0,n))},splat(){if(!_t())return;let e=Ke.currentTime,n=Math.max(e,Io+.045);n>e+.16||(Io=n,Pt(za[Math.floor(ot()*za.length)],.85,.85+ot()*.35,0,n),Pt(fn[0],.22,1.7,1600,n))},slip(){_t()&&At(980,0,.75,.07,"sine",210)},magnet(){_t()&&(At(62,0,1.1,.16,"sawtooth",96),At(124,0,1.1,.06,"square",190))},siren(){if(_t())for(let e=0;e<4;e++)At(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){_t()&&(Pt(gn[0],.7,1.35),Pt(fn[1],.5,.5,1100))},blast(e){_t()&&(Pt(gn[0],.75,.8,700),At(70,0,.5,.35,"sine",32),e>2&&Pt(fn[2],.5,1.1,0,Ke.currentTime+.06))},clip(){_t()&&Pt(fn[Math.floor(ot()*fn.length)],.6,1.35+ot()*.2)},bang(e=1){_t()&&(Ya(.35,.5),Pt(gn[0],.95*e,.9+ot()*.25))},land(e){_t()&&Pt(gn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){_t()&&([98,147,233,371].forEach(e=>At(e,0,.7,.14,"triangle",e*.94)),Pt(fn[0],.7,.7))},wall(){_t()&&(Pt(gn[0],.6,1.7),Pt(fn[0],.5,.62,1500))},gold(){_t()&&[0,4,7,12,16].forEach((e,n)=>At(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(_t()){let n=262*2**(e/12);At(n,0,.35,.16),At(n*1.5,0,.35,.09)}},tap(){_t()&&At(560,0,.06,.07,"sine")},buy(){_t()&&([0,7,12].forEach((e,n)=>At(330*2**(e/12),n*.05,.3,.12)),Pt(fn[0],.25,1.8))},no(){_t()&&At(190,0,.16,.1,"triangle",140)},jackpot(){if(!_t())return;let e=Ke.currentTime;Pt(gn[0],1,.75),Pt(fn[0],.8,.5,1600),Pt(gn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>At(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)At(1300+ot()*1500,.4+n*.075,.09,.03,"square")},win(e){_t()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>At(392*2**(n/12),.1+t*.09,.5,.13))}};function Go(e,n){let t={x:0,y:0,held:!1},a={},r=null,o=0,s=0,f=0,p=0,_=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",g=>{if(r===null){r=g.pointerId,o=f=g.clientX,s=p=g.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",g=>{if(g.pointerId!==r)return;f=g.clientX,p=g.clientY;let A=_(),T=L=>Math.max(-A,Math.min(A,L));o=f-T(f-o),s=p-T(p-s)});let M=g=>{g.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",M),addEventListener("pointercancel",M);let b={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",g=>{let A=b[g.key];A&&(a[A]=1,g.repeat||n())}),addEventListener("keyup",g=>{let A=b[g.key];A&&(a[A]=0)}),addEventListener("blur",()=>{for(let g in a)a[g]=0;r=null,t.held=!1}),t.read=()=>{let g=_(),A=L=>Math.max(-1,Math.min(1,L)),T=L=>Math.abs(L)<.06?0:L;return t.x=A((a.r?1:0)-(a.l?1:0)+(r!==null?T((f-o)/g):0)),t.y=A((a.u?1:0)-(a.d?1:0)+(r!==null?T((s-p)/g):0)),t},t}var ja=e=>document.getElementById(e),Ja=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,nn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,an={weight:nn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:nn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:nn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:nn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:nn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:nn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:nn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:nn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:nn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),music:nn('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/>'),noMusic:nn('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/><path d="M7 7l34 34" stroke-width="10"/><path d="M7 7l34 34" stroke="#ff4b3e" stroke-width="5"/>'),brake:nn('<circle cx="24" cy="24" r="19" fill="#ff4b3e"/><path d="M24 12v20m-8-7 8 9 8-9" fill="none" stroke-width="9"/><path d="M24 12v20m-8-7 8 9 8-9" fill="none" stroke="#fff" stroke-width="4"/>'),lock:nn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:nn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},bi=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function er(e){let n=ja("party");if(n.textContent="",!Ja())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function Vo(e,n){if(!e||Ja())return;let t=e.getBoundingClientRect(),a=ja("coins").getBoundingClientRect(),r=ja("party");for(let o=0;o<9;o++){let s=document.createElement("i"),f=t.left+t.width/2-14,p=t.top+t.height/2-14,_=a.left+6-f,M=a.top+5-p,b=(Math.random()-.5)*130,g=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${f}px;top:${p}px`,r.append(s);let A=s.animate([{transform:"scale(.3)"},{transform:`translate(${b}px,${g}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${_}px,${M}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});A.onfinish=()=>{s.remove(),n(o)}}}function tr(e,n,t,a=0,r=700){if(!e)return;if(Ja()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let f=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-f)**3)),f<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function nr(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var ji=[];function ko(e){e?(ji=document.getAnimations().filter(n=>n.playState==="running"),ji.forEach(n=>n.pause())):(ji.forEach(n=>n.play()),ji=[])}var Gn=Jt(Ji(),1),Ss=Jt(ir(),1),Wt=Jt(qo(),1),Ut=Jt($o(),1),Ts=Jt(ea(),1);var ta=Jt(ea(),1),ar=[1.1,7.5,12],Zo={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function rr(e){let n=Zo[e]??Zo.steel,t=new l.Group,a=new l.Group;t.add(a);let r=(y,C)=>{let R=new i.Mesh(y,C);return R.castShadow=!0,a.add(R),R},o=new l.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let y=o.attributes.uv;for(let C=0;C<y.count;C++)y.setXY(C,1-y.getY(C),y.getX(C))}r(o,new l.MeshStandardMaterial({map:ta.tex[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:ta.tex[n.glow],emissiveIntensity:1.6}:{}}));let s=[];for(let y of[-1,1])s.push(new l.CylinderGeometry(y>0?.965:1,y>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-y*.985,0,0));if(e==="steel"||e==="gold")for(let y of[-.55,.55])s.push(new l.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(y,0,0));r(on(s),new l.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let f=new l.RingGeometry(.3,.97,48,1);if(r(on([1,-1].map(y=>f.clone().rotateY(y*Math.PI/2).translate(y,0,0))),new l.MeshStandardMaterial({map:ta.tex.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new l.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new l.MeshStandardMaterial({color:1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let y=[];for(let C=0;C<6;C++)for(let R=0;R<14;R++)y.push(new l.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((R+C%2/2)/14*Math.PI*2).translate(-.8+C*.32,0,0));r(on(y),new l.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let y=[];for(let C=0;C<18;C++)y.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(C/18*Math.PI*2));r(on(y),new l.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let p=96,_=new i.BoxGeometry(.34,.035,.42,3,1,4),M=_.attributes.position;for(let y=0;y<M.count;y++){let C=M.getZ(y),R=M.getX(y),S=1.028+M.getY(y)+Math.sin(R*23+C*17)*.004;M.setXYZ(y,R+Math.sin(C*19)*.03,Math.cos(C)*S,Math.sin(C)*S)}let b=new l.InstancedMesh(_,new l.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),p);b.count=0,b.frustumCulled=!1,a.add(b);let g=new l.Object3D,A=new i.Color,T=0;for(let y=0;y<p;y++)b.setColorAt(y,A.set(16777215));let L=new i.Matrix4,u=new i.Vector3,d=y=>ar.some(C=>Math.abs(y-C)<.3)?.33:0,E=(y,C)=>{let R=Math.cos(y),S=Math.sin(y),c=0,v=(I,P)=>{c=Math.max(c,(I*S-P*R)*C+d(C+(I*R+P*S)*C))};for(let I=0;I<180;I++)v(Math.cos(I/90*Math.PI)*1.012,Math.sin(I/90*Math.PI)*1.012);for(let I of a.children){let P=I.geometry.attributes.position;if(I!==b)for(let N=0;N<P.count;N++)v(P.getY(N),P.getZ(N));else for(let N=0;N<b.count;N++){b.getMatrixAt(N,L);for(let q=0;q<P.count;q++)u.fromBufferAttribute(P,q).applyMatrix4(L),v(u.y,u.z)}}return c};return t.userData={spin:a,reach:E,clear(){T=0,b.count=0},stick(y,C,R,S=1){let c=T++%p;g.position.set(Math.max(-.8,Math.min(.8,C)),0,0),g.rotation.set(R,0,0),g.scale.set((.5+Math.random()*.9)*S,1+c%24*.0018,.7+Math.random()*.5),g.updateMatrix(),b.setMatrixAt(c,g.matrix),b.setColorAt(c,A.set(y)),b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0,b.count=Math.min(p,T)}},t}var Yt=Jt(ir(),1),fi=Jt(Ji(),1),Vt=Jt(ea(),1),ts=Jt(jo(),1),ns=Jt(es(),1),ju=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0},{top:1869532,low:11855607,haze:12577012,sun:16774364,sunP:[.5,.62,.3],ramp:15983558,ground:16774104,rock:0,kind:"beach",cloud:.4,hemi:15005439,bounce:14206874,near:300,far:2100,dust:16773071,slick:[4182766,.8,.02],balls:"beach",legs:16183266},{top:262927,low:3807854,haze:657440,sun:16773852,sunP:[.6,.55,.35],ramp:13226222,ground:0,rock:9077928,kind:"space",cloud:0,hemi:11187455,bounce:3826360,near:500,far:2600,night:!0,space:!0,dust:11187967,slick:[6160234,.85,.05],balls:"asteroid",legs:0,lit:[1.35,2.6]},{top:15001316,low:14606815,haze:14212315,sun:16777215,sunP:[.3,.9,.25],ramp:11451852,ground:0,rock:0,kind:"market",cloud:0,hemi:16777215,bounce:11844027,near:300,far:1600,dust:15921906,slick:[16645627,.97,.12],balls:"orange",legs:10135220,lit:[2,.75]},{top:15332346,low:16183266,haze:15131868,sun:16773334,sunP:[.62,.7,.15],ramp:16751164,ground:0,rock:0,kind:"bedroom",cloud:0,hemi:16775406,bounce:13215354,near:420,far:2300,dust:15787220,slick:[16732058,.82,.04],balls:"marble",legs:16763194,lit:[1.9,2.3]}],Dt=(e,n)=>new l.MeshLambertMaterial({color:e,...n}),rt=e=>on(e.map(n=>n.index?n.toNonIndexed():n)),na=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);if(night>1.5){vec2 p=v.xy/(abs(v.z)+.55);float f=n(p*2.2+7.)*.5+n(p*4.9)*.3+n(p*11.)*.2,e=n(p*1.6-3.)*.55+n(p*5.3+1.)*.3+n(p*12.)*.15;vec3 k=top+low*smoothstep(.45,.85,f)*1.5+vec3(.02,.2,.34)*smoothstep(.5,.85,e);for(int i=0;i<2;i++){float g=i==0?120.:260.;vec2 q=p*g,j=floor(q);float w=h(j+float(i)*17.);if(w>.985)k+=smoothstep(.42,.0,length(fract(q)-.5))*(.4+60.*(w-.985))*mix(vec3(1.),vec3(.65,.8,1.),h(j+3.));}float s2=max(0.,dot(v,dir));k+=sun*(pow(s2,900.)*5.+pow(s2,30.)*.35);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
return;}vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Ju(e,n,t,a){let r=(G,K,fe)=>{let oe=[],Ce=[],je=[],Re=G[0].length;G.forEach((We,Ge)=>We.forEach((St,ft)=>{if(oe.push(...St),Ce.push(...K?K(ft,Ge):[0,0]),Ge&&ft){let wt=(Ge-1)*Re+ft-1,it=wt+1,ht=wt+Re,lt=ht+1;fe?je.push(wt,ht,it,it,ht,lt):je.push(wt,it,ht,it,lt,ht)}}));let ce=new i.BufferGeometry;return ce.setAttribute("position",new i.Float32BufferAttribute(oe,3)),ce.setAttribute("uv",new i.Float32BufferAttribute(Ce,2)),ce.setIndex(je),ce.computeVertexNormals(),ce},o=(G,K,fe=0)=>[e.cx(K)+G,e.yAt(K)+e.slant(K)*G+fe,-K],p=e.L.mix,_=e.L.ramp,M=e.own,b={stairs:[0,t.night?7306192:t.snow?8369372:14717018],rainbow:[16730955,16751150,16766510,5230922,3126527,5925887,12602367],ski:[16777215,3117055],bolt:[16765466,16751135],broken:[9080984]},g={ski:[[16777215,15745130],[16777215,3127402]],bolt:[[5951999,3832831],[16747216,12606207]]},A=e.steps.length>0&&_!=="zigzag",T=G=>G.coat??(G.coat=((p&&G.pal?g[G.k]?.[G.pal-1]:null)??b[G.k]).map(K=>G.k==="stairs"?K?L(K):y:G.k==="broken"?new l.MeshLambertMaterial({map:Vt.tex.lot,color:14672874}):new l.MeshLambertMaterial({map:Vt.tex.ramp,color:K}))),L=G=>new l.MeshLambertMaterial({map:Vt.tex.ramp,color:new i.Color(t.ramp).multiply(new i.Color(G))}),u,d,E=G=>{let K=M(G);return!p||G<60||G>e.len-190?y:K.k==="water"?u??(u=new l.MeshLambertMaterial({map:Vt.tex.ramp,color:3982578})):K.tone?d??(d=L(b.stairs[1])):y},y=new l.MeshLambertMaterial({map:Vt.tex.ramp,color:_==="water"?3982578:t.ramp}),C=Dt(3881532,{side:i.DoubleSide}),R=Dt(2895411),S=Dt(2303274,{side:i.DoubleSide}),c=[],v=[],I=[],P=[],N=[],q=[],O=[],W=[],V=[],j=[],B=[],Q=[],Y=G=>{let K=e.shape(G),fe=[];for(let oe=9;oe>0;oe--)fe.push(-K.flat-K.wall*oe/9);if(K.mid)for(let oe of[-K.flat,-(K.flat+K.mid)/2,...[-4,-3,-2,-1,0,1,2,3,4].map(Ce=>K.mid*Ce/4),(K.flat+K.mid)/2,K.flat])fe.push(oe);else for(let oe=-3;oe<=3;oe++)fe.push(K.flat*oe/3);for(let oe=1;oe<=9;oe++)fe.push(K.flat+K.wall*oe/9);return{s:K,E:K.edge,top:(0,Yt.wallY)(K.edge,K),us:fe,W:oe=>(0,Yt.wallY)(Math.max(-K.edge,Math.min(K.edge,oe)),K)}},Z=0;for(let G of e.pieces){let K=G.a+(G.a>0?.001:0),fe=[],oe=[],Ce=[],je=0,Re=ce=>{if(!je)return;let We=new i.Mesh(rt(fe),ce??y);We.receiveShadow=!0,n.add(We,new i.Mesh(rt(oe),C)),Ce.length&&ce?.map!==Vt.tex.lot&&n.add(new i.Mesh(rt(Ce),R)),fe=[],oe=[],Ce=[],je=0};for(let ce of e.runs(K,G.b,3)){let We=e.tread(ce[0]),Ge=We.k,St=M(ce[0]),ft=Ge==="broken",wt=Ge==="zigzag"&&We.bank,it=[0];for(let me=1;me<ce.length;me++)(me-it.at(-1)>=40||p&&me<ce.length-1&&E(ce[me])!==E(ce[me-1]))&&it.push(me);it.at(-1)!==ce.length-1&&it.push(ce.length-1);let ht=ce[0],lt=ce.at(-1),Et=ce.map(Y),Zt=Et.map(({us:me,W:Pe})=>{let De=[0];for(let J=1;J<me.length;J++)De.push(De[J-1]+Math.hypot(me[J]-me[J-1],Pe(me[J])-Pe(me[J-1])));return De});if(wt){let me=Math.sign(wt),{us:Pe,W:De,E:J,top:Ze}=Et[0],Me=F=>e.yAt(F)-Math.abs(wt)*(J+1.2)-1.5,ge=[-J-1.2,...Pe,J+1.2],x=F=>De(F),h=(F,ee,ne)=>[e.cx(ee)+F,ne,-ee];V.push(r(ce.map(F=>Pe.map(ee=>o(ee,F,x(ee)))),(F,ee)=>[Zt[ee][F]/16,ce[ee]/16])),W.push(r([lt-1.1,lt].map(F=>Pe.map(ee=>o(ee,F,x(ee)+.06)))));for(let F of[-1,1])j.push(r(ce.map(ee=>[o(F*J,ee,Ze),o(F*(J+1.2),ee,Ze)]),(ee,ne)=>[ce[ne]/12,.1+ee*.1],F<0));for(let F of[-1,1])j.push(r(ce.map(ee=>[o(F*(J+1.2),ee,Ze),h(F*(J+1.2),ee,Me(ee))]),(ee,ne)=>[ce[ne]/12,ee*(F===me?.9:.3)],F<0));for(let F of[ht,lt])j.push(r([ge.map(ee=>o(ee,F,x(ee))),ge.map(ee=>h(ee,F,Me(F)))],(ee,ne)=>[ge[ee]/12,ne*.6],F===ht));for(let F of[ht+(lt-ht)*.3,ht+(lt-ht)*.7])B.push(new l.CylinderGeometry(1.15,1.15,70,14).rotateZ(Math.PI/2).translate(e.cx(F)+me*(J+36),e.yAt(F)+.6,-F),new l.CylinderGeometry(1.9,1.9,1,14).rotateZ(Math.PI/2).translate(e.cx(F)+me*(J+1.8),e.yAt(F)+.6,-F));continue}for(let me=1;me<it.length;me++){let Pe=it[me-1],De=ce.slice(Pe,it[me]+1),J=Et.slice(Pe,it[me]+1);je+=De.length,fe.push(r(De.map((Me,ge)=>J[ge].us.map(x=>o(x,Me,J[ge].W(x)))),(Me,ge)=>[Zt[Pe+ge][Me]/16,De[ge]/16]),...[-1,1].map(Me=>r(De.map((ge,x)=>[o(Me*J[x].E,ge,J[x].top),o(Me*(J[x].E+1.6),ge,J[x].top)]),(ge,x)=>[ge*.1,De[x]/16],Me<0))),oe.push(...[-1,1].map(Me=>r(De.map((ge,x)=>[o(Me*(J[x].E+1.6),ge,J[x].top),o(Me*(J[x].E+1.6),ge,-2.4)]),null,Me<0)),r(De.map((Me,ge)=>[o(-J[ge].E-1.6,Me,-2.4),o(J[ge].E+1.6,Me,-2.4)]),null,!0));let Ze=(Me,ge)=>o(Me*(J[ge].E+1),De[ge],J[ge].top);for(let Me of[-1,1]){for(let ge=Pe?1:0;ge<De.length;ge++)if((Pe+ge)%2===0||De[ge]===G.b){let x=Ze(Me,ge);Ce.push(new i.BoxGeometry(.24,1.8,.24).translate(x[0],x[1]+.85,x[2]))}for(let ge=1;ge<De.length;ge++)for(let x of[.8,1.6]){let h=Ze(Me,ge-1),F=Ze(Me,ge),ee=F[0]-h[0],ne=F[1]-h[1],pe=F[2]-h[2],_e=Math.hypot(ee,ne,pe);Ce.push(new i.BoxGeometry(.14,.26,_e).rotateX(Math.asin(-ne/-_e)*1).rotateY(Math.atan2(-ee,-pe)).translate((h[0]+F[0])/2,(h[1]+F[1])/2+x,(h[2]+F[2])/2))}}p&&!Ge?Re(E((De[0]+De.at(-1))/2)):je>=40&&!A&&Re()}if(A){let me=Ge&&T(St);Re(me?me[Z++%me.length]:y)}for(let me of p?p.secs.filter(Pe=>Pe.k==="water"):_==="water"?[{a:60,b:e.len-190}]:[]){let Pe=ce.map((J,Ze)=>Ze).filter(J=>ce[J]>me.a+4&&ce[J]<me.b-15),De=Et[0].us.map((J,Ze)=>Ze).filter(J=>J>3&&J<Et[0].us.length-4);Pe.length>1&&c.push(r(Pe.map(J=>De.map(Ze=>o(Et[J].us[Ze],ce[J],Et[J].W(Et[J].us[Ze])+.05))),(J,Ze)=>[J/5,ce[Pe[Ze]]/26]))}for(let me=0;me+2<ce.length;me+=5)M(ce[me]).k==="twister"&&(!p||ce[me]>M(ce[me]).a&&ce[me+2]<M(ce[me]).b)&&v.push(r([0,1,2].map(Pe=>Et[me+Pe].us.map(De=>o(De,ce[me+Pe],Et[me+Pe].W(De)+.045)))));if(ft){for(let me of[-1,1])I.push(r(ce.map((Pe,De)=>[o(me*12.2,Pe,.05),o(me*12.7,Pe,.05)])));for(let me=ht+3;me<lt-6;me+=9)P.push(r([me,me+5].map(Pe=>[o(-.35,Pe,.05),o(.35,Pe,.05)])));for(let me of[ht,lt])for(let Pe=-15;Pe<=15;Pe+=2.3){let De=Math.abs(Math.sin(Pe*12.9+me*7.3)),J=me===ht?-1:1,Ze=o(Pe,me+J*.25,-.75-De*1.2);N.push(new i.BoxGeometry(1+De*1.5,.7+De*.9,.6+De*1.1).rotateY(De*3).rotateX(De*2).translate(...Ze)),De>.35&&q.push(new l.CylinderGeometry(.1,.1,2.6+De*2,5).rotateX(Math.PI/2+(De-.6)*.9).translate(Ze[0]+.8,Ze[1]+.35,Ze[2]-J*1.4))}}let Qt=(me,{us:Pe,W:De,E:J},Ze)=>{let Me=[-J-1.6,...Pe,J+1.6];return[Me.map(ge=>o(ge,me,De(ge)+Ze)),Me]},H=[ht,lt].map((me,Pe)=>[me,Et[Pe?Et.length-1:0]]);for(let[me,Pe]of H){if(me===ht&&G.a<0&&ht===K)continue;let De=me===lt&&lt!==G.b?Math.max(2.4,e.steps.find(Me=>Me.d===me).drop+.4):2.4,[J,Ze]=Qt(me,Pe,.04);O.push(r([J,Ze.map(Me=>o(Me,me,-De))]))}ht===K&&G.a>0&&O.push(r([K,K+.7].map(me=>Qt(me,Et[0],.05)[0]))),lt===G.b?W.push(r([G.b-1.6,G.b].map(me=>{let Pe=Y(me);return Pe.us.map(De=>o(De,me,Pe.W(De)+.06))}))):({broken:N,zigzag:W}[e.steps.find(me=>me.d===lt).k??_]??Q).push(r([lt-1.3,lt].map(me=>{let Pe=Et.at(-1);return Pe.us.map(De=>o(De,me,Pe.W(De)+.06))})))}Re()}if(V.length){let G=new i.Mesh(rt(V),new l.MeshStandardMaterial({map:Vt.tex.ramp,color:t.night?11844848:15660024,metalness:.85,roughness:.32}));G.receiveShadow=!0;let K=new i.Mesh(rt(j),new l.MeshLambertMaterial({map:Vt.tex.ramp,color:t.night?11569784:15252868,side:i.DoubleSide}));n.add(G,K,new i.Mesh(rt(B),new l.MeshStandardMaterial({color:11187131,metalness:.9,roughness:.28})))}if(Q.length&&n.add(new i.Mesh(rt(Q),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide}))),c.length){let G=Vt.tex.flow,K=new i.Mesh(rt(c),new l.MeshBasicMaterial({map:G,color:14678271,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:i.DoubleSide}));K.renderOrder=1,n.add(K),a.moves.push(fe=>{G.offset.y=-(fe*1.1)%1})}if(v.length&&n.add(new i.Mesh(rt(v),new l.MeshLambertMaterial({color:16726876,side:i.DoubleSide}))),I.length&&n.add(new i.Mesh(rt(I),new l.MeshLambertMaterial({color:16777215,side:i.DoubleSide})),new i.Mesh(rt(P),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})),new i.Mesh(rt(N),Dt(12170410,{side:i.DoubleSide})),new i.Mesh(rt(q),Dt(9062956))),e.gaps.some(G=>G.shape==="twin")){let G=e.gaps.slice(0,-1).map((K,fe)=>{let oe=[];if(K.shape==="twin")for(let Ce=K.end+55;Ce<e.gaps[fe+1].d-55;Ce+=4)oe.push(Ce);return oe}).filter(K=>K.length>1).map(K=>r(K.map(fe=>[-.55,.55].map(oe=>o(oe,fe,(0,Yt.wallY)(oe,e.shape(fe))+.06)))));G.length&&n.add(new i.Mesh(rt(G),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})))}if(e.gaps.some(G=>G.shape==="tube")){let G=[16730911,16761370,1626080,16719784,4972570],K=G.map(()=>[]),fe=[],oe=0;for(let Ce of e.pieces)if(Ce.s.R===11.2){let je=Ce.s.edge+1.2,Re=(0,Yt.wallY)(Ce.s.edge,Ce.s),ce=[];for(let We=Ce.a+3;We<Ce.b-1;We+=13)ce.push(We);for(let We of ce)K[oe++%5].push(new l.TorusGeometry(je,.5,6,26,Math.PI).translate(...o(0,We,Re)));for(let We=1;We<ce.length;We++)for(let Ge of[.22,.5,.78]){let St=o(Math.cos(Ge*Math.PI)*je,ce[We-1],Re+Math.sin(Ge*Math.PI)*je),ft=o(Math.cos(Ge*Math.PI)*je,ce[We],Re+Math.sin(Ge*Math.PI)*je),wt=new i.Vector3(...ft).sub(new i.Vector3(...St));fe.push(new l.CylinderGeometry(.13,.13,wt.length(),5).applyQuaternion(new l.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),wt.clone().normalize())).translate((St[0]+ft[0])/2,(St[1]+ft[1])/2,(St[2]+ft[2])/2))}}K.forEach((Ce,je)=>Ce.length&&n.add(new i.Mesh(rt(Ce),t.night?new l.MeshBasicMaterial({color:G[je]}):Dt(G[je],{emissive:G[je],emissiveIntensity:.35})))),fe.length&&n.add(new i.Mesh(rt(fe),R))}O.length&&n.add(new i.Mesh(rt(O),S)),W.length&&n.add(new i.Mesh(rt(W),Dt(16730911)));let ie=[];for(let G of e.gaps)for(let K=G.d-40;K<G.d-6;K+=11)for(let fe of[-1,1])ie.push(r([[o(0,K+4.4,.07),o(fe*5.2,K,.07)],[o(0,K+1.4,.07),o(fe*5.2,K-3,.07)]]));ie.length&&n.add(new i.Mesh(rt(ie),new l.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let ue=e.pads.map(G=>r([-3,-1,1,3].map(K=>[-1,-.33,.33,1].map(fe=>[G.x+fe*2.2,e.y(G.x+fe*2.2,G.d+K)+.09,-G.d-K])),(K,fe)=>[K/3,fe/3]));ue.length&&n.add(new i.Mesh(rt(ue),new l.MeshBasicMaterial({map:Vt.tex.pad,side:i.DoubleSide})));let qe=a.coins=new l.InstancedMesh(new l.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Dt(16762394,{emissive:9067008}),Math.max(1,e.coins.length));qe.frustumCulled=!1,n.add(qe);let k=[];for(let G=e.len-Yt.RUSH;G<e.len-12;G+=13)for(let K of[-1,1])k.push(r([[o(0,G+5,.07),o(K*6.5,G,.07)],[o(0,G+1.8,.07),o(K*6.5,G-3.2,.07)]]));n.add(new i.Mesh(rt(k),new l.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let G of e.kicks){let fe=[];for(let Re=0;Re<=8;Re++){let ce=G.d+G.len*Re/8*.999;fe.push([-1,-.5,0,.5,1].map(We=>[G.x+We*G.hw,e.y(G.x+We*G.hw*.98,ce+.001)+.03,-ce]))}let oe=Re=>[Re[0],e.yAt(-Re[2])-.4,Re[2]],Ce=new i.Mesh(rt([r(fe),r([fe[8],fe[8].map(oe)]),...[0,4].map(Re=>r(fe.map(ce=>[ce[Re],oe(ce[Re])]),null,Re===0))]),Dt(16730911,{side:i.DoubleSide}));Ce.receiveShadow=!0,Ce.castShadow=!0,n.add(Ce);let je=[];for(let Re=0;Re<3;Re++){let ce=G.d+2.6+Re*2.6,We=Ge=>e.y(G.x,ce+Ge)+.1;for(let Ge of[-1,1])je.push(r([[[G.x,We(1.5),-ce-1.5],[G.x+Ge*2.2,We(0),-ce]],[[G.x,We(.7),-ce-.7],[G.x+Ge*2.2,We(-.8),-ce+.8]]]))}n.add(new i.Mesh(rt(je),new l.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function ep(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let v=-160;v<=e.d1+950;v+=32)o.push(v);let s=a()*9,f=(v,I)=>{let P=Math.max(0,Math.abs(v)-45),N=Math.sin(v*.021+I*.013+s)*.5+Math.sin(v*.047-I*.029+s*2)*.3+Math.sin(I*.071+v*.09)*.2,q=Math.max(0,I-e.d1-90);return Math.min(P,200)*.17*(1+N)+(P>260?(t.night?20:150)*Math.min(1,(P-260)/60)*(.8+N*.5):0)+N*9+Math.min(1,q/700)*150*(.8+N*.6)},p=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,_=(v,I)=>p(I)+f(v,I),M=[],b=[],g=new i.Color(t.ground),A=new i.Color(t.rock),T=new i.Color,L=(v,I)=>[v+e.cx(I),_(v,I),-I],u=(v,I,P)=>{M.push(...v,...I,...P);let N=I[0]-v[0],q=I[1]-v[1],O=I[2]-v[2],W=P[0]-v[0],V=P[1]-v[1],j=P[2]-v[2],B=q*j-O*V,Q=O*W-N*j,Y=N*V-q*W,Z=Math.abs(Q)/Math.hypot(B,Q,Y);T.copy(A).lerp(g,Math.max(0,Math.min(1,(Z-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let ie=0;ie<3;ie++)b.push(T.r,T.g,T.b)};for(let v=0;v<o.length-1;v++)for(let I=0;I<r.length-1;I++){let P=L(r[I],o[v]),N=L(r[I+1],o[v]),q=L(r[I],o[v+1]),O=L(r[I+1],o[v+1]);u(P,N,q),u(N,O,q)}let d=new i.BufferGeometry;d.setAttribute("position",new i.Float32BufferAttribute(M,3)),d.setAttribute("color",new i.Float32BufferAttribute(b,3)),d.computeVertexNormals(),n.add(new i.Mesh(d,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let E=new l.Object3D,y=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,C=v=>{let I=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(v+a()**1.6*330),I]};if(t.kind==="tower"){let v=new i.BoxGeometry(1,1,1).translate(0,.5,0),I=new l.InstancedMesh(v,new l.MeshBasicMaterial({map:Vt.tex.win}),y),P=[];for(let N=0;N<y;N++){let[q,O]=C(48);E.position.set(q+e.cx(O),_(q,O)-6,-O),E.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),E.rotation.set(0,0,0),E.updateMatrix(),I.setMatrixAt(N,E.matrix),I.setColorAt(N,T.setHSL(.55+a()*.3,.35,.55+a()*.25)),P.push([E.position.x,E.position.y+E.scale.y,-O,E.scale.x,E.scale.z])}return I.frustumCulled=!1,n.add(I),P}let R=(v,I)=>{let P=v.index?v.toNonIndexed():v,N=P.attributes.position.count,q=new Float32Array(N*3);T.set(I);for(let O=0;O<N;O++)T.toArray(q,O*3);return P.setAttribute("color",new i.BufferAttribute(q,3)),P},S=t.kind==="pine"?on([R(new l.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,I,P])=>[R(new l.ConeGeometry(v,I,7).translate(0,P,0),t.tree),...t.snow?[R(new l.ConeGeometry(v*.72,I*.66,7).translate(0,P+I*.2,0),16777215)]:[]])]):on([R(new l.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),R(new l.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),R(new l.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),R(new l.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),R(new l.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),c=new l.InstancedMesh(S,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),y);for(let v=0;v<y;v++){let[I,P]=C(30),N=(t.kind==="pine"?1.1:.9)+a()*1.3;E.position.set(I+e.cx(P),_(I,P)-1,-P),E.rotation.set(0,a()*6,0),E.scale.set(N,N*(.85+a()*.5),N),E.updateMatrix(),c.setMatrixAt(v,E.matrix),c.setColorAt(v,T.setHSL(0,0,.72+a()*.28))}c.frustumCulled=!1,n.add(c)}function tp(e){let n=new l.SphereGeometry(1,26,18).toNonIndexed(),t=n.attributes.position,a=[],r=new i.Color;for(let s=0;s<t.count;s+=3){let f=(t.getX(s)+t.getX(s+1)+t.getX(s+2))/3,p=(t.getY(s)+t.getY(s+1)+t.getY(s+2))/3,_=(t.getZ(s)+t.getZ(s+1)+t.getZ(s+2))/3,M=Math.atan2(_,f)/Math.PI+1;r.set(e==="beach"?Math.abs(p)>.96?16777215:[16726862,16777215,2068479,16777215,16761370,16777215][Math.floor(M*3)%6]:e==="orange"?p>.97?4164140:s/3%5?16747028:16087560:[1616127,737198,16777215,16732058][Math.floor((M*2+p*1.4+4)%4)]);for(let b=0;b<3;b++)r.toArray(a,a.length)}n.setAttribute("color",new i.Float32BufferAttribute(a,3));let o=new i.Mesh(n,e==="marble"?new l.MeshStandardMaterial({vertexColors:!0,roughness:.06,metalness:.15}):new l.MeshLambertMaterial({vertexColors:!0}));return e==="orange"&&o.add(new i.Mesh(rt([new l.CylinderGeometry(.05,.07,.22,6).translate(0,1.06,0),new l.SphereGeometry(.28,8,5).scale(1.3,.12,.7).translate(.3,1.08,0)]),Dt(4164140))),o}function np(e,n,t,a,r){let o=new i.Vector3;for(let s of e.L.hazards){let f=e.cx(s.d),p=e.yAt(s.d),_=new l.Group;if(_.userData.h=s,s.type==="slick"){let b=[],g=[],A=u=>{for(let d=0;d<34;d++){let E=d/34*Math.PI*2,y=u*(1+.1*Math.sin(E*3+s.d)+.07*Math.sin(E*7)),C=s.u+Math.cos(E)*s.hw*y,R=s.d+Math.sin(E)*s.hl*y;b.push(e.cx(R)+C,e.y(e.cx(R)+C,R)+.07,-R)}},T=[.02,.35,.65,.85,1];T.forEach(A);for(let u=0;u<T.length-1;u++)for(let d=0;d<34;d++){let E=u*34+d,y=u*34+(d+1)%34;g.push(E,y,E+34,y,y+34,E+34)}let L=new i.BufferGeometry;L.setAttribute("position",new i.Float32BufferAttribute(b,3)),L.setIndex(g),L.computeVertexNormals(),_.add(new i.Mesh(L,new l.MeshStandardMaterial({color:t.slick?.[0]??(t.snow?10478847:723986),roughness:t.slick?.[2]??.04,metalness:t.snow||t.slick?.1:.35,transparent:!0,opacity:t.slick?.[1]??(t.snow?.82:.93),side:i.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(s.type==="boulder"&&t.balls&&t.balls!=="asteroid"){let M=tp(t.balls);M.scale.setScalar(s.r),M.castShadow=!0,_.add(M),r.moving=!0}else if(s.type==="boulder"){let M=new l.IcosahedronGeometry(1,t.snow?3:1),b=M.attributes.position;for(let A=0;A<b.count;A++){o.fromBufferAttribute(b,A);let T=t.snow?1:1+.13*Math.sin(o.x*5.1+o.y*7.3)+.09*Math.sin(o.z*8.7+o.x*3);b.setXYZ(A,o.x*T,o.y*T,o.z*T)}M.computeVertexNormals();let g=new i.Mesh(M,new l.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new i.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));g.scale.setScalar(s.r),g.castShadow=!0,t.snow&&g.add(new i.Mesh(rt([0,1,2,3,4,5,6].map(A=>new l.IcosahedronGeometry(.17,0).translate(...o.setFromSphericalCoords(.95,A*.8+.3,A*2.4).toArray()))),Dt(8360870))),_.add(g),r.moving=!0}else if(s.type==="ball"){let M=e.shape(s.d),b=M.edge+2.4,g=s.L+s.r+.3,A=(0,Yt.wallY)(M.edge,M),T=new i.Mesh(rt([...[-1,1].flatMap(y=>[new i.BoxGeometry(.9,g-A+3,.9).translate(y*b,(g+A)/2-1.5,0),new i.BoxGeometry(.4,6.4,.4).rotateZ(y*.8).translate(y*(b-2.2),g-2.2,0)]),new i.BoxGeometry(b*2+1,1,1.1).translate(0,g,0),new i.BoxGeometry(1.8,.9,1.7).translate(0,g-.7,0)]),Dt(16757274));T.position.set(f,p,-s.d),n.add(T);let L=_.userData.swing=new l.Group,u=s.L;L.position.set(f,p+g,-s.d);let d=new i.Mesh(rt([new l.SphereGeometry(s.r,22,16),new l.CylinderGeometry(.5,.7,.8,10).translate(0,s.r+.1,0)]).translate(0,-u,0),new l.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),E=new i.Mesh(new l.CylinderGeometry(s.r*1.012,s.r*1.012,.6,24,1,!0).translate(0,-u,0),Dt(16726815));d.castShadow=!0,L.add(d,E,new i.Mesh(rt(Array.from({length:14},(y,C)=>new i.BoxGeometry(C%2?.34:.14,(u-s.r)/14+.05,C%2?.14:.34).translate(0,-(C+.5)*(u-s.r)/14,0))),Dt(2303533))),_.add(L)}else if(s.type==="magnet"){let M=e.shape(s.d),b=s.side*(M.flat+4.5),g=(0,Yt.wallY)(M.flat+4.5,M)+11,A=s.side*(M.edge+2.2),T=new l.Group,L=new l.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),u=[-1,1].map(C=>new l.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,C*2.6,0)),d=[-1,1].map(C=>new l.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,C*2.6,0));T.add(new i.Mesh(rt([L,...u]),Dt(15736622)),new i.Mesh(rt(d),new l.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),T.children[0].castShadow=!0,T.position.set(f+b,p+g,-s.d),s.side<0&&(T.rotation.y=Math.PI),T.rotation.order="YZX",T.scale.setScalar(1.7),_.userData.magnet=T,n.add(new i.Mesh(rt([new i.BoxGeometry(1,g+6,1).translate(f+A,p+g/2,-s.d),new i.BoxGeometry(Math.abs(A-b),1,1).translate(f+(A+b)/2,p+g,-s.d)]),Dt(16757274)));let E=[];for(let C of[-17,-8.5,0,8.5])for(let R of[-4.5,0,4.5]){let S=(c,v)=>{let I=s.d+C+v;return[e.cx(I)+R+c*s.side,e.y(e.cx(I)+R+c*s.side,I)+.08,-I]};for(let c of[-1,1])for(let v of[[S(1.5,0),S(0,c*2),S(-1.1,c*2)],[S(1.5,0),S(-1.1,c*2),S(.4,0)]])E.push(...v.flat())}let y=new i.BufferGeometry;y.setAttribute("position",new i.Float32BufferAttribute(E,3)),y.computeVertexNormals(),n.add(new i.Mesh(y,new l.MeshBasicMaterial({color:16723790,side:i.DoubleSide}))),_.add(T)}n.add(_),r.hazards.push(_)}}function is(e){let n=new l.Group,t=ju[e.L.world],a=(0,fi.rng)(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[],moves:[]};Ju(e,n,t,r),np(e,n,t,a,r);let o=ns.PLACES[t.kind],s=o?o(e,n,t,a):null,f=o?[]:ep(e,n,t,a);if(s&&r.moves.push(s),t.night&&r.moves.push((0,ts.lights)(e,n,f,t.space)),r.tick=u=>{for(let d of r.moves)d(u)},t.legs!==0){let u=[];if(e.L.ramp==="broken")for(let d=0;d<e.steps.length-1;d++){let E=(e.steps[d].d+e.steps[d+1].d)/2;u.push(new i.BoxGeometry(9,100,5).translate(e.cx(E),e.yAt(E)-53.5,-E),new i.BoxGeometry(26,3,6).translate(e.cx(E),e.yAt(E)-6.5,-E))}for(let d=24;d<e.len;d+=48){if(e.gapAt(d)||e.slant(d)&&e.steps.length)continue;let E=e.shape(d).edge;for(let y of[-1,1])u.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(d)+y*(E-1),e.yAt(d)-46.5+Math.min(0,y*e.slant(d)*(E-1)),-d));u.push(new i.BoxGeometry(E*2,1.6,1.4).translate(e.cx(d),e.yAt(d)-14,-d))}for(let d=e.d0+14;d<e.d1;d+=48)for(let E of[-1,1])u.push(new i.BoxGeometry(3,90,3).translate(e.endX+E*(Yt.DECK-4),e.deckY-47,-d));n.add(new i.Mesh(rt(u),Dt(t.legs??(t.night?4870008:8091504))))}let p=e.d1-e.d0,_=e.endX,M=e.deckY,b=new i.Mesh(new i.PlaneGeometry(Yt.DECK*2+4,p).rotateX(-Math.PI/2).translate(_,M,-(e.d0+p/2)),Dt(16777215,{map:Vt.tex.lot}));{let u=b.geometry.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,u.getX(d)*6,u.getY(d)*p/9)}b.receiveShadow=!0,n.add(b);let g=[];for(let u of[-1,1])g.push(new i.BoxGeometry(1.4,3,p).translate(_+u*(Yt.DECK+1.3),M+.4,-(e.d0+p/2)));g.push(new i.BoxGeometry(Yt.DECK*2+4,2.4,.6).translate(_,M-1.3,-e.d0)),n.add(new i.Mesh(rt(g),Dt(16730911)));let A=[new i.PlaneGeometry(Yt.DECK*2,.3).rotateX(-Math.PI/2).translate(_,M+.03,4.6-e.row0)],T=rt([0,-1,1,-2,2].map(u=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(u*9,0,0)));for(let u=0;u<fi.ROWS;u++){let d=-(e.row0+u*e.rowGap+e.numAt+3);A.push(new i.PlaneGeometry(Yt.DECK*2,.3).rotateX(-Math.PI/2).translate(_,M+.03,d));let E=new i.Mesh(T,new l.MeshBasicMaterial({map:(0,Vt.label)("x"+fi.MULT[u],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));E.position.set(_,M+.05,d+3),E.material.map.userData.keep=!1,r.nums.push(E.material),n.add(E)}n.add(new i.Mesh(rt(A),new l.MeshBasicMaterial({color:16777215})));let L=r.boss=new l.Group;{let u=new l.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),d=new i.Mesh(rt([new l.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new l.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),u),E=new i.Mesh(rt(ar.map(R=>new l.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,R,0))),Dt(16730911));d.castShadow=!0;let y=new i.Mesh(new l.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new l.MeshBasicMaterial({map:(0,Vt.label)("x5","#14171c",256,128,null),transparent:!0}));y.material.map.userData.keep=!1,y.position.y=9.8;let C=y.clone();C.rotation.y=1.12,L.add(d,E,y,C),L.position.set(_,M,-(e.boss+7)),n.add(L)}for(let u of e.L.walls){let d=e.cx(u.d)+u.u,E=new i.Mesh(new i.BoxGeometry(u.hw*2,u.h+2,1.3).translate(0,u.h/2-1,0),Dt(16777215,{map:u.steel?Vt.tex.steelgate:Vt.tex.brick}));u.amp&&n.add(new i.Mesh(rt([-.9,.9].map(C=>new i.BoxGeometry(26,.16,.22,1).translate(e.cx(u.d),e.yAt(u.d)+.08,C-u.d))),Dt(2895411))),E.castShadow=E.receiveShadow=!0,E.position.set(d,e.y(d,u.d),-u.d),E.rotation.z=Math.atan(e.slant(u.d)),n.add(E),r.walls.push(E)}return r.sign=(u,d,E,y,C=2.6)=>{let R=(0,Vt.label)(u+"T","#ffffff");R.userData.keep=!1;let S=new l.Sprite(new l.SpriteMaterial({map:R,depthTest:!1,transparent:!0,fog:!1}));return S.scale.set(C*2,C,1),S.position.set(d,E,-y),S.renderOrder=8,S.userData.need=u,n.add(S),r.signs.push(S),S},r}function ia(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var aa=Jt(Ji(),1),yt=1382429,Cn=1780280,sr=12831441,yn=2830392,wi=16774351,ra=13832731,gt=-1,Ai=(e,n,t)=>e+(n-e)*t;function ip(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let f=[];for(let T=0;T<e.length-1;T++){let L=Math.max(1,Math.round((e[T+1][0]-e[T][0])/o));for(let u=0;u<L;u++)f.push(e[T].map((d,E)=>Ai(d,e[T+1][E],u/L)))}f.push(e.at(-1));let p=([T,L,u,d,E])=>{let y=u>L+.02,C=E*t,R=[[0,n],[d*.8,n],[d,n+.12],[d*1.015,Ai(n,L,.55)],[d*.985,L-.07],[d*.93,L]];return y?R.push([Ai(d*.93,E,.9),L+.015],[Ai(E,C,.5),Ai(L,u,.5)],[C,u-.07],[C*.9,u],[0,u+.02]):R.push([d*.8,L+.015],[d*.6,L+.025],[d*.4,L+.03],[d*.2,L+.035],[0,L+.04]),R.map(([S,c])=>[S,c,T]).concat(R.slice(1,-1).reverse().map(([S,c])=>[-S,c,T]))},_=f.map(p),M=_[0].length,b=[],g=[],A=(T,L,u,d)=>{b.push(...T,...L,...u),g.push(d,d,d)};for(let T=0;T<_.length-1;T++){let[L,u,d]=f[T],[E,y,C]=f[T+1],R=d>u+.3&&C>y+.3,S=Math.abs(C-d)/(E-L)>.32,c=(L+E)/2,v=Math.abs((c/a%1+1)%1-.5)<.13;for(let I=0;I<M;I++){let P=_[T][I],N=_[T][(I+1)%M],q=_[T+1][I],O=_[T+1][(I+1)%M],W=I<M/2?I:M-1-I,V=gt;W===0||W===1?V=yt:W>=6&&S&&(d>u+.02||C>y+.02)?V=(W>=8||R,Cn):(W===6||W===7)&&R&&!v&&c<r?V=Cn:s&&W>=6&&c>s&&!R&&(V=yt),A(P,N,q,V),A(N,O,q,V)}}for(let[T,L]of[[0,0],[_.length-1,1]]){let u=_[T],d=[0,(u[0][1]+u[10][1])/2,u[0][2]];for(let E=0;E<M;E++){let y=u[E],C=u[(E+1)%M];L?A(d,y,C,gt):A(d,C,y,gt)}}return{pos:b,col:g}}var as=()=>({geos:[],cols:[]}),ut=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},Le=(e,n,t,a,r,o,s,f,p=1,_=1,M=1)=>ut(e,new i.BoxGeometry(t,a,r,p,_,M).translate(o,s,f),n),_n=(e,n,t)=>{let{pos:a,col:r}=ip(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(So(s,.6)),e.cols.push(r)};function zn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:f=.42}){for(let p of[-1,1]){Le(e,wi,n*.46,.13,.08,p*n*.66,a-.13,-t+.01),Le(e,ra,n*.44,.14,.08,p*n*.68,r-.16,t-.01);for(let _ of s)Le(e,yt,.02,o-f,.03,p*(n*1.012),(o+f)/2,_);Le(e,gt,.2,.14,.12,p*(n+.1),o+.08,(s[0]??-.6)+.08);for(let _ of s.slice(1))Le(e,yn,.03,.04,.2,p*n*1.02,o-.15,_-.2)}Le(e,yn,n*1,.16,.1,0,a-.32,-t-.01,4);for(let p of[-t,t])Le(e,yt,n*1.9,.16,.14,0,.38,p,6);Le(e,15921902,.5,.12,.03,0,.42,t+.08),Le(e,15921902,.5,.12,.03,0,.42,-t-.08)}function sn(e,n,t,a,r,o=.24){for(let s of r)for(let f of[-1,1])n.at.push([f*t,a,s]),n.r=a,ut(e,new l.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(f*(t-.005),a+.03,s),yt),ut(n,new l.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(f*(t-o/2+.05),a,s),yt),ut(n,new l.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(f*(t+.06),a,s),sr)}var ap={hatch(e,n){_n(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),zn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),sn(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),zn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),sn(e,n,.98,.35,[-1.45,1.4])},sport(e,n){_n(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),zn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Le(e,yt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Le(e,yt,.06,.26,.2,t*.62,.97,2.05);sn(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){_n(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),zn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Le(e,yn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);sn(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){_n(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),zn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Le(e,gt,.1,.2,2,t*.97,1.22,1.62,1,1,7);Le(e,gt,2,.2,.1,0,1.22,2.6,6),sn(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){_n(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),zn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Le(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);sn(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){_n(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),zn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),sn(e,n,1,.36,[-3.1,3.05])},bus(e,n){_n(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Le(e,Cn,2.3,1.25,.05,0,2,-5.22,5,3),Le(e,Cn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Le(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Le(e,wi,.4,.2,.06,t*.9,.85,-5.22),Le(e,ra,.3,.3,.06,t*1,1,5.22),Le(e,yt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Le(e,yt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Le(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);sn(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){_n(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Le(e,yt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>ut(e,new l.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])Le(e,16756736,.03,.62,.62,a*1.1,1.85,0),Le(e,wi,.36,.16,.06,a*.8,.95,-4.43),Le(e,ra,.3,.16,.06,a*.8,.8,4.3);sn(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){_n(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Le(e,yt,1.6,.4,7.4,0,1.1,.1,4,1,18),Le(e,gt,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Le(e,gt,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])Le(e,yn,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);Le(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Le(e,wi,.4,.2,.06,t*1,1.3,-4.02),Le(e,ra,.3,.2,.06,t*1.1,1.4,4.08);sn(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),zn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])Le(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),Le(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);Le(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),sn(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let a of[-1,1]){Le(e,yt,.8,1,6.4,a*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)Le(e,yn,.1,.5,.6,a*1.7,.55,-2.1+r*.95)}Le(e,yn,2,.4,3,0,1.15,.4,4,1,6),Le(e,gt,3,1.4,3.4,0,2,1.4,7,3,8),Le(e,yt,2.6,.3,1.2,0,2.8,2.3,5,1,3),Le(e,Cn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),Le(e,gt,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(a,r,o,s,f,p,_)=>{let M=Math.hypot(p-s,_-f);ut(e,new i.BoxGeometry(r,o,M,2,2,Math.ceil(M/.45)).rotateX(Math.atan2(p-s,-(_-f))).translate(.6,(s+p)/2,(f+_)/2),a)};t(gt,.55,.6,2.2,-.2,3.7,-2.5),t(gt,.45,.5,3.75,-2.4,1.3,-4),t(sr,.2,.2,2.9,-.2,3.2,-2),Le(e,yn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let a=0;a<4;a++)Le(e,sr,.2,.3,.3,.6-.66+a*.44,.3,-4.45)},wagon(e,n){Le(e,yt,2.2,.35,9,0,.95,0,4,1,20),Le(e,gt,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let a of[-1,1])Le(e,yn,.08,1.8,.14,a*1.53,2.05,-3.9+t*1.11,1,4);Le(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),sn(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){Le(e,yt,2.4,.45,10.6,0,.95,0,4,1,24),Le(e,gt,2.5,1.9,6.6,0,2.1,1.9,6,4,16),Le(e,gt,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),Le(e,yt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),Le(e,Cn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){Le(e,Cn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),Le(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let a=0;a<5;a++)Le(e,yn,.05,.8,.8,t*1.26,2.4,-.4+a*1.15)}Le(e,gt,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),Le(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),Le(e,wi,.7,.4,.08,0,2.2,-5.18,2),Le(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])ut(e,new l.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),yt);sn(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(a,r,o,s,f,p)=>ut(e,new l.CylinderGeometry(r,a,o,16,Math.max(2,Math.round(o/.45))).rotateX(-Math.PI/2).translate(0,s,f),p);t(1.15,1.15,6.4,1.9,0,gt),t(1.15,.45,1.6,1.86,-4,gt),t(.45,.12,.5,1.84,-5.05,yt),t(.45,1.15,2.9,2.05,4.6,gt),Le(e,Cn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let a of[-1,1]){ut(e,new i.BoxGeometry(4.4,.18,1.9,12,1,5).translate(a*3,0,0).rotateY(-a*.32).translate(0,1.45,.3),14673388),Le(e,16726832,.12,.7,1,a*5.05,1.75,2,1,2,2),ut(e,new i.BoxGeometry(2,.14,1.1,6,1,3).translate(a*1.1,2.5,5.2),14673388),ut(e,new l.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(a*2.4,.95,.2),16726832),ut(e,new l.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(a*2.4,.95,-.78),yt);for(let r=0;r<9;r++)Le(e,Cn,.05,.28,.3,a*1.14,2.1,-2.6+r*.66);Le(e,16726832,.04,.16,6.2,a*1.15,1.72,0,1,1,14)}ut(e,new i.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[a,r]of[[0,-3],[-1.3,1],[1.3,1]])Le(e,yt,.14,.7,.14,a,.7,r),n.at.push([a,.32,r]),n.r=.32,ut(n,new l.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(a,.32,r),yt)},barrel(e){let n=(t,a,r,o,s=1)=>ut(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.14,2.9,1.47,gt,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,yn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let a=t/6*Math.PI*2;ut(e,new i.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(a),6481436)}for(let t=0;t<5;t++){let a=t*1.3+.4,r=.4+t*.37%.8;ut(e,new i.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(a),6481436)}},melon(e){let n=new l.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,f=Math.floor((Math.atan2(s,o)/Math.PI+1)*7)%2?1863212:6539583;a.push(f,f,f)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(a),ut(e,new l.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,a,r,o,s=1)=>ut(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,gt,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,gt);for(let t=0;t<6;t++){let a=.3+t*.43%.9;ut(e,new i.BoxGeometry(.3,a,.08,1,2).translate(0,2.44-a/2,1.23).rotateY(t*1.05),gt)}ut(e,new l.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},sweet(e){let n=new l.SphereGeometry(1,24,14).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=Math.atan2((t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3),f=Math.floor((s/Math.PI+1)*4+o*1.2+8)%2?gt:16777215;a.push(f,f,f)}n.scale(1.05,1.05,1.05).translate(0,1.07,0),e.geos.push(n),e.cols.push(a);for(let r of[-1,1])ut(e,new l.CylinderGeometry(.95,.16,.75,12,2,!0).rotateZ(-r*Math.PI/2).translate(r*1.36,1.07,0),gt),ut(e,new l.CylinderGeometry(.93,.1,.7,12,2).rotateZ(-r*Math.PI/2).translate(r*1.33,1.07,0),16771572)},lolly(e){ut(e,new l.CylinderGeometry(.13,.13,2.2,8,5).translate(0,1.1,0),16643818);let n=new l.CylinderGeometry(1.45,1.45,.6,30,1).toNonIndexed().rotateX(Math.PI/2);ut(e,n,gt);for(let t of[-1,1])for(let a=0;a<26;a++){let r=a/26*13,o=.12+a/26*1.2;ut(e,new i.BoxGeometry(.12+o*.36,.24,.08).rotateZ(r+Math.PI/2+.12).translate(Math.cos(r)*o,Math.sin(r)*o,t*.31),16777215)}for(let t of e.geos.slice(1))t.translate(0,2.85,0)},drop(e){ut(e,new l.CylinderGeometry(.82,1.32,1.5,18,4).translate(0,.78,0),gt),ut(e,new l.SphereGeometry(.82,18,6,0,7,0,Math.PI/2).translate(0,1.52,0),gt);for(let n=0;n<46;n++){let t=n*2.4,a=n*.618%1,r=.15+a*2,o=r<1.53?1.32-(r-.03)/1.5*.5:Math.sqrt(Math.max(0,.67-(r-1.52)**2));ut(e,new i.BoxGeometry(.15,.15,.15).rotateY(t).translate(Math.cos(t)*o,r,Math.sin(t)*o),16777215)}},loo(e){Le(e,gt,2.1,3,2.1,0,1.6,0,6,7,6),Le(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),Le(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),Le(e,yt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])ut(e,new i.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),ut(e,new l.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),gt),ut(e,new i.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),yt)}},rs={},or={},rp=new i.Color,op=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function sp(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],f=[],p=[];for(let g=0;g<t.count;g++){let A=t.getX(g),T=t.getY(g),L=t.getZ(g),u=`${Math.round(A*500)},${Math.round(T*500)},${Math.round(L*500)},${n[g]}`,d=r.get(u);d==null&&(r.set(u,d=p.length),s.push(A,T,L),f.push(0,0,0),p.push(n[g])),f[d*3]+=a.getX(g),f[d*3+1]+=a.getY(g),f[d*3+2]+=a.getZ(g),o[g]=d}let _=p.length,M=new Float32Array(_*3),b=new Float32Array(_);for(let g=0;g<_;g++){let[A,T,L]=[0,1,2].map(E=>Math.round(s[g*3+E]*20)/20),u=s[g*3+1];for(let E=0;E<3;E++)M[g*3+E]=op(A,T,L,E+1);b[g]=.04+u*.13+(M[g*3+1]+1)*.045*Math.min(1.6,u);let d=Math.hypot(f[g*3],f[g*3+1],f[g*3+2])||1;for(let E=0;E<3;E++)f[g*3+E]/=d}return{pos:new Float32Array(s),N:M,flat:b,paint:p,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(f,3)}}function os(e,n){let t=e+n;if(or[t])return or[t];let a=rs[e];if(!a){let s=as(),f=as();f.at=[],ap[e](s,f);let p=aa.KINDS[e].big??1,_=on([...s.geos,...f.geos]).scale(p,p,p);for(let b of f.at)b.forEach((g,A)=>b[A]=g*p);f.r*=p;let M=[...s.cols.flat(),...f.cols.flat()];a=rs[e]={geo:_,cols:M,body:s.cols.flat().length,soft:sp(_,M),wheels:{at:f.at,r:f.r}}}let r=new i.BufferGeometry,o=s=>{let f=new Float32Array(s.length*3);return s.forEach((p,_)=>rp.set(p===gt?n:p).toArray(f,_*3)),new i.BufferAttribute(f,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new l.Sphere(new i.Vector3(0,aa.KINDS[e].h/2,0),aa.KINDS[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},or[t]=r}var Un=new i.Vector3,Nn=new i.Vector3,Fn=new i.Vector3,oa=new l.Quaternion,sa={},lr=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function di(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,f=(sa[o]??(sa[o]=[])).pop();if(!f){let p=new i.BufferGeometry,_=new i.BufferAttribute(new Float32Array(r.pos.length),3);_.setUsage(l.DynamicDrawUsage),p.setAttribute("position",_),p.setAttribute("normal",r.normal),p.setIndex(r.index),p.boundingSphere=a.boundingSphere.clone(),p.boundingSphere.radius+=3,f={g:p,cap:new Float32Array(r.flat.length)}}f.g.setAttribute("color",s),f.g.attributes.position.array.set(r.pos),f.g.attributes.position.needsUpdate=!0,f.g.setDrawRange(0,1/0),f.cap.fill(99),t.src=a,t.soft=f,t.cap=f.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=f.g,e.material=n}function yi(e){let n=e.userData;n.cap&&(sa[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var ss=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function ls(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,f=r.N,p=r.flat,_=a.cap,M=e.geometry.attributes.position.array,b=_.length,{R:g,W:A}=n,T=g*g;oa.copy(e.quaternion).invert(),Un.copy(n.p).sub(e.position).applyQuaternion(oa),Nn.copy(n.axis).applyQuaternion(oa),Fn.copy(n.fwd).applyQuaternion(oa);let L=Un.y-g,u=lr(1.6-L),d=Math.abs(Fn.x)*o.hw+Math.abs(Fn.z)*o.hl,E=Un.x*Fn.x+Un.z*Fn.z,y=-E,C=Math.sqrt(.6*g),R=a.bite=Math.max(a.bite,u*Math.max(0,Math.min(1,(C+.9-y+d)/(2*d+.9)))),S=a.c.state===1;S&&y+d<.4&&(a.slam||(a.hold=[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z]),a.slam=Math.min(1,a.slam+t/.15));let[c,v,I]=a.slam?a.hold:[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z],P=a.slam*a.slam,N=.85/(1+o.w*.22)*lr(R*3)*u,q=Math.sin(N),O=Math.cos(N),W=(o.hl>4?.95:.55)*lr(R*1.5-.15)*(1-P),V=Math.sin(W),j=Math.cos(W);for(let B=0,Q=0;B<b;B++,Q+=3){let Y=s[Q],Z=s[Q+1],ie=s[Q+2],ue=Y*Fn.x+ie*Fn.z-E,qe=Y*c+ie*v-I,k=Math.abs(qe)-A,G=p[B],K=Z,fe=0,oe=0;if(ue>C){let ce=ue-C;K=Z*O+ce*q,fe=ce*(O-1)-Z*q}k>0&&W>0&&(oe=Math.max(k*(j-1)-K*V,.05*Z-k)*Math.sign(qe),K=K*j+k*V);let Ce=ue+fe-.35;if(Ce<g&&Ce>-g){let ce=Ce<=0?L:Un.y-Math.sqrt(T-Ce*Ce);k>0&&(ce+=k*2.4),ce<G&&(ce=G),ce<_[B]&&(_[B]=ce)}if(P&&_[B]>G){let ce=G+(Math.max(Z,G)-G)*(1-P);ce<_[B]&&(_[B]=ce)}K>_[B]&&(K=_[B]);let je=Z>.15&&K<Z?1-K/Z:0,Re=.3*je+fe;ue<0&&ue>-2.6&&S&&(K+=.45*je*Math.sin(-ue*1.208)*u),M[Q]=Y*(1+.22*je)+f[Q]*.15*je+Fn.x*Re+c*oe,M[Q+1]=K,M[Q+2]=ie*(1+.15*je)+f[Q+2]*.15*je+Fn.z*Re+v*oe}return e.geometry.attributes.position.needsUpdate=!0,y<-d-2.7&&(a.slam===1||!S)&&(a.out=!0),y}function cs(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function cr(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let f=0,p=0;f<s;f++,p+=3){let _=n*(t?Math.max(.35,1+t*r[p]):1);r[p]=r[p]*(1-.1*_)+o[p]*.17*_,r[p+1]=r[p+1]*(1-.2*_)+o[p+1]*.15*_,r[p+2]=r[p+2]*(1-.07*_)+o[p+2]*.17*_}e.geometry.attributes.position.needsUpdate=!0}function fs(e){let t=new l.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),f=(V,j,B)=>{let Q=new l.InstancedBufferAttribute(j,B);return Q.setUsage(l.DynamicDrawUsage),t.setAttribute(V,Q),Q},p=f("ip",r,4),_=f("ic",o,4),M=f("ix",s,2);t.instanceCount=420;let b=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));b.frustumCulled=!1,b.renderOrder=5,e.add(b);let g=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),A=0,T=260,L=new l.InstancedMesh(new i.BoxGeometry(.07,.07,1),new l.MeshBasicMaterial({toneMapped:!1}),T);L.frustumCulled=!1,e.add(L);let u=Array.from({length:T},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),d=0,E=new l.Object3D,y=new i.Color,C=new i.Vector3;for(let V=0;V<T;V++)L.setColorAt(V,y.set(16777215));let R=new i.BoxGeometry(1,.07,.8,4,1,3),S=R.attributes.position;for(let V=0;V<S.count;V++){let j=S.getX(V),B=S.getZ(V);S.setY(V,S.getY(V)+.16*Math.sin(j*4+B*3)+.1*Math.cos(B*7))}let c=new l.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=V=>new l.MeshStandardMaterial({metalness:.3,roughness:.45,...V}),I=(V,j,B,Q,Y)=>{let Z=new l.InstancedMesh(V,j,B);Z.frustumCulled=!1,Z.castShadow=!0,e.add(Z);for(let ie=0;ie<B;ie++)Z.setColorAt(ie,y.set(16777215));return{mesh:Z,rad:Q,bounce:Y,i:0,a:Array.from({length:B},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new l.Euler,w:new i.Vector3,s:1}))}},P={wheel:I(c,v({color:2369582,roughness:.9}),60,.42,.62),plate:I(R,v({flatShading:!0}),130,.12,.35),glass:I(new l.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:I(new l.IcosahedronGeometry(.34,1),new l.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:I(new i.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3),coin:I(new l.CylinderGeometry(.62,.62,.16,16),v({color:16762394,emissive:9067008}),110,.1,.45)},N=V=>(Math.random()-.5)*2*V,q=new i.Matrix4().makeScale(0,0,0),O=!0,W={puff(V,j,B,Q,Y,Z,{to:ie=Z,add:ue=0,a:qe=.8,up:k=0}={}){let G=g[A++%420];G.p.copy(V),G.v.copy(j),G.life=G.max=B,G.s=Q,G.g=Y,G.c.set(Z),G.c2.set(ie),G.add=ue,G.a=qe,G.up=k,G.r=Math.random()*6},spark(V,j,B,Q,Y=16760906){for(let Z=0;Z<j;Z++){let ie=u[d%T];ie.p.copy(V),ie.v.set(N(1),Math.random()*.9,N(1)).normalize().multiplyScalar(B*(.3+Math.random()*.8)).add(Q),ie.life=.35+Math.random()*.5,L.setColorAt(d%T,y.set(Y)),d++}L.instanceColor.needsUpdate=!0},junk(V,j,B,Q,Y,Z=1,ie=2.4){let ue=P[V],qe=ue.i++%ue.a.length,k=ue.a[qe];k.p.copy(j),k.v.set(B.x+N(Q),B.y+Math.random()*Q,B.z+N(Q)),k.w.set(N(14),N(10),N(14)),k.r.set(N(3),N(3),N(3)),k.life=ie,k.s=Z,Y!=null&&(ue.mesh.setColorAt(qe,y.set(Y)),ue.mesh.instanceColor.needsUpdate=!0)},fire(V,j,B=1){let Q=new i.Vector3;for(let Y=0;Y<9*B;Y++)C.set(N(6),4+Math.random()*9,N(6)).addScaledVector(j,.75),Q.set(N(2.6*B),Math.random()*2,N(2.6*B)).add(V),W.puff(Q,C,1+Math.random()*.9,1.6*B,4.5*B,5722187,{to:10130574,a:.32,up:3});for(let Y=0;Y<18*B;Y++)C.set(N(1),Math.random()*1.1,N(1)).normalize(),Q.copy(C).multiplyScalar(Math.random()*1.7*B).add(V),C.multiplyScalar(5+Math.random()*12).add(j),W.puff(Q,C,.4+Math.random()*.5,1.2*B,2.6*B,Y%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(V,j,B){let Q=!1;for(let Z=0;Z<420;Z++){let ie=g[Z];if(ie.life>0){Q=!0,ie.life-=V;let ue=Math.max(0,ie.life/ie.max);ie.v.multiplyScalar(Math.exp(-1.8*V)),ie.v.y+=ie.up*V,ie.p.addScaledVector(ie.v,V),y.copy(ie.c2).lerp(ie.c,ue),r[Z*4]=ie.p.x,r[Z*4+1]=ie.p.y,r[Z*4+2]=ie.p.z,r[Z*4+3]=ie.s+ie.g*(1-ue),o[Z*4]=y.r,o[Z*4+1]=y.g,o[Z*4+2]=y.b,o[Z*4+3]=ie.a*Math.min(1,ue*2),s[Z*2]=ie.r+(1-ue),s[Z*2+1]=ie.add}else r[Z*4+3]=0}(Q||O)&&(p.needsUpdate=_.needsUpdate=M.needsUpdate=!0),O=Q;let Y=!1;for(let Z=0;Z<T;Z++){let ie=u[Z];ie.life>0?(ie.on=!0,ie.life-=V,ie.v.y-=24*V,ie.p.addScaledVector(ie.v,V),E.position.copy(ie.p),E.lookAt(C.copy(ie.p).add(ie.v)),E.scale.set(1,1,Math.min(1.6,ie.v.length()*.035)),E.updateMatrix(),L.setMatrixAt(Z,E.matrix),Y=!0):ie.on!==!1&&(ie.on=!1,L.setMatrixAt(Z,q),Y=!0)}Y&&(L.instanceMatrix.needsUpdate=!0);for(let Z in P){let ie=P[Z],ue=!1;for(let qe=0;qe<ie.a.length;qe++){let k=ie.a[qe];if(k.life>0){k.on=ue=!0,k.life-=V,k.v.y-=26*V,k.p.addScaledVector(k.v,V),k.r.x+=k.w.x*V,k.r.y+=k.w.y*V,k.r.z+=k.w.z*V;let G=j.y(k.p.x,-k.p.z);G!=null&&k.p.y<G+ie.rad*k.s&&k.p.y>G-6&&(k.p.y=G+ie.rad*k.s,k.v.y<0&&(k.v.y*=-ie.bounce),k.v.x*=.86,k.v.z*=.86,k.w.multiplyScalar(.72),Math.abs(k.v.y)<1.2&&(k.v.y=0,k.r.x*=.7,k.r.z*=.7)),E.position.copy(k.p),E.rotation.copy(k.r),E.scale.setScalar(k.s*Math.min(1,k.life*2.5)*Math.max(0,Math.min(1,(k.p.distanceTo(B)-5)/7))),E.updateMatrix(),ie.mesh.setMatrixAt(qe,E.matrix)}else k.on!==!1&&(k.on=!1,ue=!0,ie.mesh.setMatrixAt(qe,q))}ue&&(ie.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let V of g)V.life=0;for(let V of u)V.life=0;for(let V in P)for(let j of P[V].a)j.life=0}};return W}var ui=90;function ds(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],a=[],r=[];t.forEach(([L,u])=>{for(let d=0;d<30;d++){let E=d/30*Math.PI*2,y=1+.13*Math.sin(E*3+1)+.1*Math.sin(E*5+2)+.08*Math.sin(E*8);a.push(Math.cos(E)*L*y,u,Math.sin(E)*L*y)}});for(let L=0;L<t.length-1;L++)for(let u=0;u<30;u++){let d=L*30+u,E=L*30+(u+1)%30;r.push(d,E,d+30,E,E+30,d+30)}let o=new i.BufferGeometry;o.setAttribute("position",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o.computeVertexNormals();let s=new l.InstancedMesh(o,new l.MeshStandardMaterial({roughness:.08,metalness:0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ui);s.frustumCulled=!1,s.receiveShadow=!0,e.add(s);let f=new l.Object3D,p=new i.Color,_=new l.Quaternion,M=new i.Vector3(0,1,0),b=new i.Matrix4().makeScale(0,0,0),g=Array.from({length:ui},()=>({on:!1,p:new i.Vector3,n:new i.Vector3,flow:new i.Vector3})),A=0,T=!0;for(let L=0;L<ui;L++)s.setMatrixAt(L,b),s.setColorAt(L,p.set(16777215));return{mesh:s,add(L,u,d,E,y,C,R,S=1,c=!1){let v=A++%ui,I=g[v];I.on=!0,I.quick=c,I.t=c?9:0,I.p.set(L,u,d),I.n.set(E.x,E.y,E.z),I.flow.set(0,y,-1).normalize(),I.size=R,I.long=S,I.yaw=c?0:Math.random()*6.28,I.h=.7+Math.random()*.6,s.setColorAt(v,p.set(C)),s.instanceColor.needsUpdate=!0,c&&this.put(v,I)},put(L,u){let d=1-Math.exp(-7*u.t),E=Math.min(1,u.t/2.5),y=u.size*(.15+.7*d+.15*E);f.position.copy(u.p).addScaledVector(u.flow,u.quick?0:u.size*E*.5).addScaledVector(u.n,.05),f.quaternion.setFromUnitVectors(M,u.n).multiply(_.setFromAxisAngle(M,u.yaw)),f.scale.set(y,u.quick?.6:1+u.h*(1-E)*d,y*u.long),f.updateMatrix(),s.setMatrixAt(L,f.matrix),T=!0},update(L){for(let u=0;u<ui;u++){let d=g[u];d.on&&d.t<2.5&&(d.t+=L,this.put(u,d))}T&&(s.instanceMatrix.needsUpdate=!0,T=!1)},clear(){for(let L=0;L<ui;L++)g[L].on=!1,s.setMatrixAt(L,b);T=!0,A=0}}}var Te=e=>document.getElementById(e),Mt=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),en=(e,n,t)=>Math.max(n,Math.min(t,e)),Qe=e=>(Math.random()-.5)*2*e,pn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),Nt=new qi({canvas:Te("view"),antialias:!0,powerPreference:"high-performance"});Nt.shadowMap.enabled=!0;Nt.shadowMap.type=i.PCFShadowMap;Nt.toneMapping=i.NoToneMapping;var It=new l.Scene,pt=new i.PerspectiveCamera(60,1,.5,3200),Rs=new i.Mesh(new l.SphereGeometry(2900,32,20),na);It.add(Rs);It.fog=new l.Fog(16777215,200,1500);var da=new l.HemisphereLight(16777215,16777215,1.5),un=new l.DirectionalLight(16777215,3);un.castShadow=!0;un.shadow.mapSize.set(1024,1024);Object.assign(un.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});un.shadow.bias=-8e-4;un.shadow.normalBias=.06;It.add(da,un,un.target);var xr=new l.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),bs=new l.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});xr.userData.keep=bs.userData.keep=!0;var he={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0,music:1},Ct="load",Fi=!1,Sn=1,fr=null,ze,ct,w,$t,Xe,Ln,Ui=0,As=0,us=0,mr=0,Pn=[],On=new Set,Xn=[],ti=0,Rt=0,ua={x:0,v:0},va={x:0,v:0},Ea={x:0,v:0},ws=0,rn=0,dr=60,pa=0,Wn=0,ps=0,ha=0,Oi=Mt(),nt=Mt(),Pi=Mt(0,-.2,-1),vn=Mt(),ei=Mt(),dn=Mt(0,1,0),He=Mt(),Ve=Mt(),Hn=Mt(),vt=Mt(1,0,0),hs=Mt(0,0,-1),gi=Mt(0,1,0),hi=new l.Quaternion,ms=new i.Matrix4,En=new l.Object3D,lp=Go(Te("view"),()=>{Ue.unlock(),Ct==="ready"&&!Tn&&Ls()}),qn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function cn(e,n){let t=Te("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function kt(e,n){if(!n&&rn-ps<.9)return;ps=rn;let t=Te("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function xn(e){let n=e*(1+w.R*.25);va.v=Math.min(42,Math.max(n,va.v+n*.35)),Ea.v=Math.min(3,Math.max(Ea.v,e*.24))}function gr(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function cp(e){let n=na.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(He.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.space?2:e.night?1:0,It.fog.color.set(e.haze),It.fog.near=e.near*2.4,It.fog.far=e.far*1.6,da.color.set(e.hemi),da.groundColor.set(e.bounce),da.intensity=e.lit?.[0]??(e.night?1.5:1.25),un.color.set(e.sun),un.intensity=e.lit?.[1]??(e.night?2.1:3.1);let t=new ii(Nt),a=new l.Scene,r=new i.Mesh(new l.SphereGeometry(50,32,20),na);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),fr?.dispose(),fr=t.fromScene(a,.03),It.environment=fr.texture,It.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function Mr(e){Sn=e,ct&&(It.remove(ct.group),ia(ct.group)),ze=(0,Ss.makeTrack)((0,Gn.level)(e)),ct=is(ze),It.add(ct.group),cp(ct.K),_r(),fp()}function fp(){let e=[...Pn,...ct.walls,...ct.signs];for(let a of ct.hazards)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Ln.add(w.x,w.y,-w.d-12,{x:0,y:1,z:0},0,16777215,1),Ln.update(.1);for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Pn.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});Nt.render(It,pt);for(let a of t)di(a,Ni(a.userData.c)),a.castShadow=!0;Nt.render(It,pt);for(let a of t)yi(a),a.material=a.userData.c.gold?Tr:xr;for(let a of e)a.frustumCulled=!0;Ln.clear(),Ar(0)}function ys(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(gi,He.set(n.n.x,n.n.y,n.n.z)).multiply(hi.setFromAxisAngle(gi,n.yaw))}var Mn=null,dp=on([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),up=new l.MeshLambertMaterial({vertexColors:!0}),pp=new i.Matrix4().makeScale(0,0,0);function hp(){Mn=new l.InstancedMesh(dp,up,w.cars.length),Mn.frustumCulled=!1;for(let e of w.cars)En.position.set(e.x,e.y,-e.d),En.quaternion.setFromUnitVectors(gi,He.set(e.n.x,e.n.y,e.n.z)).multiply(hi.setFromAxisAngle(gi,e.yaw)),En.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),En.updateMatrix(),Mn.setMatrixAt(e.i,En.matrix),Mn.setColorAt(e.i,mp.set(e.color)),e.far=!0;En.quaternion.identity(),It.add(Mn)}var mp=new i.Color;function gp(){Mn&&(It.remove(Mn),Mn.dispose(),Mn=null);for(let e of Pn)It.remove(e),yi(e);Pn=[],On.clear(),Xn.length=0}function Sr(){$t&&(It.remove($t),ia($t)),$t=rr(he.roll),It.add($t)}function _r(){gp(),Xe.clear(),Ln.clear(),Ui=mr=0,$t.userData.clear(),w=new Wt.Sim(ze,{...he.up},void 0),he.heavy&&(w.tons+=Bi),Ct="ready",ti=0,ws=0,Rt=0,pa=Wn=0;for(let n of[ua,va,Ea])n.x=n.v=0;for(let n of w.cars){let t=new i.Mesh(os(n.kind,n.color),n.gold?Tr:xr);t.castShadow=!0,t.userData.c=n,ys(t,n),t.visible=!1,It.add(t),Pn.push(t)}hp();for(let n of ct.signs)ct.group.remove(n),n.material.map.dispose(),n.material.dispose();ct.signs.length=0;for(let n of w.walls)n.sign=ct.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d);for(let n of w.hazards)n.need&&(n.sign=ct.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of ct.hazards)n.visible=!0;for(let n of w.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=ct.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of ct.walls)n.visible=!0;for(let n of ct.nums)n.color.set(16777215);ct.boss.visible=!0,Oi.set(w.x,w.y,-w.d),nt.copy(Oi),Pi.set(0,-.16,-1),ha=w.tons,wp(),Te("cheer").classList.remove("go"),Te("home").hidden=!1,Te("lv").hidden=Te("coins").hidden=Te("tons").hidden=!1,Te("tons").className=Di?"home logo":"home",Te("logo").hidden=!Di,Te("party").textContent="",Te("tb").innerHTML=bi(0,w.total),ma=0,qn(Te("lv"),"Level "+Sn),Hi(),Ta(),Hs(),xa();let e=Ut.UPS.find(n=>n.lv&&n.lv<=he.lv&&!he.up[n.id]);cn(e?`New upgrade: ${e.name}!`:Di&&ze.L.name||ze.L.tip,e?e.say+". The first one is free":Di&&ze.L.name?ze.L.tip:ze.L.parts?ze.L.parts[0].toUpperCase()+ze.L.parts.slice(1):he.up.brake?"Drag to steer, pull down to slow":matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),br(0,!0)}var Tr=new l.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),Cs=new l.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),Ni=e=>e.gold?Cs:bs;Tr.userData.keep=Cs.userData.keep=!0;var Di=!0,ma=0,vr=-9,Hi=()=>{delete Te("purse").dataset.to,qn(Te("purse"),pn(he.coins))},xa=()=>{Te("rolls").querySelector(".new").hidden=!Ut.ROLLS.some(e=>!he.own.includes(e.id)&&he.coins>=e.price)};function Ls(){Di=!1,Te("logo").hidden=!0,he.heavy&&(he.heavy=0,Bn()),Ct="run",Te("home").hidden=!0,Te("tons").className="",cn(""),Ue.tap(),w.v=17}var ln=e=>Hn.set(w.vx*.5,0,-w.v*e),ba=Mt(),Aa=Mt(),Kt=Mt(0,1,0),_p={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},vp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},Ma=e=>_p[e.kind]??0;function mi(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=ba,f=Aa,p=en((e.x-w.x)/w.W,-1,1);Kt.set(e.n.x,e.n.y,e.n.z);let _=Math.random(),M=(b,g,A,T)=>{for(let L=0;L<g;L++){_=(_+.382)%1;let u=_<.5+p*.35?1:-1;f.set(e.x,e.y,-e.d).addScaledVector(vt,u*w.W*(.85+Math.random()*.2)-p*w.W).addScaledVector(Kt,.3+Math.random()*e.K.h*.6),s.copy(vt).multiplyScalar(u*(5+Math.random()*9)*o).addScaledVector(Kt,(2.5+Math.random()*5.5)*o),s.z-=w.v*(.55+Math.random()*.3),s.x+=w.vx*.5,Xe.junk(b,f,s,1.5,b==="plate"&&L%4===3?2830392:A,T*(.6+Math.random()*.8))}};M("plate",n,e.color,r),M("glass",t,null,1+r*.5),M("brick",a,9068344,.8+r*.4)}function gs(e,n=1){let t=Pn[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=ba,s=Aa;ss(t);for(let f of a){s.fromArray(f).applyQuaternion(t.quaternion).add(t.position);let p=Math.sign(Ve.copy(s).sub(nt).dot(vt))||1;o.copy(vt).multiplyScalar(p*(6+Math.random()*7)*n).addScaledVector(Kt.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=w.v*(.6+Math.random()*.25),Xe.junk("wheel",s,o,1.5,null,r/.42)}}var Sa=e=>ct.K.snow?16777215:ct.K.dust??e;function _s(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;Xe.puff(He.set(e.x,e.y,-e.d).addScaledVector(vt,r*Math.min(w.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(Kt.set(e.n.x,e.n.y,e.n.z),.3),Ve.copy(vt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(Kt,.8+Math.random()).add(Hn.set(0,0,-w.v*.35)),.5,.9*t,2.6*t,Sa(12891030),{a:.3})}}function ga(e,n,t){for(let a of[-1,1])Xe.spark(He.set(e.x,e.y,-e.d).addScaledVector(vt,a*Math.min(w.W,e.ex)).addScaledVector(Kt.set(e.n.x,e.n.y,e.n.z),.35),n,6,Ve.copy(vt).multiplyScalar(a*11).addScaledVector(Kt,4).add(Hn.set(0,0,-w.v*.6)),t)}var Ps=(e,n)=>{for(let t=0;t<n;t++)$t.userData.stick(t%5===4?2830392:e.color,(e.x-w.x)/w.W+Qe(Math.min(.75,e.ex/w.W*.8)),w.spin+Math.PI+Qe(.35),.8+e.K.w*.03)},Ep=e=>{let n=2*Math.min(e.ex,w.W);return(!e.ramp||!e.K.need||w.tons>=e.K.need)&&w.W+e.ex-Math.abs(e.x-w.x)>.3*n&&w.y-w.R<e.y+e.K.h*.85};function xp(e,n){if(e.K.goo)return;let t=Pn[e.i].userData,a=Ma(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(mi(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),Ps(e,2),ga(e,3),a>.5&&(xn(4*a*r),_s(e,2,1+a*.6))):mi(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,_s(e,a?6+a*6:2,1+a*.9),a>.5&&(xn(11*a*r),Ue.slam(a)))}var Ds=e=>e.K.goo===1?e.color:e.K.goo;function Mp(e,n=1){let t=Ds(e),a=ba,r=Aa;Kt.set(e.n.x,e.n.y,e.n.z);for(let s=0;s<15*n;s++){let f=s%2?1:-1,p=s%5===4;r.set(e.x,e.y,-e.d).addScaledVector(vt,f*e.ex*(.4+Math.random()*.8)).addScaledVector(Kt,.4+Math.random()*1.4),a.copy(vt).multiplyScalar(f*(p?2+Math.random()*3:6+Math.random()*11)).addScaledVector(Kt,p?11+Math.random()*6:3+Math.random()*6),a.z-=w.v*(.45+Math.random()*.4),Xe.junk("blob",r,a,1.5,t,.6+Math.random()**2*1.7)}for(let s=0;s<5;s++)Xe.puff(r.set(e.x+Qe(e.ex),e.y+.8,-e.d),a.copy(vt).multiplyScalar(Qe(9)).addScaledVector(Kt,2+Math.random()*3).add(Hn.set(0,0,-w.v*.5)),.4,1,3,t,{a:.4});let o=ze.slope(e.d);Ln.add(e.x,e.y,-e.d,e.n,o,t,3.1+Math.random()*.9,1.15);for(let s=0;s<3;s++){let f=e.x+Qe(5.5),p=e.d+1+Qe(4),_=ze.y(f,p);_!=null&&Ln.add(f,_,-p,e.n,o,t,.5+Math.random()*.8)}As=t,Ui=1.1}function vs(e,n=1){if(e.K.crisp?Ue.crisp():Ue.splat(),!Gn.SWEETS.includes(e.kind)){Mp(e,n),n===1&&(Es(e,6),mi(e,{plate:e.K.crisp||e.kind==="melon"?4:2}));return}let t=ba,a=Aa;Kt.set(e.n.x,e.n.y,e.n.z);for(let r=0;r<22*n;r++){let o=r%2?1:-1;a.set(e.x,e.y,-e.d).addScaledVector(vt,o*e.ex*(.3+Math.random()*.8)).addScaledVector(Kt,.4+Math.random()*1.8),t.copy(vt).multiplyScalar(o*(4+Math.random()*11)).addScaledVector(Kt,4+Math.random()*9),t.z-=w.v*(.45+Math.random()*.4),Xe.junk(r%3?"brick":"glass",a,t,1.5,r%4===3?16777215:e.color,.45+Math.random()*.8)}for(let r=0;r<6;r++)Xe.puff(a.set(e.x+Qe(e.ex),e.y+.8,-e.d),t.copy(vt).multiplyScalar(Qe(9)).addScaledVector(Kt,2+Math.random()*3).add(Hn.set(0,0,-w.v*.5)),.45,1,3,r%2?16777215:e.color,{a:.45});n===1&&Es(e,3)}var Es=(e,n)=>{for(let t=0;t<n;t++)$t.userData.stick(Ds(e),en((e.x-w.x)/w.W+Qe(.32),-.95,.95),w.spin+Math.PI+Qe(.9),1.1+Math.random()*.9)};function Sp(e){if(Ui<=0||(Ui-=e,!w.ground||w.phase!=="run"||(us+=w.v*e)<1.5))return;us=0;let n=en(Ui/1.1,0,1),t=w.d-.6,a=nt.x+Qe(w.W*.12),r=ze.y(a,t);if(r==null)return;let o=w.W*(.25+.65*n);Ln.add(a,r,-t,w.n,ze.slope(t),As,o,(2.3+Math.random()*.8)/o,!0)}function ur(e,n,t,a,r,o,s="brick"){let f=ln(o?.65:.4).clone();for(let p=0;p<40;p++)He.set(e+Qe(a),n+Qe(a),t+Qe(a)),Ve.copy(f),Ve.x+=Math.sign(He.x-w.x||1)*(5+Math.random()*9),Ve.y+=2+Math.random()*6,Xe.junk(s,He,Ve,5,r[p%r.length],.7+Math.random()*1.1)}var Ci={};function Tp(e){let n=Math.max(0,w.t-Wt.STEP+(Ct==="ready"?Wt.STEP:ti));for(let t of w.hazards){let a=ct.hazards[t.i],r=t.d-w.d,o=Math.abs(r)<t.reach;if(t.need){if(a.visible=!t.state&&r>-45,!a.visible){t.sign.visible=!1;continue}let s=(0,Wt.swing)(t,n);w.place(Object.assign(Ci,t),n),t.type==="ball"?a.userData.swing.rotation.z=Math.asin(s/t.L):(a.children[0].position.set(Ci.x,Ci.y,-t.d),a.children[0].rotation.z=-s/t.r),t.sign.position.set(Ci.x,Ci.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let s=a.userData.magnet,f=o&&Ct==="run"?1:0;s.rotation.z=Math.sin(rn*38)*.05*f,f&&e&&Math.random()<.7&&(He.copy(nt).addScaledVector(vt,t.side*w.W),Ve.copy(s.position).sub(He),Xe.spark(He,2,5,Hn.copy(Ve).multiplyScalar(1.6).add(ln(.9)),10473727))}}for(let t of w.walls)if(t.amp&&!t.state){let a=ze.cx(t.d)+(0,Wt.swing)(t,n);ct.walls[t.i].position.x=a,t.sign.position.x=a}}function Is(e){let n=e.c,t=n&&Pn[n.i];if(e.type==="boost")Ue.boost(e.f),kt(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),Rt=.2+e.f*.4;else if(e.type==="coin")Ue.coin(e.n),Xe.spark(He.set(e.o.x,e.o.y,-e.o.d),4,7,ln(.8),16767050);else if(e.type==="pad")Ue.pad(),Rt=Math.max(Rt,.35),Xe.spark(He.copy(nt).addScaledVector(dn,-w.R+.2),16,14,ln(.7),7323903);else if(e.type==="strip")Ue.pad();else if(e.type==="slick")Ue.slip(),kt(w.grip>.4?"Grip holds!":ct.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Ue.magnet(),kt("Magnet!",!0),Rt=Math.max(Rt,.3);else if(e.type==="slam"){Ue.blast(e.n),Rt=Math.max(Rt,.7);for(let a=0;a<26;a++){let r=a/26*6.283,o=nt.x+Math.cos(r)*w.W,s=nt.z+Math.sin(r)*w.R;Ve.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-w.v*.55),Xe.puff(He.set(o,w.y-w.R+.5,s),Ve,.55,1.3,3.4,a%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&kt(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let a=e.h;if(e.ok){if(a.type==="ball")ur(a.x,a.y,-a.d,a.r,[3817289,16726815,2303533,5857388],!0,"plate"),Ue.wall(),Ue.clang();else{ur(a.x,a.y,-a.d,a.r,ct.K.snow?[16777215,15135999,13625079]:{beach:[16726862,16777215,2068479,16761370],orange:[16747028,16757575,16773328],marble:[1616127,16777215,16732058,737198],asteroid:[9077928,6972552,11183300]}[ct.K.balls]??[9209208,7301213,10985360],!0),Ue.rock();for(let r=0;r<10;r++)Xe.puff(He.set(a.x+Qe(2),a.y+Qe(1.5),-a.d),Ve.set(Qe(7),3,-w.v*.5),.7,1.8,4.5,Sa(12891030),{a:.6})}xn(9),Rt=Math.max(Rt,.6),kt(a.type==="ball"?"Wrecked it!":"Smash!",!0)}else Ue.bonk(),Rt=1,kt("Too heavy!",!0),Xe.spark(He.copy(nt).lerp(Ve.set(a.x,a.y,-a.d),.5),30,20,ln(.4))}else if(e.type==="crush"&&n.K.goo)di(t,Ni(n)),t.visible=!0,On.add(t),vs(n),xn(4.5),kt(n.kind==="loo"?"Eww!":n.K.crisp?"Crunch!":"Splat!"),e.combo%10===0&&kt(e.combo+" in a row!",!0);else if(e.type==="crush"){di(t,Ni(n)),t.visible=!0,On.add(t);let a=Ma(n),r=n.ramp&&e.combo%10===0;if(Ue.crush(n.K.w,e.combo,a),xn(n.ramp?3.2+n.K.w*.2+a*10:2),gs(n,1+a*.3),ga(n,3+Math.round(a*9)),Ps(n,3+Math.round(a*6)),mi(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold)kt("Gold! +25",!0),ga(n,14,16767050),xn(7);else if(a>.5&&n.ramp){let o=n.prize&&w.cars.filter(s=>s.prize&&(s.state===1||s.state===2)).length;kt(o?o+(o>1?" buses!":" bus!"):vp[n.kind]??"Boom!",!0)}else r&&(kt(e.combo+" in a row!",!0),xn(7),ga(n,12,16767050),mi(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&vs(n,.6),di(t,Ni(n)),On.delete(t),t.visible=!0,cr(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(w.x-n.x)*.5),Xn.push({m:t,c:n,v:Mt(n.fl.x,n.fl.y,-n.fl.d),w:Mt(Qe(5)-3,Qe(3),-n.fl.x*.4+Qe(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ue.bonk(),Rt=1,kt("Too heavy!",!0),Xe.spark(He.copy(nt),30,20,ln(.4))):(e.why==="clip"&&(Ue.clip(),Rt=Math.max(Rt,.35),Xe.spark(t.position,14,16,ln(.6))),gs(n),mi(n,{plate:2,glass:4}));else if(e.type==="boom")Ue.bang(),Rt=1.3,He.set(e.x,e.y,-e.d),Xe.fire(He,ln(.55).clone(),1.8),Xe.spark(He,40,28,ln(.5)),kt("Boom!",!0);else if(e.type==="wall"){let a=e.w;if(ct.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?Ue.wall():Ue.bonk(),Rt=e.ok?.8:1.1,a.steel){e.ok&&Ue.clang(),ur(a.x,a.y+a.h/2,-a.d,a.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),Xe.spark(He.copy(nt),26,20,ln(.6)),kt(e.ok?"Smash!":"Too heavy!",!0);return}let r=ln(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)He.set(a.x+Qe(a.hw),a.y+Math.random()*a.h,-a.d),Ve.copy(r),e.ok&&(Ve.x+=(He.x<w.x?-1:1)*(6+Math.random()*8)),Xe.junk("brick",He,Ve,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)Xe.puff(He.set(a.x+Qe(a.hw),a.y+Math.random()*3,-a.d),Ve.set(Qe(4),3,r.z*.5),.9,2,5,13214604,{a:.55});kt(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ue.land(e.hit),e.step&&(xn(5+e.hit*.45),vr=rn),Rt=Math.max(Rt,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;Xe.puff(He.set(nt.x+Math.cos(r)*w.W,w.y-w.R+.4,nt.z+Math.sin(r)*w.R),Ve.set(Math.cos(r)*9,1.5,Math.sin(r)*9-w.v*.4),.7,1.4,4,14274496,{a:.5})}Xe.spark(He.set(nt.x,w.y-w.R+.2,nt.z),18,16,ln(.6))}else if(e.type==="launch")cn("");else if(e.type==="row")ct.nums[e.r-1].color.set(16761370),Ue.row(e.r),kt("x"+e.mult,!0),Rt=Math.max(Rt,.4);else if(e.type==="stop")Ue.row(e.r),kt("x"+e.mult+"!",!0);else if(e.type==="tease"){Ue.tease();let a=w.edge;for(let r=0;r<2;r++)a=$t.userData.reach(w.spin+(ze.boss-w.miss-a-w.d)/w.R,w.R);w.reach=a}else e.type==="short"?(Ue.short(),kt((0,Wt.inches)(e.m)+" short!",!0)):e.type==="jackpot"?Rp():e.type==="over"&&Ue.win(e.r.stars)}function Rp(){ct.boss.visible=!1;let e=ze.endX,n=ze.deckY,t=-ze.boss-7,a=16761370;for(let r=0;r<230;r++){let o=r*2.4,s=Math.random(),f=Math.cos(o),p=Math.sin(o),_=r<110;He.set(e+f*(_?5*s:7),n+1+Math.random()*13,t+p*(_?5*s:7)),Ve.set(f*(6+s*15),7+Math.random()*15,p*9-w.v*.5),_?Xe.junk("coin",He,Ve,4,null,.8+s*.7,7):Xe.junk("plate",He,Ve,4,r%5?a:16730911,1.2+s*1.9,5)}for(let r=0;r<40;r++)Ve.set(Qe(16),4+Math.random()*10,Qe(10)-w.v*.4),Xe.puff(He.set(e+Qe(5),n+Math.random()*12,t+Qe(5)),Ve,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)Xe.spark(He.set(e,n+3+r*3,t),40,34,ln(.4),16767050);for(let r=0;r<12;r++)Ln.add(e+Qe(r&&10),n,t+Qe(r&&9),gi,0,a,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)$t.userData.stick(a,Qe(.95),w.spin+Qe(3.1),1.5);Ue.jackpot(),xn(16),Rt=1.4,kt("Jackpot! x5",!0)}function bp(){Ct="end";let e=w.result,n=he.stars[Sn]??0,t=he.coins;he.coins+=e.paid,e.stars>n&&(he.stars[Sn]=e.stars),e.stars&&Sn>=he.lv&&(he.lv=Sn+1),e.paid>he.best&&(he.best=e.paid,tn.score(e.paid)),Bn(),cn("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;Rr(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${bi(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*(0,Wt.perfect)(ze.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${an.speed}${Math.round((w.endV||w.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${(0,Wt.inches)(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${pn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Fs()?`<button class="btn ad" data-a="double">${an.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&er(e.jackpot?110:e.stars*18),tr(Te("won"),e.paid,pn),e.paid&&Us(t,he.coins)}function Us(e,n){tr(Te("purse"),n,pn,e,1300),Vo(document.querySelector(".pay .coin"),t=>{nr(Te("coins")),t%2===0&&Ue.coin(t/2)})}var Bn=()=>{he.t=Date.now(),tn.save(he)},Bi=20,Ns=0,_a=!1,Er=!1,pr=!1,Fs=()=>tn.hasAds()&&performance.now()>=Ns;async function Os(e,n,t){if(_a)return;_a=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await tn.rewardAd(e)}catch{Ns=performance.now()+9e4}_a=!1,r?(Er=!0,t(),Bn(),Ue.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function xs(e){if(pr)return;pr=!0;let n=Er||_a||!tn.hasAds()||Sn===1&&he.lv<=2;Er=!1,Te("fade").classList.add("on"),n||await Promise.race([tn.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!Fi&&++a>15&&(clearInterval(r),t())},100)})]),pr=!1,Gs(e)}function Hs(){let e=Te("heavy");e.hidden=!(he.lv>1&&(he.heavy||Fs())),e.disabled=!!he.heavy,e.innerHTML=he.heavy?`<span>+${Bi} tons<br>this run</span>`:`${an.film}<span>Watch ad:<br>+${Bi} tons</span>`}Te("heavy").onclick=()=>{Ue.unlock(),Ue.tap(),Os("heavy-start",Te("heavy"),()=>{he.heavy=1,Ct==="ready"&&(w.tons+=Bi,Xe.spark(nt,30,14,Mt(0,5,0)),Rt=.5,Hs())})};function Ap(e){let n=w.result;Os("double-coins",e,()=>{let t=he.coins;he.coins+=n.paid,Us(t,he.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${pn(n.paid)} coins added</span>`)})}var Tn="";function Rr(e,n,t="result"){let a=Te("sheet");Tn=t,Te("party").textContent="",Te("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,Te("home").hidden=!0,Te("tons").hidden=!0,cn(""),a.style.animation="none",a.offsetWidth,a.style.animation="",Te("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function wp(){Te("sheet").hidden=!0,Tn=""}function Ta(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${pn(n)}</span>`:'<span class="cost free">Free!</span>';Te("ups").classList.toggle("six",he.lv>1),Te("ups").innerHTML=Ut.UPS.filter(n=>!n.lv||he.lv>1).map(n=>{let t=he.up[n.id],a=(0,Ut.price)(n.id,t),r=he.coins>=a;return n.lv>he.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${an.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${a===1/0?" disabled":""}>${an[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${a===1/0?" disabled":""}>${an[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`}).join("")+(he.lv>1&&!he.up.brake?`<button data-brake class="wide ${he.coins>=Ut.BRAKE?"can":""}">${he.coins>=Ut.BRAKE?an.brake:an.lock}<b>Brakes</b><small>Pull down to slow</small>${e(Ut.BRAKE)}</button>`:"")}Te("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Ue.unlock(),n.dataset.lock){let s=Ut.UPS.find(f=>f.id===n.dataset.lock);Ue.no(),cn(`${s.name} unlocks at level ${s.lv}`,s.say);return}if("brake"in n.dataset){if(he.coins<Ut.BRAKE){Ue.no(),cn(`${pn(Ut.BRAKE-he.coins)} more coins needed`,"Brakes let you pull down to slow the roll");return}he.coins-=Ut.BRAKE,he.up.brake=1,w.up={...he.up},Ue.buy(),Bn(),cn("Brakes unlocked!","Pull down, or hold the down arrow, to slow the roll");for(let s of[-1,1])Xe.spark(He.copy(nt).addScaledVector(vt,s*w.W),22,10,Mt(s*5,3,4));xn(5),Hi(),xa(),Ta();return}let t=n.dataset.up,a=(0,Ut.price)(t,he.up[t]);if(he.coins<a){Ue.no(),cn(`${pn(a-he.coins)} more coins needed`,"Crush more cars to earn them");return}he.coins-=a,he.up[t]++,Ue.buy(),Bn();let r=Te("hint").innerHTML;w=Object.assign(w,{up:{...he.up}});let o=new Wt.Sim(ze,{...he.up});w.tons=o.tons+(he.heavy?Bi:0),w.vmax=o.vmax,w.wide=o.wide,w.grip=o.grip;{let s=Ut.UPS.find(f=>f.id===t);s.lv&&cn(`${s.name}: ${s.is(he.up[t])}`,s.say)}if(t==="weight")Xe.spark(nt,24,12,Mt(0,4,0)),Rt=.3;else if(t==="wide")for(let s of[-1,1])Xe.spark(He.copy(nt).addScaledVector(vt,s*w.R*w.wide),22,10,Ve.copy(vt).multiplyScalar(s*9),8382975);else t==="slam"?Is({type:"slam",n:0,r:w.W+(0,Ut.SLAM)(he.up.slam)}):t==="grip"&&Xe.spark(He.copy(nt).setY(w.y-w.R+.3),30,9,Mt(0,3,4),16757575);xn(5),Hi(),xa(),Ta(),Te("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var hr={};function yp(e){if(hr[e])return hr[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new l.Scene,r=rr(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new l.DirectionalLight(16777215,3.2),f=Nt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new l.HemisphereLight(16777215,12110056,2)),a.environment=It.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),Nt.setViewport(0,0,220/f,190/f),Nt.setScissor(0,0,220/f,190/f),Nt.setScissorTest(!0),Nt.render(a,o),t.drawImage(Nt.domElement,0,Nt.domElement.height-190,220,190,0,0,220,190),Nt.setScissorTest(!1),Nt.setViewport(0,0,innerWidth,innerHeight),ia(r),hr[e]=n}function Bs(){let e=Ut.ROLLS.every(n=>he.own.includes(n.id));Rr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${Ut.ROLLS.map(n=>{let t=he.own.includes(n.id);return`<button data-roll="${n.id}" class="${he.roll===n.id?"on":t?"own":he.coins>=n.price?"can":""}"><span></span>${n.name}<b>${he.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${pn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Te("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(yp(n.dataset.roll))}function Cp(){let e=Math.max(1,he.lv-199),n=Object.values(he.stars).reduce((t,a)=>t+a,0);Rr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:he.lv-e+1},(t,a)=>he.lv-a).map(t=>{let a=he.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Sn?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function Gs(e){let n=Te("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function Vs(e,n){Ue.unlock(),Ue.tap(),e==="double"?Ap(n):e==="again"?xs(_r):e==="close"?(Tn==="rolls"&&Sr(),_r()):e==="next"&&xs(()=>Mr(Sn+1))}Te("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return Vs(n.dataset.a,n);if(n.dataset.lv){Ue.tap(),Gs(()=>Mr(+n.dataset.lv));return}let t=Ut.ROLLS.find(r=>r.id===n.dataset.roll);if(!t)return;if(he.own.includes(t.id))Ue.tap();else{if(he.coins<t.price){Ue.no(),n.querySelector("b").textContent=`${pn(t.price-he.coins)} to go`;return}he.coins-=t.price,he.own.push(t.id),Ue.buy()}he.roll=t.id,Bn(),Sr(),Hi();let a=Te("in").scrollTop;Bs(),Te("sheet").style.animation="none",Te("in").scrollTop=a});var ks=()=>{Te("tune").innerHTML=an[he.music?"music":"noMusic"],Te("tune").setAttribute("aria-pressed",!!he.music)};Te("tune").onclick=()=>{Ue.unlock(),Ue.tap(),he.music=he.music?0:1,Bn(),ks()};Te("rolls").onclick=()=>{Ue.unlock(),Ue.tap(),cn(""),Bs()};Te("levels").onclick=()=>{Ue.unlock(),Ue.tap(),cn(""),Cp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Tn&&Tn!=="result"&&Vs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;Ct==="ready"&&!Tn?(Ue.unlock(),Ls()):Te("sheet").querySelector(".main")?.click()}});var la=0,Li=0,ca=0;function br(e,n){rn+=e,ct.tick?.(rn);let t=pt.aspect>1,a=w.R,r=w.phase==="fly",o=w.phase==="deck"||w.phase==="over",s=Tn==="rolls";He.set(w.d<=ze.len?(ze.mid(w.d+16)-ze.mid(w.d))/16:0,w.d<=ze.len?(ze.line(Math.min(ze.len,w.d+90))-ze.line(w.d))/Math.min(90,Math.max(1,ze.len-w.d))*.9:-.08,-1).normalize(),r&&(He.y=en(w.vy/w.v,-.35,.1)),Pi.lerp(He.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize(),ca+=((ze.stepped(w.d+60)||ze.stepped(w.d)?1:0)-ca)*(n?1:1-Math.exp(-1.5*e));let f=ca*.7*(ze.line(Math.min(ze.len,w.d))+a-nt.y)*(w.d<=ze.len?1:0),p=o&&w.left!=null?en((125-w.left)/95,0,1):0;Wn+=((w.burst?.3:w.tease?1:p*.2)-Wn)*(1-Math.exp(-3.2*e)),pa+=((w.burst?1:w.tease?1.57:p?.2+p*(t?.7:.5):w.phase==="over"?.7:r?.42:o?.2:0)-pa)*(1-Math.exp(-(w.tease?3.6:p?2.4:1.6)*e));let _=pa+(Ct==="ready"?Math.sin(rn*.4)*.2+(s?.95:0):0);Li=n?0:Li+((w.tease&&!w.burst?zs(1-w.left/9):0)-Li)*(1-Math.exp(-4*e));let M=((t?8.5:11)+a*(t?3.8:4.6))*(1+Wn*(t?.15:.4)),b=((t?3.6:5)+a*(t?1.7:2.1))*(1-Wn*.72);Ve.copy(Pi).multiplyScalar(-M*(s?t?.95:1.15:1)).applyAxisAngle(gi,_),Ve.y+=b*(1+.3*ca),Ve.add(nt),Ve.y+=f,Ve.z-=Wn*(w.edge+(w.miss??1)),n?vn.copy(Ve):(vn.x+=(Ve.x-vn.x)*(1-Math.exp(-9*e)),vn.y+=(Ve.y-vn.y)*(1-Math.exp(-14*e)),vn.z=Ve.z);let g=ze.y(vn.x,-vn.z);if(g!=null&&vn.y<g+1.6&&(vn.y=g+1.6),ei.copy(nt),ei.y+=f,ei.addScaledVector(Pi,s?0:t?16-p*7:18-p*12),Wn>.001&&ei.lerp(He.set(nt.x,nt.y+(t?1:-1.5)*(1-Li),nt.z-w.edge-(w.miss??1)/2),Wn),ei.y+=s?t?-a*1.1:-a*2.7:t?.4:0,Ct==="ready"&&!s&&(ei.y-=t?innerHeight<520?3:1.2:1),pt.position.copy(vn),pt.lookAt(ei),Rt>.01){Rt*=Math.exp(-6*e);let u=Math.min(1,Rt)*.4;pt.position.x+=u*Math.sin(rn*47+1),pt.position.y+=u*Math.sin(rn*58)}pt.position.y-=gr(va,0,24,.42,e),pt.rotateZ(en(-w.steer*.035-(w.phase==="run"?w.n.x*.12:0),-.12,.12));let A=54+en(w.v-20,0,45)*.4+(w.boost&&w.v>45?9:0);dr+=(A-dr)*(n?1:1-Math.exp(-3*e));let T=Math.tan(dr*Math.PI/360);pt.fov=2*Math.atan(pt.aspect<1?Math.min(T*1.3,T/pt.aspect*.8):pt.aspect>2.2?T*.86:T),pt.fov=2*Math.atan(Math.tan(pt.fov/2)*(1-.55*Li))*180/Math.PI;let L=0;Ct==="ready"&&!s&&!Te("home").hidden?(pt.clearViewOffset(),pt.updateMatrixWorld(),Ve.copy(nt),Ve.y-=a,Ve.project(pt),L=en(((1-Ve.y)/2*innerHeight+14-Te("home").getBoundingClientRect().top)/innerHeight,0,.3)):(Ct==="ready"||Ct==="end")&&Tn&&(pt.clearViewOffset(),pt.updateMatrixWorld(),Ve.copy(nt).project(pt),L=en(((1-Ve.y)/2*innerHeight-Math.max(innerHeight*.14,(Te("sheet").offsetTop+24)/2))/innerHeight,0,.55)),la+=(L-la)*(n?1:1-Math.exp(-5*e)),la>.001?pt.setViewOffset(innerWidth,innerHeight,0,la*innerHeight,innerWidth,innerHeight):pt.clearViewOffset(),pt.updateProjectionMatrix(),Rs.position.copy(pt.position),un.target.position.copy(nt).addScaledVector(Pi,8),un.position.copy(un.target.position).add(He.set(...ct.K.sunP).normalize().multiplyScalar(90)),Te("streak").style.opacity=Ct==="run"?en((w.v-42)/26,0,.7):0}var zs=e=>(e=en(e,0,1),e*e*(3-2*e)),pi={p:Mt(),axis:Mt(),fwd:Mt(),R:1,W:1};function Ar(e){let n=w.R,t=w.W;dn.set(w.n.x,w.n.y,w.n.z),w.ground||dn.set(w.n.x*.3,1,0).normalize(),hs.set(en(w.vx/Math.max(12,w.v),-.5,.5)*.7+ze.turn(w.d),0,-1).normalize(),vt.crossVectors(hs,dn).normalize(),He.copy(dn),Ve.crossVectors(vt,He).normalize(),ms.makeBasis(vt,He,Ve),hi.setFromRotationMatrix(ms),e?$t.quaternion.slerp(hi,1-Math.exp(-16*e)):$t.quaternion.copy(hi);let a=en(gr(Ea,0,30,.4,e),-.05,.07);$t.position.copy(nt).addScaledVector(dn,en(ua.x,-.1,1)-n*a),$t.scale.set(t*(1+a*.6),n*(1-a),n*(1+a*.5)),$t.userData.spin.rotation.x=-w.spin+(e&&w.phase!=="over"?w.v/n*(Wt.STEP-ti):0),pi.p.copy(nt).addScaledVector(dn,Math.max(0,ua.x)),pi.axis.copy(vt),pi.fwd.copy(Ve).negate(),pi.R=n,pi.W=t;let r=w.d>ze.len-230,o=rn-vr<.34?Math.sin((rn-vr)/.34*Math.PI):0;for(let f of Pn){let p=f.userData.c;if(p.state===0){let _=p.d-w.d;f.visible=p.ramp?_<300&&_>-34:r&&_>-30,f.castShadow=_<60,p.far&&f.visible&&(p.far=!1,Mn.setMatrixAt(p.i,pp),Mn.instanceMatrix.needsUpdate=!0),(p.move||p.up)&&f.visible&&ys(f,p),o>0&&f.visible&&_>0&&_<34&&!f.userData.cap?(p.up=o*(1-_/40)*1.1,f.position.y+=p.up,f.rotateZ(p.up*(p.i%2?.16:-.16))):p.up=0,_>0&&_<p.ed+n+1.4&&e&&!f.userData.cap&&Ep(p)&&(di(f,Ni(p)),On.add(f))}else p.state===1&&f.visible&&f.position.z>pt.position.z+12&&(f.visible=!1,On.delete(f),yi(f));p.sign&&(p.sign.visible=p.state===0&&f.visible&&p.d>w.d&&p.d-w.d<170,p.sign.position.x=p.x)}w.loot.forEach((f,p)=>{En.position.set(f.x,f.y,-f.d),En.rotation.set(0,rn*3+p*.35,0),En.scale.setScalar(f.got?0:1),En.updateMatrix(),ct.coins.setMatrixAt(p,En.matrix)}),w.loot.length||(ct.coins.visible=!1),ct.coins.instanceMatrix.needsUpdate=!0;for(let f of ct.signs)f.material.color.set(w.tons>=f.userData.need?8257370:16729139);for(let f of w.walls)f.state||(f.sign.visible=f.d-w.d<170&&f.d>w.d);let s=0;if(e)for(let f of On){let p=f.userData,_=p.c;if(_.state>1){On.delete(f);continue}if(!p.out){let M=ls(f,pi,e);_.state===1&&(xp(_,M),s=Math.max(s,(.14+_.K.h*.13+Ma(_)*.5)*(_.ramp?1:.6)*zs(1-(Math.abs(M)-_.ed*.6)/(_.ed*.4+2))))}if((p.slam>0?cs(f,e)&&p.out:p.out)&&(On.delete(f),_.state===1&&(f.castShadow=!1,Math.random()<.1&&!Ma(_)&&f.visible))){let M=Math.random()<.5?1:-1;Xn.push({m:f,c:_,v:Mt(M*(6+Math.random()*4),8+Math.random()*4,-w.v*.6),w:Mt(6+Math.random()*5,Qe(3),Qe(5)),hits:1,burn:0})}}gr(ua,s,55,.6,e);for(let f=Xn.length-1;f>=0;f--){let p=Xn[f],_=p.m;if(!_.userData.cap){Xn.splice(f,1);continue}p.v.y-=25*e,_.position.addScaledVector(p.v,e);let M=p.w.length()*e;M>1e-5&&_.quaternion.premultiply(hi.setFromAxisAngle(He.copy(p.w).normalize(),M));let b=ze.y(_.position.x,-_.position.z);if(!w.burst&&p.v.z<0&&-_.position.z>ze.boss-1.5&&-_.position.z<ze.boss+7&&Math.abs(_.position.x-ze.endX)<8&&_.position.y<ze.deckY+16&&(_.position.z=1.5-ze.boss,p.v.z*=-.35,p.v.x+=Qe(5),w.clang||(w.clang=!0,Ue.clang()),Xe.spark(_.position,10,12,Mt(0,3,6))),b!=null&&_.position.y<b+.5&&_.position.y>b-7&&p.v.y<0){_.position.y=b+.5,p.hits++;let g=-p.v.y;if(p.v.y*=-.34,p.v.x*=.7,p.v.z*=.72,p.w.multiplyScalar(.62),g>5&&(cr(_,.5),Xe.spark(_.position,7,9,He.copy(p.v).multiplyScalar(.5)),p.blow&&p.hits===1&&(p.burn=1.8,Ue.bang(.55),Xe.fire(Ve.copy(_.position),He.copy(p.v).multiplyScalar(.5).clone(),.9),p.v.y+=9)),g<2.5){Xn.splice(f,1);continue}}p.burn>0&&e&&(p.burn-=e,Math.random()<.8&&Xe.puff(He.copy(_.position).add(Ve.set(Qe(1),.6,Qe(1))),Ve.set(Qe(1),4,0).addScaledVector(p.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&Xe.puff(He,Ve.set(Qe(1),5,0).addScaledVector(p.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(_.position.z>pt.position.z+14||_.position.y<ze.deckY-90||_.position.distanceToSquared(pt.position)<40)&&(_.visible=!1,Xn.splice(f,1),yi(_))}if(e&&w.ground&&w.phase==="run"&&w.v>10&&(Math.random()<.35&&Xe.puff(He.copy(nt).addScaledVector(vt,(Math.random()<.5?-1:1)*t).addScaledVector(dn,-n+.3),Ve.set(Qe(2),1.6,-w.v*.25),.5,.6,1.8,Sa(12167310),{a:.28}),Math.abs(w.steer)>.6&&Math.random()<.5&&Xe.spark(He.copy(nt).addScaledVector(vt,-Math.sign(w.steer)*t).addScaledVector(dn,-n+.1),2,7,Ve.set(0,2,-w.v*.4))),e&&w.phase==="run"&&w.ground&&ze.own(w.d).k==="water"&&w.d>ze.own(w.d).a+10&&w.d<ze.own(w.d).b-15)for(let f of[-1,1])Xe.puff(He.copy(nt).addScaledVector(vt,f*t*(.7+Math.random()*.4)).addScaledVector(dn,-n+.4),Ve.copy(vt).multiplyScalar(f*(4+Math.random()*7)).add(Hn.set(0,3+Math.random()*4,-w.v*.55)),.5,.7,2.6,Math.random()<.5?16777215:10479871,{a:.5}),Math.random()<.5&&Xe.junk("blob",He,Ve.multiplyScalar(1.3),1.5,12579583,.35+Math.random()*.5);if(e&&w.drag>.15&&w.ground&&w.phase==="run")for(let f of[-1,1])Math.random()<.3+.6*w.drag&&(He.copy(nt).addScaledVector(vt,f*t*(.5+Math.random()*.5)).addScaledVector(dn,-n+.1),Xe.spark(He,2,6,Ve.set(f*5,3,-w.v*.9)),Math.random()<.3&&Xe.puff(He,Ve.set(f*2,1.4,-w.v*.5),.5,.7,2.2,Sa(9407108),{a:.35}));if(e&&w.boost&&w.fury>.4&&w.v>30&&w.phase!=="over")for(let f of[-1,1])Xe.puff(He.copy(nt).addScaledVector(vt,f*t*1.05).addScaledVector(Ve,n*.5),Hn.set(f*2+Qe(1.5),Qe(1.5)+1,-w.v*.55),.32,n*.55*w.fury,n*.5*w.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&Xe.spark(He,1,8,Hn);if(e&&he.roll==="lava"&&Math.random()<.8&&Xe.puff(He.copy(nt).addScaledVector(vt,Qe(t)).addScaledVector(dn,Qe(n)),Ve.set(Qe(1),2,-w.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),Tp(e),Sp(e),Ln.update(e),e)for(let f of Pn){let p=f.userData.c;if(p.kind==="police"&&!p.state&&f.visible&&p.d-w.d<110&&(rn>mr&&(mr=rn+4,Ue.siren()),Math.random()<.16)){let _=Math.random()<.5?-1:1;Xe.puff(He.set(p.x+_*.4,p.y+1.8,-p.d),Ve.set(0,.5,-p.go*w.vmax*.36||0),.16,1.5,2,_<0?16719920:3174655,{add:1,a:.9})}}Xe.update(e,ze,pt.position),Nt.render(It,pt)}function Lp(e){let n=lp.read();if(Ct==="ready"&&(w.R+=(Pp()-w.R)*Math.min(1,e*10),w.W=w.R*w.wide,w.y=ze.y(w.x,w.d)+w.R/w.n.y,Oi.set(w.x,w.y,-w.d)),Ct==="run"||Ct==="end")for(ti+=e;ti>=Wt.STEP;){ti-=Wt.STEP,Oi.set(w.x,w.y,-w.d),w.step(Ms?Ms(w):n);for(let t of w.events)Is(t);w.events.length=0}if(w.phase==="over"&&Ct==="run"&&(ws+=e)>(w.burst?1.5:w.near?1:1.3)&&bp(),ha+=(w.tons-ha)*Math.min(1,e*9),qn(Te("tn"),Math.round(ha)),Ct==="run"){if(qn(Te("purse"),pn(he.coins+w.coins)),qn(Te("cb"),w.combo>2?w.combo+" streak!":`${w.crushed} of ${w.total}`),w.crushed!==ma){ma=w.crushed;let t=Te("tb").firstChild,a=ma/w.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else qn(Te("cb"),Ct==="ready"?ze.L.name||Gn.WORLDS[ze.L.world]:"");Ue.music(ze.L.world,Tn==="result"?"done":Ct!=="run"?"home":w.tease?"tease":w.left!=null||w.phase==="over"?"end":"run",!!he.music,(0,Gn.worldOf)(Tn==="result"&&w.result?.stars?Sn+1:Sn)),Ue.roll(Math.abs(w.v),w.ground,w.R,1,Ct==="run"&&w.phase!=="over",w.left!=null)}var Pp=()=>Math.min(4.6,1.5*(w.tons/12)**.34),Ms=null,Ra=0,fa=0,Ii=Math.min(2,devicePixelRatio||1);function Dp(e){Lp(e),nt.set(w.x,w.y,-w.d),Ct!=="ready"&&nt.lerpVectors(Oi,He.copy(nt),ti/Wt.STEP),br(e),Ar(e)}function wr(e){if(Fi)return;requestAnimationFrame(wr);let n=(e-Ra)/1e3;Ra=e;let t=en(n,0,.05);t<=0||(n>1/42&&n<.3?++fa>50&&Ii>1&&(Ii=Math.max(1,Ii-.25),fa=0,Nt.setPixelRatio(Ii)):fa>0&&(fa-=.5),Dp(t))}function yr(){let e=innerWidth||1,n=innerHeight||1;Nt.setPixelRatio(Ii),Nt.setSize(e,n,!1),pt.aspect=e/n,pt.updateProjectionMatrix(),w&&(br(0,!0),Ar(0))}function Ws(e){e!==Fi&&(Fi=e,Ue.setPaused(e),ko(e),e?Bn():(Ra=performance.now(),requestAnimationFrame(wr)))}async function Ip(){let e=Te("tons"),n=e.className,t=Te("cheer"),a=Te("hint").innerHTML,r=performance.now(),o=()=>new Promise(M=>{let b=setTimeout(M,80);requestAnimationFrame(()=>{clearTimeout(b),M()})});e.className="",Te("streak").style.opacity=.5,nr(Te("coins")),t.textContent="Boom!",t.className="go",await o(),await o();let s=Te("sheet"),f=["roll","levels"].map(M=>`<span>${an[M]}9</span>`).join("");s.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${bi(60,100)}<p class="count">60%</p><p class="chips">${f}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let M of s.querySelectorAll("i,s,.main"))M.style.animationDelay="0s";s.hidden=!1,er(18);for(let M of Te("party").children)M.style.animationDelay="-.6s";let p=e.querySelector("i"),_=e.querySelectorAll("s");p.style.display="",p.style.width="2%",await o(),await o(),p.style.width="35%",_[0].classList.add("on"),qn(Te("cb"),"8 streak!"),t.className="bad go";for(let M=0;M<14||performance.now()-r<350;M++){if(await o(),M===5){p.style.width="90%";for(let b of _)b.classList.add("on");t.className="mult go"}M===7&&(t.textContent="3 inches short!",t.className="bad long go"),M===10&&(t.className="long go"),$t.userData.reach(M,w.R)}s.hidden=!0,s.textContent="",Te("party").textContent="",t.className="",t.textContent="",Te("coins").classList.remove("bump"),Te("streak").style.opacity=0,Te("tb").innerHTML=bi(0,w.total),qn(Te("cb"),Gn.WORLDS[ze.L.world]),e.className=n,Te("hint").innerHTML=a}tn.onPause(()=>Ws(!0));tn.onResume(()=>Ws(!1));Ue.setEnabled(tn.audioOn());tn.onAudio(e=>Ue.setEnabled(e));addEventListener("resize",yr);yr();Nt.setClearColor(11130588);Nt.clear();tn.firstFrame();Promise.all([tn.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{he={...he,...e,up:{...he.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=he.t?Math.min(8,(Date.now()-he.t)/36e5):0,t=Math.floor(n*(20+he.lv*12+he.up.money*14));(0,Ts.paintAll)(),ks(),Ue.prepare(),Xe=fs(It),Ln=ds(It),Sr(),Mr(he.lv),yr(),n>.25&&t>0&&(he.coins+=t,Bn(),Hi(),xa(),Ta(),cn(`Your scrapyard earned ${pn(t)} coins`,"It keeps working while you are away")),await Ip(),Ra=performance.now(),Fi||requestAnimationFrame(wr),Te("loading").remove(),tn.ready()});Te("rolls").innerHTML=`${an.roll}Rolls<i class="new" hidden></i>`;Te("levels").innerHTML=`${an.levels}Levels`;Te("swipe").innerHTML=an.hand;})();
