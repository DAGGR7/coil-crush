(()=>{var us=Object.create;var Rr=Object.defineProperty;var ps=Object.getOwnPropertyDescriptor;var hs=Object.getOwnPropertyNames;var ms=Object.getPrototypeOf,_s=Object.prototype.hasOwnProperty;var gs=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var vs=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of hs(n))!_s.call(e,r)&&r!==t&&Rr(e,r,{get:()=>n[r],enumerable:!(a=ps(n,r))||a.enumerable});return e};var Ar=(e,n,t)=>(t=e!=null?us(ms(e)):{},vs(n||!e||!e.__esModule?Rr(t,"default",{value:e,enumerable:!0}):t,e));var ha=gs((Ju,br)=>{br.exports=__three});var i=Ar(ha(),1),u=Ar(ha(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kr(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function xs(e){let n=new WeakMap;function t(p,T){let y=p.array,C=p.usage,x=y.byteLength,L=e.createBuffer();e.bindBuffer(T,L),e.bufferData(T,y,C),p.onUploadCallback();let g;if(y instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)g=e.HALF_FLOAT;else if(y instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(y instanceof Int16Array)g=e.SHORT;else if(y instanceof Uint32Array)g=e.UNSIGNED_INT;else if(y instanceof Int32Array)g=e.INT;else if(y instanceof Int8Array)g=e.BYTE;else if(y instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:L,type:g,bytesPerElement:y.BYTES_PER_ELEMENT,version:p.version,size:x}}function a(p,T,y){let C=T.array,x=T.updateRanges;if(e.bindBuffer(y,p),x.length===0)e.bufferSubData(y,0,C);else{x.sort(r);let L=0;for(let g=1;g<x.length;g++){let A=x[L],d=x[g];d.start<=A.start+A.count+1?A.count=Math.max(A.count,d.start+d.count-A.start):(++L,x[L]=d)}x.length=L+1;for(let g=0,A=x.length;g<A;g++){let d=x[g];e.bufferSubData(y,d.start*C.BYTES_PER_ELEMENT,C,d.start,d.count)}T.clearUpdateRanges()}T.onUploadCallback()}function r(p,T){return p.start-T.start}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);let T=n.get(p);T&&(e.deleteBuffer(T.buffer),n.delete(p))}function f(p,T){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let C=n.get(p);(!C||C.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let y=n.get(p);if(y===void 0)n.set(p,t(p,T));else if(y.version<p.version){if(y.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(y.buffer,p,T),y.version=p.version}}return{get:o,remove:s,update:f}}var Ss=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Es=`#ifdef USE_ALPHAHASH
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
#endif`,Ms=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ts=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,As=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bs=`#ifdef USE_AOMAP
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
#endif`,ws=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ys=`#ifdef USE_BATCHING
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
#endif`,Cs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ls=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ps=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ds=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Is=`#ifdef USE_IRIDESCENCE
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
#endif`,Us=`#ifdef USE_BUMPMAP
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
#endif`,Ns=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Os=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ks=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zs=`#define PI 3.141592653589793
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
} // validated`,Ws=`vec3 transformedNormal = objectNormal;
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
#endif`,Xs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ys=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ks=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$s="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qs=`#ifdef USE_ENVMAP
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
#endif`,js=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Js=`#ifdef USE_ENVMAP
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
#endif`,el=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tl=`#ifdef USE_ENVMAP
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
#endif`,nl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,il=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,al=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ol=`#ifdef USE_GRADIENTMAP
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
}`,sl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ll=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dl=`#ifdef USE_ANISOTROPY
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
#endif`,ul=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_l=`PhysicalMaterial material;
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
#endif`,gl=`uniform sampler2D dfgLUT;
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
}`,vl=`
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
#endif`,xl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,El=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Al=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cl=`#if defined( USE_POINTS_UV )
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
#endif`,Ll=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Il=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ul=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nl=`#ifdef USE_MORPHTARGETS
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
#endif`,Fl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ol=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kl=`#ifdef USE_NORMALMAP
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
#endif`,zl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ql=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$l=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ql=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ec=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ic=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ac=`float getShadowMask() {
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
}`,rc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oc=`#ifdef USE_SKINNING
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
#endif`,sc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lc=`#ifdef USE_SKINNING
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
#endif`,cc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pc=`#ifdef USE_TRANSMISSION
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
#endif`,hc=`#ifdef USE_TRANSMISSION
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
#endif`,mc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sc=`uniform sampler2D t2D;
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
}`,Ec=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mc=`uniform float backgroundBlurriness;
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
}`,Tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ac=`#include <common>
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
}`,bc=`#if DEPTH_PACKING == 3200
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
}`,wc=`#define DISTANCE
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
}`,yc=`#define DISTANCE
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
}`,Cc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pc=`uniform float scale;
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
}`,Dc=`uniform vec3 diffuse;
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
}`,Ic=`#include <common>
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
}`,Uc=`uniform vec3 diffuse;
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
}`,Nc=`#define LAMBERT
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
}`,Fc=`#define LAMBERT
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
}`,Oc=`#define MATCAP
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
}`,Bc=`#define MATCAP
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
}`,Hc=`#define NORMAL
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
}`,Gc=`#define NORMAL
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
}`,Vc=`#define PHONG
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
}`,kc=`#define PHONG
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
}`,zc=`#define STANDARD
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
}`,Wc=`#define STANDARD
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
}`,Xc=`#define TOON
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
}`,qc=`#define TOON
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
}`,Yc=`uniform float size;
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
}`,Kc=`uniform vec3 diffuse;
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
}`,$c=`#include <common>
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
}`,Zc=`uniform vec3 color;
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
}`,Qc=`uniform float rotation;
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
}`,jc=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Ss,alphahash_pars_fragment:Es,alphamap_fragment:Ms,alphamap_pars_fragment:Ts,alphatest_fragment:Rs,alphatest_pars_fragment:As,aomap_fragment:bs,aomap_pars_fragment:ws,batching_pars_vertex:ys,batching_vertex:Cs,begin_vertex:Ls,beginnormal_vertex:Ps,bsdfs:Ds,iridescence_fragment:Is,bumpmap_pars_fragment:Us,clipping_planes_fragment:Ns,clipping_planes_pars_fragment:Fs,clipping_planes_pars_vertex:Os,clipping_planes_vertex:Bs,color_fragment:Hs,color_pars_fragment:Gs,color_pars_vertex:Vs,color_vertex:ks,common:zs,defaultnormal_vertex:Ws,displacementmap_pars_vertex:Xs,displacementmap_vertex:qs,emissivemap_fragment:Ys,emissivemap_pars_fragment:Ks,colorspace_fragment:$s,colorspace_pars_fragment:Zs,envmap_fragment:Qs,envmap_common_pars_fragment:js,envmap_pars_fragment:Js,envmap_pars_vertex:el,envmap_physical_pars_fragment:dl,envmap_vertex:tl,fog_vertex:nl,fog_pars_vertex:il,fog_fragment:al,fog_pars_fragment:rl,gradientmap_pars_fragment:ol,lightmap_pars_fragment:sl,lights_lambert_fragment:ll,lights_lambert_pars_fragment:cl,lights_pars_begin:fl,lights_toon_fragment:ul,lights_toon_pars_fragment:pl,lights_phong_fragment:hl,lights_phong_pars_fragment:ml,lights_physical_fragment:_l,lights_physical_pars_fragment:gl,lights_fragment_begin:vl,lights_fragment_maps:xl,lights_fragment_end:Sl,lightprobes_pars_fragment:El,logdepthbuf_fragment:Ml,logdepthbuf_pars_fragment:Tl,logdepthbuf_pars_vertex:Rl,logdepthbuf_vertex:Al,map_fragment:bl,map_pars_fragment:wl,map_particle_fragment:yl,map_particle_pars_fragment:Cl,metalnessmap_fragment:Ll,metalnessmap_pars_fragment:Pl,morphinstance_vertex:Dl,morphcolor_vertex:Il,morphnormal_vertex:Ul,morphtarget_pars_vertex:Nl,morphtarget_vertex:Fl,normal_fragment_begin:Ol,normal_fragment_maps:Bl,normal_pars_fragment:Hl,normal_pars_vertex:Gl,normal_vertex:Vl,normalmap_pars_fragment:kl,clearcoat_normal_fragment_begin:zl,clearcoat_normal_fragment_maps:Wl,clearcoat_pars_fragment:Xl,iridescence_pars_fragment:ql,opaque_fragment:Yl,packing:Kl,premultiplied_alpha_fragment:$l,project_vertex:Zl,dithering_fragment:Ql,dithering_pars_fragment:jl,roughnessmap_fragment:Jl,roughnessmap_pars_fragment:ec,shadowmap_pars_fragment:tc,shadowmap_pars_vertex:nc,shadowmap_vertex:ic,shadowmask_pars_fragment:ac,skinbase_vertex:rc,skinning_pars_vertex:oc,skinning_vertex:sc,skinnormal_vertex:lc,specularmap_fragment:cc,specularmap_pars_fragment:fc,tonemapping_fragment:dc,tonemapping_pars_fragment:uc,transmission_fragment:pc,transmission_pars_fragment:hc,uv_pars_fragment:mc,uv_pars_vertex:_c,uv_vertex:gc,worldpos_vertex:vc,background_vert:xc,background_frag:Sc,backgroundCube_vert:Ec,backgroundCube_frag:Mc,cube_vert:Tc,cube_frag:Rc,depth_vert:Ac,depth_frag:bc,distance_vert:wc,distance_frag:yc,equirect_vert:Cc,equirect_frag:Lc,linedashed_vert:Pc,linedashed_frag:Dc,meshbasic_vert:Ic,meshbasic_frag:Uc,meshlambert_vert:Nc,meshlambert_frag:Fc,meshmatcap_vert:Oc,meshmatcap_frag:Bc,meshnormal_vert:Hc,meshnormal_frag:Gc,meshphong_vert:Vc,meshphong_frag:kc,meshphysical_vert:zc,meshphysical_frag:Wc,meshtoon_vert:Xc,meshtoon_frag:qc,points_vert:Yc,points_frag:Kc,shadow_vert:$c,shadow_frag:Zc,sprite_vert:Qc,sprite_frag:jc},oi=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),f=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=f,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},Pi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=yr(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wr(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Di(e,n,t){return new oi(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function Zn(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:Ge.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function wr(e){return Zn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yr(e){return Zn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jc=256,Cr=256,ef=512,ga=class{constructor(n){this._cubeMapGenerator=new Pi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),Jc),f=Math.min(2*s,Cr),p=2/f,T=2/s,y=Math.max(Math.sqrt(Math.max(o*o-T*T/3-p*p/6,0)),.25*T);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=Di(s,!1,!1),a.texture.minFilter=i.LinearFilter);let C=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=tf());let x=this._blurMaterial.uniforms;return x.envMap.value=C.texture,x.falloff.value=-.5/(y*y),x.level.value=Math.log2(C.width/f),x.sourceSize.value=f,x.radius.value=s>16?Math.ceil(4*y/p):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),Cr),ef);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Di(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function tf(){return Zn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},ln={basic:{uniforms:(0,i.mergeUniforms)([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([ge.common,ge.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([ge.lights,ge.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ln.physical={uniforms:(0,i.mergeUniforms)([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Ci={r:0,b:0,g:0},nf=new i.Matrix4,$r=new i.Matrix3;$r.set(-1,0,0,0,1,0,0,0,1);function af(e,n,t,a,r,o){let s=new i.Color(0),f=r===!0?0:1,p,T,y=null,C=0,x=null,L=new WeakMap,g=null;function A(P){let M=P.isScene===!0?P.background:null;if(M&&M.isTexture){let l=M.mapping;(l===i.CubeReflectionMapping||l===i.CubeRefractionMapping||l===i.EquirectangularReflectionMapping||l===i.EquirectangularRefractionMapping)&&P.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(P):M=n.get(M)}return M}function d(P){let M=P.background,l=L.get(P);l===void 0&&(l={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){l.texture.removeEventListener("dispose",l.onTextureDispose),l.texture=null,l.renderTarget.dispose(),l.renderTarget=null}},L.set(P,l));let _=P.backgroundBlurriness;if(l.texture!==M||l.version!==M.pmremVersion||l.blurriness!==_){let E=M.image;if(!(E&&(M.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new ga(e)),l.renderTarget=g.fromTexture(M,_,l.renderTarget),l.texture!==M&&(l.texture!==null&&l.texture.removeEventListener("dispose",l.onTextureDispose),M.addEventListener("dispose",l.onTextureDispose),l.texture=M),l.version=M.pmremVersion,l.blurriness=_}return l.renderTarget.texture}function c(P){let M=!1,l=A(P);l===null?N(s,f):l&&l.isColor&&(N(l,1),M=!0);let _=e.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(P,M){let l=A(M);l&&l.isCubeTexture?(T===void 0&&(T=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),T.geometry.deleteAttribute("uv"),T.onBeforeRender=function(_,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(T.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(T)),T.material.uniforms.envMap.value=l,T.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,T.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,T.material.uniforms.backgroundRotation.value.setFromMatrix4(nf.makeRotationFromEuler(M.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&T.material.uniforms.backgroundRotation.value.premultiply($r),T.material.toneMapped=i.ColorManagement.getTransfer(l.colorSpace)!==i.SRGBTransfer,(y!==l||C!==l.version||x!==e.toneMapping)&&(T.material.needsUpdate=!0,y=l,C=l.version,x=e.toneMapping),T.layers.enableAll(),P.unshift(T,T.geometry,T.material,0,0,null)):l&&l.isTexture&&(p===void 0&&(p=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=l,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.toneMapped=i.ColorManagement.getTransfer(l.colorSpace)!==i.SRGBTransfer,l.matrixAutoUpdate===!0&&l.updateMatrix(),p.material.uniforms.uvTransform.value.copy(l.matrix),(y!==l||C!==l.version||x!==e.toneMapping)&&(p.material.needsUpdate=!0,y=l,C=l.version,x=e.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null))}function N(P,M){P.getRGB(Ci,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Ci.r,Ci.g,Ci.b,M,o)}function I(){T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),L=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return s},setClearColor:function(P,M=1){s.set(P),f=M,N(s,f)},getClearAlpha:function(){return f},setClearAlpha:function(P){f=P,N(s,f)},render:c,addToRenderList:v,dispose:I}}function rf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=x(null),o=r,s=!1;function f(D,w,b,O,H){let X=!1,F=C(D,O,b,w);o!==F&&(o=F,T(o.object)),X=L(D,O,b,H),X&&g(D,O,b,H),H!==null&&n.update(H,e.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,I(D,w,b,O),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(H).buffer))}function p(){return e.createVertexArray()}function T(D){return e.bindVertexArray(D)}function y(D){return e.deleteVertexArray(D)}function C(D,w,b,O){let H=O.wireframe===!0,X=a[w.id];X===void 0&&(X={},a[w.id]=X);let F=D.isInstancedMesh===!0?D.id:0,$=X[F];$===void 0&&($={},X[F]=$);let K=$[b.id];K===void 0&&(K={},$[b.id]=K);let Y=K[H];return Y===void 0&&(Y=x(p()),K[H]=Y),Y}function x(D){let w=[],b=[],O=[];for(let H=0;H<t;H++)w[H]=0,b[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:b,attributeDivisors:O,object:D,attributes:{},index:null}}function L(D,w,b,O){let H=o.attributes,X=w.attributes,F=0,$=b.getAttributes();for(let K in $)if($[K].location>=0){let Q=H[K],se=X[K];if(se===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),Q===void 0||Q.attribute!==se||se&&Q.data!==se.data)return!0;F++}return o.attributesNum!==F||o.index!==O}function g(D,w,b,O){let H={},X=w.attributes,F=0,$=b.getAttributes();for(let K in $)if($[K].location>=0){let Q=X[K];Q===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let se={};se.attribute=Q,Q&&Q.data&&(se.data=Q.data),H[K]=se,F++}o.attributes=H,o.attributesNum=F,o.index=O}function A(){let D=o.newAttributes;for(let w=0,b=D.length;w<b;w++)D[w]=0}function d(D){c(D,0)}function c(D,w){let b=o.newAttributes,O=o.enabledAttributes,H=o.attributeDivisors;b[D]=1,O[D]===0&&(e.enableVertexAttribArray(D),O[D]=1),H[D]!==w&&(e.vertexAttribDivisor(D,w),H[D]=w)}function v(){let D=o.newAttributes,w=o.enabledAttributes;for(let b=0,O=w.length;b<O;b++)w[b]!==D[b]&&(e.disableVertexAttribArray(b),w[b]=0)}function N(D,w,b,O,H,X,F){F===!0?e.vertexAttribIPointer(D,w,b,H,X):e.vertexAttribPointer(D,w,b,O,H,X)}function I(D,w,b,O){A();let H=O.attributes,X=b.getAttributes(),F=w.defaultAttributeValues;for(let $ in X){let K=X[$];if(K.location>=0){let Y=H[$];if(Y===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let Q=Y.normalized,se=Y.itemSize,ye=n.get(Y);if(ye===void 0)continue;let V=ye.buffer,re=ye.type,Ee=ye.bytesPerElement,Le=re===e.INT||re===e.UNSIGNED_INT||Y.gpuType===i.IntType;if(Y.isInterleavedBufferAttribute){let Se=Y.data,Oe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ht=Y.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ie=0;Ie<K.locationSize;Ie++)c(K.location+Ie,Se.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ie=0;Ie<K.locationSize;Ie++)d(K.location+Ie);e.bindBuffer(e.ARRAY_BUFFER,V);for(let Ie=0;Ie<K.locationSize;Ie++)N(K.location+Ie,se/K.locationSize,re,Q,Oe*Ee,(ht+se/K.locationSize*Ie)*Ee,Le)}else{if(Y.isInstancedBufferAttribute){for(let Se=0;Se<K.locationSize;Se++)c(K.location+Se,Y.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Se=0;Se<K.locationSize;Se++)d(K.location+Se);e.bindBuffer(e.ARRAY_BUFFER,V);for(let Se=0;Se<K.locationSize;Se++)N(K.location+Se,se/K.locationSize,re,Q,se*Ee,se/K.locationSize*Se*Ee,Le)}}else if(F!==void 0){let Q=F[$];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(K.location,Q);break;case 3:e.vertexAttrib3fv(K.location,Q);break;case 4:e.vertexAttrib4fv(K.location,Q);break;default:e.vertexAttrib1fv(K.location,Q)}}}}v()}function P(){E();for(let D in a){let w=a[D];for(let b in w){let O=w[b];for(let H in O){let X=O[H];for(let F in X)y(X[F].object),delete X[F];delete O[H]}}delete a[D]}}function M(D){if(a[D.id]===void 0)return;let w=a[D.id];for(let b in w){let O=w[b];for(let H in O){let X=O[H];for(let F in X)y(X[F].object),delete X[F];delete O[H]}}delete a[D.id]}function l(D){for(let w in a){let b=a[w];for(let O in b){let H=b[O];if(H[D.id]===void 0)continue;let X=H[D.id];for(let F in X)y(X[F].object),delete X[F];delete H[D.id]}}}function _(D){for(let w in a){let b=a[w],O=D.isInstancedMesh===!0?D.id:0,H=b[O];if(H!==void 0){for(let X in H){let F=H[X];for(let $ in F)y(F[$].object),delete F[$];delete H[X]}delete b[O],Object.keys(b).length===0&&delete a[w]}}}function E(){S(),s=!0,o!==r&&(o=r,T(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:f,reset:E,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:l,initAttributes:A,enableAttribute:d,disableUnusedAttributes:v}}function of(e,n,t){let a;function r(p){a=p}function o(p,T){e.drawArrays(a,p,T),t.update(T,a,1)}function s(p,T,y){y!==0&&(e.drawArraysInstanced(a,p,T,y),t.update(T,a,y))}function f(p,T,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,T,0,y);let x=0;for(let L=0;L<y;L++)x+=T[L];t.update(x,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=f}function sf(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let l=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(l){return!(l!==i.RGBAFormat&&a.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(l){let _=l===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==i.UnsignedByteType&&l!==i.FloatType&&!_&&a.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let T=t.precision!==void 0?t.precision:"highp",y=p(T);y!==T&&((0,i.warn)("WebGLRenderer:",T,"not supported, using",y,"instead."),T=y);let C=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let L=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),I=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:f,precision:T,logarithmicDepthBuffer:x,reversedDepthBuffer:C,maxTextures:L,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:v,maxVaryings:N,maxFragmentUniforms:I,maxSamples:P,samples:M}}function lf(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,f=new i.Matrix3,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(C,x){let L=C.length!==0||x||a!==0||r;return r=x,a=C.length,L},this.beginShadows=function(){o=!0,y(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(C,x){t=y(C,x,0)},this.setState=function(C,x,L){let g=C.clippingPlanes,A=C.clipIntersection,d=C.clipShadows,c=e.get(C);if(!r||g===null||g.length===0||o&&!d)o?y(null):T();else{let v=o?0:a,N=v*4,I=c.clippingState||null;p.value=I,I=y(g,x,N,L);for(let P=0;P!==N;++P)I[P]=t[P];c.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=v}};function T(){p.value!==t&&(p.value=t,p.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function y(C,x,L,g){let A=C!==null?C.length:0,d=null;if(A!==0){if(d=p.value,g!==!0||d===null){let c=L+A*4,v=x.matrixWorldInverse;f.getNormalMatrix(v),(d===null||d.length<c)&&(d=new Float32Array(c));for(let N=0,I=L;N!==A;++N,I+=4)s.copy(C[N]).applyMatrix4(v,f),s.normal.toArray(d,I),d[I+3]=s.constant}p.value=d,p.needsUpdate=!0}return n.numPlanes=A,n.numIntersection=0,d}}var Lr=256,cf=3,ff=20,Zr=256,Qr=16,df=3,uf=new i.Vector3,pf=new i.Color,$n=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:f=uf}=o,p=this._renderer;this._setSize(s);let T=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);let C=p.autoClear,x=p.autoClearColor,L=p.autoClearDepth,g=p.autoClearStencil,A=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,A===null&&(n.background=p.getClearColor(pf));let d=new i.CubeCamera(a,r,y);return d.position.copy(f),d.update(p,n),p.autoClear=C,p.autoClearColor=x,p.autoClearDepth=L,p.autoClearStencil=g,n.background=A,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(T,t)),this._applyPMREM(T),T}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Lr,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?Lr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=Di(n,!1,!1),a=Math.log2(n)-cf;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Di(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=hf(),this._integrationMaterial=mf());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Qr);for(let s=0;s<=a;s++){let f=e.lodToRoughness(s,a);if(s>a-df)o.roughness.value=f,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let p=f>0?Math.log2(t)+.5*Math.log2(6/(Zr*Math.pow(f,4)))+.5:0;r.roughness.value=f,r.lodBias.value=p,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=_f());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function hf(){return Zn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zr}u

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
	`)}function mf(){return Zn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qr}},`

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
	`)}function _f(){return Zn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ff}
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
	`)}function gf(e){let n=new WeakMap,t=new WeakMap,a=null;function r(x,L=!1){return x==null?null:L?s(x):o(x)}function o(x){if(x&&x.isTexture){let L=x.mapping;if(L===i.EquirectangularReflectionMapping||L===i.EquirectangularRefractionMapping)if(n.has(x)){let g=n.get(x).texture;return f(g,x.mapping)}else{let g=x.image;if(g&&g.height>0){let A=new oi(g.height);return A.fromEquirectangularTexture(e,x),n.set(x,A),x.addEventListener("dispose",T),f(A.texture,x.mapping)}else return null}}return x}function s(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let L=x.mapping,g=L===i.EquirectangularReflectionMapping||L===i.EquirectangularRefractionMapping,A=L===i.CubeReflectionMapping||L===i.CubeRefractionMapping;if(g||A){let d=t.get(x),c=d!==void 0?d.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==c)return a===null&&(a=new $n(e)),d=g?a.fromEquirectangular(x,d):a.fromCubemap(x,d),d.texture.pmremVersion=x.pmremVersion,t.set(x,d),d.texture;if(d!==void 0)return d.texture;{let v=x.image;return g&&v&&v.height>0||A&&v&&p(v)?(a===null&&(a=new $n(e)),d=g?a.fromEquirectangular(x):a.fromCubemap(x),d.texture.pmremVersion=x.pmremVersion,t.set(x,d),x.addEventListener("dispose",y),d.texture):null}}}return x}function f(x,L){return L===i.EquirectangularReflectionMapping?x.mapping=i.CubeReflectionMapping:L===i.EquirectangularRefractionMapping&&(x.mapping=i.CubeRefractionMapping),x}function p(x){let L=0,g=6;for(let A=0;A<g;A++)x[A]!==void 0&&L++;return L===g}function T(x){let L=x.target;L.removeEventListener("dispose",T);let g=n.get(L);g!==void 0&&(n.delete(L),g.dispose())}function y(x){let L=x.target;L.removeEventListener("dispose",y);let g=t.get(L);g!==void 0&&(t.delete(L),g.dispose())}function C(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:C}}function vf(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function xf(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(g=>delete r[g]);function f(g){p(g.target)}function p(g){g.index!==null&&n.remove(g.index);for(let d in g.attributes)n.remove(g.attributes[d]);g.removeEventListener("dispose",f),delete r[g.id],s.unregister(g);let A=o.get(g);A&&(n.remove(A),o.delete(g)),a.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function T(g,A){return r[A.id]!==void 0||(A.addEventListener("dispose",f),r[A.id]=new WeakRef(A),s.register(A,A.id,A),t.memory.geometries++),A}function y(g){let A=g.attributes;for(let d in A)n.update(A[d],e.ARRAY_BUFFER)}function C(g){let A=g.index,d=g.attributes.position,c=0;if(d===void 0)return;let v=A!==null?A.count:d.count-1,N=d.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,I=new N(Math.ceil(v/3)*6,1),P=I.array;if(A!==null){let l=A.array;c=A.version;for(let _=0,E=0;_<v;_+=3){let S=l[_+0],D=l[_+1],w=l[_+2];P[E++]=S,P[E++]=D,P[E++]=D,P[E++]=w,P[E++]=w,P[E++]=S}}else{c=d.version;for(let l=0,_=0;l<v;l+=3){let E=l+0,S=l+1,D=l+2;P[_++]=E,P[_++]=S,P[_++]=S,P[_++]=D,P[_++]=D,P[_++]=E}}I.version=c;let M=o.get(g);M&&n.remove(M),o.set(g,I)}function x(g){let A=o.get(g);if(A){let d=g.index;d!==null&&A.version<d.version&&C(g)}else C(g);return o.get(g)}function L(){for(let g in r){let A=r[g].deref();A!==void 0&&p(A)}}return{get:T,update:y,getWireframeAttribute:x,dispose:L}}function Sf(e,n,t){let a;function r(C){a=C}let o,s;function f(C){o=C.type,s=C.bytesPerElement}function p(C,x){e.drawElements(a,x,o,C*s),t.update(x,a,1)}function T(C,x,L){L!==0&&(e.drawElementsInstanced(a,x,o,C*s,L),t.update(x,a,L))}function y(C,x,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,x,0,o,C,0,L);let A=0;for(let d=0;d<L;d++)A+=x[d];t.update(A,a,1)}this.setMode=r,this.setIndex=f,this.render=p,this.renderInstances=T,this.renderMultiDraw=y}function Ef(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,f){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=f*(o/3);break;case e.LINES:t.lines+=f*(o/2);break;case e.LINE_STRIP:t.lines+=f*(o-1);break;case e.LINE_LOOP:t.lines+=f*o;break;case e.POINTS:t.points+=f*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function Mf(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,f,p){let T=s.morphTargetInfluences,y=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,C=y!==void 0?y.length:0,x=a.get(f);if(x===void 0||x.count!==C){let E=function(){l.dispose(),a.delete(f),f.removeEventListener("dispose",E)};x!==void 0&&x.texture.dispose();let L=f.morphAttributes.position!==void 0,g=f.morphAttributes.normal!==void 0,A=f.morphAttributes.color!==void 0,d=f.morphAttributes.position||[],c=f.morphAttributes.normal||[],v=f.morphAttributes.color||[],N=0;L===!0&&(N=1),g===!0&&(N=2),A===!0&&(N=3);let I=f.attributes.position.count*N,P=1;I>n.maxTextureSize&&(P=Math.ceil(I/n.maxTextureSize),I=n.maxTextureSize);let M=new Float32Array(I*P*4*C),l=new i.DataArrayTexture(M,I,P,C);l.type=i.FloatType,l.needsUpdate=!0;let _=N*4;for(let S=0;S<C;S++){let D=d[S],w=c[S],b=v[S],O=I*P*4*S;for(let H=0;H<D.count;H++){let X=H*_;L===!0&&(r.fromBufferAttribute(D,H),M[O+X+0]=r.x,M[O+X+1]=r.y,M[O+X+2]=r.z,M[O+X+3]=0),g===!0&&(r.fromBufferAttribute(w,H),M[O+X+4]=r.x,M[O+X+5]=r.y,M[O+X+6]=r.z,M[O+X+7]=0),A===!0&&(r.fromBufferAttribute(b,H),M[O+X+8]=r.x,M[O+X+9]=r.y,M[O+X+10]=r.z,M[O+X+11]=b.itemSize===4?r.w:1)}}x={count:C,texture:l,size:new i.Vector2(I,P)},a.set(f,x),f.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let L=0;for(let A=0;A<T.length;A++)L+=T[A];let g=f.morphTargetsRelative?1:1-L;p.getUniforms().setValue(e,"morphTargetBaseInfluence",g),p.getUniforms().setValue(e,"morphTargetInfluences",T)}p.getUniforms().setValue(e,"morphTargetsTexture",x.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:o}}function Tf(e,n,t,a,r){let o=new WeakMap;function s(T){let y=r.render.frame,C=T.geometry,x=n.get(T,C);if(o.get(x)!==y&&(n.update(x),o.set(x,y)),T.isInstancedMesh&&(T.hasEventListener("dispose",p)===!1&&T.addEventListener("dispose",p),o.get(T)!==y&&(t.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&t.update(T.instanceColor,e.ARRAY_BUFFER),o.set(T,y))),T.isSkinnedMesh){let L=T.skeleton;o.get(L)!==y&&(L.update(),o.set(L,y))}return x}function f(){o=new WeakMap}function p(T){let y=T.target;y.removeEventListener("dispose",p),a.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:s,dispose:f}}var Rf={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function Af(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,T=null,y=new i.BufferGeometry;y.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let C=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new i.Mesh(y,C),L=new i.OrthographicCamera(-1,1,1,-1,0,1),g=null,A=null,d=!1,c,v=null,N=[],I=!1,P=performance.now();this.setSize=function(M,l){s.setSize(M,l),f!==null&&f.setSize(M,l),p!==null&&p.setSize(M,l);for(let _=0;_<N.length;_++){let E=N[_];E.setSize&&E.setSize(M,l)}},this.setEffects=function(M){N=M,I=N.length>0&&N[0].isRenderPass===!0;let l=s.width,_=s.height;N.length>0&&f===null&&(f=new i.WebGLRenderTarget(l,_,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),p=new i.WebGLRenderTarget(l,_,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&N.some(S=>S.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&T===null&&(T=new i.DepthTexture(l,_),o===!0&&(T.format=i.DepthStencilFormat,T.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=E?T:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let S=0;S<N.length;S++){let D=N[S];D.setSize&&D.setSize(l,_),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(T)}},this.begin=function(M,l){if(d||M.toneMapping===i.NoToneMapping&&N.length===0)return!1;if(v=l,l!==null){let _=l.width,E=l.height;(s.width!==_||s.height!==E)&&this.setSize(_,E)}return I===!1&&M.setRenderTarget(s),c=M.toneMapping,M.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return I},this.end=function(M){M.toneMapping=c,d=!0;let l=performance.now(),_=(l-P)/1e3;P=l;let E=s,S=f;for(let D=0;D<N.length;D++){let w=N[D];w.enabled!==!1&&(w.render(M,S,E,_),w.needsSwap!==!1&&(E=S,S=S===f?p:f))}if(g!==M.outputColorSpace||A!==M.toneMapping){g=M.outputColorSpace,A=M.toneMapping,C.defines={},i.ColorManagement.getTransfer(g)===i.SRGBTransfer&&(C.defines.SRGB_TRANSFER="");let D=Rf[A];D&&(C.defines[D]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(v),M.render(x,L),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),T!==null&&T.dispose(),y.dispose(),C.dispose()}}var jr=new i.Texture,Jr=new i.DepthTexture(1,1),eo=new i.CubeDepthTexture(1),to=new i.DataArrayTexture,no=new i.Data3DTexture,io=new i.CubeTexture,Pr=[],Dr=[],Ir=new Float32Array(16),Ur=new Float32Array(9),Nr=new Float32Array(4);function Qn(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=Pr[r];if(o===void 0&&(o=new Float32Array(r),Pr[r]=o),n!==0){a.toArray(o,0);for(let s=1,f=0;s!==n;++s)f+=t,e[s].toArray(o,f)}return o}function Tt(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function Rt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function Ui(e,n){let t=Dr[n];t===void 0&&(t=new Int32Array(n),Dr[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function bf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function wf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2fv(this.addr,n),Rt(t,n)}}function yf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Tt(t,n))return;e.uniform3fv(this.addr,n),Rt(t,n)}}function Cf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4fv(this.addr,n),Rt(t,n)}}function Lf(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Tt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Rt(t,n)}else{if(Tt(t,a))return;Nr.set(a),e.uniformMatrix2fv(this.addr,!1,Nr),Rt(t,a)}}function Pf(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Tt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Rt(t,n)}else{if(Tt(t,a))return;Ur.set(a),e.uniformMatrix3fv(this.addr,!1,Ur),Rt(t,a)}}function Df(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Tt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Rt(t,n)}else{if(Tt(t,a))return;Ir.set(a),e.uniformMatrix4fv(this.addr,!1,Ir),Rt(t,a)}}function If(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Uf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2iv(this.addr,n),Rt(t,n)}}function Nf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Tt(t,n))return;e.uniform3iv(this.addr,n),Rt(t,n)}}function Ff(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4iv(this.addr,n),Rt(t,n)}}function Of(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Bf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2uiv(this.addr,n),Rt(t,n)}}function Hf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Tt(t,n))return;e.uniform3uiv(this.addr,n),Rt(t,n)}}function Gf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4uiv(this.addr,n),Rt(t,n)}}function Ni(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function Vf(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=Ni(Jr):o=jr,t.setTexture2D(n||o,r)}function kf(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||no,r)}function zf(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Ni(eo):o=io,t.setTextureCube(n||o,r)}function Wf(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||to,r)}function Xf(e){switch(e){case 5126:return bf;case 35664:return wf;case 35665:return yf;case 35666:return Cf;case 35674:return Lf;case 35675:return Pf;case 35676:return Df;case 5124:case 35670:return If;case 35667:case 35671:return Uf;case 35668:case 35672:return Nf;case 35669:case 35673:return Ff;case 5125:return Of;case 36294:return Bf;case 36295:return Hf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Vf;case 35679:case 36299:case 36307:return kf;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return Wf}}function qf(e,n){e.uniform1fv(this.addr,n)}function Yf(e,n){let t=Qn(n,this.size,2);e.uniform2fv(this.addr,t)}function Kf(e,n){let t=Qn(n,this.size,3);e.uniform3fv(this.addr,t)}function $f(e,n){let t=Qn(n,this.size,4);e.uniform4fv(this.addr,t)}function Zf(e,n){let t=Qn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Qf(e,n){let t=Qn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function jf(e,n){let t=Qn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Jf(e,n){e.uniform1iv(this.addr,n)}function ed(e,n){e.uniform2iv(this.addr,n)}function td(e,n){e.uniform3iv(this.addr,n)}function nd(e,n){e.uniform4iv(this.addr,n)}function id(e,n){e.uniform1uiv(this.addr,n)}function ad(e,n){e.uniform2uiv(this.addr,n)}function rd(e,n){e.uniform3uiv(this.addr,n)}function od(e,n){e.uniform4uiv(this.addr,n)}function sd(e,n,t){let a=this.cache,r=n.length,o=Ui(t,r);Tt(a,o)||(e.uniform1iv(this.addr,o),Rt(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=Ni(Jr):s=jr;for(let f=0;f!==r;++f)t.setTexture2D(n[f]||s,o[f])}function ld(e,n,t){let a=this.cache,r=n.length,o=Ui(t,r);Tt(a,o)||(e.uniform1iv(this.addr,o),Rt(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||no,o[s])}function cd(e,n,t){let a=this.cache,r=n.length,o=Ui(t,r);Tt(a,o)||(e.uniform1iv(this.addr,o),Rt(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ni(eo):s=io;for(let f=0;f!==r;++f)t.setTextureCube(n[f]||s,o[f])}function fd(e,n,t){let a=this.cache,r=n.length,o=Ui(t,r);Tt(a,o)||(e.uniform1iv(this.addr,o),Rt(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||to,o[s])}function dd(e){switch(e){case 5126:return qf;case 35664:return Yf;case 35665:return Kf;case 35666:return $f;case 35674:return Zf;case 35675:return Qf;case 35676:return jf;case 5124:case 35670:return Jf;case 35667:case 35671:return ed;case 35668:case 35672:return td;case 35669:case 35673:return nd;case 5125:return id;case 36294:return ad;case 36295:return rd;case 36296:return od;case 35678:case 36198:case 36298:case 36306:case 35682:return sd;case 35679:case 36299:case 36307:return ld;case 35680:case 36300:case 36308:case 36293:return cd;case 36289:case 36303:case 36311:case 36292:return fd}}var va=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=Xf(t.type)}},xa=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dd(t.type)}},Sa=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let f=r[o];f.setValue(n,t[f.id],a)}}},ma=/(\w+)(\])?(\[|\.)?/g;function Fr(e,n){e.seq.push(n),e.map[n.id]=n}function ud(e,n,t){let a=e.name,r=a.length;for(ma.lastIndex=0;;){let o=ma.exec(a),s=ma.lastIndex,f=o[1],p=o[2]==="]",T=o[3];if(p&&(f=f|0),T===void 0||T==="["&&s+2===r){Fr(t,T===void 0?new va(f,e,n):new xa(f,e,n));break}else{let C=t.map[f];C===void 0&&(C=new Sa(f),Fr(t,C)),t=C}}}var Kn=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let f=n.getActiveUniform(t,s),p=n.getUniformLocation(t,f.name);ud(f,p,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let f=t[o],p=a[f.id];p.needsUpdate!==!1&&f.setValue(n,p.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function Or(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var pd=37297,hd=0;function md(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let f=s+1;a.push(`${f===n?">":" "} ${f}: ${t[s]}`)}return a.join(`
