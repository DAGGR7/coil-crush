(()=>{var Ds=Object.create;var Br=Object.defineProperty;var Is=Object.getOwnPropertyDescriptor;var Us=Object.getOwnPropertyNames;var Ns=Object.getPrototypeOf,Fs=Object.prototype.hasOwnProperty;var Os=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Hs=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Us(n))!Fs.call(e,r)&&r!==t&&Br(e,r,{get:()=>n[r],enumerable:!(i=Is(n,r))||i.enumerable});return e};var Gr=(e,n,t)=>(t=e!=null?Ds(Ns(e)):{},Hs(n||!e||!e.__esModule?Br(t,"default",{value:e,enumerable:!0}):t,e));var Ta=Os((Sp,Vr)=>{Vr.exports=__three});var a=Gr(Ta(),1),u=Gr(Ta(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function co(){let e=null,n=!1,t=null,i=null;function r(s,o){i=e.requestAnimationFrame(r),t(s,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Bs(e){let n=new WeakMap;function t(p,R){let A=p.array,L=p.usage,x=A.byteLength,C=e.createBuffer();e.bindBuffer(R,C),e.bufferData(R,A,L),p.onUploadCallback();let h;if(A instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)h=e.HALF_FLOAT;else if(A instanceof Uint16Array)h=e.UNSIGNED_SHORT;else if(A instanceof Int16Array)h=e.SHORT;else if(A instanceof Uint32Array)h=e.UNSIGNED_INT;else if(A instanceof Int32Array)h=e.INT;else if(A instanceof Int8Array)h=e.BYTE;else if(A instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:C,type:h,bytesPerElement:A.BYTES_PER_ELEMENT,version:p.version,size:x}}function i(p,R,A){let L=R.array,x=R.updateRanges;if(e.bindBuffer(A,p),x.length===0)e.bufferSubData(A,0,L);else{x.sort(r);let C=0;for(let h=1;h<x.length;h++){let S=x[C],f=x[h];f.start<=S.start+S.count+1?S.count=Math.max(S.count,f.start+f.count-S.start):(++C,x[C]=f)}x.length=C+1;for(let h=0,S=x.length;h<S;h++){let f=x[h];e.bufferSubData(A,f.start*L.BYTES_PER_ELEMENT,L,f.start,f.count)}R.clearUpdateRanges()}R.onUploadCallback()}function r(p,R){return p.start-R.start}function s(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function o(p){p.isInterleavedBufferAttribute&&(p=p.data);let R=n.get(p);R&&(e.deleteBuffer(R.buffer),n.delete(p))}function l(p,R){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let L=n.get(p);(!L||L.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let A=n.get(p);if(A===void 0)n.set(p,t(p,R));else if(A.version<p.version){if(A.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,p,R),A.version=p.version}}return{get:s,remove:o,update:l}}var Gs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vs=`#ifdef USE_ALPHAHASH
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
#endif`,ks=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ws=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qs=`#ifdef USE_AOMAP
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
#endif`,Ys=`#ifdef USE_AOMAP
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
#endif`,$s=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,js=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Js=`#ifdef USE_IRIDESCENCE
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
#endif`,el=`#ifdef USE_BUMPMAP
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
#endif`,tl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,il=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,al=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ol=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cl=`#define PI 3.141592653589793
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
} // validated`,fl=`vec3 transformedNormal = objectNormal;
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
#endif`,dl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ul=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ml="gl_FragColor = linearToOutputTexel( gl_FragColor );",gl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_l=`#ifdef USE_ENVMAP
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
#endif`,vl=`#ifdef USE_ENVMAP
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
#endif`,El=`#ifdef USE_ENVMAP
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
#endif`,Sl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rl=`#ifdef USE_FOG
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
#endif`,Al=`#ifdef USE_GRADIENTMAP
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
}`,wl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ll=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pl=`#ifdef USE_ANISOTROPY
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
#endif`,Dl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Il=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ul=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fl=`PhysicalMaterial material;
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
#endif`,Ol=`uniform sampler2D dfgLUT;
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
}`,Hl=`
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
#endif`,Bl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vl=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ql=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yl=`#ifdef USE_MAP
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
#endif`,$l=`#if defined( USE_POINTS_UV )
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
#endif`,Zl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ql=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jl=`#if defined( USE_MORPHCOLORS )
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
#endif`,ec=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tc=`#ifdef USE_MORPHTARGETS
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
#endif`,nc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ic=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ac=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lc=`#ifdef USE_NORMALMAP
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
#endif`,cc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_c=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vc=`#ifdef DITHERING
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
#endif`,Ec=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rc=`float getShadowMask() {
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
#endif`,Ac=`#ifdef USE_SKINNING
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
#endif`,wc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yc=`#ifdef USE_SKINNING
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
#endif`,Cc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ic=`#ifdef USE_TRANSMISSION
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
#endif`,Uc=`#ifdef USE_TRANSMISSION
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
#endif`,Nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gc=`uniform sampler2D t2D;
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
}`,Vc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kc=`uniform float backgroundBlurriness;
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
}`,zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xc=`#include <common>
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
}`,qc=`#if DEPTH_PACKING == 3200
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
}`,Yc=`#define DISTANCE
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
}`,$c=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qc=`uniform float scale;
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
}`,jc=`uniform vec3 diffuse;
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
}`,Jc=`#include <common>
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
}`,ef=`uniform vec3 diffuse;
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
}`,tf=`#define LAMBERT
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
}`,nf=`#define LAMBERT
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
}`,af=`#define MATCAP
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
}`,rf=`#define MATCAP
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
}`,of=`#define NORMAL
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
}`,sf=`#define NORMAL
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
}`,lf=`#define PHONG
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
}`,cf=`#define PHONG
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
}`,ff=`#define STANDARD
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
}`,df=`#define STANDARD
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
}`,uf=`#define TOON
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
}`,pf=`#define TOON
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
}`,hf=`uniform float size;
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
}`,mf=`uniform vec3 diffuse;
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
}`,gf=`#include <common>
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
}`,_f=`uniform vec3 color;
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
}`,vf=`uniform float rotation;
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
}`,ze={alphahash_fragment:Gs,alphahash_pars_fragment:Vs,alphamap_fragment:ks,alphamap_pars_fragment:zs,alphatest_fragment:Ws,alphatest_pars_fragment:Xs,aomap_fragment:qs,aomap_pars_fragment:Ys,batching_pars_vertex:Ks,batching_vertex:$s,begin_vertex:Zs,beginnormal_vertex:Qs,bsdfs:js,iridescence_fragment:Js,bumpmap_pars_fragment:el,clipping_planes_fragment:tl,clipping_planes_pars_fragment:nl,clipping_planes_pars_vertex:il,clipping_planes_vertex:al,color_fragment:rl,color_pars_fragment:ol,color_pars_vertex:sl,color_vertex:ll,common:cl,defaultnormal_vertex:fl,displacementmap_pars_vertex:dl,displacementmap_vertex:ul,emissivemap_fragment:pl,emissivemap_pars_fragment:hl,colorspace_fragment:ml,colorspace_pars_fragment:gl,envmap_fragment:_l,envmap_common_pars_fragment:vl,envmap_pars_fragment:xl,envmap_pars_vertex:Ml,envmap_physical_pars_fragment:Pl,envmap_vertex:El,fog_vertex:Sl,fog_pars_vertex:Tl,fog_fragment:Rl,fog_pars_fragment:bl,gradientmap_pars_fragment:Al,lightmap_pars_fragment:wl,lights_lambert_fragment:yl,lights_lambert_pars_fragment:Cl,lights_pars_begin:Ll,lights_toon_fragment:Dl,lights_toon_pars_fragment:Il,lights_phong_fragment:Ul,lights_phong_pars_fragment:Nl,lights_physical_fragment:Fl,lights_physical_pars_fragment:Ol,lights_fragment_begin:Hl,lights_fragment_maps:Bl,lights_fragment_end:Gl,lightprobes_pars_fragment:Vl,logdepthbuf_fragment:kl,logdepthbuf_pars_fragment:zl,logdepthbuf_pars_vertex:Wl,logdepthbuf_vertex:Xl,map_fragment:ql,map_pars_fragment:Yl,map_particle_fragment:Kl,map_particle_pars_fragment:$l,metalnessmap_fragment:Zl,metalnessmap_pars_fragment:Ql,morphinstance_vertex:jl,morphcolor_vertex:Jl,morphnormal_vertex:ec,morphtarget_pars_vertex:tc,morphtarget_vertex:nc,normal_fragment_begin:ic,normal_fragment_maps:ac,normal_pars_fragment:rc,normal_pars_vertex:oc,normal_vertex:sc,normalmap_pars_fragment:lc,clearcoat_normal_fragment_begin:cc,clearcoat_normal_fragment_maps:fc,clearcoat_pars_fragment:dc,iridescence_pars_fragment:uc,opaque_fragment:pc,packing:hc,premultiplied_alpha_fragment:mc,project_vertex:gc,dithering_fragment:_c,dithering_pars_fragment:vc,roughnessmap_fragment:xc,roughnessmap_pars_fragment:Mc,shadowmap_pars_fragment:Ec,shadowmap_pars_vertex:Sc,shadowmap_vertex:Tc,shadowmask_pars_fragment:Rc,skinbase_vertex:bc,skinning_pars_vertex:Ac,skinning_vertex:wc,skinnormal_vertex:yc,specularmap_fragment:Cc,specularmap_pars_fragment:Lc,tonemapping_fragment:Pc,tonemapping_pars_fragment:Dc,transmission_fragment:Ic,transmission_pars_fragment:Uc,uv_pars_fragment:Nc,uv_pars_vertex:Fc,uv_vertex:Oc,worldpos_vertex:Hc,background_vert:Bc,background_frag:Gc,backgroundCube_vert:Vc,backgroundCube_frag:kc,cube_vert:zc,cube_frag:Wc,depth_vert:Xc,depth_frag:qc,distance_vert:Yc,distance_frag:Kc,equirect_vert:$c,equirect_frag:Zc,linedashed_vert:Qc,linedashed_frag:jc,meshbasic_vert:Jc,meshbasic_frag:ef,meshlambert_vert:tf,meshlambert_frag:nf,meshmatcap_vert:af,meshmatcap_frag:rf,meshnormal_vert:of,meshnormal_frag:sf,meshphong_vert:lf,meshphong_frag:cf,meshphysical_vert:ff,meshphysical_frag:df,meshtoon_vert:uf,meshtoon_frag:pf,points_vert:hf,points_frag:mf,shadow_vert:gf,shadow_frag:_f,sprite_vert:vf,sprite_frag:xf},vi=class extends a.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new a.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new a.BoxGeometry(5,5,5),s=new a.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,a.cloneUniforms)(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:a.BackSide,blending:a.NoBlending});s.uniforms.tEquirect.value=t;let o=new a.Mesh(r,s),l=t.minFilter;return t.minFilter===a.LinearMipmapLinearFilter&&(t.minFilter=a.LinearFilter),new a.CubeCamera(1,10,this).update(n,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){let s=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(s)}},Vi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new a.CubeCamera(1,10,null),this._boxMesh=new a.Mesh(new a.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=zr(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kr(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=n,s.activeMipmapLevel=t;let o=n.width>>t;n.viewport.set(0,0,o,o),s.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ki(e,n,t){return new vi(e,{minFilter:a.LinearMipmapLinearFilter,generateMipmaps:n,type:a.HalfFloatType,colorSpace:a.LinearSRGBColorSpace,depthBuffer:t})}function ai(e,n,t){return new a.ShaderMaterial({name:e,uniforms:n,vertexShader:ze.cube_vert,fragmentShader:t,side:a.BackSide,blending:a.NoBlending,depthTest:!1,depthWrite:!1})}function kr(e){return ai(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Mf=256,Wr=256,Ef=512,Aa=class{constructor(n){this._cubeMapGenerator=new Vi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max((0,a.floorPowerOfTwo)(6/s),16),Mf),l=Math.min(2*o,Wr),p=2/l,R=2/o,A=Math.max(Math.sqrt(Math.max(s*s-R*R/3-p*p/6,0)),.25*R);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ki(o,!1,!1),i.texture.minFilter=a.LinearFilter);let L=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Sf());let x=this._blurMaterial.uniforms;return x.envMap.value=L.texture,x.falloff.value=-.5/(A*A),x.level.value=Math.log2(L.width/l),x.sourceSize.value=l,x.radius.value=o>16?Math.ceil(4*A/p):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max((0,a.floorPowerOfTwo)(r),Wr),Ef);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ki(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function Sf(){return ai("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new a.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new a.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new a.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new a.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new a.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new a.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new a.Matrix3},normalScale:{value:new a.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new a.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new a.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new a.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new a.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new a.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0},uvTransform:{value:new a.Matrix3}},sprite:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},center:{value:new a.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new a.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0}}},Sn={basic:{uniforms:(0,a.mergeUniforms)([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:(0,a.mergeUniforms)([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new a.Color(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:(0,a.mergeUniforms)([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new a.Color(0)},specular:{value:new a.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:(0,a.mergeUniforms)([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new a.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:(0,a.mergeUniforms)([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new a.Color(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:(0,a.mergeUniforms)([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:(0,a.mergeUniforms)([xe.points,xe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:(0,a.mergeUniforms)([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:(0,a.mergeUniforms)([xe.common,xe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:(0,a.mergeUniforms)([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:(0,a.mergeUniforms)([xe.sprite,xe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new a.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new a.Matrix3}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:(0,a.mergeUniforms)([xe.common,xe.displacementmap,{referencePosition:{value:new a.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:(0,a.mergeUniforms)([xe.lights,xe.fog,{color:{value:new a.Color(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Sn.physical={uniforms:(0,a.mergeUniforms)([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new a.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new a.Matrix3},clearcoatNormalScale:{value:new a.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new a.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new a.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new a.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new a.Matrix3},sheen:{value:0},sheenColor:{value:new a.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new a.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new a.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new a.Matrix3},transmissionSamplerSize:{value:new a.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new a.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new a.Color(0)},specularColor:{value:new a.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new a.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new a.Matrix3},anisotropyVector:{value:new a.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new a.Matrix3}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Bi={r:0,b:0,g:0},Tf=new a.Matrix4,fo=new a.Matrix3;fo.set(-1,0,0,0,1,0,0,0,1);function Rf(e,n,t,i,r,s){let o=new a.Color(0),l=r===!0?0:1,p,R,A=null,L=0,x=null,C=new WeakMap,h=null;function S(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let c=b.mapping;(c===a.CubeReflectionMapping||c===a.CubeRefractionMapping||c===a.EquirectangularReflectionMapping||c===a.EquirectangularRefractionMapping)&&y.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(y):b=n.get(b)}return b}function f(y){let b=y.background,c=C.get(y);c===void 0&&(c={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){c.texture.removeEventListener("dispose",c.onTextureDispose),c.texture=null,c.renderTarget.dispose(),c.renderTarget=null}},C.set(y,c));let v=y.backgroundBlurriness;if(c.texture!==b||c.version!==b.pmremVersion||c.blurriness!==v){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;h===null&&(h=new Aa(e)),c.renderTarget=h.fromTexture(b,v,c.renderTarget),c.texture!==b&&(c.texture!==null&&c.texture.removeEventListener("dispose",c.onTextureDispose),b.addEventListener("dispose",c.onTextureDispose),c.texture=b),c.version=b.pmremVersion,c.blurriness=v}return c.renderTarget.texture}function d(y){let b=!1,c=S(y);c===null?P(o,l):c&&c.isColor&&(P(c,1),b=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,b){let c=S(b);c&&c.isCubeTexture?(R===void 0&&(R=new a.Mesh(new a.BoxGeometry(1,1,1),new a.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,a.cloneUniforms)(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:a.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),R.geometry.deleteAttribute("normal"),R.geometry.deleteAttribute("uv"),R.onBeforeRender=function(v,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(R.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(R)),R.material.uniforms.envMap.value=c,R.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,R.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,R.material.uniforms.backgroundRotation.value.setFromMatrix4(Tf.makeRotationFromEuler(b.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&R.material.uniforms.backgroundRotation.value.premultiply(fo),R.material.toneMapped=a.ColorManagement.getTransfer(c.colorSpace)!==a.SRGBTransfer,(A!==c||L!==c.version||x!==e.toneMapping)&&(R.material.needsUpdate=!0,A=c,L=c.version,x=e.toneMapping),R.layers.enableAll(),y.unshift(R,R.geometry,R.material,0,0,null)):c&&c.isTexture&&(p===void 0&&(p=new a.Mesh(new a.PlaneGeometry(2,2),new a.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,a.cloneUniforms)(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:a.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(p)),p.material.uniforms.t2D.value=c,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.toneMapped=a.ColorManagement.getTransfer(c.colorSpace)!==a.SRGBTransfer,c.matrixAutoUpdate===!0&&c.updateMatrix(),p.material.uniforms.uvTransform.value.copy(c.matrix),(A!==c||L!==c.version||x!==e.toneMapping)&&(p.material.needsUpdate=!0,A=c,L=c.version,x=e.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null))}function P(y,b){y.getRGB(Bi,(0,a.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Bi.r,Bi.g,Bi.b,b,s)}function M(){R!==void 0&&(R.geometry.dispose(),R.material.dispose(),R=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),C=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,P(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,P(o,l)},render:d,addToRenderList:m,dispose:M}}function bf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=x(null),s=r,o=!1;function l(D,O,F,q,W){let X=!1,H=L(D,q,F,O);s!==H&&(s=H,R(s.object)),X=C(D,q,F,W),X&&h(D,q,F,W),W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(D,O,F,q),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function p(){return e.createVertexArray()}function R(D){return e.bindVertexArray(D)}function A(D){return e.deleteVertexArray(D)}function L(D,O,F,q){let W=q.wireframe===!0,X=i[O.id];X===void 0&&(X={},i[O.id]=X);let H=D.isInstancedMesh===!0?D.id:0,Z=X[H];Z===void 0&&(Z={},X[H]=Z);let I=Z[F.id];I===void 0&&(I={},Z[F.id]=I);let U=I[W];return U===void 0&&(U=x(p()),I[W]=U),U}function x(D){let O=[],F=[],q=[];for(let W=0;W<t;W++)O[W]=0,F[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:q,object:D,attributes:{},index:null}}function C(D,O,F,q){let W=s.attributes,X=O.attributes,H=0,Z=F.getAttributes();for(let I in Z)if(Z[I].location>=0){let V=W[I],ne=X[I];if(ne===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),V===void 0||V.attribute!==ne||ne&&V.data!==ne.data)return!0;H++}return s.attributesNum!==H||s.index!==q}function h(D,O,F,q){let W={},X=O.attributes,H=0,Z=F.getAttributes();for(let I in Z)if(Z[I].location>=0){let V=X[I];V===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(V=D.instanceColor));let ne={};ne.attribute=V,V&&V.data&&(ne.data=V.data),W[I]=ne,H++}s.attributes=W,s.attributesNum=H,s.index=q}function S(){let D=s.newAttributes;for(let O=0,F=D.length;O<F;O++)D[O]=0}function f(D){d(D,0)}function d(D,O){let F=s.newAttributes,q=s.enabledAttributes,W=s.attributeDivisors;F[D]=1,q[D]===0&&(e.enableVertexAttribArray(D),q[D]=1),W[D]!==O&&(e.vertexAttribDivisor(D,O),W[D]=O)}function m(){let D=s.newAttributes,O=s.enabledAttributes;for(let F=0,q=O.length;F<q;F++)O[F]!==D[F]&&(e.disableVertexAttribArray(F),O[F]=0)}function P(D,O,F,q,W,X,H){H===!0?e.vertexAttribIPointer(D,O,F,W,X):e.vertexAttribPointer(D,O,F,q,W,X)}function M(D,O,F,q){S();let W=q.attributes,X=F.getAttributes(),H=O.defaultAttributeValues;for(let Z in X){let I=X[Z];if(I.location>=0){let U=W[Z];if(U===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(U=D.instanceColor)),U!==void 0){let V=U.normalized,ne=U.itemSize,se=n.get(U);if(se===void 0)continue;let z=se.buffer,ie=se.type,Ee=se.bytesPerElement,Pe=ie===e.INT||ie===e.UNSIGNED_INT||U.gpuType===a.IntType;if(U.isInterleavedBufferAttribute){let ge=U.data,Ge=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,At=U.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Fe=0;Fe<I.locationSize;Fe++)d(I.location+Fe,ge.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Fe=0;Fe<I.locationSize;Fe++)f(I.location+Fe);e.bindBuffer(e.ARRAY_BUFFER,z);for(let Fe=0;Fe<I.locationSize;Fe++)P(I.location+Fe,ne/I.locationSize,ie,V,Ge*Ee,(At+ne/I.locationSize*Fe)*Ee,Pe)}else{if(U.isInstancedBufferAttribute){for(let ge=0;ge<I.locationSize;ge++)d(I.location+ge,U.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ge=0;ge<I.locationSize;ge++)f(I.location+ge);e.bindBuffer(e.ARRAY_BUFFER,z);for(let ge=0;ge<I.locationSize;ge++)P(I.location+ge,ne/I.locationSize,ie,V,ne*Ee,ne/I.locationSize*ge*Ee,Pe)}}else if(H!==void 0){let V=H[Z];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(I.location,V);break;case 3:e.vertexAttrib3fv(I.location,V);break;case 4:e.vertexAttrib4fv(I.location,V);break;default:e.vertexAttrib1fv(I.location,V)}}}}m()}function y(){E();for(let D in i){let O=i[D];for(let F in O){let q=O[F];for(let W in q){let X=q[W];for(let H in X)A(X[H].object),delete X[H];delete q[W]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let F in O){let q=O[F];for(let W in q){let X=q[W];for(let H in X)A(X[H].object),delete X[H];delete q[W]}}delete i[D.id]}function c(D){for(let O in i){let F=i[O];for(let q in F){let W=F[q];if(W[D.id]===void 0)continue;let X=W[D.id];for(let H in X)A(X[H].object),delete X[H];delete W[D.id]}}}function v(D){for(let O in i){let F=i[O],q=D.isInstancedMesh===!0?D.id:0,W=F[q];if(W!==void 0){for(let X in W){let H=W[X];for(let Z in H)A(H[Z].object),delete H[Z];delete W[X]}delete F[q],Object.keys(F).length===0&&delete i[O]}}}function E(){T(),o=!0,s!==r&&(s=r,R(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:E,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:c,initAttributes:S,enableAttribute:f,disableUnusedAttributes:m}}function Af(e,n,t){let i;function r(p){i=p}function s(p,R){e.drawArrays(i,p,R),t.update(R,i,1)}function o(p,R,A){A!==0&&(e.drawArraysInstanced(i,p,R,A),t.update(R,i,A))}function l(p,R,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,R,0,A);let x=0;for(let C=0;C<A;C++)x+=R[C];t.update(x,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function wf(e,n,t,i){let r;function s(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let c=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(c){return!(c!==a.RGBAFormat&&i.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(c){let v=c===a.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(c!==a.UnsignedByteType&&c!==a.FloatType&&!v&&i.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(c){if(c==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let R=t.precision!==void 0?t.precision:"highp",A=p(R);A!==R&&((0,a.warn)("WebGLRenderer:",R,"not supported, using",A,"instead."),R=A);let L=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&L===!1;t.reversedDepthBuffer===!0&&L===!1&&(0,a.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&L===!0&&(0,a.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let C=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),P=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:l,precision:R,logarithmicDepthBuffer:x,reversedDepthBuffer:L,maxTextures:C,maxVertexTextures:h,maxTextureSize:S,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:m,maxVaryings:P,maxFragmentUniforms:M,maxSamples:y,samples:b}}function yf(e){let n=this,t=null,i=0,r=!1,s=!1,o=new a.Plane,l=new a.Matrix3,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(L,x){let C=L.length!==0||x||i!==0||r;return r=x,i=L.length,C},this.beginShadows=function(){s=!0,A(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(L,x){t=A(L,x,0)},this.setState=function(L,x,C){let h=L.clippingPlanes,S=L.clipIntersection,f=L.clipShadows,d=e.get(L);if(!r||h===null||h.length===0||s&&!f)s?A(null):R();else{let m=s?0:i,P=m*4,M=d.clippingState||null;p.value=M,M=A(h,x,P,C);for(let y=0;y!==P;++y)M[y]=t[y];d.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function R(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(L,x,C,h){let S=L!==null?L.length:0,f=null;if(S!==0){if(f=p.value,h!==!0||f===null){let d=C+S*4,m=x.matrixWorldInverse;l.getNormalMatrix(m),(f===null||f.length<d)&&(f=new Float32Array(d));for(let P=0,M=C;P!==S;++P,M+=4)o.copy(L[P]).applyMatrix4(m,l),o.normal.toArray(f,M),f[M+3]=o.constant}p.value=f,p.needsUpdate=!0}return n.numPlanes=S,n.numIntersection=0,f}}var Xr=256,Cf=3,Lf=20,uo=256,po=16,Pf=3,Df=new a.Vector3,If=new a.Color,ii=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,s={}){let{size:o=256,position:l=Df}=s,p=this._renderer;this._setSize(o);let R=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);let L=p.autoClear,x=p.autoClearColor,C=p.autoClearDepth,h=p.autoClearStencil,S=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,S===null&&(n.background=p.getClearColor(If));let f=new a.CubeCamera(i,r,A);return f.position.copy(l),f.update(p,n),p.autoClear=L,p.autoClearColor=x,p.autoClearDepth=C,p.autoClearStencil=h,n.background=S,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(R,t)),this._applyPMREM(R),R}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Xr,(0,a.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?this._setSize(n.image.length===0?Xr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let n=this._cubeSize,t=ki(n,!1,!1),i=Math.log2(n)-Cf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ki(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Uf(),this._integrationMaterial=Nf());let t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/po);for(let o=0;o<=i;o++){let l=e.lodToRoughness(o,i);if(o>i-Pf)s.roughness.value=l,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{let p=l>0?Math.log2(t)+.5*Math.log2(6/(uo*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=p,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Ff());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}};function Uf(){return ai("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Nf(){return ai("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:po}},`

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
	`)}function Ff(){return ai("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lf}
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
	`)}function Of(e){let n=new WeakMap,t=new WeakMap,i=null;function r(x,C=!1){return x==null?null:C?o(x):s(x)}function s(x){if(x&&x.isTexture){let C=x.mapping;if(C===a.EquirectangularReflectionMapping||C===a.EquirectangularRefractionMapping)if(n.has(x)){let h=n.get(x).texture;return l(h,x.mapping)}else{let h=x.image;if(h&&h.height>0){let S=new vi(h.height);return S.fromEquirectangularTexture(e,x),n.set(x,S),x.addEventListener("dispose",R),l(S.texture,x.mapping)}else return null}}return x}function o(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let C=x.mapping,h=C===a.EquirectangularReflectionMapping||C===a.EquirectangularRefractionMapping,S=C===a.CubeReflectionMapping||C===a.CubeRefractionMapping;if(h||S){let f=t.get(x),d=f!==void 0?f.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==d)return i===null&&(i=new ii(e)),f=h?i.fromEquirectangular(x,f):i.fromCubemap(x,f),f.texture.pmremVersion=x.pmremVersion,t.set(x,f),f.texture;if(f!==void 0)return f.texture;{let m=x.image;return h&&m&&m.height>0||S&&m&&p(m)?(i===null&&(i=new ii(e)),f=h?i.fromEquirectangular(x):i.fromCubemap(x),f.texture.pmremVersion=x.pmremVersion,t.set(x,f),x.addEventListener("dispose",A),f.texture):null}}}return x}function l(x,C){return C===a.EquirectangularReflectionMapping?x.mapping=a.CubeReflectionMapping:C===a.EquirectangularRefractionMapping&&(x.mapping=a.CubeRefractionMapping),x}function p(x){let C=0,h=6;for(let S=0;S<h;S++)x[S]!==void 0&&C++;return C===h}function R(x){let C=x.target;C.removeEventListener("dispose",R);let h=n.get(C);h!==void 0&&(n.delete(C),h.dispose())}function A(x){let C=x.target;C.removeEventListener("dispose",A);let h=t.get(C);h!==void 0&&(t.delete(C),h.dispose())}function L(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:L}}function Hf(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&(0,a.warnOnce)("WebGLRenderer: "+i+" extension not supported."),r}}}function Bf(e,n,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(h=>delete r[h]);function l(h){p(h.target)}function p(h){h.index!==null&&n.remove(h.index);for(let f in h.attributes)n.remove(h.attributes[f]);h.removeEventListener("dispose",l),delete r[h.id],o.unregister(h);let S=s.get(h);S&&(n.remove(S),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function R(h,S){return r[S.id]!==void 0||(S.addEventListener("dispose",l),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function A(h){let S=h.attributes;for(let f in S)n.update(S[f],e.ARRAY_BUFFER)}function L(h){let S=h.index,f=h.attributes.position,d=0;if(f===void 0)return;let m=S!==null?S.count:f.count-1,P=f.count>=65535?a.Uint32BufferAttribute:a.Uint16BufferAttribute,M=new P(Math.ceil(m/3)*6,1),y=M.array;if(S!==null){let c=S.array;d=S.version;for(let v=0,E=0;v<m;v+=3){let T=c[v+0],D=c[v+1],O=c[v+2];y[E++]=T,y[E++]=D,y[E++]=D,y[E++]=O,y[E++]=O,y[E++]=T}}else{d=f.version;for(let c=0,v=0;c<m;c+=3){let E=c+0,T=c+1,D=c+2;y[v++]=E,y[v++]=T,y[v++]=T,y[v++]=D,y[v++]=D,y[v++]=E}}M.version=d;let b=s.get(h);b&&n.remove(b),s.set(h,M)}function x(h){let S=s.get(h);if(S){let f=h.index;f!==null&&S.version<f.version&&L(h)}else L(h);return s.get(h)}function C(){for(let h in r){let S=r[h].deref();S!==void 0&&p(S)}}return{get:R,update:A,getWireframeAttribute:x,dispose:C}}function Gf(e,n,t){let i;function r(L){i=L}let s,o;function l(L){s=L.type,o=L.bytesPerElement}function p(L,x){e.drawElements(i,x,s,L*o),t.update(x,i,1)}function R(L,x,C){C!==0&&(e.drawElementsInstanced(i,x,s,L*o,C),t.update(x,i,C))}function A(L,x,C){if(C===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,s,L,0,C);let S=0;for(let f=0;f<C;f++)S+=x[f];t.update(S,i,1)}this.setMode=r,this.setIndex=l,this.render=p,this.renderInstances=R,this.renderMultiDraw=A}function Vf(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=l*(s/3);break;case e.LINES:t.lines+=l*(s/2);break;case e.LINE_STRIP:t.lines+=l*(s-1);break;case e.LINE_LOOP:t.lines+=l*s;break;case e.POINTS:t.points+=l*s;break;default:(0,a.error)("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function kf(e,n,t){let i=new WeakMap,r=new a.Vector4;function s(o,l,p){let R=o.morphTargetInfluences,A=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,L=A!==void 0?A.length:0,x=i.get(l);if(x===void 0||x.count!==L){let E=function(){c.dispose(),i.delete(l),l.removeEventListener("dispose",E)};x!==void 0&&x.texture.dispose();let C=l.morphAttributes.position!==void 0,h=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],m=l.morphAttributes.color||[],P=0;C===!0&&(P=1),h===!0&&(P=2),S===!0&&(P=3);let M=l.attributes.position.count*P,y=1;M>n.maxTextureSize&&(y=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);let b=new Float32Array(M*y*4*L),c=new a.DataArrayTexture(b,M,y,L);c.type=a.FloatType,c.needsUpdate=!0;let v=P*4;for(let T=0;T<L;T++){let D=f[T],O=d[T],F=m[T],q=M*y*4*T;for(let W=0;W<D.count;W++){let X=W*v;C===!0&&(r.fromBufferAttribute(D,W),b[q+X+0]=r.x,b[q+X+1]=r.y,b[q+X+2]=r.z,b[q+X+3]=0),h===!0&&(r.fromBufferAttribute(O,W),b[q+X+4]=r.x,b[q+X+5]=r.y,b[q+X+6]=r.z,b[q+X+7]=0),S===!0&&(r.fromBufferAttribute(F,W),b[q+X+8]=r.x,b[q+X+9]=r.y,b[q+X+10]=r.z,b[q+X+11]=F.itemSize===4?r.w:1)}}x={count:L,texture:c,size:new a.Vector2(M,y)},i.set(l,x),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let C=0;for(let S=0;S<R.length;S++)C+=R[S];let h=l.morphTargetsRelative?1:1-C;p.getUniforms().setValue(e,"morphTargetBaseInfluence",h),p.getUniforms().setValue(e,"morphTargetInfluences",R)}p.getUniforms().setValue(e,"morphTargetsTexture",x.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:s}}function zf(e,n,t,i,r){let s=new WeakMap;function o(R){let A=r.render.frame,L=R.geometry,x=n.get(R,L);if(s.get(x)!==A&&(n.update(x),s.set(x,A)),R.isInstancedMesh&&(R.hasEventListener("dispose",p)===!1&&R.addEventListener("dispose",p),s.get(R)!==A&&(t.update(R.instanceMatrix,e.ARRAY_BUFFER),R.instanceColor!==null&&t.update(R.instanceColor,e.ARRAY_BUFFER),s.set(R,A))),R.isSkinnedMesh){let C=R.skeleton;s.get(C)!==A&&(C.update(),s.set(C,A))}return x}function l(){s=new WeakMap}function p(R){let A=R.target;A.removeEventListener("dispose",p),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:o,dispose:l}}var Wf={[a.LinearToneMapping]:"LINEAR_TONE_MAPPING",[a.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[a.CineonToneMapping]:"CINEON_TONE_MAPPING",[a.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[a.AgXToneMapping]:"AGX_TONE_MAPPING",[a.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[a.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function Xf(e,n,t,i,r,s){let o=new a.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,p=null,R=null,A=new a.BufferGeometry;A.setAttribute("position",new a.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new a.Float32BufferAttribute([0,2,0,0,2,0],2));let L=new a.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new a.Mesh(A,L),C=new a.OrthographicCamera(-1,1,1,-1,0,1),h=null,S=null,f=!1,d,m=null,P=[],M=!1,y=performance.now();this.setSize=function(b,c){o.setSize(b,c),l!==null&&l.setSize(b,c),p!==null&&p.setSize(b,c);for(let v=0;v<P.length;v++){let E=P[v];E.setSize&&E.setSize(b,c)}},this.setEffects=function(b){P=b,M=P.length>0&&P[0].isRenderPass===!0;let c=o.width,v=o.height;P.length>0&&l===null&&(l=new a.WebGLRenderTarget(c,v,{type:a.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),p=new a.WebGLRenderTarget(c,v,{type:a.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&P.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&R===null&&(R=new a.DepthTexture(c,v),s===!0&&(R.format=a.DepthStencilFormat,R.type=a.UnsignedInt248Type)),o.dispose(),o.depthTexture=E?R:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<P.length;T++){let D=P[T];D.setSize&&D.setSize(c,v),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(R)}},this.begin=function(b,c){if(f||b.toneMapping===a.NoToneMapping&&P.length===0)return!1;if(m=c,c!==null){let v=c.width,E=c.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=a.NoToneMapping,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=d,f=!0;let c=performance.now(),v=(c-y)/1e3;y=c;let E=o,T=l;for(let D=0;D<P.length;D++){let O=P[D];O.enabled!==!1&&(O.render(b,T,E,v),O.needsSwap!==!1&&(E=T,T=T===l?p:l))}if(h!==b.outputColorSpace||S!==b.toneMapping){h=b.outputColorSpace,S=b.toneMapping,L.defines={},a.ColorManagement.getTransfer(h)===a.SRGBTransfer&&(L.defines.SRGB_TRANSFER="");let D=Wf[S];D&&(L.defines[D]=""),L.needsUpdate=!0}L.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(m),b.render(x,C),m=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),p!==null&&p.dispose(),R!==null&&R.dispose(),A.dispose(),L.dispose()}}var ho=new a.Texture,mo=new a.DepthTexture(1,1),go=new a.CubeDepthTexture(1),_o=new a.DataArrayTexture,vo=new a.Data3DTexture,xo=new a.CubeTexture,qr=[],Yr=[],Kr=new Float32Array(16),$r=new Float32Array(9),Zr=new Float32Array(4);function ri(e,n,t){let i=e[0];if(i<=0||i>0)return e;let r=n*t,s=qr[r];if(s===void 0&&(s=new Float32Array(r),qr[r]=s),n!==0){i.toArray(s,0);for(let o=1,l=0;o!==n;++o)l+=t,e[o].toArray(s,l)}return s}function Pt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Dt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Wi(e,n){let t=Yr[n];t===void 0&&(t=new Int32Array(n),Yr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function qf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Yf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Pt(t,n))return;e.uniform2fv(this.addr,n),Dt(t,n)}}function Kf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Pt(t,n))return;e.uniform3fv(this.addr,n),Dt(t,n)}}function $f(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Pt(t,n))return;e.uniform4fv(this.addr,n),Dt(t,n)}}function Zf(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Pt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Dt(t,n)}else{if(Pt(t,i))return;Zr.set(i),e.uniformMatrix2fv(this.addr,!1,Zr),Dt(t,i)}}function Qf(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Pt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Dt(t,n)}else{if(Pt(t,i))return;$r.set(i),e.uniformMatrix3fv(this.addr,!1,$r),Dt(t,i)}}function jf(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Pt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Dt(t,n)}else{if(Pt(t,i))return;Kr.set(i),e.uniformMatrix4fv(this.addr,!1,Kr),Dt(t,i)}}function Jf(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function ed(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Pt(t,n))return;e.uniform2iv(this.addr,n),Dt(t,n)}}function td(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Pt(t,n))return;e.uniform3iv(this.addr,n),Dt(t,n)}}function nd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Pt(t,n))return;e.uniform4iv(this.addr,n),Dt(t,n)}}function id(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function ad(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Pt(t,n))return;e.uniform2uiv(this.addr,n),Dt(t,n)}}function rd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Pt(t,n))return;e.uniform3uiv(this.addr,n),Dt(t,n)}}function od(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Pt(t,n))return;e.uniform4uiv(this.addr,n),Dt(t,n)}}function Xi(e){return e.version===0&&(e.compareFunction=a.AlwaysCompare,e.needsUpdate=!0),e}function sd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?s=Xi(mo):s=ho,t.setTexture2D(n||s,r)}function ld(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||vo,r)}function cd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Xi(go):s=xo,t.setTextureCube(n||s,r)}function fd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||_o,r)}function dd(e){switch(e){case 5126:return qf;case 35664:return Yf;case 35665:return Kf;case 35666:return $f;case 35674:return Zf;case 35675:return Qf;case 35676:return jf;case 5124:case 35670:return Jf;case 35667:case 35671:return ed;case 35668:case 35672:return td;case 35669:case 35673:return nd;case 5125:return id;case 36294:return ad;case 36295:return rd;case 36296:return od;case 35678:case 36198:case 36298:case 36306:case 35682:return sd;case 35679:case 36299:case 36307:return ld;case 35680:case 36300:case 36308:case 36293:return cd;case 36289:case 36303:case 36311:case 36292:return fd}}function ud(e,n){e.uniform1fv(this.addr,n)}function pd(e,n){let t=ri(n,this.size,2);e.uniform2fv(this.addr,t)}function hd(e,n){let t=ri(n,this.size,3);e.uniform3fv(this.addr,t)}function md(e,n){let t=ri(n,this.size,4);e.uniform4fv(this.addr,t)}function gd(e,n){let t=ri(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function _d(e,n){let t=ri(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function vd(e,n){let t=ri(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function xd(e,n){e.uniform1iv(this.addr,n)}function Md(e,n){e.uniform2iv(this.addr,n)}function Ed(e,n){e.uniform3iv(this.addr,n)}function Sd(e,n){e.uniform4iv(this.addr,n)}function Td(e,n){e.uniform1uiv(this.addr,n)}function Rd(e,n){e.uniform2uiv(this.addr,n)}function bd(e,n){e.uniform3uiv(this.addr,n)}function Ad(e,n){e.uniform4uiv(this.addr,n)}function wd(e,n,t){let i=this.cache,r=n.length,s=Wi(t,r);Pt(i,s)||(e.uniform1iv(this.addr,s),Dt(i,s));let o;this.type===e.SAMPLER_2D_SHADOW?o=Xi(mo):o=ho;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||o,s[l])}function yd(e,n,t){let i=this.cache,r=n.length,s=Wi(t,r);Pt(i,s)||(e.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||vo,s[o])}function Cd(e,n,t){let i=this.cache,r=n.length,s=Wi(t,r);Pt(i,s)||(e.uniform1iv(this.addr,s),Dt(i,s));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Xi(go):o=xo;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||o,s[l])}function Ld(e,n,t){let i=this.cache,r=n.length,s=Wi(t,r);Pt(i,s)||(e.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||_o,s[o])}function Pd(e){switch(e){case 5126:return ud;case 35664:return pd;case 35665:return hd;case 35666:return md;case 35674:return gd;case 35675:return _d;case 35676:return vd;case 5124:case 35670:return xd;case 35667:case 35671:return Md;case 35668:case 35672:return Ed;case 35669:case 35673:return Sd;case 5125:return Td;case 36294:return Rd;case 36295:return bd;case 36296:return Ad;case 35678:case 36198:case 36298:case 36306:case 35682:return wd;case 35679:case 36299:case 36307:return yd;case 35680:case 36300:case 36308:case 36293:return Cd;case 36289:case 36303:case 36311:case 36292:return Ld}}var wa=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dd(t.type)}},ya=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pd(t.type)}},Ca=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(n,t[l.id],i)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function Qr(e,n){e.seq.push(n),e.map[n.id]=n}function Dd(e,n,t){let i=e.name,r=i.length;for(Ra.lastIndex=0;;){let s=Ra.exec(i),o=Ra.lastIndex,l=s[1],p=s[2]==="]",R=s[3];if(p&&(l=l|0),R===void 0||R==="["&&o+2===r){Qr(t,R===void 0?new wa(l,e,n):new ya(l,e,n));break}else{let L=t.map[l];L===void 0&&(L=new Ca(l),Qr(t,L)),t=L}}}var ni=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=n.getActiveUniform(t,o),p=n.getUniformLocation(t,l.name);Dd(l,p,this)}let r=[],s=[];for(let o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(n,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(n,i,r)}setOptional(n,t,i){let r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let s=0,o=t.length;s!==o;++s){let l=t[s],p=i[l.id];p.needsUpdate!==!1&&l.setValue(n,p.value,r)}}static seqWithValue(n,t){let i=[];for(let r=0,s=n.length;r!==s;++r){let o=n[r];o.id in t&&i.push(o)}return i}};function jr(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var Id=37297,Ud=0;function Nd(e,n){let t=e.split(`
`),i=[],r=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let o=r;o<s;o++){let l=o+1;i.push(`${l===n?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Jr=new a.Matrix3;function Fd(e){a.ColorManagement._getMatrix(Jr,a.ColorManagement.workingColorSpace,e);let n=`mat3( ${Jr.elements.map(t=>t.toFixed(4))} )`;switch(a.ColorManagement.getTransfer(e)){case a.LinearTransfer:return[n,"LinearTransferOETF"];case a.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,a.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function eo(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Nd(e.getShaderSource(n),l)}else return s}function Od(e,n){let t=Fd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hd={[a.LinearToneMapping]:"Linear",[a.ReinhardToneMapping]:"Reinhard",[a.CineonToneMapping]:"Cineon",[a.ACESFilmicToneMapping]:"ACESFilmic",[a.AgXToneMapping]:"AgX",[a.NeutralToneMapping]:"Neutral",[a.CustomToneMapping]:"Custom"};function Bd(e,n){let t=Hd[n];return t===void 0?((0,a.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gi=new a.Vector3;function Gd(){a.ColorManagement.getLuminanceCoefficients(Gi);let e=Gi.x.toFixed(4),n=Gi.y.toFixed(4),t=Gi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_i).join(`
`)}function kd(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function zd(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(n,r),o=s.name,l=1;s.type===e.FLOAT_MAT2&&(l=2),s.type===e.FLOAT_MAT3&&(l=3),s.type===e.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:e.getAttribLocation(n,o),locationSize:l}}return t}function _i(e){return e!==""}function to(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function no(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Wd=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(e){return e.replace(Wd,Xd)}function Xd(e,n){let t=ze[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return La(t)}var qd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function io(e){return e.replace(qd,Yd)}function Yd(e,n,t,i){let r="";for(let s=parseInt(n);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ao(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var Kd={[a.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[a.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function $d(e){return Kd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zd={[a.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function Qd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Zd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jd={[a.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[a.MixOperation]:"ENVMAP_BLENDING_MIX",[a.AddOperation]:"ENVMAP_BLENDING_ADD"};function Jd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":jd[e.combine]||"ENVMAP_BLENDING_NONE"}function eu(e,n,t,i){let r=e.getContext(),s=t.defines,o=t.vertexShader,l=t.fragmentShader,p=$d(t),R=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Qd(t),L=Jd(t),x=Vd(t),C=kd(s),h=r.createProgram(),S,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(_i).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C].filter(_i).join(`
`),f.length>0&&(f+=`
`)):(S=[ao(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_i).join(`
`),f=[ao(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,C,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+R:"",t.envMap?"#define "+A:"",t.envMap?"#define "+L:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==a.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==a.NoToneMapping?ze.tonemapping_pars_fragment:"",t.toneMapping!==a.NoToneMapping?Bd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Od("linearToOutputTexel",t.outputColorSpace),Gd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_i).join(`
`)),o=La(o),o=to(o,t),o=no(o,t),l=La(l),l=to(l,t),l=no(l,t),o=io(o),l=io(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",t.glslVersion===a.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===a.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let m=d+S+o,P=d+f+l,M=jr(r,r.VERTEX_SHADER,m),y=jr(r,r.FRAGMENT_SHADER,P);r.attachShader(h,M),r.attachShader(h,y),t.index0AttributeName!==void 0?r.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function b(T){if(e.debug.checkShaderErrors){let D=r.getProgramInfoLog(h)||"",O=r.getShaderInfoLog(M)||"",F=r.getShaderInfoLog(y)||"",q=D.trim(),W=O.trim(),X=F.trim(),H=!0,Z=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,h,M,y);else{let I=eo(r,M,"vertex"),U=eo(r,y,"fragment");(0,a.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+q+`
`+I+`
`+U)}else q!==""?(0,a.warn)("WebGLProgram: Program Info Log:",q):(W===""||X==="")&&(Z=!1);Z&&(T.diagnostics={runnable:H,programLog:q,vertexShader:{log:W,prefix:S},fragmentShader:{log:X,prefix:f}})}r.deleteShader(M),r.deleteShader(y),c=new ni(r,h),v=zd(r,h)}let c;this.getUniforms=function(){return c===void 0&&b(this),c};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(h,Id)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ud++,this.cacheKey=n,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=y,this}var tu=0,Pa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new Da(n),t.set(n,i)),i}},Da=class{constructor(n){this.id=tu++,this.code=n,this.usedTimes=0}};function nu(e){return e===a.RGFormat||e===a.RG11_EAC_Format||e===a.RED_GREEN_RGTC2_Format}function iu(e,n,t,i,r,s){let o=new a.Layers,l=new Pa,p=new Set,R=[],A=new Map,L=i.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(c){return p.add(c),c===0?"uv":`uv${c}`}function h(c,v,E,T,D,O){let F=T.fog,q=D.geometry,W=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?T.environment:null,X=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,H=n.get(c.envMap||W,X),Z=x[c.type],I=i.precision;c.precision!==null&&(I=i.getMaxPrecision(c.precision),I!==c.precision&&(0,a.warn)("WebGLProgram.getParameters:",c.precision,"not supported, using",I,"instead."));let U=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,V=U!==void 0?U.length:0,ne=0;q.morphAttributes.position!==void 0&&(ne=1),q.morphAttributes.normal!==void 0&&(ne=2),q.morphAttributes.color!==void 0&&(ne=3);let se,z,ie,Ee;if(Z){let ve=Sn[Z];se=ve.vertexShader,z=ve.fragmentShader}else{se=c.vertexShader,z=c.fragmentShader;let ve=l.getVertexShaderStage(c),ke=l.getFragmentShaderStage(c);l.update(c,ve,ke),ie=ve.id,Ee=ke.id}let Pe=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,At=D.isBatchedMesh===!0,Fe=!!c.map,qe=!!c.matcap,ht=!!H,Ye=ht&&H.isPMREMTexture===!0,Ht=!!c.aoMap,Et=!!c.lightMap,Zt=!!c.bumpMap&&c.wireframe===!1,mt=!!c.normalMap,rn=!!c.displacementMap,Bt=!!c.emissiveMap,qt=!!c.metalnessMap,Qt=!!c.roughnessMap,jt=c.anisotropy>0,k=c.clearcoat>0,Jt=c.diffuseRoughness>0,gt=c.dispersion>0,_t=c.retroreflectivity>0,de=c.iridescence>0,Ct=c.sheen>0,Ie=c.transmission>0,He=jt&&!!c.anisotropyMap,w=k&&!!c.clearcoatMap,g=k&&!!c.clearcoatNormalMap,Y=k&&!!c.clearcoatRoughnessMap,ae=Jt&&!!c.diffuseRoughnessMap,te=de&&!!c.iridescenceMap,ce=de&&!!c.iridescenceThicknessMap,ue=Ct&&!!c.sheenColorMap,J=Ct&&!!c.sheenRoughnessMap,ee=!!c.specularMap,fe=!!c.specularColorMap,be=!!c.specularIntensityMap,N=Ie&&!!c.transmissionMap,j=Ie&&!!c.thicknessMap,re=!!c.gradientMap,le=!!c.alphaMap,me=c.alphaTest>0,_e=!!c.alphaHash,Ue=!!c.extensions,oe=a.NoToneMapping;c.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(oe=e.toneMapping);let Ve=Ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ce={shaderID:Z,shaderType:c.type,shaderName:c.name,vertexShader:se,fragmentShader:z,defines:c.defines,customVertexShaderID:ie,customFragmentShaderID:Ee,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:I,batching:At,batchingColor:At&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:a.ColorManagement.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:Fe,matcap:qe,envMap:ht,envMapMode:ht&&H.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ve.length-1:null,envMapSize:Ye?Ve[0].width:null,aoMap:Ht,lightMap:Et,bumpMap:Zt,normalMap:mt,displacementMap:rn,emissiveMap:Bt,normalMapObjectSpace:mt&&c.normalMapType===a.ObjectSpaceNormalMap,normalMapTangentSpace:mt&&c.normalMapType===a.TangentSpaceNormalMap,packedNormalMap:mt&&c.normalMapType===a.TangentSpaceNormalMap&&nu(c.normalMap.format),metalnessMap:qt,roughnessMap:Qt,anisotropy:jt,anisotropyMap:He,clearcoat:k,clearcoatMap:w,clearcoatNormalMap:g,clearcoatRoughnessMap:Y,diffuseRoughness:Jt,diffuseRoughnessMap:ae,dispersion:gt,retroreflection:_t,iridescence:de,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Ct,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:ee,specularColorMap:fe,specularIntensityMap:be,transmission:Ie,transmissionMap:N,thicknessMap:j,gradientMap:re,opaque:c.transparent===!1&&c.blending===a.NormalBlending&&c.alphaToCoverage===!1,alphaMap:le,alphaTest:me,alphaHash:_e,combine:c.combine,mapUv:Fe&&C(c.map.channel),aoMapUv:Ht&&C(c.aoMap.channel),lightMapUv:Et&&C(c.lightMap.channel),bumpMapUv:Zt&&C(c.bumpMap.channel),normalMapUv:mt&&C(c.normalMap.channel),displacementMapUv:rn&&C(c.displacementMap.channel),emissiveMapUv:Bt&&C(c.emissiveMap.channel),metalnessMapUv:qt&&C(c.metalnessMap.channel),roughnessMapUv:Qt&&C(c.roughnessMap.channel),anisotropyMapUv:He&&C(c.anisotropyMap.channel),clearcoatMapUv:w&&C(c.clearcoatMap.channel),clearcoatNormalMapUv:g&&C(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&C(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&C(c.diffuseRoughnessMap.channel),iridescenceMapUv:te&&C(c.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&C(c.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&C(c.sheenColorMap.channel),sheenRoughnessMapUv:J&&C(c.sheenRoughnessMap.channel),specularMapUv:ee&&C(c.specularMap.channel),specularColorMapUv:fe&&C(c.specularColorMap.channel),specularIntensityMapUv:be&&C(c.specularIntensityMap.channel),transmissionMapUv:N&&C(c.transmissionMap.channel),thicknessMapUv:j&&C(c.thicknessMap.channel),alphaMapUv:le&&C(c.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(mt||jt),vertexNormals:!!q.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(Fe||le),fog:!!F,useFog:c.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||q.attributes.normal===void 0&&mt===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:L,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ne,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&c.map.isVideoTexture===!0&&a.ColorManagement.getTransfer(c.map.colorSpace)===a.SRGBTransfer,decodeVideoTextureEmissive:Bt&&c.emissiveMap.isVideoTexture===!0&&a.ColorManagement.getTransfer(c.emissiveMap.colorSpace)===a.SRGBTransfer,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===a.DoubleSide,flipSided:c.side===a.BackSide,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:Ue&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&c.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Ce.vertexUv1s=p.has(1),Ce.vertexUv2s=p.has(2),Ce.vertexUv3s=p.has(3),p.clear(),Ce}function S(c){let v=[];if(c.shaderID?v.push(c.shaderID):(v.push(c.customVertexShaderID),v.push(c.customFragmentShaderID)),c.defines!==void 0)for(let E in c.defines)v.push(E),v.push(c.defines[E]);return c.isRawShaderMaterial===!1&&(f(v,c),d(v,c)),v.push(c.customProgramCacheKey),v.join()}function f(c,v){c.push(v.precision),c.push(v.outputColorSpace),c.push(v.envMapMode),c.push(v.envMapPMREM),c.push(v.envMapMaxLod),c.push(v.envMapSize),c.push(v.mapUv),c.push(v.alphaMapUv),c.push(v.lightMapUv),c.push(v.aoMapUv),c.push(v.bumpMapUv),c.push(v.normalMapUv),c.push(v.displacementMapUv),c.push(v.emissiveMapUv),c.push(v.metalnessMapUv),c.push(v.roughnessMapUv),c.push(v.anisotropyMapUv),c.push(v.clearcoatMapUv),c.push(v.clearcoatNormalMapUv),c.push(v.clearcoatRoughnessMapUv),c.push(v.diffuseRoughnessMapUv),c.push(v.iridescenceMapUv),c.push(v.iridescenceThicknessMapUv),c.push(v.sheenColorMapUv),c.push(v.sheenRoughnessMapUv),c.push(v.specularMapUv),c.push(v.specularColorMapUv),c.push(v.specularIntensityMapUv),c.push(v.transmissionMapUv),c.push(v.thicknessMapUv),c.push(v.combine),c.push(v.fogExp2),c.push(v.sizeAttenuation),c.push(v.morphTargetsCount),c.push(v.numSunLights),c.push(v.numDirLights),c.push(v.numPointLights),c.push(v.numSpotLights),c.push(v.numSpotLightMaps),c.push(v.numHemiLights),c.push(v.numRectAreaLights),c.push(v.numSunLightShadows),c.push(v.numDirLightShadows),c.push(v.numPointLightShadows),c.push(v.numSpotLightShadows),c.push(v.numSpotLightShadowsWithMaps),c.push(v.numLightProbeGrids),c.push(v.shadowMapType),c.push(v.toneMapping),c.push(v.numClippingPlanes),c.push(v.numClipIntersection),c.push(v.depthPacking)}function d(c,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),c.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),c.push(o.mask)}function m(c){let v=x[c.type],E;if(v){let T=Sn[v];E=a.UniformsUtils.clone(T.uniforms)}else E=c.uniforms;return E}function P(c,v){let E=A.get(v);return E!==void 0?++E.usedTimes:(E=new eu(e,v,c,r),R.push(E),A.set(v,E)),E}function M(c){if(--c.usedTimes===0){let v=R.indexOf(c);R[v]=R[R.length-1],R.pop(),A.delete(c.cacheKey),c.destroy()}}function y(c){l.remove(c)}function b(){l.dispose()}return{getParameters:h,getProgramCacheKey:S,getUniforms:m,acquireProgram:P,releaseProgram:M,releaseShaderCache:y,programs:R,dispose:b}}function au(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function r(o,l,p){e.get(o)[l]=p}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:s}}function ru(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ro(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function oo(){let e=[],n=0,t=[],i=[],r=[];function s(){n=0,t.length=0,i.length=0,r.length=0}function o(x){let C=0;return x.isInstancedMesh&&(C+=2),x.isSkinnedMesh&&(C+=1),C}function l(x,C,h,S,f,d){let m=e[n];return m===void 0?(m={id:x.id,object:x,geometry:C,material:h,materialVariant:o(x),groupOrder:S,renderOrder:x.renderOrder,z:f,group:d},e[n]=m):(m.id=x.id,m.object=x,m.geometry=C,m.material=h,m.materialVariant=o(x),m.groupOrder=S,m.renderOrder=x.renderOrder,m.z=f,m.group=d),n++,m}function p(x,C,h,S,f,d,m){m.reversedDepth===!0&&(f=-f);let P=l(x,C,h,S,f,d);h.transmission>0?i.push(P):h.transparent===!0?r.push(P):t.push(P)}function R(x,C,h,S,f,d){let m=l(x,C,h,S,f,d);h.transmission>0?i.unshift(m):h.transparent===!0?r.unshift(m):t.unshift(m)}function A(x,C){t.length>1&&t.sort(x||ru),i.length>1&&i.sort(C||ro),r.length>1&&r.sort(C||ro)}function L(){for(let x=n,C=e.length;x<C;x++){let h=e[x];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:p,unshift:R,finish:L,sort:A}}function ou(){let e=new WeakMap;function n(i,r){let s=e.get(i),o;return s===void 0?(o=new oo,e.set(i,[o])):r>=s.length?(o=new oo,s.push(o)):o=s[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function su(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new a.Vector3,color:new a.Color};break;case"SpotLight":t={position:new a.Vector3,direction:new a.Vector3,color:new a.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new a.Vector3,color:new a.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new a.Vector3,skyColor:new a.Color,groundColor:new a.Color};break;case"RectAreaLight":t={color:new a.Color,position:new a.Vector3,halfWidth:new a.Vector3,halfHeight:new a.Vector3};break}return e[n.id]=t,t}}}function lu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var cu=0;function fu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function du(e){let n=new su,t=lu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new a.Vector3,s=new a.Matrix4,o=new a.Matrix4;function l(R){let A=0,L=0,x=0,C=0,h=0,S=0,f=0,d=0,m=0,P=0,M=0,y=0,b=0,c=0,v=0,E=0;R.sort(fu);for(let D=0,O=R.length;D<O;D++){let F=R[D],q=F.color,W=F.intensity,X=F.distance,H=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===a.RGFormat?H=F.shadow.map.texture:H=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)A+=q.r*W,L+=q.g*W,x+=q.b*W;else if(F.isSunLight){let Z=n.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let I=F.shadow,U=t.get(F);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[h]=U,i.sunShadowMap[h]=H;let V=I.getViewportCount();for(let ne=0;ne<V;ne++)i.sunShadowMatrix[S+ne]=I.getMatrix(ne),i.sunShadowCascade[S+ne]=I._cascadeData[ne];S+=V,h++}i.sun[C]=Z,C++}else if(F.isDirectionalLight){let Z=n.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let I=F.shadow,U=t.get(F);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=F.shadow.matrix,y++}i.directional[f]=Z,f++}else if(F.isSpotLight){let Z=n.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy(q).multiplyScalar(W),Z.distance=X,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,i.spot[m]=Z;let I=F.shadow;if(F.map&&(i.spotLightMap[v]=F.map,v++,I.updateMatrices(F),F.castShadow&&E++),i.spotLightMatrix[m]=I.matrix,F.castShadow){let U=t.get(F);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=H,c++}m++}else if(F.isRectAreaLight){let Z=n.get(F);Z.color.copy(q).multiplyScalar(W),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),i.rectArea[P]=Z,P++}else if(F.isPointLight){let Z=n.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){let I=F.shadow,U=t.get(F);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,U.shadowCameraNear=I.camera.near,U.shadowCameraFar=I.camera.far,i.pointShadow[d]=U,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=F.shadow.matrix,b++}i.point[d]=Z,d++}else if(F.isHemisphereLight){let Z=n.get(F);Z.skyColor.copy(F.color).multiplyScalar(W),Z.groundColor.copy(F.groundColor).multiplyScalar(W),i.hemi[M]=Z,M++}}P>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=L,i.ambient[2]=x;let T=i.hash;(T.sunLength!==C||T.directionalLength!==f||T.pointLength!==d||T.spotLength!==m||T.rectAreaLength!==P||T.hemiLength!==M||T.numSunShadows!==h||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==c||T.numSpotMaps!==v)&&(i.sun.length=C,i.directional.length=f,i.spot.length=m,i.rectArea.length=P,i.point.length=d,i.hemi.length=M,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=c,i.spotShadowMap.length=c,i.spotLightMatrix.length=c+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,T.sunLength=C,T.directionalLength=f,T.pointLength=d,T.spotLength=m,T.rectAreaLength=P,T.hemiLength=M,T.numSunShadows=h,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=c,T.numSpotMaps=v,i.version=cu++)}function p(R,A){let L=0,x=0,C=0,h=0,S=0,f=0,d=A.matrixWorldInverse;for(let m=0,P=R.length;m<P;m++){let M=R[m];if(M.isSunLight){let y=i.sun[L];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),L++}else if(M.isDirectionalLight){let y=i.directional[x];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),x++}else if(M.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),h++}else if(M.isRectAreaLight){let y=i.rectArea[S];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let y=i.point[C];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),C++}else if(M.isHemisphereLight){let y=i.hemi[f];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),f++}}}return{setup:l,setupView:p,state:i}}function so(e){let n=new du(e),t=[],i=[],r=[];function s(L){A.camera=L,t.length=0,i.length=0,r.length=0}function o(L){L.isLightProbeGrid?r.push(L):t.push(L)}function l(L){i.push(L)}function p(){n.setup(t),r.sort((L,x)=>L.priority-x.priority||L.id-x.id)}function R(L){n.setupView(t,L)}let A={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:A,setupLights:p,setupLightsView:R,pushLight:o,pushShadow:l}}function uu(e){let n=new WeakMap;function t(r,s=0){let o=n.get(r),l;return o===void 0?(l=new so(e),n.set(r,[l])):s>=o.length?(l=new so(e),o.push(l)):l=o[s],l}function i(){n=new WeakMap}return{get:t,dispose:i}}var pu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hu=`uniform sampler2D shadow_pass;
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
}`,mu=[new a.Vector3(1,0,0),new a.Vector3(-1,0,0),new a.Vector3(0,1,0),new a.Vector3(0,-1,0),new a.Vector3(0,0,1),new a.Vector3(0,0,-1)],gu=[new a.Vector3(0,-1,0),new a.Vector3(0,-1,0),new a.Vector3(0,0,1),new a.Vector3(0,0,-1),new a.Vector3(0,-1,0),new a.Vector3(0,-1,0)],lo=new a.Matrix4,gi=new a.Vector3,ba=new a.Vector3;function _u(e,n,t){let i=new a.Frustum,r=new a.Vector2,s=new a.Vector2,o=new a.Vector4,l=new a.MeshDepthMaterial,p=new a.MeshDistanceMaterial,R={},A=t.maxTextureSize,L={[a.FrontSide]:a.BackSide,[a.BackSide]:a.FrontSide,[a.DoubleSide]:a.DoubleSide},x=new a.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a.Vector2},radius:{value:4}},vertexShader:pu,fragmentShader:hu}),C=x.clone();C.defines.HORIZONTAL_PASS=1;let h=new a.BufferGeometry;h.setAttribute("position",new a.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new a.Mesh(h,x),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a.PCFShadowMap;let d=this.type;this.render=function(b,c,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===a.PCFSoftShadowMap&&((0,a.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=a.PCFShadowMap);let E=e.getRenderTarget(),T=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),O=e.state;O.setBlending(a.NoBlending),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=d!==this.type;F&&c.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(W=>W.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,W=b.length;q<W;q++){let X=b[q],H=X.shadow;if(H===void 0){(0,a.warn)("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Z=H.getFrameExtents();r.multiply(Z),s.copy(H.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(s.x=Math.floor(A/Z.x),r.x=s.x*Z.x,H.mapSize.x=s.x),r.y>A&&(s.y=Math.floor(A/Z.y),r.y=s.y*Z.y,H.mapSize.y=s.y));let I=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=I,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===a.VSMShadowMap){if(X.isPointLight){(0,a.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new a.WebGLRenderTarget(r.x,r.y,{format:a.RGFormat,type:a.HalfFloatType,minFilter:a.LinearFilter,magFilter:a.LinearFilter,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new a.DepthTexture(r.x,r.y,a.FloatType),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=a.DepthFormat,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=a.NearestFilter,H.map.depthTexture.magFilter=a.NearestFilter}else X.isPointLight?(H.map=new vi(r.x),H.map.depthTexture=new a.CubeDepthTexture(r.x,a.UnsignedIntType)):(H.map=new a.WebGLRenderTarget(r.x,r.y),H.map.depthTexture=new a.DepthTexture(r.x,r.y,a.UnsignedIntType)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=a.DepthFormat,this.type===a.PCFShadowMap?(H.map.depthTexture.compareFunction=I?a.GreaterEqualCompare:a.LessEqualCompare,H.map.depthTexture.minFilter=a.LinearFilter,H.map.depthTexture.magFilter=a.LinearFilter):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=a.NearestFilter,H.map.depthTexture.magFilter=a.NearestFilter);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let U=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,v);let V=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let ne=0;ne<U;ne++){let se=H.getCamera(ne);if(X.isPointLight){let z=H.camera,ie=H.matrix,Ee=X.distance||z.far;Ee!==z.far&&(z.far=Ee,z.updateProjectionMatrix()),gi.setFromMatrixPosition(X.matrixWorld),z.position.copy(gi),ba.copy(z.position),ba.add(mu[ne]),z.up.copy(gu[ne]),z.lookAt(ba),z.updateMatrixWorld(),ie.makeTranslation(-gi.x,-gi.y,-gi.z),lo.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(lo,z.coordinateSystem,z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,ne),e.clear();else{ne===0&&(e.setRenderTarget(H.map),e.clear());let z=H.getViewport(ne);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),O.viewport(o)}i=H.getFrustum(ne),M(c,v,se,X,V,this.type)}H.isPointLightShadow!==!0&&this.type===a.VSMShadowMap&&m(H,v),H.needsUpdate=!1}d=this.type,f.needsUpdate=!1,e.setRenderTarget(E,T,D)};function m(b,c){let v=n.update(S);x.defines.VSM_SAMPLES!==b.blurSamples&&(x.defines.VSM_SAMPLES=b.blurSamples,C.defines.VSM_SAMPLES=b.blurSamples,x.needsUpdate=!0,C.needsUpdate=!0),b.mapPass===null?b.mapPass=new a.WebGLRenderTarget(r.x,r.y,{format:a.RGFormat,type:a.HalfFloatType}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),x.uniforms.shadow_pass.value=b.map.depthTexture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(c,null,v,x,S,null),C.uniforms.shadow_pass.value=b.mapPass.texture,C.uniforms.resolution.value.set(b.map.width,b.map.height),C.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(c,null,v,C,S,null)}function P(b,c,v,E){let T=null,D=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)T=D;else if(T=v.isPointLight===!0?p:l,e.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let O=T.uuid,F=c.uuid,q=R[O];q===void 0&&(q={},R[O]=q);let W=q[F];W===void 0&&(W=T.clone(),q[F]=W,c.addEventListener("dispose",y)),T=W}if(T.visible=c.visible,T.wireframe=c.wireframe,E===a.VSMShadowMap?T.side=c.shadowSide!==null?c.shadowSide:c.side:T.side=c.shadowSide!==null?c.shadowSide:L[c.side],T.alphaMap=c.alphaMap,T.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,T.map=c.map,T.clipShadows=c.clipShadows,T.clippingPlanes=c.clippingPlanes,T.clipIntersection=c.clipIntersection,T.displacementMap=c.displacementMap,T.displacementScale=c.displacementScale,T.displacementBias=c.displacementBias,T.wireframeLinewidth=c.wireframeLinewidth,T.linewidth=c.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=e.properties.get(T);O.light=v}return T}function M(b,c,v,E,T,D){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===a.VSMShadowMap)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let q=n.update(b),W=b.material;if(Array.isArray(W)){let X=q.groups;for(let H=0,Z=X.length;H<Z;H++){let I=X[H],U=W[I.materialIndex];if(U&&U.visible){let V=P(b,U,E,D);b.onBeforeShadow(e,b,c,v,q,V,I),e.renderBufferDirect(v,null,q,V,b,I),b.onAfterShadow(e,b,c,v,q,V,I)}}}else if(W.visible){let X=P(b,W,E,D);b.onBeforeShadow(e,b,c,v,q,X,null),e.renderBufferDirect(v,null,q,X,b,null),b.onAfterShadow(e,b,c,v,q,X,null)}}let F=b.children;for(let q=0,W=F.length;q<W;q++)M(F[q],c,v,E,T,D)}function y(b){b.target.removeEventListener("dispose",y);for(let v in R){let E=R[v],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function vu(e,n){function t(){let N=!1,j=new a.Vector4,re=null,le=new a.Vector4(0,0,0,0);return{setMask:function(me){re!==me&&!N&&(e.colorMask(me,me,me,me),re=me)},setLocked:function(me){N=me},setClear:function(me,_e,Ue,oe,Ve){Ve===!0&&(me*=oe,_e*=oe,Ue*=oe),j.set(me,_e,Ue,oe),le.equals(j)===!1&&(e.clearColor(me,_e,Ue,oe),le.copy(j))},reset:function(){N=!1,re=null,le.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,re=null,le=null,me=null;return{setReversed:function(_e){if(j!==_e){let Ue=n.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),j=_e;let oe=me;me=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(_e){_e?ge(e.DEPTH_TEST):Ge(e.DEPTH_TEST)},setMask:function(_e){re!==_e&&!N&&(e.depthMask(_e),re=_e)},setFunc:function(_e){if(j&&(_e=a.ReversedDepthFuncs[_e]),le!==_e){switch(_e){case a.NeverDepth:e.depthFunc(e.NEVER);break;case a.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case a.LessDepth:e.depthFunc(e.LESS);break;case a.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case a.EqualDepth:e.depthFunc(e.EQUAL);break;case a.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case a.GreaterDepth:e.depthFunc(e.GREATER);break;case a.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=_e}},setLocked:function(_e){N=_e},setClear:function(_e){me!==_e&&(me=_e,j&&(_e=1-_e),e.clearDepth(_e))},reset:function(){N=!1,re=null,le=null,me=null,j=!1}}}function r(){let N=!1,j=null,re=null,le=null,me=null,_e=null,Ue=null,oe=null,Ve=null;return{setTest:function(Ce){N||(Ce?ge(e.STENCIL_TEST):Ge(e.STENCIL_TEST))},setMask:function(Ce){j!==Ce&&!N&&(e.stencilMask(Ce),j=Ce)},setFunc:function(Ce,ve,ke){(re!==Ce||le!==ve||me!==ke)&&(e.stencilFunc(Ce,ve,ke),re=Ce,le=ve,me=ke)},setOp:function(Ce,ve,ke){(_e!==Ce||Ue!==ve||oe!==ke)&&(e.stencilOp(Ce,ve,ke),_e=Ce,Ue=ve,oe=ke)},setLocked:function(Ce){N=Ce},setClear:function(Ce){Ve!==Ce&&(e.clearStencil(Ce),Ve=Ce)},reset:function(){N=!1,j=null,re=null,le=null,me=null,_e=null,Ue=null,oe=null,Ve=null}}}let s=new t,o=new i,l=new r,p={},R=new WeakMap,A={},L={},x={},C=new WeakMap,h=[],S=null,f=!1,d=null,m=null,P=null,M=null,y=null,b=null,c=null,v=new a.Color(0,0,0),E=0,T=!1,D=null,O=null,F=null,q=null,W=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,I=e.getParameter(e.VERSION);I.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(I)[1]),H=Z>=1):I.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),H=Z>=2);let U=null,V={},ne=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),z=new a.Vector4().fromArray(ne),ie=new a.Vector4().fromArray(se);function Ee(N,j,re,le){let me=new Uint8Array(4),_e=e.createTexture();e.bindTexture(N,_e),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<re;Ue++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,me):e.texImage2D(j+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return _e}let Pe={};Pe[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ge(e.DEPTH_TEST),o.setFunc(a.LessEqualDepth),mt(!1),rn(a.CullFaceBack),ge(e.CULL_FACE),Et(a.NoBlending);function ge(N){A[N]!==!0&&(e.enable(N),A[N]=!0)}function Ge(N){A[N]!==!1&&(e.disable(N),A[N]=!1)}function At(N,j){return N===e.FRAMEBUFFER?x[e.DRAW_FRAMEBUFFER]===j&&x[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),x[e.DRAW_FRAMEBUFFER]=j,x[e.READ_FRAMEBUFFER]=j,!0):x[N]===j?!1:(e.bindFramebuffer(N,j),x[N]=j,!0)}function Fe(N){return N===e.FRAMEBUFFER&&(N=e.DRAW_FRAMEBUFFER),x[N]||null}function qe(N,j){let re=h,le=!1;if(N){re=C.get(j),re===void 0&&(re=[],C.set(j,re));let me=N.textures;if(re.length!==me.length||re[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,Ue=me.length;_e<Ue;_e++)re[_e]=e.COLOR_ATTACHMENT0+_e;re.length=me.length,le=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,le=!0);le&&e.drawBuffers(re)}function ht(N){return S!==N?(e.useProgram(N),S=N,!0):!1}let Ye={[a.AddEquation]:e.FUNC_ADD,[a.SubtractEquation]:e.FUNC_SUBTRACT,[a.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};Ye[a.MinEquation]=e.MIN,Ye[a.MaxEquation]=e.MAX;let Ht={[a.ZeroFactor]:e.ZERO,[a.OneFactor]:e.ONE,[a.SrcColorFactor]:e.SRC_COLOR,[a.SrcAlphaFactor]:e.SRC_ALPHA,[a.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[a.DstColorFactor]:e.DST_COLOR,[a.DstAlphaFactor]:e.DST_ALPHA,[a.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[a.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[a.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[a.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[a.ConstantColorFactor]:e.CONSTANT_COLOR,[a.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[a.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[a.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function Et(N,j,re,le,me,_e,Ue,oe,Ve,Ce){if(N===a.NoBlending){f===!0&&(Ge(e.BLEND),f=!1);return}if(f===!1&&(ge(e.BLEND),f=!0),N!==a.CustomBlending){if(N!==d||Ce!==T){if((m!==a.AddEquation||y!==a.AddEquation)&&(e.blendEquation(e.FUNC_ADD),m=a.AddEquation,y=a.AddEquation),Ce)switch(N){case a.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case a.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case a.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case a.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,a.error)("WebGLState: Invalid blending: ",N);break}else switch(N){case a.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case a.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case a.SubtractiveBlending:(0,a.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a.MultiplyBlending:(0,a.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,a.error)("WebGLState: Invalid blending: ",N);break}P=null,M=null,b=null,c=null,v.set(0,0,0),E=0,d=N,T=Ce}return}me=me||j,_e=_e||re,Ue=Ue||le,(j!==m||me!==y)&&(e.blendEquationSeparate(Ye[j],Ye[me]),m=j,y=me),(re!==P||le!==M||_e!==b||Ue!==c)&&(e.blendFuncSeparate(Ht[re],Ht[le],Ht[_e],Ht[Ue]),P=re,M=le,b=_e,c=Ue),(oe.equals(v)===!1||Ve!==E)&&(e.blendColor(oe.r,oe.g,oe.b,Ve),v.copy(oe),E=Ve),d=N,T=!1}function Zt(N,j){N.side===a.DoubleSide?Ge(e.CULL_FACE):ge(e.CULL_FACE);let re=N.side===a.BackSide;j&&(re=!re),mt(re),N.blending===a.NormalBlending&&N.transparent===!1?Et(a.NoBlending):Et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let le=N.stencilWrite;l.setTest(le),le&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(e.SAMPLE_ALPHA_TO_COVERAGE):Ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){D!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),D=N)}function rn(N){N!==a.CullFaceNone?(ge(e.CULL_FACE),N!==O&&(N===a.CullFaceBack?e.cullFace(e.BACK):N===a.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ge(e.CULL_FACE),O=N}function Bt(N){N!==F&&(H&&e.lineWidth(N),F=N)}function qt(N,j,re){N?(ge(e.POLYGON_OFFSET_FILL),(q!==j||W!==re)&&(q=j,W=re,o.getReversed()&&(j=-j,re=-re),e.polygonOffset(j,re))):Ge(e.POLYGON_OFFSET_FILL)}function Qt(N){N?ge(e.SCISSOR_TEST):Ge(e.SCISSOR_TEST)}function jt(N){N===void 0&&(N=e.TEXTURE0+X-1),U!==N&&(e.activeTexture(N),U=N)}function k(N,j,re){re===void 0&&(U===null?re=e.TEXTURE0+X-1:re=U);let le=V[re];le===void 0&&(le={type:void 0,texture:void 0},V[re]=le),(le.type!==N||le.texture!==j)&&(U!==re&&(e.activeTexture(re),U=re),e.bindTexture(N,j||Pe[N]),le.type=N,le.texture=j)}function Jt(){let N=V[U];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function gt(){try{e.compressedTexImage2D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function _t(){try{e.compressedTexImage3D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function de(){try{e.texSubImage2D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function Ct(){try{e.texSubImage3D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function Ie(){try{e.compressedTexSubImage2D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function He(){try{e.compressedTexSubImage3D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function w(){try{e.texStorage2D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function g(){try{e.texStorage3D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function Y(){try{e.texImage2D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function ae(){try{e.texImage3D(...arguments)}catch(N){(0,a.error)("WebGLState:",N)}}function te(N){return L[N]!==void 0?L[N]:e.getParameter(N)}function ce(N,j){L[N]!==j&&(e.pixelStorei(N,j),L[N]=j)}function ue(N){z.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function J(N){ie.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),ie.copy(N))}function ee(N,j){let re=R.get(j);re===void 0&&(re=new WeakMap,R.set(j,re));let le=re.get(N);le===void 0&&(le=e.getUniformBlockIndex(j,N.name),e.uniformBlockBinding(j,le,le),re.set(N,le))}function fe(N,j,re){let me=R.get(j).get(N);p[me]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,re),p[me]=re)}function be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),A={},L={},U=null,V={},x={},p={},C=new WeakMap,h=[],S=null,f=!1,d=null,m=null,P=null,M=null,y=null,b=null,c=null,v=new a.Color(0,0,0),E=0,T=!1,D=null,O=null,F=null,q=null,W=null,z.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:ge,disable:Ge,bindFramebuffer:At,getBoundFramebuffer:Fe,drawBuffers:qe,useProgram:ht,setBlending:Et,setMaterial:Zt,setFlipSided:mt,setCullFace:rn,setLineWidth:Bt,setPolygonOffset:qt,setScissorTest:Qt,activeTexture:jt,bindTexture:k,unbindTexture:Jt,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:Y,texImage3D:ae,pixelStorei:ce,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:fe,texStorage2D:w,texStorage3D:g,texSubImage2D:de,texSubImage3D:Ct,compressedTexSubImage2D:Ie,compressedTexSubImage3D:He,scissor:ue,viewport:J,reset:be}}function xu(e,n,t,i,r,s,o){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),R=new a.Vector2,A=new WeakMap,L=new Set,x,C=new WeakMap,h=new Set,S=new FinalizationRegistry(w=>h.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(w,g){return f?new OffscreenCanvas(w,g):(0,a.createElementNS)("canvas")}function m(w,g,Y){let ae=1,te=He(w);if((te.width>Y||te.height>Y)&&(ae=Y/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ce=Math.floor(ae*te.width),ue=Math.floor(ae*te.height);x===void 0&&(x=d(ce,ue));let J=g?d(ce,ue):x;return J.width=ce,J.height=ue,J.getContext("2d").drawImage(w,0,0,ce,ue),(0,a.warn)("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+ue+")."),J}else return"data"in w&&(0,a.warn)("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function P(w){return w.type===a.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){e.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(w,g,Y,ae,te,ce=!1){if(w!==null){if(e[w]!==void 0)return e[w];(0,a.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;ae&&(ue=n.get("EXT_texture_norm16"),ue||(0,a.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=g;if(g===e.RED&&(Y===e.FLOAT&&(J=e.R32F),Y===e.HALF_FLOAT&&(J=e.R16F),Y===e.UNSIGNED_BYTE&&(J=e.R8),Y===e.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),Y===e.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),g===e.RED_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.R8UI),Y===e.UNSIGNED_SHORT&&(J=e.R16UI),Y===e.UNSIGNED_INT&&(J=e.R32UI),Y===e.BYTE&&(J=e.R8I),Y===e.SHORT&&(J=e.R16I),Y===e.INT&&(J=e.R32I)),g===e.RG&&(Y===e.FLOAT&&(J=e.RG32F),Y===e.HALF_FLOAT&&(J=e.RG16F),Y===e.UNSIGNED_BYTE&&(J=e.RG8),Y===e.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),Y===e.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),g===e.RG_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.RG8UI),Y===e.UNSIGNED_SHORT&&(J=e.RG16UI),Y===e.UNSIGNED_INT&&(J=e.RG32UI),Y===e.BYTE&&(J=e.RG8I),Y===e.SHORT&&(J=e.RG16I),Y===e.INT&&(J=e.RG32I)),g===e.RGB_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.RGB8UI),Y===e.UNSIGNED_SHORT&&(J=e.RGB16UI),Y===e.UNSIGNED_INT&&(J=e.RGB32UI),Y===e.BYTE&&(J=e.RGB8I),Y===e.SHORT&&(J=e.RGB16I),Y===e.INT&&(J=e.RGB32I)),g===e.RGBA_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),Y===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),Y===e.UNSIGNED_INT&&(J=e.RGBA32UI),Y===e.BYTE&&(J=e.RGBA8I),Y===e.SHORT&&(J=e.RGBA16I),Y===e.INT&&(J=e.RGBA32I)),g===e.RGB&&(Y===e.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),Y===e.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),Y===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),Y===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),g===e.RGBA){let ee=ce?a.LinearTransfer:a.ColorManagement.getTransfer(te);Y===e.FLOAT&&(J=e.RGBA32F),Y===e.HALF_FLOAT&&(J=e.RGBA16F),Y===e.UNSIGNED_BYTE&&(J=ee===a.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),Y===e.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),Y===e.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),Y===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),Y===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function c(w,g){let Y;return w?g===null||g===a.UnsignedIntType||g===a.UnsignedInt248Type?Y=e.DEPTH24_STENCIL8:g===a.FloatType?Y=e.DEPTH32F_STENCIL8:g===a.UnsignedShortType&&(Y=e.DEPTH24_STENCIL8,(0,a.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===a.UnsignedIntType||g===a.UnsignedInt248Type?Y=e.DEPTH_COMPONENT24:g===a.FloatType?Y=e.DEPTH_COMPONENT32F:g===a.UnsignedShortType&&(Y=e.DEPTH_COMPONENT16),Y}function v(w,g){return P(w)===!0||w.isFramebufferTexture&&w.minFilter!==a.NearestFilter&&w.minFilter!==a.LinearFilter?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function E(w){let g=new WeakRef(w);i.get(w).__ref=g,h.add(g),S.register(w,g,g)}function T(w){let g=i.get(w).__ref;g!==void 0&&(h.delete(g),S.unregister(g))}function D(w){F(w.target)}function O(w){q(w.target)}function F(w){w.removeEventListener("dispose",D),T(w),X(w),w.isVideoTexture&&A.delete(w),w.isHTMLTexture&&L.delete(w)}function q(w){w.removeEventListener("dispose",O),T(w),Z(w)}function W(){for(let w of h){let g=w.deref();g!==void 0&&(g.isRenderTarget===!0?q(g):F(g))}h.clear(),L.clear()}function X(w){let g=i.get(w);if(g.__webglInit===void 0)return;let Y=w.source,ae=C.get(Y);if(ae){let te=ae[g.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(w),Object.keys(ae).length===0&&C.delete(Y)}i.remove(w)}function H(w){let g=i.get(w);e.deleteTexture(g.__webglTexture);let Y=w.source,ae=C.get(Y);delete ae[g.__cacheKey],o.memory.textures--}function Z(w){let g=i.get(w);g.__depthDisposeCallback&&g.__depthDisposeCallback();let Y=w.depthTexture;if(Y&&Y.renderTarget===w&&F(Y),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(g.__webglFramebuffer[te]))for(let ce=0;ce<g.__webglFramebuffer[te].length;ce++)e.deleteFramebuffer(g.__webglFramebuffer[te][ce]);else e.deleteFramebuffer(g.__webglFramebuffer[te]);g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer[te])}else{if(Array.isArray(g.__webglFramebuffer))for(let te=0;te<g.__webglFramebuffer.length;te++)e.deleteFramebuffer(g.__webglFramebuffer[te]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&e.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let te=0;te<g.__webglColorRenderbuffer.length;te++)g.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(g.__webglColorRenderbuffer[te]);g.__webglDepthRenderbuffer&&e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let ae=w.textures;for(let te=0,ce=ae.length;te<ce;te++){let ue=i.get(ae[te]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ae[te])}i.remove(w)}let I=0;function U(){I=0}function V(){return I}function ne(w){I=w}function se(){let w=I;return w>=r.maxTextures&&(0,a.warn)("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),I+=1,w}function z(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.mipmapsAutoUpdate),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function ie(w,g){let Y=i.get(w);if(w.isVideoTexture&&Ct(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&Y.__version!==w.version){let ae=w.image;if(ae===null)(0,a.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)(0,a.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Y,w,g);return}}else w.isExternalTexture&&(Y.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,Y.__webglTexture,e.TEXTURE0+g)}function Ee(w,g){let Y=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Y.__version!==w.version){Et(Y,w,g);return}else w.isExternalTexture&&(Y.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,Y.__webglTexture,e.TEXTURE0+g)}function Pe(w,g){let Y=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Y.__version!==w.version){Et(Y,w,g);return}t.bindTexture(e.TEXTURE_3D,Y.__webglTexture,e.TEXTURE0+g)}function ge(w,g){let Y=i.get(w);if(w.version>0&&Y.__version!==w.version){Zt(Y,w,g);return}t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture,e.TEXTURE0+g)}let Ge={[a.RepeatWrapping]:e.REPEAT,[a.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[a.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},At={[a.NearestFilter]:e.NEAREST,[a.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[a.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[a.LinearFilter]:e.LINEAR,[a.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[a.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},Fe={[a.NeverCompare]:e.NEVER,[a.AlwaysCompare]:e.ALWAYS,[a.LessCompare]:e.LESS,[a.LessEqualCompare]:e.LEQUAL,[a.EqualCompare]:e.EQUAL,[a.GreaterEqualCompare]:e.GEQUAL,[a.GreaterCompare]:e.GREATER,[a.NotEqualCompare]:e.NOTEQUAL};function qe(w,g){let Y=g.magFilter,ae=g.minFilter;if(g.type===a.FloatType&&g.format!==a.DepthFormat&&g.format!==a.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((Y!==a.NearestFilter||ae!==a.NearestFilter&&ae!==a.NearestMipmapNearestFilter)&&(0,a.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=a.NearestFilter,ae=ae!==a.NearestFilter&&ae!==a.LinearFilter&&g.mipmaps.length>0?a.NearestMipmapNearestFilter:a.NearestFilter),e.texParameteri(w,e.TEXTURE_WRAP_S,Ge[g.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ge[g.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ge[g.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,At[Y]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,At[ae]),g.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Fe[g.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===a.NearestFilter||g.minFilter!==a.NearestMipmapLinearFilter&&g.minFilter!==a.LinearMipmapLinearFilter||g.type===a.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let te=n.get("EXT_texture_filter_anisotropic");e.texParameterf(w,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ht(w,g){let Y=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",D),E(g));let ae=g.source,te=C.get(ae);te===void 0&&(te={},C.set(ae,te));let ce=z(g);if(ce!==w.__cacheKey){te[ce]===void 0&&(te[ce]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),te[ce].usedTimes++;let ue=te[w.__cacheKey];ue!==void 0&&(te[w.__cacheKey].usedTimes--,ue.usedTimes===0&&H(g)),w.__cacheKey=ce,w.__webglTexture=te[ce].texture}return Y}function Ye(w,g,Y){return Math.floor(Math.floor(w/Y)/g)}function Ht(w,g,Y,ae){let ce=w.updateRanges;if(ce.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,Y,ae,g.data);else{ce.sort((be,N)=>be.start-N.start);let ue=0;for(let be=1;be<ce.length;be++){let N=ce[ue],j=ce[be],re=N.start+N.count,le=Ye(j.start,g.width,4),me=Ye(N.start,g.width,4);j.start<=re+1&&le===me&&Ye(j.start+j.count-1,g.width,4)===le?N.count=Math.max(N.count,j.start+j.count-N.start):(++ue,ce[ue]=j)}ce.length=ue+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),fe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let be=0,N=ce.length;be<N;be++){let j=ce[be],re=Math.floor(j.start/4),le=Math.ceil(j.count/4),me=re%g.width,_e=Math.floor(re/g.width),Ue=le,oe=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,me),t.pixelStorei(e.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(e.TEXTURE_2D,0,me,_e,Ue,oe,Y,ae,g.data)}w.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Et(w,g,Y){let ae=e.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),g.isData3DTexture&&(ae=e.TEXTURE_3D);let te=ht(w,g),ce=g.source;t.bindTexture(ae,w.__webglTexture,e.TEXTURE0+Y);let ue=i.get(ce);if(ce.version!==ue.__version||te===!0){if(t.activeTexture(e.TEXTURE0+Y),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let oe=a.ColorManagement.getPrimaries(a.ColorManagement.workingColorSpace),Ve=g.colorSpace===a.NoColorSpace?null:a.ColorManagement.getPrimaries(g.colorSpace),Ce=g.colorSpace===a.NoColorSpace||oe===Ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment);let ee=m(g.image,!1,r.maxTextureSize);ee=Ie(g,ee);let fe=s.convert(g.format,g.colorSpace),be=s.convert(g.type),N=b(g.internalFormat,fe,be,g.normalized,g.colorSpace,g.isVideoTexture);qe(ae,g);let j,re=g.mipmaps,le=g.isVideoTexture!==!0,me=ue.__version===void 0||te===!0,_e=ce.dataReady,Ue=v(g,ee);if(g.isDepthTexture)N=c(g.format===a.DepthStencilFormat,g.type),me&&(le?t.texStorage2D(e.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,N,ee.width,ee.height,0,fe,be,null));else if(g.isDataTexture)if(re.length>0){le&&me&&t.texStorage2D(e.TEXTURE_2D,Ue,N,re[0].width,re[0].height);for(let oe=0,Ve=re.length;oe<Ve;oe++)j=re[oe],le?_e&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,j.width,j.height,fe,be,j.data):t.texImage2D(e.TEXTURE_2D,oe,N,j.width,j.height,0,fe,be,j.data);g.generateMipmaps=!1}else le?(me&&t.texStorage2D(e.TEXTURE_2D,Ue,N,ee.width,ee.height),_e&&Ht(g,ee,fe,be)):t.texImage2D(e.TEXTURE_2D,0,N,ee.width,ee.height,0,fe,be,ee.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){le&&me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,N,re[0].width,re[0].height,ee.depth);for(let oe=0,Ve=re.length;oe<Ve;oe++)if(j=re[oe],g.format!==a.RGBAFormat)if(fe!==null)if(le){if(_e)if(g.layerUpdates.size>0){let Ce=(0,a.getByteLength)(j.width,j.height,g.format,g.type);for(let ve of g.layerUpdates){let ke=j.data.subarray(ve*Ce/j.data.BYTES_PER_ELEMENT,(ve+1)*Ce/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,ve,j.width,j.height,1,fe,ke)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ee.depth,fe,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,N,j.width,j.height,ee.depth,0,j.data,0,0);else(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,ee.depth,fe,be,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,oe,N,j.width,j.height,ee.depth,0,fe,be,j.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{le&&me&&t.texStorage2D(e.TEXTURE_2D,Ue,N,re[0].width,re[0].height);for(let oe=0,Ve=re.length;oe<Ve;oe++)j=re[oe],g.format!==a.RGBAFormat?fe!==null?le?_e&&t.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(e.TEXTURE_2D,oe,N,j.width,j.height,0,j.data):(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,j.width,j.height,fe,be,j.data):t.texImage2D(e.TEXTURE_2D,oe,N,j.width,j.height,0,fe,be,j.data)}else if(g.isDataArrayTexture)if(le){if(me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,N,ee.width,ee.height,ee.depth),_e)if(g.layerUpdates.size>0){let oe=(0,a.getByteLength)(ee.width,ee.height,g.format,g.type);for(let Ve of g.layerUpdates){let Ce=ee.data.subarray(Ve*oe/ee.data.BYTES_PER_ELEMENT,(Ve+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ve,ee.width,ee.height,1,fe,be,Ce)}g.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,be,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,fe,be,ee.data);else if(g.isData3DTexture)le?(me&&t.texStorage3D(e.TEXTURE_3D,Ue,N,ee.width,ee.height,ee.depth),_e&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,be,ee.data)):t.texImage3D(e.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,fe,be,ee.data);else if(g.isFramebufferTexture){if(me)if(le)t.texStorage2D(e.TEXTURE_2D,Ue,N,ee.width,ee.height);else{let oe=ee.width,Ve=ee.height;for(let Ce=0;Ce<Ue;Ce++)t.texImage2D(e.TEXTURE_2D,Ce,N,oe,Ve,0,fe,be,null),oe>>=1,Ve>>=1}}else if(g.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let oe=e.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),L.add(g),oe.onpaint=ke=>{let yt=ke.changedElements;for(let on of L)yt.includes(on.image)&&(on.needsUpdate=!0)},oe.requestPaint();return}let Ve;try{Ve=oe.getElementImageDefaultSize(ee)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;oe.requestPaint();return}let Ce=Math.ceil(Ve.width),ve=Math.ceil(Ve.height);if(Ce===0||ve===0)return;(me||w.__width!==Ce||w.__height!==ve)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ce,ve,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=Ce,w.__height=ve),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Ce,height:ve}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&me){let oe=He(re[0]);t.texStorage2D(e.TEXTURE_2D,Ue,N,oe.width,oe.height)}for(let oe=0,Ve=re.length;oe<Ve;oe++)j=re[oe],le?_e&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,fe,be,j):t.texImage2D(e.TEXTURE_2D,oe,N,fe,be,j);g.generateMipmaps=!1}else if(le){if(me){let oe=He(ee);t.texStorage2D(e.TEXTURE_2D,Ue,N,oe.width,oe.height)}_e&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,be,ee)}else t.texImage2D(e.TEXTURE_2D,0,N,fe,be,ee);P(g)&&g.mipmapsAutoUpdate===!0&&M(ae),ue.__version=ce.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Zt(w,g,Y){if(g.image.length!==6)return;let ae=ht(w,g),te=g.source;t.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+Y);let ce=i.get(te);if(te.version!==ce.__version||ae===!0){t.activeTexture(e.TEXTURE0+Y);let ue=a.ColorManagement.getPrimaries(a.ColorManagement.workingColorSpace),J=g.colorSpace===a.NoColorSpace?null:a.ColorManagement.getPrimaries(g.colorSpace),ee=g.colorSpace===a.NoColorSpace||ue===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=g.isCompressedTexture||g.image[0].isCompressedTexture,be=g.image[0]&&g.image[0].isDataTexture,N=[];for(let ve=0;ve<6;ve++)!fe&&!be?N[ve]=m(g.image[ve],!0,r.maxCubemapSize):N[ve]=be?g.image[ve].image:g.image[ve],N[ve]=Ie(g,N[ve]);let j=N[0],re=s.convert(g.format,g.colorSpace),le=s.convert(g.type),me=b(g.internalFormat,re,le,g.normalized,g.colorSpace),_e=g.isVideoTexture!==!0,Ue=ce.__version===void 0||ae===!0,oe=te.dataReady,Ve=v(g,j);qe(e.TEXTURE_CUBE_MAP,g);let Ce;if(g.isDepthTexture){if(me=c(g.format===a.DepthStencilFormat,g.type),Ue)if(_e)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,me,j.width,j.height);else for(let ve=0;ve<6;ve++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,j.width,j.height,0,re,le,null)}else if(fe){_e&&Ue&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,me,j.width,j.height);for(let ve=0;ve<6;ve++){Ce=N[ve].mipmaps;for(let ke=0;ke<Ce.length;ke++){let yt=Ce[ke];g.format!==a.RGBAFormat?re!==null?_e?oe&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,0,0,yt.width,yt.height,re,yt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,me,yt.width,yt.height,0,yt.data):(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,0,0,yt.width,yt.height,re,le,yt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke,me,yt.width,yt.height,0,re,le,yt.data)}}}else{if(Ce=g.mipmaps,_e&&Ue){Ce.length>0&&Ve++;let ve=He(N[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(be){_e?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,N[ve].width,N[ve].height,re,le,N[ve].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,N[ve].width,N[ve].height,0,re,le,N[ve].data);for(let ke=0;ke<Ce.length;ke++){let on=Ce[ke].image[ve].image;_e?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,0,0,on.width,on.height,re,le,on.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,me,on.width,on.height,0,re,le,on.data)}}else{_e?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,re,le,N[ve]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,re,le,N[ve]);for(let ke=0;ke<Ce.length;ke++){let yt=Ce[ke];_e?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,0,0,re,le,yt.image[ve]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke+1,me,re,le,yt.image[ve])}}}P(g)&&g.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),ce.__version=te.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function mt(w,g,Y,ae,te,ce){let ue=s.convert(Y.format,Y.colorSpace),J=s.convert(Y.type),ee=b(Y.internalFormat,ue,J,Y.normalized,Y.colorSpace),fe=i.get(g),be=i.get(Y);if(be.__renderTarget=g,!fe.__hasExternalTextures){let N=Math.max(1,g.width>>ce),j=Math.max(1,g.height>>ce);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,ee,N,j,g.depth,0,ue,J,null):t.texImage2D(te,ce,ee,N,j,0,ue,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,w),de(g)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,te,be.__webglTexture,0,_t(g)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,te,be.__webglTexture,ce),t.bindFramebuffer(e.FRAMEBUFFER,null)}function rn(w,g,Y){if(e.bindRenderbuffer(e.RENDERBUFFER,w),g.depthBuffer){let ae=g.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,ce=c(g.stencilBuffer,te),ue=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(g)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(g),ce,g.width,g.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(g),ce,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,ce,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,w)}else{let ae=g.textures;for(let te=0;te<ae.length;te++){let ce=ae[te],ue=s.convert(ce.format,ce.colorSpace),J=s.convert(ce.type),ee=b(ce.internalFormat,ue,J,ce.normalized,ce.colorSpace);de(g)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(g),ee,g.width,g.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(g),ee,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,ee,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(w,g,Y){let ae=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(g.depthTexture);te.__renderTarget=g;let ce=ae?g.depthTexture.image[0]:g.depthTexture.image;(!te.__webglTexture||ce.width!==g.width||ce.height!==g.height)&&(ce.width=g.width,ce.height=g.height,g.depthTexture.needsUpdate=!0),ae?ge(g.depthTexture,0):ie(g.depthTexture,0);let ue=te.__webglTexture,J=_t(g),ee=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+Y:e.TEXTURE_2D,fe=g.depthTexture.format===a.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(g.depthTexture.format===a.DepthFormat)de(g)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,ee,ue,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,fe,ee,ue,0);else if(g.depthTexture.format===a.DepthStencilFormat)de(g)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,ee,ue,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,fe,ee,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(w){let g=i.get(w),Y=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),ae){let te=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),g.__depthDisposeCallback=te}g.__boundDepthTexture=ae}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(Y)for(let ae=0;ae<6;ae++)Bt(g.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?Bt(g.__webglFramebuffer[0],w,0):Bt(g.__webglFramebuffer,w,0);else if(Y){g.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[ae]),g.__webglDepthbuffer[ae]===void 0)g.__webglDepthbuffer[ae]=e.createRenderbuffer(),rn(g.__webglDepthbuffer[ae],w,!1);else{let te=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=g.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ce)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),rn(g.__webglDepthbuffer,w,!1);else{let te=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ce)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Qt(w,g,Y){let ae=i.get(w);g!==void 0&&mt(ae.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Y!==void 0&&qt(w)}function jt(w){let g=w.texture,Y=i.get(w),ae=i.get(g);w.addEventListener("dispose",O),E(w);let te=w.textures,ce=w.isWebGLCubeRenderTarget===!0,ue=te.length>1;if(ue||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=g.version,o.memory.textures++),ce){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(g.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let ee=0;ee<g.mipmaps.length;ee++)Y.__webglFramebuffer[J][ee]=e.createFramebuffer()}else Y.__webglFramebuffer[J]=e.createFramebuffer()}else{if(g.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<g.mipmaps.length;J++)Y.__webglFramebuffer[J]=e.createFramebuffer()}else Y.__webglFramebuffer=e.createFramebuffer();if(ue)for(let J=0,ee=te.length;J<ee;J++){let fe=i.get(te[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),o.memory.textures++)}if(w.samples>0&&de(w)===!1){Y.__webglMultisampledFramebuffer=e.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let ee=te[J];Y.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let fe=s.convert(ee.format,ee.colorSpace),be=s.convert(ee.type),N=b(ee.internalFormat,fe,be,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),j=_t(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,N,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(Y.__webglDepthRenderbuffer=e.createRenderbuffer(),rn(Y.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ce){t.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),qe(e.TEXTURE_CUBE_MAP,g);for(let J=0;J<6;J++)if(g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)mt(Y.__webglFramebuffer[J][ee],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else mt(Y.__webglFramebuffer[J],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);P(g)?M(e.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,ee=te.length;J<ee;J++){let fe=te[J],be=i.get(fe),N=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(N,be.__webglTexture),qe(N,fe),mt(Y.__webglFramebuffer,w,fe,e.COLOR_ATTACHMENT0+J,N,0),P(fe)&&M(N)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),qe(J,g),g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)mt(Y.__webglFramebuffer[ee],w,g,e.COLOR_ATTACHMENT0,J,ee);else mt(Y.__webglFramebuffer,w,g,e.COLOR_ATTACHMENT0,J,0);P(g)?M(J):g.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&qt(w)}function k(w){let g=w.textures;for(let Y=0,ae=g.length;Y<ae;Y++){let te=g[Y];if(P(te)&&te.mipmapsAutoUpdate===!0){let ce=y(w),ue=i.get(te).__webglTexture;t.bindTexture(ce,ue),M(ce),t.unbindTexture()}}}let Jt=[];function gt(w){if(w.samples>0){if(de(w)===!1){let g=w.textures,Y=w.width,ae=w.height,te=e.COLOR_BUFFER_BIT,ce=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(w),J=g.length>1;if(J)for(let fe=0;fe<g.length;fe++)t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let fe=0;fe<g.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);let be=i.get(g[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,te,e.NEAREST),p===!0&&(Jt.length=0,Jt.push(e.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Jt.push(ce),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<g.length;fe++){t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);let be=i.get(g[fe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,be,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&p){let g=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function _t(w){return Math.min(r.maxSamples,w.samples)}function de(w){let g=i.get(w);return w.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ct(w){let g=o.render.frame;A.get(w)!==g&&(A.set(w,g),w.update())}function Ie(w,g){let Y=w.colorSpace,ae=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Y!==a.LinearSRGBColorSpace&&Y!==a.NoColorSpace&&(a.ColorManagement.getTransfer(Y)===a.SRGBTransfer?(ae!==a.RGBAFormat||te!==a.UnsignedByteType)&&(0,a.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,a.error)("WebGLTextures: Unsupported texture color space:",Y)),g}function He(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(R.width=w.naturalWidth||w.width,R.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(R.width=w.displayWidth,R.height=w.displayHeight):(R.width=w.width,R.height=w.height),R}this.allocateTextureUnit=se,this.resetTextureUnits=U,this.getTextureUnits=V,this.setTextureUnits=ne,this.setTexture2D=ie,this.setTexture2DArray=Ee,this.setTexture3D=Pe,this.setTextureCube=ge,this.rebindTextures=Qt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=de,this.dispose=W}function Mu(e,n){function t(i,r=a.NoColorSpace){let s,o=a.ColorManagement.getTransfer(r);if(i===a.UnsignedByteType)return e.UNSIGNED_BYTE;if(i===a.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(i===a.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(i===a.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===a.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===a.ByteType)return e.BYTE;if(i===a.ShortType)return e.SHORT;if(i===a.UnsignedShortType)return e.UNSIGNED_SHORT;if(i===a.IntType)return e.INT;if(i===a.UnsignedIntType)return e.UNSIGNED_INT;if(i===a.FloatType)return e.FLOAT;if(i===a.HalfFloatType)return e.HALF_FLOAT;if(i===a.AlphaFormat)return e.ALPHA;if(i===a.RGBFormat)return e.RGB;if(i===a.RGBAFormat)return e.RGBA;if(i===a.DepthFormat)return e.DEPTH_COMPONENT;if(i===a.DepthStencilFormat)return e.DEPTH_STENCIL;if(i===a.RedFormat)return e.RED;if(i===a.RedIntegerFormat)return e.RED_INTEGER;if(i===a.RGFormat)return e.RG;if(i===a.RGIntegerFormat)return e.RG_INTEGER;if(i===a.RGBAIntegerFormat)return e.RGBA_INTEGER;if(i===a.RGB_S3TC_DXT1_Format||i===a.RGBA_S3TC_DXT1_Format||i===a.RGBA_S3TC_DXT3_Format||i===a.RGBA_S3TC_DXT5_Format)if(o===a.SRGBTransfer)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===a.RGB_S3TC_DXT1_Format)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT1_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT3_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===a.RGBA_S3TC_DXT5_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===a.RGB_S3TC_DXT1_Format)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT1_Format)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT3_Format)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===a.RGBA_S3TC_DXT5_Format)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===a.RGB_PVRTC_4BPPV1_Format||i===a.RGB_PVRTC_2BPPV1_Format||i===a.RGBA_PVRTC_4BPPV1_Format||i===a.RGBA_PVRTC_2BPPV1_Format)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===a.RGB_PVRTC_4BPPV1_Format)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===a.RGB_PVRTC_2BPPV1_Format)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===a.RGBA_PVRTC_4BPPV1_Format)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===a.RGBA_PVRTC_2BPPV1_Format)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===a.RGB_ETC1_Format||i===a.RGB_ETC2_Format||i===a.RGBA_ETC2_EAC_Format||i===a.R11_EAC_Format||i===a.SIGNED_R11_EAC_Format||i===a.RG11_EAC_Format||i===a.SIGNED_RG11_EAC_Format)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===a.RGB_ETC1_Format||i===a.RGB_ETC2_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===a.RGBA_ETC2_EAC_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===a.R11_EAC_Format)return s.COMPRESSED_R11_EAC;if(i===a.SIGNED_R11_EAC_Format)return s.COMPRESSED_SIGNED_R11_EAC;if(i===a.RG11_EAC_Format)return s.COMPRESSED_RG11_EAC;if(i===a.SIGNED_RG11_EAC_Format)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===a.RGBA_ASTC_4x4_Format||i===a.RGBA_ASTC_5x4_Format||i===a.RGBA_ASTC_5x5_Format||i===a.RGBA_ASTC_6x5_Format||i===a.RGBA_ASTC_6x6_Format||i===a.RGBA_ASTC_8x5_Format||i===a.RGBA_ASTC_8x6_Format||i===a.RGBA_ASTC_8x8_Format||i===a.RGBA_ASTC_10x5_Format||i===a.RGBA_ASTC_10x6_Format||i===a.RGBA_ASTC_10x8_Format||i===a.RGBA_ASTC_10x10_Format||i===a.RGBA_ASTC_12x10_Format||i===a.RGBA_ASTC_12x12_Format)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===a.RGBA_ASTC_4x4_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===a.RGBA_ASTC_5x4_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===a.RGBA_ASTC_5x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===a.RGBA_ASTC_6x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===a.RGBA_ASTC_6x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===a.RGBA_ASTC_8x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===a.RGBA_ASTC_8x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===a.RGBA_ASTC_8x8_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===a.RGBA_ASTC_10x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===a.RGBA_ASTC_10x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===a.RGBA_ASTC_10x8_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===a.RGBA_ASTC_10x10_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===a.RGBA_ASTC_12x10_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===a.RGBA_ASTC_12x12_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===a.RGBA_BPTC_Format||i===a.RGB_BPTC_SIGNED_Format||i===a.RGB_BPTC_UNSIGNED_Format)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===a.RGBA_BPTC_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===a.RGB_BPTC_SIGNED_Format)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===a.RGB_BPTC_UNSIGNED_Format)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===a.RED_RGTC1_Format||i===a.SIGNED_RED_RGTC1_Format||i===a.RED_GREEN_RGTC2_Format||i===a.SIGNED_RED_GREEN_RGTC2_Format)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===a.RED_RGTC1_Format)return s.COMPRESSED_RED_RGTC1_EXT;if(i===a.SIGNED_RED_RGTC1_Format)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===a.RED_GREEN_RGTC2_Format)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===a.SIGNED_RED_GREEN_RGTC2_Format)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===a.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var Eu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Su=`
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

}`,Ia=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new a.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new a.ShaderMaterial({vertexShader:Eu,fragmentShader:Su,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new a.Mesh(new a.PlaneGeometry(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ua=class extends a.EventDispatcher{constructor(n,t){super();let i=this,r=null,s=1,o=null,l="local-floor",p=1,R=null,A=null,L=null,x=null,C=null,h=null,S=typeof XRWebGLBinding<"u",f=new Ia,d={},m=t.getContextAttributes(),P=null,M=null,y=[],b=[],c=new a.Vector2,v=null,E=null,T=new a.PerspectiveCamera;T.viewport=new a.Vector4;let D=new a.PerspectiveCamera;D.viewport=new a.Vector4;let O=[T,D],F=new a.ArrayCamera,q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ie=y[z];return ie===void 0&&(ie=new a.WebXRController,y[z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(z){let ie=y[z];return ie===void 0&&(ie=new a.WebXRController,y[z]=ie),ie.getGripSpace()},this.getHand=function(z){let ie=y[z];return ie===void 0&&(ie=new a.WebXRController,y[z]=ie),ie.getHandSpace()};function X(z){let ie=b.indexOf(z.inputSource);if(ie===-1)return;let Ee=y[ie];Ee!==void 0&&(Ee.update(z.inputSource,z.frame,R||o),Ee.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Z);for(let z=0;z<y.length;z++){let ie=b[z];ie!==null&&(b[z]=null,y[z].disconnect(ie))}q=null,W=null,f.reset();for(let z in d)delete d[z];if(n.setRenderTarget(P),C=null,x=null,L=null,r=null,M=null,se.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(c.width,c.height,!1),E!==null){let z=E.camera;z.fov=E.fov,z.zoom=E.zoom,z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&(0,a.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,i.isPresenting===!0&&(0,a.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return R||o},this.setReferenceSpace=function(z){R=z},this.getBaseLayer=function(){return x!==null?x:C},this.getBinding=function(){return L===null&&S&&(L=new XRWebGLBinding(r,t)),L},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(P=n.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(c),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Pe=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=m.stencil?a.DepthStencilFormat:a.DepthFormat,Pe=m.stencil?a.UnsignedInt248Type:a.UnsignedIntType);let Ge={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};L=this.getBinding(),x=L.createProjectionLayer(Ge),r.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),M=new a.WebGLRenderTarget(x.textureWidth,x.textureHeight,{format:a.RGBAFormat,type:a.UnsignedByteType,depthTexture:new a.DepthTexture(x.textureWidth,x.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:m.stencil,colorSpace:n.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};C=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:C}),n.setPixelRatio(1),n.setSize(C.framebufferWidth,C.framebufferHeight,!1),M=new a.WebGLRenderTarget(C.framebufferWidth,C.framebufferHeight,{format:a.RGBAFormat,type:a.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:C.ignoreDepthValues===!1,resolveStencilBuffer:C.ignoreDepthValues===!1,storeMultisampledDepthBuffer:C.ignoreDepthValues===!1,storeMultisampledStencilBuffer:C.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(p),R=null,o=await r.requestReferenceSpace(l),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Z(z){for(let ie=0;ie<z.removed.length;ie++){let Ee=z.removed[ie],Pe=b.indexOf(Ee);Pe>=0&&(b[Pe]=null,y[Pe].disconnect(Ee))}for(let ie=0;ie<z.added.length;ie++){let Ee=z.added[ie],Pe=b.indexOf(Ee);if(Pe===-1){for(let Ge=0;Ge<y.length;Ge++)if(Ge>=b.length){b.push(Ee),Pe=Ge;break}else if(b[Ge]===null){b[Ge]=Ee,Pe=Ge;break}if(Pe===-1)break}let ge=y[Pe];ge&&ge.connect(Ee)}}function I(z,ie){ie===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ie.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let ie=z.near,Ee=z.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(Ee=f.depthFar)),F.near=D.near=T.near=ie,F.far=D.far=T.far=Ee,(q!==F.near||W!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,W=F.far),F.layers.mask=z.layers.mask|6,T.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Pe=z.parent,ge=F.cameras;I(F,Pe);for(let Ge=0;Ge<ge.length;Ge++)I(ge[Ge],Pe);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&z.isPerspectiveCamera&&(E={camera:z,fov:z.fov,zoom:z.zoom}),U(z,F,Pe)};function U(z,ie,Ee){Ee===null?z.matrix.copy(ie.matrixWorld):(z.matrix.copy(Ee.matrixWorld),z.matrix.invert(),z.matrix.multiply(ie.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ie.projectionMatrix),z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=a.RAD2DEG*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(x===null&&C===null))return p},this.setFoveation=function(z){p=z,x!==null&&(x.fixedFoveation=z),C!==null&&C.fixedFoveation!==void 0&&(C.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(z){return d[z]};let V=null;function ne(z,ie){if(A=ie.getViewerPose(R||o),h=ie,A!==null){let Ee=A.views;C!==null&&(n.setRenderTargetFramebuffer(M,C.framebuffer),n.setRenderTarget(M));let Pe=!1;Ee.length!==F.cameras.length&&(F.cameras.length=0,Pe=!0);for(let Fe=0;Fe<Ee.length;Fe++){let qe=Ee[Fe],ht=null;if(C!==null)ht=C.getViewport(qe);else{let Ht=L.getViewSubImage(x,qe);ht=Ht.viewport,Fe===0&&(n.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),n.setRenderTarget(M))}let Ye=O[Fe];Ye===void 0&&(Ye=new a.PerspectiveCamera,Ye.layers.enable(Fe),Ye.viewport=new a.Vector4,O[Fe]=Ye),Ye.matrix.fromArray(qe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(qe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ht.x,ht.y,ht.width,ht.height),Fe===0&&(F.matrix.copy(Ye.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pe===!0&&F.cameras.push(Ye)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){L=i.getBinding();let Fe=L.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,r.renderState)}if(ge&&ge.includes("camera-access")&&S){n.state.unbindTexture(),L=i.getBinding();for(let Fe=0;Fe<Ee.length;Fe++){let qe=Ee[Fe].camera;if(qe){let ht=d[qe];ht||(ht=new a.ExternalTexture,d[qe]=ht);let Ye=L.getCameraImage(qe);ht.sourceTexture=Ye}}}}for(let Ee=0;Ee<y.length;Ee++){let Pe=b[Ee],ge=y[Ee];Pe!==null&&ge!==void 0&&ge.update(Pe,ie,R||o)}V&&V(z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),h=null}let se=new co;se.setAnimationLoop(ne),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},Tu=new a.Matrix4,Mo=new a.Matrix3;Mo.set(-1,0,0,0,1,0,0,0,1);function Ru(e,n){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,(0,a.getUnlitUniformColorSpace)(e)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function r(f,d,m,P,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(f,d):d.isMeshLambertMaterial?(s(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(f,d),L(f,d)):d.isMeshPhongMaterial?(s(f,d),A(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(f,d),x(f,d),d.isMeshPhysicalMaterial&&C(f,d,M)):d.isMeshMatcapMaterial?(s(f,d),h(f,d)):d.isMeshDepthMaterial?s(f,d):d.isMeshDistanceMaterial?(s(f,d),S(f,d)):d.isMeshNormalMaterial?s(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&l(f,d)):d.isPointsMaterial?p(f,d,m,P):d.isSpriteMaterial?R(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===a.BackSide&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===a.BackSide&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let m=n.get(d),P=m.envMap,M=m.envMapRotation;P&&(f.envMap.value=P,f.envMapRotation.value.setFromMatrix4(Tu.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Mo),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function l(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function p(f,d,m,P){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*m,f.scale.value=P*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function R(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function A(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function L(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function x(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function C(f,d,m){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===a.BackSide&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=m.texture,f.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function h(f,d){d.matcap&&(f.matcap.value=d.matcap)}function S(f,d){let m=n.get(d).light;f.referencePosition.value.setFromMatrixPosition(m.matrixWorld),f.nearDistance.value=m.shadow.camera.near,f.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function bu(e,n,t,i){let r={},s={};function o(m,P){let M=P.program;i.uniformBlockBinding(m,M,r[m.id])}function l(m,P){let M=r[m.id];M===void 0&&(h(m),M=p(m),r[m.id]=M,m.addEventListener("dispose",f));let y=P.program;i.updateUBOMapping(m,y);let b=n.render.frame;s[m.id]!==b&&(R(m),s[m.id]=b)}function p(m){let P=e.createBuffer(),M=m.__size,y=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,M,y),e.bindBuffer(e.UNIFORM_BUFFER,null),P}function R(m){let P=r[m.id],M=m.uniforms,y=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let b=0,c=M.length;b<c;b++){let v=M[b];if(Array.isArray(v))for(let E=0,T=v.length;E<T;E++)A(v[E],b,E,y);else A(v,b,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(m,P,M,y){if(x(m,P,M,y)===!0){let b=m.__offset,c=m.value;if(Array.isArray(c)){let v=0;for(let E=0;E<c.length;E++){let T=c[E],D=S(T,!0);L(T,m.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else L(c,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,m.__data)}}function L(m,P,M){typeof m=="number"||typeof m=="boolean"?P[M]=m:m.isMatrix3?(P[M]=m.elements[0],P[M+1]=m.elements[1],P[M+2]=m.elements[2],P[M+3]=0,P[M+4]=m.elements[3],P[M+5]=m.elements[4],P[M+6]=m.elements[5],P[M+7]=0,P[M+8]=m.elements[6],P[M+9]=m.elements[7],P[M+10]=m.elements[8],P[M+11]=0):ArrayBuffer.isView(m)?P.set(m.subarray(0,P.length-M),M):m.toArray(P,M)}function x(m,P,M,y){let b=m.value,c=P+"_"+M;if(Array.isArray(b)){y[c]===void 0&&(y[c]=[]);let v=y[c],E=!1;for(let T=0;T<b.length;T++)C(b[T],v,T)===!0&&(E=!0);return E}return C(b,y,c)}function C(m,P,M){if(P[M]===void 0)return typeof m=="number"||typeof m=="boolean"?P[M]=m:ArrayBuffer.isView(m)?P[M]=m.slice():P[M]=m.clone(),!0;{let y=P[M];if(typeof m=="number"||typeof m=="boolean"){if(y!==m)return P[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(y.equals(m)===!1)return y.copy(m),!0}}return!1}function h(m){let P=m.uniforms,M=0,y=16;for(let c=0,v=P.length;c<v;c++){let E=Array.isArray(P[c])?P[c]:[P[c]];for(let T=0,D=E.length;T<D;T++){let O=E[T],F=Array.isArray(O.value)?O.value:[O.value],q=Array.isArray(P[c])||Array.isArray(O.value),W=M;for(let H=0,Z=F.length;H<Z;H++){let I=F[H],U=S(I,q),V=M%y,ne=V%U.boundary,se=V+ne;M+=ne,se!==0&&y-se<U.storage&&(M+=y-se),H===0&&(W=M),M+=U.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let b=M%y;return b>0&&(M+=y-b),m.__size=M,m.__cache={},this}function S(m,P){let M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?(0,a.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):(0,a.warn)("WebGLRenderer: Unsupported uniform value type.",m),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(m){let P=m.target;P.removeEventListener("dispose",f),e.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function d(){for(let m in r)e.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:l,dispose:d}}var Au=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function wu(){return En===null&&(En=new a.DataTexture(Au,16,16,a.RGFormat,a.HalfFloatType),En.name="DFG_LUT",En.minFilter=a.LinearFilter,En.magFilter=a.LinearFilter,En.wrapS=a.ClampToEdgeWrapping,En.wrapT=a.ClampToEdgeWrapping,En.generateMipmaps=!1,En.needsUpdate=!0),En}var zi=class{constructor(n={}){let{canvas:t=(0,a.createCanvasElement)(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:R=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:L=!1,reversedDepthBuffer:x=!1,outputBufferType:C=a.UnsignedByteType}=n;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let S=C,f=new Set([a.RGBAIntegerFormat,a.RGIntegerFormat,a.RedIntegerFormat]),d=new Set([a.UnsignedByteType,a.UnsignedIntType,a.UnsignedShortType,a.UnsignedInt248Type,a.UnsignedShort4444Type,a.UnsignedShort5551Type]),m=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,b=null,c=[],v=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=a.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,O=null,F=null,q=null,W=null;this._outputColorSpace=a.SRGBColorSpace;let X=0,H=0,Z=null,I=-1,U=null,V=new a.Vector4,ne=new a.Vector4,se=null,z=new a.Color(0),ie=0,Ee=t.width,Pe=t.height,ge=1,Ge=null,At=null,Fe=new a.Vector4(0,0,Ee,Pe),qe=new a.Vector4(0,0,Ee,Pe),ht=!1,Ye=new a.Frustum,Ht=new a.FrustumArray,Et=!1,Zt=!1,mt=new a.Matrix4,rn=new a.Vector3,Bt=new a.Vector4,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function jt(){return Z===null?ge:1}let k=i;function Jt(_,B){return t.getContext(_,B)}let gt,_t,de,Ct,Ie,He,w,g,Y,ae,te,ce,ue,J,ee,fe,be,N,j,re,le,me,_e;try{let _={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:p,preserveDrawingBuffer:R,powerPreference:A,failIfMajorPerformanceCaveat:L};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${a.REVISION}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ve,!1),k===null){let B="webgl2";if(k=Jt(B,_),k===null)throw Jt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(_){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),(0,a.error)("WebGLRenderer: "+_.message),_}function Ue(){gt=new Hf(k),gt.init(),le=new Mu(k,gt),_t=new wf(k,gt,n,le),de=new vu(k,gt),_t.reversedDepthBuffer&&x&&de.buffers.depth.setReversed(!0),F=k.createFramebuffer(),q=k.createFramebuffer(),W=k.createFramebuffer(),Ct=new Vf(k),Ie=new au,He=new xu(k,gt,de,Ie,_t,le,Ct),w=new Of(T),g=new Bs(k),me=new bf(k,g),Y=new Bf(k,g,Ct,me),ae=new zf(k,Y,g,me,Ct),N=new kf(k,_t,He),ee=new yf(Ie),te=new iu(T,w,gt,_t,me,ee),ce=new Ru(T,Ie),ue=new ou,J=new uu(gt),be=new Rf(T,w,de,ae,h,p),fe=new _u(T,ae,_t),_e=new bu(k,Ct,_t,de),j=new Af(k,gt,Ct),re=new Gf(k,gt,Ct),Ct.programs=te.programs,T.capabilities=_t,T.extensions=gt,T.properties=Ie,T.renderLists=ue,T.shadowMap=fe,T.state=de,T.info=Ct}S!==a.UnsignedByteType&&(E=new Xf(S,t.width,t.height,l,r,s));let oe=new Ua(T,k);this.xr=oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let _=gt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=gt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(_){_===void 0||_===ge||(ge=_,this.setSize(Ee,Pe,!1))},this.getSize=function(_){return _.set(Ee,Pe)},this.setSize=function(_,B,Q=!0){if(oe.isPresenting){(0,a.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=_,Pe=B,t.width=Math.floor(_*ge),t.height=Math.floor(B*ge),Q===!0&&(t.style.width=_+"px",t.style.height=B+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _.set(Ee*ge,Pe*ge).floor()},this.setDrawingBufferSize=function(_,B,Q){Ee=_,Pe=B,ge=Q,t.width=Math.floor(_*Q),t.height=Math.floor(B*Q),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,_,B)},this.setEffects=function(_){if(S===a.UnsignedByteType){(0,a.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let B=0;B<_.length;B++)if(_[B].isOutputPass===!0){(0,a.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(V)},this.getViewport=function(_){return _.copy(Fe)},this.setViewport=function(_,B,Q,K){_.isVector4?Fe.set(_.x,_.y,_.z,_.w):Fe.set(_,B,Q,K),de.viewport(V.copy(Fe).multiplyScalar(jt()).round())},this.getScissor=function(_){return _.copy(qe)},this.setScissor=function(_,B,Q,K){_.isVector4?qe.set(_.x,_.y,_.z,_.w):qe.set(_,B,Q,K),de.scissor(ne.copy(qe).multiplyScalar(jt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(_){de.setScissorTest(ht=_)},this.setOpaqueSort=function(_){Ge=_},this.setTransparentSort=function(_){At=_},this.getClearColor=function(_){return _.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(_=!0,B=!0,Q=!0){let K=0;if(_){let $=!1;if(Z!==null){let pe=Z.texture.format;$=f.has(pe)}if($){let pe=Z.texture.type,Ae=d.has(pe),he=be.getClearColor(),Se=be.getClearAlpha(),De=he.r,Oe=he.g,Ke=he.b;Ae?(m[0]=De,m[1]=Oe,m[2]=Ke,m[3]=Se,k.clearBufferuiv(k.COLOR,0,m)):(P[0]=De,P[1]=Oe,P[2]=Ke,P[3]=Se,k.clearBufferiv(k.COLOR,0,P))}else K|=k.COLOR_BUFFER_BIT}B&&(K|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),E!==null&&E.dispose(),be.dispose(),ue.dispose(),J.dispose(),He.dispose(),Ie.dispose(),w.dispose(),ae.dispose(),Y.dispose(),me.dispose(),_e.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Cr),oe.removeEventListener("sessionend",Lr),$n.stop()};function Ve(_){_.preventDefault(),(0,a.log)("WebGLRenderer: Context Lost."),D=!0}function Ce(){(0,a.log)("WebGLRenderer: Context Restored."),D=!1;let _=Ct.autoReset,B=fe.enabled,Q=fe.autoUpdate,K=fe.needsUpdate,$=fe.type;Ue(),Ct.autoReset=_,fe.enabled=B,fe.autoUpdate=Q,fe.needsUpdate=K,fe.type=$}function ve(_){(0,a.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ke(_){let B=_.target;B.removeEventListener("dispose",ke),yt(B)}function yt(_){on(_),Ie.remove(_)}function on(_){let B=Ie.get(_).programs;B!==void 0&&(B.forEach(function(Q){te.releaseProgram(Q)}),(_.isShaderMaterial||_.isNodeMaterial)&&te.releaseShaderCache(_))}this.renderBufferDirect=function(_,B,Q,K,$,pe){B===null&&(B=qt);let Ae=$.isMesh&&$.matrixWorld.determinantAffine()<0,he=Cs(_,B,Q,K,$);de.setMaterial(K,Ae);let Se=Q.index,De=1;if(K.wireframe===!0){if(Se=Y.getWireframeAttribute(Q),Se===void 0)return;De=2}let Oe=Q.drawRange,Ke=Q.attributes.position,ye=Oe.start*De,Xe=(Oe.start+Oe.count)*De;pe!==null&&(ye=Math.max(ye,pe.start*De),Xe=Math.min(Xe,(pe.start+pe.count)*De)),Se!==null?(ye=Math.max(ye,0),Xe=Math.min(Xe,Se.count)):Ke!=null&&(ye=Math.max(ye,0),Xe=Math.min(Xe,Ke.count));let St=Xe-ye;if(St<0||St===1/0)return;me.setup($,K,he,Q,Se);let ot,at=j;if(Se!==null&&(ot=g.get(Se),at=re,at.setIndex(ot)),$.isMesh)K.wireframe===!0?(de.setLineWidth(K.wireframeLinewidth*jt()),at.setMode(k.LINES)):at.setMode(k.TRIANGLES);else if($.isLine){let Gt=K.linewidth;Gt===void 0&&(Gt=1),de.setLineWidth(Gt*jt()),$.isLineSegments?at.setMode(k.LINES):$.isLineLoop?at.setMode(k.LINE_LOOP):at.setMode(k.LINE_STRIP)}else $.isPoints?at.setMode(k.POINTS):$.isSprite&&at.setMode(k.TRIANGLES);if($.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))at.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Gt=$._multiDrawStarts,we=$._multiDrawCounts,kt=$._multiDrawCount,nt=Se?g.get(Se).bytesPerElement:1,Zn=Ie.get(K).currentProgram.getUniforms();for(let Vt=0;Vt<kt;Vt++)Zn.setValue(k,"_gl_DrawID",Vt),at.render(Gt[Vt]/nt,we[Vt])}else if($.isInstancedMesh)at.renderInstances(ye,St,$.count);else if(Q.isInstancedBufferGeometry){let Gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,we=Math.min(Q.instanceCount,Gt);at.renderInstances(ye,St,we)}else at.render(ye,St)};function yr(_,B,Q,K){O!==null&&_.isNodeMaterial&&O.setObject(K,_),Et===!0&&ee.setState(_,Q,!1),_.transparent===!0&&_.side===a.DoubleSide&&_.forceSinglePass===!1?(_.side=a.BackSide,_.needsUpdate=!0,mi(_,B,K),_.side=a.FrontSide,_.needsUpdate=!0,mi(_,B,K),_.side=a.DoubleSide):mi(_,B,K)}this.compile=function(_,B,Q=null){Q===null&&(Q=_),O!==null&&O.renderStart(_,B,Q),b=J.get(Q),b.init(B),v.push(b),Q.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),_!==Q&&_.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Zt=this.localClippingEnabled,Et=ee.init(this.clippingPlanes,Zt),Et===!0&&ee.setGlobalState(this.clippingPlanes,B),O!==null&&fe.render(b.state.shadowsArray,Q,B);let K=new Set;return _.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let pe=$.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let he=pe[Ae];yr(he,Q,B,$),K.add(he)}else yr(pe,Q,B,$),K.add(pe)}),b=v.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(_,B,Q=null){let K=this.compile(_,B,Q);return new Promise($=>{function pe(){if(K.forEach(function(Ae){let Se=Ie.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&K.delete(Ae)}),K.size===0){$(_);return}setTimeout(pe,10)}gt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ea=null;function ws(_){Ea&&Ea(_)}function Cr(){$n.stop()}function Lr(){$n.start()}let $n=new co;$n.setAnimationLoop(ws),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(_){Ea=_,oe.setAnimationLoop(_),_===null?$n.stop():$n.start()},oe.addEventListener("sessionstart",Cr),oe.addEventListener("sessionend",Lr),this.render=function(_,B){if(B!==void 0&&B.isCamera!==!0){(0,a.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(_,B);let Q=oe.enabled===!0&&oe.isPresenting===!0,K=E!==null&&(Z===null||Q)&&E.begin(T,Z);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),_.isScene===!0&&_.onBeforeRender(T,_,B,Z),b=J.get(_,v.length),b.init(B),b.state.textureUnits=He.getTextureUnits(),v.push(b),mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ht.setFromArrayCamera(B):Ye.setFromProjectionMatrix(mt,a.WebGLCoordinateSystem,B.reversedDepth),Zt=this.localClippingEnabled,Et=ee.init(this.clippingPlanes,Zt),y=ue.get(_,c.length),y.init(),c.push(y),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ae=T.xr.getDepthSensingMesh();Ae!==null&&Sa(Ae,B,-1/0,T.sortObjects)}Sa(_,B,0,T.sortObjects),y.finish(),O!==null&&O.updateLights(b.state.lightsArray),T.sortObjects===!0&&y.sort(Ge,At),Qt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Qt&&be.addToRenderList(y,_),this.info.autoReset===!0&&this.info.reset(),Et===!0&&ee.beginShadows();let $=b.state.shadowsArray;if(fe.render($,_,B),Et===!0&&ee.endShadows(),(K&&E.hasRenderPass())===!1){let Ae=y.opaque,he=y.transmissive;if(b.setupLights(),B.isArrayCamera){let Se=B.cameras;if(he.length>0)for(let De=0,Oe=Se.length;De<Oe;De++){let Ke=Se[De];Dr(Ae,he,_,Ke)}Qt&&be.render(_);for(let De=0,Oe=Se.length;De<Oe;De++){let Ke=Se[De];Pr(y,_,Ke,Ke.viewport)}}else he.length>0&&Dr(Ae,he,_,B),Qt&&be.render(_),Pr(y,_,B)}Z!==null&&H===0&&(He.updateMultisampleRenderTarget(Z),He.updateRenderTargetMipmap(Z)),K&&E.end(T),_.isScene===!0&&_.onAfterRender(T,_,B),me.resetDefaultState(),I=-1,U=null,v.pop(),v.length>0?(b=v[v.length-1],He.setTextureUnits(b.state.textureUnits),Et===!0&&ee.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,c.pop(),c.length>0?y=c[c.length-1]:y=null,O!==null&&O.renderEnd()};function Sa(_,B,Q,K){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)Q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){let Ae=B.isArrayCamera?Ht:Ye;if(!_.frustumCulled||_.intersectsFrustum(Ae)){K&&Bt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(mt);let he=ae.update(_),Se=_.material;Se.visible&&y.push(_,he,Se,Q,Bt.z,null,B)}}else if(_.isMesh||_.isLine||_.isPoints){let Ae=B.isArrayCamera?Ht:Ye;if(!_.frustumCulled||_.intersectsFrustum(Ae)){let he=ae.update(_),Se=_.material;if(K&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Bt.copy(_.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Bt.copy(he.boundingSphere.center)),Bt.applyMatrix4(_.matrixWorld).applyMatrix4(mt)),Array.isArray(Se)){let De=he.groups;for(let Oe=0,Ke=De.length;Oe<Ke;Oe++){let ye=De[Oe],Xe=Se[ye.materialIndex];Xe&&Xe.visible&&y.push(_,he,Xe,Q,Bt.z,ye,B)}}else Se.visible&&y.push(_,he,Se,Q,Bt.z,null,B)}}}let pe=_.children;for(let Ae=0,he=pe.length;Ae<he;Ae++)Sa(pe[Ae],B,Q,K)}function Pr(_,B,Q,K){let{opaque:$,transmissive:pe,transparent:Ae}=_;b.setupLightsView(Q),Et===!0&&ee.setGlobalState(T.clippingPlanes,Q),K&&de.viewport(V.copy(K)),$.length>0&&Oi($,B,Q),pe.length>0&&Oi(pe,B,Q),Ae.length>0&&Oi(Ae,B,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Dr(_,B,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let ye=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new a.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:ye?a.HalfFloatType:a.UnsignedByteType,minFilter:a.LinearMipmapLinearFilter,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.ColorManagement.workingColorSpace})}let pe=b.state.transmissionRenderTarget[K.id],Ae=K.viewport||V;pe.setSize(Ae.z*T.transmissionResolutionScale,Ae.w*T.transmissionResolutionScale);let he=T.getRenderTarget(),Se=T.getActiveCubeFace(),De=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(z),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),Qt&&be.render(Q);let Oe=T.toneMapping;T.toneMapping=a.NoToneMapping;let Ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),Et===!0&&ee.setGlobalState(T.clippingPlanes,K),Oi(_,Q,K),He.updateMultisampleRenderTarget(pe),He.updateRenderTargetMipmap(pe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Xe=0,St=B.length;Xe<St;Xe++){let ot=B[Xe],{object:at,geometry:Gt,material:we,group:kt}=ot;if(we.side===a.DoubleSide&&at.layers.test(K.layers)){let nt=we.side;we.side=a.BackSide,we.needsUpdate=!0,Ir(at,Q,K,Gt,we,kt),we.side=nt,we.needsUpdate=!0,ye=!0}}ye===!0&&(He.updateMultisampleRenderTarget(pe),He.updateRenderTargetMipmap(pe))}T.setRenderTarget(he,Se,De),T.setClearColor(z,ie),Ke!==void 0&&(K.viewport=Ke),T.toneMapping=Oe}function Oi(_,B,Q){let K=B.isScene===!0?B.overrideMaterial:null;for(let $=0,pe=_.length;$<pe;$++){let Ae=_[$],{object:he,geometry:Se,group:De}=Ae,Oe=Ae.material;Oe.allowOverride===!0&&K!==null&&(Oe=K),he.layers.test(Q.layers)&&Ir(he,B,Q,Se,Oe,De)}}function Ir(_,B,Q,K,$,pe){O!==null&&$.isNodeMaterial&&O.setObject(_,$),_.onBeforeRender(T,B,Q,K,$,pe),_.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),$.onBeforeRender(T,B,Q,K,_,pe),$.transparent===!0&&$.side===a.DoubleSide&&$.forceSinglePass===!1?($.side=a.BackSide,$.needsUpdate=!0,T.renderBufferDirect(Q,B,K,$,_,pe),$.side=a.FrontSide,$.needsUpdate=!0,T.renderBufferDirect(Q,B,K,$,_,pe),$.side=a.DoubleSide):T.renderBufferDirect(Q,B,K,$,_,pe),_.onAfterRender(T,B,Q,K,$,pe)}function Ur(_){let B=0;for(let Q of _)Q.texture!==null&&B++;return B}function mi(_,B,Q){B.isScene!==!0&&(B=qt);let K=Ie.get(_),$=b.state.lights,pe=b.state.shadowsArray,Ae=$.state.version,he=te.getParameters(_,$.state,pe,B,Q,b.state.lightProbeGridArray),Se=te.getProgramCacheKey(he),De=K.programs;K.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;let Oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;K.envMap=w.get(_.envMap||K.environment,Oe),K.envMapRotation=K.environment!==null&&_.envMap===null?B.environmentRotation:_.envMapRotation,De===void 0&&(_.addEventListener("dispose",ke),De=new Map,K.programs=De,K.programVariants=new Map);let Ke=De.get(Se);if(Ke!==void 0){if(K.currentProgram===Ke&&K.lightsStateVersion===Ae)return Fr(_,he),Ke}else he.uniforms=te.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,Q,he),_.onBeforeCompile(he,T),Ke=te.acquireProgram(he,Se),De.set(Se,Ke),K.uniforms=he.uniforms;let ye=K.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ye.clippingPlanes=ee.uniform),Fr(_,he),K.needsLights=Ps(_),K.lightsStateVersion=Ae,K.needsLights&&(ye.ambientLightColor.value=$.state.ambient,ye.sunLights.value=$.state.sun,ye.sunLightShadows.value=$.state.sunShadow,ye.directionalLights.value=$.state.directional,ye.directionalLightShadows.value=$.state.directionalShadow,ye.spotLights.value=$.state.spot,ye.spotLightShadows.value=$.state.spotShadow,ye.rectAreaLights.value=$.state.rectArea,ye.ltc_1.value=$.state.rectAreaLTC1,ye.ltc_2.value=$.state.rectAreaLTC2,ye.pointLights.value=$.state.point,ye.pointLightShadows.value=$.state.pointShadow,ye.hemisphereLights.value=$.state.hemi,ye.sunShadowMatrix.value=$.state.sunShadowMatrix,ye.sunShadowCascade.value=$.state.sunShadowCascade,ye.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ye.spotLightMatrix.value=$.state.spotLightMatrix,ye.spotLightMap.value=$.state.spotLightMap,ye.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=Ur(b.state.lightProbeGridArray),K.currentProgram=Ke,K.uniformsList=null,Ke}function ys(_,B,Q,K,$){let pe=Ie.get(_),Ae=pe.currentProgram.id+","+K+","+$,he=pe.programVariants.get(Ae);return he===void 0?(he=mi(_,B,Q),pe.programVariants.set(Ae,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=K,pe.toneMapping=$),he}function Nr(_){if(_.uniformsList===null){let B=_.currentProgram.getUniforms();_.uniformsList=ni.seqWithValue(B.seq,_.uniforms)}return _.uniformsList}function Fr(_,B){let Q=Ie.get(_);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Cs(_,B,Q,K,$){B.isScene!==!0&&(B=qt),He.resetTextureUnits();let pe=B.fog,Ae=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,he=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:a.ColorManagement.workingColorSpace,Se=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,De=w.get(K.envMap||Ae,Se),Oe=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ye=!!Q.morphAttributes.position,Xe=!!Q.morphAttributes.normal,St=!!Q.morphAttributes.color,ot=a.NoToneMapping;K.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ot=T.toneMapping);let at=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Gt=at!==void 0?at.length:0,we=Ie.get(K),kt=b.state.lights;if(Et===!0&&(Zt===!0||_!==U)){let ct=_===U&&K.id===I;ee.setState(K,_,ct)}let nt=!1,Zn=!1;K.version===we.__version?we.needsLights&&we.lightsStateVersion!==kt.state.version||$.isBatchedMesh&&we.batching===!1||!$.isBatchedMesh&&we.batching===!0||$.isBatchedMesh&&we.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&we.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&we.instancing===!1||!$.isInstancedMesh&&we.instancing===!0||$.isSkinnedMesh&&we.skinning===!1||!$.isSkinnedMesh&&we.skinning===!0||$.isInstancedMesh&&we.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&we.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&we.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&we.instancingMorph===!1&&$.morphTexture!==null||we.envMap!==De||K.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==Ke||we.morphTargets!==ye||we.morphNormals!==Xe||we.morphColors!==St||we.morphTargetsCount!==Gt||we.numLightProbeGrids!==Ur(b.state.lightProbeGridArray)?nt=!0:(we.outputColorSpace!==he||we.toneMapping!==ot)&&(Zn=!0):(nt=!0,we.__version=K.version);let Vt=we.currentProgram;(nt===!0||Zn===!0)&&(Vt=Zn===!0?ys(K,B,$,he,ot):mi(K,B,$),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Vt,we));let Hi=!1,Bn=!1,Qn=!1,Qe=Vt.getUniforms(),Ut=we.uniforms;if(de.useProgram(Vt.program)&&(Hi=!0,Bn=!0,Qn=!0),K.id!==I&&(I=K.id,Bn=!0),Hi||U!==_){de.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Qe.setValue(k,"projectionMatrix",_.projectionMatrix),Qe.setValue(k,"viewMatrix",_.matrixWorldInverse);let Lt=Qe.map.cameraPosition;Lt!==void 0&&Lt.setValue(k,rn.setFromMatrixPosition(_.matrixWorld)),_t.logarithmicDepthBuffer&&Qe.setValue(k,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Qe.setValue(k,"isOrthographic",_.isOrthographicCamera===!0),U!==_&&(U=_,Bn=!0,Qn=!0)}if(we.needsLights&&(kt.state.sunShadowMap.length>0&&Qe.setValue(k,"sunShadowMap",kt.state.sunShadowMap,He),kt.state.directionalShadowMap.length>0&&Qe.setValue(k,"directionalShadowMap",kt.state.directionalShadowMap,He),kt.state.spotShadowMap.length>0&&Qe.setValue(k,"spotShadowMap",kt.state.spotShadowMap,He),kt.state.pointShadowMap.length>0&&Qe.setValue(k,"pointShadowMap",kt.state.pointShadowMap,He)),$.isSkinnedMesh){Qe.setOptional(k,$,"bindMatrix"),Qe.setOptional(k,$,"bindMatrixInverse");let ct=$.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Qe.setValue(k,"boneTexture",ct.boneTexture,He))}$.isBatchedMesh&&(Qe.setOptional(k,$,"batchingTexture"),Qe.setValue(k,"batchingTexture",$._matricesTexture,He),Qe.setOptional(k,$,"batchingIdTexture"),Qe.setValue(k,"batchingIdTexture",$._indirectTexture,He),Qe.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Qe.setValue(k,"batchingColorTexture",$._colorsTexture,He));let sn=Q.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&N.update($,Q,Vt),(Bn||we.receiveShadow!==$.receiveShadow)&&(we.receiveShadow=$.receiveShadow,Qe.setValue(k,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(Ut.envMapIntensity.value=B.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=wu()),Bn){if(Qe.setValue(k,"toneMappingExposure",T.toneMappingExposure),we.needsLights&&Ls(Ut,Qn),pe&&K.fog===!0&&ce.refreshFogUniforms(Ut,pe),ce.refreshMaterialUniforms(Ut,K,ge,Pe,b.state.transmissionRenderTarget[_.id]),we.needsLights&&we.numLightProbeGrids>0){let ct=M,Lt=0;for(let Mn of b.state.lightProbeGridArray)Mn.texture!==null&&(ct.textures[Lt]=Mn.texture,ct.min[Lt]=Mn.boundingBox.min,ct.max[Lt]=Mn.boundingBox.max,ct.resolution[Lt]=Mn.resolution,ct.intensity[Lt]=Mn.intensity,Lt++);for(let Mn in ct)ct[Mn].length=Lt;Ut.probesSH.value=ct.textures,Ut.probesMin.value=ct.min,Ut.probesMax.value=ct.max,Ut.probesResolution.value=ct.resolution,Ut.probesIntensity.value=ct.intensity}ni.upload(k,Nr(we),Ut,He)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ni.upload(k,Nr(we),Ut,He),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Qe.setValue(k,"center",$.center),Qe.setValue(k,"modelViewMatrix",$.modelViewMatrix),Qe.setValue(k,"normalMatrix",$.normalMatrix),Qe.setValue(k,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let ct=K.uniformsGroups;for(let Lt=0,Mn=ct.length;Lt<Mn;Lt++){let Hr=ct[Lt];_e.update(Hr,Vt),_e.bind(Hr,Vt)}}return Vt}function Ls(_,B){_.ambientLightColor.needsUpdate=B,_.sunLights.needsUpdate=B,_.sunLightShadows.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function Ps(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(_,B,Q){let K=Ie.get(_);K.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ie.get(_.texture).__webglTexture=B,Ie.get(_.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,B){let Q=Ie.get(_);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(_,B=0,Q=0){Z=_,X=B,H=Q;let K=null,$=!1,pe=!1;if(_){let he=Ie.get(_);if(he.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(k.FRAMEBUFFER,he.__webglFramebuffer),V.copy(_.viewport),ne.copy(_.scissor),se=_.scissorTest,de.viewport(V),de.scissor(ne),de.setScissorTest(se),I=-1;return}else if(he.__webglFramebuffer===void 0)He.setupRenderTarget(_);else if(he.__hasExternalTextures)He.rebindTextures(_,Ie.get(_.texture).__webglTexture,Ie.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Oe=_.depthTexture;if(he.__boundDepthTexture!==Oe){if(Oe!==null&&Ie.has(Oe)&&(_.width!==Oe.image.width||_.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(_)}}let Se=_.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let De=Ie.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(De[B])?K=De[B][Q]:K=De[B],$=!0):_.samples>0&&He.useMultisampledRTT(_)===!1?K=Ie.get(_).__webglMultisampledFramebuffer:Array.isArray(De)?K=De[Q]:K=De,V.copy(_.viewport),ne.copy(_.scissor),se=_.scissorTest}else V.copy(Fe).multiplyScalar(ge).round(),ne.copy(qe).multiplyScalar(ge).round(),se=ht;if(Q!==0&&(K=F),de.bindFramebuffer(k.FRAMEBUFFER,K)&&de.drawBuffers(_,K),de.viewport(V),de.scissor(ne),de.setScissorTest(se),$){let he=Ie.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,he.__webglTexture,Q)}else if(pe){let he=B;for(let Se=0;Se<_.textures.length;Se++){let De=Ie.get(_.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,De.__webglTexture,Q,he)}}else if(_!==null&&Q!==0){let he=Ie.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,he.__webglTexture,Q)}I=-1};function Or(_){let B=Ie.get(_);return(B.__readFormat!==_.format||B.__readType!==_.type)&&(B.__readFormat=_.format,B.__readType=_.type,B.__formatReadable=_t.textureFormatReadable(_.format),B.__typeReadable=_t.textureTypeReadable(_.type)),B}this.readRenderTargetPixels=function(_,B,Q,K,$,pe,Ae,he=0){if(!(_&&_.isWebGLRenderTarget)){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se){let De=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Se);try{let Oe=_.textures[he],Ke=Oe.format,ye=Oe.type;_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+he);let Xe=Or(Oe);if(Xe.__formatReadable===!1){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=_.width-K&&Q>=0&&Q<=_.height-$&&k.readPixels(B,Q,K,$,le.convert(Ke),le.convert(ye),pe)}finally{de.bindFramebuffer(k.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(_,B,Q,K,$,pe,Ae,he=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se)if(B>=0&&B<=_.width-K&&Q>=0&&Q<=_.height-$){let De=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Se);let Oe=_.textures[he],Ke=Oe.format,ye=Oe.type;_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+he);let Xe=Or(Oe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.bufferData(k.PIXEL_PACK_BUFFER,pe.byteLength,k.STREAM_READ),k.readPixels(B,Q,K,$,le.convert(Ke),le.convert(ye),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(k.READ_FRAMEBUFFER,De);let ot=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await(0,a.probeAsync)(k,ot,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(St),k.deleteSync(ot),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,B=null,Q=0){let K=Math.pow(2,-Q),$=Math.floor(_.image.width*K),pe=Math.floor(_.image.height*K),Ae=B!==null?B.x:0,he=B!==null?B.y:0;He.setTexture2D(_,0),de.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ae,he,$,pe),de.unbindTexture()},this.copyTextureToTexture=function(_,B,Q=null,K=null,$=0,pe=0){let Ae,he,Se,De,Oe,Ke,ye,Xe,St,ot=_.isCompressedTexture?_.mipmaps[pe]:_.image;if(Q!==null)Ae=Q.max.x-Q.min.x,he=Q.max.y-Q.min.y,Se=Q.isBox3?Q.max.z-Q.min.z:1,De=Q.min.x,Oe=Q.min.y,Ke=Q.isBox3?Q.min.z:0;else{let Qe=Math.pow(2,-$);Ae=Math.floor(_.width*Qe),he=Math.floor(_.height*Qe),_.isDataArrayTexture?Se=ot.depth:_.isData3DTexture?Se=Math.floor(ot.depth*Qe):Se=1,De=0,Oe=0,Ke=0}K!==null?(ye=K.x,Xe=K.y,St=K.z):(ye=0,Xe=0,St=0);let at=le.convert(B.format),Gt=le.convert(B.type),we;B.isData3DTexture?(He.setTexture3D(B,0),we=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),we=k.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),we=k.TEXTURE_2D),de.activeTexture(k.TEXTURE0),de.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let kt=de.getParameter(k.UNPACK_ROW_LENGTH),nt=de.getParameter(k.UNPACK_IMAGE_HEIGHT),Zn=de.getParameter(k.UNPACK_SKIP_PIXELS),Vt=de.getParameter(k.UNPACK_SKIP_ROWS),Hi=de.getParameter(k.UNPACK_SKIP_IMAGES);de.pixelStorei(k.UNPACK_ROW_LENGTH,ot.width),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot.height),de.pixelStorei(k.UNPACK_SKIP_PIXELS,De),de.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);let Bn=_.isDataArrayTexture||_.isData3DTexture,Qn=B.isDataArrayTexture||B.isData3DTexture;if(_.isDepthTexture){let Qe=Ie.get(_),Ut=Ie.get(B),sn=Ie.get(Qe.__renderTarget),ct=Ie.get(Ut.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,sn.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Lt=0;Lt<Se;Lt++)Bn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.get(_).__webglTexture,$,Ke+Lt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,pe,St+Lt)),k.blitFramebuffer(De,Oe,De+Ae,Oe+he,ye,Xe,ye+Ae,Xe+he,k.DEPTH_BUFFER_BIT,k.NEAREST);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||_.isRenderTargetTexture||Ie.has(_)){let Qe=Ie.get(_),Ut=Ie.get(B);de.bindFramebuffer(k.READ_FRAMEBUFFER,q),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let sn=0;sn<Se;sn++)Bn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.__webglTexture,$,Ke+sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qe.__webglTexture,$),Qn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.__webglTexture,pe,St+sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,pe),$!==0?k.blitFramebuffer(De,Oe,De+Ae,Oe+he,ye,Xe,ye+Ae,Xe+he,k.COLOR_BUFFER_BIT,k.NEAREST):Qn?k.copyTexSubImage3D(we,pe,ye,Xe,St+sn,De,Oe,Ae,he):k.copyTexSubImage2D(we,pe,ye,Xe,De,Oe,Ae,he);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Qn?_.isDataTexture||_.isData3DTexture?k.texSubImage3D(we,pe,ye,Xe,St,Ae,he,Se,at,Gt,ot.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(we,pe,ye,Xe,St,ot.width,ot.height,Se,at,ot.data):k.texSubImage3D(we,pe,ye,Xe,St,Ae,he,Se,at,Gt,ot):_.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pe,ye,Xe,Ae,he,at,Gt,ot.data):_.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pe,ye,Xe,ot.width,ot.height,at,ot.data):k.texSubImage2D(k.TEXTURE_2D,pe,ye,Xe,Ae,he,at,Gt,ot);de.pixelStorei(k.UNPACK_ROW_LENGTH,kt),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,nt),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Zn),de.pixelStorei(k.UNPACK_SKIP_ROWS,Vt),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Hi),pe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(we),de.unbindTexture()},this.initRenderTarget=function(_){Ie.get(_).__webglFramebuffer===void 0&&He.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?He.setTextureCube(_,0):_.isData3DTexture?He.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?He.setTexture2DArray(_,0):He.setTexture2D(_,0),de.unbindTexture()},this.resetState=function(){X=0,H=0,Z=null,de.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return a.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=a.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=a.ColorManagement._getUnpackColorSpace()}};function Yt(e,n=!1){let t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},l=e[0].morphTargetsRelative,p=new a.BufferGeometry;p.morphTargetsRelative=l;let R=0;for(let A=0;A<e.length;++A){let L=e[A],x=0,C=0;if(t!==(L.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in L.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(L.attributes[h]),x++}if(x!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(l!==L.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in L.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(L.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(L.morphAttributes[h]),C++}if(C!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(n){let h;if(t)h=L.index.count;else if(L.attributes.position!==void 0)h=L.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;p.addGroup(R,h,A),R+=h}}if(t){let A=0,L=[];for(let x=0;x<e.length;++x){let C=e[x].index;for(let h=0;h<C.count;++h)L.push(C.getX(h)+A);A+=e[x].attributes.position.count}p.setIndex(L)}for(let A in s){let L=Eo(s[A]);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;p.setAttribute(A,L)}for(let A in o){let L=o[A][0].length;if(L!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[A]=[];for(let x=0;x<L;++x){let C=[];for(let S=0;S<o[A].length;++S)C.push(o[A][S][x]);let h=Eo(C);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;p.morphAttributes[A].push(h)}}}return p}function Eo(e){let n,t,i,r=-1,s=0;for(let R=0;R<e.length;++R){let A=e[R];if(n===void 0&&(n=A.array.constructor),n!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let L=A.isInterleavedBufferAttribute?a.FloatType:A.gpuType;if(r===-1&&(r=L),r!==L)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=A.count*t}let o=new n(s),l=new a.BufferAttribute(o,t,i),p=0;for(let R=0;R<e.length;++R){let A=e[R];if(A.isInterleavedBufferAttribute){let L=p/t;for(let x=0,C=A.count;x<C;x++)for(let h=0;h<t;h++){let S=A.getComponent(x,h);l.setComponent(x+L,h,S)}}else o.set(A.array,p);p+=A.count*t}return r!==void 0&&(l.gpuType=r),l}var yu=new Float64Array(1),Rp=new Int32Array(yu.buffer);function So(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let i=e.index?e.toNonIndexed():e,r=i.attributes.position,s=r.count,o;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)o=r.array;else{o=new Float64Array(s*3);for(let y=0;y<s;y++)o[3*y+0]=r.getX(y),o[3*y+1]=r.getY(y),o[3*y+2]=r.getZ(y)}let l=Math.cos(n),p=(1+1e-10)/t,R=s/3,A=new Float64Array(R*3);for(let y=0;y<R;y++){let b=9*y,c=o[b+0],v=o[b+1],E=o[b+2],T=o[b+3],D=o[b+4],O=o[b+5],F=o[b+6],q=o[b+7],W=o[b+8],X=F-T,H=q-D,Z=W-O,I=c-T,U=v-D,V=E-O,ne=H*V-Z*U,se=Z*I-X*V,z=X*U-H*I,ie=1/(Math.sqrt(ne*ne+se*se+z*z)||1);A[3*y+0]=ne*ie,A[3*y+1]=se*ie,A[3*y+2]=z*ie}let L=new Int32Array(s),x=new Float64Array(s*3),C=1;for(;C<s*2;)C<<=1;let h=C-1,S=new Int32Array(C),f=0;for(let y=0;y<s;y++){let b=3*y,c=Math.trunc(o[b+0]*p),v=Math.trunc(o[b+1]*p),E=Math.trunc(o[b+2]*p),T=(Math.imul(c,73856093)^Math.imul(v,19349663)^Math.imul(E,83492791))&h;for(;;){let D=S[T];if(D===0){let F=3*f;x[F+0]=c,x[F+1]=v,x[F+2]=E,S[T]=f+1,L[y]=f++;break}let O=3*(D-1);if(x[O+0]===c&&x[O+1]===v&&x[O+2]===E){L[y]=D-1;break}T=T+1&h}}let d=new Int32Array(f+1);for(let y=0;y<s;y++)d[L[y]+1]++;for(let y=0;y<f;y++)d[y+1]+=d[y];let m=new Int32Array(s),P=d.slice(0,f);for(let y=0;y<R;y++){let b=3*y;m[P[L[b+0]]++]=y,m[P[L[b+1]]++]=y,m[P[L[b+2]]++]=y}let M=new Float32Array(s*3);for(let y=0;y<R;y++){let b=3*y,c=A[b+0],v=A[b+1],E=A[b+2];for(let T=0;T<3;T++){let D=b+T,O=L[D],F=0,q=0,W=0;for(let H=d[O],Z=d[O+1];H<Z;H++){let I=3*m[H],U=A[I+0],V=A[I+1],ne=A[I+2];c*U+v*V+E*ne>l&&(F+=U,q+=V,W+=ne)}let X=1/(Math.sqrt(F*F+q*q+W*W)||1);M[3*D+0]=F*X,M[3*D+1]=q*X,M[3*D+2]=W*X}}return i.setAttribute("normal",new a.BufferAttribute(M,3,!1)),i}var It=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,To=!1;var Xt={firstFrame(){It?.game.firstFrameReady()},ready(){It?.game.gameReady()},audioOn:()=>It?It.system.isAudioEnabled():!0,onAudio(e){It?.system.onAudioEnabledChange(e)},onPause(e){It?.system.onPause(e)},onResume(e){It?.system.onResume(e)},score(e){try{It?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!It?.ads||!1,async breakAd(){It&&await It.ads?.requestInterstitialAd()},async rewardAd(e){return It?await It.ads.requestRewardedAd(e)===!0:!1},async load(){if(!It){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await It.game.loadData();return To=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),It.health?.logWarning(),{}}},save(e){if(It)To&&It.game.saveData(JSON.stringify(e)).catch(()=>It.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var et,kn,Na,Ro,bo,Ao,Fa,ln=[],wo=[],Ln=[],Oa=[],yo=0,Vn=null,qi=!0,za=!1,Ha=0,Co=0,Lo=0,Ba=0,Ga=()=>{et&&(kn.gain.setTargetAtTime(qi?.85:0,et.currentTime,.02),za||!qi?et.suspend():et.resume())},rt=()=>et&&qi&&!za,dt=Math.random,ka=32e3;function Yi(e,n){let t=Math.floor(ka*e),i=new Float32Array(t);n(i,t,ka);let r=0;for(let s of i)r=Math.max(r,Math.abs(s));for(let s=0;s<t;s++)i[s]*=.9/(r||1);return i}var xi=e=>{let n=et.createBuffer(1,e.length,ka);return n.copyToChannel(e,0),n},Va=(e,n,t,i,r,s)=>{let o=Math.floor(t*n),l=Math.min(e.length-o,Math.floor(r*5*n)),p=i*2*Math.PI/n;for(let R=0;R<l;R++)e[o+R]+=Math.sin(R*p)*Math.exp(-R/(r*n))*s},Po=(e,n,t,i,r,s)=>{let o=Math.floor(t*n),l=Math.min(e.length-o,Math.floor(i*5*n)),p=0;for(let R=0;R<l;R++)p+=(dt()*2-1-p)*s,e[o+R]+=p*Math.exp(-R/(i*n))*r},Do=(e,n=0)=>Yi(.75+n*.5,(t,i,r)=>{let s=0,o=1-n*.3;for(let l=0;l<r*(.22+n*.2);l++){let p=l/r;s+=2*Math.PI*(46+90*Math.exp(-p*28))*o/r,t[l]+=Math.sin(s)*Math.exp(-p*(15-n*7))*(1.1+n*.4)}Po(t,r,0,.05,1.5,.35);for(let l=0;l<26+n*26;l++){let p=(.34+n*.4)*dt()**1.5;Po(t,r,p,.004+dt()*(.016+n*.014),(.9-p*(1.8-n))*(.4+dt()),.2+dt()*.6),l%3===0&&Va(t,r,p,(240+dt()*900+e*60)*o,.02+dt()*.05,.2)}for(let l of[173,291,437,688])Va(t,r,.01,l*o*(.9+dt()*.25),.07+n*.08,.16);for(let l=0;l<9+n*14;l++)Va(t,r,.05+dt()*(.4+n*.4),2600+dt()*4200,.012+dt()*.02,.09)}),Cu=e=>Yi(.6,(n,t,i)=>{let r=0,s=0;for(let o=0;o<t;o++){let l=o/i,p=.04+.35*Math.exp(-l*16);r+=(dt()*2-1-r)*p,s+=2*Math.PI*(70+330*Math.exp(-l*26))/i,n[o]=r*Math.exp(-l*9)*2.4+Math.sin(s)*Math.exp(-l*17)}for(let o=0;o<9+e*3;o++){let l=Math.floor((.05+dt()*.38)*i),p=240+dt()*420,R=Math.floor((.03+dt()*.05)*i),A=0;for(let L=0;L<R&&l+L<t;L++){let x=L/R;A+=2*Math.PI*p*(1+x*1.4)/i,n[l+L]+=Math.sin(A)*Math.sin(x*Math.PI)*.42*(1-o*.04)}}}),Lu=()=>Yi(1.7,(e,n,t)=>{let i=0,r=0,s=0;for(let o=0;o<n;o++){let l=o/t,p=dt()*2-1;i+=(p-i)*(.03+.4*Math.exp(-l*9)),r+=(p-r)*.012,s+=2*Math.PI*(30+60*Math.exp(-l*10))/t,e[o]=i*Math.exp(-l*4.2)*1.5+r*Math.exp(-l*2)*5+Math.sin(s)*Math.exp(-l*5)}});function Nt(e,n,t=1,i,r=0){if(Ha>14)return;let s=et.createBufferSource(),o=et.createGain();if(s.buffer=e,s.playbackRate.value=t,o.gain.value=n,i){let l=et.createBiquadFilter();l.type="lowpass",l.frequency.value=i,s.connect(l).connect(o)}else s.connect(o);o.connect(kn),Ha++,s.onended=()=>Ha--,s.start(r)}function ft(e,n,t,i,r="triangle",s){let o=et.createOscillator(),l=et.createGain(),p=et.currentTime+n;o.type=r,o.frequency.setValueAtTime(e,p),s&&o.frequency.exponentialRampToValueAtTime(s,p+t),l.gain.setValueAtTime(0,p),l.gain.linearRampToValueAtTime(i,p+.006),l.gain.exponentialRampToValueAtTime(1e-4,p+t),o.connect(l).connect(kn),o.start(p),o.stop(p+t+.02)}var Io=[0,2,4,7,9],Le={prepare(){Vn??(Vn={noise:Yi(2,e=>{for(let n=0;n<e.length;n++)e[n]=dt()*2-1}),crunch:[0,1,2,3,4].map(e=>Do(e)),heavy:[0,1].map(e=>Do(e,1)),bangs:[Lu()],splats:[0,1,2].map(Cu)})},setEnabled(e){qi=e,Ga()},setPaused(e){za=e,Ga()},unlock(){if(et){et.state!=="running"&&rt()&&et.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;et=new e,kn=et.createGain(),kn.gain.value=0;let n=et.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,kn.connect(n).connect(et.destination),Le.prepare(),Na=xi(Vn.noise),ln=Vn.crunch.map(xi),wo=Vn.heavy.map(xi),Ln=Vn.bangs.map(xi),Oa=Vn.splats.map(xi),Vn={};let t=(i,r,s)=>{let o=et.createBufferSource(),l=et.createBiquadFilter(),p=et.createGain();return o.buffer=Na,o.loop=!0,l.type=i,l.frequency.value=r,l.Q.value=s,p.gain.value=0,o.connect(l).connect(p).connect(kn),o.start(0,dt()),[l,p]};[Ro,bo]=t("lowpass",120,1.4),Ao=t("bandpass",800,.5)[1],Fa=t("bandpass",2300,1.2)[1],Ga()},roll(e,n,t,i,r,s){if(!rt())return;let o=et.currentTime;Ro.frequency.setTargetAtTime((70+e*4.2)*(.5+i*.5)*(1.25-t*.12),o,.05),bo.gain.setTargetAtTime(r&&n?Math.min(.75,s?Math.sqrt(e)*.115:e*.016):0,o,.04),Ao.gain.setTargetAtTime(r?Math.min(.13,e*e*4e-5)*(n?.6:1.6):0,o,.1),Fa.gain.setTargetAtTime(0,o,.06)},crush(e,n,t=0){if(!rt())return;let i=et.currentTime,r=Math.max(i,Co+.03),s=t>.5?wo:ln;if(!(r>i+.1)&&(Co=r,Ba=(Ba+1+Math.floor(dt()*(s.length-1)))%s.length,Nt(s[Ba],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+dt()*.12)*(1+Math.min(n,24)*.008),0,r),Fa.gain.setTargetAtTime(.12,i,.01),n>1)){let o=Math.min(n-2,19),l=330*2**((Io[o%5]+12*Math.floor(o/5))/12);ft(l,r-i+.02,.22,.09),ft(l*2,r-i+.02,.12,.035,"sine")}},slam(e){rt()&&et.currentTime>Lo+.12&&(Lo=et.currentTime,Nt(Ln[0],.5*e,1.5,380),Nt(ln[0],.35*e,.7,1800))},boost(e=1){if(!rt())return;let n=et.currentTime,t=et.createBufferSource(),i=et.createBiquadFilter(),r=et.createGain();t.buffer=Na,t.loop=!0,i.type="bandpass",i.Q.value=.9,i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(900+2100*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.2+.3*e,n+.12),r.gain.setTargetAtTime(0,n+2.2,.35),t.connect(i).connect(r).connect(kn),t.start(n),t.stop(n+4),Nt(Ln[0],.25+.35*e,1.4),ft(90,0,2.4,.12,"sawtooth",160+260*e)},tease(){if(rt()){ft(130,0,1.5,.1,"sawtooth",520),ft(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)ft(78,n,.16,.4,"sine",46)}},short(){rt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>ft(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){rt()&&[180,271,433,690].forEach(e=>ft(e,0,.9,.09,"triangle",e*.98))},coin(e){if(rt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);ft(n,0,.07,.04,"square"),ft(n*1.5,.05,.18,.04,"square")}},pad(){rt()&&(ft(140,0,.5,.12,"sawtooth",620),Nt(Ln[0],.3,1.9))},splat(e){if(!rt())return;let n=et.currentTime,t=Math.max(n,yo+.045);if(t>n+.16)return;yo=t,Nt(Oa[Math.floor(dt()*Oa.length)],.85,.85+dt()*.35,0,t),Nt(ln[0],.22,1.7,1600,t);let i=Math.min(e,19);ft(330*2**((Io[i%5]+12*Math.floor(i/5))/12),t-n+.02,.2,.06)},slip(){rt()&&ft(980,0,.75,.07,"sine",210)},magnet(){rt()&&(ft(62,0,1.1,.16,"sawtooth",96),ft(124,0,1.1,.06,"square",190))},siren(){if(rt())for(let e=0;e<4;e++)ft(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){rt()&&(Nt(Ln[0],.7,1.35),Nt(ln[1],.5,.5,1100))},blast(e){rt()&&(Nt(Ln[0],.75,.8,700),ft(70,0,.5,.35,"sine",32),e>2&&Nt(ln[2],.5,1.1,0,et.currentTime+.06))},clip(){rt()&&Nt(ln[Math.floor(dt()*ln.length)],.6,1.35+dt()*.2)},bang(e=1){rt()&&Nt(Ln[0],.95*e,.9+dt()*.25)},land(e){rt()&&Nt(Ln[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){rt()&&([98,147,233,371].forEach(e=>ft(e,0,.7,.14,"triangle",e*.94)),Nt(ln[0],.7,.7))},wall(){rt()&&(Nt(Ln[0],.6,1.7),Nt(ln[0],.5,.62,1500))},gold(){rt()&&[0,4,7,12,16].forEach((e,n)=>ft(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(rt()){let n=262*2**(e/12);ft(n,0,.35,.16),ft(n*1.5,0,.35,.09)}},tap(){rt()&&ft(560,0,.06,.07,"sine")},buy(){rt()&&([0,7,12].forEach((e,n)=>ft(330*2**(e/12),n*.05,.3,.12)),Nt(ln[0],.25,1.8))},no(){rt()&&ft(190,0,.16,.1,"triangle",140)},win(e){rt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>ft(392*2**(n/12),.1+t*.09,.5,.13))}};function Uo(e,n){let t={x:0,y:0,held:!1},i={},r=null,s=0,o=0,l=0,p=0,R=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",x=>{if(r===null){r=x.pointerId,s=l=x.clientX,o=p=x.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",x=>{if(x.pointerId!==r)return;l=x.clientX,p=x.clientY;let C=R(),h=S=>Math.max(-C,Math.min(C,S));s=l-h(l-s),o=p-h(p-o)});let A=x=>{x.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",A),addEventListener("pointercancel",A);let L={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",x=>{let C=L[x.key];C&&(i[C]=1,x.repeat||n())}),addEventListener("keyup",x=>{let C=L[x.key];C&&(i[C]=0)}),addEventListener("blur",()=>{for(let x in i)i[x]=0;r=null,t.held=!1}),t.read=()=>{let x=R(),C=S=>Math.max(-1,Math.min(1,S)),h=S=>Math.abs(S)<.06?0:S;return t.x=C((i.r?1:0)-(i.l?1:0)+(r!==null?h((l-s)/x):0)),t.y=C((i.u?1:0)-(i.d?1:0)+(r!==null?h((o-p)/x):0)),t},t}var Wa=e=>document.getElementById(e),Xa=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,cn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,fn={weight:cn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:cn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:cn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:cn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:cn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:cn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:cn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:cn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:cn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),lock:cn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:cn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},Mi=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function qa(e){let n=Wa("party");if(n.textContent="",!Xa())for(let t=0;t<e;t++){let i=document.createElement("i");i.className="bit",i.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,i.onanimationend=()=>i.remove(),n.append(i)}}function No(e,n){if(!e||Xa())return;let t=e.getBoundingClientRect(),i=Wa("coins").getBoundingClientRect(),r=Wa("party");for(let s=0;s<9;s++){let o=document.createElement("i"),l=t.left+t.width/2-14,p=t.top+t.height/2-14,R=i.left+6-l,A=i.top+5-p,L=(Math.random()-.5)*130,x=-20-Math.random()*70;o.className="coin",o.style.cssText=`left:${l}px;top:${p}px`,r.append(o);let C=o.animate([{transform:"scale(.3)"},{transform:`translate(${L}px,${x}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${R}px,${A}px) scale(.9)`}],{duration:760,delay:s*65,fill:"backwards",easing:"ease-out"});C.onfinish=()=>{o.remove(),n(s)}}}function Ya(e,n,t,i=0,r=700){if(!e)return;if(Xa()){e.textContent=t(n);return}let s=performance.now(),o=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let l=Math.min(1,(performance.now()-s)/r);e.textContent=t(i+(n-i)*(1-(1-l)**3)),l<1&&requestAnimationFrame(o)};e.dataset.to=n,o()}function Ka(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var Ki=[];function Fo(e){e?(Ki=document.getAnimations().filter(n=>n.playState==="running"),Ki.forEach(n=>n.pause())):(Ki.forEach(n=>n.play()),Ki=[])}function Tn(e){let n=e*2654435761>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var en={hatch:{w:1.2,hw:.95,hl:2,h:1.5,pay:1},sedan:{w:1.6,hw:.98,hl:2.35,h:1.45,pay:1},sport:{w:1.5,hw:1.02,hl:2.3,h:1.18,pay:2},suv:{w:2.3,hw:1.05,hl:2.4,h:1.85,pay:1},pickup:{w:2.5,hw:1.05,hl:2.65,h:1.85,pay:2},van:{w:3,hw:1.08,hl:2.6,h:2.35,pay:2},limo:{w:4,hw:1,hl:4.1,h:1.45,pay:4},bus:{w:11,hw:1.3,hl:5.2,h:3,pay:8,need:40},fuel:{w:8,hw:1.25,hl:4.4,h:2.9,pay:6,boom:1},dump:{w:18,hw:1.6,hl:4,h:3.5,pay:14,need:70},police:{w:1.8,hw:.98,hl:2.35,h:1.6,pay:6},digger:{w:22,hw:2.7,hl:7,h:6.1,pay:20,need:110,big:1.6},wagon:{w:14,hw:2.4,hl:7.1,h:5,pay:16,need:130,big:1.55},train:{w:26,hw:2.5,hl:8.4,h:6,pay:28,need:160,big:1.55},plane:{w:24,hw:7.8,hl:9.3,h:6.6,pay:40,need:180,big:1.5,far:2.2}};Object.assign(en,{barrel:{w:.5,hw:1.2,hl:1.2,h:3,pay:3,goo:6481436,color:16757504},melon:{w:.6,hw:1.45,hl:1.9,h:2.8,pay:3,goo:16720960,color:3120698},paint:{w:.5,hw:1.25,hl:1.25,h:2.6,pay:4,goo:1},loo:{w:.6,hw:1.15,hl:1.15,h:3.5,pay:5,goo:1871103,color:1616072}});var Pn=[16719784,4972570,1626080,16066331,14871058,2372584,16054008,16742930,9055208],Pu=16761370,$i=["Misty canyon","Red desert","Snow pass","Night city"],Du={1:"Crush every car",2:"Burst everything that oozes",3:"Red numbers are too heavy for you",4:"They are running away!",5:"Fuel trucks blow up everything near them",6:"Buses need 40 tons",7:"Hit the wedges to jump",8:"Traffic is crossing",9:"Dump trucks need 70 tons",10:"Ice! You will slide",11:"Smash the snowballs or dodge them",12:"Watch the wrecking ball",13:"Police cars swerve away from you",14:"Diggers need 110 tons",15:"The steel gates move",16:"Steer away from the magnets",17:"Green number: smash it. Red number: dodge it",18:"A whole train! It needs 160 tons",19:"Long streaks pay more",20:"Crush the jet! It needs 180 tons"},Oo=["Green number: smash it. Red number: dodge it","Crush more cars to roll further at the end","Jets, trains and diggers pay the most","Long streaks pay more"];function Ho(e){let n=Tn(e*7+3),t=I=>I[Math.floor(n()*I.length)],i=Math.min(1600,850+e*45),r=[],s=[],o=[],l=[],p=[],R=[],A=[],L=e<2?["hatch","sedan"]:e<4?["hatch","sedan","suv","sport"]:["hatch","sedan","suv","sport","pickup","van",...e>5?["limo"]:[]],x=(I,U,V)=>Math.max(20,Math.round((60+Math.min(e,60)*.7+I/i*200)*(U+n()*V)/5)*5),C=12+Math.min(12,Math.max(0,e-3)*.6),h=0,S=18.5,f="",d=Math.floor(n()*Pn.length),m=(I,U,V={})=>{d=(d+1+Math.floor(n()*(Pn.length-1)))%Pn.length;let ne=V.kind??t(L);r.push({kind:ne,d:I,u:Math.max(3-S,Math.min(S-3,U)),yaw:(n()<.5?1:-1)*Math.PI/2+(n()-.5)*.5,color:Pn[d],...V})},P={line(I){let V=h+(n()-.5)*14;for(let ne=0;ne<5;ne++)m(I+ne*10,h+(V-h)*ne/4);return h=V,52},rows(I){for(let U=0;U<3;U++)for(let V=-1;V<=1;V++)m(I+U*14,h+V*5.6);return 46},zig(I){let U=n()<.5?1:-1;for(let V=0;V<6;V++)m(I+V*10,h+U*Math.sin(V/5*Math.PI*2)*6);return 62},wallride(I){let U=h>0?1:h<0?-1:n()<.5?1:-1;for(let V=0;V<6;V++)m(I+V*9,U*(8+6.5*Math.sin(V/5*Math.PI)));return h=U*7,58},goo(I){let U=e===1?"barrel":t(["barrel","barrel","melon",...e>2?["paint","paint"]:[],...e>4?["loo"]:[]]),V=Math.min(S*.4,6),ne=Math.max(-V+3,Math.min(V-3,h));for(let se=0;se<3;se++)for(let z=0;z<=se;z++)m(I+4+se*5,ne+(z-se/2)*3.4,{kind:U,yaw:n()*6,color:en[U].color??t(Pn)});h=ne;for(let se=0;se<2;se++)m(I+24+se*9,h+(n()-.5)*4);return 44},lot(I){for(let U=0;U<4;U++)for(let V=0;V<2;V++)m(I+U*6.5,h+(V-.5)*3.2,{yaw:(n()-.5)*.1+(V?0:Math.PI)});return 34},bricks(I){let U=n()<.5?-1:1,V=Math.round((16+I/i*Math.min(200,46+e*13))*(.7+n()*.75)/5)*5;s.push({d:I,u:-U*4.2,hw:5.6,h:3.4,need:Math.max(15,V)});for(let ne=0;ne<3;ne++)m(I+14+ne*9,-U*4.2);if(n()<.7)for(let ne=0;ne<2;ne++)m(I+2+ne*10,U*6.8);return h=-U*4,46},flee(I){for(let U=0;U<4;U++)m(I+U*9,h+(U%2?3:-3),{yaw:0,move:"flee"});return 60},cross(I){for(let U=0;U<4;U++)m(I+U*12,0,{move:"cross",amp:6+n()*3,rate:.9+n()*.5,ph:n()*6});return h*=.5,54},boom(I){m(I+16,h,{kind:"fuel"});for(let U=0;U<8;U++){let V=U/8*Math.PI*2+.4;m(I+16+Math.sin(V)*11,h+Math.cos(V)*7.5)}return 44},big(I){let U=I/i,V=(se,z,ie)=>e===se?U>.5:e>se&&U>z&&n()<ie,ne=V(20,.66,.45)?"plane":V(18,.55,.45)?"train":V(14,.5,.45)?"digger":e>=9&&U>.55&&n()<.6?"dump":"bus";if(ne==="plane"){m(I+12,h=Math.max(-2,Math.min(2,h)),{kind:ne,yaw:(n()-.5)*.5,color:16054008});for(let se=0;se<3;se++)m(I+34+se*9,h+(n()-.5)*6);return 64}if(ne==="train"){h=Math.max(-4,Math.min(4,h));let se=t(Pn);return["train","wagon","wagon"].forEach((z,ie)=>m(I+46-ie*17,h+(n()-.5)*1.2,{kind:z,color:se,yaw:(n()-.5)*.12})),66}m(I+6,h,{kind:ne});for(let se=0;se<3;se++)m(I+24+se*9,h+(n()-.5)*5);return 52},slick(I){let U=h>0?-1:1;o.push({type:"slick",d:I+12,u:h,hw:7.5,hl:13}),m(I+6,h-2),m(I+14,h+2.5);for(let V=0;V<4;V++)m(I+28+V*8,h+U*(3+V*1.8));return h+=U*7,60},boulder(I){let U=Math.min(11,S-4.5),V=1.25+n()*.5,ne=n()*6;for(let se=0;se<2;se++)o.push({type:"boulder",d:I+10+se*20,u:0,amp:U,rate:V,ph:ne+se*2.2,r:2.4+n()*.9,need:x(I,.55,.6)});for(let se=0;se<5;se++)m(I+2+se*10,(se%2?1:-1)*(2+n()*4));return h=0,56},ball(I){o.push({type:"ball",d:I+18,u:0,amp:8+n()*2,rate:1.1+n()*.5,ph:n()*6,r:2.9,L:22,need:x(I,.7,.75)});let U=n()<.5?-1:1;for(let V=0;V<5;V++)m(I+4+V*9,U*(4-V*2));return h=-U*4,56},police(I){for(let U=0;U<5;U++)m(I+U*9,h+(U%2?3.2:-3.2),{kind:"police",color:2107450,yaw:0,move:"dodge"});return 62},gate(I){s.push({d:I+14,u:0,hw:4.6,h:4.6,amp:Math.min(7,S-9.5),rate:.9+n()*.5,ph:n()*6,steel:!0,need:x(I,.7,.7)});for(let U=0;U<3;U++)for(let V of[-1,1])m(I+24+U*9,V*(3.4+U));return 54},magnet(I){let U=n()<.5?-1:1;o.push({type:"magnet",d:I+24,u:U,side:U,reach:28}),s.push({d:I+40,u:U*7,hw:4,h:3.4,steel:!0,need:x(I,.95,.6)});for(let V=0;V<6;V++)m(I+4+V*9,-U*(2.5+3.5*Math.sin(V/5*Math.PI)));return h=-U*3,62},jump(I){if(l.length>1||I>i-330||I+190>F(I))return P.line(I);l.push({d:I,u:h,hw:4.6,len:11,h:2.4});for(let U=0;U<4;U++)for(let V=0;V<2;V++)m(I+62+U*9,h+(V-.5)*4.6);return 96}},M=["line","rows","zig","lot","goo",...e>1?["wallride"]:[],...e>2?["bricks","bricks"]:[],...e>3?["flee"]:[],...e>4?["boom","boom"]:[],...e>5?["big"]:[],...e>6?["jump"]:[],...e>7?["cross"]:[]],y=["bricks","big",...e>9?["slick","slick"]:[],...e>10?["boulder","boulder"]:[],...e>11?["ball","ball"]:[],...e>12?["police"]:[],...e>13?["big"]:[],...e>14?["gate","gate"]:[],...e>15?["magnet","magnet"]:[]],b=()=>e>9&&n()<Math.min(.62,.36+(e-10)*.012)?t(y):t(M),c={1:"goo",2:"goo",3:"bricks",4:"flee",5:"boom",6:"big",7:"jump",8:"cross",9:"big",10:"slick",11:"boulder",12:"ball",13:"police",14:"big",15:"gate",16:"magnet",18:"big",20:"big"}[e],v=e===14||e===18||e===20,E=Math.min(5,2+Math.floor(e/4)),T=130,D=Array.from({length:E},(I,U)=>T+(i-360-T)*(U+.3+n()*.2)/E),O=0;function F(I){return D.find(U=>U>I-60)??1e9}function q(I){let U=!D.length,V=U?"pipe":p.length%2?t(["deep","pipe"]):t(["tray","tray","deep"]),ne=O>4?-1:O<-4?1:n()<.5?-1:1,se=ne*(e===1?3:4+n()*4);O+=se;let z={d:Math.round(I+10),len:14+Math.floor(n()*4),shift:se,shape:V};p.push(z),S={pipe:18.5,tray:20,deep:15.5}[V],h=0;let ie=z.d+z.len+20,Ee=V==="deep"?4:4.8;for(let Pe=0;Pe<4;Pe++)for(let ge=-1;ge<=1;ge++)m(ie+Pe*9+(ge&1)*3,ge*Ee);return ie+46}let W=[[e<3?.3:.12+n()*.12,"goo"],[.5+n()*.15,"goo"],...c&&c!=="goo"?[[v?.64:.26,c]]:[],...e>8&&!v?[[.68+n()*.06,"big"]]:[]].sort((I,U)=>I[0]-U[0]),X=e===1?46:60,H=!0;for(;X<i-150;){if(D.length&&X>D[0]){D.shift(),X=q(X);continue}if(!H&&n()<.3)R.push({d:X+2,u:h}),X+=14;else if(!H&&n()<.35){let U=Math.max(-9,Math.min(9,h+(n()-.5)*14));for(let V=0;V<6;V++)A.push({d:X+V*4,u:h+(U-h)*V/5});h=U,X+=28}let I=H?e===1?"line":t(["line","lot"]):b();!H&&W.length&&X>i*W[0][0]?I=W.shift()[1]:I===f&&(I=b()),I==="big"&&X<i*.35&&(I="rows"),f=I,H=!1,X+=P[I](X)+12+n()*8,h=Math.max(-9,Math.min(9,h+(n()-.5)*C))}let Z=r.filter(I=>!en[I.kind].need&&I.kind!=="fuel"&&I.kind!=="police"&&!en[I.kind].goo&&!I.move);for(let I=0;I<2;I++){let U=Z[Math.floor((.25+n()*.7)*Z.length)];U&&(U.gold=!0,U.color=Pu)}return{n:e,len:i,gaps:p,pads:R,coins:A,world:Math.floor((e-1)/4)%$i.length,cars:r,walls:s,hazards:o,kicks:l,tip:Du[e]??Oo[e%Oo.length],bend:Math.min(.3,.06+e*.02),seed:e}}var dn=12,jn=[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,5],Zi=["hatch","hatch","sedan","sport","suv","pickup","van","van","limo","bus","bus","dump"];var Iu=13,Rn=24,ji=175,Za=45,Qi={pipe:{flat:9,wall:9.5,R:11},tray:{flat:14.5,wall:5.5,R:6.2},deep:{flat:6.5,wall:9,R:9.6}};for(let e of Object.values(Qi))e.edge=e.flat+e.wall;var un=(e,n=Qi.pipe)=>{let t=Math.min(n.wall,Math.max(0,Math.abs(e)-n.flat));return n.R-Math.sqrt(n.R*n.R-t*t)},oi=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),$a=(e,n,t)=>e+(n-e)*t;function Bo(e){let n=Tn(e.seed*13+1),t=e.len,i=n()*6,r=n()*6,s=n()*6,o=[],l=[0],p=[],R=[];{let E=-14,T=Qi.pipe,D=0;for(let O of e.gaps){let F={...O,end:O.d+O.len,i:p.length,off0:D,off1:D+O.shift,s0:T,s1:Qi[O.shape]};p.push(F),R.push({a:E,b:F.d,s:T,off:D}),E=F.end,T=F.s1,D=F.off1}R.push({a:E,b:t,s:T,off:D,last:!0})}let A=E=>{let D=-.24-.28*(1-Math.max(0,Math.min(1,E/(t-95))))+.012*Math.sin(E/40+i);for(let O of p)E<=O.d&&(D=$a(D,D+.12,oi((E-(O.d-24))/22)));return D*(1-oi((E-(t-95))/65))+.24*oi((E-(t-48))/44)};for(let E of p)E.drop=-A(E.d)*E.len+13*(E.len/45)**2+1.5;for(let E=0;E<=t+1;E++){let T=p.find(D=>E>D.d&&E<D.end);o.push(T?(-T.drop-A(T.d)/2-A(T.end)/2)/(T.len-1):A(E)),E&&l.push(l[E-1]+(o[E-1]+o[E])/2)}let L=E=>{for(let T of p)if(E>T.d&&E<T.end)return T;return null},x=E=>{for(let T of R)if(E<=T.b)return T;return R[R.length-1]},C=E=>(E=Math.min(E,t),oi(E/160)*e.bend*(34*Math.sin(E/150+s)-34*Math.sin(s)+13*Math.sin(E/71+i)-13*Math.sin(i))),h=E=>{let T=L(E);return C(E)+(T?$a(T.off0,T.off1,oi((E-T.d)/T.len)):x(E).off)},S=E=>{if(E<=0)return o[0]*E;let T=Math.min(t,Math.floor(E)),D=E-T;return l[T]+o[T]*D+(o[T+1]-o[T])*D*D/2},f=S(t)-Iu,d=h(t),m=t+6,P=t+138,M=15,y=P+dn*M+16,b=y+70,c=e.kicks.map(E=>({...E,x:h(E.d)+E.u})),v={L:e,len:t,numAt:7.4,cx:h,curve:C,yAt:S,deckY:f,endX:d,d0:m,d1:b,row0:P,rowGap:M,boss:y,kicks:c,gaps:p,pieces:R,gapAt:L,pieceAt:x,shape:E=>x(E).s,slope:E=>o[Math.max(0,Math.min(t,Math.round(E)))],nextGap:E=>{for(let T of p)if(T.d>=E)return T;return null},room(E,T){let D=F=>F.edge-.4-T*.75,O=L(E);return O?$a(D(O.s0),Math.min(D(O.s1),O.s1.flat+1.5),oi((E-O.d)/O.len)):D(x(E).s)},y(E,T){if(T<=t){if(L(T))return null;let D=S(T)+un(E-h(T),x(T).s);for(let O of c)T>O.d&&T<O.d+O.len&&Math.abs(E-O.x)<O.hw&&(D+=O.h*((T-O.d)/O.len)**1.5);return D}return T>=m&&T<=b?f:null},normal(E,T,D){let F=v.y(E,T)??0;if(D.x=D.z=0,D.y=1,T>t-.4||L(T))return F;let q=x(T),W=Math.max(q.a+.01,T-.4),X=Math.min(q.b,T+.4),H=(I,U)=>S(U)+un(I-h(U),q.s);D.x=-(H(E+.4,T)-H(E-.4,T))/(2*.4),D.z=(H(E,X)-H(E,W))/(X-W);let Z=Math.hypot(D.x,1,D.z);return D.x/=Z,D.y/=Z,D.z/=Z,F}};v.coins=[];for(let E of p)for(let T=0;T<7;T++){let D=1+T*4,O=E.d+D,F=D/48,q=S(E.d)+2.6+A(E.d)*D-13*F*F;v.coins.push({d:O,x:h(O),y:O<E.end?q:Math.max(q,S(O)+1.6)})}for(let E of e.coins){let T=h(E.d)+E.u;v.coins.push({d:E.d,x:T,y:v.y(T,E.d)+1.6})}return v.pads=e.pads.map(E=>{let T=h(E.d)+E.u;return{...E,x:T,y:v.y(T,E.d)}}),v}var si=[{id:"weight",name:"Weight",base:60,up:1.26,is:e=>12+e*3+" tons"},{id:"speed",name:"Speed",base:60,up:1.26,max:26,is:e=>"+"+Math.round(e*2.5)+"%"},{id:"money",name:"Income",base:80,up:1.26,is:e=>"+"+e*15+"%"},{id:"wide",name:"Width",base:170,up:3,max:5,lv:4,is:e=>e*5+"% wider",say:"Hits more cars at once"},{id:"slam",name:"Slam",base:180,up:3,max:5,lv:7,is:e=>Math.round(Ei(e))+" m blast",say:"Every landing knocks cars flying"},{id:"grip",name:"Grip",base:140,up:3,max:5,lv:10,is:e=>e*15+"% less slip",say:"Beats ice, oil and magnets"}],Ei=e=>e?4+e*1.8:0,Qa=(e,n)=>{let t=si.find(i=>i.id===e);return n>=(t.max??1e9)?1/0:t.lv&&!n?0:Math.round(t.base*t.up**n/5)*5},Si=[{id:"steel",name:"Steel coil",price:0,dot:"#4a5561"},{id:"road",name:"Road roller",price:800,dot:"#ff8a00"},{id:"spike",name:"Spike drum",price:2500,dot:"#8c1d1d"},{id:"gear",name:"Giant gear",price:6e3,dot:"#1f7a8c"},{id:"gold",name:"Gold coil",price:15e3,dot:"#ffc21a"},{id:"lava",name:"Lava roll",price:4e4,dot:"#ff3d00"}];var zn=1/120,Uu=26,ja=e=>Math.min(4.6,1.5*(e/12)**.34),Ji=e=>12+e.weight*3,Nu=e=>34*(1+Math.min(26,e.speed)*.025),ea=e=>1+e.money*.15,ci=(e,n)=>e.u+(e.amp?e.amp*Math.sin(n*e.rate+e.ph):0),Fu=e=>52+Math.min(e,30)*7,Ou=[.45,.7,.75,.8,.84,.87,.89],Ja=e=>Ou[e-1]??.9+Math.max(0,Math.min(.04,(e-9)*.002)),Go=(e,n)=>{let t=Math.max(0,(e-.3)/(Ja(n)-.3));return t>1-1e-9?1:t},li=(e,n,t)=>e+(n-e)*t,Hu=(e,n)=>Math.sqrt(2*n*Math.max(0,e)),Bu=e=>e>=1?dn+1:1+Math.floor(e*dn),Vo=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),pn=(e,n,t)=>Math.max(n,Math.min(t,e)),Ti=class{constructor(n,t){this.track=n,this.L=n.L,this.up=t,this.tons=Ji(t),this.vmax=Nu(t),this.t=0,this.phase="run",this.events=[],this.R=ja(this.tons),this.wide=1.02*(1+(t.wide??0)*.05),this.grip=Math.min(5,t.grip??0)*.15,this.slip=0,this.W=this.R*this.wide,this.x=0,this.d=6,this.v=0,this.vx=0,this.vy=0,this.y=n.y(0,6)+this.R,this.ground=!0,this.spin=0,this.steer=0,this.n={x:0,y:1,z:0},this.combo=0,this.comboT=0,this.best=0,this.crushed=0,this.coins=0,this.row=0,this.E=this.E0=0,this.air=0,this.cars=n.L.cars.map((r,s)=>this.put({...r,x:n.cx(r.d)+r.u,i:s,ramp:!0})),this.total=this.cars.filter(r=>!r.K.goo).length;let i=Tn(n.L.n*91+5);for(let r=0;r<dn;r++){let s=en[Zi[r]],o=Math.max(3.4,s.hw*2+1.5),l=Math.floor((Rn-3)/o);for(let p=-l;p<=l;p++)this.cars.push(this.put({kind:Zi[r],d:n.row0+r*n.rowGap,x:n.endX+p*o,yaw:0,color:Pn[Math.floor(i()*Pn.length)],i:this.cars.length,row:r}))}this.walls=n.L.walls.map((r,s)=>({...r,i:s,x:n.cx(r.d)+r.u,y:n.y(n.cx(r.d)+r.u,r.d),state:0})),this.hazards=n.L.hazards.map((r,s)=>{let o={...r,i:s,state:0,cool:0};return this.place(o,0),o});for(let r of this.walls)r.x=n.cx(r.d)+ci(r,0);this.loot=n.coins.map(r=>({...r})),this.pads=n.pads.map(r=>({...r})),this.got=0}place(n,t){let i=this.track,r=ci(n,t);if(n.x=i.cx(n.d)+r,n.type==="ball")n.y=i.yAt(n.d)+n.L+n.r+.3-Math.sqrt(n.L*n.L-r*r);else if(n.type==="boulder"){let s=i.shape(n.d),o=Math.max(0,Math.abs(r)-s.flat);n.y=i.yAt(n.d)+un(r,s)+n.r/Math.sqrt(1+(o/s.R)**2/Math.max(.1,1-(o/s.R)**2))}else n.y=i.yAt(n.d);return n}knock(n,t){this.tons=Math.max(Ji(this.up)*.8,this.tons*.92),this.combo=0,(!this.track.nextGap(this.d)||this.track.nextGap(this.d).d-this.d>Za+15)&&(this.v*=t),this.vx=n*13}slam(){let n=Ei(this.up.slam??0);if(!n)return;let t=0;for(let i of this.cars)if(!i.state&&i.ramp&&!(i.K.need>this.tons)){let r=i.x-this.x,s=i.d-this.d,o=Math.hypot(Math.max(0,Math.abs(r)-this.W),s);o<n&&s>-4&&(t++,this.fling(i,(Math.sign(r)||1)*(5+7*Math.random()),this.v*.55+6*Math.random(),12+7*(1-o/n),"slam"),i.K.boom&&this.boom(i))}this.emit("slam",{n:t,r:this.W+n})}put(n){let t=en[n.kind];n.K=t,n.state=0,n.n={x:0,y:1,z:0},n.y=this.track.normal(n.x,n.d,n.n);let i=Math.abs(Math.sin(n.yaw)),r=Math.abs(Math.cos(n.yaw));return n.ex=r*t.hw+i*t.hl,n.ed=i*t.hw+r*t.hl,n}hitRate(){let n=0;for(let t of this.cars)t.ramp&&!t.K.goo&&(t.state===1||t.state===2||t.d<this.d)&&n++;return n?this.crushed/n:1}emit(n,t){this.events.push({type:n,...t})}gain(n){this.crushed+=n.ramp&&!n.K.goo?1:0,this.combo++,this.comboT=1.25,this.best=Math.max(this.best,this.combo),this.coins+=(n.gold?25:n.K.pay)*(1+Math.min(this.combo,50)*.02)*ea(this.up),this.tons+=n.K.w*(n.ramp?.6:.1)}fling(n,t,i,r,s){n.state=2,n.fl={x:t,y:r,d:i},this.gain(n),this.emit("fling",{c:n,why:s})}boom(n){this.emit("boom",{x:n.x,y:n.y+1.5,d:n.d,c:n});for(let t of this.cars)if(!t.state&&Math.abs(t.d-n.d)<16){let i=t.x-n.x,r=t.d-n.d,s=Math.hypot(i,r);if(s<16){let o=20*(1.3-s/16);this.fling(t,i/(s+.1)*o,r/(s+.1)*o+this.v*.4,13+12*(1-s/16),"boom"),t.K.boom&&this.boom(t)}}}hit(n){let t=n.K,i=Math.min(this.W+n.ex-Math.abs(n.x-this.x),2*Math.min(n.ex,this.W))/(2*Math.min(n.ex,this.W)),r=Math.sign(n.x-this.x)||1;if(t.need&&this.tons<t.need&&n.ramp){n.state=3,this.tons=Math.max(Ji(this.up)*.8,this.tons*.92),n.fl={x:r*5,y:9,d:this.v*.9},this.v*=.42,this.combo=0,this.emit("bonk",{c:n});return}if(i<.3&&!t.goo){this.fling(n,r*(9+this.v*.12),this.v*.8,9+this.v*.12,"clip"),t.boom&&this.boom(n);return}if(n.state=1,this.gain(n),this.emit("crush",{c:n,over:i,combo:this.combo}),t.boom&&this.boom(n),!n.ramp){for(let s of this.cars)if(!s.state&&s.row===n.row&&Math.abs(s.x-this.x)<this.W+7){let o=Math.sign(s.x-this.x)||1;Math.abs(s.x-this.x)>this.W+s.ex*.4&&this.fling(s,o*(6+8*Math.random()),this.v*.5,7+7*Math.random(),"row")}}}step(n){let t=zn,i=this.track,r=i.len;if(this.t+=t,this.phase==="over")return this.movers(t);this.steer+=(pn(n.x,-1,1)-this.steer)*Math.min(1,14*t),this.R+=(ja(this.tons)-this.R)*Math.min(1,7*t),this.W=this.R*this.wide,this.slip=Math.max(0,this.slip-t);let s=this.d>r,o=i.shape(this.d).flat,l=this.x-i.cx(this.d),p=this.d;if(!s){let M=this.vmax*(.62+1.35*Math.max(-.05,-i.slope(this.d)));this.ground&&(this.v+=(M-this.v)*(M>this.v?.85:.25)*t+(this.v<14?13*t:0)),this.v=Math.min(this.v,66);let y=i.nextGap(this.d);if(y&&this.ground&&y.d-this.d<Za){let c=pn(this.vmax*1.2,46,62);this.v<c&&(this.v=Math.min(c,this.v+42*t)),this.jump!==y.i&&(this.jump=y.i,this.emit("strip",{}))}let b=i.gapAt(this.d);if(b&&this.over!==b.i&&(this.over=b.i,this.emit("leap",{})),this.d>r-ji){this.boost||(this.boost=!0,this.fury=Go(this.hitRate(),i.L.n),this.emit("boost",{f:this.fury}));let c=li(41,pn(this.vmax*1.6,60,76),this.fury);this.v<c&&(this.v+=(c-this.v)*1.5*t+9*t)}}let R=!s&&this.ground&&Math.abs(l)>o?-Math.sign(l)*(un(Math.abs(l)+.3,i.shape(this.d))-un(Math.abs(l)-.3,i.shape(this.d)))/.6*13:0,A=0;if(!s)for(let M of this.hazards){let y=M.d-this.d;M.type==="slick"?this.ground&&Math.abs(y)<M.hl&&Math.abs(M.x-this.x)<M.hw+this.W*.3&&(M.state||(M.state=1,this.emit("slick",{h:M})),this.slip=.55):M.type==="magnet"&&Math.abs(y)<M.reach&&(A+=M.side*14*Vo((1-Math.abs(y)/M.reach)*1.6)*(1-this.grip),M.state||(M.state=1,this.emit("magnet",{h:M})))}this.mag=A;let L=7*(1+this.grip*.7),x=pn(this.slip/.3,0,1)*(1-this.grip);this.vx+=(this.steer*(s?15*pn(this.v/25,0,1):23*(1+this.grip*.35))+R*.55+A-this.vx)*(this.ground?li(L,1.1,x):3.2)*t,this.d+=this.v*t,this.x+=this.vx*t+(p<=r?i.curve(this.d)-i.curve(p):0);let C=s?(M=>(Rn-1-this.W)*(1-M)+1.5*M)(this.near?Vo((this.d-i.boss+150)/75):0):i.room(this.d,this.W),h=i.cx(this.d);Math.abs(this.x-h)>C&&(this.x=h+Math.sign(this.x-h)*C,this.vx=0),this.spin+=this.v*t/this.R;let S=i.y(this.x,this.d);i.normal(this.x,this.d,this.n);let f=!s&&S!=null&&Math.abs(this.x-h)>o-this.W?Math.min(1,(Math.abs(this.x-h)-o+this.W)/3)*this.W*this.W/(2*i.shape(this.d).R):0,d=S==null?-1e9:S+this.R/Math.max(.6,this.n.y)+f,m=this.y;if(this.vy-=Uu*t,this.y+=this.vy*t,this.y<=d){let M=pn((d-m)/t,-60,40),y=M-this.vy;this.y=this.ground||d-this.y<.3?d:this.y+.3,!this.ground&&this.air>.18&&(this.emit("land",{hit:y,big:this.d>r}),this.phase==="run"&&this.slam()),this.vy=Math.min(M,this.boost?18:10),this.ground=!0,this.air=0,this.phase==="fly"&&(this.phase="deck",this.E0=this.E=this.v*.58*(this.tons/Fu(i.L.n))**.6,this.cruise=li(24,Math.max(56,this.v*.9),this.fury),this.goal=Bu(this.fury),this.near=this.goal>dn,this.miss=pn((2.6-(this.E0-26)*.085)*(i.L.n<4?.36:1),.5,2.6),this.stopD=this.near?i.boss-this.miss-this.R:this.spot(this.goal),this.brake=Math.max(li(7,11,this.fury),this.v*this.v/2/Math.max(1,this.stopD-this.d)))}else this.air+=t,this.air>.06&&(this.ground=!1);this.phase==="run"&&this.d>r&&(this.phase="fly",this.fury=Go(this.hitRate(),i.L.n),this.v=pn(this.v,li(36,44,this.fury),li(42,76,this.fury)),this.vy=pn(this.vy,8,13.5),this.ground=!1,this.emit("launch",{})),this.phase==="deck"&&this.deck(t),this.ground&&!this.near&&(this.comboT-=t)<0&&this.combo&&(this.combo=0);let P=this.y-this.R;for(let M of this.cars){if(M.state)continue;let y=M.d-this.d;y>14||y<-12||Math.abs(y)<M.ed+this.R*.8&&Math.abs(M.x-this.x)<this.W+M.ex-.25&&P<M.y+M.K.h*.85+(Math.abs(this.x-h)>o?1.5:0)&&this.hit(M)}for(let M of this.walls)if(!M.state&&this.d+this.R*.8>M.d&&this.d<M.d+3&&Math.abs(M.x-this.x)<M.hw+this.W-.3&&P<M.y+M.h){if(M.steel&&this.tons<M.need){M.state=1,this.knock(Math.sign(this.x-M.x)||1,.6),this.emit("wall",{w:M,ok:!1});continue}M.state=1;let y=this.tons>=M.need;y?this.coins+=8*ea(this.up):(this.v*=.4,this.tons=Math.max(Ji(this.up)*.8,this.tons*.92),this.combo=0),this.emit("wall",{w:M,ok:y})}for(let M of this.hazards)if(M.need&&!M.state&&(M.cool-=t)<=0&&Math.abs(M.d-this.d)<this.R+M.r&&Math.abs(M.x-this.x)<this.W+M.r-.3&&Math.abs(M.y-this.y)<this.R+M.r){let y=this.tons>=M.need;y?(M.state=1,this.coins+=15*ea(this.up),this.tons+=2,this.combo++,this.comboT=1.25):(M.cool=1.5,this.knock(Math.sign(this.x-M.x)||1,.6)),this.emit("smash",{h:M,ok:y})}for(let M of this.loot)!M.got&&Math.abs(M.d-this.d)<this.R+.8&&Math.abs(M.x-this.x)<this.W+1&&Math.abs(M.y-this.y)<this.R+1.8&&(M.got=!0,this.got++,this.coins+=2*ea(this.up),this.emit("coin",{o:M,n:this.got}));for(let M of this.pads)!M.got&&this.ground&&Math.abs(M.d-this.d)<3.5&&Math.abs(M.x-this.x)<this.W+1.8&&(M.got=!0,this.v=Math.min(66,this.v+11),this.emit("pad",{o:M}));this.movers(t)}spot(n){let t=this.track,i=en[Zi[n]];return t.row0+(n-1)*t.rowGap+Math.min(t.numAt,i?t.rowGap-i.hl-ja(this.tons+12)*.8-.4:99)}deck(n){let t=this.track,i=Math.floor(pn((this.d+this.R*.6-t.row0-3.5)/t.rowGap+1,0,dn+2));for(;this.row<i&&this.row<dn;)this.row++,this.emit("row",{r:this.row,mult:jn[this.row-1]});let r=this.left=(this.near?t.boss-this.miss-this.R:this.stopD)-this.d;this.v=Math.min(this.v+(this.cruise-this.v)*(this.cruise>this.v?2:.9)*n,Hu(r,this.brake)),!this.endV&&this.d>=t.row0&&(this.endV=this.v),this.near&&r<16&&!this.tease&&(this.tease=!0,this.emit("tease",{})),r<.01&&(this.v=0,this.near?(this.miss=t.boss-this.R-this.d,this.emit("short",{m:this.miss})):this.emit("stop",{r:this.row,mult:jn[this.row-1]}),this.finish())}finish(){this.phase="over";let n=this.total?this.crushed/this.total:1;this.result={pct:n,stars:n>=.8?3:n>=.55?2:n>=.25?1:0,crushed:this.crushed,total:this.total,mult:this.row?jn[this.row-1]:1,coins:Math.round(this.coins),paid:Math.round(this.coins*(this.row?jn[this.row-1]:1)),tons:Math.round(this.tons),best:this.best,miss:this.near?this.miss:null},this.emit("over",{r:this.result})}movers(n){for(let t of this.hazards)t.amp&&!t.state&&this.place(t,this.t);for(let t of this.walls)t.amp&&(t.x=this.track.cx(t.d)+ci(t,this.t));for(let t of this.cars){if(t.state||!t.move)continue;let i=t.d-this.d;if(i>220||i<-20)continue;let r=this.track;if(t.move==="flee")i<75&&(t.go=Math.min(1,(t.go??0)+n*.8)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.42*n,t.x=r.cx(t.d)+t.u);else if(t.move==="dodge"){i<80&&(t.go=Math.min(1,(t.go??0)+n*.9)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.36*n);let l=i<42?Math.sign(t.x-this.x)||1:0,p=r.shape(t.d).flat+2;t.sw=(t.sw??0)+(l-(t.sw??0))*5*n,t.u=pn(t.u+t.sw*7.5*n,-p,p),t.x=r.cx(t.d)+t.u,t.yaw=-t.sw*.4}else{let l=this.t*t.rate+t.ph;t.x=r.cx(t.d)+Math.sin(l)*t.amp,t.yaw=Math.cos(l)>0?-Math.PI/2:Math.PI/2}this.track.normal(t.x,t.d,t.n),t.y=r.y(t.x,t.d);let s=Math.abs(Math.sin(t.yaw)),o=Math.abs(Math.cos(t.yaw));t.ex=o*t.K.hw+s*t.K.hl,t.ed=s*t.K.hw+o*t.K.hl}}};var ut={},je=Tn(77);function zt(e,n,t,i,r=!0){let s=document.createElement("canvas");s.width=e,s.height=n,t(s.getContext("2d"),e,n);let o=new u.CanvasTexture(s);return r&&(o.colorSpace=a.SRGBColorSpace),o.anisotropy=8,i&&(o.wrapS=o.wrapT=a.RepeatWrapping),o.userData.keep=!0,o}var ta=(e,n="#fff",t=256,i=128,r="#14171c")=>zt(t,i,s=>{s.font=`${i*.78}px Stencil, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",r&&(s.lineWidth=i*.16,s.strokeStyle=r,s.strokeText(e,t/2,i*.54,t-24)),s.fillStyle=n,s.fillText(e,t/2,i*.54,t-24)});function ko(){ut.ramp=zt(1024,1024,(i,r,s)=>{i.fillStyle="#e9e4da",i.fillRect(0,0,r,s);for(let o=0;o<16;o++)i.fillStyle=`rgba(${je()<.5?"120,104,84":"255,255,250"},${.03+je()*.07})`,i.fillRect(o%4*256,(o>>2)*256,256,256);for(let o=0;o<2600;o++)i.fillStyle=`rgba(70,56,40,${je()*.07})`,i.fillRect(je()*r,je()*s,1+je()*3,2+je()*26);for(let o=0;o<22;o++){i.strokeStyle=`rgba(40,34,30,${.08+je()*.16})`,i.lineWidth=2+je()*7;let l=je()*r,p=je()*s,R=(je()-.5)*160;i.beginPath(),i.moveTo(l,p),i.quadraticCurveTo(l+R,p+120,l+R*.6,p+200+je()*300),i.stroke()}i.strokeStyle="rgba(70,54,40,.55)",i.lineWidth=4;for(let o=0;o<=4;o++)i.beginPath(),i.moveTo(o*256,0),i.lineTo(o*256,s),i.moveTo(0,o*256),i.lineTo(r,o*256),i.stroke();i.fillStyle="rgba(50,40,30,.6)";for(let o=0;o<4;o++)for(let l=0;l<4;l++)for(let[p,R]of[[14,14],[242,14],[14,242],[242,242]])i.beginPath(),i.arc(l*256+p,o*256+R,4,0,7),i.fill()},!0);let e=(i,r,s,o,l,p)=>{i.fillStyle=o,i.fillRect(0,0,r,s);for(let R=0;R<700;R++)i.fillStyle=je()<.5?l:p,i.globalAlpha=je()*.16,i.fillRect(je()*r,je()*s,1+je()*4,40+je()*400);i.globalAlpha=1},n=(i,r,s,o,l)=>{i.save(),i.fillStyle=l,i.font=`${s*.2}px Stencil, sans-serif`,i.textAlign="center",i.textBaseline="middle";for(let p of[.25,.75])i.fillText(o,r/2,s*p,r*.76);i.restore()};ut.steel=zt(512,1024,(i,r,s)=>{e(i,r,s,"#7b8791","#20262c","#dfe8ee");for(let o=0;o<5;o++)i.fillStyle=`rgba(${o%2?"20,26,32":"225,235,242"},.22)`,i.fillRect(0,s*(.08+o*.2),r,26+je()*40);i.fillStyle="#171b20",i.fillRect(0,s*.5-5,r,10),n(i,r,s,"HEAVY","rgba(255,255,255,.8)")}),ut.road=zt(512,1024,(i,r,s)=>{e(i,r,s,"#ff8a00","#8a3b00","#ffd08a"),i.fillStyle="#1a1c20";for(let o=-s;o<s*2;o+=170)i.beginPath(),i.moveTo(0,o),i.lineTo(r/2,o+90),i.lineTo(r,o),i.lineTo(r,o+70),i.lineTo(r/2,o+160),i.lineTo(0,o+70),i.fill()}),ut.spike=zt(256,512,(i,r,s)=>e(i,r,s,"#a32222","#260606","#ff8d7a")),ut.gear=zt(256,512,(i,r,s)=>{e(i,r,s,"#24a0b4","#062a33","#b9f4ff")}),ut.gold=zt(512,1024,(i,r,s)=>{e(i,r,s,"#ffc12e","#a35b00","#fff3c0"),i.fillStyle="rgba(120,60,0,.7)",i.fillRect(0,s/2-5,r,10),n(i,r,s,"SOLID GOLD","rgba(122,62,0,.75)")});let t=(i,r,s,o,l)=>{i.fillStyle=o,i.fillRect(0,0,r,s),i.strokeStyle=l,i.lineCap="round";let p=Tn(9);for(let R=0;R<46;R++){let A=p()*r,L=p()*s,x=p()*6;i.lineWidth=3+p()*9,i.beginPath(),i.moveTo(A,L);for(let C=0;C<7;C++)x+=(p()-.5)*1.9,A+=Math.cos(x)*34,L+=Math.sin(x)*34,i.lineTo(A,L);i.stroke()}};ut.lava=zt(512,1024,(i,r,s)=>t(i,r,s,"#221a19","#ff6a1f")),ut.lavaE=zt(512,1024,(i,r,s)=>t(i,r,s,"#000","#ff5a10")),ut.face=zt(512,512,(i,r)=>{let s=r/2;i.fillStyle="#b9b4a9",i.fillRect(0,0,r,r);for(let o=60;o<s;o+=3)i.strokeStyle=`rgba(${je()<.6?"60,58,54":"245,242,232"},${.2+je()*.45})`,i.lineWidth=1+je()*2,i.beginPath(),i.arc(s+(je()-.5)*3,s+(je()-.5)*3,o,0,7),i.stroke();i.strokeStyle="#23282e",i.lineWidth=9;for(let o=0;o<4;o++){let l=o*Math.PI/2+.5;i.beginPath(),i.moveTo(s+Math.cos(l)*70,s+Math.sin(l)*70),i.lineTo(s+Math.cos(l)*s,s+Math.sin(l)*s),i.stroke()}}),ut.pad=zt(128,192,(i,r,s)=>{i.fillStyle="#0a7cff",i.fillRect(0,0,r,s),i.strokeStyle="#fff",i.lineWidth=18,i.lineJoin="round";for(let o=34;o<s;o+=62)i.beginPath(),i.moveTo(24,o+24),i.lineTo(r/2,o-18),i.lineTo(r-24,o+24),i.stroke()}),ut.brick=zt(512,256,(i,r,s)=>{i.fillStyle="#d9c9b8",i.fillRect(0,0,r,s);for(let o=0;o<8;o++)for(let l=-1;l<8;l++){let p=150+je()*50;i.fillStyle=`rgb(${p+20},${p*.42},${p*.32})`,i.fillRect(l*64+o%2*32+3,o*32+3,58,26)}}),ut.steelgate=zt(512,256,(i,r,s)=>{i.fillStyle="#ffc21a",i.fillRect(0,0,r,s),i.fillStyle="#1a1c20";for(let o=-s;o<r+s;o+=128)i.beginPath(),i.moveTo(o,s),i.lineTo(o+64,s),i.lineTo(o+64+s,0),i.lineTo(o+s,0),i.fill();i.fillStyle="#5b6470",i.fillRect(0,0,r,26),i.fillRect(0,s-26,r,26),i.fillRect(0,0,22,s),i.fillRect(r-22,0,22,s),i.fillStyle="#c9d1da";for(let o=11;o<=r;o+=70)for(let l of[13,s-13])i.beginPath(),i.arc(o,l,6,0,7),i.fill()}),ut.lot=zt(512,512,(i,r,s)=>{i.fillStyle="#5a6068",i.fillRect(0,0,r,s);for(let o=0;o<4e3;o++)i.fillStyle=`rgba(${je()<.5?"20,24,30":"190,196,204"},${je()*.14})`,i.fillRect(je()*r,je()*s,2,2)},!0),ut.win=zt(128,256,(i,r,s)=>{i.fillStyle="#10131f",i.fillRect(0,0,r,s);for(let o=6;o<s;o+=16)for(let l=6;l<r;l+=15)je()<.55&&(i.fillStyle=["#ffd98a","#fff3cf","#8fd4ff","#ff9ec7"][Math.floor(je()*4)],i.globalAlpha=.35+je()*.65,i.fillRect(l,o,9,9),i.globalAlpha=1)},!0)}var Gu=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0}],Ft=(e,n)=>new u.MeshLambertMaterial({color:e,...n}),vt=e=>Yt(e.map(n=>n.index?n.toNonIndexed():n)),na=new a.ShaderMaterial({side:a.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new a.Color},low:{value:new a.Color},sun:{value:new a.Color},dir:{value:new a.Vector3},gnd:{value:new a.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Vu(e,n,t,i){let r=(m,P,M)=>{let y=[],b=[],c=[],v=m[0].length;m.forEach((T,D)=>T.forEach((O,F)=>{if(y.push(...O),b.push(...P?P(F,D):[0,0]),D&&F){let q=(D-1)*v+F-1,W=q+1,X=q+v,H=X+1;M?c.push(q,X,W,W,X,H):c.push(q,W,X,W,H,X)}}));let E=new a.BufferGeometry;return E.setAttribute("position",new a.Float32BufferAttribute(y,3)),E.setAttribute("uv",new a.Float32BufferAttribute(b,2)),E.setIndex(c),E.computeVertexNormals(),E},s=(m,P,M=0)=>[e.cx(P)+m,e.yAt(P)+M,-P],p=new u.MeshLambertMaterial({map:ut.ramp,color:t.ramp}),R=Ft(3881532,{side:a.DoubleSide}),A=Ft(2895411),L=Ft(2303274,{side:a.DoubleSide}),x=[],C=[];for(let m of e.pieces){let P=m.s.edge,M=un(P,m.s),y=O=>un(O,m.s),b=[],c=[];for(let O=9;O>0;O--)b.push(-m.s.flat-m.s.wall*O/9);for(let O=-3;O<=3;O++)b.push(m.s.flat*O/3);for(let O=1;O<=9;O++)b.push(m.s.flat+m.s.wall*O/9);let v=[0];for(let O=1;O<b.length;O++)v.push(v[O-1]+Math.hypot(b[O]-b[O-1],y(b[O])-y(b[O-1])));let E=m.a+(m.a>0?.001:0);for(let O=E;O<m.b-1;O+=3)c.push(O);c.push(m.b);for(let O=0;O<c.length-1;O+=40){let F=c.slice(O,O+40+1);if(F.length<2)break;let q=new a.Mesh(vt([r(F.map(X=>b.map(H=>s(H,X,y(H)))),(X,H)=>[v[X]/16,F[H]/16]),...[-1,1].map(X=>r(F.map(H=>[s(X*P,H,M),s(X*(P+1.6),H,M)]),(H,Z)=>[H*.1,F[Z]/16],X<0))]),p);q.receiveShadow=!0,n.add(q),n.add(new a.Mesh(vt([...[-1,1].map(X=>r(F.map(H=>[s(X*(P+1.6),H,M),s(X*(P+1.6),H,-2.4)]),null,X<0)),r(F.map(X=>[s(-P-1.6,X,-2.4),s(P+1.6,X,-2.4)]),null,!0)]),R));let W=[];for(let X of[-1,1]){for(let H=O?1:0;H<F.length;H++)if((O+H)%2===0||F[H]===m.b){let Z=s(X*(P+1),F[H],M+.85);W.push(new a.BoxGeometry(.24,1.8,.24).translate(...Z))}for(let H=1;H<F.length;H++)for(let Z of[.8,1.6]){let I=s(X*(P+1),F[H-1],M+Z),U=s(X*(P+1),F[H],M+Z),V=U[0]-I[0],ne=U[1]-I[1],se=U[2]-I[2],z=Math.hypot(V,ne,se);W.push(new a.BoxGeometry(.14,.26,z).rotateX(Math.asin(-ne/-z)*1).rotateY(Math.atan2(-V,-se)).translate((I[0]+U[0])/2,(I[1]+U[1])/2,(I[2]+U[2])/2))}}n.add(new a.Mesh(vt(W),A))}let T=[-P-1.6,...b,P+1.6],D=O=>y(Math.max(-P,Math.min(P,O)));for(let O of[...m.a>0?[E]:[],m.b])x.push(r([T.map(F=>s(F,O,D(F)+.04)),T.map(F=>s(F,O,-2.4))]));m.a>0&&x.push(r([E,E+.7].map(O=>T.map(F=>s(F,O,D(F)+.05))))),C.push(r([m.b-1.6,m.b].map(O=>b.map(F=>s(F,O,y(F)+.06)))))}n.add(new a.Mesh(vt(x),L),new a.Mesh(vt(C),Ft(16730911)));let h=[];for(let m of e.gaps)for(let P=m.d-40;P<m.d-6;P+=11)for(let M of[-1,1])h.push(r([[s(0,P+4.4,.07),s(M*5.2,P,.07)],[s(0,P+1.4,.07),s(M*5.2,P-3,.07)]]));h.length&&n.add(new a.Mesh(vt(h),new u.MeshBasicMaterial({color:687359,side:a.DoubleSide})));let S=e.pads.map(m=>r([-3,-1,1,3].map(P=>[-1,-.33,.33,1].map(M=>[m.x+M*2.2,e.y(m.x+M*2.2,m.d+P)+.09,-m.d-P])),(P,M)=>[P/3,M/3]));S.length&&n.add(new a.Mesh(vt(S),new u.MeshBasicMaterial({map:ut.pad,side:a.DoubleSide})));let f=i.coins=new u.InstancedMesh(new u.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Ft(16762394,{emissive:9067008}),Math.max(1,e.coins.length));f.frustumCulled=!1,n.add(f);let d=[];for(let m=e.len-ji;m<e.len-12;m+=13)for(let P of[-1,1])d.push(r([[s(0,m+5,.07),s(P*6.5,m,.07)],[s(0,m+1.8,.07),s(P*6.5,m-3.2,.07)]]));n.add(new a.Mesh(vt(d),new u.MeshBasicMaterial({color:16730911,side:a.DoubleSide})));for(let m of e.kicks){let M=[];for(let v=0;v<=8;v++){let E=m.d+m.len*v/8*.999;M.push([-1,-.5,0,.5,1].map(T=>[m.x+T*m.hw,e.y(m.x+T*m.hw*.98,E+.001)+.03,-E]))}let y=v=>[v[0],e.yAt(-v[2])-.4,v[2]],b=new a.Mesh(vt([r(M),r([M[8],M[8].map(y)]),...[0,4].map(v=>r(M.map(E=>[E[v],y(E[v])]),null,v===0))]),Ft(16730911,{side:a.DoubleSide}));b.receiveShadow=!0,b.castShadow=!0,n.add(b);let c=[];for(let v=0;v<3;v++){let E=m.d+2.6+v*2.6,T=D=>e.y(m.x,E+D)+.1;for(let D of[-1,1])c.push(r([[[m.x,T(1.5),-E-1.5],[m.x+D*2.2,T(0),-E]],[[m.x,T(.7),-E-.7],[m.x+D*2.2,T(-.8),-E+.8]]]))}n.add(new a.Mesh(vt(c),new u.MeshBasicMaterial({color:16777215,side:a.DoubleSide})))}}function ku(e,n,t,i){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],s=[];for(let v=-160;v<=e.d1+950;v+=32)s.push(v);let o=i()*9,l=(v,E)=>{let T=Math.max(0,Math.abs(v)-45),D=Math.sin(v*.021+E*.013+o)*.5+Math.sin(v*.047-E*.029+o*2)*.3+Math.sin(E*.071+v*.09)*.2,O=Math.max(0,E-e.d1-90);return Math.min(T,200)*.17*(1+D)+(T>260?(t.night?20:150)*Math.min(1,(T-260)/60)*(.8+D*.5):0)+D*9+Math.min(1,O/700)*150*(.8+D*.6)},p=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,R=(v,E)=>p(E)+l(v,E),A=[],L=[],x=new a.Color(t.ground),C=new a.Color(t.rock),h=new a.Color,S=(v,E)=>[v+e.cx(E),R(v,E),-E],f=(v,E,T)=>{A.push(...v,...E,...T);let D=E[0]-v[0],O=E[1]-v[1],F=E[2]-v[2],q=T[0]-v[0],W=T[1]-v[1],X=T[2]-v[2],H=O*X-F*W,Z=F*q-D*X,I=D*W-O*q,U=Math.abs(Z)/Math.hypot(H,Z,I);h.copy(C).lerp(x,Math.max(0,Math.min(1,(U-.62)*5))).offsetHSL(0,0,(i()-.5)*.035);for(let V=0;V<3;V++)L.push(h.r,h.g,h.b)};for(let v=0;v<s.length-1;v++)for(let E=0;E<r.length-1;E++){let T=S(r[E],s[v]),D=S(r[E+1],s[v]),O=S(r[E],s[v+1]),F=S(r[E+1],s[v+1]);f(T,D,O),f(D,F,O)}let d=new a.BufferGeometry;d.setAttribute("position",new a.Float32BufferAttribute(A,3)),d.setAttribute("color",new a.Float32BufferAttribute(L,3)),d.computeVertexNormals(),n.add(new a.Mesh(d,new u.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let m=new u.Object3D,P=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,M=v=>{let E=-120+i()*(e.d1+800);return[(i()<.5?-1:1)*(v+i()**1.6*330),E]};if(t.kind==="tower"){let v=new a.BoxGeometry(1,1,1).translate(0,.5,0),E=new u.InstancedMesh(v,new u.MeshBasicMaterial({map:ut.win}),P);for(let T=0;T<P;T++){let[D,O]=M(48);m.position.set(D+e.cx(O),R(D,O)-6,-O),m.scale.set(14+i()*16,26+i()*i()*170,14+i()*16),m.rotation.set(0,0,0),m.updateMatrix(),E.setMatrixAt(T,m.matrix),E.setColorAt(T,h.setHSL(.55+i()*.3,.35,.55+i()*.25))}E.frustumCulled=!1,n.add(E);return}let y=(v,E)=>{let T=v.index?v.toNonIndexed():v,D=T.attributes.position.count,O=new Float32Array(D*3);h.set(E);for(let F=0;F<D;F++)h.toArray(O,F*3);return T.setAttribute("color",new a.BufferAttribute(O,3)),T},b=t.kind==="pine"?Yt([y(new u.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,E,T])=>[y(new u.ConeGeometry(v,E,7).translate(0,T,0),t.tree),...t.snow?[y(new u.ConeGeometry(v*.72,E*.66,7).translate(0,T+E*.2,0),16777215)]:[]])]):Yt([y(new u.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),y(new u.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),y(new u.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),y(new u.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),y(new u.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),c=new u.InstancedMesh(b,new u.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),P);for(let v=0;v<P;v++){let[E,T]=M(30),D=(t.kind==="pine"?1.1:.9)+i()*1.3;m.position.set(E+e.cx(T),R(E,T)-1,-T),m.rotation.set(0,i()*6,0),m.scale.set(D,D*(.85+i()*.5),D),m.updateMatrix(),c.setMatrixAt(v,m.matrix),c.setColorAt(v,h.setHSL(0,0,.72+i()*.28))}c.frustumCulled=!1,n.add(c)}function zu(e,n,t,i,r){let s=new a.Vector3;for(let o of e.L.hazards){let l=e.cx(o.d),p=e.yAt(o.d),R=new u.Group;if(R.userData.h=o,o.type==="slick"){let L=[],x=[],C=f=>{for(let d=0;d<34;d++){let m=d/34*Math.PI*2,P=f*(1+.1*Math.sin(m*3+o.d)+.07*Math.sin(m*7)),M=o.u+Math.cos(m)*o.hw*P,y=o.d+Math.sin(m)*o.hl*P;L.push(e.cx(y)+M,e.y(e.cx(y)+M,y)+.07,-y)}},h=[.02,.35,.65,.85,1];h.forEach(C);for(let f=0;f<h.length-1;f++)for(let d=0;d<34;d++){let m=f*34+d,P=f*34+(d+1)%34;x.push(m,P,m+34,P,P+34,m+34)}let S=new a.BufferGeometry;S.setAttribute("position",new a.Float32BufferAttribute(L,3)),S.setIndex(x),S.computeVertexNormals(),R.add(new a.Mesh(S,new u.MeshStandardMaterial({color:t.snow?10478847:723986,roughness:.04,metalness:t.snow?.1:.35,transparent:!0,opacity:t.snow?.82:.93,side:a.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(o.type==="boulder"){let A=new u.IcosahedronGeometry(1,t.snow?3:1),L=A.attributes.position;for(let C=0;C<L.count;C++){s.fromBufferAttribute(L,C);let h=t.snow?1:1+.13*Math.sin(s.x*5.1+s.y*7.3)+.09*Math.sin(s.z*8.7+s.x*3);L.setXYZ(C,s.x*h,s.y*h,s.z*h)}A.computeVertexNormals();let x=new a.Mesh(A,new u.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new a.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));x.scale.setScalar(o.r),x.castShadow=!0,t.snow&&x.add(new a.Mesh(vt([0,1,2,3,4,5,6].map(C=>new u.IcosahedronGeometry(.17,0).translate(...s.setFromSphericalCoords(.95,C*.8+.3,C*2.4).toArray()))),Ft(8360870))),R.add(x),r.moving=!0}else if(o.type==="ball"){let A=e.shape(o.d),L=A.edge+2.4,x=o.L+o.r+.3,C=un(A.edge,A),h=new a.Mesh(vt([...[-1,1].flatMap(P=>[new a.BoxGeometry(.9,x-C+3,.9).translate(P*L,(x+C)/2-1.5,0),new a.BoxGeometry(.4,6.4,.4).rotateZ(P*.8).translate(P*(L-2.2),x-2.2,0)]),new a.BoxGeometry(L*2+1,1,1.1).translate(0,x,0),new a.BoxGeometry(1.8,.9,1.7).translate(0,x-.7,0)]),Ft(16757274));h.position.set(l,p,-o.d),n.add(h);let S=R.userData.swing=new u.Group,f=o.L;S.position.set(l,p+x,-o.d);let d=new a.Mesh(vt([new u.SphereGeometry(o.r,22,16),new u.CylinderGeometry(.5,.7,.8,10).translate(0,o.r+.1,0)]).translate(0,-f,0),new u.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),m=new a.Mesh(new u.CylinderGeometry(o.r*1.012,o.r*1.012,.6,24,1,!0).translate(0,-f,0),Ft(16726815));d.castShadow=!0,S.add(d,m,new a.Mesh(vt(Array.from({length:14},(P,M)=>new a.BoxGeometry(M%2?.34:.14,(f-o.r)/14+.05,M%2?.14:.34).translate(0,-(M+.5)*(f-o.r)/14,0))),Ft(2303533))),R.add(S)}else if(o.type==="magnet"){let A=e.shape(o.d),L=o.side*(A.flat+4.5),x=un(A.flat+4.5,A)+11,C=o.side*(A.edge+2.2),h=new u.Group,S=new u.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),f=[-1,1].map(M=>new u.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,M*2.6,0)),d=[-1,1].map(M=>new u.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,M*2.6,0));h.add(new a.Mesh(vt([S,...f]),Ft(15736622)),new a.Mesh(vt(d),new u.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),h.children[0].castShadow=!0,h.position.set(l+L,p+x,-o.d),o.side<0&&(h.rotation.y=Math.PI),h.rotation.order="YZX",h.scale.setScalar(1.7),R.userData.magnet=h,n.add(new a.Mesh(vt([new a.BoxGeometry(1,x+6,1).translate(l+C,p+x/2,-o.d),new a.BoxGeometry(Math.abs(C-L),1,1).translate(l+(C+L)/2,p+x,-o.d)]),Ft(16757274)));let m=[];for(let M of[-17,-8.5,0,8.5])for(let y of[-4.5,0,4.5]){let b=(c,v)=>{let E=o.d+M+v;return[e.cx(E)+y+c*o.side,e.y(e.cx(E)+y+c*o.side,E)+.08,-E]};for(let c of[-1,1])for(let v of[[b(1.5,0),b(0,c*2),b(-1.1,c*2)],[b(1.5,0),b(-1.1,c*2),b(.4,0)]])m.push(...v.flat())}let P=new a.BufferGeometry;P.setAttribute("position",new a.Float32BufferAttribute(m,3)),P.computeVertexNormals(),n.add(new a.Mesh(P,new u.MeshBasicMaterial({color:16723790,side:a.DoubleSide}))),R.add(h)}n.add(R),r.hazards.push(R)}}function zo(e){let n=new u.Group,t=Gu[e.L.world],i=Tn(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[]};Vu(e,n,t,r),zu(e,n,t,i,r),ku(e,n,t,i);let s=[];for(let h=24;h<e.len;h+=48){if(e.gapAt(h))continue;let S=e.shape(h).edge;for(let f of[-1,1])s.push(new a.BoxGeometry(1.5,90,1.5).translate(e.cx(h)+f*(S-1),e.yAt(h)-46.5,-h));s.push(new a.BoxGeometry(S*2,1.6,1.4).translate(e.cx(h),e.yAt(h)-14,-h))}for(let h=e.d0+14;h<e.d1;h+=48)for(let S of[-1,1])s.push(new a.BoxGeometry(3,90,3).translate(e.endX+S*(Rn-4),e.deckY-47,-h));n.add(new a.Mesh(vt(s),Ft(t.night?4870008:8091504)));let o=e.d1-e.d0,l=e.endX,p=e.deckY,R=new a.Mesh(new a.PlaneGeometry(Rn*2+4,o).rotateX(-Math.PI/2).translate(l,p,-(e.d0+o/2)),Ft(16777215,{map:ut.lot}));{let h=R.geometry.attributes.uv;for(let S=0;S<4;S++)h.setXY(S,h.getX(S)*6,h.getY(S)*o/9)}R.receiveShadow=!0,n.add(R);let A=[];for(let h of[-1,1])A.push(new a.BoxGeometry(1.4,3,o).translate(l+h*(Rn+1.3),p+.4,-(e.d0+o/2)));A.push(new a.BoxGeometry(Rn*2+4,2.4,.6).translate(l,p-1.3,-e.d0)),n.add(new a.Mesh(vt(A),Ft(16730911)));let L=[new a.PlaneGeometry(Rn*2,.3).rotateX(-Math.PI/2).translate(l,p+.03,4.6-e.row0)],x=vt([0,-1,1,-2,2].map(h=>new a.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(h*9,0,0)));for(let h=0;h<dn;h++){let S=-(e.row0+h*e.rowGap+e.numAt+3);L.push(new a.PlaneGeometry(Rn*2,.3).rotateX(-Math.PI/2).translate(l,p+.03,S));let f=new a.Mesh(x,new u.MeshBasicMaterial({map:ta("x"+jn[h],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.set(l,p+.05,S+3),f.material.map.userData.keep=!1,r.nums.push(f.material),n.add(f)}n.add(new a.Mesh(vt(L),new u.MeshBasicMaterial({color:16777215})));let C=r.boss=new u.Group;{let h=new u.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),S=new a.Mesh(vt([new u.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new u.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),h),f=new a.Mesh(vt([3,7.5,12].map(P=>new u.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,P,0))),Ft(16730911));S.castShadow=!0;let d=new a.Mesh(new u.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new u.MeshBasicMaterial({map:ta("x5","#14171c",256,128,null),transparent:!0}));d.material.map.userData.keep=!1,d.position.y=9.8;let m=d.clone();m.rotation.y=1.12,C.add(S,f,d,m),C.position.set(l,p,-(e.boss+7)),n.add(C)}for(let h of e.L.walls){let S=e.cx(h.d)+h.u,f=new a.Mesh(new a.BoxGeometry(h.hw*2,h.h+2,1.3).translate(0,h.h/2-1,0),Ft(16777215,{map:h.steel?ut.steelgate:ut.brick}));h.amp&&n.add(new a.Mesh(vt([-.9,.9].map(m=>new a.BoxGeometry(26,.16,.22,1).translate(e.cx(h.d),e.yAt(h.d)+.08,m-h.d))),Ft(2895411))),f.castShadow=f.receiveShadow=!0,f.position.set(S,e.y(S,h.d),-h.d),n.add(f),r.walls.push(f)}return r.sign=(h,S,f,d,m=2.6)=>{let P=ta(h+"T","#ffffff");P.userData.keep=!1;let M=new u.Sprite(new u.SpriteMaterial({map:P,depthTest:!1,transparent:!0,fog:!1}));return M.scale.set(m*2,m,1),M.position.set(S,f,-d),M.renderOrder=8,M.userData.need=h,n.add(M),r.signs.push(M),M},r}function ia(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var Mt=1382429,An=1780280,tr=12831441,bn=2830392,bi=16774351,aa=13832731,st=-1,Ri=(e,n,t)=>e+(n-e)*t;function Wu(e,{g:n=.28,taper:t=.84,pillars:i=1.15,glassTo:r=99,step:s=.3,bed:o}={}){let l=[];for(let h=0;h<e.length-1;h++){let S=Math.max(1,Math.round((e[h+1][0]-e[h][0])/s));for(let f=0;f<S;f++)l.push(e[h].map((d,m)=>Ri(d,e[h+1][m],f/S)))}l.push(e.at(-1));let p=([h,S,f,d,m])=>{let P=f>S+.02,M=m*t,y=[[0,n],[d*.8,n],[d,n+.12],[d*1.015,Ri(n,S,.55)],[d*.985,S-.07],[d*.93,S]];return P?y.push([Ri(d*.93,m,.9),S+.015],[Ri(m,M,.5),Ri(S,f,.5)],[M,f-.07],[M*.9,f],[0,f+.02]):y.push([d*.8,S+.015],[d*.6,S+.025],[d*.4,S+.03],[d*.2,S+.035],[0,S+.04]),y.map(([b,c])=>[b,c,h]).concat(y.slice(1,-1).reverse().map(([b,c])=>[-b,c,h]))},R=l.map(p),A=R[0].length,L=[],x=[],C=(h,S,f,d)=>{L.push(...h,...S,...f),x.push(d,d,d)};for(let h=0;h<R.length-1;h++){let[S,f,d]=l[h],[m,P,M]=l[h+1],y=d>f+.3&&M>P+.3,b=Math.abs(M-d)/(m-S)>.32,c=(S+m)/2,v=Math.abs((c/i%1+1)%1-.5)<.13;for(let E=0;E<A;E++){let T=R[h][E],D=R[h][(E+1)%A],O=R[h+1][E],F=R[h+1][(E+1)%A],q=E<A/2?E:A-1-E,W=st;q===0||q===1?W=Mt:q>=6&&b&&(d>f+.02||M>P+.02)?W=(q>=8||y,An):(q===6||q===7)&&y&&!v&&c<r?W=An:o&&q>=6&&c>o&&!y&&(W=Mt),C(T,D,O,W),C(D,F,O,W)}}for(let[h,S]of[[0,0],[R.length-1,1]]){let f=R[h],d=[0,(f[0][1]+f[10][1])/2,f[0][2]];for(let m=0;m<A;m++){let P=f[m],M=f[(m+1)%A];S?C(d,P,M,st):C(d,M,P,st)}}return{pos:L,col:x}}var Wo=()=>({geos:[],cols:[]}),xt=(e,n,t)=>{let i=n.index?n.toNonIndexed():n;e.geos.push(i),e.cols.push(new Array(i.attributes.position.count).fill(t))},Re=(e,n,t,i,r,s,o,l,p=1,R=1,A=1)=>xt(e,new a.BoxGeometry(t,i,r,p,R,A).translate(s,o,l),n),hn=(e,n,t)=>{let{pos:i,col:r}=Wu(n,t),s=i.length/9,o=new a.BufferGeometry;o.setAttribute("position",new a.Float32BufferAttribute(i,3)),o.setAttribute("uv",new a.Float32BufferAttribute(new Float32Array(s*6),2)),e.geos.push(So(o,.6)),e.cols.push(r)};function Wn(e,{w:n,hl:t,nose:i,tail:r,belt:s,doors:o=[],sill:l=.42}){for(let p of[-1,1]){Re(e,bi,n*.46,.13,.08,p*n*.66,i-.13,-t+.01),Re(e,aa,n*.44,.14,.08,p*n*.68,r-.16,t-.01);for(let R of o)Re(e,Mt,.02,s-l,.03,p*(n*1.012),(s+l)/2,R);Re(e,st,.2,.14,.12,p*(n+.1),s+.08,(o[0]??-.6)+.08);for(let R of o.slice(1))Re(e,bn,.03,.04,.2,p*n*1.02,s-.15,R-.2)}Re(e,bn,n*1,.16,.1,0,i-.32,-t-.01,4);for(let p of[-t,t])Re(e,Mt,n*1.9,.16,.14,0,.38,p,6);Re(e,15921902,.5,.12,.03,0,.42,t+.08),Re(e,15921902,.5,.12,.03,0,.42,-t-.08)}function Kt(e,n,t,i,r,s=.24){for(let o of r)for(let l of[-1,1])n.at.push([l*t,i,o]),n.r=i,xt(e,new u.CylinderGeometry(i+.08,i+.08,.06,14).rotateZ(Math.PI/2).translate(l*(t-.005),i+.03,o),Mt),xt(n,new u.CylinderGeometry(i,i,s,14).rotateZ(Math.PI/2).translate(l*(t-s/2+.05),i,o),Mt),xt(n,new u.CylinderGeometry(i*.62,i*.62,.03,7).rotateZ(Math.PI/2).translate(l*(t+.06),i,o),tr)}var Xu={hatch(e,n){hn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Wn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),Kt(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){hn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Wn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),Kt(e,n,.98,.35,[-1.45,1.4])},sport(e,n){hn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Wn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Re(e,Mt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Re(e,Mt,.06,.26,.2,t*.62,.97,2.05);Kt(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){hn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Wn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Re(e,bn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);Kt(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){hn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Wn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Re(e,st,.1,.2,2,t*.97,1.22,1.62,1,1,7);Re(e,st,2,.2,.1,0,1.22,2.6,6),Kt(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){hn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Wn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Re(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);Kt(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){hn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Wn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),Kt(e,n,1,.36,[-3.1,3.05])},bus(e,n){hn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Re(e,An,2.3,1.25,.05,0,2,-5.22,5,3),Re(e,An,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Re(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Re(e,bi,.4,.2,.06,t*.9,.85,-5.22),Re(e,aa,.3,.3,.06,t*1,1,5.22),Re(e,Mt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Re(e,Mt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Re(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);Kt(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){hn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Re(e,Mt,1,.24,7,0,.72,.8,3,1,18);let t=(i,r,s,o)=>xt(e,new u.CylinderGeometry(i,i,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,s),o);t(1.08,6.4,1.05,14278371);for(let i of[-1.4,1.05,3.5])t(1.1,.34,i,14753053);for(let i of[-1,1])Re(e,16756736,.03,.62,.62,i*1.1,1.85,0),Re(e,bi,.36,.16,.06,i*.8,.95,-4.43),Re(e,aa,.3,.16,.06,i*.8,.8,4.3);Kt(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){hn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Re(e,Mt,1.6,.4,7.4,0,1.1,.1,4,1,18),Re(e,st,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Re(e,st,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let i of[-1,1])Re(e,bn,.08,1.5,.14,i*1.58,2.3,-.8+t*1.12,1,4);Re(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Re(e,bi,.4,.2,.06,t*1,1.3,-4.02),Re(e,aa,.3,.2,.06,t*1.1,1.4,4.08);Kt(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){hn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Wn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])Re(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),Re(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);Re(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),Kt(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let i of[-1,1]){Re(e,Mt,.8,1,6.4,i*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)Re(e,bn,.1,.5,.6,i*1.7,.55,-2.1+r*.95)}Re(e,bn,2,.4,3,0,1.15,.4,4,1,6),Re(e,st,3,1.4,3.4,0,2,1.4,7,3,8),Re(e,Mt,2.6,.3,1.2,0,2.8,2.3,5,1,3),Re(e,An,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),Re(e,st,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(i,r,s,o,l,p,R)=>{let A=Math.hypot(p-o,R-l);xt(e,new a.BoxGeometry(r,s,A,2,2,Math.ceil(A/.45)).rotateX(Math.atan2(p-o,-(R-l))).translate(.6,(o+p)/2,(l+R)/2),i)};t(st,.55,.6,2.2,-.2,3.7,-2.5),t(st,.45,.5,3.75,-2.4,1.3,-4),t(tr,.2,.2,2.9,-.2,3.2,-2),Re(e,bn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let i=0;i<4;i++)Re(e,tr,.2,.3,.3,.6-.66+i*.44,.3,-4.45)},wagon(e,n){Re(e,Mt,2.2,.35,9,0,.95,0,4,1,20),Re(e,st,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let i of[-1,1])Re(e,bn,.08,1.8,.14,i*1.53,2.05,-3.9+t*1.11,1,4);Re(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),Kt(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){Re(e,Mt,2.4,.45,10.6,0,.95,0,4,1,24),Re(e,st,2.5,1.9,6.6,0,2.1,1.9,6,4,16),Re(e,st,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),Re(e,Mt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),Re(e,An,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){Re(e,An,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),Re(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let i=0;i<5;i++)Re(e,bn,.05,.8,.8,t*1.26,2.4,-.4+i*1.15)}Re(e,st,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),Re(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),Re(e,bi,.7,.4,.08,0,2.2,-5.18,2),Re(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])xt(e,new u.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),Mt);Kt(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(i,r,s,o,l,p)=>xt(e,new u.CylinderGeometry(r,i,s,16,Math.max(2,Math.round(s/.45))).rotateX(-Math.PI/2).translate(0,o,l),p);t(1.15,1.15,6.4,1.9,0,st),t(1.15,.45,1.6,1.86,-4,st),t(.45,.12,.5,1.84,-5.05,Mt),t(.45,1.15,2.9,2.05,4.6,st),Re(e,An,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let i of[-1,1]){xt(e,new a.BoxGeometry(4.4,.18,1.9,12,1,5).translate(i*3,0,0).rotateY(-i*.32).translate(0,1.45,.3),14673388),Re(e,16726832,.12,.7,1,i*5.05,1.75,2,1,2,2),xt(e,new a.BoxGeometry(2,.14,1.1,6,1,3).translate(i*1.1,2.5,5.2),14673388),xt(e,new u.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(i*2.4,.95,.2),16726832),xt(e,new u.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(i*2.4,.95,-.78),Mt);for(let r=0;r<9;r++)Re(e,An,.05,.28,.3,i*1.14,2.1,-2.6+r*.66);Re(e,16726832,.04,.16,6.2,i*1.15,1.72,0,1,1,14)}xt(e,new a.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[i,r]of[[0,-3],[-1.3,1],[1.3,1]])Re(e,Mt,.14,.7,.14,i,.7,r),n.at.push([i,.32,r]),n.r=.32,xt(n,new u.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(i,.32,r),Mt)},barrel(e){let n=(t,i,r,s,o=1)=>xt(e,new u.CylinderGeometry(t,t,i,18,o).translate(0,r,0),s);n(1.14,2.9,1.47,st,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,bn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let i=t/6*Math.PI*2;xt(e,new a.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(i),6481436)}for(let t=0;t<5;t++){let i=t*1.3+.4,r=.4+t*.37%.8;xt(e,new a.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(i),6481436)}},melon(e){let n=new u.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3){let s=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,o=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,l=Math.floor((Math.atan2(o,s)/Math.PI+1)*7)%2?1863212:6539583;i.push(l,l,l)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(i),xt(e,new u.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,i,r,s,o=1)=>xt(e,new u.CylinderGeometry(t,t,i,18,o).translate(0,r,0),s);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,st,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,st);for(let t=0;t<6;t++){let i=.3+t*.43%.9;xt(e,new a.BoxGeometry(.3,i,.08,1,2).translate(0,2.44-i/2,1.23).rotateY(t*1.05),st)}xt(e,new u.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},loo(e){Re(e,st,2.1,3,2.1,0,1.6,0,6,7,6),Re(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),Re(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),Re(e,Mt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])xt(e,new a.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),xt(e,new u.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),st),xt(e,new a.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),Mt)}},Xo={},er={},qu=new a.Color,Yu=(e,n,t,i)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+i*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function Ku(e,n){let t=e.attributes.position,i=e.attributes.normal,r=new Map,s=new Uint16Array(t.count),o=[],l=[],p=[];for(let x=0;x<t.count;x++){let C=t.getX(x),h=t.getY(x),S=t.getZ(x),f=`${Math.round(C*500)},${Math.round(h*500)},${Math.round(S*500)},${n[x]}`,d=r.get(f);d==null&&(r.set(f,d=p.length),o.push(C,h,S),l.push(0,0,0),p.push(n[x])),l[d*3]+=i.getX(x),l[d*3+1]+=i.getY(x),l[d*3+2]+=i.getZ(x),s[x]=d}let R=p.length,A=new Float32Array(R*3),L=new Float32Array(R);for(let x=0;x<R;x++){let[C,h,S]=[0,1,2].map(m=>Math.round(o[x*3+m]*20)/20),f=o[x*3+1];for(let m=0;m<3;m++)A[x*3+m]=Yu(C,h,S,m+1);L[x]=.04+f*.13+(A[x*3+1]+1)*.045*Math.min(1.6,f);let d=Math.hypot(l[x*3],l[x*3+1],l[x*3+2])||1;for(let m=0;m<3;m++)l[x*3+m]/=d}return{pos:new Float32Array(o),N:A,flat:L,paint:p,index:new a.BufferAttribute(s,1),normal:new a.Float32BufferAttribute(l,3)}}function qo(e,n){let t=e+n;if(er[t])return er[t];let i=Xo[e];if(!i){let o=Wo(),l=Wo();l.at=[],Xu[e](o,l);let p=en[e].big??1,R=Yt([...o.geos,...l.geos]).scale(p,p,p);for(let L of l.at)L.forEach((x,C)=>L[C]=x*p);l.r*=p;let A=[...o.cols.flat(),...l.cols.flat()];i=Xo[e]={geo:R,cols:A,body:o.cols.flat().length,soft:Ku(R,A),wheels:{at:l.at,r:l.r}}}let r=new a.BufferGeometry,s=o=>{let l=new Float32Array(o.length*3);return o.forEach((p,R)=>qu.set(p===st?n:p).toArray(l,R*3)),new a.BufferAttribute(l,3)};return r.setAttribute("position",i.geo.attributes.position),r.setAttribute("normal",i.geo.attributes.normal),r.setAttribute("color",s(i.cols)),r.boundingSphere=new u.Sphere(new a.Vector3(0,en[e].h/2,0),en[e].hl*1.6+2),r.userData={kind:e,body:i.body,soft:i.soft,paint:s(i.soft.paint),wheels:i.wheels,keep:!0},er[t]=r}var Dn=new a.Vector3,In=new a.Vector3,Un=new a.Vector3,ra=new u.Quaternion,oa={},nr=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function fi(e,n){let t=e.userData;if(t.cap)return;let i=e.geometry,{soft:r,kind:s,paint:o}=i.userData,l=(oa[s]??(oa[s]=[])).pop();if(!l){let p=new a.BufferGeometry,R=new a.BufferAttribute(new Float32Array(r.pos.length),3);R.setUsage(u.DynamicDrawUsage),p.setAttribute("position",R),p.setAttribute("normal",r.normal),p.setIndex(r.index),p.boundingSphere=i.boundingSphere.clone(),p.boundingSphere.radius+=3,l={g:p,cap:new Float32Array(r.flat.length)}}l.g.setAttribute("color",o),l.g.attributes.position.array.set(r.pos),l.g.attributes.position.needsUpdate=!0,l.g.setDrawRange(0,1/0),l.cap.fill(99),t.src=i,t.soft=l,t.cap=l.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=l.g,e.material=n}function Ai(e){let n=e.userData;n.cap&&(oa[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var Yo=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function Ko(e,n,t){let i=e.userData,r=i.src.userData.soft,s=i.c.K,o=r.pos,l=r.N,p=r.flat,R=i.cap,A=e.geometry.attributes.position.array,L=R.length,{R:x,W:C}=n,h=x*x;ra.copy(e.quaternion).invert(),Dn.copy(n.p).sub(e.position).applyQuaternion(ra),In.copy(n.axis).applyQuaternion(ra),Un.copy(n.fwd).applyQuaternion(ra);let S=Dn.y-x,f=nr(1.6-S),d=Math.abs(Un.x)*s.hw+Math.abs(Un.z)*s.hl,m=Dn.x*Un.x+Dn.z*Un.z,P=-m,M=Math.sqrt(.6*x),y=i.bite=Math.max(i.bite,f*Math.max(0,Math.min(1,(M+.9-P+d)/(2*d+.9)))),b=i.c.state===1;b&&P+d<.4&&(i.slam||(i.hold=[In.x,In.z,Dn.x*In.x+Dn.z*In.z]),i.slam=Math.min(1,i.slam+t/.15));let[c,v,E]=i.slam?i.hold:[In.x,In.z,Dn.x*In.x+Dn.z*In.z],T=i.slam*i.slam,D=.85/(1+s.w*.22)*nr(y*3)*f,O=Math.sin(D),F=Math.cos(D),q=(s.hl>4?.95:.55)*nr(y*1.5-.15)*(1-T),W=Math.sin(q),X=Math.cos(q);for(let H=0,Z=0;H<L;H++,Z+=3){let I=o[Z],U=o[Z+1],V=o[Z+2],ne=I*Un.x+V*Un.z-m,se=I*c+V*v-E,z=Math.abs(se)-C,ie=p[H],Ee=U,Pe=0,ge=0;if(ne>M){let qe=ne-M;Ee=U*F+qe*O,Pe=qe*(F-1)-U*O}z>0&&q>0&&(ge=Math.max(z*(X-1)-Ee*W,.05*U-z)*Math.sign(se),Ee=Ee*X+z*W);let Ge=ne+Pe-.35;if(Ge<x&&Ge>-x){let qe=Ge<=0?S:Dn.y-Math.sqrt(h-Ge*Ge);z>0&&(qe+=z*2.4),qe<ie&&(qe=ie),qe<R[H]&&(R[H]=qe)}if(T&&R[H]>ie){let qe=ie+(Math.max(U,ie)-ie)*(1-T);qe<R[H]&&(R[H]=qe)}Ee>R[H]&&(Ee=R[H]);let At=U>.15&&Ee<U?1-Ee/U:0,Fe=.3*At+Pe;ne<0&&ne>-2.6&&b&&(Ee+=.45*At*Math.sin(-ne*1.208)*f),A[Z]=I*(1+.22*At)+l[Z]*.15*At+Un.x*Fe+c*ge,A[Z+1]=Ee,A[Z+2]=V*(1+.15*At)+l[Z+2]*.15*At+Un.z*Fe+v*ge}return e.geometry.attributes.position.needsUpdate=!0,P<-d-2.7&&(i.slam===1||!b)&&(i.out=!0),P}function $o(e,n){let t=e.userData.rest+=n,i=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*i*r,1+1.6*i*r*r,1+.13*i*r),!1)}function ir(e,n,t=0){let i=e.userData,r=e.geometry.attributes.position.array,s=i.src.userData.soft.N,o=i.cap.length;for(let l=0,p=0;l<o;l++,p+=3){let R=n*(t?Math.max(.35,1+t*r[p]):1);r[p]=r[p]*(1-.1*R)+s[p]*.17*R,r[p+1]=r[p+1]*(1-.2*R)+s[p+1]*.15*R,r[p+2]=r[p+2]*(1-.07*R)+s[p+2]*.17*R}e.geometry.attributes.position.needsUpdate=!0}var Zo={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function ar(e){let n=Zo[e]??Zo.steel,t=new u.Group,i=new u.Group;t.add(i);let r=(S,f)=>{let d=new a.Mesh(S,f);return d.castShadow=!0,i.add(d),d},s=new u.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let S=s.attributes.uv;for(let f=0;f<S.count;f++)S.setXY(f,1-S.getY(f),S.getX(f))}r(s,new u.MeshStandardMaterial({map:ut[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:ut[n.glow],emissiveIntensity:1.6}:{}}));let o=[];for(let S of[-1,1])o.push(new u.CylinderGeometry(S>0?.965:1,S>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-S*.985,0,0));if(e==="steel"||e==="gold")for(let S of[-.55,.55])o.push(new u.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(S,0,0));r(Yt(o),new u.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:a.DoubleSide}));let l=new u.RingGeometry(.3,.97,48,1);if(r(Yt([1,-1].map(S=>l.clone().rotateY(S*Math.PI/2).translate(S,0,0))),new u.MeshStandardMaterial({map:ut.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new u.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new u.MeshStandardMaterial({color:1316635,side:a.DoubleSide,roughness:.9})),e==="spike"){let S=[];for(let f=0;f<6;f++)for(let d=0;d<14;d++)S.push(new u.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((d+f%2/2)/14*Math.PI*2).translate(-.8+f*.32,0,0));r(Yt(S),new u.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let S=[];for(let f=0;f<18;f++)S.push(new a.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(f/18*Math.PI*2));r(Yt(S),new u.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let p=96,R=new a.BoxGeometry(.34,.035,.42,3,1,4),A=R.attributes.position;for(let S=0;S<A.count;S++){let f=A.getZ(S),d=A.getX(S),m=1.028+A.getY(S)+Math.sin(d*23+f*17)*.004;A.setXYZ(S,d+Math.sin(f*19)*.03,Math.cos(f)*m,Math.sin(f)*m)}let L=new u.InstancedMesh(R,new u.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),p);L.count=0,L.frustumCulled=!1,i.add(L);let x=new u.Object3D,C=new a.Color,h=0;for(let S=0;S<p;S++)L.setColorAt(S,C.set(16777215));return t.userData={spin:i,clear(){h=0,L.count=0},stick(S,f,d,m=1){let P=h++%p;x.position.set(Math.max(-.8,Math.min(.8,f)),0,0),x.rotation.set(d,0,0),x.scale.set((.5+Math.random()*.9)*m,1+P%24*.0018,.7+Math.random()*.5),x.updateMatrix(),L.setMatrixAt(P,x.matrix),L.setColorAt(P,C.set(S)),L.instanceMatrix.needsUpdate=!0,L.instanceColor.needsUpdate=!0,L.count=Math.min(p,h)}},t}function Qo(e){let t=new u.InstancedBufferGeometry,i=new a.PlaneGeometry(1,1);t.index=i.index,t.setAttribute("position",i.attributes.position);let r=new Float32Array(420*4),s=new Float32Array(420*4),o=new Float32Array(420*2),l=(W,X,H)=>{let Z=new u.InstancedBufferAttribute(X,H);return Z.setUsage(u.DynamicDrawUsage),t.setAttribute(W,Z),Z},p=l("ip",r,4),R=l("ic",s,4),A=l("ix",o,2);t.instanceCount=420;let L=new a.Mesh(t,new a.ShaderMaterial({transparent:!0,depthWrite:!1,blending:a.CustomBlending,blendSrc:a.OneFactor,blendDst:a.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));L.frustumCulled=!1,L.renderOrder=5,e.add(L);let x=Array.from({length:420},()=>({life:0,p:new a.Vector3,v:new a.Vector3,c:new a.Color,c2:new a.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),C=0,h=260,S=new u.InstancedMesh(new a.BoxGeometry(.07,.07,1),new u.MeshBasicMaterial({toneMapped:!1}),h);S.frustumCulled=!1,e.add(S);let f=Array.from({length:h},()=>({life:0,p:new a.Vector3,v:new a.Vector3})),d=0,m=new u.Object3D,P=new a.Color,M=new a.Vector3;for(let W=0;W<h;W++)S.setColorAt(W,P.set(16777215));let y=new a.BoxGeometry(1,.07,.8,4,1,3),b=y.attributes.position;for(let W=0;W<b.count;W++){let X=b.getX(W),H=b.getZ(W);b.setY(W,b.getY(W)+.16*Math.sin(X*4+H*3)+.1*Math.cos(H*7))}let c=new u.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=W=>new u.MeshStandardMaterial({metalness:.3,roughness:.45,...W}),E=(W,X,H,Z,I)=>{let U=new u.InstancedMesh(W,X,H);U.frustumCulled=!1,U.castShadow=!0,e.add(U);for(let V=0;V<H;V++)U.setColorAt(V,P.set(16777215));return{mesh:U,rad:Z,bounce:I,i:0,a:Array.from({length:H},()=>({life:0,p:new a.Vector3,v:new a.Vector3,r:new u.Euler,w:new a.Vector3,s:1}))}},T={wheel:E(c,v({color:2369582,roughness:.9}),60,.42,.62),plate:E(y,v({flatShading:!0}),130,.12,.35),glass:E(new u.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:E(new u.IcosahedronGeometry(.34,1),new u.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:E(new a.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3)},D=W=>(Math.random()-.5)*2*W,O=new a.Matrix4().makeScale(0,0,0),F=!0,q={puff(W,X,H,Z,I,U,{to:V=U,add:ne=0,a:se=.8,up:z=0}={}){let ie=x[C++%420];ie.p.copy(W),ie.v.copy(X),ie.life=ie.max=H,ie.s=Z,ie.g=I,ie.c.set(U),ie.c2.set(V),ie.add=ne,ie.a=se,ie.up=z,ie.r=Math.random()*6},spark(W,X,H,Z,I=16760906){for(let U=0;U<X;U++){let V=f[d%h];V.p.copy(W),V.v.set(D(1),Math.random()*.9,D(1)).normalize().multiplyScalar(H*(.3+Math.random()*.8)).add(Z),V.life=.35+Math.random()*.5,S.setColorAt(d%h,P.set(I)),d++}S.instanceColor.needsUpdate=!0},junk(W,X,H,Z,I,U=1){let V=T[W],ne=V.i++%V.a.length,se=V.a[ne];se.p.copy(X),se.v.set(H.x+D(Z),H.y+Math.random()*Z,H.z+D(Z)),se.w.set(D(14),D(10),D(14)),se.r.set(D(3),D(3),D(3)),se.life=2.4,se.s=U,I!=null&&(V.mesh.setColorAt(ne,P.set(I)),V.mesh.instanceColor.needsUpdate=!0)},fire(W,X,H=1){let Z=new a.Vector3;for(let I=0;I<9*H;I++)M.set(D(6),4+Math.random()*9,D(6)).addScaledVector(X,.75),Z.set(D(2.6*H),Math.random()*2,D(2.6*H)).add(W),q.puff(Z,M,1+Math.random()*.9,1.6*H,4.5*H,5722187,{to:10130574,a:.32,up:3});for(let I=0;I<18*H;I++)M.set(D(1),Math.random()*1.1,D(1)).normalize(),Z.copy(M).multiplyScalar(Math.random()*1.7*H).add(W),M.multiplyScalar(5+Math.random()*12).add(X),q.puff(Z,M,.4+Math.random()*.5,1.2*H,2.6*H,I%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(W,X,H){let Z=!1;for(let U=0;U<420;U++){let V=x[U];if(V.life>0){Z=!0,V.life-=W;let ne=Math.max(0,V.life/V.max);V.v.multiplyScalar(Math.exp(-1.8*W)),V.v.y+=V.up*W,V.p.addScaledVector(V.v,W),P.copy(V.c2).lerp(V.c,ne),r[U*4]=V.p.x,r[U*4+1]=V.p.y,r[U*4+2]=V.p.z,r[U*4+3]=V.s+V.g*(1-ne),s[U*4]=P.r,s[U*4+1]=P.g,s[U*4+2]=P.b,s[U*4+3]=V.a*Math.min(1,ne*2),o[U*2]=V.r+(1-ne),o[U*2+1]=V.add}else r[U*4+3]=0}(Z||F)&&(p.needsUpdate=R.needsUpdate=A.needsUpdate=!0),F=Z;let I=!1;for(let U=0;U<h;U++){let V=f[U];V.life>0?(V.on=!0,V.life-=W,V.v.y-=24*W,V.p.addScaledVector(V.v,W),m.position.copy(V.p),m.lookAt(M.copy(V.p).add(V.v)),m.scale.set(1,1,Math.min(1.6,V.v.length()*.035)),m.updateMatrix(),S.setMatrixAt(U,m.matrix),I=!0):V.on!==!1&&(V.on=!1,S.setMatrixAt(U,O),I=!0)}I&&(S.instanceMatrix.needsUpdate=!0);for(let U in T){let V=T[U],ne=!1;for(let se=0;se<V.a.length;se++){let z=V.a[se];if(z.life>0){z.on=ne=!0,z.life-=W,z.v.y-=26*W,z.p.addScaledVector(z.v,W),z.r.x+=z.w.x*W,z.r.y+=z.w.y*W,z.r.z+=z.w.z*W;let ie=X.y(z.p.x,-z.p.z);ie!=null&&z.p.y<ie+V.rad*z.s&&z.p.y>ie-6&&(z.p.y=ie+V.rad*z.s,z.v.y<0&&(z.v.y*=-V.bounce),z.v.x*=.86,z.v.z*=.86,z.w.multiplyScalar(.72),Math.abs(z.v.y)<1.2&&(z.v.y=0,z.r.x*=.7,z.r.z*=.7)),m.position.copy(z.p),m.rotation.copy(z.r),m.scale.setScalar(z.s*Math.min(1,z.life*2.5)*Math.max(0,Math.min(1,(z.p.distanceTo(H)-5)/7))),m.updateMatrix(),V.mesh.setMatrixAt(se,m.matrix)}else z.on!==!1&&(z.on=!1,ne=!0,V.mesh.setMatrixAt(se,O))}ne&&(V.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let W of x)W.life=0;for(let W of f)W.life=0;for(let W in T)for(let X of T[W].a)X.life=0}};return q}var di=90;function jo(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],i=[],r=[];t.forEach(([S,f])=>{for(let d=0;d<30;d++){let m=d/30*Math.PI*2,P=1+.13*Math.sin(m*3+1)+.1*Math.sin(m*5+2)+.08*Math.sin(m*8);i.push(Math.cos(m)*S*P,f,Math.sin(m)*S*P)}});for(let S=0;S<t.length-1;S++)for(let f=0;f<30;f++){let d=S*30+f,m=S*30+(f+1)%30;r.push(d,m,d+30,m,m+30,d+30)}let s=new a.BufferGeometry;s.setAttribute("position",new a.Float32BufferAttribute(i,3)),s.setIndex(r),s.computeVertexNormals();let o=new u.InstancedMesh(s,new u.MeshStandardMaterial({roughness:.08,metalness:0,side:a.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),di);o.frustumCulled=!1,o.receiveShadow=!0,e.add(o);let l=new u.Object3D,p=new a.Color,R=new u.Quaternion,A=new a.Vector3(0,1,0),L=new a.Matrix4().makeScale(0,0,0),x=Array.from({length:di},()=>({on:!1,p:new a.Vector3,n:new a.Vector3,flow:new a.Vector3})),C=0,h=!0;for(let S=0;S<di;S++)o.setMatrixAt(S,L),o.setColorAt(S,p.set(16777215));return{mesh:o,add(S,f,d,m,P,M,y,b=1,c=!1){let v=C++%di,E=x[v];E.on=!0,E.quick=c,E.t=c?9:0,E.p.set(S,f,d),E.n.set(m.x,m.y,m.z),E.flow.set(0,P,-1).normalize(),E.size=y,E.long=b,E.yaw=c?0:Math.random()*6.28,E.h=.7+Math.random()*.6,o.setColorAt(v,p.set(M)),o.instanceColor.needsUpdate=!0,c&&this.put(v,E)},put(S,f){let d=1-Math.exp(-7*f.t),m=Math.min(1,f.t/2.5),P=f.size*(.15+.7*d+.15*m);l.position.copy(f.p).addScaledVector(f.flow,f.quick?0:f.size*m*.5).addScaledVector(f.n,.05),l.quaternion.setFromUnitVectors(A,f.n).multiply(R.setFromAxisAngle(A,f.yaw)),l.scale.set(P,f.quick?.6:1+f.h*(1-m)*d,P*f.long),l.updateMatrix(),o.setMatrixAt(S,l.matrix),h=!0},update(S){for(let f=0;f<di;f++){let d=x[f];d.on&&d.t<2.5&&(d.t+=S,this.put(f,d))}h&&(o.instanceMatrix.needsUpdate=!0,h=!1)},clear(){for(let S=0;S<di;S++)x[S].on=!1,o.setMatrixAt(S,L);h=!0,C=0}}}var Me=e=>document.getElementById(e),lt=(e=0,n=0,t=0)=>new a.Vector3(e,n,t),Wt=(e,n,t)=>Math.max(n,Math.min(t,e)),Ze=e=>(Math.random()-.5)*2*e,xn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),wt=new zi({canvas:Me("view"),antialias:!0,powerPreference:"high-performance"});wt.shadowMap.enabled=!0;wt.shadowMap.type=a.PCFShadowMap;wt.toneMapping=a.NoToneMapping;var bt=new u.Scene,it=new a.PerspectiveCamera(60,1,.5,3200),ls=new a.Mesh(new u.SphereGeometry(2900,32,20),na);bt.add(ls);bt.fog=new u.Fog(16777215,200,1500);var ca=new u.HemisphereLight(16777215,16777215,1.5),an=new u.DirectionalLight(16777215,3);an.castShadow=!0;an.shadow.mapSize.set(1024,1024);Object.assign(an.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});an.shadow.bias=-8e-4;an.shadow.normalBias=.06;bt.add(ca,an,an.target);var mr=new u.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),cs=new u.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:a.DoubleSide});mr.userData.keep=cs.userData.keep=!0;var Te={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},Rt="load",Ii=!1,Fn=1,rr=null,tt,Je,G,$t,We,On,Pi=0,fs=0,Jo=0,fr=0,Cn=[],Nn=new Set,qn=[],Jn=0,pt=0,fa={x:0,v:0},ga={x:0,v:0},_a={x:0,v:0},ds=0,yn=0,or=60,da=0,Xn=0,es=0,ua=0,Ui=lt(),$e=lt(),Ci=lt(0,-.2,-1),mn=lt(),wi=lt(),wn=lt(0,1,0),Ne=lt(),Be=lt(),ei=lt(),Tt=lt(1,0,0),ts=lt(0,0,-1),Ni=lt(0,1,0),pi=new u.Quaternion,ns=new a.Matrix4,gn=new u.Object3D,$u=Uo(Me("view"),()=>{Le.unlock(),Rt==="ready"&&!Hn&&hs()}),Kn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function vn(e,n){let t=Me("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let i=document.createElement("small");i.textContent=n,t.append(i)}}function Ot(e,n){if(!n&&yn-es<.9)return;es=yn;let t=Me("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",t.offsetWidth,t.classList.add("go")}function Yn(e){let n=e*(1+G.R*.25);ga.v=Math.min(42,Math.max(n,ga.v+n*.35)),_a.v=Math.min(3,Math.max(_a.v,e*.24))}function dr(e,n,t,i,r){for(let s=Math.ceil(r*240),o=r/Math.max(1,s);s-- >0;)e.v+=((n-e.x)*t*t-2*i*t*e.v)*o,e.x+=e.v*o;return e.x}function Zu(e){let n=na.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Ne.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.night?1:0,bt.fog.color.set(e.haze),bt.fog.near=e.near*2.4,bt.fog.far=e.far*1.6,ca.color.set(e.hemi),ca.groundColor.set(e.bounce),ca.intensity=e.night?1.5:1.25,an.color.set(e.sun),an.intensity=e.night?2.1:3.1;let t=new ii(wt),i=new u.Scene,r=new a.Mesh(new u.SphereGeometry(50,32,20),na);i.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),rr?.dispose(),rr=t.fromScene(i,.03),bt.environment=rr.texture,bt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function gr(e){Fn=e,Je&&(bt.remove(Je.group),ia(Je.group)),tt=Bo(Ho(e)),Je=zo(tt),bt.add(Je.group),Zu(Je.K),ur(),Qu()}function Qu(){let e=[...Cn,...Je.walls,...Je.signs];for(let i of Je.hazards)i.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});On.add(G.x,G.y,-G.d-12,{x:0,y:1,z:0},0,16777215,1),On.update(.1);for(let i of e)i.visible=!0,i.frustumCulled=!1;let n={},t=Cn.filter(i=>{let r=i.userData.c,s=r.gold?"gold":r.kind;return(n[s]=(n[s]??0)+1)<5});wt.render(bt,it);for(let i of t)fi(i,Di(i.userData.c)),i.castShadow=!0;wt.render(bt,it);for(let i of t)Ai(i),i.material=i.userData.c.gold?vr:mr;for(let i of e)i.frustumCulled=!0;On.clear(),br(0)}function us(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(Ni,Ne.set(n.n.x,n.n.y,n.n.z)).multiply(pi.setFromAxisAngle(Ni,n.yaw))}var _n=null,ju=Yt([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,i,r])=>{let s=new a.BoxGeometry(e,n,t).translate(0,i,0);return s.setAttribute("color",new a.Float32BufferAttribute(new Array(72).fill(r),3)),s})),Ju=new u.MeshLambertMaterial({vertexColors:!0}),ep=new a.Matrix4().makeScale(0,0,0);function tp(){_n=new u.InstancedMesh(ju,Ju,G.cars.length),_n.frustumCulled=!1;for(let e of G.cars)gn.position.set(e.x,e.y,-e.d),gn.quaternion.setFromUnitVectors(Ni,Ne.set(e.n.x,e.n.y,e.n.z)).multiply(pi.setFromAxisAngle(Ni,e.yaw)),gn.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),gn.updateMatrix(),_n.setMatrixAt(e.i,gn.matrix),_n.setColorAt(e.i,np.set(e.color)),e.far=!0;gn.quaternion.identity(),bt.add(_n)}var np=new a.Color;function ip(){_n&&(bt.remove(_n),_n.dispose(),_n=null);for(let e of Cn)bt.remove(e),Ai(e);Cn=[],Nn.clear(),qn.length=0}function _r(){$t&&(bt.remove($t),ia($t)),$t=ar(Te.roll),bt.add($t)}function ur(){ip(),We.clear(),On.clear(),Pi=fr=0,$t.userData.clear(),G=new Ti(tt,{...Te.up}),Te.heavy&&(G.tons+=Fi),Rt="ready",Jn=0,ds=0,pt=0,da=Xn=0;for(let n of[fa,ga,_a])n.x=n.v=0;for(let n of G.cars){let t=new a.Mesh(qo(n.kind,n.color),n.gold?vr:mr);t.castShadow=!0,t.userData.c=n,us(t,n),t.visible=!1,bt.add(t),Cn.push(t)}tp();for(let n of Je.signs)Je.group.remove(n),n.material.map.dispose(),n.material.dispose();Je.signs.length=0;for(let n of G.walls)n.sign=Je.sign(n.need,n.x,n.y+n.h+1.7,n.d);for(let n of G.hazards)n.need&&(n.sign=Je.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of Je.hazards)n.visible=!0;for(let n of G.cars)n.K.need&&n.ramp&&(n.sign=Je.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of Je.walls)n.visible=!0;for(let n of Je.nums)n.color.set(16777215);Je.boss.visible=!0,Ui.set(G.x,G.y,-G.d),$e.copy(Ui),Ci.set(0,-.16,-1),ua=G.tons,pp(),Me("cheer").classList.remove("go"),Me("home").hidden=!1,Me("lv").hidden=Me("coins").hidden=Me("tons").hidden=!1,Me("tons").className=pr?"home logo":"home",Me("logo").hidden=!pr,Me("party").textContent="",Me("tb").innerHTML=Mi(0,G.total),pa=0,Kn(Me("lv"),"Level "+Fn),Ma(),Tr(),Ss(),xr();let e=si.find(n=>n.lv&&n.lv<=Te.lv&&!Te.up[n.id]);vn(e?`New upgrade: ${e.name}!`:tt.L.tip,e?e.say+". The first one is free":matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),Rr(0,!0)}var vr=new u.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),ps=new u.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:a.DoubleSide}),Di=e=>e.gold?ps:cs;vr.userData.keep=ps.userData.keep=!0;var pr=!0,pa=0,Ma=()=>{delete Me("purse").dataset.to,Kn(Me("purse"),xn(Te.coins))},xr=()=>{Me("rolls").querySelector(".new").hidden=!Si.some(e=>!Te.own.includes(e.id)&&Te.coins>=e.price)};function hs(){pr=!1,Me("logo").hidden=!0,Te.heavy&&(Te.heavy=0,ti()),Rt="run",Me("home").hidden=!0,Me("tons").className="",vn(""),Le.tap(),G.v=17}var tn=e=>ei.set(G.vx*.5,0,-G.v*e),Mr=lt(),Er=lt(),nn=lt(0,1,0),ap={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},rp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},va=e=>ap[e.kind]??0;function hi(e,{plate:n=0,glass:t=0,rock:i=0,size:r=1,push:s=1}){let o=Mr,l=Er,p=Wt((e.x-G.x)/G.W,-1,1);nn.set(e.n.x,e.n.y,e.n.z);let R=Math.random(),A=(L,x,C,h)=>{for(let S=0;S<x;S++){R=(R+.382)%1;let f=R<.5+p*.35?1:-1;l.set(e.x,e.y,-e.d).addScaledVector(Tt,f*G.W*(.85+Math.random()*.2)-p*G.W).addScaledVector(nn,.3+Math.random()*e.K.h*.6),o.copy(Tt).multiplyScalar(f*(5+Math.random()*9)*s).addScaledVector(nn,(2.5+Math.random()*5.5)*s),o.z-=G.v*(.55+Math.random()*.3),o.x+=G.vx*.5,We.junk(L,l,o,1.5,L==="plate"&&S%4===3?2830392:C,h*(.6+Math.random()*.8))}};A("plate",n,e.color,r),A("glass",t,null,1+r*.5),A("brick",i,9068344,.8+r*.4)}function is(e,n=1){let t=Cn[e.i],{at:i,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,s=Mr,o=Er;Yo(t);for(let l of i){o.fromArray(l).applyQuaternion(t.quaternion).add(t.position);let p=Math.sign(Be.copy(o).sub($e).dot(Tt))||1;s.copy(Tt).multiplyScalar(p*(6+Math.random()*7)*n).addScaledVector(nn.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),s.z-=G.v*(.6+Math.random()*.25),We.junk("wheel",o,s,1.5,null,r/.42)}}function as(e,n,t){for(let i=0;i<n;i++){let r=i%2?1:-1;We.puff(Ne.set(e.x,e.y,-e.d).addScaledVector(Tt,r*Math.min(G.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(nn.set(e.n.x,e.n.y,e.n.z),.3),Be.copy(Tt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(nn,.8+Math.random()).add(ei.set(0,0,-G.v*.35)),.5,.9*t,2.6*t,Je.K.snow?16777215:12891030,{a:.3})}}function ha(e,n,t){for(let i of[-1,1])We.spark(Ne.set(e.x,e.y,-e.d).addScaledVector(Tt,i*Math.min(G.W,e.ex)).addScaledVector(nn.set(e.n.x,e.n.y,e.n.z),.35),n,6,Be.copy(Tt).multiplyScalar(i*11).addScaledVector(nn,4).add(ei.set(0,0,-G.v*.6)),t)}var ms=(e,n)=>{for(let t=0;t<n;t++)$t.userData.stick(t%5===4?2830392:e.color,(e.x-G.x)/G.W+Ze(Math.min(.75,e.ex/G.W*.8)),G.spin+Math.PI+Ze(.35),.8+e.K.w*.03)},op=e=>{let n=2*Math.min(e.ex,G.W);return(!e.ramp||!e.K.need||G.tons>=e.K.need)&&G.W+e.ex-Math.abs(e.x-G.x)>.3*n&&G.y-G.R<e.y+e.K.h*.85};function sp(e,n){if(e.K.goo)return;let t=Cn[e.i].userData,i=va(e),r=e.ramp?1:.3,s=i?5:2;for(;t.stage<s&&t.bite>(t.stage+.5)/s;)t.stage++,i?(hi(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+i*.5,push:1.1+i*.5}),ms(e,2),ha(e,3),i>.5&&(Yn(4*i*r),as(e,2,1+i*.6))):hi(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,as(e,i?6+i*6:2,1+i*.9),i>.5&&(Yn(11*i*r),Le.slam(i)))}var gs=e=>e.K.goo===1?e.color:e.K.goo;function rs(e,n=1){let t=gs(e),i=Mr,r=Er;nn.set(e.n.x,e.n.y,e.n.z);for(let o=0;o<15*n;o++){let l=o%2?1:-1,p=o%5===4;r.set(e.x,e.y,-e.d).addScaledVector(Tt,l*e.ex*(.4+Math.random()*.8)).addScaledVector(nn,.4+Math.random()*1.4),i.copy(Tt).multiplyScalar(l*(p?2+Math.random()*3:6+Math.random()*11)).addScaledVector(nn,p?11+Math.random()*6:3+Math.random()*6),i.z-=G.v*(.45+Math.random()*.4),We.junk("blob",r,i,1.5,t,.6+Math.random()**2*1.7)}for(let o=0;o<5;o++)We.puff(r.set(e.x+Ze(e.ex),e.y+.8,-e.d),i.copy(Tt).multiplyScalar(Ze(9)).addScaledVector(nn,2+Math.random()*3).add(ei.set(0,0,-G.v*.5)),.4,1,3,t,{a:.4});let s=tt.slope(e.d);On.add(e.x,e.y,-e.d,e.n,s,t,3.1+Math.random()*.9,1.15);for(let o=0;o<3;o++){let l=e.x+Ze(5.5),p=e.d+1+Ze(4),R=tt.y(l,p);R!=null&&On.add(l,R,-p,e.n,s,t,.5+Math.random()*.8)}fs=t,Pi=1.1}var lp=(e,n)=>{for(let t=0;t<n;t++)$t.userData.stick(gs(e),Wt((e.x-G.x)/G.W+Ze(.32),-.95,.95),G.spin+Math.PI+Ze(.9),1.1+Math.random()*.9)};function cp(e){if(Pi<=0||(Pi-=e,!G.ground||G.phase!=="run"||(Jo+=G.v*e)<1.5))return;Jo=0;let n=Wt(Pi/1.1,0,1),t=G.d-.6,i=$e.x+Ze(G.W*.12),r=tt.y(i,t);if(r==null)return;let s=G.W*(.25+.65*n);On.add(i,r,-t,G.n,tt.slope(t),fs,s,(2.3+Math.random()*.8)/s,!0)}function sr(e,n,t,i,r,s,o="brick"){let l=tn(s?.65:.4).clone();for(let p=0;p<40;p++)Ne.set(e+Ze(i),n+Ze(i),t+Ze(i)),Be.copy(l),Be.x+=Math.sign(Ne.x-G.x||1)*(5+Math.random()*9),Be.y+=2+Math.random()*6,We.junk(o,Ne,Be,5,r[p%r.length],.7+Math.random()*1.1)}var yi={};function fp(e){let n=Math.max(0,G.t-zn+(Rt==="ready"?zn:Jn));for(let t of G.hazards){let i=Je.hazards[t.i],r=t.d-G.d,s=Math.abs(r)<t.reach;if(t.need){if(i.visible=!t.state&&r>-45,!i.visible){t.sign.visible=!1;continue}let o=ci(t,n);G.place(Object.assign(yi,t),n),t.type==="ball"?i.userData.swing.rotation.z=Math.asin(o/t.L):(i.children[0].position.set(yi.x,yi.y,-t.d),i.children[0].rotation.z=-o/t.r),t.sign.position.set(yi.x,yi.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let o=i.userData.magnet,l=s&&Rt==="run"?1:0;o.rotation.z=Math.sin(yn*38)*.05*l,l&&e&&Math.random()<.7&&(Ne.copy($e).addScaledVector(Tt,t.side*G.W),Be.copy(o.position).sub(Ne),We.spark(Ne,2,5,ei.copy(Be).multiplyScalar(1.6).add(tn(.9)),10473727))}}for(let t of G.walls)if(t.amp&&!t.state){let i=tt.cx(t.d)+ci(t,n);Je.walls[t.i].position.x=i,t.sign.position.x=i}}function _s(e){let n=e.c,t=n&&Cn[n.i];if(e.type==="boost")Le.boost(e.f),Ot(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),pt=.2+e.f*.4;else if(e.type==="coin")Le.coin(e.n),We.spark(Ne.set(e.o.x,e.o.y,-e.o.d),4,7,tn(.8),16767050);else if(e.type==="pad")Le.pad(),pt=Math.max(pt,.35),We.spark(Ne.copy($e).addScaledVector(wn,-G.R+.2),16,14,tn(.7),7323903);else if(e.type==="strip")Le.pad();else if(e.type==="slick")Le.slip(),Ot(G.grip>.4?"Grip holds!":Je.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Le.magnet(),Ot("Magnet!",!0),pt=Math.max(pt,.3);else if(e.type==="slam"){Le.blast(e.n),pt=Math.max(pt,.7);for(let i=0;i<26;i++){let r=i/26*6.283,s=$e.x+Math.cos(r)*G.W,o=$e.z+Math.sin(r)*G.R;Be.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-G.v*.55),We.puff(Ne.set(s,G.y-G.R+.5,o),Be,.55,1.3,3.4,i%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&Ot(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let i=e.h;if(e.ok){if(i.type==="ball")sr(i.x,i.y,-i.d,i.r,[3817289,16726815,2303533,5857388],!0,"plate"),Le.wall(),Le.clang();else{sr(i.x,i.y,-i.d,i.r,Je.K.snow?[16777215,15135999,13625079]:[9209208,7301213,10985360],!0),Le.rock();for(let r=0;r<10;r++)We.puff(Ne.set(i.x+Ze(2),i.y+Ze(1.5),-i.d),Be.set(Ze(7),3,-G.v*.5),.7,1.8,4.5,Je.K.snow?16777215:12891030,{a:.6})}Yn(9),pt=Math.max(pt,.6),Ot(i.type==="ball"?"Wrecked it!":"Smash!",!0)}else Le.bonk(),pt=1,Ot("Too heavy!",!0),We.spark(Ne.copy($e).lerp(Be.set(i.x,i.y,-i.d),.5),30,20,tn(.4))}else if(e.type==="crush"&&n.K.goo)fi(t,Di(n)),t.visible=!0,Nn.add(t),Le.splat(e.combo),Yn(4.5),rs(n),lp(n,6),hi(n,{plate:n.kind==="melon"||n.kind==="loo"?4:2}),Ot(n.kind==="loo"?"Eww!":"Splat!"),e.combo%10===0&&Ot(e.combo+" in a row!",!0);else if(e.type==="crush"){fi(t,Di(n)),t.visible=!0,Nn.add(t);let i=va(n),r=n.ramp&&e.combo%10===0;Le.crush(n.K.w,e.combo,i),Yn(n.ramp?3.2+n.K.w*.2+i*10:2),is(n,1+i*.3),ha(n,3+Math.round(i*9)),ms(n,3+Math.round(i*6)),hi(n,i?{plate:4+Math.round(i*5),glass:6,size:1+i,push:1.1+i*.6}:{plate:3,glass:5}),n.gold?(Le.gold(),Ot("Gold! +25",!0),ha(n,14,16767050),Yn(7)):i>.5&&n.ramp?Ot(rp[n.kind]??"Boom!",!0):r&&(Ot(e.combo+" in a row!",!0),Yn(7),ha(n,12,16767050),hi(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&(rs(n,.6),Le.splat(G.combo)),fi(t,Di(n)),Nn.delete(t),t.visible=!0,ir(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(G.x-n.x)*.5),qn.push({m:t,c:n,v:lt(n.fl.x,n.fl.y,-n.fl.d),w:lt(Ze(5)-3,Ze(3),-n.fl.x*.4+Ze(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Le.bonk(),pt=1,Ot("Too heavy!",!0),We.spark(Ne.copy($e),30,20,tn(.4))):(e.why==="clip"&&(Le.clip(),pt=Math.max(pt,.35),We.spark(t.position,14,16,tn(.6))),is(n),hi(n,{plate:2,glass:4}));else if(e.type==="boom")Le.bang(),pt=1.3,Ne.set(e.x,e.y,-e.d),We.fire(Ne,tn(.55).clone(),1.8),We.spark(Ne,40,28,tn(.5)),Ot("Boom!",!0);else if(e.type==="wall"){let i=e.w;if(Je.walls[i.i].visible=!1,i.sign.visible=!1,e.ok?Le.wall():Le.bonk(),pt=e.ok?.8:1.1,i.steel){e.ok&&Le.clang(),sr(i.x,i.y+i.h/2,-i.d,i.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),We.spark(Ne.copy($e),26,20,tn(.6)),Ot(e.ok?"Smash!":"Too heavy!",!0);return}let r=tn(e.ok?.65:.45).clone();r.y=1;for(let s=0;s<64;s++)Ne.set(i.x+Ze(i.hw),i.y+Math.random()*i.h,-i.d),Be.copy(r),e.ok&&(Be.x+=(Ne.x<G.x?-1:1)*(6+Math.random()*8)),We.junk("brick",Ne,Be,e.ok?5:9,[11883066,12871498,10240560,14272952][s%4]);for(let s=0;s<12;s++)We.puff(Ne.set(i.x+Ze(i.hw),i.y+Math.random()*3,-i.d),Be.set(Ze(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Ot(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Le.land(e.hit),pt=Math.max(pt,Math.min(1.2,.2+e.hit*.035));for(let i=0;i<14;i++){let r=i/14*6.28;We.puff(Ne.set($e.x+Math.cos(r)*G.W,G.y-G.R+.4,$e.z+Math.sin(r)*G.R),Be.set(Math.cos(r)*9,1.5,Math.sin(r)*9-G.v*.4),.7,1.4,4,14274496,{a:.5})}We.spark(Ne.set($e.x,G.y-G.R+.2,$e.z),18,16,tn(.6))}else e.type==="launch"?vn(""):e.type==="row"?(Je.nums[e.r-1].color.set(16761370),Le.row(e.r),Ot("x"+e.mult,!0),pt=Math.max(pt,.4)):e.type==="stop"?(Le.row(e.r),Ot("x"+e.mult+"!",!0)):e.type==="tease"?Le.tease():e.type==="short"?(Le.short(),Ot(e.m.toFixed(1)+" m short!",!0)):e.type==="over"&&Le.win(e.r.stars)}function dp(){Rt="end";let e=G.result,n=Te.stars[Fn]??0,t=Te.coins;Te.coins+=e.paid,e.stars>n&&(Te.stars[Fn]=e.stars),e.stars&&Fn>=Te.lv&&(Te.lv=Fn+1),e.paid>Te.best&&(Te.best=e.paid,Xt.score(e.paid)),ti(),vn("");let i=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;Sr(["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Mi(e.crushed,e.total)}<p>${e.miss!=null?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*Ja(tt.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${i} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${fn.speed}${Math.round((G.endV||G.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${e.miss.toFixed(1)} m from the x5</span>`:`<span class="miss">Stopped on x${e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${xn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Ms()?`<button class="btn ad" data-a="double">${fn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&qa(e.stars*18),Ya(Me("won"),e.paid,xn),e.paid&&vs(t,Te.coins)}function vs(e,n){Ya(Me("purse"),n,xn,e,1300),No(document.querySelector(".pay .coin"),t=>{Ka(Me("coins")),t%2===0&&Le.coin(t/2)})}var ti=()=>{Te.t=Date.now(),Xt.save(Te)},Fi=20,xs=0,ma=!1,hr=!1,lr=!1,Ms=()=>Xt.hasAds()&&performance.now()>=xs;async function Es(e,n,t){if(ma)return;ma=!0;let i=n.lastElementChild;i.textContent="Loading ad";let r=null;try{r=await Xt.rewardAd(e)}catch{xs=performance.now()+9e4}ma=!1,r?(hr=!0,t(),ti(),Le.gold()):n.isConnected&&(i.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function os(e){if(lr)return;lr=!0;let n=hr||ma||!Xt.hasAds()||Fn===1&&Te.lv<=2;hr=!1,Me("fade").classList.add("on"),n||await Promise.race([Xt.breakAd().catch(()=>{}),new Promise(t=>{let i=0,r=setInterval(()=>{!Ii&&++i>15&&(clearInterval(r),t())},100)})]),lr=!1,Rs(e)}function Ss(){let e=Me("heavy");e.hidden=!(Te.lv>1&&(Te.heavy||Ms())),e.disabled=!!Te.heavy,e.innerHTML=Te.heavy?`<span>+${Fi} tons<br>this run</span>`:`${fn.film}<span>Watch ad:<br>+${Fi} tons</span>`}Me("heavy").onclick=()=>{Le.unlock(),Le.tap(),Es("heavy-start",Me("heavy"),()=>{Te.heavy=1,Rt==="ready"&&(G.tons+=Fi,We.spark($e,30,14,lt(0,5,0)),pt=.5,Ss())})};function up(e){let n=G.result;Es("double-coins",e,()=>{let t=Te.coins;Te.coins+=n.paid,vs(t,Te.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${xn(n.paid)} coins added</span>`)})}var Hn="";function Sr(e,n,t="result"){let i=Me("sheet");Hn=t,Me("party").textContent="",Me("logo").hidden=!0,i.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,i.setAttribute("aria-label",e),i.hidden=!1,Me("home").hidden=!0,Me("tons").hidden=!0,vn(""),i.style.animation="none",i.offsetWidth,i.style.animation="",Me("in").scrollTop=0,matchMedia("(hover:hover)").matches&&i.querySelector(".main")?.focus({preventScroll:!0})}function pp(){Me("sheet").hidden=!0,Hn=""}function Tr(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${xn(n)}</span>`:'<span class="cost free">Free!</span>';Me("ups").classList.toggle("six",Te.lv>1),Me("ups").innerHTML=si.filter(n=>!n.lv||Te.lv>1).map(n=>{let t=Te.up[n.id],i=Qa(n.id,t),r=Te.coins>=i;return n.lv>Te.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${fn.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${i===1/0?" disabled":""}>${fn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(i)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${i===1/0?" disabled":""}>${fn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(i)}</button>`}).join("")}Me("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Le.unlock(),n.dataset.lock){let o=si.find(l=>l.id===n.dataset.lock);Le.no(),vn(`${o.name} unlocks at level ${o.lv}`,o.say);return}let t=n.dataset.up,i=Qa(t,Te.up[t]);if(Te.coins<i){Le.no(),vn(`${xn(i-Te.coins)} more coins needed`,"Crush more cars to earn them");return}Te.coins-=i,Te.up[t]++,Le.buy(),ti();let r=Me("hint").innerHTML;G=Object.assign(G,{up:{...Te.up}});let s=new Ti(tt,{...Te.up});G.tons=s.tons+(Te.heavy?Fi:0),G.vmax=s.vmax,G.wide=s.wide,G.grip=s.grip;{let o=si.find(l=>l.id===t);o.lv&&vn(`${o.name}: ${o.is(Te.up[t])}`,o.say)}if(t==="weight")We.spark($e,24,12,lt(0,4,0)),pt=.3;else if(t==="wide")for(let o of[-1,1])We.spark(Ne.copy($e).addScaledVector(Tt,o*G.R*G.wide),22,10,Be.copy(Tt).multiplyScalar(o*9),8382975);else t==="slam"?_s({type:"slam",n:0,r:G.W+Ei(Te.up.slam)}):t==="grip"&&We.spark(Ne.copy($e).setY(G.y-G.R+.3),30,9,lt(0,3,4),16757575);Yn(5),Ma(),xr(),Tr(),Me("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var cr={};function hp(e){if(cr[e])return cr[e];let n=document.createElement("canvas"),t=n.getContext("2d"),i=new u.Scene,r=ar(e),s=new a.PerspectiveCamera(30,88/76,.1,20),o=new u.DirectionalLight(16777215,3.2),l=wt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),o.position.set(-2,4,4),i.add(r,o,new u.HemisphereLight(16777215,12110056,2)),i.environment=bt.environment,i.background=new a.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,s.position.set(0,1.5,4.9),s.lookAt(0,0,0),wt.setViewport(0,0,220/l,190/l),wt.setScissor(0,0,220/l,190/l),wt.setScissorTest(!0),wt.render(i,s),t.drawImage(wt.domElement,0,wt.domElement.height-190,220,190,0,0,220,190),wt.setScissorTest(!1),wt.setViewport(0,0,innerWidth,innerHeight),ia(r),cr[e]=n}function Ts(){let e=Si.every(n=>Te.own.includes(n.id));Sr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${Si.map(n=>{let t=Te.own.includes(n.id);return`<button data-roll="${n.id}" class="${Te.roll===n.id?"on":t?"own":Te.coins>=n.price?"can":""}"><span></span>${n.name}<b>${Te.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${xn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Me("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(hp(n.dataset.roll))}function mp(){let e=Math.max(1,Te.lv-199),n=Object.values(Te.stars).reduce((t,i)=>t+i,0);Sr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Te.lv-e+1},(t,i)=>Te.lv-i).map(t=>{let i=Te.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Fn?"orange on":i===3?"yellow":""}" aria-label="Level ${t}, ${i} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<i?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function Rs(e){let n=Me("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function bs(e,n){Le.unlock(),Le.tap(),e==="double"?up(n):e==="again"?os(ur):e==="close"?(Hn==="rolls"&&_r(),ur()):e==="next"&&os(()=>gr(Fn+1))}Me("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return bs(n.dataset.a,n);if(n.dataset.lv){Le.tap(),Rs(()=>gr(+n.dataset.lv));return}let t=Si.find(r=>r.id===n.dataset.roll);if(!t)return;if(Te.own.includes(t.id))Le.tap();else{if(Te.coins<t.price){Le.no(),n.querySelector("b").textContent=`${xn(t.price-Te.coins)} to go`;return}Te.coins-=t.price,Te.own.push(t.id),Le.buy()}Te.roll=t.id,ti(),_r(),Ma();let i=Me("in").scrollTop;Ts(),Me("sheet").style.animation="none",Me("in").scrollTop=i});Me("rolls").onclick=()=>{Le.unlock(),Le.tap(),vn(""),Ts()};Me("levels").onclick=()=>{Le.unlock(),Le.tap(),vn(""),mp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Hn&&Hn!=="result"&&bs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;Rt==="ready"&&!Hn?(Le.unlock(),hs()):Me("sheet").querySelector(".main")?.click()}});var sa=0;function Rr(e,n){yn+=e;let t=it.aspect>1,i=G.R,r=G.phase==="fly",s=G.phase==="deck"||G.phase==="over",o=Hn==="rolls";Ne.set(G.d<=tt.len?(tt.cx(G.d+16)-tt.cx(G.d))/16:0,G.d<=tt.len?(tt.yAt(Math.min(tt.len,G.d+90))-tt.yAt(G.d))/Math.min(90,Math.max(1,tt.len-G.d))*.9:-.08,-1).normalize(),r&&(Ne.y=Wt(G.vy/G.v,-.35,.1)),Ci.lerp(Ne.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize();let l=s&&G.left!=null?Wt((125-G.left)/95,0,1):0;Xn+=((G.tease?1:l*.2)-Xn)*(1-Math.exp(-3.2*e)),da+=((G.tease?1.57:l?.2+l*(t?.7:.5):G.phase==="over"?.7:r?.42:s?.2:0)-da)*(1-Math.exp(-(G.tease?3.6:l?2.4:1.6)*e));let p=da+(Rt==="ready"?Math.sin(yn*.4)*.2+(o?.95:0):0),R=((t?8.5:11)+i*(t?3.8:4.6))*(1+Xn*(t?.15:.4)),A=((t?3.6:5)+i*(t?1.7:2.1))*(1-Xn*.72);Be.copy(Ci).multiplyScalar(-R*(o?t?.95:1.15:1)).applyAxisAngle(Ni,p),Be.y+=A,Be.add($e),Be.z-=Xn*(i+(G.miss??1)),n?mn.copy(Be):(mn.x+=(Be.x-mn.x)*(1-Math.exp(-9*e)),mn.y+=(Be.y-mn.y)*(1-Math.exp(-14*e)),mn.z=Be.z);let L=tt.y(mn.x,-mn.z);if(L!=null&&mn.y<L+1.6&&(mn.y=L+1.6),wi.copy($e).addScaledVector(Ci,o?0:t?16-l*7:18-l*12),Xn>.001&&wi.lerp(Ne.set($e.x,$e.y+(t?1:-1.5),$e.z-i-(G.miss??1)),Xn),wi.y+=o?t?-i*1.1:-i*2.7:t?.4:0,Rt==="ready"&&!o&&(wi.y-=t?innerHeight<520?3:1.2:1),it.position.copy(mn),it.lookAt(wi),pt>.01){pt*=Math.exp(-6*e);let S=Math.min(1,pt)*.4;it.position.x+=S*Math.sin(yn*47+1),it.position.y+=S*Math.sin(yn*58)}it.position.y-=dr(ga,0,24,.42,e),it.rotateZ(Wt(-G.steer*.035-(G.phase==="run"?G.n.x*.12:0),-.12,.12));let x=54+Wt(G.v-20,0,45)*.4+(G.boost&&G.v>45?9:0);or+=(x-or)*(n?1:1-Math.exp(-3*e));let C=Math.tan(or*Math.PI/360);it.fov=2*Math.atan(it.aspect<1?Math.min(C*1.3,C/it.aspect*.8):it.aspect>2.2?C*.86:C)*180/Math.PI;let h=0;Rt==="ready"&&!o&&!Me("home").hidden?(it.clearViewOffset(),it.updateMatrixWorld(),Be.copy($e),Be.y-=i,Be.project(it),h=Wt(((1-Be.y)/2*innerHeight+14-Me("home").getBoundingClientRect().top)/innerHeight,0,.3)):(Rt==="ready"||Rt==="end")&&Hn&&(it.clearViewOffset(),it.updateMatrixWorld(),Be.copy($e).project(it),h=Wt(((1-Be.y)/2*innerHeight-Math.max(innerHeight*.14,(Me("sheet").offsetTop+24)/2))/innerHeight,0,.55)),sa+=(h-sa)*(n?1:1-Math.exp(-5*e)),sa>.001?it.setViewOffset(innerWidth,innerHeight,0,sa*innerHeight,innerWidth,innerHeight):it.clearViewOffset(),it.updateProjectionMatrix(),ls.position.copy(it.position),an.target.position.copy($e).addScaledVector(Ci,8),an.position.copy(an.target.position).add(Ne.set(...Je.K.sunP).normalize().multiplyScalar(90)),Me("streak").style.opacity=Rt==="run"?Wt((G.v-42)/26,0,.7):0}var gp=e=>(e=Wt(e,0,1),e*e*(3-2*e)),ui={p:lt(),axis:lt(),fwd:lt(),R:1,W:1};function br(e){let n=G.R,t=G.W;wn.set(G.n.x,G.n.y,G.n.z),G.ground||wn.set(G.n.x*.3,1,0).normalize(),ts.set(Wt(G.vx/Math.max(12,G.v),-.5,.5)*.7,0,-1).normalize(),Tt.crossVectors(ts,wn).normalize(),Ne.copy(wn),Be.crossVectors(Tt,Ne).normalize(),ns.makeBasis(Tt,Ne,Be),pi.setFromRotationMatrix(ns),e?$t.quaternion.slerp(pi,1-Math.exp(-16*e)):$t.quaternion.copy(pi);let i=Wt(dr(_a,0,30,.4,e),-.05,.07);$t.position.copy($e).addScaledVector(wn,Wt(fa.x,-.1,1)-n*i),$t.scale.set(t*(1+i*.6),n*(1-i),n*(1+i*.5)),$t.userData.spin.rotation.x=-G.spin+(e&&G.phase!=="over"?G.v/n*(zn-Jn):0),ui.p.copy($e).addScaledVector(wn,Math.max(0,fa.x)),ui.axis.copy(Tt),ui.fwd.copy(Be).negate(),ui.R=n,ui.W=t;let r=G.d>tt.len-230;for(let o of Cn){let l=o.userData.c;if(l.state===0){let p=l.d-G.d;o.visible=l.ramp?p<300&&p>-34:r&&p>-30,o.castShadow=p<60,l.far&&o.visible&&(l.far=!1,_n.setMatrixAt(l.i,ep),_n.instanceMatrix.needsUpdate=!0),l.move&&o.visible&&us(o,l),p>0&&p<l.ed+n+1.4&&e&&!o.userData.cap&&op(l)&&(fi(o,Di(l)),Nn.add(o))}else l.state===1&&o.visible&&o.position.z>it.position.z+12&&(o.visible=!1,Nn.delete(o),Ai(o));l.sign&&(l.sign.visible=l.state===0&&o.visible&&l.d>G.d&&l.d-G.d<170,l.sign.position.x=l.x)}G.loot.forEach((o,l)=>{gn.position.set(o.x,o.y,-o.d),gn.rotation.set(0,yn*3+l*.35,0),gn.scale.setScalar(o.got?0:1),gn.updateMatrix(),Je.coins.setMatrixAt(l,gn.matrix)}),G.loot.length||(Je.coins.visible=!1),Je.coins.instanceMatrix.needsUpdate=!0;for(let o of Je.signs)o.material.color.set(G.tons>=o.userData.need?8257370:16729139);for(let o of G.walls)o.state||(o.sign.visible=o.d-G.d<170&&o.d>G.d);let s=0;if(e)for(let o of Nn){let l=o.userData,p=l.c;if(p.state>1){Nn.delete(o);continue}if(!l.out){let R=Ko(o,ui,e);p.state===1&&(sp(p,R),s=Math.max(s,(.14+p.K.h*.13+va(p)*.5)*(p.ramp?1:.6)*gp(1-(Math.abs(R)-p.ed*.6)/(p.ed*.4+2))))}if((l.slam>0?$o(o,e)&&l.out:l.out)&&(Nn.delete(o),p.state===1&&(o.castShadow=!1,Math.random()<.1&&!va(p)&&o.visible))){let R=Math.random()<.5?1:-1;qn.push({m:o,c:p,v:lt(R*(6+Math.random()*4),8+Math.random()*4,-G.v*.6),w:lt(6+Math.random()*5,Ze(3),Ze(5)),hits:1,burn:0})}}dr(fa,s,55,.6,e);for(let o=qn.length-1;o>=0;o--){let l=qn[o],p=l.m;if(!p.userData.cap){qn.splice(o,1);continue}l.v.y-=25*e,p.position.addScaledVector(l.v,e);let R=l.w.length()*e;R>1e-5&&p.quaternion.premultiply(pi.setFromAxisAngle(Ne.copy(l.w).normalize(),R));let A=tt.y(p.position.x,-p.position.z);if(l.v.z<0&&-p.position.z>tt.boss-1.5&&-p.position.z<tt.boss+7&&Math.abs(p.position.x-tt.endX)<8&&p.position.y<tt.deckY+16&&(p.position.z=1.5-tt.boss,l.v.z*=-.35,l.v.x+=Ze(5),G.clang||(G.clang=!0,Le.clang()),We.spark(p.position,10,12,lt(0,3,6))),A!=null&&p.position.y<A+.5&&p.position.y>A-7&&l.v.y<0){p.position.y=A+.5,l.hits++;let L=-l.v.y;if(l.v.y*=-.34,l.v.x*=.7,l.v.z*=.72,l.w.multiplyScalar(.62),L>5&&(ir(p,.5),We.spark(p.position,7,9,Ne.copy(l.v).multiplyScalar(.5)),l.blow&&l.hits===1&&(l.burn=1.8,Le.bang(.55),We.fire(Be.copy(p.position),Ne.copy(l.v).multiplyScalar(.5).clone(),.9),l.v.y+=9)),L<2.5){qn.splice(o,1);continue}}l.burn>0&&e&&(l.burn-=e,Math.random()<.8&&We.puff(Ne.copy(p.position).add(Be.set(Ze(1),.6,Ze(1))),Be.set(Ze(1),4,0).addScaledVector(l.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&We.puff(Ne,Be.set(Ze(1),5,0).addScaledVector(l.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(p.position.z>it.position.z+14||p.position.y<tt.deckY-90||p.position.distanceToSquared(it.position)<40)&&(p.visible=!1,qn.splice(o,1),Ai(p))}if(e&&G.ground&&G.phase==="run"&&G.v>10&&(Math.random()<.35&&We.puff(Ne.copy($e).addScaledVector(Tt,(Math.random()<.5?-1:1)*t).addScaledVector(wn,-n+.3),Be.set(Ze(2),1.6,-G.v*.25),.5,.6,1.8,Je.K.snow?16777215:12167310,{a:.28}),Math.abs(G.steer)>.6&&Math.random()<.5&&We.spark(Ne.copy($e).addScaledVector(Tt,-Math.sign(G.steer)*t).addScaledVector(wn,-n+.1),2,7,Be.set(0,2,-G.v*.4))),e&&G.boost&&G.fury>.4&&G.v>30&&G.phase!=="over")for(let o of[-1,1])We.puff(Ne.copy($e).addScaledVector(Tt,o*t*1.05).addScaledVector(Be,n*.5),ei.set(o*2+Ze(1.5),Ze(1.5)+1,-G.v*.55),.32,n*.55*G.fury,n*.5*G.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&We.spark(Ne,1,8,ei);if(e&&Te.roll==="lava"&&Math.random()<.8&&We.puff(Ne.copy($e).addScaledVector(Tt,Ze(t)).addScaledVector(wn,Ze(n)),Be.set(Ze(1),2,-G.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),fp(e),cp(e),On.update(e),e)for(let o of Cn){let l=o.userData.c;if(l.kind==="police"&&!l.state&&o.visible&&l.d-G.d<110&&(yn>fr&&(fr=yn+4,Le.siren()),Math.random()<.16)){let p=Math.random()<.5?-1:1;We.puff(Ne.set(l.x+p*.4,l.y+1.8,-l.d),Be.set(0,.5,-l.go*G.vmax*.36||0),.16,1.5,2,p<0?16719920:3174655,{add:1,a:.9})}}We.update(e,tt,it.position),wt.render(bt,it)}function _p(e){let n=$u.read();if(Rt==="ready"&&(G.R+=(vp()-G.R)*Math.min(1,e*10),G.W=G.R*G.wide,G.y=tt.y(G.x,G.d)+G.R/G.n.y,Ui.set(G.x,G.y,-G.d)),Rt==="run"||Rt==="end")for(Jn+=e;Jn>=zn;){Jn-=zn,Ui.set(G.x,G.y,-G.d),G.step(ss?ss(G):n);for(let t of G.events)_s(t);G.events.length=0}if(G.phase==="over"&&Rt==="run"&&(ds+=e)>(G.near?1:1.3)&&dp(),ua+=(G.tons-ua)*Math.min(1,e*9),Kn(Me("tn"),Math.round(ua)),Rt==="run"){if(Kn(Me("purse"),xn(Te.coins+G.coins)),Kn(Me("cb"),G.combo>2?G.combo+" streak!":`${G.crushed} of ${G.total}`),G.crushed!==pa){pa=G.crushed;let t=Me("tb").firstChild,i=pa/G.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,i*100)+"%",t.querySelectorAll("s").forEach((r,s)=>{i>=[.25,.55,.8][s]&&r.classList.add("on")})}}else Kn(Me("cb"),Rt==="ready"?$i[tt.L.world]:"");Le.roll(Math.abs(G.v),G.ground,G.R,1,Rt==="run"&&G.phase!=="over",G.left!=null)}var vp=()=>Math.min(4.6,1.5*(G.tons/12)**.34),ss=null,xa=0,la=0,Li=Math.min(2,devicePixelRatio||1);function xp(e){_p(e),$e.set(G.x,G.y,-G.d),Rt!=="ready"&&$e.lerpVectors(Ui,Ne.copy($e),Jn/zn),Rr(e),br(e)}function Ar(e){if(Ii)return;requestAnimationFrame(Ar);let n=(e-xa)/1e3;xa=e;let t=Wt(n,0,.05);t<=0||(n>1/42&&n<.3?++la>50&&Li>1&&(Li=Math.max(1,Li-.25),la=0,wt.setPixelRatio(Li)):la>0&&(la-=.5),xp(t))}function wr(){let e=innerWidth||1,n=innerHeight||1;wt.setPixelRatio(Li),wt.setSize(e,n,!1),it.aspect=e/n,it.updateProjectionMatrix(),G&&(Rr(0,!0),br(0))}function As(e){e!==Ii&&(Ii=e,Le.setPaused(e),Fo(e),e?ti():(xa=performance.now(),requestAnimationFrame(Ar)))}async function Mp(){let e=Me("tons"),n=e.className,t=Me("cheer"),i=Me("hint").innerHTML,r=performance.now(),s=()=>new Promise(A=>{let L=setTimeout(A,80);requestAnimationFrame(()=>{clearTimeout(L),A()})});e.className="",Me("streak").style.opacity=.5,Ka(Me("coins")),t.textContent="Boom!",t.className="go",await s(),await s();let o=Me("sheet"),l=["roll","levels"].map(A=>`<span>${fn[A]}9</span>`).join("");o.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${Mi(60,100)}<p class="count">60%</p><p class="chips">${l}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let A of o.querySelectorAll("i,s,.main"))A.style.animationDelay="0s";o.hidden=!1,qa(18);for(let A of Me("party").children)A.style.animationDelay="-.6s";let p=e.querySelector("i"),R=e.querySelectorAll("s");p.style.display="",p.style.width="2%",await s(),await s(),p.style.width="35%",R[0].classList.add("on"),Kn(Me("cb"),"8 streak!"),t.className="bad go";for(let A=0;A<12||performance.now()-r<350;A++)if(await s(),A===5){p.style.width="90%";for(let L of R)L.classList.add("on");t.className="mult go"}o.hidden=!0,o.textContent="",Me("party").textContent="",t.className="",t.textContent="",Me("coins").classList.remove("bump"),Me("streak").style.opacity=0,Me("tb").innerHTML=Mi(0,G.total),Kn(Me("cb"),$i[tt.L.world]),e.className=n,Me("hint").innerHTML=i}Xt.onPause(()=>As(!0));Xt.onResume(()=>As(!1));Le.setEnabled(Xt.audioOn());Xt.onAudio(e=>Le.setEnabled(e));addEventListener("resize",wr);wr();wt.setClearColor(11130588);wt.clear();Xt.firstFrame();Promise.all([Xt.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{Te={...Te,...e,up:{...Te.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Te.t?Math.min(8,(Date.now()-Te.t)/36e5):0,t=Math.floor(n*(20+Te.lv*12+Te.up.money*14));ko(),Le.prepare(),We=Qo(bt),On=jo(bt),_r(),gr(Te.lv),wr(),n>.25&&t>0&&(Te.coins+=t,ti(),Ma(),xr(),Tr(),vn(`Your scrapyard earned ${xn(t)} coins`,"It keeps working while you are away")),await Mp(),xa=performance.now(),Ii||requestAnimationFrame(Ar),Me("loading").remove(),Xt.ready()});Me("rolls").innerHTML=`${fn.roll}Rolls<i class="new" hidden></i>`;Me("levels").innerHTML=`${fn.levels}Levels`;Me("swipe").innerHTML=fn.hand;})();
