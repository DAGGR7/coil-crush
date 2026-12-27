(()=>{var Us=Object.create;var Cr=Object.defineProperty;var Ns=Object.getOwnPropertyDescriptor;var Fs=Object.getOwnPropertyNames;var Os=Object.getPrototypeOf,Hs=Object.prototype.hasOwnProperty;var Bn=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Bs=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Fs(n))!Hs.call(e,r)&&r!==t&&Cr(e,r,{get:()=>n[r],enumerable:!(a=Ns(n,r))||a.enumerable});return e};var en=(e,n,t)=>(t=e!=null?Us(Os(e)):{},Bs(n||!e||!e.__esModule?Cr(t,"default",{value:e,enumerable:!0}):t,e));var Ma=Bn((_p,Lr)=>{Lr.exports=__three});var Xi=Bn((wp,yo)=>{yo.exports=__three.$levels});var qa=Bn((yp,Co)=>{Co.exports=__three.$track});var Po=Bn((Cp,Lo)=>{Lo.exports=__three.$sim});var Io=Bn((Lp,Do)=>{Do.exports=__three.$shop});var qi=Bn((Pp,Uo)=>{Uo.exports=__three.$paint});var Oo=Bn((Up,Fo)=>{Fo.exports=__three.$lights});var Bo=Bn((Np,Ho)=>{Ho.exports=__three.$places});var i=en(Ma(),1),l=en(Ma(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jr(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Gs(e){let n=new WeakMap;function t(p,_){let M=p.array,A=p.usage,g=M.byteLength,b=e.createBuffer();e.bindBuffer(_,b),e.bufferData(_,M,A),p.onUploadCallback();let S;if(M instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&M instanceof Float16Array)S=e.HALF_FLOAT;else if(M instanceof Uint16Array)S=e.UNSIGNED_SHORT;else if(M instanceof Int16Array)S=e.SHORT;else if(M instanceof Uint32Array)S=e.UNSIGNED_INT;else if(M instanceof Int32Array)S=e.INT;else if(M instanceof Int8Array)S=e.BYTE;else if(M instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(M instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+M);return{buffer:b,type:S,bytesPerElement:M.BYTES_PER_ELEMENT,version:p.version,size:g}}function a(p,_,M){let A=_.array,g=_.updateRanges;if(e.bindBuffer(M,p),g.length===0)e.bufferSubData(M,0,A);else{g.sort(r);let b=0;for(let S=1;S<g.length;S++){let L=g[b],u=g[S];u.start<=L.start+L.count+1?L.count=Math.max(L.count,u.start+u.count-L.start):(++b,g[b]=u)}g.length=b+1;for(let S=0,L=g.length;S<L;S++){let u=g[S];e.bufferSubData(M,u.start*A.BYTES_PER_ELEMENT,A,u.start,u.count)}_.clearUpdateRanges()}_.onUploadCallback()}function r(p,_){return p.start-_.start}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);let _=n.get(p);_&&(e.deleteBuffer(_.buffer),n.delete(p))}function f(p,_){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let A=n.get(p);(!A||A.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let M=n.get(p);if(M===void 0)n.set(p,t(p,_));else if(M.version<p.version){if(M.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(M.buffer,p,_),M.version=p.version}}return{get:o,remove:s,update:f}}var Vs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ks=`#ifdef USE_ALPHAHASH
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
#endif`,zs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ws=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ys=`#ifdef USE_AOMAP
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
#endif`,$s=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ks=`#ifdef USE_BATCHING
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
#endif`,Zs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,js=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Js=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,el=`#ifdef USE_IRIDESCENCE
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
#endif`,tl=`#ifdef USE_BUMPMAP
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
#endif`,nl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,il=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,al=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ol=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fl=`#define PI 3.141592653589793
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
} // validated`,dl=`vec3 transformedNormal = objectNormal;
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
#endif`,ul=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ml=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gl="gl_FragColor = linearToOutputTexel( gl_FragColor );",_l=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vl=`#ifdef USE_ENVMAP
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
#endif`,El=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xl=`#ifdef USE_ENVMAP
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
#endif`,Ml=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sl=`#ifdef USE_ENVMAP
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
#endif`,Tl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Al=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wl=`#ifdef USE_GRADIENTMAP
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
}`,yl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dl=`#ifdef USE_ANISOTROPY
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
#endif`,Il=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ul=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ol=`PhysicalMaterial material;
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
#endif`,Hl=`uniform sampler2D dfgLUT;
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
}`,Bl=`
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
#endif`,Gl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kl=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ql=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$l=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zl=`#if defined( USE_POINTS_UV )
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
#endif`,Ql=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ec=`#if defined( USE_MORPHCOLORS )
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
#endif`,tc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nc=`#ifdef USE_MORPHTARGETS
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
#endif`,ic=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ac=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cc=`#ifdef USE_NORMALMAP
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
#endif`,fc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_c=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ec=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ac=`float getShadowMask() {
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
}`,bc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wc=`#ifdef USE_SKINNING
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
#endif`,yc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cc=`#ifdef USE_SKINNING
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
#endif`,Lc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ic=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uc=`#ifdef USE_TRANSMISSION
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
#endif`,Nc=`#ifdef USE_TRANSMISSION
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
#endif`,Fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vc=`uniform sampler2D t2D;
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
}`,kc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zc=`uniform float backgroundBlurriness;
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
}`,Wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qc=`#include <common>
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
}`,Yc=`#if DEPTH_PACKING == 3200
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
}`,$c=`#define DISTANCE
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
}`,Kc=`#define DISTANCE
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
}`,Zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jc=`uniform float scale;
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
}`,Jc=`uniform vec3 diffuse;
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
}`,ef=`#include <common>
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
}`,tf=`uniform vec3 diffuse;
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
}`,nf=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,rf=`#define MATCAP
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
}`,of=`#define MATCAP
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
}`,sf=`#define NORMAL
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
}`,lf=`#define NORMAL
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
}`,cf=`#define PHONG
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
}`,ff=`#define PHONG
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
}`,df=`#define STANDARD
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
}`,uf=`#define STANDARD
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
}`,pf=`#define TOON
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
}`,hf=`#define TOON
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
}`,mf=`uniform float size;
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#include <common>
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
}`,vf=`uniform vec3 color;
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
}`,Ef=`uniform float rotation;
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
}`,xf=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Vs,alphahash_pars_fragment:ks,alphamap_fragment:zs,alphamap_pars_fragment:Ws,alphatest_fragment:Xs,alphatest_pars_fragment:qs,aomap_fragment:Ys,aomap_pars_fragment:$s,batching_pars_vertex:Ks,batching_vertex:Zs,begin_vertex:Qs,beginnormal_vertex:js,bsdfs:Js,iridescence_fragment:el,bumpmap_pars_fragment:tl,clipping_planes_fragment:nl,clipping_planes_pars_fragment:il,clipping_planes_pars_vertex:al,clipping_planes_vertex:rl,color_fragment:ol,color_pars_fragment:sl,color_pars_vertex:ll,color_vertex:cl,common:fl,defaultnormal_vertex:dl,displacementmap_pars_vertex:ul,displacementmap_vertex:pl,emissivemap_fragment:hl,emissivemap_pars_fragment:ml,colorspace_fragment:gl,colorspace_pars_fragment:_l,envmap_fragment:vl,envmap_common_pars_fragment:El,envmap_pars_fragment:xl,envmap_pars_vertex:Ml,envmap_physical_pars_fragment:Dl,envmap_vertex:Sl,fog_vertex:Tl,fog_pars_vertex:Rl,fog_fragment:Al,fog_pars_fragment:bl,gradientmap_pars_fragment:wl,lightmap_pars_fragment:yl,lights_lambert_fragment:Cl,lights_lambert_pars_fragment:Ll,lights_pars_begin:Pl,lights_toon_fragment:Il,lights_toon_pars_fragment:Ul,lights_phong_fragment:Nl,lights_phong_pars_fragment:Fl,lights_physical_fragment:Ol,lights_physical_pars_fragment:Hl,lights_fragment_begin:Bl,lights_fragment_maps:Gl,lights_fragment_end:Vl,lightprobes_pars_fragment:kl,logdepthbuf_fragment:zl,logdepthbuf_pars_fragment:Wl,logdepthbuf_pars_vertex:Xl,logdepthbuf_vertex:ql,map_fragment:Yl,map_pars_fragment:$l,map_particle_fragment:Kl,map_particle_pars_fragment:Zl,metalnessmap_fragment:Ql,metalnessmap_pars_fragment:jl,morphinstance_vertex:Jl,morphcolor_vertex:ec,morphnormal_vertex:tc,morphtarget_pars_vertex:nc,morphtarget_vertex:ic,normal_fragment_begin:ac,normal_fragment_maps:rc,normal_pars_fragment:oc,normal_pars_vertex:sc,normal_vertex:lc,normalmap_pars_fragment:cc,clearcoat_normal_fragment_begin:fc,clearcoat_normal_fragment_maps:dc,clearcoat_pars_fragment:uc,iridescence_pars_fragment:pc,opaque_fragment:hc,packing:mc,premultiplied_alpha_fragment:gc,project_vertex:_c,dithering_fragment:vc,dithering_pars_fragment:Ec,roughnessmap_fragment:xc,roughnessmap_pars_fragment:Mc,shadowmap_pars_fragment:Sc,shadowmap_pars_vertex:Tc,shadowmap_vertex:Rc,shadowmask_pars_fragment:Ac,skinbase_vertex:bc,skinning_pars_vertex:wc,skinning_vertex:yc,skinnormal_vertex:Cc,specularmap_fragment:Lc,specularmap_pars_fragment:Pc,tonemapping_fragment:Dc,tonemapping_pars_fragment:Ic,transmission_fragment:Uc,transmission_pars_fragment:Nc,uv_pars_fragment:Fc,uv_pars_vertex:Oc,uv_vertex:Hc,worldpos_vertex:Bc,background_vert:Gc,background_frag:Vc,backgroundCube_vert:kc,backgroundCube_frag:zc,cube_vert:Wc,cube_frag:Xc,depth_vert:qc,depth_frag:Yc,distance_vert:$c,distance_frag:Kc,equirect_vert:Zc,equirect_frag:Qc,linedashed_vert:jc,linedashed_frag:Jc,meshbasic_vert:ef,meshbasic_frag:tf,meshlambert_vert:nf,meshlambert_frag:af,meshmatcap_vert:rf,meshmatcap_frag:of,meshnormal_vert:sf,meshnormal_frag:lf,meshphong_vert:cf,meshphong_frag:ff,meshphysical_vert:df,meshphysical_frag:uf,meshtoon_vert:pf,meshtoon_frag:hf,points_vert:mf,points_frag:gf,shadow_vert:_f,shadow_frag:vf,sprite_vert:Ef,sprite_frag:xf},hi=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),f=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=f,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},Fi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dr(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pr(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oi(e,n,t){return new hi(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function ti(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:it.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function Pr(e){return ti(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dr(e){return ti(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mf=256,Ir=256,Sf=512,Ra=class{constructor(n){this._cubeMapGenerator=new Fi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),Mf),f=Math.min(2*s,Ir),p=2/f,_=2/s,M=Math.max(Math.sqrt(Math.max(o*o-_*_/3-p*p/6,0)),.25*_);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=Oi(s,!1,!1),a.texture.minFilter=i.LinearFilter);let A=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Tf());let g=this._blurMaterial.uniforms;return g.envMap.value=A.texture,g.falloff.value=-.5/(M*M),g.level.value=Math.log2(A.width/f),g.sourceSize.value=f,g.radius.value=s>16?Math.ceil(4*M/p):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),Ir),Sf);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oi(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function Tf(){return ti("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},Rn={basic:{uniforms:(0,i.mergeUniforms)([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([Te.common,Te.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([Te.lights,Te.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Rn.physical={uniforms:(0,i.mergeUniforms)([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ui={r:0,b:0,g:0},Rf=new i.Matrix4,Jr=new i.Matrix3;Jr.set(-1,0,0,0,1,0,0,0,1);function Af(e,n,t,a,r,o){let s=new i.Color(0),f=r===!0?0:1,p,_,M=null,A=0,g=null,b=new WeakMap,S=null;function L(R){let x=R.isScene===!0?R.background:null;if(x&&x.isTexture){let c=x.mapping;(c===i.CubeReflectionMapping||c===i.CubeRefractionMapping||c===i.EquirectangularReflectionMapping||c===i.EquirectangularRefractionMapping)&&R.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=u(R):x=n.get(x)}return x}function u(R){let x=R.background,c=b.get(R);c===void 0&&(c={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){c.texture.removeEventListener("dispose",c.onTextureDispose),c.texture=null,c.renderTarget.dispose(),c.renderTarget=null}},b.set(R,c));let v=R.backgroundBlurriness;if(c.texture!==x||c.version!==x.pmremVersion||c.blurriness!==v){let U=x.image;if(!(U&&(x.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;S===null&&(S=new Ra(e)),c.renderTarget=S.fromTexture(x,v,c.renderTarget),c.texture!==x&&(c.texture!==null&&c.texture.removeEventListener("dispose",c.onTextureDispose),x.addEventListener("dispose",c.onTextureDispose),c.texture=x),c.version=x.pmremVersion,c.blurriness=v}return c.renderTarget.texture}function d(R){let x=!1,c=L(R);c===null?y(s,f):c&&c.isColor&&(y(c,1),x=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(R,x){let c=L(x);c&&c.isCubeTexture?(_===void 0&&(_=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(v,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),_.material.uniforms.envMap.value=c,_.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Rf.makeRotationFromEuler(x.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&_.material.uniforms.backgroundRotation.value.premultiply(Jr),_.material.toneMapped=i.ColorManagement.getTransfer(c.colorSpace)!==i.SRGBTransfer,(M!==c||A!==c.version||g!==e.toneMapping)&&(_.material.needsUpdate=!0,M=c,A=c.version,g=e.toneMapping),_.layers.enableAll(),R.unshift(_,_.geometry,_.material,0,0,null)):c&&c.isTexture&&(p===void 0&&(p=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=c,p.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,p.material.toneMapped=i.ColorManagement.getTransfer(c.colorSpace)!==i.SRGBTransfer,c.matrixAutoUpdate===!0&&c.updateMatrix(),p.material.uniforms.uvTransform.value.copy(c.matrix),(M!==c||A!==c.version||g!==e.toneMapping)&&(p.material.needsUpdate=!0,M=c,A=c.version,g=e.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function y(R,x){R.getRGB(Ui,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Ui.r,Ui.g,Ui.b,x,o)}function w(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),b=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return s},setClearColor:function(R,x=1){s.set(R),f=x,y(s,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,y(s,f)},render:d,addToRenderList:E,dispose:w}}function bf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=g(null),o=r,s=!1;function f(F,Y,B,q,k){let Q=!1,V=A(F,q,B,Y);o!==V&&(o=V,_(o.object)),Q=b(F,q,B,k),Q&&S(F,q,B,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(Q||s)&&(s=!1,w(F,Y,B,q),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function p(){return e.createVertexArray()}function _(F){return e.bindVertexArray(F)}function M(F){return e.deleteVertexArray(F)}function A(F,Y,B,q){let k=q.wireframe===!0,Q=a[Y.id];Q===void 0&&(Q={},a[Y.id]=Q);let V=F.isInstancedMesh===!0?F.id:0,Z=Q[V];Z===void 0&&(Z={},Q[V]=Z);let $=Z[B.id];$===void 0&&($={},Z[B.id]=$);let N=$[k];return N===void 0&&(N=g(p()),$[k]=N),N}function g(F){let Y=[],B=[],q=[];for(let k=0;k<t;k++)Y[k]=0,B[k]=0,q[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:B,attributeDivisors:q,object:F,attributes:{},index:null}}function b(F,Y,B,q){let k=o.attributes,Q=Y.attributes,V=0,Z=B.getAttributes();for(let $ in Z)if(Z[$].location>=0){let G=k[$],te=Q[$];if(te===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),G===void 0||G.attribute!==te||te&&G.data!==te.data)return!0;V++}return o.attributesNum!==V||o.index!==q}function S(F,Y,B,q){let k={},Q=Y.attributes,V=0,Z=B.getAttributes();for(let $ in Z)if(Z[$].location>=0){let G=Q[$];G===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(G=F.instanceColor));let te={};te.attribute=G,G&&G.data&&(te.data=G.data),k[$]=te,V++}o.attributes=k,o.attributesNum=V,o.index=q}function L(){let F=o.newAttributes;for(let Y=0,B=F.length;Y<B;Y++)F[Y]=0}function u(F){d(F,0)}function d(F,Y){let B=o.newAttributes,q=o.enabledAttributes,k=o.attributeDivisors;B[F]=1,q[F]===0&&(e.enableVertexAttribArray(F),q[F]=1),k[F]!==Y&&(e.vertexAttribDivisor(F,Y),k[F]=Y)}function E(){let F=o.newAttributes,Y=o.enabledAttributes;for(let B=0,q=Y.length;B<q;B++)Y[B]!==F[B]&&(e.disableVertexAttribArray(B),Y[B]=0)}function y(F,Y,B,q,k,Q,V){V===!0?e.vertexAttribIPointer(F,Y,B,k,Q):e.vertexAttribPointer(F,Y,B,q,k,Q)}function w(F,Y,B,q){L();let k=q.attributes,Q=B.getAttributes(),V=Y.defaultAttributeValues;for(let Z in Q){let $=Q[Z];if($.location>=0){let N=k[Z];if(N===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&(N=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&(N=F.instanceColor)),N!==void 0){let G=N.normalized,te=N.itemSize,he=n.get(N);if(he===void 0)continue;let H=he.buffer,ne=he.type,ce=he.bytesPerElement,se=ne===e.INT||ne===e.UNSIGNED_INT||N.gpuType===i.IntType;if(N.isInterleavedBufferAttribute){let le=N.data,Ae=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Qe=N.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)d($.location+we,le.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let we=0;we<$.locationSize;we++)u($.location+we);e.bindBuffer(e.ARRAY_BUFFER,H);for(let we=0;we<$.locationSize;we++)y($.location+we,te/$.locationSize,ne,G,Ae*ce,(Qe+te/$.locationSize*we)*ce,se)}else{if(N.isInstancedBufferAttribute){for(let le=0;le<$.locationSize;le++)d($.location+le,N.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let le=0;le<$.locationSize;le++)u($.location+le);e.bindBuffer(e.ARRAY_BUFFER,H);for(let le=0;le<$.locationSize;le++)y($.location+le,te/$.locationSize,ne,G,te*ce,te/$.locationSize*le*ce,se)}}else if(V!==void 0){let G=V[Z];if(G!==void 0)switch(G.length){case 2:e.vertexAttrib2fv($.location,G);break;case 3:e.vertexAttrib3fv($.location,G);break;case 4:e.vertexAttrib4fv($.location,G);break;default:e.vertexAttrib1fv($.location,G)}}}}E()}function R(){U();for(let F in a){let Y=a[F];for(let B in Y){let q=Y[B];for(let k in q){let Q=q[k];for(let V in Q)M(Q[V].object),delete Q[V];delete q[k]}}delete a[F]}}function x(F){if(a[F.id]===void 0)return;let Y=a[F.id];for(let B in Y){let q=Y[B];for(let k in q){let Q=q[k];for(let V in Q)M(Q[V].object),delete Q[V];delete q[k]}}delete a[F.id]}function c(F){for(let Y in a){let B=a[Y];for(let q in B){let k=B[q];if(k[F.id]===void 0)continue;let Q=k[F.id];for(let V in Q)M(Q[V].object),delete Q[V];delete k[F.id]}}}function v(F){for(let Y in a){let B=a[Y],q=F.isInstancedMesh===!0?F.id:0,k=B[q];if(k!==void 0){for(let Q in k){let V=k[Q];for(let Z in V)M(V[Z].object),delete V[Z];delete k[Q]}delete B[q],Object.keys(B).length===0&&delete a[Y]}}}function U(){P(),s=!0,o!==r&&(o=r,_(o.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:f,reset:U,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:c,initAttributes:L,enableAttribute:u,disableUnusedAttributes:E}}function wf(e,n,t){let a;function r(p){a=p}function o(p,_){e.drawArrays(a,p,_),t.update(_,a,1)}function s(p,_,M){M!==0&&(e.drawArraysInstanced(a,p,_,M),t.update(_,a,M))}function f(p,_,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,_,0,M);let g=0;for(let b=0;b<M;b++)g+=_[b];t.update(g,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=f}function yf(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let c=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(c){return!(c!==i.RGBAFormat&&a.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(c){let v=c===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(c!==i.UnsignedByteType&&c!==i.FloatType&&!v&&a.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(c){if(c==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=t.precision!==void 0?t.precision:"highp",M=p(_);M!==_&&((0,i.warn)("WebGLRenderer:",_,"not supported, using",M,"instead."),_=M);let A=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let b=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),x=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:f,precision:_,logarithmicDepthBuffer:g,reversedDepthBuffer:A,maxTextures:b,maxVertexTextures:S,maxTextureSize:L,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:w,maxSamples:R,samples:x}}function Cf(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,f=new i.Matrix3,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(A,g){let b=A.length!==0||g||a!==0||r;return r=g,a=A.length,b},this.beginShadows=function(){o=!0,M(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(A,g){t=M(A,g,0)},this.setState=function(A,g,b){let S=A.clippingPlanes,L=A.clipIntersection,u=A.clipShadows,d=e.get(A);if(!r||S===null||S.length===0||o&&!u)o?M(null):_();else{let E=o?0:a,y=E*4,w=d.clippingState||null;p.value=w,w=M(S,g,y,b);for(let R=0;R!==y;++R)w[R]=t[R];d.clippingState=w,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=E}};function _(){p.value!==t&&(p.value=t,p.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function M(A,g,b,S){let L=A!==null?A.length:0,u=null;if(L!==0){if(u=p.value,S!==!0||u===null){let d=b+L*4,E=g.matrixWorldInverse;f.getNormalMatrix(E),(u===null||u.length<d)&&(u=new Float32Array(d));for(let y=0,w=b;y!==L;++y,w+=4)s.copy(A[y]).applyMatrix4(E,f),s.normal.toArray(u,w),u[w+3]=s.constant}p.value=u,p.needsUpdate=!0}return n.numPlanes=L,n.numIntersection=0,u}}var Ur=256,Lf=3,Pf=20,eo=256,to=16,Df=3,If=new i.Vector3,Uf=new i.Color,ei=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:f=If}=o,p=this._renderer;this._setSize(s);let _=this._allocateTarget(),M=this._getSourceTarget(!0);t>0&&(M.texture.mipmapsAutoUpdate=!1);let A=p.autoClear,g=p.autoClearColor,b=p.autoClearDepth,S=p.autoClearStencil,L=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(n.background=p.getClearColor(Uf));let u=new i.CubeCamera(a,r,M);return u.position.copy(f),u.update(p,n),p.autoClear=A,p.autoClearColor=g,p.autoClearDepth=b,p.autoClearStencil=S,n.background=L,t>0&&(M.texture.mipmapsAutoUpdate=!0,this._blur(_,t)),this._applyPMREM(_),_}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ur,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?Ur:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=Oi(n,!1,!1),a=Math.log2(n)-Lf;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Oi(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Nf(),this._integrationMaterial=Ff());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/to);for(let s=0;s<=a;s++){let f=e.lodToRoughness(s,a);if(s>a-Df)o.roughness.value=f,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let p=f>0?Math.log2(t)+.5*Math.log2(6/(eo*Math.pow(f,4)))+.5:0;r.roughness.value=f,r.lodBias.value=p,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Of());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function Nf(){return ti("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eo}u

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
	`)}function Ff(){return ti("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:to}},`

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
	`)}function Of(){return ti("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pf}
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
	`)}function Hf(e){let n=new WeakMap,t=new WeakMap,a=null;function r(g,b=!1){return g==null?null:b?s(g):o(g)}function o(g){if(g&&g.isTexture){let b=g.mapping;if(b===i.EquirectangularReflectionMapping||b===i.EquirectangularRefractionMapping)if(n.has(g)){let S=n.get(g).texture;return f(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let L=new hi(S.height);return L.fromEquirectangularTexture(e,g),n.set(g,L),g.addEventListener("dispose",_),f(L.texture,g.mapping)}else return null}}return g}function s(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let b=g.mapping,S=b===i.EquirectangularReflectionMapping||b===i.EquirectangularRefractionMapping,L=b===i.CubeReflectionMapping||b===i.CubeRefractionMapping;if(S||L){let u=t.get(g),d=u!==void 0?u.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==d)return a===null&&(a=new ei(e)),u=S?a.fromEquirectangular(g,u):a.fromCubemap(g,u),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),u.texture;if(u!==void 0)return u.texture;{let E=g.image;return S&&E&&E.height>0||L&&E&&p(E)?(a===null&&(a=new ei(e)),u=S?a.fromEquirectangular(g):a.fromCubemap(g),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),g.addEventListener("dispose",M),u.texture):null}}}return g}function f(g,b){return b===i.EquirectangularReflectionMapping?g.mapping=i.CubeReflectionMapping:b===i.EquirectangularRefractionMapping&&(g.mapping=i.CubeRefractionMapping),g}function p(g){let b=0,S=6;for(let L=0;L<S;L++)g[L]!==void 0&&b++;return b===S}function _(g){let b=g.target;b.removeEventListener("dispose",_);let S=n.get(b);S!==void 0&&(n.delete(b),S.dispose())}function M(g){let b=g.target;b.removeEventListener("dispose",M);let S=t.get(b);S!==void 0&&(t.delete(b),S.dispose())}function A(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:A}}function Bf(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function Gf(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(S=>delete r[S]);function f(S){p(S.target)}function p(S){S.index!==null&&n.remove(S.index);for(let u in S.attributes)n.remove(S.attributes[u]);S.removeEventListener("dispose",f),delete r[S.id],s.unregister(S);let L=o.get(S);L&&(n.remove(L),o.delete(S)),a.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function _(S,L){return r[L.id]!==void 0||(L.addEventListener("dispose",f),r[L.id]=new WeakRef(L),s.register(L,L.id,L),t.memory.geometries++),L}function M(S){let L=S.attributes;for(let u in L)n.update(L[u],e.ARRAY_BUFFER)}function A(S){let L=S.index,u=S.attributes.position,d=0;if(u===void 0)return;let E=L!==null?L.count:u.count-1,y=u.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,w=new y(Math.ceil(E/3)*6,1),R=w.array;if(L!==null){let c=L.array;d=L.version;for(let v=0,U=0;v<E;v+=3){let P=c[v+0],F=c[v+1],Y=c[v+2];R[U++]=P,R[U++]=F,R[U++]=F,R[U++]=Y,R[U++]=Y,R[U++]=P}}else{d=u.version;for(let c=0,v=0;c<E;c+=3){let U=c+0,P=c+1,F=c+2;R[v++]=U,R[v++]=P,R[v++]=P,R[v++]=F,R[v++]=F,R[v++]=U}}w.version=d;let x=o.get(S);x&&n.remove(x),o.set(S,w)}function g(S){let L=o.get(S);if(L){let u=S.index;u!==null&&L.version<u.version&&A(S)}else A(S);return o.get(S)}function b(){for(let S in r){let L=r[S].deref();L!==void 0&&p(L)}}return{get:_,update:M,getWireframeAttribute:g,dispose:b}}function Vf(e,n,t){let a;function r(A){a=A}let o,s;function f(A){o=A.type,s=A.bytesPerElement}function p(A,g){e.drawElements(a,g,o,A*s),t.update(g,a,1)}function _(A,g,b){b!==0&&(e.drawElementsInstanced(a,g,o,A*s,b),t.update(g,a,b))}function M(A,g,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,g,0,o,A,0,b);let L=0;for(let u=0;u<b;u++)L+=g[u];t.update(L,a,1)}this.setMode=r,this.setIndex=f,this.render=p,this.renderInstances=_,this.renderMultiDraw=M}function kf(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,f){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=f*(o/3);break;case e.LINES:t.lines+=f*(o/2);break;case e.LINE_STRIP:t.lines+=f*(o-1);break;case e.LINE_LOOP:t.lines+=f*o;break;case e.POINTS:t.points+=f*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function zf(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,f,p){let _=s.morphTargetInfluences,M=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,A=M!==void 0?M.length:0,g=a.get(f);if(g===void 0||g.count!==A){let U=function(){c.dispose(),a.delete(f),f.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let b=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,L=f.morphAttributes.color!==void 0,u=f.morphAttributes.position||[],d=f.morphAttributes.normal||[],E=f.morphAttributes.color||[],y=0;b===!0&&(y=1),S===!0&&(y=2),L===!0&&(y=3);let w=f.attributes.position.count*y,R=1;w>n.maxTextureSize&&(R=Math.ceil(w/n.maxTextureSize),w=n.maxTextureSize);let x=new Float32Array(w*R*4*A),c=new i.DataArrayTexture(x,w,R,A);c.type=i.FloatType,c.needsUpdate=!0;let v=y*4;for(let P=0;P<A;P++){let F=u[P],Y=d[P],B=E[P],q=w*R*4*P;for(let k=0;k<F.count;k++){let Q=k*v;b===!0&&(r.fromBufferAttribute(F,k),x[q+Q+0]=r.x,x[q+Q+1]=r.y,x[q+Q+2]=r.z,x[q+Q+3]=0),S===!0&&(r.fromBufferAttribute(Y,k),x[q+Q+4]=r.x,x[q+Q+5]=r.y,x[q+Q+6]=r.z,x[q+Q+7]=0),L===!0&&(r.fromBufferAttribute(B,k),x[q+Q+8]=r.x,x[q+Q+9]=r.y,x[q+Q+10]=r.z,x[q+Q+11]=B.itemSize===4?r.w:1)}}g={count:A,texture:c,size:new i.Vector2(w,R)},a.set(f,g),f.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let b=0;for(let L=0;L<_.length;L++)b+=_[L];let S=f.morphTargetsRelative?1:1-b;p.getUniforms().setValue(e,"morphTargetBaseInfluence",S),p.getUniforms().setValue(e,"morphTargetInfluences",_)}p.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:o}}function Wf(e,n,t,a,r){let o=new WeakMap;function s(_){let M=r.render.frame,A=_.geometry,g=n.get(_,A);if(o.get(g)!==M&&(n.update(g),o.set(g,M)),_.isInstancedMesh&&(_.hasEventListener("dispose",p)===!1&&_.addEventListener("dispose",p),o.get(_)!==M&&(t.update(_.instanceMatrix,e.ARRAY_BUFFER),_.instanceColor!==null&&t.update(_.instanceColor,e.ARRAY_BUFFER),o.set(_,M))),_.isSkinnedMesh){let b=_.skeleton;o.get(b)!==M&&(b.update(),o.set(b,M))}return g}function f(){o=new WeakMap}function p(_){let M=_.target;M.removeEventListener("dispose",p),a.releaseStatesOfObject(M),t.remove(M.instanceMatrix),M.instanceColor!==null&&t.remove(M.instanceColor)}return{update:s,dispose:f}}var Xf={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function qf(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,_=null,M=new i.BufferGeometry;M.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),M.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let A=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new i.Mesh(M,A),b=new i.OrthographicCamera(-1,1,1,-1,0,1),S=null,L=null,u=!1,d,E=null,y=[],w=!1,R=performance.now();this.setSize=function(x,c){s.setSize(x,c),f!==null&&f.setSize(x,c),p!==null&&p.setSize(x,c);for(let v=0;v<y.length;v++){let U=y[v];U.setSize&&U.setSize(x,c)}},this.setEffects=function(x){y=x,w=y.length>0&&y[0].isRenderPass===!0;let c=s.width,v=s.height;y.length>0&&f===null&&(f=new i.WebGLRenderTarget(c,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),p=new i.WebGLRenderTarget(c,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let U=r===!0&&y.some(P=>P.needsDepthTexture===!0);U!==(s.depthTexture!==null)&&(U===!0&&_===null&&(_=new i.DepthTexture(c,v),o===!0&&(_.format=i.DepthStencilFormat,_.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=U?_:null,s.resolveDepthBuffer=U,s.storeMultisampledDepthBuffer=U);for(let P=0;P<y.length;P++){let F=y[P];F.setSize&&F.setSize(c,v),U&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(_)}},this.begin=function(x,c){if(u||x.toneMapping===i.NoToneMapping&&y.length===0)return!1;if(E=c,c!==null){let v=c.width,U=c.height;(s.width!==v||s.height!==U)&&this.setSize(v,U)}return w===!1&&x.setRenderTarget(s),d=x.toneMapping,x.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return w},this.end=function(x){x.toneMapping=d,u=!0;let c=performance.now(),v=(c-R)/1e3;R=c;let U=s,P=f;for(let F=0;F<y.length;F++){let Y=y[F];Y.enabled!==!1&&(Y.render(x,P,U,v),Y.needsSwap!==!1&&(U=P,P=P===f?p:f))}if(S!==x.outputColorSpace||L!==x.toneMapping){S=x.outputColorSpace,L=x.toneMapping,A.defines={},i.ColorManagement.getTransfer(S)===i.SRGBTransfer&&(A.defines.SRGB_TRANSFER="");let F=Xf[L];F&&(A.defines[F]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=U.texture,x.setRenderTarget(E),x.render(g,b),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){s.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),_!==null&&_.dispose(),M.dispose(),A.dispose()}}var no=new i.Texture,io=new i.DepthTexture(1,1),ao=new i.CubeDepthTexture(1),ro=new i.DataArrayTexture,oo=new i.Data3DTexture,so=new i.CubeTexture,Nr=[],Fr=[],Or=new Float32Array(16),Hr=new Float32Array(9),Br=new Float32Array(4);function ni(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=Nr[r];if(o===void 0&&(o=new Float32Array(r),Nr[r]=o),n!==0){a.toArray(o,0);for(let s=1,f=0;s!==n;++s)f+=t,e[s].toArray(o,f)}return o}function Gt(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function Vt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function Bi(e,n){let t=Fr[n];t===void 0&&(t=new Int32Array(n),Fr[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function Yf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function $f(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Gt(t,n))return;e.uniform2fv(this.addr,n),Vt(t,n)}}function Kf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Gt(t,n))return;e.uniform3fv(this.addr,n),Vt(t,n)}}function Zf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Gt(t,n))return;e.uniform4fv(this.addr,n),Vt(t,n)}}function Qf(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Gt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Vt(t,n)}else{if(Gt(t,a))return;Br.set(a),e.uniformMatrix2fv(this.addr,!1,Br),Vt(t,a)}}function jf(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Gt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Vt(t,n)}else{if(Gt(t,a))return;Hr.set(a),e.uniformMatrix3fv(this.addr,!1,Hr),Vt(t,a)}}function Jf(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Gt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Vt(t,n)}else{if(Gt(t,a))return;Or.set(a),e.uniformMatrix4fv(this.addr,!1,Or),Vt(t,a)}}function ed(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function td(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Gt(t,n))return;e.uniform2iv(this.addr,n),Vt(t,n)}}function nd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Gt(t,n))return;e.uniform3iv(this.addr,n),Vt(t,n)}}function id(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Gt(t,n))return;e.uniform4iv(this.addr,n),Vt(t,n)}}function ad(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function rd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Gt(t,n))return;e.uniform2uiv(this.addr,n),Vt(t,n)}}function od(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Gt(t,n))return;e.uniform3uiv(this.addr,n),Vt(t,n)}}function sd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Gt(t,n))return;e.uniform4uiv(this.addr,n),Vt(t,n)}}function Gi(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function ld(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=Gi(io):o=no,t.setTexture2D(n||o,r)}function cd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||oo,r)}function fd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Gi(ao):o=so,t.setTextureCube(n||o,r)}function dd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||ro,r)}function ud(e){switch(e){case 5126:return Yf;case 35664:return $f;case 35665:return Kf;case 35666:return Zf;case 35674:return Qf;case 35675:return jf;case 35676:return Jf;case 5124:case 35670:return ed;case 35667:case 35671:return td;case 35668:case 35672:return nd;case 35669:case 35673:return id;case 5125:return ad;case 36294:return rd;case 36295:return od;case 36296:return sd;case 35678:case 36198:case 36298:case 36306:case 35682:return ld;case 35679:case 36299:case 36307:return cd;case 35680:case 36300:case 36308:case 36293:return fd;case 36289:case 36303:case 36311:case 36292:return dd}}function pd(e,n){e.uniform1fv(this.addr,n)}function hd(e,n){let t=ni(n,this.size,2);e.uniform2fv(this.addr,t)}function md(e,n){let t=ni(n,this.size,3);e.uniform3fv(this.addr,t)}function gd(e,n){let t=ni(n,this.size,4);e.uniform4fv(this.addr,t)}function _d(e,n){let t=ni(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function vd(e,n){let t=ni(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Ed(e,n){let t=ni(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function xd(e,n){e.uniform1iv(this.addr,n)}function Md(e,n){e.uniform2iv(this.addr,n)}function Sd(e,n){e.uniform3iv(this.addr,n)}function Td(e,n){e.uniform4iv(this.addr,n)}function Rd(e,n){e.uniform1uiv(this.addr,n)}function Ad(e,n){e.uniform2uiv(this.addr,n)}function bd(e,n){e.uniform3uiv(this.addr,n)}function wd(e,n){e.uniform4uiv(this.addr,n)}function yd(e,n,t){let a=this.cache,r=n.length,o=Bi(t,r);Gt(a,o)||(e.uniform1iv(this.addr,o),Vt(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=Gi(io):s=no;for(let f=0;f!==r;++f)t.setTexture2D(n[f]||s,o[f])}function Cd(e,n,t){let a=this.cache,r=n.length,o=Bi(t,r);Gt(a,o)||(e.uniform1iv(this.addr,o),Vt(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||oo,o[s])}function Ld(e,n,t){let a=this.cache,r=n.length,o=Bi(t,r);Gt(a,o)||(e.uniform1iv(this.addr,o),Vt(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Gi(ao):s=so;for(let f=0;f!==r;++f)t.setTextureCube(n[f]||s,o[f])}function Pd(e,n,t){let a=this.cache,r=n.length,o=Bi(t,r);Gt(a,o)||(e.uniform1iv(this.addr,o),Vt(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||ro,o[s])}function Dd(e){switch(e){case 5126:return pd;case 35664:return hd;case 35665:return md;case 35666:return gd;case 35674:return _d;case 35675:return vd;case 35676:return Ed;case 5124:case 35670:return xd;case 35667:case 35671:return Md;case 35668:case 35672:return Sd;case 35669:case 35673:return Td;case 5125:return Rd;case 36294:return Ad;case 36295:return bd;case 36296:return wd;case 35678:case 36198:case 36298:case 36306:case 35682:return yd;case 35679:case 36299:case 36307:return Cd;case 35680:case 36300:case 36308:case 36293:return Ld;case 36289:case 36303:case 36311:case 36292:return Pd}}var Aa=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=ud(t.type)}},ba=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dd(t.type)}},wa=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let f=r[o];f.setValue(n,t[f.id],a)}}},Sa=/(\w+)(\])?(\[|\.)?/g;function Gr(e,n){e.seq.push(n),e.map[n.id]=n}function Id(e,n,t){let a=e.name,r=a.length;for(Sa.lastIndex=0;;){let o=Sa.exec(a),s=Sa.lastIndex,f=o[1],p=o[2]==="]",_=o[3];if(p&&(f=f|0),_===void 0||_==="["&&s+2===r){Gr(t,_===void 0?new Aa(f,e,n):new ba(f,e,n));break}else{let A=t.map[f];A===void 0&&(A=new wa(f),Gr(t,A)),t=A}}}var Jn=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let f=n.getActiveUniform(t,s),p=n.getUniformLocation(t,f.name);Id(f,p,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let f=t[o],p=a[f.id];p.needsUpdate!==!1&&f.setValue(n,p.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function Vr(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var Ud=37297,Nd=0;function Fd(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let f=s+1;a.push(`${f===n?">":" "} ${f}: ${t[s]}`)}return a.join(`
`)}var kr=new i.Matrix3;function Od(e){i.ColorManagement._getMatrix(kr,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${kr.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function zr(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let f=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Fd(e.getShaderSource(n),f)}else return o}function Hd(e,n){let t=Od(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bd={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function Gd(e,n){let t=Bd[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ni=new i.Vector3;function Vd(){i.ColorManagement.getLuminanceCoefficients(Ni);let e=Ni.x.toFixed(4),n=Ni.y.toFixed(4),t=Ni.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pi).join(`
`)}function zd(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function Wd(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,f=1;o.type===e.FLOAT_MAT2&&(f=2),o.type===e.FLOAT_MAT3&&(f=3),o.type===e.FLOAT_MAT4&&(f=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:f}}return t}function pi(e){return e!==""}function Wr(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Xr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Xd=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(e){return e.replace(Xd,qd)}function qd(e,n){let t=it[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ya(t)}var Yd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qr(e){return e.replace(Yd,$d)}function $d(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Yr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var Kd={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function Zd(e){return Kd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qd={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function jd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Qd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jd={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function eu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Jd[e.combine]||"ENVMAP_BLENDING_NONE"}function tu(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,f=t.fragmentShader,p=Zd(t),_=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",M=jd(t),A=eu(t),g=kd(t),b=zd(o),S=r.createProgram(),L,u,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(L=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(pi).join(`
`),L.length>0&&(L+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(pi).join(`
`),u.length>0&&(u+=`
`)):(L=[Yr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+M:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pi).join(`
`),u=[Yr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.envMap?"#define "+M:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?it.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?Gd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Hd("linearToOutputTexel",t.outputColorSpace),Vd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pi).join(`
`)),s=ya(s),s=Wr(s,t),s=Xr(s,t),f=ya(f),f=Wr(f,t),f=Xr(f,t),s=qr(s),f=qr(f),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,L=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,u=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=d+L+s,y=d+u+f,w=Vr(r,r.VERTEX_SHADER,E),R=Vr(r,r.FRAGMENT_SHADER,y);r.attachShader(S,w),r.attachShader(S,R),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function x(P){if(e.debug.checkShaderErrors){let F=r.getProgramInfoLog(S)||"",Y=r.getShaderInfoLog(w)||"",B=r.getShaderInfoLog(R)||"",q=F.trim(),k=Y.trim(),Q=B.trim(),V=!0,Z=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,w,R);else{let $=zr(r,w,"vertex"),N=zr(r,R,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+$+`
`+N)}else q!==""?(0,i.warn)("WebGLProgram: Program Info Log:",q):(k===""||Q==="")&&(Z=!1);Z&&(P.diagnostics={runnable:V,programLog:q,vertexShader:{log:k,prefix:L},fragmentShader:{log:Q,prefix:u}})}r.deleteShader(w),r.deleteShader(R),c=new Jn(r,S),v=Wd(r,S)}let c;this.getUniforms=function(){return c===void 0&&x(this),c};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(S,Ud)),U},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nd++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=R,this}var nu=0,Ca=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new La(n),t.set(n,a)),a}},La=class{constructor(n){this.id=nu++,this.code=n,this.usedTimes=0}};function iu(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function au(e,n,t,a,r,o){let s=new i.Layers,f=new Ca,p=new Set,_=[],M=new Map,A=a.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(c){return p.add(c),c===0?"uv":`uv${c}`}function S(c,v,U,P,F,Y){let B=P.fog,q=F.geometry,k=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?P.environment:null,Q=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,V=n.get(c.envMap||k,Q),Z=g[c.type],$=a.precision;c.precision!==null&&($=a.getMaxPrecision(c.precision),$!==c.precision&&(0,i.warn)("WebGLProgram.getParameters:",c.precision,"not supported, using",$,"instead."));let N=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,G=N!==void 0?N.length:0,te=0;q.morphAttributes.position!==void 0&&(te=1),q.morphAttributes.normal!==void 0&&(te=2),q.morphAttributes.color!==void 0&&(te=3);let he,H,ne,ce;if(Z){let Se=Rn[Z];he=Se.vertexShader,H=Se.fragmentShader}else{he=c.vertexShader,H=c.fragmentShader;let Se=f.getVertexShaderStage(c),nt=f.getFragmentShaderStage(c);f.update(c,Se,nt),ne=Se.id,ce=nt.id}let se=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Ae=F.isInstancedMesh===!0,Qe=F.isBatchedMesh===!0,we=!!c.map,Xe=!!c.matcap,pt=!!V,je=pt&&V.isPMREMTexture===!0,Ee=!!c.aoMap,Le=!!c.lightMap,ye=!!c.bumpMap&&c.wireframe===!1,De=!!c.normalMap,$e=!!c.displacementMap,He=!!c.emissiveMap,tt=!!c.metalnessMap,yt=!!c.roughnessMap,Ct=c.anisotropy>0,I=c.clearcoat>0,Ke=c.diffuseRoughness>0,ft=c.dispersion>0,xt=c.retroreflectivity>0,me=c.iridescence>0,Ht=c.sheen>0,ze=c.transmission>0,Ze=Ct&&!!c.anisotropyMap,T=I&&!!c.clearcoatMap,h=I&&!!c.clearcoatNormalMap,z=I&&!!c.clearcoatRoughnessMap,ae=Ke&&!!c.diffuseRoughnessMap,ie=me&&!!c.iridescenceMap,de=me&&!!c.iridescenceThicknessMap,ge=Ht&&!!c.sheenColorMap,J=Ht&&!!c.sheenRoughnessMap,ee=!!c.specularMap,ue=!!c.specularColorMap,Pe=!!c.specularIntensityMap,D=ze&&!!c.transmissionMap,j=ze&&!!c.thicknessMap,re=!!c.gradientMap,fe=!!c.alphaMap,xe=c.alphaTest>0,Me=!!c.alphaHash,We=!!c.extensions,oe=i.NoToneMapping;c.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(oe=e.toneMapping);let et=je?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Be={shaderID:Z,shaderType:c.type,shaderName:c.name,vertexShader:he,fragmentShader:H,defines:c.defines,customVertexShaderID:ne,customFragmentShaderID:ce,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:$,batching:Qe,batchingColor:Qe&&F._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&F.instanceColor!==null,instancingMorph:Ae&&F.morphTexture!==null,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:we,matcap:Xe,envMap:pt,envMapMode:pt&&V.mapping,envMapPMREM:je,envMapMaxLod:je?et.length-1:null,envMapSize:je?et[0].width:null,aoMap:Ee,lightMap:Le,bumpMap:ye,normalMap:De,displacementMap:$e,emissiveMap:He,normalMapObjectSpace:De&&c.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:De&&c.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:De&&c.normalMapType===i.TangentSpaceNormalMap&&iu(c.normalMap.format),metalnessMap:tt,roughnessMap:yt,anisotropy:Ct,anisotropyMap:Ze,clearcoat:I,clearcoatMap:T,clearcoatNormalMap:h,clearcoatRoughnessMap:z,diffuseRoughness:Ke,diffuseRoughnessMap:ae,dispersion:ft,retroreflection:xt,iridescence:me,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Ht,sheenColorMap:ge,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ue,specularIntensityMap:Pe,transmission:ze,transmissionMap:D,thicknessMap:j,gradientMap:re,opaque:c.transparent===!1&&c.blending===i.NormalBlending&&c.alphaToCoverage===!1,alphaMap:fe,alphaTest:xe,alphaHash:Me,combine:c.combine,mapUv:we&&b(c.map.channel),aoMapUv:Ee&&b(c.aoMap.channel),lightMapUv:Le&&b(c.lightMap.channel),bumpMapUv:ye&&b(c.bumpMap.channel),normalMapUv:De&&b(c.normalMap.channel),displacementMapUv:$e&&b(c.displacementMap.channel),emissiveMapUv:He&&b(c.emissiveMap.channel),metalnessMapUv:tt&&b(c.metalnessMap.channel),roughnessMapUv:yt&&b(c.roughnessMap.channel),anisotropyMapUv:Ze&&b(c.anisotropyMap.channel),clearcoatMapUv:T&&b(c.clearcoatMap.channel),clearcoatNormalMapUv:h&&b(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&b(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&b(c.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&b(c.iridescenceMap.channel),iridescenceThicknessMapUv:de&&b(c.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&b(c.sheenColorMap.channel),sheenRoughnessMapUv:J&&b(c.sheenRoughnessMap.channel),specularMapUv:ee&&b(c.specularMap.channel),specularColorMapUv:ue&&b(c.specularColorMap.channel),specularIntensityMapUv:Pe&&b(c.specularIntensityMap.channel),transmissionMapUv:D&&b(c.transmissionMap.channel),thicknessMapUv:j&&b(c.thicknessMap.channel),alphaMapUv:fe&&b(c.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(De||Ct),vertexNormals:!!q.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(we||fe),fog:!!B,useFog:c.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||q.attributes.normal===void 0&&De===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:te,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Se=>Se.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:oe,decodeVideoTexture:we&&c.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(c.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:He&&c.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(c.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===i.DoubleSide,flipSided:c.side===i.BackSide,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:We&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&c.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Be.vertexUv1s=p.has(1),Be.vertexUv2s=p.has(2),Be.vertexUv3s=p.has(3),p.clear(),Be}function L(c){let v=[];if(c.shaderID?v.push(c.shaderID):(v.push(c.customVertexShaderID),v.push(c.customFragmentShaderID)),c.defines!==void 0)for(let U in c.defines)v.push(U),v.push(c.defines[U]);return c.isRawShaderMaterial===!1&&(u(v,c),d(v,c)),v.push(c.customProgramCacheKey),v.join()}function u(c,v){c.push(v.precision),c.push(v.outputColorSpace),c.push(v.envMapMode),c.push(v.envMapPMREM),c.push(v.envMapMaxLod),c.push(v.envMapSize),c.push(v.mapUv),c.push(v.alphaMapUv),c.push(v.lightMapUv),c.push(v.aoMapUv),c.push(v.bumpMapUv),c.push(v.normalMapUv),c.push(v.displacementMapUv),c.push(v.emissiveMapUv),c.push(v.metalnessMapUv),c.push(v.roughnessMapUv),c.push(v.anisotropyMapUv),c.push(v.clearcoatMapUv),c.push(v.clearcoatNormalMapUv),c.push(v.clearcoatRoughnessMapUv),c.push(v.diffuseRoughnessMapUv),c.push(v.iridescenceMapUv),c.push(v.iridescenceThicknessMapUv),c.push(v.sheenColorMapUv),c.push(v.sheenRoughnessMapUv),c.push(v.specularMapUv),c.push(v.specularColorMapUv),c.push(v.specularIntensityMapUv),c.push(v.transmissionMapUv),c.push(v.thicknessMapUv),c.push(v.combine),c.push(v.fogExp2),c.push(v.sizeAttenuation),c.push(v.morphTargetsCount),c.push(v.numSunLights),c.push(v.numDirLights),c.push(v.numPointLights),c.push(v.numSpotLights),c.push(v.numSpotLightMaps),c.push(v.numHemiLights),c.push(v.numRectAreaLights),c.push(v.numSunLightShadows),c.push(v.numDirLightShadows),c.push(v.numPointLightShadows),c.push(v.numSpotLightShadows),c.push(v.numSpotLightShadowsWithMaps),c.push(v.numLightProbeGrids),c.push(v.shadowMapType),c.push(v.toneMapping),c.push(v.numClippingPlanes),c.push(v.numClipIntersection),c.push(v.depthPacking)}function d(c,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),c.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),c.push(s.mask)}function E(c){let v=g[c.type],U;if(v){let P=Rn[v];U=i.UniformsUtils.clone(P.uniforms)}else U=c.uniforms;return U}function y(c,v){let U=M.get(v);return U!==void 0?++U.usedTimes:(U=new tu(e,v,c,r),_.push(U),M.set(v,U)),U}function w(c){if(--c.usedTimes===0){let v=_.indexOf(c);_[v]=_[_.length-1],_.pop(),M.delete(c.cacheKey),c.destroy()}}function R(c){f.remove(c)}function x(){f.dispose()}return{getParameters:S,getProgramCacheKey:L,getUniforms:E,acquireProgram:y,releaseProgram:w,releaseShaderCache:R,programs:_,dispose:x}}function ru(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let f=e.get(s);return f===void 0&&(f={},e.set(s,f)),f}function a(s){e.delete(s)}function r(s,f,p){e.get(s)[f]=p}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function ou(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function $r(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Kr(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(g){let b=0;return g.isInstancedMesh&&(b+=2),g.isSkinnedMesh&&(b+=1),b}function f(g,b,S,L,u,d){let E=e[n];return E===void 0?(E={id:g.id,object:g,geometry:b,material:S,materialVariant:s(g),groupOrder:L,renderOrder:g.renderOrder,z:u,group:d},e[n]=E):(E.id=g.id,E.object=g,E.geometry=b,E.material=S,E.materialVariant=s(g),E.groupOrder=L,E.renderOrder=g.renderOrder,E.z=u,E.group=d),n++,E}function p(g,b,S,L,u,d,E){E.reversedDepth===!0&&(u=-u);let y=f(g,b,S,L,u,d);S.transmission>0?a.push(y):S.transparent===!0?r.push(y):t.push(y)}function _(g,b,S,L,u,d){let E=f(g,b,S,L,u,d);S.transmission>0?a.unshift(E):S.transparent===!0?r.unshift(E):t.unshift(E)}function M(g,b){t.length>1&&t.sort(g||ou),a.length>1&&a.sort(b||$r),r.length>1&&r.sort(b||$r)}function A(){for(let g=n,b=e.length;g<b;g++){let S=e[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:p,unshift:_,finish:A,sort:M}}function su(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new Kr,e.set(a,[s])):r>=o.length?(s=new Kr,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function lu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function cu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var fu=0;function du(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function uu(e){let n=new lu,t=cu(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function f(_){let M=0,A=0,g=0,b=0,S=0,L=0,u=0,d=0,E=0,y=0,w=0,R=0,x=0,c=0,v=0,U=0;_.sort(du);for(let F=0,Y=_.length;F<Y;F++){let B=_[F],q=B.color,k=B.intensity,Q=B.distance,V=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===i.RGFormat?V=B.shadow.map.texture:V=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)M+=q.r*k,A+=q.g*k,g+=q.b*k;else if(B.isSunLight){let Z=n.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let $=B.shadow,N=t.get(B);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),a.sunShadow[S]=N,a.sunShadowMap[S]=V;let G=$.getViewportCount();for(let te=0;te<G;te++)a.sunShadowMatrix[L+te]=$.getMatrix(te),a.sunShadowCascade[L+te]=$._cascadeData[te];L+=G,S++}a.sun[b]=Z,b++}else if(B.isDirectionalLight){let Z=n.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let $=B.shadow,N=t.get(B);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,a.directionalShadow[u]=N,a.directionalShadowMap[u]=V,a.directionalShadowMatrix[u]=B.shadow.matrix,R++}a.directional[u]=Z,u++}else if(B.isSpotLight){let Z=n.get(B);Z.position.setFromMatrixPosition(B.matrixWorld),Z.color.copy(q).multiplyScalar(k),Z.distance=Q,Z.coneCos=Math.cos(B.angle),Z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Z.decay=B.decay,a.spot[E]=Z;let $=B.shadow;if(B.map&&(a.spotLightMap[v]=B.map,v++,$.updateMatrices(B),B.castShadow&&U++),a.spotLightMatrix[E]=$.matrix,B.castShadow){let N=t.get(B);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,a.spotShadow[E]=N,a.spotShadowMap[E]=V,c++}E++}else if(B.isRectAreaLight){let Z=n.get(B);Z.color.copy(q).multiplyScalar(k),Z.halfWidth.set(B.width*.5,0,0),Z.halfHeight.set(0,B.height*.5,0),a.rectArea[y]=Z,y++}else if(B.isPointLight){let Z=n.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),Z.distance=B.distance,Z.decay=B.decay,B.castShadow){let $=B.shadow,N=t.get(B);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,N.shadowCameraNear=$.camera.near,N.shadowCameraFar=$.camera.far,a.pointShadow[d]=N,a.pointShadowMap[d]=V,a.pointShadowMatrix[d]=B.shadow.matrix,x++}a.point[d]=Z,d++}else if(B.isHemisphereLight){let Z=n.get(B);Z.skyColor.copy(B.color).multiplyScalar(k),Z.groundColor.copy(B.groundColor).multiplyScalar(k),a.hemi[w]=Z,w++}}y>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Te.LTC_FLOAT_1,a.rectAreaLTC2=Te.LTC_FLOAT_2):(a.rectAreaLTC1=Te.LTC_HALF_1,a.rectAreaLTC2=Te.LTC_HALF_2)),a.ambient[0]=M,a.ambient[1]=A,a.ambient[2]=g;let P=a.hash;(P.sunLength!==b||P.directionalLength!==u||P.pointLength!==d||P.spotLength!==E||P.rectAreaLength!==y||P.hemiLength!==w||P.numSunShadows!==S||P.numDirectionalShadows!==R||P.numPointShadows!==x||P.numSpotShadows!==c||P.numSpotMaps!==v)&&(a.sun.length=b,a.directional.length=u,a.spot.length=E,a.rectArea.length=y,a.point.length=d,a.hemi.length=w,a.sunShadow.length=S,a.sunShadowMap.length=S,a.sunShadowMatrix.length=L,a.sunShadowCascade.length=L,a.directionalShadow.length=R,a.directionalShadowMap.length=R,a.directionalShadowMatrix.length=R,a.pointShadow.length=x,a.pointShadowMap.length=x,a.pointShadowMatrix.length=x,a.spotShadow.length=c,a.spotShadowMap.length=c,a.spotLightMatrix.length=c+v-U,a.spotLightMap.length=v,a.numSpotLightShadowsWithMaps=U,P.sunLength=b,P.directionalLength=u,P.pointLength=d,P.spotLength=E,P.rectAreaLength=y,P.hemiLength=w,P.numSunShadows=S,P.numDirectionalShadows=R,P.numPointShadows=x,P.numSpotShadows=c,P.numSpotMaps=v,a.version=fu++)}function p(_,M){let A=0,g=0,b=0,S=0,L=0,u=0,d=M.matrixWorldInverse;for(let E=0,y=_.length;E<y;E++){let w=_[E];if(w.isSunLight){let R=a.sun[A];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(d),A++}else if(w.isDirectionalLight){let R=a.directional[g];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),g++}else if(w.isSpotLight){let R=a.spot[S];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),S++}else if(w.isRectAreaLight){let R=a.rectArea[L];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(d),s.identity(),o.copy(w.matrixWorld),o.premultiply(d),s.extractRotation(o),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),L++}else if(w.isPointLight){let R=a.point[b];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(d),b++}else if(w.isHemisphereLight){let R=a.hemi[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(d),u++}}}return{setup:f,setupView:p,state:a}}function Zr(e){let n=new uu(e),t=[],a=[],r=[];function o(A){M.camera=A,t.length=0,a.length=0,r.length=0}function s(A){A.isLightProbeGrid?r.push(A):t.push(A)}function f(A){a.push(A)}function p(){n.setup(t),r.sort((A,g)=>A.priority-g.priority||A.id-g.id)}function _(A){n.setupView(t,A)}let M={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:M,setupLights:p,setupLightsView:_,pushLight:s,pushShadow:f}}function pu(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),f;return s===void 0?(f=new Zr(e),n.set(r,[f])):o>=s.length?(f=new Zr(e),s.push(f)):f=s[o],f}function a(){n=new WeakMap}return{get:t,dispose:a}}var hu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mu=`uniform sampler2D shadow_pass;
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
}`,gu=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],_u=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],Qr=new i.Matrix4,ui=new i.Vector3,Ta=new i.Vector3;function vu(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,f=new i.MeshDepthMaterial,p=new i.MeshDistanceMaterial,_={},M=t.maxTextureSize,A={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},g=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:hu,fragmentShader:mu}),b=g.clone();b.defines.HORIZONTAL_PASS=1;let S=new i.BufferGeometry;S.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new i.Mesh(S,g),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let d=this.type;this.render=function(x,c,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||x.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let U=e.getRenderTarget(),P=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(i.NoBlending),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let B=d!==this.type;B&&c.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(k=>k.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,k=x.length;q<k;q++){let Q=x[q],V=Q.shadow;if(V===void 0){(0,i.warn)("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Z=V.getFrameExtents();r.multiply(Z),o.copy(V.mapSize),(r.x>M||r.y>M)&&(r.x>M&&(o.x=Math.floor(M/Z.x),r.x=o.x*Z.x,V.mapSize.x=o.x),r.y>M&&(o.y=Math.floor(M/Z.y),r.y=o.y*Z.y,V.mapSize.y=o.y));let $=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===i.VSMShadowMap){if(Q.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=i.DepthFormat,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=i.NearestFilter,V.map.depthTexture.magFilter=i.NearestFilter}else Q.isPointLight?(V.map=new hi(r.x),V.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(V.map=new i.WebGLRenderTarget(r.x,r.y),V.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(V.map.depthTexture.compareFunction=$?i.GreaterEqualCompare:i.LessEqualCompare,V.map.depthTexture.minFilter=i.LinearFilter,V.map.depthTexture.magFilter=i.LinearFilter):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=i.NearestFilter,V.map.depthTexture.magFilter=i.NearestFilter);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let N=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,v);let G=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:v.layers;for(let te=0;te<N;te++){let he=V.getCamera(te);if(Q.isPointLight){let H=V.camera,ne=V.matrix,ce=Q.distance||H.far;ce!==H.far&&(H.far=ce,H.updateProjectionMatrix()),ui.setFromMatrixPosition(Q.matrixWorld),H.position.copy(ui),Ta.copy(H.position),Ta.add(gu[te]),H.up.copy(_u[te]),H.lookAt(Ta),H.updateMatrixWorld(),ne.makeTranslation(-ui.x,-ui.y,-ui.z),Qr.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Qr,H.coordinateSystem,H.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,te),e.clear();else{te===0&&(e.setRenderTarget(V.map),e.clear());let H=V.getViewport(te);s.set(o.x*H.x,o.y*H.y,o.x*H.z,o.y*H.w),Y.viewport(s)}a=V.getFrustum(te),w(c,v,he,Q,G,this.type)}V.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&E(V,v),V.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(U,P,F)};function E(x,c){let v=n.update(L);g.defines.VSM_SAMPLES!==x.blurSamples&&(g.defines.VSM_SAMPLES=x.blurSamples,b.defines.VSM_SAMPLES=x.blurSamples,g.needsUpdate=!0,b.needsUpdate=!0),x.mapPass===null?x.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),g.uniforms.shadow_pass.value=x.map.depthTexture,g.uniforms.resolution.value.set(x.map.width,x.map.height),g.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(c,null,v,g,L,null),b.uniforms.shadow_pass.value=x.mapPass.texture,b.uniforms.resolution.value.set(x.map.width,x.map.height),b.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(c,null,v,b,L,null)}function y(x,c,v,U){let P=null,F=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)P=F;else if(P=v.isPointLight===!0?p:f,e.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let Y=P.uuid,B=c.uuid,q=_[Y];q===void 0&&(q={},_[Y]=q);let k=q[B];k===void 0&&(k=P.clone(),q[B]=k,c.addEventListener("dispose",R)),P=k}if(P.visible=c.visible,P.wireframe=c.wireframe,U===i.VSMShadowMap?P.side=c.shadowSide!==null?c.shadowSide:c.side:P.side=c.shadowSide!==null?c.shadowSide:A[c.side],P.alphaMap=c.alphaMap,P.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,P.map=c.map,P.clipShadows=c.clipShadows,P.clippingPlanes=c.clippingPlanes,P.clipIntersection=c.clipIntersection,P.displacementMap=c.displacementMap,P.displacementScale=c.displacementScale,P.displacementBias=c.displacementBias,P.wireframeLinewidth=c.wireframeLinewidth,P.linewidth=c.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Y=e.properties.get(P);Y.light=v}return P}function w(x,c,v,U,P,F){if(x.visible===!1)return;if(x.layers.test(P)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&F===i.VSMShadowMap)&&(!x.frustumCulled||x.intersectsFrustum(a))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let q=n.update(x),k=x.material;if(Array.isArray(k)){let Q=q.groups;for(let V=0,Z=Q.length;V<Z;V++){let $=Q[V],N=k[$.materialIndex];if(N&&N.visible){let G=y(x,N,U,F);x.onBeforeShadow(e,x,c,v,q,G,$),e.renderBufferDirect(v,null,q,G,x,$),x.onAfterShadow(e,x,c,v,q,G,$)}}}else if(k.visible){let Q=y(x,k,U,F);x.onBeforeShadow(e,x,c,v,q,Q,null),e.renderBufferDirect(v,null,q,Q,x,null),x.onAfterShadow(e,x,c,v,q,Q,null)}}let B=x.children;for(let q=0,k=B.length;q<k;q++)w(B[q],c,v,U,P,F)}function R(x){x.target.removeEventListener("dispose",R);for(let v in _){let U=_[v],P=x.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function Eu(e,n){function t(){let D=!1,j=new i.Vector4,re=null,fe=new i.Vector4(0,0,0,0);return{setMask:function(xe){re!==xe&&!D&&(e.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){D=xe},setClear:function(xe,Me,We,oe,et){et===!0&&(xe*=oe,Me*=oe,We*=oe),j.set(xe,Me,We,oe),fe.equals(j)===!1&&(e.clearColor(xe,Me,We,oe),fe.copy(j))},reset:function(){D=!1,re=null,fe.set(-1,0,0,0)}}}function a(){let D=!1,j=!1,re=null,fe=null,xe=null;return{setReversed:function(Me){if(j!==Me){let We=n.get("EXT_clip_control");Me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),j=Me;let oe=xe;xe=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(Me){Me?le(e.DEPTH_TEST):Ae(e.DEPTH_TEST)},setMask:function(Me){re!==Me&&!D&&(e.depthMask(Me),re=Me)},setFunc:function(Me){if(j&&(Me=i.ReversedDepthFuncs[Me]),fe!==Me){switch(Me){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Me}},setLocked:function(Me){D=Me},setClear:function(Me){xe!==Me&&(xe=Me,j&&(Me=1-Me),e.clearDepth(Me))},reset:function(){D=!1,re=null,fe=null,xe=null,j=!1}}}function r(){let D=!1,j=null,re=null,fe=null,xe=null,Me=null,We=null,oe=null,et=null;return{setTest:function(Be){D||(Be?le(e.STENCIL_TEST):Ae(e.STENCIL_TEST))},setMask:function(Be){j!==Be&&!D&&(e.stencilMask(Be),j=Be)},setFunc:function(Be,Se,nt){(re!==Be||fe!==Se||xe!==nt)&&(e.stencilFunc(Be,Se,nt),re=Be,fe=Se,xe=nt)},setOp:function(Be,Se,nt){(Me!==Be||We!==Se||oe!==nt)&&(e.stencilOp(Be,Se,nt),Me=Be,We=Se,oe=nt)},setLocked:function(Be){D=Be},setClear:function(Be){et!==Be&&(e.clearStencil(Be),et=Be)},reset:function(){D=!1,j=null,re=null,fe=null,xe=null,Me=null,We=null,oe=null,et=null}}}let o=new t,s=new a,f=new r,p={},_=new WeakMap,M={},A={},g={},b=new WeakMap,S=[],L=null,u=!1,d=null,E=null,y=null,w=null,R=null,x=null,c=null,v=new i.Color(0,0,0),U=0,P=!1,F=null,Y=null,B=null,q=null,k=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec($)[1]),V=Z>=1):$.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=Z>=2);let N=null,G={},te=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),H=new i.Vector4().fromArray(te),ne=new i.Vector4().fromArray(he);function ce(D,j,re,fe){let xe=new Uint8Array(4),Me=e.createTexture();e.bindTexture(D,Me),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let We=0;We<re;We++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(j+We,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return Me}let se={};se[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),f.setClear(0),le(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),De(!1),$e(i.CullFaceBack),le(e.CULL_FACE),Le(i.NoBlending);function le(D){M[D]!==!0&&(e.enable(D),M[D]=!0)}function Ae(D){M[D]!==!1&&(e.disable(D),M[D]=!1)}function Qe(D,j){return D===e.FRAMEBUFFER?g[e.DRAW_FRAMEBUFFER]===j&&g[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),g[e.DRAW_FRAMEBUFFER]=j,g[e.READ_FRAMEBUFFER]=j,!0):g[D]===j?!1:(e.bindFramebuffer(D,j),g[D]=j,!0)}function we(D){return D===e.FRAMEBUFFER&&(D=e.DRAW_FRAMEBUFFER),g[D]||null}function Xe(D,j){let re=S,fe=!1;if(D){re=b.get(j),re===void 0&&(re=[],b.set(j,re));let xe=D.textures;if(re.length!==xe.length||re[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,We=xe.length;Me<We;Me++)re[Me]=e.COLOR_ATTACHMENT0+Me;re.length=xe.length,fe=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,fe=!0);fe&&e.drawBuffers(re)}function pt(D){return L!==D?(e.useProgram(D),L=D,!0):!1}let je={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};je[i.MinEquation]=e.MIN,je[i.MaxEquation]=e.MAX;let Ee={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(D,j,re,fe,xe,Me,We,oe,et,Be){if(D===i.NoBlending){u===!0&&(Ae(e.BLEND),u=!1);return}if(u===!1&&(le(e.BLEND),u=!0),D!==i.CustomBlending){if(D!==d||Be!==P){if((E!==i.AddEquation||R!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),E=i.AddEquation,R=i.AddEquation),Be)switch(D){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",D);break}else switch(D){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",D);break}y=null,w=null,x=null,c=null,v.set(0,0,0),U=0,d=D,P=Be}return}xe=xe||j,Me=Me||re,We=We||fe,(j!==E||xe!==R)&&(e.blendEquationSeparate(je[j],je[xe]),E=j,R=xe),(re!==y||fe!==w||Me!==x||We!==c)&&(e.blendFuncSeparate(Ee[re],Ee[fe],Ee[Me],Ee[We]),y=re,w=fe,x=Me,c=We),(oe.equals(v)===!1||et!==U)&&(e.blendColor(oe.r,oe.g,oe.b,et),v.copy(oe),U=et),d=D,P=!1}function ye(D,j){D.side===i.DoubleSide?Ae(e.CULL_FACE):le(e.CULL_FACE);let re=D.side===i.BackSide;j&&(re=!re),De(re),D.blending===i.NormalBlending&&D.transparent===!1?Le(i.NoBlending):Le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),o.setMask(D.colorWrite);let fe=D.stencilWrite;f.setTest(fe),fe&&(f.setMask(D.stencilWriteMask),f.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),f.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),tt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):Ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function De(D){F!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),F=D)}function $e(D){D!==i.CullFaceNone?(le(e.CULL_FACE),D!==Y&&(D===i.CullFaceBack?e.cullFace(e.BACK):D===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ae(e.CULL_FACE),Y=D}function He(D){D!==B&&(V&&e.lineWidth(D),B=D)}function tt(D,j,re){D?(le(e.POLYGON_OFFSET_FILL),(q!==j||k!==re)&&(q=j,k=re,s.getReversed()&&(j=-j,re=-re),e.polygonOffset(j,re))):Ae(e.POLYGON_OFFSET_FILL)}function yt(D){D?le(e.SCISSOR_TEST):Ae(e.SCISSOR_TEST)}function Ct(D){D===void 0&&(D=e.TEXTURE0+Q-1),N!==D&&(e.activeTexture(D),N=D)}function I(D,j,re){re===void 0&&(N===null?re=e.TEXTURE0+Q-1:re=N);let fe=G[re];fe===void 0&&(fe={type:void 0,texture:void 0},G[re]=fe),(fe.type!==D||fe.texture!==j)&&(N!==re&&(e.activeTexture(re),N=re),e.bindTexture(D,j||se[D]),fe.type=D,fe.texture=j)}function Ke(){let D=G[N];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ft(){try{e.compressedTexImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function xt(){try{e.compressedTexImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function me(){try{e.texSubImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function Ht(){try{e.texSubImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function ze(){try{e.compressedTexSubImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function Ze(){try{e.compressedTexSubImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function T(){try{e.texStorage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function h(){try{e.texStorage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function z(){try{e.texImage2D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function ae(){try{e.texImage3D(...arguments)}catch(D){(0,i.error)("WebGLState:",D)}}function ie(D){return A[D]!==void 0?A[D]:e.getParameter(D)}function de(D,j){A[D]!==j&&(e.pixelStorei(D,j),A[D]=j)}function ge(D){H.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function J(D){ne.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function ee(D,j){let re=_.get(j);re===void 0&&(re=new WeakMap,_.set(j,re));let fe=re.get(D);fe===void 0&&(fe=e.getUniformBlockIndex(j,D.name),e.uniformBlockBinding(j,fe,fe),re.set(D,fe))}function ue(D,j,re){let xe=_.get(j).get(D);p[xe]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,xe,re),p[xe]=re)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),M={},A={},N=null,G={},g={},p={},b=new WeakMap,S=[],L=null,u=!1,d=null,E=null,y=null,w=null,R=null,x=null,c=null,v=new i.Color(0,0,0),U=0,P=!1,F=null,Y=null,B=null,q=null,k=null,H.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),f.reset()}return{buffers:{color:o,depth:s,stencil:f},enable:le,disable:Ae,bindFramebuffer:Qe,getBoundFramebuffer:we,drawBuffers:Xe,useProgram:pt,setBlending:Le,setMaterial:ye,setFlipSided:De,setCullFace:$e,setLineWidth:He,setPolygonOffset:tt,setScissorTest:yt,activeTexture:Ct,bindTexture:I,unbindTexture:Ke,compressedTexImage2D:ft,compressedTexImage3D:xt,texImage2D:z,texImage3D:ae,pixelStorei:de,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:ue,texStorage2D:T,texStorage3D:h,texSubImage2D:me,texSubImage3D:Ht,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ze,scissor:ge,viewport:J,reset:Pe}}function xu(e,n,t,a,r,o,s){let f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new i.Vector2,M=new WeakMap,A=new Set,g,b=new WeakMap,S=new Set,L=new FinalizationRegistry(T=>S.delete(T)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,h){return u?new OffscreenCanvas(T,h):(0,i.createElementNS)("canvas")}function E(T,h,z){let ae=1,ie=Ze(T);if((ie.width>z||ie.height>z)&&(ae=z/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(ae*ie.width),ge=Math.floor(ae*ie.height);g===void 0&&(g=d(de,ge));let J=h?d(de,ge):g;return J.width=de,J.height=ge,J.getContext("2d").drawImage(T,0,0,de,ge),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ge+")."),J}else return"data"in T&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function y(T){return T.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){e.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(T,h,z,ae,ie,de=!1){if(T!==null){if(e[T]!==void 0)return e[T];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ge;ae&&(ge=n.get("EXT_texture_norm16"),ge||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=h;if(h===e.RED&&(z===e.FLOAT&&(J=e.R32F),z===e.HALF_FLOAT&&(J=e.R16F),z===e.UNSIGNED_BYTE&&(J=e.R8),z===e.UNSIGNED_SHORT&&ge&&(J=ge.R16_EXT),z===e.SHORT&&ge&&(J=ge.R16_SNORM_EXT)),h===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.R8UI),z===e.UNSIGNED_SHORT&&(J=e.R16UI),z===e.UNSIGNED_INT&&(J=e.R32UI),z===e.BYTE&&(J=e.R8I),z===e.SHORT&&(J=e.R16I),z===e.INT&&(J=e.R32I)),h===e.RG&&(z===e.FLOAT&&(J=e.RG32F),z===e.HALF_FLOAT&&(J=e.RG16F),z===e.UNSIGNED_BYTE&&(J=e.RG8),z===e.UNSIGNED_SHORT&&ge&&(J=ge.RG16_EXT),z===e.SHORT&&ge&&(J=ge.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.RG8UI),z===e.UNSIGNED_SHORT&&(J=e.RG16UI),z===e.UNSIGNED_INT&&(J=e.RG32UI),z===e.BYTE&&(J=e.RG8I),z===e.SHORT&&(J=e.RG16I),z===e.INT&&(J=e.RG32I)),h===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.RGB8UI),z===e.UNSIGNED_SHORT&&(J=e.RGB16UI),z===e.UNSIGNED_INT&&(J=e.RGB32UI),z===e.BYTE&&(J=e.RGB8I),z===e.SHORT&&(J=e.RGB16I),z===e.INT&&(J=e.RGB32I)),h===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),z===e.UNSIGNED_INT&&(J=e.RGBA32UI),z===e.BYTE&&(J=e.RGBA8I),z===e.SHORT&&(J=e.RGBA16I),z===e.INT&&(J=e.RGBA32I)),h===e.RGB&&(z===e.UNSIGNED_SHORT&&ge&&(J=ge.RGB16_EXT),z===e.SHORT&&ge&&(J=ge.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),h===e.RGBA){let ee=de?i.LinearTransfer:i.ColorManagement.getTransfer(ie);z===e.FLOAT&&(J=e.RGBA32F),z===e.HALF_FLOAT&&(J=e.RGBA16F),z===e.UNSIGNED_BYTE&&(J=ee===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&ge&&(J=ge.RGBA16_EXT),z===e.SHORT&&ge&&(J=ge.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function c(T,h){let z;return T?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?z=e.DEPTH24_STENCIL8:h===i.FloatType?z=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(z=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?z=e.DEPTH_COMPONENT24:h===i.FloatType?z=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(z=e.DEPTH_COMPONENT16),z}function v(T,h){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==i.NearestFilter&&T.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?h.mipmaps.length:1}function U(T){let h=new WeakRef(T);a.get(T).__ref=h,S.add(h),L.register(T,h,h)}function P(T){let h=a.get(T).__ref;h!==void 0&&(S.delete(h),L.unregister(h))}function F(T){B(T.target)}function Y(T){q(T.target)}function B(T){T.removeEventListener("dispose",F),P(T),Q(T),T.isVideoTexture&&M.delete(T),T.isHTMLTexture&&A.delete(T)}function q(T){T.removeEventListener("dispose",Y),P(T),Z(T)}function k(){for(let T of S){let h=T.deref();h!==void 0&&(h.isRenderTarget===!0?q(h):B(h))}S.clear(),A.clear()}function Q(T){let h=a.get(T);if(h.__webglInit===void 0)return;let z=T.source,ae=b.get(z);if(ae){let ie=ae[h.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(T),Object.keys(ae).length===0&&b.delete(z)}a.remove(T)}function V(T){let h=a.get(T);e.deleteTexture(h.__webglTexture);let z=T.source,ae=b.get(z);delete ae[h.__cacheKey],s.memory.textures--}function Z(T){let h=a.get(T);h.__depthDisposeCallback&&h.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T&&B(z),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(h.__webglFramebuffer[ie]))for(let de=0;de<h.__webglFramebuffer[ie].length;de++)e.deleteFramebuffer(h.__webglFramebuffer[ie][de]);else e.deleteFramebuffer(h.__webglFramebuffer[ie]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[ie])}else{if(Array.isArray(h.__webglFramebuffer))for(let ie=0;ie<h.__webglFramebuffer.length;ie++)e.deleteFramebuffer(h.__webglFramebuffer[ie]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let ie=0;ie<h.__webglColorRenderbuffer.length;ie++)h.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[ie]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ae=T.textures;for(let ie=0,de=ae.length;ie<de;ie++){let ge=a.get(ae[ie]);ge.__webglTexture&&(e.deleteTexture(ge.__webglTexture),s.memory.textures--),a.remove(ae[ie])}a.remove(T)}let $=0;function N(){$=0}function G(){return $}function te(T){$=T}function he(){let T=$;return T>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,T}function H(T){let h=[];return h.push(T.wrapS),h.push(T.wrapT),h.push(T.wrapR||0),h.push(T.magFilter),h.push(T.minFilter),h.push(T.anisotropy),h.push(T.internalFormat),h.push(T.format),h.push(T.type),h.push(T.generateMipmaps),h.push(T.mipmapsAutoUpdate),h.push(T.premultiplyAlpha),h.push(T.flipY),h.push(T.unpackAlignment),h.push(T.colorSpace),h.join()}function ne(T,h){let z=a.get(T);if(T.isVideoTexture&&Ht(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let ae=T.image;if(ae===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(z,T,h);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+h)}function ce(T,h){let z=a.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Le(z,T,h);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+h)}function se(T,h){let z=a.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Le(z,T,h);return}t.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+h)}function le(T,h){let z=a.get(T);if(T.version>0&&z.__version!==T.version){ye(z,T,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+h)}let Ae={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},Qe={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},we={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function Xe(T,h){let z=h.magFilter,ae=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((z!==i.NearestFilter||ae!==i.NearestFilter&&ae!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=i.NearestFilter,ae=ae!==i.NearestFilter&&ae!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(T,e.TEXTURE_WRAP_S,Ae[h.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Ae[h.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Ae[h.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,Qe[z]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Qe[ae]),h.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,we[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let ie=n.get("EXT_texture_filter_anisotropic");e.texParameterf(T,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function pt(T,h){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,h.addEventListener("dispose",F),U(h));let ae=h.source,ie=b.get(ae);ie===void 0&&(ie={},b.set(ae,ie));let de=H(h);if(de!==T.__cacheKey){ie[de]===void 0&&(ie[de]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,z=!0),ie[de].usedTimes++;let ge=ie[T.__cacheKey];ge!==void 0&&(ie[T.__cacheKey].usedTimes--,ge.usedTimes===0&&V(h)),T.__cacheKey=de,T.__webglTexture=ie[de].texture}return z}function je(T,h,z){return Math.floor(Math.floor(T/z)/h)}function Ee(T,h,z,ae){let de=T.updateRanges;if(de.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,z,ae,h.data);else{de.sort((Pe,D)=>Pe.start-D.start);let ge=0;for(let Pe=1;Pe<de.length;Pe++){let D=de[ge],j=de[Pe],re=D.start+D.count,fe=je(j.start,h.width,4),xe=je(D.start,h.width,4);j.start<=re+1&&fe===xe&&je(j.start+j.count-1,h.width,4)===fe?D.count=Math.max(D.count,j.start+j.count-D.start):(++ge,de[ge]=j)}de.length=ge+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),ue=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Pe=0,D=de.length;Pe<D;Pe++){let j=de[Pe],re=Math.floor(j.start/4),fe=Math.ceil(j.count/4),xe=re%h.width,Me=Math.floor(re/h.width),We=fe,oe=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(e.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(e.TEXTURE_2D,0,xe,Me,We,oe,z,ae,h.data)}T.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function Le(T,h,z){let ae=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ae=e.TEXTURE_3D);let ie=pt(T,h),de=h.source;t.bindTexture(ae,T.__webglTexture,e.TEXTURE0+z);let ge=a.get(de);if(de.version!==ge.__version||ie===!0){if(t.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let oe=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),et=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),Be=h.colorSpace===i.NoColorSpace||oe===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let ee=E(h.image,!1,r.maxTextureSize);ee=ze(h,ee);let ue=o.convert(h.format,h.colorSpace),Pe=o.convert(h.type),D=x(h.internalFormat,ue,Pe,h.normalized,h.colorSpace,h.isVideoTexture);Xe(ae,h);let j,re=h.mipmaps,fe=h.isVideoTexture!==!0,xe=ge.__version===void 0||ie===!0,Me=de.dataReady,We=v(h,ee);if(h.isDepthTexture)D=c(h.format===i.DepthStencilFormat,h.type),xe&&(fe?t.texStorage2D(e.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,D,ee.width,ee.height,0,ue,Pe,null));else if(h.isDataTexture)if(re.length>0){fe&&xe&&t.texStorage2D(e.TEXTURE_2D,We,D,re[0].width,re[0].height);for(let oe=0,et=re.length;oe<et;oe++)j=re[oe],fe?Me&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,j.width,j.height,ue,Pe,j.data):t.texImage2D(e.TEXTURE_2D,oe,D,j.width,j.height,0,ue,Pe,j.data);h.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(e.TEXTURE_2D,We,D,ee.width,ee.height),Me&&Ee(h,ee,ue,Pe)):t.texImage2D(e.TEXTURE_2D,0,D,ee.width,ee.height,0,ue,Pe,ee.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,We,D,re[0].width,re[0].height,ee.depth);for(let oe=0,et=re.length;oe<et;oe++)if(j=re[oe],h.format!==i.RGBAFormat)if(ue!==null)if(fe){if(Me)if(h.layerUpdates.size>0){let Be=(0,i.getByteLength)(j.width,j.height,h.format,h.type);for(let Se of h.layerUpdates){let nt=j.data.subarray(Se*Be/j.data.BYTES_PER_ELEMENT,(Se+1)*Be/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,Se,j.width,j.height,1,ue,nt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ee.depth,ue,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,D,j.width,j.height,ee.depth,0,j.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Me&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ee.depth,ue,Pe,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,oe,D,j.width,j.height,ee.depth,0,ue,Pe,j.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{fe&&xe&&t.texStorage2D(e.TEXTURE_2D,We,D,re[0].width,re[0].height);for(let oe=0,et=re.length;oe<et;oe++)j=re[oe],h.format!==i.RGBAFormat?ue!==null?fe?Me&&t.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,j.width,j.height,ue,j.data):t.compressedTexImage2D(e.TEXTURE_2D,oe,D,j.width,j.height,0,j.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Me&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,j.width,j.height,ue,Pe,j.data):t.texImage2D(e.TEXTURE_2D,oe,D,j.width,j.height,0,ue,Pe,j.data)}else if(h.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,We,D,ee.width,ee.height,ee.depth),Me)if(h.layerUpdates.size>0){let oe=(0,i.getByteLength)(ee.width,ee.height,h.format,h.type);for(let et of h.layerUpdates){let Be=ee.data.subarray(et*oe/ee.data.BYTES_PER_ELEMENT,(et+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,ue,Pe,Be)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(h.isData3DTexture)fe?(xe&&t.texStorage3D(e.TEXTURE_3D,We,D,ee.width,ee.height,ee.depth),Me&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Pe,ee.data)):t.texImage3D(e.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,ue,Pe,ee.data);else if(h.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(e.TEXTURE_2D,We,D,ee.width,ee.height);else{let oe=ee.width,et=ee.height;for(let Be=0;Be<We;Be++)t.texImage2D(e.TEXTURE_2D,Be,D,oe,et,0,ue,Pe,null),oe>>=1,et>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let oe=e.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),A.add(h),oe.onpaint=nt=>{let Ot=nt.changedElements;for(let hn of A)Ot.includes(hn.image)&&(hn.needsUpdate=!0)},oe.requestPaint();return}let et;try{et=oe.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;oe.requestPaint();return}let Be=Math.ceil(et.width),Se=Math.ceil(et.height);if(Be===0||Se===0)return;(xe||T.__width!==Be||T.__height!==Se)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,Se,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=Be,T.__height=Se),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Be,height:Se}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(fe&&xe){let oe=Ze(re[0]);t.texStorage2D(e.TEXTURE_2D,We,D,oe.width,oe.height)}for(let oe=0,et=re.length;oe<et;oe++)j=re[oe],fe?Me&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,ue,Pe,j):t.texImage2D(e.TEXTURE_2D,oe,D,ue,Pe,j);h.generateMipmaps=!1}else if(fe){if(xe){let oe=Ze(ee);t.texStorage2D(e.TEXTURE_2D,We,D,oe.width,oe.height)}Me&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Pe,ee)}else t.texImage2D(e.TEXTURE_2D,0,D,ue,Pe,ee);y(h)&&h.mipmapsAutoUpdate===!0&&w(ae),ge.__version=de.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function ye(T,h,z){if(h.image.length!==6)return;let ae=pt(T,h),ie=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+z);let de=a.get(ie);if(ie.version!==de.__version||ae===!0){t.activeTexture(e.TEXTURE0+z);let ge=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),J=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),ee=h.colorSpace===i.NoColorSpace||ge===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=h.isCompressedTexture||h.image[0].isCompressedTexture,Pe=h.image[0]&&h.image[0].isDataTexture,D=[];for(let Se=0;Se<6;Se++)!ue&&!Pe?D[Se]=E(h.image[Se],!0,r.maxCubemapSize):D[Se]=Pe?h.image[Se].image:h.image[Se],D[Se]=ze(h,D[Se]);let j=D[0],re=o.convert(h.format,h.colorSpace),fe=o.convert(h.type),xe=x(h.internalFormat,re,fe,h.normalized,h.colorSpace),Me=h.isVideoTexture!==!0,We=de.__version===void 0||ae===!0,oe=ie.dataReady,et=v(h,j);Xe(e.TEXTURE_CUBE_MAP,h);let Be;if(h.isDepthTexture){if(xe=c(h.format===i.DepthStencilFormat,h.type),We)if(Me)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let Se=0;Se<6;Se++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,j.width,j.height,0,re,fe,null)}else if(ue){Me&&We&&t.texStorage2D(e.TEXTURE_CUBE_MAP,et,xe,j.width,j.height);for(let Se=0;Se<6;Se++){Be=D[Se].mipmaps;for(let nt=0;nt<Be.length;nt++){let Ot=Be[nt];h.format!==i.RGBAFormat?re!==null?Me?oe&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,0,0,Ot.width,Ot.height,re,Ot.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,xe,Ot.width,Ot.height,0,Ot.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,0,0,Ot.width,Ot.height,re,fe,Ot.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,xe,Ot.width,Ot.height,0,re,fe,Ot.data)}}}else{if(Be=h.mipmaps,Me&&We){Be.length>0&&et++;let Se=Ze(D[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,et,xe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Pe){Me?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,D[Se].width,D[Se].height,re,fe,D[Se].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,D[Se].width,D[Se].height,0,re,fe,D[Se].data);for(let nt=0;nt<Be.length;nt++){let hn=Be[nt].image[Se].image;Me?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,0,0,hn.width,hn.height,re,fe,hn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,xe,hn.width,hn.height,0,re,fe,hn.data)}}else{Me?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,re,fe,D[Se]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,re,fe,D[Se]);for(let nt=0;nt<Be.length;nt++){let Ot=Be[nt];Me?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,0,0,re,fe,Ot.image[Se]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,xe,re,fe,Ot.image[Se])}}}y(h)&&h.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),de.__version=ie.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function De(T,h,z,ae,ie,de){let ge=o.convert(z.format,z.colorSpace),J=o.convert(z.type),ee=x(z.internalFormat,ge,J,z.normalized,z.colorSpace),ue=a.get(h),Pe=a.get(z);if(Pe.__renderTarget=h,!ue.__hasExternalTextures){let D=Math.max(1,h.width>>de),j=Math.max(1,h.height>>de);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,ee,D,j,h.depth,0,ge,J,null):t.texImage2D(ie,de,ee,D,j,0,ge,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,T),me(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,ie,Pe.__webglTexture,0,xt(h)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,ie,Pe.__webglTexture,de),t.bindFramebuffer(e.FRAMEBUFFER,null)}function $e(T,h,z){if(e.bindRenderbuffer(e.RENDERBUFFER,T),h.depthBuffer){let ae=h.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,de=c(h.stencilBuffer,ie),ge=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt(h),de,h.width,h.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt(h),de,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,de,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,T)}else{let ae=h.textures;for(let ie=0;ie<ae.length;ie++){let de=ae[ie],ge=o.convert(de.format,de.colorSpace),J=o.convert(de.type),ee=x(de.internalFormat,ge,J,de.normalized,de.colorSpace);me(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt(h),ee,h.width,h.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt(h),ee,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,ee,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function He(T,h,z){let ae=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,T),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=a.get(h.depthTexture);ie.__renderTarget=h;let de=ae?h.depthTexture.image[0]:h.depthTexture.image;(!ie.__webglTexture||de.width!==h.width||de.height!==h.height)&&(de.width=h.width,de.height=h.height,h.depthTexture.needsUpdate=!0),ae?le(h.depthTexture,0):ne(h.depthTexture,0);let ge=ie.__webglTexture,J=xt(h),ee=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,ue=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)me(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ee,ge,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ue,ee,ge,0);else if(h.depthTexture.format===i.DepthStencilFormat)me(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ee,ge,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ue,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(T){let h=a.get(T),z=T.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==T.depthTexture){let ae=T.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ae){let ie=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),h.__depthDisposeCallback=ie}h.__boundDepthTexture=ae}if(T.depthTexture&&!h.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)He(h.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?He(h.__webglFramebuffer[0],T,0):He(h.__webglFramebuffer,T,0);else if(z){h.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[ae]),h.__webglDepthbuffer[ae]===void 0)h.__webglDepthbuffer[ae]=e.createRenderbuffer(),$e(h.__webglDepthbuffer[ae],T,!1);else{let ie=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=h.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,de)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),$e(h.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,de)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function yt(T,h,z){let ae=a.get(T);h!==void 0&&De(ae.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&tt(T)}function Ct(T){let h=T.texture,z=a.get(T),ae=a.get(h);T.addEventListener("dispose",Y),U(T);let ie=T.textures,de=T.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=h.version,s.memory.textures++),de){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(h.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let ee=0;ee<h.mipmaps.length;ee++)z.__webglFramebuffer[J][ee]=e.createFramebuffer()}else z.__webglFramebuffer[J]=e.createFramebuffer()}else{if(h.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<h.mipmaps.length;J++)z.__webglFramebuffer[J]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ge)for(let J=0,ee=ie.length;J<ee;J++){let ue=a.get(ie[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&me(T)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){let ee=ie[J];z.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ue=o.convert(ee.format,ee.colorSpace),Pe=o.convert(ee.type),D=x(ee.internalFormat,ue,Pe,ee.normalized,ee.colorSpace,T.isXRRenderTarget===!0),j=xt(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,D,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,z.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),$e(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){t.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(e.TEXTURE_CUBE_MAP,h);for(let J=0;J<6;J++)if(h.mipmaps.length>0)for(let ee=0;ee<h.mipmaps.length;ee++)De(z.__webglFramebuffer[J][ee],T,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else De(z.__webglFramebuffer[J],T,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(h)?w(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let J=0,ee=ie.length;J<ee;J++){let ue=ie[J],Pe=a.get(ue),D=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),Xe(D,ue),De(z.__webglFramebuffer,T,ue,e.COLOR_ATTACHMENT0+J,D,0),y(ue)&&w(D)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),Xe(J,h),h.mipmaps.length>0)for(let ee=0;ee<h.mipmaps.length;ee++)De(z.__webglFramebuffer[ee],T,h,e.COLOR_ATTACHMENT0,J,ee);else De(z.__webglFramebuffer,T,h,e.COLOR_ATTACHMENT0,J,0);y(h)?w(J):h.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&tt(T)}function I(T){let h=T.textures;for(let z=0,ae=h.length;z<ae;z++){let ie=h[z];if(y(ie)&&ie.mipmapsAutoUpdate===!0){let de=R(T),ge=a.get(ie).__webglTexture;t.bindTexture(de,ge),w(de),t.unbindTexture()}}}let Ke=[];function ft(T){if(T.samples>0){if(me(T)===!1){let h=T.textures,z=T.width,ae=T.height,ie=e.COLOR_BUFFER_BIT,de=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=a.get(T),J=h.length>1;if(J)for(let ue=0;ue<h.length;ue++)t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ue=0;ue<h.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let Pe=a.get(h[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Pe,0)}e.blitFramebuffer(0,0,z,ae,0,0,z,ae,ie,e.NEAREST),p===!0&&(Ke.length=0,Ke.push(e.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ke.push(de),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<h.length;ue++){t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let Pe=a.get(h[ue]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Pe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&p){let h=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function xt(T){return Math.min(r.maxSamples,T.samples)}function me(T){let h=a.get(T);return T.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Ht(T){let h=s.render.frame;M.get(T)!==h&&(M.set(T,h),T.update())}function ze(T,h){let z=T.colorSpace,ae=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==i.LinearSRGBColorSpace&&z!==i.NoColorSpace&&(i.ColorManagement.getTransfer(z)===i.SRGBTransfer?(ae!==i.RGBAFormat||ie!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",z)),h}function Ze(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(_.width=T.naturalWidth||T.width,_.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(_.width=T.displayWidth,_.height=T.displayHeight):(_.width=T.width,_.height=T.height),_}this.allocateTextureUnit=he,this.resetTextureUnits=N,this.getTextureUnits=G,this.setTextureUnits=te,this.setTexture2D=ne,this.setTexture2DArray=ce,this.setTexture3D=se,this.setTextureCube=le,this.rebindTextures=yt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=me,this.dispose=k}function Mu(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var Su=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tu=`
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

}`,Pa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:Su,fragmentShader:Tu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Da=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,f="local-floor",p=1,_=null,M=null,A=null,g=null,b=null,S=null,L=typeof XRWebGLBinding<"u",u=new Pa,d={},E=t.getContextAttributes(),y=null,w=null,R=[],x=[],c=new i.Vector2,v=null,U=null,P=new i.PerspectiveCamera;P.viewport=new i.Vector4;let F=new i.PerspectiveCamera;F.viewport=new i.Vector4;let Y=[P,F],B=new i.ArrayCamera,q=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ne=R[H];return ne===void 0&&(ne=new i.WebXRController,R[H]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(H){let ne=R[H];return ne===void 0&&(ne=new i.WebXRController,R[H]=ne),ne.getGripSpace()},this.getHand=function(H){let ne=R[H];return ne===void 0&&(ne=new i.WebXRController,R[H]=ne),ne.getHandSpace()};function Q(H){let ne=x.indexOf(H.inputSource);if(ne===-1)return;let ce=R[ne];ce!==void 0&&(ce.update(H.inputSource,H.frame,_||s),ce.dispatchEvent({type:H.type,data:H.inputSource}))}function V(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Z);for(let H=0;H<R.length;H++){let ne=x[H];ne!==null&&(x[H]=null,R[H].disconnect(ne))}q=null,k=null,u.reset();for(let H in d)delete d[H];if(n.setRenderTarget(y),b=null,g=null,A=null,r=null,w=null,he.stop(),a.isPresenting=!1,n.setPixelRatio(v),n.setSize(c.width,c.height,!1),U!==null){let H=U.camera;H.fov=U.fov,H.zoom=U.zoom,H.updateProjectionMatrix(),U=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){o=H,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){f=H,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||s},this.setReferenceSpace=function(H){_=H},this.getBaseLayer=function(){return g!==null?g:b},this.getBinding=function(){return A===null&&L&&(A=new XRWebGLBinding(r,t)),A},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(y=n.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Z),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(c),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,se=null,le=null;E.depth&&(le=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=E.stencil?i.DepthStencilFormat:i.DepthFormat,se=E.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Ae={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:o};A=this.getBinding(),g=A.createProjectionLayer(Ae),r.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),w=new i.WebGLRenderTarget(g.textureWidth,g.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(g.textureWidth,g.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ce={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};b=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:b}),n.setPixelRatio(1),n.setSize(b.framebufferWidth,b.framebufferHeight,!1),w=new i.WebGLRenderTarget(b.framebufferWidth,b.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(p),_=null,s=await r.requestReferenceSpace(f),he.setContext(r),he.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Z(H){for(let ne=0;ne<H.removed.length;ne++){let ce=H.removed[ne],se=x.indexOf(ce);se>=0&&(x[se]=null,R[se].disconnect(ce))}for(let ne=0;ne<H.added.length;ne++){let ce=H.added[ne],se=x.indexOf(ce);if(se===-1){for(let Ae=0;Ae<R.length;Ae++)if(Ae>=x.length){x.push(ce),se=Ae;break}else if(x[Ae]===null){x[Ae]=ce,se=Ae;break}if(se===-1)break}let le=R[se];le&&le.connect(ce)}}function $(H,ne){ne===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ne.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ne=H.near,ce=H.far;u.texture!==null&&(u.depthNear>0&&(ne=u.depthNear),u.depthFar>0&&(ce=u.depthFar)),B.near=F.near=P.near=ne,B.far=F.far=P.far=ce,(q!==B.near||k!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,k=B.far),B.layers.mask=H.layers.mask|6,P.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;let se=H.parent,le=B.cameras;$(B,se);for(let Ae=0;Ae<le.length;Ae++)$(le[Ae],se);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&H.isPerspectiveCamera&&(U={camera:H,fov:H.fov,zoom:H.zoom}),N(H,B,se)};function N(H,ne,ce){ce===null?H.matrix.copy(ne.matrixWorld):(H.matrix.copy(ce.matrixWorld),H.matrix.invert(),H.matrix.multiply(ne.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ne.projectionMatrix),H.projectionMatrixInverse.copy(ne.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=i.RAD2DEG*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(g===null&&b===null))return p},this.setFoveation=function(H){p=H,g!==null&&(g.fixedFoveation=H),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=H)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(B)},this.getCameraTexture=function(H){return d[H]};let G=null;function te(H,ne){if(M=ne.getViewerPose(_||s),S=ne,M!==null){let ce=M.views;b!==null&&(n.setRenderTargetFramebuffer(w,b.framebuffer),n.setRenderTarget(w));let se=!1;ce.length!==B.cameras.length&&(B.cameras.length=0,se=!0);for(let we=0;we<ce.length;we++){let Xe=ce[we],pt=null;if(b!==null)pt=b.getViewport(Xe);else{let Ee=A.getViewSubImage(g,Xe);pt=Ee.viewport,we===0&&(n.setRenderTargetTextures(w,Ee.colorTexture,Ee.depthStencilTexture),n.setRenderTarget(w))}let je=Y[we];je===void 0&&(je=new i.PerspectiveCamera,je.layers.enable(we),je.viewport=new i.Vector4,Y[we]=je),je.matrix.fromArray(Xe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Xe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(pt.x,pt.y,pt.width,pt.height),we===0&&(B.matrix.copy(je.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),se===!0&&B.cameras.push(je)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&L){A=a.getBinding();let we=A.getDepthInformation(ce[0]);we&&we.isValid&&we.texture&&u.init(we,r.renderState)}if(le&&le.includes("camera-access")&&L){n.state.unbindTexture(),A=a.getBinding();for(let we=0;we<ce.length;we++){let Xe=ce[we].camera;if(Xe){let pt=d[Xe];pt||(pt=new i.ExternalTexture,d[Xe]=pt);let je=A.getCameraImage(Xe);pt.sourceTexture=je}}}}for(let ce=0;ce<R.length;ce++){let se=x[ce],le=R[ce];se!==null&&le!==void 0&&le.update(se,ne,_||s)}G&&G(H,ne),ne.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ne}),S=null}let he=new jr;he.setAnimationLoop(te),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}},Ru=new i.Matrix4,lo=new i.Matrix3;lo.set(-1,0,0,0,1,0,0,0,1);function Au(e,n){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function a(u,d){d.color.getRGB(u.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function r(u,d,E,y,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(u,d):d.isMeshLambertMaterial?(o(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(u,d),A(u,d)):d.isMeshPhongMaterial?(o(u,d),M(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(u,d),g(u,d),d.isMeshPhysicalMaterial&&b(u,d,w)):d.isMeshMatcapMaterial?(o(u,d),S(u,d)):d.isMeshDepthMaterial?o(u,d):d.isMeshDistanceMaterial?(o(u,d),L(u,d)):d.isMeshNormalMaterial?o(u,d):d.isLineBasicMaterial?(s(u,d),d.isLineDashedMaterial&&f(u,d)):d.isPointsMaterial?p(u,d,E,y):d.isSpriteMaterial?_(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===i.BackSide&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===i.BackSide&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let E=n.get(d),y=E.envMap,w=E.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(Ru.makeRotationFromEuler(w)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(lo),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function s(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function f(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function p(u,d,E,y){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*E,u.scale.value=y*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function _(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function M(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function A(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function g(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function b(u,d,E){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===i.BackSide&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function S(u,d){d.matcap&&(u.matcap.value=d.matcap)}function L(u,d){let E=n.get(d).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function bu(e,n,t,a){let r={},o={};function s(E,y){let w=y.program;a.uniformBlockBinding(E,w,r[E.id])}function f(E,y){let w=r[E.id];w===void 0&&(S(E),w=p(E),r[E.id]=w,E.addEventListener("dispose",u));let R=y.program;a.updateUBOMapping(E,R);let x=n.render.frame;o[E.id]!==x&&(_(E),o[E.id]=x)}function p(E){let y=e.createBuffer(),w=E.__size,R=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,w,R),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function _(E){let y=r[E.id],w=E.uniforms,R=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let x=0,c=w.length;x<c;x++){let v=w[x];if(Array.isArray(v))for(let U=0,P=v.length;U<P;U++)M(v[U],x,U,R);else M(v,x,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function M(E,y,w,R){if(g(E,y,w,R)===!0){let x=E.__offset,c=E.value;if(Array.isArray(c)){let v=0;for(let U=0;U<c.length;U++){let P=c[U],F=L(P,!0);A(P,E.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else A(c,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,x,E.__data)}}function A(E,y,w){typeof E=="number"||typeof E=="boolean"?y[w]=E:E.isMatrix3?(y[w]=E.elements[0],y[w+1]=E.elements[1],y[w+2]=E.elements[2],y[w+3]=0,y[w+4]=E.elements[3],y[w+5]=E.elements[4],y[w+6]=E.elements[5],y[w+7]=0,y[w+8]=E.elements[6],y[w+9]=E.elements[7],y[w+10]=E.elements[8],y[w+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-w),w):E.toArray(y,w)}function g(E,y,w,R){let x=E.value,c=y+"_"+w;if(Array.isArray(x)){R[c]===void 0&&(R[c]=[]);let v=R[c],U=!1;for(let P=0;P<x.length;P++)b(x[P],v,P)===!0&&(U=!0);return U}return b(x,R,c)}function b(E,y,w){if(y[w]===void 0)return typeof E=="number"||typeof E=="boolean"?y[w]=E:ArrayBuffer.isView(E)?y[w]=E.slice():y[w]=E.clone(),!0;{let R=y[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return y[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(R.equals(E)===!1)return R.copy(E),!0}}return!1}function S(E){let y=E.uniforms,w=0,R=16;for(let c=0,v=y.length;c<v;c++){let U=Array.isArray(y[c])?y[c]:[y[c]];for(let P=0,F=U.length;P<F;P++){let Y=U[P],B=Array.isArray(Y.value)?Y.value:[Y.value],q=Array.isArray(y[c])||Array.isArray(Y.value),k=w;for(let V=0,Z=B.length;V<Z;V++){let $=B[V],N=L($,q),G=w%R,te=G%N.boundary,he=G+te;w+=te,he!==0&&R-he<N.storage&&(w+=R-he),V===0&&(k=w),w+=N.storage}let Q=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new Q((w-k)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=k}}let x=w%R;return x>0&&(w+=R-x),E.__size=w,E.__cache={},this}function L(E,y){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function u(E){let y=E.target;y.removeEventListener("dispose",u),e.deleteBuffer(r[y.id]),delete r[y.id],delete o[y.id]}function d(){for(let E in r)e.deleteBuffer(r[E]);r={},o={}}return{bind:s,update:f,dispose:d}}var wu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function yu(){return Tn===null&&(Tn=new i.DataTexture(wu,16,16,i.RGFormat,i.HalfFloatType),Tn.name="DFG_LUT",Tn.minFilter=i.LinearFilter,Tn.magFilter=i.LinearFilter,Tn.wrapS=i.ClampToEdgeWrapping,Tn.wrapT=i.ClampToEdgeWrapping,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var Hi=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:M="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:g=!1,outputBufferType:b=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=a.getContextAttributes().alpha}else S=s;let L=b,u=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),d=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),E=new Uint32Array(4),y=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,x=null,c=[],v=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,Y=null,B=null,q=null,k=null;this._outputColorSpace=i.SRGBColorSpace;let Q=0,V=0,Z=null,$=-1,N=null,G=new i.Vector4,te=new i.Vector4,he=null,H=new i.Color(0),ne=0,ce=t.width,se=t.height,le=1,Ae=null,Qe=null,we=new i.Vector4(0,0,ce,se),Xe=new i.Vector4(0,0,ce,se),pt=!1,je=new i.Frustum,Ee=new i.FrustumArray,Le=!1,ye=!1,De=new i.Matrix4,$e=new i.Vector3,He=new i.Vector4,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Ct(){return Z===null?le:1}let I=a;function Ke(m,O){return t.getContext(m,O)}let ft,xt,me,Ht,ze,Ze,T,h,z,ae,ie,de,ge,J,ee,ue,Pe,D,j,re,fe,xe,Me;try{let m={alpha:!0,depth:r,stencil:o,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:M,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),I===null){let O="webgl2";if(I=Ke(O,m),I===null)throw Ke(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(m){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),(0,i.error)("WebGLRenderer: "+m.message),m}function We(){ft=new Bf(I),ft.init(),fe=new Mu(I,ft),xt=new yf(I,ft,n,fe),me=new Eu(I,ft),xt.reversedDepthBuffer&&g&&me.buffers.depth.setReversed(!0),B=I.createFramebuffer(),q=I.createFramebuffer(),k=I.createFramebuffer(),Ht=new kf(I),ze=new ru,Ze=new xu(I,ft,me,ze,xt,fe,Ht),T=new Hf(P),h=new Gs(I),xe=new bf(I,h),z=new Gf(I,h,Ht,xe),ae=new Wf(I,z,h,xe,Ht),D=new zf(I,xt,Ze),ee=new Cf(ze),ie=new au(P,T,ft,xt,xe,ee),de=new Au(P,ze),ge=new su,J=new pu(ft),Pe=new Af(P,T,me,ae,S,p),ue=new vu(P,ae,xt),Me=new bu(I,Ht,xt,me),j=new wf(I,ft,Ht),re=new Vf(I,ft,Ht),Ht.programs=ie.programs,P.capabilities=xt,P.extensions=ft,P.properties=ze,P.renderLists=ge,P.shadowMap=ue,P.state=me,P.info=Ht}L!==i.UnsignedByteType&&(U=new qf(L,t.width,t.height,f,r,o));let oe=new Da(P,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let m=ft.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=ft.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(m){m===void 0||m===le||(le=m,this.setSize(ce,se,!1))},this.getSize=function(m){return m.set(ce,se)},this.setSize=function(m,O,K=!0){if(oe.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=m,se=O,t.width=Math.floor(m*le),t.height=Math.floor(O*le),K===!0&&(t.style.width=m+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,m,O)},this.getDrawingBufferSize=function(m){return m.set(ce*le,se*le).floor()},this.setDrawingBufferSize=function(m,O,K){ce=m,se=O,le=K,t.width=Math.floor(m*K),t.height=Math.floor(O*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,m,O)},this.setEffects=function(m){if(L===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let O=0;O<m.length;O++)if(m[O].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(G)},this.getViewport=function(m){return m.copy(we)},this.setViewport=function(m,O,K,W){m.isVector4?we.set(m.x,m.y,m.z,m.w):we.set(m,O,K,W),me.viewport(G.copy(we).multiplyScalar(Ct()).round())},this.getScissor=function(m){return m.copy(Xe)},this.setScissor=function(m,O,K,W){m.isVector4?Xe.set(m.x,m.y,m.z,m.w):Xe.set(m,O,K,W),me.scissor(te.copy(Xe).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(m){me.setScissorTest(pt=m)},this.setOpaqueSort=function(m){Ae=m},this.setTransparentSort=function(m){Qe=m},this.getClearColor=function(m){return m.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(m=!0,O=!0,K=!0){let W=0;if(m){let X=!1;if(Z!==null){let _e=Z.texture.format;X=u.has(_e)}if(X){let _e=Z.texture.type,Ie=d.has(_e),ve=Pe.getClearColor(),be=Pe.getClearAlpha(),Ve=ve.r,qe=ve.g,lt=ve.b;Ie?(E[0]=Ve,E[1]=qe,E[2]=lt,E[3]=be,I.clearBufferuiv(I.COLOR,0,E)):(y[0]=Ve,y[1]=qe,y[2]=lt,y[3]=be,I.clearBufferiv(I.COLOR,0,y))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),Y=m},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),U!==null&&U.dispose(),Pe.dispose(),ge.dispose(),J.dispose(),Ze.dispose(),ze.dispose(),T.dispose(),ae.dispose(),z.dispose(),xe.dispose(),Me.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Er),oe.removeEventListener("sessionend",xr),Xn.stop()};function et(m){m.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),F=!0}function Be(){(0,i.log)("WebGLRenderer: Context Restored."),F=!1;let m=Ht.autoReset,O=ue.enabled,K=ue.autoUpdate,W=ue.needsUpdate,X=ue.type;We(),Ht.autoReset=m,ue.enabled=O,ue.autoUpdate=K,ue.needsUpdate=W,ue.type=X}function Se(m){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function nt(m){let O=m.target;O.removeEventListener("dispose",nt),Ot(O)}function Ot(m){hn(m),ze.remove(m)}function hn(m){let O=ze.get(m).programs;O!==void 0&&(O.forEach(function(K){ie.releaseProgram(K)}),(m.isShaderMaterial||m.isNodeMaterial)&&ie.releaseShaderCache(m))}this.renderBufferDirect=function(m,O,K,W,X,_e){O===null&&(O=tt);let Ie=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=Ps(m,O,K,W,X);me.setMaterial(W,Ie);let be=K.index,Ve=1;if(W.wireframe===!0){if(be=z.getWireframeAttribute(K),be===void 0)return;Ve=2}let qe=K.drawRange,lt=K.attributes.position,Fe=qe.start*Ve,rt=(qe.start+qe.count)*Ve;_e!==null&&(Fe=Math.max(Fe,_e.start*Ve),rt=Math.min(rt,(_e.start+_e.count)*Ve)),be!==null?(Fe=Math.max(Fe,0),rt=Math.min(rt,be.count)):lt!=null&&(Fe=Math.max(Fe,0),rt=Math.min(rt,lt.count));let Lt=rt-Fe;if(Lt<0||Lt===1/0)return;xe.setup(X,W,ve,K,be);let Tt,Mt=j;if(be!==null&&(Tt=h.get(be),Mt=re,Mt.setIndex(Tt)),X.isMesh)W.wireframe===!0?(me.setLineWidth(W.wireframeLinewidth*Ct()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(X.isLine){let Yt=W.linewidth;Yt===void 0&&(Yt=1),me.setLineWidth(Yt*Ct()),X.isLineSegments?Mt.setMode(I.LINES):X.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else X.isPoints?Mt.setMode(I.POINTS):X.isSprite&&Mt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Yt=X._multiDrawStarts,Ue=X._multiDrawCounts,jt=X._multiDrawCount,gt=be?h.get(be).bytesPerElement:1,qn=ze.get(W).currentProgram.getUniforms();for(let $t=0;$t<jt;$t++)qn.setValue(I,"_gl_DrawID",$t),Mt.render(Yt[$t]/gt,Ue[$t])}else if(X.isInstancedMesh)Mt.renderInstances(Fe,Lt,X.count);else if(K.isInstancedBufferGeometry){let Yt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ue=Math.min(K.instanceCount,Yt);Mt.renderInstances(Fe,Lt,Ue)}else Mt.render(Fe,Lt)};function vr(m,O,K,W){Y!==null&&m.isNodeMaterial&&Y.setObject(W,m),Le===!0&&ee.setState(m,K,!1),m.transparent===!0&&m.side===i.DoubleSide&&m.forceSinglePass===!1?(m.side=i.BackSide,m.needsUpdate=!0,di(m,O,W),m.side=i.FrontSide,m.needsUpdate=!0,di(m,O,W),m.side=i.DoubleSide):di(m,O,W)}this.compile=function(m,O,K=null){K===null&&(K=m),Y!==null&&Y.renderStart(m,O,K),x=J.get(K),x.init(O),v.push(x),K.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),m!==K&&m.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights(),Y!==null&&Y.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,Le=ee.init(this.clippingPlanes,ye),Le===!0&&ee.setGlobalState(this.clippingPlanes,O),Y!==null&&ue.render(x.state.shadowsArray,K,O);let W=new Set;return m.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let ve=_e[Ie];vr(ve,K,O,X),W.add(ve)}else vr(_e,K,O,X),W.add(_e)}),x=v.pop(),Y!==null&&Y.renderEnd(),W},this.compileAsync=function(m,O,K=null){let W=this.compile(m,O,K);return new Promise(X=>{function _e(){if(W.forEach(function(Ie){let be=ze.get(Ie).currentProgram;(be===void 0||be.isReady())&&W.delete(Ie)}),W.size===0){X(m);return}setTimeout(_e,10)}ft.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ea=null;function Cs(m){Ea&&Ea(m)}function Er(){Xn.stop()}function xr(){Xn.start()}let Xn=new jr;Xn.setAnimationLoop(Cs),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(m){Ea=m,oe.setAnimationLoop(m),m===null?Xn.stop():Xn.start()},oe.addEventListener("sessionstart",Er),oe.addEventListener("sessionend",xr),this.render=function(m,O){if(O!==void 0&&O.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Y!==null&&Y.renderStart(m,O);let K=oe.enabled===!0&&oe.isPresenting===!0,W=U!==null&&(Z===null||K)&&U.begin(P,Z);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),m.isScene===!0&&m.onBeforeRender(P,m,O,Z),x=J.get(m,v.length),x.init(O),x.state.textureUnits=Ze.getTextureUnits(),v.push(x),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ee.setFromArrayCamera(O):je.setFromProjectionMatrix(De,i.WebGLCoordinateSystem,O.reversedDepth),ye=this.localClippingEnabled,Le=ee.init(this.clippingPlanes,ye),R=ge.get(m,c.length),R.init(),c.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=P.xr.getDepthSensingMesh();Ie!==null&&xa(Ie,O,-1/0,P.sortObjects)}xa(m,O,0,P.sortObjects),R.finish(),Y!==null&&Y.updateLights(x.state.lightsArray),P.sortObjects===!0&&R.sort(Ae,Qe),yt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,yt&&Pe.addToRenderList(R,m),this.info.autoReset===!0&&this.info.reset(),Le===!0&&ee.beginShadows();let X=x.state.shadowsArray;if(ue.render(X,m,O),Le===!0&&ee.endShadows(),(W&&U.hasRenderPass())===!1){let Ie=R.opaque,ve=R.transmissive;if(x.setupLights(),O.isArrayCamera){let be=O.cameras;if(ve.length>0)for(let Ve=0,qe=be.length;Ve<qe;Ve++){let lt=be[Ve];Sr(Ie,ve,m,lt)}yt&&Pe.render(m);for(let Ve=0,qe=be.length;Ve<qe;Ve++){let lt=be[Ve];Mr(R,m,lt,lt.viewport)}}else ve.length>0&&Sr(Ie,ve,m,O),yt&&Pe.render(m),Mr(R,m,O)}Z!==null&&V===0&&(Ze.updateMultisampleRenderTarget(Z),Ze.updateRenderTargetMipmap(Z)),W&&U.end(P),m.isScene===!0&&m.onAfterRender(P,m,O),xe.resetDefaultState(),$=-1,N=null,v.pop(),v.length>0?(x=v[v.length-1],Ze.setTextureUnits(x.state.textureUnits),Le===!0&&ee.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,c.pop(),c.length>0?R=c[c.length-1]:R=null,Y!==null&&Y.renderEnd()};function xa(m,O,K,W){if(m.visible===!1)return;if(m.layers.test(O.layers)){if(m.isGroup)K=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(O);else if(m.isLight)x.pushLight(m),m.castShadow&&x.pushShadow(m);else if(m.isSprite){let Ie=O.isArrayCamera?Ee:je;if(!m.frustumCulled||m.intersectsFrustum(Ie)){W&&He.setFromMatrixPosition(m.matrixWorld).applyMatrix4(De);let ve=ae.update(m),be=m.material;be.visible&&R.push(m,ve,be,K,He.z,null,O)}}else if(m.isMesh||m.isLine||m.isPoints){let Ie=O.isArrayCamera?Ee:je;if(!m.frustumCulled||m.intersectsFrustum(Ie)){let ve=ae.update(m),be=m.material;if(W&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),He.copy(m.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),He.copy(ve.boundingSphere.center)),He.applyMatrix4(m.matrixWorld).applyMatrix4(De)),Array.isArray(be)){let Ve=ve.groups;for(let qe=0,lt=Ve.length;qe<lt;qe++){let Fe=Ve[qe],rt=be[Fe.materialIndex];rt&&rt.visible&&R.push(m,ve,rt,K,He.z,Fe,O)}}else be.visible&&R.push(m,ve,be,K,He.z,null,O)}}}let _e=m.children;for(let Ie=0,ve=_e.length;Ie<ve;Ie++)xa(_e[Ie],O,K,W)}function Mr(m,O,K,W){let{opaque:X,transmissive:_e,transparent:Ie}=m;x.setupLightsView(K),Le===!0&&ee.setGlobalState(P.clippingPlanes,K),W&&me.viewport(G.copy(W)),X.length>0&&Di(X,O,K),_e.length>0&&Di(_e,O,K),Ie.length>0&&Di(Ie,O,K),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Sr(m,O,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[W.id]===void 0){let Fe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[W.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Fe?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,xt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let _e=x.state.transmissionRenderTarget[W.id],Ie=W.viewport||G;_e.setSize(Ie.z*P.transmissionResolutionScale,Ie.w*P.transmissionResolutionScale);let ve=P.getRenderTarget(),be=P.getActiveCubeFace(),Ve=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(H),ne=P.getClearAlpha(),ne<1&&P.setClearColor(16777215,.5),P.clear(),yt&&Pe.render(K);let qe=P.toneMapping;P.toneMapping=i.NoToneMapping;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),x.setupLightsView(W),Le===!0&&ee.setGlobalState(P.clippingPlanes,W),Di(m,K,W),Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let rt=0,Lt=O.length;rt<Lt;rt++){let Tt=O[rt],{object:Mt,geometry:Yt,material:Ue,group:jt}=Tt;if(Ue.side===i.DoubleSide&&Mt.layers.test(W.layers)){let gt=Ue.side;Ue.side=i.BackSide,Ue.needsUpdate=!0,Tr(Mt,K,W,Yt,Ue,jt),Ue.side=gt,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ze.updateMultisampleRenderTarget(_e),Ze.updateRenderTargetMipmap(_e))}P.setRenderTarget(ve,be,Ve),P.setClearColor(H,ne),lt!==void 0&&(W.viewport=lt),P.toneMapping=qe}function Di(m,O,K){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,_e=m.length;X<_e;X++){let Ie=m[X],{object:ve,geometry:be,group:Ve}=Ie,qe=Ie.material;qe.allowOverride===!0&&W!==null&&(qe=W),ve.layers.test(K.layers)&&Tr(ve,O,K,be,qe,Ve)}}function Tr(m,O,K,W,X,_e){Y!==null&&X.isNodeMaterial&&Y.setObject(m,X),m.onBeforeRender(P,O,K,W,X,_e),m.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),X.onBeforeRender(P,O,K,W,m,_e),X.transparent===!0&&X.side===i.DoubleSide&&X.forceSinglePass===!1?(X.side=i.BackSide,X.needsUpdate=!0,P.renderBufferDirect(K,O,W,X,m,_e),X.side=i.FrontSide,X.needsUpdate=!0,P.renderBufferDirect(K,O,W,X,m,_e),X.side=i.DoubleSide):P.renderBufferDirect(K,O,W,X,m,_e),m.onAfterRender(P,O,K,W,X,_e)}function Rr(m){let O=0;for(let K of m)K.texture!==null&&O++;return O}function di(m,O,K){O.isScene!==!0&&(O=tt);let W=ze.get(m),X=x.state.lights,_e=x.state.shadowsArray,Ie=X.state.version,ve=ie.getParameters(m,X.state,_e,O,K,x.state.lightProbeGridArray),be=ie.getProgramCacheKey(ve),Ve=W.programs;W.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let qe=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;W.envMap=T.get(m.envMap||W.environment,qe),W.envMapRotation=W.environment!==null&&m.envMap===null?O.environmentRotation:m.envMapRotation,Ve===void 0&&(m.addEventListener("dispose",nt),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let lt=Ve.get(be);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Ie)return br(m,ve),lt}else ve.uniforms=ie.getUniforms(m),Y!==null&&m.isNodeMaterial&&Y.build(m,K,ve),m.onBeforeCompile(ve,P),lt=ie.acquireProgram(ve,be),Ve.set(be,lt),W.uniforms=ve.uniforms;let Fe=W.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Fe.clippingPlanes=ee.uniform),br(m,ve),W.needsLights=Is(m),W.lightsStateVersion=Ie,W.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.sunLights.value=X.state.sun,Fe.sunLightShadows.value=X.state.sunShadow,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.sunShadowMatrix.value=X.state.sunShadowMatrix,Fe.sunShadowCascade.value=X.state.sunShadowCascade,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Rr(x.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function Ls(m,O,K,W,X){let _e=ze.get(m),Ie=_e.currentProgram.id+","+W+","+X,ve=_e.programVariants.get(Ie);return ve===void 0?(ve=di(m,O,K),_e.programVariants.set(Ie,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=X),ve}function Ar(m){if(m.uniformsList===null){let O=m.currentProgram.getUniforms();m.uniformsList=Jn.seqWithValue(O.seq,m.uniforms)}return m.uniformsList}function br(m,O){let K=ze.get(m);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Ps(m,O,K,W,X){O.isScene!==!0&&(O=tt),Ze.resetTextureUnits();let _e=O.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ve=Z===null?P.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:i.ColorManagement.workingColorSpace,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=T.get(W.envMap||Ie,be),qe=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,lt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,Lt=!!K.morphAttributes.color,Tt=i.NoToneMapping;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Tt=P.toneMapping);let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Yt=Mt!==void 0?Mt.length:0,Ue=ze.get(W),jt=x.state.lights;if(Le===!0&&(ye===!0||m!==N)){let At=m===N&&W.id===$;ee.setState(W,m,At)}let gt=!1,qn=!1;W.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==jt.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Ve||W.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ee.numPlanes||Ue.numIntersection!==ee.numIntersection)||Ue.vertexAlphas!==qe||Ue.vertexTangents!==lt||Ue.morphTargets!==Fe||Ue.morphNormals!==rt||Ue.morphColors!==Lt||Ue.morphTargetsCount!==Yt||Ue.numLightProbeGrids!==Rr(x.state.lightProbeGridArray)?gt=!0:(Ue.outputColorSpace!==ve||Ue.toneMapping!==Tt)&&(qn=!0):(gt=!0,Ue.__version=W.version);let $t=Ue.currentProgram;(gt===!0||qn===!0)&&($t=qn===!0?Ls(W,O,X,ve,Tt):di(W,O,X),Y&&W.isNodeMaterial&&Y.onUpdateProgram(W,$t,Ue));let Ii=!1,Hn=!1,Yn=!1,ut=$t.getUniforms(),Wt=Ue.uniforms;if(me.useProgram($t.program)&&(Ii=!0,Hn=!0,Yn=!0),W.id!==$&&($=W.id,Hn=!0),Ii||N!==m){me.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),ut.setValue(I,"projectionMatrix",m.projectionMatrix),ut.setValue(I,"viewMatrix",m.matrixWorldInverse);let Bt=ut.map.cameraPosition;Bt!==void 0&&Bt.setValue(I,$e.setFromMatrixPosition(m.matrixWorld)),xt.logarithmicDepthBuffer&&ut.setValue(I,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ut.setValue(I,"isOrthographic",m.isOrthographicCamera===!0),N!==m&&(N=m,Hn=!0,Yn=!0)}if(Ue.needsLights&&(jt.state.sunShadowMap.length>0&&ut.setValue(I,"sunShadowMap",jt.state.sunShadowMap,Ze),jt.state.directionalShadowMap.length>0&&ut.setValue(I,"directionalShadowMap",jt.state.directionalShadowMap,Ze),jt.state.spotShadowMap.length>0&&ut.setValue(I,"spotShadowMap",jt.state.spotShadowMap,Ze),jt.state.pointShadowMap.length>0&&ut.setValue(I,"pointShadowMap",jt.state.pointShadowMap,Ze)),X.isSkinnedMesh){ut.setOptional(I,X,"bindMatrix"),ut.setOptional(I,X,"bindMatrixInverse");let At=X.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ut.setValue(I,"boneTexture",At.boneTexture,Ze))}X.isBatchedMesh&&(ut.setOptional(I,X,"batchingTexture"),ut.setValue(I,"batchingTexture",X._matricesTexture,Ze),ut.setOptional(I,X,"batchingIdTexture"),ut.setValue(I,"batchingIdTexture",X._indirectTexture,Ze),ut.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(I,"batchingColorTexture",X._colorsTexture,Ze));let mn=K.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&D.update(X,K,$t),(Hn||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,ut.setValue(I,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Wt.envMapIntensity.value=O.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=yu()),Hn){if(ut.setValue(I,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&Ds(Wt,Yn),_e&&W.fog===!0&&de.refreshFogUniforms(Wt,_e),de.refreshMaterialUniforms(Wt,W,le,se,x.state.transmissionRenderTarget[m.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let At=w,Bt=0;for(let Sn of x.state.lightProbeGridArray)Sn.texture!==null&&(At.textures[Bt]=Sn.texture,At.min[Bt]=Sn.boundingBox.min,At.max[Bt]=Sn.boundingBox.max,At.resolution[Bt]=Sn.resolution,At.intensity[Bt]=Sn.intensity,Bt++);for(let Sn in At)At[Sn].length=Bt;Wt.probesSH.value=At.textures,Wt.probesMin.value=At.min,Wt.probesMax.value=At.max,Wt.probesResolution.value=At.resolution,Wt.probesIntensity.value=At.intensity}Jn.upload(I,Ar(Ue),Wt,Ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Jn.upload(I,Ar(Ue),Wt,Ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ut.setValue(I,"center",X.center),ut.setValue(I,"modelViewMatrix",X.modelViewMatrix),ut.setValue(I,"normalMatrix",X.normalMatrix),ut.setValue(I,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let At=W.uniformsGroups;for(let Bt=0,Sn=At.length;Bt<Sn;Bt++){let yr=At[Bt];Me.update(yr,$t),Me.bind(yr,$t)}}return $t}function Ds(m,O){m.ambientLightColor.needsUpdate=O,m.sunLights.needsUpdate=O,m.sunLightShadows.needsUpdate=O,m.directionalLights.needsUpdate=O,m.directionalLightShadows.needsUpdate=O,m.pointLights.needsUpdate=O,m.pointLightShadows.needsUpdate=O,m.spotLights.needsUpdate=O,m.spotLightShadows.needsUpdate=O,m.rectAreaLights.needsUpdate=O,m.hemisphereLights.needsUpdate=O}function Is(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(m,O,K){let W=ze.get(m);W.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(m.texture).__webglTexture=O,ze.get(m.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,O){let K=ze.get(m);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(m,O=0,K=0){Z=m,Q=O,V=K;let W=null,X=!1,_e=!1;if(m){let ve=ze.get(m);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(I.FRAMEBUFFER,ve.__webglFramebuffer),G.copy(m.viewport),te.copy(m.scissor),he=m.scissorTest,me.viewport(G),me.scissor(te),me.setScissorTest(he),$=-1;return}else if(ve.__webglFramebuffer===void 0)Ze.setupRenderTarget(m);else if(ve.__hasExternalTextures)Ze.rebindTextures(m,ze.get(m.texture).__webglTexture,ze.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let qe=m.depthTexture;if(ve.__boundDepthTexture!==qe){if(qe!==null&&ze.has(qe)&&(m.width!==qe.image.width||m.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(m)}}let be=m.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(_e=!0);let Ve=ze.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?W=Ve[O][K]:W=Ve[O],X=!0):m.samples>0&&Ze.useMultisampledRTT(m)===!1?W=ze.get(m).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[K]:W=Ve,G.copy(m.viewport),te.copy(m.scissor),he=m.scissorTest}else G.copy(we).multiplyScalar(le).round(),te.copy(Xe).multiplyScalar(le).round(),he=pt;if(K!==0&&(W=B),me.bindFramebuffer(I.FRAMEBUFFER,W)&&me.drawBuffers(m,W),me.viewport(G),me.scissor(te),me.setScissorTest(he),X){let ve=ze.get(m.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,K)}else if(_e){let ve=O;for(let be=0;be<m.textures.length;be++){let Ve=ze.get(m.textures[be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+be,Ve.__webglTexture,K,ve)}}else if(m!==null&&K!==0){let ve=ze.get(m.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,K)}$=-1};function wr(m){let O=ze.get(m);return(O.__readFormat!==m.format||O.__readType!==m.type)&&(O.__readFormat=m.format,O.__readType=m.type,O.__formatReadable=xt.textureFormatReadable(m.format),O.__typeReadable=xt.textureTypeReadable(m.type)),O}this.readRenderTargetPixels=function(m,O,K,W,X,_e,Ie,ve=0){if(!(m&&m.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ze.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ie!==void 0&&(be=be[Ie]),Array.isArray(be)&&(be=be[0]),be){let Ve=me.getBoundFramebuffer(I.READ_FRAMEBUFFER);me.bindFramebuffer(I.READ_FRAMEBUFFER,be);try{let qe=m.textures[ve],lt=qe.format,Fe=qe.type;m.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let rt=wr(qe);if(rt.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=m.width-W&&K>=0&&K<=m.height-X&&I.readPixels(O,K,W,X,fe.convert(lt),fe.convert(Fe),_e)}finally{me.bindFramebuffer(I.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(m,O,K,W,X,_e,Ie,ve=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ze.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ie!==void 0&&(be=be[Ie]),Array.isArray(be)&&(be=be[0]),be)if(O>=0&&O<=m.width-W&&K>=0&&K<=m.height-X){let Ve=me.getBoundFramebuffer(I.READ_FRAMEBUFFER);me.bindFramebuffer(I.READ_FRAMEBUFFER,be);let qe=m.textures[ve],lt=qe.format,Fe=qe.type;m.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let rt=wr(qe);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),I.readPixels(O,K,W,X,fe.convert(lt),fe.convert(Fe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(I.READ_FRAMEBUFFER,Ve);let Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await(0,i.probeAsync)(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Lt),I.deleteSync(Tt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,O=null,K=0){let W=Math.pow(2,-K),X=Math.floor(m.image.width*W),_e=Math.floor(m.image.height*W),Ie=O!==null?O.x:0,ve=O!==null?O.y:0;Ze.setTexture2D(m,0),me.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Ie,ve,X,_e),me.unbindTexture()},this.copyTextureToTexture=function(m,O,K=null,W=null,X=0,_e=0){let Ie,ve,be,Ve,qe,lt,Fe,rt,Lt,Tt=m.isCompressedTexture?m.mipmaps[_e]:m.image;if(K!==null)Ie=K.max.x-K.min.x,ve=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,qe=K.min.y,lt=K.isBox3?K.min.z:0;else{let ut=Math.pow(2,-X);Ie=Math.floor(m.width*ut),ve=Math.floor(m.height*ut),m.isDataArrayTexture?be=Tt.depth:m.isData3DTexture?be=Math.floor(Tt.depth*ut):be=1,Ve=0,qe=0,lt=0}W!==null?(Fe=W.x,rt=W.y,Lt=W.z):(Fe=0,rt=0,Lt=0);let Mt=fe.convert(O.format),Yt=fe.convert(O.type),Ue;O.isData3DTexture?(Ze.setTexture3D(O,0),Ue=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Ue=I.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Ue=I.TEXTURE_2D),me.activeTexture(I.TEXTURE0),me.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let jt=me.getParameter(I.UNPACK_ROW_LENGTH),gt=me.getParameter(I.UNPACK_IMAGE_HEIGHT),qn=me.getParameter(I.UNPACK_SKIP_PIXELS),$t=me.getParameter(I.UNPACK_SKIP_ROWS),Ii=me.getParameter(I.UNPACK_SKIP_IMAGES);me.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),me.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),me.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),me.pixelStorei(I.UNPACK_SKIP_ROWS,qe),me.pixelStorei(I.UNPACK_SKIP_IMAGES,lt);let Hn=m.isDataArrayTexture||m.isData3DTexture,Yn=O.isDataArrayTexture||O.isData3DTexture;if(m.isDepthTexture){let ut=ze.get(m),Wt=ze.get(O),mn=ze.get(ut.__renderTarget),At=ze.get(Wt.__renderTarget);me.bindFramebuffer(I.READ_FRAMEBUFFER,mn.__webglFramebuffer),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Bt=0;Bt<be;Bt++)Hn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(m).__webglTexture,X,lt+Bt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,_e,Lt+Bt)),I.blitFramebuffer(Ve,qe,Ve+Ie,qe+ve,Fe,rt,Fe+Ie,rt+ve,I.DEPTH_BUFFER_BIT,I.NEAREST);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||m.isRenderTargetTexture||ze.has(m)){let ut=ze.get(m),Wt=ze.get(O);me.bindFramebuffer(I.READ_FRAMEBUFFER,q),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,k);for(let mn=0;mn<be;mn++)Hn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.__webglTexture,X,lt+mn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ut.__webglTexture,X),Yn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,_e,Lt+mn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,_e),X!==0?I.blitFramebuffer(Ve,qe,Ve+Ie,qe+ve,Fe,rt,Fe+Ie,rt+ve,I.COLOR_BUFFER_BIT,I.NEAREST):Yn?I.copyTexSubImage3D(Ue,_e,Fe,rt,Lt+mn,Ve,qe,Ie,ve):I.copyTexSubImage2D(Ue,_e,Fe,rt,Ve,qe,Ie,ve);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Yn?m.isDataTexture||m.isData3DTexture?I.texSubImage3D(Ue,_e,Fe,rt,Lt,Ie,ve,be,Mt,Yt,Tt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,_e,Fe,rt,Lt,Tt.width,Tt.height,be,Mt,Tt.data):I.texSubImage3D(Ue,_e,Fe,rt,Lt,Ie,ve,be,Mt,Yt,Tt):m.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_e,Fe,rt,Ie,ve,Mt,Yt,Tt.data):m.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_e,Fe,rt,Tt.width,Tt.height,Mt,Tt.data):I.texSubImage2D(I.TEXTURE_2D,_e,Fe,rt,Ie,ve,Mt,Yt,Tt);me.pixelStorei(I.UNPACK_ROW_LENGTH,jt),me.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt),me.pixelStorei(I.UNPACK_SKIP_PIXELS,qn),me.pixelStorei(I.UNPACK_SKIP_ROWS,$t),me.pixelStorei(I.UNPACK_SKIP_IMAGES,Ii),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&I.generateMipmap(Ue),me.unbindTexture()},this.initRenderTarget=function(m){ze.get(m).__webglFramebuffer===void 0&&Ze.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Ze.setTextureCube(m,0):m.isData3DTexture?Ze.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Ze.setTexture2DArray(m,0):Ze.setTexture2D(m,0),me.unbindTexture()},this.resetState=function(){Q=0,V=0,Z=null,me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function an(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},f=e[0].morphTargetsRelative,p=new i.BufferGeometry;p.morphTargetsRelative=f;let _=0;for(let M=0;M<e.length;++M){let A=e[M],g=0,b=0;if(t!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in A.attributes){if(!a.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;o[S]===void 0&&(o[S]=[]),o[S].push(A.attributes[S]),g++}if(g!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of attributes."),null;if(f!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in A.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+".  .morphAttributes must be consistent throughout all geometries."),null;if(A.morphAttributes[S].length!==e[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;s[S]===void 0&&(s[S]=[]),s[S].push(A.morphAttributes[S]),b++}if(b!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". Make sure all geometries have the same number of morph attributes."),null;if(n){let S;if(t)S=A.index.count;else if(A.attributes.position!==void 0)S=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+M+". The geometry must have either an index or a position attribute"),null;p.addGroup(_,S,M),_+=S}}if(t){let M=0,A=[];for(let g=0;g<e.length;++g){let b=e[g].index;for(let S=0;S<b.count;++S)A.push(b.getX(S)+M);M+=e[g].attributes.position.count}p.setIndex(A)}for(let M in o){let A=co(o[M]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" attribute."),null;p.setAttribute(M,A)}for(let M in s){let A=s[M][0].length;if(A!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[M]=[];for(let g=0;g<A;++g){let b=[];for(let L=0;L<s[M].length;++L)b.push(s[M][L][g]);let S=co(b);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+M+" morphAttribute."),null;p.morphAttributes[M].push(S)}}}return p}function co(e){let n,t,a,r=-1,o=0;for(let _=0;_<e.length;++_){let M=e[_];if(n===void 0&&(n=M.array.constructor),n!==M.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=M.itemSize),t!==M.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=M.normalized),a!==M.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let A=M.isInterleavedBufferAttribute?i.FloatType:M.gpuType;if(r===-1&&(r=A),r!==A)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=M.count*t}let s=new n(o),f=new i.BufferAttribute(s,t,a),p=0;for(let _=0;_<e.length;++_){let M=e[_];if(M.isInterleavedBufferAttribute){let A=p/t;for(let g=0,b=M.count;g<b;g++)for(let S=0;S<t;S++){let L=M.getComponent(g,S);f.setComponent(g+A,S,L)}}else s.set(M.array,p);p+=M.count*t}return r!==void 0&&(f.gpuType=r),f}var Cu=new Float64Array(1),Ep=new Int32Array(Cu.buffer);function fo(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let R=0;R<o;R++)s[3*R+0]=r.getX(R),s[3*R+1]=r.getY(R),s[3*R+2]=r.getZ(R)}let f=Math.cos(n),p=(1+1e-10)/t,_=o/3,M=new Float64Array(_*3);for(let R=0;R<_;R++){let x=9*R,c=s[x+0],v=s[x+1],U=s[x+2],P=s[x+3],F=s[x+4],Y=s[x+5],B=s[x+6],q=s[x+7],k=s[x+8],Q=B-P,V=q-F,Z=k-Y,$=c-P,N=v-F,G=U-Y,te=V*G-Z*N,he=Z*$-Q*G,H=Q*N-V*$,ne=1/(Math.sqrt(te*te+he*he+H*H)||1);M[3*R+0]=te*ne,M[3*R+1]=he*ne,M[3*R+2]=H*ne}let A=new Int32Array(o),g=new Float64Array(o*3),b=1;for(;b<o*2;)b<<=1;let S=b-1,L=new Int32Array(b),u=0;for(let R=0;R<o;R++){let x=3*R,c=Math.trunc(s[x+0]*p),v=Math.trunc(s[x+1]*p),U=Math.trunc(s[x+2]*p),P=(Math.imul(c,73856093)^Math.imul(v,19349663)^Math.imul(U,83492791))&S;for(;;){let F=L[P];if(F===0){let B=3*u;g[B+0]=c,g[B+1]=v,g[B+2]=U,L[P]=u+1,A[R]=u++;break}let Y=3*(F-1);if(g[Y+0]===c&&g[Y+1]===v&&g[Y+2]===U){A[R]=F-1;break}P=P+1&S}}let d=new Int32Array(u+1);for(let R=0;R<o;R++)d[A[R]+1]++;for(let R=0;R<u;R++)d[R+1]+=d[R];let E=new Int32Array(o),y=d.slice(0,u);for(let R=0;R<_;R++){let x=3*R;E[y[A[x+0]]++]=R,E[y[A[x+1]]++]=R,E[y[A[x+2]]++]=R}let w=new Float32Array(o*3);for(let R=0;R<_;R++){let x=3*R,c=M[x+0],v=M[x+1],U=M[x+2];for(let P=0;P<3;P++){let F=x+P,Y=A[F],B=0,q=0,k=0;for(let V=d[Y],Z=d[Y+1];V<Z;V++){let $=3*E[V],N=M[$+0],G=M[$+1],te=M[$+2];c*N+v*G+U*te>f&&(B+=N,q+=G,k+=te)}let Q=1/(Math.sqrt(B*B+q*q+k*k)||1);w[3*F+0]=B*Q,w[3*F+1]=q*Q,w[3*F+2]=k*Q}}return a.setAttribute("normal",new i.BufferAttribute(w,3,!1)),a}var kt=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,uo=!1;var tn={firstFrame(){kt?.game.firstFrameReady()},ready(){kt?.game.gameReady()},audioOn:()=>kt?kt.system.isAudioEnabled():!0,onAudio(e){kt?.system.onAudioEnabledChange(e)},onPause(e){kt?.system.onPause(e)},onResume(e){kt?.system.onResume(e)},score(e){try{kt?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!kt?.ads||!1,async breakAd(){kt&&await kt.ads?.requestInterstitialAd()},async rewardAd(e){return kt?await kt.ads.requestRewardedAd(e)===!0:!1},async load(){if(!kt){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await kt.game.loadData();return uo=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),kt.health?.logWarning(),{}}},save(e){if(kt)uo&&kt.game.saveData(JSON.stringify(e)).catch(()=>kt.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var po=[{name:"Car crusher",thump:[128,46,.07,.5],folds:34,over:.34,early:1.6,band:[260,1500],dec:[.004,.018],q:1.3,wave:0,top:3600},{name:"Tin can",thump:[170,78,.035,.25],folds:64,over:.3,early:1.2,band:[650,2100],dec:[.0018,.007],q:1.1,wave:0,top:4200},{name:"Gravel",thump:[120,55,.045,.3],folds:150,over:.34,early:1,band:[380,1700],dec:[.0014,.006],q:.8,wave:3,top:3200}];function ho(e,n,t,a=0,r=0,o=Math.random){let s=e.length,f=1-r*.3,p=t.over*(1+r*.8),_=Math.round(t.folds*(1+r*.8));for(let R=0;R<_;R++){let x=R?o()**t.early:0;if(t.wave){let k=x*t.wave;x=(Math.floor(k)+(k%1)**1.7)/t.wave}let c=x*p,v=Math.floor(c*n),U=(t.dec[0]+o()**2*(t.dec[1]-t.dec[0]))*(1+r*.6),P=Math.min(s-v,Math.floor(U*6*n)),F=2*Math.sin(Math.PI*Math.min(.16,t.band[0]*(t.band[1]/t.band[0])**o()*f*(1+a*.03)/n)),Y=(R?.25+1.5*o()**3:1.6)*(1-.72*x),B=0,q=0;for(let k=0;k<P;k++){let Q=(o()*2-1)*Math.exp(-k/(U*n))*Math.min(1,k/12);B+=F*q,q+=F*(Q-B-q/t.q),e[v+k]+=(q*1.1+B*.5)*Y}}let M=1-Math.exp(-2*Math.PI*t.top*(1-r*.25)/n),A=0,g=0;for(let R=0;R<s;R++)A+=(e[R]-A)*M,g+=(A-g)*M,e[R]=g;let b=0,S=Math.floor(n*Math.min(.3,p));for(let R=0;R<S;R++)b+=e[R]*e[R];let L=.2/Math.sqrt(b/S||1),[u,d,E,y]=t.thump,w=0;for(let R=0;R<s;R++){let x=R/n,c=Math.exp(-x/(E*(1+r*.7)));w+=2*Math.PI*(d+(u-d)*Math.exp(-x*28))*f/n,e[R]=Math.tanh((e[R]*L+Math.sin(w)*c*y*Math.min(1,R/40))*1.25)*Math.min(1,(s-R)/400)}return e}var ct,Ln,mo,Ia,go,_o,ii,Vi,Ua,cn=[],vo=[],Eo=[],gn=[],Na=[],xo=0,Fa=0,An=null,zi=!0,Ga=!1,Oa=0,ki=0,Mo=0,Ha=0,Ba=()=>{ct&&(Ln.gain.setTargetAtTime(zi?.85:0,ct.currentTime,.02),Ga||!zi?ct.suspend():ct.resume())},vt=()=>ct&&zi&&!Ga,st=Math.random,mi=32e3;function gi(e,n){let t=Math.floor(mi*e),a=new Float32Array(t);n(a,t,mi);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var Kn=e=>{let n=ct.createBuffer(1,e.length,mi);return n.copyToChannel(e,0),n},So=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(r*5*n)),p=a*2*Math.PI/n;for(let _=0;_<f;_++)e[s+_]+=Math.sin(_*p)*Math.exp(-_/(r*n))*o},To=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(a*5*n)),p=0;for(let _=0;_<f;_++)p+=(st()*2-1-p)*o,e[s+_]+=p*Math.exp(-_/(a*n))*r},Ro=(e,n=0)=>gi(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let f=0;f<r*(.22+n*.2);f++){let p=f/r;o+=2*Math.PI*(46+90*Math.exp(-p*28))*s/r,t[f]+=Math.sin(o)*Math.exp(-p*(15-n*7))*(1.1+n*.4)}To(t,r,0,.05,1.5,.35);for(let f=0;f<26+n*26;f++){let p=(.34+n*.4)*st()**1.5;To(t,r,p,.004+st()*(.016+n*.014),(.9-p*(1.8-n))*(.4+st()),.2+st()*.6),f%3===0&&So(t,r,p,(240+st()*900+e*60)*s,.02+st()*.05,.2)}for(let f of[173,291,437,688])So(t,r,.01,f*s*(.9+st()*.25),.07+n*.08,.16)}),Lu=e=>gi(.6,(n,t,a)=>{let r=0,o=0;for(let s=0;s<t;s++){let f=s/a,p=.04+.35*Math.exp(-f*16);r+=(st()*2-1-r)*p,o+=2*Math.PI*(70+330*Math.exp(-f*26))/a,n[s]=r*Math.exp(-f*9)*2.4+Math.sin(o)*Math.exp(-f*17)}for(let s=0;s<9+e*3;s++){let f=Math.floor((.05+st()*.38)*a),p=240+st()*420,_=Math.floor((.03+st()*.05)*a),M=0;for(let A=0;A<_&&f+A<t;A++){let g=A/_;M+=2*Math.PI*p*(1+g*1.4)/a,n[f+A]+=Math.sin(M)*Math.sin(g*Math.PI)*.42*(1-s*.04)}}}),Pu=()=>gi(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let f=s/t,p=st()*2-1;a+=(p-a)*(.03+.4*Math.exp(-f*9)),r+=(p-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-f*10))/t,e[s]=a*Math.exp(-f*4.2)*1.5+r*Math.exp(-f*2)*5+Math.sin(o)*Math.exp(-f*5)}}),Du=()=>gi(2,(e,n,t)=>{let a=(o,s,f,p)=>{let _=Math.floor(o*n),M=Math.floor(f*5*t),A=s*2*Math.PI/t;for(let g=0;g<M;g++)e[(_+g)%n]+=Math.sin(g*A)*Math.exp(-g/(f*t))*p},r=(o,s,f,p)=>{let _=Math.floor(o*n),M=Math.floor(s*5*t),A=0;for(let g=0;g<M;g++)A+=(st()*2-1-A)*p,e[(_+g)%n]+=A*Math.min(1,g/60)*Math.exp(-g/(s*t))*f};for(let[o,s]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let f=0;f<n;f++){let p=f/n*2*Math.PI;e[f]+=Math.sin(p*o*2)*s*(.7+.3*Math.sin(p*6+o))}for(let o=0;o<150;o++)r((o+st())/150,.02+st()*.03,.9+st()*.8,.05+st()*.05);for(let o=0;o<12;o++){let s=(o+st()*.12)/12,f=o%3?.55:1;a(s,58,.07,1.1*f);for(let p of[186,262,411,596])a(s,p*(.96+st()*.08),.035+st()*.03,.42*f);r(s,.012,1.6*f,.3)}for(let o=0;o<46;o++)a(st(),300+st()*620,.012+st()*.03,.09)}),Iu=e=>[112,171,268,391].forEach((n,t)=>bt(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function Pt(e,n,t=1,a,r=0){if(Oa>14)return;let o=ct.createBufferSource(),s=ct.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let f=ct.createBiquadFilter();f.type="lowpass",f.frequency.value=a,o.connect(f).connect(s)}else o.connect(s);s.connect(Ln),Oa++,o.onended=()=>Oa--,o.start(r)}function bt(e,n,t,a,r="triangle",o){let s=ct.createOscillator(),f=ct.createGain(),p=ct.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,p),o&&s.frequency.exponentialRampToValueAtTime(o,p+t),f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(a,p+.006),f.gain.exponentialRampToValueAtTime(1e-4,p+t),s.connect(f).connect(Ln),s.start(p),s.stop(p+t+.02)}var Ne={prepare(){An??(An={noise:gi(2,e=>{for(let n=0;n<e.length;n++)e[n]=st()*2-1}),crunch:[0,1,2,3,4].map(e=>Ro(e)),heavy:[0,1].map(e=>Ro(e,1)),crisps:[0,1,2].flatMap(e=>po.map(n=>ho(new Float32Array(Math.floor(mi*(n.over+.22))),mi,n,e,0))),bangs:[Pu()],steel:Du(),splats:[0,1,2].map(Lu)})},setEnabled(e){zi=e,Ba()},setPaused(e){Ga=e,Ba()},unlock(){if(ct){ct.state!=="running"&&vt()&&ct.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;ct=new e,Ln=ct.createGain(),Ln.gain.value=0;let n=ct.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,Ln.connect(n).connect(ct.destination),Ne.prepare(),mo=Kn(An.noise),cn=An.crunch.map(Kn),vo=An.heavy.map(Kn),Eo=An.crisps.map(Kn),gn=An.bangs.map(Kn),Ia=Kn(An.steel),Na=An.splats.map(Kn),An={};let t=(a,r,o)=>{let s=ct.createBufferSource(),f=ct.createBiquadFilter(),p=ct.createGain();return s.buffer=mo,s.loop=!0,f.type=a,f.frequency.value=r,f.Q.value=o,p.gain.value=0,s.connect(f).connect(p).connect(Ln),s.start(0,st()),[f,p]};[go,_o]=t("lowpass",120,1.4),ii=ct.createBufferSource(),Vi=ct.createGain(),ii.buffer=Ia,ii.loop=!0,Vi.gain.value=0,ii.connect(Vi).connect(Ln),ii.start(0),Ua=t("bandpass",2300,1.2)[1],Ba()},roll(e,n,t,a,r,o){if(!vt())return;let s=ct.currentTime;go.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),s,.05),ii.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),s,.08),_o.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),Vi.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,s,.05),Ua.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!vt())return;let a=ct.currentTime,r=Math.max(a,ki+.03),o=t>.5?vo:cn;r>a+.1||(ki=r,Ha=(Ha+1+Math.floor(st()*(o.length-1)))%o.length,Pt(o[Ha],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+st()*.12)*(1+Math.min(n,24)*.008),0,r),Ua.gain.setTargetAtTime(.12,a,.01))},slam(e){vt()&&ct.currentTime>Mo+.12&&(Mo=ct.currentTime,Pt(gn[0],.5*e,1.5,380),Pt(cn[0],.35*e,.7,1800))},boost(e=1){if(!vt())return;let n=ct.currentTime,t=ct.createBufferSource(),a=ct.createBiquadFilter(),r=ct.createGain();t.buffer=Ia,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),a.type="lowpass",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(a).connect(r).connect(Ln),t.start(n),t.stop(n+4.4),Pt(gn[0],.45+.4*e,.8,600),Iu(e),bt(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(vt()){bt(130,0,1.5,.1,"sawtooth",520),bt(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)bt(78,n,.16,.4,"sine",46)}},short(){vt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>bt(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){vt()&&[180,271,433,690].forEach(e=>bt(e,0,.9,.09,"triangle",e*.98))},coin(e){if(vt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);bt(n,0,.07,.04,"square"),bt(n*1.5,.05,.18,.04,"square")}},pad(){vt()&&(bt(140,0,.5,.12,"sawtooth",620),Pt(gn[0],.3,1.9))},crisp(){if(!vt())return;let e=ct.currentTime,n=Math.max(e,ki+.03);n>e+.1||(ki=n,Fa=(Fa+1+Math.floor(st()*2)+3*Math.floor(st()*3))%9,Pt(Eo[Fa],.8,.94+st()*.14,0,n))},splat(){if(!vt())return;let e=ct.currentTime,n=Math.max(e,xo+.045);n>e+.16||(xo=n,Pt(Na[Math.floor(st()*Na.length)],.85,.85+st()*.35,0,n),Pt(cn[0],.22,1.7,1600,n))},slip(){vt()&&bt(980,0,.75,.07,"sine",210)},magnet(){vt()&&(bt(62,0,1.1,.16,"sawtooth",96),bt(124,0,1.1,.06,"square",190))},siren(){if(vt())for(let e=0;e<4;e++)bt(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){vt()&&(Pt(gn[0],.7,1.35),Pt(cn[1],.5,.5,1100))},blast(e){vt()&&(Pt(gn[0],.75,.8,700),bt(70,0,.5,.35,"sine",32),e>2&&Pt(cn[2],.5,1.1,0,ct.currentTime+.06))},clip(){vt()&&Pt(cn[Math.floor(st()*cn.length)],.6,1.35+st()*.2)},bang(e=1){vt()&&Pt(gn[0],.95*e,.9+st()*.25)},land(e){vt()&&Pt(gn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){vt()&&([98,147,233,371].forEach(e=>bt(e,0,.7,.14,"triangle",e*.94)),Pt(cn[0],.7,.7))},wall(){vt()&&(Pt(gn[0],.6,1.7),Pt(cn[0],.5,.62,1500))},gold(){vt()&&[0,4,7,12,16].forEach((e,n)=>bt(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(vt()){let n=262*2**(e/12);bt(n,0,.35,.16),bt(n*1.5,0,.35,.09)}},tap(){vt()&&bt(560,0,.06,.07,"sine")},buy(){vt()&&([0,7,12].forEach((e,n)=>bt(330*2**(e/12),n*.05,.3,.12)),Pt(cn[0],.25,1.8))},no(){vt()&&bt(190,0,.16,.1,"triangle",140)},jackpot(){if(!vt())return;let e=ct.currentTime;Pt(gn[0],1,.75),Pt(cn[0],.8,.5,1600),Pt(gn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>bt(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)bt(1300+st()*1500,.4+n*.075,.09,.03,"square")},win(e){vt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>bt(392*2**(n/12),.1+t*.09,.5,.13))}};function Ao(e,n){let t={x:0,y:0,held:!1},a={},r=null,o=0,s=0,f=0,p=0,_=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",g=>{if(r===null){r=g.pointerId,o=f=g.clientX,s=p=g.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",g=>{if(g.pointerId!==r)return;f=g.clientX,p=g.clientY;let b=_(),S=L=>Math.max(-b,Math.min(b,L));o=f-S(f-o),s=p-S(p-s)});let M=g=>{g.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",M),addEventListener("pointercancel",M);let A={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",g=>{let b=A[g.key];b&&(a[b]=1,g.repeat||n())}),addEventListener("keyup",g=>{let b=A[g.key];b&&(a[b]=0)}),addEventListener("blur",()=>{for(let g in a)a[g]=0;r=null,t.held=!1}),t.read=()=>{let g=_(),b=L=>Math.max(-1,Math.min(1,L)),S=L=>Math.abs(L)<.06?0:L;return t.x=b((a.r?1:0)-(a.l?1:0)+(r!==null?S((f-o)/g):0)),t.y=b((a.u?1:0)-(a.d?1:0)+(r!==null?S((s-p)/g):0)),t},t}var Va=e=>document.getElementById(e),ka=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,fn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,rn={weight:fn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:fn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:fn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:fn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:fn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:fn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:fn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:fn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:fn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),brake:fn('<circle cx="24" cy="24" r="19" fill="#ff4b3e"/><path d="M24 12v20m-8-7 8 9 8-9" fill="none" stroke-width="9"/><path d="M24 12v20m-8-7 8 9 8-9" fill="none" stroke="#fff" stroke-width="4"/>'),lock:fn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:fn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},_i=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function za(e){let n=Va("party");if(n.textContent="",!ka())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function bo(e,n){if(!e||ka())return;let t=e.getBoundingClientRect(),a=Va("coins").getBoundingClientRect(),r=Va("party");for(let o=0;o<9;o++){let s=document.createElement("i"),f=t.left+t.width/2-14,p=t.top+t.height/2-14,_=a.left+6-f,M=a.top+5-p,A=(Math.random()-.5)*130,g=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${f}px;top:${p}px`,r.append(s);let b=s.animate([{transform:"scale(.3)"},{transform:`translate(${A}px,${g}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${_}px,${M}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});b.onfinish=()=>{s.remove(),n(o)}}}function Wa(e,n,t,a=0,r=700){if(!e)return;if(ka()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let f=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-f)**3)),f<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function Xa(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var Wi=[];function wo(e){e?(Wi=document.getAnimations().filter(n=>n.playState==="running"),Wi.forEach(n=>n.pause())):(Wi.forEach(n=>n.play()),Wi=[])}var jn=en(Xi(),1),ss=en(qa(),1),Xt=en(Po(),1),Nt=en(Io(),1),ls=en(qi(),1);var Yi=en(qi(),1),Ya=[1.1,7.5,12],No={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function $a(e){let n=No[e]??No.steel,t=new l.Group,a=new l.Group;t.add(a);let r=(y,w)=>{let R=new i.Mesh(y,w);return R.castShadow=!0,a.add(R),R},o=new l.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let y=o.attributes.uv;for(let w=0;w<y.count;w++)y.setXY(w,1-y.getY(w),y.getX(w))}r(o,new l.MeshStandardMaterial({map:Yi.tex[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:Yi.tex[n.glow],emissiveIntensity:1.6}:{}}));let s=[];for(let y of[-1,1])s.push(new l.CylinderGeometry(y>0?.965:1,y>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-y*.985,0,0));if(e==="steel"||e==="gold")for(let y of[-.55,.55])s.push(new l.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(y,0,0));r(an(s),new l.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let f=new l.RingGeometry(.3,.97,48,1);if(r(an([1,-1].map(y=>f.clone().rotateY(y*Math.PI/2).translate(y,0,0))),new l.MeshStandardMaterial({map:Yi.tex.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new l.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new l.MeshStandardMaterial({color:1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let y=[];for(let w=0;w<6;w++)for(let R=0;R<14;R++)y.push(new l.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((R+w%2/2)/14*Math.PI*2).translate(-.8+w*.32,0,0));r(an(y),new l.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let y=[];for(let w=0;w<18;w++)y.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(w/18*Math.PI*2));r(an(y),new l.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let p=96,_=new i.BoxGeometry(.34,.035,.42,3,1,4),M=_.attributes.position;for(let y=0;y<M.count;y++){let w=M.getZ(y),R=M.getX(y),x=1.028+M.getY(y)+Math.sin(R*23+w*17)*.004;M.setXYZ(y,R+Math.sin(w*19)*.03,Math.cos(w)*x,Math.sin(w)*x)}let A=new l.InstancedMesh(_,new l.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),p);A.count=0,A.frustumCulled=!1,a.add(A);let g=new l.Object3D,b=new i.Color,S=0;for(let y=0;y<p;y++)A.setColorAt(y,b.set(16777215));let L=new i.Matrix4,u=new i.Vector3,d=y=>Ya.some(w=>Math.abs(y-w)<.3)?.33:0,E=(y,w)=>{let R=Math.cos(y),x=Math.sin(y),c=0,v=(U,P)=>{c=Math.max(c,(U*x-P*R)*w+d(w+(U*R+P*x)*w))};for(let U=0;U<180;U++)v(Math.cos(U/90*Math.PI)*1.012,Math.sin(U/90*Math.PI)*1.012);for(let U of a.children){let P=U.geometry.attributes.position;if(U!==A)for(let F=0;F<P.count;F++)v(P.getY(F),P.getZ(F));else for(let F=0;F<A.count;F++){A.getMatrixAt(F,L);for(let Y=0;Y<P.count;Y++)u.fromBufferAttribute(P,Y).applyMatrix4(L),v(u.y,u.z)}}return c};return t.userData={spin:a,reach:E,clear(){S=0,A.count=0},stick(y,w,R,x=1){let c=S++%p;g.position.set(Math.max(-.8,Math.min(.8,w)),0,0),g.rotation.set(R,0,0),g.scale.set((.5+Math.random()*.9)*x,1+c%24*.0018,.7+Math.random()*.5),g.updateMatrix(),A.setMatrixAt(c,g.matrix),A.setColorAt(c,b.set(y)),A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,A.count=Math.min(p,S)}},t}var Kt=en(qa(),1),ai=en(Xi(),1),qt=en(qi(),1),Go=en(Oo(),1),Vo=en(Bo(),1),Uu=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0},{top:1869532,low:11855607,haze:12577012,sun:16774364,sunP:[.5,.62,.3],ramp:15983558,ground:16774104,rock:0,kind:"beach",cloud:.4,hemi:15005439,bounce:14206874,near:300,far:2100,dust:16773071,slick:[4182766,.8,.02],balls:"beach",legs:16183266},{top:262927,low:3807854,haze:657440,sun:16773852,sunP:[.6,.55,.35],ramp:13226222,ground:0,rock:9077928,kind:"space",cloud:0,hemi:11187455,bounce:3826360,near:500,far:2600,night:!0,space:!0,dust:11187967,slick:[6160234,.85,.05],balls:"asteroid",legs:0,lit:[1.35,2.6]},{top:16251124,low:15791086,haze:15331048,sun:16777215,sunP:[.3,.9,.25],ramp:11451852,ground:0,rock:0,kind:"market",cloud:0,hemi:16777215,bounce:13226710,near:260,far:1500,dust:15921906,slick:[16645627,.97,.12],balls:"orange",legs:10135220,lit:[1.75,1.5]},{top:15332346,low:16183266,haze:15131868,sun:16773334,sunP:[.62,.7,.15],ramp:16751164,ground:0,rock:0,kind:"bedroom",cloud:0,hemi:16775406,bounce:13215354,near:420,far:2300,dust:15787220,slick:[16732058,.82,.04],balls:"marble",legs:16763194,lit:[1.9,2.3]}],Dt=(e,n)=>new l.MeshLambertMaterial({color:e,...n}),ot=e=>an(e.map(n=>n.index?n.toNonIndexed():n)),$i=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);if(night>1.5){vec2 p=v.xy/(abs(v.z)+.55);float f=n(p*2.2+7.)*.5+n(p*4.9)*.3+n(p*11.)*.2,e=n(p*1.6-3.)*.55+n(p*5.3+1.)*.3+n(p*12.)*.15;vec3 k=top+low*smoothstep(.45,.85,f)*1.5+vec3(.02,.2,.34)*smoothstep(.5,.85,e);for(int i=0;i<2;i++){float g=i==0?120.:260.;vec2 q=p*g,j=floor(q);float w=h(j+float(i)*17.);if(w>.985)k+=smoothstep(.42,.0,length(fract(q)-.5))*(.4+60.*(w-.985))*mix(vec3(1.),vec3(.65,.8,1.),h(j+3.));}float s2=max(0.,dot(v,dir));k+=sun*(pow(s2,900.)*5.+pow(s2,30.)*.35);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
return;}vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Nu(e,n,t,a){let r=(N,G,te)=>{let he=[],H=[],ne=[],ce=N[0].length;N.forEach((le,Ae)=>le.forEach((Qe,we)=>{if(he.push(...Qe),H.push(...G?G(we,Ae):[0,0]),Ae&&we){let Xe=(Ae-1)*ce+we-1,pt=Xe+1,je=Xe+ce,Ee=je+1;te?ne.push(Xe,je,pt,pt,je,Ee):ne.push(Xe,pt,je,pt,Ee,je)}}));let se=new i.BufferGeometry;return se.setAttribute("position",new i.Float32BufferAttribute(he,3)),se.setAttribute("uv",new i.Float32BufferAttribute(H,2)),se.setIndex(ne),se.computeVertexNormals(),se},o=(N,G,te=0)=>[e.cx(G)+N,e.yAt(G)+e.slant(G)*N+te,-G],p=e.L.ramp,_=p==="zigzag",M=p==="broken",A={stairs:[0,t.night?7306192:t.snow?8369372:14717018],rainbow:[16730955,16751150,16766510,5230922,3126527,5925887,12602367],ski:[16777215,3117055],bolt:[16765466,16751135],broken:[9080984]}[p],g=!!A,b=new l.MeshLambertMaterial({map:qt.tex.ramp,color:p==="water"?3982578:t.ramp}),S=Dt(3881532,{side:i.DoubleSide}),L=Dt(2895411),u=Dt(2303274,{side:i.DoubleSide}),d=A?.map(N=>p==="stairs"?N?new l.MeshLambertMaterial({map:qt.tex.ramp,color:new i.Color(t.ramp).multiply(new i.Color(N))}):b:M?new l.MeshLambertMaterial({map:qt.tex.lot,color:14672874}):new l.MeshLambertMaterial({map:qt.tex.ramp,color:N})),E=[],y=[],w=[],R=[],x=[],c=[],v=[],U=[],P=[],F=[],Y=[],B=[],q=N=>{let G=e.shape(N),te=[];for(let he=9;he>0;he--)te.push(-G.flat-G.wall*he/9);if(G.mid)for(let he of[-G.flat,-(G.flat+G.mid)/2,...[-4,-3,-2,-1,0,1,2,3,4].map(H=>G.mid*H/4),(G.flat+G.mid)/2,G.flat])te.push(he);else for(let he=-3;he<=3;he++)te.push(G.flat*he/3);for(let he=1;he<=9;he++)te.push(G.flat+G.wall*he/9);return{s:G,E:G.edge,top:(0,Kt.wallY)(G.edge,G),us:te,W:he=>(0,Kt.wallY)(Math.max(-G.edge,Math.min(G.edge,he)),G)}},k=0;for(let N of e.pieces){let G=N.a+(N.a>0?.001:0),te=[],he=[],H=[],ne=0,ce=se=>{if(!ne)return;let le=new i.Mesh(ot(te),se??b);le.receiveShadow=!0,n.add(le,new i.Mesh(ot(he),S)),H.length&&!(M&&se!==b)&&n.add(new i.Mesh(ot(H),L)),te=[],he=[],H=[],ne=0};for(let se of e.runs(G,N.b,3)){let le=_&&e.tread(se[0]).bank,Ae=se[0],Qe=se.at(-1),we=se.map(q),Xe=we.map(({us:Ee,W:Le})=>{let ye=[0];for(let De=1;De<Ee.length;De++)ye.push(ye[De-1]+Math.hypot(Ee[De]-Ee[De-1],Le(Ee[De])-Le(Ee[De-1])));return ye});if(le){let Ee=Math.sign(le),{us:Le,W:ye,E:De,top:$e}=we[0],He=I=>e.yAt(I)-Math.abs(le)*(De+1.2)-1.5,tt=[-De-1.2,...Le,De+1.2],yt=I=>ye(I),Ct=(I,Ke,ft)=>[e.cx(Ke)+I,ft,-Ke];P.push(r(se.map(I=>Le.map(Ke=>o(Ke,I,yt(Ke)))),(I,Ke)=>[Xe[Ke][I]/16,se[Ke]/16])),U.push(r([Qe-1.1,Qe].map(I=>Le.map(Ke=>o(Ke,I,yt(Ke)+.06)))));for(let I of[-1,1])F.push(r(se.map(Ke=>[o(I*De,Ke,$e),o(I*(De+1.2),Ke,$e)]),(Ke,ft)=>[se[ft]/12,.1+Ke*.1],I<0));for(let I of[-1,1])F.push(r(se.map(Ke=>[o(I*(De+1.2),Ke,$e),Ct(I*(De+1.2),Ke,He(Ke))]),(Ke,ft)=>[se[ft]/12,Ke*(I===Ee?.9:.3)],I<0));for(let I of[Ae,Qe])F.push(r([tt.map(Ke=>o(Ke,I,yt(Ke))),tt.map(Ke=>Ct(Ke,I,He(I)))],(Ke,ft)=>[tt[Ke]/12,ft*.6],I===Ae));for(let I of[Ae+(Qe-Ae)*.3,Ae+(Qe-Ae)*.7])Y.push(new l.CylinderGeometry(1.15,1.15,70,14).rotateZ(Math.PI/2).translate(e.cx(I)+Ee*(De+36),e.yAt(I)+.6,-I),new l.CylinderGeometry(1.9,1.9,1,14).rotateZ(Math.PI/2).translate(e.cx(I)+Ee*(De+1.8),e.yAt(I)+.6,-I));continue}for(let Ee=0;Ee<se.length-1;Ee+=40){let Le=se.slice(Ee,Ee+40+1),ye=we.slice(Ee,Ee+40+1);ne+=Le.length,te.push(r(Le.map(($e,He)=>ye[He].us.map(tt=>o(tt,$e,ye[He].W(tt)))),($e,He)=>[Xe[Ee+He][$e]/16,Le[He]/16]),...[-1,1].map($e=>r(Le.map((He,tt)=>[o($e*ye[tt].E,He,ye[tt].top),o($e*(ye[tt].E+1.6),He,ye[tt].top)]),(He,tt)=>[He*.1,Le[tt]/16],$e<0))),he.push(...[-1,1].map($e=>r(Le.map((He,tt)=>[o($e*(ye[tt].E+1.6),He,ye[tt].top),o($e*(ye[tt].E+1.6),He,-2.4)]),null,$e<0)),r(Le.map(($e,He)=>[o(-ye[He].E-1.6,$e,-2.4),o(ye[He].E+1.6,$e,-2.4)]),null,!0));let De=($e,He)=>o($e*(ye[He].E+1),Le[He],ye[He].top);for(let $e of[-1,1]){for(let He=Ee?1:0;He<Le.length;He++)if((Ee+He)%2===0||Le[He]===N.b){let tt=De($e,He);H.push(new i.BoxGeometry(.24,1.8,.24).translate(tt[0],tt[1]+.85,tt[2]))}for(let He=1;He<Le.length;He++)for(let tt of[.8,1.6]){let yt=De($e,He-1),Ct=De($e,He),I=Ct[0]-yt[0],Ke=Ct[1]-yt[1],ft=Ct[2]-yt[2],xt=Math.hypot(I,Ke,ft);H.push(new i.BoxGeometry(.14,.26,xt).rotateX(Math.asin(-Ke/-xt)*1).rotateY(Math.atan2(-I,-ft)).translate((yt[0]+Ct[0])/2,(yt[1]+Ct[1])/2+tt,(yt[2]+Ct[2])/2))}}ne>=40&&!g&&ce()}if(g&&ce(Ae===G||Qe===N.b?b:d[k++%d.length]),p==="water"){let Ee=se.map((ye,De)=>De).filter(ye=>se[ye]>64&&se[ye]<e.len-205),Le=we[0].us.map((ye,De)=>De).filter(ye=>ye>3&&ye<we[0].us.length-4);Ee.length>1&&E.push(r(Ee.map(ye=>Le.map(De=>o(we[ye].us[De],se[ye],we[ye].W(we[ye].us[De])+.05))),(ye,De)=>[ye/5,se[Ee[De]]/26]))}if(p==="twister")for(let Ee=0;Ee+2<se.length;Ee+=5)y.push(r([0,1,2].map(Le=>we[Ee+Le].us.map(ye=>o(ye,se[Ee+Le],we[Ee+Le].W(ye)+.045)))));if(M&&Ae!==G&&Qe!==N.b){for(let Ee of[-1,1])w.push(r(se.map((Le,ye)=>[o(Ee*12.2,Le,.05),o(Ee*12.7,Le,.05)])));for(let Ee=Ae+3;Ee<Qe-6;Ee+=9)R.push(r([Ee,Ee+5].map(Le=>[o(-.35,Le,.05),o(.35,Le,.05)])));for(let Ee of[Ae,Qe])for(let Le=-15;Le<=15;Le+=2.3){let ye=Math.abs(Math.sin(Le*12.9+Ee*7.3)),De=Ee===Ae?-1:1,$e=o(Le,Ee+De*.25,-.75-ye*1.2);x.push(new i.BoxGeometry(1+ye*1.5,.7+ye*.9,.6+ye*1.1).rotateY(ye*3).rotateX(ye*2).translate(...$e)),ye>.35&&c.push(new l.CylinderGeometry(.1,.1,2.6+ye*2,5).rotateX(Math.PI/2+(ye-.6)*.9).translate($e[0]+.8,$e[1]+.35,$e[2]-De*1.4))}}let pt=(Ee,{us:Le,W:ye,E:De},$e)=>{let He=[-De-1.6,...Le,De+1.6];return[He.map(tt=>o(tt,Ee,ye(tt)+$e)),He]},je=[Ae,Qe].map((Ee,Le)=>[Ee,we[Le?we.length-1:0]]);for(let[Ee,Le]of je){if(Ee===Ae&&N.a<0&&Ae===G)continue;let ye=Ee===Qe&&Qe!==N.b?Math.max(2.4,e.steps.find(He=>He.d===Ee).drop+.4):2.4,[De,$e]=pt(Ee,Le,.04);v.push(r([De,$e.map(He=>o(He,Ee,-ye))]))}Ae===G&&N.a>0&&v.push(r([G,G+.7].map(Ee=>pt(Ee,we[0],.05)[0]))),Qe===N.b?U.push(r([N.b-1.6,N.b].map(Ee=>{let Le=q(Ee);return Le.us.map(ye=>o(ye,Ee,Le.W(ye)+.06))}))):(M?x:g?B:U).push(r([Qe-1.3,Qe].map(Ee=>{let Le=we.at(-1);return Le.us.map(ye=>o(ye,Ee,Le.W(ye)+.06))})))}ce()}if(P.length){let N=new i.Mesh(ot(P),new l.MeshStandardMaterial({map:qt.tex.ramp,color:t.night?11844848:15660024,metalness:.85,roughness:.32}));N.receiveShadow=!0;let G=new i.Mesh(ot(F),new l.MeshLambertMaterial({map:qt.tex.ramp,color:t.night?11569784:15252868,side:i.DoubleSide}));n.add(N,G,new i.Mesh(ot(Y),new l.MeshStandardMaterial({color:11187131,metalness:.9,roughness:.28})))}if(B.length&&n.add(new i.Mesh(ot(B),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide}))),E.length){let N=qt.tex.flow,G=new i.Mesh(ot(E),new l.MeshBasicMaterial({map:N,color:14678271,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:i.DoubleSide}));G.renderOrder=1,n.add(G),a.moves.push(te=>{N.offset.y=-(te*1.1)%1})}if(y.length&&n.add(new i.Mesh(ot(y),new l.MeshLambertMaterial({color:16726876,side:i.DoubleSide}))),w.length&&n.add(new i.Mesh(ot(w),new l.MeshLambertMaterial({color:16777215,side:i.DoubleSide})),new i.Mesh(ot(R),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})),new i.Mesh(ot(x),Dt(12170410,{side:i.DoubleSide})),new i.Mesh(ot(c),Dt(9062956))),p==="twin"){let N=e.gaps.slice(0,-1).map((G,te)=>{let he=[];for(let H=G.end+55;H<e.gaps[te+1].d-55;H+=4)he.push(H);return he}).filter(G=>G.length>1).map(G=>r(G.map(te=>[-.55,.55].map(he=>o(he,te,(0,Kt.wallY)(he,e.shape(te))+.06)))));N.length&&n.add(new i.Mesh(ot(N),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})))}if(p==="tunnel"){let N=[16730911,16761370,1626080,16719784,4972570],G=N.map(()=>[]),te=[],he=0;for(let H of e.pieces)if(H.s.edge>17.9&&H.s.R===11.2){let ne=H.s.edge+1.2,ce=(0,Kt.wallY)(H.s.edge,H.s),se=[];for(let le=H.a+3;le<H.b-1;le+=13)se.push(le);for(let le of se)G[he++%5].push(new l.TorusGeometry(ne,.5,6,26,Math.PI).translate(...o(0,le,ce)));for(let le=1;le<se.length;le++)for(let Ae of[.22,.5,.78]){let Qe=o(Math.cos(Ae*Math.PI)*ne,se[le-1],ce+Math.sin(Ae*Math.PI)*ne),we=o(Math.cos(Ae*Math.PI)*ne,se[le],ce+Math.sin(Ae*Math.PI)*ne),Xe=new i.Vector3(...we).sub(new i.Vector3(...Qe));te.push(new l.CylinderGeometry(.13,.13,Xe.length(),5).applyQuaternion(new l.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),Xe.clone().normalize())).translate((Qe[0]+we[0])/2,(Qe[1]+we[1])/2,(Qe[2]+we[2])/2))}}G.forEach((H,ne)=>H.length&&n.add(new i.Mesh(ot(H),t.night?new l.MeshBasicMaterial({color:N[ne]}):Dt(N[ne],{emissive:N[ne],emissiveIntensity:.35})))),te.length&&n.add(new i.Mesh(ot(te),L))}v.length&&n.add(new i.Mesh(ot(v),u)),U.length&&n.add(new i.Mesh(ot(U),Dt(16730911)));let Q=[];for(let N of e.gaps)for(let G=N.d-40;G<N.d-6;G+=11)for(let te of[-1,1])Q.push(r([[o(0,G+4.4,.07),o(te*5.2,G,.07)],[o(0,G+1.4,.07),o(te*5.2,G-3,.07)]]));Q.length&&n.add(new i.Mesh(ot(Q),new l.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let V=e.pads.map(N=>r([-3,-1,1,3].map(G=>[-1,-.33,.33,1].map(te=>[N.x+te*2.2,e.y(N.x+te*2.2,N.d+G)+.09,-N.d-G])),(G,te)=>[G/3,te/3]));V.length&&n.add(new i.Mesh(ot(V),new l.MeshBasicMaterial({map:qt.tex.pad,side:i.DoubleSide})));let Z=a.coins=new l.InstancedMesh(new l.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Dt(16762394,{emissive:9067008}),Math.max(1,e.coins.length));Z.frustumCulled=!1,n.add(Z);let $=[];for(let N=e.len-Kt.RUSH;N<e.len-12;N+=13)for(let G of[-1,1])$.push(r([[o(0,N+5,.07),o(G*6.5,N,.07)],[o(0,N+1.8,.07),o(G*6.5,N-3.2,.07)]]));n.add(new i.Mesh(ot($),new l.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let N of e.kicks){let te=[];for(let ce=0;ce<=8;ce++){let se=N.d+N.len*ce/8*.999;te.push([-1,-.5,0,.5,1].map(le=>[N.x+le*N.hw,e.y(N.x+le*N.hw*.98,se+.001)+.03,-se]))}let he=ce=>[ce[0],e.yAt(-ce[2])-.4,ce[2]],H=new i.Mesh(ot([r(te),r([te[8],te[8].map(he)]),...[0,4].map(ce=>r(te.map(se=>[se[ce],he(se[ce])]),null,ce===0))]),Dt(16730911,{side:i.DoubleSide}));H.receiveShadow=!0,H.castShadow=!0,n.add(H);let ne=[];for(let ce=0;ce<3;ce++){let se=N.d+2.6+ce*2.6,le=Ae=>e.y(N.x,se+Ae)+.1;for(let Ae of[-1,1])ne.push(r([[[N.x,le(1.5),-se-1.5],[N.x+Ae*2.2,le(0),-se]],[[N.x,le(.7),-se-.7],[N.x+Ae*2.2,le(-.8),-se+.8]]]))}n.add(new i.Mesh(ot(ne),new l.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function Fu(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let v=-160;v<=e.d1+950;v+=32)o.push(v);let s=a()*9,f=(v,U)=>{let P=Math.max(0,Math.abs(v)-45),F=Math.sin(v*.021+U*.013+s)*.5+Math.sin(v*.047-U*.029+s*2)*.3+Math.sin(U*.071+v*.09)*.2,Y=Math.max(0,U-e.d1-90);return Math.min(P,200)*.17*(1+F)+(P>260?(t.night?20:150)*Math.min(1,(P-260)/60)*(.8+F*.5):0)+F*9+Math.min(1,Y/700)*150*(.8+F*.6)},p=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,_=(v,U)=>p(U)+f(v,U),M=[],A=[],g=new i.Color(t.ground),b=new i.Color(t.rock),S=new i.Color,L=(v,U)=>[v+e.cx(U),_(v,U),-U],u=(v,U,P)=>{M.push(...v,...U,...P);let F=U[0]-v[0],Y=U[1]-v[1],B=U[2]-v[2],q=P[0]-v[0],k=P[1]-v[1],Q=P[2]-v[2],V=Y*Q-B*k,Z=B*q-F*Q,$=F*k-Y*q,N=Math.abs(Z)/Math.hypot(V,Z,$);S.copy(b).lerp(g,Math.max(0,Math.min(1,(N-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let G=0;G<3;G++)A.push(S.r,S.g,S.b)};for(let v=0;v<o.length-1;v++)for(let U=0;U<r.length-1;U++){let P=L(r[U],o[v]),F=L(r[U+1],o[v]),Y=L(r[U],o[v+1]),B=L(r[U+1],o[v+1]);u(P,F,Y),u(F,B,Y)}let d=new i.BufferGeometry;d.setAttribute("position",new i.Float32BufferAttribute(M,3)),d.setAttribute("color",new i.Float32BufferAttribute(A,3)),d.computeVertexNormals(),n.add(new i.Mesh(d,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let E=new l.Object3D,y=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,w=v=>{let U=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(v+a()**1.6*330),U]};if(t.kind==="tower"){let v=new i.BoxGeometry(1,1,1).translate(0,.5,0),U=new l.InstancedMesh(v,new l.MeshBasicMaterial({map:qt.tex.win}),y),P=[];for(let F=0;F<y;F++){let[Y,B]=w(48);E.position.set(Y+e.cx(B),_(Y,B)-6,-B),E.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),E.rotation.set(0,0,0),E.updateMatrix(),U.setMatrixAt(F,E.matrix),U.setColorAt(F,S.setHSL(.55+a()*.3,.35,.55+a()*.25)),P.push([E.position.x,E.position.y+E.scale.y,-B,E.scale.x,E.scale.z])}return U.frustumCulled=!1,n.add(U),P}let R=(v,U)=>{let P=v.index?v.toNonIndexed():v,F=P.attributes.position.count,Y=new Float32Array(F*3);S.set(U);for(let B=0;B<F;B++)S.toArray(Y,B*3);return P.setAttribute("color",new i.BufferAttribute(Y,3)),P},x=t.kind==="pine"?an([R(new l.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,U,P])=>[R(new l.ConeGeometry(v,U,7).translate(0,P,0),t.tree),...t.snow?[R(new l.ConeGeometry(v*.72,U*.66,7).translate(0,P+U*.2,0),16777215)]:[]])]):an([R(new l.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),R(new l.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),R(new l.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),R(new l.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),R(new l.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),c=new l.InstancedMesh(x,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),y);for(let v=0;v<y;v++){let[U,P]=w(30),F=(t.kind==="pine"?1.1:.9)+a()*1.3;E.position.set(U+e.cx(P),_(U,P)-1,-P),E.rotation.set(0,a()*6,0),E.scale.set(F,F*(.85+a()*.5),F),E.updateMatrix(),c.setMatrixAt(v,E.matrix),c.setColorAt(v,S.setHSL(0,0,.72+a()*.28))}c.frustumCulled=!1,n.add(c)}function Ou(e){let n=new l.SphereGeometry(1,26,18).toNonIndexed(),t=n.attributes.position,a=[],r=new i.Color;for(let s=0;s<t.count;s+=3){let f=(t.getX(s)+t.getX(s+1)+t.getX(s+2))/3,p=(t.getY(s)+t.getY(s+1)+t.getY(s+2))/3,_=(t.getZ(s)+t.getZ(s+1)+t.getZ(s+2))/3,M=Math.atan2(_,f)/Math.PI+1;r.set(e==="beach"?Math.abs(p)>.96?16777215:[16726862,16777215,2068479,16777215,16761370,16777215][Math.floor(M*3)%6]:e==="orange"?p>.97?4164140:s/3%5?16747028:16087560:[1616127,737198,16777215,16732058][Math.floor((M*2+p*1.4+4)%4)]);for(let A=0;A<3;A++)r.toArray(a,a.length)}n.setAttribute("color",new i.Float32BufferAttribute(a,3));let o=new i.Mesh(n,e==="marble"?new l.MeshStandardMaterial({vertexColors:!0,roughness:.06,metalness:.15}):new l.MeshLambertMaterial({vertexColors:!0}));return e==="orange"&&o.add(new i.Mesh(ot([new l.CylinderGeometry(.05,.07,.22,6).translate(0,1.06,0),new l.SphereGeometry(.28,8,5).scale(1.3,.12,.7).translate(.3,1.08,0)]),Dt(4164140))),o}function Hu(e,n,t,a,r){let o=new i.Vector3;for(let s of e.L.hazards){let f=e.cx(s.d),p=e.yAt(s.d),_=new l.Group;if(_.userData.h=s,s.type==="slick"){let A=[],g=[],b=u=>{for(let d=0;d<34;d++){let E=d/34*Math.PI*2,y=u*(1+.1*Math.sin(E*3+s.d)+.07*Math.sin(E*7)),w=s.u+Math.cos(E)*s.hw*y,R=s.d+Math.sin(E)*s.hl*y;A.push(e.cx(R)+w,e.y(e.cx(R)+w,R)+.07,-R)}},S=[.02,.35,.65,.85,1];S.forEach(b);for(let u=0;u<S.length-1;u++)for(let d=0;d<34;d++){let E=u*34+d,y=u*34+(d+1)%34;g.push(E,y,E+34,y,y+34,E+34)}let L=new i.BufferGeometry;L.setAttribute("position",new i.Float32BufferAttribute(A,3)),L.setIndex(g),L.computeVertexNormals(),_.add(new i.Mesh(L,new l.MeshStandardMaterial({color:t.slick?.[0]??(t.snow?10478847:723986),roughness:t.slick?.[2]??.04,metalness:t.snow||t.slick?.1:.35,transparent:!0,opacity:t.slick?.[1]??(t.snow?.82:.93),side:i.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(s.type==="boulder"&&t.balls&&t.balls!=="asteroid"){let M=Ou(t.balls);M.scale.setScalar(s.r),M.castShadow=!0,_.add(M),r.moving=!0}else if(s.type==="boulder"){let M=new l.IcosahedronGeometry(1,t.snow?3:1),A=M.attributes.position;for(let b=0;b<A.count;b++){o.fromBufferAttribute(A,b);let S=t.snow?1:1+.13*Math.sin(o.x*5.1+o.y*7.3)+.09*Math.sin(o.z*8.7+o.x*3);A.setXYZ(b,o.x*S,o.y*S,o.z*S)}M.computeVertexNormals();let g=new i.Mesh(M,new l.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new i.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));g.scale.setScalar(s.r),g.castShadow=!0,t.snow&&g.add(new i.Mesh(ot([0,1,2,3,4,5,6].map(b=>new l.IcosahedronGeometry(.17,0).translate(...o.setFromSphericalCoords(.95,b*.8+.3,b*2.4).toArray()))),Dt(8360870))),_.add(g),r.moving=!0}else if(s.type==="ball"){let M=e.shape(s.d),A=M.edge+2.4,g=s.L+s.r+.3,b=(0,Kt.wallY)(M.edge,M),S=new i.Mesh(ot([...[-1,1].flatMap(y=>[new i.BoxGeometry(.9,g-b+3,.9).translate(y*A,(g+b)/2-1.5,0),new i.BoxGeometry(.4,6.4,.4).rotateZ(y*.8).translate(y*(A-2.2),g-2.2,0)]),new i.BoxGeometry(A*2+1,1,1.1).translate(0,g,0),new i.BoxGeometry(1.8,.9,1.7).translate(0,g-.7,0)]),Dt(16757274));S.position.set(f,p,-s.d),n.add(S);let L=_.userData.swing=new l.Group,u=s.L;L.position.set(f,p+g,-s.d);let d=new i.Mesh(ot([new l.SphereGeometry(s.r,22,16),new l.CylinderGeometry(.5,.7,.8,10).translate(0,s.r+.1,0)]).translate(0,-u,0),new l.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),E=new i.Mesh(new l.CylinderGeometry(s.r*1.012,s.r*1.012,.6,24,1,!0).translate(0,-u,0),Dt(16726815));d.castShadow=!0,L.add(d,E,new i.Mesh(ot(Array.from({length:14},(y,w)=>new i.BoxGeometry(w%2?.34:.14,(u-s.r)/14+.05,w%2?.14:.34).translate(0,-(w+.5)*(u-s.r)/14,0))),Dt(2303533))),_.add(L)}else if(s.type==="magnet"){let M=e.shape(s.d),A=s.side*(M.flat+4.5),g=(0,Kt.wallY)(M.flat+4.5,M)+11,b=s.side*(M.edge+2.2),S=new l.Group,L=new l.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),u=[-1,1].map(w=>new l.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,w*2.6,0)),d=[-1,1].map(w=>new l.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,w*2.6,0));S.add(new i.Mesh(ot([L,...u]),Dt(15736622)),new i.Mesh(ot(d),new l.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),S.children[0].castShadow=!0,S.position.set(f+A,p+g,-s.d),s.side<0&&(S.rotation.y=Math.PI),S.rotation.order="YZX",S.scale.setScalar(1.7),_.userData.magnet=S,n.add(new i.Mesh(ot([new i.BoxGeometry(1,g+6,1).translate(f+b,p+g/2,-s.d),new i.BoxGeometry(Math.abs(b-A),1,1).translate(f+(b+A)/2,p+g,-s.d)]),Dt(16757274)));let E=[];for(let w of[-17,-8.5,0,8.5])for(let R of[-4.5,0,4.5]){let x=(c,v)=>{let U=s.d+w+v;return[e.cx(U)+R+c*s.side,e.y(e.cx(U)+R+c*s.side,U)+.08,-U]};for(let c of[-1,1])for(let v of[[x(1.5,0),x(0,c*2),x(-1.1,c*2)],[x(1.5,0),x(-1.1,c*2),x(.4,0)]])E.push(...v.flat())}let y=new i.BufferGeometry;y.setAttribute("position",new i.Float32BufferAttribute(E,3)),y.computeVertexNormals(),n.add(new i.Mesh(y,new l.MeshBasicMaterial({color:16723790,side:i.DoubleSide}))),_.add(S)}n.add(_),r.hazards.push(_)}}function ko(e){let n=new l.Group,t=Uu[e.L.world],a=(0,ai.rng)(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[],moves:[]};Nu(e,n,t,r),Hu(e,n,t,a,r);let o=Vo.PLACES[t.kind],s=o?o(e,n,t,a):null,f=o?[]:Fu(e,n,t,a);if(s&&r.moves.push(s),t.night&&r.moves.push((0,Go.lights)(e,n,f,t.space)),r.tick=u=>{for(let d of r.moves)d(u)},t.legs!==0){let u=[];if(e.L.ramp==="broken")for(let d=0;d<e.steps.length-1;d++){let E=(e.steps[d].d+e.steps[d+1].d)/2;u.push(new i.BoxGeometry(9,100,5).translate(e.cx(E),e.yAt(E)-53.5,-E),new i.BoxGeometry(26,3,6).translate(e.cx(E),e.yAt(E)-6.5,-E))}for(let d=24;d<e.len;d+=48){if(e.gapAt(d)||e.slant(d)&&e.steps.length)continue;let E=e.shape(d).edge;for(let y of[-1,1])u.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(d)+y*(E-1),e.yAt(d)-46.5+Math.min(0,y*e.slant(d)*(E-1)),-d));u.push(new i.BoxGeometry(E*2,1.6,1.4).translate(e.cx(d),e.yAt(d)-14,-d))}for(let d=e.d0+14;d<e.d1;d+=48)for(let E of[-1,1])u.push(new i.BoxGeometry(3,90,3).translate(e.endX+E*(Kt.DECK-4),e.deckY-47,-d));n.add(new i.Mesh(ot(u),Dt(t.legs??(t.night?4870008:8091504))))}let p=e.d1-e.d0,_=e.endX,M=e.deckY,A=new i.Mesh(new i.PlaneGeometry(Kt.DECK*2+4,p).rotateX(-Math.PI/2).translate(_,M,-(e.d0+p/2)),Dt(16777215,{map:qt.tex.lot}));{let u=A.geometry.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,u.getX(d)*6,u.getY(d)*p/9)}A.receiveShadow=!0,n.add(A);let g=[];for(let u of[-1,1])g.push(new i.BoxGeometry(1.4,3,p).translate(_+u*(Kt.DECK+1.3),M+.4,-(e.d0+p/2)));g.push(new i.BoxGeometry(Kt.DECK*2+4,2.4,.6).translate(_,M-1.3,-e.d0)),n.add(new i.Mesh(ot(g),Dt(16730911)));let b=[new i.PlaneGeometry(Kt.DECK*2,.3).rotateX(-Math.PI/2).translate(_,M+.03,4.6-e.row0)],S=ot([0,-1,1,-2,2].map(u=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(u*9,0,0)));for(let u=0;u<ai.ROWS;u++){let d=-(e.row0+u*e.rowGap+e.numAt+3);b.push(new i.PlaneGeometry(Kt.DECK*2,.3).rotateX(-Math.PI/2).translate(_,M+.03,d));let E=new i.Mesh(S,new l.MeshBasicMaterial({map:(0,qt.label)("x"+ai.MULT[u],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));E.position.set(_,M+.05,d+3),E.material.map.userData.keep=!1,r.nums.push(E.material),n.add(E)}n.add(new i.Mesh(ot(b),new l.MeshBasicMaterial({color:16777215})));let L=r.boss=new l.Group;{let u=new l.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),d=new i.Mesh(ot([new l.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new l.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),u),E=new i.Mesh(ot(Ya.map(R=>new l.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,R,0))),Dt(16730911));d.castShadow=!0;let y=new i.Mesh(new l.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new l.MeshBasicMaterial({map:(0,qt.label)("x5","#14171c",256,128,null),transparent:!0}));y.material.map.userData.keep=!1,y.position.y=9.8;let w=y.clone();w.rotation.y=1.12,L.add(d,E,y,w),L.position.set(_,M,-(e.boss+7)),n.add(L)}for(let u of e.L.walls){let d=e.cx(u.d)+u.u,E=new i.Mesh(new i.BoxGeometry(u.hw*2,u.h+2,1.3).translate(0,u.h/2-1,0),Dt(16777215,{map:u.steel?qt.tex.steelgate:qt.tex.brick}));u.amp&&n.add(new i.Mesh(ot([-.9,.9].map(w=>new i.BoxGeometry(26,.16,.22,1).translate(e.cx(u.d),e.yAt(u.d)+.08,w-u.d))),Dt(2895411))),E.castShadow=E.receiveShadow=!0,E.position.set(d,e.y(d,u.d),-u.d),E.rotation.z=Math.atan(e.slant(u.d)),n.add(E),r.walls.push(E)}return r.sign=(u,d,E,y,w=2.6)=>{let R=(0,qt.label)(u+"T","#ffffff");R.userData.keep=!1;let x=new l.Sprite(new l.SpriteMaterial({map:R,depthTest:!1,transparent:!0,fog:!1}));return x.scale.set(w*2,w,1),x.position.set(d,E,-y),x.renderOrder=8,x.userData.need=u,n.add(x),r.signs.push(x),x},r}function Ki(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var Zi=en(Xi(),1),wt=1382429,wn=1780280,Za=12831441,bn=2830392,Ei=16774351,Qi=13832731,_t=-1,vi=(e,n,t)=>e+(n-e)*t;function Bu(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let f=[];for(let S=0;S<e.length-1;S++){let L=Math.max(1,Math.round((e[S+1][0]-e[S][0])/o));for(let u=0;u<L;u++)f.push(e[S].map((d,E)=>vi(d,e[S+1][E],u/L)))}f.push(e.at(-1));let p=([S,L,u,d,E])=>{let y=u>L+.02,w=E*t,R=[[0,n],[d*.8,n],[d,n+.12],[d*1.015,vi(n,L,.55)],[d*.985,L-.07],[d*.93,L]];return y?R.push([vi(d*.93,E,.9),L+.015],[vi(E,w,.5),vi(L,u,.5)],[w,u-.07],[w*.9,u],[0,u+.02]):R.push([d*.8,L+.015],[d*.6,L+.025],[d*.4,L+.03],[d*.2,L+.035],[0,L+.04]),R.map(([x,c])=>[x,c,S]).concat(R.slice(1,-1).reverse().map(([x,c])=>[-x,c,S]))},_=f.map(p),M=_[0].length,A=[],g=[],b=(S,L,u,d)=>{A.push(...S,...L,...u),g.push(d,d,d)};for(let S=0;S<_.length-1;S++){let[L,u,d]=f[S],[E,y,w]=f[S+1],R=d>u+.3&&w>y+.3,x=Math.abs(w-d)/(E-L)>.32,c=(L+E)/2,v=Math.abs((c/a%1+1)%1-.5)<.13;for(let U=0;U<M;U++){let P=_[S][U],F=_[S][(U+1)%M],Y=_[S+1][U],B=_[S+1][(U+1)%M],q=U<M/2?U:M-1-U,k=_t;q===0||q===1?k=wt:q>=6&&x&&(d>u+.02||w>y+.02)?k=(q>=8||R,wn):(q===6||q===7)&&R&&!v&&c<r?k=wn:s&&q>=6&&c>s&&!R&&(k=wt),b(P,F,Y,k),b(F,B,Y,k)}}for(let[S,L]of[[0,0],[_.length-1,1]]){let u=_[S],d=[0,(u[0][1]+u[10][1])/2,u[0][2]];for(let E=0;E<M;E++){let y=u[E],w=u[(E+1)%M];L?b(d,y,w,_t):b(d,w,y,_t)}}return{pos:A,col:g}}var zo=()=>({geos:[],cols:[]}),ht=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},Ce=(e,n,t,a,r,o,s,f,p=1,_=1,M=1)=>ht(e,new i.BoxGeometry(t,a,r,p,_,M).translate(o,s,f),n),_n=(e,n,t)=>{let{pos:a,col:r}=Bu(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(fo(s,.6)),e.cols.push(r)};function Gn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:f=.42}){for(let p of[-1,1]){Ce(e,Ei,n*.46,.13,.08,p*n*.66,a-.13,-t+.01),Ce(e,Qi,n*.44,.14,.08,p*n*.68,r-.16,t-.01);for(let _ of s)Ce(e,wt,.02,o-f,.03,p*(n*1.012),(o+f)/2,_);Ce(e,_t,.2,.14,.12,p*(n+.1),o+.08,(s[0]??-.6)+.08);for(let _ of s.slice(1))Ce(e,bn,.03,.04,.2,p*n*1.02,o-.15,_-.2)}Ce(e,bn,n*1,.16,.1,0,a-.32,-t-.01,4);for(let p of[-t,t])Ce(e,wt,n*1.9,.16,.14,0,.38,p,6);Ce(e,15921902,.5,.12,.03,0,.42,t+.08),Ce(e,15921902,.5,.12,.03,0,.42,-t-.08)}function on(e,n,t,a,r,o=.24){for(let s of r)for(let f of[-1,1])n.at.push([f*t,a,s]),n.r=a,ht(e,new l.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(f*(t-.005),a+.03,s),wt),ht(n,new l.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(f*(t-o/2+.05),a,s),wt),ht(n,new l.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(f*(t+.06),a,s),Za)}var Gu={hatch(e,n){_n(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Gn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),on(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Gn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),on(e,n,.98,.35,[-1.45,1.4])},sport(e,n){_n(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Gn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Ce(e,wt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Ce(e,wt,.06,.26,.2,t*.62,.97,2.05);on(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){_n(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Gn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Ce(e,bn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);on(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){_n(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Gn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Ce(e,_t,.1,.2,2,t*.97,1.22,1.62,1,1,7);Ce(e,_t,2,.2,.1,0,1.22,2.6,6),on(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){_n(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Gn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Ce(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);on(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){_n(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Gn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),on(e,n,1,.36,[-3.1,3.05])},bus(e,n){_n(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Ce(e,wn,2.3,1.25,.05,0,2,-5.22,5,3),Ce(e,wn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Ce(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Ce(e,Ei,.4,.2,.06,t*.9,.85,-5.22),Ce(e,Qi,.3,.3,.06,t*1,1,5.22),Ce(e,wt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Ce(e,wt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Ce(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);on(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){_n(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Ce(e,wt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>ht(e,new l.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])Ce(e,16756736,.03,.62,.62,a*1.1,1.85,0),Ce(e,Ei,.36,.16,.06,a*.8,.95,-4.43),Ce(e,Qi,.3,.16,.06,a*.8,.8,4.3);on(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){_n(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Ce(e,wt,1.6,.4,7.4,0,1.1,.1,4,1,18),Ce(e,_t,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Ce(e,_t,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])Ce(e,bn,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);Ce(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Ce(e,Ei,.4,.2,.06,t*1,1.3,-4.02),Ce(e,Qi,.3,.2,.06,t*1.1,1.4,4.08);on(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Gn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])Ce(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),Ce(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);Ce(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),on(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let a of[-1,1]){Ce(e,wt,.8,1,6.4,a*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)Ce(e,bn,.1,.5,.6,a*1.7,.55,-2.1+r*.95)}Ce(e,bn,2,.4,3,0,1.15,.4,4,1,6),Ce(e,_t,3,1.4,3.4,0,2,1.4,7,3,8),Ce(e,wt,2.6,.3,1.2,0,2.8,2.3,5,1,3),Ce(e,wn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),Ce(e,_t,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(a,r,o,s,f,p,_)=>{let M=Math.hypot(p-s,_-f);ht(e,new i.BoxGeometry(r,o,M,2,2,Math.ceil(M/.45)).rotateX(Math.atan2(p-s,-(_-f))).translate(.6,(s+p)/2,(f+_)/2),a)};t(_t,.55,.6,2.2,-.2,3.7,-2.5),t(_t,.45,.5,3.75,-2.4,1.3,-4),t(Za,.2,.2,2.9,-.2,3.2,-2),Ce(e,bn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let a=0;a<4;a++)Ce(e,Za,.2,.3,.3,.6-.66+a*.44,.3,-4.45)},wagon(e,n){Ce(e,wt,2.2,.35,9,0,.95,0,4,1,20),Ce(e,_t,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let a of[-1,1])Ce(e,bn,.08,1.8,.14,a*1.53,2.05,-3.9+t*1.11,1,4);Ce(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),on(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){Ce(e,wt,2.4,.45,10.6,0,.95,0,4,1,24),Ce(e,_t,2.5,1.9,6.6,0,2.1,1.9,6,4,16),Ce(e,_t,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),Ce(e,wt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),Ce(e,wn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){Ce(e,wn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),Ce(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let a=0;a<5;a++)Ce(e,bn,.05,.8,.8,t*1.26,2.4,-.4+a*1.15)}Ce(e,_t,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),Ce(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),Ce(e,Ei,.7,.4,.08,0,2.2,-5.18,2),Ce(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])ht(e,new l.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),wt);on(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(a,r,o,s,f,p)=>ht(e,new l.CylinderGeometry(r,a,o,16,Math.max(2,Math.round(o/.45))).rotateX(-Math.PI/2).translate(0,s,f),p);t(1.15,1.15,6.4,1.9,0,_t),t(1.15,.45,1.6,1.86,-4,_t),t(.45,.12,.5,1.84,-5.05,wt),t(.45,1.15,2.9,2.05,4.6,_t),Ce(e,wn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let a of[-1,1]){ht(e,new i.BoxGeometry(4.4,.18,1.9,12,1,5).translate(a*3,0,0).rotateY(-a*.32).translate(0,1.45,.3),14673388),Ce(e,16726832,.12,.7,1,a*5.05,1.75,2,1,2,2),ht(e,new i.BoxGeometry(2,.14,1.1,6,1,3).translate(a*1.1,2.5,5.2),14673388),ht(e,new l.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(a*2.4,.95,.2),16726832),ht(e,new l.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(a*2.4,.95,-.78),wt);for(let r=0;r<9;r++)Ce(e,wn,.05,.28,.3,a*1.14,2.1,-2.6+r*.66);Ce(e,16726832,.04,.16,6.2,a*1.15,1.72,0,1,1,14)}ht(e,new i.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[a,r]of[[0,-3],[-1.3,1],[1.3,1]])Ce(e,wt,.14,.7,.14,a,.7,r),n.at.push([a,.32,r]),n.r=.32,ht(n,new l.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(a,.32,r),wt)},barrel(e){let n=(t,a,r,o,s=1)=>ht(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.14,2.9,1.47,_t,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,bn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let a=t/6*Math.PI*2;ht(e,new i.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(a),6481436)}for(let t=0;t<5;t++){let a=t*1.3+.4,r=.4+t*.37%.8;ht(e,new i.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(a),6481436)}},melon(e){let n=new l.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,f=Math.floor((Math.atan2(s,o)/Math.PI+1)*7)%2?1863212:6539583;a.push(f,f,f)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(a),ht(e,new l.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,a,r,o,s=1)=>ht(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,_t,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,_t);for(let t=0;t<6;t++){let a=.3+t*.43%.9;ht(e,new i.BoxGeometry(.3,a,.08,1,2).translate(0,2.44-a/2,1.23).rotateY(t*1.05),_t)}ht(e,new l.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},sweet(e){let n=new l.SphereGeometry(1,24,14).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=Math.atan2((t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3),f=Math.floor((s/Math.PI+1)*4+o*1.2+8)%2?_t:16777215;a.push(f,f,f)}n.scale(1.05,1.05,1.05).translate(0,1.07,0),e.geos.push(n),e.cols.push(a);for(let r of[-1,1])ht(e,new l.CylinderGeometry(.95,.16,.75,12,2,!0).rotateZ(-r*Math.PI/2).translate(r*1.36,1.07,0),_t),ht(e,new l.CylinderGeometry(.93,.1,.7,12,2).rotateZ(-r*Math.PI/2).translate(r*1.33,1.07,0),16771572)},lolly(e){ht(e,new l.CylinderGeometry(.13,.13,2.2,8,5).translate(0,1.1,0),16643818);let n=new l.CylinderGeometry(1.45,1.45,.6,30,1).toNonIndexed().rotateX(Math.PI/2);ht(e,n,_t);for(let t of[-1,1])for(let a=0;a<26;a++){let r=a/26*13,o=.12+a/26*1.2;ht(e,new i.BoxGeometry(.12+o*.36,.24,.08).rotateZ(r+Math.PI/2+.12).translate(Math.cos(r)*o,Math.sin(r)*o,t*.31),16777215)}for(let t of e.geos.slice(1))t.translate(0,2.85,0)},drop(e){ht(e,new l.CylinderGeometry(.82,1.32,1.5,18,4).translate(0,.78,0),_t),ht(e,new l.SphereGeometry(.82,18,6,0,7,0,Math.PI/2).translate(0,1.52,0),_t);for(let n=0;n<46;n++){let t=n*2.4,a=n*.618%1,r=.15+a*2,o=r<1.53?1.32-(r-.03)/1.5*.5:Math.sqrt(Math.max(0,.67-(r-1.52)**2));ht(e,new i.BoxGeometry(.15,.15,.15).rotateY(t).translate(Math.cos(t)*o,r,Math.sin(t)*o),16777215)}},loo(e){Ce(e,_t,2.1,3,2.1,0,1.6,0,6,7,6),Ce(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),Ce(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),Ce(e,wt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])ht(e,new i.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),ht(e,new l.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),_t),ht(e,new i.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),wt)}},Wo={},Ka={},Vu=new i.Color,ku=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function zu(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],f=[],p=[];for(let g=0;g<t.count;g++){let b=t.getX(g),S=t.getY(g),L=t.getZ(g),u=`${Math.round(b*500)},${Math.round(S*500)},${Math.round(L*500)},${n[g]}`,d=r.get(u);d==null&&(r.set(u,d=p.length),s.push(b,S,L),f.push(0,0,0),p.push(n[g])),f[d*3]+=a.getX(g),f[d*3+1]+=a.getY(g),f[d*3+2]+=a.getZ(g),o[g]=d}let _=p.length,M=new Float32Array(_*3),A=new Float32Array(_);for(let g=0;g<_;g++){let[b,S,L]=[0,1,2].map(E=>Math.round(s[g*3+E]*20)/20),u=s[g*3+1];for(let E=0;E<3;E++)M[g*3+E]=ku(b,S,L,E+1);A[g]=.04+u*.13+(M[g*3+1]+1)*.045*Math.min(1.6,u);let d=Math.hypot(f[g*3],f[g*3+1],f[g*3+2])||1;for(let E=0;E<3;E++)f[g*3+E]/=d}return{pos:new Float32Array(s),N:M,flat:A,paint:p,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(f,3)}}function Xo(e,n){let t=e+n;if(Ka[t])return Ka[t];let a=Wo[e];if(!a){let s=zo(),f=zo();f.at=[],Gu[e](s,f);let p=Zi.KINDS[e].big??1,_=an([...s.geos,...f.geos]).scale(p,p,p);for(let A of f.at)A.forEach((g,b)=>A[b]=g*p);f.r*=p;let M=[...s.cols.flat(),...f.cols.flat()];a=Wo[e]={geo:_,cols:M,body:s.cols.flat().length,soft:zu(_,M),wheels:{at:f.at,r:f.r}}}let r=new i.BufferGeometry,o=s=>{let f=new Float32Array(s.length*3);return s.forEach((p,_)=>Vu.set(p===_t?n:p).toArray(f,_*3)),new i.BufferAttribute(f,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new l.Sphere(new i.Vector3(0,Zi.KINDS[e].h/2,0),Zi.KINDS[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},Ka[t]=r}var Pn=new i.Vector3,Dn=new i.Vector3,In=new i.Vector3,ji=new l.Quaternion,Ji={},Qa=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function ri(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,f=(Ji[o]??(Ji[o]=[])).pop();if(!f){let p=new i.BufferGeometry,_=new i.BufferAttribute(new Float32Array(r.pos.length),3);_.setUsage(l.DynamicDrawUsage),p.setAttribute("position",_),p.setAttribute("normal",r.normal),p.setIndex(r.index),p.boundingSphere=a.boundingSphere.clone(),p.boundingSphere.radius+=3,f={g:p,cap:new Float32Array(r.flat.length)}}f.g.setAttribute("color",s),f.g.attributes.position.array.set(r.pos),f.g.attributes.position.needsUpdate=!0,f.g.setDrawRange(0,1/0),f.cap.fill(99),t.src=a,t.soft=f,t.cap=f.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=f.g,e.material=n}function xi(e){let n=e.userData;n.cap&&(Ji[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var qo=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function Yo(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,f=r.N,p=r.flat,_=a.cap,M=e.geometry.attributes.position.array,A=_.length,{R:g,W:b}=n,S=g*g;ji.copy(e.quaternion).invert(),Pn.copy(n.p).sub(e.position).applyQuaternion(ji),Dn.copy(n.axis).applyQuaternion(ji),In.copy(n.fwd).applyQuaternion(ji);let L=Pn.y-g,u=Qa(1.6-L),d=Math.abs(In.x)*o.hw+Math.abs(In.z)*o.hl,E=Pn.x*In.x+Pn.z*In.z,y=-E,w=Math.sqrt(.6*g),R=a.bite=Math.max(a.bite,u*Math.max(0,Math.min(1,(w+.9-y+d)/(2*d+.9)))),x=a.c.state===1;x&&y+d<.4&&(a.slam||(a.hold=[Dn.x,Dn.z,Pn.x*Dn.x+Pn.z*Dn.z]),a.slam=Math.min(1,a.slam+t/.15));let[c,v,U]=a.slam?a.hold:[Dn.x,Dn.z,Pn.x*Dn.x+Pn.z*Dn.z],P=a.slam*a.slam,F=.85/(1+o.w*.22)*Qa(R*3)*u,Y=Math.sin(F),B=Math.cos(F),q=(o.hl>4?.95:.55)*Qa(R*1.5-.15)*(1-P),k=Math.sin(q),Q=Math.cos(q);for(let V=0,Z=0;V<A;V++,Z+=3){let $=s[Z],N=s[Z+1],G=s[Z+2],te=$*In.x+G*In.z-E,he=$*c+G*v-U,H=Math.abs(he)-b,ne=p[V],ce=N,se=0,le=0;if(te>w){let Xe=te-w;ce=N*B+Xe*Y,se=Xe*(B-1)-N*Y}H>0&&q>0&&(le=Math.max(H*(Q-1)-ce*k,.05*N-H)*Math.sign(he),ce=ce*Q+H*k);let Ae=te+se-.35;if(Ae<g&&Ae>-g){let Xe=Ae<=0?L:Pn.y-Math.sqrt(S-Ae*Ae);H>0&&(Xe+=H*2.4),Xe<ne&&(Xe=ne),Xe<_[V]&&(_[V]=Xe)}if(P&&_[V]>ne){let Xe=ne+(Math.max(N,ne)-ne)*(1-P);Xe<_[V]&&(_[V]=Xe)}ce>_[V]&&(ce=_[V]);let Qe=N>.15&&ce<N?1-ce/N:0,we=.3*Qe+se;te<0&&te>-2.6&&x&&(ce+=.45*Qe*Math.sin(-te*1.208)*u),M[Z]=$*(1+.22*Qe)+f[Z]*.15*Qe+In.x*we+c*le,M[Z+1]=ce,M[Z+2]=G*(1+.15*Qe)+f[Z+2]*.15*Qe+In.z*we+v*le}return e.geometry.attributes.position.needsUpdate=!0,y<-d-2.7&&(a.slam===1||!x)&&(a.out=!0),y}function $o(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function ja(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let f=0,p=0;f<s;f++,p+=3){let _=n*(t?Math.max(.35,1+t*r[p]):1);r[p]=r[p]*(1-.1*_)+o[p]*.17*_,r[p+1]=r[p+1]*(1-.2*_)+o[p+1]*.15*_,r[p+2]=r[p+2]*(1-.07*_)+o[p+2]*.17*_}e.geometry.attributes.position.needsUpdate=!0}function Ko(e){let t=new l.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),f=(k,Q,V)=>{let Z=new l.InstancedBufferAttribute(Q,V);return Z.setUsage(l.DynamicDrawUsage),t.setAttribute(k,Z),Z},p=f("ip",r,4),_=f("ic",o,4),M=f("ix",s,2);t.instanceCount=420;let A=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));A.frustumCulled=!1,A.renderOrder=5,e.add(A);let g=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),b=0,S=260,L=new l.InstancedMesh(new i.BoxGeometry(.07,.07,1),new l.MeshBasicMaterial({toneMapped:!1}),S);L.frustumCulled=!1,e.add(L);let u=Array.from({length:S},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),d=0,E=new l.Object3D,y=new i.Color,w=new i.Vector3;for(let k=0;k<S;k++)L.setColorAt(k,y.set(16777215));let R=new i.BoxGeometry(1,.07,.8,4,1,3),x=R.attributes.position;for(let k=0;k<x.count;k++){let Q=x.getX(k),V=x.getZ(k);x.setY(k,x.getY(k)+.16*Math.sin(Q*4+V*3)+.1*Math.cos(V*7))}let c=new l.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=k=>new l.MeshStandardMaterial({metalness:.3,roughness:.45,...k}),U=(k,Q,V,Z,$)=>{let N=new l.InstancedMesh(k,Q,V);N.frustumCulled=!1,N.castShadow=!0,e.add(N);for(let G=0;G<V;G++)N.setColorAt(G,y.set(16777215));return{mesh:N,rad:Z,bounce:$,i:0,a:Array.from({length:V},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new l.Euler,w:new i.Vector3,s:1}))}},P={wheel:U(c,v({color:2369582,roughness:.9}),60,.42,.62),plate:U(R,v({flatShading:!0}),130,.12,.35),glass:U(new l.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:U(new l.IcosahedronGeometry(.34,1),new l.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:U(new i.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3),coin:U(new l.CylinderGeometry(.62,.62,.16,16),v({color:16762394,emissive:9067008}),110,.1,.45)},F=k=>(Math.random()-.5)*2*k,Y=new i.Matrix4().makeScale(0,0,0),B=!0,q={puff(k,Q,V,Z,$,N,{to:G=N,add:te=0,a:he=.8,up:H=0}={}){let ne=g[b++%420];ne.p.copy(k),ne.v.copy(Q),ne.life=ne.max=V,ne.s=Z,ne.g=$,ne.c.set(N),ne.c2.set(G),ne.add=te,ne.a=he,ne.up=H,ne.r=Math.random()*6},spark(k,Q,V,Z,$=16760906){for(let N=0;N<Q;N++){let G=u[d%S];G.p.copy(k),G.v.set(F(1),Math.random()*.9,F(1)).normalize().multiplyScalar(V*(.3+Math.random()*.8)).add(Z),G.life=.35+Math.random()*.5,L.setColorAt(d%S,y.set($)),d++}L.instanceColor.needsUpdate=!0},junk(k,Q,V,Z,$,N=1,G=2.4){let te=P[k],he=te.i++%te.a.length,H=te.a[he];H.p.copy(Q),H.v.set(V.x+F(Z),V.y+Math.random()*Z,V.z+F(Z)),H.w.set(F(14),F(10),F(14)),H.r.set(F(3),F(3),F(3)),H.life=G,H.s=N,$!=null&&(te.mesh.setColorAt(he,y.set($)),te.mesh.instanceColor.needsUpdate=!0)},fire(k,Q,V=1){let Z=new i.Vector3;for(let $=0;$<9*V;$++)w.set(F(6),4+Math.random()*9,F(6)).addScaledVector(Q,.75),Z.set(F(2.6*V),Math.random()*2,F(2.6*V)).add(k),q.puff(Z,w,1+Math.random()*.9,1.6*V,4.5*V,5722187,{to:10130574,a:.32,up:3});for(let $=0;$<18*V;$++)w.set(F(1),Math.random()*1.1,F(1)).normalize(),Z.copy(w).multiplyScalar(Math.random()*1.7*V).add(k),w.multiplyScalar(5+Math.random()*12).add(Q),q.puff(Z,w,.4+Math.random()*.5,1.2*V,2.6*V,$%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(k,Q,V){let Z=!1;for(let N=0;N<420;N++){let G=g[N];if(G.life>0){Z=!0,G.life-=k;let te=Math.max(0,G.life/G.max);G.v.multiplyScalar(Math.exp(-1.8*k)),G.v.y+=G.up*k,G.p.addScaledVector(G.v,k),y.copy(G.c2).lerp(G.c,te),r[N*4]=G.p.x,r[N*4+1]=G.p.y,r[N*4+2]=G.p.z,r[N*4+3]=G.s+G.g*(1-te),o[N*4]=y.r,o[N*4+1]=y.g,o[N*4+2]=y.b,o[N*4+3]=G.a*Math.min(1,te*2),s[N*2]=G.r+(1-te),s[N*2+1]=G.add}else r[N*4+3]=0}(Z||B)&&(p.needsUpdate=_.needsUpdate=M.needsUpdate=!0),B=Z;let $=!1;for(let N=0;N<S;N++){let G=u[N];G.life>0?(G.on=!0,G.life-=k,G.v.y-=24*k,G.p.addScaledVector(G.v,k),E.position.copy(G.p),E.lookAt(w.copy(G.p).add(G.v)),E.scale.set(1,1,Math.min(1.6,G.v.length()*.035)),E.updateMatrix(),L.setMatrixAt(N,E.matrix),$=!0):G.on!==!1&&(G.on=!1,L.setMatrixAt(N,Y),$=!0)}$&&(L.instanceMatrix.needsUpdate=!0);for(let N in P){let G=P[N],te=!1;for(let he=0;he<G.a.length;he++){let H=G.a[he];if(H.life>0){H.on=te=!0,H.life-=k,H.v.y-=26*k,H.p.addScaledVector(H.v,k),H.r.x+=H.w.x*k,H.r.y+=H.w.y*k,H.r.z+=H.w.z*k;let ne=Q.y(H.p.x,-H.p.z);ne!=null&&H.p.y<ne+G.rad*H.s&&H.p.y>ne-6&&(H.p.y=ne+G.rad*H.s,H.v.y<0&&(H.v.y*=-G.bounce),H.v.x*=.86,H.v.z*=.86,H.w.multiplyScalar(.72),Math.abs(H.v.y)<1.2&&(H.v.y=0,H.r.x*=.7,H.r.z*=.7)),E.position.copy(H.p),E.rotation.copy(H.r),E.scale.setScalar(H.s*Math.min(1,H.life*2.5)*Math.max(0,Math.min(1,(H.p.distanceTo(V)-5)/7))),E.updateMatrix(),G.mesh.setMatrixAt(he,E.matrix)}else H.on!==!1&&(H.on=!1,te=!0,G.mesh.setMatrixAt(he,Y))}te&&(G.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let k of g)k.life=0;for(let k of u)k.life=0;for(let k in P)for(let Q of P[k].a)Q.life=0}};return q}var oi=90;function Zo(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],a=[],r=[];t.forEach(([L,u])=>{for(let d=0;d<30;d++){let E=d/30*Math.PI*2,y=1+.13*Math.sin(E*3+1)+.1*Math.sin(E*5+2)+.08*Math.sin(E*8);a.push(Math.cos(E)*L*y,u,Math.sin(E)*L*y)}});for(let L=0;L<t.length-1;L++)for(let u=0;u<30;u++){let d=L*30+u,E=L*30+(u+1)%30;r.push(d,E,d+30,E,E+30,d+30)}let o=new i.BufferGeometry;o.setAttribute("position",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o.computeVertexNormals();let s=new l.InstancedMesh(o,new l.MeshStandardMaterial({roughness:.08,metalness:0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),oi);s.frustumCulled=!1,s.receiveShadow=!0,e.add(s);let f=new l.Object3D,p=new i.Color,_=new l.Quaternion,M=new i.Vector3(0,1,0),A=new i.Matrix4().makeScale(0,0,0),g=Array.from({length:oi},()=>({on:!1,p:new i.Vector3,n:new i.Vector3,flow:new i.Vector3})),b=0,S=!0;for(let L=0;L<oi;L++)s.setMatrixAt(L,A),s.setColorAt(L,p.set(16777215));return{mesh:s,add(L,u,d,E,y,w,R,x=1,c=!1){let v=b++%oi,U=g[v];U.on=!0,U.quick=c,U.t=c?9:0,U.p.set(L,u,d),U.n.set(E.x,E.y,E.z),U.flow.set(0,y,-1).normalize(),U.size=R,U.long=x,U.yaw=c?0:Math.random()*6.28,U.h=.7+Math.random()*.6,s.setColorAt(v,p.set(w)),s.instanceColor.needsUpdate=!0,c&&this.put(v,U)},put(L,u){let d=1-Math.exp(-7*u.t),E=Math.min(1,u.t/2.5),y=u.size*(.15+.7*d+.15*E);f.position.copy(u.p).addScaledVector(u.flow,u.quick?0:u.size*E*.5).addScaledVector(u.n,.05),f.quaternion.setFromUnitVectors(M,u.n).multiply(_.setFromAxisAngle(M,u.yaw)),f.scale.set(y,u.quick?.6:1+u.h*(1-E)*d,y*u.long),f.updateMatrix(),s.setMatrixAt(L,f.matrix),S=!0},update(L){for(let u=0;u<oi;u++){let d=g[u];d.on&&d.t<2.5&&(d.t+=L,this.put(u,d))}S&&(s.instanceMatrix.needsUpdate=!0,S=!1)},clear(){for(let L=0;L<oi;L++)g[L].on=!1,s.setMatrixAt(L,A);S=!0,b=0}}}var Re=e=>document.getElementById(e),St=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),Jt=(e,n,t)=>Math.max(n,Math.min(t,e)),Je=e=>(Math.random()-.5)*2*e,pn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),Ft=new Hi({canvas:Re("view"),antialias:!0,powerPreference:"high-performance"});Ft.shadowMap.enabled=!0;Ft.shadowMap.type=i.PCFShadowMap;Ft.toneMapping=i.NoToneMapping;var Ut=new l.Scene,mt=new i.PerspectiveCamera(60,1,.5,3200),cs=new i.Mesh(new l.SphereGeometry(2900,32,20),$i);Ut.add(cs);Ut.fog=new l.Fog(16777215,200,1500);var ia=new l.HemisphereLight(16777215,16777215,1.5),un=new l.DirectionalLight(16777215,3);un.castShadow=!0;un.shadow.mapSize.set(1024,1024);Object.assign(un.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});un.shadow.bias=-8e-4;un.shadow.normalBias=.06;Ut.add(ia,un,un.target);var cr=new l.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),fs=new l.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});cr.userData.keep=fs.userData.keep=!0;var pe={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},It="load",yi=!1,Nn=1,Ja=null,Ye,dt,C,Zt,ke,yn,bi=0,ds=0,Qo=0,ar=0,Cn=[],Un=new Set,kn=[],Qn=0,Rt=0,aa={x:0,v:0},fa={x:0,v:0},da={x:0,v:0},us=0,nn=0,er=60,ra=0,Vn=0,jo=0,oa=0,Ci=St(),at=St(),Ti=St(0,-.2,-1),vn=St(),Zn=St(),dn=St(0,1,0),Oe=St(),Ge=St(),Fn=St(),Et=St(1,0,0),Jo=St(0,0,-1),fi=St(0,1,0),li=new l.Quaternion,es=new i.Matrix4,En=new l.Object3D,Wu=Ao(Re("view"),()=>{Ne.unlock(),It==="ready"&&!On&&ms()}),zn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function ln(e,n){let t=Re("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function zt(e,n){if(!n&&nn-jo<.9)return;jo=nn;let t=Re("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function xn(e){let n=e*(1+C.R*.25);fa.v=Math.min(42,Math.max(n,fa.v+n*.35)),da.v=Math.min(3,Math.max(da.v,e*.24))}function rr(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function Xu(e){let n=$i.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Oe.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.space?2:e.night?1:0,Ut.fog.color.set(e.haze),Ut.fog.near=e.near*2.4,Ut.fog.far=e.far*1.6,ia.color.set(e.hemi),ia.groundColor.set(e.bounce),ia.intensity=e.lit?.[0]??(e.night?1.5:1.25),un.color.set(e.sun),un.intensity=e.lit?.[1]??(e.night?2.1:3.1);let t=new ei(Ft),a=new l.Scene,r=new i.Mesh(new l.SphereGeometry(50,32,20),$i);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),Ja?.dispose(),Ja=t.fromScene(a,.03),Ut.environment=Ja.texture,Ut.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function fr(e){Nn=e,dt&&(Ut.remove(dt.group),Ki(dt.group)),Ye=(0,ss.makeTrack)((0,jn.level)(e)),dt=ko(Ye),Ut.add(dt.group),Xu(dt.K),or(),qu()}function qu(){let e=[...Cn,...dt.walls,...dt.signs];for(let a of dt.hazards)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});yn.add(C.x,C.y,-C.d-12,{x:0,y:1,z:0},0,16777215,1),yn.update(.1);for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Cn.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});Ft.render(Ut,mt);for(let a of t)ri(a,wi(a.userData.c)),a.castShadow=!0;Ft.render(Ut,mt);for(let a of t)xi(a),a.material=a.userData.c.gold?ur:cr;for(let a of e)a.frustumCulled=!0;yn.clear(),mr(0)}function ps(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(fi,Oe.set(n.n.x,n.n.y,n.n.z)).multiply(li.setFromAxisAngle(fi,n.yaw))}var Mn=null,Yu=an([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),$u=new l.MeshLambertMaterial({vertexColors:!0}),Ku=new i.Matrix4().makeScale(0,0,0);function Zu(){Mn=new l.InstancedMesh(Yu,$u,C.cars.length),Mn.frustumCulled=!1;for(let e of C.cars)En.position.set(e.x,e.y,-e.d),En.quaternion.setFromUnitVectors(fi,Oe.set(e.n.x,e.n.y,e.n.z)).multiply(li.setFromAxisAngle(fi,e.yaw)),En.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),En.updateMatrix(),Mn.setMatrixAt(e.i,En.matrix),Mn.setColorAt(e.i,Qu.set(e.color)),e.far=!0;En.quaternion.identity(),Ut.add(Mn)}var Qu=new i.Color;function ju(){Mn&&(Ut.remove(Mn),Mn.dispose(),Mn=null);for(let e of Cn)Ut.remove(e),xi(e);Cn=[],Un.clear(),kn.length=0}function dr(){Zt&&(Ut.remove(Zt),Ki(Zt)),Zt=$a(pe.roll),Ut.add(Zt)}function or(){ju(),ke.clear(),yn.clear(),bi=ar=0,Zt.userData.clear(),C=new Xt.Sim(Ye,{...pe.up},void 0),pe.heavy&&(C.tons+=Pi),It="ready",Qn=0,us=0,Rt=0,ra=Vn=0;for(let n of[aa,fa,da])n.x=n.v=0;for(let n of C.cars){let t=new i.Mesh(Xo(n.kind,n.color),n.gold?ur:cr);t.castShadow=!0,t.userData.c=n,ps(t,n),t.visible=!1,Ut.add(t),Cn.push(t)}Zu();for(let n of dt.signs)dt.group.remove(n),n.material.map.dispose(),n.material.dispose();dt.signs.length=0;for(let n of C.walls)n.sign=dt.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d);for(let n of C.hazards)n.need&&(n.sign=dt.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of dt.hazards)n.visible=!0;for(let n of C.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=dt.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of dt.walls)n.visible=!0;for(let n of dt.nums)n.color.set(16777215);dt.boss.visible=!0,Ci.set(C.x,C.y,-C.d),at.copy(Ci),Ti.set(0,-.16,-1),oa=C.tons,cp(),Re("cheer").classList.remove("go"),Re("home").hidden=!1,Re("lv").hidden=Re("coins").hidden=Re("tons").hidden=!1,Re("tons").className=Ri?"home logo":"home",Re("logo").hidden=!Ri,Re("party").textContent="",Re("tb").innerHTML=_i(0,C.total),sa=0,zn(Re("lv"),"Level "+Nn),Li(),ma(),Ts(),ua();let e=Nt.UPS.find(n=>n.lv&&n.lv<=pe.lv&&!pe.up[n.id]);ln(e?`New upgrade: ${e.name}!`:Ri&&Ye.L.name||Ye.L.tip,e?e.say+". The first one is free":Ri&&Ye.L.name?Ye.L.tip:pe.up.brake?"Drag to steer, pull down to slow":matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),hr(0,!0)}var ur=new l.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),hs=new l.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),wi=e=>e.gold?hs:fs;ur.userData.keep=hs.userData.keep=!0;var Ri=!0,sa=0,sr=-9,Li=()=>{delete Re("purse").dataset.to,zn(Re("purse"),pn(pe.coins))},ua=()=>{Re("rolls").querySelector(".new").hidden=!Nt.ROLLS.some(e=>!pe.own.includes(e.id)&&pe.coins>=e.price)};function ms(){Ri=!1,Re("logo").hidden=!0,pe.heavy&&(pe.heavy=0,Wn()),It="run",Re("home").hidden=!0,Re("tons").className="",ln(""),Ne.tap(),C.v=17}var sn=e=>Fn.set(C.vx*.5,0,-C.v*e),_a=St(),va=St(),Qt=St(0,1,0),Ju={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},ep={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},pa=e=>Ju[e.kind]??0;function ci(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=_a,f=va,p=Jt((e.x-C.x)/C.W,-1,1);Qt.set(e.n.x,e.n.y,e.n.z);let _=Math.random(),M=(A,g,b,S)=>{for(let L=0;L<g;L++){_=(_+.382)%1;let u=_<.5+p*.35?1:-1;f.set(e.x,e.y,-e.d).addScaledVector(Et,u*C.W*(.85+Math.random()*.2)-p*C.W).addScaledVector(Qt,.3+Math.random()*e.K.h*.6),s.copy(Et).multiplyScalar(u*(5+Math.random()*9)*o).addScaledVector(Qt,(2.5+Math.random()*5.5)*o),s.z-=C.v*(.55+Math.random()*.3),s.x+=C.vx*.5,ke.junk(A,f,s,1.5,A==="plate"&&L%4===3?2830392:b,S*(.6+Math.random()*.8))}};M("plate",n,e.color,r),M("glass",t,null,1+r*.5),M("brick",a,9068344,.8+r*.4)}function ts(e,n=1){let t=Cn[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=_a,s=va;qo(t);for(let f of a){s.fromArray(f).applyQuaternion(t.quaternion).add(t.position);let p=Math.sign(Ge.copy(s).sub(at).dot(Et))||1;o.copy(Et).multiplyScalar(p*(6+Math.random()*7)*n).addScaledVector(Qt.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=C.v*(.6+Math.random()*.25),ke.junk("wheel",s,o,1.5,null,r/.42)}}var ha=e=>dt.K.snow?16777215:dt.K.dust??e;function ns(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;ke.puff(Oe.set(e.x,e.y,-e.d).addScaledVector(Et,r*Math.min(C.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(Qt.set(e.n.x,e.n.y,e.n.z),.3),Ge.copy(Et).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(Qt,.8+Math.random()).add(Fn.set(0,0,-C.v*.35)),.5,.9*t,2.6*t,ha(12891030),{a:.3})}}function la(e,n,t){for(let a of[-1,1])ke.spark(Oe.set(e.x,e.y,-e.d).addScaledVector(Et,a*Math.min(C.W,e.ex)).addScaledVector(Qt.set(e.n.x,e.n.y,e.n.z),.35),n,6,Ge.copy(Et).multiplyScalar(a*11).addScaledVector(Qt,4).add(Fn.set(0,0,-C.v*.6)),t)}var gs=(e,n)=>{for(let t=0;t<n;t++)Zt.userData.stick(t%5===4?2830392:e.color,(e.x-C.x)/C.W+Je(Math.min(.75,e.ex/C.W*.8)),C.spin+Math.PI+Je(.35),.8+e.K.w*.03)},tp=e=>{let n=2*Math.min(e.ex,C.W);return(!e.ramp||!e.K.need||C.tons>=e.K.need)&&C.W+e.ex-Math.abs(e.x-C.x)>.3*n&&C.y-C.R<e.y+e.K.h*.85};function np(e,n){if(e.K.goo)return;let t=Cn[e.i].userData,a=pa(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(ci(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),gs(e,2),la(e,3),a>.5&&(xn(4*a*r),ns(e,2,1+a*.6))):ci(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,ns(e,a?6+a*6:2,1+a*.9),a>.5&&(xn(11*a*r),Ne.slam(a)))}var _s=e=>e.K.goo===1?e.color:e.K.goo;function ip(e,n=1){let t=_s(e),a=_a,r=va;Qt.set(e.n.x,e.n.y,e.n.z);for(let s=0;s<15*n;s++){let f=s%2?1:-1,p=s%5===4;r.set(e.x,e.y,-e.d).addScaledVector(Et,f*e.ex*(.4+Math.random()*.8)).addScaledVector(Qt,.4+Math.random()*1.4),a.copy(Et).multiplyScalar(f*(p?2+Math.random()*3:6+Math.random()*11)).addScaledVector(Qt,p?11+Math.random()*6:3+Math.random()*6),a.z-=C.v*(.45+Math.random()*.4),ke.junk("blob",r,a,1.5,t,.6+Math.random()**2*1.7)}for(let s=0;s<5;s++)ke.puff(r.set(e.x+Je(e.ex),e.y+.8,-e.d),a.copy(Et).multiplyScalar(Je(9)).addScaledVector(Qt,2+Math.random()*3).add(Fn.set(0,0,-C.v*.5)),.4,1,3,t,{a:.4});let o=Ye.slope(e.d);yn.add(e.x,e.y,-e.d,e.n,o,t,3.1+Math.random()*.9,1.15);for(let s=0;s<3;s++){let f=e.x+Je(5.5),p=e.d+1+Je(4),_=Ye.y(f,p);_!=null&&yn.add(f,_,-p,e.n,o,t,.5+Math.random()*.8)}ds=t,bi=1.1}function is(e,n=1){if(e.K.crisp?Ne.crisp():Ne.splat(),!jn.SWEETS.includes(e.kind)){ip(e,n),n===1&&(as(e,6),ci(e,{plate:e.K.crisp||e.kind==="melon"?4:2}));return}let t=_a,a=va;Qt.set(e.n.x,e.n.y,e.n.z);for(let r=0;r<22*n;r++){let o=r%2?1:-1;a.set(e.x,e.y,-e.d).addScaledVector(Et,o*e.ex*(.3+Math.random()*.8)).addScaledVector(Qt,.4+Math.random()*1.8),t.copy(Et).multiplyScalar(o*(4+Math.random()*11)).addScaledVector(Qt,4+Math.random()*9),t.z-=C.v*(.45+Math.random()*.4),ke.junk(r%3?"brick":"glass",a,t,1.5,r%4===3?16777215:e.color,.45+Math.random()*.8)}for(let r=0;r<6;r++)ke.puff(a.set(e.x+Je(e.ex),e.y+.8,-e.d),t.copy(Et).multiplyScalar(Je(9)).addScaledVector(Qt,2+Math.random()*3).add(Fn.set(0,0,-C.v*.5)),.45,1,3,r%2?16777215:e.color,{a:.45});n===1&&as(e,3)}var as=(e,n)=>{for(let t=0;t<n;t++)Zt.userData.stick(_s(e),Jt((e.x-C.x)/C.W+Je(.32),-.95,.95),C.spin+Math.PI+Je(.9),1.1+Math.random()*.9)};function ap(e){if(bi<=0||(bi-=e,!C.ground||C.phase!=="run"||(Qo+=C.v*e)<1.5))return;Qo=0;let n=Jt(bi/1.1,0,1),t=C.d-.6,a=at.x+Je(C.W*.12),r=Ye.y(a,t);if(r==null)return;let o=C.W*(.25+.65*n);yn.add(a,r,-t,C.n,Ye.slope(t),ds,o,(2.3+Math.random()*.8)/o,!0)}function tr(e,n,t,a,r,o,s="brick"){let f=sn(o?.65:.4).clone();for(let p=0;p<40;p++)Oe.set(e+Je(a),n+Je(a),t+Je(a)),Ge.copy(f),Ge.x+=Math.sign(Oe.x-C.x||1)*(5+Math.random()*9),Ge.y+=2+Math.random()*6,ke.junk(s,Oe,Ge,5,r[p%r.length],.7+Math.random()*1.1)}var Mi={};function rp(e){let n=Math.max(0,C.t-Xt.STEP+(It==="ready"?Xt.STEP:Qn));for(let t of C.hazards){let a=dt.hazards[t.i],r=t.d-C.d,o=Math.abs(r)<t.reach;if(t.need){if(a.visible=!t.state&&r>-45,!a.visible){t.sign.visible=!1;continue}let s=(0,Xt.swing)(t,n);C.place(Object.assign(Mi,t),n),t.type==="ball"?a.userData.swing.rotation.z=Math.asin(s/t.L):(a.children[0].position.set(Mi.x,Mi.y,-t.d),a.children[0].rotation.z=-s/t.r),t.sign.position.set(Mi.x,Mi.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let s=a.userData.magnet,f=o&&It==="run"?1:0;s.rotation.z=Math.sin(nn*38)*.05*f,f&&e&&Math.random()<.7&&(Oe.copy(at).addScaledVector(Et,t.side*C.W),Ge.copy(s.position).sub(Oe),ke.spark(Oe,2,5,Fn.copy(Ge).multiplyScalar(1.6).add(sn(.9)),10473727))}}for(let t of C.walls)if(t.amp&&!t.state){let a=Ye.cx(t.d)+(0,Xt.swing)(t,n);dt.walls[t.i].position.x=a,t.sign.position.x=a}}function vs(e){let n=e.c,t=n&&Cn[n.i];if(e.type==="boost")Ne.boost(e.f),zt(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),Rt=.2+e.f*.4;else if(e.type==="coin")Ne.coin(e.n),ke.spark(Oe.set(e.o.x,e.o.y,-e.o.d),4,7,sn(.8),16767050);else if(e.type==="pad")Ne.pad(),Rt=Math.max(Rt,.35),ke.spark(Oe.copy(at).addScaledVector(dn,-C.R+.2),16,14,sn(.7),7323903);else if(e.type==="strip")Ne.pad();else if(e.type==="slick")Ne.slip(),zt(C.grip>.4?"Grip holds!":dt.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Ne.magnet(),zt("Magnet!",!0),Rt=Math.max(Rt,.3);else if(e.type==="slam"){Ne.blast(e.n),Rt=Math.max(Rt,.7);for(let a=0;a<26;a++){let r=a/26*6.283,o=at.x+Math.cos(r)*C.W,s=at.z+Math.sin(r)*C.R;Ge.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-C.v*.55),ke.puff(Oe.set(o,C.y-C.R+.5,s),Ge,.55,1.3,3.4,a%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&zt(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let a=e.h;if(e.ok){if(a.type==="ball")tr(a.x,a.y,-a.d,a.r,[3817289,16726815,2303533,5857388],!0,"plate"),Ne.wall(),Ne.clang();else{tr(a.x,a.y,-a.d,a.r,dt.K.snow?[16777215,15135999,13625079]:{beach:[16726862,16777215,2068479,16761370],orange:[16747028,16757575,16773328],marble:[1616127,16777215,16732058,737198],asteroid:[9077928,6972552,11183300]}[dt.K.balls]??[9209208,7301213,10985360],!0),Ne.rock();for(let r=0;r<10;r++)ke.puff(Oe.set(a.x+Je(2),a.y+Je(1.5),-a.d),Ge.set(Je(7),3,-C.v*.5),.7,1.8,4.5,ha(12891030),{a:.6})}xn(9),Rt=Math.max(Rt,.6),zt(a.type==="ball"?"Wrecked it!":"Smash!",!0)}else Ne.bonk(),Rt=1,zt("Too heavy!",!0),ke.spark(Oe.copy(at).lerp(Ge.set(a.x,a.y,-a.d),.5),30,20,sn(.4))}else if(e.type==="crush"&&n.K.goo)ri(t,wi(n)),t.visible=!0,Un.add(t),is(n),xn(4.5),zt(n.kind==="loo"?"Eww!":n.K.crisp?"Crunch!":"Splat!"),e.combo%10===0&&zt(e.combo+" in a row!",!0);else if(e.type==="crush"){ri(t,wi(n)),t.visible=!0,Un.add(t);let a=pa(n),r=n.ramp&&e.combo%10===0;if(Ne.crush(n.K.w,e.combo,a),xn(n.ramp?3.2+n.K.w*.2+a*10:2),ts(n,1+a*.3),la(n,3+Math.round(a*9)),gs(n,3+Math.round(a*6)),ci(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold)zt("Gold! +25",!0),la(n,14,16767050),xn(7);else if(a>.5&&n.ramp){let o=n.prize&&C.cars.filter(s=>s.prize&&(s.state===1||s.state===2)).length;zt(o?o+(o>1?" buses!":" bus!"):ep[n.kind]??"Boom!",!0)}else r&&(zt(e.combo+" in a row!",!0),xn(7),la(n,12,16767050),ci(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&is(n,.6),ri(t,wi(n)),Un.delete(t),t.visible=!0,ja(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(C.x-n.x)*.5),kn.push({m:t,c:n,v:St(n.fl.x,n.fl.y,-n.fl.d),w:St(Je(5)-3,Je(3),-n.fl.x*.4+Je(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ne.bonk(),Rt=1,zt("Too heavy!",!0),ke.spark(Oe.copy(at),30,20,sn(.4))):(e.why==="clip"&&(Ne.clip(),Rt=Math.max(Rt,.35),ke.spark(t.position,14,16,sn(.6))),ts(n),ci(n,{plate:2,glass:4}));else if(e.type==="boom")Ne.bang(),Rt=1.3,Oe.set(e.x,e.y,-e.d),ke.fire(Oe,sn(.55).clone(),1.8),ke.spark(Oe,40,28,sn(.5)),zt("Boom!",!0);else if(e.type==="wall"){let a=e.w;if(dt.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?Ne.wall():Ne.bonk(),Rt=e.ok?.8:1.1,a.steel){e.ok&&Ne.clang(),tr(a.x,a.y+a.h/2,-a.d,a.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),ke.spark(Oe.copy(at),26,20,sn(.6)),zt(e.ok?"Smash!":"Too heavy!",!0);return}let r=sn(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)Oe.set(a.x+Je(a.hw),a.y+Math.random()*a.h,-a.d),Ge.copy(r),e.ok&&(Ge.x+=(Oe.x<C.x?-1:1)*(6+Math.random()*8)),ke.junk("brick",Oe,Ge,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)ke.puff(Oe.set(a.x+Je(a.hw),a.y+Math.random()*3,-a.d),Ge.set(Je(4),3,r.z*.5),.9,2,5,13214604,{a:.55});zt(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ne.land(e.hit),e.step&&(xn(5+e.hit*.45),sr=nn),Rt=Math.max(Rt,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;ke.puff(Oe.set(at.x+Math.cos(r)*C.W,C.y-C.R+.4,at.z+Math.sin(r)*C.R),Ge.set(Math.cos(r)*9,1.5,Math.sin(r)*9-C.v*.4),.7,1.4,4,14274496,{a:.5})}ke.spark(Oe.set(at.x,C.y-C.R+.2,at.z),18,16,sn(.6))}else if(e.type==="launch")ln("");else if(e.type==="row")dt.nums[e.r-1].color.set(16761370),Ne.row(e.r),zt("x"+e.mult,!0),Rt=Math.max(Rt,.4);else if(e.type==="stop")Ne.row(e.r),zt("x"+e.mult+"!",!0);else if(e.type==="tease"){Ne.tease();let a=C.edge;for(let r=0;r<2;r++)a=Zt.userData.reach(C.spin+(Ye.boss-C.miss-a-C.d)/C.R,C.R);C.reach=a}else e.type==="short"?(Ne.short(),zt((0,Xt.inches)(e.m)+" short!",!0)):e.type==="jackpot"?op():e.type==="over"&&Ne.win(e.r.stars)}function op(){dt.boss.visible=!1;let e=Ye.endX,n=Ye.deckY,t=-Ye.boss-7,a=16761370;for(let r=0;r<230;r++){let o=r*2.4,s=Math.random(),f=Math.cos(o),p=Math.sin(o),_=r<110;Oe.set(e+f*(_?5*s:7),n+1+Math.random()*13,t+p*(_?5*s:7)),Ge.set(f*(6+s*15),7+Math.random()*15,p*9-C.v*.5),_?ke.junk("coin",Oe,Ge,4,null,.8+s*.7,7):ke.junk("plate",Oe,Ge,4,r%5?a:16730911,1.2+s*1.9,5)}for(let r=0;r<40;r++)Ge.set(Je(16),4+Math.random()*10,Je(10)-C.v*.4),ke.puff(Oe.set(e+Je(5),n+Math.random()*12,t+Je(5)),Ge,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)ke.spark(Oe.set(e,n+3+r*3,t),40,34,sn(.4),16767050);for(let r=0;r<12;r++)yn.add(e+Je(r&&10),n,t+Je(r&&9),fi,0,a,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)Zt.userData.stick(a,Je(.95),C.spin+Je(3.1),1.5);Ne.jackpot(),xn(16),Rt=1.4,zt("Jackpot! x5",!0)}function sp(){It="end";let e=C.result,n=pe.stars[Nn]??0,t=pe.coins;pe.coins+=e.paid,e.stars>n&&(pe.stars[Nn]=e.stars),e.stars&&Nn>=pe.lv&&(pe.lv=Nn+1),e.paid>pe.best&&(pe.best=e.paid,tn.score(e.paid)),Wn(),ln("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;pr(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${_i(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*(0,Xt.perfect)(Ye.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${rn.speed}${Math.round((C.endV||C.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${(0,Xt.inches)(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${pn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Ms()?`<button class="btn ad" data-a="double">${rn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&za(e.jackpot?110:e.stars*18),Wa(Re("won"),e.paid,pn),e.paid&&Es(t,pe.coins)}function Es(e,n){Wa(Re("purse"),n,pn,e,1300),bo(document.querySelector(".pay .coin"),t=>{Xa(Re("coins")),t%2===0&&Ne.coin(t/2)})}var Wn=()=>{pe.t=Date.now(),tn.save(pe)},Pi=20,xs=0,ca=!1,lr=!1,nr=!1,Ms=()=>tn.hasAds()&&performance.now()>=xs;async function Ss(e,n,t){if(ca)return;ca=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await tn.rewardAd(e)}catch{xs=performance.now()+9e4}ca=!1,r?(lr=!0,t(),Wn(),Ne.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function rs(e){if(nr)return;nr=!0;let n=lr||ca||!tn.hasAds()||Nn===1&&pe.lv<=2;lr=!1,Re("fade").classList.add("on"),n||await Promise.race([tn.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!yi&&++a>15&&(clearInterval(r),t())},100)})]),nr=!1,As(e)}function Ts(){let e=Re("heavy");e.hidden=!(pe.lv>1&&(pe.heavy||Ms())),e.disabled=!!pe.heavy,e.innerHTML=pe.heavy?`<span>+${Pi} tons<br>this run</span>`:`${rn.film}<span>Watch ad:<br>+${Pi} tons</span>`}Re("heavy").onclick=()=>{Ne.unlock(),Ne.tap(),Ss("heavy-start",Re("heavy"),()=>{pe.heavy=1,It==="ready"&&(C.tons+=Pi,ke.spark(at,30,14,St(0,5,0)),Rt=.5,Ts())})};function lp(e){let n=C.result;Ss("double-coins",e,()=>{let t=pe.coins;pe.coins+=n.paid,Es(t,pe.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${pn(n.paid)} coins added</span>`)})}var On="";function pr(e,n,t="result"){let a=Re("sheet");On=t,Re("party").textContent="",Re("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,Re("home").hidden=!0,Re("tons").hidden=!0,ln(""),a.style.animation="none",a.offsetWidth,a.style.animation="",Re("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function cp(){Re("sheet").hidden=!0,On=""}function ma(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${pn(n)}</span>`:'<span class="cost free">Free!</span>';Re("ups").classList.toggle("six",pe.lv>1),Re("ups").innerHTML=Nt.UPS.filter(n=>!n.lv||pe.lv>1).map(n=>{let t=pe.up[n.id],a=(0,Nt.price)(n.id,t),r=pe.coins>=a;return n.lv>pe.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${rn.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${a===1/0?" disabled":""}>${rn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${a===1/0?" disabled":""}>${rn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`}).join("")+(pe.lv>1&&!pe.up.brake?`<button data-brake class="wide ${pe.coins>=Nt.BRAKE?"can":""}">${pe.coins>=Nt.BRAKE?rn.brake:rn.lock}<b>Brakes</b><small>Pull down to slow</small>${e(Nt.BRAKE)}</button>`:"")}Re("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Ne.unlock(),n.dataset.lock){let s=Nt.UPS.find(f=>f.id===n.dataset.lock);Ne.no(),ln(`${s.name} unlocks at level ${s.lv}`,s.say);return}if("brake"in n.dataset){if(pe.coins<Nt.BRAKE){Ne.no(),ln(`${pn(Nt.BRAKE-pe.coins)} more coins needed`,"Brakes let you pull down to slow the roll");return}pe.coins-=Nt.BRAKE,pe.up.brake=1,C.up={...pe.up},Ne.buy(),Wn(),ln("Brakes unlocked!","Pull down, or hold the down arrow, to slow the roll");for(let s of[-1,1])ke.spark(Oe.copy(at).addScaledVector(Et,s*C.W),22,10,St(s*5,3,4));xn(5),Li(),ua(),ma();return}let t=n.dataset.up,a=(0,Nt.price)(t,pe.up[t]);if(pe.coins<a){Ne.no(),ln(`${pn(a-pe.coins)} more coins needed`,"Crush more cars to earn them");return}pe.coins-=a,pe.up[t]++,Ne.buy(),Wn();let r=Re("hint").innerHTML;C=Object.assign(C,{up:{...pe.up}});let o=new Xt.Sim(Ye,{...pe.up});C.tons=o.tons+(pe.heavy?Pi:0),C.vmax=o.vmax,C.wide=o.wide,C.grip=o.grip;{let s=Nt.UPS.find(f=>f.id===t);s.lv&&ln(`${s.name}: ${s.is(pe.up[t])}`,s.say)}if(t==="weight")ke.spark(at,24,12,St(0,4,0)),Rt=.3;else if(t==="wide")for(let s of[-1,1])ke.spark(Oe.copy(at).addScaledVector(Et,s*C.R*C.wide),22,10,Ge.copy(Et).multiplyScalar(s*9),8382975);else t==="slam"?vs({type:"slam",n:0,r:C.W+(0,Nt.SLAM)(pe.up.slam)}):t==="grip"&&ke.spark(Oe.copy(at).setY(C.y-C.R+.3),30,9,St(0,3,4),16757575);xn(5),Li(),ua(),ma(),Re("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var ir={};function fp(e){if(ir[e])return ir[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new l.Scene,r=$a(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new l.DirectionalLight(16777215,3.2),f=Ft.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new l.HemisphereLight(16777215,12110056,2)),a.environment=Ut.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),Ft.setViewport(0,0,220/f,190/f),Ft.setScissor(0,0,220/f,190/f),Ft.setScissorTest(!0),Ft.render(a,o),t.drawImage(Ft.domElement,0,Ft.domElement.height-190,220,190,0,0,220,190),Ft.setScissorTest(!1),Ft.setViewport(0,0,innerWidth,innerHeight),Ki(r),ir[e]=n}function Rs(){let e=Nt.ROLLS.every(n=>pe.own.includes(n.id));pr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${Nt.ROLLS.map(n=>{let t=pe.own.includes(n.id);return`<button data-roll="${n.id}" class="${pe.roll===n.id?"on":t?"own":pe.coins>=n.price?"can":""}"><span></span>${n.name}<b>${pe.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${pn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Re("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(fp(n.dataset.roll))}function dp(){let e=Math.max(1,pe.lv-199),n=Object.values(pe.stars).reduce((t,a)=>t+a,0);pr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:pe.lv-e+1},(t,a)=>pe.lv-a).map(t=>{let a=pe.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Nn?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function As(e){let n=Re("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function bs(e,n){Ne.unlock(),Ne.tap(),e==="double"?lp(n):e==="again"?rs(or):e==="close"?(On==="rolls"&&dr(),or()):e==="next"&&rs(()=>fr(Nn+1))}Re("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return bs(n.dataset.a,n);if(n.dataset.lv){Ne.tap(),As(()=>fr(+n.dataset.lv));return}let t=Nt.ROLLS.find(r=>r.id===n.dataset.roll);if(!t)return;if(pe.own.includes(t.id))Ne.tap();else{if(pe.coins<t.price){Ne.no(),n.querySelector("b").textContent=`${pn(t.price-pe.coins)} to go`;return}pe.coins-=t.price,pe.own.push(t.id),Ne.buy()}pe.roll=t.id,Wn(),dr(),Li();let a=Re("in").scrollTop;Rs(),Re("sheet").style.animation="none",Re("in").scrollTop=a});Re("rolls").onclick=()=>{Ne.unlock(),Ne.tap(),ln(""),Rs()};Re("levels").onclick=()=>{Ne.unlock(),Ne.tap(),ln(""),dp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&On&&On!=="result"&&bs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;It==="ready"&&!On?(Ne.unlock(),ms()):Re("sheet").querySelector(".main")?.click()}});var ea=0,Si=0,ta=0;function hr(e,n){nn+=e,dt.tick?.(nn);let t=mt.aspect>1,a=C.R,r=C.phase==="fly",o=C.phase==="deck"||C.phase==="over",s=On==="rolls";Oe.set(C.d<=Ye.len?(Ye.mid(C.d+16)-Ye.mid(C.d))/16:0,C.d<=Ye.len?(Ye.line(Math.min(Ye.len,C.d+90))-Ye.line(C.d))/Math.min(90,Math.max(1,Ye.len-C.d))*.9:-.08,-1).normalize(),r&&(Oe.y=Jt(C.vy/C.v,-.35,.1)),Ti.lerp(Oe.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize(),ta+=((Ye.stepped(C.d+60)||Ye.stepped(C.d)?1:0)-ta)*(n?1:1-Math.exp(-1.5*e));let f=ta*.7*(Ye.line(Math.min(Ye.len,C.d))+a-at.y)*(C.d<=Ye.len?1:0),p=o&&C.left!=null?Jt((125-C.left)/95,0,1):0;Vn+=((C.burst?.3:C.tease?1:p*.2)-Vn)*(1-Math.exp(-3.2*e)),ra+=((C.burst?1:C.tease?1.57:p?.2+p*(t?.7:.5):C.phase==="over"?.7:r?.42:o?.2:0)-ra)*(1-Math.exp(-(C.tease?3.6:p?2.4:1.6)*e));let _=ra+(It==="ready"?Math.sin(nn*.4)*.2+(s?.95:0):0);Si=n?0:Si+((C.tease&&!C.burst?ws(1-C.left/9):0)-Si)*(1-Math.exp(-4*e));let M=((t?8.5:11)+a*(t?3.8:4.6))*(1+Vn*(t?.15:.4)),A=((t?3.6:5)+a*(t?1.7:2.1))*(1-Vn*.72);Ge.copy(Ti).multiplyScalar(-M*(s?t?.95:1.15:1)).applyAxisAngle(fi,_),Ge.y+=A*(1+.3*ta),Ge.add(at),Ge.y+=f,Ge.z-=Vn*(C.edge+(C.miss??1)),n?vn.copy(Ge):(vn.x+=(Ge.x-vn.x)*(1-Math.exp(-9*e)),vn.y+=(Ge.y-vn.y)*(1-Math.exp(-14*e)),vn.z=Ge.z);let g=Ye.y(vn.x,-vn.z);if(g!=null&&vn.y<g+1.6&&(vn.y=g+1.6),Zn.copy(at),Zn.y+=f,Zn.addScaledVector(Ti,s?0:t?16-p*7:18-p*12),Vn>.001&&Zn.lerp(Oe.set(at.x,at.y+(t?1:-1.5)*(1-Si),at.z-C.edge-(C.miss??1)/2),Vn),Zn.y+=s?t?-a*1.1:-a*2.7:t?.4:0,It==="ready"&&!s&&(Zn.y-=t?innerHeight<520?3:1.2:1),mt.position.copy(vn),mt.lookAt(Zn),Rt>.01){Rt*=Math.exp(-6*e);let u=Math.min(1,Rt)*.4;mt.position.x+=u*Math.sin(nn*47+1),mt.position.y+=u*Math.sin(nn*58)}mt.position.y-=rr(fa,0,24,.42,e),mt.rotateZ(Jt(-C.steer*.035-(C.phase==="run"?C.n.x*.12:0),-.12,.12));let b=54+Jt(C.v-20,0,45)*.4+(C.boost&&C.v>45?9:0);er+=(b-er)*(n?1:1-Math.exp(-3*e));let S=Math.tan(er*Math.PI/360);mt.fov=2*Math.atan(mt.aspect<1?Math.min(S*1.3,S/mt.aspect*.8):mt.aspect>2.2?S*.86:S),mt.fov=2*Math.atan(Math.tan(mt.fov/2)*(1-.55*Si))*180/Math.PI;let L=0;It==="ready"&&!s&&!Re("home").hidden?(mt.clearViewOffset(),mt.updateMatrixWorld(),Ge.copy(at),Ge.y-=a,Ge.project(mt),L=Jt(((1-Ge.y)/2*innerHeight+14-Re("home").getBoundingClientRect().top)/innerHeight,0,.3)):(It==="ready"||It==="end")&&On&&(mt.clearViewOffset(),mt.updateMatrixWorld(),Ge.copy(at).project(mt),L=Jt(((1-Ge.y)/2*innerHeight-Math.max(innerHeight*.14,(Re("sheet").offsetTop+24)/2))/innerHeight,0,.55)),ea+=(L-ea)*(n?1:1-Math.exp(-5*e)),ea>.001?mt.setViewOffset(innerWidth,innerHeight,0,ea*innerHeight,innerWidth,innerHeight):mt.clearViewOffset(),mt.updateProjectionMatrix(),cs.position.copy(mt.position),un.target.position.copy(at).addScaledVector(Ti,8),un.position.copy(un.target.position).add(Oe.set(...dt.K.sunP).normalize().multiplyScalar(90)),Re("streak").style.opacity=It==="run"?Jt((C.v-42)/26,0,.7):0}var ws=e=>(e=Jt(e,0,1),e*e*(3-2*e)),si={p:St(),axis:St(),fwd:St(),R:1,W:1};function mr(e){let n=C.R,t=C.W;dn.set(C.n.x,C.n.y,C.n.z),C.ground||dn.set(C.n.x*.3,1,0).normalize(),Jo.set(Jt(C.vx/Math.max(12,C.v),-.5,.5)*.7+Ye.turn(C.d),0,-1).normalize(),Et.crossVectors(Jo,dn).normalize(),Oe.copy(dn),Ge.crossVectors(Et,Oe).normalize(),es.makeBasis(Et,Oe,Ge),li.setFromRotationMatrix(es),e?Zt.quaternion.slerp(li,1-Math.exp(-16*e)):Zt.quaternion.copy(li);let a=Jt(rr(da,0,30,.4,e),-.05,.07);Zt.position.copy(at).addScaledVector(dn,Jt(aa.x,-.1,1)-n*a),Zt.scale.set(t*(1+a*.6),n*(1-a),n*(1+a*.5)),Zt.userData.spin.rotation.x=-C.spin+(e&&C.phase!=="over"?C.v/n*(Xt.STEP-Qn):0),si.p.copy(at).addScaledVector(dn,Math.max(0,aa.x)),si.axis.copy(Et),si.fwd.copy(Ge).negate(),si.R=n,si.W=t;let r=C.d>Ye.len-230,o=nn-sr<.34?Math.sin((nn-sr)/.34*Math.PI):0;for(let f of Cn){let p=f.userData.c;if(p.state===0){let _=p.d-C.d;f.visible=p.ramp?_<300&&_>-34:r&&_>-30,f.castShadow=_<60,p.far&&f.visible&&(p.far=!1,Mn.setMatrixAt(p.i,Ku),Mn.instanceMatrix.needsUpdate=!0),(p.move||p.up)&&f.visible&&ps(f,p),o>0&&f.visible&&_>0&&_<34&&!f.userData.cap?(p.up=o*(1-_/40)*1.1,f.position.y+=p.up,f.rotateZ(p.up*(p.i%2?.16:-.16))):p.up=0,_>0&&_<p.ed+n+1.4&&e&&!f.userData.cap&&tp(p)&&(ri(f,wi(p)),Un.add(f))}else p.state===1&&f.visible&&f.position.z>mt.position.z+12&&(f.visible=!1,Un.delete(f),xi(f));p.sign&&(p.sign.visible=p.state===0&&f.visible&&p.d>C.d&&p.d-C.d<170,p.sign.position.x=p.x)}C.loot.forEach((f,p)=>{En.position.set(f.x,f.y,-f.d),En.rotation.set(0,nn*3+p*.35,0),En.scale.setScalar(f.got?0:1),En.updateMatrix(),dt.coins.setMatrixAt(p,En.matrix)}),C.loot.length||(dt.coins.visible=!1),dt.coins.instanceMatrix.needsUpdate=!0;for(let f of dt.signs)f.material.color.set(C.tons>=f.userData.need?8257370:16729139);for(let f of C.walls)f.state||(f.sign.visible=f.d-C.d<170&&f.d>C.d);let s=0;if(e)for(let f of Un){let p=f.userData,_=p.c;if(_.state>1){Un.delete(f);continue}if(!p.out){let M=Yo(f,si,e);_.state===1&&(np(_,M),s=Math.max(s,(.14+_.K.h*.13+pa(_)*.5)*(_.ramp?1:.6)*ws(1-(Math.abs(M)-_.ed*.6)/(_.ed*.4+2))))}if((p.slam>0?$o(f,e)&&p.out:p.out)&&(Un.delete(f),_.state===1&&(f.castShadow=!1,Math.random()<.1&&!pa(_)&&f.visible))){let M=Math.random()<.5?1:-1;kn.push({m:f,c:_,v:St(M*(6+Math.random()*4),8+Math.random()*4,-C.v*.6),w:St(6+Math.random()*5,Je(3),Je(5)),hits:1,burn:0})}}rr(aa,s,55,.6,e);for(let f=kn.length-1;f>=0;f--){let p=kn[f],_=p.m;if(!_.userData.cap){kn.splice(f,1);continue}p.v.y-=25*e,_.position.addScaledVector(p.v,e);let M=p.w.length()*e;M>1e-5&&_.quaternion.premultiply(li.setFromAxisAngle(Oe.copy(p.w).normalize(),M));let A=Ye.y(_.position.x,-_.position.z);if(!C.burst&&p.v.z<0&&-_.position.z>Ye.boss-1.5&&-_.position.z<Ye.boss+7&&Math.abs(_.position.x-Ye.endX)<8&&_.position.y<Ye.deckY+16&&(_.position.z=1.5-Ye.boss,p.v.z*=-.35,p.v.x+=Je(5),C.clang||(C.clang=!0,Ne.clang()),ke.spark(_.position,10,12,St(0,3,6))),A!=null&&_.position.y<A+.5&&_.position.y>A-7&&p.v.y<0){_.position.y=A+.5,p.hits++;let g=-p.v.y;if(p.v.y*=-.34,p.v.x*=.7,p.v.z*=.72,p.w.multiplyScalar(.62),g>5&&(ja(_,.5),ke.spark(_.position,7,9,Oe.copy(p.v).multiplyScalar(.5)),p.blow&&p.hits===1&&(p.burn=1.8,Ne.bang(.55),ke.fire(Ge.copy(_.position),Oe.copy(p.v).multiplyScalar(.5).clone(),.9),p.v.y+=9)),g<2.5){kn.splice(f,1);continue}}p.burn>0&&e&&(p.burn-=e,Math.random()<.8&&ke.puff(Oe.copy(_.position).add(Ge.set(Je(1),.6,Je(1))),Ge.set(Je(1),4,0).addScaledVector(p.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&ke.puff(Oe,Ge.set(Je(1),5,0).addScaledVector(p.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(_.position.z>mt.position.z+14||_.position.y<Ye.deckY-90||_.position.distanceToSquared(mt.position)<40)&&(_.visible=!1,kn.splice(f,1),xi(_))}if(e&&C.ground&&C.phase==="run"&&C.v>10&&(Math.random()<.35&&ke.puff(Oe.copy(at).addScaledVector(Et,(Math.random()<.5?-1:1)*t).addScaledVector(dn,-n+.3),Ge.set(Je(2),1.6,-C.v*.25),.5,.6,1.8,ha(12167310),{a:.28}),Math.abs(C.steer)>.6&&Math.random()<.5&&ke.spark(Oe.copy(at).addScaledVector(Et,-Math.sign(C.steer)*t).addScaledVector(dn,-n+.1),2,7,Ge.set(0,2,-C.v*.4))),e&&Ye.L.ramp==="water"&&C.ground&&C.phase==="run"&&C.d>70&&C.d<Ye.len-205)for(let f of[-1,1])ke.puff(Oe.copy(at).addScaledVector(Et,f*t*(.7+Math.random()*.4)).addScaledVector(dn,-n+.4),Ge.copy(Et).multiplyScalar(f*(4+Math.random()*7)).add(Fn.set(0,3+Math.random()*4,-C.v*.55)),.5,.7,2.6,Math.random()<.5?16777215:10479871,{a:.5}),Math.random()<.5&&ke.junk("blob",Oe,Ge.multiplyScalar(1.3),1.5,12579583,.35+Math.random()*.5);if(e&&C.drag>.15&&C.ground&&C.phase==="run")for(let f of[-1,1])Math.random()<.3+.6*C.drag&&(Oe.copy(at).addScaledVector(Et,f*t*(.5+Math.random()*.5)).addScaledVector(dn,-n+.1),ke.spark(Oe,2,6,Ge.set(f*5,3,-C.v*.9)),Math.random()<.3&&ke.puff(Oe,Ge.set(f*2,1.4,-C.v*.5),.5,.7,2.2,ha(9407108),{a:.35}));if(e&&C.boost&&C.fury>.4&&C.v>30&&C.phase!=="over")for(let f of[-1,1])ke.puff(Oe.copy(at).addScaledVector(Et,f*t*1.05).addScaledVector(Ge,n*.5),Fn.set(f*2+Je(1.5),Je(1.5)+1,-C.v*.55),.32,n*.55*C.fury,n*.5*C.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&ke.spark(Oe,1,8,Fn);if(e&&pe.roll==="lava"&&Math.random()<.8&&ke.puff(Oe.copy(at).addScaledVector(Et,Je(t)).addScaledVector(dn,Je(n)),Ge.set(Je(1),2,-C.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),rp(e),ap(e),yn.update(e),e)for(let f of Cn){let p=f.userData.c;if(p.kind==="police"&&!p.state&&f.visible&&p.d-C.d<110&&(nn>ar&&(ar=nn+4,Ne.siren()),Math.random()<.16)){let _=Math.random()<.5?-1:1;ke.puff(Oe.set(p.x+_*.4,p.y+1.8,-p.d),Ge.set(0,.5,-p.go*C.vmax*.36||0),.16,1.5,2,_<0?16719920:3174655,{add:1,a:.9})}}ke.update(e,Ye,mt.position),Ft.render(Ut,mt)}function up(e){let n=Wu.read();if(It==="ready"&&(C.R+=(pp()-C.R)*Math.min(1,e*10),C.W=C.R*C.wide,C.y=Ye.y(C.x,C.d)+C.R/C.n.y,Ci.set(C.x,C.y,-C.d)),It==="run"||It==="end")for(Qn+=e;Qn>=Xt.STEP;){Qn-=Xt.STEP,Ci.set(C.x,C.y,-C.d),C.step(os?os(C):n);for(let t of C.events)vs(t);C.events.length=0}if(C.phase==="over"&&It==="run"&&(us+=e)>(C.burst?1.5:C.near?1:1.3)&&sp(),oa+=(C.tons-oa)*Math.min(1,e*9),zn(Re("tn"),Math.round(oa)),It==="run"){if(zn(Re("purse"),pn(pe.coins+C.coins)),zn(Re("cb"),C.combo>2?C.combo+" streak!":`${C.crushed} of ${C.total}`),C.crushed!==sa){sa=C.crushed;let t=Re("tb").firstChild,a=sa/C.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else zn(Re("cb"),It==="ready"?Ye.L.name||jn.WORLDS[Ye.L.world]:"");Ne.roll(Math.abs(C.v),C.ground,C.R,1,It==="run"&&C.phase!=="over",C.left!=null)}var pp=()=>Math.min(4.6,1.5*(C.tons/12)**.34),os=null,ga=0,na=0,Ai=Math.min(2,devicePixelRatio||1);function hp(e){up(e),at.set(C.x,C.y,-C.d),It!=="ready"&&at.lerpVectors(Ci,Oe.copy(at),Qn/Xt.STEP),hr(e),mr(e)}function gr(e){if(yi)return;requestAnimationFrame(gr);let n=(e-ga)/1e3;ga=e;let t=Jt(n,0,.05);t<=0||(n>1/42&&n<.3?++na>50&&Ai>1&&(Ai=Math.max(1,Ai-.25),na=0,Ft.setPixelRatio(Ai)):na>0&&(na-=.5),hp(t))}function _r(){let e=innerWidth||1,n=innerHeight||1;Ft.setPixelRatio(Ai),Ft.setSize(e,n,!1),mt.aspect=e/n,mt.updateProjectionMatrix(),C&&(hr(0,!0),mr(0))}function ys(e){e!==yi&&(yi=e,Ne.setPaused(e),wo(e),e?Wn():(ga=performance.now(),requestAnimationFrame(gr)))}async function mp(){let e=Re("tons"),n=e.className,t=Re("cheer"),a=Re("hint").innerHTML,r=performance.now(),o=()=>new Promise(M=>{let A=setTimeout(M,80);requestAnimationFrame(()=>{clearTimeout(A),M()})});e.className="",Re("streak").style.opacity=.5,Xa(Re("coins")),t.textContent="Boom!",t.className="go",await o(),await o();let s=Re("sheet"),f=["roll","levels"].map(M=>`<span>${rn[M]}9</span>`).join("");s.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${_i(60,100)}<p class="count">60%</p><p class="chips">${f}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let M of s.querySelectorAll("i,s,.main"))M.style.animationDelay="0s";s.hidden=!1,za(18);for(let M of Re("party").children)M.style.animationDelay="-.6s";let p=e.querySelector("i"),_=e.querySelectorAll("s");p.style.display="",p.style.width="2%",await o(),await o(),p.style.width="35%",_[0].classList.add("on"),zn(Re("cb"),"8 streak!"),t.className="bad go";for(let M=0;M<14||performance.now()-r<350;M++){if(await o(),M===5){p.style.width="90%";for(let A of _)A.classList.add("on");t.className="mult go"}M===7&&(t.textContent="3 inches short!",t.className="bad long go"),M===10&&(t.className="long go"),Zt.userData.reach(M,C.R)}s.hidden=!0,s.textContent="",Re("party").textContent="",t.className="",t.textContent="",Re("coins").classList.remove("bump"),Re("streak").style.opacity=0,Re("tb").innerHTML=_i(0,C.total),zn(Re("cb"),jn.WORLDS[Ye.L.world]),e.className=n,Re("hint").innerHTML=a}tn.onPause(()=>ys(!0));tn.onResume(()=>ys(!1));Ne.setEnabled(tn.audioOn());tn.onAudio(e=>Ne.setEnabled(e));addEventListener("resize",_r);_r();Ft.setClearColor(11130588);Ft.clear();tn.firstFrame();Promise.all([tn.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{pe={...pe,...e,up:{...pe.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=pe.t?Math.min(8,(Date.now()-pe.t)/36e5):0,t=Math.floor(n*(20+pe.lv*12+pe.up.money*14));(0,ls.paintAll)(),Ne.prepare(),ke=Ko(Ut),yn=Zo(Ut),dr(),fr(pe.lv),_r(),n>.25&&t>0&&(pe.coins+=t,Wn(),Li(),ua(),ma(),ln(`Your scrapyard earned ${pn(t)} coins`,"It keeps working while you are away")),await mp(),ga=performance.now(),yi||requestAnimationFrame(gr),Re("loading").remove(),tn.ready()});Re("rolls").innerHTML=`${rn.roll}Rolls<i class="new" hidden></i>`;Re("levels").innerHTML=`${rn.levels}Levels`;Re("swipe").innerHTML=rn.hand;})();