`)}var Br=new i.Matrix3;function _d(e){i.ColorManagement._getMatrix(Br,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${Br.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Hr(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let f=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+md(e.getShaderSource(n),f)}else return o}function gd(e,n){let t=_d(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vd={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function xd(e,n){let t=vd[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Li=new i.Vector3;function Sd(){i.ColorManagement.getLuminanceCoefficients(Li);let e=Li.x.toFixed(4),n=Li.y.toFixed(4),t=Li.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ed(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ri).join(`
`)}function Md(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function Td(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,f=1;o.type===e.FLOAT_MAT2&&(f=2),o.type===e.FLOAT_MAT3&&(f=3),o.type===e.FLOAT_MAT4&&(f=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:f}}return t}function ri(e){return e!==""}function Gr(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Vr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(e){return e.replace(Rd,Ad)}function Ad(e,n){let t=Ge[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Ea(t)}var bd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kr(e){return e.replace(bd,wd)}function wd(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function zr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var yd={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function Cd(e){return yd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ld={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function Pd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ld[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dd={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function Id(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Dd[e.combine]||"ENVMAP_BLENDING_NONE"}function Ud(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,f=t.fragmentShader,p=Cd(t),T=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=Pd(t),C=Id(t),x=Ed(t),L=Md(o),g=r.createProgram(),A,d,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(ri).join(`
`),A.length>0&&(A+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(ri).join(`
`),d.length>0&&(d+=`
`)):(A=[zr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ri).join(`
`),d=[zr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+y:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?Ge.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?xd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,gd("linearToOutputTexel",t.outputColorSpace),Sd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ri).join(`
`)),s=Ea(s),s=Gr(s,t),s=Vr(s,t),f=Ea(f),f=Gr(f,t),f=Vr(f,t),s=kr(s),f=kr(f),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,A=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,d=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=c+A+s,N=c+d+f,I=Or(r,r.VERTEX_SHADER,v),P=Or(r,r.FRAGMENT_SHADER,N);r.attachShader(g,I),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(S){if(e.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",w=r.getShaderInfoLog(I)||"",b=r.getShaderInfoLog(P)||"",O=D.trim(),H=w.trim(),X=b.trim(),F=!0,$=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,g,I,P);else{let K=Hr(r,I,"vertex"),Y=Hr(r,P,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+K+`
`+Y)}else O!==""?(0,i.warn)("WebGLProgram: Program Info Log:",O):(H===""||X==="")&&($=!1);$&&(S.diagnostics={runnable:F,programLog:O,vertexShader:{log:H,prefix:A},fragmentShader:{log:X,prefix:d}})}r.deleteShader(I),r.deleteShader(P),l=new Kn(r,g),_=Td(r,g)}let l;this.getUniforms=function(){return l===void 0&&M(this),l};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(g,pd)),E},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hd++,this.cacheKey=n,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=P,this}var Nd=0,Ma=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new Ta(n),t.set(n,a)),a}},Ta=class{constructor(n){this.id=Nd++,this.code=n,this.usedTimes=0}};function Fd(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function Od(e,n,t,a,r,o){let s=new i.Layers,f=new Ma,p=new Set,T=[],y=new Map,C=a.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(l){return p.add(l),l===0?"uv":`uv${l}`}function g(l,_,E,S,D,w){let b=S.fog,O=D.geometry,H=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?S.environment:null,X=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,F=n.get(l.envMap||H,X),$=x[l.type],K=a.precision;l.precision!==null&&(K=a.getMaxPrecision(l.precision),K!==l.precision&&(0,i.warn)("WebGLProgram.getParameters:",l.precision,"not supported, using",K,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Q=Y!==void 0?Y.length:0,se=0;O.morphAttributes.position!==void 0&&(se=1),O.morphAttributes.normal!==void 0&&(se=2),O.morphAttributes.color!==void 0&&(se=3);let ye,V,re,Ee;if($){let _e=ln[$];ye=_e.vertexShader,V=_e.fragmentShader}else{ye=l.vertexShader,V=l.fragmentShader;let _e=f.getVertexShaderStage(l),He=f.getFragmentShaderStage(l);f.update(l,_e,He),re=_e.id,Ee=He.id}let Le=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),Oe=D.isInstancedMesh===!0,ht=D.isBatchedMesh===!0,Ie=!!l.map,ke=!!l.matcap,st=!!F,ze=st&&F.isPMREMTexture===!0,Lt=!!l.aoMap,ut=!!l.lightMap,kt=!!l.bumpMap&&l.wireframe===!1,lt=!!l.normalMap,Zt=!!l.displacementMap,Pt=!!l.emissiveMap,Ht=!!l.metalnessMap,zt=!!l.roughnessMap,Wt=l.anisotropy>0,G=l.clearcoat>0,Xt=l.diffuseRoughness>0,ct=l.dispersion>0,ft=l.retroreflectivity>0,fe=l.iridescence>0,Et=l.sheen>0,Pe=l.transmission>0,Fe=Wt&&!!l.anisotropyMap,R=G&&!!l.clearcoatMap,h=G&&!!l.clearcoatNormalMap,z=G&&!!l.clearcoatRoughnessMap,ne=Xt&&!!l.diffuseRoughnessMap,te=fe&&!!l.iridescenceMap,le=fe&&!!l.iridescenceThicknessMap,de=Et&&!!l.sheenColorMap,J=Et&&!!l.sheenRoughnessMap,ee=!!l.specularMap,ce=!!l.specularColorMap,Te=!!l.specularIntensityMap,U=Pe&&!!l.transmissionMap,j=Pe&&!!l.thicknessMap,ie=!!l.gradientMap,oe=!!l.alphaMap,he=l.alphaTest>0,me=!!l.alphaHash,De=!!l.extensions,ae=i.NoToneMapping;l.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ae=e.toneMapping);let Be=ze?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,we={shaderID:$,shaderType:l.type,shaderName:l.name,vertexShader:ye,fragmentShader:V,defines:l.defines,customVertexShaderID:re,customFragmentShaderID:Ee,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:K,batching:ht,batchingColor:ht&&D._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&D.instanceColor!==null,instancingMorph:Oe&&D.morphTexture!==null,outputColorSpace:Le===null?e.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:Ie,matcap:ke,envMap:st,envMapMode:st&&F.mapping,envMapPMREM:ze,envMapMaxLod:ze?Be.length-1:null,envMapSize:ze?Be[0].width:null,aoMap:Lt,lightMap:ut,bumpMap:kt,normalMap:lt,displacementMap:Zt,emissiveMap:Pt,normalMapObjectSpace:lt&&l.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:lt&&l.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:lt&&l.normalMapType===i.TangentSpaceNormalMap&&Fd(l.normalMap.format),metalnessMap:Ht,roughnessMap:zt,anisotropy:Wt,anisotropyMap:Fe,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:h,clearcoatRoughnessMap:z,diffuseRoughness:Xt,diffuseRoughnessMap:ne,dispersion:ct,retroreflection:ft,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:le,sheen:Et,sheenColorMap:de,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ce,specularIntensityMap:Te,transmission:Pe,transmissionMap:U,thicknessMap:j,gradientMap:ie,opaque:l.transparent===!1&&l.blending===i.NormalBlending&&l.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:me,combine:l.combine,mapUv:Ie&&L(l.map.channel),aoMapUv:Lt&&L(l.aoMap.channel),lightMapUv:ut&&L(l.lightMap.channel),bumpMapUv:kt&&L(l.bumpMap.channel),normalMapUv:lt&&L(l.normalMap.channel),displacementMapUv:Zt&&L(l.displacementMap.channel),emissiveMapUv:Pt&&L(l.emissiveMap.channel),metalnessMapUv:Ht&&L(l.metalnessMap.channel),roughnessMapUv:zt&&L(l.roughnessMap.channel),anisotropyMapUv:Fe&&L(l.anisotropyMap.channel),clearcoatMapUv:R&&L(l.clearcoatMap.channel),clearcoatNormalMapUv:h&&L(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&L(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&L(l.diffuseRoughnessMap.channel),iridescenceMapUv:te&&L(l.iridescenceMap.channel),iridescenceThicknessMapUv:le&&L(l.iridescenceThicknessMap.channel),sheenColorMapUv:de&&L(l.sheenColorMap.channel),sheenRoughnessMapUv:J&&L(l.sheenRoughnessMap.channel),specularMapUv:ee&&L(l.specularMap.channel),specularColorMapUv:ce&&L(l.specularColorMap.channel),specularIntensityMapUv:Te&&L(l.specularIntensityMap.channel),transmissionMapUv:U&&L(l.transmissionMap.channel),thicknessMapUv:j&&L(l.thicknessMap.channel),alphaMapUv:oe&&L(l.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(lt||Wt),vertexNormals:!!O.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Ie||oe),fog:!!b,useFog:l.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||O.attributes.normal===void 0&&lt===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:Se,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:se,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(_e=>_e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ie&&l.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(l.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:Pt&&l.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(l.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===i.DoubleSide,flipSided:l.side===i.BackSide,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:De&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&l.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return we.vertexUv1s=p.has(1),we.vertexUv2s=p.has(2),we.vertexUv3s=p.has(3),p.clear(),we}function A(l){let _=[];if(l.shaderID?_.push(l.shaderID):(_.push(l.customVertexShaderID),_.push(l.customFragmentShaderID)),l.defines!==void 0)for(let E in l.defines)_.push(E),_.push(l.defines[E]);return l.isRawShaderMaterial===!1&&(d(_,l),c(_,l)),_.push(l.customProgramCacheKey),_.join()}function d(l,_){l.push(_.precision),l.push(_.outputColorSpace),l.push(_.envMapMode),l.push(_.envMapPMREM),l.push(_.envMapMaxLod),l.push(_.envMapSize),l.push(_.mapUv),l.push(_.alphaMapUv),l.push(_.lightMapUv),l.push(_.aoMapUv),l.push(_.bumpMapUv),l.push(_.normalMapUv),l.push(_.displacementMapUv),l.push(_.emissiveMapUv),l.push(_.metalnessMapUv),l.push(_.roughnessMapUv),l.push(_.anisotropyMapUv),l.push(_.clearcoatMapUv),l.push(_.clearcoatNormalMapUv),l.push(_.clearcoatRoughnessMapUv),l.push(_.diffuseRoughnessMapUv),l.push(_.iridescenceMapUv),l.push(_.iridescenceThicknessMapUv),l.push(_.sheenColorMapUv),l.push(_.sheenRoughnessMapUv),l.push(_.specularMapUv),l.push(_.specularColorMapUv),l.push(_.specularIntensityMapUv),l.push(_.transmissionMapUv),l.push(_.thicknessMapUv),l.push(_.combine),l.push(_.fogExp2),l.push(_.sizeAttenuation),l.push(_.morphTargetsCount),l.push(_.numSunLights),l.push(_.numDirLights),l.push(_.numPointLights),l.push(_.numSpotLights),l.push(_.numSpotLightMaps),l.push(_.numHemiLights),l.push(_.numRectAreaLights),l.push(_.numSunLightShadows),l.push(_.numDirLightShadows),l.push(_.numPointLightShadows),l.push(_.numSpotLightShadows),l.push(_.numSpotLightShadowsWithMaps),l.push(_.numLightProbeGrids),l.push(_.shadowMapType),l.push(_.toneMapping),l.push(_.numClippingPlanes),l.push(_.numClipIntersection),l.push(_.depthPacking)}function c(l,_){s.disableAll(),_.instancing&&s.enable(0),_.instancingColor&&s.enable(1),_.instancingMorph&&s.enable(2),_.matcap&&s.enable(3),_.envMap&&s.enable(4),_.normalMapObjectSpace&&s.enable(5),_.normalMapTangentSpace&&s.enable(6),_.clearcoat&&s.enable(7),_.iridescence&&s.enable(8),_.alphaTest&&s.enable(9),_.vertexColors&&s.enable(10),_.vertexAlphas&&s.enable(11),_.vertexUv1s&&s.enable(12),_.vertexUv2s&&s.enable(13),_.vertexUv3s&&s.enable(14),_.vertexTangents&&s.enable(15),_.anisotropy&&s.enable(16),_.alphaHash&&s.enable(17),_.batching&&s.enable(18),_.dispersion&&s.enable(19),_.retroreflection&&s.enable(24),_.diffuseRoughness&&s.enable(25),_.batchingColor&&s.enable(20),_.gradientMap&&s.enable(21),_.packedNormalMap&&s.enable(22),_.vertexNormals&&s.enable(23),l.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reversedDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),_.numLightProbeGrids>0&&s.enable(22),_.hasPositionAttribute&&s.enable(23),l.push(s.mask)}function v(l){let _=x[l.type],E;if(_){let S=ln[_];E=i.UniformsUtils.clone(S.uniforms)}else E=l.uniforms;return E}function N(l,_){let E=y.get(_);return E!==void 0?++E.usedTimes:(E=new Ud(e,_,l,r),T.push(E),y.set(_,E)),E}function I(l){if(--l.usedTimes===0){let _=T.indexOf(l);T[_]=T[T.length-1],T.pop(),y.delete(l.cacheKey),l.destroy()}}function P(l){f.remove(l)}function M(){f.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:v,acquireProgram:N,releaseProgram:I,releaseShaderCache:P,programs:T,dispose:M}}function Bd(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let f=e.get(s);return f===void 0&&(f={},e.set(s,f)),f}function a(s){e.delete(s)}function r(s,f,p){e.get(s)[f]=p}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function Hd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Wr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Xr(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(x){let L=0;return x.isInstancedMesh&&(L+=2),x.isSkinnedMesh&&(L+=1),L}function f(x,L,g,A,d,c){let v=e[n];return v===void 0?(v={id:x.id,object:x,geometry:L,material:g,materialVariant:s(x),groupOrder:A,renderOrder:x.renderOrder,z:d,group:c},e[n]=v):(v.id=x.id,v.object=x,v.geometry=L,v.material=g,v.materialVariant=s(x),v.groupOrder=A,v.renderOrder=x.renderOrder,v.z=d,v.group=c),n++,v}function p(x,L,g,A,d,c,v){v.reversedDepth===!0&&(d=-d);let N=f(x,L,g,A,d,c);g.transmission>0?a.push(N):g.transparent===!0?r.push(N):t.push(N)}function T(x,L,g,A,d,c){let v=f(x,L,g,A,d,c);g.transmission>0?a.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function y(x,L){t.length>1&&t.sort(x||Hd),a.length>1&&a.sort(L||Wr),r.length>1&&r.sort(L||Wr)}function C(){for(let x=n,L=e.length;x<L;x++){let g=e[x];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:p,unshift:T,finish:C,sort:y}}function Gd(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new Xr,e.set(a,[s])):r>=o.length?(s=new Xr,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function Vd(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function kd(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var zd=0;function Wd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Xd(e){let n=new Vd,t=kd(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function f(T){let y=0,C=0,x=0,L=0,g=0,A=0,d=0,c=0,v=0,N=0,I=0,P=0,M=0,l=0,_=0,E=0;T.sort(Wd);for(let D=0,w=T.length;D<w;D++){let b=T[D],O=b.color,H=b.intensity,X=b.distance,F=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===i.RGFormat?F=b.shadow.map.texture:F=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)y+=O.r*H,C+=O.g*H,x+=O.b*H;else if(b.isSunLight){let $=n.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,Y=t.get(b);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),a.sunShadow[g]=Y,a.sunShadowMap[g]=F;let Q=K.getViewportCount();for(let se=0;se<Q;se++)a.sunShadowMatrix[A+se]=K.getMatrix(se),a.sunShadowCascade[A+se]=K._cascadeData[se];A+=Q,g++}a.sun[L]=$,L++}else if(b.isDirectionalLight){let $=n.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,Y=t.get(b);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.directionalShadow[d]=Y,a.directionalShadowMap[d]=F,a.directionalShadowMatrix[d]=b.shadow.matrix,P++}a.directional[d]=$,d++}else if(b.isSpotLight){let $=n.get(b);$.position.setFromMatrixPosition(b.matrixWorld),$.color.copy(O).multiplyScalar(H),$.distance=X,$.coneCos=Math.cos(b.angle),$.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),$.decay=b.decay,a.spot[v]=$;let K=b.shadow;if(b.map&&(a.spotLightMap[_]=b.map,_++,K.updateMatrices(b),b.castShadow&&E++),a.spotLightMatrix[v]=K.matrix,b.castShadow){let Y=t.get(b);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.spotShadow[v]=Y,a.spotShadowMap[v]=F,l++}v++}else if(b.isRectAreaLight){let $=n.get(b);$.color.copy(O).multiplyScalar(H),$.halfWidth.set(b.width*.5,0,0),$.halfHeight.set(0,b.height*.5,0),a.rectArea[N]=$,N++}else if(b.isPointLight){let $=n.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),$.distance=b.distance,$.decay=b.decay,b.castShadow){let K=b.shadow,Y=t.get(b);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,a.pointShadow[c]=Y,a.pointShadowMap[c]=F,a.pointShadowMatrix[c]=b.shadow.matrix,M++}a.point[c]=$,c++}else if(b.isHemisphereLight){let $=n.get(b);$.skyColor.copy(b.color).multiplyScalar(H),$.groundColor.copy(b.groundColor).multiplyScalar(H),a.hemi[I]=$,I++}}N>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ge.LTC_FLOAT_1,a.rectAreaLTC2=ge.LTC_FLOAT_2):(a.rectAreaLTC1=ge.LTC_HALF_1,a.rectAreaLTC2=ge.LTC_HALF_2)),a.ambient[0]=y,a.ambient[1]=C,a.ambient[2]=x;let S=a.hash;(S.sunLength!==L||S.directionalLength!==d||S.pointLength!==c||S.spotLength!==v||S.rectAreaLength!==N||S.hemiLength!==I||S.numSunShadows!==g||S.numDirectionalShadows!==P||S.numPointShadows!==M||S.numSpotShadows!==l||S.numSpotMaps!==_)&&(a.sun.length=L,a.directional.length=d,a.spot.length=v,a.rectArea.length=N,a.point.length=c,a.hemi.length=I,a.sunShadow.length=g,a.sunShadowMap.length=g,a.sunShadowMatrix.length=A,a.sunShadowCascade.length=A,a.directionalShadow.length=P,a.directionalShadowMap.length=P,a.directionalShadowMatrix.length=P,a.pointShadow.length=M,a.pointShadowMap.length=M,a.pointShadowMatrix.length=M,a.spotShadow.length=l,a.spotShadowMap.length=l,a.spotLightMatrix.length=l+_-E,a.spotLightMap.length=_,a.numSpotLightShadowsWithMaps=E,S.sunLength=L,S.directionalLength=d,S.pointLength=c,S.spotLength=v,S.rectAreaLength=N,S.hemiLength=I,S.numSunShadows=g,S.numDirectionalShadows=P,S.numPointShadows=M,S.numSpotShadows=l,S.numSpotMaps=_,a.version=zd++)}function p(T,y){let C=0,x=0,L=0,g=0,A=0,d=0,c=y.matrixWorldInverse;for(let v=0,N=T.length;v<N;v++){let I=T[v];if(I.isSunLight){let P=a.sun[C];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(c),C++}else if(I.isDirectionalLight){let P=a.directional[x];P.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(c),x++}else if(I.isSpotLight){let P=a.spot[g];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(c),P.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(c),g++}else if(I.isRectAreaLight){let P=a.rectArea[A];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(c),s.identity(),o.copy(I.matrixWorld),o.premultiply(c),s.extractRotation(o),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(s),P.halfHeight.applyMatrix4(s),A++}else if(I.isPointLight){let P=a.point[L];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(c),L++}else if(I.isHemisphereLight){let P=a.hemi[d];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(c),d++}}}return{setup:f,setupView:p,state:a}}function qr(e){let n=new Xd(e),t=[],a=[],r=[];function o(C){y.camera=C,t.length=0,a.length=0,r.length=0}function s(C){C.isLightProbeGrid?r.push(C):t.push(C)}function f(C){a.push(C)}function p(){n.setup(t),r.sort((C,x)=>C.priority-x.priority||C.id-x.id)}function T(C){n.setupView(t,C)}let y={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:y,setupLights:p,setupLightsView:T,pushLight:s,pushShadow:f}}function qd(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),f;return s===void 0?(f=new qr(e),n.set(r,[f])):o>=s.length?(f=new qr(e),s.push(f)):f=s[o],f}function a(){n=new WeakMap}return{get:t,dispose:a}}var Yd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kd=`uniform sampler2D shadow_pass;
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
}`,$d=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],Zd=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],Yr=new i.Matrix4,ai=new i.Vector3,_a=new i.Vector3;function Qd(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,f=new i.MeshDepthMaterial,p=new i.MeshDistanceMaterial,T={},y=t.maxTextureSize,C={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},x=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:Yd,fragmentShader:Kd}),L=x.clone();L.defines.HORIZONTAL_PASS=1;let g=new i.BufferGeometry;g.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new i.Mesh(g,x),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let c=this.type;this.render=function(M,l,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let E=e.getRenderTarget(),S=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),w=e.state;w.setBlending(i.NoBlending),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let b=c!==this.type;b&&l.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=M.length;O<H;O++){let X=M[O],F=X.shadow;if(F===void 0){(0,i.warn)("WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let $=F.getFrameExtents();r.multiply($),o.copy(F.mapSize),(r.x>y||r.y>y)&&(r.x>y&&(o.x=Math.floor(y/$.x),r.x=o.x*$.x,F.mapSize.x=o.x),r.y>y&&(o.y=Math.floor(y/$.y),r.y=o.y*$.y,F.mapSize.y=o.y));let K=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=K,F.map===null||b===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===i.VSMShadowMap){if(X.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),F.map.texture.name=X.name+".shadowMap",F.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),F.map.depthTexture.name=X.name+".shadowMapDepth",F.map.depthTexture.format=i.DepthFormat,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=i.NearestFilter,F.map.depthTexture.magFilter=i.NearestFilter}else X.isPointLight?(F.map=new oi(r.x),F.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(F.map=new i.WebGLRenderTarget(r.x,r.y),F.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),F.map.depthTexture.name=X.name+".shadowMap",F.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(F.map.depthTexture.compareFunction=K?i.GreaterEqualCompare:i.LessEqualCompare,F.map.depthTexture.minFilter=i.LinearFilter,F.map.depthTexture.magFilter=i.LinearFilter):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=i.NearestFilter,F.map.depthTexture.magFilter=i.NearestFilter);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();X.isPointLight!==!0&&F.updateMatrices(X,_);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let se=0;se<Y;se++){let ye=F.getCamera(se);if(X.isPointLight){let V=F.camera,re=F.matrix,Ee=X.distance||V.far;Ee!==V.far&&(V.far=Ee,V.updateProjectionMatrix()),ai.setFromMatrixPosition(X.matrixWorld),V.position.copy(ai),_a.copy(V.position),_a.add($d[se]),V.up.copy(Zd[se]),V.lookAt(_a),V.updateMatrixWorld(),re.makeTranslation(-ai.x,-ai.y,-ai.z),Yr.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Yr,V.coordinateSystem,V.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,se),e.clear();else{se===0&&(e.setRenderTarget(F.map),e.clear());let V=F.getViewport(se);s.set(o.x*V.x,o.y*V.y,o.x*V.z,o.y*V.w),w.viewport(s)}a=F.getFrustum(se),I(l,_,ye,X,Q,this.type)}F.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&v(F,_),F.needsUpdate=!1}c=this.type,d.needsUpdate=!1,e.setRenderTarget(E,S,D)};function v(M,l){let _=n.update(A);x.defines.VSM_SAMPLES!==M.blurSamples&&(x.defines.VSM_SAMPLES=M.blurSamples,L.defines.VSM_SAMPLES=M.blurSamples,x.needsUpdate=!0,L.needsUpdate=!0),M.mapPass===null?M.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),x.uniforms.shadow_pass.value=M.map.depthTexture,x.uniforms.resolution.value.set(M.map.width,M.map.height),x.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(l,null,_,x,A,null),L.uniforms.shadow_pass.value=M.mapPass.texture,L.uniforms.resolution.value.set(M.map.width,M.map.height),L.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(l,null,_,L,A,null)}function N(M,l,_,E){let S=null,D=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)S=D;else if(S=_.isPointLight===!0?p:f,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){let w=S.uuid,b=l.uuid,O=T[w];O===void 0&&(O={},T[w]=O);let H=O[b];H===void 0&&(H=S.clone(),O[b]=H,l.addEventListener("dispose",P)),S=H}if(S.visible=l.visible,S.wireframe=l.wireframe,E===i.VSMShadowMap?S.side=l.shadowSide!==null?l.shadowSide:l.side:S.side=l.shadowSide!==null?l.shadowSide:C[l.side],S.alphaMap=l.alphaMap,S.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,S.map=l.map,S.clipShadows=l.clipShadows,S.clippingPlanes=l.clippingPlanes,S.clipIntersection=l.clipIntersection,S.displacementMap=l.displacementMap,S.displacementScale=l.displacementScale,S.displacementBias=l.displacementBias,S.wireframeLinewidth=l.wireframeLinewidth,S.linewidth=l.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let w=e.properties.get(S);w.light=_}return S}function I(M,l,_,E,S,D){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===i.VSMShadowMap)&&(!M.frustumCulled||M.intersectsFrustum(a))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let O=n.update(M),H=M.material;if(Array.isArray(H)){let X=O.groups;for(let F=0,$=X.length;F<$;F++){let K=X[F],Y=H[K.materialIndex];if(Y&&Y.visible){let Q=N(M,Y,E,D);M.onBeforeShadow(e,M,l,_,O,Q,K),e.renderBufferDirect(_,null,O,Q,M,K),M.onAfterShadow(e,M,l,_,O,Q,K)}}}else if(H.visible){let X=N(M,H,E,D);M.onBeforeShadow(e,M,l,_,O,X,null),e.renderBufferDirect(_,null,O,X,M,null),M.onAfterShadow(e,M,l,_,O,X,null)}}let b=M.children;for(let O=0,H=b.length;O<H;O++)I(b[O],l,_,E,S,D)}function P(M){M.target.removeEventListener("dispose",P);for(let _ in T){let E=T[_],S=M.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function jd(e,n){function t(){let U=!1,j=new i.Vector4,ie=null,oe=new i.Vector4(0,0,0,0);return{setMask:function(he){ie!==he&&!U&&(e.colorMask(he,he,he,he),ie=he)},setLocked:function(he){U=he},setClear:function(he,me,De,ae,Be){Be===!0&&(he*=ae,me*=ae,De*=ae),j.set(he,me,De,ae),oe.equals(j)===!1&&(e.clearColor(he,me,De,ae),oe.copy(j))},reset:function(){U=!1,ie=null,oe.set(-1,0,0,0)}}}function a(){let U=!1,j=!1,ie=null,oe=null,he=null;return{setReversed:function(me){if(j!==me){let De=n.get("EXT_clip_control");me?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),j=me;let ae=he;he=null,this.setClear(ae)}},getReversed:function(){return j},setTest:function(me){me?Se(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(me){ie!==me&&!U&&(e.depthMask(me),ie=me)},setFunc:function(me){if(j&&(me=i.ReversedDepthFuncs[me]),oe!==me){switch(me){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=me}},setLocked:function(me){U=me},setClear:function(me){he!==me&&(he=me,j&&(me=1-me),e.clearDepth(me))},reset:function(){U=!1,ie=null,oe=null,he=null,j=!1}}}function r(){let U=!1,j=null,ie=null,oe=null,he=null,me=null,De=null,ae=null,Be=null;return{setTest:function(we){U||(we?Se(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(we){j!==we&&!U&&(e.stencilMask(we),j=we)},setFunc:function(we,_e,He){(ie!==we||oe!==_e||he!==He)&&(e.stencilFunc(we,_e,He),ie=we,oe=_e,he=He)},setOp:function(we,_e,He){(me!==we||De!==_e||ae!==He)&&(e.stencilOp(we,_e,He),me=we,De=_e,ae=He)},setLocked:function(we){U=we},setClear:function(we){Be!==we&&(e.clearStencil(we),Be=we)},reset:function(){U=!1,j=null,ie=null,oe=null,he=null,me=null,De=null,ae=null,Be=null}}}let o=new t,s=new a,f=new r,p={},T=new WeakMap,y={},C={},x={},L=new WeakMap,g=[],A=null,d=!1,c=null,v=null,N=null,I=null,P=null,M=null,l=null,_=new i.Color(0,0,0),E=0,S=!1,D=null,w=null,b=null,O=null,H=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),F=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),F=$>=2);let Y=null,Q={},se=e.getParameter(e.SCISSOR_BOX),ye=e.getParameter(e.VIEWPORT),V=new i.Vector4().fromArray(se),re=new i.Vector4().fromArray(ye);function Ee(U,j,ie,oe){let he=new Uint8Array(4),me=e.createTexture();e.bindTexture(U,me),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let De=0;De<ie;De++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,he):e.texImage2D(j+De,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,he);return me}let Le={};Le[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Le[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Le[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),f.setClear(0),Se(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),lt(!1),Zt(i.CullFaceBack),Se(e.CULL_FACE),ut(i.NoBlending);function Se(U){y[U]!==!0&&(e.enable(U),y[U]=!0)}function Oe(U){y[U]!==!1&&(e.disable(U),y[U]=!1)}function ht(U,j){return U===e.FRAMEBUFFER?x[e.DRAW_FRAMEBUFFER]===j&&x[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),x[e.DRAW_FRAMEBUFFER]=j,x[e.READ_FRAMEBUFFER]=j,!0):x[U]===j?!1:(e.bindFramebuffer(U,j),x[U]=j,!0)}function Ie(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),x[U]||null}function ke(U,j){let ie=g,oe=!1;if(U){ie=L.get(j),ie===void 0&&(ie=[],L.set(j,ie));let he=U.textures;if(ie.length!==he.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let me=0,De=he.length;me<De;me++)ie[me]=e.COLOR_ATTACHMENT0+me;ie.length=he.length,oe=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,oe=!0);oe&&e.drawBuffers(ie)}function st(U){return A!==U?(e.useProgram(U),A=U,!0):!1}let ze={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};ze[i.MinEquation]=e.MIN,ze[i.MaxEquation]=e.MAX;let Lt={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(U,j,ie,oe,he,me,De,ae,Be,we){if(U===i.NoBlending){d===!0&&(Oe(e.BLEND),d=!1);return}if(d===!1&&(Se(e.BLEND),d=!0),U!==i.CustomBlending){if(U!==c||we!==S){if((v!==i.AddEquation||P!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),v=i.AddEquation,P=i.AddEquation),we)switch(U){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}else switch(U){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}N=null,I=null,M=null,l=null,_.set(0,0,0),E=0,c=U,S=we}return}he=he||j,me=me||ie,De=De||oe,(j!==v||he!==P)&&(e.blendEquationSeparate(ze[j],ze[he]),v=j,P=he),(ie!==N||oe!==I||me!==M||De!==l)&&(e.blendFuncSeparate(Lt[ie],Lt[oe],Lt[me],Lt[De]),N=ie,I=oe,M=me,l=De),(ae.equals(_)===!1||Be!==E)&&(e.blendColor(ae.r,ae.g,ae.b,Be),_.copy(ae),E=Be),c=U,S=!1}function kt(U,j){U.side===i.DoubleSide?Oe(e.CULL_FACE):Se(e.CULL_FACE);let ie=U.side===i.BackSide;j&&(ie=!ie),lt(ie),U.blending===i.NormalBlending&&U.transparent===!1?ut(i.NoBlending):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);let oe=U.stencilWrite;f.setTest(oe),oe&&(f.setMask(U.stencilWriteMask),f.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),f.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function lt(U){D!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),D=U)}function Zt(U){U!==i.CullFaceNone?(Se(e.CULL_FACE),U!==w&&(U===i.CullFaceBack?e.cullFace(e.BACK):U===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),w=U}function Pt(U){U!==b&&(F&&e.lineWidth(U),b=U)}function Ht(U,j,ie){U?(Se(e.POLYGON_OFFSET_FILL),(O!==j||H!==ie)&&(O=j,H=ie,s.getReversed()&&(j=-j,ie=-ie),e.polygonOffset(j,ie))):Oe(e.POLYGON_OFFSET_FILL)}function zt(U){U?Se(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=e.TEXTURE0+X-1),Y!==U&&(e.activeTexture(U),Y=U)}function G(U,j,ie){ie===void 0&&(Y===null?ie=e.TEXTURE0+X-1:ie=Y);let oe=Q[ie];oe===void 0&&(oe={type:void 0,texture:void 0},Q[ie]=oe),(oe.type!==U||oe.texture!==j)&&(Y!==ie&&(e.activeTexture(ie),Y=ie),e.bindTexture(U,j||Le[U]),oe.type=U,oe.texture=j)}function Xt(){let U=Q[Y];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ct(){try{e.compressedTexImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function ft(){try{e.compressedTexImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function fe(){try{e.texSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Et(){try{e.texSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Fe(){try{e.compressedTexSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function R(){try{e.texStorage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function h(){try{e.texStorage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function z(){try{e.texImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function ne(){try{e.texImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function te(U){return C[U]!==void 0?C[U]:e.getParameter(U)}function le(U,j){C[U]!==j&&(e.pixelStorei(U,j),C[U]=j)}function de(U){V.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function J(U){re.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),re.copy(U))}function ee(U,j){let ie=T.get(j);ie===void 0&&(ie=new WeakMap,T.set(j,ie));let oe=ie.get(U);oe===void 0&&(oe=e.getUniformBlockIndex(j,U.name),e.uniformBlockBinding(j,oe,oe),ie.set(U,oe))}function ce(U,j,ie){let he=T.get(j).get(U);p[he]!==ie&&(e.bindBufferBase(e.UNIFORM_BUFFER,he,ie),p[he]=ie)}function Te(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),y={},C={},Y=null,Q={},x={},p={},L=new WeakMap,g=[],A=null,d=!1,c=null,v=null,N=null,I=null,P=null,M=null,l=null,_=new i.Color(0,0,0),E=0,S=!1,D=null,w=null,b=null,O=null,H=null,V.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),f.reset()}return{buffers:{color:o,depth:s,stencil:f},enable:Se,disable:Oe,bindFramebuffer:ht,getBoundFramebuffer:Ie,drawBuffers:ke,useProgram:st,setBlending:ut,setMaterial:kt,setFlipSided:lt,setCullFace:Zt,setLineWidth:Pt,setPolygonOffset:Ht,setScissorTest:zt,activeTexture:Wt,bindTexture:G,unbindTexture:Xt,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:z,texImage3D:ne,pixelStorei:le,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:h,texSubImage2D:fe,texSubImage3D:Et,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:de,viewport:J,reset:Te}}function Jd(e,n,t,a,r,o,s){let f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new i.Vector2,y=new WeakMap,C=new Set,x,L=new WeakMap,g=new Set,A=new FinalizationRegistry(R=>g.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,h){return d?new OffscreenCanvas(R,h):(0,i.createElementNS)("canvas")}function v(R,h,z){let ne=1,te=Fe(R);if((te.width>z||te.height>z)&&(ne=z/Math.max(te.width,te.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ne*te.width),de=Math.floor(ne*te.height);x===void 0&&(x=c(le,de));let J=h?c(le,de):x;return J.width=le,J.height=de,J.getContext("2d").drawImage(R,0,0,le,de),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+de+")."),J}else return"data"in R&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function N(R){return R.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function I(R){e.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(R,h,z,ne,te,le=!1){if(R!==null){if(e[R]!==void 0)return e[R];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;ne&&(de=n.get("EXT_texture_norm16"),de||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=h;if(h===e.RED&&(z===e.FLOAT&&(J=e.R32F),z===e.HALF_FLOAT&&(J=e.R16F),z===e.UNSIGNED_BYTE&&(J=e.R8),z===e.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),z===e.SHORT&&de&&(J=de.R16_SNORM_EXT)),h===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.R8UI),z===e.UNSIGNED_SHORT&&(J=e.R16UI),z===e.UNSIGNED_INT&&(J=e.R32UI),z===e.BYTE&&(J=e.R8I),z===e.SHORT&&(J=e.R16I),z===e.INT&&(J=e.R32I)),h===e.RG&&(z===e.FLOAT&&(J=e.RG32F),z===e.HALF_FLOAT&&(J=e.RG16F),z===e.UNSIGNED_BYTE&&(J=e.RG8),z===e.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),z===e.SHORT&&de&&(J=de.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.RG8UI),z===e.UNSIGNED_SHORT&&(J=e.RG16UI),z===e.UNSIGNED_INT&&(J=e.RG32UI),z===e.BYTE&&(J=e.RG8I),z===e.SHORT&&(J=e.RG16I),z===e.INT&&(J=e.RG32I)),h===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.RGB8UI),z===e.UNSIGNED_SHORT&&(J=e.RGB16UI),z===e.UNSIGNED_INT&&(J=e.RGB32UI),z===e.BYTE&&(J=e.RGB8I),z===e.SHORT&&(J=e.RGB16I),z===e.INT&&(J=e.RGB32I)),h===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),z===e.UNSIGNED_INT&&(J=e.RGBA32UI),z===e.BYTE&&(J=e.RGBA8I),z===e.SHORT&&(J=e.RGBA16I),z===e.INT&&(J=e.RGBA32I)),h===e.RGB&&(z===e.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),z===e.SHORT&&de&&(J=de.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),h===e.RGBA){let ee=le?i.LinearTransfer:i.ColorManagement.getTransfer(te);z===e.FLOAT&&(J=e.RGBA32F),z===e.HALF_FLOAT&&(J=e.RGBA16F),z===e.UNSIGNED_BYTE&&(J=ee===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),z===e.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function l(R,h){let z;return R?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?z=e.DEPTH24_STENCIL8:h===i.FloatType?z=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(z=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?z=e.DEPTH_COMPONENT24:h===i.FloatType?z=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(z=e.DEPTH_COMPONENT16),z}function _(R,h){return N(R)===!0||R.isFramebufferTexture&&R.minFilter!==i.NearestFilter&&R.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?h.mipmaps.length:1}function E(R){let h=new WeakRef(R);a.get(R).__ref=h,g.add(h),A.register(R,h,h)}function S(R){let h=a.get(R).__ref;h!==void 0&&(g.delete(h),A.unregister(h))}function D(R){b(R.target)}function w(R){O(R.target)}function b(R){R.removeEventListener("dispose",D),S(R),X(R),R.isVideoTexture&&y.delete(R),R.isHTMLTexture&&C.delete(R)}function O(R){R.removeEventListener("dispose",w),S(R),$(R)}function H(){for(let R of g){let h=R.deref();h!==void 0&&(h.isRenderTarget===!0?O(h):b(h))}g.clear(),C.clear()}function X(R){let h=a.get(R);if(h.__webglInit===void 0)return;let z=R.source,ne=L.get(z);if(ne){let te=ne[h.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(R),Object.keys(ne).length===0&&L.delete(z)}a.remove(R)}function F(R){let h=a.get(R);e.deleteTexture(h.__webglTexture);let z=R.source,ne=L.get(z);delete ne[h.__cacheKey],s.memory.textures--}function $(R){let h=a.get(R);h.__depthDisposeCallback&&h.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&b(z),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(h.__webglFramebuffer[te]))for(let le=0;le<h.__webglFramebuffer[te].length;le++)e.deleteFramebuffer(h.__webglFramebuffer[te][le]);else e.deleteFramebuffer(h.__webglFramebuffer[te]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[te])}else{if(Array.isArray(h.__webglFramebuffer))for(let te=0;te<h.__webglFramebuffer.length;te++)e.deleteFramebuffer(h.__webglFramebuffer[te]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let te=0;te<h.__webglColorRenderbuffer.length;te++)h.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[te]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ne=R.textures;for(let te=0,le=ne.length;te<le;te++){let de=a.get(ne[te]);de.__webglTexture&&(e.deleteTexture(de.__webglTexture),s.memory.textures--),a.remove(ne[te])}a.remove(R)}let K=0;function Y(){K=0}function Q(){return K}function se(R){K=R}function ye(){let R=K;return R>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,R}function V(R){let h=[];return h.push(R.wrapS),h.push(R.wrapT),h.push(R.wrapR||0),h.push(R.magFilter),h.push(R.minFilter),h.push(R.anisotropy),h.push(R.internalFormat),h.push(R.format),h.push(R.type),h.push(R.generateMipmaps),h.push(R.mipmapsAutoUpdate),h.push(R.premultiplyAlpha),h.push(R.flipY),h.push(R.unpackAlignment),h.push(R.colorSpace),h.join()}function re(R,h){let z=a.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let ne=R.image;if(ne===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(z,R,h);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+h)}function Ee(R,h){let z=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ut(z,R,h);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+h)}function Le(R,h){let z=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ut(z,R,h);return}t.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+h)}function Se(R,h){let z=a.get(R);if(R.version>0&&z.__version!==R.version){kt(z,R,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+h)}let Oe={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},ht={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},Ie={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function ke(R,h){let z=h.magFilter,ne=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((z!==i.NearestFilter||ne!==i.NearestFilter&&ne!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=i.NearestFilter,ne=ne!==i.NearestFilter&&ne!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(R,e.TEXTURE_WRAP_S,Oe[h.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Oe[h.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Oe[h.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ht[z]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ht[ne]),h.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ie[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let te=n.get("EXT_texture_filter_anisotropic");e.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function st(R,h){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,h.addEventListener("dispose",D),E(h));let ne=h.source,te=L.get(ne);te===void 0&&(te={},L.set(ne,te));let le=V(h);if(le!==R.__cacheKey){te[le]===void 0&&(te[le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,z=!0),te[le].usedTimes++;let de=te[R.__cacheKey];de!==void 0&&(te[R.__cacheKey].usedTimes--,de.usedTimes===0&&F(h)),R.__cacheKey=le,R.__webglTexture=te[le].texture}return z}function ze(R,h,z){return Math.floor(Math.floor(R/z)/h)}function Lt(R,h,z,ne){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,z,ne,h.data);else{le.sort((Te,U)=>Te.start-U.start);let de=0;for(let Te=1;Te<le.length;Te++){let U=le[de],j=le[Te],ie=U.start+U.count,oe=ze(j.start,h.width,4),he=ze(U.start,h.width,4);j.start<=ie+1&&oe===he&&ze(j.start+j.count-1,h.width,4)===oe?U.count=Math.max(U.count,j.start+j.count-U.start):(++de,le[de]=j)}le.length=de+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),ce=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Te=0,U=le.length;Te<U;Te++){let j=le[Te],ie=Math.floor(j.start/4),oe=Math.ceil(j.count/4),he=ie%h.width,me=Math.floor(ie/h.width),De=oe,ae=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,he),t.pixelStorei(e.UNPACK_SKIP_ROWS,me),t.texSubImage2D(e.TEXTURE_2D,0,he,me,De,ae,z,ne,h.data)}R.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function ut(R,h,z){let ne=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ne=e.TEXTURE_3D);let te=st(R,h),le=h.source;t.bindTexture(ne,R.__webglTexture,e.TEXTURE0+z);let de=a.get(le);if(le.version!==de.__version||te===!0){if(t.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let ae=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),Be=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),we=h.colorSpace===i.NoColorSpace||ae===Be?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let ee=v(h.image,!1,r.maxTextureSize);ee=Pe(h,ee);let ce=o.convert(h.format,h.colorSpace),Te=o.convert(h.type),U=M(h.internalFormat,ce,Te,h.normalized,h.colorSpace,h.isVideoTexture);ke(ne,h);let j,ie=h.mipmaps,oe=h.isVideoTexture!==!0,he=de.__version===void 0||te===!0,me=le.dataReady,De=_(h,ee);if(h.isDepthTexture)U=l(h.format===i.DepthStencilFormat,h.type),he&&(oe?t.texStorage2D(e.TEXTURE_2D,1,U,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,U,ee.width,ee.height,0,ce,Te,null));else if(h.isDataTexture)if(ie.length>0){oe&&he&&t.texStorage2D(e.TEXTURE_2D,De,U,ie[0].width,ie[0].height);for(let ae=0,Be=ie.length;ae<Be;ae++)j=ie[ae],oe?me&&t.texSubImage2D(e.TEXTURE_2D,ae,0,0,j.width,j.height,ce,Te,j.data):t.texImage2D(e.TEXTURE_2D,ae,U,j.width,j.height,0,ce,Te,j.data);h.generateMipmaps=!1}else oe?(he&&t.texStorage2D(e.TEXTURE_2D,De,U,ee.width,ee.height),me&&Lt(h,ee,ce,Te)):t.texImage2D(e.TEXTURE_2D,0,U,ee.width,ee.height,0,ce,Te,ee.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){oe&&he&&t.texStorage3D(e.TEXTURE_2D_ARRAY,De,U,ie[0].width,ie[0].height,ee.depth);for(let ae=0,Be=ie.length;ae<Be;ae++)if(j=ie[ae],h.format!==i.RGBAFormat)if(ce!==null)if(oe){if(me)if(h.layerUpdates.size>0){let we=(0,i.getByteLength)(j.width,j.height,h.format,h.type);for(let _e of h.layerUpdates){let He=j.data.subarray(_e*we/j.data.BYTES_PER_ELEMENT,(_e+1)*we/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,_e,j.width,j.height,1,ce,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,ce,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,U,j.width,j.height,ee.depth,0,j.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?me&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,ce,Te,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ae,U,j.width,j.height,ee.depth,0,ce,Te,j.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(e.TEXTURE_2D,De,U,ie[0].width,ie[0].height);for(let ae=0,Be=ie.length;ae<Be;ae++)j=ie[ae],h.format!==i.RGBAFormat?ce!==null?oe?me&&t.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(e.TEXTURE_2D,ae,U,j.width,j.height,0,j.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?me&&t.texSubImage2D(e.TEXTURE_2D,ae,0,0,j.width,j.height,ce,Te,j.data):t.texImage2D(e.TEXTURE_2D,ae,U,j.width,j.height,0,ce,Te,j.data)}else if(h.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(e.TEXTURE_2D_ARRAY,De,U,ee.width,ee.height,ee.depth),me)if(h.layerUpdates.size>0){let ae=(0,i.getByteLength)(ee.width,ee.height,h.format,h.type);for(let Be of h.layerUpdates){let we=ee.data.subarray(Be*ae/ee.data.BYTES_PER_ELEMENT,(Be+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,ce,Te,we)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,Te,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,U,ee.width,ee.height,ee.depth,0,ce,Te,ee.data);else if(h.isData3DTexture)oe?(he&&t.texStorage3D(e.TEXTURE_3D,De,U,ee.width,ee.height,ee.depth),me&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,Te,ee.data)):t.texImage3D(e.TEXTURE_3D,0,U,ee.width,ee.height,ee.depth,0,ce,Te,ee.data);else if(h.isFramebufferTexture){if(he)if(oe)t.texStorage2D(e.TEXTURE_2D,De,U,ee.width,ee.height);else{let ae=ee.width,Be=ee.height;for(let we=0;we<De;we++)t.texImage2D(e.TEXTURE_2D,we,U,ae,Be,0,ce,Te,null),ae>>=1,Be>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ae=e.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ae){ae.appendChild(ee),C.add(h),ae.onpaint=He=>{let xt=He.changedElements;for(let Qt of C)xt.includes(Qt.image)&&(Qt.needsUpdate=!0)},ae.requestPaint();return}let Be;try{Be=ae.getElementImageDefaultSize(ee)}catch(He){if(He.name!=="InvalidStateError")throw He;ae.requestPaint();return}let we=Math.ceil(Be.width),_e=Math.ceil(Be.height);if(we===0||_e===0)return;(he||R.__width!==we||R.__height!==_e)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,we,_e,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=we,R.__height=_e),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:we,height:_e}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&he){let ae=Fe(ie[0]);t.texStorage2D(e.TEXTURE_2D,De,U,ae.width,ae.height)}for(let ae=0,Be=ie.length;ae<Be;ae++)j=ie[ae],oe?me&&t.texSubImage2D(e.TEXTURE_2D,ae,0,0,ce,Te,j):t.texImage2D(e.TEXTURE_2D,ae,U,ce,Te,j);h.generateMipmaps=!1}else if(oe){if(he){let ae=Fe(ee);t.texStorage2D(e.TEXTURE_2D,De,U,ae.width,ae.height)}me&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Te,ee)}else t.texImage2D(e.TEXTURE_2D,0,U,ce,Te,ee);N(h)&&h.mipmapsAutoUpdate===!0&&I(ne),de.__version=le.version,h.onUpdate&&h.onUpdate(h)}R.__version=h.version}function kt(R,h,z){if(h.image.length!==6)return;let ne=st(R,h),te=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+z);let le=a.get(te);if(te.version!==le.__version||ne===!0){t.activeTexture(e.TEXTURE0+z);let de=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),J=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),ee=h.colorSpace===i.NoColorSpace||de===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ce=h.isCompressedTexture||h.image[0].isCompressedTexture,Te=h.image[0]&&h.image[0].isDataTexture,U=[];for(let _e=0;_e<6;_e++)!ce&&!Te?U[_e]=v(h.image[_e],!0,r.maxCubemapSize):U[_e]=Te?h.image[_e].image:h.image[_e],U[_e]=Pe(h,U[_e]);let j=U[0],ie=o.convert(h.format,h.colorSpace),oe=o.convert(h.type),he=M(h.internalFormat,ie,oe,h.normalized,h.colorSpace),me=h.isVideoTexture!==!0,De=le.__version===void 0||ne===!0,ae=te.dataReady,Be=_(h,j);ke(e.TEXTURE_CUBE_MAP,h);let we;if(h.isDepthTexture){if(he=l(h.format===i.DepthStencilFormat,h.type),De)if(me)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,he,j.width,j.height);else for(let _e=0;_e<6;_e++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,j.width,j.height,0,ie,oe,null)}else if(ce){me&&De&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Be,he,j.width,j.height);for(let _e=0;_e<6;_e++){we=U[_e].mipmaps;for(let He=0;He<we.length;He++){let xt=we[He];h.format!==i.RGBAFormat?ie!==null?me?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,xt.width,xt.height,ie,xt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,he,xt.width,xt.height,0,xt.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,xt.width,xt.height,ie,oe,xt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,he,xt.width,xt.height,0,ie,oe,xt.data)}}}else{if(we=h.mipmaps,me&&De){we.length>0&&Be++;let _e=Fe(U[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Be,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){me?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,U[_e].width,U[_e].height,ie,oe,U[_e].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,U[_e].width,U[_e].height,0,ie,oe,U[_e].data);for(let He=0;He<we.length;He++){let Qt=we[He].image[_e].image;me?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,Qt.width,Qt.height,ie,oe,Qt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,he,Qt.width,Qt.height,0,ie,oe,Qt.data)}}else{me?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,oe,U[_e]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,ie,oe,U[_e]);for(let He=0;He<we.length;He++){let xt=we[He];me?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ie,oe,xt.image[_e]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,he,ie,oe,xt.image[_e])}}}N(h)&&h.mipmapsAutoUpdate===!0&&I(e.TEXTURE_CUBE_MAP),le.__version=te.version,h.onUpdate&&h.onUpdate(h)}R.__version=h.version}function lt(R,h,z,ne,te,le){let de=o.convert(z.format,z.colorSpace),J=o.convert(z.type),ee=M(z.internalFormat,de,J,z.normalized,z.colorSpace),ce=a.get(h),Te=a.get(z);if(Te.__renderTarget=h,!ce.__hasExternalTextures){let U=Math.max(1,h.width>>le),j=Math.max(1,h.height>>le);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?t.texImage3D(te,le,ee,U,j,h.depth,0,de,J,null):t.texImage2D(te,le,ee,U,j,0,de,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,R),fe(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,te,Te.__webglTexture,0,ft(h)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,te,Te.__webglTexture,le),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Zt(R,h,z){if(e.bindRenderbuffer(e.RENDERBUFFER,R),h.depthBuffer){let ne=h.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,le=l(h.stencilBuffer,te),de=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ft(h),le,h.width,h.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,ft(h),le,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,le,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,R)}else{let ne=h.textures;for(let te=0;te<ne.length;te++){let le=ne[te],de=o.convert(le.format,le.colorSpace),J=o.convert(le.type),ee=M(le.internalFormat,de,J,le.normalized,le.colorSpace);fe(h)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ft(h),ee,h.width,h.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,ft(h),ee,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,ee,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(R,h,z){let ne=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,R),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=a.get(h.depthTexture);te.__renderTarget=h;let le=ne?h.depthTexture.image[0]:h.depthTexture.image;(!te.__webglTexture||le.width!==h.width||le.height!==h.height)&&(le.width=h.width,le.height=h.height,h.depthTexture.needsUpdate=!0),ne?Se(h.depthTexture,0):re(h.depthTexture,0);let de=te.__webglTexture,J=ft(h),ee=ne?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,ce=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)fe(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ee,de,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ce,ee,de,0);else if(h.depthTexture.format===i.DepthStencilFormat)fe(h)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ee,de,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ce,ee,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(R){let h=a.get(R),z=R.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ne){let te=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),h.__depthDisposeCallback=te}h.__boundDepthTexture=ne}if(R.depthTexture&&!h.__autoAllocateDepthBuffer)if(z)for(let ne=0;ne<6;ne++)Pt(h.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Pt(h.__webglFramebuffer[0],R,0):Pt(h.__webglFramebuffer,R,0);else if(z){h.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[ne]),h.__webglDepthbuffer[ne]===void 0)h.__webglDepthbuffer[ne]=e.createRenderbuffer(),Zt(h.__webglDepthbuffer[ne],R,!1);else{let te=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=h.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),Zt(h.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,le)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function zt(R,h,z){let ne=a.get(R);h!==void 0&&lt(ne.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&Ht(R)}function Wt(R){let h=R.texture,z=a.get(R),ne=a.get(h);R.addEventListener("dispose",w),E(R);let te=R.textures,le=R.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=h.version,s.memory.textures++),le){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(h.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let ee=0;ee<h.mipmaps.length;ee++)z.__webglFramebuffer[J][ee]=e.createFramebuffer()}else z.__webglFramebuffer[J]=e.createFramebuffer()}else{if(h.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<h.mipmaps.length;J++)z.__webglFramebuffer[J]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(de)for(let J=0,ee=te.length;J<ee;J++){let ce=a.get(te[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&fe(R)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let ee=te[J];z.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ce=o.convert(ee.format,ee.colorSpace),Te=o.convert(ee.type),U=M(ee.internalFormat,ce,Te,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),j=ft(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,U,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,z.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),Zt(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){t.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),ke(e.TEXTURE_CUBE_MAP,h);for(let J=0;J<6;J++)if(h.mipmaps.length>0)for(let ee=0;ee<h.mipmaps.length;ee++)lt(z.__webglFramebuffer[J][ee],R,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else lt(z.__webglFramebuffer[J],R,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);N(h)?I(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,ee=te.length;J<ee;J++){let ce=te[J],Te=a.get(ce),U=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(U,Te.__webglTexture),ke(U,ce),lt(z.__webglFramebuffer,R,ce,e.COLOR_ATTACHMENT0+J,U,0),N(ce)&&I(U)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),ke(J,h),h.mipmaps.length>0)for(let ee=0;ee<h.mipmaps.length;ee++)lt(z.__webglFramebuffer[ee],R,h,e.COLOR_ATTACHMENT0,J,ee);else lt(z.__webglFramebuffer,R,h,e.COLOR_ATTACHMENT0,J,0);N(h)?I(J):h.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ht(R)}function G(R){let h=R.textures;for(let z=0,ne=h.length;z<ne;z++){let te=h[z];if(N(te)&&te.mipmapsAutoUpdate===!0){let le=P(R),de=a.get(te).__webglTexture;t.bindTexture(le,de),I(le),t.unbindTexture()}}}let Xt=[];function ct(R){if(R.samples>0){if(fe(R)===!1){let h=R.textures,z=R.width,ne=R.height,te=e.COLOR_BUFFER_BIT,le=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=a.get(R),J=h.length>1;if(J)for(let ce=0;ce<h.length;ce++)t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<h.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let Te=a.get(h[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Te,0)}e.blitFramebuffer(0,0,z,ne,0,0,z,ne,te,e.NEAREST),p===!0&&(Xt.length=0,Xt.push(e.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<h.length;ce++){t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let Te=a.get(h[ce]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,Te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&p){let h=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function ft(R){return Math.min(r.maxSamples,R.samples)}function fe(R){let h=a.get(R);return R.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Et(R){let h=s.render.frame;y.get(R)!==h&&(y.set(R,h),R.update())}function Pe(R,h){let z=R.colorSpace,ne=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==i.LinearSRGBColorSpace&&z!==i.NoColorSpace&&(i.ColorManagement.getTransfer(z)===i.SRGBTransfer?(ne!==i.RGBAFormat||te!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",z)),h}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(T.width=R.naturalWidth||R.width,T.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(T.width=R.displayWidth,T.height=R.displayHeight):(T.width=R.width,T.height=R.height),T}this.allocateTextureUnit=ye,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=se,this.setTexture2D=re,this.setTexture2DArray=Ee,this.setTexture3D=Le,this.setTextureCube=Se,this.rebindTextures=zt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=fe,this.dispose=H}function eu(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var tu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nu=`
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

}`,Ra=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:tu,fragmentShader:nu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Aa=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,f="local-floor",p=1,T=null,y=null,C=null,x=null,L=null,g=null,A=typeof XRWebGLBinding<"u",d=new Ra,c={},v=t.getContextAttributes(),N=null,I=null,P=[],M=[],l=new i.Vector2,_=null,E=null,S=new i.PerspectiveCamera;S.viewport=new i.Vector4;let D=new i.PerspectiveCamera;D.viewport=new i.Vector4;let w=[S,D],b=new i.ArrayCamera,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let re=P[V];return re===void 0&&(re=new i.WebXRController,P[V]=re),re.getTargetRaySpace()},this.getControllerGrip=function(V){let re=P[V];return re===void 0&&(re=new i.WebXRController,P[V]=re),re.getGripSpace()},this.getHand=function(V){let re=P[V];return re===void 0&&(re=new i.WebXRController,P[V]=re),re.getHandSpace()};function X(V){let re=M.indexOf(V.inputSource);if(re===-1)return;let Ee=P[re];Ee!==void 0&&(Ee.update(V.inputSource,V.frame,T||s),Ee.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",$);for(let V=0;V<P.length;V++){let re=M[V];re!==null&&(M[V]=null,P[V].disconnect(re))}O=null,H=null,d.reset();for(let V in c)delete c[V];if(n.setRenderTarget(N),L=null,x=null,C=null,r=null,I=null,ye.stop(),a.isPresenting=!1,n.setPixelRatio(_),n.setSize(l.width,l.height,!1),E!==null){let V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){f=V,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||s},this.setReferenceSpace=function(V){T=V},this.getBaseLayer=function(){return x!==null?x:L},this.getBinding=function(){return C===null&&A&&(C=new XRWebGLBinding(r,t)),C},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(N=n.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",F),r.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(l),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Le=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?i.DepthStencilFormat:i.DepthFormat,Le=v.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Oe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:o};C=this.getBinding(),x=C.createProjectionLayer(Oe),r.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),I=new i.WebGLRenderTarget(x.textureWidth,x.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(x.textureWidth,x.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};L=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:L}),n.setPixelRatio(1),n.setSize(L.framebufferWidth,L.framebufferHeight,!1),I=new i.WebGLRenderTarget(L.framebufferWidth,L.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1,storeMultisampledDepthBuffer:L.ignoreDepthValues===!1,storeMultisampledStencilBuffer:L.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),T=null,s=await r.requestReferenceSpace(f),ye.setContext(r),ye.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function $(V){for(let re=0;re<V.removed.length;re++){let Ee=V.removed[re],Le=M.indexOf(Ee);Le>=0&&(M[Le]=null,P[Le].disconnect(Ee))}for(let re=0;re<V.added.length;re++){let Ee=V.added[re],Le=M.indexOf(Ee);if(Le===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=M.length){M.push(Ee),Le=Oe;break}else if(M[Oe]===null){M[Oe]=Ee,Le=Oe;break}if(Le===-1)break}let Se=P[Le];Se&&Se.connect(Ee)}}function K(V,re){re===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(re.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let re=V.near,Ee=V.far;d.texture!==null&&(d.depthNear>0&&(re=d.depthNear),d.depthFar>0&&(Ee=d.depthFar)),b.near=D.near=S.near=re,b.far=D.far=S.far=Ee,(O!==b.near||H!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,H=b.far),b.layers.mask=V.layers.mask|6,S.layers.mask=b.layers.mask&-5,D.layers.mask=b.layers.mask&-3;let Le=V.parent,Se=b.cameras;K(b,Le);for(let Oe=0;Oe<Se.length;Oe++)K(Se[Oe],Le);b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),Y(V,b,Le)};function Y(V,re,Ee){Ee===null?V.matrix.copy(re.matrixWorld):(V.matrix.copy(Ee.matrixWorld),V.matrix.invert(),V.matrix.multiply(re.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(re.projectionMatrix),V.projectionMatrixInverse.copy(re.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=i.RAD2DEG*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&L===null))return p},this.setFoveation=function(V){p=V,x!==null&&(x.fixedFoveation=V),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(b)},this.getCameraTexture=function(V){return c[V]};let Q=null;function se(V,re){if(y=re.getViewerPose(T||s),g=re,y!==null){let Ee=y.views;L!==null&&(n.setRenderTargetFramebuffer(I,L.framebuffer),n.setRenderTarget(I));let Le=!1;Ee.length!==b.cameras.length&&(b.cameras.length=0,Le=!0);for(let Ie=0;Ie<Ee.length;Ie++){let ke=Ee[Ie],st=null;if(L!==null)st=L.getViewport(ke);else{let Lt=C.getViewSubImage(x,ke);st=Lt.viewport,Ie===0&&(n.setRenderTargetTextures(I,Lt.colorTexture,Lt.depthStencilTexture),n.setRenderTarget(I))}let ze=w[Ie];ze===void 0&&(ze=new i.PerspectiveCamera,ze.layers.enable(Ie),ze.viewport=new i.Vector4,w[Ie]=ze),ze.matrix.fromArray(ke.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(ke.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(st.x,st.y,st.width,st.height),Ie===0&&(b.matrix.copy(ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Le===!0&&b.cameras.push(ze)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){C=a.getBinding();let Ie=C.getDepthInformation(Ee[0]);Ie&&Ie.isValid&&Ie.texture&&d.init(Ie,r.renderState)}if(Se&&Se.includes("camera-access")&&A){n.state.unbindTexture(),C=a.getBinding();for(let Ie=0;Ie<Ee.length;Ie++){let ke=Ee[Ie].camera;if(ke){let st=c[ke];st||(st=new i.ExternalTexture,c[ke]=st);let ze=C.getCameraImage(ke);st.sourceTexture=ze}}}}for(let Ee=0;Ee<P.length;Ee++){let Le=M[Ee],Se=P[Ee];Le!==null&&Se!==void 0&&Se.update(Le,re,T||s)}Q&&Q(V,re),re.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:re}),g=null}let ye=new Kr;ye.setAnimationLoop(se),this.setAnimationLoop=function(V){Q=V},this.dispose=function(){}}},iu=new i.Matrix4,ao=new i.Matrix3;ao.set(-1,0,0,0,1,0,0,0,1);function au(e,n){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function a(d,c){c.color.getRGB(d.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function r(d,c,v,N,I){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?o(d,c):c.isMeshLambertMaterial?(o(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(o(d,c),C(d,c)):c.isMeshPhongMaterial?(o(d,c),y(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(o(d,c),x(d,c),c.isMeshPhysicalMaterial&&L(d,c,I)):c.isMeshMatcapMaterial?(o(d,c),g(d,c)):c.isMeshDepthMaterial?o(d,c):c.isMeshDistanceMaterial?(o(d,c),A(d,c)):c.isMeshNormalMaterial?o(d,c):c.isLineBasicMaterial?(s(d,c),c.isLineDashedMaterial&&f(d,c)):c.isPointsMaterial?p(d,c,v,N):c.isSpriteMaterial?T(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function o(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===i.BackSide&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===i.BackSide&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);let v=n.get(c),N=v.envMap,I=v.envMapRotation;N&&(d.envMap.value=N,d.envMapRotation.value.setFromMatrix4(iu.makeRotationFromEuler(I)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ao),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function s(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function f(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function p(d,c,v,N){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*v,d.scale.value=N*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function T(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function y(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function C(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function x(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function L(d,c,v){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===i.BackSide&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,c){c.matcap&&(d.matcap.value=c.matcap)}function A(d,c){let v=n.get(c).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function ru(e,n,t,a){let r={},o={};function s(v,N){let I=N.program;a.uniformBlockBinding(v,I,r[v.id])}function f(v,N){let I=r[v.id];I===void 0&&(g(v),I=p(v),r[v.id]=I,v.addEventListener("dispose",d));let P=N.program;a.updateUBOMapping(v,P);let M=n.render.frame;o[v.id]!==M&&(T(v),o[v.id]=M)}function p(v){let N=e.createBuffer(),I=v.__size,P=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,I,P),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function T(v){let N=r[v.id],I=v.uniforms,P=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let M=0,l=I.length;M<l;M++){let _=I[M];if(Array.isArray(_))for(let E=0,S=_.length;E<S;E++)y(_[E],M,E,P);else y(_,M,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function y(v,N,I,P){if(x(v,N,I,P)===!0){let M=v.__offset,l=v.value;if(Array.isArray(l)){let _=0;for(let E=0;E<l.length;E++){let S=l[E],D=A(S,!0);C(S,v.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else C(l,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,v.__data)}}function C(v,N,I){typeof v=="number"||typeof v=="boolean"?N[I]=v:v.isMatrix3?(N[I]=v.elements[0],N[I+1]=v.elements[1],N[I+2]=v.elements[2],N[I+3]=0,N[I+4]=v.elements[3],N[I+5]=v.elements[4],N[I+6]=v.elements[5],N[I+7]=0,N[I+8]=v.elements[6],N[I+9]=v.elements[7],N[I+10]=v.elements[8],N[I+11]=0):ArrayBuffer.isView(v)?N.set(v.subarray(0,N.length-I),I):v.toArray(N,I)}function x(v,N,I,P){let M=v.value,l=N+"_"+I;if(Array.isArray(M)){P[l]===void 0&&(P[l]=[]);let _=P[l],E=!1;for(let S=0;S<M.length;S++)L(M[S],_,S)===!0&&(E=!0);return E}return L(M,P,l)}function L(v,N,I){if(N[I]===void 0)return typeof v=="number"||typeof v=="boolean"?N[I]=v:ArrayBuffer.isView(v)?N[I]=v.slice():N[I]=v.clone(),!0;{let P=N[I];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return N[I]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function g(v){let N=v.uniforms,I=0,P=16;for(let l=0,_=N.length;l<_;l++){let E=Array.isArray(N[l])?N[l]:[N[l]];for(let S=0,D=E.length;S<D;S++){let w=E[S],b=Array.isArray(w.value)?w.value:[w.value],O=Array.isArray(N[l])||Array.isArray(w.value),H=I;for(let F=0,$=b.length;F<$;F++){let K=b[F],Y=A(K,O),Q=I%P,se=Q%Y.boundary,ye=Q+se;I+=se,ye!==0&&P-ye<Y.storage&&(I+=P-ye),F===0&&(H=I),I+=Y.storage}let X=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new X((I-H)/Float32Array.BYTES_PER_ELEMENT),w.__offset=H}}let M=I%P;return M>0&&(I+=P-M),v.__size=I,v.__cache={},this}function A(v,N){let I={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(I.boundary=4,I.storage=4):v.isVector2?(I.boundary=8,I.storage=8):v.isVector3||v.isColor?(I.boundary=16,I.storage=12):v.isVector4?(I.boundary=16,I.storage=16):v.isMatrix3?(I.boundary=16,I.storage=48):v.isMatrix4?(I.boundary=16,I.storage=64):v.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(I.boundary=16,I.storage=v.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",v),N===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function d(v){let N=v.target;N.removeEventListener("dispose",d),e.deleteBuffer(r[N.id]),delete r[N.id],delete o[N.id]}function c(){for(let v in r)e.deleteBuffer(r[v]);r={},o={}}return{bind:s,update:f,dispose:c}}var ou=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null;function su(){return sn===null&&(sn=new i.DataTexture(ou,16,16,i.RGFormat,i.HalfFloatType),sn.name="DFG_LUT",sn.minFilter=i.LinearFilter,sn.magFilter=i.LinearFilter,sn.wrapS=i.ClampToEdgeWrapping,sn.wrapT=i.ClampToEdgeWrapping,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}var Ii=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:T=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:C=!1,reversedDepthBuffer:x=!1,outputBufferType:L=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let g;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=a.getContextAttributes().alpha}else g=s;let A=L,d=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),c=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),v=new Uint32Array(4),N=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,M=null,l=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,D=!1,w=null,b=null,O=null,H=null;this._outputColorSpace=i.SRGBColorSpace;let X=0,F=0,$=null,K=-1,Y=null,Q=new i.Vector4,se=new i.Vector4,ye=null,V=new i.Color(0),re=0,Ee=t.width,Le=t.height,Se=1,Oe=null,ht=null,Ie=new i.Vector4(0,0,Ee,Le),ke=new i.Vector4(0,0,Ee,Le),st=!1,ze=new i.Frustum,Lt=new i.FrustumArray,ut=!1,kt=!1,lt=new i.Matrix4,Zt=new i.Vector3,Pt=new i.Vector4,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Wt(){return $===null?Se:1}let G=a;function Xt(m,B){return t.getContext(m,B)}let ct,ft,fe,Et,Pe,Fe,R,h,z,ne,te,le,de,J,ee,ce,Te,U,j,ie,oe,he,me;try{let m={alpha:!0,depth:r,stencil:o,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:T,powerPreference:y,failIfMajorPerformanceCaveat:C};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",_e,!1),G===null){let B="webgl2";if(G=Xt(B,m),G===null)throw Xt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(m){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),(0,i.error)("WebGLRenderer: "+m.message),m}function De(){ct=new vf(G),ct.init(),oe=new eu(G,ct),ft=new sf(G,ct,n,oe),fe=new jd(G,ct),ft.reversedDepthBuffer&&x&&fe.buffers.depth.setReversed(!0),b=G.createFramebuffer(),O=G.createFramebuffer(),H=G.createFramebuffer(),Et=new Ef(G),Pe=new Bd,Fe=new Jd(G,ct,fe,Pe,ft,oe,Et),R=new gf(S),h=new xs(G),he=new rf(G,h),z=new xf(G,h,Et,he),ne=new Tf(G,z,h,he,Et),U=new Mf(G,ft,Fe),ee=new lf(Pe),te=new Od(S,R,ct,ft,he,ee),le=new au(S,Pe),de=new Gd,J=new qd(ct),Te=new af(S,R,fe,ne,g,p),ce=new Qd(S,ne,ft),me=new ru(G,Et,ft,fe),j=new of(G,ct,Et),ie=new Sf(G,ct,Et),Et.programs=te.programs,S.capabilities=ft,S.extensions=ct,S.properties=Pe,S.renderLists=de,S.shadowMap=ce,S.state=fe,S.info=Et}A!==i.UnsignedByteType&&(E=new Af(A,t.width,t.height,f,r,o));let ae=new Aa(S,G);this.xr=ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let m=ct.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=ct.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(m){m===void 0||m===Se||(Se=m,this.setSize(Ee,Le,!1))},this.getSize=function(m){return m.set(Ee,Le)},this.setSize=function(m,B,Z=!0){if(ae.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=m,Le=B,t.width=Math.floor(m*Se),t.height=Math.floor(B*Se),Z===!0&&(t.style.width=m+"px",t.style.height=B+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,m,B)},this.getDrawingBufferSize=function(m){return m.set(Ee*Se,Le*Se).floor()},this.setDrawingBufferSize=function(m,B,Z){Ee=m,Le=B,Se=Z,t.width=Math.floor(m*Z),t.height=Math.floor(B*Z),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,m,B)},this.setEffects=function(m){if(A===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let B=0;B<m.length;B++)if(m[B].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(Q)},this.getViewport=function(m){return m.copy(Ie)},this.setViewport=function(m,B,Z,W){m.isVector4?Ie.set(m.x,m.y,m.z,m.w):Ie.set(m,B,Z,W),fe.viewport(Q.copy(Ie).multiplyScalar(Wt()).round())},this.getScissor=function(m){return m.copy(ke)},this.setScissor=function(m,B,Z,W){m.isVector4?ke.set(m.x,m.y,m.z,m.w):ke.set(m,B,Z,W),fe.scissor(se.copy(ke).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(m){fe.setScissorTest(st=m)},this.setOpaqueSort=function(m){Oe=m},this.setTransparentSort=function(m){ht=m},this.getClearColor=function(m){return m.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(m=!0,B=!0,Z=!0){let W=0;if(m){let q=!1;if($!==null){let ue=$.texture.format;q=d.has(ue)}if(q){let ue=$.texture.type,Re=c.has(ue),pe=Te.getClearColor(),xe=Te.getClearAlpha(),Ce=pe.r,Ue=pe.g,We=pe.b;Re?(v[0]=Ce,v[1]=Ue,v[2]=We,v[3]=xe,G.clearBufferuiv(G.COLOR,0,v)):(N[0]=Ce,N[1]=Ue,N[2]=We,N[3]=xe,G.clearBufferiv(G.COLOR,0,N))}else W|=G.COLOR_BUFFER_BIT}B&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),w=m},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),E!==null&&E.dispose(),Te.dispose(),de.dispose(),J.dispose(),Fe.dispose(),Pe.dispose(),R.dispose(),ne.dispose(),z.dispose(),he.dispose(),me.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",hr),ae.removeEventListener("sessionend",mr),Fn.stop()};function Be(m){m.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),D=!0}function we(){(0,i.log)("WebGLRenderer: Context Restored."),D=!1;let m=Et.autoReset,B=ce.enabled,Z=ce.autoUpdate,W=ce.needsUpdate,q=ce.type;De(),Et.autoReset=m,ce.enabled=B,ce.autoUpdate=Z,ce.needsUpdate=W,ce.type=q}function _e(m){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function He(m){let B=m.target;B.removeEventListener("dispose",He),xt(B)}function xt(m){Qt(m),Pe.remove(m)}function Qt(m){let B=Pe.get(m).programs;B!==void 0&&(B.forEach(function(Z){te.releaseProgram(Z)}),(m.isShaderMaterial||m.isNodeMaterial)&&te.releaseShaderCache(m))}this.renderBufferDirect=function(m,B,Z,W,q,ue){B===null&&(B=Ht);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=cs(m,B,Z,W,q);fe.setMaterial(W,Re);let xe=Z.index,Ce=1;if(W.wireframe===!0){if(xe=z.getWireframeAttribute(Z),xe===void 0)return;Ce=2}let Ue=Z.drawRange,We=Z.attributes.position,be=Ue.start*Ce,Ve=(Ue.start+Ue.count)*Ce;ue!==null&&(be=Math.max(be,ue.start*Ce),Ve=Math.min(Ve,(ue.start+ue.count)*Ce)),xe!==null?(be=Math.max(be,0),Ve=Math.min(Ve,xe.count)):We!=null&&(be=Math.max(be,0),Ve=Math.min(Ve,We.count));let pt=Ve-be;if(pt<0||pt===1/0)return;he.setup(q,W,pe,Z,xe);let nt,et=j;if(xe!==null&&(nt=h.get(xe),et=ie,et.setIndex(nt)),q.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*Wt()),et.setMode(G.LINES)):et.setMode(G.TRIANGLES);else if(q.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),fe.setLineWidth(Dt*Wt()),q.isLineSegments?et.setMode(G.LINES):q.isLineLoop?et.setMode(G.LINE_LOOP):et.setMode(G.LINE_STRIP)}else q.isPoints?et.setMode(G.POINTS):q.isSprite&&et.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Dt=q._multiDrawStarts,Ae=q._multiDrawCounts,Ft=q._multiDrawCount,Ze=xe?h.get(xe).bytesPerElement:1,On=Pe.get(W).currentProgram.getUniforms();for(let It=0;It<Ft;It++)On.setValue(G,"_gl_DrawID",It),et.render(Dt[It]/Ze,Ae[It])}else if(q.isInstancedMesh)et.renderInstances(be,pt,q.count);else if(Z.isInstancedBufferGeometry){let Dt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,Dt);et.renderInstances(be,pt,Ae)}else et.render(be,pt)};function pr(m,B,Z,W){w!==null&&m.isNodeMaterial&&w.setObject(W,m),ut===!0&&ee.setState(m,Z,!1),m.transparent===!0&&m.side===i.DoubleSide&&m.forceSinglePass===!1?(m.side=i.BackSide,m.needsUpdate=!0,ii(m,B,W),m.side=i.FrontSide,m.needsUpdate=!0,ii(m,B,W),m.side=i.DoubleSide):ii(m,B,W)}this.compile=function(m,B,Z=null){Z===null&&(Z=m),w!==null&&w.renderStart(m,B,Z),M=J.get(Z),M.init(B),_.push(M),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),m!==Z&&m.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),w!==null&&w.updateLights(M.state.lightsArray),kt=this.localClippingEnabled,ut=ee.init(this.clippingPlanes,kt),ut===!0&&ee.setGlobalState(this.clippingPlanes,B),w!==null&&ce.render(M.state.shadowsArray,Z,B);let W=new Set;return m.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ue=q.material;if(ue)if(Array.isArray(ue))for(let Re=0;Re<ue.length;Re++){let pe=ue[Re];pr(pe,Z,B,q),W.add(pe)}else pr(ue,Z,B,q),W.add(ue)}),M=_.pop(),w!==null&&w.renderEnd(),W},this.compileAsync=function(m,B,Z=null){let W=this.compile(m,B,Z);return new Promise(q=>{function ue(){if(W.forEach(function(Re){let xe=Pe.get(Re).currentProgram;(xe===void 0||xe.isReady())&&W.delete(Re)}),W.size===0){q(m);return}setTimeout(ue,10)}ct.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ua=null;function ss(m){ua&&ua(m)}function hr(){Fn.stop()}function mr(){Fn.start()}let Fn=new Kr;Fn.setAnimationLoop(ss),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(m){ua=m,ae.setAnimationLoop(m),m===null?Fn.stop():Fn.start()},ae.addEventListener("sessionstart",hr),ae.addEventListener("sessionend",mr),this.render=function(m,B){if(B!==void 0&&B.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;w!==null&&w.renderStart(m,B);let Z=ae.enabled===!0&&ae.isPresenting===!0,W=E!==null&&($===null||Z)&&E.begin(S,$);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),m.isScene===!0&&m.onBeforeRender(S,m,B,$),M=J.get(m,_.length),M.init(B),M.state.textureUnits=Fe.getTextureUnits(),_.push(M),lt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Lt.setFromArrayCamera(B):ze.setFromProjectionMatrix(lt,i.WebGLCoordinateSystem,B.reversedDepth),kt=this.localClippingEnabled,ut=ee.init(this.clippingPlanes,kt),P=de.get(m,l.length),P.init(),l.push(P),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Re=S.xr.getDepthSensingMesh();Re!==null&&pa(Re,B,-1/0,S.sortObjects)}pa(m,B,0,S.sortObjects),P.finish(),w!==null&&w.updateLights(M.state.lightsArray),S.sortObjects===!0&&P.sort(Oe,ht),zt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,zt&&Te.addToRenderList(P,m),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ee.beginShadows();let q=M.state.shadowsArray;if(ce.render(q,m,B),ut===!0&&ee.endShadows(),(W&&E.hasRenderPass())===!1){let Re=P.opaque,pe=P.transmissive;if(M.setupLights(),B.isArrayCamera){let xe=B.cameras;if(pe.length>0)for(let Ce=0,Ue=xe.length;Ce<Ue;Ce++){let We=xe[Ce];gr(Re,pe,m,We)}zt&&Te.render(m);for(let Ce=0,Ue=xe.length;Ce<Ue;Ce++){let We=xe[Ce];_r(P,m,We,We.viewport)}}else pe.length>0&&gr(Re,pe,m,B),zt&&Te.render(m),_r(P,m,B)}$!==null&&F===0&&(Fe.updateMultisampleRenderTarget($),Fe.updateRenderTargetMipmap($)),W&&E.end(S),m.isScene===!0&&m.onAfterRender(S,m,B),he.resetDefaultState(),K=-1,Y=null,_.pop(),_.length>0?(M=_[_.length-1],Fe.setTextureUnits(M.state.textureUnits),ut===!0&&ee.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,l.pop(),l.length>0?P=l[l.length-1]:P=null,w!==null&&w.renderEnd()};function pa(m,B,Z,W){if(m.visible===!1)return;if(m.layers.test(B.layers)){if(m.isGroup)Z=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(B);else if(m.isLight)M.pushLight(m),m.castShadow&&M.pushShadow(m);else if(m.isSprite){let Re=B.isArrayCamera?Lt:ze;if(!m.frustumCulled||m.intersectsFrustum(Re)){W&&Pt.setFromMatrixPosition(m.matrixWorld).applyMatrix4(lt);let pe=ne.update(m),xe=m.material;xe.visible&&P.push(m,pe,xe,Z,Pt.z,null,B)}}else if(m.isMesh||m.isLine||m.isPoints){let Re=B.isArrayCamera?Lt:ze;if(!m.frustumCulled||m.intersectsFrustum(Re)){let pe=ne.update(m),xe=m.material;if(W&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Pt.copy(m.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Pt.copy(pe.boundingSphere.center)),Pt.applyMatrix4(m.matrixWorld).applyMatrix4(lt)),Array.isArray(xe)){let Ce=pe.groups;for(let Ue=0,We=Ce.length;Ue<We;Ue++){let be=Ce[Ue],Ve=xe[be.materialIndex];Ve&&Ve.visible&&P.push(m,pe,Ve,Z,Pt.z,be,B)}}else xe.visible&&P.push(m,pe,xe,Z,Pt.z,null,B)}}}let ue=m.children;for(let Re=0,pe=ue.length;Re<pe;Re++)pa(ue[Re],B,Z,W)}function _r(m,B,Z,W){let{opaque:q,transmissive:ue,transparent:Re}=m;M.setupLightsView(Z),ut===!0&&ee.setGlobalState(S.clippingPlanes,Z),W&&fe.viewport(Q.copy(W)),q.length>0&&wi(q,B,Z),ue.length>0&&wi(ue,B,Z),Re.length>0&&wi(Re,B,Z),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function gr(m,B,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let be=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:be?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,ft.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let ue=M.state.transmissionRenderTarget[W.id],Re=W.viewport||Q;ue.setSize(Re.z*S.transmissionResolutionScale,Re.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),xe=S.getActiveCubeFace(),Ce=S.getActiveMipmapLevel();S.setRenderTarget(ue),S.getClearColor(V),re=S.getClearAlpha(),re<1&&S.setClearColor(16777215,.5),S.clear(),zt&&Te.render(Z);let Ue=S.toneMapping;S.toneMapping=i.NoToneMapping;let We=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),ut===!0&&ee.setGlobalState(S.clippingPlanes,W),wi(m,Z,W),Fe.updateMultisampleRenderTarget(ue),Fe.updateRenderTargetMipmap(ue),ct.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ve=0,pt=B.length;Ve<pt;Ve++){let nt=B[Ve],{object:et,geometry:Dt,material:Ae,group:Ft}=nt;if(Ae.side===i.DoubleSide&&et.layers.test(W.layers)){let Ze=Ae.side;Ae.side=i.BackSide,Ae.needsUpdate=!0,vr(et,Z,W,Dt,Ae,Ft),Ae.side=Ze,Ae.needsUpdate=!0,be=!0}}be===!0&&(Fe.updateMultisampleRenderTarget(ue),Fe.updateRenderTargetMipmap(ue))}S.setRenderTarget(pe,xe,Ce),S.setClearColor(V,re),We!==void 0&&(W.viewport=We),S.toneMapping=Ue}function wi(m,B,Z){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,ue=m.length;q<ue;q++){let Re=m[q],{object:pe,geometry:xe,group:Ce}=Re,Ue=Re.material;Ue.allowOverride===!0&&W!==null&&(Ue=W),pe.layers.test(Z.layers)&&vr(pe,B,Z,xe,Ue,Ce)}}function vr(m,B,Z,W,q,ue){w!==null&&q.isNodeMaterial&&w.setObject(m,q),m.onBeforeRender(S,B,Z,W,q,ue),m.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),q.onBeforeRender(S,B,Z,W,m,ue),q.transparent===!0&&q.side===i.DoubleSide&&q.forceSinglePass===!1?(q.side=i.BackSide,q.needsUpdate=!0,S.renderBufferDirect(Z,B,W,q,m,ue),q.side=i.FrontSide,q.needsUpdate=!0,S.renderBufferDirect(Z,B,W,q,m,ue),q.side=i.DoubleSide):S.renderBufferDirect(Z,B,W,q,m,ue),m.onAfterRender(S,B,Z,W,q,ue)}function xr(m){let B=0;for(let Z of m)Z.texture!==null&&B++;return B}function ii(m,B,Z){B.isScene!==!0&&(B=Ht);let W=Pe.get(m),q=M.state.lights,ue=M.state.shadowsArray,Re=q.state.version,pe=te.getParameters(m,q.state,ue,B,Z,M.state.lightProbeGridArray),xe=te.getProgramCacheKey(pe),Ce=W.programs;W.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ue=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;W.envMap=R.get(m.envMap||W.environment,Ue),W.envMapRotation=W.environment!==null&&m.envMap===null?B.environmentRotation:m.envMapRotation,Ce===void 0&&(m.addEventListener("dispose",He),Ce=new Map,W.programs=Ce,W.programVariants=new Map);let We=Ce.get(xe);if(We!==void 0){if(W.currentProgram===We&&W.lightsStateVersion===Re)return Er(m,pe),We}else pe.uniforms=te.getUniforms(m),w!==null&&m.isNodeMaterial&&w.build(m,Z,pe),m.onBeforeCompile(pe,S),We=te.acquireProgram(pe,xe),Ce.set(xe,We),W.uniforms=pe.uniforms;let be=W.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(be.clippingPlanes=ee.uniform),Er(m,pe),W.needsLights=ds(m),W.lightsStateVersion=Re,W.needsLights&&(be.ambientLightColor.value=q.state.ambient,be.sunLights.value=q.state.sun,be.sunLightShadows.value=q.state.sunShadow,be.directionalLights.value=q.state.directional,be.directionalLightShadows.value=q.state.directionalShadow,be.spotLights.value=q.state.spot,be.spotLightShadows.value=q.state.spotShadow,be.rectAreaLights.value=q.state.rectArea,be.ltc_1.value=q.state.rectAreaLTC1,be.ltc_2.value=q.state.rectAreaLTC2,be.pointLights.value=q.state.point,be.pointLightShadows.value=q.state.pointShadow,be.hemisphereLights.value=q.state.hemi,be.sunShadowMatrix.value=q.state.sunShadowMatrix,be.sunShadowCascade.value=q.state.sunShadowCascade,be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,be.spotLightMatrix.value=q.state.spotLightMatrix,be.spotLightMap.value=q.state.spotLightMap,be.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=xr(M.state.lightProbeGridArray),W.currentProgram=We,W.uniformsList=null,We}function ls(m,B,Z,W,q){let ue=Pe.get(m),Re=ue.currentProgram.id+","+W+","+q,pe=ue.programVariants.get(Re);return pe===void 0?(pe=ii(m,B,Z),ue.programVariants.set(Re,pe)):(ue.currentProgram=pe,ue.uniformsList=null,ue.outputColorSpace=W,ue.toneMapping=q),pe}function Sr(m){if(m.uniformsList===null){let B=m.currentProgram.getUniforms();m.uniformsList=Kn.seqWithValue(B.seq,m.uniforms)}return m.uniformsList}function Er(m,B){let Z=Pe.get(m);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function cs(m,B,Z,W,q){B.isScene!==!0&&(B=Ht),Fe.resetTextureUnits();let ue=B.fog,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,pe=$===null?S.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:i.ColorManagement.workingColorSpace,xe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ce=R.get(W.envMap||Re,xe),Ue=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,We=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),be=!!Z.morphAttributes.position,Ve=!!Z.morphAttributes.normal,pt=!!Z.morphAttributes.color,nt=i.NoToneMapping;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(nt=S.toneMapping);let et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Dt=et!==void 0?et.length:0,Ae=Pe.get(W),Ft=M.state.lights;if(ut===!0&&(kt===!0||m!==Y)){let at=m===Y&&W.id===K;ee.setState(W,m,at)}let Ze=!1,On=!1;W.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Ft.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ce||W.fog===!0&&Ae.fog!==ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Ue||Ae.vertexTangents!==We||Ae.morphTargets!==be||Ae.morphNormals!==Ve||Ae.morphColors!==pt||Ae.morphTargetsCount!==Dt||Ae.numLightProbeGrids!==xr(M.state.lightProbeGridArray)?Ze=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==nt)&&(On=!0):(Ze=!0,Ae.__version=W.version);let It=Ae.currentProgram;(Ze===!0||On===!0)&&(It=On===!0?ls(W,B,q,pe,nt):ii(W,B,q),w&&W.isNodeMaterial&&w.onUpdateProgram(W,It,Ae));let yi=!1,An=!1,Bn=!1,Ye=It.getUniforms(),yt=Ae.uniforms;if(fe.useProgram(It.program)&&(yi=!0,An=!0,Bn=!0),W.id!==K&&(K=W.id,An=!0),yi||Y!==m){fe.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),Ye.setValue(G,"projectionMatrix",m.projectionMatrix),Ye.setValue(G,"viewMatrix",m.matrixWorldInverse);let Mt=Ye.map.cameraPosition;Mt!==void 0&&Mt.setValue(G,Zt.setFromMatrixPosition(m.matrixWorld)),ft.logarithmicDepthBuffer&&Ye.setValue(G,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ye.setValue(G,"isOrthographic",m.isOrthographicCamera===!0),Y!==m&&(Y=m,An=!0,Bn=!0)}if(Ae.needsLights&&(Ft.state.sunShadowMap.length>0&&Ye.setValue(G,"sunShadowMap",Ft.state.sunShadowMap,Fe),Ft.state.directionalShadowMap.length>0&&Ye.setValue(G,"directionalShadowMap",Ft.state.directionalShadowMap,Fe),Ft.state.spotShadowMap.length>0&&Ye.setValue(G,"spotShadowMap",Ft.state.spotShadowMap,Fe),Ft.state.pointShadowMap.length>0&&Ye.setValue(G,"pointShadowMap",Ft.state.pointShadowMap,Fe)),q.isSkinnedMesh){Ye.setOptional(G,q,"bindMatrix"),Ye.setOptional(G,q,"bindMatrixInverse");let at=q.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Ye.setValue(G,"boneTexture",at.boneTexture,Fe))}q.isBatchedMesh&&(Ye.setOptional(G,q,"batchingTexture"),Ye.setValue(G,"batchingTexture",q._matricesTexture,Fe),Ye.setOptional(G,q,"batchingIdTexture"),Ye.setValue(G,"batchingIdTexture",q._indirectTexture,Fe),Ye.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&Ye.setValue(G,"batchingColorTexture",q._colorsTexture,Fe));let jt=Z.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&U.update(q,Z,It),(An||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,Ye.setValue(G,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(yt.envMapIntensity.value=B.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=su()),An){if(Ye.setValue(G,"toneMappingExposure",S.toneMappingExposure),Ae.needsLights&&fs(yt,Bn),ue&&W.fog===!0&&le.refreshFogUniforms(yt,ue),le.refreshMaterialUniforms(yt,W,Se,Le,M.state.transmissionRenderTarget[m.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let at=I,Mt=0;for(let on of M.state.lightProbeGridArray)on.texture!==null&&(at.textures[Mt]=on.texture,at.min[Mt]=on.boundingBox.min,at.max[Mt]=on.boundingBox.max,at.resolution[Mt]=on.resolution,at.intensity[Mt]=on.intensity,Mt++);for(let on in at)at[on].length=Mt;yt.probesSH.value=at.textures,yt.probesMin.value=at.min,yt.probesMax.value=at.max,yt.probesResolution.value=at.resolution,yt.probesIntensity.value=at.intensity}Kn.upload(G,Sr(Ae),yt,Fe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kn.upload(G,Sr(Ae),yt,Fe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ye.setValue(G,"center",q.center),Ye.setValue(G,"modelViewMatrix",q.modelViewMatrix),Ye.setValue(G,"normalMatrix",q.normalMatrix),Ye.setValue(G,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let at=W.uniformsGroups;for(let Mt=0,on=at.length;Mt<on;Mt++){let Tr=at[Mt];me.update(Tr,It),me.bind(Tr,It)}}return It}function fs(m,B){m.ambientLightColor.needsUpdate=B,m.sunLights.needsUpdate=B,m.sunLightShadows.needsUpdate=B,m.directionalLights.needsUpdate=B,m.directionalLightShadows.needsUpdate=B,m.pointLights.needsUpdate=B,m.pointLightShadows.needsUpdate=B,m.spotLights.needsUpdate=B,m.spotLightShadows.needsUpdate=B,m.rectAreaLights.needsUpdate=B,m.hemisphereLights.needsUpdate=B}function ds(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(m,B,Z){let W=Pe.get(m);W.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(m.texture).__webglTexture=B,Pe.get(m.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,B){let Z=Pe.get(m);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(m,B=0,Z=0){$=m,X=B,F=Z;let W=null,q=!1,ue=!1;if(m){let pe=Pe.get(m);if(pe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,pe.__webglFramebuffer),Q.copy(m.viewport),se.copy(m.scissor),ye=m.scissorTest,fe.viewport(Q),fe.scissor(se),fe.setScissorTest(ye),K=-1;return}else if(pe.__webglFramebuffer===void 0)Fe.setupRenderTarget(m);else if(pe.__hasExternalTextures)Fe.rebindTextures(m,Pe.get(m.texture).__webglTexture,Pe.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let Ue=m.depthTexture;if(pe.__boundDepthTexture!==Ue){if(Ue!==null&&Pe.has(Ue)&&(m.width!==Ue.image.width||m.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(m)}}let xe=m.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Ce=Pe.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(Ce[B])?W=Ce[B][Z]:W=Ce[B],q=!0):m.samples>0&&Fe.useMultisampledRTT(m)===!1?W=Pe.get(m).__webglMultisampledFramebuffer:Array.isArray(Ce)?W=Ce[Z]:W=Ce,Q.copy(m.viewport),se.copy(m.scissor),ye=m.scissorTest}else Q.copy(Ie).multiplyScalar(Se).round(),se.copy(ke).multiplyScalar(Se).round(),ye=st;if(Z!==0&&(W=b),fe.bindFramebuffer(G.FRAMEBUFFER,W)&&fe.drawBuffers(m,W),fe.viewport(Q),fe.scissor(se),fe.setScissorTest(ye),q){let pe=Pe.get(m.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,pe.__webglTexture,Z)}else if(ue){let pe=B;for(let xe=0;xe<m.textures.length;xe++){let Ce=Pe.get(m.textures[xe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+xe,Ce.__webglTexture,Z,pe)}}else if(m!==null&&Z!==0){let pe=Pe.get(m.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pe.__webglTexture,Z)}K=-1};function Mr(m){let B=Pe.get(m);return(B.__readFormat!==m.format||B.__readType!==m.type)&&(B.__readFormat=m.format,B.__readType=m.type,B.__formatReadable=ft.textureFormatReadable(m.format),B.__typeReadable=ft.textureTypeReadable(m.type)),B}this.readRenderTargetPixels=function(m,B,Z,W,q,ue,Re,pe=0){if(!(m&&m.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Pe.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Re!==void 0&&(xe=xe[Re]),Array.isArray(xe)&&(xe=xe[0]),xe){let Ce=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,xe);try{let Ue=m.textures[pe],We=Ue.format,be=Ue.type;m.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pe);let Ve=Mr(Ue);if(Ve.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=m.width-W&&Z>=0&&Z<=m.height-q&&G.readPixels(B,Z,W,q,oe.convert(We),oe.convert(be),ue)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(m,B,Z,W,q,ue,Re,pe=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Pe.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Re!==void 0&&(xe=xe[Re]),Array.isArray(xe)&&(xe=xe[0]),xe)if(B>=0&&B<=m.width-W&&Z>=0&&Z<=m.height-q){let Ce=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,xe);let Ue=m.textures[pe],We=Ue.format,be=Ue.type;m.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pe);let Ve=Mr(Ue);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.bufferData(G.PIXEL_PACK_BUFFER,ue.byteLength,G.STREAM_READ),G.readPixels(B,Z,W,q,oe.convert(We),oe.convert(be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ce);let nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await(0,i.probeAsync)(G,nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ue),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(pt),G.deleteSync(nt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,B=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(m.image.width*W),ue=Math.floor(m.image.height*W),Re=B!==null?B.x:0,pe=B!==null?B.y:0;Fe.setTexture2D(m,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Re,pe,q,ue),fe.unbindTexture()},this.copyTextureToTexture=function(m,B,Z=null,W=null,q=0,ue=0){let Re,pe,xe,Ce,Ue,We,be,Ve,pt,nt=m.isCompressedTexture?m.mipmaps[ue]:m.image;if(Z!==null)Re=Z.max.x-Z.min.x,pe=Z.max.y-Z.min.y,xe=Z.isBox3?Z.max.z-Z.min.z:1,Ce=Z.min.x,Ue=Z.min.y,We=Z.isBox3?Z.min.z:0;else{let Ye=Math.pow(2,-q);Re=Math.floor(m.width*Ye),pe=Math.floor(m.height*Ye),m.isDataArrayTexture?xe=nt.depth:m.isData3DTexture?xe=Math.floor(nt.depth*Ye):xe=1,Ce=0,Ue=0,We=0}W!==null?(be=W.x,Ve=W.y,pt=W.z):(be=0,Ve=0,pt=0);let et=oe.convert(B.format),Dt=oe.convert(B.type),Ae;B.isData3DTexture?(Fe.setTexture3D(B,0),Ae=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Fe.setTexture2DArray(B,0),Ae=G.TEXTURE_2D_ARRAY):(Fe.setTexture2D(B,0),Ae=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let Ft=fe.getParameter(G.UNPACK_ROW_LENGTH),Ze=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),On=fe.getParameter(G.UNPACK_SKIP_PIXELS),It=fe.getParameter(G.UNPACK_SKIP_ROWS),yi=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,nt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,nt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),fe.pixelStorei(G.UNPACK_SKIP_ROWS,Ue),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,We);let An=m.isDataArrayTexture||m.isData3DTexture,Bn=B.isDataArrayTexture||B.isData3DTexture;if(m.isDepthTexture){let Ye=Pe.get(m),yt=Pe.get(B),jt=Pe.get(Ye.__renderTarget),at=Pe.get(yt.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,jt.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let Mt=0;Mt<xe;Mt++)An&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(m).__webglTexture,q,We+Mt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(B).__webglTexture,ue,pt+Mt)),G.blitFramebuffer(Ce,Ue,Ce+Re,Ue+pe,be,Ve,be+Re,Ve+pe,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||m.isRenderTargetTexture||Pe.has(m)){let Ye=Pe.get(m),yt=Pe.get(B);fe.bindFramebuffer(G.READ_FRAMEBUFFER,O),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let jt=0;jt<xe;jt++)An?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.__webglTexture,q,We+jt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ye.__webglTexture,q),Bn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yt.__webglTexture,ue,pt+jt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yt.__webglTexture,ue),q!==0?G.blitFramebuffer(Ce,Ue,Ce+Re,Ue+pe,be,Ve,be+Re,Ve+pe,G.COLOR_BUFFER_BIT,G.NEAREST):Bn?G.copyTexSubImage3D(Ae,ue,be,Ve,pt+jt,Ce,Ue,Re,pe):G.copyTexSubImage2D(Ae,ue,be,Ve,Ce,Ue,Re,pe);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Bn?m.isDataTexture||m.isData3DTexture?G.texSubImage3D(Ae,ue,be,Ve,pt,Re,pe,xe,et,Dt,nt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Ae,ue,be,Ve,pt,nt.width,nt.height,xe,et,nt.data):G.texSubImage3D(Ae,ue,be,Ve,pt,Re,pe,xe,et,Dt,nt):m.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ue,be,Ve,Re,pe,et,Dt,nt.data):m.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ue,be,Ve,nt.width,nt.height,et,nt.data):G.texSubImage2D(G.TEXTURE_2D,ue,be,Ve,Re,pe,et,Dt,nt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,Ft),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ze),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,On),fe.pixelStorei(G.UNPACK_SKIP_ROWS,It),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,yi),ue===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Ae),fe.unbindTexture()},this.initRenderTarget=function(m){Pe.get(m).__webglFramebuffer===void 0&&Fe.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Fe.setTextureCube(m,0):m.isData3DTexture?Fe.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Fe.setTexture2DArray(m,0):Fe.setTexture2D(m,0),fe.unbindTexture()},this.resetState=function(){X=0,F=0,$=null,fe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function Gt(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},f=e[0].morphTargetsRelative,p=new i.BufferGeometry;p.morphTargetsRelative=f;let T=0;for(let y=0;y<e.length;++y){let C=e[y],x=0,L=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in C.attributes){if(!a.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(C.attributes[g]),x++}if(x!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+". Make sure all geometries have the same number of attributes."),null;if(f!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in C.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[g].length!==e[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(C.morphAttributes[g]),L++}if(L!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+". Make sure all geometries have the same number of morph attributes."),null;if(n){let g;if(t)g=C.index.count;else if(C.attributes.position!==void 0)g=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+y+". The geometry must have either an index or a position attribute"),null;p.addGroup(T,g,y),T+=g}}if(t){let y=0,C=[];for(let x=0;x<e.length;++x){let L=e[x].index;for(let g=0;g<L.count;++g)C.push(L.getX(g)+y);y+=e[x].attributes.position.count}p.setIndex(C)}for(let y in o){let C=ro(o[y]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+y+" attribute."),null;p.setAttribute(y,C)}for(let y in s){let C=s[y][0].length;if(C!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[y]=[];for(let x=0;x<C;++x){let L=[];for(let A=0;A<s[y].length;++A)L.push(s[y][A][x]);let g=ro(L);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+y+" morphAttribute."),null;p.morphAttributes[y].push(g)}}}return p}function ro(e){let n,t,a,r=-1,o=0;for(let T=0;T<e.length;++T){let y=e[T];if(n===void 0&&(n=y.array.constructor),n!==y.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=y.itemSize),t!==y.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=y.normalized),a!==y.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let C=y.isInterleavedBufferAttribute?i.FloatType:y.gpuType;if(r===-1&&(r=C),r!==C)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=y.count*t}let s=new n(o),f=new i.BufferAttribute(s,t,a),p=0;for(let T=0;T<e.length;++T){let y=e[T];if(y.isInterleavedBufferAttribute){let C=p/t;for(let x=0,L=y.count;x<L;x++)for(let g=0;g<t;g++){let A=y.getComponent(x,g);f.setComponent(x+C,g,A)}}else s.set(y.array,p);p+=y.count*t}return r!==void 0&&(f.gpuType=r),f}var lu=new Float64Array(1),tp=new Int32Array(lu.buffer);function oo(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let P=0;P<o;P++)s[3*P+0]=r.getX(P),s[3*P+1]=r.getY(P),s[3*P+2]=r.getZ(P)}let f=Math.cos(n),p=(1+1e-10)/t,T=o/3,y=new Float64Array(T*3);for(let P=0;P<T;P++){let M=9*P,l=s[M+0],_=s[M+1],E=s[M+2],S=s[M+3],D=s[M+4],w=s[M+5],b=s[M+6],O=s[M+7],H=s[M+8],X=b-S,F=O-D,$=H-w,K=l-S,Y=_-D,Q=E-w,se=F*Q-$*Y,ye=$*K-X*Q,V=X*Y-F*K,re=1/(Math.sqrt(se*se+ye*ye+V*V)||1);y[3*P+0]=se*re,y[3*P+1]=ye*re,y[3*P+2]=V*re}let C=new Int32Array(o),x=new Float64Array(o*3),L=1;for(;L<o*2;)L<<=1;let g=L-1,A=new Int32Array(L),d=0;for(let P=0;P<o;P++){let M=3*P,l=Math.trunc(s[M+0]*p),_=Math.trunc(s[M+1]*p),E=Math.trunc(s[M+2]*p),S=(Math.imul(l,73856093)^Math.imul(_,19349663)^Math.imul(E,83492791))&g;for(;;){let D=A[S];if(D===0){let b=3*d;x[b+0]=l,x[b+1]=_,x[b+2]=E,A[S]=d+1,C[P]=d++;break}let w=3*(D-1);if(x[w+0]===l&&x[w+1]===_&&x[w+2]===E){C[P]=D-1;break}S=S+1&g}}let c=new Int32Array(d+1);for(let P=0;P<o;P++)c[C[P]+1]++;for(let P=0;P<d;P++)c[P+1]+=c[P];let v=new Int32Array(o),N=c.slice(0,d);for(let P=0;P<T;P++){let M=3*P;v[N[C[M+0]]++]=P,v[N[C[M+1]]++]=P,v[N[C[M+2]]++]=P}let I=new Float32Array(o*3);for(let P=0;P<T;P++){let M=3*P,l=y[M+0],_=y[M+1],E=y[M+2];for(let S=0;S<3;S++){let D=M+S,w=C[D],b=0,O=0,H=0;for(let F=c[w],$=c[w+1];F<$;F++){let K=3*v[F],Y=y[K+0],Q=y[K+1],se=y[K+2];l*Y+_*Q+E*se>f&&(b+=Y,O+=Q,H+=se)}let X=1/(Math.sqrt(b*b+O*O+H*H)||1);I[3*D+0]=b*X,I[3*D+1]=O*X,I[3*D+2]=H*X}}return a.setAttribute("normal",new i.BufferAttribute(I,3,!1)),a}var At=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,so=!1;var Ot={firstFrame(){At?.game.firstFrameReady()},ready(){At?.game.gameReady()},audioOn:()=>At?At.system.isAudioEnabled():!0,onAudio(e){At?.system.onAudioEnabledChange(e)},onPause(e){At?.system.onPause(e)},onResume(e){At?.system.onResume(e)},score(e){try{At?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!At?.ads||!1,async breakAd(){At&&await At.ads?.requestInterstitialAd()},async rewardAd(e){return At?await At.ads.requestRewardedAd(e)===!0:!1},async load(){if(!At){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await At.game.loadData();return so=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),At.health?.logWarning(),{}}},save(e){if(At)so&&At.game.saveData(JSON.stringify(e)).catch(()=>At.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var Qe,wn,ba,lo,co,fo,wa,bn=[],uo=[],Gn=[],Vn=null,Oi=!0,Ia=!1,ya=0,po=0,ho=0,Ca=0,La=()=>{Qe&&(wn.gain.setTargetAtTime(Oi?.85:0,Qe.currentTime,.02),Ia||!Oi?Qe.suspend():Qe.resume())},mt=()=>Qe&&Oi&&!Ia,wt=Math.random,Da=32e3;function Ua(e,n){let t=Math.floor(Da*e),a=new Float32Array(t);n(a,t,Da);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var Fi=e=>{let n=Qe.createBuffer(1,e.length,Da);return n.copyToChannel(e,0),n},Pa=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(r*5*n)),p=a*2*Math.PI/n;for(let T=0;T<f;T++)e[s+T]+=Math.sin(T*p)*Math.exp(-T/(r*n))*o},mo=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),f=Math.min(e.length-s,Math.floor(a*5*n)),p=0;for(let T=0;T<f;T++)p+=(wt()*2-1-p)*o,e[s+T]+=p*Math.exp(-T/(a*n))*r},_o=(e,n=0)=>Ua(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let f=0;f<r*(.22+n*.2);f++){let p=f/r;o+=2*Math.PI*(46+90*Math.exp(-p*28))*s/r,t[f]+=Math.sin(o)*Math.exp(-p*(15-n*7))*(1.1+n*.4)}mo(t,r,0,.05,1.5,.35);for(let f=0;f<26+n*26;f++){let p=(.34+n*.4)*wt()**1.5;mo(t,r,p,.004+wt()*(.016+n*.014),(.9-p*(1.8-n))*(.4+wt()),.2+wt()*.6),f%3===0&&Pa(t,r,p,(240+wt()*900+e*60)*s,.02+wt()*.05,.2)}for(let f of[173,291,437,688])Pa(t,r,.01,f*s*(.9+wt()*.25),.07+n*.08,.16);for(let f=0;f<9+n*14;f++)Pa(t,r,.05+wt()*(.4+n*.4),2600+wt()*4200,.012+wt()*.02,.09)}),cu=()=>Ua(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let f=s/t,p=wt()*2-1;a+=(p-a)*(.03+.4*Math.exp(-f*9)),r+=(p-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-f*10))/t,e[s]=a*Math.exp(-f*4.2)*1.5+r*Math.exp(-f*2)*5+Math.sin(o)*Math.exp(-f*5)}});function qt(e,n,t=1,a,r=0){if(ya>14)return;let o=Qe.createBufferSource(),s=Qe.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let f=Qe.createBiquadFilter();f.type="lowpass",f.frequency.value=a,o.connect(f).connect(s)}else o.connect(s);s.connect(wn),ya++,o.onended=()=>ya--,o.start(r)}function bt(e,n,t,a,r="triangle",o){let s=Qe.createOscillator(),f=Qe.createGain(),p=Qe.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,p),o&&s.frequency.exponentialRampToValueAtTime(o,p+t),f.gain.setValueAtTime(0,p),f.gain.linearRampToValueAtTime(a,p+.006),f.gain.exponentialRampToValueAtTime(1e-4,p+t),s.connect(f).connect(wn),s.start(p),s.stop(p+t+.02)}var fu=[0,2,4,7,9],Ne={prepare(){Vn??(Vn={noise:Ua(2,e=>{for(let n=0;n<e.length;n++)e[n]=wt()*2-1}),crunch:[0,1,2,3,4].map(e=>_o(e)),heavy:[0,1].map(e=>_o(e,1)),bangs:[cu()]})},setEnabled(e){Oi=e,La()},setPaused(e){Ia=e,La()},unlock(){if(Qe){Qe.state!=="running"&&mt()&&Qe.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Qe=new e,wn=Qe.createGain(),wn.gain.value=0;let n=Qe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,wn.connect(n).connect(Qe.destination),Ne.prepare(),ba=Fi(Vn.noise),bn=Vn.crunch.map(Fi),uo=Vn.heavy.map(Fi),Gn=Vn.bangs.map(Fi),Vn={};let t=(a,r,o)=>{let s=Qe.createBufferSource(),f=Qe.createBiquadFilter(),p=Qe.createGain();return s.buffer=ba,s.loop=!0,f.type=a,f.frequency.value=r,f.Q.value=o,p.gain.value=0,s.connect(f).connect(p).connect(wn),s.start(0,wt()),[f,p]};[lo,co]=t("lowpass",120,1.4),fo=t("bandpass",800,.5)[1],wa=t("bandpass",2300,1.2)[1],La()},roll(e,n,t,a,r,o){if(!mt())return;let s=Qe.currentTime;lo.frequency.setTargetAtTime((70+e*4.2)*(.5+a*.5)*(1.25-t*.12),s,.05),co.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),fo.gain.setTargetAtTime(r?Math.min(.13,e*e*4e-5)*(n?.6:1.6):0,s,.1),wa.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!mt())return;let a=Qe.currentTime,r=Math.max(a,po+.03),o=t>.5?uo:bn;if(!(r>a+.1)&&(po=r,Ca=(Ca+1+Math.floor(wt()*(o.length-1)))%o.length,qt(o[Ca],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+wt()*.12)*(1+Math.min(n,24)*.008),0,r),wa.gain.setTargetAtTime(.12,a,.01),n>1)){let s=Math.min(n-2,19),f=330*2**((fu[s%5]+12*Math.floor(s/5))/12);bt(f,r-a+.02,.22,.09),bt(f*2,r-a+.02,.12,.035,"sine")}},slam(e){mt()&&Qe.currentTime>ho+.12&&(ho=Qe.currentTime,qt(Gn[0],.5*e,1.5,380),qt(bn[0],.35*e,.7,1800))},boost(e=1){if(!mt())return;let n=Qe.currentTime,t=Qe.createBufferSource(),a=Qe.createBiquadFilter(),r=Qe.createGain();t.buffer=ba,t.loop=!0,a.type="bandpass",a.Q.value=.9,a.frequency.setValueAtTime(260,n),a.frequency.exponentialRampToValueAtTime(900+2100*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.2+.3*e,n+.12),r.gain.setTargetAtTime(0,n+2.2,.35),t.connect(a).connect(r).connect(wn),t.start(n),t.stop(n+4),qt(Gn[0],.25+.35*e,1.4),bt(90,0,2.4,.12,"sawtooth",160+260*e)},tease(){if(mt()){bt(130,0,1.5,.1,"sawtooth",520),bt(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)bt(78,n,.16,.4,"sine",46)}},short(){mt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>bt(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){mt()&&[180,271,433,690].forEach(e=>bt(e,0,.9,.09,"triangle",e*.98))},coin(e){if(mt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);bt(n,0,.07,.04,"square"),bt(n*1.5,.05,.18,.04,"square")}},pad(){mt()&&(bt(140,0,.5,.12,"sawtooth",620),qt(Gn[0],.3,1.9))},clip(){mt()&&qt(bn[Math.floor(wt()*bn.length)],.6,1.35+wt()*.2)},bang(e=1){mt()&&qt(Gn[0],.95*e,.9+wt()*.25)},land(e){mt()&&qt(Gn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){mt()&&([98,147,233,371].forEach(e=>bt(e,0,.7,.14,"triangle",e*.94)),qt(bn[0],.7,.7))},wall(){mt()&&(qt(Gn[0],.6,1.7),qt(bn[0],.5,.62,1500))},gold(){mt()&&[0,4,7,12,16].forEach((e,n)=>bt(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(mt()){let n=262*2**(e/12);bt(n,0,.35,.16),bt(n*1.5,0,.35,.09)}},tap(){mt()&&bt(560,0,.06,.07,"sine")},buy(){mt()&&([0,7,12].forEach((e,n)=>bt(330*2**(e/12),n*.05,.3,.12)),qt(bn[0],.25,1.8))},no(){mt()&&bt(190,0,.16,.1,"triangle",140)},win(e){mt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>bt(392*2**(n/12),.1+t*.09,.5,.13))}};function go(e,n){let t={x:0,y:0,held:!1},a={},r=null,o=0,s=0,f=0,p=0,T=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",x=>{if(r===null){r=x.pointerId,o=f=x.clientX,s=p=x.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",x=>{if(x.pointerId!==r)return;f=x.clientX,p=x.clientY;let L=T(),g=A=>Math.max(-L,Math.min(L,A));o=f-g(f-o),s=p-g(p-s)});let y=x=>{x.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",y),addEventListener("pointercancel",y);let C={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",x=>{let L=C[x.key];L&&(a[L]=1,x.repeat||n())}),addEventListener("keyup",x=>{let L=C[x.key];L&&(a[L]=0)}),addEventListener("blur",()=>{for(let x in a)a[x]=0;r=null,t.held=!1}),t.read=()=>{let x=T(),L=A=>Math.max(-1,Math.min(1,A)),g=A=>Math.abs(A)<.06?0:A;return t.x=L((a.r?1:0)-(a.l?1:0)+(r!==null?g((f-o)/x):0)),t.y=L((a.u?1:0)-(a.d?1:0)+(r!==null?g((s-p)/x):0)),t},t}var Na=e=>document.getElementById(e),Fa=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,kn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,mn={weight:kn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:kn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:kn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:kn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:kn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:kn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),hand:kn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},si=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function Oa(e){let n=Na("party");if(n.textContent="",!Fa())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function vo(e,n){if(!e||Fa())return;let t=e.getBoundingClientRect(),a=Na("coins").getBoundingClientRect(),r=Na("party");for(let o=0;o<9;o++){let s=document.createElement("i"),f=t.left+t.width/2-14,p=t.top+t.height/2-14,T=a.left+6-f,y=a.top+5-p,C=(Math.random()-.5)*130,x=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${f}px;top:${p}px`,r.append(s);let L=s.animate([{transform:"scale(.3)"},{transform:`translate(${C}px,${x}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${T}px,${y}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});L.onfinish=()=>{s.remove(),n(o)}}}function Ba(e,n,t,a=0,r=700){if(!e)return;if(Fa()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let f=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-f)**3)),f<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function Ha(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var Bi=[];function xo(e){e?(Bi=document.getAnimations().filter(n=>n.playState==="running"),Bi.forEach(n=>n.pause())):(Bi.forEach(n=>n.play()),Bi=[])}function cn(e){let n=e*2654435761>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var yn={hatch:{w:1.2,hw:.95,hl:2,h:1.5,pay:1},sedan:{w:1.6,hw:.98,hl:2.35,h:1.45,pay:1},sport:{w:1.5,hw:1.02,hl:2.3,h:1.18,pay:2},suv:{w:2.3,hw:1.05,hl:2.4,h:1.85,pay:1},pickup:{w:2.5,hw:1.05,hl:2.65,h:1.85,pay:2},van:{w:3,hw:1.08,hl:2.6,h:2.35,pay:2},limo:{w:4,hw:1,hl:4.1,h:1.45,pay:4},bus:{w:11,hw:1.3,hl:5.2,h:3,pay:8,need:40},fuel:{w:8,hw:1.25,hl:4.4,h:2.9,pay:6,boom:1},dump:{w:18,hw:1.6,hl:4,h:3.5,pay:14,need:70}},zn=[16719784,4972570,1626080,16066331,14871058,2372584,16054008,16742930,9055208],du=16761370,Hi=["Misty canyon","Red desert","Snow pass","Night city"],uu={1:"Crush every car",2:"Crush more cars to roll further at the end",3:"Red numbers are too heavy for you",4:"They are running away!",5:"Fuel trucks blow up everything near them",6:"Buses need 40 tons",7:"Hit the wedges to jump",8:"Traffic is crossing",9:"Dump trucks need 70 tons"};function So(e){let n=cn(e*7+3),t=w=>w[Math.floor(n()*w.length)],a=Math.min(1600,850+e*45),r=[],o=[],s=[],f=[],p=[],T=[],y=e<2?["hatch","sedan"]:e<4?["hatch","sedan","suv","sport"]:["hatch","sedan","suv","sport","pickup","van",...e>5?["limo"]:[]],C=0,x=18.5,L="",g=Math.floor(n()*zn.length),A=(w,b,O={})=>{g=(g+1+Math.floor(n()*(zn.length-1)))%zn.length;let H=O.kind??t(y);r.push({kind:H,d:w,u:Math.max(3-x,Math.min(x-3,b)),yaw:(n()<.5?1:-1)*Math.PI/2+(n()-.5)*.5,color:zn[g],...O})},d={line(w){let O=C+(n()-.5)*14;for(let H=0;H<5;H++)A(w+H*10,C+(O-C)*H/4);return C=O,52},rows(w){for(let b=0;b<3;b++)for(let O=-1;O<=1;O++)A(w+b*14,C+O*5.6);return 46},zig(w){let b=n()<.5?1:-1;for(let O=0;O<6;O++)A(w+O*10,C+b*Math.sin(O/5*Math.PI*2)*6);return 62},wallride(w){let b=C>0?1:C<0?-1:n()<.5?1:-1;for(let O=0;O<6;O++)A(w+O*9,b*(8+6.5*Math.sin(O/5*Math.PI)));return C=b*7,58},lot(w){for(let b=0;b<4;b++)for(let O=0;O<2;O++)A(w+b*6.5,C+(O-.5)*3.2,{yaw:(n()-.5)*.1+(O?0:Math.PI)});return 34},bricks(w){let b=n()<.5?-1:1,O=Math.round((16+w/a*Math.min(200,46+e*13))*(.7+n()*.75)/5)*5;o.push({d:w,u:-b*4.2,hw:5.6,h:3.4,need:Math.max(15,O)});for(let H=0;H<3;H++)A(w+14+H*9,-b*4.2);if(n()<.7)for(let H=0;H<2;H++)A(w+2+H*10,b*6.8);return C=-b*4,46},flee(w){for(let b=0;b<4;b++)A(w+b*9,C+(b%2?3:-3),{yaw:0,move:"flee"});return 60},cross(w){for(let b=0;b<4;b++)A(w+b*12,0,{move:"cross",amp:6+n()*3,rate:.9+n()*.5,ph:n()*6});return C*=.5,54},boom(w){A(w+16,C,{kind:"fuel"});for(let b=0;b<8;b++){let O=b/8*Math.PI*2+.4;A(w+16+Math.sin(O)*11,C+Math.cos(O)*7.5)}return 44},big(w){let b=e>=9&&w>a*.55&&n()<.6?"dump":"bus";A(w+6,C,{kind:b});for(let O=0;O<3;O++)A(w+24+O*9,C+(n()-.5)*5);return 52},jump(w){if(s.length>1||w>a-330||w+190>l(w))return d.line(w);s.push({d:w,u:C,hw:4.6,len:11,h:2.4});for(let b=0;b<4;b++)for(let O=0;O<2;O++)A(w+62+b*9,C+(O-.5)*4.6);return 96}},c=["line","rows","zig","lot",...e>1?["wallride"]:[],...e>2?["bricks","bricks"]:[],...e>3?["flee"]:[],...e>4?["boom","boom"]:[],...e>5?["big"]:[],...e>6?["jump"]:[],...e>7?["cross"]:[]],v={3:"bricks",4:"flee",5:"boom",6:"big",7:"jump",8:"cross",9:"big"}[e],N=Math.min(5,2+Math.floor(e/4)),I=130,P=Array.from({length:N},(w,b)=>I+(a-360-I)*(b+.3+n()*.2)/N),M=0;function l(w){return P.find(b=>b>w-60)??1e9}function _(w){let b=!P.length,O=b?"pipe":f.length%2?t(["deep","pipe"]):t(["tray","tray","deep"]),H=M>4?-1:M<-4?1:n()<.5?-1:1,X=H*(e===1?3:4+n()*4);M+=X;let F={d:Math.round(w+10),len:14+Math.floor(n()*4),shift:X,shape:O};f.push(F),x={pipe:18.5,tray:20,deep:15.5}[O],C=0;let $=F.d+F.len+20,K=O==="deep"?4:4.8;for(let Y=0;Y<4;Y++)for(let Q=-1;Q<=1;Q++)A($+Y*9+(Q&1)*3,Q*K);return $+46}let E=e===1?46:60,S=!0;for(;E<a-150;){if(P.length&&E>P[0]){P.shift(),E=_(E);continue}if(!S&&n()<.3)p.push({d:E+2,u:C}),E+=14;else if(!S&&n()<.35){let b=Math.max(-9,Math.min(9,C+(n()-.5)*14));for(let O=0;O<6;O++)T.push({d:E+O*4,u:C+(b-C)*O/5});C=b,E+=28}let w=S?e===1?"line":t(["line","lot"]):t(c);!S&&v&&E>a*.25&&E<a*.42&&(w=v),w===L&&(w=t(c)),w==="big"&&E<a*.35&&(w="rows"),L=w,S=!1,E+=d[w](E)+12+n()*8,C=Math.max(-9,Math.min(9,C+(n()-.5)*12))}let D=r.filter(w=>!yn[w.kind].need&&w.kind!=="fuel"&&!w.move);for(let w=0;w<2;w++){let b=D[Math.floor((.25+n()*.7)*D.length)];b&&(b.gold=!0,b.color=du)}return{n:e,len:a,gaps:f,pads:p,coins:T,world:Math.floor((e-1)/4)%Hi.length,cars:r,walls:o,kicks:s,tip:uu[e],bend:Math.min(.3,.06+e*.02),seed:e}}var Jt=12,Wn=[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,5],Gi=["hatch","hatch","sedan","sport","suv","pickup","van","van","limo","bus","bus","dump"];var pu=13,fn=24,ki=175,Eo=45,Vi={pipe:{flat:9,wall:9.5,R:11},tray:{flat:14.5,wall:5.5,R:6.2},deep:{flat:6.5,wall:9,R:9.6}};for(let e of Object.values(Vi))e.edge=e.flat+e.wall;var Cn=(e,n=Vi.pipe)=>{let t=Math.min(n.wall,Math.max(0,Math.abs(e)-n.flat));return n.R-Math.sqrt(n.R*n.R-t*t)},jn=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),Ga=(e,n,t)=>e+(n-e)*t;function Mo(e){let n=cn(e.seed*13+1),t=e.len,a=n()*6,r=n()*6,o=n()*6,s=[],f=[0],p=[],T=[];{let E=-14,S=Vi.pipe,D=0;for(let w of e.gaps){let b={...w,end:w.d+w.len,i:p.length,off0:D,off1:D+w.shift,s0:S,s1:Vi[w.shape]};p.push(b),T.push({a:E,b:b.d,s:S,off:D}),E=b.end,S=b.s1,D=b.off1}T.push({a:E,b:t,s:S,off:D,last:!0})}let y=E=>{let D=-.24-.28*(1-Math.max(0,Math.min(1,E/(t-95))))+.012*Math.sin(E/40+a);for(let w of p)E<=w.d&&(D=Ga(D,D+.12,jn((E-(w.d-24))/22)));return D*(1-jn((E-(t-95))/65))+.24*jn((E-(t-48))/44)};for(let E of p)E.drop=-y(E.d)*E.len+13*(E.len/45)**2+1.5;for(let E=0;E<=t+1;E++){let S=p.find(D=>E>D.d&&E<D.end);s.push(S?(-S.drop-y(S.d)/2-y(S.end)/2)/(S.len-1):y(E)),E&&f.push(f[E-1]+(s[E-1]+s[E])/2)}let C=E=>{for(let S of p)if(E>S.d&&E<S.end)return S;return null},x=E=>{for(let S of T)if(E<=S.b)return S;return T[T.length-1]},L=E=>(E=Math.min(E,t),jn(E/160)*e.bend*(34*Math.sin(E/150+o)-34*Math.sin(o)+13*Math.sin(E/71+a)-13*Math.sin(a))),g=E=>{let S=C(E);return L(E)+(S?Ga(S.off0,S.off1,jn((E-S.d)/S.len)):x(E).off)},A=E=>{if(E<=0)return s[0]*E;let S=Math.min(t,Math.floor(E)),D=E-S;return f[S]+s[S]*D+(s[S+1]-s[S])*D*D/2},d=A(t)-pu,c=g(t),v=t+6,N=t+138,I=15,P=N+Jt*I+16,M=P+70,l=e.kicks.map(E=>({...E,x:g(E.d)+E.u})),_={L:e,len:t,numAt:7.4,cx:g,curve:L,yAt:A,deckY:d,endX:c,d0:v,d1:M,row0:N,rowGap:I,boss:P,kicks:l,gaps:p,pieces:T,gapAt:C,pieceAt:x,shape:E=>x(E).s,slope:E=>s[Math.max(0,Math.min(t,Math.round(E)))],nextGap:E=>{for(let S of p)if(S.d>=E)return S;return null},room(E,S){let D=b=>b.edge-.4-S*.75,w=C(E);return w?Ga(D(w.s0),Math.min(D(w.s1),w.s1.flat+1.5),jn((E-w.d)/w.len)):D(x(E).s)},y(E,S){if(S<=t){if(C(S))return null;let D=A(S)+Cn(E-g(S),x(S).s);for(let w of l)S>w.d&&S<w.d+w.len&&Math.abs(E-w.x)<w.hw&&(D+=w.h*((S-w.d)/w.len)**1.5);return D}return S>=v&&S<=M?d:null},normal(E,S,D){let b=_.y(E,S)??0;if(D.x=D.z=0,D.y=1,S>t-.4||C(S))return b;let O=x(S),H=Math.max(O.a+.01,S-.4),X=Math.min(O.b,S+.4),F=(K,Y)=>A(Y)+Cn(K-g(Y),O.s);D.x=-(F(E+.4,S)-F(E-.4,S))/(2*.4),D.z=(F(E,X)-F(E,H))/(X-H);let $=Math.hypot(D.x,1,D.z);return D.x/=$,D.y/=$,D.z/=$,b}};_.coins=[];for(let E of p)for(let S=0;S<7;S++){let D=1+S*4,w=E.d+D,b=D/48,O=A(E.d)+2.6+y(E.d)*D-13*b*b;_.coins.push({d:w,x:g(w),y:w<E.end?O:Math.max(O,A(w)+1.6)})}for(let E of e.coins){let S=g(E.d)+E.u;_.coins.push({d:E.d,x:S,y:_.y(S,E.d)+1.6})}return _.pads=e.pads.map(E=>{let S=g(E.d)+E.u;return{...E,x:S,y:_.y(S,E.d)}}),_}var Jn=1/120,hu=26,Va=e=>Math.min(4.6,1.5*(e/12)**.34),ci=e=>12+e.weight*3,mu=e=>34*(1+Math.min(26,e.speed)*.025),ka=e=>1+e.money*.15,_u=e=>52+Math.min(e,30)*7,To=e=>Math.max(0,Math.min(1,(e-.3)/.6)),li=(e,n,t)=>e+(n-e)*t,gu=(e,n)=>Math.sqrt(2*n*Math.max(0,e)),Ro=.9,vu=e=>e>=1?Jt+1:1+Math.floor(e*Jt),xu=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),_n=(e,n,t)=>Math.max(n,Math.min(t,e)),fi=class{constructor(n,t){this.track=n,this.L=n.L,this.up=t,this.tons=ci(t),this.vmax=mu(t),this.t=0,this.phase="run",this.events=[],this.R=Va(this.tons),this.W=this.R*1.02,this.x=0,this.d=6,this.v=0,this.vx=0,this.vy=0,this.y=n.y(0,6)+this.R,this.ground=!0,this.spin=0,this.steer=0,this.n={x:0,y:1,z:0},this.combo=0,this.comboT=0,this.best=0,this.crushed=0,this.coins=0,this.row=0,this.E=this.E0=0,this.air=0,this.cars=n.L.cars.map((r,o)=>this.put({...r,x:n.cx(r.d)+r.u,i:o,ramp:!0})),this.total=this.cars.length;let a=cn(n.L.n*91+5);for(let r=0;r<Jt;r++){let o=yn[Gi[r]],s=Math.max(3.4,o.hw*2+1.5),f=Math.floor((fn-3)/s);for(let p=-f;p<=f;p++)this.cars.push(this.put({kind:Gi[r],d:n.row0+r*n.rowGap,x:n.endX+p*s,yaw:0,color:zn[Math.floor(a()*zn.length)],i:this.cars.length,row:r}))}this.walls=n.L.walls.map((r,o)=>({...r,i:o,x:n.cx(r.d)+r.u,y:n.y(n.cx(r.d)+r.u,r.d),state:0})),this.loot=n.coins.map(r=>({...r})),this.pads=n.pads.map(r=>({...r})),this.got=0}put(n){let t=yn[n.kind];n.K=t,n.state=0,n.n={x:0,y:1,z:0},n.y=this.track.normal(n.x,n.d,n.n);let a=Math.abs(Math.sin(n.yaw)),r=Math.abs(Math.cos(n.yaw));return n.ex=r*t.hw+a*t.hl,n.ed=a*t.hw+r*t.hl,n}hitRate(){let n=0;for(let t of this.cars)t.ramp&&(t.state===1||t.state===2||t.d<this.d)&&n++;return n?this.crushed/n:1}emit(n,t){this.events.push({type:n,...t})}gain(n){this.crushed+=n.ramp?1:0,this.combo++,this.comboT=1.25,this.best=Math.max(this.best,this.combo),this.coins+=(n.gold?25:n.K.pay)*(1+Math.min(this.combo,50)*.02)*ka(this.up),this.tons+=n.K.w*(n.ramp?.6:.1)}fling(n,t,a,r,o){n.state=2,n.fl={x:t,y:r,d:a},this.gain(n),this.emit("fling",{c:n,why:o})}boom(n){this.emit("boom",{x:n.x,y:n.y+1.5,d:n.d,c:n});for(let t of this.cars)if(!t.state&&Math.abs(t.d-n.d)<16){let a=t.x-n.x,r=t.d-n.d,o=Math.hypot(a,r);if(o<16){let s=20*(1.3-o/16);this.fling(t,a/(o+.1)*s,r/(o+.1)*s+this.v*.4,13+12*(1-o/16),"boom"),t.K.boom&&this.boom(t)}}}hit(n){let t=n.K,a=Math.min(this.W+n.ex-Math.abs(n.x-this.x),2*Math.min(n.ex,this.W))/(2*Math.min(n.ex,this.W)),r=Math.sign(n.x-this.x)||1;if(t.need&&this.tons<t.need&&n.ramp){n.state=3,this.tons=Math.max(ci(this.up)*.8,this.tons*.92),n.fl={x:r*5,y:9,d:this.v*.9},this.v*=.42,this.combo=0,this.emit("bonk",{c:n});return}if(a<.3){this.fling(n,r*(9+this.v*.12),this.v*.8,9+this.v*.12,"clip"),t.boom&&this.boom(n);return}if(n.state=1,this.gain(n),this.emit("crush",{c:n,over:a,combo:this.combo}),t.boom&&this.boom(n),!n.ramp){for(let o of this.cars)if(!o.state&&o.row===n.row&&Math.abs(o.x-this.x)<this.W+7){let s=Math.sign(o.x-this.x)||1;Math.abs(o.x-this.x)>this.W+o.ex*.4&&this.fling(o,s*(6+8*Math.random()),this.v*.5,7+7*Math.random(),"row")}}}step(n){let t=Jn,a=this.track,r=a.len;if(this.t+=t,this.phase==="over")return this.movers(t);this.steer+=(_n(n.x,-1,1)-this.steer)*Math.min(1,14*t),this.R+=(Va(this.tons)-this.R)*Math.min(1,7*t),this.W=this.R*1.02;let o=this.d>r,s=a.shape(this.d).flat,f=this.x-a.cx(this.d),p=this.d;if(!o){let c=this.vmax*(.62+1.35*Math.max(-.05,-a.slope(this.d)));this.ground&&(this.v+=(c-this.v)*(c>this.v?.85:.25)*t+(this.v<14?13*t:0)),this.v=Math.min(this.v,66);let v=a.nextGap(this.d);if(v&&this.ground&&v.d-this.d<Eo){let I=_n(this.vmax*1.2,46,62);this.v<I&&(this.v=Math.min(I,this.v+42*t)),this.jump!==v.i&&(this.jump=v.i,this.emit("strip",{}))}let N=a.gapAt(this.d);if(N&&this.over!==N.i&&(this.over=N.i,this.emit("leap",{})),this.d>r-ki){this.boost||(this.boost=!0,this.fury=To(this.hitRate()),this.emit("boost",{f:this.fury}));let I=li(41,_n(this.vmax*1.6,60,76),this.fury);this.v<I&&(this.v+=(I-this.v)*1.5*t+9*t)}}let T=!o&&this.ground&&Math.abs(f)>s?-Math.sign(f)*(Cn(Math.abs(f)+.3,a.shape(this.d))-Cn(Math.abs(f)-.3,a.shape(this.d)))/.6*13:0;this.vx+=(this.steer*(o?15*_n(this.v/25,0,1):23)+T*.55-this.vx)*(this.ground?7:3.2)*t,this.d+=this.v*t,this.x+=this.vx*t+(p<=r?a.curve(this.d)-a.curve(p):0);let y=o?(c=>(fn-1-this.W)*(1-c)+1.5*c)(this.near?xu((this.d-a.boss+150)/75):0):a.room(this.d,this.W),C=a.cx(this.d);Math.abs(this.x-C)>y&&(this.x=C+Math.sign(this.x-C)*y,this.vx=0),this.spin+=this.v*t/this.R;let x=a.y(this.x,this.d);a.normal(this.x,this.d,this.n);let L=!o&&x!=null&&Math.abs(this.x-C)>s-this.W?Math.min(1,(Math.abs(this.x-C)-s+this.W)/3)*this.W*this.W/(2*a.shape(this.d).R):0,g=x==null?-1e9:x+this.R/Math.max(.6,this.n.y)+L,A=this.y;if(this.vy-=hu*t,this.y+=this.vy*t,this.y<=g){let c=_n((g-A)/t,-60,40),v=c-this.vy;this.y=g,!this.ground&&this.air>.18&&this.emit("land",{hit:v,big:this.d>r}),this.vy=Math.min(c,this.boost?18:10),this.ground=!0,this.air=0,this.phase==="fly"&&(this.phase="deck",this.E0=this.E=this.v*.58*(this.tons/_u(a.L.n))**.6,this.cruise=li(24,Math.max(56,this.v*.9),this.fury),this.goal=vu(this.fury),this.near=this.goal>Jt,this.miss=_n(2.6-(this.E0-26)*.085,.5,2.6),this.stopD=this.near?a.boss-this.miss-this.R:this.spot(this.goal),this.brake=Math.max(li(7,11,this.fury),this.v*this.v/2/Math.max(1,this.stopD-this.d)))}else this.air+=t,this.air>.06&&(this.ground=!1);this.phase==="run"&&this.d>r&&(this.phase="fly",this.fury=To(this.hitRate()),this.v=_n(this.v,li(36,44,this.fury),li(42,76,this.fury)),this.vy=_n(this.vy,8,13.5),this.ground=!1,this.emit("launch",{})),this.phase==="deck"&&this.deck(t),this.ground&&!this.near&&(this.comboT-=t)<0&&this.combo&&(this.combo=0);let d=this.y-this.R;for(let c of this.cars){if(c.state)continue;let v=c.d-this.d;v>14||v<-12||Math.abs(v)<c.ed+this.R*.8&&Math.abs(c.x-this.x)<this.W+c.ex-.25&&d<c.y+c.K.h*.85+(Math.abs(this.x-C)>s?1.5:0)&&this.hit(c)}for(let c of this.walls)if(!c.state&&this.d+this.R*.8>c.d&&this.d<c.d+3&&Math.abs(c.x-this.x)<c.hw+this.W-.3&&d<c.y+c.h){c.state=1;let v=this.tons>=c.need;v?this.coins+=8*ka(this.up):(this.v*=.4,this.tons=Math.max(ci(this.up)*.8,this.tons*.92),this.combo=0),this.emit("wall",{w:c,ok:v})}for(let c of this.loot)!c.got&&Math.abs(c.d-this.d)<this.R+.8&&Math.abs(c.x-this.x)<this.W+1&&Math.abs(c.y-this.y)<this.R+1.8&&(c.got=!0,this.got++,this.coins+=2*ka(this.up),this.emit("coin",{o:c,n:this.got}));for(let c of this.pads)!c.got&&this.ground&&Math.abs(c.d-this.d)<3.5&&Math.abs(c.x-this.x)<this.W+1.8&&(c.got=!0,this.v=Math.min(66,this.v+11),this.emit("pad",{o:c}));this.movers(t)}spot(n){let t=this.track,a=yn[Gi[n]];return t.row0+(n-1)*t.rowGap+Math.min(t.numAt,a?t.rowGap-a.hl-Va(this.tons+12)*.8-.4:99)}deck(n){let t=this.track,a=Math.floor(_n((this.d+this.R*.6-t.row0-3.5)/t.rowGap+1,0,Jt+2));for(;this.row<a&&this.row<Jt;)this.row++,this.emit("row",{r:this.row,mult:Wn[this.row-1]});let r=this.left=(this.near?t.boss-this.miss-this.R:this.stopD)-this.d;this.v=Math.min(this.v+(this.cruise-this.v)*(this.cruise>this.v?2:.9)*n,gu(r,this.brake)),!this.endV&&this.d>=t.row0&&(this.endV=this.v),this.near&&r<16&&!this.tease&&(this.tease=!0,this.emit("tease",{})),r<.01&&(this.v=0,this.near?(this.miss=t.boss-this.R-this.d,this.emit("short",{m:this.miss})):this.emit("stop",{r:this.row,mult:Wn[this.row-1]}),this.finish())}finish(){this.phase="over";let n=this.total?this.crushed/this.total:1;this.result={pct:n,stars:n>=.8?3:n>=.55?2:n>=.25?1:0,crushed:this.crushed,total:this.total,mult:this.row?Wn[this.row-1]:1,coins:Math.round(this.coins),paid:Math.round(this.coins*(this.row?Wn[this.row-1]:1)),tons:Math.round(this.tons),best:this.best,miss:this.near?this.miss:null},this.emit("over",{r:this.result})}movers(n){for(let t of this.cars){if(t.state||!t.move)continue;let a=t.d-this.d;if(a>220||a<-20)continue;let r=this.track;if(t.move==="flee")a<75&&(t.go=Math.min(1,(t.go??0)+n*.8)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.42*n,t.x=r.cx(t.d)+t.u);else{let f=this.t*t.rate+t.ph;t.x=r.cx(t.d)+Math.sin(f)*t.amp,t.yaw=Math.cos(f)>0?-Math.PI/2:Math.PI/2}this.track.normal(t.x,t.d,t.n),t.y=r.y(t.x,t.d);let o=Math.abs(Math.sin(t.yaw)),s=Math.abs(Math.cos(t.yaw));t.ex=s*t.K.hw+o*t.K.hl,t.ed=o*t.K.hw+s*t.K.hl}}};var Ao=[{id:"weight",name:"Weight"},{id:"speed",name:"Speed",max:26},{id:"money",name:"Income"}],za=(e,n)=>e==="speed"&&n>=26?1/0:Math.round((e==="money"?80:60)*1.26**n/5)*5,di=[{id:"steel",name:"Steel coil",price:0,dot:"#4a5561"},{id:"road",name:"Road roller",price:800,dot:"#ff8a00"},{id:"spike",name:"Spike drum",price:2500,dot:"#8c1d1d"},{id:"gear",name:"Giant gear",price:6e3,dot:"#1f7a8c"},{id:"gold",name:"Gold coil",price:15e3,dot:"#ffc21a"},{id:"lava",name:"Lava roll",price:4e4,dot:"#ff3d00"}];var dt={},Ke=cn(77);function Bt(e,n,t,a,r=!0){let o=document.createElement("canvas");o.width=e,o.height=n,t(o.getContext("2d"),e,n);let s=new u.CanvasTexture(o);return r&&(s.colorSpace=i.SRGBColorSpace),s.anisotropy=8,a&&(s.wrapS=s.wrapT=i.RepeatWrapping),s.userData.keep=!0,s}var zi=(e,n="#fff",t=256,a=128,r="#14171c")=>Bt(t,a,o=>{o.font=`${a*.78}px Stencil, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",r&&(o.lineWidth=a*.16,o.strokeStyle=r,o.strokeText(e,t/2,a*.54,t-24)),o.fillStyle=n,o.fillText(e,t/2,a*.54,t-24)});function bo(){dt.ramp=Bt(1024,1024,(a,r,o)=>{a.fillStyle="#e9e4da",a.fillRect(0,0,r,o);for(let s=0;s<16;s++)a.fillStyle=`rgba(${Ke()<.5?"120,104,84":"255,255,250"},${.03+Ke()*.07})`,a.fillRect(s%4*256,(s>>2)*256,256,256);for(let s=0;s<2600;s++)a.fillStyle=`rgba(70,56,40,${Ke()*.07})`,a.fillRect(Ke()*r,Ke()*o,1+Ke()*3,2+Ke()*26);for(let s=0;s<22;s++){a.strokeStyle=`rgba(40,34,30,${.08+Ke()*.16})`,a.lineWidth=2+Ke()*7;let f=Ke()*r,p=Ke()*o,T=(Ke()-.5)*160;a.beginPath(),a.moveTo(f,p),a.quadraticCurveTo(f+T,p+120,f+T*.6,p+200+Ke()*300),a.stroke()}a.strokeStyle="rgba(70,54,40,.55)",a.lineWidth=4;for(let s=0;s<=4;s++)a.beginPath(),a.moveTo(s*256,0),a.lineTo(s*256,o),a.moveTo(0,s*256),a.lineTo(r,s*256),a.stroke();a.fillStyle="rgba(50,40,30,.6)";for(let s=0;s<4;s++)for(let f=0;f<4;f++)for(let[p,T]of[[14,14],[242,14],[14,242],[242,242]])a.beginPath(),a.arc(f*256+p,s*256+T,4,0,7),a.fill()},!0);let e=(a,r,o,s,f,p)=>{a.fillStyle=s,a.fillRect(0,0,r,o);for(let T=0;T<700;T++)a.fillStyle=Ke()<.5?f:p,a.globalAlpha=Ke()*.16,a.fillRect(Ke()*r,Ke()*o,1+Ke()*4,40+Ke()*400);a.globalAlpha=1},n=(a,r,o,s,f)=>{a.save(),a.fillStyle=f,a.font=`${o*.2}px Stencil, sans-serif`,a.textAlign="center",a.textBaseline="middle";for(let p of[.25,.75])a.fillText(s,r/2,o*p,r*.76);a.restore()};dt.steel=Bt(512,1024,(a,r,o)=>{e(a,r,o,"#7b8791","#20262c","#dfe8ee");for(let s=0;s<5;s++)a.fillStyle=`rgba(${s%2?"20,26,32":"225,235,242"},.22)`,a.fillRect(0,o*(.08+s*.2),r,26+Ke()*40);a.fillStyle="#171b20",a.fillRect(0,o*.5-5,r,10),n(a,r,o,"HEAVY","rgba(255,255,255,.8)")}),dt.road=Bt(512,1024,(a,r,o)=>{e(a,r,o,"#ff8a00","#8a3b00","#ffd08a"),a.fillStyle="#1a1c20";for(let s=-o;s<o*2;s+=170)a.beginPath(),a.moveTo(0,s),a.lineTo(r/2,s+90),a.lineTo(r,s),a.lineTo(r,s+70),a.lineTo(r/2,s+160),a.lineTo(0,s+70),a.fill()}),dt.spike=Bt(256,512,(a,r,o)=>e(a,r,o,"#a32222","#260606","#ff8d7a")),dt.gear=Bt(256,512,(a,r,o)=>{e(a,r,o,"#24a0b4","#062a33","#b9f4ff")}),dt.gold=Bt(512,1024,(a,r,o)=>{e(a,r,o,"#ffc12e","#a35b00","#fff3c0"),a.fillStyle="rgba(120,60,0,.7)",a.fillRect(0,o/2-5,r,10),n(a,r,o,"SOLID GOLD","rgba(122,62,0,.75)")});let t=(a,r,o,s,f)=>{a.fillStyle=s,a.fillRect(0,0,r,o),a.strokeStyle=f,a.lineCap="round";let p=cn(9);for(let T=0;T<46;T++){let y=p()*r,C=p()*o,x=p()*6;a.lineWidth=3+p()*9,a.beginPath(),a.moveTo(y,C);for(let L=0;L<7;L++)x+=(p()-.5)*1.9,y+=Math.cos(x)*34,C+=Math.sin(x)*34,a.lineTo(y,C);a.stroke()}};dt.lava=Bt(512,1024,(a,r,o)=>t(a,r,o,"#221a19","#ff6a1f")),dt.lavaE=Bt(512,1024,(a,r,o)=>t(a,r,o,"#000","#ff5a10")),dt.face=Bt(512,512,(a,r)=>{let o=r/2;a.fillStyle="#b9b4a9",a.fillRect(0,0,r,r);for(let s=60;s<o;s+=3)a.strokeStyle=`rgba(${Ke()<.6?"60,58,54":"245,242,232"},${.2+Ke()*.45})`,a.lineWidth=1+Ke()*2,a.beginPath(),a.arc(o+(Ke()-.5)*3,o+(Ke()-.5)*3,s,0,7),a.stroke();a.strokeStyle="#23282e",a.lineWidth=9;for(let s=0;s<4;s++){let f=s*Math.PI/2+.5;a.beginPath(),a.moveTo(o+Math.cos(f)*70,o+Math.sin(f)*70),a.lineTo(o+Math.cos(f)*o,o+Math.sin(f)*o),a.stroke()}}),dt.pad=Bt(128,192,(a,r,o)=>{a.fillStyle="#0a7cff",a.fillRect(0,0,r,o),a.strokeStyle="#fff",a.lineWidth=18,a.lineJoin="round";for(let s=34;s<o;s+=62)a.beginPath(),a.moveTo(24,s+24),a.lineTo(r/2,s-18),a.lineTo(r-24,s+24),a.stroke()}),dt.brick=Bt(512,256,(a,r,o)=>{a.fillStyle="#d9c9b8",a.fillRect(0,0,r,o);for(let s=0;s<8;s++)for(let f=-1;f<8;f++){let p=150+Ke()*50;a.fillStyle=`rgb(${p+20},${p*.42},${p*.32})`,a.fillRect(f*64+s%2*32+3,s*32+3,58,26)}}),dt.lot=Bt(512,512,(a,r,o)=>{a.fillStyle="#5a6068",a.fillRect(0,0,r,o);for(let s=0;s<4e3;s++)a.fillStyle=`rgba(${Ke()<.5?"20,24,30":"190,196,204"},${Ke()*.14})`,a.fillRect(Ke()*r,Ke()*o,2,2)},!0),dt.win=Bt(128,256,(a,r,o)=>{a.fillStyle="#10131f",a.fillRect(0,0,r,o);for(let s=6;s<o;s+=16)for(let f=6;f<r;f+=15)Ke()<.55&&(a.fillStyle=["#ffd98a","#fff3cf","#8fd4ff","#ff9ec7"][Math.floor(Ke()*4)],a.globalAlpha=.35+Ke()*.65,a.fillRect(f,s,9,9),a.globalAlpha=1)},!0)}var Su=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0}],en=(e,n)=>new u.MeshLambertMaterial({color:e,...n}),Ut=e=>Gt(e.map(n=>n.index?n.toNonIndexed():n)),Wi=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Eu(e,n,t,a){let r=(v,N,I)=>{let P=[],M=[],l=[],_=v[0].length;v.forEach((S,D)=>S.forEach((w,b)=>{if(P.push(...w),M.push(...N?N(b,D):[0,0]),D&&b){let O=(D-1)*_+b-1,H=O+1,X=O+_,F=X+1;I?l.push(O,X,H,H,X,F):l.push(O,H,X,H,F,X)}}));let E=new i.BufferGeometry;return E.setAttribute("position",new i.Float32BufferAttribute(P,3)),E.setAttribute("uv",new i.Float32BufferAttribute(M,2)),E.setIndex(l),E.computeVertexNormals(),E},o=(v,N,I=0)=>[e.cx(N)+v,e.yAt(N)+I,-N],p=new u.MeshLambertMaterial({map:dt.ramp,color:t.ramp}),T=en(3881532,{side:i.DoubleSide}),y=en(2895411),C=en(2303274,{side:i.DoubleSide}),x=[],L=[];for(let v of e.pieces){let N=v.s.edge,I=Cn(N,v.s),P=w=>Cn(w,v.s),M=[],l=[];for(let w=9;w>0;w--)M.push(-v.s.flat-v.s.wall*w/9);for(let w=-3;w<=3;w++)M.push(v.s.flat*w/3);for(let w=1;w<=9;w++)M.push(v.s.flat+v.s.wall*w/9);let _=[0];for(let w=1;w<M.length;w++)_.push(_[w-1]+Math.hypot(M[w]-M[w-1],P(M[w])-P(M[w-1])));let E=v.a+(v.a>0?.001:0);for(let w=E;w<v.b-1;w+=3)l.push(w);l.push(v.b);for(let w=0;w<l.length-1;w+=40){let b=l.slice(w,w+40+1);if(b.length<2)break;let O=new i.Mesh(Ut([r(b.map(X=>M.map(F=>o(F,X,P(F)))),(X,F)=>[_[X]/16,b[F]/16]),...[-1,1].map(X=>r(b.map(F=>[o(X*N,F,I),o(X*(N+1.6),F,I)]),(F,$)=>[F*.1,b[$]/16],X<0))]),p);O.receiveShadow=!0,n.add(O),n.add(new i.Mesh(Ut([...[-1,1].map(X=>r(b.map(F=>[o(X*(N+1.6),F,I),o(X*(N+1.6),F,-2.4)]),null,X<0)),r(b.map(X=>[o(-N-1.6,X,-2.4),o(N+1.6,X,-2.4)]),null,!0)]),T));let H=[];for(let X of[-1,1]){for(let F=w?1:0;F<b.length;F++)if((w+F)%2===0||b[F]===v.b){let $=o(X*(N+1),b[F],I+.85);H.push(new i.BoxGeometry(.24,1.8,.24).translate(...$))}for(let F=1;F<b.length;F++)for(let $ of[.8,1.6]){let K=o(X*(N+1),b[F-1],I+$),Y=o(X*(N+1),b[F],I+$),Q=Y[0]-K[0],se=Y[1]-K[1],ye=Y[2]-K[2],V=Math.hypot(Q,se,ye);H.push(new i.BoxGeometry(.14,.26,V).rotateX(Math.asin(-se/-V)*1).rotateY(Math.atan2(-Q,-ye)).translate((K[0]+Y[0])/2,(K[1]+Y[1])/2,(K[2]+Y[2])/2))}}n.add(new i.Mesh(Ut(H),y))}let S=[-N-1.6,...M,N+1.6],D=w=>P(Math.max(-N,Math.min(N,w)));for(let w of[...v.a>0?[E]:[],v.b])x.push(r([S.map(b=>o(b,w,D(b)+.04)),S.map(b=>o(b,w,-2.4))]));v.a>0&&x.push(r([E,E+.7].map(w=>S.map(b=>o(b,w,D(b)+.05))))),L.push(r([v.b-1.6,v.b].map(w=>M.map(b=>o(b,w,P(b)+.06)))))}n.add(new i.Mesh(Ut(x),C),new i.Mesh(Ut(L),en(16730911)));let g=[];for(let v of e.gaps)for(let N=v.d-40;N<v.d-6;N+=11)for(let I of[-1,1])g.push(r([[o(0,N+4.4,.07),o(I*5.2,N,.07)],[o(0,N+1.4,.07),o(I*5.2,N-3,.07)]]));g.length&&n.add(new i.Mesh(Ut(g),new u.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let A=e.pads.map(v=>r([-3,-1,1,3].map(N=>[-1,-.33,.33,1].map(I=>[v.x+I*2.2,e.y(v.x+I*2.2,v.d+N)+.09,-v.d-N])),(N,I)=>[N/3,I/3]));A.length&&n.add(new i.Mesh(Ut(A),new u.MeshBasicMaterial({map:dt.pad,side:i.DoubleSide})));let d=a.coins=new u.InstancedMesh(new u.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),en(16762394,{emissive:9067008}),Math.max(1,e.coins.length));d.frustumCulled=!1,n.add(d);let c=[];for(let v=e.len-ki;v<e.len-12;v+=13)for(let N of[-1,1])c.push(r([[o(0,v+5,.07),o(N*6.5,v,.07)],[o(0,v+1.8,.07),o(N*6.5,v-3.2,.07)]]));n.add(new i.Mesh(Ut(c),new u.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let v of e.kicks){let I=[];for(let _=0;_<=8;_++){let E=v.d+v.len*_/8*.999;I.push([-1,-.5,0,.5,1].map(S=>[v.x+S*v.hw,e.y(v.x+S*v.hw*.98,E+.001)+.03,-E]))}let P=_=>[_[0],e.yAt(-_[2])-.4,_[2]],M=new i.Mesh(Ut([r(I),r([I[8],I[8].map(P)]),...[0,4].map(_=>r(I.map(E=>[E[_],P(E[_])]),null,_===0))]),en(16730911,{side:i.DoubleSide}));M.receiveShadow=!0,M.castShadow=!0,n.add(M);let l=[];for(let _=0;_<3;_++){let E=v.d+2.6+_*2.6,S=D=>e.y(v.x,E+D)+.1;for(let D of[-1,1])l.push(r([[[v.x,S(1.5),-E-1.5],[v.x+D*2.2,S(0),-E]],[[v.x,S(.7),-E-.7],[v.x+D*2.2,S(-.8),-E+.8]]]))}n.add(new i.Mesh(Ut(l),new u.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function Mu(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let _=-160;_<=e.d1+950;_+=32)o.push(_);let s=a()*9,f=(_,E)=>{let S=Math.max(0,Math.abs(_)-45),D=Math.sin(_*.021+E*.013+s)*.5+Math.sin(_*.047-E*.029+s*2)*.3+Math.sin(E*.071+_*.09)*.2,w=Math.max(0,E-e.d1-90);return Math.min(S,200)*.17*(1+D)+(S>260?(t.night?20:150)*Math.min(1,(S-260)/60)*(.8+D*.5):0)+D*9+Math.min(1,w/700)*150*(.8+D*.6)},p=_=>e.yAt(Math.min(Math.max(_,0),e.len))-46-Math.max(0,_-e.len)*.03,T=(_,E)=>p(E)+f(_,E),y=[],C=[],x=new i.Color(t.ground),L=new i.Color(t.rock),g=new i.Color,A=(_,E)=>[_+e.cx(E),T(_,E),-E],d=(_,E,S)=>{y.push(..._,...E,...S);let D=E[0]-_[0],w=E[1]-_[1],b=E[2]-_[2],O=S[0]-_[0],H=S[1]-_[1],X=S[2]-_[2],F=w*X-b*H,$=b*O-D*X,K=D*H-w*O,Y=Math.abs($)/Math.hypot(F,$,K);g.copy(L).lerp(x,Math.max(0,Math.min(1,(Y-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let Q=0;Q<3;Q++)C.push(g.r,g.g,g.b)};for(let _=0;_<o.length-1;_++)for(let E=0;E<r.length-1;E++){let S=A(r[E],o[_]),D=A(r[E+1],o[_]),w=A(r[E],o[_+1]),b=A(r[E+1],o[_+1]);d(S,D,w),d(D,b,w)}let c=new i.BufferGeometry;c.setAttribute("position",new i.Float32BufferAttribute(y,3)),c.setAttribute("color",new i.Float32BufferAttribute(C,3)),c.computeVertexNormals(),n.add(new i.Mesh(c,new u.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let v=new u.Object3D,N=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,I=_=>{let E=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(_+a()**1.6*330),E]};if(t.kind==="tower"){let _=new i.BoxGeometry(1,1,1).translate(0,.5,0),E=new u.InstancedMesh(_,new u.MeshBasicMaterial({map:dt.win}),N);for(let S=0;S<N;S++){let[D,w]=I(48);v.position.set(D+e.cx(w),T(D,w)-6,-w),v.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),v.rotation.set(0,0,0),v.updateMatrix(),E.setMatrixAt(S,v.matrix),E.setColorAt(S,g.setHSL(.55+a()*.3,.35,.55+a()*.25))}E.frustumCulled=!1,n.add(E);return}let P=(_,E)=>{let S=_.index?_.toNonIndexed():_,D=S.attributes.position.count,w=new Float32Array(D*3);g.set(E);for(let b=0;b<D;b++)g.toArray(w,b*3);return S.setAttribute("color",new i.BufferAttribute(w,3)),S},M=t.kind==="pine"?Gt([P(new u.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([_,E,S])=>[P(new u.ConeGeometry(_,E,7).translate(0,S,0),t.tree),...t.snow?[P(new u.ConeGeometry(_*.72,E*.66,7).translate(0,S+E*.2,0),16777215)]:[]])]):Gt([P(new u.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),P(new u.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),P(new u.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),P(new u.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),P(new u.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),l=new u.InstancedMesh(M,new u.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),N);for(let _=0;_<N;_++){let[E,S]=I(30),D=(t.kind==="pine"?1.1:.9)+a()*1.3;v.position.set(E+e.cx(S),T(E,S)-1,-S),v.rotation.set(0,a()*6,0),v.scale.set(D,D*(.85+a()*.5),D),v.updateMatrix(),l.setMatrixAt(_,v.matrix),l.setColorAt(_,g.setHSL(0,0,.72+a()*.28))}l.frustumCulled=!1,n.add(l)}function wo(e){let n=new u.Group,t=Su[e.L.world],a=cn(e.L.n*31+2),r={group:n,K:t,walls:[],signs:[],nums:[]};Eu(e,n,t,r),Mu(e,n,t,a);let o=[];for(let g=24;g<e.len;g+=48){if(e.gapAt(g))continue;let A=e.shape(g).edge;for(let d of[-1,1])o.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(g)+d*(A-1),e.yAt(g)-46.5,-g));o.push(new i.BoxGeometry(A*2,1.6,1.4).translate(e.cx(g),e.yAt(g)-14,-g))}for(let g=e.d0+14;g<e.d1;g+=48)for(let A of[-1,1])o.push(new i.BoxGeometry(3,90,3).translate(e.endX+A*(fn-4),e.deckY-47,-g));n.add(new i.Mesh(Ut(o),en(t.night?4870008:8091504)));let s=e.d1-e.d0,f=e.endX,p=e.deckY,T=new i.Mesh(new i.PlaneGeometry(fn*2+4,s).rotateX(-Math.PI/2).translate(f,p,-(e.d0+s/2)),en(16777215,{map:dt.lot}));{let g=T.geometry.attributes.uv;for(let A=0;A<4;A++)g.setXY(A,g.getX(A)*6,g.getY(A)*s/9)}T.receiveShadow=!0,n.add(T);let y=[];for(let g of[-1,1])y.push(new i.BoxGeometry(1.4,3,s).translate(f+g*(fn+1.3),p+.4,-(e.d0+s/2)));y.push(new i.BoxGeometry(fn*2+4,2.4,.6).translate(f,p-1.3,-e.d0)),n.add(new i.Mesh(Ut(y),en(16730911)));let C=[new i.PlaneGeometry(fn*2,.3).rotateX(-Math.PI/2).translate(f,p+.03,4.6-e.row0)],x=Ut([0,-1,1,-2,2].map(g=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(g*9,0,0)));for(let g=0;g<Jt;g++){let A=-(e.row0+g*e.rowGap+e.numAt+3);C.push(new i.PlaneGeometry(fn*2,.3).rotateX(-Math.PI/2).translate(f,p+.03,A));let d=new i.Mesh(x,new u.MeshBasicMaterial({map:zi("x"+Wn[g],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));d.position.set(f,p+.05,A+3),d.material.map.userData.keep=!1,r.nums.push(d.material),n.add(d)}n.add(new i.Mesh(Ut(C),new u.MeshBasicMaterial({color:16777215})));let L=r.boss=new u.Group;{let g=new u.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),A=new i.Mesh(Ut([new u.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new u.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),g),d=new i.Mesh(Ut([3,7.5,12].map(N=>new u.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,N,0))),en(16730911));A.castShadow=!0;let c=new i.Mesh(new u.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new u.MeshBasicMaterial({map:zi("x5","#14171c",256,128,null),transparent:!0}));c.material.map.userData.keep=!1,c.position.y=9.8;let v=c.clone();v.rotation.y=1.12,L.add(A,d,c,v),L.position.set(f,p,-(e.boss+7)),n.add(L)}for(let g of e.L.walls){let A=e.cx(g.d)+g.u,d=new i.Mesh(new i.BoxGeometry(g.hw*2,g.h+2,1.3).translate(0,g.h/2-1,0),en(16777215,{map:dt.brick}));d.castShadow=d.receiveShadow=!0,d.position.set(A,e.y(A,g.d),-g.d),n.add(d),r.walls.push(d)}return r.sign=(g,A,d,c,v=2.6)=>{let N=zi(g+"T","#ffffff");N.userData.keep=!1;let I=new u.Sprite(new u.SpriteMaterial({map:N,depthTest:!1,transparent:!0,fog:!1}));return I.scale.set(v*2,v,1),I.position.set(A,d,-c),I.renderOrder=8,I.userData.need=g,n.add(I),r.signs.push(I),I},r}function Xi(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var Yt=1382429,pi=1780280,Tu=12831441,Ki=2830392,qi=16774351,Yi=13832731,gn=-1,ui=(e,n,t)=>e+(n-e)*t;function Ru(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let f=[];for(let g=0;g<e.length-1;g++){let A=Math.max(1,Math.round((e[g+1][0]-e[g][0])/o));for(let d=0;d<A;d++)f.push(e[g].map((c,v)=>ui(c,e[g+1][v],d/A)))}f.push(e.at(-1));let p=([g,A,d,c,v])=>{let N=d>A+.02,I=v*t,P=[[0,n],[c*.8,n],[c,n+.12],[c*1.015,ui(n,A,.55)],[c*.985,A-.07],[c*.93,A]];return N?P.push([ui(c*.93,v,.9),A+.015],[ui(v,I,.5),ui(A,d,.5)],[I,d-.07],[I*.9,d],[0,d+.02]):P.push([c*.8,A+.015],[c*.6,A+.025],[c*.4,A+.03],[c*.2,A+.035],[0,A+.04]),P.map(([M,l])=>[M,l,g]).concat(P.slice(1,-1).reverse().map(([M,l])=>[-M,l,g]))},T=f.map(p),y=T[0].length,C=[],x=[],L=(g,A,d,c)=>{C.push(...g,...A,...d),x.push(c,c,c)};for(let g=0;g<T.length-1;g++){let[A,d,c]=f[g],[v,N,I]=f[g+1],P=c>d+.3&&I>N+.3,M=Math.abs(I-c)/(v-A)>.32,l=(A+v)/2,_=Math.abs((l/a%1+1)%1-.5)<.13;for(let E=0;E<y;E++){let S=T[g][E],D=T[g][(E+1)%y],w=T[g+1][E],b=T[g+1][(E+1)%y],O=E<y/2?E:y-1-E,H=gn;O===0||O===1?H=Yt:O>=6&&M&&(c>d+.02||I>N+.02)?H=(O>=8||P,pi):(O===6||O===7)&&P&&!_&&l<r?H=pi:s&&O>=6&&l>s&&!P&&(H=Yt),L(S,D,w,H),L(D,b,w,H)}}for(let[g,A]of[[0,0],[T.length-1,1]]){let d=T[g],c=[0,(d[0][1]+d[10][1])/2,d[0][2]];for(let v=0;v<y;v++){let N=d[v],I=d[(v+1)%y];A?L(c,N,I,gn):L(c,I,N,gn)}}return{pos:C,col:x}}var yo=()=>({geos:[],cols:[]}),hi=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},qe=(e,n,t,a,r,o,s,f,p=1,T=1,y=1)=>hi(e,new i.BoxGeometry(t,a,r,p,T,y).translate(o,s,f),n),dn=(e,n,t)=>{let{pos:a,col:r}=Ru(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(oo(s,.6)),e.cols.push(r)};function Xn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:f=.42}){for(let p of[-1,1]){qe(e,qi,n*.46,.13,.08,p*n*.66,a-.13,-t+.01),qe(e,Yi,n*.44,.14,.08,p*n*.68,r-.16,t-.01);for(let T of s)qe(e,Yt,.02,o-f,.03,p*(n*1.012),(o+f)/2,T);qe(e,gn,.2,.14,.12,p*(n+.1),o+.08,(s[0]??-.6)+.08);for(let T of s.slice(1))qe(e,Ki,.03,.04,.2,p*n*1.02,o-.15,T-.2)}qe(e,Ki,n*1,.16,.1,0,a-.32,-t-.01,4);for(let p of[-t,t])qe(e,Yt,n*1.9,.16,.14,0,.38,p,6);qe(e,15921902,.5,.12,.03,0,.42,t+.08),qe(e,15921902,.5,.12,.03,0,.42,-t-.08)}function un(e,n,t,a,r,o=.24){for(let s of r)for(let f of[-1,1])n.at.push([f*t,a,s]),n.r=a,hi(e,new u.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(f*(t-.005),a+.03,s),Yt),hi(n,new u.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(f*(t-o/2+.05),a,s),Yt),hi(n,new u.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(f*(t+.06),a,s),Tu)}var Au={hatch(e,n){dn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Xn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),un(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){dn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Xn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),un(e,n,.98,.35,[-1.45,1.4])},sport(e,n){dn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Xn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),qe(e,Yt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])qe(e,Yt,.06,.26,.2,t*.62,.97,2.05);un(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){dn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Xn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])qe(e,Ki,.06,.06,2.1,t*.7,1.86,.65,1,1,6);un(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){dn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Xn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])qe(e,gn,.1,.2,2,t*.97,1.22,1.62,1,1,7);qe(e,gn,2,.2,.1,0,1.22,2.6,6),un(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){dn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Xn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])qe(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);un(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){dn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Xn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),un(e,n,1,.36,[-3.1,3.05])},bus(e,n){dn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),qe(e,pi,2.3,1.25,.05,0,2,-5.22,5,3),qe(e,pi,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])qe(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),qe(e,qi,.4,.2,.06,t*.9,.85,-5.22),qe(e,Yi,.3,.3,.06,t*1,1,5.22),qe(e,Yt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])qe(e,Yt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])qe(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);un(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){dn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),qe(e,Yt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>hi(e,new u.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])qe(e,16756736,.03,.62,.62,a*1.1,1.85,0),qe(e,qi,.36,.16,.06,a*.8,.95,-4.43),qe(e,Yi,.3,.16,.06,a*.8,.8,4.3);un(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){dn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),qe(e,Yt,1.6,.4,7.4,0,1.1,.1,4,1,18),qe(e,gn,3.1,1.5,5.2,0,2.3,1.45,8,4,14),qe(e,gn,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])qe(e,Ki,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);qe(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])qe(e,qi,.4,.2,.06,t*1,1.3,-4.02),qe(e,Yi,.3,.2,.06,t*1.1,1.4,4.08);un(e,n,1.6,.85,[-2.7,1.2,3],.55)}},Co={},Wa={},bu=new i.Color,wu=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function yu(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],f=[],p=[];for(let x=0;x<t.count;x++){let L=t.getX(x),g=t.getY(x),A=t.getZ(x),d=`${Math.round(L*500)},${Math.round(g*500)},${Math.round(A*500)},${n[x]}`,c=r.get(d);c==null&&(r.set(d,c=p.length),s.push(L,g,A),f.push(0,0,0),p.push(n[x])),f[c*3]+=a.getX(x),f[c*3+1]+=a.getY(x),f[c*3+2]+=a.getZ(x),o[x]=c}let T=p.length,y=new Float32Array(T*3),C=new Float32Array(T);for(let x=0;x<T;x++){let[L,g,A]=[0,1,2].map(v=>Math.round(s[x*3+v]*20)/20),d=s[x*3+1];for(let v=0;v<3;v++)y[x*3+v]=wu(L,g,A,v+1);C[x]=.04+d*.13+(y[x*3+1]+1)*.045*Math.min(1.6,d);let c=Math.hypot(f[x*3],f[x*3+1],f[x*3+2])||1;for(let v=0;v<3;v++)f[x*3+v]/=c}return{pos:new Float32Array(s),N:y,flat:C,paint:p,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(f,3)}}function Lo(e,n){let t=e+n;if(Wa[t])return Wa[t];let a=Co[e];if(!a){let s=yo(),f=yo();f.at=[],Au[e](s,f);let p=Gt([...s.geos,...f.geos]),T=[...s.cols.flat(),...f.cols.flat()];a=Co[e]={geo:p,cols:T,body:s.cols.flat().length,soft:yu(p,T),wheels:{at:f.at,r:f.r}}}let r=new i.BufferGeometry,o=s=>{let f=new Float32Array(s.length*3);return s.forEach((p,T)=>bu.set(p===gn?n:p).toArray(f,T*3)),new i.BufferAttribute(f,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new u.Sphere(new i.Vector3(0,yn[e].h/2,0),yn[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},Wa[t]=r}var vn=new i.Vector3,xn=new i.Vector3,Sn=new i.Vector3,$i=new u.Quaternion,Zi={},Xa=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function mi(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,f=(Zi[o]??(Zi[o]=[])).pop();if(!f){let p=new i.BufferGeometry,T=new i.BufferAttribute(new Float32Array(r.pos.length),3);T.setUsage(u.DynamicDrawUsage),p.setAttribute("position",T),p.setAttribute("normal",r.normal),p.setIndex(r.index),p.boundingSphere=a.boundingSphere.clone(),p.boundingSphere.radius+=3,f={g:p,cap:new Float32Array(r.flat.length)}}f.g.setAttribute("color",s),f.g.attributes.position.array.set(r.pos),f.g.attributes.position.needsUpdate=!0,f.g.setDrawRange(0,1/0),f.cap.fill(99),t.src=a,t.soft=f,t.cap=f.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=f.g,e.material=n}function _i(e){let n=e.userData;n.cap&&(Zi[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var Po=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function Do(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,f=r.N,p=r.flat,T=a.cap,y=e.geometry.attributes.position.array,C=T.length,{R:x,W:L}=n,g=x*x;$i.copy(e.quaternion).invert(),vn.copy(n.p).sub(e.position).applyQuaternion($i),xn.copy(n.axis).applyQuaternion($i),Sn.copy(n.fwd).applyQuaternion($i);let A=vn.y-x,d=Xa(1.6-A),c=Math.abs(Sn.x)*o.hw+Math.abs(Sn.z)*o.hl,v=vn.x*Sn.x+vn.z*Sn.z,N=-v,I=Math.sqrt(.6*x),P=a.bite=Math.max(a.bite,d*Math.max(0,Math.min(1,(I+.9-N+c)/(2*c+.9)))),M=a.c.state===1;M&&N+c<.4&&(a.slam||(a.hold=[xn.x,xn.z,vn.x*xn.x+vn.z*xn.z]),a.slam=Math.min(1,a.slam+t/.15));let[l,_,E]=a.slam?a.hold:[xn.x,xn.z,vn.x*xn.x+vn.z*xn.z],S=a.slam*a.slam,D=.85/(1+o.w*.22)*Xa(P*3)*d,w=Math.sin(D),b=Math.cos(D),O=(o.hl>4?.95:.55)*Xa(P*1.5-.15)*(1-S),H=Math.sin(O),X=Math.cos(O);for(let F=0,$=0;F<C;F++,$+=3){let K=s[$],Y=s[$+1],Q=s[$+2],se=K*Sn.x+Q*Sn.z-v,ye=K*l+Q*_-E,V=Math.abs(ye)-L,re=p[F],Ee=Y,Le=0,Se=0;if(se>I){let ke=se-I;Ee=Y*b+ke*w,Le=ke*(b-1)-Y*w}V>0&&O>0&&(Se=Math.max(V*(X-1)-Ee*H,.05*Y-V)*Math.sign(ye),Ee=Ee*X+V*H);let Oe=se+Le-.35;if(Oe<x&&Oe>-x){let ke=Oe<=0?A:vn.y-Math.sqrt(g-Oe*Oe);V>0&&(ke+=V*2.4),ke<re&&(ke=re),ke<T[F]&&(T[F]=ke)}if(S&&T[F]>re){let ke=re+(Math.max(Y,re)-re)*(1-S);ke<T[F]&&(T[F]=ke)}Ee>T[F]&&(Ee=T[F]);let ht=Y>.15&&Ee<Y?1-Ee/Y:0,Ie=.3*ht+Le;se<0&&se>-2.6&&M&&(Ee+=.45*ht*Math.sin(-se*1.208)*d),y[$]=K*(1+.22*ht)+f[$]*.15*ht+Sn.x*Ie+l*Se,y[$+1]=Ee,y[$+2]=Q*(1+.15*ht)+f[$+2]*.15*ht+Sn.z*Ie+_*Se}return e.geometry.attributes.position.needsUpdate=!0,N<-c-2.7&&(a.slam===1||!M)&&(a.out=!0),N}function Io(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function qa(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let f=0,p=0;f<s;f++,p+=3){let T=n*(t?Math.max(.35,1+t*r[p]):1);r[p]=r[p]*(1-.1*T)+o[p]*.17*T,r[p+1]=r[p+1]*(1-.2*T)+o[p+1]*.15*T,r[p+2]=r[p+2]*(1-.07*T)+o[p+2]*.17*T}e.geometry.attributes.position.needsUpdate=!0}var Uo={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function Ya(e){let n=Uo[e]??Uo.steel,t=new u.Group,a=new u.Group;t.add(a);let r=(A,d)=>{let c=new i.Mesh(A,d);return c.castShadow=!0,a.add(c),c},o=new u.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let A=o.attributes.uv;for(let d=0;d<A.count;d++)A.setXY(d,1-A.getY(d),A.getX(d))}r(o,new u.MeshStandardMaterial({map:dt[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:dt[n.glow],emissiveIntensity:1.6}:{}}));let s=[];for(let A of[-1,1])s.push(new u.CylinderGeometry(A>0?.965:1,A>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-A*.985,0,0));if(e==="steel"||e==="gold")for(let A of[-.55,.55])s.push(new u.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(A,0,0));r(Gt(s),new u.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let f=new u.RingGeometry(.3,.97,48,1);if(r(Gt([1,-1].map(A=>f.clone().rotateY(A*Math.PI/2).translate(A,0,0))),new u.MeshStandardMaterial({map:dt.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new u.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new u.MeshStandardMaterial({color:1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let A=[];for(let d=0;d<6;d++)for(let c=0;c<14;c++)A.push(new u.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((c+d%2/2)/14*Math.PI*2).translate(-.8+d*.32,0,0));r(Gt(A),new u.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let A=[];for(let d=0;d<18;d++)A.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(d/18*Math.PI*2));r(Gt(A),new u.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let p=96,T=new i.BoxGeometry(.34,.035,.42,3,1,4),y=T.attributes.position;for(let A=0;A<y.count;A++){let d=y.getZ(A),c=y.getX(A),v=1.028+y.getY(A)+Math.sin(c*23+d*17)*.004;y.setXYZ(A,c+Math.sin(d*19)*.03,Math.cos(d)*v,Math.sin(d)*v)}let C=new u.InstancedMesh(T,new u.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),p);C.count=0,C.frustumCulled=!1,a.add(C);let x=new u.Object3D,L=new i.Color,g=0;for(let A=0;A<p;A++)C.setColorAt(A,L.set(16777215));return t.userData={spin:a,clear(){g=0,C.count=0},stick(A,d,c,v=1){let N=g++%p;x.position.set(Math.max(-.8,Math.min(.8,d)),0,0),x.rotation.set(c,0,0),x.scale.set((.5+Math.random()*.9)*v,1+N%24*.0018,.7+Math.random()*.5),x.updateMatrix(),C.setMatrixAt(N,x.matrix),C.setColorAt(N,L.set(A)),C.instanceMatrix.needsUpdate=!0,C.instanceColor.needsUpdate=!0,C.count=Math.min(p,g)}},t}function No(e){let t=new u.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),f=(H,X,F)=>{let $=new u.InstancedBufferAttribute(X,F);return $.setUsage(u.DynamicDrawUsage),t.setAttribute(H,$),$},p=f("ip",r,4),T=f("ic",o,4),y=f("ix",s,2);t.instanceCount=420;let C=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));C.frustumCulled=!1,C.renderOrder=5,e.add(C);let x=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),L=0,g=260,A=new u.InstancedMesh(new i.BoxGeometry(.07,.07,1),new u.MeshBasicMaterial({toneMapped:!1}),g);A.frustumCulled=!1,e.add(A);let d=Array.from({length:g},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),c=0,v=new u.Object3D,N=new i.Color,I=new i.Vector3;for(let H=0;H<g;H++)A.setColorAt(H,N.set(16777215));let P=new i.BoxGeometry(1,.07,.8,4,1,3),M=P.attributes.position;for(let H=0;H<M.count;H++){let X=M.getX(H),F=M.getZ(H);M.setY(H,M.getY(H)+.16*Math.sin(X*4+F*3)+.1*Math.cos(F*7))}let l=new u.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),_=H=>new u.MeshStandardMaterial({metalness:.3,roughness:.45,...H}),E=(H,X,F,$,K)=>{let Y=new u.InstancedMesh(H,X,F);Y.frustumCulled=!1,Y.castShadow=!0,e.add(Y);for(let Q=0;Q<F;Q++)Y.setColorAt(Q,N.set(16777215));return{mesh:Y,rad:$,bounce:K,i:0,a:Array.from({length:F},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new u.Euler,w:new i.Vector3,s:1}))}},S={wheel:E(l,_({color:2369582,roughness:.9}),60,.42,.62),plate:E(P,_({flatShading:!0}),130,.12,.35),glass:E(new u.TetrahedronGeometry(.16),_({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),brick:E(new i.BoxGeometry(.9,.42,.5),_({metalness:0,roughness:.9}),110,.22,.3)},D=H=>(Math.random()-.5)*2*H,w=new i.Matrix4().makeScale(0,0,0),b=!0,O={puff(H,X,F,$,K,Y,{to:Q=Y,add:se=0,a:ye=.8,up:V=0}={}){let re=x[L++%420];re.p.copy(H),re.v.copy(X),re.life=re.max=F,re.s=$,re.g=K,re.c.set(Y),re.c2.set(Q),re.add=se,re.a=ye,re.up=V,re.r=Math.random()*6},spark(H,X,F,$,K=16760906){for(let Y=0;Y<X;Y++){let Q=d[c%g];Q.p.copy(H),Q.v.set(D(1),Math.random()*.9,D(1)).normalize().multiplyScalar(F*(.3+Math.random()*.8)).add($),Q.life=.35+Math.random()*.5,A.setColorAt(c%g,N.set(K)),c++}A.instanceColor.needsUpdate=!0},junk(H,X,F,$,K,Y=1){let Q=S[H],se=Q.i++%Q.a.length,ye=Q.a[se];ye.p.copy(X),ye.v.set(F.x+D($),F.y+Math.random()*$,F.z+D($)),ye.w.set(D(14),D(10),D(14)),ye.r.set(D(3),D(3),D(3)),ye.life=2.4,ye.s=Y,K!=null&&(Q.mesh.setColorAt(se,N.set(K)),Q.mesh.instanceColor.needsUpdate=!0)},fire(H,X,F=1){let $=new i.Vector3;for(let K=0;K<9*F;K++)I.set(D(6),4+Math.random()*9,D(6)).addScaledVector(X,.75),$.set(D(2.6*F),Math.random()*2,D(2.6*F)).add(H),O.puff($,I,1+Math.random()*.9,1.6*F,4.5*F,5722187,{to:10130574,a:.32,up:3});for(let K=0;K<18*F;K++)I.set(D(1),Math.random()*1.1,D(1)).normalize(),$.copy(I).multiplyScalar(Math.random()*1.7*F).add(H),I.multiplyScalar(5+Math.random()*12).add(X),O.puff($,I,.4+Math.random()*.5,1.2*F,2.6*F,K%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(H,X,F){let $=!1;for(let Y=0;Y<420;Y++){let Q=x[Y];if(Q.life>0){$=!0,Q.life-=H;let se=Math.max(0,Q.life/Q.max);Q.v.multiplyScalar(Math.exp(-1.8*H)),Q.v.y+=Q.up*H,Q.p.addScaledVector(Q.v,H),N.copy(Q.c2).lerp(Q.c,se),r[Y*4]=Q.p.x,r[Y*4+1]=Q.p.y,r[Y*4+2]=Q.p.z,r[Y*4+3]=Q.s+Q.g*(1-se),o[Y*4]=N.r,o[Y*4+1]=N.g,o[Y*4+2]=N.b,o[Y*4+3]=Q.a*Math.min(1,se*2),s[Y*2]=Q.r+(1-se),s[Y*2+1]=Q.add}else r[Y*4+3]=0}($||b)&&(p.needsUpdate=T.needsUpdate=y.needsUpdate=!0),b=$;let K=!1;for(let Y=0;Y<g;Y++){let Q=d[Y];Q.life>0?(Q.on=!0,Q.life-=H,Q.v.y-=24*H,Q.p.addScaledVector(Q.v,H),v.position.copy(Q.p),v.lookAt(I.copy(Q.p).add(Q.v)),v.scale.set(1,1,Math.min(1.6,Q.v.length()*.035)),v.updateMatrix(),A.setMatrixAt(Y,v.matrix),K=!0):Q.on!==!1&&(Q.on=!1,A.setMatrixAt(Y,w),K=!0)}K&&(A.instanceMatrix.needsUpdate=!0);for(let Y in S){let Q=S[Y],se=!1;for(let ye=0;ye<Q.a.length;ye++){let V=Q.a[ye];if(V.life>0){V.on=se=!0,V.life-=H,V.v.y-=26*H,V.p.addScaledVector(V.v,H),V.r.x+=V.w.x*H,V.r.y+=V.w.y*H,V.r.z+=V.w.z*H;let re=X.y(V.p.x,-V.p.z);re!=null&&V.p.y<re+Q.rad*V.s&&V.p.y>re-6&&(V.p.y=re+Q.rad*V.s,V.v.y<0&&(V.v.y*=-Q.bounce),V.v.x*=.86,V.v.z*=.86,V.w.multiplyScalar(.72),Math.abs(V.v.y)<1.2&&(V.v.y=0,V.r.x*=.7,V.r.z*=.7)),v.position.copy(V.p),v.rotation.copy(V.r),v.scale.setScalar(V.s*Math.min(1,V.life*2.5)*Math.max(0,Math.min(1,(V.p.distanceTo(F)-5)/7))),v.updateMatrix(),Q.mesh.setMatrixAt(ye,v.matrix)}else V.on!==!1&&(V.on=!1,se=!0,Q.mesh.setMatrixAt(ye,w))}se&&(Q.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let H of x)H.life=0;for(let H of d)H.life=0;for(let H in S)for(let X of S[H].a)X.life=0}};return O}var ve=e=>document.getElementById(e),ot=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),Vt=(e,n,t)=>Math.max(n,Math.min(t,e)),_t=e=>(Math.random()-.5)*2*e,rn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),gt=new Ii({canvas:ve("view"),antialias:!0,powerPreference:"high-performance"});gt.shadowMap.enabled=!0;gt.shadowMap.type=i.PCFShadowMap;gt.toneMapping=i.NoToneMapping;var vt=new u.Scene,je=new i.PerspectiveCamera(60,1,.5,3200),zo=new i.Mesh(new u.SphereGeometry(2900,32,20),Wi);vt.add(zo);vt.fog=new u.Fog(16777215,200,1500);var Ji=new u.HemisphereLight(16777215,16777215,1.5),$t=new u.DirectionalLight(16777215,3);$t.castShadow=!0;$t.shadow.mapSize.set(1024,1024);Object.assign($t.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});$t.shadow.bias=-8e-4;$t.shadow.normalBias=.06;vt.add(Ji,$t,$t.target);var nr=new u.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),Wo=new u.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});nr.userData.keep=Wo.userData.keep=!0;var Me={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},St="load",Mi=!1,En=1,Ka=null,it,rt,k,Kt,Je,Tn=[],In=new Set,Dn=[],ni=0,Ct=0,ea={x:0,v:0},oa={x:0,v:0},sa={x:0,v:0},Xo=0,qn=0,$a=60,ta=0,Pn=0,Fo=0,na=0,Ti=ot(),tt=ot(),vi=ot(0,-.2,-1),tn=ot(),gi=ot(),hn=ot(0,1,0),Xe=ot(),$e=ot(),Ri=ot(),Nt=ot(1,0,0),Oo=ot(0,0,-1),Ai=ot(0,1,0),ti=new u.Quaternion,Bo=new i.Matrix4,nn=new u.Object3D,Cu=go(ve("view"),()=>{Ne.unlock(),St==="ready"&&!Mn&&Ko()}),Un=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function Rn(e,n){let t=ve("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function pn(e,n){if(!n&&qn-Fo<.9)return;Fo=qn;let t=ve("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",t.offsetWidth,t.classList.add("go")}function Si(e){let n=e*(1+k.R*.25);oa.v=Math.min(42,Math.max(n,oa.v+n*.35)),sa.v=Math.min(3,Math.max(sa.v,e*.24))}function ja(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function Lu(e){let n=Wi.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Xe.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.night?1:0,vt.fog.color.set(e.haze),vt.fog.near=e.near*2.4,vt.fog.far=e.far*1.6,Ji.color.set(e.hemi),Ji.groundColor.set(e.bounce),Ji.intensity=e.night?1.5:1.25,$t.color.set(e.sun),$t.intensity=e.night?2.1:3.1;let t=new $n(gt),a=new u.Scene,r=new i.Mesh(new u.SphereGeometry(50,32,20),Wi);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),Ka?.dispose(),Ka=t.fromScene(a,.03),vt.environment=Ka.texture,vt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function ir(e){En=e,rt&&(vt.remove(rt.group),Xi(rt.group)),it=Mo(So(e)),rt=wo(it),vt.add(rt.group),Lu(rt.K),Ja(),Pu()}function Pu(){let e=[...Tn,...rt.walls,...rt.signs];for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Tn.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});gt.render(vt,je);for(let a of t)mi(a,la(a.userData.c)),a.castShadow=!0;gt.render(vt,je);for(let a of t)_i(a),a.material=a.userData.c.gold?rr:nr;for(let a of e)a.frustumCulled=!0;fr(0)}function qo(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(Ai,Xe.set(n.n.x,n.n.y,n.n.z)).multiply(ti.setFromAxisAngle(Ai,n.yaw))}var an=null,Du=Gt([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),Iu=new u.MeshLambertMaterial({vertexColors:!0}),Uu=new i.Matrix4().makeScale(0,0,0);function Nu(){an=new u.InstancedMesh(Du,Iu,k.cars.length),an.frustumCulled=!1;for(let e of k.cars)nn.position.set(e.x,e.y,-e.d),nn.quaternion.setFromUnitVectors(Ai,Xe.set(e.n.x,e.n.y,e.n.z)).multiply(ti.setFromAxisAngle(Ai,e.yaw)),nn.scale.set(e.K.hw*1.9,e.K.h,e.K.hl*1.9),nn.updateMatrix(),an.setMatrixAt(e.i,nn.matrix),an.setColorAt(e.i,Fu.set(e.color)),e.far=!0;nn.quaternion.identity(),vt.add(an)}var Fu=new i.Color;function Ou(){an&&(vt.remove(an),an.dispose(),an=null);for(let e of Tn)vt.remove(e),_i(e);Tn=[],In.clear(),Dn.length=0}function ar(){Kt&&(vt.remove(Kt),Xi(Kt)),Kt=Ya(Me.roll),vt.add(Kt)}function Ja(){Ou(),Je.clear(),Kt.userData.clear(),k=new fi(it,{...Me.up}),Me.heavy&&(k.tons+=bi),St="ready",ni=0,Xo=0,Ct=0,ta=Pn=0;for(let e of[ea,oa,sa])e.x=e.v=0;for(let e of k.cars){let n=new i.Mesh(Lo(e.kind,e.color),e.gold?rr:nr);n.castShadow=!0,n.userData.c=e,qo(n,e),n.visible=!1,vt.add(n),Tn.push(n)}Nu();for(let e of rt.signs)rt.group.remove(e),e.material.map.dispose(),e.material.dispose();rt.signs.length=0;for(let e of k.walls)e.sign=rt.sign(e.need,e.x,e.y+e.h+1.7,e.d);for(let e of k.cars)e.K.need&&e.ramp&&(e.sign=rt.sign(e.K.need,e.x,e.y+e.K.h+1.8,e.d));for(let e of rt.walls)e.visible=!0;for(let e of rt.nums)e.color.set(16777215);rt.boss.visible=!0,Ti.set(k.x,k.y,-k.d),tt.copy(Ti),vi.set(0,-.16,-1),na=k.tons,Wu(),ve("cheer").classList.remove("go"),ve("home").hidden=!1,ve("lv").hidden=ve("coins").hidden=ve("tons").hidden=!1,ve("tons").className=er?"home logo":"home",ve("logo").hidden=!er,ve("party").textContent="",ve("tb").innerHTML=si(0,k.total),ia=0,Un(ve("lv"),"Level "+En),da(),lr(),ns(),or(),Rn(it.L.tip??"Crush every car",matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),cr(0,!0)}var rr=new u.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),Yo=new u.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),la=e=>e.gold?Yo:Wo;rr.userData.keep=Yo.userData.keep=!0;var er=!0,ia=0,da=()=>{delete ve("purse").dataset.to,Un(ve("purse"),rn(Me.coins))},or=()=>{ve("rolls").querySelector(".new").hidden=!di.some(e=>!Me.own.includes(e.id)&&Me.coins>=e.price)};function Ko(){er=!1,ve("logo").hidden=!0,Me.heavy&&(Me.heavy=0,Yn()),St="run",ve("home").hidden=!0,ve("tons").className="",Rn(""),Ne.tap(),k.v=17}var Ln=e=>Ri.set(k.vx*.5,0,-k.v*e),$o=ot(),Zo=ot(),Nn=ot(0,1,0),Bu={limo:.25,fuel:.6,bus:.75,dump:1},ca=e=>Bu[e.kind]??0;function Ei(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=$o,f=Zo,p=Vt((e.x-k.x)/k.W,-1,1);Nn.set(e.n.x,e.n.y,e.n.z);let T=Math.random(),y=(C,x,L,g)=>{for(let A=0;A<x;A++){T=(T+.382)%1;let d=T<.5+p*.35?1:-1;f.set(e.x,e.y,-e.d).addScaledVector(Nt,d*k.W*(.85+Math.random()*.2)-p*k.W).addScaledVector(Nn,.3+Math.random()*e.K.h*.6),s.copy(Nt).multiplyScalar(d*(5+Math.random()*9)*o).addScaledVector(Nn,(2.5+Math.random()*5.5)*o),s.z-=k.v*(.55+Math.random()*.3),s.x+=k.vx*.5,Je.junk(C,f,s,1.5,C==="plate"&&A%4===3?2830392:L,g*(.6+Math.random()*.8))}};y("plate",n,e.color,r),y("glass",t,null,1+r*.5),y("brick",a,9068344,.8+r*.4)}function Ho(e,n=1){let t=Tn[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=$o,s=Zo;Po(t);for(let f of a){s.fromArray(f).applyQuaternion(t.quaternion).add(t.position);let p=Math.sign($e.copy(s).sub(tt).dot(Nt))||1;o.copy(Nt).multiplyScalar(p*(6+Math.random()*7)*n).addScaledVector(Nn.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=k.v*(.6+Math.random()*.25),Je.junk("wheel",s,o,1.5,null,r/.42)}}function Go(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;Je.puff(Xe.set(e.x,e.y,-e.d).addScaledVector(Nt,r*Math.min(k.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(Nn.set(e.n.x,e.n.y,e.n.z),.3),$e.copy(Nt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(Nn,.8+Math.random()).add(Ri.set(0,0,-k.v*.35)),.5,.9*t,2.6*t,rt.K.snow?16777215:12891030,{a:.3})}}function aa(e,n,t){for(let a of[-1,1])Je.spark(Xe.set(e.x,e.y,-e.d).addScaledVector(Nt,a*Math.min(k.W,e.ex)).addScaledVector(Nn.set(e.n.x,e.n.y,e.n.z),.35),n,6,$e.copy(Nt).multiplyScalar(a*11).addScaledVector(Nn,4).add(Ri.set(0,0,-k.v*.6)),t)}var Qo=(e,n)=>{for(let t=0;t<n;t++)Kt.userData.stick(t%5===4?2830392:e.color,(e.x-k.x)/k.W+_t(Math.min(.75,e.ex/k.W*.8)),k.spin+Math.PI+_t(.35),.8+e.K.w*.03)},Hu=e=>{let n=2*Math.min(e.ex,k.W);return(!e.ramp||!e.K.need||k.tons>=e.K.need)&&k.W+e.ex-Math.abs(e.x-k.x)>.3*n&&k.y-k.R<e.y+e.K.h*.85};function Gu(e,n){let t=Tn[e.i].userData,a=ca(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(Ei(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),Qo(e,2),aa(e,3),a>.5&&(Si(4*a*r),Go(e,2,1+a*.6))):Ei(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,Go(e,a?6+a*6:2,1+a*.9),a>.5&&(Si(11*a*r),Ne.slam(a)))}function Vu(e){let n=e.c,t=n&&Tn[n.i];if(e.type==="boost")Ne.boost(e.f),pn(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),Ct=.2+e.f*.4;else if(e.type==="coin")Ne.coin(e.n),Je.spark(Xe.set(e.o.x,e.o.y,-e.o.d),4,7,Ln(.8),16767050);else if(e.type==="pad")Ne.pad(),Ct=Math.max(Ct,.35),Je.spark(Xe.copy(tt).addScaledVector(hn,-k.R+.2),16,14,Ln(.7),7323903);else if(e.type==="strip")Ne.pad();else if(e.type==="crush"){mi(t,la(n)),t.visible=!0,In.add(t);let a=ca(n),r=n.ramp&&e.combo%10===0;Ne.crush(n.K.w,e.combo,a),Si(n.ramp?3.2+n.K.w*.2+a*10:2),Ho(n,1+a*.3),aa(n,3+Math.round(a*9)),Qo(n,3+Math.round(a*6)),Ei(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold?(Ne.gold(),pn("Gold! +25",!0),aa(n,14,16767050),Si(7)):a>.5&&n.ramp?pn(n.kind==="bus"?"Bus flattened!":n.kind==="dump"?"Monster crush!":"Boom!",!0):r&&(pn(e.combo+" in a row!",!0),Si(7),aa(n,12,16767050),Ei(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")mi(t,la(n)),In.delete(t),t.visible=!0,qa(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(k.x-n.x)*.5),Dn.push({m:t,c:n,v:ot(n.fl.x,n.fl.y,-n.fl.d),w:ot(_t(5)-3,_t(3),-n.fl.x*.4+_t(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ne.bonk(),Ct=1,pn("Too heavy!",!0),Je.spark(Xe.copy(tt),30,20,Ln(.4))):(e.why==="clip"&&(Ne.clip(),Ct=Math.max(Ct,.35),Je.spark(t.position,14,16,Ln(.6))),Ho(n),Ei(n,{plate:2,glass:4}));else if(e.type==="boom")Ne.bang(),Ct=1.3,Xe.set(e.x,e.y,-e.d),Je.fire(Xe,Ln(.55).clone(),1.8),Je.spark(Xe,40,28,Ln(.5)),pn("Boom!",!0);else if(e.type==="wall"){let a=e.w;rt.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?Ne.wall():Ne.bonk(),Ct=e.ok?.8:1.1;let r=Ln(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)Xe.set(a.x+_t(a.hw),a.y+Math.random()*a.h,-a.d),$e.copy(r),e.ok&&($e.x+=(Xe.x<k.x?-1:1)*(6+Math.random()*8)),Je.junk("brick",Xe,$e,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)Je.puff(Xe.set(a.x+_t(a.hw),a.y+Math.random()*3,-a.d),$e.set(_t(4),3,r.z*.5),.9,2,5,13214604,{a:.55});pn(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ne.land(e.hit),Ct=Math.max(Ct,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;Je.puff(Xe.set(tt.x+Math.cos(r)*k.W,k.y-k.R+.4,tt.z+Math.sin(r)*k.R),$e.set(Math.cos(r)*9,1.5,Math.sin(r)*9-k.v*.4),.7,1.4,4,14274496,{a:.5})}Je.spark(Xe.set(tt.x,k.y-k.R+.2,tt.z),18,16,Ln(.6))}else e.type==="launch"?Rn(""):e.type==="row"?(rt.nums[e.r-1].color.set(16761370),Ne.row(e.r),pn("x"+e.mult,!0),Ct=Math.max(Ct,.4)):e.type==="stop"?(Ne.row(e.r),pn("x"+e.mult+"!",!0)):e.type==="tease"?Ne.tease():e.type==="short"?(Ne.short(),pn(e.m.toFixed(1)+" m short!",!0)):e.type==="over"&&Ne.win(e.r.stars)}function ku(){St="end";let e=k.result,n=Me.stars[En]??0,t=Me.coins;Me.coins+=e.paid,e.stars>n&&(Me.stars[En]=e.stars),e.stars&&En>=Me.lv&&(Me.lv=En+1),e.paid>Me.best&&(Me.best=e.paid,Ot.score(e.paid)),Yn(),Rn("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;sr(["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${si(e.crushed,e.total)}<p>${e.miss!=null?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*Ro)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${mn.speed}${Math.round((k.endV||k.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${e.miss.toFixed(1)} m from the x5</span>`:`<span class="miss">Stopped on x${e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${rn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&es()?`<button class="btn ad" data-a="double">${mn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&Oa(e.stars*18),Ba(ve("won"),e.paid,rn),e.paid&&jo(t,Me.coins)}function jo(e,n){Ba(ve("purse"),n,rn,e,1300),vo(document.querySelector(".pay .coin"),t=>{Ha(ve("coins")),t%2===0&&Ne.coin(t/2)})}var Yn=()=>{Me.t=Date.now(),Ot.save(Me)},bi=20,Jo=0,ra=!1,tr=!1,Za=!1,es=()=>Ot.hasAds()&&performance.now()>=Jo;async function ts(e,n,t){if(ra)return;ra=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await Ot.rewardAd(e)}catch{Jo=performance.now()+9e4}ra=!1,r?(tr=!0,t(),Yn(),Ne.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function Vo(e){if(Za)return;Za=!0;let n=tr||ra||!Ot.hasAds()||En===1&&Me.lv<=2;tr=!1,ve("fade").classList.add("on"),n||await Promise.race([Ot.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!Mi&&++a>15&&(clearInterval(r),t())},100)})]),Za=!1,as(e)}function ns(){let e=ve("heavy");e.hidden=!(Me.lv>1&&(Me.heavy||es())),e.disabled=!!Me.heavy,e.innerHTML=Me.heavy?`<span>+${bi} tons<br>this run</span>`:`${mn.film}<span>Watch ad:<br>+${bi} tons</span>`}ve("heavy").onclick=()=>{Ne.unlock(),Ne.tap(),ts("heavy-start",ve("heavy"),()=>{Me.heavy=1,St==="ready"&&(k.tons+=bi,Je.spark(tt,30,14,ot(0,5,0)),Ct=.5,ns())})};function zu(e){let n=k.result;ts("double-coins",e,()=>{let t=Me.coins;Me.coins+=n.paid,jo(t,Me.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${rn(n.paid)} coins added</span>`)})}var Mn="";function sr(e,n,t="result"){let a=ve("sheet");Mn=t,ve("party").textContent="",ve("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,ve("home").hidden=!0,ve("tons").hidden=!0,Rn(""),a.style.animation="none",a.offsetWidth,a.style.animation="",ve("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function Wu(){ve("sheet").hidden=!0,Mn=""}function lr(){let e={weight:n=>ci({weight:n})+" tons",speed:n=>"+"+Math.round(n*2.5)+"%",money:n=>"+"+n*15+"%"};ve("ups").innerHTML=Ao.map(n=>{let t=Me.up[n.id],a=za(n.id,t),r=Me.coins>=a;return`<button data-up="${n.id}" class="${r?"can":""}"${a===1/0?" disabled":""}>${mn[n.id]}<b>${n.name}</b><small>${e[n.id](t)}</small><span class="cost${a===1/0?" max":""}">${a===1/0?"Maxed":`<i class="coin"></i>${rn(a)}`}</span></button>`}).join("")}ve("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;Ne.unlock();let t=n.dataset.up,a=za(t,Me.up[t]);if(Me.coins<a){Ne.no(),Rn(`${rn(a-Me.coins)} more coins needed`,"Crush more cars to earn them");return}Me.coins-=a,Me.up[t]++,Ne.buy(),Yn();let r=ve("hint").innerHTML;k=Object.assign(k,{up:{...Me.up}});let o=new fi(it,{...Me.up});k.tons=o.tons+(Me.heavy?bi:0),k.vmax=o.vmax,t==="weight"&&(Je.spark(tt,24,12,ot(0,4,0)),Ct=.3),da(),or(),lr(),ve("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var Qa={};function Xu(e){if(Qa[e])return Qa[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new u.Scene,r=Ya(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new u.DirectionalLight(16777215,3.2),f=gt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new u.HemisphereLight(16777215,12110056,2)),a.environment=vt.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),gt.setViewport(0,0,220/f,190/f),gt.setScissor(0,0,220/f,190/f),gt.setScissorTest(!0),gt.render(a,o),t.drawImage(gt.domElement,0,gt.domElement.height-190,220,190,0,0,220,190),gt.setScissorTest(!1),gt.setViewport(0,0,innerWidth,innerHeight),Xi(r),Qa[e]=n}function is(){let e=di.every(n=>Me.own.includes(n.id));sr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${di.map(n=>{let t=Me.own.includes(n.id);return`<button data-roll="${n.id}" class="${Me.roll===n.id?"on":t?"own":Me.coins>=n.price?"can":""}"><span></span>${n.name}<b>${Me.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${rn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of ve("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(Xu(n.dataset.roll))}function qu(){let e=Math.max(1,Me.lv-199),n=Object.values(Me.stars).reduce((t,a)=>t+a,0);sr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Me.lv-e+1},(t,a)=>Me.lv-a).map(t=>{let a=Me.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===En?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function as(e){let n=ve("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function rs(e,n){Ne.unlock(),Ne.tap(),e==="double"?zu(n):e==="again"?Vo(Ja):e==="close"?(Mn==="rolls"&&ar(),Ja()):e==="next"&&Vo(()=>ir(En+1))}ve("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return rs(n.dataset.a,n);if(n.dataset.lv){Ne.tap(),as(()=>ir(+n.dataset.lv));return}let t=di.find(r=>r.id===n.dataset.roll);if(!t)return;if(Me.own.includes(t.id))Ne.tap();else{if(Me.coins<t.price){Ne.no(),n.querySelector("b").textContent=`${rn(t.price-Me.coins)} to go`;return}Me.coins-=t.price,Me.own.push(t.id),Ne.buy()}Me.roll=t.id,Yn(),ar(),da();let a=ve("in").scrollTop;is(),ve("sheet").style.animation="none",ve("in").scrollTop=a});ve("rolls").onclick=()=>{Ne.unlock(),Ne.tap(),Rn(""),is()};ve("levels").onclick=()=>{Ne.unlock(),Ne.tap(),Rn(""),qu()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Mn&&Mn!=="result"&&rs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;St==="ready"&&!Mn?(Ne.unlock(),Ko()):ve("sheet").querySelector(".main")?.click()}});var Qi=0;function cr(e,n){qn+=e;let t=je.aspect>1,a=k.R,r=k.phase==="fly",o=k.phase==="deck"||k.phase==="over",s=Mn==="rolls";Xe.set(k.d<=it.len?(it.cx(k.d+16)-it.cx(k.d))/16:0,k.d<=it.len?(it.yAt(Math.min(it.len,k.d+90))-it.yAt(k.d))/Math.min(90,Math.max(1,it.len-k.d))*.9:-.08,-1).normalize(),r&&(Xe.y=Vt(k.vy/k.v,-.35,.1)),vi.lerp(Xe.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize();let f=o&&k.left!=null?Vt((125-k.left)/95,0,1):0;Pn+=((k.tease?1:f*.2)-Pn)*(1-Math.exp(-3.2*e)),ta+=((k.tease?1.57:f?.2+f*(t?.7:.5):k.phase==="over"?.7:r?.42:o?.2:0)-ta)*(1-Math.exp(-(k.tease?3.6:f?2.4:1.6)*e));let p=ta+(St==="ready"?Math.sin(qn*.4)*.2+(s?.95:0):0),T=((t?8.5:11)+a*(t?3.8:4.6))*(1+Pn*(t?.15:.4)),y=((t?3.6:5)+a*(t?1.7:2.1))*(1-Pn*.72);$e.copy(vi).multiplyScalar(-T*(s?t?.95:1.15:1)).applyAxisAngle(Ai,p),$e.y+=y,$e.add(tt),$e.z-=Pn*(a+(k.miss??1)),n?tn.copy($e):(tn.x+=($e.x-tn.x)*(1-Math.exp(-9*e)),tn.y+=($e.y-tn.y)*(1-Math.exp(-14*e)),tn.z=$e.z);let C=it.y(tn.x,-tn.z);if(C!=null&&tn.y<C+1.6&&(tn.y=C+1.6),gi.copy(tt).addScaledVector(vi,s?0:t?16-f*7:18-f*12),Pn>.001&&gi.lerp(Xe.set(tt.x,tt.y+(t?1:-1.5),tt.z-a-(k.miss??1)),Pn),gi.y+=s?t?-a*1.1:-a*2.7:t?.4:0,St==="ready"&&!s&&(gi.y-=t?innerHeight<520?3:1.2:1),je.position.copy(tn),je.lookAt(gi),Ct>.01){Ct*=Math.exp(-6*e);let A=Math.min(1,Ct)*.4;je.position.x+=A*Math.sin(qn*47+1),je.position.y+=A*Math.sin(qn*58)}je.position.y-=ja(oa,0,24,.42,e),je.rotateZ(Vt(-k.steer*.035-(k.phase==="run"?k.n.x*.12:0),-.12,.12));let x=54+Vt(k.v-20,0,45)*.4+(k.boost&&k.v>45?9:0);$a+=(x-$a)*(n?1:1-Math.exp(-3*e));let L=Math.tan($a*Math.PI/360);je.fov=2*Math.atan(je.aspect<1?Math.min(L*1.3,L/je.aspect*.8):je.aspect>2.2?L*.86:L)*180/Math.PI;let g=0;St==="ready"&&!s&&!ve("home").hidden?(je.clearViewOffset(),je.updateMatrixWorld(),$e.copy(tt),$e.y-=a,$e.project(je),g=Vt(((1-$e.y)/2*innerHeight+14-ve("home").getBoundingClientRect().top)/innerHeight,0,.3)):(St==="ready"||St==="end")&&Mn&&(je.clearViewOffset(),je.updateMatrixWorld(),$e.copy(tt).project(je),g=Vt(((1-$e.y)/2*innerHeight-Math.max(innerHeight*.14,(ve("sheet").offsetTop+24)/2))/innerHeight,0,.55)),Qi+=(g-Qi)*(n?1:1-Math.exp(-5*e)),Qi>.001?je.setViewOffset(innerWidth,innerHeight,0,Qi*innerHeight,innerWidth,innerHeight):je.clearViewOffset(),je.updateProjectionMatrix(),zo.position.copy(je.position),$t.target.position.copy(tt).addScaledVector(vi,8),$t.position.copy($t.target.position).add(Xe.set(...rt.K.sunP).normalize().multiplyScalar(90)),ve("streak").style.opacity=St==="run"?Vt((k.v-42)/26,0,.7):0}var Yu=e=>(e=Vt(e,0,1),e*e*(3-2*e)),ei={p:ot(),axis:ot(),fwd:ot(),R:1,W:1};function fr(e){let n=k.R,t=k.W;hn.set(k.n.x,k.n.y,k.n.z),k.ground||hn.set(k.n.x*.3,1,0).normalize(),Oo.set(Vt(k.vx/Math.max(12,k.v),-.5,.5)*.7,0,-1).normalize(),Nt.crossVectors(Oo,hn).normalize(),Xe.copy(hn),$e.crossVectors(Nt,Xe).normalize(),Bo.makeBasis(Nt,Xe,$e),ti.setFromRotationMatrix(Bo),e?Kt.quaternion.slerp(ti,1-Math.exp(-16*e)):Kt.quaternion.copy(ti);let a=Vt(ja(sa,0,30,.4,e),-.05,.07);Kt.position.copy(tt).addScaledVector(hn,Vt(ea.x,-.1,1)-n*a),Kt.scale.set(t*(1+a*.6),n*(1-a),n*(1+a*.5)),Kt.userData.spin.rotation.x=-k.spin+(e&&k.phase!=="over"?k.v/n*(Jn-ni):0),ei.p.copy(tt).addScaledVector(hn,Math.max(0,ea.x)),ei.axis.copy(Nt),ei.fwd.copy($e).negate(),ei.R=n,ei.W=t;let r=k.d>it.len-230;for(let s of Tn){let f=s.userData.c;if(f.state===0){let p=f.d-k.d;s.visible=f.ramp?p<300&&p>-34:r&&p>-30,s.castShadow=p<60,f.far&&s.visible&&(f.far=!1,an.setMatrixAt(f.i,Uu),an.instanceMatrix.needsUpdate=!0),f.move&&s.visible&&qo(s,f),p>0&&p<f.ed+n+1.4&&e&&!s.userData.cap&&Hu(f)&&(mi(s,la(f)),In.add(s))}else f.state===1&&s.visible&&s.position.z>je.position.z+12&&(s.visible=!1,In.delete(s),_i(s));f.sign&&(f.sign.visible=f.state===0&&s.visible&&f.d>k.d&&f.d-k.d<170,f.sign.position.x=f.x)}k.loot.forEach((s,f)=>{nn.position.set(s.x,s.y,-s.d),nn.rotation.set(0,qn*3+f*.35,0),nn.scale.setScalar(s.got?0:1),nn.updateMatrix(),rt.coins.setMatrixAt(f,nn.matrix)}),k.loot.length||(rt.coins.visible=!1),rt.coins.instanceMatrix.needsUpdate=!0;for(let s of rt.signs)s.material.color.set(k.tons>=s.userData.need?8257370:16729139);for(let s of k.walls)s.state||(s.sign.visible=s.d-k.d<170&&s.d>k.d);let o=0;if(e)for(let s of In){let f=s.userData,p=f.c;if(p.state>1){In.delete(s);continue}if(!f.out){let T=Do(s,ei,e);p.state===1&&(Gu(p,T),o=Math.max(o,(.14+p.K.h*.13+ca(p)*.5)*(p.ramp?1:.6)*Yu(1-(Math.abs(T)-p.ed*.6)/(p.ed*.4+2))))}if((f.slam>0?Io(s,e)&&f.out:f.out)&&(In.delete(s),p.state===1&&(s.castShadow=!1,Math.random()<.1&&!ca(p)&&s.visible))){let T=Math.random()<.5?1:-1;Dn.push({m:s,c:p,v:ot(T*(6+Math.random()*4),8+Math.random()*4,-k.v*.6),w:ot(6+Math.random()*5,_t(3),_t(5)),hits:1,burn:0})}}ja(ea,o,55,.6,e);for(let s=Dn.length-1;s>=0;s--){let f=Dn[s],p=f.m;if(!p.userData.cap){Dn.splice(s,1);continue}f.v.y-=25*e,p.position.addScaledVector(f.v,e);let T=f.w.length()*e;T>1e-5&&p.quaternion.premultiply(ti.setFromAxisAngle(Xe.copy(f.w).normalize(),T));let y=it.y(p.position.x,-p.position.z);if(f.v.z<0&&-p.position.z>it.boss-1.5&&-p.position.z<it.boss+7&&Math.abs(p.position.x-it.endX)<8&&p.position.y<it.deckY+16&&(p.position.z=1.5-it.boss,f.v.z*=-.35,f.v.x+=_t(5),k.clang||(k.clang=!0,Ne.clang()),Je.spark(p.position,10,12,ot(0,3,6))),y!=null&&p.position.y<y+.5&&p.position.y>y-7&&f.v.y<0){p.position.y=y+.5,f.hits++;let C=-f.v.y;if(f.v.y*=-.34,f.v.x*=.7,f.v.z*=.72,f.w.multiplyScalar(.62),C>5&&(qa(p,.5),Je.spark(p.position,7,9,Xe.copy(f.v).multiplyScalar(.5)),f.blow&&f.hits===1&&(f.burn=1.8,Ne.bang(.55),Je.fire($e.copy(p.position),Xe.copy(f.v).multiplyScalar(.5).clone(),.9),f.v.y+=9)),C<2.5){Dn.splice(s,1);continue}}f.burn>0&&e&&(f.burn-=e,Math.random()<.8&&Je.puff(Xe.copy(p.position).add($e.set(_t(1),.6,_t(1))),$e.set(_t(1),4,0).addScaledVector(f.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&Je.puff(Xe,$e.set(_t(1),5,0).addScaledVector(f.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(p.position.z>je.position.z+14||p.position.y<it.deckY-90||p.position.distanceToSquared(je.position)<40)&&(p.visible=!1,Dn.splice(s,1),_i(p))}if(e&&k.ground&&k.phase==="run"&&k.v>10&&(Math.random()<.35&&Je.puff(Xe.copy(tt).addScaledVector(Nt,(Math.random()<.5?-1:1)*t).addScaledVector(hn,-n+.3),$e.set(_t(2),1.6,-k.v*.25),.5,.6,1.8,rt.K.snow?16777215:12167310,{a:.28}),Math.abs(k.steer)>.6&&Math.random()<.5&&Je.spark(Xe.copy(tt).addScaledVector(Nt,-Math.sign(k.steer)*t).addScaledVector(hn,-n+.1),2,7,$e.set(0,2,-k.v*.4))),e&&k.boost&&k.fury>.4&&k.v>30&&k.phase!=="over")for(let s of[-1,1])Je.puff(Xe.copy(tt).addScaledVector(Nt,s*t*1.05).addScaledVector($e,n*.5),Ri.set(s*2+_t(1.5),_t(1.5)+1,-k.v*.55),.32,n*.55*k.fury,n*.5*k.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&Je.spark(Xe,1,8,Ri);e&&Me.roll==="lava"&&Math.random()<.8&&Je.puff(Xe.copy(tt).addScaledVector(Nt,_t(t)).addScaledVector(hn,_t(n)),$e.set(_t(1),2,-k.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),Je.update(e,it,je.position),gt.render(vt,je)}function Ku(e){let n=Cu.read();if(St==="ready"&&(k.R+=($u()-k.R)*Math.min(1,e*10),k.W=k.R*1.02,k.y=it.y(k.x,k.d)+k.R/k.n.y,Ti.set(k.x,k.y,-k.d)),St==="run"||St==="end")for(ni+=e;ni>=Jn;){ni-=Jn,Ti.set(k.x,k.y,-k.d),k.step(ko?ko(k):n);for(let t of k.events)Vu(t);k.events.length=0}if(k.phase==="over"&&St==="run"&&(Xo+=e)>(k.near?1:1.3)&&ku(),na+=(k.tons-na)*Math.min(1,e*9),Un(ve("tn"),Math.round(na)),St==="run"){if(Un(ve("purse"),rn(Me.coins+k.coins)),Un(ve("cb"),k.combo>2?k.combo+" streak!":`${k.crushed} of ${k.total}`),k.crushed!==ia){ia=k.crushed;let t=ve("tb").firstChild,a=ia/k.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else Un(ve("cb"),St==="ready"?Hi[it.L.world]:"");Ne.roll(Math.abs(k.v),k.ground,k.R,1,St==="run"&&k.phase!=="over",k.left!=null)}var $u=()=>Math.min(4.6,1.5*(k.tons/12)**.34),ko=null,fa=0,ji=0,xi=Math.min(2,devicePixelRatio||1);function Zu(e){Ku(e),tt.set(k.x,k.y,-k.d),St!=="ready"&&tt.lerpVectors(Ti,Xe.copy(tt),ni/Jn),cr(e),fr(e)}function dr(e){if(Mi)return;requestAnimationFrame(dr);let n=(e-fa)/1e3;fa=e;let t=Vt(n,0,.05);t<=0||(n>1/42&&n<.3?++ji>50&&xi>1&&(xi=Math.max(1,xi-.25),ji=0,gt.setPixelRatio(xi)):ji>0&&(ji-=.5),Zu(t))}function ur(){let e=innerWidth||1,n=innerHeight||1;gt.setPixelRatio(xi),gt.setSize(e,n,!1),je.aspect=e/n,je.updateProjectionMatrix(),k&&(cr(0,!0),fr(0))}function os(e){e!==Mi&&(Mi=e,Ne.setPaused(e),xo(e),e?Yn():(fa=performance.now(),requestAnimationFrame(dr)))}async function Qu(){let e=ve("tons"),n=e.className,t=ve("cheer"),a=ve("hint").innerHTML,r=performance.now(),o=()=>new Promise(y=>{let C=setTimeout(y,80);requestAnimationFrame(()=>{clearTimeout(C),y()})});e.className="",ve("streak").style.opacity=.5,Ha(ve("coins")),t.textContent="Boom!",t.className="go",await o(),await o();let s=ve("sheet"),f=["roll","levels"].map(y=>`<span>${mn[y]}9</span>`).join("");s.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${si(60,100)}<p class="count">60%</p><p class="chips">${f}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let y of s.querySelectorAll("i,s,.main"))y.style.animationDelay="0s";s.hidden=!1,Oa(18);for(let y of ve("party").children)y.style.animationDelay="-.6s";let p=e.querySelector("i"),T=e.querySelectorAll("s");p.style.display="",p.style.width="2%",await o(),await o(),p.style.width="35%",T[0].classList.add("on"),Un(ve("cb"),"8 streak!"),t.className="bad go";for(let y=0;y<12||performance.now()-r<350;y++)if(await o(),y===5){p.style.width="90%";for(let C of T)C.classList.add("on");t.className="mult go"}s.hidden=!0,s.textContent="",ve("party").textContent="",t.className="",t.textContent="",ve("coins").classList.remove("bump"),ve("streak").style.opacity=0,ve("tb").innerHTML=si(0,k.total),Un(ve("cb"),Hi[it.L.world]),e.className=n,ve("hint").innerHTML=a}Ot.onPause(()=>os(!0));Ot.onResume(()=>os(!1));Ne.setEnabled(Ot.audioOn());Ot.onAudio(e=>Ne.setEnabled(e));addEventListener("resize",ur);ur();gt.setClearColor(11130588);gt.clear();Ot.firstFrame();Promise.all([Ot.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{Me={...Me,...e,up:{...Me.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Me.t?Math.min(8,(Date.now()-Me.t)/36e5):0,t=Math.floor(n*(20+Me.lv*12+Me.up.money*14));bo(),Ne.prepare(),Je=No(vt),ar(),ir(Me.lv),ur(),n>.25&&t>0&&(Me.coins+=t,Yn(),da(),or(),lr(),Rn(`Your scrapyard earned ${rn(t)} coins`,"It keeps working while you are away")),await Qu(),fa=performance.now(),Mi||requestAnimationFrame(dr),ve("loading").remove(),Ot.ready()});ve("rolls").innerHTML=`${mn.roll}Rolls<i class="new" hidden></i>`;ve("levels").innerHTML=`${mn.levels}Levels`;ve("swipe").innerHTML=mn.hand;})();
