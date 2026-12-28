(()=>{var Zs=Object.create;var Gr=Object.defineProperty;var Qs=Object.getOwnPropertyDescriptor;var js=Object.getOwnPropertyNames;var Js=Object.getPrototypeOf,el=Object.prototype.hasOwnProperty;var Dn=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var tl=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of js(n))!el.call(e,r)&&r!==t&&Gr(e,r,{get:()=>n[r],enumerable:!(a=Qs(n,r))||a.enumerable});return e};var jt=(e,n,t)=>(t=e!=null?Zs(Js(e)):{},tl(n||!e||!e.__esModule?Gr(t,"default",{value:e,enumerable:!0}):t,e));var Ca=Dn((Np,Vr)=>{Vr.exports=__three});var wo=Dn((Vp,Ao)=>{Ao.exports=__three.$music});var Ji=Dn((qp,zo)=>{zo.exports=__three.$levels});var ir=Dn((Yp,Wo)=>{Wo.exports=__three.$track});var qo=Dn(($p,Xo)=>{Xo.exports=__three.$sim});var $o=Dn((Kp,Yo)=>{Yo.exports=__three.$shop});var ea=Dn((Zp,Ko)=>{Ko.exports=__three.$paint});var jo=Dn((Jp,Qo)=>{Qo.exports=__three.$lights});var es=Dn((eh,Jo)=>{Jo.exports=__three.$places});var i=jt(Ca(),1),c=jt(Ca(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function co(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function nl(e){let n=new WeakMap;function t(p,_){let x=p.array,b=p.usage,g=x.byteLength,w=e.createBuffer();e.bindBuffer(_,w),e.bufferData(_,x,b),p.onUploadCallback();let S;if(x instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)S=e.HALF_FLOAT;else if(x instanceof Uint16Array)S=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)S=e.SHORT;else if(x instanceof Uint32Array)S=e.UNSIGNED_INT;else if(x instanceof Int32Array)S=e.INT;else if(x instanceof Int8Array)S=e.BYTE;else if(x instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:w,type:S,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:g}}function a(p,_,x){let b=_.array,g=_.updateRanges;if(e.bindBuffer(x,p),g.length===0)e.bufferSubData(x,0,b);else{g.sort(r);let w=0;for(let S=1;S<g.length;S++){let D=g[w],u=g[S];u.start<=D.start+D.count+1?D.count=Math.max(D.count,u.start+u.count-D.start):(++w,g[w]=u)}g.length=w+1;for(let S=0,D=g.length;S<D;S++){let u=g[S];e.bufferSubData(x,u.start*b.BYTES_PER_ELEMENT,b,u.start,u.count)}_.clearUpdateRanges()}_.onUploadCallback()}function r(p,_){return p.start-_.start}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);let _=n.get(p);_&&(e.deleteBuffer(_.buffer),n.delete(p))}function f(p,_){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let b=n.get(p);(!b||b.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let x=n.get(p);if(x===void 0)n.set(p,t(p,_));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(x.buffer,p,_),x.version=p.version}}return{get:o,remove:s,update:f}}var il=`#ifdef USE_ALPHAHASH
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
}`,nt={alphahash_fragment:il,alphahash_pars_fragment:al,alphamap_fragment:rl,alphamap_pars_fragment:ol,alphatest_fragment:sl,alphatest_pars_fragment:ll,aomap_fragment:cl,aomap_pars_fragment:fl,batching_pars_vertex:dl,batching_vertex:ul,begin_vertex:pl,beginnormal_vertex:hl,bsdfs:ml,iridescence_fragment:gl,bumpmap_pars_fragment:_l,clipping_planes_fragment:vl,clipping_planes_pars_fragment:El,clipping_planes_pars_vertex:xl,clipping_planes_vertex:Ml,color_fragment:Sl,color_pars_fragment:Tl,color_pars_vertex:Rl,color_vertex:bl,common:Al,defaultnormal_vertex:wl,displacementmap_pars_vertex:yl,displacementmap_vertex:Cl,emissivemap_fragment:Ll,emissivemap_pars_fragment:Pl,colorspace_fragment:Dl,colorspace_pars_fragment:Il,envmap_fragment:Ul,envmap_common_pars_fragment:Nl,envmap_pars_fragment:Fl,envmap_pars_vertex:Ol,envmap_physical_pars_fragment:$l,envmap_vertex:Hl,fog_vertex:Bl,fog_pars_vertex:Gl,fog_fragment:Vl,fog_pars_fragment:kl,gradientmap_pars_fragment:zl,lightmap_pars_fragment:Wl,lights_lambert_fragment:Xl,lights_lambert_pars_fragment:ql,lights_pars_begin:Yl,lights_toon_fragment:Kl,lights_toon_pars_fragment:Zl,lights_phong_fragment:Ql,lights_phong_pars_fragment:jl,lights_physical_fragment:Jl,lights_physical_pars_fragment:ec,lights_fragment_begin:tc,lights_fragment_maps:nc,lights_fragment_end:ic,lightprobes_pars_fragment:ac,logdepthbuf_fragment:rc,logdepthbuf_pars_fragment:oc,logdepthbuf_pars_vertex:sc,logdepthbuf_vertex:lc,map_fragment:cc,map_pars_fragment:fc,map_particle_fragment:dc,map_particle_pars_fragment:uc,metalnessmap_fragment:pc,metalnessmap_pars_fragment:hc,morphinstance_vertex:mc,morphcolor_vertex:gc,morphnormal_vertex:_c,morphtarget_pars_vertex:vc,morphtarget_vertex:Ec,normal_fragment_begin:xc,normal_fragment_maps:Mc,normal_pars_fragment:Sc,normal_pars_vertex:Tc,normal_vertex:Rc,normalmap_pars_fragment:bc,clearcoat_normal_fragment_begin:Ac,clearcoat_normal_fragment_maps:wc,clearcoat_pars_fragment:yc,iridescence_pars_fragment:Cc,opaque_fragment:Lc,packing:Pc,premultiplied_alpha_fragment:Dc,project_vertex:Ic,dithering_fragment:Uc,dithering_pars_fragment:Nc,roughnessmap_fragment:Fc,roughnessmap_pars_fragment:Oc,shadowmap_pars_fragment:Hc,shadowmap_pars_vertex:Bc,shadowmap_vertex:Gc,shadowmask_pars_fragment:Vc,skinbase_vertex:kc,skinning_pars_vertex:zc,skinning_vertex:Wc,skinnormal_vertex:Xc,specularmap_fragment:qc,specularmap_pars_fragment:Yc,tonemapping_fragment:$c,tonemapping_pars_fragment:Kc,transmission_fragment:Zc,transmission_pars_fragment:Qc,uv_pars_fragment:jc,uv_pars_vertex:Jc,uv_vertex:ef,worldpos_vertex:tf,background_vert:nf,background_frag:af,backgroundCube_vert:rf,backgroundCube_frag:of,cube_vert:sf,cube_frag:lf,depth_vert:cf,depth_frag:ff,distance_vert:df,distance_frag:uf,equirect_vert:pf,equirect_frag:hf,linedashed_vert:mf,linedashed_frag:gf,meshbasic_vert:_f,meshbasic_frag:vf,meshlambert_vert:Ef,meshlambert_frag:xf,meshmatcap_vert:Mf,meshmatcap_frag:Sf,meshnormal_vert:Tf,meshnormal_frag:Rf,meshphong_vert:bf,meshphong_frag:Af,meshphysical_vert:wf,meshphysical_frag:yf,meshtoon_vert:Cf,meshtoon_frag:Lf,points_vert:Pf,points_frag:Df,shadow_vert:If,shadow_frag:Uf,sprite_vert:Nf,sprite_frag:Ff},xi=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),f=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=f,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},Wi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=zr(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kr(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xi(e,n,t){return new xi(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function ai(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:nt.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function kr(e){return ai(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Of=256,Wr=256,Hf=512,Da=class{constructor(n){this._cubeMapGenerator=new Wi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),Of),f=Math.min(2*s,Wr),p=2/f,_=2/s,x=Math.max(Math.sqrt(Math.max(o*o-_*_/3-p*p/6,0)),.25*_);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=Xi(s,!1,!1),a.texture.minFilter=i.LinearFilter);let b=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Bf());let g=this._blurMaterial.uniforms;return g.envMap.value=b.texture,g.falloff.value=-.5/(x*x),g.level.value=Math.log2(b.width/f),g.sourceSize.value=f,g.radius.value=s>16?Math.ceil(4*x/p):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),Wr),Hf);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xi(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function Bf(){return ai("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},An={basic:{uniforms:(0,i.mergeUniforms)([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([be.common,be.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([be.lights,be.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};An.physical={uniforms:(0,i.mergeUniforms)([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var ki={r:0,b:0,g:0},Gf=new i.Matrix4,fo=new i.Matrix3;fo.set(-1,0,0,0,1,0,0,0,1);function Vf(e,n,t,a,r,o){let s=new i.Color(0),f=r===!0?0:1,p,_,x=null,b=0,g=null,w=new WeakMap,S=null;function D(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let l=M.mapping;(l===i.CubeReflectionMapping||l===i.CubeRefractionMapping||l===i.EquirectangularReflectionMapping||l===i.EquirectangularRefractionMapping)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=u(R):M=n.get(M)}return M}function u(R){let M=R.background,l=w.get(R);l===void 0&&(l={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){l.texture.removeEventListener("dispose",l.onTextureDispose),l.texture=null,l.renderTarget.dispose(),l.renderTarget=null}},w.set(R,l));let v=R.backgroundBlurriness;if(l.texture!==M||l.version!==M.pmremVersion||l.blurriness!==v){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;S===null&&(S=new Da(e)),l.renderTarget=S.fromTexture(M,v,l.renderTarget),l.texture!==M&&(l.texture!==null&&l.texture.removeEventListener("dispose",l.onTextureDispose),M.addEventListener("dispose",l.onTextureDispose),l.texture=M),l.version=M.pmremVersion,l.blurriness=v}return l.renderTarget.texture}function d(R){let M=!1,l=D(R);l===null?L(s,f):l&&l.isColor&&(L(l,1),M=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(R,M){let l=D(M);l&&l.isCubeTexture?(_===void 0&&(_=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(v,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),_.material.uniforms.envMap.value=l,_.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(M.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&_.material.uniforms.backgroundRotation.value.premultiply(fo),_.material.toneMapped=i.ColorManagement.getTransfer(l.colorSpace)!==i.SRGBTransfer,(x!==l||b!==l.version||g!==e.toneMapping)&&(_.material.needsUpdate=!0,x=l,b=l.version,g=e.toneMapping),_.layers.enableAll(),R.unshift(_,_.geometry,_.material,0,0,null)):l&&l.isTexture&&(p===void 0&&(p=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=l,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.toneMapped=i.ColorManagement.getTransfer(l.colorSpace)!==i.SRGBTransfer,l.matrixAutoUpdate===!0&&l.updateMatrix(),p.material.uniforms.uvTransform.value.copy(l.matrix),(x!==l||b!==l.version||g!==e.toneMapping)&&(p.material.needsUpdate=!0,x=l,b=l.version,g=e.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function L(R,M){R.getRGB(ki,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(ki.r,ki.g,ki.b,M,o)}function P(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),w=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return s},setClearColor:function(R,M=1){s.set(R),f=M,L(s,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,L(s,f)},render:d,addToRenderList:E,dispose:P}}function kf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=g(null),o=r,s=!1;function f(O,q,H,W,V){let Z=!1,G=b(O,W,H,q);o!==G&&(o=G,_(o.object)),Z=w(O,W,H,V),Z&&S(O,W,H,V),V!==null&&n.update(V,e.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,P(O,q,H,W),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(V).buffer))}function p(){return e.createVertexArray()}function _(O){return e.bindVertexArray(O)}function x(O){return e.deleteVertexArray(O)}function b(O,q,H,W){let V=W.wireframe===!0,Z=a[q.id];Z===void 0&&(Z={},a[q.id]=Z);let G=O.isInstancedMesh===!0?O.id:0,Q=Z[G];Q===void 0&&(Q={},Z[G]=Q);let K=Q[H.id];K===void 0&&(K={},Q[H.id]=K);let Y=K[V];return Y===void 0&&(Y=g(p()),K[V]=Y),Y}function g(O){let q=[],H=[],W=[];for(let V=0;V<t;V++)q[V]=0,H[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:H,attributeDivisors:W,object:O,attributes:{},index:null}}function w(O,q,H,W){let V=o.attributes,Z=q.attributes,G=0,Q=H.getAttributes();for(let K in Q)if(Q[K].location>=0){let ee=V[K],de=Z[K];if(de===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),ee===void 0||ee.attribute!==de||de&&ee.data!==de.data)return!0;G++}return o.attributesNum!==G||o.index!==W}function S(O,q,H,W){let V={},Z=q.attributes,G=0,Q=H.getAttributes();for(let K in Q)if(Q[K].location>=0){let ee=Z[K];ee===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor));let de={};de.attribute=ee,ee&&ee.data&&(de.data=ee.data),V[K]=de,G++}o.attributes=V,o.attributesNum=G,o.index=W}function D(){let O=o.newAttributes;for(let q=0,H=O.length;q<H;q++)O[q]=0}function u(O){d(O,0)}function d(O,q){let H=o.newAttributes,W=o.enabledAttributes,V=o.attributeDivisors;H[O]=1,W[O]===0&&(e.enableVertexAttribArray(O),W[O]=1),V[O]!==q&&(e.vertexAttribDivisor(O,q),V[O]=q)}function E(){let O=o.newAttributes,q=o.enabledAttributes;for(let H=0,W=q.length;H<W;H++)q[H]!==O[H]&&(e.disableVertexAttribArray(H),q[H]=0)}function L(O,q,H,W,V,Z,G){G===!0?e.vertexAttribIPointer(O,q,H,V,Z):e.vertexAttribPointer(O,q,H,W,V,Z)}function P(O,q,H,W){D();let V=W.attributes,Z=H.getAttributes(),G=q.defaultAttributeValues;for(let Q in Z){let K=Z[Q];if(K.location>=0){let Y=V[Q];if(Y===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),Y!==void 0){let ee=Y.normalized,de=Y.itemSize,We=n.get(Y);if(We===void 0)continue;let y=We.buffer,k=We.type,ae=We.bytesPerElement,me=k===e.INT||k===e.UNSIGNED_INT||Y.gpuType===i.IntType;if(Y.isInterleavedBufferAttribute){let ce=Y.data,Le=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,qe=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let re=0;re<K.locationSize;re++)d(K.location+re,ce.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<K.locationSize;re++)u(K.location+re);e.bindBuffer(e.ARRAY_BUFFER,y);for(let re=0;re<K.locationSize;re++)L(K.location+re,de/K.locationSize,k,ee,Le*ae,(qe+de/K.locationSize*re)*ae,me)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<K.locationSize;ce++)d(K.location+ce,Y.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<K.locationSize;ce++)u(K.location+ce);e.bindBuffer(e.ARRAY_BUFFER,y);for(let ce=0;ce<K.locationSize;ce++)L(K.location+ce,de/K.locationSize,k,ee,de*ae,de/K.locationSize*ce*ae,me)}}else if(G!==void 0){let ee=G[Q];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(K.location,ee);break;case 3:e.vertexAttrib3fv(K.location,ee);break;case 4:e.vertexAttrib4fv(K.location,ee);break;default:e.vertexAttrib1fv(K.location,ee)}}}}E()}function R(){N();for(let O in a){let q=a[O];for(let H in q){let W=q[H];for(let V in W){let Z=W[V];for(let G in Z)x(Z[G].object),delete Z[G];delete W[V]}}delete a[O]}}function M(O){if(a[O.id]===void 0)return;let q=a[O.id];for(let H in q){let W=q[H];for(let V in W){let Z=W[V];for(let G in Z)x(Z[G].object),delete Z[G];delete W[V]}}delete a[O.id]}function l(O){for(let q in a){let H=a[q];for(let W in H){let V=H[W];if(V[O.id]===void 0)continue;let Z=V[O.id];for(let G in Z)x(Z[G].object),delete Z[G];delete V[O.id]}}}function v(O){for(let q in a){let H=a[q],W=O.isInstancedMesh===!0?O.id:0,V=H[W];if(V!==void 0){for(let Z in V){let G=V[Z];for(let Q in G)x(G[Q].object),delete G[Q];delete V[Z]}delete H[W],Object.keys(H).length===0&&delete a[q]}}}function N(){I(),s=!0,o!==r&&(o=r,_(o.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:f,reset:N,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:l,initAttributes:D,enableAttribute:u,disableUnusedAttributes:E}}function zf(e,n,t){let a;function r(p){a=p}function o(p,_){e.drawArrays(a,p,_),t.update(_,a,1)}function s(p,_,x){x!==0&&(e.drawArraysInstanced(a,p,_,x),t.update(_,a,x))}function f(p,_,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,_,0,x);let g=0;for(let w=0;w<x;w++)g+=_[w];t.update(g,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=f}function Wf(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let l=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(l){return!(l!==i.RGBAFormat&&a.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(l){let v=l===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==i.UnsignedByteType&&l!==i.FloatType&&!v&&a.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=t.precision!==void 0?t.precision:"highp",x=p(_);x!==_&&((0,i.warn)("WebGLRenderer:",_,"not supported, using",x,"instead."),_=x);let b=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&b===!1;t.reversedDepthBuffer===!0&&b===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&b===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),P=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:f,precision:_,logarithmicDepthBuffer:g,reversedDepthBuffer:b,maxTextures:w,maxVertexTextures:S,maxTextureSize:D,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:P,maxSamples:R,samples:M}}function Xf(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,f=new i.Matrix3,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(b,g){let w=b.length!==0||g||a!==0||r;return r=g,a=b.length,w},this.beginShadows=function(){o=!0,x(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(b,g){t=x(b,g,0)},this.setState=function(b,g,w){let S=b.clippingPlanes,D=b.clipIntersection,u=b.clipShadows,d=e.get(b);if(!r||S===null||S.length===0||o&&!u)o?x(null):_();else{let E=o?0:a,L=E*4,P=d.clippingState||null;p.value=P,P=x(S,g,L,w);for(let R=0;R!==L;++R)P[R]=t[R];d.clippingState=P,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=E}};function _(){p.value!==t&&(p.value=t,p.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function x(b,g,w,S){let D=b!==null?b.length:0,u=null;if(D!==0){if(u=p.value,S!==!0||u===null){let d=w+D*4,E=g.matrixWorldInverse;f.getNormalMatrix(E),(u===null||u.length<d)&&(u=new Float32Array(d));for(let L=0,P=w;L!==D;++L,P+=4)s.copy(b[L]).applyMatrix4(E,f),s.normal.toArray(u,P),u[P+3]=s.constant}p.value=u,p.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,u}}var Xr=256,qf=3,Yf=20,uo=256,po=16,$f=3,Kf=new i.Vector3,Zf=new i.Color,ii=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:f=Kf}=o,p=this._renderer;this._setSize(s);let _=this._allocateTarget(),x=this._getSourceTarget(!0);t>0&&(x.texture.mipmapsAutoUpdate=!1);let b=p.autoClear,g=p.autoClearColor,w=p.autoClearDepth,S=p.autoClearStencil,D=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,D===null&&(n.background=p.getClearColor(Zf));let u=new i.CubeCamera(a,r,x);return u.position.copy(f),u.update(p,n),p.autoClear=b,p.autoClearColor=g,p.autoClearDepth=w,p.autoClearStencil=S,n.background=D,t>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(_,t)),this._applyPMREM(_),_}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Xr,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?Xr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=Xi(n,!1,!1),a=Math.log2(n)-qf;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Xi(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Qf(),this._integrationMaterial=jf());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/po);for(let s=0;s<=a;s++){let f=e.lodToRoughness(s,a);if(s>a-$f)o.roughness.value=f,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let p=f>0?Math.log2(t)+.5*Math.log2(6/(uo*Math.pow(f,4)))+.5:0;r.roughness.value=f,r.lodBias.value=p,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Jf());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function Qf(){return ai("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ed(e){let n=new WeakMap,t=new WeakMap,a=null;function r(g,w=!1){return g==null?null:w?s(g):o(g)}function o(g){if(g&&g.isTexture){let w=g.mapping;if(w===i.EquirectangularReflectionMapping||w===i.EquirectangularRefractionMapping)if(n.has(g)){let S=n.get(g).texture;return f(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let D=new xi(S.height);return D.fromEquirectangularTexture(e,g),n.set(g,D),g.addEventListener("dispose",_),f(D.texture,g.mapping)}else return null}}return g}function s(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let w=g.mapping,S=w===i.EquirectangularReflectionMapping||w===i.EquirectangularRefractionMapping,D=w===i.CubeReflectionMapping||w===i.CubeRefractionMapping;if(S||D){let u=t.get(g),d=u!==void 0?u.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==d)return a===null&&(a=new ii(e)),u=S?a.fromEquirectangular(g,u):a.fromCubemap(g,u),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),u.texture;if(u!==void 0)return u.texture;{let E=g.image;return S&&E&&E.height>0||D&&E&&p(E)?(a===null&&(a=new ii(e)),u=S?a.fromEquirectangular(g):a.fromCubemap(g),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),g.addEventListener("dispose",x),u.texture):null}}}return g}function f(g,w){return w===i.EquirectangularReflectionMapping?g.mapping=i.CubeReflectionMapping:w===i.EquirectangularRefractionMapping&&(g.mapping=i.CubeRefractionMapping),g}function p(g){let w=0,S=6;for(let D=0;D<S;D++)g[D]!==void 0&&w++;return w===S}function _(g){let w=g.target;w.removeEventListener("dispose",_);let S=n.get(w);S!==void 0&&(n.delete(w),S.dispose())}function x(g){let w=g.target;w.removeEventListener("dispose",x);let S=t.get(w);S!==void 0&&(t.delete(w),S.dispose())}function b(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:b}}function td(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function nd(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(S=>delete r[S]);function f(S){p(S.target)}function p(S){S.index!==null&&n.remove(S.index);for(let u in S.attributes)n.remove(S.attributes[u]);S.removeEventListener("dispose",f),delete r[S.id],s.unregister(S);let D=o.get(S);D&&(n.remove(D),o.delete(S)),a.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function _(S,D){return r[D.id]!==void 0||(D.addEventListener("dispose",f),r[D.id]=new WeakRef(D),s.register(D,D.id,D),t.memory.geometries++),D}function x(S){let D=S.attributes;for(let u in D)n.update(D[u],e.ARRAY_BUFFER)}function b(S){let D=S.index,u=S.attributes.position,d=0;if(u===void 0)return;let E=D!==null?D.count:u.count-1,L=u.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,P=new L(Math.ceil(E/3)*6,1),R=P.array;if(D!==null){let l=D.array;d=D.version;for(let v=0,N=0;v<E;v+=3){let I=l[v+0],O=l[v+1],q=l[v+2];R[N++]=I,R[N++]=O,R[N++]=O,R[N++]=q,R[N++]=q,R[N++]=I}}else{d=u.version;for(let l=0,v=0;l<E;l+=3){let N=l+0,I=l+1,O=l+2;R[v++]=N,R[v++]=I,R[v++]=I,R[v++]=O,R[v++]=O,R[v++]=N}}P.version=d;let M=o.get(S);M&&n.remove(M),o.set(S,P)}function g(S){let D=o.get(S);if(D){let u=S.index;u!==null&&D.version<u.version&&b(S)}else b(S);return o.get(S)}function w(){for(let S in r){let D=r[S].deref();D!==void 0&&p(D)}}return{get:_,update:x,getWireframeAttribute:g,dispose:w}}function id(e,n,t){let a;function r(b){a=b}let o,s;function f(b){o=b.type,s=b.bytesPerElement}function p(b,g){e.drawElements(a,g,o,b*s),t.update(g,a,1)}function _(b,g,w){w!==0&&(e.drawElementsInstanced(a,g,o,b*s,w),t.update(g,a,w))}function x(b,g,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,g,0,o,b,0,w);let D=0;for(let u=0;u<w;u++)D+=g[u];t.update(D,a,1)}this.setMode=r,this.setIndex=f,this.render=p,this.renderInstances=_,this.renderMultiDraw=x}function ad(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,f){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=f*(o/3);break;case e.LINES:t.lines+=f*(o/2);break;case e.LINE_STRIP:t.lines+=f*(o-1);break;case e.LINE_LOOP:t.lines+=f*o;break;case e.POINTS:t.points+=f*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function rd(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,f,p){let _=s.morphTargetInfluences,x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,b=x!==void 0?x.length:0,g=a.get(f);if(g===void 0||g.count!==b){let N=function(){l.dispose(),a.delete(f),f.removeEventListener("dispose",N)};g!==void 0&&g.texture.dispose();let w=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,D=f.morphAttributes.color!==void 0,u=f.morphAttributes.position||[],d=f.morphAttributes.normal||[],E=f.morphAttributes.color||[],L=0;w===!0&&(L=1),S===!0&&(L=2),D===!0&&(L=3);let P=f.attributes.position.count*L,R=1;P>n.maxTextureSize&&(R=Math.ceil(P/n.maxTextureSize),P=n.maxTextureSize);let M=new Float32Array(P*R*4*b),l=new i.DataArrayTexture(M,P,R,b);l.type=i.FloatType,l.needsUpdate=!0;let v=L*4;for(let I=0;I<b;I++){let O=u[I],q=d[I],H=E[I],W=P*R*4*I;for(let V=0;V<O.count;V++){let Z=V*v;w===!0&&(r.fromBufferAttribute(O,V),M[W+Z+0]=r.x,M[W+Z+1]=r.y,M[W+Z+2]=r.z,M[W+Z+3]=0),S===!0&&(r.fromBufferAttribute(q,V),M[W+Z+4]=r.x,M[W+Z+5]=r.y,M[W+Z+6]=r.z,M[W+Z+7]=0),D===!0&&(r.fromBufferAttribute(H,V),M[W+Z+8]=r.x,M[W+Z+9]=r.y,M[W+Z+10]=r.z,M[W+Z+11]=H.itemSize===4?r.w:1)}}g={count:b,texture:l,size:new i.Vector2(P,R)},a.set(f,g),f.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let w=0;for(let D=0;D<_.length;D++)w+=_[D];let S=f.morphTargetsRelative?1:1-w;p.getUniforms().setValue(e,"morphTargetBaseInfluence",S),p.getUniforms().setValue(e,"morphTargetInfluences",_)}p.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:o}}function od(e,n,t,a,r){let o=new WeakMap;function s(_){let x=r.render.frame,b=_.geometry,g=n.get(_,b);if(o.get(g)!==x&&(n.update(g),o.set(g,x)),_.isInstancedMesh&&(_.hasEventListener("dispose",p)===!1&&_.addEventListener("dispose",p),o.get(_)!==x&&(t.update(_.instanceMatrix,e.ARRAY_BUFFER),_.instanceColor!==null&&t.update(_.instanceColor,e.ARRAY_BUFFER),o.set(_,x))),_.isSkinnedMesh){let w=_.skeleton;o.get(w)!==x&&(w.update(),o.set(w,x))}return g}function f(){o=new WeakMap}function p(_){let x=_.target;x.removeEventListener("dispose",p),a.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:s,dispose:f}}var sd={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function ld(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,_=null,x=new i.BufferGeometry;x.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let b=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new i.Mesh(x,b),w=new i.OrthographicCamera(-1,1,1,-1,0,1),S=null,D=null,u=!1,d,E=null,L=[],P=!1,R=performance.now();this.setSize=function(M,l){s.setSize(M,l),f!==null&&f.setSize(M,l),p!==null&&p.setSize(M,l);for(let v=0;v<L.length;v++){let N=L[v];N.setSize&&N.setSize(M,l)}},this.setEffects=function(M){L=M,P=L.length>0&&L[0].isRenderPass===!0;let l=s.width,v=s.height;L.length>0&&f===null&&(f=new i.WebGLRenderTarget(l,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),p=new i.WebGLRenderTarget(l,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&L.some(I=>I.needsDepthTexture===!0);N!==(s.depthTexture!==null)&&(N===!0&&_===null&&(_=new i.DepthTexture(l,v),o===!0&&(_.format=i.DepthStencilFormat,_.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=N?_:null,s.resolveDepthBuffer=N,s.storeMultisampledDepthBuffer=N);for(let I=0;I<L.length;I++){let O=L[I];O.setSize&&O.setSize(l,v),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(_)}},this.begin=function(M,l){if(u||M.toneMapping===i.NoToneMapping&&L.length===0)return!1;if(E=l,l!==null){let v=l.width,N=l.height;(s.width!==v||s.height!==N)&&this.setSize(v,N)}return P===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return P},this.end=function(M){M.toneMapping=d,u=!0;let l=performance.now(),v=(l-R)/1e3;R=l;let N=s,I=f;for(let O=0;O<L.length;O++){let q=L[O];q.enabled!==!1&&(q.render(M,I,N,v),q.needsSwap!==!1&&(N=I,I=I===f?p:f))}if(S!==M.outputColorSpace||D!==M.toneMapping){S=M.outputColorSpace,D=M.toneMapping,b.defines={},i.ColorManagement.getTransfer(S)===i.SRGBTransfer&&(b.defines.SRGB_TRANSFER="");let O=sd[D];O&&(b.defines[O]=""),b.needsUpdate=!0}b.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(E),M.render(g,w),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){s.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),_!==null&&_.dispose(),x.dispose(),b.dispose()}}var ho=new i.Texture,mo=new i.DepthTexture(1,1),go=new i.CubeDepthTexture(1),_o=new i.DataArrayTexture,vo=new i.Data3DTexture,Eo=new i.CubeTexture,qr=[],Yr=[],$r=new Float32Array(16),Kr=new Float32Array(9),Zr=new Float32Array(4);function ri(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=qr[r];if(o===void 0&&(o=new Float32Array(r),qr[r]=o),n!==0){a.toArray(o,0);for(let s=1,f=0;s!==n;++s)f+=t,e[s].toArray(o,f)}return o}function Ot(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function Ht(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function Yi(e,n){let t=Yr[n];t===void 0&&(t=new Int32Array(n),Yr[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function cd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function fd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ot(t,n))return;e.uniform2fv(this.addr,n),Ht(t,n)}}function dd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Ot(t,n))return;e.uniform3fv(this.addr,n),Ht(t,n)}}function ud(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ot(t,n))return;e.uniform4fv(this.addr,n),Ht(t,n)}}function pd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Ht(t,n)}else{if(Ot(t,a))return;Zr.set(a),e.uniformMatrix2fv(this.addr,!1,Zr),Ht(t,a)}}function hd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Ht(t,n)}else{if(Ot(t,a))return;Kr.set(a),e.uniformMatrix3fv(this.addr,!1,Kr),Ht(t,a)}}function md(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Ht(t,n)}else{if(Ot(t,a))return;$r.set(a),e.uniformMatrix4fv(this.addr,!1,$r),Ht(t,a)}}function gd(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function _d(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ot(t,n))return;e.uniform2iv(this.addr,n),Ht(t,n)}}function vd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ot(t,n))return;e.uniform3iv(this.addr,n),Ht(t,n)}}function Ed(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ot(t,n))return;e.uniform4iv(this.addr,n),Ht(t,n)}}function xd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Md(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ot(t,n))return;e.uniform2uiv(this.addr,n),Ht(t,n)}}function Sd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ot(t,n))return;e.uniform3uiv(this.addr,n),Ht(t,n)}}function Td(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ot(t,n))return;e.uniform4uiv(this.addr,n),Ht(t,n)}}function $i(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function Rd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=$i(mo):o=ho,t.setTexture2D(n||o,r)}function bd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||vo,r)}function Ad(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=$i(go):o=Eo,t.setTextureCube(n||o,r)}function wd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||_o,r)}function yd(e){switch(e){case 5126:return cd;case 35664:return fd;case 35665:return dd;case 35666:return ud;case 35674:return pd;case 35675:return hd;case 35676:return md;case 5124:case 35670:return gd;case 35667:case 35671:return _d;case 35668:case 35672:return vd;case 35669:case 35673:return Ed;case 5125:return xd;case 36294:return Md;case 36295:return Sd;case 36296:return Td;case 35678:case 36198:case 36298:case 36306:case 35682:return Rd;case 35679:case 36299:case 36307:return bd;case 35680:case 36300:case 36308:case 36293:return Ad;case 36289:case 36303:case 36311:case 36292:return wd}}function Cd(e,n){e.uniform1fv(this.addr,n)}function Ld(e,n){let t=ri(n,this.size,2);e.uniform2fv(this.addr,t)}function Pd(e,n){let t=ri(n,this.size,3);e.uniform3fv(this.addr,t)}function Dd(e,n){let t=ri(n,this.size,4);e.uniform4fv(this.addr,t)}function Id(e,n){let t=ri(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ud(e,n){let t=ri(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Nd(e,n){let t=ri(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Fd(e,n){e.uniform1iv(this.addr,n)}function Od(e,n){e.uniform2iv(this.addr,n)}function Hd(e,n){e.uniform3iv(this.addr,n)}function Bd(e,n){e.uniform4iv(this.addr,n)}function Gd(e,n){e.uniform1uiv(this.addr,n)}function Vd(e,n){e.uniform2uiv(this.addr,n)}function kd(e,n){e.uniform3uiv(this.addr,n)}function zd(e,n){e.uniform4uiv(this.addr,n)}function Wd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ot(a,o)||(e.uniform1iv(this.addr,o),Ht(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=$i(mo):s=ho;for(let f=0;f!==r;++f)t.setTexture2D(n[f]||s,o[f])}function Xd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ot(a,o)||(e.uniform1iv(this.addr,o),Ht(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||vo,o[s])}function qd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ot(a,o)||(e.uniform1iv(this.addr,o),Ht(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=$i(go):s=Eo;for(let f=0;f!==r;++f)t.setTextureCube(n[f]||s,o[f])}function Yd(e,n,t){let a=this.cache,r=n.length,o=Yi(t,r);Ot(a,o)||(e.uniform1iv(this.addr,o),Ht(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||_o,o[s])}function $d(e){switch(e){case 5126:return Cd;case 35664:return Ld;case 35665:return Pd;case 35666:return Dd;case 35674:return Id;case 35675:return Ud;case 35676:return Nd;case 5124:case 35670:return Fd;case 35667:case 35671:return Od;case 35668:case 35672:return Hd;case 35669:case 35673:return Bd;case 5125:return Gd;case 36294:return Vd;case 36295:return kd;case 36296:return zd;case 35678:case 36198:case 36298:case 36306:case 35682:return Wd;case 35679:case 36299:case 36307:return Xd;case 35680:case 36300:case 36308:case 36293:return qd;case 36289:case 36303:case 36311:case 36292:return Yd}}var Ia=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=yd(t.type)}},Ua=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$d(t.type)}},Na=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let f=r[o];f.setValue(n,t[f.id],a)}}},La=/(\w+)(\])?(\[|\.)?/g;function Qr(e,n){e.seq.push(n),e.map[n.id]=n}function Kd(e,n,t){let a=e.name,r=a.length;for(La.lastIndex=0;;){let o=La.exec(a),s=La.lastIndex,f=o[1],p=o[2]==="]",_=o[3];if(p&&(f=f|0),_===void 0||_==="["&&s+2===r){Qr(t,_===void 0?new Ia(f,e,n):new Ua(f,e,n));break}else{let b=t.map[f];b===void 0&&(b=new Na(f),Qr(t,b)),t=b}}}var ni=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let f=n.getActiveUniform(t,s),p=n.getUniformLocation(t,f.name);Kd(f,p,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let f=t[o],p=a[f.id];p.needsUpdate!==!1&&f.setValue(n,p.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function jr(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var Zd=37297,Qd=0;function jd(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let f=s+1;a.push(`${f===n?">":" "} ${f}: ${t[s]}`)}return a.join(`
`)}var Jr=new i.Matrix3;function Jd(e){i.ColorManagement._getMatrix(Jr,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${Jr.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function eo(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let f=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+jd(e.getShaderSource(n),f)}else return o}function eu(e,n){let t=Jd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tu={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function nu(e,n){let t=tu[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zi=new i.Vector3;function iu(){i.ColorManagement.getLuminanceCoefficients(zi);let e=zi.x.toFixed(4),n=zi.y.toFixed(4),t=zi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function au(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ei).join(`
`)}function ru(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function ou(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,f=1;o.type===e.FLOAT_MAT2&&(f=2),o.type===e.FLOAT_MAT3&&(f=3),o.type===e.FLOAT_MAT4&&(f=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:f}}return t}function Ei(e){return e!==""}function to(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function no(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var su=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(e){return e.replace(su,lu)}function lu(e,n){let t=nt[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Fa(t)}var cu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function io(e){return e.replace(cu,fu)}function fu(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ao(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var du={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function uu(e){return du[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pu={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function hu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":pu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mu={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function gu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":mu[e.combine]||"ENVMAP_BLENDING_NONE"}function _u(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,f=t.fragmentShader,p=uu(t),_=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=hu(t),b=gu(t),g=au(t),w=ru(o),S=r.createProgram(),D,u,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Ei).join(`
`),D.length>0&&(D+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Ei).join(`
`),u.length>0&&(u+=`
`)):(D=[ao(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ei).join(`
`),u=[ao(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.envMap?"#define "+x:"",t.envMap?"#define "+b:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?nt.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?nu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,eu("linearToOutputTexel",t.outputColorSpace),iu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ei).join(`
`)),s=Fa(s),s=to(s,t),s=no(s,t),f=Fa(f),f=to(f,t),f=no(f,t),s=io(s),f=io(f),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,D=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,u=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=d+D+s,L=d+u+f,P=jr(r,r.VERTEX_SHADER,E),R=jr(r,r.FRAGMENT_SHADER,L);r.attachShader(S,P),r.attachShader(S,R),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function M(I){if(e.debug.checkShaderErrors){let O=r.getProgramInfoLog(S)||"",q=r.getShaderInfoLog(P)||"",H=r.getShaderInfoLog(R)||"",W=O.trim(),V=q.trim(),Z=H.trim(),G=!0,Q=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,P,R);else{let K=eo(r,P,"vertex"),Y=eo(r,R,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+K+`
`+Y)}else W!==""?(0,i.warn)("WebGLProgram: Program Info Log:",W):(V===""||Z==="")&&(Q=!1);Q&&(I.diagnostics={runnable:G,programLog:W,vertexShader:{log:V,prefix:D},fragmentShader:{log:Z,prefix:u}})}r.deleteShader(P),r.deleteShader(R),l=new ni(r,S),v=ou(r,S)}let l;this.getUniforms=function(){return l===void 0&&M(this),l};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(S,Zd)),N},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qd++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=P,this.fragmentShader=R,this}var vu=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new Ha(n),t.set(n,a)),a}},Ha=class{constructor(n){this.id=vu++,this.code=n,this.usedTimes=0}};function Eu(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function xu(e,n,t,a,r,o){let s=new i.Layers,f=new Oa,p=new Set,_=[],x=new Map,b=a.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(l){return p.add(l),l===0?"uv":`uv${l}`}function S(l,v,N,I,O,q){let H=I.fog,W=O.geometry,V=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?I.environment:null,Z=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,G=n.get(l.envMap||V,Z),Q=g[l.type],K=a.precision;l.precision!==null&&(K=a.getMaxPrecision(l.precision),K!==l.precision&&(0,i.warn)("WebGLProgram.getParameters:",l.precision,"not supported, using",K,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Y!==void 0?Y.length:0,de=0;W.morphAttributes.position!==void 0&&(de=1),W.morphAttributes.normal!==void 0&&(de=2),W.morphAttributes.color!==void 0&&(de=3);let We,y,k,ae;if(Q){let Re=An[Q];We=Re.vertexShader,y=Re.fragmentShader}else{We=l.vertexShader,y=l.fragmentShader;let Re=f.getVertexShaderStage(l),tt=f.getFragmentShaderStage(l);f.update(l,Re,tt),k=Re.id,ae=tt.id}let me=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,qe=O.isBatchedMesh===!0,re=!!l.map,Pe=!!l.matcap,je=!!G,Ze=je&&G.isPMREMTexture===!0,vt=!!l.aoMap,ct=!!l.lightMap,St=!!l.bumpMap&&l.wireframe===!1,et=!!l.normalMap,Et=!!l.displacementMap,dt=!!l.emissiveMap,Wt=!!l.metalnessMap,Zt=!!l.roughnessMap,en=l.anisotropy>0,A=l.clearcoat>0,Be=l.diffuseRoughness>0,ye=l.dispersion>0,Se=l.retroreflectivity>0,oe=l.iridescence>0,Xe=l.sheen>0,ue=l.transmission>0,Ce=en&&!!l.anisotropyMap,T=A&&!!l.clearcoatMap,h=A&&!!l.clearcoatNormalMap,B=A&&!!l.clearcoatRoughnessMap,ie=Be&&!!l.diffuseRoughnessMap,ne=oe&&!!l.iridescenceMap,pe=oe&&!!l.iridescenceThicknessMap,_e=Xe&&!!l.sheenColorMap,J=Xe&&!!l.sheenRoughnessMap,te=!!l.specularMap,ge=!!l.specularColorMap,De=!!l.specularIntensityMap,U=ue&&!!l.transmissionMap,j=ue&&!!l.thicknessMap,se=!!l.gradientMap,fe=!!l.alphaMap,xe=l.alphaTest>0,Te=!!l.alphaHash,Ye=!!l.extensions,le=i.NoToneMapping;l.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(le=e.toneMapping);let Je=Ze?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,He={shaderID:Q,shaderType:l.type,shaderName:l.name,vertexShader:We,fragmentShader:y,defines:l.defines,customVertexShaderID:k,customFragmentShaderID:ae,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:K,batching:qe,batchingColor:qe&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,outputColorSpace:me===null?e.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:re,matcap:Pe,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Je.length-1:null,envMapSize:Ze?Je[0].width:null,aoMap:vt,lightMap:ct,bumpMap:St,normalMap:et,displacementMap:Et,emissiveMap:dt,normalMapObjectSpace:et&&l.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:et&&l.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:et&&l.normalMapType===i.TangentSpaceNormalMap&&Eu(l.normalMap.format),metalnessMap:Wt,roughnessMap:Zt,anisotropy:en,anisotropyMap:Ce,clearcoat:A,clearcoatMap:T,clearcoatNormalMap:h,clearcoatRoughnessMap:B,diffuseRoughness:Be,diffuseRoughnessMap:ie,dispersion:ye,retroreflection:Se,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:Xe,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:te,specularColorMap:ge,specularIntensityMap:De,transmission:ue,transmissionMap:U,thicknessMap:j,gradientMap:se,opaque:l.transparent===!1&&l.blending===i.NormalBlending&&l.alphaToCoverage===!1,alphaMap:fe,alphaTest:xe,alphaHash:Te,combine:l.combine,mapUv:re&&w(l.map.channel),aoMapUv:vt&&w(l.aoMap.channel),lightMapUv:ct&&w(l.lightMap.channel),bumpMapUv:St&&w(l.bumpMap.channel),normalMapUv:et&&w(l.normalMap.channel),displacementMapUv:Et&&w(l.displacementMap.channel),emissiveMapUv:dt&&w(l.emissiveMap.channel),metalnessMapUv:Wt&&w(l.metalnessMap.channel),roughnessMapUv:Zt&&w(l.roughnessMap.channel),anisotropyMapUv:Ce&&w(l.anisotropyMap.channel),clearcoatMapUv:T&&w(l.clearcoatMap.channel),clearcoatNormalMapUv:h&&w(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&w(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&w(l.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&w(l.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&w(l.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&w(l.sheenColorMap.channel),sheenRoughnessMapUv:J&&w(l.sheenRoughnessMap.channel),specularMapUv:te&&w(l.specularMap.channel),specularColorMapUv:ge&&w(l.specularColorMap.channel),specularIntensityMapUv:De&&w(l.specularIntensityMap.channel),transmissionMapUv:U&&w(l.transmissionMap.channel),thicknessMapUv:j&&w(l.thicknessMap.channel),alphaMapUv:fe&&w(l.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(et||en),vertexNormals:!!W.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(re||fe),fog:!!H,useFog:l.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||W.attributes.normal===void 0&&et===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:de,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Re=>Re.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:le,decodeVideoTexture:re&&l.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(l.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:dt&&l.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(l.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===i.DoubleSide,flipSided:l.side===i.BackSide,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Ye&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&l.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return He.vertexUv1s=p.has(1),He.vertexUv2s=p.has(2),He.vertexUv3s=p.has(3),p.clear(),He}function D(l){let v=[];if(l.shaderID?v.push(l.shaderID):(v.push(l.customVertexShaderID),v.push(l.customFragmentShaderID)),l.defines!==void 0)for(let N in l.defines)v.push(N),v.push(l.defines[N]);return l.isRawShaderMaterial===!1&&(u(v,l),d(v,l)),v.push(l.customProgramCacheKey),v.join()}function u(l,v){l.push(v.precision),l.push(v.outputColorSpace),l.push(v.envMapMode),l.push(v.envMapPMREM),l.push(v.envMapMaxLod),l.push(v.envMapSize),l.push(v.mapUv),l.push(v.alphaMapUv),l.push(v.lightMapUv),l.push(v.aoMapUv),l.push(v.bumpMapUv),l.push(v.normalMapUv),l.push(v.displacementMapUv),l.push(v.emissiveMapUv),l.push(v.metalnessMapUv),l.push(v.roughnessMapUv),l.push(v.anisotropyMapUv),l.push(v.clearcoatMapUv),l.push(v.clearcoatNormalMapUv),l.push(v.clearcoatRoughnessMapUv),l.push(v.diffuseRoughnessMapUv),l.push(v.iridescenceMapUv),l.push(v.iridescenceThicknessMapUv),l.push(v.sheenColorMapUv),l.push(v.sheenRoughnessMapUv),l.push(v.specularMapUv),l.push(v.specularColorMapUv),l.push(v.specularIntensityMapUv),l.push(v.transmissionMapUv),l.push(v.thicknessMapUv),l.push(v.combine),l.push(v.fogExp2),l.push(v.sizeAttenuation),l.push(v.morphTargetsCount),l.push(v.numSunLights),l.push(v.numDirLights),l.push(v.numPointLights),l.push(v.numSpotLights),l.push(v.numSpotLightMaps),l.push(v.numHemiLights),l.push(v.numRectAreaLights),l.push(v.numSunLightShadows),l.push(v.numDirLightShadows),l.push(v.numPointLightShadows),l.push(v.numSpotLightShadows),l.push(v.numSpotLightShadowsWithMaps),l.push(v.numLightProbeGrids),l.push(v.shadowMapType),l.push(v.toneMapping),l.push(v.numClippingPlanes),l.push(v.numClipIntersection),l.push(v.depthPacking)}function d(l,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),l.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),l.push(s.mask)}function E(l){let v=g[l.type],N;if(v){let I=An[v];N=i.UniformsUtils.clone(I.uniforms)}else N=l.uniforms;return N}function L(l,v){let N=x.get(v);return N!==void 0?++N.usedTimes:(N=new _u(e,v,l,r),_.push(N),x.set(v,N)),N}function P(l){if(--l.usedTimes===0){let v=_.indexOf(l);_[v]=_[_.length-1],_.pop(),x.delete(l.cacheKey),l.destroy()}}function R(l){f.remove(l)}function M(){f.dispose()}return{getParameters:S,getProgramCacheKey:D,getUniforms:E,acquireProgram:L,releaseProgram:P,releaseShaderCache:R,programs:_,dispose:M}}function Mu(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let f=e.get(s);return f===void 0&&(f={},e.set(s,f)),f}function a(s){e.delete(s)}function r(s,f,p){e.get(s)[f]=p}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function Su(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ro(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function oo(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(g){let w=0;return g.isInstancedMesh&&(w+=2),g.isSkinnedMesh&&(w+=1),w}function f(g,w,S,D,u,d){let E=e[n];return E===void 0?(E={id:g.id,object:g,geometry:w,material:S,materialVariant:s(g),groupOrder:D,renderOrder:g.renderOrder,z:u,group:d},e[n]=E):(E.id=g.id,E.object=g,E.geometry=w,E.material=S,E.materialVariant=s(g),E.groupOrder=D,E.renderOrder=g.renderOrder,E.z=u,E.group=d),n++,E}function p(g,w,S,D,u,d,E){E.reversedDepth===!0&&(u=-u);let L=f(g,w,S,D,u,d);S.transmission>0?a.push(L):S.transparent===!0?r.push(L):t.push(L)}function _(g,w,S,D,u,d){let E=f(g,w,S,D,u,d);S.transmission>0?a.unshift(E):S.transparent===!0?r.unshift(E):t.unshift(E)}function x(g,w){t.length>1&&t.sort(g||Su),a.length>1&&a.sort(w||ro),r.length>1&&r.sort(w||ro)}function b(){for(let g=n,w=e.length;g<w;g++){let S=e[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:p,unshift:_,finish:b,sort:x}}function Tu(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new oo,e.set(a,[s])):r>=o.length?(s=new oo,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ru(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function bu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Au=0;function wu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function yu(e){let n=new Ru,t=bu(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function f(_){let x=0,b=0,g=0,w=0,S=0,D=0,u=0,d=0,E=0,L=0,P=0,R=0,M=0,l=0,v=0,N=0;_.sort(wu);for(let O=0,q=_.length;O<q;O++){let H=_[O],W=H.color,V=H.intensity,Z=H.distance,G=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===i.RGFormat?G=H.shadow.map.texture:G=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)x+=W.r*V,b+=W.g*V,g+=W.b*V;else if(H.isSunLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),a.sunShadow[S]=Y,a.sunShadowMap[S]=G;let ee=K.getViewportCount();for(let de=0;de<ee;de++)a.sunShadowMatrix[D+de]=K.getMatrix(de),a.sunShadowCascade[D+de]=K._cascadeData[de];D+=ee,S++}a.sun[w]=Q,w++}else if(H.isDirectionalLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.directionalShadow[u]=Y,a.directionalShadowMap[u]=G,a.directionalShadowMatrix[u]=H.shadow.matrix,R++}a.directional[u]=Q,u++}else if(H.isSpotLight){let Q=n.get(H);Q.position.setFromMatrixPosition(H.matrixWorld),Q.color.copy(W).multiplyScalar(V),Q.distance=Z,Q.coneCos=Math.cos(H.angle),Q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Q.decay=H.decay,a.spot[E]=Q;let K=H.shadow;if(H.map&&(a.spotLightMap[v]=H.map,v++,K.updateMatrices(H),H.castShadow&&N++),a.spotLightMatrix[E]=K.matrix,H.castShadow){let Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.spotShadow[E]=Y,a.spotShadowMap[E]=G,l++}E++}else if(H.isRectAreaLight){let Q=n.get(H);Q.color.copy(W).multiplyScalar(V),Q.halfWidth.set(H.width*.5,0,0),Q.halfHeight.set(0,H.height*.5,0),a.rectArea[L]=Q,L++}else if(H.isPointLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),Q.distance=H.distance,Q.decay=H.decay,H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,a.pointShadow[d]=Y,a.pointShadowMap[d]=G,a.pointShadowMatrix[d]=H.shadow.matrix,M++}a.point[d]=Q,d++}else if(H.isHemisphereLight){let Q=n.get(H);Q.skyColor.copy(H.color).multiplyScalar(V),Q.groundColor.copy(H.groundColor).multiplyScalar(V),a.hemi[P]=Q,P++}}L>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=be.LTC_FLOAT_1,a.rectAreaLTC2=be.LTC_FLOAT_2):(a.rectAreaLTC1=be.LTC_HALF_1,a.rectAreaLTC2=be.LTC_HALF_2)),a.ambient[0]=x,a.ambient[1]=b,a.ambient[2]=g;let I=a.hash;(I.sunLength!==w||I.directionalLength!==u||I.pointLength!==d||I.spotLength!==E||I.rectAreaLength!==L||I.hemiLength!==P||I.numSunShadows!==S||I.numDirectionalShadows!==R||I.numPointShadows!==M||I.numSpotShadows!==l||I.numSpotMaps!==v)&&(a.sun.length=w,a.directional.length=u,a.spot.length=E,a.rectArea.length=L,a.point.length=d,a.hemi.length=P,a.sunShadow.length=S,a.sunShadowMap.length=S,a.sunShadowMatrix.length=D,a.sunShadowCascade.length=D,a.directionalShadow.length=R,a.directionalShadowMap.length=R,a.directionalShadowMatrix.length=R,a.pointShadow.length=M,a.pointShadowMap.length=M,a.pointShadowMatrix.length=M,a.spotShadow.length=l,a.spotShadowMap.length=l,a.spotLightMatrix.length=l+v-N,a.spotLightMap.length=v,a.numSpotLightShadowsWithMaps=N,I.sunLength=w,I.directionalLength=u,I.pointLength=d,I.spotLength=E,I.rectAreaLength=L,I.hemiLength=P,I.numSunShadows=S,I.numDirectionalShadows=R,I.numPointShadows=M,I.numSpotShadows=l,I.numSpotMaps=v,a.version=Au++)}function p(_,x){let b=0,g=0,w=0,S=0,D=0,u=0,d=x.matrixWorldInverse;for(let E=0,L=_.length;E<L;E++){let P=_[E];if(P.isSunLight){let R=a.sun[b];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(d),b++}else if(P.isDirectionalLight){let R=a.directional[g];R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),g++}else if(P.isSpotLight){let R=a.spot[S];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),S++}else if(P.isRectAreaLight){let R=a.rectArea[D];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(d),s.identity(),o.copy(P.matrixWorld),o.premultiply(d),s.extractRotation(o),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),D++}else if(P.isPointLight){let R=a.point[w];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(d),w++}else if(P.isHemisphereLight){let R=a.hemi[u];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(d),u++}}}return{setup:f,setupView:p,state:a}}function so(e){let n=new yu(e),t=[],a=[],r=[];function o(b){x.camera=b,t.length=0,a.length=0,r.length=0}function s(b){b.isLightProbeGrid?r.push(b):t.push(b)}function f(b){a.push(b)}function p(){n.setup(t),r.sort((b,g)=>b.priority-g.priority||b.id-g.id)}function _(b){n.setupView(t,b)}let x={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:x,setupLights:p,setupLightsView:_,pushLight:s,pushShadow:f}}function Cu(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),f;return s===void 0?(f=new so(e),n.set(r,[f])):o>=s.length?(f=new so(e),s.push(f)):f=s[o],f}function a(){n=new WeakMap}return{get:t,dispose:a}}var Lu=`void main() {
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
}`,Du=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],Iu=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],lo=new i.Matrix4,vi=new i.Vector3,Pa=new i.Vector3;function Uu(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,f=new i.MeshDepthMaterial,p=new i.MeshDistanceMaterial,_={},x=t.maxTextureSize,b={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},g=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:Lu,fragmentShader:Pu}),w=g.clone();w.defines.HORIZONTAL_PASS=1;let S=new i.BufferGeometry;S.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new i.Mesh(S,g),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let d=this.type;this.render=function(M,l,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let N=e.getRenderTarget(),I=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),q=e.state;q.setBlending(i.NoBlending),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=d!==this.type;H&&l.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=M.length;W<V;W++){let Z=M[W],G=Z.shadow;if(G===void 0){(0,i.warn)("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let Q=G.getFrameExtents();r.multiply(Q),o.copy(G.mapSize),(r.x>x||r.y>x)&&(r.x>x&&(o.x=Math.floor(x/Q.x),r.x=o.x*Q.x,G.mapSize.x=o.x),r.y>x&&(o.y=Math.floor(x/Q.y),r.y=o.y*Q.y,G.mapSize.y=o.y));let K=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===i.VSMShadowMap){if(Z.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=i.DepthFormat,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=i.NearestFilter,G.map.depthTexture.magFilter=i.NearestFilter}else Z.isPointLight?(G.map=new xi(r.x),G.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(G.map=new i.WebGLRenderTarget(r.x,r.y),G.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(G.map.depthTexture.compareFunction=K?i.GreaterEqualCompare:i.LessEqualCompare,G.map.depthTexture.minFilter=i.LinearFilter,G.map.depthTexture.magFilter=i.LinearFilter):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=i.NearestFilter,G.map.depthTexture.magFilter=i.NearestFilter);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,v);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let de=0;de<Y;de++){let We=G.getCamera(de);if(Z.isPointLight){let y=G.camera,k=G.matrix,ae=Z.distance||y.far;ae!==y.far&&(y.far=ae,y.updateProjectionMatrix()),vi.setFromMatrixPosition(Z.matrixWorld),y.position.copy(vi),Pa.copy(y.position),Pa.add(Du[de]),y.up.copy(Iu[de]),y.lookAt(Pa),y.updateMatrixWorld(),k.makeTranslation(-vi.x,-vi.y,-vi.z),lo.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(lo,y.coordinateSystem,y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,de),e.clear();else{de===0&&(e.setRenderTarget(G.map),e.clear());let y=G.getViewport(de);s.set(o.x*y.x,o.y*y.y,o.x*y.z,o.y*y.w),q.viewport(s)}a=G.getFrustum(de),P(l,v,We,Z,ee,this.type)}G.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&E(G,v),G.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(N,I,O)};function E(M,l){let v=n.update(D);g.defines.VSM_SAMPLES!==M.blurSamples&&(g.defines.VSM_SAMPLES=M.blurSamples,w.defines.VSM_SAMPLES=M.blurSamples,g.needsUpdate=!0,w.needsUpdate=!0),M.mapPass===null?M.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),g.uniforms.shadow_pass.value=M.map.depthTexture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(l,null,v,g,D,null),w.uniforms.shadow_pass.value=M.mapPass.texture,w.uniforms.resolution.value.set(M.map.width,M.map.height),w.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(l,null,v,w,D,null)}function L(M,l,v,N){let I=null,O=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)I=O;else if(I=v.isPointLight===!0?p:f,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){let q=I.uuid,H=l.uuid,W=_[q];W===void 0&&(W={},_[q]=W);let V=W[H];V===void 0&&(V=I.clone(),W[H]=V,l.addEventListener("dispose",R)),I=V}if(I.visible=l.visible,I.wireframe=l.wireframe,N===i.VSMShadowMap?I.side=l.shadowSide!==null?l.shadowSide:l.side:I.side=l.shadowSide!==null?l.shadowSide:b[l.side],I.alphaMap=l.alphaMap,I.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,I.map=l.map,I.clipShadows=l.clipShadows,I.clippingPlanes=l.clippingPlanes,I.clipIntersection=l.clipIntersection,I.displacementMap=l.displacementMap,I.displacementScale=l.displacementScale,I.displacementBias=l.displacementBias,I.wireframeLinewidth=l.wireframeLinewidth,I.linewidth=l.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=e.properties.get(I);q.light=v}return I}function P(M,l,v,N,I,O){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===i.VSMShadowMap)&&(!M.frustumCulled||M.intersectsFrustum(a))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let W=n.update(M),V=M.material;if(Array.isArray(V)){let Z=W.groups;for(let G=0,Q=Z.length;G<Q;G++){let K=Z[G],Y=V[K.materialIndex];if(Y&&Y.visible){let ee=L(M,Y,N,O);M.onBeforeShadow(e,M,l,v,W,ee,K),e.renderBufferDirect(v,null,W,ee,M,K),M.onAfterShadow(e,M,l,v,W,ee,K)}}}else if(V.visible){let Z=L(M,V,N,O);M.onBeforeShadow(e,M,l,v,W,Z,null),e.renderBufferDirect(v,null,W,Z,M,null),M.onAfterShadow(e,M,l,v,W,Z,null)}}let H=M.children;for(let W=0,V=H.length;W<V;W++)P(H[W],l,v,N,I,O)}function R(M){M.target.removeEventListener("dispose",R);for(let v in _){let N=_[v],I=M.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function Nu(e,n){function t(){let U=!1,j=new i.Vector4,se=null,fe=new i.Vector4(0,0,0,0);return{setMask:function(xe){se!==xe&&!U&&(e.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){U=xe},setClear:function(xe,Te,Ye,le,Je){Je===!0&&(xe*=le,Te*=le,Ye*=le),j.set(xe,Te,Ye,le),fe.equals(j)===!1&&(e.clearColor(xe,Te,Ye,le),fe.copy(j))},reset:function(){U=!1,se=null,fe.set(-1,0,0,0)}}}function a(){let U=!1,j=!1,se=null,fe=null,xe=null;return{setReversed:function(Te){if(j!==Te){let Ye=n.get("EXT_clip_control");Te?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),j=Te;let le=xe;xe=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(Te){Te?ce(e.DEPTH_TEST):Le(e.DEPTH_TEST)},setMask:function(Te){se!==Te&&!U&&(e.depthMask(Te),se=Te)},setFunc:function(Te){if(j&&(Te=i.ReversedDepthFuncs[Te]),fe!==Te){switch(Te){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Te}},setLocked:function(Te){U=Te},setClear:function(Te){xe!==Te&&(xe=Te,j&&(Te=1-Te),e.clearDepth(Te))},reset:function(){U=!1,se=null,fe=null,xe=null,j=!1}}}function r(){let U=!1,j=null,se=null,fe=null,xe=null,Te=null,Ye=null,le=null,Je=null;return{setTest:function(He){U||(He?ce(e.STENCIL_TEST):Le(e.STENCIL_TEST))},setMask:function(He){j!==He&&!U&&(e.stencilMask(He),j=He)},setFunc:function(He,Re,tt){(se!==He||fe!==Re||xe!==tt)&&(e.stencilFunc(He,Re,tt),se=He,fe=Re,xe=tt)},setOp:function(He,Re,tt){(Te!==He||Ye!==Re||le!==tt)&&(e.stencilOp(He,Re,tt),Te=He,Ye=Re,le=tt)},setLocked:function(He){U=He},setClear:function(He){Je!==He&&(e.clearStencil(He),Je=He)},reset:function(){U=!1,j=null,se=null,fe=null,xe=null,Te=null,Ye=null,le=null,Je=null}}}let o=new t,s=new a,f=new r,p={},_=new WeakMap,x={},b={},g={},w=new WeakMap,S=[],D=null,u=!1,d=null,E=null,L=null,P=null,R=null,M=null,l=null,v=new i.Color(0,0,0),N=0,I=!1,O=null,q=null,H=null,W=null,V=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=Q>=2);let Y=null,ee={},de=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),y=new i.Vector4().fromArray(de),k=new i.Vector4().fromArray(We);function ae(U,j,se,fe){let xe=new Uint8Array(4),Te=e.createTexture();e.bindTexture(U,Te),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ye=0;Ye<se;Ye++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(j+Ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return Te}let me={};me[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),me[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),me[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),f.setClear(0),ce(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),et(!1),Et(i.CullFaceBack),ce(e.CULL_FACE),ct(i.NoBlending);function ce(U){x[U]!==!0&&(e.enable(U),x[U]=!0)}function Le(U){x[U]!==!1&&(e.disable(U),x[U]=!1)}function qe(U,j){return U===e.FRAMEBUFFER?g[e.DRAW_FRAMEBUFFER]===j&&g[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),g[e.DRAW_FRAMEBUFFER]=j,g[e.READ_FRAMEBUFFER]=j,!0):g[U]===j?!1:(e.bindFramebuffer(U,j),g[U]=j,!0)}function re(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),g[U]||null}function Pe(U,j){let se=S,fe=!1;if(U){se=w.get(j),se===void 0&&(se=[],w.set(j,se));let xe=U.textures;if(se.length!==xe.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Ye=xe.length;Te<Ye;Te++)se[Te]=e.COLOR_ATTACHMENT0+Te;se.length=xe.length,fe=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,fe=!0);fe&&e.drawBuffers(se)}function je(U){return D!==U?(e.useProgram(U),D=U,!0):!1}let Ze={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};Ze[i.MinEquation]=e.MIN,Ze[i.MaxEquation]=e.MAX;let vt={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ct(U,j,se,fe,xe,Te,Ye,le,Je,He){if(U===i.NoBlending){u===!0&&(Le(e.BLEND),u=!1);return}if(u===!1&&(ce(e.BLEND),u=!0),U!==i.CustomBlending){if(U!==d||He!==I){if((E!==i.AddEquation||R!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),E=i.AddEquation,R=i.AddEquation),He)switch(U){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}else switch(U){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}L=null,P=null,M=null,l=null,v.set(0,0,0),N=0,d=U,I=He}return}xe=xe||j,Te=Te||se,Ye=Ye||fe,(j!==E||xe!==R)&&(e.blendEquationSeparate(Ze[j],Ze[xe]),E=j,R=xe),(se!==L||fe!==P||Te!==M||Ye!==l)&&(e.blendFuncSeparate(vt[se],vt[fe],vt[Te],vt[Ye]),L=se,P=fe,M=Te,l=Ye),(le.equals(v)===!1||Je!==N)&&(e.blendColor(le.r,le.g,le.b,Je),v.copy(le),N=Je),d=U,I=!1}function St(U,j){U.side===i.DoubleSide?Le(e.CULL_FACE):ce(e.CULL_FACE);let se=U.side===i.BackSide;j&&(se=!se),et(se),U.blending===i.NormalBlending&&U.transparent===!1?ct(i.NoBlending):ct(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);let fe=U.stencilWrite;f.setTest(fe),fe&&(f.setMask(U.stencilWriteMask),f.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),f.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):Le(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){O!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),O=U)}function Et(U){U!==i.CullFaceNone?(ce(e.CULL_FACE),U!==q&&(U===i.CullFaceBack?e.cullFace(e.BACK):U===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Le(e.CULL_FACE),q=U}function dt(U){U!==H&&(G&&e.lineWidth(U),H=U)}function Wt(U,j,se){U?(ce(e.POLYGON_OFFSET_FILL),(W!==j||V!==se)&&(W=j,V=se,s.getReversed()&&(j=-j,se=-se),e.polygonOffset(j,se))):Le(e.POLYGON_OFFSET_FILL)}function Zt(U){U?ce(e.SCISSOR_TEST):Le(e.SCISSOR_TEST)}function en(U){U===void 0&&(U=e.TEXTURE0+Z-1),Y!==U&&(e.activeTexture(U),Y=U)}function A(U,j,se){se===void 0&&(Y===null?se=e.TEXTURE0+Z-1:se=Y);let fe=ee[se];fe===void 0&&(fe={type:void 0,texture:void 0},ee[se]=fe),(fe.type!==U||fe.texture!==j)&&(Y!==se&&(e.activeTexture(se),Y=se),e.bindTexture(U,j||me[U]),fe.type=U,fe.texture=j)}function Be(){let U=ee[Y];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function oe(){try{e.texSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function ue(){try{e.compressedTexSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function T(){try{e.texStorage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function h(){try{e.texStorage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function B(){try{e.texImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function ie(){try{e.texImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function ne(U){return b[U]!==void 0?b[U]:e.getParameter(U)}function pe(U,j){b[U]!==j&&(e.pixelStorei(U,j),b[U]=j)}function _e(U){y.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),y.copy(U))}function J(U){k.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),k.copy(U))}function te(U,j){let se=_.get(j);se===void 0&&(se=new WeakMap,_.set(j,se));let fe=se.get(U);fe===void 0&&(fe=e.getUniformBlockIndex(j,U.name),e.uniformBlockBinding(j,fe,fe),se.set(U,fe))}function ge(U,j,se){let xe=_.get(j).get(U);p[xe]!==se&&(e.bindBufferBase(e.UNIFORM_BUFFER,xe,se),p[xe]=se)}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),x={},b={},Y=null,ee={},g={},p={},w=new WeakMap,S=[],D=null,u=!1,d=null,E=null,L=null,P=null,R=null,M=null,l=null,v=new i.Color(0,0,0),N=0,I=!1,O=null,q=null,H=null,W=null,V=null,y.set(0,0,e.canvas.width,e.canvas.height),k.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),f.reset()}return{buffers:{color:o,depth:s,stencil:f},enable:ce,disable:Le,bindFramebuffer:qe,getBoundFramebuffer:re,drawBuffers:Pe,useProgram:je,setBlending:ct,setMaterial:St,setFlipSided:et,setCullFace:Et,setLineWidth:dt,setPolygonOffset:Wt,setScissorTest:Zt,activeTexture:en,bindTexture:A,unbindTexture:Be,compressedTexImage2D:ye,compressedTexImage3D:Se,texImage2D:B,texImage3D:ie,pixelStorei:pe,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:T,texStorage3D:h,texSubImage2D:oe,texSubImage3D:Xe,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ce,scissor:_e,viewport:J,reset:De}}function Fu(e,n,t,a,r,o,s){let f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new i.Vector2,x=new WeakMap,b=new Set,g,w=new WeakMap,S=new Set,D=new FinalizationRegistry(T=>S.delete(T)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,h){return u?new OffscreenCanvas(T,h):(0,i.createElementNS)("canvas")}function E(T,h,B){let ie=1,ne=Ce(T);if((ne.width>B||ne.height>B)&&(ie=B/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pe=Math.floor(ie*ne.width),_e=Math.floor(ie*ne.height);g===void 0&&(g=d(pe,_e));let J=h?d(pe,_e):g;return J.width=pe,J.height=_e,J.getContext("2d").drawImage(T,0,0,pe,_e),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+_e+")."),J}else return"data"in T&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function L(T){return T.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function P(T){e.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(T,h,B,ie,ne,pe=!1){if(T!==null){if(e[T]!==void 0)return e[T];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e;ie&&(_e=n.get("EXT_texture_norm16"),_e||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=h;if(h===e.RED&&(B===e.FLOAT&&(J=e.R32F),B===e.HALF_FLOAT&&(J=e.R16F),B===e.UNSIGNED_BYTE&&(J=e.R8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),B===e.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),h===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.R8UI),B===e.UNSIGNED_SHORT&&(J=e.R16UI),B===e.UNSIGNED_INT&&(J=e.R32UI),B===e.BYTE&&(J=e.R8I),B===e.SHORT&&(J=e.R16I),B===e.INT&&(J=e.R32I)),h===e.RG&&(B===e.FLOAT&&(J=e.RG32F),B===e.HALF_FLOAT&&(J=e.RG16F),B===e.UNSIGNED_BYTE&&(J=e.RG8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),B===e.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RG8UI),B===e.UNSIGNED_SHORT&&(J=e.RG16UI),B===e.UNSIGNED_INT&&(J=e.RG32UI),B===e.BYTE&&(J=e.RG8I),B===e.SHORT&&(J=e.RG16I),B===e.INT&&(J=e.RG32I)),h===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGB8UI),B===e.UNSIGNED_SHORT&&(J=e.RGB16UI),B===e.UNSIGNED_INT&&(J=e.RGB32UI),B===e.BYTE&&(J=e.RGB8I),B===e.SHORT&&(J=e.RGB16I),B===e.INT&&(J=e.RGB32I)),h===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),B===e.UNSIGNED_INT&&(J=e.RGBA32UI),B===e.BYTE&&(J=e.RGBA8I),B===e.SHORT&&(J=e.RGBA16I),B===e.INT&&(J=e.RGBA32I)),h===e.RGB&&(B===e.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),B===e.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),h===e.RGBA){let te=pe?i.LinearTransfer:i.ColorManagement.getTransfer(ne);B===e.FLOAT&&(J=e.RGBA32F),B===e.HALF_FLOAT&&(J=e.RGBA16F),B===e.UNSIGNED_BYTE&&(J=te===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),B===e.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function l(T,h){let B;return T?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?B=e.DEPTH24_STENCIL8:h===i.FloatType?B=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(B=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?B=e.DEPTH_COMPONENT24:h===i.FloatType?B=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(B=e.DEPTH_COMPONENT16),B}function v(T,h){return L(T)===!0||T.isFramebufferTexture&&T.minFilter!==i.NearestFilter&&T.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?h.mipmaps.length:1}function N(T){let h=new WeakRef(T);a.get(T).__ref=h,S.add(h),D.register(T,h,h)}function I(T){let h=a.get(T).__ref;h!==void 0&&(S.delete(h),D.unregister(h))}function O(T){H(T.target)}function q(T){W(T.target)}function H(T){T.removeEventListener("dispose",O),I(T),Z(T),T.isVideoTexture&&x.delete(T),T.isHTMLTexture&&b.delete(T)}function W(T){T.removeEventListener("dispose",q),I(T),Q(T)}function V(){for(let T of S){let h=T.deref();h!==void 0&&(h.isRenderTarget===!0?W(h):H(h))}S.clear(),b.clear()}function Z(T){let h=a.get(T);if(h.__webglInit===void 0)return;let B=T.source,ie=w.get(B);if(ie){let ne=ie[h.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(T),Object.keys(ie).length===0&&w.delete(B)}a.remove(T)}function G(T){let h=a.get(T);e.deleteTexture(h.__webglTexture);let B=T.source,ie=w.get(B);delete ie[h.__cacheKey],s.memory.textures--}function Q(T){let h=a.get(T);h.__depthDisposeCallback&&h.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&H(B),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(h.__webglFramebuffer[ne]))for(let pe=0;pe<h.__webglFramebuffer[ne].length;pe++)e.deleteFramebuffer(h.__webglFramebuffer[ne][pe]);else e.deleteFramebuffer(h.__webglFramebuffer[ne]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[ne])}else{if(Array.isArray(h.__webglFramebuffer))for(let ne=0;ne<h.__webglFramebuffer.length;ne++)e.deleteFramebuffer(h.__webglFramebuffer[ne]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let ne=0;ne<h.__webglColorRenderbuffer.length;ne++)h.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[ne]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ie=T.textures;for(let ne=0,pe=ie.length;ne<pe;ne++){let _e=a.get(ie[ne]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),a.remove(ie[ne])}a.remove(T)}let K=0;function Y(){K=0}function ee(){return K}function de(T){K=T}function We(){let T=K;return T>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,T}function y(T){let h=[];return h.push(T.wrapS),h.push(T.wrapT),h.push(T.wrapR||0),h.push(T.magFilter),h.push(T.minFilter),h.push(T.anisotropy),h.push(T.internalFormat),h.push(T.format),h.push(T.type),h.push(T.generateMipmaps),h.push(T.mipmapsAutoUpdate),h.push(T.premultiplyAlpha),h.push(T.flipY),h.push(T.unpackAlignment),h.push(T.colorSpace),h.join()}function k(T,h){let B=a.get(T);if(T.isVideoTexture&&Xe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let ie=T.image;if(ie===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(B,T,h);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+h)}function ae(T,h){let B=a.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ct(B,T,h);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+h)}function me(T,h){let B=a.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ct(B,T,h);return}t.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+h)}function ce(T,h){let B=a.get(T);if(T.version>0&&B.__version!==T.version){St(B,T,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+h)}let Le={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},qe={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},re={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function Pe(T,h){let B=h.magFilter,ie=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((B!==i.NearestFilter||ie!==i.NearestFilter&&ie!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=i.NearestFilter,ie=ie!==i.NearestFilter&&ie!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(T,e.TEXTURE_WRAP_S,Le[h.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Le[h.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Le[h.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,qe[B]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,qe[ie]),h.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,re[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let ne=n.get("EXT_texture_filter_anisotropic");e.texParameterf(T,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function je(T,h){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,h.addEventListener("dispose",O),N(h));let ie=h.source,ne=w.get(ie);ne===void 0&&(ne={},w.set(ie,ne));let pe=y(h);if(pe!==T.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ne[pe].usedTimes++;let _e=ne[T.__cacheKey];_e!==void 0&&(ne[T.__cacheKey].usedTimes--,_e.usedTimes===0&&G(h)),T.__cacheKey=pe,T.__webglTexture=ne[pe].texture}return B}function Ze(T,h,B){return Math.floor(Math.floor(T/B)/h)}function vt(T,h,B,ie){let pe=T.updateRanges;if(pe.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,B,ie,h.data);else{pe.sort((De,U)=>De.start-U.start);let _e=0;for(let De=1;De<pe.length;De++){let U=pe[_e],j=pe[De],se=U.start+U.count,fe=Ze(j.start,h.width,4),xe=Ze(U.start,h.width,4);j.start<=se+1&&fe===xe&&Ze(j.start+j.count-1,h.width,4)===fe?U.count=Math.max(U.count,j.start+j.count-U.start):(++_e,pe[_e]=j)}pe.length=_e+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),te=t.getParameter(e.UNPACK_SKIP_PIXELS),ge=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let De=0,U=pe.length;De<U;De++){let j=pe[De],se=Math.floor(j.start/4),fe=Math.ceil(j.count/4),xe=se%h.width,Te=Math.floor(se/h.width),Ye=fe,le=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(e.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(e.TEXTURE_2D,0,xe,Te,Ye,le,B,ie,h.data)}T.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,te),t.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function ct(T,h,B){let ie=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ie=e.TEXTURE_3D);let ne=je(T,h),pe=h.source;t.bindTexture(ie,T.__webglTexture,e.TEXTURE0+B);let _e=a.get(pe);if(pe.version!==_e.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let le=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),Je=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),He=h.colorSpace===i.NoColorSpace||le===Je?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let te=E(h.image,!1,r.maxTextureSize);te=ue(h,te);let ge=o.convert(h.format,h.colorSpace),De=o.convert(h.type),U=M(h.internalFormat,ge,De,h.normalized,h.colorSpace,h.isVideoTexture);Pe(ie,h);let j,se=h.mipmaps,fe=h.isVideoTexture!==!0,xe=_e.__version===void 0||ne===!0,Te=pe.dataReady,Ye=v(h,te);if(h.isDepthTexture)U=l(h.format===i.DepthStencilFormat,h.type),xe&&(fe?t.texStorage2D(e.TEXTURE_2D,1,U,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,U,te.width,te.height,0,ge,De,null));else if(h.isDataTexture)if(se.length>0){fe&&xe&&t.texStorage2D(e.TEXTURE_2D,Ye,U,se[0].width,se[0].height);for(let le=0,Je=se.length;le<Je;le++)j=se[le],fe?Te&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,De,j.data):t.texImage2D(e.TEXTURE_2D,le,U,j.width,j.height,0,ge,De,j.data);h.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(e.TEXTURE_2D,Ye,U,te.width,te.height),Te&&vt(h,te,ge,De)):t.texImage2D(e.TEXTURE_2D,0,U,te.width,te.height,0,ge,De,te.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,U,se[0].width,se[0].height,te.depth);for(let le=0,Je=se.length;le<Je;le++)if(j=se[le],h.format!==i.RGBAFormat)if(ge!==null)if(fe){if(Te)if(h.layerUpdates.size>0){let He=(0,i.getByteLength)(j.width,j.height,h.format,h.type);for(let Re of h.layerUpdates){let tt=j.data.subarray(Re*He/j.data.BYTES_PER_ELEMENT,(Re+1)*He/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,Re,j.width,j.height,1,ge,tt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ge,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,U,j.width,j.height,te.depth,0,j.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Te&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ge,De,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,le,U,j.width,j.height,te.depth,0,ge,De,j.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{fe&&xe&&t.texStorage2D(e.TEXTURE_2D,Ye,U,se[0].width,se[0].height);for(let le=0,Je=se.length;le<Je;le++)j=se[le],h.format!==i.RGBAFormat?ge!==null?fe?Te&&t.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(e.TEXTURE_2D,le,U,j.width,j.height,0,j.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Te&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,De,j.data):t.texImage2D(e.TEXTURE_2D,le,U,j.width,j.height,0,ge,De,j.data)}else if(h.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,U,te.width,te.height,te.depth),Te)if(h.layerUpdates.size>0){let le=(0,i.getByteLength)(te.width,te.height,h.format,h.type);for(let Je of h.layerUpdates){let He=te.data.subarray(Je*le/te.data.BYTES_PER_ELEMENT,(Je+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Je,te.width,te.height,1,ge,De,He)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,De,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,U,te.width,te.height,te.depth,0,ge,De,te.data);else if(h.isData3DTexture)fe?(xe&&t.texStorage3D(e.TEXTURE_3D,Ye,U,te.width,te.height,te.depth),Te&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,De,te.data)):t.texImage3D(e.TEXTURE_3D,0,U,te.width,te.height,te.depth,0,ge,De,te.data);else if(h.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(e.TEXTURE_2D,Ye,U,te.width,te.height);else{let le=te.width,Je=te.height;for(let He=0;He<Ye;He++)t.texImage2D(e.TEXTURE_2D,He,U,le,Je,0,ge,De,null),le>>=1,Je>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let le=e.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),b.add(h),le.onpaint=tt=>{let Nt=tt.changedElements;for(let hn of b)Nt.includes(hn.image)&&(hn.needsUpdate=!0)},le.requestPaint();return}let Je;try{Je=le.getElementImageDefaultSize(te)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;le.requestPaint();return}let He=Math.ceil(Je.width),Re=Math.ceil(Je.height);if(He===0||Re===0)return;(xe||T.__width!==He||T.__height!==Re)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,He,Re,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=He,T.__height=Re),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:He,height:Re}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(fe&&xe){let le=Ce(se[0]);t.texStorage2D(e.TEXTURE_2D,Ye,U,le.width,le.height)}for(let le=0,Je=se.length;le<Je;le++)j=se[le],fe?Te&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,ge,De,j):t.texImage2D(e.TEXTURE_2D,le,U,ge,De,j);h.generateMipmaps=!1}else if(fe){if(xe){let le=Ce(te);t.texStorage2D(e.TEXTURE_2D,Ye,U,le.width,le.height)}Te&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,De,te)}else t.texImage2D(e.TEXTURE_2D,0,U,ge,De,te);L(h)&&h.mipmapsAutoUpdate===!0&&P(ie),_e.__version=pe.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function St(T,h,B){if(h.image.length!==6)return;let ie=je(T,h),ne=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+B);let pe=a.get(ne);if(ne.version!==pe.__version||ie===!0){t.activeTexture(e.TEXTURE0+B);let _e=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),J=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),te=h.colorSpace===i.NoColorSpace||_e===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=h.isCompressedTexture||h.image[0].isCompressedTexture,De=h.image[0]&&h.image[0].isDataTexture,U=[];for(let Re=0;Re<6;Re++)!ge&&!De?U[Re]=E(h.image[Re],!0,r.maxCubemapSize):U[Re]=De?h.image[Re].image:h.image[Re],U[Re]=ue(h,U[Re]);let j=U[0],se=o.convert(h.format,h.colorSpace),fe=o.convert(h.type),xe=M(h.internalFormat,se,fe,h.normalized,h.colorSpace),Te=h.isVideoTexture!==!0,Ye=pe.__version===void 0||ie===!0,le=ne.dataReady,Je=v(h,j);Pe(e.TEXTURE_CUBE_MAP,h);let He;if(h.isDepthTexture){if(xe=l(h.format===i.DepthStencilFormat,h.type),Ye)if(Te)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let Re=0;Re<6;Re++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,xe,j.width,j.height,0,se,fe,null)}else if(ge){Te&&Ye&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Je,xe,j.width,j.height);for(let Re=0;Re<6;Re++){He=U[Re].mipmaps;for(let tt=0;tt<He.length;tt++){let Nt=He[tt];h.format!==i.RGBAFormat?se!==null?Te?le&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,0,0,Nt.width,Nt.height,se,Nt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,xe,Nt.width,Nt.height,0,Nt.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,0,0,Nt.width,Nt.height,se,fe,Nt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,xe,Nt.width,Nt.height,0,se,fe,Nt.data)}}}else{if(He=h.mipmaps,Te&&Ye){He.length>0&&Je++;let Re=Ce(U[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Je,xe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(De){Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,U[Re].width,U[Re].height,se,fe,U[Re].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,xe,U[Re].width,U[Re].height,0,se,fe,U[Re].data);for(let tt=0;tt<He.length;tt++){let hn=He[tt].image[Re].image;Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,0,0,hn.width,hn.height,se,fe,hn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,xe,hn.width,hn.height,0,se,fe,hn.data)}}else{Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se,fe,U[Re]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,xe,se,fe,U[Re]);for(let tt=0;tt<He.length;tt++){let Nt=He[tt];Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,0,0,se,fe,Nt.image[Re]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,xe,se,fe,Nt.image[Re])}}}L(h)&&h.mipmapsAutoUpdate===!0&&P(e.TEXTURE_CUBE_MAP),pe.__version=ne.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function et(T,h,B,ie,ne,pe){let _e=o.convert(B.format,B.colorSpace),J=o.convert(B.type),te=M(B.internalFormat,_e,J,B.normalized,B.colorSpace),ge=a.get(h),De=a.get(B);if(De.__renderTarget=h,!ge.__hasExternalTextures){let U=Math.max(1,h.width>>pe),j=Math.max(1,h.height>>pe);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,te,U,j,h.depth,0,_e,J,null):t.texImage2D(ne,pe,te,U,j,0,_e,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,T),oe(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,ne,De.__webglTexture,0,Se(h)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,ne,De.__webglTexture,pe),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Et(T,h,B){if(e.bindRenderbuffer(e.RENDERBUFFER,T),h.depthBuffer){let ie=h.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,pe=l(h.stencilBuffer,ne),_e=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;oe(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(h),pe,h.width,h.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(h),pe,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,pe,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,T)}else{let ie=h.textures;for(let ne=0;ne<ie.length;ne++){let pe=ie[ne],_e=o.convert(pe.format,pe.colorSpace),J=o.convert(pe.type),te=M(pe.internalFormat,_e,J,pe.normalized,pe.colorSpace);oe(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(h),te,h.width,h.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(h),te,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,te,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function dt(T,h,B){let ie=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,T),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=a.get(h.depthTexture);ne.__renderTarget=h;let pe=ie?h.depthTexture.image[0]:h.depthTexture.image;(!ne.__webglTexture||pe.width!==h.width||pe.height!==h.height)&&(pe.width=h.width,pe.height=h.height,h.depthTexture.needsUpdate=!0),ie?ce(h.depthTexture,0):k(h.depthTexture,0);let _e=ne.__webglTexture,J=Se(h),te=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,ge=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)oe(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,te,_e,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ge,te,_e,0);else if(h.depthTexture.format===i.DepthStencilFormat)oe(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,te,_e,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ge,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(T){let h=a.get(T),B=T.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==T.depthTexture){let ie=T.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ie){let ne=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),h.__depthDisposeCallback=ne}h.__boundDepthTexture=ie}if(T.depthTexture&&!h.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)dt(h.__webglFramebuffer[ie],T,ie);else T.texture.mipmaps.length>0?dt(h.__webglFramebuffer[0],T,0):dt(h.__webglFramebuffer,T,0);else if(B){h.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[ie]),h.__webglDepthbuffer[ie]===void 0)h.__webglDepthbuffer[ie]=e.createRenderbuffer(),Et(h.__webglDepthbuffer[ie],T,!1);else{let ne=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=h.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,pe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),Et(h.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,pe)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Zt(T,h,B){let ie=a.get(T);h!==void 0&&et(ie.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Wt(T)}function en(T){let h=T.texture,B=a.get(T),ie=a.get(h);T.addEventListener("dispose",q),N(T);let ne=T.textures,pe=T.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=h.version,s.memory.textures++),pe){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(h.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let te=0;te<h.mipmaps.length;te++)B.__webglFramebuffer[J][te]=e.createFramebuffer()}else B.__webglFramebuffer[J]=e.createFramebuffer()}else{if(h.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<h.mipmaps.length;J++)B.__webglFramebuffer[J]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(_e)for(let J=0,te=ne.length;J<te;J++){let ge=a.get(ne[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&oe(T)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<ne.length;J++){let te=ne[J];B.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let ge=o.convert(te.format,te.colorSpace),De=o.convert(te.type),U=M(te.internalFormat,ge,De,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),j=Se(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,U,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,B.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Et(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){t.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),Pe(e.TEXTURE_CUBE_MAP,h);for(let J=0;J<6;J++)if(h.mipmaps.length>0)for(let te=0;te<h.mipmaps.length;te++)et(B.__webglFramebuffer[J][te],T,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else et(B.__webglFramebuffer[J],T,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);L(h)?P(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,te=ne.length;J<te;J++){let ge=ne[J],De=a.get(ge),U=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(U,De.__webglTexture),Pe(U,ge),et(B.__webglFramebuffer,T,ge,e.COLOR_ATTACHMENT0+J,U,0),L(ge)&&P(U)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),Pe(J,h),h.mipmaps.length>0)for(let te=0;te<h.mipmaps.length;te++)et(B.__webglFramebuffer[te],T,h,e.COLOR_ATTACHMENT0,J,te);else et(B.__webglFramebuffer,T,h,e.COLOR_ATTACHMENT0,J,0);L(h)?P(J):h.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Wt(T)}function A(T){let h=T.textures;for(let B=0,ie=h.length;B<ie;B++){let ne=h[B];if(L(ne)&&ne.mipmapsAutoUpdate===!0){let pe=R(T),_e=a.get(ne).__webglTexture;t.bindTexture(pe,_e),P(pe),t.unbindTexture()}}}let Be=[];function ye(T){if(T.samples>0){if(oe(T)===!1){let h=T.textures,B=T.width,ie=T.height,ne=e.COLOR_BUFFER_BIT,pe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=a.get(T),J=h.length>1;if(J)for(let ge=0;ge<h.length;ge++)t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<h.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let De=a.get(h[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,De,0)}e.blitFramebuffer(0,0,B,ie,0,0,B,ie,ne,e.NEAREST),p===!0&&(Be.length=0,Be.push(e.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Be.push(pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<h.length;ge++){t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let De=a.get(h[ge]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,De,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&p){let h=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function Se(T){return Math.min(r.maxSamples,T.samples)}function oe(T){let h=a.get(T);return T.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Xe(T){let h=s.render.frame;x.get(T)!==h&&(x.set(T,h),T.update())}function ue(T,h){let B=T.colorSpace,ie=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==i.LinearSRGBColorSpace&&B!==i.NoColorSpace&&(i.ColorManagement.getTransfer(B)===i.SRGBTransfer?(ie!==i.RGBAFormat||ne!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",B)),h}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(_.width=T.naturalWidth||T.width,_.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(_.width=T.displayWidth,_.height=T.displayHeight):(_.width=T.width,_.height=T.height),_}this.allocateTextureUnit=We,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=de,this.setTexture2D=k,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=ce,this.rebindTextures=Zt,this.setupRenderTarget=en,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=oe,this.dispose=V}function Ou(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var Hu=`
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

}`,Ba=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:Hu,fragmentShader:Bu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ga=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,f="local-floor",p=1,_=null,x=null,b=null,g=null,w=null,S=null,D=typeof XRWebGLBinding<"u",u=new Ba,d={},E=t.getContextAttributes(),L=null,P=null,R=[],M=[],l=new i.Vector2,v=null,N=null,I=new i.PerspectiveCamera;I.viewport=new i.Vector4;let O=new i.PerspectiveCamera;O.viewport=new i.Vector4;let q=[I,O],H=new i.ArrayCamera,W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(y){let k=R[y];return k===void 0&&(k=new i.WebXRController,R[y]=k),k.getTargetRaySpace()},this.getControllerGrip=function(y){let k=R[y];return k===void 0&&(k=new i.WebXRController,R[y]=k),k.getGripSpace()},this.getHand=function(y){let k=R[y];return k===void 0&&(k=new i.WebXRController,R[y]=k),k.getHandSpace()};function Z(y){let k=M.indexOf(y.inputSource);if(k===-1)return;let ae=R[k];ae!==void 0&&(ae.update(y.inputSource,y.frame,_||s),ae.dispatchEvent({type:y.type,data:y.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Q);for(let y=0;y<R.length;y++){let k=M[y];k!==null&&(M[y]=null,R[y].disconnect(k))}W=null,V=null,u.reset();for(let y in d)delete d[y];if(n.setRenderTarget(L),w=null,g=null,b=null,r=null,P=null,We.stop(),a.isPresenting=!1,n.setPixelRatio(v),n.setSize(l.width,l.height,!1),N!==null){let y=N.camera;y.fov=N.fov,y.zoom=N.zoom,y.updateProjectionMatrix(),N=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(y){o=y,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(y){f=y,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||s},this.setReferenceSpace=function(y){_=y},this.getBaseLayer=function(){return g!==null?g:w},this.getBinding=function(){return b===null&&D&&(b=new XRWebGLBinding(r,t)),b},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(y){if(r=y,r!==null){if(L=n.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(l),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,ce=null;E.depth&&(ce=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=E.stencil?i.DepthStencilFormat:i.DepthFormat,me=E.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Le={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:o};b=this.getBinding(),g=b.createProjectionLayer(Le),r.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),P=new i.WebGLRenderTarget(g.textureWidth,g.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(g.textureWidth,g.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};w=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:w}),n.setPixelRatio(1),n.setSize(w.framebufferWidth,w.framebufferHeight,!1),P=new i.WebGLRenderTarget(w.framebufferWidth,w.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),_=null,s=await r.requestReferenceSpace(f),We.setContext(r),We.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Q(y){for(let k=0;k<y.removed.length;k++){let ae=y.removed[k],me=M.indexOf(ae);me>=0&&(M[me]=null,R[me].disconnect(ae))}for(let k=0;k<y.added.length;k++){let ae=y.added[k],me=M.indexOf(ae);if(me===-1){for(let Le=0;Le<R.length;Le++)if(Le>=M.length){M.push(ae),me=Le;break}else if(M[Le]===null){M[Le]=ae,me=Le;break}if(me===-1)break}let ce=R[me];ce&&ce.connect(ae)}}function K(y,k){k===null?y.matrixWorld.copy(y.matrix):y.matrixWorld.multiplyMatrices(k.matrixWorld,y.matrix),y.matrixWorldInverse.copy(y.matrixWorld).invert()}this.updateCamera=function(y){if(r===null)return;let k=y.near,ae=y.far;u.texture!==null&&(u.depthNear>0&&(k=u.depthNear),u.depthFar>0&&(ae=u.depthFar)),H.near=O.near=I.near=k,H.far=O.far=I.far=ae,(W!==H.near||V!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,V=H.far),H.layers.mask=y.layers.mask|6,I.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let me=y.parent,ce=H.cameras;K(H,me);for(let Le=0;Le<ce.length;Le++)K(ce[Le],me);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&y.isPerspectiveCamera&&(N={camera:y,fov:y.fov,zoom:y.zoom}),Y(y,H,me)};function Y(y,k,ae){ae===null?y.matrix.copy(k.matrixWorld):(y.matrix.copy(ae.matrixWorld),y.matrix.invert(),y.matrix.multiply(k.matrixWorld)),y.matrix.decompose(y.position,y.quaternion,y.scale),y.updateMatrixWorld(!0),y.projectionMatrix.copy(k.projectionMatrix),y.projectionMatrixInverse.copy(k.projectionMatrixInverse),y.isPerspectiveCamera&&(y.fov=i.RAD2DEG*2*Math.atan(1/y.projectionMatrix.elements[5]),y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(g===null&&w===null))return p},this.setFoveation=function(y){p=y,g!==null&&(g.fixedFoveation=y),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=y)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(H)},this.getCameraTexture=function(y){return d[y]};let ee=null;function de(y,k){if(x=k.getViewerPose(_||s),S=k,x!==null){let ae=x.views;w!==null&&(n.setRenderTargetFramebuffer(P,w.framebuffer),n.setRenderTarget(P));let me=!1;ae.length!==H.cameras.length&&(H.cameras.length=0,me=!0);for(let re=0;re<ae.length;re++){let Pe=ae[re],je=null;if(w!==null)je=w.getViewport(Pe);else{let vt=b.getViewSubImage(g,Pe);je=vt.viewport,re===0&&(n.setRenderTargetTextures(P,vt.colorTexture,vt.depthStencilTexture),n.setRenderTarget(P))}let Ze=q[re];Ze===void 0&&(Ze=new i.PerspectiveCamera,Ze.layers.enable(re),Ze.viewport=new i.Vector4,q[re]=Ze),Ze.matrix.fromArray(Pe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Pe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(je.x,je.y,je.width,je.height),re===0&&(H.matrix.copy(Ze.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),me===!0&&H.cameras.push(Ze)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){b=a.getBinding();let re=b.getDepthInformation(ae[0]);re&&re.isValid&&re.texture&&u.init(re,r.renderState)}if(ce&&ce.includes("camera-access")&&D){n.state.unbindTexture(),b=a.getBinding();for(let re=0;re<ae.length;re++){let Pe=ae[re].camera;if(Pe){let je=d[Pe];je||(je=new i.ExternalTexture,d[Pe]=je);let Ze=b.getCameraImage(Pe);je.sourceTexture=Ze}}}}for(let ae=0;ae<R.length;ae++){let me=M[ae],ce=R[ae];me!==null&&ce!==void 0&&ce.update(me,k,_||s)}ee&&ee(y,k),k.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:k}),S=null}let We=new co;We.setAnimationLoop(de),this.setAnimationLoop=function(y){ee=y},this.dispose=function(){}}},Gu=new i.Matrix4,xo=new i.Matrix3;xo.set(-1,0,0,0,1,0,0,0,1);function Vu(e,n){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function a(u,d){d.color.getRGB(u.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function r(u,d,E,L,P){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(u,d):d.isMeshLambertMaterial?(o(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(u,d),b(u,d)):d.isMeshPhongMaterial?(o(u,d),x(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(u,d),g(u,d),d.isMeshPhysicalMaterial&&w(u,d,P)):d.isMeshMatcapMaterial?(o(u,d),S(u,d)):d.isMeshDepthMaterial?o(u,d):d.isMeshDistanceMaterial?(o(u,d),D(u,d)):d.isMeshNormalMaterial?o(u,d):d.isLineBasicMaterial?(s(u,d),d.isLineDashedMaterial&&f(u,d)):d.isPointsMaterial?p(u,d,E,L):d.isSpriteMaterial?_(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===i.BackSide&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===i.BackSide&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let E=n.get(d),L=E.envMap,P=E.envMapRotation;L&&(u.envMap.value=L,u.envMapRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(P)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(xo),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function s(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function f(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function p(u,d,E,L){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*E,u.scale.value=L*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function _(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function x(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function b(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function g(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function w(u,d,E){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===i.BackSide&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function S(u,d){d.matcap&&(u.matcap.value=d.matcap)}function D(u,d){let E=n.get(d).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function ku(e,n,t,a){let r={},o={};function s(E,L){let P=L.program;a.uniformBlockBinding(E,P,r[E.id])}function f(E,L){let P=r[E.id];P===void 0&&(S(E),P=p(E),r[E.id]=P,E.addEventListener("dispose",u));let R=L.program;a.updateUBOMapping(E,R);let M=n.render.frame;o[E.id]!==M&&(_(E),o[E.id]=M)}function p(E){let L=e.createBuffer(),P=E.__size,R=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,P,R),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function _(E){let L=r[E.id],P=E.uniforms,R=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let M=0,l=P.length;M<l;M++){let v=P[M];if(Array.isArray(v))for(let N=0,I=v.length;N<I;N++)x(v[N],M,N,R);else x(v,M,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(E,L,P,R){if(g(E,L,P,R)===!0){let M=E.__offset,l=E.value;if(Array.isArray(l)){let v=0;for(let N=0;N<l.length;N++){let I=l[N],O=D(I,!0);b(I,E.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else b(l,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,E.__data)}}function b(E,L,P){typeof E=="number"||typeof E=="boolean"?L[P]=E:E.isMatrix3?(L[P]=E.elements[0],L[P+1]=E.elements[1],L[P+2]=E.elements[2],L[P+3]=0,L[P+4]=E.elements[3],L[P+5]=E.elements[4],L[P+6]=E.elements[5],L[P+7]=0,L[P+8]=E.elements[6],L[P+9]=E.elements[7],L[P+10]=E.elements[8],L[P+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-P),P):E.toArray(L,P)}function g(E,L,P,R){let M=E.value,l=L+"_"+P;if(Array.isArray(M)){R[l]===void 0&&(R[l]=[]);let v=R[l],N=!1;for(let I=0;I<M.length;I++)w(M[I],v,I)===!0&&(N=!0);return N}return w(M,R,l)}function w(E,L,P){if(L[P]===void 0)return typeof E=="number"||typeof E=="boolean"?L[P]=E:ArrayBuffer.isView(E)?L[P]=E.slice():L[P]=E.clone(),!0;{let R=L[P];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return L[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(R.equals(E)===!1)return R.copy(E),!0}}return!1}function S(E){let L=E.uniforms,P=0,R=16;for(let l=0,v=L.length;l<v;l++){let N=Array.isArray(L[l])?L[l]:[L[l]];for(let I=0,O=N.length;I<O;I++){let q=N[I],H=Array.isArray(q.value)?q.value:[q.value],W=Array.isArray(L[l])||Array.isArray(q.value),V=P;for(let G=0,Q=H.length;G<Q;G++){let K=H[G],Y=D(K,W),ee=P%R,de=ee%Y.boundary,We=ee+de;P+=de,We!==0&&R-We<Y.storage&&(P+=R-We),G===0&&(V=P),P+=Y.storage}let Z=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Z((P-V)/Float32Array.BYTES_PER_ELEMENT),q.__offset=V}}let M=P%R;return M>0&&(P+=R-M),E.__size=P,E.__cache={},this}function D(E,L){let P={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(P.boundary=4,P.storage=4):E.isVector2?(P.boundary=8,P.storage=8):E.isVector3||E.isColor?(P.boundary=16,P.storage=12):E.isVector4?(P.boundary=16,P.storage=16):E.isMatrix3?(P.boundary=16,P.storage=48):E.isMatrix4?(P.boundary=16,P.storage=64):E.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(P.boundary=16,P.storage=E.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function u(E){let L=E.target;L.removeEventListener("dispose",u),e.deleteBuffer(r[L.id]),delete r[L.id],delete o[L.id]}function d(){for(let E in r)e.deleteBuffer(r[E]);r={},o={}}return{bind:s,update:f,dispose:d}}var zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Wu(){return bn===null&&(bn=new i.DataTexture(zu,16,16,i.RGFormat,i.HalfFloatType),bn.name="DFG_LUT",bn.minFilter=i.LinearFilter,bn.magFilter=i.LinearFilter,bn.wrapS=i.ClampToEdgeWrapping,bn.wrapT=i.ClampToEdgeWrapping,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var qi=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:g=!1,outputBufferType:w=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=a.getContextAttributes().alpha}else S=s;let D=w,u=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),d=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),E=new Uint32Array(4),L=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,l=[],v=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,q=null,H=null,W=null,V=null;this._outputColorSpace=i.SRGBColorSpace;let Z=0,G=0,Q=null,K=-1,Y=null,ee=new i.Vector4,de=new i.Vector4,We=null,y=new i.Color(0),k=0,ae=t.width,me=t.height,ce=1,Le=null,qe=null,re=new i.Vector4(0,0,ae,me),Pe=new i.Vector4(0,0,ae,me),je=!1,Ze=new i.Frustum,vt=new i.FrustumArray,ct=!1,St=!1,et=new i.Matrix4,Et=new i.Vector3,dt=new i.Vector4,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function en(){return Q===null?ce:1}let A=a;function Be(m,F){return t.getContext(m,F)}let ye,Se,oe,Xe,ue,Ce,T,h,B,ie,ne,pe,_e,J,te,ge,De,U,j,se,fe,xe,Te;try{let m={alpha:!0,depth:r,stencil:o,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:x,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Re,!1),A===null){let F="webgl2";if(A=Be(F,m),A===null)throw Be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(m){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),(0,i.error)("WebGLRenderer: "+m.message),m}function Ye(){ye=new td(A),ye.init(),fe=new Ou(A,ye),Se=new Wf(A,ye,n,fe),oe=new Nu(A,ye),Se.reversedDepthBuffer&&g&&oe.buffers.depth.setReversed(!0),H=A.createFramebuffer(),W=A.createFramebuffer(),V=A.createFramebuffer(),Xe=new ad(A),ue=new Mu,Ce=new Fu(A,ye,oe,ue,Se,fe,Xe),T=new ed(I),h=new nl(A),xe=new kf(A,h),B=new nd(A,h,Xe,xe),ie=new od(A,B,h,xe,Xe),U=new rd(A,Se,Ce),te=new Xf(ue),ne=new xu(I,T,ye,Se,xe,te),pe=new Vu(I,ue),_e=new Tu,J=new Cu(ye),De=new Vf(I,T,oe,ie,S,p),ge=new Uu(I,ie,Se),Te=new ku(A,Xe,Se,oe),j=new zf(A,ye,Xe),se=new id(A,ye,Xe),Xe.programs=ne.programs,I.capabilities=Se,I.extensions=ye,I.properties=ue,I.renderLists=_e,I.shadowMap=ge,I.state=oe,I.info=Xe}D!==i.UnsignedByteType&&(N=new ld(D,t.width,t.height,f,r,o));let le=new Ga(I,A);this.xr=le,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let m=ye.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=ye.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(m){m===void 0||m===ce||(ce=m,this.setSize(ae,me,!1))},this.getSize=function(m){return m.set(ae,me)},this.setSize=function(m,F,$=!0){if(le.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=m,me=F,t.width=Math.floor(m*ce),t.height=Math.floor(F*ce),$===!0&&(t.style.width=m+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,m,F)},this.getDrawingBufferSize=function(m){return m.set(ae*ce,me*ce).floor()},this.setDrawingBufferSize=function(m,F,$){ae=m,me=F,ce=$,t.width=Math.floor(m*$),t.height=Math.floor(F*$),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,m,F)},this.setEffects=function(m){if(D===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let F=0;F<m.length;F++)if(m[F].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(ee)},this.getViewport=function(m){return m.copy(re)},this.setViewport=function(m,F,$,z){m.isVector4?re.set(m.x,m.y,m.z,m.w):re.set(m,F,$,z),oe.viewport(ee.copy(re).multiplyScalar(en()).round())},this.getScissor=function(m){return m.copy(Pe)},this.setScissor=function(m,F,$,z){m.isVector4?Pe.set(m.x,m.y,m.z,m.w):Pe.set(m,F,$,z),oe.scissor(de.copy(Pe).multiplyScalar(en()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(m){oe.setScissorTest(je=m)},this.setOpaqueSort=function(m){Le=m},this.setTransparentSort=function(m){qe=m},this.getClearColor=function(m){return m.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(m=!0,F=!0,$=!0){let z=0;if(m){let X=!1;if(Q!==null){let ve=Q.texture.format;X=u.has(ve)}if(X){let ve=Q.texture.type,Ue=d.has(ve),Ee=De.getClearColor(),Ae=De.getClearAlpha(),Ve=Ee.r,$e=Ee.g,st=Ee.b;Ue?(E[0]=Ve,E[1]=$e,E[2]=st,E[3]=Ae,A.clearBufferuiv(A.COLOR,0,E)):(L[0]=Ve,L[1]=$e,L[2]=st,L[3]=Ae,A.clearBufferiv(A.COLOR,0,L))}else z|=A.COLOR_BUFFER_BIT}F&&(z|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),q=m},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),N!==null&&N.dispose(),De.dispose(),_e.dispose(),J.dispose(),Ce.dispose(),ue.dispose(),T.dispose(),ie.dispose(),B.dispose(),xe.dispose(),Te.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Lr),le.removeEventListener("sessionend",Pr),Yn.stop()};function Je(m){m.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),O=!0}function He(){(0,i.log)("WebGLRenderer: Context Restored."),O=!1;let m=Xe.autoReset,F=ge.enabled,$=ge.autoUpdate,z=ge.needsUpdate,X=ge.type;Ye(),Xe.autoReset=m,ge.enabled=F,ge.autoUpdate=$,ge.needsUpdate=z,ge.type=X}function Re(m){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function tt(m){let F=m.target;F.removeEventListener("dispose",tt),Nt(F)}function Nt(m){hn(m),ue.remove(m)}function hn(m){let F=ue.get(m).programs;F!==void 0&&(F.forEach(function($){ne.releaseProgram($)}),(m.isShaderMaterial||m.isNodeMaterial)&&ne.releaseShaderCache(m))}this.renderBufferDirect=function(m,F,$,z,X,ve){F===null&&(F=Wt);let Ue=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ee=Ys(m,F,$,z,X);oe.setMaterial(z,Ue);let Ae=$.index,Ve=1;if(z.wireframe===!0){if(Ae=B.getWireframeAttribute($),Ae===void 0)return;Ve=2}let $e=$.drawRange,st=$.attributes.position,Fe=$e.start*Ve,at=($e.start+$e.count)*Ve;ve!==null&&(Fe=Math.max(Fe,ve.start*Ve),at=Math.min(at,(ve.start+ve.count)*Ve)),Ae!==null?(Fe=Math.max(Fe,0),at=Math.min(at,Ae.count)):st!=null&&(Fe=Math.max(Fe,0),at=Math.min(at,st.count));let Ct=at-Fe;if(Ct<0||Ct===1/0)return;xe.setup(X,z,Ee,$,Ae);let Tt,xt=j;if(Ae!==null&&(Tt=h.get(Ae),xt=se,xt.setIndex(Tt)),X.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*en()),xt.setMode(A.LINES)):xt.setMode(A.TRIANGLES);else if(X.isLine){let Xt=z.linewidth;Xt===void 0&&(Xt=1),oe.setLineWidth(Xt*en()),X.isLineSegments?xt.setMode(A.LINES):X.isLineLoop?xt.setMode(A.LINE_LOOP):xt.setMode(A.LINE_STRIP)}else X.isPoints?xt.setMode(A.POINTS):X.isSprite&&xt.setMode(A.TRIANGLES);if(X.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xt=X._multiDrawStarts,Ne=X._multiDrawCounts,Qt=X._multiDrawCount,ht=Ae?h.get(Ae).bytesPerElement:1,$n=ue.get(z).currentProgram.getUniforms();for(let qt=0;qt<Qt;qt++)$n.setValue(A,"_gl_DrawID",qt),xt.render(Xt[qt]/ht,Ne[qt])}else if(X.isInstancedMesh)xt.renderInstances(Fe,Ct,X.count);else if($.isInstancedBufferGeometry){let Xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ne=Math.min($.instanceCount,Xt);xt.renderInstances(Fe,Ct,Ne)}else xt.render(Fe,Ct)};function Cr(m,F,$,z){q!==null&&m.isNodeMaterial&&q.setObject(z,m),ct===!0&&te.setState(m,$,!1),m.transparent===!0&&m.side===i.DoubleSide&&m.forceSinglePass===!1?(m.side=i.BackSide,m.needsUpdate=!0,_i(m,F,z),m.side=i.FrontSide,m.needsUpdate=!0,_i(m,F,z),m.side=i.DoubleSide):_i(m,F,z)}this.compile=function(m,F,$=null){$===null&&($=m),q!==null&&q.renderStart(m,F,$),M=J.get($),M.init(F),v.push(M),$.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),m!==$&&m.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),q!==null&&q.updateLights(M.state.lightsArray),St=this.localClippingEnabled,ct=te.init(this.clippingPlanes,St),ct===!0&&te.setGlobalState(this.clippingPlanes,F),q!==null&&ge.render(M.state.shadowsArray,$,F);let z=new Set;return m.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let Ee=ve[Ue];Cr(Ee,$,F,X),z.add(Ee)}else Cr(ve,$,F,X),z.add(ve)}),M=v.pop(),q!==null&&q.renderEnd(),z},this.compileAsync=function(m,F,$=null){let z=this.compile(m,F,$);return new Promise(X=>{function ve(){if(z.forEach(function(Ue){let Ae=ue.get(Ue).currentProgram;(Ae===void 0||Ae.isReady())&&z.delete(Ue)}),z.size===0){X(m);return}setTimeout(ve,10)}ye.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let wa=null;function Xs(m){wa&&wa(m)}function Lr(){Yn.stop()}function Pr(){Yn.start()}let Yn=new co;Yn.setAnimationLoop(Xs),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(m){wa=m,le.setAnimationLoop(m),m===null?Yn.stop():Yn.start()},le.addEventListener("sessionstart",Lr),le.addEventListener("sessionend",Pr),this.render=function(m,F){if(F!==void 0&&F.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;q!==null&&q.renderStart(m,F);let $=le.enabled===!0&&le.isPresenting===!0,z=N!==null&&(Q===null||$)&&N.begin(I,Q);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),m.isScene===!0&&m.onBeforeRender(I,m,F,Q),M=J.get(m,v.length),M.init(F),M.state.textureUnits=Ce.getTextureUnits(),v.push(M),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?vt.setFromArrayCamera(F):Ze.setFromProjectionMatrix(et,i.WebGLCoordinateSystem,F.reversedDepth),St=this.localClippingEnabled,ct=te.init(this.clippingPlanes,St),R=_e.get(m,l.length),R.init(),l.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ue=I.xr.getDepthSensingMesh();Ue!==null&&ya(Ue,F,-1/0,I.sortObjects)}ya(m,F,0,I.sortObjects),R.finish(),q!==null&&q.updateLights(M.state.lightsArray),I.sortObjects===!0&&R.sort(Le,qe),Zt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Zt&&De.addToRenderList(R,m),this.info.autoReset===!0&&this.info.reset(),ct===!0&&te.beginShadows();let X=M.state.shadowsArray;if(ge.render(X,m,F),ct===!0&&te.endShadows(),(z&&N.hasRenderPass())===!1){let Ue=R.opaque,Ee=R.transmissive;if(M.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(Ee.length>0)for(let Ve=0,$e=Ae.length;Ve<$e;Ve++){let st=Ae[Ve];Ir(Ue,Ee,m,st)}Zt&&De.render(m);for(let Ve=0,$e=Ae.length;Ve<$e;Ve++){let st=Ae[Ve];Dr(R,m,st,st.viewport)}}else Ee.length>0&&Ir(Ue,Ee,m,F),Zt&&De.render(m),Dr(R,m,F)}Q!==null&&G===0&&(Ce.updateMultisampleRenderTarget(Q),Ce.updateRenderTargetMipmap(Q)),z&&N.end(I),m.isScene===!0&&m.onAfterRender(I,m,F),xe.resetDefaultState(),K=-1,Y=null,v.pop(),v.length>0?(M=v[v.length-1],Ce.setTextureUnits(M.state.textureUnits),ct===!0&&te.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,l.pop(),l.length>0?R=l[l.length-1]:R=null,q!==null&&q.renderEnd()};function ya(m,F,$,z){if(m.visible===!1)return;if(m.layers.test(F.layers)){if(m.isGroup)$=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(F);else if(m.isLight)M.pushLight(m),m.castShadow&&M.pushShadow(m);else if(m.isSprite){let Ue=F.isArrayCamera?vt:Ze;if(!m.frustumCulled||m.intersectsFrustum(Ue)){z&&dt.setFromMatrixPosition(m.matrixWorld).applyMatrix4(et);let Ee=ie.update(m),Ae=m.material;Ae.visible&&R.push(m,Ee,Ae,$,dt.z,null,F)}}else if(m.isMesh||m.isLine||m.isPoints){let Ue=F.isArrayCamera?vt:Ze;if(!m.frustumCulled||m.intersectsFrustum(Ue)){let Ee=ie.update(m),Ae=m.material;if(z&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),dt.copy(m.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),dt.copy(Ee.boundingSphere.center)),dt.applyMatrix4(m.matrixWorld).applyMatrix4(et)),Array.isArray(Ae)){let Ve=Ee.groups;for(let $e=0,st=Ve.length;$e<st;$e++){let Fe=Ve[$e],at=Ae[Fe.materialIndex];at&&at.visible&&R.push(m,Ee,at,$,dt.z,Fe,F)}}else Ae.visible&&R.push(m,Ee,Ae,$,dt.z,null,F)}}}let ve=m.children;for(let Ue=0,Ee=ve.length;Ue<Ee;Ue++)ya(ve[Ue],F,$,z)}function Dr(m,F,$,z){let{opaque:X,transmissive:ve,transparent:Ue}=m;M.setupLightsView($),ct===!0&&te.setGlobalState(I.clippingPlanes,$),z&&oe.viewport(ee.copy(z)),X.length>0&&Gi(X,F,$),ve.length>0&&Gi(ve,F,$),Ue.length>0&&Gi(Ue,F,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ir(m,F,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Fe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Fe?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,Se.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let ve=M.state.transmissionRenderTarget[z.id],Ue=z.viewport||ee;ve.setSize(Ue.z*I.transmissionResolutionScale,Ue.w*I.transmissionResolutionScale);let Ee=I.getRenderTarget(),Ae=I.getActiveCubeFace(),Ve=I.getActiveMipmapLevel();I.setRenderTarget(ve),I.getClearColor(y),k=I.getClearAlpha(),k<1&&I.setClearColor(16777215,.5),I.clear(),Zt&&De.render($);let $e=I.toneMapping;I.toneMapping=i.NoToneMapping;let st=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),ct===!0&&te.setGlobalState(I.clippingPlanes,z),Gi(m,$,z),Ce.updateMultisampleRenderTarget(ve),Ce.updateRenderTargetMipmap(ve),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let at=0,Ct=F.length;at<Ct;at++){let Tt=F[at],{object:xt,geometry:Xt,material:Ne,group:Qt}=Tt;if(Ne.side===i.DoubleSide&&xt.layers.test(z.layers)){let ht=Ne.side;Ne.side=i.BackSide,Ne.needsUpdate=!0,Ur(xt,$,z,Xt,Ne,Qt),Ne.side=ht,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ce.updateMultisampleRenderTarget(ve),Ce.updateRenderTargetMipmap(ve))}I.setRenderTarget(Ee,Ae,Ve),I.setClearColor(y,k),st!==void 0&&(z.viewport=st),I.toneMapping=$e}function Gi(m,F,$){let z=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ve=m.length;X<ve;X++){let Ue=m[X],{object:Ee,geometry:Ae,group:Ve}=Ue,$e=Ue.material;$e.allowOverride===!0&&z!==null&&($e=z),Ee.layers.test($.layers)&&Ur(Ee,F,$,Ae,$e,Ve)}}function Ur(m,F,$,z,X,ve){q!==null&&X.isNodeMaterial&&q.setObject(m,X),m.onBeforeRender(I,F,$,z,X,ve),m.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),X.onBeforeRender(I,F,$,z,m,ve),X.transparent===!0&&X.side===i.DoubleSide&&X.forceSinglePass===!1?(X.side=i.BackSide,X.needsUpdate=!0,I.renderBufferDirect($,F,z,X,m,ve),X.side=i.FrontSide,X.needsUpdate=!0,I.renderBufferDirect($,F,z,X,m,ve),X.side=i.DoubleSide):I.renderBufferDirect($,F,z,X,m,ve),m.onAfterRender(I,F,$,z,X,ve)}function Nr(m){let F=0;for(let $ of m)$.texture!==null&&F++;return F}function _i(m,F,$){F.isScene!==!0&&(F=Wt);let z=ue.get(m),X=M.state.lights,ve=M.state.shadowsArray,Ue=X.state.version,Ee=ne.getParameters(m,X.state,ve,F,$,M.state.lightProbeGridArray),Ae=ne.getProgramCacheKey(Ee),Ve=z.programs;z.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let $e=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;z.envMap=T.get(m.envMap||z.environment,$e),z.envMapRotation=z.environment!==null&&m.envMap===null?F.environmentRotation:m.envMapRotation,Ve===void 0&&(m.addEventListener("dispose",tt),Ve=new Map,z.programs=Ve,z.programVariants=new Map);let st=Ve.get(Ae);if(st!==void 0){if(z.currentProgram===st&&z.lightsStateVersion===Ue)return Or(m,Ee),st}else Ee.uniforms=ne.getUniforms(m),q!==null&&m.isNodeMaterial&&q.build(m,$,Ee),m.onBeforeCompile(Ee,I),st=ne.acquireProgram(Ee,Ae),Ve.set(Ae,st),z.uniforms=Ee.uniforms;let Fe=z.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Fe.clippingPlanes=te.uniform),Or(m,Ee),z.needsLights=Ks(m),z.lightsStateVersion=Ue,z.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.sunLights.value=X.state.sun,Fe.sunLightShadows.value=X.state.sunShadow,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.sunShadowMatrix.value=X.state.sunShadowMatrix,Fe.sunShadowCascade.value=X.state.sunShadowCascade,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),z.numLightProbeGrids=Nr(M.state.lightProbeGridArray),z.currentProgram=st,z.uniformsList=null,st}function qs(m,F,$,z,X){let ve=ue.get(m),Ue=ve.currentProgram.id+","+z+","+X,Ee=ve.programVariants.get(Ue);return Ee===void 0?(Ee=_i(m,F,$),ve.programVariants.set(Ue,Ee)):(ve.currentProgram=Ee,ve.uniformsList=null,ve.outputColorSpace=z,ve.toneMapping=X),Ee}function Fr(m){if(m.uniformsList===null){let F=m.currentProgram.getUniforms();m.uniformsList=ni.seqWithValue(F.seq,m.uniforms)}return m.uniformsList}function Or(m,F){let $=ue.get(m);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Ys(m,F,$,z,X){F.isScene!==!0&&(F=Wt),Ce.resetTextureUnits();let ve=F.fog,Ue=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Ee=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:i.ColorManagement.workingColorSpace,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ve=T.get(z.envMap||Ue,Ae),$e=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,st=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,Ct=!!$.morphAttributes.color,Tt=i.NoToneMapping;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Xt=xt!==void 0?xt.length:0,Ne=ue.get(z),Qt=M.state.lights;if(ct===!0&&(St===!0||m!==Y)){let bt=m===Y&&z.id===K;te.setState(z,m,bt)}let ht=!1,$n=!1;z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Qt.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ve||z.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==te.numPlanes||Ne.numIntersection!==te.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==st||Ne.morphTargets!==Fe||Ne.morphNormals!==at||Ne.morphColors!==Ct||Ne.morphTargetsCount!==Xt||Ne.numLightProbeGrids!==Nr(M.state.lightProbeGridArray)?ht=!0:(Ne.outputColorSpace!==Ee||Ne.toneMapping!==Tt)&&($n=!0):(ht=!0,Ne.__version=z.version);let qt=Ne.currentProgram;(ht===!0||$n===!0)&&(qt=$n===!0?qs(z,F,X,Ee,Tt):_i(z,F,X),q&&z.isNodeMaterial&&q.onUpdateProgram(z,qt,Ne));let Vi=!1,Vn=!1,Kn=!1,ft=qt.getUniforms(),kt=Ne.uniforms;if(oe.useProgram(qt.program)&&(Vi=!0,Vn=!0,Kn=!0),z.id!==K&&(K=z.id,Vn=!0),Vi||Y!==m){oe.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),ft.setValue(A,"projectionMatrix",m.projectionMatrix),ft.setValue(A,"viewMatrix",m.matrixWorldInverse);let Ft=ft.map.cameraPosition;Ft!==void 0&&Ft.setValue(A,Et.setFromMatrixPosition(m.matrixWorld)),Se.logarithmicDepthBuffer&&ft.setValue(A,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(A,"isOrthographic",m.isOrthographicCamera===!0),Y!==m&&(Y=m,Vn=!0,Kn=!0)}if(Ne.needsLights&&(Qt.state.sunShadowMap.length>0&&ft.setValue(A,"sunShadowMap",Qt.state.sunShadowMap,Ce),Qt.state.directionalShadowMap.length>0&&ft.setValue(A,"directionalShadowMap",Qt.state.directionalShadowMap,Ce),Qt.state.spotShadowMap.length>0&&ft.setValue(A,"spotShadowMap",Qt.state.spotShadowMap,Ce),Qt.state.pointShadowMap.length>0&&ft.setValue(A,"pointShadowMap",Qt.state.pointShadowMap,Ce)),X.isSkinnedMesh){ft.setOptional(A,X,"bindMatrix"),ft.setOptional(A,X,"bindMatrixInverse");let bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ft.setValue(A,"boneTexture",bt.boneTexture,Ce))}X.isBatchedMesh&&(ft.setOptional(A,X,"batchingTexture"),ft.setValue(A,"batchingTexture",X._matricesTexture,Ce),ft.setOptional(A,X,"batchingIdTexture"),ft.setValue(A,"batchingIdTexture",X._indirectTexture,Ce),ft.setOptional(A,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(A,"batchingColorTexture",X._colorsTexture,Ce));let mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&U.update(X,$,qt),(Vn||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,ft.setValue(A,"receiveShadow",X.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(kt.envMapIntensity.value=F.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Wu()),Vn){if(ft.setValue(A,"toneMappingExposure",I.toneMappingExposure),Ne.needsLights&&$s(kt,Kn),ve&&z.fog===!0&&pe.refreshFogUniforms(kt,ve),pe.refreshMaterialUniforms(kt,z,ce,me,M.state.transmissionRenderTarget[m.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let bt=P,Ft=0;for(let Rn of M.state.lightProbeGridArray)Rn.texture!==null&&(bt.textures[Ft]=Rn.texture,bt.min[Ft]=Rn.boundingBox.min,bt.max[Ft]=Rn.boundingBox.max,bt.resolution[Ft]=Rn.resolution,bt.intensity[Ft]=Rn.intensity,Ft++);for(let Rn in bt)bt[Rn].length=Ft;kt.probesSH.value=bt.textures,kt.probesMin.value=bt.min,kt.probesMax.value=bt.max,kt.probesResolution.value=bt.resolution,kt.probesIntensity.value=bt.intensity}ni.upload(A,Fr(Ne),kt,Ce)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ni.upload(A,Fr(Ne),kt,Ce),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(A,"center",X.center),ft.setValue(A,"modelViewMatrix",X.modelViewMatrix),ft.setValue(A,"normalMatrix",X.normalMatrix),ft.setValue(A,"modelMatrix",X.matrixWorld),z.uniformsGroups!==void 0){let bt=z.uniformsGroups;for(let Ft=0,Rn=bt.length;Ft<Rn;Ft++){let Br=bt[Ft];Te.update(Br,qt),Te.bind(Br,qt)}}return qt}function $s(m,F){m.ambientLightColor.needsUpdate=F,m.sunLights.needsUpdate=F,m.sunLightShadows.needsUpdate=F,m.directionalLights.needsUpdate=F,m.directionalLightShadows.needsUpdate=F,m.pointLights.needsUpdate=F,m.pointLightShadows.needsUpdate=F,m.spotLights.needsUpdate=F,m.spotLightShadows.needsUpdate=F,m.rectAreaLights.needsUpdate=F,m.hemisphereLights.needsUpdate=F}function Ks(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(m,F,$){let z=ue.get(m);z.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ue.get(m.texture).__webglTexture=F,ue.get(m.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,F){let $=ue.get(m);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(m,F=0,$=0){Q=m,Z=F,G=$;let z=null,X=!1,ve=!1;if(m){let Ee=ue.get(m);if(Ee.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(A.FRAMEBUFFER,Ee.__webglFramebuffer),ee.copy(m.viewport),de.copy(m.scissor),We=m.scissorTest,oe.viewport(ee),oe.scissor(de),oe.setScissorTest(We),K=-1;return}else if(Ee.__webglFramebuffer===void 0)Ce.setupRenderTarget(m);else if(Ee.__hasExternalTextures)Ce.rebindTextures(m,ue.get(m.texture).__webglTexture,ue.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let $e=m.depthTexture;if(Ee.__boundDepthTexture!==$e){if($e!==null&&ue.has($e)&&(m.width!==$e.image.width||m.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(m)}}let Ae=m.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let Ve=ue.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?z=Ve[F][$]:z=Ve[F],X=!0):m.samples>0&&Ce.useMultisampledRTT(m)===!1?z=ue.get(m).__webglMultisampledFramebuffer:Array.isArray(Ve)?z=Ve[$]:z=Ve,ee.copy(m.viewport),de.copy(m.scissor),We=m.scissorTest}else ee.copy(re).multiplyScalar(ce).round(),de.copy(Pe).multiplyScalar(ce).round(),We=je;if($!==0&&(z=H),oe.bindFramebuffer(A.FRAMEBUFFER,z)&&oe.drawBuffers(m,z),oe.viewport(ee),oe.scissor(de),oe.setScissorTest(We),X){let Ee=ue.get(m.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,$)}else if(ve){let Ee=F;for(let Ae=0;Ae<m.textures.length;Ae++){let Ve=ue.get(m.textures[Ae]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ae,Ve.__webglTexture,$,Ee)}}else if(m!==null&&$!==0){let Ee=ue.get(m.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ee.__webglTexture,$)}K=-1};function Hr(m){let F=ue.get(m);return(F.__readFormat!==m.format||F.__readType!==m.type)&&(F.__readFormat=m.format,F.__readType=m.type,F.__formatReadable=Se.textureFormatReadable(m.format),F.__typeReadable=Se.textureTypeReadable(m.type)),F}this.readRenderTargetPixels=function(m,F,$,z,X,ve,Ue,Ee=0){if(!(m&&m.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ue.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ve=oe.getBoundFramebuffer(A.READ_FRAMEBUFFER);oe.bindFramebuffer(A.READ_FRAMEBUFFER,Ae);try{let $e=m.textures[Ee],st=$e.format,Fe=$e.type;m.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ee);let at=Hr($e);if(at.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=m.width-z&&$>=0&&$<=m.height-X&&A.readPixels(F,$,z,X,fe.convert(st),fe.convert(Fe),ve)}finally{oe.bindFramebuffer(A.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(m,F,$,z,X,ve,Ue,Ee=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ue.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(F>=0&&F<=m.width-z&&$>=0&&$<=m.height-X){let Ve=oe.getBoundFramebuffer(A.READ_FRAMEBUFFER);oe.bindFramebuffer(A.READ_FRAMEBUFFER,Ae);let $e=m.textures[Ee],st=$e.format,Fe=$e.type;m.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ee);let at=Hr($e);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.bufferData(A.PIXEL_PACK_BUFFER,ve.byteLength,A.STREAM_READ),A.readPixels(F,$,z,X,fe.convert(st),fe.convert(Fe),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(A.READ_FRAMEBUFFER,Ve);let Tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await(0,i.probeAsync)(A,Tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ve),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(Ct),A.deleteSync(Tt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,F=null,$=0){let z=Math.pow(2,-$),X=Math.floor(m.image.width*z),ve=Math.floor(m.image.height*z),Ue=F!==null?F.x:0,Ee=F!==null?F.y:0;Ce.setTexture2D(m,0),oe.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,$,0,0,Ue,Ee,X,ve),oe.unbindTexture()},this.copyTextureToTexture=function(m,F,$=null,z=null,X=0,ve=0){let Ue,Ee,Ae,Ve,$e,st,Fe,at,Ct,Tt=m.isCompressedTexture?m.mipmaps[ve]:m.image;if($!==null)Ue=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,$e=$.min.y,st=$.isBox3?$.min.z:0;else{let ft=Math.pow(2,-X);Ue=Math.floor(m.width*ft),Ee=Math.floor(m.height*ft),m.isDataArrayTexture?Ae=Tt.depth:m.isData3DTexture?Ae=Math.floor(Tt.depth*ft):Ae=1,Ve=0,$e=0,st=0}z!==null?(Fe=z.x,at=z.y,Ct=z.z):(Fe=0,at=0,Ct=0);let xt=fe.convert(F.format),Xt=fe.convert(F.type),Ne;F.isData3DTexture?(Ce.setTexture3D(F,0),Ne=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ce.setTexture2DArray(F,0),Ne=A.TEXTURE_2D_ARRAY):(Ce.setTexture2D(F,0),Ne=A.TEXTURE_2D),oe.activeTexture(A.TEXTURE0),oe.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),oe.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),oe.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let Qt=oe.getParameter(A.UNPACK_ROW_LENGTH),ht=oe.getParameter(A.UNPACK_IMAGE_HEIGHT),$n=oe.getParameter(A.UNPACK_SKIP_PIXELS),qt=oe.getParameter(A.UNPACK_SKIP_ROWS),Vi=oe.getParameter(A.UNPACK_SKIP_IMAGES);oe.pixelStorei(A.UNPACK_ROW_LENGTH,Tt.width),oe.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Tt.height),oe.pixelStorei(A.UNPACK_SKIP_PIXELS,Ve),oe.pixelStorei(A.UNPACK_SKIP_ROWS,$e),oe.pixelStorei(A.UNPACK_SKIP_IMAGES,st);let Vn=m.isDataArrayTexture||m.isData3DTexture,Kn=F.isDataArrayTexture||F.isData3DTexture;if(m.isDepthTexture){let ft=ue.get(m),kt=ue.get(F),mn=ue.get(ft.__renderTarget),bt=ue.get(kt.__renderTarget);oe.bindFramebuffer(A.READ_FRAMEBUFFER,mn.__webglFramebuffer),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ft=0;Ft<Ae;Ft++)Vn&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ue.get(m).__webglTexture,X,st+Ft),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ue.get(F).__webglTexture,ve,Ct+Ft)),A.blitFramebuffer(Ve,$e,Ve+Ue,$e+Ee,Fe,at,Fe+Ue,at+Ee,A.DEPTH_BUFFER_BIT,A.NEAREST);oe.bindFramebuffer(A.READ_FRAMEBUFFER,null),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(X!==0||m.isRenderTargetTexture||ue.has(m)){let ft=ue.get(m),kt=ue.get(F);oe.bindFramebuffer(A.READ_FRAMEBUFFER,W),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<Ae;mn++)Vn?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.__webglTexture,X,st+mn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ft.__webglTexture,X),Kn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,kt.__webglTexture,ve,Ct+mn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,kt.__webglTexture,ve),X!==0?A.blitFramebuffer(Ve,$e,Ve+Ue,$e+Ee,Fe,at,Fe+Ue,at+Ee,A.COLOR_BUFFER_BIT,A.NEAREST):Kn?A.copyTexSubImage3D(Ne,ve,Fe,at,Ct+mn,Ve,$e,Ue,Ee):A.copyTexSubImage2D(Ne,ve,Fe,at,Ve,$e,Ue,Ee);oe.bindFramebuffer(A.READ_FRAMEBUFFER,null),oe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Kn?m.isDataTexture||m.isData3DTexture?A.texSubImage3D(Ne,ve,Fe,at,Ct,Ue,Ee,Ae,xt,Xt,Tt.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Ne,ve,Fe,at,Ct,Tt.width,Tt.height,Ae,xt,Tt.data):A.texSubImage3D(Ne,ve,Fe,at,Ct,Ue,Ee,Ae,xt,Xt,Tt):m.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ve,Fe,at,Ue,Ee,xt,Xt,Tt.data):m.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ve,Fe,at,Tt.width,Tt.height,xt,Tt.data):A.texSubImage2D(A.TEXTURE_2D,ve,Fe,at,Ue,Ee,xt,Xt,Tt);oe.pixelStorei(A.UNPACK_ROW_LENGTH,Qt),oe.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ht),oe.pixelStorei(A.UNPACK_SKIP_PIXELS,$n),oe.pixelStorei(A.UNPACK_SKIP_ROWS,qt),oe.pixelStorei(A.UNPACK_SKIP_IMAGES,Vi),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&A.generateMipmap(Ne),oe.unbindTexture()},this.initRenderTarget=function(m){ue.get(m).__webglFramebuffer===void 0&&Ce.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Ce.setTextureCube(m,0):m.isData3DTexture?Ce.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Ce.setTexture2DArray(m,0):Ce.setTexture2D(m,0),oe.unbindTexture()},this.resetState=function(){Z=0,G=0,Q=null,oe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function on(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},f=e[0].morphTargetsRelative,p=new i.BufferGeometry;p.morphTargetsRelative=f;let _=0;for(let x=0;x<e.length;++x){let b=e[x],g=0,w=0;if(t!==(b.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in b.attributes){if(!a.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;o[S]===void 0&&(o[S]=[]),o[S].push(b.attributes[S]),g++}if(g!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of attributes."),null;if(f!==b.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in b.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+".  .morphAttributes must be consistent throughout all geometries."),null;if(b.morphAttributes[S].length!==e[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;s[S]===void 0&&(s[S]=[]),s[S].push(b.morphAttributes[S]),w++}if(w!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of morph attributes."),null;if(n){let S;if(t)S=b.index.count;else if(b.attributes.position!==void 0)S=b.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". The geometry must have either an index or a position attribute"),null;p.addGroup(_,S,x),_+=S}}if(t){let x=0,b=[];for(let g=0;g<e.length;++g){let w=e[g].index;for(let S=0;S<w.count;++S)b.push(w.getX(S)+x);x+=e[g].attributes.position.count}p.setIndex(b)}for(let x in o){let b=Mo(o[x]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" attribute."),null;p.setAttribute(x,b)}for(let x in s){let b=s[x][0].length;if(b!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[x]=[];for(let g=0;g<b;++g){let w=[];for(let D=0;D<s[x].length;++D)w.push(s[x][D][g]);let S=Mo(w);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" morphAttribute."),null;p.morphAttributes[x].push(S)}}}return p}function Mo(e){let n,t,a,r=-1,o=0;for(let _=0;_<e.length;++_){let x=e[_];if(n===void 0&&(n=x.array.constructor),n!==x.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=x.itemSize),t!==x.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=x.normalized),a!==x.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let b=x.isInterleavedBufferAttribute?i.FloatType:x.gpuType;if(r===-1&&(r=b),r!==b)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=x.count*t}let s=new n(o),f=new i.BufferAttribute(s,t,a),p=0;for(let _=0;_<e.length;++_){let x=e[_];if(x.isInterleavedBufferAttribute){let b=p/t;for(let g=0,w=x.count;g<w;g++)for(let S=0;S<t;S++){let D=x.getComponent(g,S);f.setComponent(g+b,S,D)}}else s.set(x.array,p);p+=x.count*t}return r!==void 0&&(f.gpuType=r),f}var Xu=new Float64Array(1),Op=new Int32Array(Xu.buffer);function So(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let R=0;R<o;R++)s[3*R+0]=r.getX(R),s[3*R+1]=r.getY(R),s[3*R+2]=r.getZ(R)}let f=Math.cos(n),p=(1+1e-10)/t,_=o/3,x=new Float64Array(_*3);for(let R=0;R<_;R++){let M=9*R,l=s[M+0],v=s[M+1],N=s[M+2],I=s[M+3],O=s[M+4],q=s[M+5],H=s[M+6],W=s[M+7],V=s[M+8],Z=H-I,G=W-O,Q=V-q,K=l-I,Y=v-O,ee=N-q,de=G*ee-Q*Y,We=Q*K-Z*ee,y=Z*Y-G*K,k=1/(Math.sqrt(de*de+We*We+y*y)||1);x[3*R+0]=de*k,x[3*R+1]=We*k,x[3*R+2]=y*k}let b=new Int32Array(o),g=new Float64Array(o*3),w=1;for(;w<o*2;)w<<=1;let S=w-1,D=new Int32Array(w),u=0;for(let R=0;R<o;R++){let M=3*R,l=Math.trunc(s[M+0]*p),v=Math.trunc(s[M+1]*p),N=Math.trunc(s[M+2]*p),I=(Math.imul(l,73856093)^Math.imul(v,19349663)^Math.imul(N,83492791))&S;for(;;){let O=D[I];if(O===0){let H=3*u;g[H+0]=l,g[H+1]=v,g[H+2]=N,D[I]=u+1,b[R]=u++;break}let q=3*(O-1);if(g[q+0]===l&&g[q+1]===v&&g[q+2]===N){b[R]=O-1;break}I=I+1&S}}let d=new Int32Array(u+1);for(let R=0;R<o;R++)d[b[R]+1]++;for(let R=0;R<u;R++)d[R+1]+=d[R];let E=new Int32Array(o),L=d.slice(0,u);for(let R=0;R<_;R++){let M=3*R;E[L[b[M+0]]++]=R,E[L[b[M+1]]++]=R,E[L[b[M+2]]++]=R}let P=new Float32Array(o*3);for(let R=0;R<_;R++){let M=3*R,l=x[M+0],v=x[M+1],N=x[M+2];for(let I=0;I<3;I++){let O=M+I,q=b[O],H=0,W=0,V=0;for(let G=d[q],Q=d[q+1];G<Q;G++){let K=3*E[G],Y=x[K+0],ee=x[K+1],de=x[K+2];l*Y+v*ee+N*de>f&&(H+=Y,W+=ee,V+=de)}let Z=1/(Math.sqrt(H*H+W*W+V*V)||1);P[3*O+0]=H*Z,P[3*O+1]=W*Z,P[3*O+2]=V*Z}}return a.setAttribute("normal",new i.BufferAttribute(P,3,!1)),a}var Bt=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,To=!1;var tn={firstFrame(){Bt?.game.firstFrameReady()},ready(){Bt?.game.gameReady()},audioOn:()=>Bt?Bt.system.isAudioEnabled():!0,onAudio(e){Bt?.system.onAudioEnabledChange(e)},onPause(e){Bt?.system.onPause(e)},onResume(e){Bt?.system.onResume(e)},score(e){try{Bt?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Bt?.ads||!1,async breakAd(){Bt&&await Bt.ads?.requestInterstitialAd()},async rewardAd(e){return Bt?await Bt.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Bt){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Bt.game.loadData();return To=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Bt.health?.logWarning(),{}}},save(e){if(Bt)To&&Bt.game.saveData(JSON.stringify(e)).catch(()=>Bt.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var Ro=[{name:"Car crusher",thump:[128,46,.07,.5],folds:34,over:.34,early:1.6,band:[260,1500],dec:[.004,.018],q:1.3,wave:0,top:3600},{name:"Tin can",thump:[170,78,.035,.25],folds:64,over:.3,early:1.2,band:[650,2100],dec:[.0018,.007],q:1.1,wave:0,top:4200},{name:"Gravel",thump:[120,55,.045,.3],folds:150,over:.34,early:1,band:[380,1700],dec:[.0014,.006],q:.8,wave:3,top:3200}];function bo(e,n,t,a=0,r=0,o=Math.random){let s=e.length,f=1-r*.3,p=t.over*(1+r*.8),_=Math.round(t.folds*(1+r*.8));for(let R=0;R<_;R++){let M=R?o()**t.early:0;if(t.wave){let V=M*t.wave;M=(Math.floor(V)+(V%1)**1.7)/t.wave}let l=M*p,v=Math.floor(l*n),N=(t.dec[0]+o()**2*(t.dec[1]-t.dec[0]))*(1+r*.6),I=Math.min(s-v,Math.floor(N*6*n)),O=2*Math.sin(Math.PI*Math.min(.16,t.band[0]*(t.band[1]/t.band[0])**o()*f*(1+a*.03)/n)),q=(R?.25+1.5*o()**3:1.6)*(1-.72*M),H=0,W=0;for(let V=0;V<I;V++){let Z=(o()*2-1)*Math.exp(-V/(N*n))*Math.min(1,V/12);H+=O*W,W+=O*(Z-H-W/t.q),e[v+V]+=(W*1.1+H*.5)*q}}let x=1-Math.exp(-2*Math.PI*t.top*(1-r*.25)/n),b=0,g=0;for(let R=0;R<s;R++)b+=(e[R]-b)*x,g+=(b-g)*x,e[R]=g;let w=0,S=Math.floor(n*Math.min(.3,p));for(let R=0;R<S;R++)w+=e[R]*e[R];let D=.2/Math.sqrt(w/S||1),[u,d,E,L]=t.thump,P=0;for(let R=0;R<s;R++){let M=R/n,l=Math.exp(-M/(E*(1+r*.7)));P+=2*Math.PI*(d+(u-d)*Math.exp(-M*28))*f/n,e[R]=Math.tanh((e[R]*D+Math.sin(P)*l*L*Math.min(1,R/40))*1.25)*Math.min(1,(s-R)/400)}return e}var Jn=jt(wo(),1),Ke,In,yo,Va,Co,Lo,oi,Ki,ka,fn=[],Po=[],Do=[],gn=[],za=[],Io=0,Wa=0,wn=null,Qi=!0,Qa=!1,Xa=0,Zi=0,Uo=0,qa=0,qu={home:[.9,0,0],run:[1,1,1],end:[.75,1,0],tease:[.4,0,0],done:[.9,.35,0]},Ka=.6,jn,kn=-1,si=-1,Mi=-1,Si=null,li=null,ci=[],Za="",No=!0,Fo=()=>{let e=Ke?.currentTime;for(let[n,t]of ci)t.gain.cancelScheduledValues(e),t.gain.setTargetAtTime(0,e,.25),n.stop(e+1.5);ci=[],Za=""},Yu=()=>{let e=Ke.currentTime+.06;ci=["bed","beat","lead"].map(n=>{let t=Ke.createBuffer(1,li.length,Jn.RATE),a=Ke.createBufferSource(),r=Ke.createGain();return t.copyToChannel(li[n],0),a.buffer=t,a.loop=!0,r.gain.value=0,a.connect(r).connect(jn),a.start(e),[a,r]}),li=null},Ya=(e,n)=>{if(!ci.length)return;let t=Ke.currentTime;jn.gain.cancelScheduledValues(t),jn.gain.setTargetAtTime(Ka*e,t,.012),jn.gain.setTargetAtTime(Ka,t+n,.16)},$a=()=>{Ke&&(In.gain.setTargetAtTime(Qi?.85:0,Ke.currentTime,.02),Qa||!Qi?Ke.suspend():Ke.resume())},gt=()=>Ke&&Qi&&!Qa,rt=Math.random,Ti=32e3;function Ri(e,n){let t=Math.floor(Ti*e),a=new Float32Array(t);n(a,t,Ti);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var Qn=e=>{let n=Ke.createBuffer(1,e.length,Ti);return n.copyToChannel(e,0),n},Oo=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(r*5*n)),p=a*2*Math.PI/n;for(let _=0;_<f;_++)e[s+_]+=Math.sin(_*p)*Math.exp(-_/(r*n))*o},Ho=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(a*5*n)),p=0;for(let _=0;_<f;_++)p+=(rt()*2-1-p)*o,e[s+_]+=p*Math.exp(-_/(a*n))*r},Bo=(e,n=0)=>Ri(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let f=0;f<r*(.22+n*.2);f++){let p=f/r;o+=2*Math.PI*(46+90*Math.exp(-p*28))*s/r,t[f]+=Math.sin(o)*Math.exp(-p*(15-n*7))*(1.1+n*.4)}Ho(t,r,0,.05,1.5,.35);for(let f=0;f<26+n*26;f++){let p=(.34+n*.4)*rt()**1.5;Ho(t,r,p,.004+rt()*(.016+n*.014),(.9-p*(1.8-n))*(.4+rt()),.2+rt()*.6),f%3===0&&Oo(t,r,p,(240+rt()*900+e*60)*s,.02+rt()*.05,.2)}for(let f of[173,291,437,688])Oo(t,r,.01,f*s*(.9+rt()*.25),.07+n*.08,.16)}),$u=e=>Ri(.6,(n,t,a)=>{let r=0,o=0;for(let s=0;s<t;s++){let f=s/a,p=.04+.35*Math.exp(-f*16);r+=(rt()*2-1-r)*p,o+=2*Math.PI*(70+330*Math.exp(-f*26))/a,n[s]=r*Math.exp(-f*9)*2.4+Math.sin(o)*Math.exp(-f*17)}for(let s=0;s<9+e*3;s++){let f=Math.floor((.05+rt()*.38)*a),p=240+rt()*420,_=Math.floor((.03+rt()*.05)*a),x=0;for(let b=0;b<_&&f+b<t;b++){let g=b/_;x+=2*Math.PI*p*(1+g*1.4)/a,n[f+b]+=Math.sin(x)*Math.sin(g*Math.PI)*.42*(1-s*.04)}}}),Ku=()=>Ri(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let f=s/t,p=rt()*2-1;a+=(p-a)*(.03+.4*Math.exp(-f*9)),r+=(p-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-f*10))/t,e[s]=a*Math.exp(-f*4.2)*1.5+r*Math.exp(-f*2)*5+Math.sin(o)*Math.exp(-f*5)}}),Zu=()=>Ri(2,(e,n,t)=>{let a=(o,s,f,p)=>{let _=Math.floor(o*n),x=Math.floor(f*5*t),b=s*2*Math.PI/t;for(let g=0;g<x;g++)e[(_+g)%n]+=Math.sin(g*b)*Math.exp(-g/(f*t))*p},r=(o,s,f,p)=>{let _=Math.floor(o*n),x=Math.floor(s*5*t),b=0;for(let g=0;g<x;g++)b+=(rt()*2-1-b)*p,e[(_+g)%n]+=b*Math.min(1,g/60)*Math.exp(-g/(s*t))*f};for(let[o,s]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let f=0;f<n;f++){let p=f/n*2*Math.PI;e[f]+=Math.sin(p*o*2)*s*(.7+.3*Math.sin(p*6+o))}for(let o=0;o<150;o++)r((o+rt())/150,.02+rt()*.03,.9+rt()*.8,.05+rt()*.05);for(let o=0;o<12;o++){let s=(o+rt()*.12)/12,f=o%3?.55:1;a(s,58,.07,1.1*f);for(let p of[186,262,411,596])a(s,p*(.96+rt()*.08),.035+rt()*.03,.42*f);r(s,.012,1.6*f,.3)}for(let o=0;o<46;o++)a(rt(),300+rt()*620,.012+rt()*.03,.09)}),Qu=e=>[112,171,268,391].forEach((n,t)=>At(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function Lt(e,n,t=1,a,r=0){if(Xa>14)return;let o=Ke.createBufferSource(),s=Ke.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let f=Ke.createBiquadFilter();f.type="lowpass",f.frequency.value=a,o.connect(f).connect(s)}else o.connect(s);s.connect(In),Xa++,o.onended=()=>Xa--,o.start(r)}function At(e,n,t,a,r="triangle",o){let s=Ke.createOscillator(),f=Ke.createGain(),p=Ke.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,p),o&&s.frequency.exponentialRampToValueAtTime(o,p+t),f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(a,p+.006),f.gain.exponentialRampToValueAtTime(1e-4,p+t),s.connect(f).connect(In),s.start(p),s.stop(p+t+.02)}var Ie={prepare(){wn??(wn={noise:Ri(2,e=>{for(let n=0;n<e.length;n++)e[n]=rt()*2-1}),crunch:[0,1,2,3,4].map(e=>Bo(e)),heavy:[0,1].map(e=>Bo(e,1)),crisps:[0,1,2].flatMap(e=>Ro.map(n=>bo(new Float32Array(Math.floor(Ti*(n.over+.22))),Ti,n,e,0))),bangs:[Ku()],steel:Zu(),splats:[0,1,2].map($u)})},setEnabled(e){Qi=e,$a()},setPaused(e){Qa=e,$a()},unlock(){if(Ke){Ke.state!=="running"&&gt()&&Ke.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Ke=new e,In=Ke.createGain(),In.gain.value=0;let n=Ke.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,In.connect(n).connect(Ke.destination),jn=Ke.createGain(),jn.gain.value=Ka,jn.connect(Ke.destination),Ie.prepare(),yo=Qn(wn.noise),fn=wn.crunch.map(Qn),Po=wn.heavy.map(Qn),Do=wn.crisps.map(Qn),gn=wn.bangs.map(Qn),Va=Qn(wn.steel),za=wn.splats.map(Qn),wn={};let t=(a,r,o)=>{let s=Ke.createBufferSource(),f=Ke.createBiquadFilter(),p=Ke.createGain();return s.buffer=yo,s.loop=!0,f.type=a,f.frequency.value=r,f.Q.value=o,p.gain.value=0,s.connect(f).connect(p).connect(In),s.start(0,rt()),[f,p]};[Co,Lo]=t("lowpass",120,1.4),oi=Ke.createBufferSource(),Ki=Ke.createGain(),oi.buffer=Va,oi.loop=!0,Ki.gain.value=0,oi.connect(Ki).connect(In),oi.start(0),ka=t("bandpass",2300,1.2)[1],$a()},music(e,n,t,a=e){if(t!==No&&(No=t,t||(Ke&&Fo(),kn=si=Mi=-1,Si=li=null)),!t)return;let r=e%Jn.SONGS.length,o=kn===r?a%Jn.SONGS.length:r;if(kn>=0&&kn!==r&&(Fo(),kn=-1),o!==kn&&o!==si&&o!==Mi&&(Mi=o,si=-1,li=null,Si=(0,Jn.renderSong)(o)),Si){let s=performance.now(),f=n==="home"||n==="done"?3:1.5,p;do p=Si.next();while(!p.done&&performance.now()-s<f);p.done&&(li=p.value,si=Mi,Mi=-1,Si=null)}if(si===r&&kn!==r&&gt()&&Ke.state==="running"&&(Yu(),kn=r,si=-1),ci.length&&n!==Za){Za=n;let s=Ke.currentTime;ci.forEach(([,f],p)=>f.gain.setTargetAtTime(qu[n][p],s,n==="run"?.12:.35))}},roll(e,n,t,a,r,o){if(!gt())return;let s=Ke.currentTime;Co.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),s,.05),oi.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),s,.08),Lo.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),Ki.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,s,.05),ka.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!gt())return;let a=Ke.currentTime,r=Math.max(a,Zi+.03),o=t>.5?Po:fn;r>a+.1||(Zi=r,Ya(t>.5?.4:.6,t>.5?.35:.16),qa=(qa+1+Math.floor(rt()*(o.length-1)))%o.length,Lt(o[qa],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+rt()*.12)*(1+Math.min(n,24)*.008),0,r),ka.gain.setTargetAtTime(.12,a,.01))},slam(e){gt()&&Ke.currentTime>Uo+.12&&(Uo=Ke.currentTime,Lt(gn[0],.5*e,1.5,380),Lt(fn[0],.35*e,.7,1800))},boost(e=1){if(!gt())return;let n=Ke.currentTime,t=Ke.createBufferSource(),a=Ke.createBiquadFilter(),r=Ke.createGain();t.buffer=Va,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),a.type="lowpass",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(a).connect(r).connect(In),t.start(n),t.stop(n+4.4),Lt(gn[0],.45+.4*e,.8,600),Qu(e),At(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(gt()){At(130,0,1.5,.1,"sawtooth",520),At(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)At(78,n,.16,.4,"sine",46)}},short(){gt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>At(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){gt()&&[180,271,433,690].forEach(e=>At(e,0,.9,.09,"triangle",e*.98))},coin(e){if(gt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);At(n,0,.07,.04,"square"),At(n*1.5,.05,.18,.04,"square")}},pad(){gt()&&(At(140,0,.5,.12,"sawtooth",620),Lt(gn[0],.3,1.9))},crisp(){if(!gt())return;let e=Ke.currentTime,n=Math.max(e,Zi+.03);n>e+.1||(Zi=n,Ya(.7,.14),Wa=(Wa+1+Math.floor(rt()*2)+3*Math.floor(rt()*3))%9,Lt(Do[Wa],.8,.94+rt()*.14,0,n))},splat(){if(!gt())return;let e=Ke.currentTime,n=Math.max(e,Io+.045);n>e+.16||(Io=n,Lt(za[Math.floor(rt()*za.length)],.85,.85+rt()*.35,0,n),Lt(fn[0],.22,1.7,1600,n))},slip(){gt()&&At(980,0,.75,.07,"sine",210)},magnet(){gt()&&(At(62,0,1.1,.16,"sawtooth",96),At(124,0,1.1,.06,"square",190))},siren(){if(gt())for(let e=0;e<4;e++)At(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){gt()&&(Lt(gn[0],.7,1.35),Lt(fn[1],.5,.5,1100))},blast(e){gt()&&(Lt(gn[0],.75,.8,700),At(70,0,.5,.35,"sine",32),e>2&&Lt(fn[2],.5,1.1,0,Ke.currentTime+.06))},clip(){gt()&&Lt(fn[Math.floor(rt()*fn.length)],.6,1.35+rt()*.2)},bang(e=1){gt()&&(Ya(.35,.5),Lt(gn[0],.95*e,.9+rt()*.25))},land(e){gt()&&Lt(gn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){gt()&&([98,147,233,371].forEach(e=>At(e,0,.7,.14,"triangle",e*.94)),Lt(fn[0],.7,.7))},wall(){gt()&&(Lt(gn[0],.6,1.7),Lt(fn[0],.5,.62,1500))},gold(){gt()&&[0,4,7,12,16].forEach((e,n)=>At(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(gt()){let n=262*2**(e/12);At(n,0,.35,.16),At(n*1.5,0,.35,.09)}},tap(){gt()&&At(560,0,.06,.07,"sine")},buy(){gt()&&([0,7,12].forEach((e,n)=>At(330*2**(e/12),n*.05,.3,.12)),Lt(fn[0],.25,1.8))},no(){gt()&&At(190,0,.16,.1,"triangle",140)},jackpot(){if(!gt())return;let e=Ke.currentTime;Lt(gn[0],1,.75),Lt(fn[0],.8,.5,1600),Lt(gn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>At(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)At(1300+rt()*1500,.4+n*.075,.09,.03,"square")},win(e){gt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>At(392*2**(n/12),.1+t*.09,.5,.13))}};function Go(e,n){let t={x:0,y:0,held:!1},a={},r=null,o=0,s=0,f=0,p=0,_=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",g=>{if(r===null){r=g.pointerId,o=f=g.clientX,s=p=g.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",g=>{if(g.pointerId!==r)return;f=g.clientX,p=g.clientY;let w=_(),S=D=>Math.max(-w,Math.min(w,D));o=f-S(f-o),s=p-S(p-s)});let x=g=>{g.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",x),addEventListener("pointercancel",x);let b={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",g=>{let w=b[g.key];w&&(a[w]=1,g.repeat||n())}),addEventListener("keyup",g=>{let w=b[g.key];w&&(a[w]=0)}),addEventListener("blur",()=>{for(let g in a)a[g]=0;r=null,t.held=!1}),t.read=()=>{let g=_(),w=D=>Math.max(-1,Math.min(1,D)),S=D=>Math.abs(D)<.06?0:D;return t.x=w((a.r?1:0)-(a.l?1:0)+(r!==null?S((f-o)/g):0)),t.y=w((a.u?1:0)-(a.d?1:0)+(r!==null?S((s-p)/g):0)),t},t}var ja=e=>document.getElementById(e),Ja=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,nn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,an={weight:nn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:nn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:nn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:nn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:nn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:nn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:nn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:nn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:nn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),music:nn('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/>'),noMusic:nn('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/><path d="M7 7l34 34" stroke-width="10"/><path d="M7 7l34 34" stroke="#ff4b3e" stroke-width="5"/>'),brake:nn('<circle cx="24" cy="24" r="19" fill="#ff4b3e"/><path d="M24 12v20m-8-7 8 9 8-9" fill="none" stroke-width="9"/><path d="M24 12v20m-8-7 8 9 8-9" fill="none" stroke="#fff" stroke-width="4"/>'),lock:nn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:nn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},bi=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function er(e){let n=ja("party");if(n.textContent="",!Ja())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function Vo(e,n){if(!e||Ja())return;let t=e.getBoundingClientRect(),a=ja("coins").getBoundingClientRect(),r=ja("party");for(let o=0;o<9;o++){let s=document.createElement("i"),f=t.left+t.width/2-14,p=t.top+t.height/2-14,_=a.left+6-f,x=a.top+5-p,b=(Math.random()-.5)*130,g=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${f}px;top:${p}px`,r.append(s);let w=s.animate([{transform:"scale(.3)"},{transform:`translate(${b}px,${g}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${_}px,${x}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});w.onfinish=()=>{s.remove(),n(o)}}}function tr(e,n,t,a=0,r=700){if(!e)return;if(Ja()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let f=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-f)**3)),f<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function nr(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var ji=[];function ko(e){e?(ji=document.getAnimations().filter(n=>n.playState==="running"),ji.forEach(n=>n.pause())):(ji.forEach(n=>n.play()),ji=[])}var Gn=jt(Ji(),1),Ss=jt(ir(),1),zt=jt(qo(),1),It=jt($o(),1),Ts=jt(ea(),1);var ta=jt(ea(),1),ar=[1.1,7.5,12],Zo={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function rr(e){let n=Zo[e]??Zo.steel,t=new c.Group,a=new c.Group;t.add(a);let r=(L,P)=>{let R=new i.Mesh(L,P);return R.castShadow=!0,a.add(R),R},o=new c.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let L=o.attributes.uv;for(let P=0;P<L.count;P++)L.setXY(P,1-L.getY(P),L.getX(P))}r(o,new c.MeshStandardMaterial({map:ta.tex[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:ta.tex[n.glow],emissiveIntensity:1.6}:{}}));let s=[];for(let L of[-1,1])s.push(new c.CylinderGeometry(L>0?.965:1,L>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-L*.985,0,0));if(e==="steel"||e==="gold")for(let L of[-.55,.55])s.push(new c.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(L,0,0));r(on(s),new c.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let f=new c.RingGeometry(.3,.97,48,1);if(r(on([1,-1].map(L=>f.clone().rotateY(L*Math.PI/2).translate(L,0,0))),new c.MeshStandardMaterial({map:ta.tex.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new c.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new c.MeshStandardMaterial({color:1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let L=[];for(let P=0;P<6;P++)for(let R=0;R<14;R++)L.push(new c.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((R+P%2/2)/14*Math.PI*2).translate(-.8+P*.32,0,0));r(on(L),new c.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let L=[];for(let P=0;P<18;P++)L.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(P/18*Math.PI*2));r(on(L),new c.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let p=96,_=new i.BoxGeometry(.34,.035,.42,3,1,4),x=_.attributes.position;for(let L=0;L<x.count;L++){let P=x.getZ(L),R=x.getX(L),M=1.028+x.getY(L)+Math.sin(R*23+P*17)*.004;x.setXYZ(L,R+Math.sin(P*19)*.03,Math.cos(P)*M,Math.sin(P)*M)}let b=new c.InstancedMesh(_,new c.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),p);b.count=0,b.frustumCulled=!1,a.add(b);let g=new c.Object3D,w=new i.Color,S=0;for(let L=0;L<p;L++)b.setColorAt(L,w.set(16777215));let D=new i.Matrix4,u=new i.Vector3,d=L=>ar.some(P=>Math.abs(L-P)<.3)?.33:0,E=(L,P)=>{let R=Math.cos(L),M=Math.sin(L),l=0,v=(N,I)=>{l=Math.max(l,(N*M-I*R)*P+d(P+(N*R+I*M)*P))};for(let N=0;N<180;N++)v(Math.cos(N/90*Math.PI)*1.012,Math.sin(N/90*Math.PI)*1.012);for(let N of a.children){let I=N.geometry.attributes.position;if(N!==b)for(let O=0;O<I.count;O++)v(I.getY(O),I.getZ(O));else for(let O=0;O<b.count;O++){b.getMatrixAt(O,D);for(let q=0;q<I.count;q++)u.fromBufferAttribute(I,q).applyMatrix4(D),v(u.y,u.z)}}return l};return t.userData={spin:a,reach:E,clear(){S=0,b.count=0},stick(L,P,R,M=1){let l=S++%p;g.position.set(Math.max(-.8,Math.min(.8,P)),0,0),g.rotation.set(R,0,0),g.scale.set((.5+Math.random()*.9)*M,1+l%24*.0018,.7+Math.random()*.5),g.updateMatrix(),b.setMatrixAt(l,g.matrix),b.setColorAt(l,w.set(L)),b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0,b.count=Math.min(p,S)}},t}var Yt=jt(ir(),1),fi=jt(Ji(),1),Gt=jt(ea(),1),ts=jt(jo(),1),ns=jt(es(),1),ju=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0},{top:1869532,low:11855607,haze:12577012,sun:16774364,sunP:[.5,.62,.3],ramp:15983558,ground:16774104,rock:0,kind:"beach",cloud:.4,hemi:15005439,bounce:14206874,near:300,far:2100,dust:16773071,slick:[4182766,.8,.02],balls:"beach",legs:16183266},{top:262927,low:3807854,haze:657440,sun:16773852,sunP:[.6,.55,.35],ramp:13226222,ground:0,rock:9077928,kind:"space",cloud:0,hemi:11187455,bounce:3826360,near:500,far:2600,night:!0,space:!0,dust:11187967,slick:[6160234,.85,.05],balls:"asteroid",legs:0,lit:[1.35,2.6]},{top:15001316,low:14606815,haze:14212315,sun:16777215,sunP:[.3,.9,.25],ramp:11451852,ground:0,rock:0,kind:"market",cloud:0,hemi:16777215,bounce:11844027,near:300,far:1600,dust:15921906,slick:[16645627,.97,.12],balls:"orange",legs:10135220,lit:[2,.75]},{top:15332346,low:16183266,haze:15131868,sun:16773334,sunP:[.62,.7,.15],ramp:16751164,ground:0,rock:0,kind:"bedroom",cloud:0,hemi:16775406,bounce:13215354,near:420,far:2300,dust:15787220,slick:[16732058,.82,.04],balls:"marble",legs:16763194,lit:[1.9,2.3]}],Pt=(e,n)=>new c.MeshLambertMaterial({color:e,...n}),ot=e=>on(e.map(n=>n.index?n.toNonIndexed():n)),na=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);if(night>1.5){vec2 p=v.xy/(abs(v.z)+.55);float f=n(p*2.2+7.)*.5+n(p*4.9)*.3+n(p*11.)*.2,e=n(p*1.6-3.)*.55+n(p*5.3+1.)*.3+n(p*12.)*.15;vec3 k=top+low*smoothstep(.45,.85,f)*1.5+vec3(.02,.2,.34)*smoothstep(.5,.85,e);for(int i=0;i<2;i++){float g=i==0?120.:260.;vec2 q=p*g,j=floor(q);float w=h(j+float(i)*17.);if(w>.985)k+=smoothstep(.42,.0,length(fract(q)-.5))*(.4+60.*(w-.985))*mix(vec3(1.),vec3(.65,.8,1.),h(j+3.));}float s2=max(0.,dot(v,dir));k+=sun*(pow(s2,900.)*5.+pow(s2,30.)*.35);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
return;}vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Ju(e,n,t,a){let r=(y,k,ae)=>{let me=[],ce=[],Le=[],qe=y[0].length;y.forEach((Pe,je)=>Pe.forEach((Ze,vt)=>{if(me.push(...Ze),ce.push(...k?k(vt,je):[0,0]),je&&vt){let ct=(je-1)*qe+vt-1,St=ct+1,et=ct+qe,Et=et+1;ae?Le.push(ct,et,St,St,et,Et):Le.push(ct,St,et,St,Et,et)}}));let re=new i.BufferGeometry;return re.setAttribute("position",new i.Float32BufferAttribute(me,3)),re.setAttribute("uv",new i.Float32BufferAttribute(ce,2)),re.setIndex(Le),re.computeVertexNormals(),re},o=(y,k,ae=0)=>[e.cx(k)+y,e.yAt(k)+e.slant(k)*y+ae,-k],p=e.L.mix,_=e.L.ramp,x=e.own,b={stairs:[0,t.night?7306192:t.snow?8369372:14717018],rainbow:[16730955,16751150,16766510,5230922,3126527,5925887,12602367],ski:[16777215,3117055],bolt:[16765466,16751135],broken:[9080984]},g={ski:[[16777215,15745130],[16777215,3127402]],bolt:[[5951999,3832831],[16747216,12606207]]},w=e.steps.length>0&&_!=="zigzag",S=y=>y.coat??(y.coat=((p&&y.pal?g[y.k]?.[y.pal-1]:null)??b[y.k]).map(k=>y.k==="stairs"?k?D(k):L:y.k==="broken"?new c.MeshLambertMaterial({map:Gt.tex.lot,color:14672874}):new c.MeshLambertMaterial({map:Gt.tex.ramp,color:k}))),D=y=>new c.MeshLambertMaterial({map:Gt.tex.ramp,color:new i.Color(t.ramp).multiply(new i.Color(y))}),u,d,E=y=>{let k=x(y);return!p||y<60||y>e.len-190?L:k.k==="water"?u??(u=new c.MeshLambertMaterial({map:Gt.tex.ramp,color:3982578})):k.tone?d??(d=D(b.stairs[1])):L},L=new c.MeshLambertMaterial({map:Gt.tex.ramp,color:_==="water"?3982578:t.ramp}),P=Pt(3881532,{side:i.DoubleSide}),R=Pt(2895411),M=Pt(2303274,{side:i.DoubleSide}),l=[],v=[],N=[],I=[],O=[],q=[],H=[],W=[],V=[],Z=[],G=[],Q=y=>{let k=e.shape(y),ae=[];for(let me=9;me>0;me--)ae.push(-k.flat-k.wall*me/9);if(k.mid)for(let me of[-k.flat,-(k.flat+k.mid)/2,...[-4,-3,-2,-1,0,1,2,3,4].map(ce=>k.mid*ce/4),(k.flat+k.mid)/2,k.flat])ae.push(me);else for(let me=-3;me<=3;me++)ae.push(k.flat*me/3);for(let me=1;me<=9;me++)ae.push(k.flat+k.wall*me/9);return{s:k,E:k.edge,top:(0,Yt.wallY)(k.edge,k),us:ae,W:me=>(0,Yt.wallY)(Math.max(-k.edge,Math.min(k.edge,me)),k)}},K=0;for(let y of e.pieces){let k=y.a+(y.a>0?.001:0),ae=[],me=[],ce=[],Le=0,qe=re=>{if(!Le)return;let Pe=new i.Mesh(ot(ae),re??L);Pe.receiveShadow=!0,n.add(Pe,new i.Mesh(ot(me),P)),ce.length&&re?.map!==Gt.tex.lot&&n.add(new i.Mesh(ot(ce),R)),ae=[],me=[],ce=[],Le=0};for(let re of e.runs(k,y.b,3)){let Pe=e.tread(re[0]),je=Pe.k,Ze=x(re[0]),vt=je==="broken",ct=je==="zigzag"&&Pe.bank,St=[0];for(let A=1;A<re.length;A++)(A-St.at(-1)>=40||p&&A<re.length-1&&E(re[A])!==E(re[A-1]))&&St.push(A);St.at(-1)!==re.length-1&&St.push(re.length-1);let et=re[0],Et=re.at(-1),dt=re.map(Q),Wt=dt.map(({us:A,W:Be})=>{let ye=[0];for(let Se=1;Se<A.length;Se++)ye.push(ye[Se-1]+Math.hypot(A[Se]-A[Se-1],Be(A[Se])-Be(A[Se-1])));return ye});if(ct){let A=Math.sign(ct),{us:Be,W:ye,E:Se,top:oe}=dt[0],Xe=h=>e.yAt(h)-Math.abs(ct)*(Se+1.2)-1.5,ue=[-Se-1.2,...Be,Se+1.2],Ce=h=>ye(h),T=(h,B,ie)=>[e.cx(B)+h,ie,-B];V.push(r(re.map(h=>Be.map(B=>o(B,h,Ce(B)))),(h,B)=>[Wt[B][h]/16,re[B]/16])),W.push(r([Et-1.1,Et].map(h=>Be.map(B=>o(B,h,Ce(B)+.06)))));for(let h of[-1,1])Z.push(r(re.map(B=>[o(h*Se,B,oe),o(h*(Se+1.2),B,oe)]),(B,ie)=>[re[ie]/12,.1+B*.1],h<0));for(let h of[-1,1])Z.push(r(re.map(B=>[o(h*(Se+1.2),B,oe),T(h*(Se+1.2),B,Xe(B))]),(B,ie)=>[re[ie]/12,B*(h===A?.9:.3)],h<0));for(let h of[et,Et])Z.push(r([ue.map(B=>o(B,h,Ce(B))),ue.map(B=>T(B,h,Xe(h)))],(B,ie)=>[ue[B]/12,ie*.6],h===et));continue}for(let A=1;A<St.length;A++){let Be=St[A-1],ye=re.slice(Be,St[A]+1),Se=dt.slice(Be,St[A]+1);Le+=ye.length,ae.push(r(ye.map((Xe,ue)=>Se[ue].us.map(Ce=>o(Ce,Xe,Se[ue].W(Ce)))),(Xe,ue)=>[Wt[Be+ue][Xe]/16,ye[ue]/16]),...[-1,1].map(Xe=>r(ye.map((ue,Ce)=>[o(Xe*Se[Ce].E,ue,Se[Ce].top),o(Xe*(Se[Ce].E+1.6),ue,Se[Ce].top)]),(ue,Ce)=>[ue*.1,ye[Ce]/16],Xe<0))),me.push(...[-1,1].map(Xe=>r(ye.map((ue,Ce)=>[o(Xe*(Se[Ce].E+1.6),ue,Se[Ce].top),o(Xe*(Se[Ce].E+1.6),ue,-2.4)]),null,Xe<0)),r(ye.map((Xe,ue)=>[o(-Se[ue].E-1.6,Xe,-2.4),o(Se[ue].E+1.6,Xe,-2.4)]),null,!0));let oe=(Xe,ue)=>o(Xe*(Se[ue].E+1),ye[ue],Se[ue].top);for(let Xe of[-1,1]){for(let ue=Be?1:0;ue<ye.length;ue++)if((Be+ue)%2===0||ye[ue]===y.b){let Ce=oe(Xe,ue);ce.push(new i.BoxGeometry(.24,1.8,.24).translate(Ce[0],Ce[1]+.85,Ce[2]))}for(let ue=1;ue<ye.length;ue++)for(let Ce of[.8,1.6]){let T=oe(Xe,ue-1),h=oe(Xe,ue),B=h[0]-T[0],ie=h[1]-T[1],ne=h[2]-T[2],pe=Math.hypot(B,ie,ne);ce.push(new i.BoxGeometry(.14,.26,pe).rotateX(Math.asin(-ie/-pe)*1).rotateY(Math.atan2(-B,-ne)).translate((T[0]+h[0])/2,(T[1]+h[1])/2+Ce,(T[2]+h[2])/2))}}p&&!je?qe(E((ye[0]+ye.at(-1))/2)):Le>=40&&!w&&qe()}if(w){let A=je&&S(Ze);qe(A?A[K++%A.length]:L)}for(let A of p?p.secs.filter(Be=>Be.k==="water"):_==="water"?[{a:60,b:e.len-190}]:[]){let Be=re.map((Se,oe)=>oe).filter(Se=>re[Se]>A.a+4&&re[Se]<A.b-15),ye=dt[0].us.map((Se,oe)=>oe).filter(Se=>Se>3&&Se<dt[0].us.length-4);Be.length>1&&l.push(r(Be.map(Se=>ye.map(oe=>o(dt[Se].us[oe],re[Se],dt[Se].W(dt[Se].us[oe])+.05))),(Se,oe)=>[Se/5,re[Be[oe]]/26]))}for(let A=0;A+2<re.length;A+=5)x(re[A]).k==="twister"&&(!p||re[A]>x(re[A]).a&&re[A+2]<x(re[A]).b)&&v.push(r([0,1,2].map(Be=>dt[A+Be].us.map(ye=>o(ye,re[A+Be],dt[A+Be].W(ye)+.045)))));if(vt){for(let A of[-1,1])N.push(r(re.map((Be,ye)=>[o(A*12.2,Be,.05),o(A*12.7,Be,.05)])));for(let A=et+3;A<Et-6;A+=9)I.push(r([A,A+5].map(Be=>[o(-.35,Be,.05),o(.35,Be,.05)])));for(let A of[et,Et])for(let Be=-15;Be<=15;Be+=2.3){let ye=Math.abs(Math.sin(Be*12.9+A*7.3)),Se=A===et?-1:1,oe=o(Be,A+Se*.25,-.75-ye*1.2);O.push(new i.BoxGeometry(1+ye*1.5,.7+ye*.9,.6+ye*1.1).rotateY(ye*3).rotateX(ye*2).translate(...oe)),ye>.35&&q.push(new c.CylinderGeometry(.1,.1,2.6+ye*2,5).rotateX(Math.PI/2+(ye-.6)*.9).translate(oe[0]+.8,oe[1]+.35,oe[2]-Se*1.4))}}let Zt=(A,{us:Be,W:ye,E:Se},oe)=>{let Xe=[-Se-1.6,...Be,Se+1.6];return[Xe.map(ue=>o(ue,A,ye(ue)+oe)),Xe]},en=[et,Et].map((A,Be)=>[A,dt[Be?dt.length-1:0]]);for(let[A,Be]of en){if(A===et&&y.a<0&&et===k)continue;let ye=A===Et&&Et!==y.b?Math.max(2.4,e.steps.find(Xe=>Xe.d===A).drop+.4):2.4,[Se,oe]=Zt(A,Be,.04);H.push(r([Se,oe.map(Xe=>o(Xe,A,-ye))]))}et===k&&y.a>0&&H.push(r([k,k+.7].map(A=>Zt(A,dt[0],.05)[0]))),Et===y.b?W.push(r([y.b-1.6,y.b].map(A=>{let Be=Q(A);return Be.us.map(ye=>o(ye,A,Be.W(ye)+.06))}))):({broken:O,zigzag:W}[e.steps.find(A=>A.d===Et).k??_]??G).push(r([Et-1.3,Et].map(A=>{let Be=dt.at(-1);return Be.us.map(ye=>o(ye,A,Be.W(ye)+.06))})))}qe()}if(V.length){let y=new i.Mesh(ot(V),new c.MeshStandardMaterial({map:Gt.tex.ramp,color:t.night?11844848:15660024,metalness:.85,roughness:.32}));y.receiveShadow=!0;let k=new i.Mesh(ot(Z),new c.MeshLambertMaterial({map:Gt.tex.ramp,color:t.night?11569784:15252868,side:i.DoubleSide}));n.add(y,k)}if(G.length&&n.add(new i.Mesh(ot(G),new c.MeshLambertMaterial({color:16761370,side:i.DoubleSide}))),l.length){let y=Gt.tex.flow,k=new i.Mesh(ot(l),new c.MeshBasicMaterial({map:y,color:14678271,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:i.DoubleSide}));k.renderOrder=1,n.add(k),a.moves.push(ae=>{y.offset.y=-(ae*1.1)%1})}if(v.length&&n.add(new i.Mesh(ot(v),new c.MeshLambertMaterial({color:16726876,side:i.DoubleSide}))),N.length&&n.add(new i.Mesh(ot(N),new c.MeshLambertMaterial({color:16777215,side:i.DoubleSide})),new i.Mesh(ot(I),new c.MeshLambertMaterial({color:16761370,side:i.DoubleSide})),new i.Mesh(ot(O),Pt(12170410,{side:i.DoubleSide})),new i.Mesh(ot(q),Pt(9062956))),e.gaps.some(y=>y.shape==="twin")){let y=e.gaps.slice(0,-1).map((k,ae)=>{let me=[];if(k.shape==="twin")for(let ce=k.end+55;ce<e.gaps[ae+1].d-55;ce+=4)me.push(ce);return me}).filter(k=>k.length>1).map(k=>r(k.map(ae=>[-.55,.55].map(me=>o(me,ae,(0,Yt.wallY)(me,e.shape(ae))+.06)))));y.length&&n.add(new i.Mesh(ot(y),new c.MeshLambertMaterial({color:16761370,side:i.DoubleSide})))}if(e.gaps.some(y=>y.shape==="tube")){let y=[16730911,16761370,1626080,16719784,4972570],k=y.map(()=>[]),ae=[],me=0;for(let ce of e.pieces)if(ce.s.R===11.2){let Le=ce.s.edge+1.2,qe=(0,Yt.wallY)(ce.s.edge,ce.s),re=[];for(let Pe=ce.a+3;Pe<ce.b-1;Pe+=13)re.push(Pe);for(let Pe of re)k[me++%5].push(new c.TorusGeometry(Le,.5,6,26,Math.PI).translate(...o(0,Pe,qe)));for(let Pe=1;Pe<re.length;Pe++)for(let je of[.22,.5,.78]){let Ze=o(Math.cos(je*Math.PI)*Le,re[Pe-1],qe+Math.sin(je*Math.PI)*Le),vt=o(Math.cos(je*Math.PI)*Le,re[Pe],qe+Math.sin(je*Math.PI)*Le),ct=new i.Vector3(...vt).sub(new i.Vector3(...Ze));ae.push(new c.CylinderGeometry(.13,.13,ct.length(),5).applyQuaternion(new c.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),ct.clone().normalize())).translate((Ze[0]+vt[0])/2,(Ze[1]+vt[1])/2,(Ze[2]+vt[2])/2))}}k.forEach((ce,Le)=>ce.length&&n.add(new i.Mesh(ot(ce),t.night?new c.MeshBasicMaterial({color:y[Le]}):Pt(y[Le],{emissive:y[Le],emissiveIntensity:.35})))),ae.length&&n.add(new i.Mesh(ot(ae),R))}H.length&&n.add(new i.Mesh(ot(H),M)),W.length&&n.add(new i.Mesh(ot(W),Pt(16730911)));let Y=[];for(let y of e.gaps)for(let k=y.d-40;k<y.d-6;k+=11)for(let ae of[-1,1])Y.push(r([[o(0,k+4.4,.07),o(ae*5.2,k,.07)],[o(0,k+1.4,.07),o(ae*5.2,k-3,.07)]]));Y.length&&n.add(new i.Mesh(ot(Y),new c.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let ee=e.pads.map(y=>r([-3,-1,1,3].map(k=>[-1,-.33,.33,1].map(ae=>[y.x+ae*2.2,e.y(y.x+ae*2.2,y.d+k)+.09,-y.d-k])),(k,ae)=>[k/3,ae/3]));ee.length&&n.add(new i.Mesh(ot(ee),new c.MeshBasicMaterial({map:Gt.tex.pad,side:i.DoubleSide})));let de=a.coins=new c.InstancedMesh(new c.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Pt(16762394,{emissive:9067008}),Math.max(1,e.coins.length));de.frustumCulled=!1,n.add(de);let We=[];for(let y=e.len-Yt.RUSH;y<e.len-12;y+=13)for(let k of[-1,1])We.push(r([[o(0,y+5,.07),o(k*6.5,y,.07)],[o(0,y+1.8,.07),o(k*6.5,y-3.2,.07)]]));n.add(new i.Mesh(ot(We),new c.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let y of e.kicks){let ae=[];for(let qe=0;qe<=8;qe++){let re=y.d+y.len*qe/8*.999;ae.push([-1,-.5,0,.5,1].map(Pe=>[y.x+Pe*y.hw,e.y(y.x+Pe*y.hw*.98,re+.001)+.03,-re]))}let me=qe=>[qe[0],e.yAt(-qe[2])-.4,qe[2]],ce=new i.Mesh(ot([r(ae),r([ae[8],ae[8].map(me)]),...[0,4].map(qe=>r(ae.map(re=>[re[qe],me(re[qe])]),null,qe===0))]),Pt(16730911,{side:i.DoubleSide}));ce.receiveShadow=!0,ce.castShadow=!0,n.add(ce);let Le=[];for(let qe=0;qe<3;qe++){let re=y.d+2.6+qe*2.6,Pe=je=>e.y(y.x,re+je)+.1;for(let je of[-1,1])Le.push(r([[[y.x,Pe(1.5),-re-1.5],[y.x+je*2.2,Pe(0),-re]],[[y.x,Pe(.7),-re-.7],[y.x+je*2.2,Pe(-.8),-re+.8]]]))}n.add(new i.Mesh(ot(Le),new c.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function ep(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let v=-160;v<=e.d1+950;v+=32)o.push(v);let s=a()*9,f=(v,N)=>{let I=Math.max(0,Math.abs(v)-45),O=Math.sin(v*.021+N*.013+s)*.5+Math.sin(v*.047-N*.029+s*2)*.3+Math.sin(N*.071+v*.09)*.2,q=Math.max(0,N-e.d1-90);return Math.min(I,200)*.17*(1+O)+(I>260?(t.night?20:150)*Math.min(1,(I-260)/60)*(.8+O*.5):0)+O*9+Math.min(1,q/700)*150*(.8+O*.6)},p=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,_=(v,N)=>p(N)+f(v,N),x=[],b=[],g=new i.Color(t.ground),w=new i.Color(t.rock),S=new i.Color,D=(v,N)=>[v+e.cx(N),_(v,N),-N],u=(v,N,I)=>{x.push(...v,...N,...I);let O=N[0]-v[0],q=N[1]-v[1],H=N[2]-v[2],W=I[0]-v[0],V=I[1]-v[1],Z=I[2]-v[2],G=q*Z-H*V,Q=H*W-O*Z,K=O*V-q*W,Y=Math.abs(Q)/Math.hypot(G,Q,K);S.copy(w).lerp(g,Math.max(0,Math.min(1,(Y-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let ee=0;ee<3;ee++)b.push(S.r,S.g,S.b)};for(let v=0;v<o.length-1;v++)for(let N=0;N<r.length-1;N++){let I=D(r[N],o[v]),O=D(r[N+1],o[v]),q=D(r[N],o[v+1]),H=D(r[N+1],o[v+1]);u(I,O,q),u(O,H,q)}let d=new i.BufferGeometry;d.setAttribute("position",new i.Float32BufferAttribute(x,3)),d.setAttribute("color",new i.Float32BufferAttribute(b,3)),d.computeVertexNormals(),n.add(new i.Mesh(d,new c.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let E=new c.Object3D,L=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,P=v=>{let N=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(v+a()**1.6*330),N]};if(t.kind==="tower"){let v=new i.BoxGeometry(1,1,1).translate(0,.5,0),N=new c.InstancedMesh(v,new c.MeshBasicMaterial({map:Gt.tex.win}),L),I=[];for(let O=0;O<L;O++){let[q,H]=P(48);E.position.set(q+e.cx(H),_(q,H)-6,-H),E.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),E.rotation.set(0,0,0),E.updateMatrix(),N.setMatrixAt(O,E.matrix),N.setColorAt(O,S.setHSL(.55+a()*.3,.35,.55+a()*.25)),I.push([E.position.x,E.position.y+E.scale.y,-H,E.scale.x,E.scale.z])}return N.frustumCulled=!1,n.add(N),I}let R=(v,N)=>{let I=v.index?v.toNonIndexed():v,O=I.attributes.position.count,q=new Float32Array(O*3);S.set(N);for(let H=0;H<O;H++)S.toArray(q,H*3);return I.setAttribute("color",new i.BufferAttribute(q,3)),I},M=t.kind==="pine"?on([R(new c.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,N,I])=>[R(new c.ConeGeometry(v,N,7).translate(0,I,0),t.tree),...t.snow?[R(new c.ConeGeometry(v*.72,N*.66,7).translate(0,I+N*.2,0),16777215)]:[]])]):on([R(new c.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),R(new c.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),R(new c.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),R(new c.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),R(new c.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),l=new c.InstancedMesh(M,new c.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),L);for(let v=0;v<L;v++){let[N,I]=P(30),O=(t.kind==="pine"?1.1:.9)+a()*1.3;E.position.set(N+e.cx(I),_(N,I)-1,-I),E.rotation.set(0,a()*6,0),E.scale.set(O,O*(.85+a()*.5),O),E.updateMatrix(),l.setMatrixAt(v,E.matrix),l.setColorAt(v,S.setHSL(0,0,.72+a()*.28))}l.frustumCulled=!1,n.add(l)}function tp(e){let n=new c.SphereGeometry(1,26,18).toNonIndexed(),t=n.attributes.position,a=[],r=new i.Color;for(let s=0;s<t.count;s+=3){let f=(t.getX(s)+t.getX(s+1)+t.getX(s+2))/3,p=(t.getY(s)+t.getY(s+1)+t.getY(s+2))/3,_=(t.getZ(s)+t.getZ(s+1)+t.getZ(s+2))/3,x=Math.atan2(_,f)/Math.PI+1;r.set(e==="beach"?Math.abs(p)>.96?16777215:[16726862,16777215,2068479,16777215,16761370,16777215][Math.floor(x*3)%6]:e==="orange"?p>.97?4164140:s/3%5?16747028:16087560:[1616127,737198,16777215,16732058][Math.floor((x*2+p*1.4+4)%4)]);for(let b=0;b<3;b++)r.toArray(a,a.length)}n.setAttribute("color",new i.Float32BufferAttribute(a,3));let o=new i.Mesh(n,e==="marble"?new c.MeshStandardMaterial({vertexColors:!0,roughness:.06,metalness:.15}):new c.MeshLambertMaterial({vertexColors:!0}));return e==="orange"&&o.add(new i.Mesh(ot([new c.CylinderGeometry(.05,.07,.22,6).translate(0,1.06,0),new c.SphereGeometry(.28,8,5).scale(1.3,.12,.7).translate(.3,1.08,0)]),Pt(4164140))),o}function np(e,n,t,a,r){let o=new i.Vector3;for(let s of e.L.hazards){let f=e.cx(s.d),p=e.yAt(s.d),_=new c.Group;if(_.userData.h=s,s.type==="slick"){let b=[],g=[],w=u=>{for(let d=0;d<34;d++){let E=d/34*Math.PI*2,L=u*(1+.1*Math.sin(E*3+s.d)+.07*Math.sin(E*7)),P=s.u+Math.cos(E)*s.hw*L,R=s.d+Math.sin(E)*s.hl*L;b.push(e.cx(R)+P,e.y(e.cx(R)+P,R)+.07,-R)}},S=[.02,.35,.65,.85,1];S.forEach(w);for(let u=0;u<S.length-1;u++)for(let d=0;d<34;d++){let E=u*34+d,L=u*34+(d+1)%34;g.push(E,L,E+34,L,L+34,E+34)}let D=new i.BufferGeometry;D.setAttribute("position",new i.Float32BufferAttribute(b,3)),D.setIndex(g),D.computeVertexNormals(),_.add(new i.Mesh(D,new c.MeshStandardMaterial({color:t.slick?.[0]??(t.snow?10478847:723986),roughness:t.slick?.[2]??.04,metalness:t.snow||t.slick?.1:.35,transparent:!0,opacity:t.slick?.[1]??(t.snow?.82:.93),side:i.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(s.type==="boulder"&&t.balls&&t.balls!=="asteroid"){let x=tp(t.balls);x.scale.setScalar(s.r),x.castShadow=!0,_.add(x),r.moving=!0}else if(s.type==="boulder"){let x=new c.IcosahedronGeometry(1,t.snow?3:1),b=x.attributes.position;for(let w=0;w<b.count;w++){o.fromBufferAttribute(b,w);let S=t.snow?1:1+.13*Math.sin(o.x*5.1+o.y*7.3)+.09*Math.sin(o.z*8.7+o.x*3);b.setXYZ(w,o.x*S,o.y*S,o.z*S)}x.computeVertexNormals();let g=new i.Mesh(x,new c.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new i.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));g.scale.setScalar(s.r),g.castShadow=!0,t.snow&&g.add(new i.Mesh(ot([0,1,2,3,4,5,6].map(w=>new c.IcosahedronGeometry(.17,0).translate(...o.setFromSphericalCoords(.95,w*.8+.3,w*2.4).toArray()))),Pt(8360870))),_.add(g),r.moving=!0}else if(s.type==="ball"){let x=e.shape(s.d),b=x.edge+2.4,g=s.L+s.r+.3,w=(0,Yt.wallY)(x.edge,x),S=new i.Mesh(ot([...[-1,1].flatMap(L=>[new i.BoxGeometry(.9,g-w+3,.9).translate(L*b,(g+w)/2-1.5,0),new i.BoxGeometry(.4,6.4,.4).rotateZ(L*.8).translate(L*(b-2.2),g-2.2,0)]),new i.BoxGeometry(b*2+1,1,1.1).translate(0,g,0),new i.BoxGeometry(1.8,.9,1.7).translate(0,g-.7,0)]),Pt(16757274));S.position.set(f,p,-s.d),n.add(S);let D=_.userData.swing=new c.Group,u=s.L;D.position.set(f,p+g,-s.d);let d=new i.Mesh(ot([new c.SphereGeometry(s.r,22,16),new c.CylinderGeometry(.5,.7,.8,10).translate(0,s.r+.1,0)]).translate(0,-u,0),new c.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),E=new i.Mesh(new c.CylinderGeometry(s.r*1.012,s.r*1.012,.6,24,1,!0).translate(0,-u,0),Pt(16726815));d.castShadow=!0,D.add(d,E,new i.Mesh(ot(Array.from({length:14},(L,P)=>new i.BoxGeometry(P%2?.34:.14,(u-s.r)/14+.05,P%2?.14:.34).translate(0,-(P+.5)*(u-s.r)/14,0))),Pt(2303533))),_.add(D)}else if(s.type==="magnet"){let x=e.shape(s.d),b=s.side*(x.flat+4.5),g=(0,Yt.wallY)(x.flat+4.5,x)+11,w=s.side*(x.edge+2.2),S=new c.Group,D=new c.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),u=[-1,1].map(P=>new c.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,P*2.6,0)),d=[-1,1].map(P=>new c.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,P*2.6,0));S.add(new i.Mesh(ot([D,...u]),Pt(15736622)),new i.Mesh(ot(d),new c.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),S.children[0].castShadow=!0,S.position.set(f+b,p+g,-s.d),s.side<0&&(S.rotation.y=Math.PI),S.rotation.order="YZX",S.scale.setScalar(1.7),_.userData.magnet=S,n.add(new i.Mesh(ot([new i.BoxGeometry(1,g+6,1).translate(f+w,p+g/2,-s.d),new i.BoxGeometry(Math.abs(w-b),1,1).translate(f+(w+b)/2,p+g,-s.d)]),Pt(16757274)));let E=[];for(let P of[-17,-8.5,0,8.5])for(let R of[-4.5,0,4.5]){let M=(l,v)=>{let N=s.d+P+v;return[e.cx(N)+R+l*s.side,e.y(e.cx(N)+R+l*s.side,N)+.08,-N]};for(let l of[-1,1])for(let v of[[M(1.5,0),M(0,l*2),M(-1.1,l*2)],[M(1.5,0),M(-1.1,l*2),M(.4,0)]])E.push(...v.flat())}let L=new i.BufferGeometry;L.setAttribute("position",new i.Float32BufferAttribute(E,3)),L.computeVertexNormals(),n.add(new i.Mesh(L,new c.MeshBasicMaterial({color:16723790,side:i.DoubleSide}))),_.add(S)}n.add(_),r.hazards.push(_)}}function is(e){let n=new c.Group,t=ju[e.L.world],a=(0,fi.rng)(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[],moves:[]};Ju(e,n,t,r),np(e,n,t,a,r);let o=ns.PLACES[t.kind],s=o?o(e,n,t,a):null,f=o?[]:ep(e,n,t,a);if(s&&r.moves.push(s),t.night&&r.moves.push((0,ts.lights)(e,n,f,t.space)),r.tick=u=>{for(let d of r.moves)d(u)},t.legs!==0){let u=[];if(e.L.ramp==="broken")for(let d=0;d<e.steps.length-1;d++){let E=(e.steps[d].d+e.steps[d+1].d)/2;u.push(new i.BoxGeometry(9,100,5).translate(e.cx(E),e.yAt(E)-53.5,-E),new i.BoxGeometry(26,3,6).translate(e.cx(E),e.yAt(E)-6.5,-E))}for(let d=24;d<e.len;d+=48){if(e.gapAt(d)||e.slant(d)&&e.steps.length)continue;let E=e.shape(d).edge;for(let L of[-1,1])u.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(d)+L*(E-1),e.yAt(d)-46.5+Math.min(0,L*e.slant(d)*(E-1)),-d));u.push(new i.BoxGeometry(E*2,1.6,1.4).translate(e.cx(d),e.yAt(d)-14,-d))}for(let d=e.d0+14;d<e.d1;d+=48)for(let E of[-1,1])u.push(new i.BoxGeometry(3,90,3).translate(e.endX+E*(Yt.DECK-4),e.deckY-47,-d));n.add(new i.Mesh(ot(u),Pt(t.legs??(t.night?4870008:8091504))))}let p=e.d1-e.d0,_=e.endX,x=e.deckY,b=new i.Mesh(new i.PlaneGeometry(Yt.DECK*2+4,p).rotateX(-Math.PI/2).translate(_,x,-(e.d0+p/2)),Pt(16777215,{map:Gt.tex.lot}));{let u=b.geometry.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,u.getX(d)*6,u.getY(d)*p/9)}b.receiveShadow=!0,n.add(b);let g=[];for(let u of[-1,1])g.push(new i.BoxGeometry(1.4,3,p).translate(_+u*(Yt.DECK+1.3),x+.4,-(e.d0+p/2)));g.push(new i.BoxGeometry(Yt.DECK*2+4,2.4,.6).translate(_,x-1.3,-e.d0)),n.add(new i.Mesh(ot(g),Pt(16730911)));let w=[new i.PlaneGeometry(Yt.DECK*2,.3).rotateX(-Math.PI/2).translate(_,x+.03,4.6-e.row0)],S=ot([0,-1,1,-2,2].map(u=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(u*9,0,0)));for(let u=0;u<fi.ROWS;u++){let d=-(e.row0+u*e.rowGap+e.numAt+3);w.push(new i.PlaneGeometry(Yt.DECK*2,.3).rotateX(-Math.PI/2).translate(_,x+.03,d));let E=new i.Mesh(S,new c.MeshBasicMaterial({map:(0,Gt.label)("x"+fi.MULT[u],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));E.position.set(_,x+.05,d+3),E.material.map.userData.keep=!1,r.nums.push(E.material),n.add(E)}n.add(new i.Mesh(ot(w),new c.MeshBasicMaterial({color:16777215})));let D=r.boss=new c.Group;{let u=new c.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),d=new i.Mesh(ot([new c.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new c.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),u),E=new i.Mesh(ot(ar.map(R=>new c.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,R,0))),Pt(16730911));d.castShadow=!0;let L=new i.Mesh(new c.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new c.MeshBasicMaterial({map:(0,Gt.label)("x5","#14171c",256,128,null),transparent:!0}));L.material.map.userData.keep=!1,L.position.y=9.8;let P=L.clone();P.rotation.y=1.12,D.add(d,E,L,P),D.position.set(_,x,-(e.boss+7)),n.add(D)}for(let u of e.L.walls){let d=e.cx(u.d)+u.u,E=new i.Mesh(new i.BoxGeometry(u.hw*2,u.h+2,1.3).translate(0,u.h/2-1,0),Pt(16777215,{map:u.steel?Gt.tex.steelgate:Gt.tex.brick}));u.amp&&n.add(new i.Mesh(ot([-.9,.9].map(P=>new i.BoxGeometry(26,.16,.22,1).translate(e.cx(u.d),e.yAt(u.d)+.08,P-u.d))),Pt(2895411))),E.castShadow=E.receiveShadow=!0,E.position.set(d,e.y(d,u.d),-u.d),E.rotation.z=Math.atan(e.slant(u.d)),n.add(E),r.walls.push(E)}return r.sign=(u,d,E,L,P=2.6)=>{let R=(0,Gt.label)(u+"T","#ffffff");R.userData.keep=!1;let M=new c.Sprite(new c.SpriteMaterial({map:R,depthTest:!1,transparent:!0,fog:!1}));return M.scale.set(P*2,P,1),M.position.set(d,E,-L),M.renderOrder=8,M.userData.need=u,n.add(M),r.signs.push(M),M},r}function ia(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var aa=jt(Ji(),1),wt=1382429,Cn=1780280,sr=12831441,yn=2830392,wi=16774351,ra=13832731,mt=-1,Ai=(e,n,t)=>e+(n-e)*t;function ip(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let f=[];for(let S=0;S<e.length-1;S++){let D=Math.max(1,Math.round((e[S+1][0]-e[S][0])/o));for(let u=0;u<D;u++)f.push(e[S].map((d,E)=>Ai(d,e[S+1][E],u/D)))}f.push(e.at(-1));let p=([S,D,u,d,E])=>{let L=u>D+.02,P=E*t,R=[[0,n],[d*.8,n],[d,n+.12],[d*1.015,Ai(n,D,.55)],[d*.985,D-.07],[d*.93,D]];return L?R.push([Ai(d*.93,E,.9),D+.015],[Ai(E,P,.5),Ai(D,u,.5)],[P,u-.07],[P*.9,u],[0,u+.02]):R.push([d*.8,D+.015],[d*.6,D+.025],[d*.4,D+.03],[d*.2,D+.035],[0,D+.04]),R.map(([M,l])=>[M,l,S]).concat(R.slice(1,-1).reverse().map(([M,l])=>[-M,l,S]))},_=f.map(p),x=_[0].length,b=[],g=[],w=(S,D,u,d)=>{b.push(...S,...D,...u),g.push(d,d,d)};for(let S=0;S<_.length-1;S++){let[D,u,d]=f[S],[E,L,P]=f[S+1],R=d>u+.3&&P>L+.3,M=Math.abs(P-d)/(E-D)>.32,l=(D+E)/2,v=Math.abs((l/a%1+1)%1-.5)<.13;for(let N=0;N<x;N++){let I=_[S][N],O=_[S][(N+1)%x],q=_[S+1][N],H=_[S+1][(N+1)%x],W=N<x/2?N:x-1-N,V=mt;W===0||W===1?V=wt:W>=6&&M&&(d>u+.02||P>L+.02)?V=(W>=8||R,Cn):(W===6||W===7)&&R&&!v&&l<r?V=Cn:s&&W>=6&&l>s&&!R&&(V=wt),w(I,O,q,V),w(O,H,q,V)}}for(let[S,D]of[[0,0],[_.length-1,1]]){let u=_[S],d=[0,(u[0][1]+u[10][1])/2,u[0][2]];for(let E=0;E<x;E++){let L=u[E],P=u[(E+1)%x];D?w(d,L,P,mt):w(d,P,L,mt)}}return{pos:b,col:g}}var as=()=>({geos:[],cols:[]}),ut=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},we=(e,n,t,a,r,o,s,f,p=1,_=1,x=1)=>ut(e,new i.BoxGeometry(t,a,r,p,_,x).translate(o,s,f),n),_n=(e,n,t)=>{let{pos:a,col:r}=ip(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(So(s,.6)),e.cols.push(r)};function zn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:f=.42}){for(let p of[-1,1]){we(e,wi,n*.46,.13,.08,p*n*.66,a-.13,-t+.01),we(e,ra,n*.44,.14,.08,p*n*.68,r-.16,t-.01);for(let _ of s)we(e,wt,.02,o-f,.03,p*(n*1.012),(o+f)/2,_);we(e,mt,.2,.14,.12,p*(n+.1),o+.08,(s[0]??-.6)+.08);for(let _ of s.slice(1))we(e,yn,.03,.04,.2,p*n*1.02,o-.15,_-.2)}we(e,yn,n*1,.16,.1,0,a-.32,-t-.01,4);for(let p of[-t,t])we(e,wt,n*1.9,.16,.14,0,.38,p,6);we(e,15921902,.5,.12,.03,0,.42,t+.08),we(e,15921902,.5,.12,.03,0,.42,-t-.08)}function sn(e,n,t,a,r,o=.24){for(let s of r)for(let f of[-1,1])n.at.push([f*t,a,s]),n.r=a,ut(e,new c.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(f*(t-.005),a+.03,s),wt),ut(n,new c.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(f*(t-o/2+.05),a,s),wt),ut(n,new c.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(f*(t+.06),a,s),sr)}var ap={hatch(e,n){_n(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),zn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),sn(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),zn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),sn(e,n,.98,.35,[-1.45,1.4])},sport(e,n){_n(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),zn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),we(e,wt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])we(e,wt,.06,.26,.2,t*.62,.97,2.05);sn(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){_n(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),zn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])we(e,yn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);sn(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){_n(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),zn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])we(e,mt,.1,.2,2,t*.97,1.22,1.62,1,1,7);we(e,mt,2,.2,.1,0,1.22,2.6,6),sn(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){_n(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),zn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])we(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);sn(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){_n(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),zn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),sn(e,n,1,.36,[-3.1,3.05])},bus(e,n){_n(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),we(e,Cn,2.3,1.25,.05,0,2,-5.22,5,3),we(e,Cn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])we(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),we(e,wi,.4,.2,.06,t*.9,.85,-5.22),we(e,ra,.3,.3,.06,t*1,1,5.22),we(e,wt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])we(e,wt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])we(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);sn(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){_n(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),we(e,wt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>ut(e,new c.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])we(e,16756736,.03,.62,.62,a*1.1,1.85,0),we(e,wi,.36,.16,.06,a*.8,.95,-4.43),we(e,ra,.3,.16,.06,a*.8,.8,4.3);sn(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){_n(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),we(e,wt,1.6,.4,7.4,0,1.1,.1,4,1,18),we(e,mt,3.1,1.5,5.2,0,2.3,1.45,8,4,14),we(e,mt,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])we(e,yn,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);we(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])we(e,wi,.4,.2,.06,t*1,1.3,-4.02),we(e,ra,.3,.2,.06,t*1.1,1.4,4.08);sn(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),zn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])we(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),we(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);we(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),sn(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let a of[-1,1]){we(e,wt,.8,1,6.4,a*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)we(e,yn,.1,.5,.6,a*1.7,.55,-2.1+r*.95)}we(e,yn,2,.4,3,0,1.15,.4,4,1,6),we(e,mt,3,1.4,3.4,0,2,1.4,7,3,8),we(e,wt,2.6,.3,1.2,0,2.8,2.3,5,1,3),we(e,Cn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),we(e,mt,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(a,r,o,s,f,p,_)=>{let x=Math.hypot(p-s,_-f);ut(e,new i.BoxGeometry(r,o,x,2,2,Math.ceil(x/.45)).rotateX(Math.atan2(p-s,-(_-f))).translate(.6,(s+p)/2,(f+_)/2),a)};t(mt,.55,.6,2.2,-.2,3.7,-2.5),t(mt,.45,.5,3.75,-2.4,1.3,-4),t(sr,.2,.2,2.9,-.2,3.2,-2),we(e,yn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let a=0;a<4;a++)we(e,sr,.2,.3,.3,.6-.66+a*.44,.3,-4.45)},wagon(e,n){we(e,wt,2.2,.35,9,0,.95,0,4,1,20),we(e,mt,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let a of[-1,1])we(e,yn,.08,1.8,.14,a*1.53,2.05,-3.9+t*1.11,1,4);we(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),sn(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){we(e,wt,2.4,.45,10.6,0,.95,0,4,1,24),we(e,mt,2.5,1.9,6.6,0,2.1,1.9,6,4,16),we(e,mt,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),we(e,wt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),we(e,Cn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){we(e,Cn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),we(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let a=0;a<5;a++)we(e,yn,.05,.8,.8,t*1.26,2.4,-.4+a*1.15)}we(e,mt,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),we(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),we(e,wi,.7,.4,.08,0,2.2,-5.18,2),we(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])ut(e,new c.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),wt);sn(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(a,r,o,s,f,p)=>ut(e,new c.CylinderGeometry(r,a,o,16,Math.max(2,Math.round(o/.45))).rotateX(-Math.PI/2).translate(0,s,f),p);t(1.15,1.15,6.4,1.9,0,mt),t(1.15,.45,1.6,1.86,-4,mt),t(.45,.12,.5,1.84,-5.05,wt),t(.45,1.15,2.9,2.05,4.6,mt),we(e,Cn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let a of[-1,1]){ut(e,new i.BoxGeometry(4.4,.18,1.9,12,1,5).translate(a*3,0,0).rotateY(-a*.32).translate(0,1.45,.3),14673388),we(e,16726832,.12,.7,1,a*5.05,1.75,2,1,2,2),ut(e,new i.BoxGeometry(2,.14,1.1,6,1,3).translate(a*1.1,2.5,5.2),14673388),ut(e,new c.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(a*2.4,.95,.2),16726832),ut(e,new c.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(a*2.4,.95,-.78),wt);for(let r=0;r<9;r++)we(e,Cn,.05,.28,.3,a*1.14,2.1,-2.6+r*.66);we(e,16726832,.04,.16,6.2,a*1.15,1.72,0,1,1,14)}ut(e,new i.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[a,r]of[[0,-3],[-1.3,1],[1.3,1]])we(e,wt,.14,.7,.14,a,.7,r),n.at.push([a,.32,r]),n.r=.32,ut(n,new c.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(a,.32,r),wt)},barrel(e){let n=(t,a,r,o,s=1)=>ut(e,new c.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.14,2.9,1.47,mt,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,yn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let a=t/6*Math.PI*2;ut(e,new i.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(a),6481436)}for(let t=0;t<5;t++){let a=t*1.3+.4,r=.4+t*.37%.8;ut(e,new i.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(a),6481436)}},melon(e){let n=new c.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,f=Math.floor((Math.atan2(s,o)/Math.PI+1)*7)%2?1863212:6539583;a.push(f,f,f)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(a),ut(e,new c.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,a,r,o,s=1)=>ut(e,new c.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,mt,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,mt);for(let t=0;t<6;t++){let a=.3+t*.43%.9;ut(e,new i.BoxGeometry(.3,a,.08,1,2).translate(0,2.44-a/2,1.23).rotateY(t*1.05),mt)}ut(e,new c.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},sweet(e){let n=new c.SphereGeometry(1,24,14).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=Math.atan2((t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3),f=Math.floor((s/Math.PI+1)*4+o*1.2+8)%2?mt:16777215;a.push(f,f,f)}n.scale(1.05,1.05,1.05).translate(0,1.07,0),e.geos.push(n),e.cols.push(a);for(let r of[-1,1])ut(e,new c.CylinderGeometry(.95,.16,.75,12,2,!0).rotateZ(-r*Math.PI/2).translate(r*1.36,1.07,0),mt),ut(e,new c.CylinderGeometry(.93,.1,.7,12,2).rotateZ(-r*Math.PI/2).translate(r*1.33,1.07,0),16771572)},lolly(e){ut(e,new c.CylinderGeometry(.13,.13,2.2,8,5).translate(0,1.1,0),16643818);let n=new c.CylinderGeometry(1.45,1.45,.6,30,1).toNonIndexed().rotateX(Math.PI/2);ut(e,n,mt);for(let t of[-1,1])for(let a=0;a<26;a++){let r=a/26*13,o=.12+a/26*1.2;ut(e,new i.BoxGeometry(.12+o*.36,.24,.08).rotateZ(r+Math.PI/2+.12).translate(Math.cos(r)*o,Math.sin(r)*o,t*.31),16777215)}for(let t of e.geos.slice(1))t.translate(0,2.85,0)},drop(e){ut(e,new c.CylinderGeometry(.82,1.32,1.5,18,4).translate(0,.78,0),mt),ut(e,new c.SphereGeometry(.82,18,6,0,7,0,Math.PI/2).translate(0,1.52,0),mt);for(let n=0;n<46;n++){let t=n*2.4,a=n*.618%1,r=.15+a*2,o=r<1.53?1.32-(r-.03)/1.5*.5:Math.sqrt(Math.max(0,.67-(r-1.52)**2));ut(e,new i.BoxGeometry(.15,.15,.15).rotateY(t).translate(Math.cos(t)*o,r,Math.sin(t)*o),16777215)}},loo(e){we(e,mt,2.1,3,2.1,0,1.6,0,6,7,6),we(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),we(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),we(e,wt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])ut(e,new i.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),ut(e,new c.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),mt),ut(e,new i.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),wt)}},rs={},or={},rp=new i.Color,op=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function sp(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],f=[],p=[];for(let g=0;g<t.count;g++){let w=t.getX(g),S=t.getY(g),D=t.getZ(g),u=`${Math.round(w*500)},${Math.round(S*500)},${Math.round(D*500)},${n[g]}`,d=r.get(u);d==null&&(r.set(u,d=p.length),s.push(w,S,D),f.push(0,0,0),p.push(n[g])),f[d*3]+=a.getX(g),f[d*3+1]+=a.getY(g),f[d*3+2]+=a.getZ(g),o[g]=d}let _=p.length,x=new Float32Array(_*3),b=new Float32Array(_);for(let g=0;g<_;g++){let[w,S,D]=[0,1,2].map(E=>Math.round(s[g*3+E]*20)/20),u=s[g*3+1];for(let E=0;E<3;E++)x[g*3+E]=op(w,S,D,E+1);b[g]=.04+u*.13+(x[g*3+1]+1)*.045*Math.min(1.6,u);let d=Math.hypot(f[g*3],f[g*3+1],f[g*3+2])||1;for(let E=0;E<3;E++)f[g*3+E]/=d}return{pos:new Float32Array(s),N:x,flat:b,paint:p,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(f,3)}}function os(e,n){let t=e+n;if(or[t])return or[t];let a=rs[e];if(!a){let s=as(),f=as();f.at=[],ap[e](s,f);let p=aa.KINDS[e].big??1,_=on([...s.geos,...f.geos]).scale(p,p,p);for(let b of f.at)b.forEach((g,w)=>b[w]=g*p);f.r*=p;let x=[...s.cols.flat(),...f.cols.flat()];a=rs[e]={geo:_,cols:x,body:s.cols.flat().length,soft:sp(_,x),wheels:{at:f.at,r:f.r}}}let r=new i.BufferGeometry,o=s=>{let f=new Float32Array(s.length*3);return s.forEach((p,_)=>rp.set(p===mt?n:p).toArray(f,_*3)),new i.BufferAttribute(f,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new c.Sphere(new i.Vector3(0,aa.KINDS[e].h/2,0),aa.KINDS[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},or[t]=r}var Un=new i.Vector3,Nn=new i.Vector3,Fn=new i.Vector3,oa=new c.Quaternion,sa={},lr=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function di(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,f=(sa[o]??(sa[o]=[])).pop();if(!f){let p=new i.BufferGeometry,_=new i.BufferAttribute(new Float32Array(r.pos.length),3);_.setUsage(c.DynamicDrawUsage),p.setAttribute("position",_),p.setAttribute("normal",r.normal),p.setIndex(r.index),p.boundingSphere=a.boundingSphere.clone(),p.boundingSphere.radius+=3,f={g:p,cap:new Float32Array(r.flat.length)}}f.g.setAttribute("color",s),f.g.attributes.position.array.set(r.pos),f.g.attributes.position.needsUpdate=!0,f.g.setDrawRange(0,1/0),f.cap.fill(99),t.src=a,t.soft=f,t.cap=f.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=f.g,e.material=n}function yi(e){let n=e.userData;n.cap&&(sa[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var ss=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function ls(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,f=r.N,p=r.flat,_=a.cap,x=e.geometry.attributes.position.array,b=_.length,{R:g,W:w}=n,S=g*g;oa.copy(e.quaternion).invert(),Un.copy(n.p).sub(e.position).applyQuaternion(oa),Nn.copy(n.axis).applyQuaternion(oa),Fn.copy(n.fwd).applyQuaternion(oa);let D=Un.y-g,u=lr(1.6-D),d=Math.abs(Fn.x)*o.hw+Math.abs(Fn.z)*o.hl,E=Un.x*Fn.x+Un.z*Fn.z,L=-E,P=Math.sqrt(.6*g),R=a.bite=Math.max(a.bite,u*Math.max(0,Math.min(1,(P+.9-L+d)/(2*d+.9)))),M=a.c.state===1;M&&L+d<.4&&(a.slam||(a.hold=[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z]),a.slam=Math.min(1,a.slam+t/.15));let[l,v,N]=a.slam?a.hold:[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z],I=a.slam*a.slam,O=.85/(1+o.w*.22)*lr(R*3)*u,q=Math.sin(O),H=Math.cos(O),W=(o.hl>4?.95:.55)*lr(R*1.5-.15)*(1-I),V=Math.sin(W),Z=Math.cos(W);for(let G=0,Q=0;G<b;G++,Q+=3){let K=s[Q],Y=s[Q+1],ee=s[Q+2],de=K*Fn.x+ee*Fn.z-E,We=K*l+ee*v-N,y=Math.abs(We)-w,k=p[G],ae=Y,me=0,ce=0;if(de>P){let Pe=de-P;ae=Y*H+Pe*q,me=Pe*(H-1)-Y*q}y>0&&W>0&&(ce=Math.max(y*(Z-1)-ae*V,.05*Y-y)*Math.sign(We),ae=ae*Z+y*V);let Le=de+me-.35;if(Le<g&&Le>-g){let Pe=Le<=0?D:Un.y-Math.sqrt(S-Le*Le);y>0&&(Pe+=y*2.4),Pe<k&&(Pe=k),Pe<_[G]&&(_[G]=Pe)}if(I&&_[G]>k){let Pe=k+(Math.max(Y,k)-k)*(1-I);Pe<_[G]&&(_[G]=Pe)}ae>_[G]&&(ae=_[G]);let qe=Y>.15&&ae<Y?1-ae/Y:0,re=.3*qe+me;de<0&&de>-2.6&&M&&(ae+=.45*qe*Math.sin(-de*1.208)*u),x[Q]=K*(1+.22*qe)+f[Q]*.15*qe+Fn.x*re+l*ce,x[Q+1]=ae,x[Q+2]=ee*(1+.15*qe)+f[Q+2]*.15*qe+Fn.z*re+v*ce}return e.geometry.attributes.position.needsUpdate=!0,L<-d-2.7&&(a.slam===1||!M)&&(a.out=!0),L}function cs(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function cr(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let f=0,p=0;f<s;f++,p+=3){let _=n*(t?Math.max(.35,1+t*r[p]):1);r[p]=r[p]*(1-.1*_)+o[p]*.17*_,r[p+1]=r[p+1]*(1-.2*_)+o[p+1]*.15*_,r[p+2]=r[p+2]*(1-.07*_)+o[p+2]*.17*_}e.geometry.attributes.position.needsUpdate=!0}function fs(e){let t=new c.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),f=(V,Z,G)=>{let Q=new c.InstancedBufferAttribute(Z,G);return Q.setUsage(c.DynamicDrawUsage),t.setAttribute(V,Q),Q},p=f("ip",r,4),_=f("ic",o,4),x=f("ix",s,2);t.instanceCount=420;let b=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));b.frustumCulled=!1,b.renderOrder=5,e.add(b);let g=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),w=0,S=260,D=new c.InstancedMesh(new i.BoxGeometry(.07,.07,1),new c.MeshBasicMaterial({toneMapped:!1}),S);D.frustumCulled=!1,e.add(D);let u=Array.from({length:S},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),d=0,E=new c.Object3D,L=new i.Color,P=new i.Vector3;for(let V=0;V<S;V++)D.setColorAt(V,L.set(16777215));let R=new i.BoxGeometry(1,.07,.8,4,1,3),M=R.attributes.position;for(let V=0;V<M.count;V++){let Z=M.getX(V),G=M.getZ(V);M.setY(V,M.getY(V)+.16*Math.sin(Z*4+G*3)+.1*Math.cos(G*7))}let l=new c.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=V=>new c.MeshStandardMaterial({metalness:.3,roughness:.45,...V}),N=(V,Z,G,Q,K)=>{let Y=new c.InstancedMesh(V,Z,G);Y.frustumCulled=!1,Y.castShadow=!0,e.add(Y);for(let ee=0;ee<G;ee++)Y.setColorAt(ee,L.set(16777215));return{mesh:Y,rad:Q,bounce:K,i:0,a:Array.from({length:G},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new c.Euler,w:new i.Vector3,s:1}))}},I={wheel:N(l,v({color:2369582,roughness:.9}),60,.42,.62),plate:N(R,v({flatShading:!0}),130,.12,.35),glass:N(new c.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:N(new c.IcosahedronGeometry(.34,1),new c.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:N(new i.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3),coin:N(new c.CylinderGeometry(.62,.62,.16,16),v({color:16762394,emissive:9067008}),110,.1,.45)},O=V=>(Math.random()-.5)*2*V,q=new i.Matrix4().makeScale(0,0,0),H=!0,W={puff(V,Z,G,Q,K,Y,{to:ee=Y,add:de=0,a:We=.8,up:y=0}={}){let k=g[w++%420];k.p.copy(V),k.v.copy(Z),k.life=k.max=G,k.s=Q,k.g=K,k.c.set(Y),k.c2.set(ee),k.add=de,k.a=We,k.up=y,k.r=Math.random()*6},spark(V,Z,G,Q,K=16760906){for(let Y=0;Y<Z;Y++){let ee=u[d%S];ee.p.copy(V),ee.v.set(O(1),Math.random()*.9,O(1)).normalize().multiplyScalar(G*(.3+Math.random()*.8)).add(Q),ee.life=.35+Math.random()*.5,D.setColorAt(d%S,L.set(K)),d++}D.instanceColor.needsUpdate=!0},junk(V,Z,G,Q,K,Y=1,ee=2.4){let de=I[V],We=de.i++%de.a.length,y=de.a[We];y.p.copy(Z),y.v.set(G.x+O(Q),G.y+Math.random()*Q,G.z+O(Q)),y.w.set(O(14),O(10),O(14)),y.r.set(O(3),O(3),O(3)),y.life=ee,y.s=Y,K!=null&&(de.mesh.setColorAt(We,L.set(K)),de.mesh.instanceColor.needsUpdate=!0)},fire(V,Z,G=1){let Q=new i.Vector3;for(let K=0;K<9*G;K++)P.set(O(6),4+Math.random()*9,O(6)).addScaledVector(Z,.75),Q.set(O(2.6*G),Math.random()*2,O(2.6*G)).add(V),W.puff(Q,P,1+Math.random()*.9,1.6*G,4.5*G,5722187,{to:10130574,a:.32,up:3});for(let K=0;K<18*G;K++)P.set(O(1),Math.random()*1.1,O(1)).normalize(),Q.copy(P).multiplyScalar(Math.random()*1.7*G).add(V),P.multiplyScalar(5+Math.random()*12).add(Z),W.puff(Q,P,.4+Math.random()*.5,1.2*G,2.6*G,K%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(V,Z,G){let Q=!1;for(let Y=0;Y<420;Y++){let ee=g[Y];if(ee.life>0){Q=!0,ee.life-=V;let de=Math.max(0,ee.life/ee.max);ee.v.multiplyScalar(Math.exp(-1.8*V)),ee.v.y+=ee.up*V,ee.p.addScaledVector(ee.v,V),L.copy(ee.c2).lerp(ee.c,de),r[Y*4]=ee.p.x,r[Y*4+1]=ee.p.y,r[Y*4+2]=ee.p.z,r[Y*4+3]=ee.s+ee.g*(1-de),o[Y*4]=L.r,o[Y*4+1]=L.g,o[Y*4+2]=L.b,o[Y*4+3]=ee.a*Math.min(1,de*2),s[Y*2]=ee.r+(1-de),s[Y*2+1]=ee.add}else r[Y*4+3]=0}(Q||H)&&(p.needsUpdate=_.needsUpdate=x.needsUpdate=!0),H=Q;let K=!1;for(let Y=0;Y<S;Y++){let ee=u[Y];ee.life>0?(ee.on=!0,ee.life-=V,ee.v.y-=24*V,ee.p.addScaledVector(ee.v,V),E.position.copy(ee.p),E.lookAt(P.copy(ee.p).add(ee.v)),E.scale.set(1,1,Math.min(1.6,ee.v.length()*.035)),E.updateMatrix(),D.setMatrixAt(Y,E.matrix),K=!0):ee.on!==!1&&(ee.on=!1,D.setMatrixAt(Y,q),K=!0)}K&&(D.instanceMatrix.needsUpdate=!0);for(let Y in I){let ee=I[Y],de=!1;for(let We=0;We<ee.a.length;We++){let y=ee.a[We];if(y.life>0){y.on=de=!0,y.life-=V,y.v.y-=26*V,y.p.addScaledVector(y.v,V),y.r.x+=y.w.x*V,y.r.y+=y.w.y*V,y.r.z+=y.w.z*V;let k=Z.y(y.p.x,-y.p.z);k!=null&&y.p.y<k+ee.rad*y.s&&y.p.y>k-6&&(y.p.y=k+ee.rad*y.s,y.v.y<0&&(y.v.y*=-ee.bounce),y.v.x*=.86,y.v.z*=.86,y.w.multiplyScalar(.72),Math.abs(y.v.y)<1.2&&(y.v.y=0,y.r.x*=.7,y.r.z*=.7)),E.position.copy(y.p),E.rotation.copy(y.r),E.scale.setScalar(y.s*Math.min(1,y.life*2.5)*Math.max(0,Math.min(1,(y.p.distanceTo(G)-5)/7))),E.updateMatrix(),ee.mesh.setMatrixAt(We,E.matrix)}else y.on!==!1&&(y.on=!1,de=!0,ee.mesh.setMatrixAt(We,q))}de&&(ee.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let V of g)V.life=0;for(let V of u)V.life=0;for(let V in I)for(let Z of I[V].a)Z.life=0}};return W}var ui=90;function ds(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],a=[],r=[];t.forEach(([D,u])=>{for(let d=0;d<30;d++){let E=d/30*Math.PI*2,L=1+.13*Math.sin(E*3+1)+.1*Math.sin(E*5+2)+.08*Math.sin(E*8);a.push(Math.cos(E)*D*L,u,Math.sin(E)*D*L)}});for(let D=0;D<t.length-1;D++)for(let u=0;u<30;u++){let d=D*30+u,E=D*30+(u+1)%30;r.push(d,E,d+30,E,E+30,d+30)}let o=new i.BufferGeometry;o.setAttribute("position",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o.computeVertexNormals();let s=new c.InstancedMesh(o,new c.MeshStandardMaterial({roughness:.08,metalness:0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ui);s.frustumCulled=!1,s.receiveShadow=!0,e.add(s);let f=new c.Object3D,p=new i.Color,_=new c.Quaternion,x=new i.Vector3(0,1,0),b=new i.Matrix4().makeScale(0,0,0),g=Array.from({length:ui},()=>({on:!1,p:new i.Vector3,n:new i.Vector3,flow:new i.Vector3})),w=0,S=!0;for(let D=0;D<ui;D++)s.setMatrixAt(D,b),s.setColorAt(D,p.set(16777215));return{mesh:s,add(D,u,d,E,L,P,R,M=1,l=!1){let v=w++%ui,N=g[v];N.on=!0,N.quick=l,N.t=l?9:0,N.p.set(D,u,d),N.n.set(E.x,E.y,E.z),N.flow.set(0,L,-1).normalize(),N.size=R,N.long=M,N.yaw=l?0:Math.random()*6.28,N.h=.7+Math.random()*.6,s.setColorAt(v,p.set(P)),s.instanceColor.needsUpdate=!0,l&&this.put(v,N)},put(D,u){let d=1-Math.exp(-7*u.t),E=Math.min(1,u.t/2.5),L=u.size*(.15+.7*d+.15*E);f.position.copy(u.p).addScaledVector(u.flow,u.quick?0:u.size*E*.5).addScaledVector(u.n,.05),f.quaternion.setFromUnitVectors(x,u.n).multiply(_.setFromAxisAngle(x,u.yaw)),f.scale.set(L,u.quick?.6:1+u.h*(1-E)*d,L*u.long),f.updateMatrix(),s.setMatrixAt(D,f.matrix),S=!0},update(D){for(let u=0;u<ui;u++){let d=g[u];d.on&&d.t<2.5&&(d.t+=D,this.put(u,d))}S&&(s.instanceMatrix.needsUpdate=!0,S=!1)},clear(){for(let D=0;D<ui;D++)g[D].on=!1,s.setMatrixAt(D,b);S=!0,w=0}}}var Me=e=>document.getElementById(e),Mt=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),Jt=(e,n,t)=>Math.max(n,Math.min(t,e)),Qe=e=>(Math.random()-.5)*2*e,pn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),Ut=new qi({canvas:Me("view"),antialias:!0,powerPreference:"high-performance"});Ut.shadowMap.enabled=!0;Ut.shadowMap.type=i.PCFShadowMap;Ut.toneMapping=i.NoToneMapping;var Dt=new c.Scene,pt=new i.PerspectiveCamera(60,1,.5,3200),Rs=new i.Mesh(new c.SphereGeometry(2900,32,20),na);Dt.add(Rs);Dt.fog=new c.Fog(16777215,200,1500);var da=new c.HemisphereLight(16777215,16777215,1.5),un=new c.DirectionalLight(16777215,3);un.castShadow=!0;un.shadow.mapSize.set(1024,1024);Object.assign(un.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});un.shadow.bias=-8e-4;un.shadow.normalBias=.06;Dt.add(da,un,un.target);var xr=new c.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),bs=new c.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});xr.userData.keep=bs.userData.keep=!0;var he={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0,music:1},yt="load",Fi=!1,Sn=1,fr=null,ke,lt,C,$t,ze,Ln,Ui=0,As=0,us=0,mr=0,Pn=[],On=new Set,Xn=[],ti=0,Rt=0,ua={x:0,v:0},va={x:0,v:0},Ea={x:0,v:0},ws=0,rn=0,dr=60,pa=0,Wn=0,ps=0,ha=0,Oi=Mt(),it=Mt(),Pi=Mt(0,-.2,-1),vn=Mt(),ei=Mt(),dn=Mt(0,1,0),Oe=Mt(),Ge=Mt(),Hn=Mt(),_t=Mt(1,0,0),hs=Mt(0,0,-1),gi=Mt(0,1,0),hi=new c.Quaternion,ms=new i.Matrix4,En=new c.Object3D,lp=Go(Me("view"),()=>{Ie.unlock(),yt==="ready"&&!Tn&&Ls()}),qn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function cn(e,n){let t=Me("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function Vt(e,n){if(!n&&rn-ps<.9)return;ps=rn;let t=Me("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function xn(e){let n=e*(1+C.R*.25);va.v=Math.min(42,Math.max(n,va.v+n*.35)),Ea.v=Math.min(3,Math.max(Ea.v,e*.24))}function gr(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function cp(e){let n=na.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Oe.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.space?2:e.night?1:0,Dt.fog.color.set(e.haze),Dt.fog.near=e.near*2.4,Dt.fog.far=e.far*1.6,da.color.set(e.hemi),da.groundColor.set(e.bounce),da.intensity=e.lit?.[0]??(e.night?1.5:1.25),un.color.set(e.sun),un.intensity=e.lit?.[1]??(e.night?2.1:3.1);let t=new ii(Ut),a=new c.Scene,r=new i.Mesh(new c.SphereGeometry(50,32,20),na);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),fr?.dispose(),fr=t.fromScene(a,.03),Dt.environment=fr.texture,Dt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function Mr(e){Sn=e,lt&&(Dt.remove(lt.group),ia(lt.group)),ke=(0,Ss.makeTrack)((0,Gn.level)(e)),lt=is(ke),Dt.add(lt.group),cp(lt.K),_r(),fp()}function fp(){let e=[...Pn,...lt.walls,...lt.signs];for(let a of lt.hazards)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Ln.add(C.x,C.y,-C.d-12,{x:0,y:1,z:0},0,16777215,1),Ln.update(.1);for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Pn.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});Ut.render(Dt,pt);for(let a of t)di(a,Ni(a.userData.c)),a.castShadow=!0;Ut.render(Dt,pt);for(let a of t)yi(a),a.material=a.userData.c.gold?Tr:xr;for(let a of e)a.frustumCulled=!0;Ln.clear(),Ar(0)}function ys(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(gi,Oe.set(n.n.x,n.n.y,n.n.z)).multiply(hi.setFromAxisAngle(gi,n.yaw))}var Mn=null,dp=on([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),up=new c.MeshLambertMaterial({vertexColors:!0}),pp=new i.Matrix4().makeScale(0,0,0);function hp(){Mn=new c.InstancedMesh(dp,up,C.cars.length),Mn.frustumCulled=!1;for(let e of C.cars)En.position.set(e.x,e.y,-e.d),En.quaternion.setFromUnitVectors(gi,Oe.set(e.n.x,e.n.y,e.n.z)).multiply(hi.setFromAxisAngle(gi,e.yaw)),En.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),En.updateMatrix(),Mn.setMatrixAt(e.i,En.matrix),Mn.setColorAt(e.i,mp.set(e.color)),e.far=!0;En.quaternion.identity(),Dt.add(Mn)}var mp=new i.Color;function gp(){Mn&&(Dt.remove(Mn),Mn.dispose(),Mn=null);for(let e of Pn)Dt.remove(e),yi(e);Pn=[],On.clear(),Xn.length=0}function Sr(){$t&&(Dt.remove($t),ia($t)),$t=rr(he.roll),Dt.add($t)}function _r(){gp(),ze.clear(),Ln.clear(),Ui=mr=0,$t.userData.clear(),C=new zt.Sim(ke,{...he.up},void 0),he.heavy&&(C.tons+=Bi),yt="ready",ti=0,ws=0,Rt=0,pa=Wn=0;for(let n of[ua,va,Ea])n.x=n.v=0;for(let n of C.cars){let t=new i.Mesh(os(n.kind,n.color),n.gold?Tr:xr);t.castShadow=!0,t.userData.c=n,ys(t,n),t.visible=!1,Dt.add(t),Pn.push(t)}hp();for(let n of lt.signs)lt.group.remove(n),n.material.map.dispose(),n.material.dispose();lt.signs.length=0;for(let n of C.walls)n.sign=lt.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d);for(let n of C.hazards)n.need&&(n.sign=lt.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of lt.hazards)n.visible=!0;for(let n of C.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=lt.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of lt.walls)n.visible=!0;for(let n of lt.nums)n.color.set(16777215);lt.boss.visible=!0,Oi.set(C.x,C.y,-C.d),it.copy(Oi),Pi.set(0,-.16,-1),ha=C.tons,wp(),Me("cheer").classList.remove("go"),Me("home").hidden=!1,Me("lv").hidden=Me("coins").hidden=Me("tons").hidden=!1,Me("tons").className=Di?"home logo":"home",Me("logo").hidden=!Di,Me("party").textContent="",Me("tb").innerHTML=bi(0,C.total),ma=0,qn(Me("lv"),"Level "+Sn),Hi(),Ta(),Hs(),xa();let e=It.UPS.find(n=>n.lv&&n.lv<=he.lv&&!he.up[n.id]);cn(e?`New upgrade: ${e.name}!`:Di&&ke.L.name||ke.L.tip,e?e.say+". The first one is free":Di&&ke.L.name?ke.L.tip:ke.L.parts?ke.L.parts[0].toUpperCase()+ke.L.parts.slice(1):he.up.brake?"Drag to steer, pull down to slow":matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),br(0,!0)}var Tr=new c.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),Cs=new c.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),Ni=e=>e.gold?Cs:bs;Tr.userData.keep=Cs.userData.keep=!0;var Di=!0,ma=0,vr=-9,Hi=()=>{delete Me("purse").dataset.to,qn(Me("purse"),pn(he.coins))},xa=()=>{Me("rolls").querySelector(".new").hidden=!It.ROLLS.some(e=>!he.own.includes(e.id)&&he.coins>=e.price)};function Ls(){Di=!1,Me("logo").hidden=!0,he.heavy&&(he.heavy=0,Bn()),yt="run",Me("home").hidden=!0,Me("tons").className="",cn(""),Ie.tap(),C.v=17}var ln=e=>Hn.set(C.vx*.5,0,-C.v*e),ba=Mt(),Aa=Mt(),Kt=Mt(0,1,0),_p={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},vp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},Ma=e=>_p[e.kind]??0;function mi(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=ba,f=Aa,p=Jt((e.x-C.x)/C.W,-1,1);Kt.set(e.n.x,e.n.y,e.n.z);let _=Math.random(),x=(b,g,w,S)=>{for(let D=0;D<g;D++){_=(_+.382)%1;let u=_<.5+p*.35?1:-1;f.set(e.x,e.y,-e.d).addScaledVector(_t,u*C.W*(.85+Math.random()*.2)-p*C.W).addScaledVector(Kt,.3+Math.random()*e.K.h*.6),s.copy(_t).multiplyScalar(u*(5+Math.random()*9)*o).addScaledVector(Kt,(2.5+Math.random()*5.5)*o),s.z-=C.v*(.55+Math.random()*.3),s.x+=C.vx*.5,ze.junk(b,f,s,1.5,b==="plate"&&D%4===3?2830392:w,S*(.6+Math.random()*.8))}};x("plate",n,e.color,r),x("glass",t,null,1+r*.5),x("brick",a,9068344,.8+r*.4)}function gs(e,n=1){let t=Pn[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=ba,s=Aa;ss(t);for(let f of a){s.fromArray(f).applyQuaternion(t.quaternion).add(t.position);let p=Math.sign(Ge.copy(s).sub(it).dot(_t))||1;o.copy(_t).multiplyScalar(p*(6+Math.random()*7)*n).addScaledVector(Kt.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=C.v*(.6+Math.random()*.25),ze.junk("wheel",s,o,1.5,null,r/.42)}}var Sa=e=>lt.K.snow?16777215:lt.K.dust??e;function _s(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;ze.puff(Oe.set(e.x,e.y,-e.d).addScaledVector(_t,r*Math.min(C.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(Kt.set(e.n.x,e.n.y,e.n.z),.3),Ge.copy(_t).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(Kt,.8+Math.random()).add(Hn.set(0,0,-C.v*.35)),.5,.9*t,2.6*t,Sa(12891030),{a:.3})}}function ga(e,n,t){for(let a of[-1,1])ze.spark(Oe.set(e.x,e.y,-e.d).addScaledVector(_t,a*Math.min(C.W,e.ex)).addScaledVector(Kt.set(e.n.x,e.n.y,e.n.z),.35),n,6,Ge.copy(_t).multiplyScalar(a*11).addScaledVector(Kt,4).add(Hn.set(0,0,-C.v*.6)),t)}var Ps=(e,n)=>{for(let t=0;t<n;t++)$t.userData.stick(t%5===4?2830392:e.color,(e.x-C.x)/C.W+Qe(Math.min(.75,e.ex/C.W*.8)),C.spin+Math.PI+Qe(.35),.8+e.K.w*.03)},Ep=e=>{let n=2*Math.min(e.ex,C.W);return(!e.ramp||!e.K.need||C.tons>=e.K.need)&&C.W+e.ex-Math.abs(e.x-C.x)>.3*n&&C.y-C.R<e.y+e.K.h*.85};function xp(e,n){if(e.K.goo)return;let t=Pn[e.i].userData,a=Ma(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(mi(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),Ps(e,2),ga(e,3),a>.5&&(xn(4*a*r),_s(e,2,1+a*.6))):mi(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,_s(e,a?6+a*6:2,1+a*.9),a>.5&&(xn(11*a*r),Ie.slam(a)))}var Ds=e=>e.K.goo===1?e.color:e.K.goo;function Mp(e,n=1){let t=Ds(e),a=ba,r=Aa;Kt.set(e.n.x,e.n.y,e.n.z);for(let s=0;s<15*n;s++){let f=s%2?1:-1,p=s%5===4;r.set(e.x,e.y,-e.d).addScaledVector(_t,f*e.ex*(.4+Math.random()*.8)).addScaledVector(Kt,.4+Math.random()*1.4),a.copy(_t).multiplyScalar(f*(p?2+Math.random()*3:6+Math.random()*11)).addScaledVector(Kt,p?11+Math.random()*6:3+Math.random()*6),a.z-=C.v*(.45+Math.random()*.4),ze.junk("blob",r,a,1.5,t,.6+Math.random()**2*1.7)}for(let s=0;s<5;s++)ze.puff(r.set(e.x+Qe(e.ex),e.y+.8,-e.d),a.copy(_t).multiplyScalar(Qe(9)).addScaledVector(Kt,2+Math.random()*3).add(Hn.set(0,0,-C.v*.5)),.4,1,3,t,{a:.4});let o=ke.slope(e.d);Ln.add(e.x,e.y,-e.d,e.n,o,t,3.1+Math.random()*.9,1.15);for(let s=0;s<3;s++){let f=e.x+Qe(5.5),p=e.d+1+Qe(4),_=ke.y(f,p);_!=null&&Ln.add(f,_,-p,e.n,o,t,.5+Math.random()*.8)}As=t,Ui=1.1}function vs(e,n=1){if(e.K.crisp?Ie.crisp():Ie.splat(),!Gn.SWEETS.includes(e.kind)){Mp(e,n),n===1&&(Es(e,6),mi(e,{plate:e.K.crisp||e.kind==="melon"?4:2}));return}let t=ba,a=Aa;Kt.set(e.n.x,e.n.y,e.n.z);for(let r=0;r<22*n;r++){let o=r%2?1:-1;a.set(e.x,e.y,-e.d).addScaledVector(_t,o*e.ex*(.3+Math.random()*.8)).addScaledVector(Kt,.4+Math.random()*1.8),t.copy(_t).multiplyScalar(o*(4+Math.random()*11)).addScaledVector(Kt,4+Math.random()*9),t.z-=C.v*(.45+Math.random()*.4),ze.junk(r%3?"brick":"glass",a,t,1.5,r%4===3?16777215:e.color,.45+Math.random()*.8)}for(let r=0;r<6;r++)ze.puff(a.set(e.x+Qe(e.ex),e.y+.8,-e.d),t.copy(_t).multiplyScalar(Qe(9)).addScaledVector(Kt,2+Math.random()*3).add(Hn.set(0,0,-C.v*.5)),.45,1,3,r%2?16777215:e.color,{a:.45});n===1&&Es(e,3)}var Es=(e,n)=>{for(let t=0;t<n;t++)$t.userData.stick(Ds(e),Jt((e.x-C.x)/C.W+Qe(.32),-.95,.95),C.spin+Math.PI+Qe(.9),1.1+Math.random()*.9)};function Sp(e){if(Ui<=0||(Ui-=e,!C.ground||C.phase!=="run"||(us+=C.v*e)<1.5))return;us=0;let n=Jt(Ui/1.1,0,1),t=C.d-.6,a=it.x+Qe(C.W*.12),r=ke.y(a,t);if(r==null)return;let o=C.W*(.25+.65*n);Ln.add(a,r,-t,C.n,ke.slope(t),As,o,(2.3+Math.random()*.8)/o,!0)}function ur(e,n,t,a,r,o,s="brick"){let f=ln(o?.65:.4).clone();for(let p=0;p<40;p++)Oe.set(e+Qe(a),n+Qe(a),t+Qe(a)),Ge.copy(f),Ge.x+=Math.sign(Oe.x-C.x||1)*(5+Math.random()*9),Ge.y+=2+Math.random()*6,ze.junk(s,Oe,Ge,5,r[p%r.length],.7+Math.random()*1.1)}var Ci={};function Tp(e){let n=Math.max(0,C.t-zt.STEP+(yt==="ready"?zt.STEP:ti));for(let t of C.hazards){let a=lt.hazards[t.i],r=t.d-C.d,o=Math.abs(r)<t.reach;if(t.need){if(a.visible=!t.state&&r>-45,!a.visible){t.sign.visible=!1;continue}let s=(0,zt.swing)(t,n);C.place(Object.assign(Ci,t),n),t.type==="ball"?a.userData.swing.rotation.z=Math.asin(s/t.L):(a.children[0].position.set(Ci.x,Ci.y,-t.d),a.children[0].rotation.z=-s/t.r),t.sign.position.set(Ci.x,Ci.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let s=a.userData.magnet,f=o&&yt==="run"?1:0;s.rotation.z=Math.sin(rn*38)*.05*f,f&&e&&Math.random()<.7&&(Oe.copy(it).addScaledVector(_t,t.side*C.W),Ge.copy(s.position).sub(Oe),ze.spark(Oe,2,5,Hn.copy(Ge).multiplyScalar(1.6).add(ln(.9)),10473727))}}for(let t of C.walls)if(t.amp&&!t.state){let a=ke.cx(t.d)+(0,zt.swing)(t,n);lt.walls[t.i].position.x=a,t.sign.position.x=a}}function Is(e){let n=e.c,t=n&&Pn[n.i];if(e.type==="boost")Ie.boost(e.f),Vt(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),Rt=.2+e.f*.4;else if(e.type==="coin")Ie.coin(e.n),ze.spark(Oe.set(e.o.x,e.o.y,-e.o.d),4,7,ln(.8),16767050);else if(e.type==="pad")Ie.pad(),Rt=Math.max(Rt,.35),ze.spark(Oe.copy(it).addScaledVector(dn,-C.R+.2),16,14,ln(.7),7323903);else if(e.type==="strip")Ie.pad();else if(e.type==="slick")Ie.slip(),Vt(C.grip>.4?"Grip holds!":lt.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Ie.magnet(),Vt("Magnet!",!0),Rt=Math.max(Rt,.3);else if(e.type==="slam"){Ie.blast(e.n),Rt=Math.max(Rt,.7);for(let a=0;a<26;a++){let r=a/26*6.283,o=it.x+Math.cos(r)*C.W,s=it.z+Math.sin(r)*C.R;Ge.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-C.v*.55),ze.puff(Oe.set(o,C.y-C.R+.5,s),Ge,.55,1.3,3.4,a%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&Vt(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let a=e.h;if(e.ok){if(a.type==="ball")ur(a.x,a.y,-a.d,a.r,[3817289,16726815,2303533,5857388],!0,"plate"),Ie.wall(),Ie.clang();else{ur(a.x,a.y,-a.d,a.r,lt.K.snow?[16777215,15135999,13625079]:{beach:[16726862,16777215,2068479,16761370],orange:[16747028,16757575,16773328],marble:[1616127,16777215,16732058,737198],asteroid:[9077928,6972552,11183300]}[lt.K.balls]??[9209208,7301213,10985360],!0),Ie.rock();for(let r=0;r<10;r++)ze.puff(Oe.set(a.x+Qe(2),a.y+Qe(1.5),-a.d),Ge.set(Qe(7),3,-C.v*.5),.7,1.8,4.5,Sa(12891030),{a:.6})}xn(9),Rt=Math.max(Rt,.6),Vt(a.type==="ball"?"Wrecked it!":"Smash!",!0)}else Ie.bonk(),Rt=1,Vt("Too heavy!",!0),ze.spark(Oe.copy(it).lerp(Ge.set(a.x,a.y,-a.d),.5),30,20,ln(.4))}else if(e.type==="crush"&&n.K.goo)di(t,Ni(n)),t.visible=!0,On.add(t),vs(n),xn(4.5),Vt(n.kind==="loo"?"Eww!":n.K.crisp?"Crunch!":"Splat!"),e.combo%10===0&&Vt(e.combo+" in a row!",!0);else if(e.type==="crush"){di(t,Ni(n)),t.visible=!0,On.add(t);let a=Ma(n),r=n.ramp&&e.combo%10===0;if(Ie.crush(n.K.w,e.combo,a),xn(n.ramp?3.2+n.K.w*.2+a*10:2),gs(n,1+a*.3),ga(n,3+Math.round(a*9)),Ps(n,3+Math.round(a*6)),mi(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold)Vt("Gold! +25",!0),ga(n,14,16767050),xn(7);else if(a>.5&&n.ramp){let o=n.prize&&C.cars.filter(s=>s.prize&&(s.state===1||s.state===2)).length;Vt(o?o+(o>1?" buses!":" bus!"):vp[n.kind]??"Boom!",!0)}else r&&(Vt(e.combo+" in a row!",!0),xn(7),ga(n,12,16767050),mi(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&vs(n,.6),di(t,Ni(n)),On.delete(t),t.visible=!0,cr(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(C.x-n.x)*.5),Xn.push({m:t,c:n,v:Mt(n.fl.x,n.fl.y,-n.fl.d),w:Mt(Qe(5)-3,Qe(3),-n.fl.x*.4+Qe(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ie.bonk(),Rt=1,Vt("Too heavy!",!0),ze.spark(Oe.copy(it),30,20,ln(.4))):(e.why==="clip"&&(Ie.clip(),Rt=Math.max(Rt,.35),ze.spark(t.position,14,16,ln(.6))),gs(n),mi(n,{plate:2,glass:4}));else if(e.type==="boom")Ie.bang(),Rt=1.3,Oe.set(e.x,e.y,-e.d),ze.fire(Oe,ln(.55).clone(),1.8),ze.spark(Oe,40,28,ln(.5)),Vt("Boom!",!0);else if(e.type==="wall"){let a=e.w;if(lt.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?Ie.wall():Ie.bonk(),Rt=e.ok?.8:1.1,a.steel){e.ok&&Ie.clang(),ur(a.x,a.y+a.h/2,-a.d,a.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),ze.spark(Oe.copy(it),26,20,ln(.6)),Vt(e.ok?"Smash!":"Too heavy!",!0);return}let r=ln(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)Oe.set(a.x+Qe(a.hw),a.y+Math.random()*a.h,-a.d),Ge.copy(r),e.ok&&(Ge.x+=(Oe.x<C.x?-1:1)*(6+Math.random()*8)),ze.junk("brick",Oe,Ge,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)ze.puff(Oe.set(a.x+Qe(a.hw),a.y+Math.random()*3,-a.d),Ge.set(Qe(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Vt(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ie.land(e.hit),e.step&&(xn(5+e.hit*.45),vr=rn),Rt=Math.max(Rt,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;ze.puff(Oe.set(it.x+Math.cos(r)*C.W,C.y-C.R+.4,it.z+Math.sin(r)*C.R),Ge.set(Math.cos(r)*9,1.5,Math.sin(r)*9-C.v*.4),.7,1.4,4,14274496,{a:.5})}ze.spark(Oe.set(it.x,C.y-C.R+.2,it.z),18,16,ln(.6))}else if(e.type==="launch")cn("");else if(e.type==="row")lt.nums[e.r-1].color.set(16761370),Ie.row(e.r),Vt("x"+e.mult,!0),Rt=Math.max(Rt,.4);else if(e.type==="stop")Ie.row(e.r),Vt("x"+e.mult+"!",!0);else if(e.type==="tease"){Ie.tease();let a=C.edge;for(let r=0;r<2;r++)a=$t.userData.reach(C.spin+(ke.boss-C.miss-a-C.d)/C.R,C.R);C.reach=a}else e.type==="short"?(Ie.short(),Vt((0,zt.inches)(e.m)+" short!",!0)):e.type==="jackpot"?Rp():e.type==="over"&&Ie.win(e.r.stars)}function Rp(){lt.boss.visible=!1;let e=ke.endX,n=ke.deckY,t=-ke.boss-7,a=16761370;for(let r=0;r<230;r++){let o=r*2.4,s=Math.random(),f=Math.cos(o),p=Math.sin(o),_=r<110;Oe.set(e+f*(_?5*s:7),n+1+Math.random()*13,t+p*(_?5*s:7)),Ge.set(f*(6+s*15),7+Math.random()*15,p*9-C.v*.5),_?ze.junk("coin",Oe,Ge,4,null,.8+s*.7,7):ze.junk("plate",Oe,Ge,4,r%5?a:16730911,1.2+s*1.9,5)}for(let r=0;r<40;r++)Ge.set(Qe(16),4+Math.random()*10,Qe(10)-C.v*.4),ze.puff(Oe.set(e+Qe(5),n+Math.random()*12,t+Qe(5)),Ge,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)ze.spark(Oe.set(e,n+3+r*3,t),40,34,ln(.4),16767050);for(let r=0;r<12;r++)Ln.add(e+Qe(r&&10),n,t+Qe(r&&9),gi,0,a,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)$t.userData.stick(a,Qe(.95),C.spin+Qe(3.1),1.5);Ie.jackpot(),xn(16),Rt=1.4,Vt("Jackpot! x5",!0)}function bp(){yt="end";let e=C.result,n=he.stars[Sn]??0,t=he.coins;he.coins+=e.paid,e.stars>n&&(he.stars[Sn]=e.stars),e.stars&&Sn>=he.lv&&(he.lv=Sn+1),e.paid>he.best&&(he.best=e.paid,tn.score(e.paid)),Bn(),cn("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;Rr(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${bi(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*(0,zt.perfect)(ke.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${an.speed}${Math.round((C.endV||C.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${(0,zt.inches)(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${pn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Fs()?`<button class="btn ad" data-a="double">${an.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&er(e.jackpot?110:e.stars*18),tr(Me("won"),e.paid,pn),e.paid&&Us(t,he.coins)}function Us(e,n){tr(Me("purse"),n,pn,e,1300),Vo(document.querySelector(".pay .coin"),t=>{nr(Me("coins")),t%2===0&&Ie.coin(t/2)})}var Bn=()=>{he.t=Date.now(),tn.save(he)},Bi=20,Ns=0,_a=!1,Er=!1,pr=!1,Fs=()=>tn.hasAds()&&performance.now()>=Ns;async function Os(e,n,t){if(_a)return;_a=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await tn.rewardAd(e)}catch{Ns=performance.now()+9e4}_a=!1,r?(Er=!0,t(),Bn(),Ie.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function xs(e){if(pr)return;pr=!0;let n=Er||_a||!tn.hasAds()||Sn===1&&he.lv<=2;Er=!1,Me("fade").classList.add("on"),n||await Promise.race([tn.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!Fi&&++a>15&&(clearInterval(r),t())},100)})]),pr=!1,Gs(e)}function Hs(){let e=Me("heavy");e.hidden=!(he.lv>1&&(he.heavy||Fs())),e.disabled=!!he.heavy,e.innerHTML=he.heavy?`<span>+${Bi} tons<br>this run</span>`:`${an.film}<span>Watch ad:<br>+${Bi} tons</span>`}Me("heavy").onclick=()=>{Ie.unlock(),Ie.tap(),Os("heavy-start",Me("heavy"),()=>{he.heavy=1,yt==="ready"&&(C.tons+=Bi,ze.spark(it,30,14,Mt(0,5,0)),Rt=.5,Hs())})};function Ap(e){let n=C.result;Os("double-coins",e,()=>{let t=he.coins;he.coins+=n.paid,Us(t,he.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${pn(n.paid)} coins added</span>`)})}var Tn="";function Rr(e,n,t="result"){let a=Me("sheet");Tn=t,Me("party").textContent="",Me("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,Me("home").hidden=!0,Me("tons").hidden=!0,cn(""),a.style.animation="none",a.offsetWidth,a.style.animation="",Me("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function wp(){Me("sheet").hidden=!0,Tn=""}function Ta(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${pn(n)}</span>`:'<span class="cost free">Free!</span>';Me("ups").classList.toggle("six",he.lv>1),Me("ups").innerHTML=It.UPS.filter(n=>!n.lv||he.lv>1).map(n=>{let t=he.up[n.id],a=(0,It.price)(n.id,t),r=he.coins>=a;return n.lv>he.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${an.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${a===1/0?" disabled":""}>${an[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${a===1/0?" disabled":""}>${an[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`}).join("")+(he.lv>1&&!he.up.brake?`<button data-brake class="wide ${he.coins>=It.BRAKE?"can":""}">${he.coins>=It.BRAKE?an.brake:an.lock}<b>Brakes</b><small>Pull down to slow</small>${e(It.BRAKE)}</button>`:"")}Me("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Ie.unlock(),n.dataset.lock){let s=It.UPS.find(f=>f.id===n.dataset.lock);Ie.no(),cn(`${s.name} unlocks at level ${s.lv}`,s.say);return}if("brake"in n.dataset){if(he.coins<It.BRAKE){Ie.no(),cn(`${pn(It.BRAKE-he.coins)} more coins needed`,"Brakes let you pull down to slow the roll");return}he.coins-=It.BRAKE,he.up.brake=1,C.up={...he.up},Ie.buy(),Bn(),cn("Brakes unlocked!","Pull down, or hold the down arrow, to slow the roll");for(let s of[-1,1])ze.spark(Oe.copy(it).addScaledVector(_t,s*C.W),22,10,Mt(s*5,3,4));xn(5),Hi(),xa(),Ta();return}let t=n.dataset.up,a=(0,It.price)(t,he.up[t]);if(he.coins<a){Ie.no(),cn(`${pn(a-he.coins)} more coins needed`,"Crush more cars to earn them");return}he.coins-=a,he.up[t]++,Ie.buy(),Bn();let r=Me("hint").innerHTML;C=Object.assign(C,{up:{...he.up}});let o=new zt.Sim(ke,{...he.up});C.tons=o.tons+(he.heavy?Bi:0),C.vmax=o.vmax,C.wide=o.wide,C.grip=o.grip;{let s=It.UPS.find(f=>f.id===t);s.lv&&cn(`${s.name}: ${s.is(he.up[t])}`,s.say)}if(t==="weight")ze.spark(it,24,12,Mt(0,4,0)),Rt=.3;else if(t==="wide")for(let s of[-1,1])ze.spark(Oe.copy(it).addScaledVector(_t,s*C.R*C.wide),22,10,Ge.copy(_t).multiplyScalar(s*9),8382975);else t==="slam"?Is({type:"slam",n:0,r:C.W+(0,It.SLAM)(he.up.slam)}):t==="grip"&&ze.spark(Oe.copy(it).setY(C.y-C.R+.3),30,9,Mt(0,3,4),16757575);xn(5),Hi(),xa(),Ta(),Me("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var hr={};function yp(e){if(hr[e])return hr[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new c.Scene,r=rr(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new c.DirectionalLight(16777215,3.2),f=Ut.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new c.HemisphereLight(16777215,12110056,2)),a.environment=Dt.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),Ut.setViewport(0,0,220/f,190/f),Ut.setScissor(0,0,220/f,190/f),Ut.setScissorTest(!0),Ut.render(a,o),t.drawImage(Ut.domElement,0,Ut.domElement.height-190,220,190,0,0,220,190),Ut.setScissorTest(!1),Ut.setViewport(0,0,innerWidth,innerHeight),ia(r),hr[e]=n}function Bs(){let e=It.ROLLS.every(n=>he.own.includes(n.id));Rr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${It.ROLLS.map(n=>{let t=he.own.includes(n.id);return`<button data-roll="${n.id}" class="${he.roll===n.id?"on":t?"own":he.coins>=n.price?"can":""}"><span></span>${n.name}<b>${he.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${pn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Me("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(yp(n.dataset.roll))}function Cp(){let e=Math.max(1,he.lv-199),n=Object.values(he.stars).reduce((t,a)=>t+a,0);Rr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:he.lv-e+1},(t,a)=>he.lv-a).map(t=>{let a=he.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Sn?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function Gs(e){let n=Me("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function Vs(e,n){Ie.unlock(),Ie.tap(),e==="double"?Ap(n):e==="again"?xs(_r):e==="close"?(Tn==="rolls"&&Sr(),_r()):e==="next"&&xs(()=>Mr(Sn+1))}Me("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return Vs(n.dataset.a,n);if(n.dataset.lv){Ie.tap(),Gs(()=>Mr(+n.dataset.lv));return}let t=It.ROLLS.find(r=>r.id===n.dataset.roll);if(!t)return;if(he.own.includes(t.id))Ie.tap();else{if(he.coins<t.price){Ie.no(),n.querySelector("b").textContent=`${pn(t.price-he.coins)} to go`;return}he.coins-=t.price,he.own.push(t.id),Ie.buy()}he.roll=t.id,Bn(),Sr(),Hi();let a=Me("in").scrollTop;Bs(),Me("sheet").style.animation="none",Me("in").scrollTop=a});var ks=()=>{Me("tune").innerHTML=an[he.music?"music":"noMusic"],Me("tune").setAttribute("aria-pressed",!!he.music)};Me("tune").onclick=()=>{Ie.unlock(),Ie.tap(),he.music=he.music?0:1,Bn(),ks()};Me("rolls").onclick=()=>{Ie.unlock(),Ie.tap(),cn(""),Bs()};Me("levels").onclick=()=>{Ie.unlock(),Ie.tap(),cn(""),Cp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Tn&&Tn!=="result"&&Vs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;yt==="ready"&&!Tn?(Ie.unlock(),Ls()):Me("sheet").querySelector(".main")?.click()}});var la=0,Li=0,ca=0;function br(e,n){rn+=e,lt.tick?.(rn);let t=pt.aspect>1,a=C.R,r=C.phase==="fly",o=C.phase==="deck"||C.phase==="over",s=Tn==="rolls";Oe.set(C.d<=ke.len?(ke.mid(C.d+16)-ke.mid(C.d))/16:0,C.d<=ke.len?(ke.line(Math.min(ke.len,C.d+90))-ke.line(C.d))/Math.min(90,Math.max(1,ke.len-C.d))*.9:-.08,-1).normalize(),r&&(Oe.y=Jt(C.vy/C.v,-.35,.1)),Pi.lerp(Oe.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize(),ca+=((ke.stepped(C.d+60)||ke.stepped(C.d)?1:0)-ca)*(n?1:1-Math.exp(-1.5*e));let f=ca*.7*(ke.line(Math.min(ke.len,C.d))+a-it.y)*(C.d<=ke.len?1:0),p=o&&C.left!=null?Jt((125-C.left)/95,0,1):0;Wn+=((C.burst?.3:C.tease?1:p*.2)-Wn)*(1-Math.exp(-3.2*e)),pa+=((C.burst?1:C.tease?1.57:p?.2+p*(t?.7:.5):C.phase==="over"?.7:r?.42:o?.2:0)-pa)*(1-Math.exp(-(C.tease?3.6:p?2.4:1.6)*e));let _=pa+(yt==="ready"?Math.sin(rn*.4)*.2+(s?.95:0):0);Li=n?0:Li+((C.tease&&!C.burst?zs(1-C.left/9):0)-Li)*(1-Math.exp(-4*e));let x=((t?8.5:11)+a*(t?3.8:4.6))*(1+Wn*(t?.15:.4)),b=((t?3.6:5)+a*(t?1.7:2.1))*(1-Wn*.72);Ge.copy(Pi).multiplyScalar(-x*(s?t?.95:1.15:1)).applyAxisAngle(gi,_),Ge.y+=b*(1+.3*ca),Ge.add(it),Ge.y+=f,Ge.z-=Wn*(C.edge+(C.miss??1)),n?vn.copy(Ge):(vn.x+=(Ge.x-vn.x)*(1-Math.exp(-9*e)),vn.y+=(Ge.y-vn.y)*(1-Math.exp(-14*e)),vn.z=Ge.z);let g=ke.y(vn.x,-vn.z);if(g!=null&&vn.y<g+1.6&&(vn.y=g+1.6),ei.copy(it),ei.y+=f,ei.addScaledVector(Pi,s?0:t?16-p*7:18-p*12),Wn>.001&&ei.lerp(Oe.set(it.x,it.y+(t?1:-1.5)*(1-Li),it.z-C.edge-(C.miss??1)/2),Wn),ei.y+=s?t?-a*1.1:-a*2.7:t?.4:0,yt==="ready"&&!s&&(ei.y-=t?innerHeight<520?3:1.2:1),pt.position.copy(vn),pt.lookAt(ei),Rt>.01){Rt*=Math.exp(-6*e);let u=Math.min(1,Rt)*.4;pt.position.x+=u*Math.sin(rn*47+1),pt.position.y+=u*Math.sin(rn*58)}pt.position.y-=gr(va,0,24,.42,e),pt.rotateZ(Jt(-C.steer*.035-(C.phase==="run"?C.n.x*.12:0),-.12,.12));let w=54+Jt(C.v-20,0,45)*.4+(C.boost&&C.v>45?9:0);dr+=(w-dr)*(n?1:1-Math.exp(-3*e));let S=Math.tan(dr*Math.PI/360);pt.fov=2*Math.atan(pt.aspect<1?Math.min(S*1.3,S/pt.aspect*.8):pt.aspect>2.2?S*.86:S),pt.fov=2*Math.atan(Math.tan(pt.fov/2)*(1-.55*Li))*180/Math.PI;let D=0;yt==="ready"&&!s&&!Me("home").hidden?(pt.clearViewOffset(),pt.updateMatrixWorld(),Ge.copy(it),Ge.y-=a,Ge.project(pt),D=Jt(((1-Ge.y)/2*innerHeight+14-Me("home").getBoundingClientRect().top)/innerHeight,0,.3)):(yt==="ready"||yt==="end")&&Tn&&(pt.clearViewOffset(),pt.updateMatrixWorld(),Ge.copy(it).project(pt),D=Jt(((1-Ge.y)/2*innerHeight-Math.max(innerHeight*.14,(Me("sheet").offsetTop+24)/2))/innerHeight,0,.55)),la+=(D-la)*(n?1:1-Math.exp(-5*e)),la>.001?pt.setViewOffset(innerWidth,innerHeight,0,la*innerHeight,innerWidth,innerHeight):pt.clearViewOffset(),pt.updateProjectionMatrix(),Rs.position.copy(pt.position),un.target.position.copy(it).addScaledVector(Pi,8),un.position.copy(un.target.position).add(Oe.set(...lt.K.sunP).normalize().multiplyScalar(90)),Me("streak").style.opacity=yt==="run"?Jt((C.v-42)/26,0,.7):0}var zs=e=>(e=Jt(e,0,1),e*e*(3-2*e)),pi={p:Mt(),axis:Mt(),fwd:Mt(),R:1,W:1};function Ar(e){let n=C.R,t=C.W;dn.set(C.n.x,C.n.y,C.n.z),C.ground||dn.set(C.n.x*.3,1,0).normalize(),hs.set(Jt(C.vx/Math.max(12,C.v),-.5,.5)*.7+ke.turn(C.d),0,-1).normalize(),_t.crossVectors(hs,dn).normalize(),Oe.copy(dn),Ge.crossVectors(_t,Oe).normalize(),ms.makeBasis(_t,Oe,Ge),hi.setFromRotationMatrix(ms),e?$t.quaternion.slerp(hi,1-Math.exp(-16*e)):$t.quaternion.copy(hi);let a=Jt(gr(Ea,0,30,.4,e),-.05,.07);$t.position.copy(it).addScaledVector(dn,Jt(ua.x,-.1,1)-n*a),$t.scale.set(t*(1+a*.6),n*(1-a),n*(1+a*.5)),$t.userData.spin.rotation.x=-C.spin+(e&&C.phase!=="over"?C.v/n*(zt.STEP-ti):0),pi.p.copy(it).addScaledVector(dn,Math.max(0,ua.x)),pi.axis.copy(_t),pi.fwd.copy(Ge).negate(),pi.R=n,pi.W=t;let r=C.d>ke.len-230,o=rn-vr<.34?Math.sin((rn-vr)/.34*Math.PI):0;for(let f of Pn){let p=f.userData.c;if(p.state===0){let _=p.d-C.d;f.visible=p.ramp?_<300&&_>-34:r&&_>-30,f.castShadow=_<60,p.far&&f.visible&&(p.far=!1,Mn.setMatrixAt(p.i,pp),Mn.instanceMatrix.needsUpdate=!0),(p.move||p.up)&&f.visible&&ys(f,p),o>0&&f.visible&&_>0&&_<34&&!f.userData.cap?(p.up=o*(1-_/40)*1.1,f.position.y+=p.up,f.rotateZ(p.up*(p.i%2?.16:-.16))):p.up=0,_>0&&_<p.ed+n+1.4&&e&&!f.userData.cap&&Ep(p)&&(di(f,Ni(p)),On.add(f))}else p.state===1&&f.visible&&f.position.z>pt.position.z+12&&(f.visible=!1,On.delete(f),yi(f));p.sign&&(p.sign.visible=p.state===0&&f.visible&&p.d>C.d&&p.d-C.d<170,p.sign.position.x=p.x)}C.loot.forEach((f,p)=>{En.position.set(f.x,f.y,-f.d),En.rotation.set(0,rn*3+p*.35,0),En.scale.setScalar(f.got?0:1),En.updateMatrix(),lt.coins.setMatrixAt(p,En.matrix)}),C.loot.length||(lt.coins.visible=!1),lt.coins.instanceMatrix.needsUpdate=!0;for(let f of lt.signs)f.material.color.set(C.tons>=f.userData.need?8257370:16729139);for(let f of C.walls)f.state||(f.sign.visible=f.d-C.d<170&&f.d>C.d);let s=0;if(e)for(let f of On){let p=f.userData,_=p.c;if(_.state>1){On.delete(f);continue}if(!p.out){let x=ls(f,pi,e);_.state===1&&(xp(_,x),s=Math.max(s,(.14+_.K.h*.13+Ma(_)*.5)*(_.ramp?1:.6)*zs(1-(Math.abs(x)-_.ed*.6)/(_.ed*.4+2))))}if((p.slam>0?cs(f,e)&&p.out:p.out)&&(On.delete(f),_.state===1&&(f.castShadow=!1,Math.random()<.1&&!Ma(_)&&f.visible))){let x=Math.random()<.5?1:-1;Xn.push({m:f,c:_,v:Mt(x*(6+Math.random()*4),8+Math.random()*4,-C.v*.6),w:Mt(6+Math.random()*5,Qe(3),Qe(5)),hits:1,burn:0})}}gr(ua,s,55,.6,e);for(let f=Xn.length-1;f>=0;f--){let p=Xn[f],_=p.m;if(!_.userData.cap){Xn.splice(f,1);continue}p.v.y-=25*e,_.position.addScaledVector(p.v,e);let x=p.w.length()*e;x>1e-5&&_.quaternion.premultiply(hi.setFromAxisAngle(Oe.copy(p.w).normalize(),x));let b=ke.y(_.position.x,-_.position.z);if(!C.burst&&p.v.z<0&&-_.position.z>ke.boss-1.5&&-_.position.z<ke.boss+7&&Math.abs(_.position.x-ke.endX)<8&&_.position.y<ke.deckY+16&&(_.position.z=1.5-ke.boss,p.v.z*=-.35,p.v.x+=Qe(5),C.clang||(C.clang=!0,Ie.clang()),ze.spark(_.position,10,12,Mt(0,3,6))),b!=null&&_.position.y<b+.5&&_.position.y>b-7&&p.v.y<0){_.position.y=b+.5,p.hits++;let g=-p.v.y;if(p.v.y*=-.34,p.v.x*=.7,p.v.z*=.72,p.w.multiplyScalar(.62),g>5&&(cr(_,.5),ze.spark(_.position,7,9,Oe.copy(p.v).multiplyScalar(.5)),p.blow&&p.hits===1&&(p.burn=1.8,Ie.bang(.55),ze.fire(Ge.copy(_.position),Oe.copy(p.v).multiplyScalar(.5).clone(),.9),p.v.y+=9)),g<2.5){Xn.splice(f,1);continue}}p.burn>0&&e&&(p.burn-=e,Math.random()<.8&&ze.puff(Oe.copy(_.position).add(Ge.set(Qe(1),.6,Qe(1))),Ge.set(Qe(1),4,0).addScaledVector(p.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&ze.puff(Oe,Ge.set(Qe(1),5,0).addScaledVector(p.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(_.position.z>pt.position.z+14||_.position.y<ke.deckY-90||_.position.distanceToSquared(pt.position)<40)&&(_.visible=!1,Xn.splice(f,1),yi(_))}if(e&&C.ground&&C.phase==="run"&&C.v>10&&(Math.random()<.35&&ze.puff(Oe.copy(it).addScaledVector(_t,(Math.random()<.5?-1:1)*t).addScaledVector(dn,-n+.3),Ge.set(Qe(2),1.6,-C.v*.25),.5,.6,1.8,Sa(12167310),{a:.28}),Math.abs(C.steer)>.6&&Math.random()<.5&&ze.spark(Oe.copy(it).addScaledVector(_t,-Math.sign(C.steer)*t).addScaledVector(dn,-n+.1),2,7,Ge.set(0,2,-C.v*.4))),e&&C.phase==="run"&&C.ground&&ke.own(C.d).k==="water"&&C.d>ke.own(C.d).a+10&&C.d<ke.own(C.d).b-15)for(let f of[-1,1])ze.puff(Oe.copy(it).addScaledVector(_t,f*t*(.7+Math.random()*.4)).addScaledVector(dn,-n+.4),Ge.copy(_t).multiplyScalar(f*(4+Math.random()*7)).add(Hn.set(0,3+Math.random()*4,-C.v*.55)),.5,.7,2.6,Math.random()<.5?16777215:10479871,{a:.5}),Math.random()<.5&&ze.junk("blob",Oe,Ge.multiplyScalar(1.3),1.5,12579583,.35+Math.random()*.5);if(e&&C.drag>.15&&C.ground&&C.phase==="run")for(let f of[-1,1])Math.random()<.3+.6*C.drag&&(Oe.copy(it).addScaledVector(_t,f*t*(.5+Math.random()*.5)).addScaledVector(dn,-n+.1),ze.spark(Oe,2,6,Ge.set(f*5,3,-C.v*.9)),Math.random()<.3&&ze.puff(Oe,Ge.set(f*2,1.4,-C.v*.5),.5,.7,2.2,Sa(9407108),{a:.35}));if(e&&C.boost&&C.fury>.4&&C.v>30&&C.phase!=="over")for(let f of[-1,1])ze.puff(Oe.copy(it).addScaledVector(_t,f*t*1.05).addScaledVector(Ge,n*.5),Hn.set(f*2+Qe(1.5),Qe(1.5)+1,-C.v*.55),.32,n*.55*C.fury,n*.5*C.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&ze.spark(Oe,1,8,Hn);if(e&&he.roll==="lava"&&Math.random()<.8&&ze.puff(Oe.copy(it).addScaledVector(_t,Qe(t)).addScaledVector(dn,Qe(n)),Ge.set(Qe(1),2,-C.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),Tp(e),Sp(e),Ln.update(e),e)for(let f of Pn){let p=f.userData.c;if(p.kind==="police"&&!p.state&&f.visible&&p.d-C.d<110&&(rn>mr&&(mr=rn+4,Ie.siren()),Math.random()<.16)){let _=Math.random()<.5?-1:1;ze.puff(Oe.set(p.x+_*.4,p.y+1.8,-p.d),Ge.set(0,.5,-p.go*C.vmax*.36||0),.16,1.5,2,_<0?16719920:3174655,{add:1,a:.9})}}ze.update(e,ke,pt.position),Ut.render(Dt,pt)}function Lp(e){let n=lp.read();if(yt==="ready"&&(C.R+=(Pp()-C.R)*Math.min(1,e*10),C.W=C.R*C.wide,C.y=ke.y(C.x,C.d)+C.R/C.n.y,Oi.set(C.x,C.y,-C.d)),yt==="run"||yt==="end")for(ti+=e;ti>=zt.STEP;){ti-=zt.STEP,Oi.set(C.x,C.y,-C.d),C.step(Ms?Ms(C):n);for(let t of C.events)Is(t);C.events.length=0}if(C.phase==="over"&&yt==="run"&&(ws+=e)>(C.burst?1.5:C.near?1:1.3)&&bp(),ha+=(C.tons-ha)*Math.min(1,e*9),qn(Me("tn"),Math.round(ha)),yt==="run"){if(qn(Me("purse"),pn(he.coins+C.coins)),qn(Me("cb"),C.combo>2?C.combo+" streak!":`${C.crushed} of ${C.total}`),C.crushed!==ma){ma=C.crushed;let t=Me("tb").firstChild,a=ma/C.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else qn(Me("cb"),yt==="ready"?ke.L.name||Gn.WORLDS[ke.L.world]:"");Ie.music(ke.L.world,Tn==="result"?"done":yt!=="run"?"home":C.tease?"tease":C.left!=null||C.phase==="over"?"end":"run",!!he.music,(0,Gn.worldOf)(Tn==="result"&&C.result?.stars?Sn+1:Sn)),Ie.roll(Math.abs(C.v),C.ground,C.R,1,yt==="run"&&C.phase!=="over",C.left!=null)}var Pp=()=>Math.min(4.6,1.5*(C.tons/12)**.34),Ms=null,Ra=0,fa=0,Ii=Math.min(2,devicePixelRatio||1);function Dp(e){Lp(e),it.set(C.x,C.y,-C.d),yt!=="ready"&&it.lerpVectors(Oi,Oe.copy(it),ti/zt.STEP),br(e),Ar(e)}function wr(e){if(Fi)return;requestAnimationFrame(wr);let n=(e-Ra)/1e3;Ra=e;let t=Jt(n,0,.05);t<=0||(n>1/42&&n<.3?++fa>50&&Ii>1&&(Ii=Math.max(1,Ii-.25),fa=0,Ut.setPixelRatio(Ii)):fa>0&&(fa-=.5),Dp(t))}function yr(){let e=innerWidth||1,n=innerHeight||1;Ut.setPixelRatio(Ii),Ut.setSize(e,n,!1),pt.aspect=e/n,pt.updateProjectionMatrix(),C&&(br(0,!0),Ar(0))}function Ws(e){e!==Fi&&(Fi=e,Ie.setPaused(e),ko(e),e?Bn():(Ra=performance.now(),requestAnimationFrame(wr)))}async function Ip(){let e=Me("tons"),n=e.className,t=Me("cheer"),a=Me("hint").innerHTML,r=performance.now(),o=()=>new Promise(x=>{let b=setTimeout(x,80);requestAnimationFrame(()=>{clearTimeout(b),x()})});e.className="",Me("streak").style.opacity=.5,nr(Me("coins")),t.textContent="Boom!",t.className="go",await o(),await o();let s=Me("sheet"),f=["roll","levels"].map(x=>`<span>${an[x]}9</span>`).join("");s.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${bi(60,100)}<p class="count">60%</p><p class="chips">${f}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let x of s.querySelectorAll("i,s,.main"))x.style.animationDelay="0s";s.hidden=!1,er(18);for(let x of Me("party").children)x.style.animationDelay="-.6s";let p=e.querySelector("i"),_=e.querySelectorAll("s");p.style.display="",p.style.width="2%",await o(),await o(),p.style.width="35%",_[0].classList.add("on"),qn(Me("cb"),"8 streak!"),t.className="bad go";for(let x=0;x<14||performance.now()-r<350;x++){if(await o(),x===5){p.style.width="90%";for(let b of _)b.classList.add("on");t.className="mult go"}x===7&&(t.textContent="3 inches short!",t.className="bad long go"),x===10&&(t.className="long go"),$t.userData.reach(x,C.R)}s.hidden=!0,s.textContent="",Me("party").textContent="",t.className="",t.textContent="",Me("coins").classList.remove("bump"),Me("streak").style.opacity=0,Me("tb").innerHTML=bi(0,C.total),qn(Me("cb"),Gn.WORLDS[ke.L.world]),e.className=n,Me("hint").innerHTML=a}tn.onPause(()=>Ws(!0));tn.onResume(()=>Ws(!1));Ie.setEnabled(tn.audioOn());tn.onAudio(e=>Ie.setEnabled(e));addEventListener("resize",yr);yr();Ut.setClearColor(11130588);Ut.clear();tn.firstFrame();Promise.all([tn.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{he={...he,...e,up:{...he.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=he.t?Math.min(8,(Date.now()-he.t)/36e5):0,t=Math.floor(n*(20+he.lv*12+he.up.money*14));(0,Ts.paintAll)(),ks(),Ie.prepare(),ze=fs(Dt),Ln=ds(Dt),Sr(),Mr(he.lv),yr(),n>.25&&t>0&&(he.coins+=t,Bn(),Hi(),xa(),Ta(),cn(`Your scrapyard earned ${pn(t)} coins`,"It keeps working while you are away")),await Ip(),Ra=performance.now(),Fi||requestAnimationFrame(wr),Me("loading").remove(),tn.ready()});Me("rolls").innerHTML=`${an.roll}Rolls<i class="new" hidden></i>`;Me("levels").innerHTML=`${an.levels}Levels`;Me("swipe").innerHTML=an.hand;})();
