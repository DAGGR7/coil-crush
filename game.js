(()=>{var ko=Object.create;var ca=Object.defineProperty;var zo=Object.getOwnPropertyDescriptor;var Wo=Object.getOwnPropertyNames;var Xo=Object.getPrototypeOf,qo=Object.prototype.hasOwnProperty;var Yo=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Ko=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Wo(n))!qo.call(e,o)&&o!==t&&ca(e,o,{get:()=>n[o],enumerable:!(r=zo(n,o))||r.enumerable});return e};var fa=(e,n,t)=>(t=e!=null?ko(Xo(e)):{},Ko(n||!e||!e.__esModule?ca(t,"default",{value:e,enumerable:!0}):t,e));var nr=Yo((Tu,da)=>{da.exports=__three});var i=fa(nr(),1),d=fa(nr(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ia(){let e=null,n=!1,t=null,r=null;function o(a,s){r=e.requestAnimationFrame(o),t(a,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(r=e.requestAnimationFrame(o),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function $o(e){let n=new WeakMap;function t(S,w){let P=S.array,y=S.usage,M=P.byteLength,C=e.createBuffer();e.bindBuffer(w,C),e.bufferData(w,P,y),S.onUploadCallback();let _;if(P instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&P instanceof Float16Array)_=e.HALF_FLOAT;else if(P instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(P instanceof Int16Array)_=e.SHORT;else if(P instanceof Uint32Array)_=e.UNSIGNED_INT;else if(P instanceof Int32Array)_=e.INT;else if(P instanceof Int8Array)_=e.BYTE;else if(P instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(P instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+P);return{buffer:C,type:_,bytesPerElement:P.BYTES_PER_ELEMENT,version:S.version,size:M}}function r(S,w,P){let y=w.array,M=w.updateRanges;if(e.bindBuffer(P,S),M.length===0)e.bufferSubData(P,0,y);else{M.sort(o);let C=0;for(let _=1;_<M.length;_++){let b=M[C],f=M[_];f.start<=b.start+b.count+1?b.count=Math.max(b.count,f.start+f.count-b.start):(++C,M[C]=f)}M.length=C+1;for(let _=0,b=M.length;_<b;_++){let f=M[_];e.bufferSubData(P,f.start*y.BYTES_PER_ELEMENT,y,f.start,f.count)}w.clearUpdateRanges()}w.onUploadCallback()}function o(S,w){return S.start-w.start}function a(S){return S.isInterleavedBufferAttribute&&(S=S.data),n.get(S)}function s(S){S.isInterleavedBufferAttribute&&(S=S.data);let w=n.get(S);w&&(e.deleteBuffer(w.buffer),n.delete(S))}function m(S,w){if(S.isInterleavedBufferAttribute&&(S=S.data),S.isGLBufferAttribute){let y=n.get(S);(!y||y.version<S.version)&&n.set(S,{buffer:S.buffer,type:S.type,bytesPerElement:S.elementSize,version:S.version});return}let P=n.get(S);if(P===void 0)n.set(S,t(S,w));else if(P.version<S.version){if(P.size!==S.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(P.buffer,S,w),P.version=S.version}}return{get:a,remove:s,update:m}}var Zo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qo=`#ifdef USE_ALPHAHASH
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
#endif`,jo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,es=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ts=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ns=`#ifdef USE_AOMAP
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
#endif`,is=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rs=`#ifdef USE_BATCHING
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
#endif`,as=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,os=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ss=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ls=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cs=`#ifdef USE_IRIDESCENCE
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
#endif`,fs=`#ifdef USE_BUMPMAP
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
#endif`,ds=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,us=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ps=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ms=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_s=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ss=`#define PI 3.141592653589793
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
} // validated`,Es=`vec3 transformedNormal = objectNormal;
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
#endif`,xs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ms=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ts=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,As="gl_FragColor = linearToOutputTexel( gl_FragColor );",bs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ws=`#ifdef USE_ENVMAP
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
#endif`,ys=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cs=`#ifdef USE_ENVMAP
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
#endif`,Ls=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ps=`#ifdef USE_ENVMAP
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
#endif`,Ds=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Is=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Us=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ns=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fs=`#ifdef USE_GRADIENTMAP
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
}`,Os=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gs=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vs=`#ifdef USE_ANISOTROPY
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
#endif`,ks=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ws=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qs=`PhysicalMaterial material;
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
#endif`,Ys=`uniform sampler2D dfgLUT;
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
}`,Ks=`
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
#endif`,$s=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qs=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,js=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Js=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,el=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,il=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,al=`#if defined( USE_POINTS_UV )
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
#endif`,ol=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ll=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cl=`#if defined( USE_MORPHCOLORS )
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
#endif`,fl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dl=`#ifdef USE_MORPHTARGETS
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
#endif`,ul=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ml=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_l=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vl=`#ifdef USE_NORMALMAP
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
#endif`,Sl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,El=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ml=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Al=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ll=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Il=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ul=`float getShadowMask() {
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
}`,Nl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fl=`#ifdef USE_SKINNING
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
#endif`,Ol=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bl=`#ifdef USE_SKINNING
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
#endif`,Hl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zl=`#ifdef USE_TRANSMISSION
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
#endif`,Wl=`#ifdef USE_TRANSMISSION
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
#endif`,Xl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$l=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zl=`uniform sampler2D t2D;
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
}`,Ql=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jl=`uniform float backgroundBlurriness;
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
}`,Jl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ec=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tc=`#include <common>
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
}`,nc=`#if DEPTH_PACKING == 3200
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
}`,ic=`#define DISTANCE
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
}`,rc=`#define DISTANCE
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
}`,ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`uniform float scale;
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
}`,lc=`uniform vec3 diffuse;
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
}`,cc=`#include <common>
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
}`,fc=`uniform vec3 diffuse;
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
}`,dc=`#define LAMBERT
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
}`,uc=`#define LAMBERT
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
}`,pc=`#define MATCAP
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
}`,hc=`#define MATCAP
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
}`,mc=`#define NORMAL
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
}`,_c=`#define NORMAL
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
}`,gc=`#define PHONG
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
}`,vc=`#define PHONG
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
}`,Sc=`#define STANDARD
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
}`,Ec=`#define STANDARD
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
}`,xc=`#define TOON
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
}`,Mc=`#define TOON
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
}`,Tc=`uniform float size;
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
}`,Rc=`uniform vec3 diffuse;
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
}`,Ac=`#include <common>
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
}`,bc=`uniform vec3 color;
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
}`,wc=`uniform float rotation;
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
}`,yc=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Zo,alphahash_pars_fragment:Qo,alphamap_fragment:jo,alphamap_pars_fragment:Jo,alphatest_fragment:es,alphatest_pars_fragment:ts,aomap_fragment:ns,aomap_pars_fragment:is,batching_pars_vertex:rs,batching_vertex:as,begin_vertex:os,beginnormal_vertex:ss,bsdfs:ls,iridescence_fragment:cs,bumpmap_pars_fragment:fs,clipping_planes_fragment:ds,clipping_planes_pars_fragment:us,clipping_planes_pars_vertex:ps,clipping_planes_vertex:hs,color_fragment:ms,color_pars_fragment:_s,color_pars_vertex:gs,color_vertex:vs,common:Ss,defaultnormal_vertex:Es,displacementmap_pars_vertex:xs,displacementmap_vertex:Ms,emissivemap_fragment:Ts,emissivemap_pars_fragment:Rs,colorspace_fragment:As,colorspace_pars_fragment:bs,envmap_fragment:ws,envmap_common_pars_fragment:ys,envmap_pars_fragment:Cs,envmap_pars_vertex:Ls,envmap_physical_pars_fragment:Vs,envmap_vertex:Ps,fog_vertex:Ds,fog_pars_vertex:Is,fog_fragment:Us,fog_pars_fragment:Ns,gradientmap_pars_fragment:Fs,lightmap_pars_fragment:Os,lights_lambert_fragment:Bs,lights_lambert_pars_fragment:Hs,lights_pars_begin:Gs,lights_toon_fragment:ks,lights_toon_pars_fragment:zs,lights_phong_fragment:Ws,lights_phong_pars_fragment:Xs,lights_physical_fragment:qs,lights_physical_pars_fragment:Ys,lights_fragment_begin:Ks,lights_fragment_maps:$s,lights_fragment_end:Zs,lightprobes_pars_fragment:Qs,logdepthbuf_fragment:js,logdepthbuf_pars_fragment:Js,logdepthbuf_pars_vertex:el,logdepthbuf_vertex:tl,map_fragment:nl,map_pars_fragment:il,map_particle_fragment:rl,map_particle_pars_fragment:al,metalnessmap_fragment:ol,metalnessmap_pars_fragment:sl,morphinstance_vertex:ll,morphcolor_vertex:cl,morphnormal_vertex:fl,morphtarget_pars_vertex:dl,morphtarget_vertex:ul,normal_fragment_begin:pl,normal_fragment_maps:hl,normal_pars_fragment:ml,normal_pars_vertex:_l,normal_vertex:gl,normalmap_pars_fragment:vl,clearcoat_normal_fragment_begin:Sl,clearcoat_normal_fragment_maps:El,clearcoat_pars_fragment:xl,iridescence_pars_fragment:Ml,opaque_fragment:Tl,packing:Rl,premultiplied_alpha_fragment:Al,project_vertex:bl,dithering_fragment:wl,dithering_pars_fragment:yl,roughnessmap_fragment:Cl,roughnessmap_pars_fragment:Ll,shadowmap_pars_fragment:Pl,shadowmap_pars_vertex:Dl,shadowmap_vertex:Il,shadowmask_pars_fragment:Ul,skinbase_vertex:Nl,skinning_pars_vertex:Fl,skinning_vertex:Ol,skinnormal_vertex:Bl,specularmap_fragment:Hl,specularmap_pars_fragment:Gl,tonemapping_fragment:Vl,tonemapping_pars_fragment:kl,transmission_fragment:zl,transmission_pars_fragment:Wl,uv_pars_fragment:Xl,uv_pars_vertex:ql,uv_vertex:Yl,worldpos_vertex:Kl,background_vert:$l,background_frag:Zl,backgroundCube_vert:Ql,backgroundCube_frag:jl,cube_vert:Jl,cube_frag:ec,depth_vert:tc,depth_frag:nc,distance_vert:ic,distance_frag:rc,equirect_vert:ac,equirect_frag:oc,linedashed_vert:sc,linedashed_frag:lc,meshbasic_vert:cc,meshbasic_frag:fc,meshlambert_vert:dc,meshlambert_frag:uc,meshmatcap_vert:pc,meshmatcap_frag:hc,meshnormal_vert:mc,meshnormal_frag:_c,meshphong_vert:gc,meshphong_frag:vc,meshphysical_vert:Sc,meshphysical_frag:Ec,meshtoon_vert:xc,meshtoon_frag:Mc,points_vert:Tc,points_frag:Rc,shadow_vert:Ac,shadow_frag:bc,sprite_vert:wc,sprite_frag:yc},Jn=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let r={width:n,height:n,depth:1},o=[r,r,r,r,r,r];this.texture=new i.CubeTexture(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new i.BoxGeometry(5,5,5),a=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:i.BackSide,blending:i.NoBlending});a.uniforms.tEquirect.value=t;let s=new i.Mesh(o,a),m=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=m,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,r=!0,o=!0){let a=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,r,o);n.setRenderTarget(a)}},Mi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let r;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=pa(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ua(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=n,this.render(t,0,r),t}render(n,t,r){let o=this._boxMesh,a=this._cubeCamera;o.material=r,a.renderTarget=n,a.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),a.update(this._renderer,o),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pa(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ua(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ti(e,n,t){return new Jn(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function zn(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:He.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function ua(e){return zn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pa(e){return zn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cc=256,ha=256,Lc=512,ar=class{constructor(n){this._cubeMapGenerator=new Mi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,r=null){let o=t*9-1,a=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/a),16),Cc),m=Math.min(2*s,ha),S=2/m,w=2/s,P=Math.max(Math.sqrt(Math.max(a*a-w*w/3-S*S/6,0)),.25*w);r!==null&&r.width!==s&&(r.dispose(),r=null),r===null&&(r=Ti(s,!1,!1),r.texture.minFilter=i.LinearFilter);let y=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Pc());let M=this._blurMaterial.uniforms;return M.envMap.value=y.texture,M.falloff.value=-.5/(P*P),M.level.value=Math.log2(y.width/m),M.sourceSize.value=m,M.radius.value=s>16?Math.ceil(4*P/S):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,o=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max((0,i.floorPowerOfTwo)(o),ha),Lc);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ti(a,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function Pc(){return zn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},on={basic:{uniforms:(0,i.mergeUniforms)([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([me.points,me.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([me.common,me.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([me.sprite,me.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([me.common,me.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([me.lights,me.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};on.physical={uniforms:(0,i.mergeUniforms)([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ei={r:0,b:0,g:0},Dc=new i.Matrix4,Ua=new i.Matrix3;Ua.set(-1,0,0,0,1,0,0,0,1);function Ic(e,n,t,r,o,a){let s=new i.Color(0),m=o===!0?0:1,S,w,P=null,y=0,M=null,C=new WeakMap,_=null;function b(L){let T=L.isScene===!0?L.background:null;if(T&&T.isTexture){let l=T.mapping;(l===i.CubeReflectionMapping||l===i.CubeRefractionMapping||l===i.EquirectangularReflectionMapping||l===i.EquirectangularRefractionMapping)&&L.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=f(L):T=n.get(T)}return T}function f(L){let T=L.background,l=C.get(L);l===void 0&&(l={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){l.texture.removeEventListener("dispose",l.onTextureDispose),l.texture=null,l.renderTarget.dispose(),l.renderTarget=null}},C.set(L,l));let h=L.backgroundBlurriness;if(l.texture!==T||l.version!==T.pmremVersion||l.blurriness!==h){let E=T.image;if(!(E&&(T.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;_===null&&(_=new ar(e)),l.renderTarget=_.fromTexture(T,h,l.renderTarget),l.texture!==T&&(l.texture!==null&&l.texture.removeEventListener("dispose",l.onTextureDispose),T.addEventListener("dispose",l.onTextureDispose),l.texture=T),l.version=T.pmremVersion,l.blurriness=h}return l.renderTarget.texture}function c(L){let T=!1,l=b(L);l===null?F(s,m):l&&l.isColor&&(F(l,1),T=!0);let h=e.xr.getEnvironmentBlendMode();h==="additive"?t.buffers.color.setClear(0,0,0,1,a):h==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(L,T){let l=b(T);l&&l.isCubeTexture?(w===void 0&&(w=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),w.geometry.deleteAttribute("normal"),w.geometry.deleteAttribute("uv"),w.onBeforeRender=function(h,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(w.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(w)),w.material.uniforms.envMap.value=l,w.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,w.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,w.material.uniforms.backgroundRotation.value.setFromMatrix4(Dc.makeRotationFromEuler(T.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&w.material.uniforms.backgroundRotation.value.premultiply(Ua),w.material.toneMapped=i.ColorManagement.getTransfer(l.colorSpace)!==i.SRGBTransfer,(P!==l||y!==l.version||M!==e.toneMapping)&&(w.material.needsUpdate=!0,P=l,y=l.version,M=e.toneMapping),w.layers.enableAll(),L.unshift(w,w.geometry,w.material,0,0,null)):l&&l.isTexture&&(S===void 0&&(S=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),S.geometry.deleteAttribute("normal"),Object.defineProperty(S.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(S)),S.material.uniforms.t2D.value=l,S.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,S.material.toneMapped=i.ColorManagement.getTransfer(l.colorSpace)!==i.SRGBTransfer,l.matrixAutoUpdate===!0&&l.updateMatrix(),S.material.uniforms.uvTransform.value.copy(l.matrix),(P!==l||y!==l.version||M!==e.toneMapping)&&(S.material.needsUpdate=!0,P=l,y=l.version,M=e.toneMapping),S.layers.enableAll(),L.unshift(S,S.geometry,S.material,0,0,null))}function F(L,T){L.getRGB(Ei,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Ei.r,Ei.g,Ei.b,T,a)}function D(){w!==void 0&&(w.geometry.dispose(),w.material.dispose(),w=void 0),S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0),C=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return s},setClearColor:function(L,T=1){s.set(L),m=T,F(s,m)},getClearAlpha:function(){return m},setClearAlpha:function(L){m=L,F(s,m)},render:c,addToRenderList:v,dispose:D}}function Uc(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},o=M(null),a=o,s=!1;function m(I,A,g,N,G){let H=!1,B=y(I,N,g,A);a!==B&&(a=B,w(a.object)),H=C(I,N,g,G),H&&_(I,N,g,G),G!==null&&n.update(G,e.ELEMENT_ARRAY_BUFFER),(H||s)&&(s=!1,D(I,A,g,N),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(G).buffer))}function S(){return e.createVertexArray()}function w(I){return e.bindVertexArray(I)}function P(I){return e.deleteVertexArray(I)}function y(I,A,g,N){let G=N.wireframe===!0,H=r[A.id];H===void 0&&(H={},r[A.id]=H);let B=I.isInstancedMesh===!0?I.id:0,W=H[B];W===void 0&&(W={},H[B]=W);let q=W[g.id];q===void 0&&(q={},W[g.id]=q);let ee=q[G];return ee===void 0&&(ee=M(S()),q[G]=ee),ee}function M(I){let A=[],g=[],N=[];for(let G=0;G<t;G++)A[G]=0,g[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:g,attributeDivisors:N,object:I,attributes:{},index:null}}function C(I,A,g,N){let G=a.attributes,H=A.attributes,B=0,W=g.getAttributes();for(let q in W)if(W[q].location>=0){let se=G[q],Se=H[q];if(Se===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Se=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Se=I.instanceColor)),se===void 0||se.attribute!==Se||Se&&se.data!==Se.data)return!0;B++}return a.attributesNum!==B||a.index!==N}function _(I,A,g,N){let G={},H=A.attributes,B=0,W=g.getAttributes();for(let q in W)if(W[q].location>=0){let se=H[q];se===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let Se={};Se.attribute=se,se&&se.data&&(Se.data=se.data),G[q]=Se,B++}a.attributes=G,a.attributesNum=B,a.index=N}function b(){let I=a.newAttributes;for(let A=0,g=I.length;A<g;A++)I[A]=0}function f(I){c(I,0)}function c(I,A){let g=a.newAttributes,N=a.enabledAttributes,G=a.attributeDivisors;g[I]=1,N[I]===0&&(e.enableVertexAttribArray(I),N[I]=1),G[I]!==A&&(e.vertexAttribDivisor(I,A),G[I]=A)}function v(){let I=a.newAttributes,A=a.enabledAttributes;for(let g=0,N=A.length;g<N;g++)A[g]!==I[g]&&(e.disableVertexAttribArray(g),A[g]=0)}function F(I,A,g,N,G,H,B){B===!0?e.vertexAttribIPointer(I,A,g,G,H):e.vertexAttribPointer(I,A,g,N,G,H)}function D(I,A,g,N){b();let G=N.attributes,H=g.getAttributes(),B=A.defaultAttributeValues;for(let W in H){let q=H[W];if(q.location>=0){let ee=G[W];if(ee===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let se=ee.normalized,Se=ee.itemSize,Ce=n.get(ee);if(Ce===void 0)continue;let j=Ce.buffer,ge=Ce.type,Re=Ce.bytesPerElement,De=ge===e.INT||ge===e.UNSIGNED_INT||ee.gpuType===i.IntType;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Nt=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<q.locationSize;Ue++)c(q.location+Ue,ve.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)f(q.location+Ue);e.bindBuffer(e.ARRAY_BUFFER,j);for(let Ue=0;Ue<q.locationSize;Ue++)F(q.location+Ue,Se/q.locationSize,ge,se,Ve*Re,(Nt+Se/q.locationSize*Ue)*Re,De)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)c(q.location+ve,ee.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)f(q.location+ve);e.bindBuffer(e.ARRAY_BUFFER,j);for(let ve=0;ve<q.locationSize;ve++)F(q.location+ve,Se/q.locationSize,ge,se,Se*Re,Se/q.locationSize*ve*Re,De)}}else if(B!==void 0){let se=B[W];if(se!==void 0)switch(se.length){case 2:e.vertexAttrib2fv(q.location,se);break;case 3:e.vertexAttrib3fv(q.location,se);break;case 4:e.vertexAttrib4fv(q.location,se);break;default:e.vertexAttrib1fv(q.location,se)}}}}v()}function L(){E();for(let I in r){let A=r[I];for(let g in A){let N=A[g];for(let G in N){let H=N[G];for(let B in H)P(H[B].object),delete H[B];delete N[G]}}delete r[I]}}function T(I){if(r[I.id]===void 0)return;let A=r[I.id];for(let g in A){let N=A[g];for(let G in N){let H=N[G];for(let B in H)P(H[B].object),delete H[B];delete N[G]}}delete r[I.id]}function l(I){for(let A in r){let g=r[A];for(let N in g){let G=g[N];if(G[I.id]===void 0)continue;let H=G[I.id];for(let B in H)P(H[B].object),delete H[B];delete G[I.id]}}}function h(I){for(let A in r){let g=r[A],N=I.isInstancedMesh===!0?I.id:0,G=g[N];if(G!==void 0){for(let H in G){let B=G[H];for(let W in B)P(B[W].object),delete B[W];delete G[H]}delete g[N],Object.keys(g).length===0&&delete r[A]}}}function E(){x(),s=!0,a!==o&&(a=o,w(a.object))}function x(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:m,reset:E,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:h,releaseStatesOfProgram:l,initAttributes:b,enableAttribute:f,disableUnusedAttributes:v}}function Nc(e,n,t){let r;function o(S){r=S}function a(S,w){e.drawArrays(r,S,w),t.update(w,r,1)}function s(S,w,P){P!==0&&(e.drawArraysInstanced(r,S,w,P),t.update(w,r,P))}function m(S,w,P){if(P===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,S,0,w,0,P);let M=0;for(let C=0;C<P;C++)M+=w[C];t.update(M,r,1)}this.setMode=o,this.render=a,this.renderInstances=s,this.renderMultiDraw=m}function Fc(e,n,t,r){let o;function a(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let l=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(l){return!(l!==i.RGBAFormat&&r.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(l){let h=l===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==i.UnsignedByteType&&l!==i.FloatType&&!h&&r.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function S(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=t.precision!==void 0?t.precision:"highp",P=S(w);P!==w&&((0,i.warn)("WebGLRenderer:",w,"not supported, using",P,"instead."),w=P);let y=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let C=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),D=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:S,textureFormatReadable:s,textureTypeReadable:m,precision:w,logarithmicDepthBuffer:M,reversedDepthBuffer:y,maxTextures:C,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:v,maxVaryings:F,maxFragmentUniforms:D,maxSamples:L,samples:T}}function Oc(e){let n=this,t=null,r=0,o=!1,a=!1,s=new i.Plane,m=new i.Matrix3,S={value:null,needsUpdate:!1};this.uniform=S,this.numPlanes=0,this.numIntersection=0,this.init=function(y,M){let C=y.length!==0||M||r!==0||o;return o=M,r=y.length,C},this.beginShadows=function(){a=!0,P(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(y,M){t=P(y,M,0)},this.setState=function(y,M,C){let _=y.clippingPlanes,b=y.clipIntersection,f=y.clipShadows,c=e.get(y);if(!o||_===null||_.length===0||a&&!f)a?P(null):w();else{let v=a?0:r,F=v*4,D=c.clippingState||null;S.value=D,D=P(_,M,F,C);for(let L=0;L!==F;++L)D[L]=t[L];c.clippingState=D,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function w(){S.value!==t&&(S.value=t,S.needsUpdate=r>0),n.numPlanes=r,n.numIntersection=0}function P(y,M,C,_){let b=y!==null?y.length:0,f=null;if(b!==0){if(f=S.value,_!==!0||f===null){let c=C+b*4,v=M.matrixWorldInverse;m.getNormalMatrix(v),(f===null||f.length<c)&&(f=new Float32Array(c));for(let F=0,D=C;F!==b;++F,D+=4)s.copy(y[F]).applyMatrix4(v,m),s.normal.toArray(f,D),f[D+3]=s.constant}S.value=f,S.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,f}}var ma=256,Bc=3,Hc=20,Na=256,Fa=16,Gc=3,Vc=new i.Vector3,kc=new i.Color,kn=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,r=.1,o=100,a={}){let{size:s=256,position:m=Vc}=a,S=this._renderer;this._setSize(s);let w=this._allocateTarget(),P=this._getSourceTarget(!0);t>0&&(P.texture.mipmapsAutoUpdate=!1);let y=S.autoClear,M=S.autoClearColor,C=S.autoClearDepth,_=S.autoClearStencil,b=n.background;S.autoClear=!0,S.autoClearColor=!0,S.autoClearDepth=!0,S.autoClearStencil=!0,b===null&&(n.background=S.getClearColor(kc));let f=new i.CubeCamera(r,o,P);return f.position.copy(m),f.update(S,n),S.autoClear=y,S.autoClearColor=M,S.autoClearDepth=C,S.autoClearStencil=_,n.background=b,t>0&&(P.texture.mipmapsAutoUpdate=!0,this._blur(w,t)),this._applyPMREM(w),w}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(ma,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?ma:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let n=this._cubeSize,t=Ti(n,!1,!1),r=Math.log2(n)-Bc;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:n>>o,height:n>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||n&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Ti(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=zc(),this._integrationMaterial=Wc());let t=this._cubeSize,r=n.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Fa);for(let s=0;s<=r;s++){let m=e.lodToRoughness(s,r);if(s>r-Gc)a.roughness.value=m,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let S=m>0?Math.log2(t)+.5*Math.log2(6/(Na*Math.pow(m,4)))+.5:0;o.roughness.value=m,o.lodBias.value=S,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Xc());let r=this._blurMaterial,o=r.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._cubeMapGenerator.render(n,0,r),o.envMap.value=n.texture,this._cubeMapGenerator.render(a,0,r)}};function zc(){return zn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Na}u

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
	`)}function Wc(){return zn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fa}},`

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
	`)}function Xc(){return zn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hc}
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
	`)}function qc(e){let n=new WeakMap,t=new WeakMap,r=null;function o(M,C=!1){return M==null?null:C?s(M):a(M)}function a(M){if(M&&M.isTexture){let C=M.mapping;if(C===i.EquirectangularReflectionMapping||C===i.EquirectangularRefractionMapping)if(n.has(M)){let _=n.get(M).texture;return m(_,M.mapping)}else{let _=M.image;if(_&&_.height>0){let b=new Jn(_.height);return b.fromEquirectangularTexture(e,M),n.set(M,b),M.addEventListener("dispose",w),m(b.texture,M.mapping)}else return null}}return M}function s(M){if(M&&M.isTexture&&M.isPMREMTexture!==!0){let C=M.mapping,_=C===i.EquirectangularReflectionMapping||C===i.EquirectangularRefractionMapping,b=C===i.CubeReflectionMapping||C===i.CubeRefractionMapping;if(_||b){let f=t.get(M),c=f!==void 0?f.texture.pmremVersion:0;if(M.isRenderTargetTexture&&M.pmremVersion!==c)return r===null&&(r=new kn(e)),f=_?r.fromEquirectangular(M,f):r.fromCubemap(M,f),f.texture.pmremVersion=M.pmremVersion,t.set(M,f),f.texture;if(f!==void 0)return f.texture;{let v=M.image;return _&&v&&v.height>0||b&&v&&S(v)?(r===null&&(r=new kn(e)),f=_?r.fromEquirectangular(M):r.fromCubemap(M),f.texture.pmremVersion=M.pmremVersion,t.set(M,f),M.addEventListener("dispose",P),f.texture):null}}}return M}function m(M,C){return C===i.EquirectangularReflectionMapping?M.mapping=i.CubeReflectionMapping:C===i.EquirectangularRefractionMapping&&(M.mapping=i.CubeRefractionMapping),M}function S(M){let C=0,_=6;for(let b=0;b<_;b++)M[b]!==void 0&&C++;return C===_}function w(M){let C=M.target;C.removeEventListener("dispose",w);let _=n.get(C);_!==void 0&&(n.delete(C),_.dispose())}function P(M){let C=M.target;C.removeEventListener("dispose",P);let _=t.get(C);_!==void 0&&(t.delete(C),_.dispose())}function y(){n=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:y}}function Yc(e){let n={};function t(r){if(n[r]!==void 0)return n[r];let o=e.getExtension(r);return n[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let o=t(r);return o===null&&(0,i.warnOnce)("WebGLRenderer: "+r+" extension not supported."),o}}}function Kc(e,n,t,r){let o={},a=new WeakMap,s=new FinalizationRegistry(_=>delete o[_]);function m(_){S(_.target)}function S(_){_.index!==null&&n.remove(_.index);for(let f in _.attributes)n.remove(_.attributes[f]);_.removeEventListener("dispose",m),delete o[_.id],s.unregister(_);let b=a.get(_);b&&(n.remove(b),a.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function w(_,b){return o[b.id]!==void 0||(b.addEventListener("dispose",m),o[b.id]=new WeakRef(b),s.register(b,b.id,b),t.memory.geometries++),b}function P(_){let b=_.attributes;for(let f in b)n.update(b[f],e.ARRAY_BUFFER)}function y(_){let b=_.index,f=_.attributes.position,c=0;if(f===void 0)return;let v=b!==null?b.count:f.count-1,F=f.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,D=new F(Math.ceil(v/3)*6,1),L=D.array;if(b!==null){let l=b.array;c=b.version;for(let h=0,E=0;h<v;h+=3){let x=l[h+0],I=l[h+1],A=l[h+2];L[E++]=x,L[E++]=I,L[E++]=I,L[E++]=A,L[E++]=A,L[E++]=x}}else{c=f.version;for(let l=0,h=0;l<v;l+=3){let E=l+0,x=l+1,I=l+2;L[h++]=E,L[h++]=x,L[h++]=x,L[h++]=I,L[h++]=I,L[h++]=E}}D.version=c;let T=a.get(_);T&&n.remove(T),a.set(_,D)}function M(_){let b=a.get(_);if(b){let f=_.index;f!==null&&b.version<f.version&&y(_)}else y(_);return a.get(_)}function C(){for(let _ in o){let b=o[_].deref();b!==void 0&&S(b)}}return{get:w,update:P,getWireframeAttribute:M,dispose:C}}function $c(e,n,t){let r;function o(y){r=y}let a,s;function m(y){a=y.type,s=y.bytesPerElement}function S(y,M){e.drawElements(r,M,a,y*s),t.update(M,r,1)}function w(y,M,C){C!==0&&(e.drawElementsInstanced(r,M,a,y*s,C),t.update(M,r,C))}function P(y,M,C){if(C===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,a,y,0,C);let b=0;for(let f=0;f<C;f++)b+=M[f];t.update(b,r,1)}this.setMode=o,this.setIndex=m,this.render=S,this.renderInstances=w,this.renderMultiDraw=P}function Zc(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,m){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=m*(a/3);break;case e.LINES:t.lines+=m*(a/2);break;case e.LINE_STRIP:t.lines+=m*(a-1);break;case e.LINE_LOOP:t.lines+=m*a;break;case e.POINTS:t.points+=m*a;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:r}}function Qc(e,n,t){let r=new WeakMap,o=new i.Vector4;function a(s,m,S){let w=s.morphTargetInfluences,P=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,y=P!==void 0?P.length:0,M=r.get(m);if(M===void 0||M.count!==y){let E=function(){l.dispose(),r.delete(m),m.removeEventListener("dispose",E)};M!==void 0&&M.texture.dispose();let C=m.morphAttributes.position!==void 0,_=m.morphAttributes.normal!==void 0,b=m.morphAttributes.color!==void 0,f=m.morphAttributes.position||[],c=m.morphAttributes.normal||[],v=m.morphAttributes.color||[],F=0;C===!0&&(F=1),_===!0&&(F=2),b===!0&&(F=3);let D=m.attributes.position.count*F,L=1;D>n.maxTextureSize&&(L=Math.ceil(D/n.maxTextureSize),D=n.maxTextureSize);let T=new Float32Array(D*L*4*y),l=new i.DataArrayTexture(T,D,L,y);l.type=i.FloatType,l.needsUpdate=!0;let h=F*4;for(let x=0;x<y;x++){let I=f[x],A=c[x],g=v[x],N=D*L*4*x;for(let G=0;G<I.count;G++){let H=G*h;C===!0&&(o.fromBufferAttribute(I,G),T[N+H+0]=o.x,T[N+H+1]=o.y,T[N+H+2]=o.z,T[N+H+3]=0),_===!0&&(o.fromBufferAttribute(A,G),T[N+H+4]=o.x,T[N+H+5]=o.y,T[N+H+6]=o.z,T[N+H+7]=0),b===!0&&(o.fromBufferAttribute(g,G),T[N+H+8]=o.x,T[N+H+9]=o.y,T[N+H+10]=o.z,T[N+H+11]=g.itemSize===4?o.w:1)}}M={count:y,texture:l,size:new i.Vector2(D,L)},r.set(m,M),m.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)S.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let C=0;for(let b=0;b<w.length;b++)C+=w[b];let _=m.morphTargetsRelative?1:1-C;S.getUniforms().setValue(e,"morphTargetBaseInfluence",_),S.getUniforms().setValue(e,"morphTargetInfluences",w)}S.getUniforms().setValue(e,"morphTargetsTexture",M.texture,t),S.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:a}}function jc(e,n,t,r,o){let a=new WeakMap;function s(w){let P=o.render.frame,y=w.geometry,M=n.get(w,y);if(a.get(M)!==P&&(n.update(M),a.set(M,P)),w.isInstancedMesh&&(w.hasEventListener("dispose",S)===!1&&w.addEventListener("dispose",S),a.get(w)!==P&&(t.update(w.instanceMatrix,e.ARRAY_BUFFER),w.instanceColor!==null&&t.update(w.instanceColor,e.ARRAY_BUFFER),a.set(w,P))),w.isSkinnedMesh){let C=w.skeleton;a.get(C)!==P&&(C.update(),a.set(C,P))}return M}function m(){a=new WeakMap}function S(w){let P=w.target;P.removeEventListener("dispose",S),r.releaseStatesOfObject(P),t.remove(P.instanceMatrix),P.instanceColor!==null&&t.remove(P.instanceColor)}return{update:s,dispose:m}}var Jc={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function ef(e,n,t,r,o,a){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:o,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),m=null,S=null,w=null,P=new i.BufferGeometry;P.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),P.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let y=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),M=new i.Mesh(P,y),C=new i.OrthographicCamera(-1,1,1,-1,0,1),_=null,b=null,f=!1,c,v=null,F=[],D=!1,L=performance.now();this.setSize=function(T,l){s.setSize(T,l),m!==null&&m.setSize(T,l),S!==null&&S.setSize(T,l);for(let h=0;h<F.length;h++){let E=F[h];E.setSize&&E.setSize(T,l)}},this.setEffects=function(T){F=T,D=F.length>0&&F[0].isRenderPass===!0;let l=s.width,h=s.height;F.length>0&&m===null&&(m=new i.WebGLRenderTarget(l,h,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),S=new i.WebGLRenderTarget(l,h,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let E=o===!0&&F.some(x=>x.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&w===null&&(w=new i.DepthTexture(l,h),a===!0&&(w.format=i.DepthStencilFormat,w.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=E?w:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let x=0;x<F.length;x++){let I=F[x];I.setSize&&I.setSize(l,h),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(w)}},this.begin=function(T,l){if(f||T.toneMapping===i.NoToneMapping&&F.length===0)return!1;if(v=l,l!==null){let h=l.width,E=l.height;(s.width!==h||s.height!==E)&&this.setSize(h,E)}return D===!1&&T.setRenderTarget(s),c=T.toneMapping,T.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return D},this.end=function(T){T.toneMapping=c,f=!0;let l=performance.now(),h=(l-L)/1e3;L=l;let E=s,x=m;for(let I=0;I<F.length;I++){let A=F[I];A.enabled!==!1&&(A.render(T,x,E,h),A.needsSwap!==!1&&(E=x,x=x===m?S:m))}if(_!==T.outputColorSpace||b!==T.toneMapping){_=T.outputColorSpace,b=T.toneMapping,y.defines={},i.ColorManagement.getTransfer(_)===i.SRGBTransfer&&(y.defines.SRGB_TRANSFER="");let I=Jc[b];I&&(y.defines[I]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(v),T.render(M,C),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),m!==null&&m.dispose(),S!==null&&S.dispose(),w!==null&&w.dispose(),P.dispose(),y.dispose()}}var Oa=new i.Texture,Ba=new i.DepthTexture(1,1),Ha=new i.CubeDepthTexture(1),Ga=new i.DataArrayTexture,Va=new i.Data3DTexture,ka=new i.CubeTexture,_a=[],ga=[],va=new Float32Array(16),Sa=new Float32Array(9),Ea=new Float32Array(4);function Wn(e,n,t){let r=e[0];if(r<=0||r>0)return e;let o=n*t,a=_a[o];if(a===void 0&&(a=new Float32Array(o),_a[o]=a),n!==0){r.toArray(a,0);for(let s=1,m=0;s!==n;++s)m+=t,e[s].toArray(a,m)}return a}function Mt(e,n){if(e.length!==n.length)return!1;for(let t=0,r=e.length;t<r;t++)if(e[t]!==n[t])return!1;return!0}function Tt(e,n){for(let t=0,r=n.length;t<r;t++)e[t]=n[t]}function Ai(e,n){let t=ga[n];t===void 0&&(t=new Int32Array(n),ga[n]=t);for(let r=0;r!==n;++r)t[r]=e.allocateTextureUnit();return t}function tf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function nf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Mt(t,n))return;e.uniform2fv(this.addr,n),Tt(t,n)}}function rf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Mt(t,n))return;e.uniform3fv(this.addr,n),Tt(t,n)}}function af(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Mt(t,n))return;e.uniform4fv(this.addr,n),Tt(t,n)}}function of(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(Mt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Tt(t,n)}else{if(Mt(t,r))return;Ea.set(r),e.uniformMatrix2fv(this.addr,!1,Ea),Tt(t,r)}}function sf(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(Mt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Tt(t,n)}else{if(Mt(t,r))return;Sa.set(r),e.uniformMatrix3fv(this.addr,!1,Sa),Tt(t,r)}}function lf(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(Mt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Tt(t,n)}else{if(Mt(t,r))return;va.set(r),e.uniformMatrix4fv(this.addr,!1,va),Tt(t,r)}}function cf(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function ff(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Mt(t,n))return;e.uniform2iv(this.addr,n),Tt(t,n)}}function df(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Mt(t,n))return;e.uniform3iv(this.addr,n),Tt(t,n)}}function uf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Mt(t,n))return;e.uniform4iv(this.addr,n),Tt(t,n)}}function pf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function hf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Mt(t,n))return;e.uniform2uiv(this.addr,n),Tt(t,n)}}function mf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Mt(t,n))return;e.uniform3uiv(this.addr,n),Tt(t,n)}}function _f(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Mt(t,n))return;e.uniform4uiv(this.addr,n),Tt(t,n)}}function bi(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function gf(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o);let a;this.type===e.SAMPLER_2D_SHADOW?a=bi(Ba):a=Oa,t.setTexture2D(n||a,o)}function vf(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(n||Va,o)}function Sf(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=bi(Ha):a=ka,t.setTextureCube(n||a,o)}function Ef(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(n||Ga,o)}function xf(e){switch(e){case 5126:return tf;case 35664:return nf;case 35665:return rf;case 35666:return af;case 35674:return of;case 35675:return sf;case 35676:return lf;case 5124:case 35670:return cf;case 35667:case 35671:return ff;case 35668:case 35672:return df;case 35669:case 35673:return uf;case 5125:return pf;case 36294:return hf;case 36295:return mf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return gf;case 35679:case 36299:case 36307:return vf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return Ef}}function Mf(e,n){e.uniform1fv(this.addr,n)}function Tf(e,n){let t=Wn(n,this.size,2);e.uniform2fv(this.addr,t)}function Rf(e,n){let t=Wn(n,this.size,3);e.uniform3fv(this.addr,t)}function Af(e,n){let t=Wn(n,this.size,4);e.uniform4fv(this.addr,t)}function bf(e,n){let t=Wn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function wf(e,n){let t=Wn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function yf(e,n){let t=Wn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Cf(e,n){e.uniform1iv(this.addr,n)}function Lf(e,n){e.uniform2iv(this.addr,n)}function Pf(e,n){e.uniform3iv(this.addr,n)}function Df(e,n){e.uniform4iv(this.addr,n)}function If(e,n){e.uniform1uiv(this.addr,n)}function Uf(e,n){e.uniform2uiv(this.addr,n)}function Nf(e,n){e.uniform3uiv(this.addr,n)}function Ff(e,n){e.uniform4uiv(this.addr,n)}function Of(e,n,t){let r=this.cache,o=n.length,a=Ai(t,o);Mt(r,a)||(e.uniform1iv(this.addr,a),Tt(r,a));let s;this.type===e.SAMPLER_2D_SHADOW?s=bi(Ba):s=Oa;for(let m=0;m!==o;++m)t.setTexture2D(n[m]||s,a[m])}function Bf(e,n,t){let r=this.cache,o=n.length,a=Ai(t,o);Mt(r,a)||(e.uniform1iv(this.addr,a),Tt(r,a));for(let s=0;s!==o;++s)t.setTexture3D(n[s]||Va,a[s])}function Hf(e,n,t){let r=this.cache,o=n.length,a=Ai(t,o);Mt(r,a)||(e.uniform1iv(this.addr,a),Tt(r,a));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=bi(Ha):s=ka;for(let m=0;m!==o;++m)t.setTextureCube(n[m]||s,a[m])}function Gf(e,n,t){let r=this.cache,o=n.length,a=Ai(t,o);Mt(r,a)||(e.uniform1iv(this.addr,a),Tt(r,a));for(let s=0;s!==o;++s)t.setTexture2DArray(n[s]||Ga,a[s])}function Vf(e){switch(e){case 5126:return Mf;case 35664:return Tf;case 35665:return Rf;case 35666:return Af;case 35674:return bf;case 35675:return wf;case 35676:return yf;case 5124:case 35670:return Cf;case 35667:case 35671:return Lf;case 35668:case 35672:return Pf;case 35669:case 35673:return Df;case 5125:return If;case 36294:return Uf;case 36295:return Nf;case 36296:return Ff;case 35678:case 36198:case 36298:case 36306:case 35682:return Of;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return Hf;case 36289:case 36303:case 36311:case 36292:return Gf}}var or=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.setValue=xf(t.type)}},sr=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vf(t.type)}},lr=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,r){let o=this.seq;for(let a=0,s=o.length;a!==s;++a){let m=o[a];m.setValue(n,t[m.id],r)}}},ir=/(\w+)(\])?(\[|\.)?/g;function xa(e,n){e.seq.push(n),e.map[n.id]=n}function kf(e,n,t){let r=e.name,o=r.length;for(ir.lastIndex=0;;){let a=ir.exec(r),s=ir.lastIndex,m=a[1],S=a[2]==="]",w=a[3];if(S&&(m=m|0),w===void 0||w==="["&&s+2===o){xa(t,w===void 0?new or(m,e,n):new sr(m,e,n));break}else{let y=t.map[m];y===void 0&&(y=new lr(m),xa(t,y)),t=y}}}var Vn=class{constructor(n,t){this.seq=[],this.map={};let r=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let m=n.getActiveUniform(t,s),S=n.getUniformLocation(t,m.name);kf(m,S,this)}let o=[],a=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?o.push(s):a.push(s);o.length>0&&(this.seq=o.concat(a))}setValue(n,t,r,o){let a=this.map[t];a!==void 0&&a.setValue(n,r,o)}setOptional(n,t,r){let o=t[r];o!==void 0&&this.setValue(n,r,o)}static upload(n,t,r,o){for(let a=0,s=t.length;a!==s;++a){let m=t[a],S=r[m.id];S.needsUpdate!==!1&&m.setValue(n,S.value,o)}}static seqWithValue(n,t){let r=[];for(let o=0,a=n.length;o!==a;++o){let s=n[o];s.id in t&&r.push(s)}return r}};function Ma(e,n,t){let r=e.createShader(n);return e.shaderSource(r,t),e.compileShader(r),r}var zf=37297,Wf=0;function Xf(e,n){let t=e.split(`
`),r=[],o=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let s=o;s<a;s++){let m=s+1;r.push(`${m===n?">":" "} ${m}: ${t[s]}`)}return r.join(`
`)}var Ta=new i.Matrix3;function qf(e){i.ColorManagement._getMatrix(Ta,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${Ta.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ra(e,n,t){let r=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let m=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Xf(e.getShaderSource(n),m)}else return a}function Yf(e,n){let t=qf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kf={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function $f(e,n){let t=Kf[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xi=new i.Vector3;function Zf(){i.ColorManagement.getLuminanceCoefficients(xi);let e=xi.x.toFixed(4),n=xi.y.toFixed(4),t=xi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jn).join(`
`)}function jf(e){let n=[];for(let t in e){let r=e[t];r!==!1&&n.push("#define "+t+" "+r)}return n.join(`
`)}function Jf(e,n){let t={},r=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let a=e.getActiveAttrib(n,o),s=a.name,m=1;a.type===e.FLOAT_MAT2&&(m=2),a.type===e.FLOAT_MAT3&&(m=3),a.type===e.FLOAT_MAT4&&(m=4),t[s]={type:a.type,location:e.getAttribLocation(n,s),locationSize:m}}return t}function jn(e){return e!==""}function Aa(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ba(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var ed=/^[ \t]*#include +<([\w\d./]+)>/gm;function cr(e){return e.replace(ed,td)}function td(e,n){let t=He[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return cr(t)}var nd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wa(e){return e.replace(nd,id)}function id(e,n,t,r){let o="";for(let a=parseInt(n);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function ya(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var rd={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function ad(e){return rd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var od={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function sd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":od[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ld={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function cd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ld[e.combine]||"ENVMAP_BLENDING_NONE"}function fd(e,n,t,r){let o=e.getContext(),a=t.defines,s=t.vertexShader,m=t.fragmentShader,S=ad(t),w=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",P=sd(t),y=cd(t),M=Qf(t),C=jf(a),_=o.createProgram(),b,f,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(jn).join(`
`),b.length>0&&(b+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(jn).join(`
`),f.length>0&&(f+=`
`)):(b=[ya(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+P:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jn).join(`
`),f=[ya(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+w:"",t.envMap?"#define "+P:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?He.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?$f("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Yf("linearToOutputTexel",t.outputColorSpace),Zf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jn).join(`
`)),s=cr(s),s=Aa(s,t),s=ba(s,t),m=cr(m),m=Aa(m,t),m=ba(m,t),s=wa(s),m=wa(m),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,b=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,f=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=c+b+s,F=c+f+m,D=Ma(o,o.VERTEX_SHADER,v),L=Ma(o,o.FRAGMENT_SHADER,F);o.attachShader(_,D),o.attachShader(_,L),t.index0AttributeName!==void 0?o.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function T(x){if(e.debug.checkShaderErrors){let I=o.getProgramInfoLog(_)||"",A=o.getShaderInfoLog(D)||"",g=o.getShaderInfoLog(L)||"",N=I.trim(),G=A.trim(),H=g.trim(),B=!0,W=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,_,D,L);else{let q=Ra(o,D,"vertex"),ee=Ra(o,L,"fragment");(0,i.error)("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+N+`
`+q+`
`+ee)}else N!==""?(0,i.warn)("WebGLProgram: Program Info Log:",N):(G===""||H==="")&&(W=!1);W&&(x.diagnostics={runnable:B,programLog:N,vertexShader:{log:G,prefix:b},fragmentShader:{log:H,prefix:f}})}o.deleteShader(D),o.deleteShader(L),l=new Vn(o,_),h=Jf(o,_)}let l;this.getUniforms=function(){return l===void 0&&T(this),l};let h;this.getAttributes=function(){return h===void 0&&T(this),h};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=o.getProgramParameter(_,zf)),E},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wf++,this.cacheKey=n,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=L,this}var dd=0,fr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,r){let o=this._getShaderCacheForMaterial(n);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,r=t.get(n);return r===void 0&&(r=new Set,t.set(n,r)),r}_getShaderStage(n){let t=this.shaderCache,r=t.get(n);return r===void 0&&(r=new dr(n),t.set(n,r)),r}},dr=class{constructor(n){this.id=dd++,this.code=n,this.usedTimes=0}};function ud(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function pd(e,n,t,r,o,a){let s=new i.Layers,m=new fr,S=new Set,w=[],P=new Map,y=r.logarithmicDepthBuffer,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(l){return S.add(l),l===0?"uv":`uv${l}`}function _(l,h,E,x,I,A){let g=x.fog,N=I.geometry,G=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?x.environment:null,H=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,B=n.get(l.envMap||G,H),W=M[l.type],q=r.precision;l.precision!==null&&(q=r.getMaxPrecision(l.precision),q!==l.precision&&(0,i.warn)("WebGLProgram.getParameters:",l.precision,"not supported, using",q,"instead."));let ee=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=ee!==void 0?ee.length:0,Se=0;N.morphAttributes.position!==void 0&&(Se=1),N.morphAttributes.normal!==void 0&&(Se=2),N.morphAttributes.color!==void 0&&(Se=3);let Ce,j,ge,Re;if(W){let he=on[W];Ce=he.vertexShader,j=he.fragmentShader}else{Ce=l.vertexShader,j=l.fragmentShader;let he=m.getVertexShaderStage(l),Be=m.getFragmentShaderStage(l);m.update(l,he,Be),ge=he.id,Re=Be.id}let De=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Ve=I.isInstancedMesh===!0,Nt=I.isBatchedMesh===!0,Ue=!!l.map,it=!!l.matcap,ot=!!B,ke=ot&&B.isPMREMTexture===!0,Ct=!!l.aoMap,ut=!!l.lightMap,Gt=!!l.bumpMap&&l.wireframe===!1,st=!!l.normalMap,Yt=!!l.displacementMap,Lt=!!l.emissiveMap,Bt=!!l.metalnessMap,Vt=!!l.roughnessMap,kt=l.anisotropy>0,V=l.clearcoat>0,zt=l.diffuseRoughness>0,lt=l.dispersion>0,ct=l.retroreflectivity>0,le=l.iridescence>0,Et=l.sheen>0,Le=l.transmission>0,Ne=kt&&!!l.anisotropyMap,R=V&&!!l.clearcoatMap,u=V&&!!l.clearcoatNormalMap,k=V&&!!l.clearcoatRoughnessMap,te=zt&&!!l.diffuseRoughnessMap,J=le&&!!l.iridescenceMap,ae=le&&!!l.iridescenceThicknessMap,ce=Et&&!!l.sheenColorMap,Z=Et&&!!l.sheenRoughnessMap,Q=!!l.specularMap,oe=!!l.specularColorMap,xe=!!l.specularIntensityMap,U=Le&&!!l.transmissionMap,$=Le&&!!l.thicknessMap,ne=!!l.gradientMap,re=!!l.alphaMap,ue=l.alphaTest>0,pe=!!l.alphaHash,Pe=!!l.extensions,ie=i.NoToneMapping;l.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ie=e.toneMapping);let Oe=ke?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,be={shaderID:W,shaderType:l.type,shaderName:l.name,vertexShader:Ce,fragmentShader:j,defines:l.defines,customVertexShaderID:ge,customFragmentShaderID:Re,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:q,batching:Nt,batchingColor:Nt&&I._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&I.instanceColor!==null,instancingMorph:Ve&&I.morphTexture!==null,outputColorSpace:De===null?e.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:Ue,matcap:it,envMap:ot,envMapMode:ot&&B.mapping,envMapPMREM:ke,envMapMaxLod:ke?Oe.length-1:null,envMapSize:ke?Oe[0].width:null,aoMap:Ct,lightMap:ut,bumpMap:Gt,normalMap:st,displacementMap:Yt,emissiveMap:Lt,normalMapObjectSpace:st&&l.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:st&&l.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:st&&l.normalMapType===i.TangentSpaceNormalMap&&ud(l.normalMap.format),metalnessMap:Bt,roughnessMap:Vt,anisotropy:kt,anisotropyMap:Ne,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:u,clearcoatRoughnessMap:k,diffuseRoughness:zt,diffuseRoughnessMap:te,dispersion:lt,retroreflection:ct,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:Et,sheenColorMap:ce,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:oe,specularIntensityMap:xe,transmission:Le,transmissionMap:U,thicknessMap:$,gradientMap:ne,opaque:l.transparent===!1&&l.blending===i.NormalBlending&&l.alphaToCoverage===!1,alphaMap:re,alphaTest:ue,alphaHash:pe,combine:l.combine,mapUv:Ue&&C(l.map.channel),aoMapUv:Ct&&C(l.aoMap.channel),lightMapUv:ut&&C(l.lightMap.channel),bumpMapUv:Gt&&C(l.bumpMap.channel),normalMapUv:st&&C(l.normalMap.channel),displacementMapUv:Yt&&C(l.displacementMap.channel),emissiveMapUv:Lt&&C(l.emissiveMap.channel),metalnessMapUv:Bt&&C(l.metalnessMap.channel),roughnessMapUv:Vt&&C(l.roughnessMap.channel),anisotropyMapUv:Ne&&C(l.anisotropyMap.channel),clearcoatMapUv:R&&C(l.clearcoatMap.channel),clearcoatNormalMapUv:u&&C(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&C(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&C(l.diffuseRoughnessMap.channel),iridescenceMapUv:J&&C(l.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&C(l.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&C(l.sheenColorMap.channel),sheenRoughnessMapUv:Z&&C(l.sheenRoughnessMap.channel),specularMapUv:Q&&C(l.specularMap.channel),specularColorMapUv:oe&&C(l.specularColorMap.channel),specularIntensityMapUv:xe&&C(l.specularIntensityMap.channel),transmissionMapUv:U&&C(l.transmissionMap.channel),thicknessMapUv:$&&C(l.thicknessMap.channel),alphaMapUv:re&&C(l.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(st||kt),vertexNormals:!!N.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ue||re),fog:!!g,useFog:l.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||N.attributes.normal===void 0&&st===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Se,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(he=>he.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ue&&l.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(l.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:Lt&&l.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(l.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===i.DoubleSide,flipSided:l.side===i.BackSide,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Pe&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&l.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return be.vertexUv1s=S.has(1),be.vertexUv2s=S.has(2),be.vertexUv3s=S.has(3),S.clear(),be}function b(l){let h=[];if(l.shaderID?h.push(l.shaderID):(h.push(l.customVertexShaderID),h.push(l.customFragmentShaderID)),l.defines!==void 0)for(let E in l.defines)h.push(E),h.push(l.defines[E]);return l.isRawShaderMaterial===!1&&(f(h,l),c(h,l)),h.push(l.customProgramCacheKey),h.join()}function f(l,h){l.push(h.precision),l.push(h.outputColorSpace),l.push(h.envMapMode),l.push(h.envMapPMREM),l.push(h.envMapMaxLod),l.push(h.envMapSize),l.push(h.mapUv),l.push(h.alphaMapUv),l.push(h.lightMapUv),l.push(h.aoMapUv),l.push(h.bumpMapUv),l.push(h.normalMapUv),l.push(h.displacementMapUv),l.push(h.emissiveMapUv),l.push(h.metalnessMapUv),l.push(h.roughnessMapUv),l.push(h.anisotropyMapUv),l.push(h.clearcoatMapUv),l.push(h.clearcoatNormalMapUv),l.push(h.clearcoatRoughnessMapUv),l.push(h.diffuseRoughnessMapUv),l.push(h.iridescenceMapUv),l.push(h.iridescenceThicknessMapUv),l.push(h.sheenColorMapUv),l.push(h.sheenRoughnessMapUv),l.push(h.specularMapUv),l.push(h.specularColorMapUv),l.push(h.specularIntensityMapUv),l.push(h.transmissionMapUv),l.push(h.thicknessMapUv),l.push(h.combine),l.push(h.fogExp2),l.push(h.sizeAttenuation),l.push(h.morphTargetsCount),l.push(h.numSunLights),l.push(h.numDirLights),l.push(h.numPointLights),l.push(h.numSpotLights),l.push(h.numSpotLightMaps),l.push(h.numHemiLights),l.push(h.numRectAreaLights),l.push(h.numSunLightShadows),l.push(h.numDirLightShadows),l.push(h.numPointLightShadows),l.push(h.numSpotLightShadows),l.push(h.numSpotLightShadowsWithMaps),l.push(h.numLightProbeGrids),l.push(h.shadowMapType),l.push(h.toneMapping),l.push(h.numClippingPlanes),l.push(h.numClipIntersection),l.push(h.depthPacking)}function c(l,h){s.disableAll(),h.instancing&&s.enable(0),h.instancingColor&&s.enable(1),h.instancingMorph&&s.enable(2),h.matcap&&s.enable(3),h.envMap&&s.enable(4),h.normalMapObjectSpace&&s.enable(5),h.normalMapTangentSpace&&s.enable(6),h.clearcoat&&s.enable(7),h.iridescence&&s.enable(8),h.alphaTest&&s.enable(9),h.vertexColors&&s.enable(10),h.vertexAlphas&&s.enable(11),h.vertexUv1s&&s.enable(12),h.vertexUv2s&&s.enable(13),h.vertexUv3s&&s.enable(14),h.vertexTangents&&s.enable(15),h.anisotropy&&s.enable(16),h.alphaHash&&s.enable(17),h.batching&&s.enable(18),h.dispersion&&s.enable(19),h.retroreflection&&s.enable(24),h.diffuseRoughness&&s.enable(25),h.batchingColor&&s.enable(20),h.gradientMap&&s.enable(21),h.packedNormalMap&&s.enable(22),h.vertexNormals&&s.enable(23),l.push(s.mask),s.disableAll(),h.fog&&s.enable(0),h.useFog&&s.enable(1),h.flatShading&&s.enable(2),h.logarithmicDepthBuffer&&s.enable(3),h.reversedDepthBuffer&&s.enable(4),h.skinning&&s.enable(5),h.morphTargets&&s.enable(6),h.morphNormals&&s.enable(7),h.morphColors&&s.enable(8),h.premultipliedAlpha&&s.enable(9),h.shadowMapEnabled&&s.enable(10),h.doubleSided&&s.enable(11),h.flipSided&&s.enable(12),h.useDepthPacking&&s.enable(13),h.dithering&&s.enable(14),h.transmission&&s.enable(15),h.sheen&&s.enable(16),h.opaque&&s.enable(17),h.pointsUvs&&s.enable(18),h.decodeVideoTexture&&s.enable(19),h.decodeVideoTextureEmissive&&s.enable(20),h.alphaToCoverage&&s.enable(21),h.numLightProbeGrids>0&&s.enable(22),h.hasPositionAttribute&&s.enable(23),l.push(s.mask)}function v(l){let h=M[l.type],E;if(h){let x=on[h];E=i.UniformsUtils.clone(x.uniforms)}else E=l.uniforms;return E}function F(l,h){let E=P.get(h);return E!==void 0?++E.usedTimes:(E=new fd(e,h,l,o),w.push(E),P.set(h,E)),E}function D(l){if(--l.usedTimes===0){let h=w.indexOf(l);w[h]=w[w.length-1],w.pop(),P.delete(l.cacheKey),l.destroy()}}function L(l){m.remove(l)}function T(){m.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:v,acquireProgram:F,releaseProgram:D,releaseShaderCache:L,programs:w,dispose:T}}function hd(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let m=e.get(s);return m===void 0&&(m={},e.set(s,m)),m}function r(s){e.delete(s)}function o(s,m,S){e.get(s)[m]=S}function a(){e=new WeakMap}return{has:n,get:t,remove:r,update:o,dispose:a}}function md(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ca(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function La(){let e=[],n=0,t=[],r=[],o=[];function a(){n=0,t.length=0,r.length=0,o.length=0}function s(M){let C=0;return M.isInstancedMesh&&(C+=2),M.isSkinnedMesh&&(C+=1),C}function m(M,C,_,b,f,c){let v=e[n];return v===void 0?(v={id:M.id,object:M,geometry:C,material:_,materialVariant:s(M),groupOrder:b,renderOrder:M.renderOrder,z:f,group:c},e[n]=v):(v.id=M.id,v.object=M,v.geometry=C,v.material=_,v.materialVariant=s(M),v.groupOrder=b,v.renderOrder=M.renderOrder,v.z=f,v.group=c),n++,v}function S(M,C,_,b,f,c,v){v.reversedDepth===!0&&(f=-f);let F=m(M,C,_,b,f,c);_.transmission>0?r.push(F):_.transparent===!0?o.push(F):t.push(F)}function w(M,C,_,b,f,c){let v=m(M,C,_,b,f,c);_.transmission>0?r.unshift(v):_.transparent===!0?o.unshift(v):t.unshift(v)}function P(M,C){t.length>1&&t.sort(M||md),r.length>1&&r.sort(C||Ca),o.length>1&&o.sort(C||Ca)}function y(){for(let M=n,C=e.length;M<C;M++){let _=e[M];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:S,unshift:w,finish:y,sort:P}}function _d(){let e=new WeakMap;function n(r,o){let a=e.get(r),s;return a===void 0?(s=new La,e.set(r,[s])):o>=a.length?(s=new La,a.push(s)):s=a[o],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function gd(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function vd(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Sd=0;function Ed(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function xd(e){let n=new gd,t=vd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new i.Vector3,a=new i.Matrix4,s=new i.Matrix4;function m(w){let P=0,y=0,M=0,C=0,_=0,b=0,f=0,c=0,v=0,F=0,D=0,L=0,T=0,l=0,h=0,E=0;w.sort(Ed);for(let I=0,A=w.length;I<A;I++){let g=w[I],N=g.color,G=g.intensity,H=g.distance,B=null;if(g.shadow&&g.shadow.map&&(g.shadow.map.texture.format===i.RGFormat?B=g.shadow.map.texture:B=g.shadow.map.depthTexture||g.shadow.map.texture),g.isAmbientLight)P+=N.r*G,y+=N.g*G,M+=N.b*G;else if(g.isSunLight){let W=n.get(g);if(W.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let q=g.shadow,ee=t.get(g);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[_]=ee,r.sunShadowMap[_]=B;let se=q.getViewportCount();for(let Se=0;Se<se;Se++)r.sunShadowMatrix[b+Se]=q.getMatrix(Se),r.sunShadowCascade[b+Se]=q._cascadeData[Se];b+=se,_++}r.sun[C]=W,C++}else if(g.isDirectionalLight){let W=n.get(g);if(W.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let q=g.shadow,ee=t.get(g);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,r.directionalShadow[f]=ee,r.directionalShadowMap[f]=B,r.directionalShadowMatrix[f]=g.shadow.matrix,L++}r.directional[f]=W,f++}else if(g.isSpotLight){let W=n.get(g);W.position.setFromMatrixPosition(g.matrixWorld),W.color.copy(N).multiplyScalar(G),W.distance=H,W.coneCos=Math.cos(g.angle),W.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),W.decay=g.decay,r.spot[v]=W;let q=g.shadow;if(g.map&&(r.spotLightMap[h]=g.map,h++,q.updateMatrices(g),g.castShadow&&E++),r.spotLightMatrix[v]=q.matrix,g.castShadow){let ee=t.get(g);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,r.spotShadow[v]=ee,r.spotShadowMap[v]=B,l++}v++}else if(g.isRectAreaLight){let W=n.get(g);W.color.copy(N).multiplyScalar(G),W.halfWidth.set(g.width*.5,0,0),W.halfHeight.set(0,g.height*.5,0),r.rectArea[F]=W,F++}else if(g.isPointLight){let W=n.get(g);if(W.color.copy(g.color).multiplyScalar(g.intensity),W.distance=g.distance,W.decay=g.decay,g.castShadow){let q=g.shadow,ee=t.get(g);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,r.pointShadow[c]=ee,r.pointShadowMap[c]=B,r.pointShadowMatrix[c]=g.shadow.matrix,T++}r.point[c]=W,c++}else if(g.isHemisphereLight){let W=n.get(g);W.skyColor.copy(g.color).multiplyScalar(G),W.groundColor.copy(g.groundColor).multiplyScalar(G),r.hemi[D]=W,D++}}F>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2)),r.ambient[0]=P,r.ambient[1]=y,r.ambient[2]=M;let x=r.hash;(x.sunLength!==C||x.directionalLength!==f||x.pointLength!==c||x.spotLength!==v||x.rectAreaLength!==F||x.hemiLength!==D||x.numSunShadows!==_||x.numDirectionalShadows!==L||x.numPointShadows!==T||x.numSpotShadows!==l||x.numSpotMaps!==h)&&(r.sun.length=C,r.directional.length=f,r.spot.length=v,r.rectArea.length=F,r.point.length=c,r.hemi.length=D,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=b,r.sunShadowCascade.length=b,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.directionalShadowMatrix.length=L,r.pointShadow.length=T,r.pointShadowMap.length=T,r.pointShadowMatrix.length=T,r.spotShadow.length=l,r.spotShadowMap.length=l,r.spotLightMatrix.length=l+h-E,r.spotLightMap.length=h,r.numSpotLightShadowsWithMaps=E,x.sunLength=C,x.directionalLength=f,x.pointLength=c,x.spotLength=v,x.rectAreaLength=F,x.hemiLength=D,x.numSunShadows=_,x.numDirectionalShadows=L,x.numPointShadows=T,x.numSpotShadows=l,x.numSpotMaps=h,r.version=Sd++)}function S(w,P){let y=0,M=0,C=0,_=0,b=0,f=0,c=P.matrixWorldInverse;for(let v=0,F=w.length;v<F;v++){let D=w[v];if(D.isSunLight){let L=r.sun[y];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(c),y++}else if(D.isDirectionalLight){let L=r.directional[M];L.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(c),M++}else if(D.isSpotLight){let L=r.spot[_];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(c),L.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(c),_++}else if(D.isRectAreaLight){let L=r.rectArea[b];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(c),s.identity(),a.copy(D.matrixWorld),a.premultiply(c),s.extractRotation(a),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),L.halfWidth.applyMatrix4(s),L.halfHeight.applyMatrix4(s),b++}else if(D.isPointLight){let L=r.point[C];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(c),C++}else if(D.isHemisphereLight){let L=r.hemi[f];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(c),f++}}}return{setup:m,setupView:S,state:r}}function Pa(e){let n=new xd(e),t=[],r=[],o=[];function a(y){P.camera=y,t.length=0,r.length=0,o.length=0}function s(y){y.isLightProbeGrid?o.push(y):t.push(y)}function m(y){r.push(y)}function S(){n.setup(t),o.sort((y,M)=>y.priority-M.priority||y.id-M.id)}function w(y){n.setupView(t,y)}let P={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:P,setupLights:S,setupLightsView:w,pushLight:s,pushShadow:m}}function Md(e){let n=new WeakMap;function t(o,a=0){let s=n.get(o),m;return s===void 0?(m=new Pa(e),n.set(o,[m])):a>=s.length?(m=new Pa(e),s.push(m)):m=s[a],m}function r(){n=new WeakMap}return{get:t,dispose:r}}var Td=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rd=`uniform sampler2D shadow_pass;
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
}`,Ad=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],bd=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],Da=new i.Matrix4,Qn=new i.Vector3,rr=new i.Vector3;function wd(e,n,t){let r=new i.Frustum,o=new i.Vector2,a=new i.Vector2,s=new i.Vector4,m=new i.MeshDepthMaterial,S=new i.MeshDistanceMaterial,w={},P=t.maxTextureSize,y={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},M=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:Td,fragmentShader:Rd}),C=M.clone();C.defines.HORIZONTAL_PASS=1;let _=new i.BufferGeometry;_.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new i.Mesh(_,M),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let c=this.type;this.render=function(T,l,h){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let E=e.getRenderTarget(),x=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),A=e.state;A.setBlending(i.NoBlending),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let g=c!==this.type;g&&l.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=T.length;N<G;N++){let H=T[N],B=H.shadow;if(B===void 0){(0,i.warn)("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);let W=B.getFrameExtents();o.multiply(W),a.copy(B.mapSize),(o.x>P||o.y>P)&&(o.x>P&&(a.x=Math.floor(P/W.x),o.x=a.x*W.x,B.mapSize.x=a.x),o.y>P&&(a.y=Math.floor(P/W.y),o.y=a.y*W.y,B.mapSize.y=a.y));let q=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||g===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===i.VSMShadowMap){if(H.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new i.WebGLRenderTarget(o.x,o.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new i.DepthTexture(o.x,o.y,i.FloatType),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=i.DepthFormat,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=i.NearestFilter,B.map.depthTexture.magFilter=i.NearestFilter}else H.isPointLight?(B.map=new Jn(o.x),B.map.depthTexture=new i.CubeDepthTexture(o.x,i.UnsignedIntType)):(B.map=new i.WebGLRenderTarget(o.x,o.y),B.map.depthTexture=new i.DepthTexture(o.x,o.y,i.UnsignedIntType)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(B.map.depthTexture.compareFunction=q?i.GreaterEqualCompare:i.LessEqualCompare,B.map.depthTexture.minFilter=i.LinearFilter,B.map.depthTexture.magFilter=i.LinearFilter):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=i.NearestFilter,B.map.depthTexture.magFilter=i.NearestFilter);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==o.x||B.map.height!==o.y)&&B.map.setSize(o.x,o.y);let ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,h);let se=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:h.layers;for(let Se=0;Se<ee;Se++){let Ce=B.getCamera(Se);if(H.isPointLight){let j=B.camera,ge=B.matrix,Re=H.distance||j.far;Re!==j.far&&(j.far=Re,j.updateProjectionMatrix()),Qn.setFromMatrixPosition(H.matrixWorld),j.position.copy(Qn),rr.copy(j.position),rr.add(Ad[Se]),j.up.copy(bd[Se]),j.lookAt(rr),j.updateMatrixWorld(),ge.makeTranslation(-Qn.x,-Qn.y,-Qn.z),Da.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Da,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,Se),e.clear();else{Se===0&&(e.setRenderTarget(B.map),e.clear());let j=B.getViewport(Se);s.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),A.viewport(s)}r=B.getFrustum(Se),D(l,h,Ce,H,se,this.type)}B.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&v(B,h),B.needsUpdate=!1}c=this.type,f.needsUpdate=!1,e.setRenderTarget(E,x,I)};function v(T,l){let h=n.update(b);M.defines.VSM_SAMPLES!==T.blurSamples&&(M.defines.VSM_SAMPLES=T.blurSamples,C.defines.VSM_SAMPLES=T.blurSamples,M.needsUpdate=!0,C.needsUpdate=!0),T.mapPass===null?T.mapPass=new i.WebGLRenderTarget(o.x,o.y,{format:i.RGFormat,type:i.HalfFloatType}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),M.uniforms.shadow_pass.value=T.map.depthTexture,M.uniforms.resolution.value.set(T.map.width,T.map.height),M.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(l,null,h,M,b,null),C.uniforms.shadow_pass.value=T.mapPass.texture,C.uniforms.resolution.value.set(T.map.width,T.map.height),C.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(l,null,h,C,b,null)}function F(T,l,h,E){let x=null,I=h.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)x=I;else if(x=h.isPointLight===!0?S:m,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){let A=x.uuid,g=l.uuid,N=w[A];N===void 0&&(N={},w[A]=N);let G=N[g];G===void 0&&(G=x.clone(),N[g]=G,l.addEventListener("dispose",L)),x=G}if(x.visible=l.visible,x.wireframe=l.wireframe,E===i.VSMShadowMap?x.side=l.shadowSide!==null?l.shadowSide:l.side:x.side=l.shadowSide!==null?l.shadowSide:y[l.side],x.alphaMap=l.alphaMap,x.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,x.map=l.map,x.clipShadows=l.clipShadows,x.clippingPlanes=l.clippingPlanes,x.clipIntersection=l.clipIntersection,x.displacementMap=l.displacementMap,x.displacementScale=l.displacementScale,x.displacementBias=l.displacementBias,x.wireframeLinewidth=l.wireframeLinewidth,x.linewidth=l.linewidth,h.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let A=e.properties.get(x);A.light=h}return x}function D(T,l,h,E,x,I){if(T.visible===!1)return;if(T.layers.test(x)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===i.VSMShadowMap)&&(!T.frustumCulled||T.intersectsFrustum(r))){T.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,T.matrixWorld);let N=n.update(T),G=T.material;if(Array.isArray(G)){let H=N.groups;for(let B=0,W=H.length;B<W;B++){let q=H[B],ee=G[q.materialIndex];if(ee&&ee.visible){let se=F(T,ee,E,I);T.onBeforeShadow(e,T,l,h,N,se,q),e.renderBufferDirect(h,null,N,se,T,q),T.onAfterShadow(e,T,l,h,N,se,q)}}}else if(G.visible){let H=F(T,G,E,I);T.onBeforeShadow(e,T,l,h,N,H,null),e.renderBufferDirect(h,null,N,H,T,null),T.onAfterShadow(e,T,l,h,N,H,null)}}let g=T.children;for(let N=0,G=g.length;N<G;N++)D(g[N],l,h,E,x,I)}function L(T){T.target.removeEventListener("dispose",L);for(let h in w){let E=w[h],x=T.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}function yd(e,n){function t(){let U=!1,$=new i.Vector4,ne=null,re=new i.Vector4(0,0,0,0);return{setMask:function(ue){ne!==ue&&!U&&(e.colorMask(ue,ue,ue,ue),ne=ue)},setLocked:function(ue){U=ue},setClear:function(ue,pe,Pe,ie,Oe){Oe===!0&&(ue*=ie,pe*=ie,Pe*=ie),$.set(ue,pe,Pe,ie),re.equals($)===!1&&(e.clearColor(ue,pe,Pe,ie),re.copy($))},reset:function(){U=!1,ne=null,re.set(-1,0,0,0)}}}function r(){let U=!1,$=!1,ne=null,re=null,ue=null;return{setReversed:function(pe){if($!==pe){let Pe=n.get("EXT_clip_control");pe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),$=pe;let ie=ue;ue=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(pe){pe?ve(e.DEPTH_TEST):Ve(e.DEPTH_TEST)},setMask:function(pe){ne!==pe&&!U&&(e.depthMask(pe),ne=pe)},setFunc:function(pe){if($&&(pe=i.ReversedDepthFuncs[pe]),re!==pe){switch(pe){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=pe}},setLocked:function(pe){U=pe},setClear:function(pe){ue!==pe&&(ue=pe,$&&(pe=1-pe),e.clearDepth(pe))},reset:function(){U=!1,ne=null,re=null,ue=null,$=!1}}}function o(){let U=!1,$=null,ne=null,re=null,ue=null,pe=null,Pe=null,ie=null,Oe=null;return{setTest:function(be){U||(be?ve(e.STENCIL_TEST):Ve(e.STENCIL_TEST))},setMask:function(be){$!==be&&!U&&(e.stencilMask(be),$=be)},setFunc:function(be,he,Be){(ne!==be||re!==he||ue!==Be)&&(e.stencilFunc(be,he,Be),ne=be,re=he,ue=Be)},setOp:function(be,he,Be){(pe!==be||Pe!==he||ie!==Be)&&(e.stencilOp(be,he,Be),pe=be,Pe=he,ie=Be)},setLocked:function(be){U=be},setClear:function(be){Oe!==be&&(e.clearStencil(be),Oe=be)},reset:function(){U=!1,$=null,ne=null,re=null,ue=null,pe=null,Pe=null,ie=null,Oe=null}}}let a=new t,s=new r,m=new o,S={},w=new WeakMap,P={},y={},M={},C=new WeakMap,_=[],b=null,f=!1,c=null,v=null,F=null,D=null,L=null,T=null,l=null,h=new i.Color(0,0,0),E=0,x=!1,I=null,A=null,g=null,N=null,G=null,H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=W>=2);let ee=null,se={},Se=e.getParameter(e.SCISSOR_BOX),Ce=e.getParameter(e.VIEWPORT),j=new i.Vector4().fromArray(Se),ge=new i.Vector4().fromArray(Ce);function Re(U,$,ne,re){let ue=new Uint8Array(4),pe=e.createTexture();e.bindTexture(U,pe),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Pe=0;Pe<ne;Pe++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D($,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D($+Pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return pe}let De={};De[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),De[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),De[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),m.setClear(0),ve(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),st(!1),Yt(i.CullFaceBack),ve(e.CULL_FACE),ut(i.NoBlending);function ve(U){P[U]!==!0&&(e.enable(U),P[U]=!0)}function Ve(U){P[U]!==!1&&(e.disable(U),P[U]=!1)}function Nt(U,$){return U===e.FRAMEBUFFER?M[e.DRAW_FRAMEBUFFER]===$&&M[e.READ_FRAMEBUFFER]===$?!1:(e.bindFramebuffer(e.FRAMEBUFFER,$),M[e.DRAW_FRAMEBUFFER]=$,M[e.READ_FRAMEBUFFER]=$,!0):M[U]===$?!1:(e.bindFramebuffer(U,$),M[U]=$,!0)}function Ue(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),M[U]||null}function it(U,$){let ne=_,re=!1;if(U){ne=C.get($),ne===void 0&&(ne=[],C.set($,ne));let ue=U.textures;if(ne.length!==ue.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,Pe=ue.length;pe<Pe;pe++)ne[pe]=e.COLOR_ATTACHMENT0+pe;ne.length=ue.length,re=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,re=!0);re&&e.drawBuffers(ne)}function ot(U){return b!==U?(e.useProgram(U),b=U,!0):!1}let ke={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};ke[i.MinEquation]=e.MIN,ke[i.MaxEquation]=e.MAX;let Ct={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(U,$,ne,re,ue,pe,Pe,ie,Oe,be){if(U===i.NoBlending){f===!0&&(Ve(e.BLEND),f=!1);return}if(f===!1&&(ve(e.BLEND),f=!0),U!==i.CustomBlending){if(U!==c||be!==x){if((v!==i.AddEquation||L!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),v=i.AddEquation,L=i.AddEquation),be)switch(U){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}else switch(U){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}F=null,D=null,T=null,l=null,h.set(0,0,0),E=0,c=U,x=be}return}ue=ue||$,pe=pe||ne,Pe=Pe||re,($!==v||ue!==L)&&(e.blendEquationSeparate(ke[$],ke[ue]),v=$,L=ue),(ne!==F||re!==D||pe!==T||Pe!==l)&&(e.blendFuncSeparate(Ct[ne],Ct[re],Ct[pe],Ct[Pe]),F=ne,D=re,T=pe,l=Pe),(ie.equals(h)===!1||Oe!==E)&&(e.blendColor(ie.r,ie.g,ie.b,Oe),h.copy(ie),E=Oe),c=U,x=!1}function Gt(U,$){U.side===i.DoubleSide?Ve(e.CULL_FACE):ve(e.CULL_FACE);let ne=U.side===i.BackSide;$&&(ne=!ne),st(ne),U.blending===i.NormalBlending&&U.transparent===!1?ut(i.NoBlending):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);let re=U.stencilWrite;m.setTest(re),re&&(m.setMask(U.stencilWriteMask),m.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),m.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){I!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),I=U)}function Yt(U){U!==i.CullFaceNone?(ve(e.CULL_FACE),U!==A&&(U===i.CullFaceBack?e.cullFace(e.BACK):U===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ve(e.CULL_FACE),A=U}function Lt(U){U!==g&&(B&&e.lineWidth(U),g=U)}function Bt(U,$,ne){U?(ve(e.POLYGON_OFFSET_FILL),(N!==$||G!==ne)&&(N=$,G=ne,s.getReversed()&&($=-$,ne=-ne),e.polygonOffset($,ne))):Ve(e.POLYGON_OFFSET_FILL)}function Vt(U){U?ve(e.SCISSOR_TEST):Ve(e.SCISSOR_TEST)}function kt(U){U===void 0&&(U=e.TEXTURE0+H-1),ee!==U&&(e.activeTexture(U),ee=U)}function V(U,$,ne){ne===void 0&&(ee===null?ne=e.TEXTURE0+H-1:ne=ee);let re=se[ne];re===void 0&&(re={type:void 0,texture:void 0},se[ne]=re),(re.type!==U||re.texture!==$)&&(ee!==ne&&(e.activeTexture(ne),ee=ne),e.bindTexture(U,$||De[U]),re.type=U,re.texture=$)}function zt(){let U=se[ee];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{e.compressedTexImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function ct(){try{e.compressedTexImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function le(){try{e.texSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Et(){try{e.texSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Le(){try{e.compressedTexSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function R(){try{e.texStorage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function u(){try{e.texStorage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function k(){try{e.texImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function te(){try{e.texImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function J(U){return y[U]!==void 0?y[U]:e.getParameter(U)}function ae(U,$){y[U]!==$&&(e.pixelStorei(U,$),y[U]=$)}function ce(U){j.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function Z(U){ge.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function Q(U,$){let ne=w.get($);ne===void 0&&(ne=new WeakMap,w.set($,ne));let re=ne.get(U);re===void 0&&(re=e.getUniformBlockIndex($,U.name),e.uniformBlockBinding($,re,re),ne.set(U,re))}function oe(U,$,ne){let ue=w.get($).get(U);S[ue]!==ne&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,ne),S[ue]=ne)}function xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),P={},y={},ee=null,se={},M={},S={},C=new WeakMap,_=[],b=null,f=!1,c=null,v=null,F=null,D=null,L=null,T=null,l=null,h=new i.Color(0,0,0),E=0,x=!1,I=null,A=null,g=null,N=null,G=null,j.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),m.reset()}return{buffers:{color:a,depth:s,stencil:m},enable:ve,disable:Ve,bindFramebuffer:Nt,getBoundFramebuffer:Ue,drawBuffers:it,useProgram:ot,setBlending:ut,setMaterial:Gt,setFlipSided:st,setCullFace:Yt,setLineWidth:Lt,setPolygonOffset:Bt,setScissorTest:Vt,activeTexture:kt,bindTexture:V,unbindTexture:zt,compressedTexImage2D:lt,compressedTexImage3D:ct,texImage2D:k,texImage3D:te,pixelStorei:ae,getParameter:J,updateUBOMapping:Q,uniformBlockBinding:oe,texStorage2D:R,texStorage3D:u,texSubImage2D:le,texSubImage3D:Et,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ne,scissor:ce,viewport:Z,reset:xe}}function Cd(e,n,t,r,o,a,s){let m=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,S=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),w=new i.Vector2,P=new WeakMap,y=new Set,M,C=new WeakMap,_=new Set,b=new FinalizationRegistry(R=>_.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,u){return f?new OffscreenCanvas(R,u):(0,i.createElementNS)("canvas")}function v(R,u,k){let te=1,J=Ne(R);if((J.width>k||J.height>k)&&(te=k/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(te*J.width),ce=Math.floor(te*J.height);M===void 0&&(M=c(ae,ce));let Z=u?c(ae,ce):M;return Z.width=ae,Z.height=ce,Z.getContext("2d").drawImage(R,0,0,ae,ce),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+ce+")."),Z}else return"data"in R&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function F(R){return R.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function D(R){e.generateMipmap(R)}function L(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(R,u,k,te,J,ae=!1){if(R!==null){if(e[R]!==void 0)return e[R];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce;te&&(ce=n.get("EXT_texture_norm16"),ce||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=u;if(u===e.RED&&(k===e.FLOAT&&(Z=e.R32F),k===e.HALF_FLOAT&&(Z=e.R16F),k===e.UNSIGNED_BYTE&&(Z=e.R8),k===e.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),k===e.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),u===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.R8UI),k===e.UNSIGNED_SHORT&&(Z=e.R16UI),k===e.UNSIGNED_INT&&(Z=e.R32UI),k===e.BYTE&&(Z=e.R8I),k===e.SHORT&&(Z=e.R16I),k===e.INT&&(Z=e.R32I)),u===e.RG&&(k===e.FLOAT&&(Z=e.RG32F),k===e.HALF_FLOAT&&(Z=e.RG16F),k===e.UNSIGNED_BYTE&&(Z=e.RG8),k===e.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),k===e.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),u===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.RG8UI),k===e.UNSIGNED_SHORT&&(Z=e.RG16UI),k===e.UNSIGNED_INT&&(Z=e.RG32UI),k===e.BYTE&&(Z=e.RG8I),k===e.SHORT&&(Z=e.RG16I),k===e.INT&&(Z=e.RG32I)),u===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),k===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),k===e.UNSIGNED_INT&&(Z=e.RGB32UI),k===e.BYTE&&(Z=e.RGB8I),k===e.SHORT&&(Z=e.RGB16I),k===e.INT&&(Z=e.RGB32I)),u===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),k===e.UNSIGNED_INT&&(Z=e.RGBA32UI),k===e.BYTE&&(Z=e.RGBA8I),k===e.SHORT&&(Z=e.RGBA16I),k===e.INT&&(Z=e.RGBA32I)),u===e.RGB&&(k===e.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),k===e.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),k===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),u===e.RGBA){let Q=ae?i.LinearTransfer:i.ColorManagement.getTransfer(J);k===e.FLOAT&&(Z=e.RGBA32F),k===e.HALF_FLOAT&&(Z=e.RGBA16F),k===e.UNSIGNED_BYTE&&(Z=Q===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),k===e.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),k===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Z}function l(R,u){let k;return R?u===null||u===i.UnsignedIntType||u===i.UnsignedInt248Type?k=e.DEPTH24_STENCIL8:u===i.FloatType?k=e.DEPTH32F_STENCIL8:u===i.UnsignedShortType&&(k=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===i.UnsignedIntType||u===i.UnsignedInt248Type?k=e.DEPTH_COMPONENT24:u===i.FloatType?k=e.DEPTH_COMPONENT32F:u===i.UnsignedShortType&&(k=e.DEPTH_COMPONENT16),k}function h(R,u){return F(R)===!0||R.isFramebufferTexture&&R.minFilter!==i.NearestFilter&&R.minFilter!==i.LinearFilter?Math.log2(Math.max(u.width,u.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?u.mipmaps.length:1}function E(R){let u=new WeakRef(R);r.get(R).__ref=u,_.add(u),b.register(R,u,u)}function x(R){let u=r.get(R).__ref;u!==void 0&&(_.delete(u),b.unregister(u))}function I(R){g(R.target)}function A(R){N(R.target)}function g(R){R.removeEventListener("dispose",I),x(R),H(R),R.isVideoTexture&&P.delete(R),R.isHTMLTexture&&y.delete(R)}function N(R){R.removeEventListener("dispose",A),x(R),W(R)}function G(){for(let R of _){let u=R.deref();u!==void 0&&(u.isRenderTarget===!0?N(u):g(u))}_.clear(),y.clear()}function H(R){let u=r.get(R);if(u.__webglInit===void 0)return;let k=R.source,te=C.get(k);if(te){let J=te[u.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(R),Object.keys(te).length===0&&C.delete(k)}r.remove(R)}function B(R){let u=r.get(R);e.deleteTexture(u.__webglTexture);let k=R.source,te=C.get(k);delete te[u.__cacheKey],s.memory.textures--}function W(R){let u=r.get(R);u.__depthDisposeCallback&&u.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&g(k),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(u.__webglFramebuffer[J]))for(let ae=0;ae<u.__webglFramebuffer[J].length;ae++)e.deleteFramebuffer(u.__webglFramebuffer[J][ae]);else e.deleteFramebuffer(u.__webglFramebuffer[J]);u.__webglDepthbuffer&&e.deleteRenderbuffer(u.__webglDepthbuffer[J])}else{if(Array.isArray(u.__webglFramebuffer))for(let J=0;J<u.__webglFramebuffer.length;J++)e.deleteFramebuffer(u.__webglFramebuffer[J]);else e.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&e.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&e.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let J=0;J<u.__webglColorRenderbuffer.length;J++)u.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(u.__webglColorRenderbuffer[J]);u.__webglDepthRenderbuffer&&e.deleteRenderbuffer(u.__webglDepthRenderbuffer)}let te=R.textures;for(let J=0,ae=te.length;J<ae;J++){let ce=r.get(te[J]);ce.__webglTexture&&(e.deleteTexture(ce.__webglTexture),s.memory.textures--),r.remove(te[J])}r.remove(R)}let q=0;function ee(){q=0}function se(){return q}function Se(R){q=R}function Ce(){let R=q;return R>=o.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+o.maxTextures),q+=1,R}function j(R){let u=[];return u.push(R.wrapS),u.push(R.wrapT),u.push(R.wrapR||0),u.push(R.magFilter),u.push(R.minFilter),u.push(R.anisotropy),u.push(R.internalFormat),u.push(R.format),u.push(R.type),u.push(R.generateMipmaps),u.push(R.mipmapsAutoUpdate),u.push(R.premultiplyAlpha),u.push(R.flipY),u.push(R.unpackAlignment),u.push(R.colorSpace),u.join()}function ge(R,u){let k=r.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let te=R.image;if(te===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(k,R,u);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+u)}function Re(R,u){let k=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ut(k,R,u);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+u)}function De(R,u){let k=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ut(k,R,u);return}t.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+u)}function ve(R,u){let k=r.get(R);if(R.version>0&&k.__version!==R.version){Gt(k,R,u);return}t.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+u)}let Ve={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},Nt={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},Ue={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function it(R,u){let k=u.magFilter,te=u.minFilter;if(u.type===i.FloatType&&u.format!==i.DepthFormat&&u.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((k!==i.NearestFilter||te!==i.NearestFilter&&te!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=i.NearestFilter,te=te!==i.NearestFilter&&te!==i.LinearFilter&&u.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(R,e.TEXTURE_WRAP_S,Ve[u.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Ve[u.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Ve[u.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Nt[k]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Nt[te]),u.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ue[u.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===i.NearestFilter||u.minFilter!==i.NearestMipmapLinearFilter&&u.minFilter!==i.LinearMipmapLinearFilter||u.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||r.get(u).__currentAnisotropy){let J=n.get("EXT_texture_filter_anisotropic");e.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,o.getMaxAnisotropy())),r.get(u).__currentAnisotropy=u.anisotropy}}}function ot(R,u){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,u.addEventListener("dispose",I),E(u));let te=u.source,J=C.get(te);J===void 0&&(J={},C.set(te,J));let ae=j(u);if(ae!==R.__cacheKey){J[ae]===void 0&&(J[ae]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,k=!0),J[ae].usedTimes++;let ce=J[R.__cacheKey];ce!==void 0&&(J[R.__cacheKey].usedTimes--,ce.usedTimes===0&&B(u)),R.__cacheKey=ae,R.__webglTexture=J[ae].texture}return k}function ke(R,u,k){return Math.floor(Math.floor(R/k)/u)}function Ct(R,u,k,te){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,u.width,u.height,k,te,u.data);else{ae.sort((xe,U)=>xe.start-U.start);let ce=0;for(let xe=1;xe<ae.length;xe++){let U=ae[ce],$=ae[xe],ne=U.start+U.count,re=ke($.start,u.width,4),ue=ke(U.start,u.width,4);$.start<=ne+1&&re===ue&&ke($.start+$.count-1,u.width,4)===re?U.count=Math.max(U.count,$.start+$.count-U.start):(++ce,ae[ce]=$)}ae.length=ce+1;let Z=t.getParameter(e.UNPACK_ROW_LENGTH),Q=t.getParameter(e.UNPACK_SKIP_PIXELS),oe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,u.width);for(let xe=0,U=ae.length;xe<U;xe++){let $=ae[xe],ne=Math.floor($.start/4),re=Math.ceil($.count/4),ue=ne%u.width,pe=Math.floor(ne/u.width),Pe=re,ie=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(e.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(e.TEXTURE_2D,0,ue,pe,Pe,ie,k,te,u.data)}R.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(e.UNPACK_SKIP_ROWS,oe)}}function ut(R,u,k){let te=e.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(te=e.TEXTURE_2D_ARRAY),u.isData3DTexture&&(te=e.TEXTURE_3D);let J=ot(R,u),ae=u.source;t.bindTexture(te,R.__webglTexture,e.TEXTURE0+k);let ce=r.get(ae);if(ae.version!==ce.__version||J===!0){if(t.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&u.image instanceof ImageBitmap)===!1){let ie=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),Oe=u.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(u.colorSpace),be=u.colorSpace===i.NoColorSpace||ie===Oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(e.UNPACK_ALIGNMENT,u.unpackAlignment);let Q=v(u.image,!1,o.maxTextureSize);Q=Le(u,Q);let oe=a.convert(u.format,u.colorSpace),xe=a.convert(u.type),U=T(u.internalFormat,oe,xe,u.normalized,u.colorSpace,u.isVideoTexture);it(te,u);let $,ne=u.mipmaps,re=u.isVideoTexture!==!0,ue=ce.__version===void 0||J===!0,pe=ae.dataReady,Pe=h(u,Q);if(u.isDepthTexture)U=l(u.format===i.DepthStencilFormat,u.type),ue&&(re?t.texStorage2D(e.TEXTURE_2D,1,U,Q.width,Q.height):t.texImage2D(e.TEXTURE_2D,0,U,Q.width,Q.height,0,oe,xe,null));else if(u.isDataTexture)if(ne.length>0){re&&ue&&t.texStorage2D(e.TEXTURE_2D,Pe,U,ne[0].width,ne[0].height);for(let ie=0,Oe=ne.length;ie<Oe;ie++)$=ne[ie],re?pe&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,$.width,$.height,oe,xe,$.data):t.texImage2D(e.TEXTURE_2D,ie,U,$.width,$.height,0,oe,xe,$.data);u.generateMipmaps=!1}else re?(ue&&t.texStorage2D(e.TEXTURE_2D,Pe,U,Q.width,Q.height),pe&&Ct(u,Q,oe,xe)):t.texImage2D(e.TEXTURE_2D,0,U,Q.width,Q.height,0,oe,xe,Q.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){re&&ue&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,U,ne[0].width,ne[0].height,Q.depth);for(let ie=0,Oe=ne.length;ie<Oe;ie++)if($=ne[ie],u.format!==i.RGBAFormat)if(oe!==null)if(re){if(pe)if(u.layerUpdates.size>0){let be=(0,i.getByteLength)($.width,$.height,u.format,u.type);for(let he of u.layerUpdates){let Be=$.data.subarray(he*be/$.data.BYTES_PER_ELEMENT,(he+1)*be/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,he,$.width,$.height,1,oe,Be)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Q.depth,oe,$.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,U,$.width,$.height,Q.depth,0,$.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?pe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Q.depth,oe,xe,$.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ie,U,$.width,$.height,Q.depth,0,oe,xe,$.data);u.layerUpdates.size>0&&u.clearLayerUpdates()}else{re&&ue&&t.texStorage2D(e.TEXTURE_2D,Pe,U,ne[0].width,ne[0].height);for(let ie=0,Oe=ne.length;ie<Oe;ie++)$=ne[ie],u.format!==i.RGBAFormat?oe!==null?re?pe&&t.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,$.width,$.height,oe,$.data):t.compressedTexImage2D(e.TEXTURE_2D,ie,U,$.width,$.height,0,$.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?pe&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,$.width,$.height,oe,xe,$.data):t.texImage2D(e.TEXTURE_2D,ie,U,$.width,$.height,0,oe,xe,$.data)}else if(u.isDataArrayTexture)if(re){if(ue&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,U,Q.width,Q.height,Q.depth),pe)if(u.layerUpdates.size>0){let ie=(0,i.getByteLength)(Q.width,Q.height,u.format,u.type);for(let Oe of u.layerUpdates){let be=Q.data.subarray(Oe*ie/Q.data.BYTES_PER_ELEMENT,(Oe+1)*ie/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Oe,Q.width,Q.height,1,oe,xe,be)}u.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,oe,xe,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,oe,xe,Q.data);else if(u.isData3DTexture)re?(ue&&t.texStorage3D(e.TEXTURE_3D,Pe,U,Q.width,Q.height,Q.depth),pe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,oe,xe,Q.data)):t.texImage3D(e.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,oe,xe,Q.data);else if(u.isFramebufferTexture){if(ue)if(re)t.texStorage2D(e.TEXTURE_2D,Pe,U,Q.width,Q.height);else{let ie=Q.width,Oe=Q.height;for(let be=0;be<Pe;be++)t.texImage2D(e.TEXTURE_2D,be,U,ie,Oe,0,oe,xe,null),ie>>=1,Oe>>=1}}else if(u.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ie=e.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ie){ie.appendChild(Q),y.add(u),ie.onpaint=Be=>{let mt=Be.changedElements;for(let Kt of y)mt.includes(Kt.image)&&(Kt.needsUpdate=!0)},ie.requestPaint();return}let Oe;try{Oe=ie.getElementImageDefaultSize(Q)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;ie.requestPaint();return}let be=Math.ceil(Oe.width),he=Math.ceil(Oe.height);if(be===0||he===0)return;(ue||R.__width!==be||R.__height!==he)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,be,he,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=be,R.__height=he),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:be,height:he}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&ue){let ie=Ne(ne[0]);t.texStorage2D(e.TEXTURE_2D,Pe,U,ie.width,ie.height)}for(let ie=0,Oe=ne.length;ie<Oe;ie++)$=ne[ie],re?pe&&t.texSubImage2D(e.TEXTURE_2D,ie,0,0,oe,xe,$):t.texImage2D(e.TEXTURE_2D,ie,U,oe,xe,$);u.generateMipmaps=!1}else if(re){if(ue){let ie=Ne(Q);t.texStorage2D(e.TEXTURE_2D,Pe,U,ie.width,ie.height)}pe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,xe,Q)}else t.texImage2D(e.TEXTURE_2D,0,U,oe,xe,Q);F(u)&&u.mipmapsAutoUpdate===!0&&D(te),ce.__version=ae.version,u.onUpdate&&u.onUpdate(u)}R.__version=u.version}function Gt(R,u,k){if(u.image.length!==6)return;let te=ot(R,u),J=u.source;t.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+k);let ae=r.get(J);if(J.version!==ae.__version||te===!0){t.activeTexture(e.TEXTURE0+k);let ce=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),Z=u.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(u.colorSpace),Q=u.colorSpace===i.NoColorSpace||ce===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,u.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let oe=u.isCompressedTexture||u.image[0].isCompressedTexture,xe=u.image[0]&&u.image[0].isDataTexture,U=[];for(let he=0;he<6;he++)!oe&&!xe?U[he]=v(u.image[he],!0,o.maxCubemapSize):U[he]=xe?u.image[he].image:u.image[he],U[he]=Le(u,U[he]);let $=U[0],ne=a.convert(u.format,u.colorSpace),re=a.convert(u.type),ue=T(u.internalFormat,ne,re,u.normalized,u.colorSpace),pe=u.isVideoTexture!==!0,Pe=ae.__version===void 0||te===!0,ie=J.dataReady,Oe=h(u,$);it(e.TEXTURE_CUBE_MAP,u);let be;if(u.isDepthTexture){if(ue=l(u.format===i.DepthStencilFormat,u.type),Pe)if(pe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let he=0;he<6;he++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ue,$.width,$.height,0,ne,re,null)}else if(oe){pe&&Pe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Oe,ue,$.width,$.height);for(let he=0;he<6;he++){be=U[he].mipmaps;for(let Be=0;Be<be.length;Be++){let mt=be[Be];u.format!==i.RGBAFormat?ne!==null?pe?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,mt.width,mt.height,ne,mt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,ue,mt.width,mt.height,0,mt.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,mt.width,mt.height,ne,re,mt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,ue,mt.width,mt.height,0,ne,re,mt.data)}}}else{if(be=u.mipmaps,pe&&Pe){be.length>0&&Oe++;let he=Ne(U[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Oe,ue,he.width,he.height)}for(let he=0;he<6;he++)if(xe){pe?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,U[he].width,U[he].height,ne,re,U[he].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ue,U[he].width,U[he].height,0,ne,re,U[he].data);for(let Be=0;Be<be.length;Be++){let Kt=be[Be].image[he].image;pe?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,Kt.width,Kt.height,ne,re,Kt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,ue,Kt.width,Kt.height,0,ne,re,Kt.data)}}else{pe?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ne,re,U[he]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ue,ne,re,U[he]);for(let Be=0;Be<be.length;Be++){let mt=be[Be];pe?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,ne,re,mt.image[he]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,ue,ne,re,mt.image[he])}}}F(u)&&u.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),ae.__version=J.version,u.onUpdate&&u.onUpdate(u)}R.__version=u.version}function st(R,u,k,te,J,ae){let ce=a.convert(k.format,k.colorSpace),Z=a.convert(k.type),Q=T(k.internalFormat,ce,Z,k.normalized,k.colorSpace),oe=r.get(u),xe=r.get(k);if(xe.__renderTarget=u,!oe.__hasExternalTextures){let U=Math.max(1,u.width>>ae),$=Math.max(1,u.height>>ae);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?t.texImage3D(J,ae,Q,U,$,u.depth,0,ce,Z,null):t.texImage2D(J,ae,Q,U,$,0,ce,Z,null)}t.bindFramebuffer(e.FRAMEBUFFER,R),le(u)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,J,xe.__webglTexture,0,ct(u)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,te,J,xe.__webglTexture,ae),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Yt(R,u,k){if(e.bindRenderbuffer(e.RENDERBUFFER,R),u.depthBuffer){let te=u.depthTexture,J=te&&te.isDepthTexture?te.type:null,ae=l(u.stencilBuffer,J),ce=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;le(u)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct(u),ae,u.width,u.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct(u),ae,u.width,u.height):e.renderbufferStorage(e.RENDERBUFFER,ae,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,R)}else{let te=u.textures;for(let J=0;J<te.length;J++){let ae=te[J],ce=a.convert(ae.format,ae.colorSpace),Z=a.convert(ae.type),Q=T(ae.internalFormat,ce,Z,ae.normalized,ae.colorSpace);le(u)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct(u),Q,u.width,u.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct(u),Q,u.width,u.height):e.renderbufferStorage(e.RENDERBUFFER,Q,u.width,u.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Lt(R,u,k){let te=u.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,R),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(u.depthTexture);J.__renderTarget=u;let ae=te?u.depthTexture.image[0]:u.depthTexture.image;(!J.__webglTexture||ae.width!==u.width||ae.height!==u.height)&&(ae.width=u.width,ae.height=u.height,u.depthTexture.needsUpdate=!0),te?ve(u.depthTexture,0):ge(u.depthTexture,0);let ce=J.__webglTexture,Z=ct(u),Q=te?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,oe=u.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(u.depthTexture.format===i.DepthFormat)le(u)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,Q,ce,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,oe,Q,ce,0);else if(u.depthTexture.format===i.DepthStencilFormat)le(u)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,Q,ce,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,oe,Q,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(R){let u=r.get(R),k=R.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),te){let J=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),u.__depthDisposeCallback=J}u.__boundDepthTexture=te}if(R.depthTexture&&!u.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Lt(u.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Lt(u.__webglFramebuffer[0],R,0):Lt(u.__webglFramebuffer,R,0);else if(k){u.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer[te]),u.__webglDepthbuffer[te]===void 0)u.__webglDepthbuffer[te]=e.createRenderbuffer(),Yt(u.__webglDepthbuffer[te],R,!1);else{let J=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=u.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=e.createRenderbuffer(),Yt(u.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=u.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,ae)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(R,u,k){let te=r.get(R);u!==void 0&&st(te.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&Bt(R)}function kt(R){let u=R.texture,k=r.get(R),te=r.get(u);R.addEventListener("dispose",A),E(R);let J=R.textures,ae=R.isWebGLCubeRenderTarget===!0,ce=J.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture()),te.__version=u.version,s.memory.textures++),ae){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(u.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let Q=0;Q<u.mipmaps.length;Q++)k.__webglFramebuffer[Z][Q]=e.createFramebuffer()}else k.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(u.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<u.mipmaps.length;Z++)k.__webglFramebuffer[Z]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ce)for(let Z=0,Q=J.length;Z<Q;Z++){let oe=r.get(J[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&le(R)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){let Q=J[Z];k.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let oe=a.convert(Q.format,Q.colorSpace),xe=a.convert(Q.type),U=T(Q.internalFormat,oe,xe,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=ct(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,$,U,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Yt(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ae){t.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),it(e.TEXTURE_CUBE_MAP,u);for(let Z=0;Z<6;Z++)if(u.mipmaps.length>0)for(let Q=0;Q<u.mipmaps.length;Q++)st(k.__webglFramebuffer[Z][Q],R,u,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else st(k.__webglFramebuffer[Z],R,u,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);F(u)?D(e.TEXTURE_CUBE_MAP):u.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Z=0,Q=J.length;Z<Q;Z++){let oe=J[Z],xe=r.get(oe),U=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(U,xe.__webglTexture),it(U,oe),st(k.__webglFramebuffer,R,oe,e.COLOR_ATTACHMENT0+Z,U,0),F(oe)&&D(U)}t.unbindTexture()}else{let Z=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),it(Z,u),u.mipmaps.length>0)for(let Q=0;Q<u.mipmaps.length;Q++)st(k.__webglFramebuffer[Q],R,u,e.COLOR_ATTACHMENT0,Z,Q);else st(k.__webglFramebuffer,R,u,e.COLOR_ATTACHMENT0,Z,0);F(u)?D(Z):u.mipmaps.length>0&&e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Bt(R)}function V(R){let u=R.textures;for(let k=0,te=u.length;k<te;k++){let J=u[k];if(F(J)&&J.mipmapsAutoUpdate===!0){let ae=L(R),ce=r.get(J).__webglTexture;t.bindTexture(ae,ce),D(ae),t.unbindTexture()}}}let zt=[];function lt(R){if(R.samples>0){if(le(R)===!1){let u=R.textures,k=R.width,te=R.height,J=e.COLOR_BUFFER_BIT,ae=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=r.get(R),Z=u.length>1;if(Z)for(let oe=0;oe<u.length;oe++)t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<u.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let xe=r.get(u[oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,k,te,0,0,k,te,J,e.NEAREST),S===!0&&(zt.length=0,zt.push(e.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(ae),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<u.length;oe++){t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let xe=r.get(u[oe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,xe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&S){let u=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[u])}}}function ct(R){return Math.min(o.maxSamples,R.samples)}function le(R){let u=r.get(R);return R.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function Et(R){let u=s.render.frame;P.get(R)!==u&&(P.set(R,u),R.update())}function Le(R,u){let k=R.colorSpace,te=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==i.LinearSRGBColorSpace&&k!==i.NoColorSpace&&(i.ColorManagement.getTransfer(k)===i.SRGBTransfer?(te!==i.RGBAFormat||J!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",k)),u}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(w.width=R.naturalWidth||R.width,w.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(w.width=R.displayWidth,w.height=R.displayHeight):(w.width=R.width,w.height=R.height),w}this.allocateTextureUnit=Ce,this.resetTextureUnits=ee,this.getTextureUnits=se,this.setTextureUnits=Se,this.setTexture2D=ge,this.setTexture2DArray=Re,this.setTexture3D=De,this.setTextureCube=ve,this.rebindTextures=Vt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=le,this.dispose=G}function Ld(e,n){function t(r,o=i.NoColorSpace){let a,s=i.ColorManagement.getTransfer(o);if(r===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(r===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(r===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(r===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===i.ByteType)return e.BYTE;if(r===i.ShortType)return e.SHORT;if(r===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(r===i.IntType)return e.INT;if(r===i.UnsignedIntType)return e.UNSIGNED_INT;if(r===i.FloatType)return e.FLOAT;if(r===i.HalfFloatType)return e.HALF_FLOAT;if(r===i.AlphaFormat)return e.ALPHA;if(r===i.RGBFormat)return e.RGB;if(r===i.RGBAFormat)return e.RGBA;if(r===i.DepthFormat)return e.DEPTH_COMPONENT;if(r===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(r===i.RedFormat)return e.RED;if(r===i.RedIntegerFormat)return e.RED_INTEGER;if(r===i.RGFormat)return e.RG;if(r===i.RGIntegerFormat)return e.RG_INTEGER;if(r===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(r===i.RGB_S3TC_DXT1_Format||r===i.RGBA_S3TC_DXT1_Format||r===i.RGBA_S3TC_DXT3_Format||r===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===i.RGB_S3TC_DXT1_Format)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===i.RGBA_S3TC_DXT1_Format)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===i.RGBA_S3TC_DXT3_Format)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===i.RGBA_S3TC_DXT5_Format)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===i.RGB_S3TC_DXT1_Format)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===i.RGBA_S3TC_DXT1_Format)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===i.RGBA_S3TC_DXT3_Format)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===i.RGBA_S3TC_DXT5_Format)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===i.RGB_PVRTC_4BPPV1_Format||r===i.RGB_PVRTC_2BPPV1_Format||r===i.RGBA_PVRTC_4BPPV1_Format||r===i.RGBA_PVRTC_2BPPV1_Format)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===i.RGB_PVRTC_4BPPV1_Format)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===i.RGB_PVRTC_2BPPV1_Format)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===i.RGBA_PVRTC_4BPPV1_Format)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===i.RGBA_PVRTC_2BPPV1_Format)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===i.RGB_ETC1_Format||r===i.RGB_ETC2_Format||r===i.RGBA_ETC2_EAC_Format||r===i.R11_EAC_Format||r===i.SIGNED_R11_EAC_Format||r===i.RG11_EAC_Format||r===i.SIGNED_RG11_EAC_Format)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(r===i.RGB_ETC1_Format||r===i.RGB_ETC2_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===i.R11_EAC_Format)return a.COMPRESSED_R11_EAC;if(r===i.SIGNED_R11_EAC_Format)return a.COMPRESSED_SIGNED_R11_EAC;if(r===i.RG11_EAC_Format)return a.COMPRESSED_RG11_EAC;if(r===i.SIGNED_RG11_EAC_Format)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===i.RGBA_ASTC_4x4_Format||r===i.RGBA_ASTC_5x4_Format||r===i.RGBA_ASTC_5x5_Format||r===i.RGBA_ASTC_6x5_Format||r===i.RGBA_ASTC_6x6_Format||r===i.RGBA_ASTC_8x5_Format||r===i.RGBA_ASTC_8x6_Format||r===i.RGBA_ASTC_8x8_Format||r===i.RGBA_ASTC_10x5_Format||r===i.RGBA_ASTC_10x6_Format||r===i.RGBA_ASTC_10x8_Format||r===i.RGBA_ASTC_10x10_Format||r===i.RGBA_ASTC_12x10_Format||r===i.RGBA_ASTC_12x12_Format)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(r===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===i.RGBA_BPTC_Format||r===i.RGB_BPTC_SIGNED_Format||r===i.RGB_BPTC_UNSIGNED_Format)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(r===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===i.RGB_BPTC_SIGNED_Format)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===i.RGB_BPTC_UNSIGNED_Format)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===i.RED_RGTC1_Format||r===i.SIGNED_RED_RGTC1_Format||r===i.RED_GREEN_RGTC2_Format||r===i.SIGNED_RED_GREEN_RGTC2_Format)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(r===i.RED_RGTC1_Format)return a.COMPRESSED_RED_RGTC1_EXT;if(r===i.SIGNED_RED_RGTC1_Format)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===i.RED_GREEN_RGTC2_Format)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===i.SIGNED_RED_GREEN_RGTC2_Format)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:t}}var Pd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dd=`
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

}`,ur=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let r=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,r=new i.ShaderMaterial({vertexShader:Pd,fragmentShader:Dd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pr=class extends i.EventDispatcher{constructor(n,t){super();let r=this,o=null,a=1,s=null,m="local-floor",S=1,w=null,P=null,y=null,M=null,C=null,_=null,b=typeof XRWebGLBinding<"u",f=new ur,c={},v=t.getContextAttributes(),F=null,D=null,L=[],T=[],l=new i.Vector2,h=null,E=null,x=new i.PerspectiveCamera;x.viewport=new i.Vector4;let I=new i.PerspectiveCamera;I.viewport=new i.Vector4;let A=[x,I],g=new i.ArrayCamera,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=L[j];return ge===void 0&&(ge=new i.WebXRController,L[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=L[j];return ge===void 0&&(ge=new i.WebXRController,L[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=L[j];return ge===void 0&&(ge=new i.WebXRController,L[j]=ge),ge.getHandSpace()};function H(j){let ge=T.indexOf(j.inputSource);if(ge===-1)return;let Re=L[ge];Re!==void 0&&(Re.update(j.inputSource,j.frame,w||s),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){o.removeEventListener("select",H),o.removeEventListener("selectstart",H),o.removeEventListener("selectend",H),o.removeEventListener("squeeze",H),o.removeEventListener("squeezestart",H),o.removeEventListener("squeezeend",H),o.removeEventListener("end",B),o.removeEventListener("inputsourceschange",W);for(let j=0;j<L.length;j++){let ge=T[j];ge!==null&&(T[j]=null,L[j].disconnect(ge))}N=null,G=null,f.reset();for(let j in c)delete c[j];if(n.setRenderTarget(F),C=null,M=null,y=null,o=null,D=null,Ce.stop(),r.isPresenting=!1,n.setPixelRatio(h),n.setSize(l.width,l.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,r.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){m=j,r.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return w||s},this.setReferenceSpace=function(j){w=j},this.getBaseLayer=function(){return M!==null?M:C},this.getBinding=function(){return y===null&&b&&(y=new XRWebGLBinding(o,t)),y},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(j){if(o=j,o!==null){if(F=n.getRenderTarget(),o.addEventListener("select",H),o.addEventListener("selectstart",H),o.addEventListener("selectend",H),o.addEventListener("squeeze",H),o.addEventListener("squeezestart",H),o.addEventListener("squeezeend",H),o.addEventListener("end",B),o.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(l),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,De=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?i.DepthStencilFormat:i.DepthFormat,De=v.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};y=this.getBinding(),M=y.createProjectionLayer(Ve),o.updateRenderState({layers:[M]}),n.setPixelRatio(1),n.setSize(M.textureWidth,M.textureHeight,!1),D=new i.WebGLRenderTarget(M.textureWidth,M.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(M.textureWidth,M.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};C=new XRWebGLLayer(o,t,Re),o.updateRenderState({baseLayer:C}),n.setPixelRatio(1),n.setSize(C.framebufferWidth,C.framebufferHeight,!1),D=new i.WebGLRenderTarget(C.framebufferWidth,C.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:C.ignoreDepthValues===!1,resolveStencilBuffer:C.ignoreDepthValues===!1,storeMultisampledDepthBuffer:C.ignoreDepthValues===!1,storeMultisampledStencilBuffer:C.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(S),w=null,s=await o.requestReferenceSpace(m),Ce.setContext(o),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(j){for(let ge=0;ge<j.removed.length;ge++){let Re=j.removed[ge],De=T.indexOf(Re);De>=0&&(T[De]=null,L[De].disconnect(Re))}for(let ge=0;ge<j.added.length;ge++){let Re=j.added[ge],De=T.indexOf(Re);if(De===-1){for(let Ve=0;Ve<L.length;Ve++)if(Ve>=T.length){T.push(Re),De=Ve;break}else if(T[Ve]===null){T[Ve]=Re,De=Ve;break}if(De===-1)break}let ve=L[De];ve&&ve.connect(Re)}}function q(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(o===null)return;let ge=j.near,Re=j.far;f.texture!==null&&(f.depthNear>0&&(ge=f.depthNear),f.depthFar>0&&(Re=f.depthFar)),g.near=I.near=x.near=ge,g.far=I.far=x.far=Re,(N!==g.near||G!==g.far)&&(o.updateRenderState({depthNear:g.near,depthFar:g.far}),N=g.near,G=g.far),g.layers.mask=j.layers.mask|6,x.layers.mask=g.layers.mask&-5,I.layers.mask=g.layers.mask&-3;let De=j.parent,ve=g.cameras;q(g,De);for(let Ve=0;Ve<ve.length;Ve++)q(ve[Ve],De);g.projectionMatrix.copy(x.projectionMatrix),g.projectionMatrixInverse.copy(x.projectionMatrixInverse),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),ee(j,g,De)};function ee(j,ge,Re){Re===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=i.RAD2DEG*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(M===null&&C===null))return S},this.setFoveation=function(j){S=j,M!==null&&(M.fixedFoveation=j),C!==null&&C.fixedFoveation!==void 0&&(C.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(g)},this.getCameraTexture=function(j){return c[j]};let se=null;function Se(j,ge){if(P=ge.getViewerPose(w||s),_=ge,P!==null){let Re=P.views;C!==null&&(n.setRenderTargetFramebuffer(D,C.framebuffer),n.setRenderTarget(D));let De=!1;Re.length!==g.cameras.length&&(g.cameras.length=0,De=!0);for(let Ue=0;Ue<Re.length;Ue++){let it=Re[Ue],ot=null;if(C!==null)ot=C.getViewport(it);else{let Ct=y.getViewSubImage(M,it);ot=Ct.viewport,Ue===0&&(n.setRenderTargetTextures(D,Ct.colorTexture,Ct.depthStencilTexture),n.setRenderTarget(D))}let ke=A[Ue];ke===void 0&&(ke=new i.PerspectiveCamera,ke.layers.enable(Ue),ke.viewport=new i.Vector4,A[Ue]=ke),ke.matrix.fromArray(it.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(it.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ot.x,ot.y,ot.width,ot.height),Ue===0&&(g.matrix.copy(ke.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),De===!0&&g.cameras.push(ke)}let ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){y=r.getBinding();let Ue=y.getDepthInformation(Re[0]);Ue&&Ue.isValid&&Ue.texture&&f.init(Ue,o.renderState)}if(ve&&ve.includes("camera-access")&&b){n.state.unbindTexture(),y=r.getBinding();for(let Ue=0;Ue<Re.length;Ue++){let it=Re[Ue].camera;if(it){let ot=c[it];ot||(ot=new i.ExternalTexture,c[it]=ot);let ke=y.getCameraImage(it);ot.sourceTexture=ke}}}}for(let Re=0;Re<L.length;Re++){let De=T[Re],ve=L[Re];De!==null&&ve!==void 0&&ve.update(De,ge,w||s)}se&&se(j,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),_=null}let Ce=new Ia;Ce.setAnimationLoop(Se),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}},Id=new i.Matrix4,za=new i.Matrix3;za.set(-1,0,0,0,1,0,0,0,1);function Ud(e,n){function t(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function r(f,c){c.color.getRGB(f.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function o(f,c,v,F,D){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?a(f,c):c.isMeshLambertMaterial?(a(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(a(f,c),y(f,c)):c.isMeshPhongMaterial?(a(f,c),P(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(a(f,c),M(f,c),c.isMeshPhysicalMaterial&&C(f,c,D)):c.isMeshMatcapMaterial?(a(f,c),_(f,c)):c.isMeshDepthMaterial?a(f,c):c.isMeshDistanceMaterial?(a(f,c),b(f,c)):c.isMeshNormalMaterial?a(f,c):c.isLineBasicMaterial?(s(f,c),c.isLineDashedMaterial&&m(f,c)):c.isPointsMaterial?S(f,c,v,F):c.isSpriteMaterial?w(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function a(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,t(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===i.BackSide&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,t(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===i.BackSide&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,t(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,t(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);let v=n.get(c),F=v.envMap,D=v.envMapRotation;F&&(f.envMap.value=F,f.envMapRotation.value.setFromMatrix4(Id.makeRotationFromEuler(D)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(za),f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,f.aoMapTransform))}function s(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform))}function m(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function S(f,c,v,F){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*v,f.scale.value=F*.5,c.map&&(f.map.value=c.map,t(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function w(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function P(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function y(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function M(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function C(f,c,v){f.ior.value=c.ior,c.diffuseRoughness>0&&(f.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===i.BackSide&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.retroreflectivity>0&&(f.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,c){c.matcap&&(f.matcap.value=c.matcap)}function b(f,c){let v=n.get(c).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Nd(e,n,t,r){let o={},a={};function s(v,F){let D=F.program;r.uniformBlockBinding(v,D,o[v.id])}function m(v,F){let D=o[v.id];D===void 0&&(_(v),D=S(v),o[v.id]=D,v.addEventListener("dispose",f));let L=F.program;r.updateUBOMapping(v,L);let T=n.render.frame;a[v.id]!==T&&(w(v),a[v.id]=T)}function S(v){let F=e.createBuffer(),D=v.__size,L=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,F),e.bufferData(e.UNIFORM_BUFFER,D,L),e.bindBuffer(e.UNIFORM_BUFFER,null),F}function w(v){let F=o[v.id],D=v.uniforms,L=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,F);for(let T=0,l=D.length;T<l;T++){let h=D[T];if(Array.isArray(h))for(let E=0,x=h.length;E<x;E++)P(h[E],T,E,L);else P(h,T,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function P(v,F,D,L){if(M(v,F,D,L)===!0){let T=v.__offset,l=v.value;if(Array.isArray(l)){let h=0;for(let E=0;E<l.length;E++){let x=l[E],I=b(x,!0);y(x,v.__data,h),h+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else y(l,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,v.__data)}}function y(v,F,D){typeof v=="number"||typeof v=="boolean"?F[D]=v:v.isMatrix3?(F[D]=v.elements[0],F[D+1]=v.elements[1],F[D+2]=v.elements[2],F[D+3]=0,F[D+4]=v.elements[3],F[D+5]=v.elements[4],F[D+6]=v.elements[5],F[D+7]=0,F[D+8]=v.elements[6],F[D+9]=v.elements[7],F[D+10]=v.elements[8],F[D+11]=0):ArrayBuffer.isView(v)?F.set(v.subarray(0,F.length-D),D):v.toArray(F,D)}function M(v,F,D,L){let T=v.value,l=F+"_"+D;if(Array.isArray(T)){L[l]===void 0&&(L[l]=[]);let h=L[l],E=!1;for(let x=0;x<T.length;x++)C(T[x],h,x)===!0&&(E=!0);return E}return C(T,L,l)}function C(v,F,D){if(F[D]===void 0)return typeof v=="number"||typeof v=="boolean"?F[D]=v:ArrayBuffer.isView(v)?F[D]=v.slice():F[D]=v.clone(),!0;{let L=F[D];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return F[D]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function _(v){let F=v.uniforms,D=0,L=16;for(let l=0,h=F.length;l<h;l++){let E=Array.isArray(F[l])?F[l]:[F[l]];for(let x=0,I=E.length;x<I;x++){let A=E[x],g=Array.isArray(A.value)?A.value:[A.value],N=Array.isArray(F[l])||Array.isArray(A.value),G=D;for(let B=0,W=g.length;B<W;B++){let q=g[B],ee=b(q,N),se=D%L,Se=se%ee.boundary,Ce=se+Se;D+=Se,Ce!==0&&L-Ce<ee.storage&&(D+=L-Ce),B===0&&(G=D),D+=ee.storage}let H=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new H((D-G)/Float32Array.BYTES_PER_ELEMENT),A.__offset=G}}let T=D%L;return T>0&&(D+=L-T),v.__size=D,v.__cache={},this}function b(v,F){let D={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(D.boundary=4,D.storage=4):v.isVector2?(D.boundary=8,D.storage=8):v.isVector3||v.isColor?(D.boundary=16,D.storage=12):v.isVector4?(D.boundary=16,D.storage=16):v.isMatrix3?(D.boundary=16,D.storage=48):v.isMatrix4?(D.boundary=16,D.storage=64):v.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(D.boundary=16,D.storage=v.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",v),F===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function f(v){let F=v.target;F.removeEventListener("dispose",f),e.deleteBuffer(o[F.id]),delete o[F.id],delete a[F.id]}function c(){for(let v in o)e.deleteBuffer(o[v]);o={},a={}}return{bind:s,update:m,dispose:c}}var Fd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),an=null;function Od(){return an===null&&(an=new i.DataTexture(Fd,16,16,i.RGFormat,i.HalfFloatType),an.name="DFG_LUT",an.minFilter=i.LinearFilter,an.magFilter=i.LinearFilter,an.wrapS=i.ClampToEdgeWrapping,an.wrapT=i.ClampToEdgeWrapping,an.generateMipmaps=!1,an.needsUpdate=!0),an}var Ri=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:r=null,depth:o=!0,stencil:a=!1,alpha:s=!1,antialias:m=!1,premultipliedAlpha:S=!0,preserveDrawingBuffer:w=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:M=!1,outputBufferType:C=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=s;let b=C,f=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),c=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),v=new Uint32Array(4),F=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,T=null,l=[],h=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,I=!1,A=null,g=null,N=null,G=null;this._outputColorSpace=i.SRGBColorSpace;let H=0,B=0,W=null,q=-1,ee=null,se=new i.Vector4,Se=new i.Vector4,Ce=null,j=new i.Color(0),ge=0,Re=t.width,De=t.height,ve=1,Ve=null,Nt=null,Ue=new i.Vector4(0,0,Re,De),it=new i.Vector4(0,0,Re,De),ot=!1,ke=new i.Frustum,Ct=new i.FrustumArray,ut=!1,Gt=!1,st=new i.Matrix4,Yt=new i.Vector3,Lt=new i.Vector4,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function kt(){return W===null?ve:1}let V=r;function zt(p,O){return t.getContext(p,O)}let lt,ct,le,Et,Le,Ne,R,u,k,te,J,ae,ce,Z,Q,oe,xe,U,$,ne,re,ue,pe;try{let p={alpha:!0,depth:o,stencil:a,antialias:m,premultipliedAlpha:S,preserveDrawingBuffer:w,powerPreference:P,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",he,!1),V===null){let O="webgl2";if(V=zt(O,p),V===null)throw zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(p){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),(0,i.error)("WebGLRenderer: "+p.message),p}function Pe(){lt=new Yc(V),lt.init(),re=new Ld(V,lt),ct=new Fc(V,lt,n,re),le=new yd(V,lt),ct.reversedDepthBuffer&&M&&le.buffers.depth.setReversed(!0),g=V.createFramebuffer(),N=V.createFramebuffer(),G=V.createFramebuffer(),Et=new Zc(V),Le=new hd,Ne=new Cd(V,lt,le,Le,ct,re,Et),R=new qc(x),u=new $o(V),ue=new Uc(V,u),k=new Kc(V,u,Et,ue),te=new jc(V,k,u,ue,Et),U=new Qc(V,ct,Ne),Q=new Oc(Le),J=new pd(x,R,lt,ct,ue,Q),ae=new Ud(x,Le),ce=new _d,Z=new Md(lt),xe=new Ic(x,R,le,te,_,S),oe=new wd(x,te,ct),pe=new Nd(V,Et,ct,le),$=new Nc(V,lt,Et),ne=new $c(V,lt,Et),Et.programs=J.programs,x.capabilities=ct,x.extensions=lt,x.properties=Le,x.renderLists=ce,x.shadowMap=oe,x.state=le,x.info=Et}b!==i.UnsignedByteType&&(E=new ef(b,t.width,t.height,m,o,a));let ie=new pr(x,V);this.xr=ie,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let p=lt.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=lt.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(p){p===void 0||p===ve||(ve=p,this.setSize(Re,De,!1))},this.getSize=function(p){return p.set(Re,De)},this.setSize=function(p,O,K=!0){if(ie.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=p,De=O,t.width=Math.floor(p*ve),t.height=Math.floor(O*ve),K===!0&&(t.style.width=p+"px",t.style.height=O+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,p,O)},this.getDrawingBufferSize=function(p){return p.set(Re*ve,De*ve).floor()},this.setDrawingBufferSize=function(p,O,K){Re=p,De=O,ve=K,t.width=Math.floor(p*K),t.height=Math.floor(O*K),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,p,O)},this.setEffects=function(p){if(b===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let O=0;O<p.length;O++)if(p[O].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(se)},this.getViewport=function(p){return p.copy(Ue)},this.setViewport=function(p,O,K,z){p.isVector4?Ue.set(p.x,p.y,p.z,p.w):Ue.set(p,O,K,z),le.viewport(se.copy(Ue).multiplyScalar(kt()).round())},this.getScissor=function(p){return p.copy(it)},this.setScissor=function(p,O,K,z){p.isVector4?it.set(p.x,p.y,p.z,p.w):it.set(p,O,K,z),le.scissor(Se.copy(it).multiplyScalar(kt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(p){le.setScissorTest(ot=p)},this.setOpaqueSort=function(p){Ve=p},this.setTransparentSort=function(p){Nt=p},this.getClearColor=function(p){return p.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(p=!0,O=!0,K=!0){let z=0;if(p){let X=!1;if(W!==null){let fe=W.texture.format;X=f.has(fe)}if(X){let fe=W.texture.type,Me=c.has(fe),de=xe.getClearColor(),_e=xe.getClearAlpha(),ye=de.r,Ie=de.g,ze=de.b;Me?(v[0]=ye,v[1]=Ie,v[2]=ze,v[3]=_e,V.clearBufferuiv(V.COLOR,0,v)):(F[0]=ye,F[1]=Ie,F[2]=ze,F[3]=_e,V.clearBufferiv(V.COLOR,0,F))}else z|=V.COLOR_BUFFER_BIT}O&&(z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&V.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),A=p},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),E!==null&&E.dispose(),xe.dispose(),ce.dispose(),Z.dispose(),Ne.dispose(),Le.dispose(),R.dispose(),te.dispose(),k.dispose(),ue.dispose(),pe.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Jr),ie.removeEventListener("sessionend",ea),Ln.stop()};function Oe(p){p.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),I=!0}function be(){(0,i.log)("WebGLRenderer: Context Restored."),I=!1;let p=Et.autoReset,O=oe.enabled,K=oe.autoUpdate,z=oe.needsUpdate,X=oe.type;Pe(),Et.autoReset=p,oe.enabled=O,oe.autoUpdate=K,oe.needsUpdate=z,oe.type=X}function he(p){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Be(p){let O=p.target;O.removeEventListener("dispose",Be),mt(O)}function mt(p){Kt(p),Le.remove(p)}function Kt(p){let O=Le.get(p).programs;O!==void 0&&(O.forEach(function(K){J.releaseProgram(K)}),(p.isShaderMaterial||p.isNodeMaterial)&&J.releaseShaderCache(p))}this.renderBufferDirect=function(p,O,K,z,X,fe){O===null&&(O=Bt);let Me=X.isMesh&&X.matrixWorld.determinantAffine()<0,de=Ho(p,O,K,z,X);le.setMaterial(z,Me);let _e=K.index,ye=1;if(z.wireframe===!0){if(_e=k.getWireframeAttribute(K),_e===void 0)return;ye=2}let Ie=K.drawRange,ze=K.attributes.position,Ae=Ie.start*ye,Ge=(Ie.start+Ie.count)*ye;fe!==null&&(Ae=Math.max(Ae,fe.start*ye),Ge=Math.min(Ge,(fe.start+fe.count)*ye)),_e!==null?(Ae=Math.max(Ae,0),Ge=Math.min(Ge,_e.count)):ze!=null&&(Ae=Math.max(Ae,0),Ge=Math.min(Ge,ze.count));let pt=Ge-Ae;if(pt<0||pt===1/0)return;ue.setup(X,z,de,K,_e);let tt,Je=$;if(_e!==null&&(tt=u.get(_e),Je=ne,Je.setIndex(tt)),X.isMesh)z.wireframe===!0?(le.setLineWidth(z.wireframeLinewidth*kt()),Je.setMode(V.LINES)):Je.setMode(V.TRIANGLES);else if(X.isLine){let Pt=z.linewidth;Pt===void 0&&(Pt=1),le.setLineWidth(Pt*kt()),X.isLineSegments?Je.setMode(V.LINES):X.isLineLoop?Je.setMode(V.LINE_LOOP):Je.setMode(V.LINE_STRIP)}else X.isPoints?Je.setMode(V.POINTS):X.isSprite&&Je.setMode(V.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Je.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Pt=X._multiDrawStarts,Te=X._multiDrawCounts,Ut=X._multiDrawCount,Ke=_e?u.get(_e).bytesPerElement:1,Pn=Le.get(z).currentProgram.getUniforms();for(let Dt=0;Dt<Ut;Dt++)Pn.setValue(V,"_gl_DrawID",Dt),Je.render(Pt[Dt]/Ke,Te[Dt])}else if(X.isInstancedMesh)Je.renderInstances(Ae,pt,X.count);else if(K.isInstancedBufferGeometry){let Pt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Te=Math.min(K.instanceCount,Pt);Je.renderInstances(Ae,pt,Te)}else Je.render(Ae,pt)};function jr(p,O,K,z){A!==null&&p.isNodeMaterial&&A.setObject(z,p),ut===!0&&Q.setState(p,K,!1),p.transparent===!0&&p.side===i.DoubleSide&&p.forceSinglePass===!1?(p.side=i.BackSide,p.needsUpdate=!0,Zn(p,O,z),p.side=i.FrontSide,p.needsUpdate=!0,Zn(p,O,z),p.side=i.DoubleSide):Zn(p,O,z)}this.compile=function(p,O,K=null){K===null&&(K=p),A!==null&&A.renderStart(p,O,K),T=Z.get(K),T.init(O),h.push(T),K.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),p!==K&&p.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),A!==null&&A.updateLights(T.state.lightsArray),Gt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Gt),ut===!0&&Q.setGlobalState(this.clippingPlanes,O),A!==null&&oe.render(T.state.shadowsArray,K,O);let z=new Set;return p.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let fe=X.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let de=fe[Me];jr(de,K,O,X),z.add(de)}else jr(fe,K,O,X),z.add(fe)}),T=h.pop(),A!==null&&A.renderEnd(),z},this.compileAsync=function(p,O,K=null){let z=this.compile(p,O,K);return new Promise(X=>{function fe(){if(z.forEach(function(Me){let _e=Le.get(Me).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Me)}),z.size===0){X(p);return}setTimeout(fe,10)}lt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let er=null;function Oo(p){er&&er(p)}function Jr(){Ln.stop()}function ea(){Ln.start()}let Ln=new Ia;Ln.setAnimationLoop(Oo),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(p){er=p,ie.setAnimationLoop(p),p===null?Ln.stop():Ln.start()},ie.addEventListener("sessionstart",Jr),ie.addEventListener("sessionend",ea),this.render=function(p,O){if(O!==void 0&&O.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;A!==null&&A.renderStart(p,O);let K=ie.enabled===!0&&ie.isPresenting===!0,z=E!==null&&(W===null||K)&&E.begin(x,W);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),p.isScene===!0&&p.onBeforeRender(x,p,O,W),T=Z.get(p,h.length),T.init(O),T.state.textureUnits=Ne.getTextureUnits(),h.push(T),st.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ct.setFromArrayCamera(O):ke.setFromProjectionMatrix(st,i.WebGLCoordinateSystem,O.reversedDepth),Gt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Gt),L=ce.get(p,l.length),L.init(),l.push(L),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&tr(Me,O,-1/0,x.sortObjects)}tr(p,O,0,x.sortObjects),L.finish(),A!==null&&A.updateLights(T.state.lightsArray),x.sortObjects===!0&&L.sort(Ve,Nt),Vt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Vt&&xe.addToRenderList(L,p),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let X=T.state.shadowsArray;if(oe.render(X,p,O),ut===!0&&Q.endShadows(),(z&&E.hasRenderPass())===!1){let Me=L.opaque,de=L.transmissive;if(T.setupLights(),O.isArrayCamera){let _e=O.cameras;if(de.length>0)for(let ye=0,Ie=_e.length;ye<Ie;ye++){let ze=_e[ye];na(Me,de,p,ze)}Vt&&xe.render(p);for(let ye=0,Ie=_e.length;ye<Ie;ye++){let ze=_e[ye];ta(L,p,ze,ze.viewport)}}else de.length>0&&na(Me,de,p,O),Vt&&xe.render(p),ta(L,p,O)}W!==null&&B===0&&(Ne.updateMultisampleRenderTarget(W),Ne.updateRenderTargetMipmap(W)),z&&E.end(x),p.isScene===!0&&p.onAfterRender(x,p,O),ue.resetDefaultState(),q=-1,ee=null,h.pop(),h.length>0?(T=h[h.length-1],Ne.setTextureUnits(T.state.textureUnits),ut===!0&&Q.setGlobalState(x.clippingPlanes,T.state.camera)):T=null,l.pop(),l.length>0?L=l[l.length-1]:L=null,A!==null&&A.renderEnd()};function tr(p,O,K,z){if(p.visible===!1)return;if(p.layers.test(O.layers)){if(p.isGroup)K=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(O);else if(p.isLight)T.pushLight(p),p.castShadow&&T.pushShadow(p);else if(p.isSprite){let Me=O.isArrayCamera?Ct:ke;if(!p.frustumCulled||p.intersectsFrustum(Me)){z&&Lt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(st);let de=te.update(p),_e=p.material;_e.visible&&L.push(p,de,_e,K,Lt.z,null,O)}}else if(p.isMesh||p.isLine||p.isPoints){let Me=O.isArrayCamera?Ct:ke;if(!p.frustumCulled||p.intersectsFrustum(Me)){let de=te.update(p),_e=p.material;if(z&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),Lt.copy(p.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Lt.copy(de.boundingSphere.center)),Lt.applyMatrix4(p.matrixWorld).applyMatrix4(st)),Array.isArray(_e)){let ye=de.groups;for(let Ie=0,ze=ye.length;Ie<ze;Ie++){let Ae=ye[Ie],Ge=_e[Ae.materialIndex];Ge&&Ge.visible&&L.push(p,de,Ge,K,Lt.z,Ae,O)}}else _e.visible&&L.push(p,de,_e,K,Lt.z,null,O)}}}let fe=p.children;for(let Me=0,de=fe.length;Me<de;Me++)tr(fe[Me],O,K,z)}function ta(p,O,K,z){let{opaque:X,transmissive:fe,transparent:Me}=p;T.setupLightsView(K),ut===!0&&Q.setGlobalState(x.clippingPlanes,K),z&&le.viewport(se.copy(z)),X.length>0&&vi(X,O,K),fe.length>0&&vi(fe,O,K),Me.length>0&&vi(Me,O,K),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function na(p,O,K,z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ae=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Ae?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,ct.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let fe=T.state.transmissionRenderTarget[z.id],Me=z.viewport||se;fe.setSize(Me.z*x.transmissionResolutionScale,Me.w*x.transmissionResolutionScale);let de=x.getRenderTarget(),_e=x.getActiveCubeFace(),ye=x.getActiveMipmapLevel();x.setRenderTarget(fe),x.getClearColor(j),ge=x.getClearAlpha(),ge<1&&x.setClearColor(16777215,.5),x.clear(),Vt&&xe.render(K);let Ie=x.toneMapping;x.toneMapping=i.NoToneMapping;let ze=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ut===!0&&Q.setGlobalState(x.clippingPlanes,z),vi(p,K,z),Ne.updateMultisampleRenderTarget(fe),Ne.updateRenderTargetMipmap(fe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ge=0,pt=O.length;Ge<pt;Ge++){let tt=O[Ge],{object:Je,geometry:Pt,material:Te,group:Ut}=tt;if(Te.side===i.DoubleSide&&Je.layers.test(z.layers)){let Ke=Te.side;Te.side=i.BackSide,Te.needsUpdate=!0,ia(Je,K,z,Pt,Te,Ut),Te.side=Ke,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ne.updateMultisampleRenderTarget(fe),Ne.updateRenderTargetMipmap(fe))}x.setRenderTarget(de,_e,ye),x.setClearColor(j,ge),ze!==void 0&&(z.viewport=ze),x.toneMapping=Ie}function vi(p,O,K){let z=O.isScene===!0?O.overrideMaterial:null;for(let X=0,fe=p.length;X<fe;X++){let Me=p[X],{object:de,geometry:_e,group:ye}=Me,Ie=Me.material;Ie.allowOverride===!0&&z!==null&&(Ie=z),de.layers.test(K.layers)&&ia(de,O,K,_e,Ie,ye)}}function ia(p,O,K,z,X,fe){A!==null&&X.isNodeMaterial&&A.setObject(p,X),p.onBeforeRender(x,O,K,z,X,fe),p.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),X.onBeforeRender(x,O,K,z,p,fe),X.transparent===!0&&X.side===i.DoubleSide&&X.forceSinglePass===!1?(X.side=i.BackSide,X.needsUpdate=!0,x.renderBufferDirect(K,O,z,X,p,fe),X.side=i.FrontSide,X.needsUpdate=!0,x.renderBufferDirect(K,O,z,X,p,fe),X.side=i.DoubleSide):x.renderBufferDirect(K,O,z,X,p,fe),p.onAfterRender(x,O,K,z,X,fe)}function ra(p){let O=0;for(let K of p)K.texture!==null&&O++;return O}function Zn(p,O,K){O.isScene!==!0&&(O=Bt);let z=Le.get(p),X=T.state.lights,fe=T.state.shadowsArray,Me=X.state.version,de=J.getParameters(p,X.state,fe,O,K,T.state.lightProbeGridArray),_e=J.getProgramCacheKey(de),ye=z.programs;z.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?O.environment:null,z.fog=O.fog;let Ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;z.envMap=R.get(p.envMap||z.environment,Ie),z.envMapRotation=z.environment!==null&&p.envMap===null?O.environmentRotation:p.envMapRotation,ye===void 0&&(p.addEventListener("dispose",Be),ye=new Map,z.programs=ye,z.programVariants=new Map);let ze=ye.get(_e);if(ze!==void 0){if(z.currentProgram===ze&&z.lightsStateVersion===Me)return oa(p,de),ze}else de.uniforms=J.getUniforms(p),A!==null&&p.isNodeMaterial&&A.build(p,K,de),p.onBeforeCompile(de,x),ze=J.acquireProgram(de,_e),ye.set(_e,ze),z.uniforms=de.uniforms;let Ae=z.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(Ae.clippingPlanes=Q.uniform),oa(p,de),z.needsLights=Vo(p),z.lightsStateVersion=Me,z.needsLights&&(Ae.ambientLightColor.value=X.state.ambient,Ae.sunLights.value=X.state.sun,Ae.sunLightShadows.value=X.state.sunShadow,Ae.directionalLights.value=X.state.directional,Ae.directionalLightShadows.value=X.state.directionalShadow,Ae.spotLights.value=X.state.spot,Ae.spotLightShadows.value=X.state.spotShadow,Ae.rectAreaLights.value=X.state.rectArea,Ae.ltc_1.value=X.state.rectAreaLTC1,Ae.ltc_2.value=X.state.rectAreaLTC2,Ae.pointLights.value=X.state.point,Ae.pointLightShadows.value=X.state.pointShadow,Ae.hemisphereLights.value=X.state.hemi,Ae.sunShadowMatrix.value=X.state.sunShadowMatrix,Ae.sunShadowCascade.value=X.state.sunShadowCascade,Ae.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ae.spotLightMatrix.value=X.state.spotLightMatrix,Ae.spotLightMap.value=X.state.spotLightMap,Ae.pointShadowMatrix.value=X.state.pointShadowMatrix),z.numLightProbeGrids=ra(T.state.lightProbeGridArray),z.currentProgram=ze,z.uniformsList=null,ze}function Bo(p,O,K,z,X){let fe=Le.get(p),Me=fe.currentProgram.id+","+z+","+X,de=fe.programVariants.get(Me);return de===void 0?(de=Zn(p,O,K),fe.programVariants.set(Me,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=X),de}function aa(p){if(p.uniformsList===null){let O=p.currentProgram.getUniforms();p.uniformsList=Vn.seqWithValue(O.seq,p.uniforms)}return p.uniformsList}function oa(p,O){let K=Le.get(p);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Ho(p,O,K,z,X){O.isScene!==!0&&(O=Bt),Ne.resetTextureUnits();let fe=O.fog,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?O.environment:null,de=W===null?x.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:i.ColorManagement.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ye=R.get(z.envMap||Me,_e),Ie=z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ze=!!K.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!K.morphAttributes.position,Ge=!!K.morphAttributes.normal,pt=!!K.morphAttributes.color,tt=i.NoToneMapping;z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(tt=x.toneMapping);let Je=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Pt=Je!==void 0?Je.length:0,Te=Le.get(z),Ut=T.state.lights;if(ut===!0&&(Gt===!0||p!==ee)){let rt=p===ee&&z.id===q;Q.setState(z,p,rt)}let Ke=!1,Pn=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Ut.state.version||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==ye||z.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Q.numPlanes||Te.numIntersection!==Q.numIntersection)||Te.vertexAlphas!==Ie||Te.vertexTangents!==ze||Te.morphTargets!==Ae||Te.morphNormals!==Ge||Te.morphColors!==pt||Te.morphTargetsCount!==Pt||Te.numLightProbeGrids!==ra(T.state.lightProbeGridArray)?Ke=!0:(Te.outputColorSpace!==de||Te.toneMapping!==tt)&&(Pn=!0):(Ke=!0,Te.__version=z.version);let Dt=Te.currentProgram;(Ke===!0||Pn===!0)&&(Dt=Pn===!0?Bo(z,O,X,de,tt):Zn(z,O,X),A&&z.isNodeMaterial&&A.onUpdateProgram(z,Dt,Te));let Si=!1,Mn=!1,Dn=!1,qe=Dt.getUniforms(),yt=Te.uniforms;if(le.useProgram(Dt.program)&&(Si=!0,Mn=!0,Dn=!0),z.id!==q&&(q=z.id,Mn=!0),Si||ee!==p){le.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),qe.setValue(V,"projectionMatrix",p.projectionMatrix),qe.setValue(V,"viewMatrix",p.matrixWorldInverse);let xt=qe.map.cameraPosition;xt!==void 0&&xt.setValue(V,Yt.setFromMatrixPosition(p.matrixWorld)),ct.logarithmicDepthBuffer&&qe.setValue(V,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&qe.setValue(V,"isOrthographic",p.isOrthographicCamera===!0),ee!==p&&(ee=p,Mn=!0,Dn=!0)}if(Te.needsLights&&(Ut.state.sunShadowMap.length>0&&qe.setValue(V,"sunShadowMap",Ut.state.sunShadowMap,Ne),Ut.state.directionalShadowMap.length>0&&qe.setValue(V,"directionalShadowMap",Ut.state.directionalShadowMap,Ne),Ut.state.spotShadowMap.length>0&&qe.setValue(V,"spotShadowMap",Ut.state.spotShadowMap,Ne),Ut.state.pointShadowMap.length>0&&qe.setValue(V,"pointShadowMap",Ut.state.pointShadowMap,Ne)),X.isSkinnedMesh){qe.setOptional(V,X,"bindMatrix"),qe.setOptional(V,X,"bindMatrixInverse");let rt=X.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),qe.setValue(V,"boneTexture",rt.boneTexture,Ne))}X.isBatchedMesh&&(qe.setOptional(V,X,"batchingTexture"),qe.setValue(V,"batchingTexture",X._matricesTexture,Ne),qe.setOptional(V,X,"batchingIdTexture"),qe.setValue(V,"batchingIdTexture",X._indirectTexture,Ne),qe.setOptional(V,X,"batchingColorTexture"),X._colorsTexture!==null&&qe.setValue(V,"batchingColorTexture",X._colorsTexture,Ne));let $t=K.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&U.update(X,K,Dt),(Mn||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,qe.setValue(V,"receiveShadow",X.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&O.environment!==null&&(yt.envMapIntensity.value=O.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Od()),Mn){if(qe.setValue(V,"toneMappingExposure",x.toneMappingExposure),Te.needsLights&&Go(yt,Dn),fe&&z.fog===!0&&ae.refreshFogUniforms(yt,fe),ae.refreshMaterialUniforms(yt,z,ve,De,T.state.transmissionRenderTarget[p.id]),Te.needsLights&&Te.numLightProbeGrids>0){let rt=D,xt=0;for(let rn of T.state.lightProbeGridArray)rn.texture!==null&&(rt.textures[xt]=rn.texture,rt.min[xt]=rn.boundingBox.min,rt.max[xt]=rn.boundingBox.max,rt.resolution[xt]=rn.resolution,rt.intensity[xt]=rn.intensity,xt++);for(let rn in rt)rt[rn].length=xt;yt.probesSH.value=rt.textures,yt.probesMin.value=rt.min,yt.probesMax.value=rt.max,yt.probesResolution.value=rt.resolution,yt.probesIntensity.value=rt.intensity}Vn.upload(V,aa(Te),yt,Ne)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Vn.upload(V,aa(Te),yt,Ne),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&qe.setValue(V,"center",X.center),qe.setValue(V,"modelViewMatrix",X.modelViewMatrix),qe.setValue(V,"normalMatrix",X.normalMatrix),qe.setValue(V,"modelMatrix",X.matrixWorld),z.uniformsGroups!==void 0){let rt=z.uniformsGroups;for(let xt=0,rn=rt.length;xt<rn;xt++){let la=rt[xt];pe.update(la,Dt),pe.bind(la,Dt)}}return Dt}function Go(p,O){p.ambientLightColor.needsUpdate=O,p.sunLights.needsUpdate=O,p.sunLightShadows.needsUpdate=O,p.directionalLights.needsUpdate=O,p.directionalLightShadows.needsUpdate=O,p.pointLights.needsUpdate=O,p.pointLightShadows.needsUpdate=O,p.spotLights.needsUpdate=O,p.spotLightShadows.needsUpdate=O,p.rectAreaLights.needsUpdate=O,p.hemisphereLights.needsUpdate=O}function Vo(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(p,O,K){let z=Le.get(p);z.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Le.get(p.texture).__webglTexture=O,Le.get(p.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:K,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,O){let K=Le.get(p);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(p,O=0,K=0){W=p,H=O,B=K;let z=null,X=!1,fe=!1;if(p){let de=Le.get(p);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(V.FRAMEBUFFER,de.__webglFramebuffer),se.copy(p.viewport),Se.copy(p.scissor),Ce=p.scissorTest,le.viewport(se),le.scissor(Se),le.setScissorTest(Ce),q=-1;return}else if(de.__webglFramebuffer===void 0)Ne.setupRenderTarget(p);else if(de.__hasExternalTextures)Ne.rebindTextures(p,Le.get(p.texture).__webglTexture,Le.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let Ie=p.depthTexture;if(de.__boundDepthTexture!==Ie){if(Ie!==null&&Le.has(Ie)&&(p.width!==Ie.image.width||p.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(p)}}let _e=p.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let ye=Le.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(ye[O])?z=ye[O][K]:z=ye[O],X=!0):p.samples>0&&Ne.useMultisampledRTT(p)===!1?z=Le.get(p).__webglMultisampledFramebuffer:Array.isArray(ye)?z=ye[K]:z=ye,se.copy(p.viewport),Se.copy(p.scissor),Ce=p.scissorTest}else se.copy(Ue).multiplyScalar(ve).round(),Se.copy(it).multiplyScalar(ve).round(),Ce=ot;if(K!==0&&(z=g),le.bindFramebuffer(V.FRAMEBUFFER,z)&&le.drawBuffers(p,z),le.viewport(se),le.scissor(Se),le.setScissorTest(Ce),X){let de=Le.get(p.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,K)}else if(fe){let de=O;for(let _e=0;_e<p.textures.length;_e++){let ye=Le.get(p.textures[_e]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+_e,ye.__webglTexture,K,de)}}else if(p!==null&&K!==0){let de=Le.get(p.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,de.__webglTexture,K)}q=-1};function sa(p){let O=Le.get(p);return(O.__readFormat!==p.format||O.__readType!==p.type)&&(O.__readFormat=p.format,O.__readType=p.type,O.__formatReadable=ct.textureFormatReadable(p.format),O.__typeReadable=ct.textureTypeReadable(p.type)),O}this.readRenderTargetPixels=function(p,O,K,z,X,fe,Me,de=0){if(!(p&&p.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Le.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e){let ye=le.getBoundFramebuffer(V.READ_FRAMEBUFFER);le.bindFramebuffer(V.READ_FRAMEBUFFER,_e);try{let Ie=p.textures[de],ze=Ie.format,Ae=Ie.type;p.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+de);let Ge=sa(Ie);if(Ge.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=p.width-z&&K>=0&&K<=p.height-X&&V.readPixels(O,K,z,X,re.convert(ze),re.convert(Ae),fe)}finally{le.bindFramebuffer(V.READ_FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(p,O,K,z,X,fe,Me,de=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Le.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me]),Array.isArray(_e)&&(_e=_e[0]),_e)if(O>=0&&O<=p.width-z&&K>=0&&K<=p.height-X){let ye=le.getBoundFramebuffer(V.READ_FRAMEBUFFER);le.bindFramebuffer(V.READ_FRAMEBUFFER,_e);let Ie=p.textures[de],ze=Ie.format,Ae=Ie.type;p.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+de);let Ge=sa(Ie);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.bufferData(V.PIXEL_PACK_BUFFER,fe.byteLength,V.STREAM_READ),V.readPixels(O,K,z,X,re.convert(ze),re.convert(Ae),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(V.READ_FRAMEBUFFER,ye);let tt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await(0,i.probeAsync)(V,tt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,fe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(pt),V.deleteSync(tt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,O=null,K=0){let z=Math.pow(2,-K),X=Math.floor(p.image.width*z),fe=Math.floor(p.image.height*z),Me=O!==null?O.x:0,de=O!==null?O.y:0;Ne.setTexture2D(p,0),le.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Me,de,X,fe),le.unbindTexture()},this.copyTextureToTexture=function(p,O,K=null,z=null,X=0,fe=0){let Me,de,_e,ye,Ie,ze,Ae,Ge,pt,tt=p.isCompressedTexture?p.mipmaps[fe]:p.image;if(K!==null)Me=K.max.x-K.min.x,de=K.max.y-K.min.y,_e=K.isBox3?K.max.z-K.min.z:1,ye=K.min.x,Ie=K.min.y,ze=K.isBox3?K.min.z:0;else{let qe=Math.pow(2,-X);Me=Math.floor(p.width*qe),de=Math.floor(p.height*qe),p.isDataArrayTexture?_e=tt.depth:p.isData3DTexture?_e=Math.floor(tt.depth*qe):_e=1,ye=0,Ie=0,ze=0}z!==null?(Ae=z.x,Ge=z.y,pt=z.z):(Ae=0,Ge=0,pt=0);let Je=re.convert(O.format),Pt=re.convert(O.type),Te;O.isData3DTexture?(Ne.setTexture3D(O,0),Te=V.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ne.setTexture2DArray(O,0),Te=V.TEXTURE_2D_ARRAY):(Ne.setTexture2D(O,0),Te=V.TEXTURE_2D),le.activeTexture(V.TEXTURE0),le.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,O.flipY),le.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),le.pixelStorei(V.UNPACK_ALIGNMENT,O.unpackAlignment);let Ut=le.getParameter(V.UNPACK_ROW_LENGTH),Ke=le.getParameter(V.UNPACK_IMAGE_HEIGHT),Pn=le.getParameter(V.UNPACK_SKIP_PIXELS),Dt=le.getParameter(V.UNPACK_SKIP_ROWS),Si=le.getParameter(V.UNPACK_SKIP_IMAGES);le.pixelStorei(V.UNPACK_ROW_LENGTH,tt.width),le.pixelStorei(V.UNPACK_IMAGE_HEIGHT,tt.height),le.pixelStorei(V.UNPACK_SKIP_PIXELS,ye),le.pixelStorei(V.UNPACK_SKIP_ROWS,Ie),le.pixelStorei(V.UNPACK_SKIP_IMAGES,ze);let Mn=p.isDataArrayTexture||p.isData3DTexture,Dn=O.isDataArrayTexture||O.isData3DTexture;if(p.isDepthTexture){let qe=Le.get(p),yt=Le.get(O),$t=Le.get(qe.__renderTarget),rt=Le.get(yt.__renderTarget);le.bindFramebuffer(V.READ_FRAMEBUFFER,$t.__webglFramebuffer),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let xt=0;xt<_e;xt++)Mn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(p).__webglTexture,X,ze+xt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(O).__webglTexture,fe,pt+xt)),V.blitFramebuffer(ye,Ie,ye+Me,Ie+de,Ae,Ge,Ae+Me,Ge+de,V.DEPTH_BUFFER_BIT,V.NEAREST);le.bindFramebuffer(V.READ_FRAMEBUFFER,null),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(X!==0||p.isRenderTargetTexture||Le.has(p)){let qe=Le.get(p),yt=Le.get(O);le.bindFramebuffer(V.READ_FRAMEBUFFER,N),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,G);for(let $t=0;$t<_e;$t++)Mn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.__webglTexture,X,ze+$t):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,qe.__webglTexture,X),Dn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yt.__webglTexture,fe,pt+$t):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yt.__webglTexture,fe),X!==0?V.blitFramebuffer(ye,Ie,ye+Me,Ie+de,Ae,Ge,Ae+Me,Ge+de,V.COLOR_BUFFER_BIT,V.NEAREST):Dn?V.copyTexSubImage3D(Te,fe,Ae,Ge,pt+$t,ye,Ie,Me,de):V.copyTexSubImage2D(Te,fe,Ae,Ge,ye,Ie,Me,de);le.bindFramebuffer(V.READ_FRAMEBUFFER,null),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Dn?p.isDataTexture||p.isData3DTexture?V.texSubImage3D(Te,fe,Ae,Ge,pt,Me,de,_e,Je,Pt,tt.data):O.isCompressedArrayTexture?V.compressedTexSubImage3D(Te,fe,Ae,Ge,pt,tt.width,tt.height,_e,Je,tt.data):V.texSubImage3D(Te,fe,Ae,Ge,pt,Me,de,_e,Je,Pt,tt):p.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,fe,Ae,Ge,Me,de,Je,Pt,tt.data):p.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,fe,Ae,Ge,tt.width,tt.height,Je,tt.data):V.texSubImage2D(V.TEXTURE_2D,fe,Ae,Ge,Me,de,Je,Pt,tt);le.pixelStorei(V.UNPACK_ROW_LENGTH,Ut),le.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ke),le.pixelStorei(V.UNPACK_SKIP_PIXELS,Pn),le.pixelStorei(V.UNPACK_SKIP_ROWS,Dt),le.pixelStorei(V.UNPACK_SKIP_IMAGES,Si),fe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&V.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(p){Le.get(p).__webglFramebuffer===void 0&&Ne.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?Ne.setTextureCube(p,0):p.isData3DTexture?Ne.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?Ne.setTexture2DArray(p,0):Ne.setTexture2D(p,0),le.unbindTexture()},this.resetState=function(){H=0,B=0,W=null,le.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function Ht(e,n=!1){let t=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),a={},s={},m=e[0].morphTargetsRelative,S=new i.BufferGeometry;S.morphTargetsRelative=m;let w=0;for(let P=0;P<e.length;++P){let y=e[P],M=0,C=0;if(t!==(y.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in y.attributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(y.attributes[_]),M++}if(M!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". Make sure all geometries have the same number of attributes."),null;if(m!==y.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in y.morphAttributes){if(!o.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+".  .morphAttributes must be consistent throughout all geometries."),null;if(y.morphAttributes[_].length!==e[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(y.morphAttributes[_]),C++}if(C!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". Make sure all geometries have the same number of morph attributes."),null;if(n){let _;if(t)_=y.index.count;else if(y.attributes.position!==void 0)_=y.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". The geometry must have either an index or a position attribute"),null;S.addGroup(w,_,P),w+=_}}if(t){let P=0,y=[];for(let M=0;M<e.length;++M){let C=e[M].index;for(let _=0;_<C.count;++_)y.push(C.getX(_)+P);P+=e[M].attributes.position.count}S.setIndex(y)}for(let P in a){let y=Wa(a[P]);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+P+" attribute."),null;S.setAttribute(P,y)}for(let P in s){let y=s[P][0].length;if(y!==0){S.morphAttributes=S.morphAttributes||{},S.morphAttributes[P]=[];for(let M=0;M<y;++M){let C=[];for(let b=0;b<s[P].length;++b)C.push(s[P][b][M]);let _=Wa(C);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+P+" morphAttribute."),null;S.morphAttributes[P].push(_)}}}return S}function Wa(e){let n,t,r,o=-1,a=0;for(let w=0;w<e.length;++w){let P=e[w];if(n===void 0&&(n=P.array.constructor),n!==P.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=P.itemSize),t!==P.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=P.normalized),r!==P.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let y=P.isInterleavedBufferAttribute?i.FloatType:P.gpuType;if(o===-1&&(o=y),o!==y)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=P.count*t}let s=new n(a),m=new i.BufferAttribute(s,t,r),S=0;for(let w=0;w<e.length;++w){let P=e[w];if(P.isInterleavedBufferAttribute){let y=S/t;for(let M=0,C=P.count;M<C;M++)for(let _=0;_<t;_++){let b=P.getComponent(M,_);m.setComponent(M+y,_,b)}}else s.set(P.array,S);S+=P.count*t}return o!==void 0&&(m.gpuType=o),m}var Bd=new Float64Array(1),Au=new Int32Array(Bd.buffer);function Xa(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let r=e.index?e.toNonIndexed():e,o=r.attributes.position,a=o.count,s;if(o.isBufferAttribute===!0&&o.itemSize===3&&o.normalized===!1)s=o.array;else{s=new Float64Array(a*3);for(let L=0;L<a;L++)s[3*L+0]=o.getX(L),s[3*L+1]=o.getY(L),s[3*L+2]=o.getZ(L)}let m=Math.cos(n),S=(1+1e-10)/t,w=a/3,P=new Float64Array(w*3);for(let L=0;L<w;L++){let T=9*L,l=s[T+0],h=s[T+1],E=s[T+2],x=s[T+3],I=s[T+4],A=s[T+5],g=s[T+6],N=s[T+7],G=s[T+8],H=g-x,B=N-I,W=G-A,q=l-x,ee=h-I,se=E-A,Se=B*se-W*ee,Ce=W*q-H*se,j=H*ee-B*q,ge=1/(Math.sqrt(Se*Se+Ce*Ce+j*j)||1);P[3*L+0]=Se*ge,P[3*L+1]=Ce*ge,P[3*L+2]=j*ge}let y=new Int32Array(a),M=new Float64Array(a*3),C=1;for(;C<a*2;)C<<=1;let _=C-1,b=new Int32Array(C),f=0;for(let L=0;L<a;L++){let T=3*L,l=Math.trunc(s[T+0]*S),h=Math.trunc(s[T+1]*S),E=Math.trunc(s[T+2]*S),x=(Math.imul(l,73856093)^Math.imul(h,19349663)^Math.imul(E,83492791))&_;for(;;){let I=b[x];if(I===0){let g=3*f;M[g+0]=l,M[g+1]=h,M[g+2]=E,b[x]=f+1,y[L]=f++;break}let A=3*(I-1);if(M[A+0]===l&&M[A+1]===h&&M[A+2]===E){y[L]=I-1;break}x=x+1&_}}let c=new Int32Array(f+1);for(let L=0;L<a;L++)c[y[L]+1]++;for(let L=0;L<f;L++)c[L+1]+=c[L];let v=new Int32Array(a),F=c.slice(0,f);for(let L=0;L<w;L++){let T=3*L;v[F[y[T+0]]++]=L,v[F[y[T+1]]++]=L,v[F[y[T+2]]++]=L}let D=new Float32Array(a*3);for(let L=0;L<w;L++){let T=3*L,l=P[T+0],h=P[T+1],E=P[T+2];for(let x=0;x<3;x++){let I=T+x,A=y[I],g=0,N=0,G=0;for(let B=c[A],W=c[A+1];B<W;B++){let q=3*v[B],ee=P[q+0],se=P[q+1],Se=P[q+2];l*ee+h*se+E*Se>m&&(g+=ee,N+=se,G+=Se)}let H=1/(Math.sqrt(g*g+N*N+G*G)||1);D[3*I+0]=g*H,D[3*I+1]=N*H,D[3*I+2]=G*H}}return r.setAttribute("normal",new i.BufferAttribute(D,3,!1)),r}var Rt=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,qa=!1;var Ft={firstFrame(){Rt?.game.firstFrameReady()},ready(){Rt?.game.gameReady()},audioOn:()=>Rt?Rt.system.isAudioEnabled():!0,onAudio(e){Rt?.system.onAudioEnabledChange(e)},onPause(e){Rt?.system.onPause(e)},onResume(e){Rt?.system.onResume(e)},score(e){try{Rt?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Rt?.ads||!1,async breakAd(){Rt&&await Rt.ads?.requestInterstitialAd()},async rewardAd(e){return Rt?await Rt.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Rt){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Rt.game.loadData();return qa=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Rt.health?.logWarning(),{}}},save(e){if(Rt)qa&&Rt.game.saveData(JSON.stringify(e)).catch(()=>Rt.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var $e,Tn,hr,Ya,Ka,$a,mr,hn=[],Xn=[],wi=!0,Sr=!1,_r=0,gr=()=>{$e&&(Tn.gain.setTargetAtTime(wi?.85:0,$e.currentTime,.02),Sr||!wi?$e.suspend():$e.resume())},_t=()=>$e&&wi&&!Sr,bt=Math.random;function Er(e,n){let t=Math.floor($e.sampleRate*e),r=$e.createBuffer(1,t,$e.sampleRate),o=r.getChannelData(0);n(o,t,$e.sampleRate);let a=0;for(let s of o)a=Math.max(a,Math.abs(s));for(let s=0;s<t;s++)o[s]*=.9/(a||1);return r}var vr=(e,n,t,r,o,a)=>{let s=Math.floor(t*n),m=Math.min(e.length-s,Math.floor(o*5*n)),S=r*2*Math.PI/n;for(let w=0;w<m;w++)e[s+w]+=Math.sin(w*S)*Math.exp(-w/(o*n))*a},Za=(e,n,t,r,o,a)=>{let s=Math.floor(t*n),m=Math.min(e.length-s,Math.floor(r*5*n)),S=0;for(let w=0;w<m;w++)S+=(bt()*2-1-S)*a,e[s+w]+=S*Math.exp(-w/(r*n))*o},Qa=e=>Er(.75,(n,t,r)=>{let o=0;for(let a=0;a<r*.22;a++){let s=a/r;o+=2*Math.PI*(46+90*Math.exp(-s*28))/r,n[a]+=Math.sin(o)*Math.exp(-s*15)*1.1}Za(n,r,0,.05,1.5,.35);for(let a=0;a<26;a++){let s=.34*bt()**1.5;Za(n,r,s,.004+bt()*.016,(.9-s*1.8)*(.4+bt()),.2+bt()*.6),a%3===0&&vr(n,r,s,240+bt()*900+e*60,.02+bt()*.05,.2)}for(let a of[173,291,437,688])vr(n,r,.01,a*(.9+bt()*.25),.07,.16);for(let a=0;a<9;a++)vr(n,r,.05+bt()*.4,2600+bt()*4200,.012+bt()*.02,.09)}),Hd=()=>Er(1.7,(e,n,t)=>{let r=0,o=0,a=0;for(let s=0;s<n;s++){let m=s/t,S=bt()*2-1;r+=(S-r)*(.03+.4*Math.exp(-m*9)),o+=(S-o)*.012,a+=2*Math.PI*(30+60*Math.exp(-m*10))/t,e[s]=r*Math.exp(-m*4.2)*1.5+o*Math.exp(-m*2)*5+Math.sin(a)*Math.exp(-m*5)}});function sn(e,n,t=1,r){if(_r>14)return;let o=$e.createBufferSource(),a=$e.createGain();if(o.buffer=e,o.playbackRate.value=t,a.gain.value=n,r){let s=$e.createBiquadFilter();s.type="lowpass",s.frequency.value=r,o.connect(s).connect(a)}else o.connect(a);a.connect(Tn),_r++,o.onended=()=>_r--,o.start()}function At(e,n,t,r,o="triangle",a){let s=$e.createOscillator(),m=$e.createGain(),S=$e.currentTime+n;s.type=o,s.frequency.setValueAtTime(e,S),a&&s.frequency.exponentialRampToValueAtTime(a,S+t),m.gain.setValueAtTime(0,S),m.gain.linearRampToValueAtTime(r,S+.006),m.gain.exponentialRampToValueAtTime(1e-4,S+t),s.connect(m).connect(Tn),s.start(S),s.stop(S+t+.02)}var Gd=[0,2,4,7,9],Fe={setEnabled(e){wi=e,gr()},setPaused(e){Sr=e,gr()},unlock(){if($e){$e.state!=="running"&&_t()&&$e.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;$e=new e,Tn=$e.createGain(),Tn.gain.value=0;let n=$e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,Tn.connect(n).connect($e.destination),hr=Er(2,r=>{for(let o=0;o<r.length;o++)r[o]=bt()*2-1});let t=(r,o,a)=>{let s=$e.createBufferSource(),m=$e.createBiquadFilter(),S=$e.createGain();return s.buffer=hr,s.loop=!0,m.type=r,m.frequency.value=o,m.Q.value=a,S.gain.value=0,s.connect(m).connect(S).connect(Tn),s.start(0,bt()),[m,S]};[Ya,Ka]=t("lowpass",120,1.4),$a=t("bandpass",800,.5)[1],mr=t("bandpass",2300,1.2)[1],gr(),hn=[Qa(0)],Xn=[Hd()];for(let r=1;r<6;r++)setTimeout(()=>hn.push(Qa(r)),r*60)},roll(e,n,t,r,o,a){if(!_t())return;let s=$e.currentTime;Ya.frequency.setTargetAtTime((70+e*4.2)*(.5+r*.5)*(1.25-t*.12),s,.05),Ka.gain.setTargetAtTime(o&&n?Math.min(.75,a?Math.sqrt(e)*.115:e*.016):0,s,.04),$a.gain.setTargetAtTime(o?Math.min(.13,e*e*4e-5)*(n?.6:1.6):0,s,.1),mr.gain.setTargetAtTime(0,s,.06)},crush(e,n){if(_t()&&(sn(hn[Math.floor(bt()*hn.length)],Math.min(1,.6+e*.05),(1.22-Math.min(.5,e*.05))*(.92+bt()*.16)),mr.gain.setTargetAtTime(.12,$e.currentTime,.01),n>1)){let t=Math.min(n-2,19),r=330*2**((Gd[t%5]+12*Math.floor(t/5))/12);At(r,.02,.22,.09),At(r*2,.02,.12,.035,"sine")}},boost(e=1){if(!_t())return;let n=$e.currentTime,t=$e.createBufferSource(),r=$e.createBiquadFilter(),o=$e.createGain();t.buffer=hr,t.loop=!0,r.type="bandpass",r.Q.value=.9,r.frequency.setValueAtTime(260,n),r.frequency.exponentialRampToValueAtTime(900+2100*e,n+2.6),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.2+.3*e,n+.12),o.gain.setTargetAtTime(0,n+2.2,.35),t.connect(r).connect(o).connect(Tn),t.start(n),t.stop(n+4),sn(Xn[0],.25+.35*e,1.4),At(90,0,2.4,.12,"sawtooth",160+260*e)},tease(){if(_t()){At(130,0,1.5,.1,"sawtooth",520),At(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)At(78,n,.16,.4,"sine",46)}},short(){_t()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>At(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){_t()&&[180,271,433,690].forEach(e=>At(e,0,.9,.09,"triangle",e*.98))},coin(e){if(_t()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);At(n,0,.07,.04,"square"),At(n*1.5,.05,.18,.04,"square")}},pad(){_t()&&(At(140,0,.5,.12,"sawtooth",620),sn(Xn[0],.3,1.9))},clip(){_t()&&sn(hn[Math.floor(bt()*hn.length)],.6,1.35+bt()*.2)},bang(e=1){_t()&&sn(Xn[0],.95*e,.9+bt()*.25)},land(e){_t()&&sn(Xn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){_t()&&([98,147,233,371].forEach(e=>At(e,0,.7,.14,"triangle",e*.94)),sn(hn[0],.7,.7))},wall(){_t()&&(sn(Xn[0],.6,1.7),sn(hn[0],.5,.62,1500))},gold(){_t()&&[0,4,7,12,16].forEach((e,n)=>At(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(_t()){let n=262*2**(e/12);At(n,0,.35,.16),At(n*1.5,0,.35,.09)}},tap(){_t()&&At(560,0,.06,.07,"sine")},buy(){_t()&&([0,7,12].forEach((e,n)=>At(330*2**(e/12),n*.05,.3,.12)),sn(hn[0],.25,1.8))},no(){_t()&&At(190,0,.16,.1,"triangle",140)},win(e){_t()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>At(392*2**(n/12),.1+t*.09,.5,.13))}};function ja(e,n){let t={x:0,y:0,held:!1},r={},o=null,a=0,s=0,m=0,S=0,w=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",M=>{if(o===null){o=M.pointerId,a=m=M.clientX,s=S=M.clientY,t.held=!0;try{e.setPointerCapture(o)}catch{}n()}}),addEventListener("pointermove",M=>{if(M.pointerId!==o)return;m=M.clientX,S=M.clientY;let C=w(),_=b=>Math.max(-C,Math.min(C,b));a=m-_(m-a),s=S-_(S-s)});let P=M=>{M.pointerId===o&&(o=null,t.held=!1)};addEventListener("pointerup",P),addEventListener("pointercancel",P);let y={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",M=>{let C=y[M.key];C&&(r[C]=1,M.repeat||n())}),addEventListener("keyup",M=>{let C=y[M.key];C&&(r[C]=0)}),addEventListener("blur",()=>{for(let M in r)r[M]=0;o=null,t.held=!1}),t.read=()=>{let M=w(),C=b=>Math.max(-1,Math.min(1,b)),_=b=>Math.abs(b)<.06?0:b;return t.x=C((r.r?1:0)-(r.l?1:0)+(o!==null?_((m-a)/M):0)),t.y=C((r.u?1:0)-(r.d?1:0)+(o!==null?_((s-S)/M):0)),t},t}var xr=e=>document.getElementById(e),Mr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Un=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,Rn={weight:Un('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:Un('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:Un('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:Un('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:Un('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:Un('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),hand:Un('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},Tr=(e,n)=>`<span class="bar"><i style="width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function Ja(e){let n=xr("party");if(n.textContent="",!Mr())for(let t=0;t<e;t++){let r=document.createElement("i");r.className="bit",r.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,r.onanimationend=()=>r.remove(),n.append(r)}}function eo(e,n){if(!e||Mr())return;let t=e.getBoundingClientRect(),r=xr("coins").getBoundingClientRect(),o=xr("party");for(let a=0;a<9;a++){let s=document.createElement("i"),m=t.left+t.width/2-14,S=t.top+t.height/2-14,w=r.left+6-m,P=r.top+5-S,y=(Math.random()-.5)*130,M=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${m}px;top:${S}px`,o.append(s);let C=s.animate([{transform:"scale(.3)"},{transform:`translate(${y}px,${M}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${w}px,${P}px) scale(.9)`}],{duration:760,delay:a*65,fill:"backwards",easing:"ease-out"});C.onfinish=()=>{s.remove(),n(a)}}}function Rr(e,n,t,r=0,o=700){if(!e)return;if(Mr()||document.hidden){e.textContent=t(n);return}let a=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let m=Math.min(1,(performance.now()-a)/o);e.textContent=t(r+(n-r)*(1-(1-m)**3)),m<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function to(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var yi=[];function no(e){e?(yi=document.getAnimations().filter(n=>n.playState==="running"),yi.forEach(n=>n.pause())):(yi.forEach(n=>n.play()),yi=[])}function ln(e){let n=e*2654435761>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var An={hatch:{w:1.2,hw:.95,hl:2,h:1.5,pay:1},sedan:{w:1.6,hw:.98,hl:2.35,h:1.45,pay:1},sport:{w:1.5,hw:1.02,hl:2.3,h:1.18,pay:2},suv:{w:2.3,hw:1.05,hl:2.4,h:1.85,pay:1},pickup:{w:2.5,hw:1.05,hl:2.65,h:1.85,pay:2},van:{w:3,hw:1.08,hl:2.6,h:2.35,pay:2},limo:{w:4,hw:1,hl:4.1,h:1.45,pay:4},bus:{w:11,hw:1.3,hl:5.2,h:3,pay:8,need:40},fuel:{w:8,hw:1.25,hl:4.4,h:2.9,pay:6,boom:1},dump:{w:18,hw:1.6,hl:4,h:3.5,pay:14,need:70}},Nn=[16719784,4972570,1626080,16066331,14871058,2372584,16054008,16742930,9055208],Vd=16761370,Ar=["Misty canyon","Red desert","Snow pass","Night city"],kd={1:"Crush every car",2:"Crush more cars to roll further at the end",3:"Red numbers are too heavy for you",4:"They are running away!",5:"Fuel trucks blow up everything near them",6:"Buses need 40 tons",7:"Hit the wedges to jump",8:"Traffic is crossing",9:"Dump trucks need 70 tons"};function io(e){let n=ln(e*7+3),t=A=>A[Math.floor(n()*A.length)],r=Math.min(1600,850+e*45),o=[],a=[],s=[],m=[],S=[],w=[],P=e<2?["hatch","sedan"]:e<4?["hatch","sedan","suv","sport"]:["hatch","sedan","suv","sport","pickup","van",...e>5?["limo"]:[]],y=0,M=18.5,C="",_=Math.floor(n()*Nn.length),b=(A,g,N={})=>{_=(_+1+Math.floor(n()*(Nn.length-1)))%Nn.length;let G=N.kind??t(P);o.push({kind:G,d:A,u:Math.max(3-M,Math.min(M-3,g)),yaw:(n()<.5?1:-1)*Math.PI/2+(n()-.5)*.5,color:Nn[_],...N})},f={line(A){let N=y+(n()-.5)*14;for(let G=0;G<5;G++)b(A+G*10,y+(N-y)*G/4);return y=N,52},rows(A){for(let g=0;g<3;g++)for(let N=-1;N<=1;N++)b(A+g*14,y+N*5.6);return 46},zig(A){let g=n()<.5?1:-1;for(let N=0;N<6;N++)b(A+N*10,y+g*Math.sin(N/5*Math.PI*2)*6);return 62},wallride(A){let g=y>0?1:y<0?-1:n()<.5?1:-1;for(let N=0;N<6;N++)b(A+N*9,g*(8+6.5*Math.sin(N/5*Math.PI)));return y=g*7,58},lot(A){for(let g=0;g<4;g++)for(let N=0;N<2;N++)b(A+g*6.5,y+(N-.5)*3.2,{yaw:(n()-.5)*.1+(N?0:Math.PI)});return 34},bricks(A){let g=n()<.5?-1:1,N=Math.round((16+A/r*Math.min(200,46+e*13))*(.7+n()*.75)/5)*5;a.push({d:A,u:-g*4.2,hw:5.6,h:3.4,need:Math.max(15,N)});for(let G=0;G<3;G++)b(A+14+G*9,-g*4.2);if(n()<.7)for(let G=0;G<2;G++)b(A+2+G*10,g*6.8);return y=-g*4,46},flee(A){for(let g=0;g<4;g++)b(A+g*9,y+(g%2?3:-3),{yaw:0,move:"flee"});return 60},cross(A){for(let g=0;g<4;g++)b(A+g*12,0,{move:"cross",amp:6+n()*3,rate:.9+n()*.5,ph:n()*6});return y*=.5,54},boom(A){b(A+16,y,{kind:"fuel"});for(let g=0;g<8;g++){let N=g/8*Math.PI*2+.4;b(A+16+Math.sin(N)*11,y+Math.cos(N)*7.5)}return 44},big(A){let g=e>=9&&A>r*.55&&n()<.6?"dump":"bus";b(A+6,y,{kind:g});for(let N=0;N<3;N++)b(A+24+N*9,y+(n()-.5)*5);return 52},jump(A){if(s.length>1||A>r-330||A+190>l(A))return f.line(A);s.push({d:A,u:y,hw:4.6,len:11,h:2.4});for(let g=0;g<4;g++)for(let N=0;N<2;N++)b(A+62+g*9,y+(N-.5)*4.6);return 96}},c=["line","rows","zig","lot",...e>1?["wallride"]:[],...e>2?["bricks","bricks"]:[],...e>3?["flee"]:[],...e>4?["boom","boom"]:[],...e>5?["big"]:[],...e>6?["jump"]:[],...e>7?["cross"]:[]],v={3:"bricks",4:"flee",5:"boom",6:"big",7:"jump",8:"cross",9:"big"}[e],F=Math.min(5,2+Math.floor(e/4)),D=130,L=Array.from({length:F},(A,g)=>D+(r-360-D)*(g+.3+n()*.2)/F),T=0;function l(A){return L.find(g=>g>A-60)??1e9}function h(A){let g=!L.length,N=g?"pipe":m.length%2?t(["deep","pipe"]):t(["tray","tray","deep"]),G=T>4?-1:T<-4?1:n()<.5?-1:1,H=G*(e===1?3:4+n()*4);T+=H;let B={d:Math.round(A+10),len:14+Math.floor(n()*4),shift:H,shape:N};m.push(B),M={pipe:18.5,tray:20,deep:15.5}[N],y=0;let W=B.d+B.len+20,q=N==="deep"?4:4.8;for(let ee=0;ee<4;ee++)for(let se=-1;se<=1;se++)b(W+ee*9+(se&1)*3,se*q);return W+46}let E=e===1?46:60,x=!0;for(;E<r-150;){if(L.length&&E>L[0]){L.shift(),E=h(E);continue}if(!x&&n()<.3)S.push({d:E+2,u:y}),E+=14;else if(!x&&n()<.35){let g=Math.max(-9,Math.min(9,y+(n()-.5)*14));for(let N=0;N<6;N++)w.push({d:E+N*4,u:y+(g-y)*N/5});y=g,E+=28}let A=x?e===1?"line":t(["line","lot"]):t(c);!x&&v&&E>r*.25&&E<r*.42&&(A=v),A===C&&(A=t(c)),A==="big"&&E<r*.35&&(A="rows"),C=A,x=!1,E+=f[A](E)+12+n()*8,y=Math.max(-9,Math.min(9,y+(n()-.5)*12))}let I=o.filter(A=>!An[A.kind].need&&A.kind!=="fuel"&&!A.move);for(let A=0;A<2;A++){let g=I[Math.floor((.25+n()*.7)*I.length)];g&&(g.gold=!0,g.color=Vd)}return{n:e,len:r,gaps:m,pads:S,coins:w,world:Math.floor((e-1)/4)%Ar.length,cars:o,walls:a,kicks:s,tip:kd[e],bend:Math.min(.3,.06+e*.02),seed:e}}var Zt=12,Fn=[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,5],Ci=["hatch","hatch","sedan","sport","suv","pickup","van","van","limo","bus","bus","dump"];var zd=13,cn=24,Pi=175,ro=45,Li={pipe:{flat:9,wall:9.5,R:11},tray:{flat:14.5,wall:5.5,R:6.2},deep:{flat:6.5,wall:9,R:9.6}};for(let e of Object.values(Li))e.edge=e.flat+e.wall;var bn=(e,n=Li.pipe)=>{let t=Math.min(n.wall,Math.max(0,Math.abs(e)-n.flat));return n.R-Math.sqrt(n.R*n.R-t*t)},qn=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),br=(e,n,t)=>e+(n-e)*t;function ao(e){let n=ln(e.seed*13+1),t=e.len,r=n()*6,o=n()*6,a=n()*6,s=[],m=[0],S=[],w=[];{let E=-14,x=Li.pipe,I=0;for(let A of e.gaps){let g={...A,end:A.d+A.len,i:S.length,off0:I,off1:I+A.shift,s0:x,s1:Li[A.shape]};S.push(g),w.push({a:E,b:g.d,s:x,off:I}),E=g.end,x=g.s1,I=g.off1}w.push({a:E,b:t,s:x,off:I,last:!0})}let P=E=>{let I=-.24-.28*(1-Math.max(0,Math.min(1,E/(t-95))))+.012*Math.sin(E/40+r);for(let A of S)E<=A.d&&(I=br(I,I+.12,qn((E-(A.d-24))/22)));return I*(1-qn((E-(t-95))/65))+.24*qn((E-(t-48))/44)};for(let E of S)E.drop=-P(E.d)*E.len+13*(E.len/45)**2+1.5;for(let E=0;E<=t+1;E++){let x=S.find(I=>E>I.d&&E<I.end);s.push(x?(-x.drop-P(x.d)/2-P(x.end)/2)/(x.len-1):P(E)),E&&m.push(m[E-1]+(s[E-1]+s[E])/2)}let y=E=>{for(let x of S)if(E>x.d&&E<x.end)return x;return null},M=E=>{for(let x of w)if(E<=x.b)return x;return w[w.length-1]},C=E=>(E=Math.min(E,t),qn(E/160)*e.bend*(34*Math.sin(E/150+a)-34*Math.sin(a)+13*Math.sin(E/71+r)-13*Math.sin(r))),_=E=>{let x=y(E);return C(E)+(x?br(x.off0,x.off1,qn((E-x.d)/x.len)):M(E).off)},b=E=>{if(E<=0)return s[0]*E;let x=Math.min(t,Math.floor(E)),I=E-x;return m[x]+s[x]*I+(s[x+1]-s[x])*I*I/2},f=b(t)-zd,c=_(t),v=t+6,F=t+138,D=15,L=F+Zt*D+16,T=L+70,l=e.kicks.map(E=>({...E,x:_(E.d)+E.u})),h={L:e,len:t,numAt:7.4,cx:_,curve:C,yAt:b,deckY:f,endX:c,d0:v,d1:T,row0:F,rowGap:D,boss:L,kicks:l,gaps:S,pieces:w,gapAt:y,pieceAt:M,shape:E=>M(E).s,slope:E=>s[Math.max(0,Math.min(t,Math.round(E)))],nextGap:E=>{for(let x of S)if(x.d>=E)return x;return null},room(E,x){let I=g=>g.edge-.4-x*.75,A=y(E);return A?br(I(A.s0),Math.min(I(A.s1),A.s1.flat+1.5),qn((E-A.d)/A.len)):I(M(E).s)},y(E,x){if(x<=t){if(y(x))return null;let I=b(x)+bn(E-_(x),M(x).s);for(let A of l)x>A.d&&x<A.d+A.len&&Math.abs(E-A.x)<A.hw&&(I+=A.h*((x-A.d)/A.len)**1.5);return I}return x>=v&&x<=T?f:null},normal(E,x,I){let g=h.y(E,x)??0;if(I.x=I.z=0,I.y=1,x>t-.4||y(x))return g;let N=M(x),G=Math.max(N.a+.01,x-.4),H=Math.min(N.b,x+.4),B=(q,ee)=>b(ee)+bn(q-_(ee),N.s);I.x=-(B(E+.4,x)-B(E-.4,x))/(2*.4),I.z=(B(E,H)-B(E,G))/(H-G);let W=Math.hypot(I.x,1,I.z);return I.x/=W,I.y/=W,I.z/=W,g}};h.coins=[];for(let E of S)for(let x=0;x<7;x++){let I=1+x*4,A=E.d+I,g=I/48,N=b(E.d)+2.6+P(E.d)*I-13*g*g;h.coins.push({d:A,x:_(A),y:A<E.end?N:Math.max(N,b(A)+1.6)})}for(let E of e.coins){let x=_(E.d)+E.u;h.coins.push({d:E.d,x,y:h.y(x,E.d)+1.6})}return h.pads=e.pads.map(E=>{let x=_(E.d)+E.u;return{...E,x,y:h.y(x,E.d)}}),h}var ii=1/120,Wd=26,wr=e=>Math.min(4.6,1.5*(e/12)**.34),ti=e=>12+e.weight*3,Xd=e=>34*(1+Math.min(26,e.speed)*.025),yr=e=>1+e.money*.15,qd=e=>52+Math.min(e,30)*7,oo=e=>Math.max(0,Math.min(1,(e-.3)/.6)),ei=(e,n,t)=>e+(n-e)*t,Yd=(e,n)=>Math.sqrt(2*n*Math.max(0,e)),so=.9,Kd=e=>e>=1?Zt+1:1+Math.floor(e*Zt),$d=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),mn=(e,n,t)=>Math.max(n,Math.min(t,e)),ni=class{constructor(n,t){this.track=n,this.L=n.L,this.up=t,this.tons=ti(t),this.vmax=Xd(t),this.t=0,this.phase="run",this.events=[],this.R=wr(this.tons),this.W=this.R*1.02,this.x=0,this.d=6,this.v=0,this.vx=0,this.vy=0,this.y=n.y(0,6)+this.R,this.ground=!0,this.spin=0,this.steer=0,this.n={x:0,y:1,z:0},this.combo=0,this.comboT=0,this.best=0,this.crushed=0,this.coins=0,this.row=0,this.E=this.E0=0,this.air=0,this.cars=n.L.cars.map((o,a)=>this.put({...o,x:n.cx(o.d)+o.u,i:a,ramp:!0})),this.total=this.cars.length;let r=ln(n.L.n*91+5);for(let o=0;o<Zt;o++){let a=An[Ci[o]],s=Math.max(3.4,a.hw*2+1.5),m=Math.floor((cn-3)/s);for(let S=-m;S<=m;S++)this.cars.push(this.put({kind:Ci[o],d:n.row0+o*n.rowGap,x:n.endX+S*s,yaw:0,color:Nn[Math.floor(r()*Nn.length)],i:this.cars.length,row:o}))}this.walls=n.L.walls.map((o,a)=>({...o,i:a,x:n.cx(o.d)+o.u,y:n.y(n.cx(o.d)+o.u,o.d),state:0})),this.loot=n.coins.map(o=>({...o})),this.pads=n.pads.map(o=>({...o})),this.got=0}put(n){let t=An[n.kind];n.K=t,n.state=0,n.n={x:0,y:1,z:0},n.y=this.track.normal(n.x,n.d,n.n);let r=Math.abs(Math.sin(n.yaw)),o=Math.abs(Math.cos(n.yaw));return n.ex=o*t.hw+r*t.hl,n.ed=r*t.hw+o*t.hl,n}hitRate(){let n=0;for(let t of this.cars)t.ramp&&(t.state===1||t.state===2||t.d<this.d)&&n++;return n?this.crushed/n:1}emit(n,t){this.events.push({type:n,...t})}gain(n){this.crushed+=n.ramp?1:0,this.combo++,this.comboT=1.25,this.best=Math.max(this.best,this.combo),this.coins+=(n.gold?25:n.K.pay)*(1+Math.min(this.combo,50)*.02)*yr(this.up),this.tons+=n.K.w*(n.ramp?.6:.1)}fling(n,t,r,o,a){n.state=2,n.fl={x:t,y:o,d:r},this.gain(n),this.emit("fling",{c:n,why:a})}boom(n){this.emit("boom",{x:n.x,y:n.y+1.5,d:n.d,c:n});for(let t of this.cars)if(!t.state&&Math.abs(t.d-n.d)<16){let r=t.x-n.x,o=t.d-n.d,a=Math.hypot(r,o);if(a<16){let s=20*(1.3-a/16);this.fling(t,r/(a+.1)*s,o/(a+.1)*s+this.v*.4,13+12*(1-a/16),"boom"),t.K.boom&&this.boom(t)}}}hit(n){let t=n.K,r=Math.min(this.W+n.ex-Math.abs(n.x-this.x),2*Math.min(n.ex,this.W))/(2*Math.min(n.ex,this.W)),o=Math.sign(n.x-this.x)||1;if(t.need&&this.tons<t.need&&n.ramp){n.state=3,this.tons=Math.max(ti(this.up)*.8,this.tons*.92),n.fl={x:o*5,y:9,d:this.v*.9},this.v*=.42,this.combo=0,this.emit("bonk",{c:n});return}if(r<.3){this.fling(n,o*(9+this.v*.12),this.v*.8,9+this.v*.12,"clip"),n.ramp&&(this.v*=.985),t.boom&&this.boom(n);return}if(n.state=1,this.gain(n),n.ramp&&(this.v*=1-Math.min(.16,t.w/this.tons*.22)),this.emit("crush",{c:n,over:r,combo:this.combo}),t.boom&&this.boom(n),!n.ramp){for(let a of this.cars)if(!a.state&&a.row===n.row&&Math.abs(a.x-this.x)<this.W+7){let s=Math.sign(a.x-this.x)||1;Math.abs(a.x-this.x)>this.W+a.ex*.4&&this.fling(a,s*(6+8*Math.random()),this.v*.5,7+7*Math.random(),"row")}}}step(n){let t=ii,r=this.track,o=r.len;if(this.t+=t,this.phase==="over")return this.movers(t);this.steer+=(mn(n.x,-1,1)-this.steer)*Math.min(1,14*t),this.R+=(wr(this.tons)-this.R)*Math.min(1,7*t),this.W=this.R*1.02;let a=this.d>o,s=r.shape(this.d).flat,m=this.x-r.cx(this.d),S=this.d;if(!a){let c=this.vmax*(.62+1.35*Math.max(-.05,-r.slope(this.d)));this.ground&&(this.v+=(c-this.v)*(c>this.v?.85:.25)*t+(this.v<14?13*t:0)),this.v=Math.min(this.v,66);let v=r.nextGap(this.d);if(v&&this.ground&&v.d-this.d<ro){let D=mn(this.vmax*1.2,46,62);this.v<D&&(this.v=Math.min(D,this.v+42*t)),this.jump!==v.i&&(this.jump=v.i,this.emit("strip",{}))}let F=r.gapAt(this.d);if(F&&this.over!==F.i&&(this.over=F.i,this.emit("leap",{})),this.d>o-Pi){this.boost||(this.boost=!0,this.fury=oo(this.hitRate()),this.emit("boost",{f:this.fury}));let D=ei(41,mn(this.vmax*1.6,60,76),this.fury);this.v<D&&(this.v+=(D-this.v)*1.5*t+9*t)}}let w=!a&&this.ground&&Math.abs(m)>s?-Math.sign(m)*(bn(Math.abs(m)+.3,r.shape(this.d))-bn(Math.abs(m)-.3,r.shape(this.d)))/.6*13:0;this.vx+=(this.steer*(a?15*mn(this.v/25,0,1):23)+w*.55-this.vx)*(this.ground?7:3.2)*t,this.d+=this.v*t,this.x+=this.vx*t+(S<=o?r.curve(this.d)-r.curve(S):0);let P=a?(c=>(cn-1-this.W)*(1-c)+1.5*c)(this.near?$d((this.d-r.boss+150)/75):0):r.room(this.d,this.W),y=r.cx(this.d);Math.abs(this.x-y)>P&&(this.x=y+Math.sign(this.x-y)*P,this.vx=0),this.spin+=this.v*t/this.R;let M=r.y(this.x,this.d);r.normal(this.x,this.d,this.n);let C=!a&&M!=null&&Math.abs(this.x-y)>s-this.W?Math.min(1,(Math.abs(this.x-y)-s+this.W)/3)*this.W*this.W/(2*r.shape(this.d).R):0,_=M==null?-1e9:M+this.R/Math.max(.6,this.n.y)+C,b=this.y;if(this.vy-=Wd*t,this.y+=this.vy*t,this.y<=_){let c=mn((_-b)/t,-60,40),v=c-this.vy;this.y=_,!this.ground&&this.air>.18&&this.emit("land",{hit:v,big:this.d>o}),this.vy=Math.min(c,this.boost?18:10),this.ground=!0,this.air=0,this.phase==="fly"&&(this.phase="deck",this.E0=this.E=this.v*.58*(this.tons/qd(r.L.n))**.6,this.cruise=ei(24,Math.max(56,this.v*.9),this.fury),this.goal=Kd(this.fury),this.near=this.goal>Zt,this.miss=mn(2.6-(this.E0-26)*.085,.5,2.6),this.stopD=this.near?r.boss-this.miss-this.R:this.spot(this.goal),this.brake=Math.max(ei(7,11,this.fury),this.v*this.v/2/Math.max(1,this.stopD-this.d)))}else this.air+=t,this.air>.06&&(this.ground=!1);this.phase==="run"&&this.d>o&&(this.phase="fly",this.fury=oo(this.hitRate()),this.v=mn(this.v,ei(36,44,this.fury),ei(42,76,this.fury)),this.vy=mn(this.vy,8,13.5),this.ground=!1,this.emit("launch",{})),this.phase==="deck"&&this.deck(t),this.ground&&!this.near&&(this.comboT-=t)<0&&this.combo&&(this.combo=0);let f=this.y-this.R;for(let c of this.cars){if(c.state)continue;let v=c.d-this.d;v>14||v<-12||Math.abs(v)<c.ed+this.R*.8&&Math.abs(c.x-this.x)<this.W+c.ex-.25&&f<c.y+c.K.h*.85+(Math.abs(this.x-y)>s?1.5:0)&&this.hit(c)}for(let c of this.walls)if(!c.state&&this.d+this.R*.8>c.d&&this.d<c.d+3&&Math.abs(c.x-this.x)<c.hw+this.W-.3&&f<c.y+c.h){c.state=1;let v=this.tons>=c.need;v?(this.coins+=8*yr(this.up),this.v*=.95):(this.v*=.4,this.tons=Math.max(ti(this.up)*.8,this.tons*.92),this.combo=0),this.emit("wall",{w:c,ok:v})}for(let c of this.loot)!c.got&&Math.abs(c.d-this.d)<this.R+.8&&Math.abs(c.x-this.x)<this.W+1&&Math.abs(c.y-this.y)<this.R+1.8&&(c.got=!0,this.got++,this.coins+=2*yr(this.up),this.emit("coin",{o:c,n:this.got}));for(let c of this.pads)!c.got&&this.ground&&Math.abs(c.d-this.d)<3.5&&Math.abs(c.x-this.x)<this.W+1.8&&(c.got=!0,this.v=Math.min(66,this.v+11),this.emit("pad",{o:c}));this.movers(t)}spot(n){let t=this.track,r=An[Ci[n]];return t.row0+(n-1)*t.rowGap+Math.min(t.numAt,r?t.rowGap-r.hl-wr(this.tons+12)*.8-.4:99)}deck(n){let t=this.track,r=Math.floor(mn((this.d+this.R*.6-t.row0-3.5)/t.rowGap+1,0,Zt+2));for(;this.row<r&&this.row<Zt;)this.row++,this.emit("row",{r:this.row,mult:Fn[this.row-1]});let o=this.left=(this.near?t.boss-this.miss-this.R:this.stopD)-this.d;this.v=Math.min(this.v+(this.cruise-this.v)*(this.cruise>this.v?2:.9)*n,Yd(o,this.brake)),!this.endV&&this.d>=t.row0&&(this.endV=this.v),this.near&&o<16&&!this.tease&&(this.tease=!0,this.emit("tease",{})),o<.01&&(this.v=0,this.near?(this.miss=t.boss-this.R-this.d,this.emit("short",{m:this.miss})):this.emit("stop",{r:this.row,mult:Fn[this.row-1]}),this.finish())}finish(){this.phase="over";let n=this.total?this.crushed/this.total:1;this.result={pct:n,stars:n>=.8?3:n>=.55?2:n>=.25?1:0,crushed:this.crushed,total:this.total,mult:this.row?Fn[this.row-1]:1,coins:Math.round(this.coins),paid:Math.round(this.coins*(this.row?Fn[this.row-1]:1)),tons:Math.round(this.tons),best:this.best,miss:this.near?this.miss:null},this.emit("over",{r:this.result})}movers(n){for(let t of this.cars){if(t.state||!t.move)continue;let r=t.d-this.d;if(r>220||r<-20)continue;let o=this.track;if(t.move==="flee")r<75&&(t.go=Math.min(1,(t.go??0)+n*.8)),t.go&&t.d<Math.min(o.len-130,(o.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.42*n,t.x=o.cx(t.d)+t.u);else{let m=this.t*t.rate+t.ph;t.x=o.cx(t.d)+Math.sin(m)*t.amp,t.yaw=Math.cos(m)>0?-Math.PI/2:Math.PI/2}this.track.normal(t.x,t.d,t.n),t.y=o.y(t.x,t.d);let a=Math.abs(Math.sin(t.yaw)),s=Math.abs(Math.cos(t.yaw));t.ex=s*t.K.hw+a*t.K.hl,t.ed=a*t.K.hw+s*t.K.hl}}};var lo=[{id:"weight",name:"Weight"},{id:"speed",name:"Speed",max:26},{id:"money",name:"Income"}],Cr=(e,n)=>e==="speed"&&n>=26?1/0:Math.round((e==="money"?80:60)*1.26**n/5)*5,ri=[{id:"steel",name:"Steel coil",price:0,dot:"#4a5561"},{id:"road",name:"Road roller",price:800,dot:"#ff8a00"},{id:"spike",name:"Spike drum",price:2500,dot:"#8c1d1d"},{id:"gear",name:"Giant gear",price:6e3,dot:"#1f7a8c"},{id:"gold",name:"Gold coil",price:15e3,dot:"#ffc21a"},{id:"lava",name:"Lava roll",price:4e4,dot:"#ff3d00"}];var dt={},Ye=ln(77);function Ot(e,n,t,r,o=!0){let a=document.createElement("canvas");a.width=e,a.height=n,t(a.getContext("2d"),e,n);let s=new d.CanvasTexture(a);return o&&(s.colorSpace=i.SRGBColorSpace),s.anisotropy=8,r&&(s.wrapS=s.wrapT=i.RepeatWrapping),s.userData.keep=!0,s}var Di=(e,n="#fff",t=256,r=128,o="#14171c")=>Ot(t,r,a=>{a.font=`${r*.78}px Stencil, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",o&&(a.lineWidth=r*.16,a.strokeStyle=o,a.strokeText(e,t/2,r*.54,t-24)),a.fillStyle=n,a.fillText(e,t/2,r*.54,t-24)});function co(){dt.ramp=Ot(1024,1024,(r,o,a)=>{r.fillStyle="#e9e4da",r.fillRect(0,0,o,a);for(let s=0;s<16;s++)r.fillStyle=`rgba(${Ye()<.5?"120,104,84":"255,255,250"},${.03+Ye()*.07})`,r.fillRect(s%4*256,(s>>2)*256,256,256);for(let s=0;s<2600;s++)r.fillStyle=`rgba(70,56,40,${Ye()*.07})`,r.fillRect(Ye()*o,Ye()*a,1+Ye()*3,2+Ye()*26);for(let s=0;s<22;s++){r.strokeStyle=`rgba(40,34,30,${.08+Ye()*.16})`,r.lineWidth=2+Ye()*7;let m=Ye()*o,S=Ye()*a,w=(Ye()-.5)*160;r.beginPath(),r.moveTo(m,S),r.quadraticCurveTo(m+w,S+120,m+w*.6,S+200+Ye()*300),r.stroke()}r.strokeStyle="rgba(70,54,40,.55)",r.lineWidth=4;for(let s=0;s<=4;s++)r.beginPath(),r.moveTo(s*256,0),r.lineTo(s*256,a),r.moveTo(0,s*256),r.lineTo(o,s*256),r.stroke();r.fillStyle="rgba(50,40,30,.6)";for(let s=0;s<4;s++)for(let m=0;m<4;m++)for(let[S,w]of[[14,14],[242,14],[14,242],[242,242]])r.beginPath(),r.arc(m*256+S,s*256+w,4,0,7),r.fill()},!0);let e=(r,o,a,s,m,S)=>{r.fillStyle=s,r.fillRect(0,0,o,a);for(let w=0;w<700;w++)r.fillStyle=Ye()<.5?m:S,r.globalAlpha=Ye()*.16,r.fillRect(Ye()*o,Ye()*a,1+Ye()*4,40+Ye()*400);r.globalAlpha=1},n=(r,o,a,s,m)=>{r.save(),r.fillStyle=m,r.font=`${a*.2}px Stencil, sans-serif`,r.textAlign="center",r.textBaseline="middle";for(let S of[.25,.75])r.fillText(s,o/2,a*S,o*.76);r.restore()};dt.steel=Ot(512,1024,(r,o,a)=>{e(r,o,a,"#7b8791","#20262c","#dfe8ee");for(let s=0;s<5;s++)r.fillStyle=`rgba(${s%2?"20,26,32":"225,235,242"},.22)`,r.fillRect(0,a*(.08+s*.2),o,26+Ye()*40);r.fillStyle="#171b20",r.fillRect(0,a*.5-5,o,10),n(r,o,a,"HEAVY","rgba(255,255,255,.8)")}),dt.road=Ot(512,1024,(r,o,a)=>{e(r,o,a,"#ff8a00","#8a3b00","#ffd08a"),r.fillStyle="#1a1c20";for(let s=-a;s<a*2;s+=170)r.beginPath(),r.moveTo(0,s),r.lineTo(o/2,s+90),r.lineTo(o,s),r.lineTo(o,s+70),r.lineTo(o/2,s+160),r.lineTo(0,s+70),r.fill()}),dt.spike=Ot(256,512,(r,o,a)=>e(r,o,a,"#a32222","#260606","#ff8d7a")),dt.gear=Ot(256,512,(r,o,a)=>{e(r,o,a,"#24a0b4","#062a33","#b9f4ff")}),dt.gold=Ot(512,1024,(r,o,a)=>{e(r,o,a,"#ffc12e","#a35b00","#fff3c0"),r.fillStyle="rgba(120,60,0,.7)",r.fillRect(0,a/2-5,o,10),n(r,o,a,"SOLID GOLD","rgba(122,62,0,.75)")});let t=(r,o,a,s,m)=>{r.fillStyle=s,r.fillRect(0,0,o,a),r.strokeStyle=m,r.lineCap="round";let S=ln(9);for(let w=0;w<46;w++){let P=S()*o,y=S()*a,M=S()*6;r.lineWidth=3+S()*9,r.beginPath(),r.moveTo(P,y);for(let C=0;C<7;C++)M+=(S()-.5)*1.9,P+=Math.cos(M)*34,y+=Math.sin(M)*34,r.lineTo(P,y);r.stroke()}};dt.lava=Ot(512,1024,(r,o,a)=>t(r,o,a,"#221a19","#ff6a1f")),dt.lavaE=Ot(512,1024,(r,o,a)=>t(r,o,a,"#000","#ff5a10")),dt.face=Ot(512,512,(r,o)=>{let a=o/2;r.fillStyle="#b9b4a9",r.fillRect(0,0,o,o);for(let s=60;s<a;s+=3)r.strokeStyle=`rgba(${Ye()<.6?"60,58,54":"245,242,232"},${.2+Ye()*.45})`,r.lineWidth=1+Ye()*2,r.beginPath(),r.arc(a+(Ye()-.5)*3,a+(Ye()-.5)*3,s,0,7),r.stroke();r.strokeStyle="#23282e",r.lineWidth=9;for(let s=0;s<4;s++){let m=s*Math.PI/2+.5;r.beginPath(),r.moveTo(a+Math.cos(m)*70,a+Math.sin(m)*70),r.lineTo(a+Math.cos(m)*a,a+Math.sin(m)*a),r.stroke()}}),dt.pad=Ot(128,192,(r,o,a)=>{r.fillStyle="#0a7cff",r.fillRect(0,0,o,a),r.strokeStyle="#fff",r.lineWidth=18,r.lineJoin="round";for(let s=34;s<a;s+=62)r.beginPath(),r.moveTo(24,s+24),r.lineTo(o/2,s-18),r.lineTo(o-24,s+24),r.stroke()}),dt.brick=Ot(512,256,(r,o,a)=>{r.fillStyle="#d9c9b8",r.fillRect(0,0,o,a);for(let s=0;s<8;s++)for(let m=-1;m<8;m++){let S=150+Ye()*50;r.fillStyle=`rgb(${S+20},${S*.42},${S*.32})`,r.fillRect(m*64+s%2*32+3,s*32+3,58,26)}}),dt.lot=Ot(512,512,(r,o,a)=>{r.fillStyle="#5a6068",r.fillRect(0,0,o,a);for(let s=0;s<4e3;s++)r.fillStyle=`rgba(${Ye()<.5?"20,24,30":"190,196,204"},${Ye()*.14})`,r.fillRect(Ye()*o,Ye()*a,2,2)},!0),dt.win=Ot(128,256,(r,o,a)=>{r.fillStyle="#10131f",r.fillRect(0,0,o,a);for(let s=6;s<a;s+=16)for(let m=6;m<o;m+=15)Ye()<.55&&(r.fillStyle=["#ffd98a","#fff3cf","#8fd4ff","#ff9ec7"][Math.floor(Ye()*4)],r.globalAlpha=.35+Ye()*.65,r.fillRect(m,s,9,9),r.globalAlpha=1)},!0)}var Zd=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0}],Qt=(e,n)=>new d.MeshLambertMaterial({color:e,...n}),It=e=>Ht(e.map(n=>n.index?n.toNonIndexed():n)),Ii=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Qd(e,n,t,r){let o=(v,F,D)=>{let L=[],T=[],l=[],h=v[0].length;v.forEach((x,I)=>x.forEach((A,g)=>{if(L.push(...A),T.push(...F?F(g,I):[0,0]),I&&g){let N=(I-1)*h+g-1,G=N+1,H=N+h,B=H+1;D?l.push(N,H,G,G,H,B):l.push(N,G,H,G,B,H)}}));let E=new i.BufferGeometry;return E.setAttribute("position",new i.Float32BufferAttribute(L,3)),E.setAttribute("uv",new i.Float32BufferAttribute(T,2)),E.setIndex(l),E.computeVertexNormals(),E},a=(v,F,D=0)=>[e.cx(F)+v,e.yAt(F)+D,-F],S=new d.MeshLambertMaterial({map:dt.ramp,color:t.ramp}),w=Qt(3881532,{side:i.DoubleSide}),P=Qt(2895411),y=Qt(2303274,{side:i.DoubleSide}),M=[],C=[];for(let v of e.pieces){let F=v.s.edge,D=bn(F,v.s),L=A=>bn(A,v.s),T=[],l=[];for(let A=9;A>0;A--)T.push(-v.s.flat-v.s.wall*A/9);for(let A=-3;A<=3;A++)T.push(v.s.flat*A/3);for(let A=1;A<=9;A++)T.push(v.s.flat+v.s.wall*A/9);let h=[0];for(let A=1;A<T.length;A++)h.push(h[A-1]+Math.hypot(T[A]-T[A-1],L(T[A])-L(T[A-1])));let E=v.a+(v.a>0?.001:0);for(let A=E;A<v.b-1;A+=3)l.push(A);l.push(v.b);for(let A=0;A<l.length-1;A+=40){let g=l.slice(A,A+40+1);if(g.length<2)break;let N=new i.Mesh(It([o(g.map(H=>T.map(B=>a(B,H,L(B)))),(H,B)=>[h[H]/16,g[B]/16]),...[-1,1].map(H=>o(g.map(B=>[a(H*F,B,D),a(H*(F+1.6),B,D)]),(B,W)=>[B*.1,g[W]/16],H<0))]),S);N.receiveShadow=!0,n.add(N),n.add(new i.Mesh(It([...[-1,1].map(H=>o(g.map(B=>[a(H*(F+1.6),B,D),a(H*(F+1.6),B,-2.4)]),null,H<0)),o(g.map(H=>[a(-F-1.6,H,-2.4),a(F+1.6,H,-2.4)]),null,!0)]),w));let G=[];for(let H of[-1,1]){for(let B=A?1:0;B<g.length;B++)if((A+B)%2===0||g[B]===v.b){let W=a(H*(F+1),g[B],D+.85);G.push(new i.BoxGeometry(.24,1.8,.24).translate(...W))}for(let B=1;B<g.length;B++)for(let W of[.8,1.6]){let q=a(H*(F+1),g[B-1],D+W),ee=a(H*(F+1),g[B],D+W),se=ee[0]-q[0],Se=ee[1]-q[1],Ce=ee[2]-q[2],j=Math.hypot(se,Se,Ce);G.push(new i.BoxGeometry(.14,.26,j).rotateX(Math.asin(-Se/-j)*1).rotateY(Math.atan2(-se,-Ce)).translate((q[0]+ee[0])/2,(q[1]+ee[1])/2,(q[2]+ee[2])/2))}}n.add(new i.Mesh(It(G),P))}let x=[-F-1.6,...T,F+1.6],I=A=>L(Math.max(-F,Math.min(F,A)));for(let A of[...v.a>0?[E]:[],v.b])M.push(o([x.map(g=>a(g,A,I(g)+.04)),x.map(g=>a(g,A,-2.4))]));v.a>0&&M.push(o([E,E+.7].map(A=>x.map(g=>a(g,A,I(g)+.05))))),C.push(o([v.b-1.6,v.b].map(A=>T.map(g=>a(g,A,L(g)+.06)))))}n.add(new i.Mesh(It(M),y),new i.Mesh(It(C),Qt(16730911)));let _=[];for(let v of e.gaps)for(let F=v.d-40;F<v.d-6;F+=11)for(let D of[-1,1])_.push(o([[a(0,F+4.4,.07),a(D*5.2,F,.07)],[a(0,F+1.4,.07),a(D*5.2,F-3,.07)]]));_.length&&n.add(new i.Mesh(It(_),new d.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let b=e.pads.map(v=>o([-3,-1,1,3].map(F=>[-1,-.33,.33,1].map(D=>[v.x+D*2.2,e.y(v.x+D*2.2,v.d+F)+.09,-v.d-F])),(F,D)=>[F/3,D/3]));b.length&&n.add(new i.Mesh(It(b),new d.MeshBasicMaterial({map:dt.pad,side:i.DoubleSide})));let f=r.coins=new d.InstancedMesh(new d.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Qt(16762394,{emissive:9067008}),Math.max(1,e.coins.length));f.frustumCulled=!1,n.add(f);let c=[];for(let v=e.len-Pi;v<e.len-12;v+=13)for(let F of[-1,1])c.push(o([[a(0,v+5,.07),a(F*6.5,v,.07)],[a(0,v+1.8,.07),a(F*6.5,v-3.2,.07)]]));n.add(new i.Mesh(It(c),new d.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let v of e.kicks){let D=[];for(let h=0;h<=8;h++){let E=v.d+v.len*h/8*.999;D.push([-1,-.5,0,.5,1].map(x=>[v.x+x*v.hw,e.y(v.x+x*v.hw*.98,E+.001)+.03,-E]))}let L=h=>[h[0],e.yAt(-h[2])-.4,h[2]],T=new i.Mesh(It([o(D),o([D[8],D[8].map(L)]),...[0,4].map(h=>o(D.map(E=>[E[h],L(E[h])]),null,h===0))]),Qt(16730911,{side:i.DoubleSide}));T.receiveShadow=!0,T.castShadow=!0,n.add(T);let l=[];for(let h=0;h<3;h++){let E=v.d+2.6+h*2.6,x=I=>e.y(v.x,E+I)+.1;for(let I of[-1,1])l.push(o([[[v.x,x(1.5),-E-1.5],[v.x+I*2.2,x(0),-E]],[[v.x,x(.7),-E-.7],[v.x+I*2.2,x(-.8),-E+.8]]]))}n.add(new i.Mesh(It(l),new d.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function jd(e,n,t,r){let o=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],a=[];for(let h=-160;h<=e.d1+950;h+=32)a.push(h);let s=r()*9,m=(h,E)=>{let x=Math.max(0,Math.abs(h)-45),I=Math.sin(h*.021+E*.013+s)*.5+Math.sin(h*.047-E*.029+s*2)*.3+Math.sin(E*.071+h*.09)*.2,A=Math.max(0,E-e.d1-90);return Math.min(x,200)*.17*(1+I)+(x>260?(t.night?20:150)*Math.min(1,(x-260)/60)*(.8+I*.5):0)+I*9+Math.min(1,A/700)*150*(.8+I*.6)},S=h=>e.yAt(Math.min(Math.max(h,0),e.len))-46-Math.max(0,h-e.len)*.03,w=(h,E)=>S(E)+m(h,E),P=[],y=[],M=new i.Color(t.ground),C=new i.Color(t.rock),_=new i.Color,b=(h,E)=>[h+e.cx(E),w(h,E),-E],f=(h,E,x)=>{P.push(...h,...E,...x);let I=E[0]-h[0],A=E[1]-h[1],g=E[2]-h[2],N=x[0]-h[0],G=x[1]-h[1],H=x[2]-h[2],B=A*H-g*G,W=g*N-I*H,q=I*G-A*N,ee=Math.abs(W)/Math.hypot(B,W,q);_.copy(C).lerp(M,Math.max(0,Math.min(1,(ee-.62)*5))).offsetHSL(0,0,(r()-.5)*.035);for(let se=0;se<3;se++)y.push(_.r,_.g,_.b)};for(let h=0;h<a.length-1;h++)for(let E=0;E<o.length-1;E++){let x=b(o[E],a[h]),I=b(o[E+1],a[h]),A=b(o[E],a[h+1]),g=b(o[E+1],a[h+1]);f(x,I,A),f(I,g,A)}let c=new i.BufferGeometry;c.setAttribute("position",new i.Float32BufferAttribute(P,3)),c.setAttribute("color",new i.Float32BufferAttribute(y,3)),c.computeVertexNormals(),n.add(new i.Mesh(c,new d.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let v=new d.Object3D,F=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,D=h=>{let E=-120+r()*(e.d1+800);return[(r()<.5?-1:1)*(h+r()**1.6*330),E]};if(t.kind==="tower"){let h=new i.BoxGeometry(1,1,1).translate(0,.5,0),E=new d.InstancedMesh(h,new d.MeshBasicMaterial({map:dt.win}),F);for(let x=0;x<F;x++){let[I,A]=D(48);v.position.set(I+e.cx(A),w(I,A)-6,-A),v.scale.set(14+r()*16,26+r()*r()*170,14+r()*16),v.rotation.set(0,0,0),v.updateMatrix(),E.setMatrixAt(x,v.matrix),E.setColorAt(x,_.setHSL(.55+r()*.3,.35,.55+r()*.25))}E.frustumCulled=!1,n.add(E);return}let L=(h,E)=>{let x=h.index?h.toNonIndexed():h,I=x.attributes.position.count,A=new Float32Array(I*3);_.set(E);for(let g=0;g<I;g++)_.toArray(A,g*3);return x.setAttribute("color",new i.BufferAttribute(A,3)),x},T=t.kind==="pine"?Ht([L(new d.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([h,E,x])=>[L(new d.ConeGeometry(h,E,7).translate(0,x,0),t.tree),...t.snow?[L(new d.ConeGeometry(h*.72,E*.66,7).translate(0,x+E*.2,0),16777215)]:[]])]):Ht([L(new d.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),L(new d.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),L(new d.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),L(new d.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),L(new d.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),l=new d.InstancedMesh(T,new d.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),F);for(let h=0;h<F;h++){let[E,x]=D(30),I=(t.kind==="pine"?1.1:.9)+r()*1.3;v.position.set(E+e.cx(x),w(E,x)-1,-x),v.rotation.set(0,r()*6,0),v.scale.set(I,I*(.85+r()*.5),I),v.updateMatrix(),l.setMatrixAt(h,v.matrix),l.setColorAt(h,_.setHSL(0,0,.72+r()*.28))}l.frustumCulled=!1,n.add(l)}function fo(e){let n=new d.Group,t=Zd[e.L.world],r=ln(e.L.n*31+2),o={group:n,K:t,walls:[],signs:[],nums:[]};Qd(e,n,t,o),jd(e,n,t,r);let a=[];for(let _=24;_<e.len;_+=48){if(e.gapAt(_))continue;let b=e.shape(_).edge;for(let f of[-1,1])a.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(_)+f*(b-1),e.yAt(_)-46.5,-_));a.push(new i.BoxGeometry(b*2,1.6,1.4).translate(e.cx(_),e.yAt(_)-14,-_))}for(let _=e.d0+14;_<e.d1;_+=48)for(let b of[-1,1])a.push(new i.BoxGeometry(3,90,3).translate(e.endX+b*(cn-4),e.deckY-47,-_));n.add(new i.Mesh(It(a),Qt(t.night?4870008:8091504)));let s=e.d1-e.d0,m=e.endX,S=e.deckY,w=new i.Mesh(new i.PlaneGeometry(cn*2+4,s).rotateX(-Math.PI/2).translate(m,S,-(e.d0+s/2)),Qt(16777215,{map:dt.lot}));{let _=w.geometry.attributes.uv;for(let b=0;b<4;b++)_.setXY(b,_.getX(b)*6,_.getY(b)*s/9)}w.receiveShadow=!0,n.add(w);let P=[];for(let _ of[-1,1])P.push(new i.BoxGeometry(1.4,3,s).translate(m+_*(cn+1.3),S+.4,-(e.d0+s/2)));P.push(new i.BoxGeometry(cn*2+4,2.4,.6).translate(m,S-1.3,-e.d0)),n.add(new i.Mesh(It(P),Qt(16730911)));let y=[new i.PlaneGeometry(cn*2,.3).rotateX(-Math.PI/2).translate(m,S+.03,4.6-e.row0)],M=It([0,-1,1,-2,2].map(_=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(_*9,0,0)));for(let _=0;_<Zt;_++){let b=-(e.row0+_*e.rowGap+e.numAt+3);y.push(new i.PlaneGeometry(cn*2,.3).rotateX(-Math.PI/2).translate(m,S+.03,b));let f=new i.Mesh(M,new d.MeshBasicMaterial({map:Di("x"+Fn[_],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.set(m,S+.05,b+3),f.material.map.userData.keep=!1,o.nums.push(f.material),n.add(f)}n.add(new i.Mesh(It(y),new d.MeshBasicMaterial({color:16777215})));let C=o.boss=new d.Group;{let _=new d.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),b=new i.Mesh(It([new d.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new d.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),_),f=new i.Mesh(It([3,7.5,12].map(F=>new d.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,F,0))),Qt(16730911));b.castShadow=!0;let c=new i.Mesh(new d.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new d.MeshBasicMaterial({map:Di("x5","#14171c",256,128,null),transparent:!0}));c.material.map.userData.keep=!1,c.position.y=9.8;let v=c.clone();v.rotation.y=1.12,C.add(b,f,c,v),C.position.set(m,S,-(e.boss+7)),n.add(C)}for(let _ of e.L.walls){let b=e.cx(_.d)+_.u,f=new i.Mesh(new i.BoxGeometry(_.hw*2,_.h+2,1.3).translate(0,_.h/2-1,0),Qt(16777215,{map:dt.brick}));f.castShadow=f.receiveShadow=!0,f.position.set(b,e.y(b,_.d),-_.d),n.add(f),o.walls.push(f)}return o.sign=(_,b,f,c,v=2.6)=>{let F=Di(_+"T","#ffffff");F.userData.keep=!1;let D=new d.Sprite(new d.SpriteMaterial({map:F,depthTest:!1,transparent:!0,fog:!1}));return D.scale.set(v*2,v,1),D.position.set(b,f,-c),D.renderOrder=8,D.userData.need=_,n.add(D),o.signs.push(D),D},o}function Ui(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var Wt=1382429,oi=1780280,Jd=12831441,Oi=2830392,Ni=16774351,Fi=13832731,_n=-1,ai=(e,n,t)=>e+(n-e)*t;function eu(e,{g:n=.28,taper:t=.84,pillars:r=1.15,glassTo:o=99,step:a=.3,bed:s}={}){let m=[];for(let _=0;_<e.length-1;_++){let b=Math.max(1,Math.round((e[_+1][0]-e[_][0])/a));for(let f=0;f<b;f++)m.push(e[_].map((c,v)=>ai(c,e[_+1][v],f/b)))}m.push(e.at(-1));let S=([_,b,f,c,v])=>{let F=f>b+.02,D=v*t,L=[[0,n],[c*.8,n],[c,n+.12],[c*1.015,ai(n,b,.55)],[c*.985,b-.07],[c*.93,b]];return F?L.push([ai(c*.93,v,.9),b+.015],[ai(v,D,.5),ai(b,f,.5)],[D,f-.07],[D*.9,f],[0,f+.02]):L.push([c*.8,b+.015],[c*.6,b+.025],[c*.4,b+.03],[c*.2,b+.035],[0,b+.04]),L.map(([T,l])=>[T,l,_]).concat(L.slice(1,-1).reverse().map(([T,l])=>[-T,l,_]))},w=m.map(S),P=w[0].length,y=[],M=[],C=(_,b,f,c)=>{y.push(..._,...b,...f),M.push(c,c,c)};for(let _=0;_<w.length-1;_++){let[b,f,c]=m[_],[v,F,D]=m[_+1],L=c>f+.3&&D>F+.3,T=Math.abs(D-c)/(v-b)>.32,l=(b+v)/2,h=Math.abs((l/r%1+1)%1-.5)<.13;for(let E=0;E<P;E++){let x=w[_][E],I=w[_][(E+1)%P],A=w[_+1][E],g=w[_+1][(E+1)%P],N=E<P/2?E:P-1-E,G=_n;N===0||N===1?G=Wt:N>=6&&T&&(c>f+.02||D>F+.02)?G=(N>=8||L,oi):(N===6||N===7)&&L&&!h&&l<o?G=oi:s&&N>=6&&l>s&&!L&&(G=Wt),C(x,I,A,G),C(I,g,A,G)}}for(let[_,b]of[[0,0],[w.length-1,1]]){let f=w[_],c=[0,(f[0][1]+f[10][1])/2,f[0][2]];for(let v=0;v<P;v++){let F=f[v],D=f[(v+1)%P];b?C(c,F,D,_n):C(c,D,F,_n)}}return{pos:y,col:M}}var uo=()=>({geos:[],cols:[]}),si=(e,n,t)=>{let r=n.index?n.toNonIndexed():n;e.geos.push(r),e.cols.push(new Array(r.attributes.position.count).fill(t))},Xe=(e,n,t,r,o,a,s,m,S=1,w=1,P=1)=>si(e,new i.BoxGeometry(t,r,o,S,w,P).translate(a,s,m),n),fn=(e,n,t)=>{let{pos:r,col:o}=eu(n,t),a=r.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(r,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(a*6),2)),e.geos.push(Xa(s,.6)),e.cols.push(o)};function On(e,{w:n,hl:t,nose:r,tail:o,belt:a,doors:s=[],sill:m=.42}){for(let S of[-1,1]){Xe(e,Ni,n*.46,.13,.08,S*n*.66,r-.13,-t+.01),Xe(e,Fi,n*.44,.14,.08,S*n*.68,o-.16,t-.01);for(let w of s)Xe(e,Wt,.02,a-m,.03,S*(n*1.012),(a+m)/2,w);Xe(e,_n,.2,.14,.12,S*(n+.1),a+.08,(s[0]??-.6)+.08);for(let w of s.slice(1))Xe(e,Oi,.03,.04,.2,S*n*1.02,a-.15,w-.2)}Xe(e,Oi,n*1,.16,.1,0,r-.32,-t-.01,4);for(let S of[-t,t])Xe(e,Wt,n*1.9,.16,.14,0,.38,S,6);Xe(e,15921902,.5,.12,.03,0,.42,t+.08),Xe(e,15921902,.5,.12,.03,0,.42,-t-.08)}function dn(e,n,t,r,o,a=.24){for(let s of o)for(let m of[-1,1])si(e,new d.CylinderGeometry(r+.08,r+.08,.06,14).rotateZ(Math.PI/2).translate(m*(t-.005),r+.03,s),Wt),si(n,new d.CylinderGeometry(r,r,a,14).rotateZ(Math.PI/2).translate(m*(t-a/2+.05),r,s),Wt),si(n,new d.CylinderGeometry(r*.62,r*.62,.03,7).rotateZ(Math.PI/2).translate(m*(t+.06),r,s),Jd)}var tu={hatch(e,n){fn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),On(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),dn(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){fn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),On(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),dn(e,n,.98,.35,[-1.45,1.4])},sport(e,n){fn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),On(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Xe(e,Wt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Xe(e,Wt,.06,.26,.2,t*.62,.97,2.05);dn(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){fn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),On(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Xe(e,Oi,.06,.06,2.1,t*.7,1.86,.65,1,1,6);dn(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){fn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),On(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Xe(e,_n,.1,.2,2,t*.97,1.22,1.62,1,1,7);Xe(e,_n,2,.2,.1,0,1.22,2.6,6),dn(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){fn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),On(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Xe(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);dn(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){fn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),On(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),dn(e,n,1,.36,[-3.1,3.05])},bus(e,n){fn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Xe(e,oi,2.3,1.25,.05,0,2,-5.22,5,3),Xe(e,oi,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Xe(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Xe(e,Ni,.4,.2,.06,t*.9,.85,-5.22),Xe(e,Fi,.3,.3,.06,t*1,1,5.22),Xe(e,Wt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Xe(e,Wt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Xe(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);dn(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){fn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Xe(e,Wt,1,.24,7,0,.72,.8,3,1,18);let t=(r,o,a,s)=>si(e,new d.CylinderGeometry(r,r,o,18,Math.max(1,Math.round(o/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,a),s);t(1.08,6.4,1.05,14278371);for(let r of[-1.4,1.05,3.5])t(1.1,.34,r,14753053);for(let r of[-1,1])Xe(e,16756736,.03,.62,.62,r*1.1,1.85,0),Xe(e,Ni,.36,.16,.06,r*.8,.95,-4.43),Xe(e,Fi,.3,.16,.06,r*.8,.8,4.3);dn(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){fn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Xe(e,Wt,1.6,.4,7.4,0,1.1,.1,4,1,18),Xe(e,_n,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Xe(e,_n,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let r of[-1,1])Xe(e,Oi,.08,1.5,.14,r*1.58,2.3,-.8+t*1.12,1,4);Xe(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Xe(e,Ni,.4,.2,.06,t*1,1.3,-4.02),Xe(e,Fi,.3,.2,.06,t*1.1,1.4,4.08);dn(e,n,1.6,.85,[-2.7,1.2,3],.55)}},po={},Lr={},nu=new i.Color,iu=(e,n,t,r)=>{let o=Math.sin(e*12.99+n*78.23+t*37.72+r*11.3)*43758.5453;return(o-Math.floor(o))*2-1};function ho(e,n){let t=e+n;if(Lr[t])return Lr[t];let r=po[e];if(!r){let s=uo(),m=uo();tu[e](s,m);let S=Ht([...s.geos,...m.geos]),w=s.cols.flat().length,P=[...s.cols.flat(),...m.cols.flat()],y=S.attributes.position,M=new Float32Array(y.count*3);for(let C=0;C<y.count;C++){let _=Math.round(y.getX(C)*20)/20,b=Math.round(y.getY(C)*20)/20,f=Math.round(y.getZ(C)*20)/20;for(let c=0;c<3;c++)M[C*3+c]=iu(_,b,f,c+1)}r=po[e]={geo:S,cols:P,body:w,N:M}}let o=new i.BufferGeometry,a=new Float32Array(r.cols.length*3);return r.cols.forEach((s,m)=>nu.set(s===_n?n:s).toArray(a,m*3)),o.setAttribute("position",r.geo.attributes.position),o.setAttribute("normal",r.geo.attributes.normal),o.setAttribute("color",new i.BufferAttribute(a,3)),o.boundingSphere=new d.Sphere(new i.Vector3(0,An[e].h/2,0),An[e].hl*1.6+2),o.userData={body:r.body,N:r.N,keep:!0},Lr[t]=o}var li=new i.Vector3,Pr=new i.Vector3,ci=new i.Vector3,Bi=new d.Quaternion;function Dr(e,n){let t=e.geometry,r=new i.BufferGeometry;r.setAttribute("position",t.attributes.position.clone()),r.attributes.position.setUsage(d.DynamicDrawUsage),r.setAttribute("normal",t.attributes.normal),r.setAttribute("color",t.attributes.color),r.boundingSphere=t.boundingSphere.clone(),r.boundingSphere.radius+=2,r.setDrawRange(0,t.userData.body),e.userData.src=t,e.userData.cap=new Float32Array(t.userData.body).fill(99),e.geometry=r,e.material=n}function mo(e,n){let t=e.userData,r=t.src.attributes.position.array,o=t.src.userData.N,a=t.cap,s=e.geometry.attributes.position.array,m=a.length;Bi.copy(e.quaternion).invert(),li.copy(n.p).sub(e.position).applyQuaternion(Bi),Pr.copy(n.axis).applyQuaternion(Bi),ci.copy(n.fwd).applyQuaternion(Bi);let S=n.R,w=S*S,P=n.W,y=li.y-S,M=0;for(let C=0,_=0;C<m;C++,_+=3){let b=r[_],f=r[_+1],c=r[_+2],v=b-li.x,F=c-li.z,D=Math.abs(v*Pr.x+F*Pr.z),L=v*ci.x+F*ci.z;if(D<P+.9&&L<S&&L>-S*1.6){let E=L<=0?y:li.y-Math.sqrt(w-L*L);D>P&&(E+=(D-P)*2.4),E=Math.max(E,.04+f*.13+(o[_+1]+1)*.045*Math.min(1.6,f)),E<a[C]&&(a[C]=E)}let T=L>S*.4&&L<S+6&&D<P+1&&y<1?Math.min(.9,(L-S*.4)*.17):0,l=Math.min(f+T,a[C]),h=f>.15?Math.max(0,1-l/f):0;M+=h,s[_]=b*(1+.2*h)+o[_]*.24*h+ci.x*.3*h,s[_+1]=l,s[_+2]=c*(1+.13*h)+o[_+2]*.24*h+ci.z*.3*h}return e.geometry.attributes.position.needsUpdate=!0,M/m}function Ir(e,n,t=0){let r=e.userData,o=e.geometry.attributes.position.array,a=r.src.userData.N,s=r.cap.length;for(let m=0,S=0;m<s;m++,S+=3){let w=n*(t?Math.max(.35,1+t*o[S]):1);o[S]=o[S]*(1-.1*w)+a[S]*.17*w,o[S+1]=o[S+1]*(1-.2*w)+a[S+1]*.15*w,o[S+2]=o[S+2]*(1-.07*w)+a[S+2]*.17*w}e.geometry.attributes.position.needsUpdate=!0}var _o={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function Ur(e){let n=_o[e]??_o.steel,t=new d.Group,r=new d.Group;t.add(r);let o=(b,f)=>{let c=new i.Mesh(b,f);return c.castShadow=!0,r.add(c),c},a=new d.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let b=a.attributes.uv;for(let f=0;f<b.count;f++)b.setXY(f,1-b.getY(f),b.getX(f))}o(a,new d.MeshStandardMaterial({map:dt[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:dt[n.glow],emissiveIntensity:1.6}:{}}));let s=[];for(let b of[-1,1])s.push(new d.CylinderGeometry(b>0?.965:1,b>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-b*.985,0,0));if(e==="steel"||e==="gold")for(let b of[-.55,.55])s.push(new d.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(b,0,0));o(Ht(s),new d.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let m=new d.RingGeometry(.3,.97,48,1);if(o(Ht([1,-1].map(b=>m.clone().rotateY(b*Math.PI/2).translate(b,0,0))),new d.MeshStandardMaterial({map:dt.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),o(new d.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new d.MeshStandardMaterial({color:1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let b=[];for(let f=0;f<6;f++)for(let c=0;c<14;c++)b.push(new d.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((c+f%2/2)/14*Math.PI*2).translate(-.8+f*.32,0,0));o(Ht(b),new d.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let b=[];for(let f=0;f<18;f++)b.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(f/18*Math.PI*2));o(Ht(b),new d.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let S=130,w=new i.BoxGeometry(.34,.035,.42,3,1,4),P=w.attributes.position;for(let b=0;b<P.count;b++){let f=P.getZ(b),c=P.getX(b),v=1.028+P.getY(b)+Math.sin(c*23+f*17)*.012;P.setXYZ(b,c+Math.sin(f*19)*.03,Math.cos(f)*v,Math.sin(f)*v)}let y=new d.InstancedMesh(w,new d.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),S);y.count=0,y.frustumCulled=!1,y.castShadow=!0,r.add(y);let M=new d.Object3D,C=new i.Color,_=0;for(let b=0;b<S;b++)y.setColorAt(b,C.set(16777215));return t.userData={spin:r,clear(){_=0,y.count=0},stick(b,f,c){let v=_++%S;M.position.set(Math.max(-.8,Math.min(.8,f)),0,0),M.rotation.set(c,0,0),M.scale.set(.5+Math.random()*.9,1+Math.random()*.012,1),M.updateMatrix(),y.setMatrixAt(v,M.matrix),y.setColorAt(v,C.set(b)),y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0,y.count=Math.min(S,_)}},t}function go(e){let t=new d.InstancedBufferGeometry,r=new i.PlaneGeometry(1,1);t.index=r.index,t.setAttribute("position",r.attributes.position);let o=new Float32Array(420*4),a=new Float32Array(420*4),s=new Float32Array(420*2),m=(g,N,G)=>{let H=new d.InstancedBufferAttribute(N,G);return H.setUsage(d.DynamicDrawUsage),t.setAttribute(g,H),H},S=m("ip",o,4),w=m("ic",a,4),P=m("ix",s,2);t.instanceCount=420;let y=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));y.frustumCulled=!1,y.renderOrder=5,e.add(y);let M=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),C=0,_=260,b=new d.InstancedMesh(new i.BoxGeometry(.07,.07,1),new d.MeshBasicMaterial({toneMapped:!1}),_);b.frustumCulled=!1,e.add(b);let f=Array.from({length:_},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),c=0,v=new d.Object3D,F=new i.Color,D=new i.Vector3;for(let g=0;g<_;g++)b.setColorAt(g,F.set(16777215));let L=new i.BoxGeometry(1,.07,.8,4,1,3),T=L.attributes.position;for(let g=0;g<T.count;g++){let N=T.getX(g),G=T.getZ(g);T.setY(g,T.getY(g)+.16*Math.sin(N*4+G*3)+.1*Math.cos(G*7))}let l=new d.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),h=g=>new d.MeshStandardMaterial({metalness:.3,roughness:.45,...g}),E=(g,N,G,H,B)=>{let W=new d.InstancedMesh(g,N,G);W.frustumCulled=!1,W.castShadow=!0,e.add(W);for(let q=0;q<G;q++)W.setColorAt(q,F.set(16777215));return{mesh:W,rad:H,bounce:B,i:0,a:Array.from({length:G},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new d.Euler,w:new i.Vector3,s:1}))}},x={wheel:E(l,h({color:2369582,roughness:.9}),60,.42,.62),plate:E(L,h({flatShading:!0}),130,.12,.35),glass:E(new d.TetrahedronGeometry(.16),h({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),brick:E(new i.BoxGeometry(.9,.42,.5),h({metalness:0,roughness:.9}),110,.22,.3)},I=g=>(Math.random()-.5)*2*g,A={puff(g,N,G,H,B,W,{to:q=W,add:ee=0,a:se=.8,up:Se=0}={}){let Ce=M[C++%420];Ce.p.copy(g),Ce.v.copy(N),Ce.life=Ce.max=G,Ce.s=H,Ce.g=B,Ce.c.set(W),Ce.c2.set(q),Ce.add=ee,Ce.a=se,Ce.up=Se,Ce.r=Math.random()*6},spark(g,N,G,H,B=16760906){for(let W=0;W<N;W++){let q=f[c%_];q.p.copy(g),q.v.set(I(1),Math.random()*.9,I(1)).normalize().multiplyScalar(G*(.3+Math.random()*.8)).add(H),q.life=.35+Math.random()*.5,b.setColorAt(c%_,F.set(B)),c++}b.instanceColor.needsUpdate=!0},junk(g,N,G,H,B,W=1){let q=x[g],ee=q.i++%q.a.length,se=q.a[ee];se.p.copy(N),se.v.set(G.x+I(H),G.y+Math.random()*H,G.z+I(H)),se.w.set(I(14),I(10),I(14)),se.r.set(I(3),I(3),I(3)),se.life=3.2,se.s=W,B!=null&&(q.mesh.setColorAt(ee,F.set(B)),q.mesh.instanceColor.needsUpdate=!0)},fire(g,N,G=1){let H=new i.Vector3;for(let B=0;B<9*G;B++)D.set(I(6),4+Math.random()*9,I(6)).addScaledVector(N,.75),H.set(I(2.6*G),Math.random()*2,I(2.6*G)).add(g),A.puff(H,D,1+Math.random()*.9,1.6*G,4.5*G,5722187,{to:10130574,a:.32,up:3});for(let B=0;B<18*G;B++)D.set(I(1),Math.random()*1.1,I(1)).normalize(),H.copy(D).multiplyScalar(Math.random()*1.7*G).add(g),D.multiplyScalar(5+Math.random()*12).add(N),A.puff(H,D,.4+Math.random()*.5,1.2*G,2.6*G,B%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(g,N){for(let G=0;G<420;G++){let H=M[G];if(H.life>0){H.life-=g;let B=Math.max(0,H.life/H.max);H.v.multiplyScalar(Math.exp(-1.8*g)),H.v.y+=H.up*g,H.p.addScaledVector(H.v,g),F.copy(H.c2).lerp(H.c,B),o[G*4]=H.p.x,o[G*4+1]=H.p.y,o[G*4+2]=H.p.z,o[G*4+3]=H.s+H.g*(1-B),a[G*4]=F.r,a[G*4+1]=F.g,a[G*4+2]=F.b,a[G*4+3]=H.a*Math.min(1,B*2),s[G*2]=H.r+(1-B),s[G*2+1]=H.add}else o[G*4+3]=0}S.needsUpdate=w.needsUpdate=P.needsUpdate=!0;for(let G=0;G<_;G++){let H=f[G];H.life>0?(H.life-=g,H.v.y-=24*g,H.p.addScaledVector(H.v,g),v.position.copy(H.p),v.lookAt(D.copy(H.p).add(H.v)),v.scale.set(1,1,Math.min(1.6,H.v.length()*.035))):v.scale.setScalar(0),v.updateMatrix(),b.setMatrixAt(G,v.matrix)}b.instanceMatrix.needsUpdate=!0;for(let G in x){let H=x[G];for(let B=0;B<H.a.length;B++){let W=H.a[B];if(W.life>0){W.life-=g,W.v.y-=26*g,W.p.addScaledVector(W.v,g),W.r.x+=W.w.x*g,W.r.y+=W.w.y*g,W.r.z+=W.w.z*g;let q=N.y(W.p.x,-W.p.z);q!=null&&W.p.y<q+H.rad*W.s&&W.p.y>q-6&&(W.p.y=q+H.rad*W.s,W.v.y<0&&(W.v.y*=-H.bounce),W.v.x*=.86,W.v.z*=.86,W.w.multiplyScalar(.72),Math.abs(W.v.y)<1.2&&(W.v.y=0,W.r.x*=.7,W.r.z*=.7)),v.position.copy(W.p),v.rotation.copy(W.r),v.scale.setScalar(W.s*Math.min(1,W.life*2.5))}else v.scale.setScalar(0);v.updateMatrix(),H.mesh.setMatrixAt(B,v.matrix)}H.mesh.instanceMatrix.needsUpdate=!0}},clear(){for(let g of M)g.life=0;for(let g of f)g.life=0;for(let g in x)for(let N of x[g].a)N.life=0}};return A}var we=e=>document.getElementById(e),wt=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),gn=(e,n,t)=>Math.max(n,Math.min(t,e)),et=e=>(Math.random()-.5)*2*e,nn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),vt=new Ri({canvas:we("view"),antialias:!0,powerPreference:"high-performance"});vt.shadowMap.enabled=!0;vt.shadowMap.type=i.PCFShadowMap;vt.toneMapping=i.NoToneMapping;var ht=new d.Scene,je=new i.PerspectiveCamera(60,1,.5,3200),Ro=new i.Mesh(new d.SphereGeometry(2900,32,20),Ii);ht.add(Ro);ht.fog=new d.Fog(16777215,200,1500);var Vi=new d.HemisphereLight(16777215,16777215,1.5),qt=new d.DirectionalLight(16777215,3);qt.castShadow=!0;qt.shadow.mapSize.set(1024,1024);Object.assign(qt.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});qt.shadow.bias=-8e-4;qt.shadow.normalBias=.06;ht.add(Vi,qt,qt.target);var kr=new d.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),Ki=new d.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});kr.userData.keep=Ki.userData.keep=!0;var Ee={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},St="load",pi=!1,Sn=1,Nr=null,at,ft,Y,Xt,Ze,Hn=[],$i=new Set,Bn=[],ui=0,Cn=1,$n=0,Zi=1,gt=0,Ao=0,hi=0,Fr=60,ki=0,yn=0,vo=0,zi=0,mi=wt(),nt=wt(),di=wt(0,-.2,-1),jt=wt(),fi=wt(),vn=wt(0,1,0),We=wt(),Qe=wt(),Wi=wt(),wn=wt(1,0,0),So=wt(0,0,-1),_i=wt(0,1,0),Yn=new d.Quaternion,Eo=new i.Matrix4,en=new d.Object3D,ru=ja(we("view"),()=>{Fe.unlock(),St==="ready"&&!En&&wo()}),Kn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function xn(e,n){let t=we("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let r=document.createElement("small");r.textContent=n,t.append(r)}}function un(e,n){if(!n&&hi-vo<.9)return;vo=hi;let t=we("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",t.offsetWidth,t.classList.add("go")}function pn(e,n){Y.phase!=="deck"&&(n>$n||e<Zi)&&($n=n,Zi=e)}function au(e){let n=Ii.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(We.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.night?1:0,ht.fog.color.set(e.haze),ht.fog.near=e.near*2.4,ht.fog.far=e.far*1.6,Vi.color.set(e.hemi),Vi.groundColor.set(e.bounce),Vi.intensity=e.night?1.5:1.25,qt.color.set(e.sun),qt.intensity=e.night?2.1:3.1;let t=new kn(vt),r=new d.Scene,o=new i.Mesh(new d.SphereGeometry(50,32,20),Ii);r.add(o),n.gnd.value.set(e.ramp).multiplyScalar(.55),Nr?.dispose(),Nr=t.fromScene(r,.03),ht.environment=Nr.texture,ht.environmentIntensity=e.night?1.4:.9,o.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function zr(e){Sn=e,ft&&(ht.remove(ft.group),Ui(ft.group)),at=ao(io(e)),ft=fo(at),ht.add(ft.group),au(ft.K),Hr(),ou()}function ou(){let e=[...Hn,...ft.walls,...ft.signs];for(let t of e)t.visible=!0,t.frustumCulled=!1;let n=Hn[0];n.material=Ki,n.castShadow=!0,vt.render(ht,je),n.material=n.userData.c.gold?Xr:kr,vt.render(ht,je);for(let t of e)t.frustumCulled=!0;Zr(0)}function bo(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(_i,We.set(n.n.x,n.n.y,n.n.z)).multiply(Yn.setFromAxisAngle(_i,n.yaw))}var tn=null,su=Ht([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,r,o])=>{let a=new i.BoxGeometry(e,n,t).translate(0,r,0);return a.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(o),3)),a})),lu=new d.MeshLambertMaterial({vertexColors:!0}),cu=new i.Matrix4().makeScale(0,0,0);function fu(){tn=new d.InstancedMesh(su,lu,Y.cars.length),tn.frustumCulled=!1;for(let e of Y.cars)en.position.set(e.x,e.y,-e.d),en.quaternion.setFromUnitVectors(_i,We.set(e.n.x,e.n.y,e.n.z)).multiply(Yn.setFromAxisAngle(_i,e.yaw)),en.scale.set(e.K.hw*1.9,e.K.h,e.K.hl*1.9),en.updateMatrix(),tn.setMatrixAt(e.i,en.matrix),tn.setColorAt(e.i,du.set(e.color)),e.far=!0;en.quaternion.identity(),ht.add(tn)}var du=new i.Color;function uu(){tn&&(ht.remove(tn),tn.dispose(),tn=null);for(let e of Hn)ht.remove(e),e.userData.src&&e.geometry.dispose();Hn=[],$i.clear(),Bn.length=0}function Wr(){Xt&&(ht.remove(Xt),Ui(Xt)),Xt=Ur(Ee.roll),ht.add(Xt)}function Hr(){uu(),Ze.clear(),Xt.userData.clear(),Y=new ni(at,{...Ee.up}),Ee.heavy&&(Y.tons+=gi),St="ready",ui=0,Cn=1,$n=0,Ao=0,gt=0,ki=yn=0;for(let e of Y.cars){let n=new i.Mesh(ho(e.kind,e.color),e.gold?Xr:kr);n.castShadow=!0,n.userData.c=e,bo(n,e),n.visible=!1,ht.add(n),Hn.push(n)}fu();for(let e of ft.signs)ft.group.remove(e),e.material.map.dispose(),e.material.dispose();ft.signs.length=0;for(let e of Y.walls)e.sign=ft.sign(e.need,e.x,e.y+e.h+1.7,e.d);for(let e of Y.cars)e.K.need&&e.ramp&&(e.sign=ft.sign(e.K.need,e.x,e.y+e.K.h+1.8,e.d));for(let e of ft.walls)e.visible=!0;for(let e of ft.nums)e.color.set(16777215);ft.boss.visible=!0,mi.set(Y.x,Y.y,-Y.d),nt.copy(mi),di.set(0,-.16,-1),zi=Y.tons,_u(),we("cheer").classList.remove("go"),we("home").hidden=!1,we("lv").hidden=we("coins").hidden=we("tons").hidden=!1,we("tons").className=Gr?"home logo":"home",we("logo").hidden=!Gr,we("party").textContent="",we("tb").innerHTML=Tr(0,Y.total),Xi=0,Kn(we("lv"),"Level "+Sn),ji(),Kr(),Do(),qr(),xn(at.L.tip??"Crush every car",matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),$r(0,!0)}var Xr=new d.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576});Xr.userData.keep=!0;var Gr=!0,Xi=0,ji=()=>{delete we("purse").dataset.to,Kn(we("purse"),nn(Ee.coins))},qr=()=>{we("rolls").querySelector(".new").hidden=!ri.some(e=>!Ee.own.includes(e.id)&&Ee.coins>=e.price)};function wo(){Gr=!1,we("logo").hidden=!0,Ee.heavy&&(Ee.heavy=0,Gn()),St="run",we("home").hidden=!0,we("tons").className="",xn(""),Fe.tap(),Y.v=17}var Jt=e=>Wi.set(Y.vx*.5,0,-Y.v*e);function xo(e,n,t){let r=We.copy(e.position).addScaledVector(vn.set(n.n.x,n.n.y,n.n.z),.8),o=Jt(.75).clone();o.y=7;for(let a=0;a<Math.min(4,t);a++)Ze.junk("wheel",r,o,9,null,n.K.need?1.5:.95);for(let a=0;a<t;a++)Ze.junk("plate",r,o,10,a%4===3?2830392:n.color,.6+Math.random()*.9);for(let a=0;a<t*2;a++)Ze.junk("glass",r,o,9,null,.7+Math.random())}function pu(e){let n=e.c,t=n&&Hn[n.i];if(e.type==="boost")Fe.boost(e.f),un(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),gt=.2+e.f*.4;else if(e.type==="coin")Fe.coin(e.n),Ze.spark(We.set(e.o.x,e.o.y,-e.o.d),4,7,Jt(.8),16767050);else if(e.type==="pad")Fe.pad(),gt=Math.max(gt,.35),Ze.spark(We.copy(nt).addScaledVector(vn,-Y.R+.2),16,14,Jt(.7),7323903);else if(e.type==="strip")Fe.pad();else if(e.type==="leap")pn(.6,.18);else if(e.type==="crush"){Dr(t,Ki),t.visible=!0,$i.add(t);let r=n.K.w>5;Fe.crush(n.K.w,e.combo),gt=Math.max(gt,r?.9:.3),xo(t,n,r?9:4),Ze.spark(We.copy(t.position).add(Qe.set(0,.5,Y.R*.2)),r?26:11,15,Jt(.6));for(let o=0;o<2;o++)Ze.puff(We.copy(t.position).add(Qe.set(et(2),.4,et(2))),Qe.set(et(4),2+Math.random()*2,-Y.v*.6),.5,1,2.4,9274745,{a:.3});for(let o=0;o<(r?7:2);o++)Xt.userData.stick(n.color,(n.x-Y.x)/Y.W+et(.5),Y.spin+Math.PI+et(.5));n.gold?(Fe.gold(),un("Gold! +25",!0),Ze.spark(t.position,30,18,Jt(.7),16767050),pn(.3,.16)):r&&n.ramp?(pn(.28,.26),un(n.kind==="bus"?"Bus flattened!":n.kind==="dump"?"Monster crush!":"Boom!",!0)):e.combo%10===0?(un(e.combo+" in a row!",!0),pn(.35,.14)):n.ramp&&!Y.boost&&pn(e.combo===1?.35:.5,e.combo===1?.09:.045)}else if(e.type==="fling"||e.type==="bonk")Dr(t,Ki),t.visible=!0,Ir(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(Y.x-n.x)*.5),Bn.push({m:t,c:n,v:wt(n.fl.x,n.fl.y,-n.fl.d),w:wt(et(5)-3,et(3),-n.fl.x*.4+et(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Fe.bonk(),gt=1,un("Too heavy!",!0),Ze.spark(We.copy(nt),30,20,Jt(.4)),pn(.35,.2)):(e.why==="clip"&&(Fe.clip(),gt=Math.max(gt,.35),Ze.spark(t.position,14,16,Jt(.6)),pn(.45,.07)),xo(t,n,2));else if(e.type==="boom")Fe.bang(),gt=1.3,We.set(e.x,e.y,-e.d),Ze.fire(We,Jt(.55).clone(),1.8),Ze.spark(We,40,28,Jt(.5)),pn(.22,.42),un("Boom!",!0);else if(e.type==="wall"){let r=e.w;ft.walls[r.i].visible=!1,r.sign.visible=!1,e.ok?Fe.wall():Fe.bonk(),gt=e.ok?.8:1.1;let o=Jt(e.ok?.8:.5).clone();o.y=5;for(let a=0;a<64;a++)Ze.junk("brick",We.set(r.x+et(r.hw),r.y+Math.random()*r.h,-r.d),o,9,[11883066,12871498,10240560,14272952][a%4]);for(let a=0;a<12;a++)Ze.puff(We.set(r.x+et(r.hw),r.y+Math.random()*3,-r.d),Qe.set(et(4),3,o.z*.5),.9,2,5,13214604,{a:.55});un(e.ok?"Smash!":"Too heavy!",!0),pn(e.ok?.4:.35,.16)}else if(e.type==="land"){Fe.land(e.hit),gt=Math.max(gt,Math.min(1.2,.2+e.hit*.035));for(let r=0;r<14;r++){let o=r/14*6.28;Ze.puff(We.set(nt.x+Math.cos(o)*Y.W,Y.y-Y.R+.4,nt.z+Math.sin(o)*Y.R),Qe.set(Math.cos(o)*9,1.5,Math.sin(o)*9-Y.v*.4),.7,1.4,4,14274496,{a:.5})}Ze.spark(We.set(nt.x,Y.y-Y.R+.2,nt.z),18,16,Jt(.6))}else e.type==="launch"?(xn(""),pn(.5,.3)):e.type==="row"?(ft.nums[e.r-1].color.set(16761370),Fe.row(e.r),un("x"+e.mult,!0),gt=Math.max(gt,.4)):e.type==="stop"?(Fe.row(e.r),un("x"+e.mult+"!",!0)):e.type==="tease"?Fe.tease():e.type==="short"?(Fe.short(),un(e.m.toFixed(1)+" m short!",!0)):e.type==="over"&&Fe.win(e.r.stars)}function hu(){St="end";let e=Y.result,n=Ee.stars[Sn]??0,t=Ee.coins;Ee.coins+=e.paid,e.stars>n&&(Ee.stars[Sn]=e.stars),e.stars&&Sn>=Ee.lv&&(Ee.lv=Sn+1),e.paid>Ee.best&&(Ee.best=e.paid,Ft.score(e.paid)),Gn(),xn("");let r=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;Yr(["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(o=>`<i class="${o<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Tr(e.crushed,e.total)}<p>${e.miss!=null?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*so)-e.crushed)} more to reach the barrel`:`${r} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${Rn.speed}${Math.round((Y.endV||Y.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${e.miss.toFixed(1)} m from the x5</span>`:`<span class="miss">Stopped on x${e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${nn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Lo()?`<button class="btn ad" data-a="double">${Rn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&Ja(e.stars*18),Rr(we("won"),e.paid,nn),e.paid&&yo(t,Ee.coins)}function yo(e,n){Rr(we("purse"),n,nn,e,1300),eo(document.querySelector(".pay .coin"),t=>{to(we("coins")),t%2===0&&Fe.coin(t/2)})}var Gn=()=>{Ee.t=Date.now(),Ft.save(Ee)},gi=20,Co=0,qi=!1,Vr=!1,Or=!1,Lo=()=>Ft.hasAds()&&performance.now()>=Co;async function Po(e,n,t){if(qi)return;qi=!0;let r=n.lastElementChild;r.textContent="Loading ad";let o=null;try{o=await Ft.rewardAd(e)}catch{Co=performance.now()+9e4}qi=!1,o?(Vr=!0,t(),Gn(),Fe.gold()):n.isConnected&&(r.textContent=o===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function Mo(e){if(Or)return;Or=!0;let n=Vr||qi||!Ft.hasAds()||Sn===1&&Ee.lv<=2;Vr=!1,we("fade").classList.add("on"),n||await Promise.race([Ft.breakAd().catch(()=>{}),new Promise(t=>{let r=0,o=setInterval(()=>{!pi&&++r>15&&(clearInterval(o),t())},100)})]),Or=!1,Uo(e)}function Do(){let e=we("heavy");e.hidden=!(Ee.lv>1&&(Ee.heavy||Lo())),e.disabled=!!Ee.heavy,e.innerHTML=Ee.heavy?`<span>+${gi} tons<br>this run</span>`:`${Rn.film}<span>Watch ad:<br>+${gi} tons</span>`}we("heavy").onclick=()=>{Fe.unlock(),Fe.tap(),Po("heavy-start",we("heavy"),()=>{Ee.heavy=1,St==="ready"&&(Y.tons+=gi,Ze.spark(nt,30,14,wt(0,5,0)),gt=.5,Do())})};function mu(e){let n=Y.result;Po("double-coins",e,()=>{let t=Ee.coins;Ee.coins+=n.paid,yo(t,Ee.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${nn(n.paid)} coins added</span>`)})}var En="";function Yr(e,n,t="result"){let r=we("sheet");En=t,we("party").textContent="",we("logo").hidden=!0,r.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,r.setAttribute("aria-label",e),r.hidden=!1,we("home").hidden=!0,we("tons").hidden=!0,xn(""),r.style.animation="none",r.offsetWidth,r.style.animation="",we("in").scrollTop=0,matchMedia("(hover:hover)").matches&&r.querySelector(".main")?.focus({preventScroll:!0})}function _u(){we("sheet").hidden=!0,En=""}function Kr(){let e={weight:n=>ti({weight:n})+" tons",speed:n=>"+"+Math.round(n*2.5)+"%",money:n=>"+"+n*15+"%"};we("ups").innerHTML=lo.map(n=>{let t=Ee.up[n.id],r=Cr(n.id,t),o=Ee.coins>=r;return`<button data-up="${n.id}" class="${o?"can":""}"${r===1/0?" disabled":""}>${Rn[n.id]}<b>${n.name}</b><small>${e[n.id](t)}</small><span class="cost${r===1/0?" max":""}">${r===1/0?"Maxed":`<i class="coin"></i>${nn(r)}`}</span></button>`}).join("")}we("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;Fe.unlock();let t=n.dataset.up,r=Cr(t,Ee.up[t]);if(Ee.coins<r){Fe.no(),xn(`${nn(r-Ee.coins)} more coins needed`,"Crush more cars to earn them");return}Ee.coins-=r,Ee.up[t]++,Fe.buy(),Gn();let o=we("hint").innerHTML;Y=Object.assign(Y,{up:{...Ee.up}});let a=new ni(at,{...Ee.up});Y.tons=a.tons+(Ee.heavy?gi:0),Y.vmax=a.vmax,t==="weight"&&(Ze.spark(nt,24,12,wt(0,4,0)),gt=.3),ji(),qr(),Kr(),we("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var Br={};function gu(e){if(Br[e])return Br[e];let n=document.createElement("canvas"),t=n.getContext("2d"),r=new d.Scene,o=Ur(e),a=new i.PerspectiveCamera(30,88/76,.1,20),s=new d.DirectionalLight(16777215,3.2),m=vt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),r.add(o,s,new d.HemisphereLight(16777215,12110056,2)),r.environment=ht.environment,r.background=new i.Color("#bfe0ff"),o.rotation.set(.1,.62,.05),o.userData.spin.rotation.x=.5,a.position.set(0,1.5,4.9),a.lookAt(0,0,0),vt.setViewport(0,0,220/m,190/m),vt.setScissor(0,0,220/m,190/m),vt.setScissorTest(!0),vt.render(r,a),t.drawImage(vt.domElement,0,vt.domElement.height-190,220,190,0,0,220,190),vt.setScissorTest(!1),vt.setViewport(0,0,innerWidth,innerHeight),Ui(o),Br[e]=n}function Io(){let e=ri.every(n=>Ee.own.includes(n.id));Yr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${ri.map(n=>{let t=Ee.own.includes(n.id);return`<button data-roll="${n.id}" class="${Ee.roll===n.id?"on":t?"own":Ee.coins>=n.price?"can":""}"><span></span>${n.name}<b>${Ee.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${nn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of we("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(gu(n.dataset.roll))}function vu(){let e=Math.max(1,Ee.lv-199),n=Object.values(Ee.stars).reduce((t,r)=>t+r,0);Yr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Ee.lv-e+1},(t,r)=>Ee.lv-r).map(t=>{let r=Ee.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Sn?"orange on":r===3?"yellow":""}" aria-label="Level ${t}, ${r} stars">${t}<span class="pips">${[0,1,2].map(o=>`<i class="${o<r?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function Uo(e){let n=we("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function No(e,n){Fe.unlock(),Fe.tap(),e==="double"?mu(n):e==="again"?Mo(Hr):e==="close"?(En==="rolls"&&Wr(),Hr()):e==="next"&&Mo(()=>zr(Sn+1))}we("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return No(n.dataset.a,n);if(n.dataset.lv){Fe.tap(),Uo(()=>zr(+n.dataset.lv));return}let t=ri.find(o=>o.id===n.dataset.roll);if(!t)return;if(Ee.own.includes(t.id))Fe.tap();else{if(Ee.coins<t.price){Fe.no(),n.querySelector("b").textContent=`${nn(t.price-Ee.coins)} to go`;return}Ee.coins-=t.price,Ee.own.push(t.id),Fe.buy()}Ee.roll=t.id,Gn(),Wr(),ji();let r=we("in").scrollTop;Io(),we("sheet").style.animation="none",we("in").scrollTop=r});we("rolls").onclick=()=>{Fe.unlock(),Fe.tap(),xn(""),Io()};we("levels").onclick=()=>{Fe.unlock(),Fe.tap(),xn(""),vu()};addEventListener("keydown",e=>{if(e.key==="Escape"&&En&&En!=="result"&&No("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;St==="ready"&&!En?(Fe.unlock(),wo()):we("sheet").querySelector(".main")?.click()}});var Hi=0;function $r(e,n){hi+=e;let t=je.aspect>1,r=Y.R,o=Y.phase==="fly",a=Y.phase==="deck"||Y.phase==="over",s=En==="rolls";We.set(Y.d<=at.len?(at.cx(Y.d+16)-at.cx(Y.d))/16:0,Y.d<=at.len?(at.yAt(Math.min(at.len,Y.d+90))-at.yAt(Y.d))/Math.min(90,Math.max(1,at.len-Y.d))*.9:-.08,-1).normalize(),o&&(We.y=gn(Y.vy/Y.v,-.35,.1)),di.lerp(We.normalize(),n?1:1-Math.exp(-(o?2.4:4.5)*e)).normalize();let m=a&&Y.left!=null?gn((125-Y.left)/95,0,1):0;yn+=((Y.tease?1:m*.2)-yn)*(1-Math.exp(-3.2*e)),ki+=((Y.tease?1.57:m?.2+m*(t?.7:.5):Y.phase==="over"?.7:o?.42:a?.2:0)-ki)*(1-Math.exp(-(Y.tease?3.6:m?2.4:1.6)*e));let S=ki+(St==="ready"?Math.sin(hi*.4)*.2+(s?.95:0):0),w=((t?8.5:11)+r*(t?3.8:4.6))*(1+yn*(t?.15:.4)),P=((t?3.6:5)+r*(t?1.7:2.1))*(1-yn*.72);Qe.copy(di).multiplyScalar(-w*(s?t?.95:1.15:1)).applyAxisAngle(_i,S),Qe.y+=P,Qe.add(nt),Qe.z-=yn*(r+(Y.miss??1)),n?jt.copy(Qe):(jt.x+=(Qe.x-jt.x)*(1-Math.exp(-9*e)),jt.y+=(Qe.y-jt.y)*(1-Math.exp(-14*e)),jt.z=Qe.z);let y=at.y(jt.x,-jt.z);if(y!=null&&jt.y<y+1.6&&(jt.y=y+1.6),fi.copy(nt).addScaledVector(di,s?0:t?16-m*7:18-m*12),yn>.001&&fi.lerp(We.set(nt.x,nt.y+(t?1:-1.5),nt.z-r-(Y.miss??1)),yn),fi.y+=s?t?-r*1.1:-r*2.7:t?.4:0,St==="ready"&&!s&&(fi.y-=t?innerHeight<520?3:1.2:1),je.position.copy(jt),gt>.01){gt*=Math.exp(-6*e);let b=Math.min(1,gt)*.55;je.position.x+=et(b),je.position.y+=et(b)}je.lookAt(fi),je.rotateZ(gn(-Y.steer*.035-(Y.phase==="run"?Y.n.x*.12:0),-.12,.12));let M=54+gn(Y.v-20,0,45)*.4+(Y.boost&&Y.v>45?9:0);Fr+=(M-Fr)*(n?1:1-Math.exp(-3*e));let C=Math.tan(Fr*Math.PI/360);je.fov=2*Math.atan(je.aspect<1?Math.min(C*1.3,C/je.aspect*.8):je.aspect>2.2?C*.86:C)*180/Math.PI;let _=0;St==="ready"&&!s&&!we("home").hidden?(je.clearViewOffset(),je.updateMatrixWorld(),Qe.copy(nt),Qe.y-=r,Qe.project(je),_=gn(((1-Qe.y)/2*innerHeight+14-we("home").getBoundingClientRect().top)/innerHeight,0,.3)):(St==="ready"||St==="end")&&En&&(je.clearViewOffset(),je.updateMatrixWorld(),Qe.copy(nt).project(je),_=gn(((1-Qe.y)/2*innerHeight-Math.max(innerHeight*.14,(we("sheet").offsetTop+24)/2))/innerHeight,0,.55)),Hi+=(_-Hi)*(n?1:1-Math.exp(-5*e)),Hi>.001?je.setViewOffset(innerWidth,innerHeight,0,Hi*innerHeight,innerWidth,innerHeight):je.clearViewOffset(),je.updateProjectionMatrix(),Ro.position.copy(je.position),qt.target.position.copy(nt).addScaledVector(di,8),qt.position.copy(qt.target.position).add(We.set(...ft.K.sunP).normalize().multiplyScalar(90)),we("streak").style.opacity=St==="run"?gn((Y.v-42)/26,0,.7):0}function Zr(e){let n=Y.R,t=Y.W;vn.set(Y.n.x,Y.n.y,Y.n.z),Y.ground||vn.set(Y.n.x*.3,1,0).normalize(),So.set(gn(Y.vx/Math.max(12,Y.v),-.5,.5)*.7,0,-1).normalize(),wn.crossVectors(So,vn).normalize(),We.copy(vn),Qe.crossVectors(wn,We).normalize(),Eo.makeBasis(wn,We,Qe),Yn.setFromRotationMatrix(Eo),e?Xt.quaternion.slerp(Yn,1-Math.exp(-16*e)):Xt.quaternion.copy(Yn),Xt.position.copy(nt),Xt.scale.set(t,n,n),Xt.userData.spin.rotation.x=-Y.spin;let r={p:nt,axis:wn,fwd:Wi.copy(Qe).negate().clone(),R:n,W:t},o=Y.d>at.len-230;for(let a of Hn){let s=a.userData.c;if(s.state===0){let m=s.d-Y.d;a.visible=s.ramp?m<300&&m>-34:o&&m>-30,a.castShadow=m<60,s.far&&a.visible&&(s.far=!1,tn.setMatrixAt(s.i,cu),tn.instanceMatrix.needsUpdate=!0),s.move&&a.visible&&bo(a,s)}else s.state===1&&a.position.z>je.position.z+12&&(a.visible=!1);s.sign&&(s.sign.visible=s.state===0&&a.visible&&s.d>Y.d&&s.d-Y.d<170,s.sign.position.x=s.x)}Y.loot.forEach((a,s)=>{en.position.set(a.x,a.y,-a.d),en.rotation.set(0,hi*3+s*.35,0),en.scale.setScalar(a.got?0:1),en.updateMatrix(),ft.coins.setMatrixAt(s,en.matrix)}),Y.loot.length||(ft.coins.visible=!1),ft.coins.instanceMatrix.needsUpdate=!0;for(let a of ft.signs)a.material.color.set(Y.tons>=a.userData.need?8257370:16729139);for(let a of Y.walls)a.state||(a.sign.visible=a.d-Y.d<170&&a.d>Y.d);for(let a of $i){let s=a.userData.c;if(!e)continue;let m=mo(a,r);Y.d-s.d>n+s.ed+1.5&&($i.delete(a),m>.4&&Math.random()<.2&&s.K.w<5&&Bn.push({m:a,c:s,v:wt(et(4),11+Math.random()*6,-Y.v*.55),w:wt(6+Math.random()*5,et(3),et(5)),hits:1,burn:0}))}for(let a=Bn.length-1;a>=0;a--){let s=Bn[a],m=s.m;s.v.y-=25*e,m.position.addScaledVector(s.v,e);let S=s.w.length()*e;S>1e-5&&m.quaternion.premultiply(Yn.setFromAxisAngle(We.copy(s.w).normalize(),S));let w=at.y(m.position.x,-m.position.z);if(s.v.z<0&&-m.position.z>at.boss-1.5&&-m.position.z<at.boss+7&&Math.abs(m.position.x-at.endX)<8&&m.position.y<at.deckY+16&&(m.position.z=1.5-at.boss,s.v.z*=-.35,s.v.x+=et(5),Y.clang||(Y.clang=!0,Fe.clang()),Ze.spark(m.position,10,12,wt(0,3,6))),w!=null&&m.position.y<w+.5&&m.position.y>w-7&&s.v.y<0){m.position.y=w+.5,s.hits++;let P=-s.v.y;if(s.v.y*=-.34,s.v.x*=.7,s.v.z*=.72,s.w.multiplyScalar(.62),P>5&&(Ir(m,.5),Ze.spark(m.position,7,9,We.copy(s.v).multiplyScalar(.5)),s.blow&&s.hits===1&&(s.burn=1.8,Fe.bang(.55),Ze.fire(Qe.copy(m.position),We.copy(s.v).multiplyScalar(.5).clone(),.9),s.v.y+=9)),P<2.5){Bn.splice(a,1);continue}}s.burn>0&&e&&(s.burn-=e,Math.random()<.8&&Ze.puff(We.copy(m.position).add(Qe.set(et(1),.6,et(1))),Qe.set(et(1),4,0).addScaledVector(s.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&Ze.puff(We,Qe.set(et(1),5,0).addScaledVector(s.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(m.position.z>je.position.z+14||m.position.y<at.deckY-90||m.position.distanceToSquared(je.position)<40)&&(m.visible=!1,Bn.splice(a,1))}if(e&&Y.ground&&Y.phase==="run"&&Y.v>10&&(Math.random()<.35&&Ze.puff(We.copy(nt).addScaledVector(wn,(Math.random()<.5?-1:1)*t).addScaledVector(vn,-n+.3),Qe.set(et(2),1.6,-Y.v*.25),.5,.6,1.8,ft.K.snow?16777215:12167310,{a:.28}),Math.abs(Y.steer)>.6&&Math.random()<.5&&Ze.spark(We.copy(nt).addScaledVector(wn,-Math.sign(Y.steer)*t).addScaledVector(vn,-n+.1),2,7,Qe.set(0,2,-Y.v*.4))),e&&Y.boost&&Y.fury>.4&&Y.v>30&&Y.phase!=="over")for(let a of[-1,1])Ze.puff(We.copy(nt).addScaledVector(wn,a*t*1.05).addScaledVector(Qe,n*.5),Wi.set(a*2+et(1.5),et(1.5)+1,-Y.v*.55),.32,n*.55*Y.fury,n*.5*Y.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&Ze.spark(We,1,8,Wi);e&&Ee.roll==="lava"&&Math.random()<.8&&Ze.puff(We.copy(nt).addScaledVector(wn,et(t)).addScaledVector(vn,et(n)),Qe.set(et(1),2,-Y.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),Ze.update(e,at),vt.render(ht,je)}function Su(e){let n=ru.read(),t=1;if($n>0&&($n-=e,t=Zi,$n<=0&&(Zi=1)),Cn+=(t-Cn)*Math.min(1,e*(t<Cn?40:12)),St==="ready"&&(Y.R+=(Eu()-Y.R)*Math.min(1,e*10),Y.W=Y.R*1.02,Y.y=at.y(Y.x,Y.d)+Y.R/Y.n.y,mi.set(Y.x,Y.y,-Y.d)),St==="run"||St==="end")for(ui+=e*Cn;ui>=ii;){ui-=ii,mi.set(Y.x,Y.y,-Y.d),Y.step(To?To(Y):n);for(let r of Y.events)pu(r);Y.events.length=0}if(Y.phase==="over"&&St==="run"&&(Ao+=e)>(Y.near?1:1.3)&&hu(),zi+=(Y.tons-zi)*Math.min(1,e*9),Kn(we("tn"),Math.round(zi)),St==="run"){if(Kn(we("purse"),nn(Ee.coins+Y.coins)),Kn(we("cb"),Y.combo>2?Y.combo+" streak!":`${Y.crushed} of ${Y.total}`),Y.crushed!==Xi){Xi=Y.crushed;let r=we("tb").firstChild,o=Xi/Y.total;r.firstChild.style.width=Math.min(100,o*100)+"%",r.querySelectorAll("s").forEach((a,s)=>{o>=[.25,.55,.8][s]&&a.classList.add("on")})}}else Kn(we("cb"),St==="ready"?Ar[at.L.world]:"");Fe.roll(Math.abs(Y.v),Y.ground,Y.R,Cn,St==="run"&&Y.phase!=="over",Y.left!=null)}var Eu=()=>Math.min(4.6,1.5*(Y.tons/12)**.34),To=null,Qi=0,Gi=0,Yi=Math.min(2,devicePixelRatio||1);function xu(e){Su(e),nt.set(Y.x,Y.y,-Y.d),St!=="ready"&&nt.lerpVectors(mi,We.copy(nt),ui/ii),$r(e*(.3+.7*Cn)),Zr(e*Cn)}function Qr(e){if(pi)return;requestAnimationFrame(Qr);let n=(e-Qi)/1e3;Qi=e;let t=gn(n,0,.05);t<=0||(n>1/42&&n<.3?++Gi>50&&Yi>1&&(Yi=Math.max(1,Yi-.25),Gi=0,Ji()):Gi>0&&(Gi-=.5),xu(t))}function Ji(){let e=innerWidth||1,n=innerHeight||1;vt.setPixelRatio(Yi),vt.setSize(e,n,!1),je.aspect=e/n,je.updateProjectionMatrix(),Y&&($r(0,!0),Zr(0))}function Fo(e){e!==pi&&(pi=e,Fe.setPaused(e),no(e),e?Gn():(Qi=performance.now(),requestAnimationFrame(Qr)))}Ft.onPause(()=>Fo(!0));Ft.onResume(()=>Fo(!1));Fe.setEnabled(Ft.audioOn());Ft.onAudio(e=>Fe.setEnabled(e));addEventListener("resize",Ji);Ji();vt.setClearColor(11130588);vt.clear();Ft.firstFrame();Promise.all([Ft.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(([e])=>{Ee={...Ee,...e,up:{...Ee.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Ee.t?Math.min(8,(Date.now()-Ee.t)/36e5):0,t=Math.floor(n*(20+Ee.lv*12+Ee.up.money*14));co(),Ze=go(ht),Wr(),zr(Ee.lv),Ji(),n>.25&&t>0&&(Ee.coins+=t,Gn(),ji(),qr(),Kr(),xn(`Your scrapyard earned ${nn(t)} coins`,"It keeps working while you are away")),Qi=performance.now(),pi||requestAnimationFrame(Qr),Ft.ready()});we("rolls").innerHTML=`${Rn.roll}Rolls<i class="new" hidden></i>`;we("levels").innerHTML=`${Rn.levels}Levels`;we("swipe").innerHTML=Rn.hand;})();
