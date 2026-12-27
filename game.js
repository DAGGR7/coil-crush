(()=>{var Os=Object.create;var Vr=Object.defineProperty;var Hs=Object.getOwnPropertyDescriptor;var Bs=Object.getOwnPropertyNames;var Gs=Object.getPrototypeOf,ks=Object.prototype.hasOwnProperty;var Vs=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var zs=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Bs(n))!ks.call(e,r)&&r!==t&&Vr(e,r,{get:()=>n[r],enumerable:!(i=Hs(n,r))||i.enumerable});return e};var zr=(e,n,t)=>(t=e!=null?Os(Gs(e)):{},zs(n||!e||!e.__esModule?Vr(t,"default",{value:e,enumerable:!0}):t,e));var ba=Vs((yp,Wr)=>{Wr.exports=__three});var a=zr(ba(),1),f=zr(ba(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function po(){let e=null,n=!1,t=null,i=null;function r(s,o){i=e.requestAnimationFrame(r),t(s,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Ws(e){let n=new WeakMap;function t(d,T){let b=d.array,P=d.usage,M=b.byteLength,L=e.createBuffer();e.bindBuffer(T,L),e.bufferData(T,b,P),d.onUploadCallback();let h;if(b instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&b instanceof Float16Array)h=e.HALF_FLOAT;else if(b instanceof Uint16Array)h=e.UNSIGNED_SHORT;else if(b instanceof Int16Array)h=e.SHORT;else if(b instanceof Uint32Array)h=e.UNSIGNED_INT;else if(b instanceof Int32Array)h=e.INT;else if(b instanceof Int8Array)h=e.BYTE;else if(b instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(b instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+b);return{buffer:L,type:h,bytesPerElement:b.BYTES_PER_ELEMENT,version:d.version,size:M}}function i(d,T,b){let P=T.array,M=T.updateRanges;if(e.bindBuffer(b,d),M.length===0)e.bufferSubData(b,0,P);else{M.sort(r);let L=0;for(let h=1;h<M.length;h++){let C=M[L],u=M[h];u.start<=C.start+C.count+1?C.count=Math.max(C.count,u.start+u.count-C.start):(++L,M[L]=u)}M.length=L+1;for(let h=0,C=M.length;h<C;h++){let u=M[h];e.bufferSubData(b,u.start*P.BYTES_PER_ELEMENT,P,u.start,u.count)}T.clearUpdateRanges()}T.onUploadCallback()}function r(d,T){return d.start-T.start}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function o(d){d.isInterleavedBufferAttribute&&(d=d.data);let T=n.get(d);T&&(e.deleteBuffer(T.buffer),n.delete(d))}function l(d,T){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let P=n.get(d);(!P||P.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let b=n.get(d);if(b===void 0)n.set(d,t(d,T));else if(b.version<d.version){if(b.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(b.buffer,d,T),b.version=d.version}}return{get:s,remove:o,update:l}}var Xs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qs=`#ifdef USE_ALPHAHASH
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
#endif`,Ys=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ks=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$s=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,js=`#ifdef USE_AOMAP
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
#endif`,Qs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Js=`#ifdef USE_BATCHING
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
#endif`,el=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,il=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,al=`#ifdef USE_IRIDESCENCE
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
#endif`,rl=`#ifdef USE_BUMPMAP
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
#endif`,ol=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ll=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ul=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hl=`#define PI 3.141592653589793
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
} // validated`,ml=`vec3 transformedNormal = objectNormal;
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
#endif`,gl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_l=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ml="gl_FragColor = linearToOutputTexel( gl_FragColor );",El=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sl=`#ifdef USE_ENVMAP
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
#endif`,Tl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rl=`#ifdef USE_ENVMAP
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
#endif`,bl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Al=`#ifdef USE_ENVMAP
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
#endif`,wl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ll=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pl=`#ifdef USE_GRADIENTMAP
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
}`,Dl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Il=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ul=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fl=`#ifdef USE_ANISOTROPY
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
#endif`,Ol=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kl=`PhysicalMaterial material;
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
#endif`,Vl=`uniform sampler2D dfgLUT;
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
}`,zl=`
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
#endif`,Wl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ql=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$l=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ql=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ec=`#if defined( USE_POINTS_UV )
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
#endif`,tc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ic=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ac=`#if defined( USE_MORPHCOLORS )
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
#endif`,rc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oc=`#ifdef USE_MORPHTARGETS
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
#endif`,sc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pc=`#ifdef USE_NORMALMAP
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
#endif`,hc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_c=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ec=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ac=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cc=`float getShadowMask() {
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
}`,Lc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pc=`#ifdef USE_SKINNING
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
#endif`,Dc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ic=`#ifdef USE_SKINNING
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
#endif`,Uc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hc=`#ifdef USE_TRANSMISSION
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
#endif`,Bc=`#ifdef USE_TRANSMISSION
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xc=`uniform sampler2D t2D;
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
}`,qc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yc=`uniform float backgroundBlurriness;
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
}`,Kc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$c=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zc=`#include <common>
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
}`,jc=`#if DEPTH_PACKING == 3200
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
}`,Qc=`#define DISTANCE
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
}`,Jc=`#define DISTANCE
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`uniform float scale;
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
}`,af=`uniform vec3 diffuse;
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
}`,rf=`#include <common>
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
}`,of=`uniform vec3 diffuse;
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
}`,sf=`#define LAMBERT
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
}`,lf=`#define LAMBERT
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
}`,cf=`#define MATCAP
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
}`,ff=`#define MATCAP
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
}`,df=`#define NORMAL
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
}`,uf=`#define NORMAL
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
}`,pf=`#define PHONG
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
}`,hf=`#define PHONG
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
}`,mf=`#define STANDARD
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
}`,gf=`#define STANDARD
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
}`,_f=`#define TOON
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
}`,vf=`#define TOON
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
}`,xf=`uniform float size;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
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
}`,Sf=`uniform vec3 color;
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
}`,Tf=`uniform float rotation;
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Xs,alphahash_pars_fragment:qs,alphamap_fragment:Ys,alphamap_pars_fragment:Ks,alphatest_fragment:$s,alphatest_pars_fragment:Zs,aomap_fragment:js,aomap_pars_fragment:Qs,batching_pars_vertex:Js,batching_vertex:el,begin_vertex:tl,beginnormal_vertex:nl,bsdfs:il,iridescence_fragment:al,bumpmap_pars_fragment:rl,clipping_planes_fragment:ol,clipping_planes_pars_fragment:sl,clipping_planes_pars_vertex:ll,clipping_planes_vertex:cl,color_fragment:fl,color_pars_fragment:dl,color_pars_vertex:ul,color_vertex:pl,common:hl,defaultnormal_vertex:ml,displacementmap_pars_vertex:gl,displacementmap_vertex:_l,emissivemap_fragment:vl,emissivemap_pars_fragment:xl,colorspace_fragment:Ml,colorspace_pars_fragment:El,envmap_fragment:Sl,envmap_common_pars_fragment:Tl,envmap_pars_fragment:Rl,envmap_pars_vertex:bl,envmap_physical_pars_fragment:Fl,envmap_vertex:Al,fog_vertex:wl,fog_pars_vertex:yl,fog_fragment:Cl,fog_pars_fragment:Ll,gradientmap_pars_fragment:Pl,lightmap_pars_fragment:Dl,lights_lambert_fragment:Il,lights_lambert_pars_fragment:Ul,lights_pars_begin:Nl,lights_toon_fragment:Ol,lights_toon_pars_fragment:Hl,lights_phong_fragment:Bl,lights_phong_pars_fragment:Gl,lights_physical_fragment:kl,lights_physical_pars_fragment:Vl,lights_fragment_begin:zl,lights_fragment_maps:Wl,lights_fragment_end:Xl,lightprobes_pars_fragment:ql,logdepthbuf_fragment:Yl,logdepthbuf_pars_fragment:Kl,logdepthbuf_pars_vertex:$l,logdepthbuf_vertex:Zl,map_fragment:jl,map_pars_fragment:Ql,map_particle_fragment:Jl,map_particle_pars_fragment:ec,metalnessmap_fragment:tc,metalnessmap_pars_fragment:nc,morphinstance_vertex:ic,morphcolor_vertex:ac,morphnormal_vertex:rc,morphtarget_pars_vertex:oc,morphtarget_vertex:sc,normal_fragment_begin:lc,normal_fragment_maps:cc,normal_pars_fragment:fc,normal_pars_vertex:dc,normal_vertex:uc,normalmap_pars_fragment:pc,clearcoat_normal_fragment_begin:hc,clearcoat_normal_fragment_maps:mc,clearcoat_pars_fragment:gc,iridescence_pars_fragment:_c,opaque_fragment:vc,packing:xc,premultiplied_alpha_fragment:Mc,project_vertex:Ec,dithering_fragment:Sc,dithering_pars_fragment:Tc,roughnessmap_fragment:Rc,roughnessmap_pars_fragment:bc,shadowmap_pars_fragment:Ac,shadowmap_pars_vertex:wc,shadowmap_vertex:yc,shadowmask_pars_fragment:Cc,skinbase_vertex:Lc,skinning_pars_vertex:Pc,skinning_vertex:Dc,skinnormal_vertex:Ic,specularmap_fragment:Uc,specularmap_pars_fragment:Nc,tonemapping_fragment:Fc,tonemapping_pars_fragment:Oc,transmission_fragment:Hc,transmission_pars_fragment:Bc,uv_pars_fragment:Gc,uv_pars_vertex:kc,uv_vertex:Vc,worldpos_vertex:zc,background_vert:Wc,background_frag:Xc,backgroundCube_vert:qc,backgroundCube_frag:Yc,cube_vert:Kc,cube_frag:$c,depth_vert:Zc,depth_frag:jc,distance_vert:Qc,distance_frag:Jc,equirect_vert:ef,equirect_frag:tf,linedashed_vert:nf,linedashed_frag:af,meshbasic_vert:rf,meshbasic_frag:of,meshlambert_vert:sf,meshlambert_frag:lf,meshmatcap_vert:cf,meshmatcap_frag:ff,meshnormal_vert:df,meshnormal_frag:uf,meshphong_vert:pf,meshphong_frag:hf,meshphysical_vert:mf,meshphysical_frag:gf,meshtoon_vert:_f,meshtoon_frag:vf,points_vert:xf,points_frag:Mf,shadow_vert:Ef,shadow_frag:Sf,sprite_vert:Tf,sprite_frag:Rf},xi=class extends a.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new a.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new a.BoxGeometry(5,5,5),s=new a.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,a.cloneUniforms)(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:a.BackSide,blending:a.NoBlending});s.uniforms.tEquirect.value=t;let o=new a.Mesh(r,s),l=t.minFilter;return t.minFilter===a.LinearMipmapLinearFilter&&(t.minFilter=a.LinearFilter),new a.CubeCamera(1,10,this).update(n,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){let s=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(s)}},Vi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new a.CubeCamera(1,10,null),this._boxMesh=new a.Mesh(new a.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=qr(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xr(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=n,s.activeMipmapLevel=t;let o=n.width>>t;n.viewport.set(0,0,o,o),s.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zi(e,n,t){return new xi(e,{minFilter:a.LinearMipmapLinearFilter,generateMipmaps:n,type:a.HalfFloatType,colorSpace:a.LinearSRGBColorSpace,depthBuffer:t})}function ai(e,n,t){return new a.ShaderMaterial({name:e,uniforms:n,vertexShader:Xe.cube_vert,fragmentShader:t,side:a.BackSide,blending:a.NoBlending,depthTest:!1,depthWrite:!1})}function Xr(e){return ai(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qr(e){return ai(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bf=256,Yr=256,Af=512,ya=class{constructor(n){this._cubeMapGenerator=new Vi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max((0,a.floorPowerOfTwo)(6/s),16),bf),l=Math.min(2*o,Yr),d=2/l,T=2/o,b=Math.max(Math.sqrt(Math.max(s*s-T*T/3-d*d/6,0)),.25*T);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=zi(o,!1,!1),i.texture.minFilter=a.LinearFilter);let P=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=wf());let M=this._blurMaterial.uniforms;return M.envMap.value=P.texture,M.falloff.value=-.5/(b*b),M.level.value=Math.log2(P.width/l),M.sourceSize.value=l,M.radius.value=o>16?Math.ceil(4*b/d):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max((0,a.floorPowerOfTwo)(r),Yr),Af);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zi(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function wf(){return ai("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new a.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new a.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new a.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new a.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new a.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new a.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new a.Matrix3},normalScale:{value:new a.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new a.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new a.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new a.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new a.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new a.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0},uvTransform:{value:new a.Matrix3}},sprite:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},center:{value:new a.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new a.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0}}},Rn={basic:{uniforms:(0,a.mergeUniforms)([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:(0,a.mergeUniforms)([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:(0,a.mergeUniforms)([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)},specular:{value:new a.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:(0,a.mergeUniforms)([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:(0,a.mergeUniforms)([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:(0,a.mergeUniforms)([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:(0,a.mergeUniforms)([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:(0,a.mergeUniforms)([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:(0,a.mergeUniforms)([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:(0,a.mergeUniforms)([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:(0,a.mergeUniforms)([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new a.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new a.Matrix3}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:(0,a.mergeUniforms)([Me.common,Me.displacementmap,{referencePosition:{value:new a.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:(0,a.mergeUniforms)([Me.lights,Me.fog,{color:{value:new a.Color(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:(0,a.mergeUniforms)([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new a.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new a.Matrix3},clearcoatNormalScale:{value:new a.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new a.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new a.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new a.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new a.Matrix3},sheen:{value:0},sheenColor:{value:new a.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new a.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new a.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new a.Matrix3},transmissionSamplerSize:{value:new a.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new a.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new a.Color(0)},specularColor:{value:new a.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new a.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new a.Matrix3},anisotropyVector:{value:new a.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new a.Matrix3}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Gi={r:0,b:0,g:0},yf=new a.Matrix4,ho=new a.Matrix3;ho.set(-1,0,0,0,1,0,0,0,1);function Cf(e,n,t,i,r,s){let o=new a.Color(0),l=r===!0?0:1,d,T,b=null,P=0,M=null,L=new WeakMap,h=null;function C(A){let R=A.isScene===!0?A.background:null;if(R&&R.isTexture){let c=R.mapping;(c===a.CubeReflectionMapping||c===a.CubeRefractionMapping||c===a.EquirectangularReflectionMapping||c===a.EquirectangularRefractionMapping)&&A.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=u(A):R=n.get(R)}return R}function u(A){let R=A.background,c=L.get(A);c===void 0&&(c={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){c.texture.removeEventListener("dispose",c.onTextureDispose),c.texture=null,c.renderTarget.dispose(),c.renderTarget=null}},L.set(A,c));let v=A.backgroundBlurriness;if(c.texture!==R||c.version!==R.pmremVersion||c.blurriness!==v){let E=R.image;if(!(E&&(R.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;h===null&&(h=new ya(e)),c.renderTarget=h.fromTexture(R,v,c.renderTarget),c.texture!==R&&(c.texture!==null&&c.texture.removeEventListener("dispose",c.onTextureDispose),R.addEventListener("dispose",c.onTextureDispose),c.texture=R),c.version=R.pmremVersion,c.blurriness=v}return c.renderTarget.texture}function p(A){let R=!1,c=C(A);c===null?w(o,l):c&&c.isColor&&(w(c,1),R=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(A,R){let c=C(R);c&&c.isCubeTexture?(T===void 0&&(T=new a.Mesh(new a.BoxGeometry(1,1,1),new a.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,a.cloneUniforms)(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:a.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),T.geometry.deleteAttribute("uv"),T.onBeforeRender=function(v,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(T.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(T)),T.material.uniforms.envMap.value=c,T.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,T.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,T.material.uniforms.backgroundRotation.value.setFromMatrix4(yf.makeRotationFromEuler(R.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&T.material.uniforms.backgroundRotation.value.premultiply(ho),T.material.toneMapped=a.ColorManagement.getTransfer(c.colorSpace)!==a.SRGBTransfer,(b!==c||P!==c.version||M!==e.toneMapping)&&(T.material.needsUpdate=!0,b=c,P=c.version,M=e.toneMapping),T.layers.enableAll(),A.unshift(T,T.geometry,T.material,0,0,null)):c&&c.isTexture&&(d===void 0&&(d=new a.Mesh(new a.PlaneGeometry(2,2),new a.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,a.cloneUniforms)(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:a.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=c,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=a.ColorManagement.getTransfer(c.colorSpace)!==a.SRGBTransfer,c.matrixAutoUpdate===!0&&c.updateMatrix(),d.material.uniforms.uvTransform.value.copy(c.matrix),(b!==c||P!==c.version||M!==e.toneMapping)&&(d.material.needsUpdate=!0,b=c,P=c.version,M=e.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function w(A,R){A.getRGB(Gi,(0,a.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Gi.r,Gi.g,Gi.b,R,s)}function x(){T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),L=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return o},setClearColor:function(A,R=1){o.set(A),l=R,w(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,w(o,l)},render:p,addToRenderList:m,dispose:x}}function Lf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=M(null),s=r,o=!1;function l(I,F,N,W,z){let X=!1,H=P(I,W,N,F);s!==H&&(s=H,T(s.object)),X=L(I,W,N,z),X&&h(I,W,N,z),z!==null&&n.update(z,e.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(I,F,N,W),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(z).buffer))}function d(){return e.createVertexArray()}function T(I){return e.bindVertexArray(I)}function b(I){return e.deleteVertexArray(I)}function P(I,F,N,W){let z=W.wireframe===!0,X=i[F.id];X===void 0&&(X={},i[F.id]=X);let H=I.isInstancedMesh===!0?I.id:0,j=X[H];j===void 0&&(j={},X[H]=j);let Z=j[N.id];Z===void 0&&(Z={},j[N.id]=Z);let D=Z[z];return D===void 0&&(D=M(d()),Z[z]=D),D}function M(I){let F=[],N=[],W=[];for(let z=0;z<t;z++)F[z]=0,N[z]=0,W[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:W,object:I,attributes:{},index:null}}function L(I,F,N,W){let z=s.attributes,X=F.attributes,H=0,j=N.getAttributes();for(let Z in j)if(j[Z].location>=0){let B=z[Z],K=X[Z];if(K===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),B===void 0||B.attribute!==K||K&&B.data!==K.data)return!0;H++}return s.attributesNum!==H||s.index!==W}function h(I,F,N,W){let z={},X=F.attributes,H=0,j=N.getAttributes();for(let Z in j)if(j[Z].location>=0){let B=X[Z];B===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(B=I.instanceColor));let K={};K.attribute=B,B&&B.data&&(K.data=B.data),z[Z]=K,H++}s.attributes=z,s.attributesNum=H,s.index=W}function C(){let I=s.newAttributes;for(let F=0,N=I.length;F<N;F++)I[F]=0}function u(I){p(I,0)}function p(I,F){let N=s.newAttributes,W=s.enabledAttributes,z=s.attributeDivisors;N[I]=1,W[I]===0&&(e.enableVertexAttribArray(I),W[I]=1),z[I]!==F&&(e.vertexAttribDivisor(I,F),z[I]=F)}function m(){let I=s.newAttributes,F=s.enabledAttributes;for(let N=0,W=F.length;N<W;N++)F[N]!==I[N]&&(e.disableVertexAttribArray(N),F[N]=0)}function w(I,F,N,W,z,X,H){H===!0?e.vertexAttribIPointer(I,F,N,z,X):e.vertexAttribPointer(I,F,N,W,z,X)}function x(I,F,N,W){C();let z=W.attributes,X=N.getAttributes(),H=F.defaultAttributeValues;for(let j in X){let Z=X[j];if(Z.location>=0){let D=z[j];if(D===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(D=I.instanceColor)),D!==void 0){let B=D.normalized,K=D.itemSize,he=n.get(D);if(he===void 0)continue;let G=he.buffer,ie=he.type,ge=he.bytesPerElement,Pe=ie===e.INT||ie===e.UNSIGNED_INT||D.gpuType===a.IntType;if(D.isInterleavedBufferAttribute){let _e=D.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,At=D.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let He=0;He<Z.locationSize;He++)p(Z.location+He,_e.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let He=0;He<Z.locationSize;He++)u(Z.location+He);e.bindBuffer(e.ARRAY_BUFFER,G);for(let He=0;He<Z.locationSize;He++)w(Z.location+He,K/Z.locationSize,ie,B,Oe*ge,(At+K/Z.locationSize*He)*ge,Pe)}else{if(D.isInstancedBufferAttribute){for(let _e=0;_e<Z.locationSize;_e++)p(Z.location+_e,D.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let _e=0;_e<Z.locationSize;_e++)u(Z.location+_e);e.bindBuffer(e.ARRAY_BUFFER,G);for(let _e=0;_e<Z.locationSize;_e++)w(Z.location+_e,K/Z.locationSize,ie,B,K*ge,K/Z.locationSize*_e*ge,Pe)}}else if(H!==void 0){let B=H[j];if(B!==void 0)switch(B.length){case 2:e.vertexAttrib2fv(Z.location,B);break;case 3:e.vertexAttrib3fv(Z.location,B);break;case 4:e.vertexAttrib4fv(Z.location,B);break;default:e.vertexAttrib1fv(Z.location,B)}}}}m()}function A(){E();for(let I in i){let F=i[I];for(let N in F){let W=F[N];for(let z in W){let X=W[z];for(let H in X)b(X[H].object),delete X[H];delete W[z]}}delete i[I]}}function R(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let N in F){let W=F[N];for(let z in W){let X=W[z];for(let H in X)b(X[H].object),delete X[H];delete W[z]}}delete i[I.id]}function c(I){for(let F in i){let N=i[F];for(let W in N){let z=N[W];if(z[I.id]===void 0)continue;let X=z[I.id];for(let H in X)b(X[H].object),delete X[H];delete z[I.id]}}}function v(I){for(let F in i){let N=i[F],W=I.isInstancedMesh===!0?I.id:0,z=N[W];if(z!==void 0){for(let X in z){let H=z[X];for(let j in H)b(H[j].object),delete H[j];delete z[X]}delete N[W],Object.keys(N).length===0&&delete i[F]}}}function E(){S(),o=!0,s!==r&&(s=r,T(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:E,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:v,releaseStatesOfProgram:c,initAttributes:C,enableAttribute:u,disableUnusedAttributes:m}}function Pf(e,n,t){let i;function r(d){i=d}function s(d,T){e.drawArrays(i,d,T),t.update(T,i,1)}function o(d,T,b){b!==0&&(e.drawArraysInstanced(i,d,T,b),t.update(T,i,b))}function l(d,T,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,T,0,b);let M=0;for(let L=0;L<b;L++)M+=T[L];t.update(M,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function Df(e,n,t,i){let r;function s(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let c=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(c){return!(c!==a.RGBAFormat&&i.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(c){let v=c===a.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(c!==a.UnsignedByteType&&c!==a.FloatType&&!v&&i.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function d(c){if(c==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let T=t.precision!==void 0?t.precision:"highp",b=d(T);b!==T&&((0,a.warn)("WebGLRenderer:",T,"not supported, using",b,"instead."),T=b);let P=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=t.logarithmicDepthBuffer===!0&&P===!1;t.reversedDepthBuffer===!0&&P===!1&&(0,a.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&P===!0&&(0,a.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let L=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:d,textureFormatReadable:o,textureTypeReadable:l,precision:T,logarithmicDepthBuffer:M,reversedDepthBuffer:P,maxTextures:L,maxVertexTextures:h,maxTextureSize:C,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:m,maxVaryings:w,maxFragmentUniforms:x,maxSamples:A,samples:R}}function If(e){let n=this,t=null,i=0,r=!1,s=!1,o=new a.Plane,l=new a.Matrix3,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(P,M){let L=P.length!==0||M||i!==0||r;return r=M,i=P.length,L},this.beginShadows=function(){s=!0,b(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(P,M){t=b(P,M,0)},this.setState=function(P,M,L){let h=P.clippingPlanes,C=P.clipIntersection,u=P.clipShadows,p=e.get(P);if(!r||h===null||h.length===0||s&&!u)s?b(null):T();else{let m=s?0:i,w=m*4,x=p.clippingState||null;d.value=x,x=b(h,M,w,L);for(let A=0;A!==w;++A)x[A]=t[A];p.clippingState=x,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=m}};function T(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function b(P,M,L,h){let C=P!==null?P.length:0,u=null;if(C!==0){if(u=d.value,h!==!0||u===null){let p=L+C*4,m=M.matrixWorldInverse;l.getNormalMatrix(m),(u===null||u.length<p)&&(u=new Float32Array(p));for(let w=0,x=L;w!==C;++w,x+=4)o.copy(P[w]).applyMatrix4(m,l),o.normal.toArray(u,x),u[x+3]=o.constant}d.value=u,d.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,u}}var Kr=256,Uf=3,Nf=20,mo=256,go=16,Ff=3,Of=new a.Vector3,Hf=new a.Color,ii=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,s={}){let{size:o=256,position:l=Of}=s,d=this._renderer;this._setSize(o);let T=this._allocateTarget(),b=this._getSourceTarget(!0);t>0&&(b.texture.mipmapsAutoUpdate=!1);let P=d.autoClear,M=d.autoClearColor,L=d.autoClearDepth,h=d.autoClearStencil,C=n.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,C===null&&(n.background=d.getClearColor(Hf));let u=new a.CubeCamera(i,r,b);return u.position.copy(l),u.update(d,n),d.autoClear=P,d.autoClearColor=M,d.autoClearDepth=L,d.autoClearStencil=h,n.background=C,t>0&&(b.texture.mipmapsAutoUpdate=!0,this._blur(T,t)),this._applyPMREM(T),T}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Kr,(0,a.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?this._setSize(n.image.length===0?Kr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let n=this._cubeSize,t=zi(n,!1,!1),i=Math.log2(n)-Uf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zi(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Bf(),this._integrationMaterial=Gf());let t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/go);for(let o=0;o<=i;o++){let l=e.lodToRoughness(o,i);if(o>i-Ff)s.roughness.value=l,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{let d=l>0?Math.log2(t)+.5*Math.log2(6/(mo*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=d,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=kf());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}};function Bf(){return ai("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mo}u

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
	`)}function Gf(){return ai("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:go}},`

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
	`)}function kf(){return ai("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nf}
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
	`)}function Vf(e){let n=new WeakMap,t=new WeakMap,i=null;function r(M,L=!1){return M==null?null:L?o(M):s(M)}function s(M){if(M&&M.isTexture){let L=M.mapping;if(L===a.EquirectangularReflectionMapping||L===a.EquirectangularRefractionMapping)if(n.has(M)){let h=n.get(M).texture;return l(h,M.mapping)}else{let h=M.image;if(h&&h.height>0){let C=new xi(h.height);return C.fromEquirectangularTexture(e,M),n.set(M,C),M.addEventListener("dispose",T),l(C.texture,M.mapping)}else return null}}return M}function o(M){if(M&&M.isTexture&&M.isPMREMTexture!==!0){let L=M.mapping,h=L===a.EquirectangularReflectionMapping||L===a.EquirectangularRefractionMapping,C=L===a.CubeReflectionMapping||L===a.CubeRefractionMapping;if(h||C){let u=t.get(M),p=u!==void 0?u.texture.pmremVersion:0;if(M.isRenderTargetTexture&&M.pmremVersion!==p)return i===null&&(i=new ii(e)),u=h?i.fromEquirectangular(M,u):i.fromCubemap(M,u),u.texture.pmremVersion=M.pmremVersion,t.set(M,u),u.texture;if(u!==void 0)return u.texture;{let m=M.image;return h&&m&&m.height>0||C&&m&&d(m)?(i===null&&(i=new ii(e)),u=h?i.fromEquirectangular(M):i.fromCubemap(M),u.texture.pmremVersion=M.pmremVersion,t.set(M,u),M.addEventListener("dispose",b),u.texture):null}}}return M}function l(M,L){return L===a.EquirectangularReflectionMapping?M.mapping=a.CubeReflectionMapping:L===a.EquirectangularRefractionMapping&&(M.mapping=a.CubeRefractionMapping),M}function d(M){let L=0,h=6;for(let C=0;C<h;C++)M[C]!==void 0&&L++;return L===h}function T(M){let L=M.target;L.removeEventListener("dispose",T);let h=n.get(L);h!==void 0&&(n.delete(L),h.dispose())}function b(M){let L=M.target;L.removeEventListener("dispose",b);let h=t.get(L);h!==void 0&&(t.delete(L),h.dispose())}function P(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:P}}function zf(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&(0,a.warnOnce)("WebGLRenderer: "+i+" extension not supported."),r}}}function Wf(e,n,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(h=>delete r[h]);function l(h){d(h.target)}function d(h){h.index!==null&&n.remove(h.index);for(let u in h.attributes)n.remove(h.attributes[u]);h.removeEventListener("dispose",l),delete r[h.id],o.unregister(h);let C=s.get(h);C&&(n.remove(C),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function T(h,C){return r[C.id]!==void 0||(C.addEventListener("dispose",l),r[C.id]=new WeakRef(C),o.register(C,C.id,C),t.memory.geometries++),C}function b(h){let C=h.attributes;for(let u in C)n.update(C[u],e.ARRAY_BUFFER)}function P(h){let C=h.index,u=h.attributes.position,p=0;if(u===void 0)return;let m=C!==null?C.count:u.count-1,w=u.count>=65535?a.Uint32BufferAttribute:a.Uint16BufferAttribute,x=new w(Math.ceil(m/3)*6,1),A=x.array;if(C!==null){let c=C.array;p=C.version;for(let v=0,E=0;v<m;v+=3){let S=c[v+0],I=c[v+1],F=c[v+2];A[E++]=S,A[E++]=I,A[E++]=I,A[E++]=F,A[E++]=F,A[E++]=S}}else{p=u.version;for(let c=0,v=0;c<m;c+=3){let E=c+0,S=c+1,I=c+2;A[v++]=E,A[v++]=S,A[v++]=S,A[v++]=I,A[v++]=I,A[v++]=E}}x.version=p;let R=s.get(h);R&&n.remove(R),s.set(h,x)}function M(h){let C=s.get(h);if(C){let u=h.index;u!==null&&C.version<u.version&&P(h)}else P(h);return s.get(h)}function L(){for(let h in r){let C=r[h].deref();C!==void 0&&d(C)}}return{get:T,update:b,getWireframeAttribute:M,dispose:L}}function Xf(e,n,t){let i;function r(P){i=P}let s,o;function l(P){s=P.type,o=P.bytesPerElement}function d(P,M){e.drawElements(i,M,s,P*o),t.update(M,i,1)}function T(P,M,L){L!==0&&(e.drawElementsInstanced(i,M,s,P*o,L),t.update(M,i,L))}function b(P,M,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,M,0,s,P,0,L);let C=0;for(let u=0;u<L;u++)C+=M[u];t.update(C,i,1)}this.setMode=r,this.setIndex=l,this.render=d,this.renderInstances=T,this.renderMultiDraw=b}function qf(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=l*(s/3);break;case e.LINES:t.lines+=l*(s/2);break;case e.LINE_STRIP:t.lines+=l*(s-1);break;case e.LINE_LOOP:t.lines+=l*s;break;case e.POINTS:t.points+=l*s;break;default:(0,a.error)("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Yf(e,n,t){let i=new WeakMap,r=new a.Vector4;function s(o,l,d){let T=o.morphTargetInfluences,b=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,P=b!==void 0?b.length:0,M=i.get(l);if(M===void 0||M.count!==P){let E=function(){c.dispose(),i.delete(l),l.removeEventListener("dispose",E)};M!==void 0&&M.texture.dispose();let L=l.morphAttributes.position!==void 0,h=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],m=l.morphAttributes.color||[],w=0;L===!0&&(w=1),h===!0&&(w=2),C===!0&&(w=3);let x=l.attributes.position.count*w,A=1;x>n.maxTextureSize&&(A=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);let R=new Float32Array(x*A*4*P),c=new a.DataArrayTexture(R,x,A,P);c.type=a.FloatType,c.needsUpdate=!0;let v=w*4;for(let S=0;S<P;S++){let I=u[S],F=p[S],N=m[S],W=x*A*4*S;for(let z=0;z<I.count;z++){let X=z*v;L===!0&&(r.fromBufferAttribute(I,z),R[W+X+0]=r.x,R[W+X+1]=r.y,R[W+X+2]=r.z,R[W+X+3]=0),h===!0&&(r.fromBufferAttribute(F,z),R[W+X+4]=r.x,R[W+X+5]=r.y,R[W+X+6]=r.z,R[W+X+7]=0),C===!0&&(r.fromBufferAttribute(N,z),R[W+X+8]=r.x,R[W+X+9]=r.y,R[W+X+10]=r.z,R[W+X+11]=N.itemSize===4?r.w:1)}}M={count:P,texture:c,size:new a.Vector2(x,A)},i.set(l,M),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)d.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let L=0;for(let C=0;C<T.length;C++)L+=T[C];let h=l.morphTargetsRelative?1:1-L;d.getUniforms().setValue(e,"morphTargetBaseInfluence",h),d.getUniforms().setValue(e,"morphTargetInfluences",T)}d.getUniforms().setValue(e,"morphTargetsTexture",M.texture,t),d.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:s}}function Kf(e,n,t,i,r){let s=new WeakMap;function o(T){let b=r.render.frame,P=T.geometry,M=n.get(T,P);if(s.get(M)!==b&&(n.update(M),s.set(M,b)),T.isInstancedMesh&&(T.hasEventListener("dispose",d)===!1&&T.addEventListener("dispose",d),s.get(T)!==b&&(t.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&t.update(T.instanceColor,e.ARRAY_BUFFER),s.set(T,b))),T.isSkinnedMesh){let L=T.skeleton;s.get(L)!==b&&(L.update(),s.set(L,b))}return M}function l(){s=new WeakMap}function d(T){let b=T.target;b.removeEventListener("dispose",d),i.releaseStatesOfObject(b),t.remove(b.instanceMatrix),b.instanceColor!==null&&t.remove(b.instanceColor)}return{update:o,dispose:l}}var $f={[a.LinearToneMapping]:"LINEAR_TONE_MAPPING",[a.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[a.CineonToneMapping]:"CINEON_TONE_MAPPING",[a.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[a.AgXToneMapping]:"AGX_TONE_MAPPING",[a.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[a.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function Zf(e,n,t,i,r,s){let o=new a.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,d=null,T=null,b=new a.BufferGeometry;b.setAttribute("position",new a.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),b.setAttribute("uv",new a.Float32BufferAttribute([0,2,0,0,2,0],2));let P=new a.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),M=new a.Mesh(b,P),L=new a.OrthographicCamera(-1,1,1,-1,0,1),h=null,C=null,u=!1,p,m=null,w=[],x=!1,A=performance.now();this.setSize=function(R,c){o.setSize(R,c),l!==null&&l.setSize(R,c),d!==null&&d.setSize(R,c);for(let v=0;v<w.length;v++){let E=w[v];E.setSize&&E.setSize(R,c)}},this.setEffects=function(R){w=R,x=w.length>0&&w[0].isRenderPass===!0;let c=o.width,v=o.height;w.length>0&&l===null&&(l=new a.WebGLRenderTarget(c,v,{type:a.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),d=new a.WebGLRenderTarget(c,v,{type:a.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&w.some(S=>S.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&T===null&&(T=new a.DepthTexture(c,v),s===!0&&(T.format=a.DepthStencilFormat,T.type=a.UnsignedInt248Type)),o.dispose(),o.depthTexture=E?T:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let S=0;S<w.length;S++){let I=w[S];I.setSize&&I.setSize(c,v),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(T)}},this.begin=function(R,c){if(u||R.toneMapping===a.NoToneMapping&&w.length===0)return!1;if(m=c,c!==null){let v=c.width,E=c.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return x===!1&&R.setRenderTarget(o),p=R.toneMapping,R.toneMapping=a.NoToneMapping,!0},this.hasRenderPass=function(){return x},this.end=function(R){R.toneMapping=p,u=!0;let c=performance.now(),v=(c-A)/1e3;A=c;let E=o,S=l;for(let I=0;I<w.length;I++){let F=w[I];F.enabled!==!1&&(F.render(R,S,E,v),F.needsSwap!==!1&&(E=S,S=S===l?d:l))}if(h!==R.outputColorSpace||C!==R.toneMapping){h=R.outputColorSpace,C=R.toneMapping,P.defines={},a.ColorManagement.getTransfer(h)===a.SRGBTransfer&&(P.defines.SRGB_TRANSFER="");let I=$f[C];I&&(P.defines[I]=""),P.needsUpdate=!0}P.uniforms.tDiffuse.value=E.texture,R.setRenderTarget(m),R.render(M,L),m=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),T!==null&&T.dispose(),b.dispose(),P.dispose()}}var _o=new a.Texture,vo=new a.DepthTexture(1,1),xo=new a.CubeDepthTexture(1),Mo=new a.DataArrayTexture,Eo=new a.Data3DTexture,So=new a.CubeTexture,$r=[],Zr=[],jr=new Float32Array(16),Qr=new Float32Array(9),Jr=new Float32Array(4);function ri(e,n,t){let i=e[0];if(i<=0||i>0)return e;let r=n*t,s=$r[r];if(s===void 0&&(s=new Float32Array(r),$r[r]=s),n!==0){i.toArray(s,0);for(let o=1,l=0;o!==n;++o)l+=t,e[o].toArray(s,l)}return s}function Dt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function It(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Xi(e,n){let t=Zr[n];t===void 0&&(t=new Int32Array(n),Zr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function jf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Qf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2fv(this.addr,n),It(t,n)}}function Jf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Dt(t,n))return;e.uniform3fv(this.addr,n),It(t,n)}}function ed(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4fv(this.addr,n),It(t,n)}}function td(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),It(t,n)}else{if(Dt(t,i))return;Jr.set(i),e.uniformMatrix2fv(this.addr,!1,Jr),It(t,i)}}function nd(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),It(t,n)}else{if(Dt(t,i))return;Qr.set(i),e.uniformMatrix3fv(this.addr,!1,Qr),It(t,i)}}function id(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),It(t,n)}else{if(Dt(t,i))return;jr.set(i),e.uniformMatrix4fv(this.addr,!1,jr),It(t,i)}}function ad(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function rd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2iv(this.addr,n),It(t,n)}}function od(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Dt(t,n))return;e.uniform3iv(this.addr,n),It(t,n)}}function sd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4iv(this.addr,n),It(t,n)}}function ld(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function cd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2uiv(this.addr,n),It(t,n)}}function fd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Dt(t,n))return;e.uniform3uiv(this.addr,n),It(t,n)}}function dd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4uiv(this.addr,n),It(t,n)}}function qi(e){return e.version===0&&(e.compareFunction=a.AlwaysCompare,e.needsUpdate=!0),e}function ud(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?s=qi(vo):s=_o,t.setTexture2D(n||s,r)}function pd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Eo,r)}function hd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=qi(xo):s=So,t.setTextureCube(n||s,r)}function md(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Mo,r)}function gd(e){switch(e){case 5126:return jf;case 35664:return Qf;case 35665:return Jf;case 35666:return ed;case 35674:return td;case 35675:return nd;case 35676:return id;case 5124:case 35670:return ad;case 35667:case 35671:return rd;case 35668:case 35672:return od;case 35669:case 35673:return sd;case 5125:return ld;case 36294:return cd;case 36295:return fd;case 36296:return dd;case 35678:case 36198:case 36298:case 36306:case 35682:return ud;case 35679:case 36299:case 36307:return pd;case 35680:case 36300:case 36308:case 36293:return hd;case 36289:case 36303:case 36311:case 36292:return md}}function _d(e,n){e.uniform1fv(this.addr,n)}function vd(e,n){let t=ri(n,this.size,2);e.uniform2fv(this.addr,t)}function xd(e,n){let t=ri(n,this.size,3);e.uniform3fv(this.addr,t)}function Md(e,n){let t=ri(n,this.size,4);e.uniform4fv(this.addr,t)}function Ed(e,n){let t=ri(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Sd(e,n){let t=ri(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Td(e,n){let t=ri(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Rd(e,n){e.uniform1iv(this.addr,n)}function bd(e,n){e.uniform2iv(this.addr,n)}function Ad(e,n){e.uniform3iv(this.addr,n)}function wd(e,n){e.uniform4iv(this.addr,n)}function yd(e,n){e.uniform1uiv(this.addr,n)}function Cd(e,n){e.uniform2uiv(this.addr,n)}function Ld(e,n){e.uniform3uiv(this.addr,n)}function Pd(e,n){e.uniform4uiv(this.addr,n)}function Dd(e,n,t){let i=this.cache,r=n.length,s=Xi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));let o;this.type===e.SAMPLER_2D_SHADOW?o=qi(vo):o=_o;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||o,s[l])}function Id(e,n,t){let i=this.cache,r=n.length,s=Xi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Eo,s[o])}function Ud(e,n,t){let i=this.cache,r=n.length,s=Xi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=qi(xo):o=So;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||o,s[l])}function Nd(e,n,t){let i=this.cache,r=n.length,s=Xi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Mo,s[o])}function Fd(e){switch(e){case 5126:return _d;case 35664:return vd;case 35665:return xd;case 35666:return Md;case 35674:return Ed;case 35675:return Sd;case 35676:return Td;case 5124:case 35670:return Rd;case 35667:case 35671:return bd;case 35668:case 35672:return Ad;case 35669:case 35673:return wd;case 5125:return yd;case 36294:return Cd;case 36295:return Ld;case 36296:return Pd;case 35678:case 36198:case 36298:case 36306:case 35682:return Dd;case 35679:case 36299:case 36307:return Id;case 35680:case 36300:case 36308:case 36293:return Ud;case 36289:case 36303:case 36311:case 36292:return Nd}}var Ca=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gd(t.type)}},La=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fd(t.type)}},Pa=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(n,t[l.id],i)}}},Aa=/(\w+)(\])?(\[|\.)?/g;function eo(e,n){e.seq.push(n),e.map[n.id]=n}function Od(e,n,t){let i=e.name,r=i.length;for(Aa.lastIndex=0;;){let s=Aa.exec(i),o=Aa.lastIndex,l=s[1],d=s[2]==="]",T=s[3];if(d&&(l=l|0),T===void 0||T==="["&&o+2===r){eo(t,T===void 0?new Ca(l,e,n):new La(l,e,n));break}else{let P=t.map[l];P===void 0&&(P=new Pa(l),eo(t,P)),t=P}}}var ni=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=n.getActiveUniform(t,o),d=n.getUniformLocation(t,l.name);Od(l,d,this)}let r=[],s=[];for(let o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(n,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(n,i,r)}setOptional(n,t,i){let r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let s=0,o=t.length;s!==o;++s){let l=t[s],d=i[l.id];d.needsUpdate!==!1&&l.setValue(n,d.value,r)}}static seqWithValue(n,t){let i=[];for(let r=0,s=n.length;r!==s;++r){let o=n[r];o.id in t&&i.push(o)}return i}};function to(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var Hd=37297,Bd=0;function Gd(e,n){let t=e.split(`
`),i=[],r=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let o=r;o<s;o++){let l=o+1;i.push(`${l===n?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var no=new a.Matrix3;function kd(e){a.ColorManagement._getMatrix(no,a.ColorManagement.workingColorSpace,e);let n=`mat3( ${no.elements.map(t=>t.toFixed(4))} )`;switch(a.ColorManagement.getTransfer(e)){case a.LinearTransfer:return[n,"LinearTransferOETF"];case a.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,a.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function io(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Gd(e.getShaderSource(n),l)}else return s}function Vd(e,n){let t=kd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zd={[a.LinearToneMapping]:"Linear",[a.ReinhardToneMapping]:"Reinhard",[a.CineonToneMapping]:"Cineon",[a.ACESFilmicToneMapping]:"ACESFilmic",[a.AgXToneMapping]:"AgX",[a.NeutralToneMapping]:"Neutral",[a.CustomToneMapping]:"Custom"};function Wd(e,n){let t=zd[n];return t===void 0?((0,a.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ki=new a.Vector3;function Xd(){a.ColorManagement.getLuminanceCoefficients(ki);let e=ki.x.toFixed(4),n=ki.y.toFixed(4),t=ki.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vi).join(`
`)}function Yd(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Kd(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(n,r),o=s.name,l=1;s.type===e.FLOAT_MAT2&&(l=2),s.type===e.FLOAT_MAT3&&(l=3),s.type===e.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:e.getAttribLocation(n,o),locationSize:l}}return t}function vi(e){return e!==""}function ao(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ro(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var $d=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(e){return e.replace($d,Zd)}function Zd(e,n){let t=Xe[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Da(t)}var jd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oo(e){return e.replace(jd,Qd)}function Qd(e,n,t,i){let r="";for(let s=parseInt(n);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function so(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var Jd={[a.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[a.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function eu(e){return Jd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tu={[a.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function nu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":tu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iu={[a.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[a.MixOperation]:"ENVMAP_BLENDING_MIX",[a.AddOperation]:"ENVMAP_BLENDING_ADD"};function au(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":iu[e.combine]||"ENVMAP_BLENDING_NONE"}function ru(e,n,t,i){let r=e.getContext(),s=t.defines,o=t.vertexShader,l=t.fragmentShader,d=eu(t),T=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",b=nu(t),P=au(t),M=qd(t),L=Yd(s),h=r.createProgram(),C,u,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(vi).join(`
`),C.length>0&&(C+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(vi).join(`
`),u.length>0&&(u+=`
`)):(C=[so(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vi).join(`
`),u=[so(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+b:"",t.envMap?"#define "+P:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==a.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==a.NoToneMapping?Xe.tonemapping_pars_fragment:"",t.toneMapping!==a.NoToneMapping?Wd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Vd("linearToOutputTexel",t.outputColorSpace),Xd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vi).join(`
`)),o=Da(o),o=ao(o,t),o=ro(o,t),l=Da(l),l=ao(l,t),l=ro(l,t),o=oo(o),l=oo(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,C=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,u=["#define varying in",t.glslVersion===a.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===a.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let m=p+C+o,w=p+u+l,x=to(r,r.VERTEX_SHADER,m),A=to(r,r.FRAGMENT_SHADER,w);r.attachShader(h,x),r.attachShader(h,A),t.index0AttributeName!==void 0?r.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function R(S){if(e.debug.checkShaderErrors){let I=r.getProgramInfoLog(h)||"",F=r.getShaderInfoLog(x)||"",N=r.getShaderInfoLog(A)||"",W=I.trim(),z=F.trim(),X=N.trim(),H=!0,j=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,h,x,A);else{let Z=io(r,x,"vertex"),D=io(r,A,"fragment");(0,a.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+W+`
`+Z+`
`+D)}else W!==""?(0,a.warn)("WebGLProgram: Program Info Log:",W):(z===""||X==="")&&(j=!1);j&&(S.diagnostics={runnable:H,programLog:W,vertexShader:{log:z,prefix:C},fragmentShader:{log:X,prefix:u}})}r.deleteShader(x),r.deleteShader(A),c=new ni(r,h),v=Kd(r,h)}let c;this.getUniforms=function(){return c===void 0&&R(this),c};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(h,Hd)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bd++,this.cacheKey=n,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=A,this}var ou=0,Ia=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new Ua(n),t.set(n,i)),i}},Ua=class{constructor(n){this.id=ou++,this.code=n,this.usedTimes=0}};function su(e){return e===a.RGFormat||e===a.RG11_EAC_Format||e===a.RED_GREEN_RGTC2_Format}function lu(e,n,t,i,r,s){let o=new a.Layers,l=new Ia,d=new Set,T=[],b=new Map,P=i.logarithmicDepthBuffer,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(c){return d.add(c),c===0?"uv":`uv${c}`}function h(c,v,E,S,I,F){let N=S.fog,W=I.geometry,z=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?S.environment:null,X=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,H=n.get(c.envMap||z,X),j=M[c.type],Z=i.precision;c.precision!==null&&(Z=i.getMaxPrecision(c.precision),Z!==c.precision&&(0,a.warn)("WebGLProgram.getParameters:",c.precision,"not supported, using",Z,"instead."));let D=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,B=D!==void 0?D.length:0,K=0;W.morphAttributes.position!==void 0&&(K=1),W.morphAttributes.normal!==void 0&&(K=2),W.morphAttributes.color!==void 0&&(K=3);let he,G,ie,ge;if(j){let xe=Rn[j];he=xe.vertexShader,G=xe.fragmentShader}else{he=c.vertexShader,G=c.fragmentShader;let xe=l.getVertexShaderStage(c),We=l.getFragmentShaderStage(c);l.update(c,xe,We),ie=xe.id,ge=We.id}let Pe=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,He=!!c.map,Ye=!!c.matcap,ht=!!H,Ke=ht&&H.isPMREMTexture===!0,Ht=!!c.aoMap,Et=!!c.lightMap,Qt=!!c.bumpMap&&c.wireframe===!1,mt=!!c.normalMap,sn=!!c.displacementMap,Bt=!!c.emissiveMap,Yt=!!c.metalnessMap,Jt=!!c.roughnessMap,en=c.anisotropy>0,V=c.clearcoat>0,tn=c.diffuseRoughness>0,gt=c.dispersion>0,_t=c.retroreflectivity>0,fe=c.iridescence>0,Lt=c.sheen>0,Ne=c.transmission>0,Ge=en&&!!c.anisotropyMap,y=V&&!!c.clearcoatMap,g=V&&!!c.clearcoatNormalMap,q=V&&!!c.clearcoatRoughnessMap,ae=tn&&!!c.diffuseRoughnessMap,ne=fe&&!!c.iridescenceMap,le=fe&&!!c.iridescenceThicknessMap,de=Lt&&!!c.sheenColorMap,ee=Lt&&!!c.sheenRoughnessMap,te=!!c.specularMap,ce=!!c.specularColorMap,be=!!c.specularIntensityMap,U=Ne&&!!c.transmissionMap,J=Ne&&!!c.thicknessMap,re=!!c.gradientMap,se=!!c.alphaMap,me=c.alphaTest>0,ve=!!c.alphaHash,Fe=!!c.extensions,oe=a.NoToneMapping;c.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(oe=e.toneMapping);let ze=Ke?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Le={shaderID:j,shaderType:c.type,shaderName:c.name,vertexShader:he,fragmentShader:G,defines:c.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:Z,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:a.ColorManagement.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:He,matcap:Ye,envMap:ht,envMapMode:ht&&H.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?ze.length-1:null,envMapSize:Ke?ze[0].width:null,aoMap:Ht,lightMap:Et,bumpMap:Qt,normalMap:mt,displacementMap:sn,emissiveMap:Bt,normalMapObjectSpace:mt&&c.normalMapType===a.ObjectSpaceNormalMap,normalMapTangentSpace:mt&&c.normalMapType===a.TangentSpaceNormalMap,packedNormalMap:mt&&c.normalMapType===a.TangentSpaceNormalMap&&su(c.normalMap.format),metalnessMap:Yt,roughnessMap:Jt,anisotropy:en,anisotropyMap:Ge,clearcoat:V,clearcoatMap:y,clearcoatNormalMap:g,clearcoatRoughnessMap:q,diffuseRoughness:tn,diffuseRoughnessMap:ae,dispersion:gt,retroreflection:_t,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:le,sheen:Lt,sheenColorMap:de,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ce,specularIntensityMap:be,transmission:Ne,transmissionMap:U,thicknessMap:J,gradientMap:re,opaque:c.transparent===!1&&c.blending===a.NormalBlending&&c.alphaToCoverage===!1,alphaMap:se,alphaTest:me,alphaHash:ve,combine:c.combine,mapUv:He&&L(c.map.channel),aoMapUv:Ht&&L(c.aoMap.channel),lightMapUv:Et&&L(c.lightMap.channel),bumpMapUv:Qt&&L(c.bumpMap.channel),normalMapUv:mt&&L(c.normalMap.channel),displacementMapUv:sn&&L(c.displacementMap.channel),emissiveMapUv:Bt&&L(c.emissiveMap.channel),metalnessMapUv:Yt&&L(c.metalnessMap.channel),roughnessMapUv:Jt&&L(c.roughnessMap.channel),anisotropyMapUv:Ge&&L(c.anisotropyMap.channel),clearcoatMapUv:y&&L(c.clearcoatMap.channel),clearcoatNormalMapUv:g&&L(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&L(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&L(c.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&L(c.iridescenceMap.channel),iridescenceThicknessMapUv:le&&L(c.iridescenceThicknessMap.channel),sheenColorMapUv:de&&L(c.sheenColorMap.channel),sheenRoughnessMapUv:ee&&L(c.sheenRoughnessMap.channel),specularMapUv:te&&L(c.specularMap.channel),specularColorMapUv:ce&&L(c.specularColorMap.channel),specularIntensityMapUv:be&&L(c.specularIntensityMap.channel),transmissionMapUv:U&&L(c.transmissionMap.channel),thicknessMapUv:J&&L(c.thicknessMap.channel),alphaMapUv:se&&L(c.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(mt||en),vertexNormals:!!W.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!W.attributes.uv&&(He||se),fog:!!N,useFog:c.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||W.attributes.normal===void 0&&mt===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:P,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:K,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:oe,decodeVideoTexture:He&&c.map.isVideoTexture===!0&&a.ColorManagement.getTransfer(c.map.colorSpace)===a.SRGBTransfer,decodeVideoTextureEmissive:Bt&&c.emissiveMap.isVideoTexture===!0&&a.ColorManagement.getTransfer(c.emissiveMap.colorSpace)===a.SRGBTransfer,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===a.DoubleSide,flipSided:c.side===a.BackSide,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:Fe&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&c.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Le.vertexUv1s=d.has(1),Le.vertexUv2s=d.has(2),Le.vertexUv3s=d.has(3),d.clear(),Le}function C(c){let v=[];if(c.shaderID?v.push(c.shaderID):(v.push(c.customVertexShaderID),v.push(c.customFragmentShaderID)),c.defines!==void 0)for(let E in c.defines)v.push(E),v.push(c.defines[E]);return c.isRawShaderMaterial===!1&&(u(v,c),p(v,c)),v.push(c.customProgramCacheKey),v.join()}function u(c,v){c.push(v.precision),c.push(v.outputColorSpace),c.push(v.envMapMode),c.push(v.envMapPMREM),c.push(v.envMapMaxLod),c.push(v.envMapSize),c.push(v.mapUv),c.push(v.alphaMapUv),c.push(v.lightMapUv),c.push(v.aoMapUv),c.push(v.bumpMapUv),c.push(v.normalMapUv),c.push(v.displacementMapUv),c.push(v.emissiveMapUv),c.push(v.metalnessMapUv),c.push(v.roughnessMapUv),c.push(v.anisotropyMapUv),c.push(v.clearcoatMapUv),c.push(v.clearcoatNormalMapUv),c.push(v.clearcoatRoughnessMapUv),c.push(v.diffuseRoughnessMapUv),c.push(v.iridescenceMapUv),c.push(v.iridescenceThicknessMapUv),c.push(v.sheenColorMapUv),c.push(v.sheenRoughnessMapUv),c.push(v.specularMapUv),c.push(v.specularColorMapUv),c.push(v.specularIntensityMapUv),c.push(v.transmissionMapUv),c.push(v.thicknessMapUv),c.push(v.combine),c.push(v.fogExp2),c.push(v.sizeAttenuation),c.push(v.morphTargetsCount),c.push(v.numSunLights),c.push(v.numDirLights),c.push(v.numPointLights),c.push(v.numSpotLights),c.push(v.numSpotLightMaps),c.push(v.numHemiLights),c.push(v.numRectAreaLights),c.push(v.numSunLightShadows),c.push(v.numDirLightShadows),c.push(v.numPointLightShadows),c.push(v.numSpotLightShadows),c.push(v.numSpotLightShadowsWithMaps),c.push(v.numLightProbeGrids),c.push(v.shadowMapType),c.push(v.toneMapping),c.push(v.numClippingPlanes),c.push(v.numClipIntersection),c.push(v.depthPacking)}function p(c,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),c.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),c.push(o.mask)}function m(c){let v=M[c.type],E;if(v){let S=Rn[v];E=a.UniformsUtils.clone(S.uniforms)}else E=c.uniforms;return E}function w(c,v){let E=b.get(v);return E!==void 0?++E.usedTimes:(E=new ru(e,v,c,r),T.push(E),b.set(v,E)),E}function x(c){if(--c.usedTimes===0){let v=T.indexOf(c);T[v]=T[T.length-1],T.pop(),b.delete(c.cacheKey),c.destroy()}}function A(c){l.remove(c)}function R(){l.dispose()}return{getParameters:h,getProgramCacheKey:C,getUniforms:m,acquireProgram:w,releaseProgram:x,releaseShaderCache:A,programs:T,dispose:R}}function cu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function r(o,l,d){e.get(o)[l]=d}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:s}}function fu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function lo(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function co(){let e=[],n=0,t=[],i=[],r=[];function s(){n=0,t.length=0,i.length=0,r.length=0}function o(M){let L=0;return M.isInstancedMesh&&(L+=2),M.isSkinnedMesh&&(L+=1),L}function l(M,L,h,C,u,p){let m=e[n];return m===void 0?(m={id:M.id,object:M,geometry:L,material:h,materialVariant:o(M),groupOrder:C,renderOrder:M.renderOrder,z:u,group:p},e[n]=m):(m.id=M.id,m.object=M,m.geometry=L,m.material=h,m.materialVariant=o(M),m.groupOrder=C,m.renderOrder=M.renderOrder,m.z=u,m.group=p),n++,m}function d(M,L,h,C,u,p,m){m.reversedDepth===!0&&(u=-u);let w=l(M,L,h,C,u,p);h.transmission>0?i.push(w):h.transparent===!0?r.push(w):t.push(w)}function T(M,L,h,C,u,p){let m=l(M,L,h,C,u,p);h.transmission>0?i.unshift(m):h.transparent===!0?r.unshift(m):t.unshift(m)}function b(M,L){t.length>1&&t.sort(M||fu),i.length>1&&i.sort(L||lo),r.length>1&&r.sort(L||lo)}function P(){for(let M=n,L=e.length;M<L;M++){let h=e[M];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:d,unshift:T,finish:P,sort:b}}function du(){let e=new WeakMap;function n(i,r){let s=e.get(i),o;return s===void 0?(o=new co,e.set(i,[o])):r>=s.length?(o=new co,s.push(o)):o=s[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function uu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new a.Vector3,color:new a.Color};break;case"SpotLight":t={position:new a.Vector3,direction:new a.Vector3,color:new a.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new a.Vector3,color:new a.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new a.Vector3,skyColor:new a.Color,groundColor:new a.Color};break;case"RectAreaLight":t={color:new a.Color,position:new a.Vector3,halfWidth:new a.Vector3,halfHeight:new a.Vector3};break}return e[n.id]=t,t}}}function pu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var hu=0;function mu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function gu(e){let n=new uu,t=pu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new a.Vector3,s=new a.Matrix4,o=new a.Matrix4;function l(T){let b=0,P=0,M=0,L=0,h=0,C=0,u=0,p=0,m=0,w=0,x=0,A=0,R=0,c=0,v=0,E=0;T.sort(mu);for(let I=0,F=T.length;I<F;I++){let N=T[I],W=N.color,z=N.intensity,X=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===a.RGFormat?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)b+=W.r*z,P+=W.g*z,M+=W.b*z;else if(N.isSunLight){let j=n.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,D=t.get(N);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[h]=D,i.sunShadowMap[h]=H;let B=Z.getViewportCount();for(let K=0;K<B;K++)i.sunShadowMatrix[C+K]=Z.getMatrix(K),i.sunShadowCascade[C+K]=Z._cascadeData[K];C+=B,h++}i.sun[L]=j,L++}else if(N.isDirectionalLight){let j=n.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,D=t.get(N);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize=Z.mapSize,i.directionalShadow[u]=D,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=N.shadow.matrix,A++}i.directional[u]=j,u++}else if(N.isSpotLight){let j=n.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(W).multiplyScalar(z),j.distance=X,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[m]=j;let Z=N.shadow;if(N.map&&(i.spotLightMap[v]=N.map,v++,Z.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[m]=Z.matrix,N.castShadow){let D=t.get(N);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize=Z.mapSize,i.spotShadow[m]=D,i.spotShadowMap[m]=H,c++}m++}else if(N.isRectAreaLight){let j=n.get(N);j.color.copy(W).multiplyScalar(z),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=j,w++}else if(N.isPointLight){let j=n.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let Z=N.shadow,D=t.get(N);D.shadowIntensity=Z.intensity,D.shadowBias=Z.bias,D.shadowNormalBias=Z.normalBias,D.shadowRadius=Z.radius,D.shadowMapSize=Z.mapSize,D.shadowCameraNear=Z.camera.near,D.shadowCameraFar=Z.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=N.shadow.matrix,R++}i.point[p]=j,p++}else if(N.isHemisphereLight){let j=n.get(N);j.skyColor.copy(N.color).multiplyScalar(z),j.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[x]=j,x++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=b,i.ambient[1]=P,i.ambient[2]=M;let S=i.hash;(S.sunLength!==L||S.directionalLength!==u||S.pointLength!==p||S.spotLength!==m||S.rectAreaLength!==w||S.hemiLength!==x||S.numSunShadows!==h||S.numDirectionalShadows!==A||S.numPointShadows!==R||S.numSpotShadows!==c||S.numSpotMaps!==v)&&(i.sun.length=L,i.directional.length=u,i.spot.length=m,i.rectArea.length=w,i.point.length=p,i.hemi.length=x,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=c,i.spotShadowMap.length=c,i.spotLightMatrix.length=c+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,S.sunLength=L,S.directionalLength=u,S.pointLength=p,S.spotLength=m,S.rectAreaLength=w,S.hemiLength=x,S.numSunShadows=h,S.numDirectionalShadows=A,S.numPointShadows=R,S.numSpotShadows=c,S.numSpotMaps=v,i.version=hu++)}function d(T,b){let P=0,M=0,L=0,h=0,C=0,u=0,p=b.matrixWorldInverse;for(let m=0,w=T.length;m<w;m++){let x=T[m];if(x.isSunLight){let A=i.sun[P];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(p),P++}else if(x.isDirectionalLight){let A=i.directional[M];A.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),M++}else if(x.isSpotLight){let A=i.spot[h];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),h++}else if(x.isRectAreaLight){let A=i.rectArea[C];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),C++}else if(x.isPointLight){let A=i.point[L];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(p),L++}else if(x.isHemisphereLight){let A=i.hemi[u];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(p),u++}}}return{setup:l,setupView:d,state:i}}function fo(e){let n=new gu(e),t=[],i=[],r=[];function s(P){b.camera=P,t.length=0,i.length=0,r.length=0}function o(P){P.isLightProbeGrid?r.push(P):t.push(P)}function l(P){i.push(P)}function d(){n.setup(t),r.sort((P,M)=>P.priority-M.priority||P.id-M.id)}function T(P){n.setupView(t,P)}let b={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:b,setupLights:d,setupLightsView:T,pushLight:o,pushShadow:l}}function _u(e){let n=new WeakMap;function t(r,s=0){let o=n.get(r),l;return o===void 0?(l=new fo(e),n.set(r,[l])):s>=o.length?(l=new fo(e),o.push(l)):l=o[s],l}function i(){n=new WeakMap}return{get:t,dispose:i}}var vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xu=`uniform sampler2D shadow_pass;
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
}`,Mu=[new a.Vector3(1,0,0),new a.Vector3(-1,0,0),new a.Vector3(0,1,0),new a.Vector3(0,-1,0),new a.Vector3(0,0,1),new a.Vector3(0,0,-1)],Eu=[new a.Vector3(0,-1,0),new a.Vector3(0,-1,0),new a.Vector3(0,0,1),new a.Vector3(0,0,-1),new a.Vector3(0,-1,0),new a.Vector3(0,-1,0)],uo=new a.Matrix4,_i=new a.Vector3,wa=new a.Vector3;function Su(e,n,t){let i=new a.Frustum,r=new a.Vector2,s=new a.Vector2,o=new a.Vector4,l=new a.MeshDepthMaterial,d=new a.MeshDistanceMaterial,T={},b=t.maxTextureSize,P={[a.FrontSide]:a.BackSide,[a.BackSide]:a.FrontSide,[a.DoubleSide]:a.DoubleSide},M=new a.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a.Vector2},radius:{value:4}},vertexShader:vu,fragmentShader:xu}),L=M.clone();L.defines.HORIZONTAL_PASS=1;let h=new a.BufferGeometry;h.setAttribute("position",new a.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new a.Mesh(h,M),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a.PCFShadowMap;let p=this.type;this.render=function(R,c,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||R.length===0)return;this.type===a.PCFSoftShadowMap&&((0,a.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=a.PCFShadowMap);let E=e.getRenderTarget(),S=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),F=e.state;F.setBlending(a.NoBlending),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==this.type;N&&c.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(z=>z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,z=R.length;W<z;W++){let X=R[W],H=X.shadow;if(H===void 0){(0,a.warn)("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let j=H.getFrameExtents();r.multiply(j),s.copy(H.mapSize),(r.x>b||r.y>b)&&(r.x>b&&(s.x=Math.floor(b/j.x),r.x=s.x*j.x,H.mapSize.x=s.x),r.y>b&&(s.y=Math.floor(b/j.y),r.y=s.y*j.y,H.mapSize.y=s.y));let Z=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===a.VSMShadowMap){if(X.isPointLight){(0,a.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new a.WebGLRenderTarget(r.x,r.y,{format:a.RGFormat,type:a.HalfFloatType,minFilter:a.LinearFilter,magFilter:a.LinearFilter,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new a.DepthTexture(r.x,r.y,a.FloatType),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=a.DepthFormat,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=a.NearestFilter,H.map.depthTexture.magFilter=a.NearestFilter}else X.isPointLight?(H.map=new xi(r.x),H.map.depthTexture=new a.CubeDepthTexture(r.x,a.UnsignedIntType)):(H.map=new a.WebGLRenderTarget(r.x,r.y),H.map.depthTexture=new a.DepthTexture(r.x,r.y,a.UnsignedIntType)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=a.DepthFormat,this.type===a.PCFShadowMap?(H.map.depthTexture.compareFunction=Z?a.GreaterEqualCompare:a.LessEqualCompare,H.map.depthTexture.minFilter=a.LinearFilter,H.map.depthTexture.magFilter=a.LinearFilter):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=a.NearestFilter,H.map.depthTexture.magFilter=a.NearestFilter);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let D=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,v);let B=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let K=0;K<D;K++){let he=H.getCamera(K);if(X.isPointLight){let G=H.camera,ie=H.matrix,ge=X.distance||G.far;ge!==G.far&&(G.far=ge,G.updateProjectionMatrix()),_i.setFromMatrixPosition(X.matrixWorld),G.position.copy(_i),wa.copy(G.position),wa.add(Mu[K]),G.up.copy(Eu[K]),G.lookAt(wa),G.updateMatrixWorld(),ie.makeTranslation(-_i.x,-_i.y,-_i.z),uo.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H._frustum.setFromProjectionMatrix(uo,G.coordinateSystem,G.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,K),e.clear();else{K===0&&(e.setRenderTarget(H.map),e.clear());let G=H.getViewport(K);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),F.viewport(o)}i=H.getFrustum(K),x(c,v,he,X,B,this.type)}H.isPointLightShadow!==!0&&this.type===a.VSMShadowMap&&m(H,v),H.needsUpdate=!1}p=this.type,u.needsUpdate=!1,e.setRenderTarget(E,S,I)};function m(R,c){let v=n.update(C);M.defines.VSM_SAMPLES!==R.blurSamples&&(M.defines.VSM_SAMPLES=R.blurSamples,L.defines.VSM_SAMPLES=R.blurSamples,M.needsUpdate=!0,L.needsUpdate=!0),R.mapPass===null?R.mapPass=new a.WebGLRenderTarget(r.x,r.y,{format:a.RGFormat,type:a.HalfFloatType}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),M.uniforms.shadow_pass.value=R.map.depthTexture,M.uniforms.resolution.value.set(R.map.width,R.map.height),M.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(c,null,v,M,C,null),L.uniforms.shadow_pass.value=R.mapPass.texture,L.uniforms.resolution.value.set(R.map.width,R.map.height),L.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(c,null,v,L,C,null)}function w(R,c,v,E){let S=null,I=v.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)S=I;else if(S=v.isPointLight===!0?d:l,e.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let F=S.uuid,N=c.uuid,W=T[F];W===void 0&&(W={},T[F]=W);let z=W[N];z===void 0&&(z=S.clone(),W[N]=z,c.addEventListener("dispose",A)),S=z}if(S.visible=c.visible,S.wireframe=c.wireframe,E===a.VSMShadowMap?S.side=c.shadowSide!==null?c.shadowSide:c.side:S.side=c.shadowSide!==null?c.shadowSide:P[c.side],S.alphaMap=c.alphaMap,S.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,S.map=c.map,S.clipShadows=c.clipShadows,S.clippingPlanes=c.clippingPlanes,S.clipIntersection=c.clipIntersection,S.displacementMap=c.displacementMap,S.displacementScale=c.displacementScale,S.displacementBias=c.displacementBias,S.wireframeLinewidth=c.wireframeLinewidth,S.linewidth=c.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=e.properties.get(S);F.light=v}return S}function x(R,c,v,E,S,I){if(R.visible===!1)return;if(R.layers.test(S)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===a.VSMShadowMap)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,R.matrixWorld);let W=n.update(R),z=R.material;if(Array.isArray(z)){let X=W.groups;for(let H=0,j=X.length;H<j;H++){let Z=X[H],D=z[Z.materialIndex];if(D&&D.visible){let B=w(R,D,E,I);R.onBeforeShadow(e,R,c,v,W,B,Z),e.renderBufferDirect(v,null,W,B,R,Z),R.onAfterShadow(e,R,c,v,W,B,Z)}}}else if(z.visible){let X=w(R,z,E,I);R.onBeforeShadow(e,R,c,v,W,X,null),e.renderBufferDirect(v,null,W,X,R,null),R.onAfterShadow(e,R,c,v,W,X,null)}}let N=R.children;for(let W=0,z=N.length;W<z;W++)x(N[W],c,v,E,S,I)}function A(R){R.target.removeEventListener("dispose",A);for(let v in T){let E=T[v],S=R.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function Tu(e,n){function t(){let U=!1,J=new a.Vector4,re=null,se=new a.Vector4(0,0,0,0);return{setMask:function(me){re!==me&&!U&&(e.colorMask(me,me,me,me),re=me)},setLocked:function(me){U=me},setClear:function(me,ve,Fe,oe,ze){ze===!0&&(me*=oe,ve*=oe,Fe*=oe),J.set(me,ve,Fe,oe),se.equals(J)===!1&&(e.clearColor(me,ve,Fe,oe),se.copy(J))},reset:function(){U=!1,re=null,se.set(-1,0,0,0)}}}function i(){let U=!1,J=!1,re=null,se=null,me=null;return{setReversed:function(ve){if(J!==ve){let Fe=n.get("EXT_clip_control");ve?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),J=ve;let oe=me;me=null,this.setClear(oe)}},getReversed:function(){return J},setTest:function(ve){ve?_e(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(ve){re!==ve&&!U&&(e.depthMask(ve),re=ve)},setFunc:function(ve){if(J&&(ve=a.ReversedDepthFuncs[ve]),se!==ve){switch(ve){case a.NeverDepth:e.depthFunc(e.NEVER);break;case a.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case a.LessDepth:e.depthFunc(e.LESS);break;case a.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case a.EqualDepth:e.depthFunc(e.EQUAL);break;case a.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case a.GreaterDepth:e.depthFunc(e.GREATER);break;case a.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=ve}},setLocked:function(ve){U=ve},setClear:function(ve){me!==ve&&(me=ve,J&&(ve=1-ve),e.clearDepth(ve))},reset:function(){U=!1,re=null,se=null,me=null,J=!1}}}function r(){let U=!1,J=null,re=null,se=null,me=null,ve=null,Fe=null,oe=null,ze=null;return{setTest:function(Le){U||(Le?_e(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(Le){J!==Le&&!U&&(e.stencilMask(Le),J=Le)},setFunc:function(Le,xe,We){(re!==Le||se!==xe||me!==We)&&(e.stencilFunc(Le,xe,We),re=Le,se=xe,me=We)},setOp:function(Le,xe,We){(ve!==Le||Fe!==xe||oe!==We)&&(e.stencilOp(Le,xe,We),ve=Le,Fe=xe,oe=We)},setLocked:function(Le){U=Le},setClear:function(Le){ze!==Le&&(e.clearStencil(Le),ze=Le)},reset:function(){U=!1,J=null,re=null,se=null,me=null,ve=null,Fe=null,oe=null,ze=null}}}let s=new t,o=new i,l=new r,d={},T=new WeakMap,b={},P={},M={},L=new WeakMap,h=[],C=null,u=!1,p=null,m=null,w=null,x=null,A=null,R=null,c=null,v=new a.Color(0,0,0),E=0,S=!1,I=null,F=null,N=null,W=null,z=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=j>=2);let D=null,B={},K=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),G=new a.Vector4().fromArray(K),ie=new a.Vector4().fromArray(he);function ge(U,J,re,se){let me=new Uint8Array(4),ve=e.createTexture();e.bindTexture(U,ve),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Fe=0;Fe<re;Fe++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(J,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,me):e.texImage2D(J+Fe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return ve}let Pe={};Pe[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),_e(e.DEPTH_TEST),o.setFunc(a.LessEqualDepth),mt(!1),sn(a.CullFaceBack),_e(e.CULL_FACE),Et(a.NoBlending);function _e(U){b[U]!==!0&&(e.enable(U),b[U]=!0)}function Oe(U){b[U]!==!1&&(e.disable(U),b[U]=!1)}function At(U,J){return U===e.FRAMEBUFFER?M[e.DRAW_FRAMEBUFFER]===J&&M[e.READ_FRAMEBUFFER]===J?!1:(e.bindFramebuffer(e.FRAMEBUFFER,J),M[e.DRAW_FRAMEBUFFER]=J,M[e.READ_FRAMEBUFFER]=J,!0):M[U]===J?!1:(e.bindFramebuffer(U,J),M[U]=J,!0)}function He(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),M[U]||null}function Ye(U,J){let re=h,se=!1;if(U){re=L.get(J),re===void 0&&(re=[],L.set(J,re));let me=U.textures;if(re.length!==me.length||re[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,Fe=me.length;ve<Fe;ve++)re[ve]=e.COLOR_ATTACHMENT0+ve;re.length=me.length,se=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,se=!0);se&&e.drawBuffers(re)}function ht(U){return C!==U?(e.useProgram(U),C=U,!0):!1}let Ke={[a.AddEquation]:e.FUNC_ADD,[a.SubtractEquation]:e.FUNC_SUBTRACT,[a.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};Ke[a.MinEquation]=e.MIN,Ke[a.MaxEquation]=e.MAX;let Ht={[a.ZeroFactor]:e.ZERO,[a.OneFactor]:e.ONE,[a.SrcColorFactor]:e.SRC_COLOR,[a.SrcAlphaFactor]:e.SRC_ALPHA,[a.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[a.DstColorFactor]:e.DST_COLOR,[a.DstAlphaFactor]:e.DST_ALPHA,[a.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[a.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[a.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[a.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[a.ConstantColorFactor]:e.CONSTANT_COLOR,[a.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[a.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[a.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function Et(U,J,re,se,me,ve,Fe,oe,ze,Le){if(U===a.NoBlending){u===!0&&(Oe(e.BLEND),u=!1);return}if(u===!1&&(_e(e.BLEND),u=!0),U!==a.CustomBlending){if(U!==p||Le!==S){if((m!==a.AddEquation||A!==a.AddEquation)&&(e.blendEquation(e.FUNC_ADD),m=a.AddEquation,A=a.AddEquation),Le)switch(U){case a.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case a.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case a.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case a.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,a.error)("WebGLState: Invalid blending: ",U);break}else switch(U){case a.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case a.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case a.SubtractiveBlending:(0,a.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a.MultiplyBlending:(0,a.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,a.error)("WebGLState: Invalid blending: ",U);break}w=null,x=null,R=null,c=null,v.set(0,0,0),E=0,p=U,S=Le}return}me=me||J,ve=ve||re,Fe=Fe||se,(J!==m||me!==A)&&(e.blendEquationSeparate(Ke[J],Ke[me]),m=J,A=me),(re!==w||se!==x||ve!==R||Fe!==c)&&(e.blendFuncSeparate(Ht[re],Ht[se],Ht[ve],Ht[Fe]),w=re,x=se,R=ve,c=Fe),(oe.equals(v)===!1||ze!==E)&&(e.blendColor(oe.r,oe.g,oe.b,ze),v.copy(oe),E=ze),p=U,S=!1}function Qt(U,J){U.side===a.DoubleSide?Oe(e.CULL_FACE):_e(e.CULL_FACE);let re=U.side===a.BackSide;J&&(re=!re),mt(re),U.blending===a.NormalBlending&&U.transparent===!1?Et(a.NoBlending):Et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let se=U.stencilWrite;l.setTest(se),se&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function mt(U){I!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),I=U)}function sn(U){U!==a.CullFaceNone?(_e(e.CULL_FACE),U!==F&&(U===a.CullFaceBack?e.cullFace(e.BACK):U===a.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),F=U}function Bt(U){U!==N&&(H&&e.lineWidth(U),N=U)}function Yt(U,J,re){U?(_e(e.POLYGON_OFFSET_FILL),(W!==J||z!==re)&&(W=J,z=re,o.getReversed()&&(J=-J,re=-re),e.polygonOffset(J,re))):Oe(e.POLYGON_OFFSET_FILL)}function Jt(U){U?_e(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function en(U){U===void 0&&(U=e.TEXTURE0+X-1),D!==U&&(e.activeTexture(U),D=U)}function V(U,J,re){re===void 0&&(D===null?re=e.TEXTURE0+X-1:re=D);let se=B[re];se===void 0&&(se={type:void 0,texture:void 0},B[re]=se),(se.type!==U||se.texture!==J)&&(D!==re&&(e.activeTexture(re),D=re),e.bindTexture(U,J||Pe[U]),se.type=U,se.texture=J)}function tn(){let U=B[D];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{e.compressedTexImage2D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function _t(){try{e.compressedTexImage3D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function fe(){try{e.texSubImage2D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function Lt(){try{e.texSubImage3D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function y(){try{e.texStorage2D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function g(){try{e.texStorage3D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function q(){try{e.texImage2D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function ae(){try{e.texImage3D(...arguments)}catch(U){(0,a.error)("WebGLState:",U)}}function ne(U){return P[U]!==void 0?P[U]:e.getParameter(U)}function le(U,J){P[U]!==J&&(e.pixelStorei(U,J),P[U]=J)}function de(U){G.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),G.copy(U))}function ee(U){ie.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),ie.copy(U))}function te(U,J){let re=T.get(J);re===void 0&&(re=new WeakMap,T.set(J,re));let se=re.get(U);se===void 0&&(se=e.getUniformBlockIndex(J,U.name),e.uniformBlockBinding(J,se,se),re.set(U,se))}function ce(U,J,re){let me=T.get(J).get(U);d[me]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,re),d[me]=re)}function be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),b={},P={},D=null,B={},M={},d={},L=new WeakMap,h=[],C=null,u=!1,p=null,m=null,w=null,x=null,A=null,R=null,c=null,v=new a.Color(0,0,0),E=0,S=!1,I=null,F=null,N=null,W=null,z=null,G.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:_e,disable:Oe,bindFramebuffer:At,getBoundFramebuffer:He,drawBuffers:Ye,useProgram:ht,setBlending:Et,setMaterial:Qt,setFlipSided:mt,setCullFace:sn,setLineWidth:Bt,setPolygonOffset:Yt,setScissorTest:Jt,activeTexture:en,bindTexture:V,unbindTexture:tn,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:q,texImage3D:ae,pixelStorei:le,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ce,texStorage2D:y,texStorage3D:g,texSubImage2D:fe,texSubImage3D:Lt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ge,scissor:de,viewport:ee,reset:be}}function Ru(e,n,t,i,r,s,o){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new a.Vector2,b=new WeakMap,P=new Set,M,L=new WeakMap,h=new Set,C=new FinalizationRegistry(y=>h.delete(y)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,g){return u?new OffscreenCanvas(y,g):(0,a.createElementNS)("canvas")}function m(y,g,q){let ae=1,ne=Ge(y);if((ne.width>q||ne.height>q)&&(ae=q/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let le=Math.floor(ae*ne.width),de=Math.floor(ae*ne.height);M===void 0&&(M=p(le,de));let ee=g?p(le,de):M;return ee.width=le,ee.height=de,ee.getContext("2d").drawImage(y,0,0,le,de),(0,a.warn)("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+le+"x"+de+")."),ee}else return"data"in y&&(0,a.warn)("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),y;return y}function w(y){return y.type===a.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function x(y){e.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?e.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(y,g,q,ae,ne,le=!1){if(y!==null){if(e[y]!==void 0)return e[y];(0,a.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let de;ae&&(de=n.get("EXT_texture_norm16"),de||(0,a.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=g;if(g===e.RED&&(q===e.FLOAT&&(ee=e.R32F),q===e.HALF_FLOAT&&(ee=e.R16F),q===e.UNSIGNED_BYTE&&(ee=e.R8),q===e.UNSIGNED_SHORT&&de&&(ee=de.R16_EXT),q===e.SHORT&&de&&(ee=de.R16_SNORM_EXT)),g===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(ee=e.R8UI),q===e.UNSIGNED_SHORT&&(ee=e.R16UI),q===e.UNSIGNED_INT&&(ee=e.R32UI),q===e.BYTE&&(ee=e.R8I),q===e.SHORT&&(ee=e.R16I),q===e.INT&&(ee=e.R32I)),g===e.RG&&(q===e.FLOAT&&(ee=e.RG32F),q===e.HALF_FLOAT&&(ee=e.RG16F),q===e.UNSIGNED_BYTE&&(ee=e.RG8),q===e.UNSIGNED_SHORT&&de&&(ee=de.RG16_EXT),q===e.SHORT&&de&&(ee=de.RG16_SNORM_EXT)),g===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(ee=e.RG8UI),q===e.UNSIGNED_SHORT&&(ee=e.RG16UI),q===e.UNSIGNED_INT&&(ee=e.RG32UI),q===e.BYTE&&(ee=e.RG8I),q===e.SHORT&&(ee=e.RG16I),q===e.INT&&(ee=e.RG32I)),g===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(ee=e.RGB8UI),q===e.UNSIGNED_SHORT&&(ee=e.RGB16UI),q===e.UNSIGNED_INT&&(ee=e.RGB32UI),q===e.BYTE&&(ee=e.RGB8I),q===e.SHORT&&(ee=e.RGB16I),q===e.INT&&(ee=e.RGB32I)),g===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(ee=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(ee=e.RGBA16UI),q===e.UNSIGNED_INT&&(ee=e.RGBA32UI),q===e.BYTE&&(ee=e.RGBA8I),q===e.SHORT&&(ee=e.RGBA16I),q===e.INT&&(ee=e.RGBA32I)),g===e.RGB&&(q===e.UNSIGNED_SHORT&&de&&(ee=de.RGB16_EXT),q===e.SHORT&&de&&(ee=de.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(ee=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(ee=e.R11F_G11F_B10F)),g===e.RGBA){let te=le?a.LinearTransfer:a.ColorManagement.getTransfer(ne);q===e.FLOAT&&(ee=e.RGBA32F),q===e.HALF_FLOAT&&(ee=e.RGBA16F),q===e.UNSIGNED_BYTE&&(ee=te===a.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&de&&(ee=de.RGBA16_EXT),q===e.SHORT&&de&&(ee=de.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(ee=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(ee=e.RGB5_A1)}return(ee===e.R16F||ee===e.R32F||ee===e.RG16F||ee===e.RG32F||ee===e.RGBA16F||ee===e.RGBA32F)&&n.get("EXT_color_buffer_float"),ee}function c(y,g){let q;return y?g===null||g===a.UnsignedIntType||g===a.UnsignedInt248Type?q=e.DEPTH24_STENCIL8:g===a.FloatType?q=e.DEPTH32F_STENCIL8:g===a.UnsignedShortType&&(q=e.DEPTH24_STENCIL8,(0,a.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===a.UnsignedIntType||g===a.UnsignedInt248Type?q=e.DEPTH_COMPONENT24:g===a.FloatType?q=e.DEPTH_COMPONENT32F:g===a.UnsignedShortType&&(q=e.DEPTH_COMPONENT16),q}function v(y,g){return w(y)===!0||y.isFramebufferTexture&&y.minFilter!==a.NearestFilter&&y.minFilter!==a.LinearFilter?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function E(y){let g=new WeakRef(y);i.get(y).__ref=g,h.add(g),C.register(y,g,g)}function S(y){let g=i.get(y).__ref;g!==void 0&&(h.delete(g),C.unregister(g))}function I(y){N(y.target)}function F(y){W(y.target)}function N(y){y.removeEventListener("dispose",I),S(y),X(y),y.isVideoTexture&&b.delete(y),y.isHTMLTexture&&P.delete(y)}function W(y){y.removeEventListener("dispose",F),S(y),j(y)}function z(){for(let y of h){let g=y.deref();g!==void 0&&(g.isRenderTarget===!0?W(g):N(g))}h.clear(),P.clear()}function X(y){let g=i.get(y);if(g.__webglInit===void 0)return;let q=y.source,ae=L.get(q);if(ae){let ne=ae[g.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(y),Object.keys(ae).length===0&&L.delete(q)}i.remove(y)}function H(y){let g=i.get(y);e.deleteTexture(g.__webglTexture);let q=y.source,ae=L.get(q);delete ae[g.__cacheKey],o.memory.textures--}function j(y){let g=i.get(y);g.__depthDisposeCallback&&g.__depthDisposeCallback();let q=y.depthTexture;if(q&&q.renderTarget===y&&N(q),y.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(g.__webglFramebuffer[ne]))for(let le=0;le<g.__webglFramebuffer[ne].length;le++)e.deleteFramebuffer(g.__webglFramebuffer[ne][le]);else e.deleteFramebuffer(g.__webglFramebuffer[ne]);g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer[ne])}else{if(Array.isArray(g.__webglFramebuffer))for(let ne=0;ne<g.__webglFramebuffer.length;ne++)e.deleteFramebuffer(g.__webglFramebuffer[ne]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&e.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let ne=0;ne<g.__webglColorRenderbuffer.length;ne++)g.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(g.__webglColorRenderbuffer[ne]);g.__webglDepthRenderbuffer&&e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let ae=y.textures;for(let ne=0,le=ae.length;ne<le;ne++){let de=i.get(ae[ne]);de.__webglTexture&&(e.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(ae[ne])}i.remove(y)}let Z=0;function D(){Z=0}function B(){return Z}function K(y){Z=y}function he(){let y=Z;return y>=r.maxTextures&&(0,a.warn)("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,y}function G(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.mipmapsAutoUpdate),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function ie(y,g){let q=i.get(y);if(y.isVideoTexture&&Lt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&q.__version!==y.version){let ae=y.image;if(ae===null)(0,a.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)(0,a.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(q,y,g);return}}else y.isExternalTexture&&(q.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+g)}function ge(y,g){let q=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&q.__version!==y.version){Et(q,y,g);return}else y.isExternalTexture&&(q.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+g)}function Pe(y,g){let q=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&q.__version!==y.version){Et(q,y,g);return}t.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+g)}function _e(y,g){let q=i.get(y);if(y.version>0&&q.__version!==y.version){Qt(q,y,g);return}t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+g)}let Oe={[a.RepeatWrapping]:e.REPEAT,[a.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[a.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},At={[a.NearestFilter]:e.NEAREST,[a.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[a.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[a.LinearFilter]:e.LINEAR,[a.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[a.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},He={[a.NeverCompare]:e.NEVER,[a.AlwaysCompare]:e.ALWAYS,[a.LessCompare]:e.LESS,[a.LessEqualCompare]:e.LEQUAL,[a.EqualCompare]:e.EQUAL,[a.GreaterEqualCompare]:e.GEQUAL,[a.GreaterCompare]:e.GREATER,[a.NotEqualCompare]:e.NOTEQUAL};function Ye(y,g){let q=g.magFilter,ae=g.minFilter;if(g.type===a.FloatType&&g.format!==a.DepthFormat&&g.format!==a.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((q!==a.NearestFilter||ae!==a.NearestFilter&&ae!==a.NearestMipmapNearestFilter)&&(0,a.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=a.NearestFilter,ae=ae!==a.NearestFilter&&ae!==a.LinearFilter&&g.mipmaps.length>0?a.NearestMipmapNearestFilter:a.NearestFilter),e.texParameteri(y,e.TEXTURE_WRAP_S,Oe[g.wrapS]),e.texParameteri(y,e.TEXTURE_WRAP_T,Oe[g.wrapT]),(y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY)&&e.texParameteri(y,e.TEXTURE_WRAP_R,Oe[g.wrapR]),e.texParameteri(y,e.TEXTURE_MAG_FILTER,At[q]),e.texParameteri(y,e.TEXTURE_MIN_FILTER,At[ae]),g.compareFunction&&(e.texParameteri(y,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(y,e.TEXTURE_COMPARE_FUNC,He[g.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===a.NearestFilter||g.minFilter!==a.NearestMipmapLinearFilter&&g.minFilter!==a.LinearMipmapLinearFilter||g.type===a.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let ne=n.get("EXT_texture_filter_anisotropic");e.texParameterf(y,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ht(y,g){let q=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",I),E(g));let ae=g.source,ne=L.get(ae);ne===void 0&&(ne={},L.set(ae,ne));let le=G(g);if(le!==y.__cacheKey){ne[le]===void 0&&(ne[le]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ne[le].usedTimes++;let de=ne[y.__cacheKey];de!==void 0&&(ne[y.__cacheKey].usedTimes--,de.usedTimes===0&&H(g)),y.__cacheKey=le,y.__webglTexture=ne[le].texture}return q}function Ke(y,g,q){return Math.floor(Math.floor(y/q)/g)}function Ht(y,g,q,ae){let le=y.updateRanges;if(le.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,q,ae,g.data);else{le.sort((be,U)=>be.start-U.start);let de=0;for(let be=1;be<le.length;be++){let U=le[de],J=le[be],re=U.start+U.count,se=Ke(J.start,g.width,4),me=Ke(U.start,g.width,4);J.start<=re+1&&se===me&&Ke(J.start+J.count-1,g.width,4)===se?U.count=Math.max(U.count,J.start+J.count-U.start):(++de,le[de]=J)}le.length=de+1;let ee=t.getParameter(e.UNPACK_ROW_LENGTH),te=t.getParameter(e.UNPACK_SKIP_PIXELS),ce=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let be=0,U=le.length;be<U;be++){let J=le[be],re=Math.floor(J.start/4),se=Math.ceil(J.count/4),me=re%g.width,ve=Math.floor(re/g.width),Fe=se,oe=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,me),t.pixelStorei(e.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(e.TEXTURE_2D,0,me,ve,Fe,oe,q,ae,g.data)}y.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,ee),t.pixelStorei(e.UNPACK_SKIP_PIXELS,te),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function Et(y,g,q){let ae=e.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),g.isData3DTexture&&(ae=e.TEXTURE_3D);let ne=ht(y,g),le=g.source;t.bindTexture(ae,y.__webglTexture,e.TEXTURE0+q);let de=i.get(le);if(le.version!==de.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+q),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let oe=a.ColorManagement.getPrimaries(a.ColorManagement.workingColorSpace),ze=g.colorSpace===a.NoColorSpace?null:a.ColorManagement.getPrimaries(g.colorSpace),Le=g.colorSpace===a.NoColorSpace||oe===ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment);let te=m(g.image,!1,r.maxTextureSize);te=Ne(g,te);let ce=s.convert(g.format,g.colorSpace),be=s.convert(g.type),U=R(g.internalFormat,ce,be,g.normalized,g.colorSpace,g.isVideoTexture);Ye(ae,g);let J,re=g.mipmaps,se=g.isVideoTexture!==!0,me=de.__version===void 0||ne===!0,ve=le.dataReady,Fe=v(g,te);if(g.isDepthTexture)U=c(g.format===a.DepthStencilFormat,g.type),me&&(se?t.texStorage2D(e.TEXTURE_2D,1,U,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,U,te.width,te.height,0,ce,be,null));else if(g.isDataTexture)if(re.length>0){se&&me&&t.texStorage2D(e.TEXTURE_2D,Fe,U,re[0].width,re[0].height);for(let oe=0,ze=re.length;oe<ze;oe++)J=re[oe],se?ve&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,J.width,J.height,ce,be,J.data):t.texImage2D(e.TEXTURE_2D,oe,U,J.width,J.height,0,ce,be,J.data);g.generateMipmaps=!1}else se?(me&&t.texStorage2D(e.TEXTURE_2D,Fe,U,te.width,te.height),ve&&Ht(g,te,ce,be)):t.texImage2D(e.TEXTURE_2D,0,U,te.width,te.height,0,ce,be,te.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){se&&me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,U,re[0].width,re[0].height,te.depth);for(let oe=0,ze=re.length;oe<ze;oe++)if(J=re[oe],g.format!==a.RGBAFormat)if(ce!==null)if(se){if(ve)if(g.layerUpdates.size>0){let Le=(0,a.getByteLength)(J.width,J.height,g.format,g.type);for(let xe of g.layerUpdates){let We=J.data.subarray(xe*Le/J.data.BYTES_PER_ELEMENT,(xe+1)*Le/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,xe,J.width,J.height,1,ce,We)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,te.depth,ce,J.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,U,J.width,J.height,te.depth,0,J.data,0,0);else(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ve&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,te.depth,ce,be,J.data):t.texImage3D(e.TEXTURE_2D_ARRAY,oe,U,J.width,J.height,te.depth,0,ce,be,J.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{se&&me&&t.texStorage2D(e.TEXTURE_2D,Fe,U,re[0].width,re[0].height);for(let oe=0,ze=re.length;oe<ze;oe++)J=re[oe],g.format!==a.RGBAFormat?ce!==null?se?ve&&t.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,J.width,J.height,ce,J.data):t.compressedTexImage2D(e.TEXTURE_2D,oe,U,J.width,J.height,0,J.data):(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ve&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,J.width,J.height,ce,be,J.data):t.texImage2D(e.TEXTURE_2D,oe,U,J.width,J.height,0,ce,be,J.data)}else if(g.isDataArrayTexture)if(se){if(me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,U,te.width,te.height,te.depth),ve)if(g.layerUpdates.size>0){let oe=(0,a.getByteLength)(te.width,te.height,g.format,g.type);for(let ze of g.layerUpdates){let Le=te.data.subarray(ze*oe/te.data.BYTES_PER_ELEMENT,(ze+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ze,te.width,te.height,1,ce,be,Le)}g.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,be,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,U,te.width,te.height,te.depth,0,ce,be,te.data);else if(g.isData3DTexture)se?(me&&t.texStorage3D(e.TEXTURE_3D,Fe,U,te.width,te.height,te.depth),ve&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,be,te.data)):t.texImage3D(e.TEXTURE_3D,0,U,te.width,te.height,te.depth,0,ce,be,te.data);else if(g.isFramebufferTexture){if(me)if(se)t.texStorage2D(e.TEXTURE_2D,Fe,U,te.width,te.height);else{let oe=te.width,ze=te.height;for(let Le=0;Le<Fe;Le++)t.texImage2D(e.TEXTURE_2D,Le,U,oe,ze,0,ce,be,null),oe>>=1,ze>>=1}}else if(g.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let oe=e.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==oe){oe.appendChild(te),P.add(g),oe.onpaint=We=>{let Ct=We.changedElements;for(let ln of P)Ct.includes(ln.image)&&(ln.needsUpdate=!0)},oe.requestPaint();return}let ze;try{ze=oe.getElementImageDefaultSize(te)}catch(We){if(We.name!=="InvalidStateError")throw We;oe.requestPaint();return}let Le=Math.ceil(ze.width),xe=Math.ceil(ze.height);if(Le===0||xe===0)return;(me||y.__width!==Le||y.__height!==xe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Le,xe,0,e.RGBA,e.UNSIGNED_BYTE,null),y.__width=Le,y.__height=xe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Le,height:xe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(se&&me){let oe=Ge(re[0]);t.texStorage2D(e.TEXTURE_2D,Fe,U,oe.width,oe.height)}for(let oe=0,ze=re.length;oe<ze;oe++)J=re[oe],se?ve&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,ce,be,J):t.texImage2D(e.TEXTURE_2D,oe,U,ce,be,J);g.generateMipmaps=!1}else if(se){if(me){let oe=Ge(te);t.texStorage2D(e.TEXTURE_2D,Fe,U,oe.width,oe.height)}ve&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,be,te)}else t.texImage2D(e.TEXTURE_2D,0,U,ce,be,te);w(g)&&g.mipmapsAutoUpdate===!0&&x(ae),de.__version=le.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Qt(y,g,q){if(g.image.length!==6)return;let ae=ht(y,g),ne=g.source;t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+q);let le=i.get(ne);if(ne.version!==le.__version||ae===!0){t.activeTexture(e.TEXTURE0+q);let de=a.ColorManagement.getPrimaries(a.ColorManagement.workingColorSpace),ee=g.colorSpace===a.NoColorSpace?null:a.ColorManagement.getPrimaries(g.colorSpace),te=g.colorSpace===a.NoColorSpace||de===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ce=g.isCompressedTexture||g.image[0].isCompressedTexture,be=g.image[0]&&g.image[0].isDataTexture,U=[];for(let xe=0;xe<6;xe++)!ce&&!be?U[xe]=m(g.image[xe],!0,r.maxCubemapSize):U[xe]=be?g.image[xe].image:g.image[xe],U[xe]=Ne(g,U[xe]);let J=U[0],re=s.convert(g.format,g.colorSpace),se=s.convert(g.type),me=R(g.internalFormat,re,se,g.normalized,g.colorSpace),ve=g.isVideoTexture!==!0,Fe=le.__version===void 0||ae===!0,oe=ne.dataReady,ze=v(g,J);Ye(e.TEXTURE_CUBE_MAP,g);let Le;if(g.isDepthTexture){if(me=c(g.format===a.DepthStencilFormat,g.type),Fe)if(ve)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,J.width,J.height,0,re,se,null)}else if(ce){ve&&Fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ze,me,J.width,J.height);for(let xe=0;xe<6;xe++){Le=U[xe].mipmaps;for(let We=0;We<Le.length;We++){let Ct=Le[We];g.format!==a.RGBAFormat?re!==null?ve?oe&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,Ct.width,Ct.height,re,Ct.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,me,Ct.width,Ct.height,0,Ct.data):(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,Ct.width,Ct.height,re,se,Ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,me,Ct.width,Ct.height,0,re,se,Ct.data)}}}else{if(Le=g.mipmaps,ve&&Fe){Le.length>0&&ze++;let xe=Ge(U[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ze,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(be){ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,U[xe].width,U[xe].height,re,se,U[xe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,U[xe].width,U[xe].height,0,re,se,U[xe].data);for(let We=0;We<Le.length;We++){let ln=Le[We].image[xe].image;ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,ln.width,ln.height,re,se,ln.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,me,ln.width,ln.height,0,re,se,ln.data)}}else{ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,re,se,U[xe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,re,se,U[xe]);for(let We=0;We<Le.length;We++){let Ct=Le[We];ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,re,se,Ct.image[xe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,me,re,se,Ct.image[xe])}}}w(g)&&g.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),le.__version=ne.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function mt(y,g,q,ae,ne,le){let de=s.convert(q.format,q.colorSpace),ee=s.convert(q.type),te=R(q.internalFormat,de,ee,q.normalized,q.colorSpace),ce=i.get(g),be=i.get(q);if(be.__renderTarget=g,!ce.__hasExternalTextures){let U=Math.max(1,g.width>>le),J=Math.max(1,g.height>>le);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,le,te,U,J,g.depth,0,de,ee,null):t.texImage2D(ne,le,te,U,J,0,de,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,y),fe(g)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,ne,be.__webglTexture,0,_t(g)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,ne,be.__webglTexture,le),t.bindFramebuffer(e.FRAMEBUFFER,null)}function sn(y,g,q){if(e.bindRenderbuffer(e.RENDERBUFFER,y),g.depthBuffer){let ae=g.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,le=c(g.stencilBuffer,ne),de=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(g)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(g),le,g.width,g.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(g),le,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,le,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,y)}else{let ae=g.textures;for(let ne=0;ne<ae.length;ne++){let le=ae[ne],de=s.convert(le.format,le.colorSpace),ee=s.convert(le.type),te=R(le.internalFormat,de,ee,le.normalized,le.colorSpace);fe(g)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(g),te,g.width,g.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(g),te,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,te,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(y,g,q){let ae=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(g.depthTexture);ne.__renderTarget=g;let le=ae?g.depthTexture.image[0]:g.depthTexture.image;(!ne.__webglTexture||le.width!==g.width||le.height!==g.height)&&(le.width=g.width,le.height=g.height,g.depthTexture.needsUpdate=!0),ae?_e(g.depthTexture,0):ie(g.depthTexture,0);let de=ne.__webglTexture,ee=_t(g),te=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,ce=g.depthTexture.format===a.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(g.depthTexture.format===a.DepthFormat)fe(g)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,te,de,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,ce,te,de,0);else if(g.depthTexture.format===a.DepthStencilFormat)fe(g)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,te,de,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,ce,te,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(y){let g=i.get(y),q=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let ae=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),ae){let ne=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),g.__depthDisposeCallback=ne}g.__boundDepthTexture=ae}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(q)for(let ae=0;ae<6;ae++)Bt(g.__webglFramebuffer[ae],y,ae);else y.texture.mipmaps.length>0?Bt(g.__webglFramebuffer[0],y,0):Bt(g.__webglFramebuffer,y,0);else if(q){g.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[ae]),g.__webglDepthbuffer[ae]===void 0)g.__webglDepthbuffer[ae]=e.createRenderbuffer(),sn(g.__webglDepthbuffer[ae],y,!1);else{let ne=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=g.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,le)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),sn(g.__webglDepthbuffer,y,!1);else{let ne=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,le)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(y,g,q){let ae=i.get(y);g!==void 0&&mt(ae.__webglFramebuffer,y,y.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&Yt(y)}function en(y){let g=y.texture,q=i.get(y),ae=i.get(g);y.addEventListener("dispose",F),E(y);let ne=y.textures,le=y.isWebGLCubeRenderTarget===!0,de=ne.length>1;if(de||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=g.version,o.memory.textures++),le){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(g.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let te=0;te<g.mipmaps.length;te++)q.__webglFramebuffer[ee][te]=e.createFramebuffer()}else q.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(g.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<g.mipmaps.length;ee++)q.__webglFramebuffer[ee]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(de)for(let ee=0,te=ne.length;ee<te;ee++){let ce=i.get(ne[ee]);ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture(),o.memory.textures++)}if(y.samples>0&&fe(y)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];q.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);let ce=s.convert(te.format,te.colorSpace),be=s.convert(te.type),U=R(te.internalFormat,ce,be,te.normalized,te.colorSpace,y.isXRRenderTarget===!0),J=_t(y);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,U,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),y.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),sn(q.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){t.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,g);for(let ee=0;ee<6;ee++)if(g.mipmaps.length>0)for(let te=0;te<g.mipmaps.length;te++)mt(q.__webglFramebuffer[ee][te],y,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else mt(q.__webglFramebuffer[ee],y,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(g)?x(e.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(de){for(let ee=0,te=ne.length;ee<te;ee++){let ce=ne[ee],be=i.get(ce),U=e.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(U=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(U,be.__webglTexture),Ye(U,ce),mt(q.__webglFramebuffer,y,ce,e.COLOR_ATTACHMENT0+ee,U,0),w(ce)&&x(U)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ee=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),Ye(ee,g),g.mipmaps.length>0)for(let te=0;te<g.mipmaps.length;te++)mt(q.__webglFramebuffer[te],y,g,e.COLOR_ATTACHMENT0,ee,te);else mt(q.__webglFramebuffer,y,g,e.COLOR_ATTACHMENT0,ee,0);w(g)?x(ee):g.mipmaps.length>0&&e.texParameteri(ee,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Yt(y)}function V(y){let g=y.textures;for(let q=0,ae=g.length;q<ae;q++){let ne=g[q];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let le=A(y),de=i.get(ne).__webglTexture;t.bindTexture(le,de),x(le),t.unbindTexture()}}}let tn=[];function gt(y){if(y.samples>0){if(fe(y)===!1){let g=y.textures,q=y.width,ae=y.height,ne=e.COLOR_BUFFER_BIT,le=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=i.get(y),ee=g.length>1;if(ee)for(let ce=0;ce<g.length;ce++)t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<g.length;ce++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let be=i.get(g[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,q,ae,0,0,q,ae,ne,e.NEAREST),d===!0&&(tn.length=0,tn.push(e.COLOR_ATTACHMENT0+ce),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&tn.push(le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let ce=0;ce<g.length;ce++){t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let be=i.get(g[ce]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,be,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&d){let g=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function _t(y){return Math.min(r.maxSamples,y.samples)}function fe(y){let g=i.get(y);return y.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Lt(y){let g=o.render.frame;b.get(y)!==g&&(b.set(y,g),y.update())}function Ne(y,g){let q=y.colorSpace,ae=y.format,ne=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||q!==a.LinearSRGBColorSpace&&q!==a.NoColorSpace&&(a.ColorManagement.getTransfer(q)===a.SRGBTransfer?(ae!==a.RGBAFormat||ne!==a.UnsignedByteType)&&(0,a.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,a.error)("WebGLTextures: Unsupported texture color space:",q)),g}function Ge(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(T.width=y.naturalWidth||y.width,T.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(T.width=y.displayWidth,T.height=y.displayHeight):(T.width=y.width,T.height=y.height),T}this.allocateTextureUnit=he,this.resetTextureUnits=D,this.getTextureUnits=B,this.setTextureUnits=K,this.setTexture2D=ie,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=_e,this.rebindTextures=Jt,this.setupRenderTarget=en,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=fe,this.dispose=z}function bu(e,n){function t(i,r=a.NoColorSpace){let s,o=a.ColorManagement.getTransfer(r);if(i===a.UnsignedByteType)return e.UNSIGNED_BYTE;if(i===a.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(i===a.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(i===a.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===a.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===a.ByteType)return e.BYTE;if(i===a.ShortType)return e.SHORT;if(i===a.UnsignedShortType)return e.UNSIGNED_SHORT;if(i===a.IntType)return e.INT;if(i===a.UnsignedIntType)return e.UNSIGNED_INT;if(i===a.FloatType)return e.FLOAT;if(i===a.HalfFloatType)return e.HALF_FLOAT;if(i===a.AlphaFormat)return e.ALPHA;if(i===a.RGBFormat)return e.RGB;if(i===a.RGBAFormat)return e.RGBA;if(i===a.DepthFormat)return e.DEPTH_COMPONENT;if(i===a.DepthStencilFormat)return e.DEPTH_STENCIL;if(i===a.RedFormat)return e.RED;if(i===a.RedIntegerFormat)return e.RED_INTEGER;if(i===a.RGFormat)return e.RG;if(i===a.RGIntegerFormat)return e.RG_INTEGER;if(i===a.RGBAIntegerFormat)return e.RGBA_INTEGER;if(i===a.RGB_S3TC_DXT1_Format||i===a.RGBA_S3TC_DXT1_Format||i===a.RGBA_S3TC_DXT3_Format||i===a.RGBA_S3TC_DXT5_Format)if(o===a.SRGBTransfer)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===a.RGB_S3TC_DXT1_Format)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT1_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT3_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===a.RGBA_S3TC_DXT5_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===a.RGB_S3TC_DXT1_Format)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT1_Format)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT3_Format)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===a.RGBA_S3TC_DXT5_Format)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===a.RGB_PVRTC_4BPPV1_Format||i===a.RGB_PVRTC_2BPPV1_Format||i===a.RGBA_PVRTC_4BPPV1_Format||i===a.RGBA_PVRTC_2BPPV1_Format)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===a.RGB_PVRTC_4BPPV1_Format)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===a.RGB_PVRTC_2BPPV1_Format)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===a.RGBA_PVRTC_4BPPV1_Format)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===a.RGBA_PVRTC_2BPPV1_Format)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===a.RGB_ETC1_Format||i===a.RGB_ETC2_Format||i===a.RGBA_ETC2_EAC_Format||i===a.R11_EAC_Format||i===a.SIGNED_R11_EAC_Format||i===a.RG11_EAC_Format||i===a.SIGNED_RG11_EAC_Format)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===a.RGB_ETC1_Format||i===a.RGB_ETC2_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===a.RGBA_ETC2_EAC_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===a.R11_EAC_Format)return s.COMPRESSED_R11_EAC;if(i===a.SIGNED_R11_EAC_Format)return s.COMPRESSED_SIGNED_R11_EAC;if(i===a.RG11_EAC_Format)return s.COMPRESSED_RG11_EAC;if(i===a.SIGNED_RG11_EAC_Format)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===a.RGBA_ASTC_4x4_Format||i===a.RGBA_ASTC_5x4_Format||i===a.RGBA_ASTC_5x5_Format||i===a.RGBA_ASTC_6x5_Format||i===a.RGBA_ASTC_6x6_Format||i===a.RGBA_ASTC_8x5_Format||i===a.RGBA_ASTC_8x6_Format||i===a.RGBA_ASTC_8x8_Format||i===a.RGBA_ASTC_10x5_Format||i===a.RGBA_ASTC_10x6_Format||i===a.RGBA_ASTC_10x8_Format||i===a.RGBA_ASTC_10x10_Format||i===a.RGBA_ASTC_12x10_Format||i===a.RGBA_ASTC_12x12_Format)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===a.RGBA_ASTC_4x4_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===a.RGBA_ASTC_5x4_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===a.RGBA_ASTC_5x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===a.RGBA_ASTC_6x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===a.RGBA_ASTC_6x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===a.RGBA_ASTC_8x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===a.RGBA_ASTC_8x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===a.RGBA_ASTC_8x8_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===a.RGBA_ASTC_10x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===a.RGBA_ASTC_10x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===a.RGBA_ASTC_10x8_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===a.RGBA_ASTC_10x10_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===a.RGBA_ASTC_12x10_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===a.RGBA_ASTC_12x12_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===a.RGBA_BPTC_Format||i===a.RGB_BPTC_SIGNED_Format||i===a.RGB_BPTC_UNSIGNED_Format)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===a.RGBA_BPTC_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===a.RGB_BPTC_SIGNED_Format)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===a.RGB_BPTC_UNSIGNED_Format)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===a.RED_RGTC1_Format||i===a.SIGNED_RED_RGTC1_Format||i===a.RED_GREEN_RGTC2_Format||i===a.SIGNED_RED_GREEN_RGTC2_Format)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===a.RED_RGTC1_Format)return s.COMPRESSED_RED_RGTC1_EXT;if(i===a.SIGNED_RED_RGTC1_Format)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===a.RED_GREEN_RGTC2_Format)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===a.SIGNED_RED_GREEN_RGTC2_Format)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===a.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var Au=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wu=`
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

}`,Na=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new a.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new a.ShaderMaterial({vertexShader:Au,fragmentShader:wu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new a.Mesh(new a.PlaneGeometry(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fa=class extends a.EventDispatcher{constructor(n,t){super();let i=this,r=null,s=1,o=null,l="local-floor",d=1,T=null,b=null,P=null,M=null,L=null,h=null,C=typeof XRWebGLBinding<"u",u=new Na,p={},m=t.getContextAttributes(),w=null,x=null,A=[],R=[],c=new a.Vector2,v=null,E=null,S=new a.PerspectiveCamera;S.viewport=new a.Vector4;let I=new a.PerspectiveCamera;I.viewport=new a.Vector4;let F=[S,I],N=new a.ArrayCamera,W=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=A[G];return ie===void 0&&(ie=new a.WebXRController,A[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=A[G];return ie===void 0&&(ie=new a.WebXRController,A[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=A[G];return ie===void 0&&(ie=new a.WebXRController,A[G]=ie),ie.getHandSpace()};function X(G){let ie=R.indexOf(G.inputSource);if(ie===-1)return;let ge=A[ie];ge!==void 0&&(ge.update(G.inputSource,G.frame,T||o),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",j);for(let G=0;G<A.length;G++){let ie=R[G];ie!==null&&(R[G]=null,A[G].disconnect(ie))}W=null,z=null,u.reset();for(let G in p)delete p[G];if(n.setRenderTarget(w),L=null,M=null,P=null,r=null,x=null,he.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(c.width,c.height,!1),E!==null){let G=E.camera;G.fov=E.fov,G.zoom=E.zoom,G.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&(0,a.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,i.isPresenting===!0&&(0,a.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||o},this.setReferenceSpace=function(G){T=G},this.getBaseLayer=function(){return M!==null?M:L},this.getBinding=function(){return P===null&&C&&(P=new XRWebGLBinding(r,t)),P},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(w=n.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(c),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?a.DepthStencilFormat:a.DepthFormat,Pe=m.stencil?a.UnsignedInt248Type:a.UnsignedIntType);let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};P=this.getBinding(),M=P.createProjectionLayer(Oe),r.updateRenderState({layers:[M]}),n.setPixelRatio(1),n.setSize(M.textureWidth,M.textureHeight,!1),x=new a.WebGLRenderTarget(M.textureWidth,M.textureHeight,{format:a.RGBAFormat,type:a.UnsignedByteType,depthTexture:new a.DepthTexture(M.textureWidth,M.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:n.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}else{let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};L=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:L}),n.setPixelRatio(1),n.setSize(L.framebufferWidth,L.framebufferHeight,!1),x=new a.WebGLRenderTarget(L.framebufferWidth,L.framebufferHeight,{format:a.RGBAFormat,type:a.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1,storeMultisampledDepthBuffer:L.ignoreDepthValues===!1,storeMultisampledStencilBuffer:L.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(d),T=null,o=await r.requestReferenceSpace(l),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function j(G){for(let ie=0;ie<G.removed.length;ie++){let ge=G.removed[ie],Pe=R.indexOf(ge);Pe>=0&&(R[Pe]=null,A[Pe].disconnect(ge))}for(let ie=0;ie<G.added.length;ie++){let ge=G.added[ie],Pe=R.indexOf(ge);if(Pe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=R.length){R.push(ge),Pe=Oe;break}else if(R[Oe]===null){R[Oe]=ge,Pe=Oe;break}if(Pe===-1)break}let _e=A[Pe];_e&&_e.connect(ge)}}function Z(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let ie=G.near,ge=G.far;u.texture!==null&&(u.depthNear>0&&(ie=u.depthNear),u.depthFar>0&&(ge=u.depthFar)),N.near=I.near=S.near=ie,N.far=I.far=S.far=ge,(W!==N.near||z!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,z=N.far),N.layers.mask=G.layers.mask|6,S.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Pe=G.parent,_e=N.cameras;Z(N,Pe);for(let Oe=0;Oe<_e.length;Oe++)Z(_e[Oe],Pe);N.projectionMatrix.copy(S.projectionMatrix),N.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&G.isPerspectiveCamera&&(E={camera:G,fov:G.fov,zoom:G.zoom}),D(G,N,Pe)};function D(G,ie,ge){ge===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=a.RAD2DEG*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(M===null&&L===null))return d},this.setFoveation=function(G){d=G,M!==null&&(M.fixedFoveation=G),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(N)},this.getCameraTexture=function(G){return p[G]};let B=null;function K(G,ie){if(b=ie.getViewerPose(T||o),h=ie,b!==null){let ge=b.views;L!==null&&(n.setRenderTargetFramebuffer(x,L.framebuffer),n.setRenderTarget(x));let Pe=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,Pe=!0);for(let He=0;He<ge.length;He++){let Ye=ge[He],ht=null;if(L!==null)ht=L.getViewport(Ye);else{let Ht=P.getViewSubImage(M,Ye);ht=Ht.viewport,He===0&&(n.setRenderTargetTextures(x,Ht.colorTexture,Ht.depthStencilTexture),n.setRenderTarget(x))}let Ke=F[He];Ke===void 0&&(Ke=new a.PerspectiveCamera,Ke.layers.enable(He),Ke.viewport=new a.Vector4,F[He]=Ke),Ke.matrix.fromArray(Ye.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ye.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ht.x,ht.y,ht.width,ht.height),He===0&&(N.matrix.copy(Ke.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pe===!0&&N.cameras.push(Ke)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){P=i.getBinding();let He=P.getDepthInformation(ge[0]);He&&He.isValid&&He.texture&&u.init(He,r.renderState)}if(_e&&_e.includes("camera-access")&&C){n.state.unbindTexture(),P=i.getBinding();for(let He=0;He<ge.length;He++){let Ye=ge[He].camera;if(Ye){let ht=p[Ye];ht||(ht=new a.ExternalTexture,p[Ye]=ht);let Ke=P.getCameraImage(Ye);ht.sourceTexture=Ke}}}}for(let ge=0;ge<A.length;ge++){let Pe=R[ge],_e=A[ge];Pe!==null&&_e!==void 0&&_e.update(Pe,ie,T||o)}B&&B(G,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),h=null}let he=new po;he.setAnimationLoop(K),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}},yu=new a.Matrix4,To=new a.Matrix3;To.set(-1,0,0,0,1,0,0,0,1);function Cu(e,n){function t(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function i(u,p){p.color.getRGB(u.fogColor.value,(0,a.getUnlitUniformColorSpace)(e)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function r(u,p,m,w,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(u,p):p.isMeshLambertMaterial?(s(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(u,p),P(u,p)):p.isMeshPhongMaterial?(s(u,p),b(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(u,p),M(u,p),p.isMeshPhysicalMaterial&&L(u,p,x)):p.isMeshMatcapMaterial?(s(u,p),h(u,p)):p.isMeshDepthMaterial?s(u,p):p.isMeshDistanceMaterial?(s(u,p),C(u,p)):p.isMeshNormalMaterial?s(u,p):p.isLineBasicMaterial?(o(u,p),p.isLineDashedMaterial&&l(u,p)):p.isPointsMaterial?d(u,p,m,w):p.isSpriteMaterial?T(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,t(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===a.BackSide&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,t(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===a.BackSide&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,t(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,t(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let m=n.get(p),w=m.envMap,x=m.envMapRotation;w&&(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(yu.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(To),u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,u.aoMapTransform))}function o(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform))}function l(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function d(u,p,m,w){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*m,u.scale.value=w*.5,p.map&&(u.map.value=p.map,t(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function T(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function b(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function P(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function M(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function L(u,p,m){u.ior.value=p.ior,p.diffuseRoughness>0&&(u.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===a.BackSide&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.retroreflectivity>0&&(u.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=m.texture,u.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,u.specularIntensityMapTransform))}function h(u,p){p.matcap&&(u.matcap.value=p.matcap)}function C(u,p){let m=n.get(p).light;u.referencePosition.value.setFromMatrixPosition(m.matrixWorld),u.nearDistance.value=m.shadow.camera.near,u.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Lu(e,n,t,i){let r={},s={};function o(m,w){let x=w.program;i.uniformBlockBinding(m,x,r[m.id])}function l(m,w){let x=r[m.id];x===void 0&&(h(m),x=d(m),r[m.id]=x,m.addEventListener("dispose",u));let A=w.program;i.updateUBOMapping(m,A);let R=n.render.frame;s[m.id]!==R&&(T(m),s[m.id]=R)}function d(m){let w=e.createBuffer(),x=m.__size,A=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,x,A),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function T(m){let w=r[m.id],x=m.uniforms,A=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let R=0,c=x.length;R<c;R++){let v=x[R];if(Array.isArray(v))for(let E=0,S=v.length;E<S;E++)b(v[E],R,E,A);else b(v,R,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function b(m,w,x,A){if(M(m,w,x,A)===!0){let R=m.__offset,c=m.value;if(Array.isArray(c)){let v=0;for(let E=0;E<c.length;E++){let S=c[E],I=C(S,!0);P(S,m.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else P(c,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,m.__data)}}function P(m,w,x){typeof m=="number"||typeof m=="boolean"?w[x]=m:m.isMatrix3?(w[x]=m.elements[0],w[x+1]=m.elements[1],w[x+2]=m.elements[2],w[x+3]=0,w[x+4]=m.elements[3],w[x+5]=m.elements[4],w[x+6]=m.elements[5],w[x+7]=0,w[x+8]=m.elements[6],w[x+9]=m.elements[7],w[x+10]=m.elements[8],w[x+11]=0):ArrayBuffer.isView(m)?w.set(m.subarray(0,w.length-x),x):m.toArray(w,x)}function M(m,w,x,A){let R=m.value,c=w+"_"+x;if(Array.isArray(R)){A[c]===void 0&&(A[c]=[]);let v=A[c],E=!1;for(let S=0;S<R.length;S++)L(R[S],v,S)===!0&&(E=!0);return E}return L(R,A,c)}function L(m,w,x){if(w[x]===void 0)return typeof m=="number"||typeof m=="boolean"?w[x]=m:ArrayBuffer.isView(m)?w[x]=m.slice():w[x]=m.clone(),!0;{let A=w[x];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return w[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function h(m){let w=m.uniforms,x=0,A=16;for(let c=0,v=w.length;c<v;c++){let E=Array.isArray(w[c])?w[c]:[w[c]];for(let S=0,I=E.length;S<I;S++){let F=E[S],N=Array.isArray(F.value)?F.value:[F.value],W=Array.isArray(w[c])||Array.isArray(F.value),z=x;for(let H=0,j=N.length;H<j;H++){let Z=N[H],D=C(Z,W),B=x%A,K=B%D.boundary,he=B+K;x+=K,he!==0&&A-he<D.storage&&(x+=A-he),H===0&&(z=x),x+=D.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((x-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let R=x%A;return R>0&&(x+=A-R),m.__size=x,m.__cache={},this}function C(m,w){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?(0,a.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):(0,a.warn)("WebGLRenderer: Unsupported uniform value type.",m),w===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function u(m){let w=m.target;w.removeEventListener("dispose",u),e.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let m in r)e.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:l,dispose:p}}var Pu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function Du(){return Tn===null&&(Tn=new a.DataTexture(Pu,16,16,a.RGFormat,a.HalfFloatType),Tn.name="DFG_LUT",Tn.minFilter=a.LinearFilter,Tn.magFilter=a.LinearFilter,Tn.wrapS=a.ClampToEdgeWrapping,Tn.wrapT=a.ClampToEdgeWrapping,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var Wi=class{constructor(n={}){let{canvas:t=(0,a.createCanvasElement)(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:T=!1,powerPreference:b="default",failIfMajorPerformanceCaveat:P=!1,reversedDepthBuffer:M=!1,outputBufferType:L=a.UnsignedByteType}=n;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let C=L,u=new Set([a.RGBAIntegerFormat,a.RGIntegerFormat,a.RedIntegerFormat]),p=new Set([a.UnsignedByteType,a.UnsignedIntType,a.UnsignedShortType,a.UnsignedInt248Type,a.UnsignedShort4444Type,a.UnsignedShort5551Type]),m=new Uint32Array(4),w=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,R=null,c=[],v=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=a.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1,F=null,N=null,W=null,z=null;this._outputColorSpace=a.SRGBColorSpace;let X=0,H=0,j=null,Z=-1,D=null,B=new a.Vector4,K=new a.Vector4,he=null,G=new a.Color(0),ie=0,ge=t.width,Pe=t.height,_e=1,Oe=null,At=null,He=new a.Vector4(0,0,ge,Pe),Ye=new a.Vector4(0,0,ge,Pe),ht=!1,Ke=new a.Frustum,Ht=new a.FrustumArray,Et=!1,Qt=!1,mt=new a.Matrix4,sn=new a.Vector3,Bt=new a.Vector4,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function en(){return j===null?_e:1}let V=i;function tn(_,k){return t.getContext(_,k)}let gt,_t,fe,Lt,Ne,Ge,y,g,q,ae,ne,le,de,ee,te,ce,be,U,J,re,se,me,ve;try{let _={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:T,powerPreference:b,failIfMajorPerformanceCaveat:P};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${a.REVISION}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let k="webgl2";if(V=tn(k,_),V===null)throw tn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(_){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),(0,a.error)("WebGLRenderer: "+_.message),_}function Fe(){gt=new zf(V),gt.init(),se=new bu(V,gt),_t=new Df(V,gt,n,se),fe=new Tu(V,gt),_t.reversedDepthBuffer&&M&&fe.buffers.depth.setReversed(!0),N=V.createFramebuffer(),W=V.createFramebuffer(),z=V.createFramebuffer(),Lt=new qf(V),Ne=new cu,Ge=new Ru(V,gt,fe,Ne,_t,se,Lt),y=new Vf(S),g=new Ws(V),me=new Lf(V,g),q=new Wf(V,g,Lt,me),ae=new Kf(V,q,g,me,Lt),U=new Yf(V,_t,Ge),te=new If(Ne),ne=new lu(S,y,gt,_t,me,te),le=new Cu(S,Ne),de=new du,ee=new _u(gt),be=new Cf(S,y,fe,ae,h,d),ce=new Su(S,ae,_t),ve=new Lu(V,Lt,_t,fe),J=new Pf(V,gt,Lt),re=new Xf(V,gt,Lt),Lt.programs=ne.programs,S.capabilities=_t,S.extensions=gt,S.properties=Ne,S.renderLists=de,S.shadowMap=ce,S.state=fe,S.info=Lt}C!==a.UnsignedByteType&&(E=new Zf(C,t.width,t.height,l,r,s));let oe=new Fa(S,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let _=gt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=gt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(_){_===void 0||_===_e||(_e=_,this.setSize(ge,Pe,!1))},this.getSize=function(_){return _.set(ge,Pe)},this.setSize=function(_,k,Q=!0){if(oe.isPresenting){(0,a.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=_,Pe=k,t.width=Math.floor(_*_e),t.height=Math.floor(k*_e),Q===!0&&(t.style.width=_+"px",t.style.height=k+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,_,k)},this.getDrawingBufferSize=function(_){return _.set(ge*_e,Pe*_e).floor()},this.setDrawingBufferSize=function(_,k,Q){ge=_,Pe=k,_e=Q,t.width=Math.floor(_*Q),t.height=Math.floor(k*Q),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,_,k)},this.setEffects=function(_){if(C===a.UnsignedByteType){(0,a.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let k=0;k<_.length;k++)if(_[k].isOutputPass===!0){(0,a.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(B)},this.getViewport=function(_){return _.copy(He)},this.setViewport=function(_,k,Q,Y){_.isVector4?He.set(_.x,_.y,_.z,_.w):He.set(_,k,Q,Y),fe.viewport(B.copy(He).multiplyScalar(en()).round())},this.getScissor=function(_){return _.copy(Ye)},this.setScissor=function(_,k,Q,Y){_.isVector4?Ye.set(_.x,_.y,_.z,_.w):Ye.set(_,k,Q,Y),fe.scissor(K.copy(Ye).multiplyScalar(en()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(_){fe.setScissorTest(ht=_)},this.setOpaqueSort=function(_){Oe=_},this.setTransparentSort=function(_){At=_},this.getClearColor=function(_){return _.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(_=!0,k=!0,Q=!0){let Y=0;if(_){let $=!1;if(j!==null){let ue=j.texture.format;$=u.has(ue)}if($){let ue=j.texture.type,Ae=p.has(ue),pe=be.getClearColor(),Se=be.getClearAlpha(),De=pe.r,Be=pe.g,$e=pe.b;Ae?(m[0]=De,m[1]=Be,m[2]=$e,m[3]=Se,V.clearBufferuiv(V.COLOR,0,m)):(w[0]=De,w[1]=Be,w[2]=$e,w[3]=Se,V.clearBufferiv(V.COLOR,0,w))}else Y|=V.COLOR_BUFFER_BIT}k&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),F=_},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),E!==null&&E.dispose(),be.dispose(),de.dispose(),ee.dispose(),Ge.dispose(),Ne.dispose(),y.dispose(),ae.dispose(),q.dispose(),me.dispose(),ve.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Dr),oe.removeEventListener("sessionend",Ir),$n.stop()};function ze(_){_.preventDefault(),(0,a.log)("WebGLRenderer: Context Lost."),I=!0}function Le(){(0,a.log)("WebGLRenderer: Context Restored."),I=!1;let _=Lt.autoReset,k=ce.enabled,Q=ce.autoUpdate,Y=ce.needsUpdate,$=ce.type;Fe(),Lt.autoReset=_,ce.enabled=k,ce.autoUpdate=Q,ce.needsUpdate=Y,ce.type=$}function xe(_){(0,a.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function We(_){let k=_.target;k.removeEventListener("dispose",We),Ct(k)}function Ct(_){ln(_),Ne.remove(_)}function ln(_){let k=Ne.get(_).programs;k!==void 0&&(k.forEach(function(Q){ne.releaseProgram(Q)}),(_.isShaderMaterial||_.isNodeMaterial)&&ne.releaseShaderCache(_))}this.renderBufferDirect=function(_,k,Q,Y,$,ue){k===null&&(k=Yt);let Ae=$.isMesh&&$.matrixWorld.determinantAffine()<0,pe=Us(_,k,Q,Y,$);fe.setMaterial(Y,Ae);let Se=Q.index,De=1;if(Y.wireframe===!0){if(Se=q.getWireframeAttribute(Q),Se===void 0)return;De=2}let Be=Q.drawRange,$e=Q.attributes.position,ye=Be.start*De,qe=(Be.start+Be.count)*De;ue!==null&&(ye=Math.max(ye,ue.start*De),qe=Math.min(qe,(ue.start+ue.count)*De)),Se!==null?(ye=Math.max(ye,0),qe=Math.min(qe,Se.count)):$e!=null&&(ye=Math.max(ye,0),qe=Math.min(qe,$e.count));let St=qe-ye;if(St<0||St===1/0)return;me.setup($,Y,pe,Q,Se);let st,rt=J;if(Se!==null&&(st=g.get(Se),rt=re,rt.setIndex(st)),$.isMesh)Y.wireframe===!0?(fe.setLineWidth(Y.wireframeLinewidth*en()),rt.setMode(V.LINES)):rt.setMode(V.TRIANGLES);else if($.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),fe.setLineWidth(Gt*en()),$.isLineSegments?rt.setMode(V.LINES):$.isLineLoop?rt.setMode(V.LINE_LOOP):rt.setMode(V.LINE_STRIP)}else $.isPoints?rt.setMode(V.POINTS):$.isSprite&&rt.setMode(V.TRIANGLES);if($.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Gt=$._multiDrawStarts,we=$._multiDrawCounts,zt=$._multiDrawCount,it=Se?g.get(Se).bytesPerElement:1,Zn=Ne.get(Y).currentProgram.getUniforms();for(let kt=0;kt<zt;kt++)Zn.setValue(V,"_gl_DrawID",kt),rt.render(Gt[kt]/it,we[kt])}else if($.isInstancedMesh)rt.renderInstances(ye,St,$.count);else if(Q.isInstancedBufferGeometry){let Gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,we=Math.min(Q.instanceCount,Gt);rt.renderInstances(ye,St,we)}else rt.render(ye,St)};function Pr(_,k,Q,Y){F!==null&&_.isNodeMaterial&&F.setObject(Y,_),Et===!0&&te.setState(_,Q,!1),_.transparent===!0&&_.side===a.DoubleSide&&_.forceSinglePass===!1?(_.side=a.BackSide,_.needsUpdate=!0,gi(_,k,Y),_.side=a.FrontSide,_.needsUpdate=!0,gi(_,k,Y),_.side=a.DoubleSide):gi(_,k,Y)}this.compile=function(_,k,Q=null){Q===null&&(Q=_),F!==null&&F.renderStart(_,k,Q),R=ee.get(Q),R.init(k),v.push(R),Q.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),_!==Q&&_.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),Qt=this.localClippingEnabled,Et=te.init(this.clippingPlanes,Qt),Et===!0&&te.setGlobalState(this.clippingPlanes,k),F!==null&&ce.render(R.state.shadowsArray,Q,k);let Y=new Set;return _.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ue=$.material;if(ue)if(Array.isArray(ue))for(let Ae=0;Ae<ue.length;Ae++){let pe=ue[Ae];Pr(pe,Q,k,$),Y.add(pe)}else Pr(ue,Q,k,$),Y.add(ue)}),R=v.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(_,k,Q=null){let Y=this.compile(_,k,Q);return new Promise($=>{function ue(){if(Y.forEach(function(Ae){let Se=Ne.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&Y.delete(Ae)}),Y.size===0){$(_);return}setTimeout(ue,10)}gt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ta=null;function Ds(_){Ta&&Ta(_)}function Dr(){$n.stop()}function Ir(){$n.start()}let $n=new po;$n.setAnimationLoop(Ds),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(_){Ta=_,oe.setAnimationLoop(_),_===null?$n.stop():$n.start()},oe.addEventListener("sessionstart",Dr),oe.addEventListener("sessionend",Ir),this.render=function(_,k){if(k!==void 0&&k.isCamera!==!0){(0,a.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(_,k);let Q=oe.enabled===!0&&oe.isPresenting===!0,Y=E!==null&&(j===null||Q)&&E.begin(S,j);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,k,j),R=ee.get(_,v.length),R.init(k),R.state.textureUnits=Ge.getTextureUnits(),v.push(R),mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ht.setFromArrayCamera(k):Ke.setFromProjectionMatrix(mt,a.WebGLCoordinateSystem,k.reversedDepth),Qt=this.localClippingEnabled,Et=te.init(this.clippingPlanes,Qt),A=de.get(_,c.length),A.init(),c.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ae=S.xr.getDepthSensingMesh();Ae!==null&&Ra(Ae,k,-1/0,S.sortObjects)}Ra(_,k,0,S.sortObjects),A.finish(),F!==null&&F.updateLights(R.state.lightsArray),S.sortObjects===!0&&A.sort(Oe,At),Jt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Jt&&be.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),Et===!0&&te.beginShadows();let $=R.state.shadowsArray;if(ce.render($,_,k),Et===!0&&te.endShadows(),(Y&&E.hasRenderPass())===!1){let Ae=A.opaque,pe=A.transmissive;if(R.setupLights(),k.isArrayCamera){let Se=k.cameras;if(pe.length>0)for(let De=0,Be=Se.length;De<Be;De++){let $e=Se[De];Nr(Ae,pe,_,$e)}Jt&&be.render(_);for(let De=0,Be=Se.length;De<Be;De++){let $e=Se[De];Ur(A,_,$e,$e.viewport)}}else pe.length>0&&Nr(Ae,pe,_,k),Jt&&be.render(_),Ur(A,_,k)}j!==null&&H===0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j)),Y&&E.end(S),_.isScene===!0&&_.onAfterRender(S,_,k),me.resetDefaultState(),Z=-1,D=null,v.pop(),v.length>0?(R=v[v.length-1],Ge.setTextureUnits(R.state.textureUnits),Et===!0&&te.setGlobalState(S.clippingPlanes,R.state.camera)):R=null,c.pop(),c.length>0?A=c[c.length-1]:A=null,F!==null&&F.renderEnd()};function Ra(_,k,Q,Y){if(_.visible===!1)return;if(_.layers.test(k.layers)){if(_.isGroup)Q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(k);else if(_.isLight)R.pushLight(_),_.castShadow&&R.pushShadow(_);else if(_.isSprite){let Ae=k.isArrayCamera?Ht:Ke;if(!_.frustumCulled||_.intersectsFrustum(Ae)){Y&&Bt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(mt);let pe=ae.update(_),Se=_.material;Se.visible&&A.push(_,pe,Se,Q,Bt.z,null,k)}}else if(_.isMesh||_.isLine||_.isPoints){let Ae=k.isArrayCamera?Ht:Ke;if(!_.frustumCulled||_.intersectsFrustum(Ae)){let pe=ae.update(_),Se=_.material;if(Y&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Bt.copy(_.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Bt.copy(pe.boundingSphere.center)),Bt.applyMatrix4(_.matrixWorld).applyMatrix4(mt)),Array.isArray(Se)){let De=pe.groups;for(let Be=0,$e=De.length;Be<$e;Be++){let ye=De[Be],qe=Se[ye.materialIndex];qe&&qe.visible&&A.push(_,pe,qe,Q,Bt.z,ye,k)}}else Se.visible&&A.push(_,pe,Se,Q,Bt.z,null,k)}}}let ue=_.children;for(let Ae=0,pe=ue.length;Ae<pe;Ae++)Ra(ue[Ae],k,Q,Y)}function Ur(_,k,Q,Y){let{opaque:$,transmissive:ue,transparent:Ae}=_;R.setupLightsView(Q),Et===!0&&te.setGlobalState(S.clippingPlanes,Q),Y&&fe.viewport(B.copy(Y)),$.length>0&&Hi($,k,Q),ue.length>0&&Hi(ue,k,Q),Ae.length>0&&Hi(Ae,k,Q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Nr(_,k,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Y.id]===void 0){let ye=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Y.id]=new a.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:ye?a.HalfFloatType:a.UnsignedByteType,minFilter:a.LinearMipmapLinearFilter,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.ColorManagement.workingColorSpace})}let ue=R.state.transmissionRenderTarget[Y.id],Ae=Y.viewport||B;ue.setSize(Ae.z*S.transmissionResolutionScale,Ae.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),Se=S.getActiveCubeFace(),De=S.getActiveMipmapLevel();S.setRenderTarget(ue),S.getClearColor(G),ie=S.getClearAlpha(),ie<1&&S.setClearColor(16777215,.5),S.clear(),Jt&&be.render(Q);let Be=S.toneMapping;S.toneMapping=a.NoToneMapping;let $e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),R.setupLightsView(Y),Et===!0&&te.setGlobalState(S.clippingPlanes,Y),Hi(_,Q,Y),Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let qe=0,St=k.length;qe<St;qe++){let st=k[qe],{object:rt,geometry:Gt,material:we,group:zt}=st;if(we.side===a.DoubleSide&&rt.layers.test(Y.layers)){let it=we.side;we.side=a.BackSide,we.needsUpdate=!0,Fr(rt,Q,Y,Gt,we,zt),we.side=it,we.needsUpdate=!0,ye=!0}}ye===!0&&(Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue))}S.setRenderTarget(pe,Se,De),S.setClearColor(G,ie),$e!==void 0&&(Y.viewport=$e),S.toneMapping=Be}function Hi(_,k,Q){let Y=k.isScene===!0?k.overrideMaterial:null;for(let $=0,ue=_.length;$<ue;$++){let Ae=_[$],{object:pe,geometry:Se,group:De}=Ae,Be=Ae.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),pe.layers.test(Q.layers)&&Fr(pe,k,Q,Se,Be,De)}}function Fr(_,k,Q,Y,$,ue){F!==null&&$.isNodeMaterial&&F.setObject(_,$),_.onBeforeRender(S,k,Q,Y,$,ue),_.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),$.onBeforeRender(S,k,Q,Y,_,ue),$.transparent===!0&&$.side===a.DoubleSide&&$.forceSinglePass===!1?($.side=a.BackSide,$.needsUpdate=!0,S.renderBufferDirect(Q,k,Y,$,_,ue),$.side=a.FrontSide,$.needsUpdate=!0,S.renderBufferDirect(Q,k,Y,$,_,ue),$.side=a.DoubleSide):S.renderBufferDirect(Q,k,Y,$,_,ue),_.onAfterRender(S,k,Q,Y,$,ue)}function Or(_){let k=0;for(let Q of _)Q.texture!==null&&k++;return k}function gi(_,k,Q){k.isScene!==!0&&(k=Yt);let Y=Ne.get(_),$=R.state.lights,ue=R.state.shadowsArray,Ae=$.state.version,pe=ne.getParameters(_,$.state,ue,k,Q,R.state.lightProbeGridArray),Se=ne.getProgramCacheKey(pe),De=Y.programs;Y.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Be=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;Y.envMap=y.get(_.envMap||Y.environment,Be),Y.envMapRotation=Y.environment!==null&&_.envMap===null?k.environmentRotation:_.envMapRotation,De===void 0&&(_.addEventListener("dispose",We),De=new Map,Y.programs=De,Y.programVariants=new Map);let $e=De.get(Se);if($e!==void 0){if(Y.currentProgram===$e&&Y.lightsStateVersion===Ae)return Br(_,pe),$e}else pe.uniforms=ne.getUniforms(_),F!==null&&_.isNodeMaterial&&F.build(_,Q,pe),_.onBeforeCompile(pe,S),$e=ne.acquireProgram(pe,Se),De.set(Se,$e),Y.uniforms=pe.uniforms;let ye=Y.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ye.clippingPlanes=te.uniform),Br(_,pe),Y.needsLights=Fs(_),Y.lightsStateVersion=Ae,Y.needsLights&&(ye.ambientLightColor.value=$.state.ambient,ye.sunLights.value=$.state.sun,ye.sunLightShadows.value=$.state.sunShadow,ye.directionalLights.value=$.state.directional,ye.directionalLightShadows.value=$.state.directionalShadow,ye.spotLights.value=$.state.spot,ye.spotLightShadows.value=$.state.spotShadow,ye.rectAreaLights.value=$.state.rectArea,ye.ltc_1.value=$.state.rectAreaLTC1,ye.ltc_2.value=$.state.rectAreaLTC2,ye.pointLights.value=$.state.point,ye.pointLightShadows.value=$.state.pointShadow,ye.hemisphereLights.value=$.state.hemi,ye.sunShadowMatrix.value=$.state.sunShadowMatrix,ye.sunShadowCascade.value=$.state.sunShadowCascade,ye.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ye.spotLightMatrix.value=$.state.spotLightMatrix,ye.spotLightMap.value=$.state.spotLightMap,ye.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Or(R.state.lightProbeGridArray),Y.currentProgram=$e,Y.uniformsList=null,$e}function Is(_,k,Q,Y,$){let ue=Ne.get(_),Ae=ue.currentProgram.id+","+Y+","+$,pe=ue.programVariants.get(Ae);return pe===void 0?(pe=gi(_,k,Q),ue.programVariants.set(Ae,pe)):(ue.currentProgram=pe,ue.uniformsList=null,ue.outputColorSpace=Y,ue.toneMapping=$),pe}function Hr(_){if(_.uniformsList===null){let k=_.currentProgram.getUniforms();_.uniformsList=ni.seqWithValue(k.seq,_.uniforms)}return _.uniformsList}function Br(_,k){let Q=Ne.get(_);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Us(_,k,Q,Y,$){k.isScene!==!0&&(k=Yt),Ge.resetTextureUnits();let ue=k.fog,Ae=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,pe=j===null?S.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:a.ColorManagement.workingColorSpace,Se=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,De=y.get(Y.envMap||Ae,Se),Be=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ye=!!Q.morphAttributes.position,qe=!!Q.morphAttributes.normal,St=!!Q.morphAttributes.color,st=a.NoToneMapping;Y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=S.toneMapping);let rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Gt=rt!==void 0?rt.length:0,we=Ne.get(Y),zt=R.state.lights;if(Et===!0&&(Qt===!0||_!==D)){let ut=_===D&&Y.id===Z;te.setState(Y,_,ut)}let it=!1,Zn=!1;Y.version===we.__version?we.needsLights&&we.lightsStateVersion!==zt.state.version||$.isBatchedMesh&&we.batching===!1||!$.isBatchedMesh&&we.batching===!0||$.isBatchedMesh&&we.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&we.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&we.instancing===!1||!$.isInstancedMesh&&we.instancing===!0||$.isSkinnedMesh&&we.skinning===!1||!$.isSkinnedMesh&&we.skinning===!0||$.isInstancedMesh&&we.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&we.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&we.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&we.instancingMorph===!1&&$.morphTexture!==null||we.envMap!==De||Y.fog===!0&&we.fog!==ue||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==Be||we.vertexTangents!==$e||we.morphTargets!==ye||we.morphNormals!==qe||we.morphColors!==St||we.morphTargetsCount!==Gt||we.numLightProbeGrids!==Or(R.state.lightProbeGridArray)?it=!0:(we.outputColorSpace!==pe||we.toneMapping!==st)&&(Zn=!0):(it=!0,we.__version=Y.version);let kt=we.currentProgram;(it===!0||Zn===!0)&&(kt=Zn===!0?Is(Y,k,$,pe,st):gi(Y,k,$),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,kt,we));let Bi=!1,Gn=!1,jn=!1,Je=kt.getUniforms(),Ft=we.uniforms;if(fe.useProgram(kt.program)&&(Bi=!0,Gn=!0,jn=!0),Y.id!==Z&&(Z=Y.id,Gn=!0),Bi||D!==_){fe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Je.setValue(V,"projectionMatrix",_.projectionMatrix),Je.setValue(V,"viewMatrix",_.matrixWorldInverse);let Pt=Je.map.cameraPosition;Pt!==void 0&&Pt.setValue(V,sn.setFromMatrixPosition(_.matrixWorld)),_t.logarithmicDepthBuffer&&Je.setValue(V,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Je.setValue(V,"isOrthographic",_.isOrthographicCamera===!0),D!==_&&(D=_,Gn=!0,jn=!0)}if(we.needsLights&&(zt.state.sunShadowMap.length>0&&Je.setValue(V,"sunShadowMap",zt.state.sunShadowMap,Ge),zt.state.directionalShadowMap.length>0&&Je.setValue(V,"directionalShadowMap",zt.state.directionalShadowMap,Ge),zt.state.spotShadowMap.length>0&&Je.setValue(V,"spotShadowMap",zt.state.spotShadowMap,Ge),zt.state.pointShadowMap.length>0&&Je.setValue(V,"pointShadowMap",zt.state.pointShadowMap,Ge)),$.isSkinnedMesh){Je.setOptional(V,$,"bindMatrix"),Je.setOptional(V,$,"bindMatrixInverse");let ut=$.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Je.setValue(V,"boneTexture",ut.boneTexture,Ge))}$.isBatchedMesh&&(Je.setOptional(V,$,"batchingTexture"),Je.setValue(V,"batchingTexture",$._matricesTexture,Ge),Je.setOptional(V,$,"batchingIdTexture"),Je.setValue(V,"batchingIdTexture",$._indirectTexture,Ge),Je.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Je.setValue(V,"batchingColorTexture",$._colorsTexture,Ge));let cn=Q.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&U.update($,Q,kt),(Gn||we.receiveShadow!==$.receiveShadow)&&(we.receiveShadow=$.receiveShadow,Je.setValue(V,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Ft.envMapIntensity.value=k.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Du()),Gn){if(Je.setValue(V,"toneMappingExposure",S.toneMappingExposure),we.needsLights&&Ns(Ft,jn),ue&&Y.fog===!0&&le.refreshFogUniforms(Ft,ue),le.refreshMaterialUniforms(Ft,Y,_e,Pe,R.state.transmissionRenderTarget[_.id]),we.needsLights&&we.numLightProbeGrids>0){let ut=x,Pt=0;for(let Sn of R.state.lightProbeGridArray)Sn.texture!==null&&(ut.textures[Pt]=Sn.texture,ut.min[Pt]=Sn.boundingBox.min,ut.max[Pt]=Sn.boundingBox.max,ut.resolution[Pt]=Sn.resolution,ut.intensity[Pt]=Sn.intensity,Pt++);for(let Sn in ut)ut[Sn].length=Pt;Ft.probesSH.value=ut.textures,Ft.probesMin.value=ut.min,Ft.probesMax.value=ut.max,Ft.probesResolution.value=ut.resolution,Ft.probesIntensity.value=ut.intensity}ni.upload(V,Hr(we),Ft,Ge)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ni.upload(V,Hr(we),Ft,Ge),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Je.setValue(V,"center",$.center),Je.setValue(V,"modelViewMatrix",$.modelViewMatrix),Je.setValue(V,"normalMatrix",$.normalMatrix),Je.setValue(V,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let ut=Y.uniformsGroups;for(let Pt=0,Sn=ut.length;Pt<Sn;Pt++){let kr=ut[Pt];ve.update(kr,kt),ve.bind(kr,kt)}}return kt}function Ns(_,k){_.ambientLightColor.needsUpdate=k,_.sunLights.needsUpdate=k,_.sunLightShadows.needsUpdate=k,_.directionalLights.needsUpdate=k,_.directionalLightShadows.needsUpdate=k,_.pointLights.needsUpdate=k,_.pointLightShadows.needsUpdate=k,_.spotLights.needsUpdate=k,_.spotLightShadows.needsUpdate=k,_.rectAreaLights.needsUpdate=k,_.hemisphereLights.needsUpdate=k}function Fs(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(_,k,Q){let Y=Ne.get(_);Y.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ne.get(_.texture).__webglTexture=k,Ne.get(_.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,k){let Q=Ne.get(_);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(_,k=0,Q=0){j=_,X=k,H=Q;let Y=null,$=!1,ue=!1;if(_){let pe=Ne.get(_);if(pe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),B.copy(_.viewport),K.copy(_.scissor),he=_.scissorTest,fe.viewport(B),fe.scissor(K),fe.setScissorTest(he),Z=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(_);else if(pe.__hasExternalTextures)Ge.rebindTextures(_,Ne.get(_.texture).__webglTexture,Ne.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Be=_.depthTexture;if(pe.__boundDepthTexture!==Be){if(Be!==null&&Ne.has(Be)&&(_.width!==Be.image.width||_.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(_)}}let Se=_.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ue=!0);let De=Ne.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(De[k])?Y=De[k][Q]:Y=De[k],$=!0):_.samples>0&&Ge.useMultisampledRTT(_)===!1?Y=Ne.get(_).__webglMultisampledFramebuffer:Array.isArray(De)?Y=De[Q]:Y=De,B.copy(_.viewport),K.copy(_.scissor),he=_.scissorTest}else B.copy(He).multiplyScalar(_e).round(),K.copy(Ye).multiplyScalar(_e).round(),he=ht;if(Q!==0&&(Y=N),fe.bindFramebuffer(V.FRAMEBUFFER,Y)&&fe.drawBuffers(_,Y),fe.viewport(B),fe.scissor(K),fe.setScissorTest(he),$){let pe=Ne.get(_.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Q)}else if(ue){let pe=k;for(let Se=0;Se<_.textures.length;Se++){let De=Ne.get(_.textures[Se]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Se,De.__webglTexture,Q,pe)}}else if(_!==null&&Q!==0){let pe=Ne.get(_.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,Q)}Z=-1};function Gr(_){let k=Ne.get(_);return(k.__readFormat!==_.format||k.__readType!==_.type)&&(k.__readFormat=_.format,k.__readType=_.type,k.__formatReadable=_t.textureFormatReadable(_.format),k.__typeReadable=_t.textureTypeReadable(_.type)),k}this.readRenderTargetPixels=function(_,k,Q,Y,$,ue,Ae,pe=0){if(!(_&&_.isWebGLRenderTarget)){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se){let De=fe.getBoundFramebuffer(V.READ_FRAMEBUFFER);fe.bindFramebuffer(V.READ_FRAMEBUFFER,Se);try{let Be=_.textures[pe],$e=Be.format,ye=Be.type;_.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let qe=Gr(Be);if(qe.__formatReadable===!1){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=_.width-Y&&Q>=0&&Q<=_.height-$&&V.readPixels(k,Q,Y,$,se.convert($e),se.convert(ye),ue)}finally{fe.bindFramebuffer(V.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(_,k,Q,Y,$,ue,Ae,pe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se)if(k>=0&&k<=_.width-Y&&Q>=0&&Q<=_.height-$){let De=fe.getBoundFramebuffer(V.READ_FRAMEBUFFER);fe.bindFramebuffer(V.READ_FRAMEBUFFER,Se);let Be=_.textures[pe],$e=Be.format,ye=Be.type;_.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let qe=Gr(Be);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,St),V.bufferData(V.PIXEL_PACK_BUFFER,ue.byteLength,V.STREAM_READ),V.readPixels(k,Q,Y,$,se.convert($e),se.convert(ye),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(V.READ_FRAMEBUFFER,De);let st=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await(0,a.probeAsync)(V,st,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,St),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(St),V.deleteSync(st),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,k=null,Q=0){let Y=Math.pow(2,-Q),$=Math.floor(_.image.width*Y),ue=Math.floor(_.image.height*Y),Ae=k!==null?k.x:0,pe=k!==null?k.y:0;Ge.setTexture2D(_,0),fe.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Ae,pe,$,ue),fe.unbindTexture()},this.copyTextureToTexture=function(_,k,Q=null,Y=null,$=0,ue=0){let Ae,pe,Se,De,Be,$e,ye,qe,St,st=_.isCompressedTexture?_.mipmaps[ue]:_.image;if(Q!==null)Ae=Q.max.x-Q.min.x,pe=Q.max.y-Q.min.y,Se=Q.isBox3?Q.max.z-Q.min.z:1,De=Q.min.x,Be=Q.min.y,$e=Q.isBox3?Q.min.z:0;else{let Je=Math.pow(2,-$);Ae=Math.floor(_.width*Je),pe=Math.floor(_.height*Je),_.isDataArrayTexture?Se=st.depth:_.isData3DTexture?Se=Math.floor(st.depth*Je):Se=1,De=0,Be=0,$e=0}Y!==null?(ye=Y.x,qe=Y.y,St=Y.z):(ye=0,qe=0,St=0);let rt=se.convert(k.format),Gt=se.convert(k.type),we;k.isData3DTexture?(Ge.setTexture3D(k,0),we=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),we=V.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),we=V.TEXTURE_2D),fe.activeTexture(V.TEXTURE0),fe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),fe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),fe.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let zt=fe.getParameter(V.UNPACK_ROW_LENGTH),it=fe.getParameter(V.UNPACK_IMAGE_HEIGHT),Zn=fe.getParameter(V.UNPACK_SKIP_PIXELS),kt=fe.getParameter(V.UNPACK_SKIP_ROWS),Bi=fe.getParameter(V.UNPACK_SKIP_IMAGES);fe.pixelStorei(V.UNPACK_ROW_LENGTH,st.width),fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,st.height),fe.pixelStorei(V.UNPACK_SKIP_PIXELS,De),fe.pixelStorei(V.UNPACK_SKIP_ROWS,Be),fe.pixelStorei(V.UNPACK_SKIP_IMAGES,$e);let Gn=_.isDataArrayTexture||_.isData3DTexture,jn=k.isDataArrayTexture||k.isData3DTexture;if(_.isDepthTexture){let Je=Ne.get(_),Ft=Ne.get(k),cn=Ne.get(Je.__renderTarget),ut=Ne.get(Ft.__renderTarget);fe.bindFramebuffer(V.READ_FRAMEBUFFER,cn.__webglFramebuffer),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<Se;Pt++)Gn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.get(_).__webglTexture,$,$e+Pt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,ue,St+Pt)),V.blitFramebuffer(De,Be,De+Ae,Be+pe,ye,qe,ye+Ae,qe+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||_.isRenderTargetTexture||Ne.has(_)){let Je=Ne.get(_),Ft=Ne.get(k);fe.bindFramebuffer(V.READ_FRAMEBUFFER,W),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let cn=0;cn<Se;cn++)Gn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.__webglTexture,$,$e+cn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Je.__webglTexture,$),jn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.__webglTexture,ue,St+cn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ft.__webglTexture,ue),$!==0?V.blitFramebuffer(De,Be,De+Ae,Be+pe,ye,qe,ye+Ae,qe+pe,V.COLOR_BUFFER_BIT,V.NEAREST):jn?V.copyTexSubImage3D(we,ue,ye,qe,St+cn,De,Be,Ae,pe):V.copyTexSubImage2D(we,ue,ye,qe,De,Be,Ae,pe);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else jn?_.isDataTexture||_.isData3DTexture?V.texSubImage3D(we,ue,ye,qe,St,Ae,pe,Se,rt,Gt,st.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(we,ue,ye,qe,St,st.width,st.height,Se,rt,st.data):V.texSubImage3D(we,ue,ye,qe,St,Ae,pe,Se,rt,Gt,st):_.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ue,ye,qe,Ae,pe,rt,Gt,st.data):_.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ue,ye,qe,st.width,st.height,rt,st.data):V.texSubImage2D(V.TEXTURE_2D,ue,ye,qe,Ae,pe,rt,Gt,st);fe.pixelStorei(V.UNPACK_ROW_LENGTH,zt),fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,it),fe.pixelStorei(V.UNPACK_SKIP_PIXELS,Zn),fe.pixelStorei(V.UNPACK_SKIP_ROWS,kt),fe.pixelStorei(V.UNPACK_SKIP_IMAGES,Bi),ue===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(we),fe.unbindTexture()},this.initRenderTarget=function(_){Ne.get(_).__webglFramebuffer===void 0&&Ge.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ge.setTextureCube(_,0):_.isData3DTexture?Ge.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ge.setTexture2DArray(_,0):Ge.setTexture2D(_,0),fe.unbindTexture()},this.resetState=function(){X=0,H=0,j=null,fe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return a.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=a.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=a.ColorManagement._getUnpackColorSpace()}};function Kt(e,n=!1){let t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},l=e[0].morphTargetsRelative,d=new a.BufferGeometry;d.morphTargetsRelative=l;let T=0;for(let b=0;b<e.length;++b){let P=e[b],M=0,L=0;if(t!==(P.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in P.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(P.attributes[h]),M++}if(M!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of attributes."),null;if(l!==P.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in P.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+".  .morphAttributes must be consistent throughout all geometries."),null;if(P.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(P.morphAttributes[h]),L++}if(L!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of morph attributes."),null;if(n){let h;if(t)h=P.index.count;else if(P.attributes.position!==void 0)h=P.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". The geometry must have either an index or a position attribute"),null;d.addGroup(T,h,b),T+=h}}if(t){let b=0,P=[];for(let M=0;M<e.length;++M){let L=e[M].index;for(let h=0;h<L.count;++h)P.push(L.getX(h)+b);b+=e[M].attributes.position.count}d.setIndex(P)}for(let b in s){let P=Ro(s[b]);if(!P)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+b+" attribute."),null;d.setAttribute(b,P)}for(let b in o){let P=o[b][0].length;if(P!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[b]=[];for(let M=0;M<P;++M){let L=[];for(let C=0;C<o[b].length;++C)L.push(o[b][C][M]);let h=Ro(L);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+b+" morphAttribute."),null;d.morphAttributes[b].push(h)}}}return d}function Ro(e){let n,t,i,r=-1,s=0;for(let T=0;T<e.length;++T){let b=e[T];if(n===void 0&&(n=b.array.constructor),n!==b.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=b.itemSize),t!==b.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=b.normalized),i!==b.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let P=b.isInterleavedBufferAttribute?a.FloatType:b.gpuType;if(r===-1&&(r=P),r!==P)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=b.count*t}let o=new n(s),l=new a.BufferAttribute(o,t,i),d=0;for(let T=0;T<e.length;++T){let b=e[T];if(b.isInterleavedBufferAttribute){let P=d/t;for(let M=0,L=b.count;M<L;M++)for(let h=0;h<t;h++){let C=b.getComponent(M,h);l.setComponent(M+P,h,C)}}else o.set(b.array,d);d+=b.count*t}return r!==void 0&&(l.gpuType=r),l}var Iu=new Float64Array(1),Lp=new Int32Array(Iu.buffer);function bo(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let i=e.index?e.toNonIndexed():e,r=i.attributes.position,s=r.count,o;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)o=r.array;else{o=new Float64Array(s*3);for(let A=0;A<s;A++)o[3*A+0]=r.getX(A),o[3*A+1]=r.getY(A),o[3*A+2]=r.getZ(A)}let l=Math.cos(n),d=(1+1e-10)/t,T=s/3,b=new Float64Array(T*3);for(let A=0;A<T;A++){let R=9*A,c=o[R+0],v=o[R+1],E=o[R+2],S=o[R+3],I=o[R+4],F=o[R+5],N=o[R+6],W=o[R+7],z=o[R+8],X=N-S,H=W-I,j=z-F,Z=c-S,D=v-I,B=E-F,K=H*B-j*D,he=j*Z-X*B,G=X*D-H*Z,ie=1/(Math.sqrt(K*K+he*he+G*G)||1);b[3*A+0]=K*ie,b[3*A+1]=he*ie,b[3*A+2]=G*ie}let P=new Int32Array(s),M=new Float64Array(s*3),L=1;for(;L<s*2;)L<<=1;let h=L-1,C=new Int32Array(L),u=0;for(let A=0;A<s;A++){let R=3*A,c=Math.trunc(o[R+0]*d),v=Math.trunc(o[R+1]*d),E=Math.trunc(o[R+2]*d),S=(Math.imul(c,73856093)^Math.imul(v,19349663)^Math.imul(E,83492791))&h;for(;;){let I=C[S];if(I===0){let N=3*u;M[N+0]=c,M[N+1]=v,M[N+2]=E,C[S]=u+1,P[A]=u++;break}let F=3*(I-1);if(M[F+0]===c&&M[F+1]===v&&M[F+2]===E){P[A]=I-1;break}S=S+1&h}}let p=new Int32Array(u+1);for(let A=0;A<s;A++)p[P[A]+1]++;for(let A=0;A<u;A++)p[A+1]+=p[A];let m=new Int32Array(s),w=p.slice(0,u);for(let A=0;A<T;A++){let R=3*A;m[w[P[R+0]]++]=A,m[w[P[R+1]]++]=A,m[w[P[R+2]]++]=A}let x=new Float32Array(s*3);for(let A=0;A<T;A++){let R=3*A,c=b[R+0],v=b[R+1],E=b[R+2];for(let S=0;S<3;S++){let I=R+S,F=P[I],N=0,W=0,z=0;for(let H=p[F],j=p[F+1];H<j;H++){let Z=3*m[H],D=b[Z+0],B=b[Z+1],K=b[Z+2];c*D+v*B+E*K>l&&(N+=D,W+=B,z+=K)}let X=1/(Math.sqrt(N*N+W*W+z*z)||1);x[3*I+0]=N*X,x[3*I+1]=W*X,x[3*I+2]=z*X}}return i.setAttribute("normal",new a.BufferAttribute(x,3,!1)),i}var Ut=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,Ao=!1;var qt={firstFrame(){Ut?.game.firstFrameReady()},ready(){Ut?.game.gameReady()},audioOn:()=>Ut?Ut.system.isAudioEnabled():!0,onAudio(e){Ut?.system.onAudioEnabledChange(e)},onPause(e){Ut?.system.onPause(e)},onResume(e){Ut?.system.onResume(e)},score(e){try{Ut?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Ut?.ads||!1,async breakAd(){Ut&&await Ut.ads?.requestInterstitialAd()},async rewardAd(e){return Ut?await Ut.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Ut){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Ut.game.loadData();return Ao=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Ut.health?.logWarning(),{}}},save(e){if(Ut)Ao&&Ut.game.saveData(JSON.stringify(e)).catch(()=>Ut.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var et,zn,Oa,wo,yo,Co,Ha,nn=[],Lo=[],fn=[],Ba=[],Po=0,Vn=null,Yi=!0,Xa=!1,Ga=0,Do=0,Io=0,ka=0,Va=()=>{et&&(zn.gain.setTargetAtTime(Yi?.85:0,et.currentTime,.02),Xa||!Yi?et.suspend():et.resume())},at=()=>et&&Yi&&!Xa,lt=Math.random,Wa=32e3;function Ki(e,n){let t=Math.floor(Wa*e),i=new Float32Array(t);n(i,t,Wa);let r=0;for(let s of i)r=Math.max(r,Math.abs(s));for(let s=0;s<t;s++)i[s]*=.9/(r||1);return i}var Mi=e=>{let n=et.createBuffer(1,e.length,Wa);return n.copyToChannel(e,0),n},za=(e,n,t,i,r,s)=>{let o=Math.floor(t*n),l=Math.min(e.length-o,Math.floor(r*5*n)),d=i*2*Math.PI/n;for(let T=0;T<l;T++)e[o+T]+=Math.sin(T*d)*Math.exp(-T/(r*n))*s},Uo=(e,n,t,i,r,s)=>{let o=Math.floor(t*n),l=Math.min(e.length-o,Math.floor(i*5*n)),d=0;for(let T=0;T<l;T++)d+=(lt()*2-1-d)*s,e[o+T]+=d*Math.exp(-T/(i*n))*r},No=(e,n=0)=>Ki(.75+n*.5,(t,i,r)=>{let s=0,o=1-n*.3;for(let l=0;l<r*(.22+n*.2);l++){let d=l/r;s+=2*Math.PI*(46+90*Math.exp(-d*28))*o/r,t[l]+=Math.sin(s)*Math.exp(-d*(15-n*7))*(1.1+n*.4)}Uo(t,r,0,.05,1.5,.35);for(let l=0;l<26+n*26;l++){let d=(.34+n*.4)*lt()**1.5;Uo(t,r,d,.004+lt()*(.016+n*.014),(.9-d*(1.8-n))*(.4+lt()),.2+lt()*.6),l%3===0&&za(t,r,d,(240+lt()*900+e*60)*o,.02+lt()*.05,.2)}for(let l of[173,291,437,688])za(t,r,.01,l*o*(.9+lt()*.25),.07+n*.08,.16);for(let l=0;l<9+n*14;l++)za(t,r,.05+lt()*(.4+n*.4),2600+lt()*4200,.012+lt()*.02,.09)}),Uu=e=>Ki(.6,(n,t,i)=>{let r=0,s=0;for(let o=0;o<t;o++){let l=o/i,d=.04+.35*Math.exp(-l*16);r+=(lt()*2-1-r)*d,s+=2*Math.PI*(70+330*Math.exp(-l*26))/i,n[o]=r*Math.exp(-l*9)*2.4+Math.sin(s)*Math.exp(-l*17)}for(let o=0;o<9+e*3;o++){let l=Math.floor((.05+lt()*.38)*i),d=240+lt()*420,T=Math.floor((.03+lt()*.05)*i),b=0;for(let P=0;P<T&&l+P<t;P++){let M=P/T;b+=2*Math.PI*d*(1+M*1.4)/i,n[l+P]+=Math.sin(b)*Math.sin(M*Math.PI)*.42*(1-o*.04)}}}),Nu=()=>Ki(1.7,(e,n,t)=>{let i=0,r=0,s=0;for(let o=0;o<n;o++){let l=o/t,d=lt()*2-1;i+=(d-i)*(.03+.4*Math.exp(-l*9)),r+=(d-r)*.012,s+=2*Math.PI*(30+60*Math.exp(-l*10))/t,e[o]=i*Math.exp(-l*4.2)*1.5+r*Math.exp(-l*2)*5+Math.sin(s)*Math.exp(-l*5)}});function wt(e,n,t=1,i,r=0){if(Ga>14)return;let s=et.createBufferSource(),o=et.createGain();if(s.buffer=e,s.playbackRate.value=t,o.gain.value=n,i){let l=et.createBiquadFilter();l.type="lowpass",l.frequency.value=i,s.connect(l).connect(o)}else s.connect(o);o.connect(zn),Ga++,s.onended=()=>Ga--,s.start(r)}function ot(e,n,t,i,r="triangle",s){let o=et.createOscillator(),l=et.createGain(),d=et.currentTime+n;o.type=r,o.frequency.setValueAtTime(e,d),s&&o.frequency.exponentialRampToValueAtTime(s,d+t),l.gain.setValueAtTime(0,d),l.gain.linearRampToValueAtTime(i,d+.006),l.gain.exponentialRampToValueAtTime(1e-4,d+t),o.connect(l).connect(zn),o.start(d),o.stop(d+t+.02)}var Fo=[0,2,4,7,9],Ce={prepare(){Vn??(Vn={noise:Ki(2,e=>{for(let n=0;n<e.length;n++)e[n]=lt()*2-1}),crunch:[0,1,2,3,4].map(e=>No(e)),heavy:[0,1].map(e=>No(e,1)),bangs:[Nu()],splats:[0,1,2].map(Uu)})},setEnabled(e){Yi=e,Va()},setPaused(e){Xa=e,Va()},unlock(){if(et){et.state!=="running"&&at()&&et.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;et=new e,zn=et.createGain(),zn.gain.value=0;let n=et.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,zn.connect(n).connect(et.destination),Ce.prepare(),Oa=Mi(Vn.noise),nn=Vn.crunch.map(Mi),Lo=Vn.heavy.map(Mi),fn=Vn.bangs.map(Mi),Ba=Vn.splats.map(Mi),Vn={};let t=(i,r,s)=>{let o=et.createBufferSource(),l=et.createBiquadFilter(),d=et.createGain();return o.buffer=Oa,o.loop=!0,l.type=i,l.frequency.value=r,l.Q.value=s,d.gain.value=0,o.connect(l).connect(d).connect(zn),o.start(0,lt()),[l,d]};[wo,yo]=t("lowpass",120,1.4),Co=t("bandpass",800,.5)[1],Ha=t("bandpass",2300,1.2)[1],Va()},roll(e,n,t,i,r,s){if(!at())return;let o=et.currentTime;wo.frequency.setTargetAtTime((70+e*4.2)*(.5+i*.5)*(1.25-t*.12),o,.05),yo.gain.setTargetAtTime(r&&n?Math.min(.75,s?Math.sqrt(e)*.115:e*.016):0,o,.04),Co.gain.setTargetAtTime(r?Math.min(.13,e*e*4e-5)*(n?.6:1.6):0,o,.1),Ha.gain.setTargetAtTime(0,o,.06)},crush(e,n,t=0){if(!at())return;let i=et.currentTime,r=Math.max(i,Do+.03),s=t>.5?Lo:nn;if(!(r>i+.1)&&(Do=r,ka=(ka+1+Math.floor(lt()*(s.length-1)))%s.length,wt(s[ka],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+lt()*.12)*(1+Math.min(n,24)*.008),0,r),Ha.gain.setTargetAtTime(.12,i,.01),n>1)){let o=Math.min(n-2,19),l=330*2**((Fo[o%5]+12*Math.floor(o/5))/12);ot(l,r-i+.02,.22,.09),ot(l*2,r-i+.02,.12,.035,"sine")}},slam(e){at()&&et.currentTime>Io+.12&&(Io=et.currentTime,wt(fn[0],.5*e,1.5,380),wt(nn[0],.35*e,.7,1800))},boost(e=1){if(!at())return;let n=et.currentTime,t=et.createBufferSource(),i=et.createBiquadFilter(),r=et.createGain();t.buffer=Oa,t.loop=!0,i.type="bandpass",i.Q.value=.9,i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(900+2100*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.2+.3*e,n+.12),r.gain.setTargetAtTime(0,n+2.2,.35),t.connect(i).connect(r).connect(zn),t.start(n),t.stop(n+4),wt(fn[0],.25+.35*e,1.4),ot(90,0,2.4,.12,"sawtooth",160+260*e)},tease(){if(at()){ot(130,0,1.5,.1,"sawtooth",520),ot(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)ot(78,n,.16,.4,"sine",46)}},short(){at()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>ot(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){at()&&[180,271,433,690].forEach(e=>ot(e,0,.9,.09,"triangle",e*.98))},coin(e){if(at()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);ot(n,0,.07,.04,"square"),ot(n*1.5,.05,.18,.04,"square")}},pad(){at()&&(ot(140,0,.5,.12,"sawtooth",620),wt(fn[0],.3,1.9))},splat(e){if(!at())return;let n=et.currentTime,t=Math.max(n,Po+.045);if(t>n+.16)return;Po=t,wt(Ba[Math.floor(lt()*Ba.length)],.85,.85+lt()*.35,0,t),wt(nn[0],.22,1.7,1600,t);let i=Math.min(e,19);ot(330*2**((Fo[i%5]+12*Math.floor(i/5))/12),t-n+.02,.2,.06)},slip(){at()&&ot(980,0,.75,.07,"sine",210)},magnet(){at()&&(ot(62,0,1.1,.16,"sawtooth",96),ot(124,0,1.1,.06,"square",190))},siren(){if(at())for(let e=0;e<4;e++)ot(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){at()&&(wt(fn[0],.7,1.35),wt(nn[1],.5,.5,1100))},blast(e){at()&&(wt(fn[0],.75,.8,700),ot(70,0,.5,.35,"sine",32),e>2&&wt(nn[2],.5,1.1,0,et.currentTime+.06))},clip(){at()&&wt(nn[Math.floor(lt()*nn.length)],.6,1.35+lt()*.2)},bang(e=1){at()&&wt(fn[0],.95*e,.9+lt()*.25)},land(e){at()&&wt(fn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){at()&&([98,147,233,371].forEach(e=>ot(e,0,.7,.14,"triangle",e*.94)),wt(nn[0],.7,.7))},wall(){at()&&(wt(fn[0],.6,1.7),wt(nn[0],.5,.62,1500))},gold(){at()&&[0,4,7,12,16].forEach((e,n)=>ot(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(at()){let n=262*2**(e/12);ot(n,0,.35,.16),ot(n*1.5,0,.35,.09)}},tap(){at()&&ot(560,0,.06,.07,"sine")},buy(){at()&&([0,7,12].forEach((e,n)=>ot(330*2**(e/12),n*.05,.3,.12)),wt(nn[0],.25,1.8))},no(){at()&&ot(190,0,.16,.1,"triangle",140)},jackpot(){if(!at())return;let e=et.currentTime;wt(fn[0],1,.75),wt(nn[0],.8,.5,1600),wt(fn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>ot(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)ot(1300+lt()*1500,.4+n*.075,.09,.03,"square")},win(e){at()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>ot(392*2**(n/12),.1+t*.09,.5,.13))}};function Oo(e,n){let t={x:0,y:0,held:!1},i={},r=null,s=0,o=0,l=0,d=0,T=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",M=>{if(r===null){r=M.pointerId,s=l=M.clientX,o=d=M.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",M=>{if(M.pointerId!==r)return;l=M.clientX,d=M.clientY;let L=T(),h=C=>Math.max(-L,Math.min(L,C));s=l-h(l-s),o=d-h(d-o)});let b=M=>{M.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",b),addEventListener("pointercancel",b);let P={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",M=>{let L=P[M.key];L&&(i[L]=1,M.repeat||n())}),addEventListener("keyup",M=>{let L=P[M.key];L&&(i[L]=0)}),addEventListener("blur",()=>{for(let M in i)i[M]=0;r=null,t.held=!1}),t.read=()=>{let M=T(),L=C=>Math.max(-1,Math.min(1,C)),h=C=>Math.abs(C)<.06?0:C;return t.x=L((i.r?1:0)-(i.l?1:0)+(r!==null?h((l-s)/M):0)),t.y=L((i.u?1:0)-(i.d?1:0)+(r!==null?h((o-d)/M):0)),t},t}var qa=e=>document.getElementById(e),Ya=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,dn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,un={weight:dn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:dn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:dn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:dn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:dn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:dn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:dn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:dn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:dn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),lock:dn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:dn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},Ei=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function Ka(e){let n=qa("party");if(n.textContent="",!Ya())for(let t=0;t<e;t++){let i=document.createElement("i");i.className="bit",i.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,i.onanimationend=()=>i.remove(),n.append(i)}}function Ho(e,n){if(!e||Ya())return;let t=e.getBoundingClientRect(),i=qa("coins").getBoundingClientRect(),r=qa("party");for(let s=0;s<9;s++){let o=document.createElement("i"),l=t.left+t.width/2-14,d=t.top+t.height/2-14,T=i.left+6-l,b=i.top+5-d,P=(Math.random()-.5)*130,M=-20-Math.random()*70;o.className="coin",o.style.cssText=`left:${l}px;top:${d}px`,r.append(o);let L=o.animate([{transform:"scale(.3)"},{transform:`translate(${P}px,${M}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${T}px,${b}px) scale(.9)`}],{duration:760,delay:s*65,fill:"backwards",easing:"ease-out"});L.onfinish=()=>{o.remove(),n(s)}}}function $a(e,n,t,i=0,r=700){if(!e)return;if(Ya()){e.textContent=t(n);return}let s=performance.now(),o=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let l=Math.min(1,(performance.now()-s)/r);e.textContent=t(i+(n-i)*(1-(1-l)**3)),l<1&&requestAnimationFrame(o)};e.dataset.to=n,o()}function Za(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var $i=[];function Bo(e){e?($i=document.getAnimations().filter(n=>n.playState==="running"),$i.forEach(n=>n.pause())):($i.forEach(n=>n.play()),$i=[])}function bn(e){let n=e*2654435761>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var $t={hatch:{w:1.2,hw:.95,hl:2,h:1.5,pay:1},sedan:{w:1.6,hw:.98,hl:2.35,h:1.45,pay:1},sport:{w:1.5,hw:1.02,hl:2.3,h:1.18,pay:2},suv:{w:2.3,hw:1.05,hl:2.4,h:1.85,pay:1},pickup:{w:2.5,hw:1.05,hl:2.65,h:1.85,pay:2},van:{w:3,hw:1.08,hl:2.6,h:2.35,pay:2},limo:{w:4,hw:1,hl:4.1,h:1.45,pay:4},bus:{w:11,hw:1.3,hl:5.2,h:3,pay:8,need:40},fuel:{w:8,hw:1.25,hl:4.4,h:2.9,pay:6,boom:1},dump:{w:18,hw:1.6,hl:4,h:3.5,pay:14,need:70},police:{w:1.8,hw:.98,hl:2.35,h:1.6,pay:6},digger:{w:22,hw:2.7,hl:7,h:6.1,pay:20,need:110,big:1.6},wagon:{w:14,hw:2.4,hl:7.1,h:5,pay:16,need:130,big:1.55},train:{w:26,hw:2.5,hl:8.4,h:6,pay:28,need:160,big:1.55},plane:{w:24,hw:7.8,hl:9.3,h:6.6,pay:40,need:180,big:1.5,far:2.2}};Object.assign($t,{barrel:{w:.5,hw:1.2,hl:1.2,h:3,pay:3,goo:6481436,color:16757504},melon:{w:.6,hw:1.45,hl:1.9,h:2.8,pay:3,goo:16720960,color:3120698},paint:{w:.5,hw:1.25,hl:1.25,h:2.6,pay:4,goo:1},loo:{w:.6,hw:1.15,hl:1.15,h:3.5,pay:5,goo:1871103,color:1616072}});var pn=[16719784,4972570,1626080,16066331,14871058,2372584,16054008,16742930,9055208],Fu=16761370,Zi=["Misty canyon","Red desert","Snow pass","Night city"],Ou={1:"Crush every car",2:"Burst everything that oozes",3:"Red numbers are too heavy for you",4:"They are running away!",5:"Fuel trucks blow up everything near them",6:"Buses need 40 tons",7:"Hit the wedges to jump",8:"Traffic is crossing",9:"Dump trucks need 70 tons",10:"Ice! You will slide",11:"Smash the snowballs or dodge them",12:"Watch the wrecking ball",13:"Police cars swerve away from you",14:"Diggers need 110 tons",15:"The steel gates move",16:"Steer away from the magnets",17:"Green number: smash it. Red number: dodge it",18:"A whole train! It needs 160 tons",19:"Long streaks pay more",20:"Crush the jet! It needs 180 tons"},Go=["Green number: smash it. Red number: dodge it","Crush more cars to roll further at the end","Jets, trains and diggers pay the most","Long streaks pay more"];function ko(e){let n=bn(e*7+3),t=D=>D[Math.floor(n()*D.length)],i=Math.min(1600,850+e*45),r=[],s=[],o=[],l=[],d=[],T=[],b=[],P=e<2?["hatch","sedan"]:e<4?["hatch","sedan","suv","sport"]:["hatch","sedan","suv","sport","pickup","van",...e>5?["limo"]:[]],M=(D,B,K)=>Math.max(20,Math.round((60+Math.min(e,60)*.7+D/i*200)*(B+n()*K)/5)*5),L=12+Math.min(12,Math.max(0,e-3)*.6),h=0,C=18.5,u="",p=Math.floor(n()*pn.length),m=(D,B,K={})=>{p=(p+1+Math.floor(n()*(pn.length-1)))%pn.length;let he=K.kind??t(P);r.push({kind:he,d:D,u:Math.max(3-C,Math.min(C-3,B)),yaw:(n()<.5?1:-1)*Math.PI/2+(n()-.5)*.5,color:pn[p],...K})},w=D=>{D.prize=!0,D.h=2,D.need=Math.max($t.bus.need,D.need),r.length-=3;for(let B=0;B<6;B++)r.push({kind:"bus",d:D.d+5+B*5.6,u:D.u,yaw:Math.PI/2,color:pn[(p+B)%pn.length],prize:!0})},x={line(D){let K=h+(n()-.5)*14;for(let he=0;he<5;he++)m(D+he*10,h+(K-h)*he/4);return h=K,52},rows(D){for(let B=0;B<3;B++)for(let K=-1;K<=1;K++)m(D+B*14,h+K*5.6);return 46},zig(D){let B=n()<.5?1:-1;for(let K=0;K<6;K++)m(D+K*10,h+B*Math.sin(K/5*Math.PI*2)*6);return 62},wallride(D){let B=h>0?1:h<0?-1:n()<.5?1:-1;for(let K=0;K<6;K++)m(D+K*9,B*(8+6.5*Math.sin(K/5*Math.PI)));return h=B*7,58},goo(D){let B=e===1?"barrel":t(["barrel","barrel","melon",...e>2?["paint","paint"]:[],...e>4?["loo"]:[]]),K=Math.min(C*.4,6),he=Math.max(-K+3,Math.min(K-3,h));for(let G=0;G<3;G++)for(let ie=0;ie<=G;ie++)m(D+4+G*5,he+(ie-G/2)*3.4,{kind:B,yaw:n()*6,color:$t[B].color??t(pn)});h=he;for(let G=0;G<2;G++)m(D+24+G*9,h+(n()-.5)*4);return 44},lot(D){for(let B=0;B<4;B++)for(let K=0;K<2;K++)m(D+B*6.5,h+(K-.5)*3.2,{yaw:(n()-.5)*.1+(K?0:Math.PI)});return 34},bricks(D){let B=n()<.5?-1:1,K=Math.round((16+D/i*Math.min(200,46+e*13))*(.7+n()*.75)/5)*5;s.push({d:D,u:-B*4.2,hw:5.6,h:3.4,need:Math.max(15,K)});for(let he=0;he<3;he++)m(D+14+he*9,-B*4.2);if(D>i*.34&&C>16&&!s.some(he=>he.prize)&&w(s.at(-1)),n()<.7)for(let he=0;he<2;he++)m(D+2+he*10,B*6.8);return h=-B*4,46},flee(D){for(let B=0;B<4;B++)m(D+B*9,h+(B%2?3:-3),{yaw:0,move:"flee"});return 60},cross(D){for(let B=0;B<4;B++)m(D+B*12,0,{move:"cross",amp:6+n()*3,rate:.9+n()*.5,ph:n()*6});return h*=.5,54},boom(D){m(D+16,h,{kind:"fuel"});for(let B=0;B<8;B++){let K=B/8*Math.PI*2+.4;m(D+16+Math.sin(K)*11,h+Math.cos(K)*7.5)}return 44},big(D){let B=D/i,K=(G,ie,ge)=>e===G?B>.5:e>G&&B>ie&&n()<ge,he=K(20,.66,.45)?"plane":K(18,.55,.45)?"train":K(14,.5,.45)?"digger":e>=9&&B>.55&&n()<.6?"dump":"bus";if(he==="plane"){m(D+12,h=Math.max(-2,Math.min(2,h)),{kind:he,yaw:(n()-.5)*.5,color:16054008});for(let G=0;G<3;G++)m(D+34+G*9,h+(n()-.5)*6);return 64}if(he==="train"){h=Math.max(-4,Math.min(4,h));let G=t(pn);return["train","wagon","wagon"].forEach((ie,ge)=>m(D+46-ge*17,h+(n()-.5)*1.2,{kind:ie,color:G,yaw:(n()-.5)*.12})),66}m(D+6,h,{kind:he});for(let G=0;G<3;G++)m(D+24+G*9,h+(n()-.5)*5);return 52},slick(D){let B=h>0?-1:1;o.push({type:"slick",d:D+12,u:h,hw:7.5,hl:13}),m(D+6,h-2),m(D+14,h+2.5);for(let K=0;K<4;K++)m(D+28+K*8,h+B*(3+K*1.8));return h+=B*7,60},boulder(D){let B=Math.min(11,C-4.5),K=1.25+n()*.5,he=n()*6;for(let G=0;G<2;G++)o.push({type:"boulder",d:D+10+G*20,u:0,amp:B,rate:K,ph:he+G*2.2,r:2.4+n()*.9,need:M(D,.55,.6)});for(let G=0;G<5;G++)m(D+2+G*10,(G%2?1:-1)*(2+n()*4));return h=0,56},ball(D){o.push({type:"ball",d:D+18,u:0,amp:8+n()*2,rate:1.1+n()*.5,ph:n()*6,r:2.9,L:22,need:M(D,.7,.75)});let B=n()<.5?-1:1;for(let K=0;K<5;K++)m(D+4+K*9,B*(4-K*2));return h=-B*4,56},police(D){for(let B=0;B<5;B++)m(D+B*9,h+(B%2?3.2:-3.2),{kind:"police",color:2107450,yaw:0,move:"dodge"});return 62},gate(D){s.push({d:D+14,u:0,hw:4.6,h:4.6,amp:Math.min(7,C-9.5),rate:.9+n()*.5,ph:n()*6,steel:!0,need:M(D,.7,.7)});for(let B=0;B<3;B++)for(let K of[-1,1])m(D+24+B*9,K*(3.4+B));return 54},magnet(D){let B=n()<.5?-1:1;o.push({type:"magnet",d:D+24,u:B,side:B,reach:28}),s.push({d:D+40,u:B*7,hw:4,h:3.4,steel:!0,need:M(D,.95,.6)});for(let K=0;K<6;K++)m(D+4+K*9,-B*(2.5+3.5*Math.sin(K/5*Math.PI)));return h=-B*3,62},jump(D){if(l.length>1||D>i-330||D+190>W(D))return x.line(D);l.push({d:D,u:h,hw:4.6,len:11,h:2.4});for(let B=0;B<4;B++)for(let K=0;K<2;K++)m(D+62+B*9,h+(K-.5)*4.6);return 96}},A=["line","rows","zig","lot","goo",...e>1?["wallride"]:[],...e>2?["bricks","bricks"]:[],...e>3?["flee"]:[],...e>4?["boom","boom"]:[],...e>5?["big"]:[],...e>6?["jump"]:[],...e>7?["cross"]:[]],R=["bricks","big",...e>9?["slick","slick"]:[],...e>10?["boulder","boulder"]:[],...e>11?["ball","ball"]:[],...e>12?["police"]:[],...e>13?["big"]:[],...e>14?["gate","gate"]:[],...e>15?["magnet","magnet"]:[]],c=()=>e>9&&n()<Math.min(.62,.36+(e-10)*.012)?t(R):t(A),v={1:"goo",2:"goo",3:"bricks",4:"flee",5:"boom",6:"big",7:"jump",8:"cross",9:"big",10:"slick",11:"boulder",12:"ball",13:"police",14:"big",15:"gate",16:"magnet",18:"big",20:"big"}[e],E=e===14||e===18||e===20,S=Math.min(5,2+Math.floor(e/4)),I=130,F=Array.from({length:S},(D,B)=>I+(i-360-I)*(B+.3+n()*.2)/S),N=0;function W(D){return F.find(B=>B>D-60)??1e9}function z(D){let B=!F.length,K=B?"pipe":d.length%2?t(["deep","pipe"]):t(["tray","tray","deep"]),he=N>4?-1:N<-4?1:n()<.5?-1:1,G=he*(e===1?3:4+n()*4);N+=G;let ie={d:Math.round(D+10),len:14+Math.floor(n()*4),shift:G,shape:K};d.push(ie),C={pipe:18.5,tray:20,deep:15.5}[K],h=0;let ge=ie.d+ie.len+20,Pe=K==="deep"?4:4.8;for(let _e=0;_e<4;_e++)for(let Oe=-1;Oe<=1;Oe++)m(ge+_e*9+(Oe&1)*3,Oe*Pe);return ge+46}let X=[[e<3?.3:.12+n()*.12,"goo"],[.5+n()*.15,"goo"],...v&&v!=="goo"?[[E?.64:.26,v]]:[],...e>8&&!E?[[.68+n()*.06,"big"]]:[]].sort((D,B)=>D[0]-B[0]),H=e===1?46:60,j=!0;for(;H<i-150;){if(F.length&&H>F[0]){F.shift(),H=z(H);continue}if(!j&&n()<.3)T.push({d:H+2,u:h}),H+=14;else if(!j&&n()<.35){let B=Math.max(-9,Math.min(9,h+(n()-.5)*14));for(let K=0;K<6;K++)b.push({d:H+K*4,u:h+(B-h)*K/5});h=B,H+=28}let D=j?e===1?"line":t(["line","lot"]):c();!j&&X.length&&H>i*X[0][0]?D=X.shift()[1]:D===u&&(D=c()),D==="big"&&H<i*.35&&(D="rows"),u=D,j=!1,H+=x[D](H)+12+n()*8,h=Math.max(-9,Math.min(9,h+(n()-.5)*L))}let Z=r.filter(D=>!$t[D.kind].need&&D.kind!=="fuel"&&D.kind!=="police"&&!$t[D.kind].goo&&!D.move);for(let D=0;D<2;D++){let B=Z[Math.floor((.25+n()*.7)*Z.length)];B&&(B.gold=!0,B.color=Fu)}return{n:e,len:i,gaps:d,pads:T,coins:b,world:Math.floor((e-1)/4)%Zi.length,cars:r,walls:s,hazards:o,kicks:l,tip:Ou[e]??Go[e%Go.length],bend:Math.min(.3,.06+e*.02),seed:e}}var an=12,Qn=[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,5],ji=["hatch","hatch","sedan","sport","suv","pickup","van","van","limo","bus","bus","dump"];var Hu=13,An=24,Ji=175,Qa=45,Qi={pipe:{flat:9,wall:9.5,R:11},tray:{flat:14.5,wall:5.5,R:6.2},deep:{flat:6.5,wall:9,R:9.6}};for(let e of Object.values(Qi))e.edge=e.flat+e.wall;var hn=(e,n=Qi.pipe)=>{let t=Math.min(n.wall,Math.max(0,Math.abs(e)-n.flat));return n.R-Math.sqrt(n.R*n.R-t*t)},oi=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),ja=(e,n,t)=>e+(n-e)*t;function Vo(e){let n=bn(e.seed*13+1),t=e.len,i=n()*6,r=n()*6,s=n()*6,o=[],l=[0],d=[],T=[];{let E=-14,S=Qi.pipe,I=0;for(let F of e.gaps){let N={...F,end:F.d+F.len,i:d.length,off0:I,off1:I+F.shift,s0:S,s1:Qi[F.shape]};d.push(N),T.push({a:E,b:N.d,s:S,off:I}),E=N.end,S=N.s1,I=N.off1}T.push({a:E,b:t,s:S,off:I,last:!0})}let b=E=>{let I=-.24-.28*(1-Math.max(0,Math.min(1,E/(t-95))))+.012*Math.sin(E/40+i);for(let F of d)E<=F.d&&(I=ja(I,I+.12,oi((E-(F.d-24))/22)));return I*(1-oi((E-(t-95))/65))+.24*oi((E-(t-48))/44)};for(let E of d)E.drop=-b(E.d)*E.len+13*(E.len/45)**2+1.5;for(let E=0;E<=t+1;E++){let S=d.find(I=>E>I.d&&E<I.end);o.push(S?(-S.drop-b(S.d)/2-b(S.end)/2)/(S.len-1):b(E)),E&&l.push(l[E-1]+(o[E-1]+o[E])/2)}let P=E=>{for(let S of d)if(E>S.d&&E<S.end)return S;return null},M=E=>{for(let S of T)if(E<=S.b)return S;return T[T.length-1]},L=E=>(E=Math.min(E,t),oi(E/160)*e.bend*(34*Math.sin(E/150+s)-34*Math.sin(s)+13*Math.sin(E/71+i)-13*Math.sin(i))),h=E=>{let S=P(E);return L(E)+(S?ja(S.off0,S.off1,oi((E-S.d)/S.len)):M(E).off)},C=E=>{if(E<=0)return o[0]*E;let S=Math.min(t,Math.floor(E)),I=E-S;return l[S]+o[S]*I+(o[S+1]-o[S])*I*I/2},u=C(t)-Hu,p=h(t),m=t+6,w=t+138,x=15,A=w+an*x+16,R=A+70,c=e.kicks.map(E=>({...E,x:h(E.d)+E.u})),v={L:e,len:t,numAt:7.4,cx:h,curve:L,yAt:C,deckY:u,endX:p,d0:m,d1:R,row0:w,rowGap:x,boss:A,kicks:c,gaps:d,pieces:T,gapAt:P,pieceAt:M,shape:E=>M(E).s,slope:E=>o[Math.max(0,Math.min(t,Math.round(E)))],nextGap:E=>{for(let S of d)if(S.d>=E)return S;return null},room(E,S){let I=N=>N.edge-.4-S*.75,F=P(E);return F?ja(I(F.s0),Math.min(I(F.s1),F.s1.flat+1.5),oi((E-F.d)/F.len)):I(M(E).s)},y(E,S){if(S<=t){if(P(S))return null;let I=C(S)+hn(E-h(S),M(S).s);for(let F of c)S>F.d&&S<F.d+F.len&&Math.abs(E-F.x)<F.hw&&(I+=F.h*((S-F.d)/F.len)**1.5);return I}return S>=m&&S<=R?u:null},normal(E,S,I){let N=v.y(E,S)??0;if(I.x=I.z=0,I.y=1,S>t-.4||P(S))return N;let W=M(S),z=Math.max(W.a+.01,S-.4),X=Math.min(W.b,S+.4),H=(Z,D)=>C(D)+hn(Z-h(D),W.s);I.x=-(H(E+.4,S)-H(E-.4,S))/(2*.4),I.z=(H(E,X)-H(E,z))/(X-z);let j=Math.hypot(I.x,1,I.z);return I.x/=j,I.y/=j,I.z/=j,N}};v.coins=[];for(let E of d)for(let S=0;S<7;S++){let I=1+S*4,F=E.d+I,N=I/48,W=C(E.d)+2.6+b(E.d)*I-13*N*N;v.coins.push({d:F,x:h(F),y:F<E.end?W:Math.max(W,C(F)+1.6)})}for(let E of e.coins){let S=h(E.d)+E.u;v.coins.push({d:E.d,x:S,y:v.y(S,E.d)+1.6})}return v.pads=e.pads.map(E=>{let S=h(E.d)+E.u;return{...E,x:S,y:v.y(S,E.d)}}),v}var si=[{id:"weight",name:"Weight",base:60,up:1.26,is:e=>12+e*3+" tons"},{id:"speed",name:"Speed",base:60,up:1.26,max:26,is:e=>"+"+Math.round(e*2.5)+"%"},{id:"money",name:"Income",base:80,up:1.26,is:e=>"+"+e*15+"%"},{id:"wide",name:"Width",base:170,up:3,max:5,lv:4,is:e=>e*5+"% wider",say:"Hits more cars at once"},{id:"slam",name:"Slam",base:180,up:3,max:5,lv:7,is:e=>Math.round(Si(e))+" m blast",say:"Every landing knocks cars flying"},{id:"grip",name:"Grip",base:140,up:3,max:5,lv:10,is:e=>e*15+"% less slip",say:"Beats ice, oil and magnets"}],Si=e=>e?4+e*1.8:0,Ja=(e,n)=>{let t=si.find(i=>i.id===e);return n>=(t.max??1e9)?1/0:t.lv&&!n?0:Math.round(t.base*t.up**n/5)*5},Ti=[{id:"steel",name:"Steel coil",price:0,dot:"#4a5561"},{id:"road",name:"Road roller",price:800,dot:"#ff8a00"},{id:"spike",name:"Spike drum",price:2500,dot:"#8c1d1d"},{id:"gear",name:"Giant gear",price:6e3,dot:"#1f7a8c"},{id:"gold",name:"Gold coil",price:15e3,dot:"#ffc21a"},{id:"lava",name:"Lava roll",price:4e4,dot:"#ff3d00"}];var Wn=1/120,Bu=26,er=e=>Math.min(4.6,1.5*(e/12)**.34),ea=e=>12+e.weight*3,Gu=e=>34*(1+Math.min(26,e.speed)*.025),ta=e=>1+e.money*.15,ci=(e,n)=>e.u+(e.amp?e.amp*Math.sin(n*e.rate+e.ph):0),ku=e=>52+Math.min(e,30)*7,Vu=[.72,.77,.77,.78,.87,.88,.9],na=e=>Vu[e-1]??.9+Math.max(0,Math.min(.04,(e-9)*.002)),zo=(e,n)=>{let t=Math.max(0,(e-.3)/(na(n)-.3));return t>1-1e-9?1:t},li=(e,n,t)=>e+(n-e)*t,Xo=.0254,tr=e=>{let n=Math.max(1,Math.round(e/Xo));return n+(n===1?" inch":" inches")},zu=(e,n)=>Math.sqrt(2*n*Math.max(0,e)),Wu=1e-4,Xu=e=>e>=1?an+1:1+Math.floor(e*an),Wo=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),mn=(e,n,t)=>Math.max(n,Math.min(t,e)),Ri=class{constructor(n,t,i=Math.random()){this.luck=i,this.track=n,this.L=n.L,this.up=t,this.tons=ea(t),this.vmax=Gu(t),this.t=0,this.phase="run",this.events=[],this.R=er(this.tons),this.wide=1.02*(1+(t.wide??0)*.05),this.grip=Math.min(5,t.grip??0)*.15,this.slip=0,this.W=this.R*this.wide,this.x=0,this.d=6,this.v=0,this.vx=0,this.vy=0,this.y=n.y(0,6)+this.R,this.ground=!0,this.spin=0,this.steer=0,this.n={x:0,y:1,z:0},this.combo=0,this.comboT=0,this.best=0,this.crushed=0,this.coins=0,this.row=0,this.E=this.E0=0,this.air=0,this.cars=n.L.cars.map((s,o)=>this.put({...s,x:n.cx(s.d)+s.u,i:o,ramp:!0})),this.total=this.cars.filter(s=>!s.K.goo).length;let r=bn(n.L.n*91+5);for(let s=0;s<an;s++){let o=$t[ji[s]],l=Math.max(3.4,o.hw*2+1.5),d=Math.floor((An-3)/l);for(let T=-d;T<=d;T++)this.cars.push(this.put({kind:ji[s],d:n.row0+s*n.rowGap,x:n.endX+T*l,yaw:0,color:pn[Math.floor(r()*pn.length)],i:this.cars.length,row:s}))}this.walls=n.L.walls.map((s,o)=>({...s,i:o,x:n.cx(s.d)+s.u,y:n.y(n.cx(s.d)+s.u,s.d),state:0})),this.hazards=n.L.hazards.map((s,o)=>{let l={...s,i:o,state:0,cool:0};return this.place(l,0),l});for(let s of this.walls)s.x=n.cx(s.d)+ci(s,0);this.loot=n.coins.map(s=>({...s})),this.pads=n.pads.map(s=>({...s})),this.got=0}place(n,t){let i=this.track,r=ci(n,t);if(n.x=i.cx(n.d)+r,n.type==="ball")n.y=i.yAt(n.d)+n.L+n.r+.3-Math.sqrt(n.L*n.L-r*r);else if(n.type==="boulder"){let s=i.shape(n.d),o=Math.max(0,Math.abs(r)-s.flat);n.y=i.yAt(n.d)+hn(r,s)+n.r/Math.sqrt(1+(o/s.R)**2/Math.max(.1,1-(o/s.R)**2))}else n.y=i.yAt(n.d);return n}knock(n,t){this.tons=Math.max(ea(this.up)*.8,this.tons*.92),this.combo=0,(!this.track.nextGap(this.d)||this.track.nextGap(this.d).d-this.d>Qa+15)&&(this.v*=t),this.vx=n*13}slam(){let n=Si(this.up.slam??0);if(!n)return;let t=0;for(let i of this.cars)if(!i.state&&i.ramp&&!(i.K.need>this.tons)){let r=i.x-this.x,s=i.d-this.d,o=Math.hypot(Math.max(0,Math.abs(r)-this.W),s);o<n&&s>-4&&(t++,this.fling(i,(Math.sign(r)||1)*(5+7*Math.random()),this.v*.55+6*Math.random(),12+7*(1-o/n),"slam"),i.K.boom&&this.boom(i))}this.emit("slam",{n:t,r:this.W+n})}put(n){let t=$t[n.kind];n.K=t,n.state=0,n.n={x:0,y:1,z:0},n.y=this.track.normal(n.x,n.d,n.n);let i=Math.abs(Math.sin(n.yaw)),r=Math.abs(Math.cos(n.yaw));return n.ex=r*t.hw+i*t.hl,n.ed=i*t.hw+r*t.hl,n}hitRate(){let n=0;for(let t of this.cars)t.ramp&&!t.K.goo&&(t.state===1||t.state===2||t.d<this.d)&&n++;return n?this.crushed/n:1}emit(n,t){this.events.push({type:n,...t})}gain(n){this.crushed+=n.ramp&&!n.K.goo?1:0,this.combo++,this.comboT=1.25,this.best=Math.max(this.best,this.combo),this.coins+=(n.gold?25:n.K.pay)*(1+Math.min(this.combo,50)*.02)*ta(this.up),this.tons+=n.K.w*(n.ramp?.6:.1)}fling(n,t,i,r,s){n.state=2,n.fl={x:t,y:r,d:i},this.gain(n),this.emit("fling",{c:n,why:s})}boom(n){this.emit("boom",{x:n.x,y:n.y+1.5,d:n.d,c:n});for(let t of this.cars)if(!t.state&&Math.abs(t.d-n.d)<16){let i=t.x-n.x,r=t.d-n.d,s=Math.hypot(i,r);if(s<16){let o=20*(1.3-s/16);this.fling(t,i/(s+.1)*o,r/(s+.1)*o+this.v*.4,13+12*(1-s/16),"boom"),t.K.boom&&this.boom(t)}}}hit(n){let t=n.K,i=Math.min(this.W+n.ex-Math.abs(n.x-this.x),2*Math.min(n.ex,this.W))/(2*Math.min(n.ex,this.W)),r=Math.sign(n.x-this.x)||1;if(t.need&&this.tons<t.need&&n.ramp){if(n.state=3,this.tons=Math.max(ea(this.up)*.8,this.tons*.92),n.fl={x:r*5,y:9,d:this.v*.9},this.v*=.42,this.combo=0,this.emit("bonk",{c:n}),n.prize)for(let s of this.cars)s.prize&&!s.state&&(s.state=3,s.fl={x:r*(4+Math.random()*5),y:8,d:this.v},this.emit("fling",{c:s,why:"row"}));return}if(i<.3&&!t.goo){this.fling(n,r*(9+this.v*.12),this.v*.8,9+this.v*.12,"clip"),t.boom&&this.boom(n);return}if(n.state=1,this.gain(n),this.emit("crush",{c:n,over:i,combo:this.combo}),t.boom&&this.boom(n),!n.ramp){for(let s of this.cars)if(!s.state&&s.row===n.row&&Math.abs(s.x-this.x)<this.W+7){let o=Math.sign(s.x-this.x)||1;Math.abs(s.x-this.x)>this.W+s.ex*.4&&this.fling(s,o*(6+8*Math.random()),this.v*.5,7+7*Math.random(),"row")}}}step(n){let t=Wn,i=this.track,r=i.len;if(this.t+=t,this.phase==="over")return this.movers(t);this.steer+=(mn(n.x,-1,1)-this.steer)*Math.min(1,14*t),this.R+=(er(this.tons)-this.R)*Math.min(1,7*t),this.W=this.R*this.wide,this.slip=Math.max(0,this.slip-t);let s=this.d>r,o=i.shape(this.d).flat,l=this.x-i.cx(this.d),d=this.d;if(!s){let x=this.vmax*(.62+1.35*Math.max(-.05,-i.slope(this.d)));this.ground&&(this.v+=(x-this.v)*(x>this.v?.85:.25)*t+(this.v<14?13*t:0)),this.v=Math.min(this.v,66);let A=i.nextGap(this.d);if(A&&this.ground&&A.d-this.d<Qa){let c=mn(this.vmax*1.2,46,62);this.v<c&&(this.v=Math.min(c,this.v+42*t)),this.jump!==A.i&&(this.jump=A.i,this.emit("strip",{}))}let R=i.gapAt(this.d);if(R&&this.over!==R.i&&(this.over=R.i,this.emit("leap",{})),this.d>r-Ji){this.boost||(this.boost=!0,this.fury=zo(this.hitRate(),i.L.n),this.emit("boost",{f:this.fury}));let c=li(41,mn(this.vmax*1.6,60,76),this.fury);this.v<c&&(this.v+=(c-this.v)*1.5*t+9*t)}}let T=!s&&this.ground&&Math.abs(l)>o?-Math.sign(l)*(hn(Math.abs(l)+.3,i.shape(this.d))-hn(Math.abs(l)-.3,i.shape(this.d)))/.6*13:0,b=0;if(!s)for(let x of this.hazards){let A=x.d-this.d;x.type==="slick"?this.ground&&Math.abs(A)<x.hl&&Math.abs(x.x-this.x)<x.hw+this.W*.3&&(x.state||(x.state=1,this.emit("slick",{h:x})),this.slip=.55):x.type==="magnet"&&Math.abs(A)<x.reach&&(b+=x.side*14*Wo((1-Math.abs(A)/x.reach)*1.6)*(1-this.grip),x.state||(x.state=1,this.emit("magnet",{h:x})))}this.mag=b;let P=7*(1+this.grip*.7),M=mn(this.slip/.3,0,1)*(1-this.grip);this.vx+=(this.steer*(s?15*mn(this.v/25,0,1):23*(1+this.grip*.35))+T*.55+b-this.vx)*(this.ground?li(P,1.1,M):3.2)*t,this.d+=this.v*t,this.x+=this.vx*t+(d<=r?i.curve(this.d)-i.curve(d):0);let L=s?(x=>(An-1-this.W)*(1-x)+1.5*x)(this.near?Wo((this.d-i.boss+150)/75):0):i.room(this.d,this.W),h=i.cx(this.d);Math.abs(this.x-h)>L&&(this.x=h+Math.sign(this.x-h)*L,this.vx=0),this.spin+=this.v*t/this.R;let C=i.y(this.x,this.d);i.normal(this.x,this.d,this.n);let u=!s&&C!=null&&Math.abs(this.x-h)>o-this.W?Math.min(1,(Math.abs(this.x-h)-o+this.W)/3)*this.W*this.W/(2*i.shape(this.d).R):0,p=C==null?-1e9:C+this.R/Math.max(.6,this.n.y)+u,m=this.y;if(this.vy-=Bu*t,this.y+=this.vy*t,this.y<=p){let x=mn((p-m)/t,-60,40),A=x-this.vy;if(this.y=this.ground||p-this.y<.3?p:this.y+.3,!this.ground&&this.air>.18&&(this.emit("land",{hit:A,big:this.d>r}),this.phase==="run"&&this.slam()),this.vy=Math.min(x,this.boost?18:10),this.ground=!0,this.air=0,this.phase==="fly"){this.phase="deck",this.E0=this.E=this.v*.58*(this.tons/ku(i.L.n))**.6,this.cruise=li(24,Math.max(56,this.v*.9),this.fury),this.goal=Xu(this.fury),this.near=this.goal>an,this.lucky=this.near&&this.luck<Wu;{let R=na(i.L.n);this.miss=Math.round(5-4*mn((this.hitRate()-R)/(1-R),0,1))*Xo}this.stopD=this.lucky?i.boss+9:this.near?i.boss-this.miss-this.edge:this.spot(this.goal),this.brake=Math.max(li(7,11,this.fury),this.v*this.v/2/Math.max(1,this.stopD-this.d))}}else this.air+=t,this.air>.06&&(this.ground=!1);this.phase==="run"&&this.d>r&&(this.phase="fly",this.fury=zo(this.hitRate(),i.L.n),this.v=mn(this.v,li(36,44,this.fury),li(42,76,this.fury)),this.vy=mn(this.vy,8,13.5),this.ground=!1,this.emit("launch",{})),this.phase==="deck"&&this.deck(t),this.ground&&!this.near&&(this.comboT-=t)<0&&this.combo&&(this.combo=0);let w=this.y-this.R;for(let x of this.cars){if(x.state)continue;let A=x.d-this.d;A>14||A<-12||Math.abs(A)<x.ed+this.R*.8&&Math.abs(x.x-this.x)<this.W+x.ex-.25&&w<x.y+x.K.h*.85+(Math.abs(this.x-h)>o?1.5:0)&&this.hit(x)}for(let x of this.walls)if(!x.state&&this.d+this.R*.8>x.d&&this.d<x.d+3&&Math.abs(x.x-this.x)<x.hw+this.W-.3&&w<x.y+x.h){if(x.steel&&this.tons<x.need){x.state=1,this.knock(Math.sign(this.x-x.x)||1,.6),this.emit("wall",{w:x,ok:!1});continue}x.state=1;let A=this.tons>=x.need;A?this.coins+=8*ta(this.up):(this.v*=.4,this.tons=Math.max(ea(this.up)*.8,this.tons*.92),this.combo=0),this.emit("wall",{w:x,ok:A})}for(let x of this.hazards)if(x.need&&!x.state&&(x.cool-=t)<=0&&Math.abs(x.d-this.d)<this.R+x.r&&Math.abs(x.x-this.x)<this.W+x.r-.3&&Math.abs(x.y-this.y)<this.R+x.r){let A=this.tons>=x.need;A?(x.state=1,this.coins+=15*ta(this.up),this.tons+=2,this.combo++,this.comboT=1.25):(x.cool=1.5,this.knock(Math.sign(this.x-x.x)||1,.6)),this.emit("smash",{h:x,ok:A})}for(let x of this.loot)!x.got&&Math.abs(x.d-this.d)<this.R+.8&&Math.abs(x.x-this.x)<this.W+1&&Math.abs(x.y-this.y)<this.R+1.8&&(x.got=!0,this.got++,this.coins+=2*ta(this.up),this.emit("coin",{o:x,n:this.got}));for(let x of this.pads)!x.got&&this.ground&&Math.abs(x.d-this.d)<3.5&&Math.abs(x.x-this.x)<this.W+1.8&&(x.got=!0,this.v=Math.min(66,this.v+11),this.emit("pad",{o:x}));this.movers(t)}spot(n){let t=this.track,i=$t[ji[n]];return t.row0+(n-1)*t.rowGap+Math.min(t.numAt,i?t.rowGap-i.hl-er(this.tons+12)*.8-.4:99)}get edge(){return this.reach??this.R*1.1}deck(n){let t=this.track,i=Math.floor(mn((this.d+this.R*.6-t.row0-3.5)/t.rowGap+1,0,an+2));for(;this.row<i&&this.row<an;)this.row++,this.emit("row",{r:this.row,mult:Qn[this.row-1]});let r=this.left=(this.near&&!this.lucky?t.boss-this.miss-this.edge:this.stopD)-this.d,s=this.lucky?t.boss-this.edge-this.d:r;this.v=Math.min(this.v+(this.cruise-this.v)*(this.cruise>this.v?2:.9)*n,zu(r,this.brake)),!this.endV&&this.d>=t.row0&&(this.endV=this.v),this.near&&s<16&&!this.tease&&(this.tease=!0,this.emit("tease",{})),this.lucky&&s<=0&&!this.burst&&(this.burst=!0,this.row=an+1,this.emit("jackpot",{})),r<.01&&(this.v=0,this.lucky||(this.near?(this.miss=t.boss-this.edge-this.d,this.emit("short",{m:this.miss})):this.emit("stop",{r:this.row,mult:Qn[this.row-1]})),this.finish())}finish(){this.phase="over";let n=this.total?this.crushed/this.total:1;this.result={pct:n,stars:n>=.8?3:n>=.55?2:n>=.25?1:0,crushed:this.crushed,total:this.total,mult:this.row?Qn[this.row-1]:1,coins:Math.round(this.coins),paid:Math.round(this.coins*(this.row?Qn[this.row-1]:1)),tons:Math.round(this.tons),best:this.best,miss:this.near&&!this.lucky?this.miss:null,jackpot:!!this.lucky},this.emit("over",{r:this.result})}movers(n){for(let t of this.hazards)t.amp&&!t.state&&this.place(t,this.t);for(let t of this.walls)t.amp&&(t.x=this.track.cx(t.d)+ci(t,this.t));for(let t of this.cars){if(t.state||!t.move)continue;let i=t.d-this.d;if(i>220||i<-20)continue;let r=this.track;if(t.move==="flee")i<75&&(t.go=Math.min(1,(t.go??0)+n*.8)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.42*n,t.x=r.cx(t.d)+t.u);else if(t.move==="dodge"){i<80&&(t.go=Math.min(1,(t.go??0)+n*.9)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.36*n);let l=i<42?Math.sign(t.x-this.x)||1:0,d=r.shape(t.d).flat+2;t.sw=(t.sw??0)+(l-(t.sw??0))*5*n,t.u=mn(t.u+t.sw*7.5*n,-d,d),t.x=r.cx(t.d)+t.u,t.yaw=-t.sw*.4}else{let l=this.t*t.rate+t.ph;t.x=r.cx(t.d)+Math.sin(l)*t.amp,t.yaw=Math.cos(l)>0?-Math.PI/2:Math.PI/2}this.track.normal(t.x,t.d,t.n),t.y=r.y(t.x,t.d);let s=Math.abs(Math.sin(t.yaw)),o=Math.abs(Math.cos(t.yaw));t.ex=o*t.K.hw+s*t.K.hl,t.ed=s*t.K.hw+o*t.K.hl}}};var pt={},tt=bn(77);function Wt(e,n,t,i,r=!0){let s=document.createElement("canvas");s.width=e,s.height=n,t(s.getContext("2d"),e,n);let o=new f.CanvasTexture(s);return r&&(o.colorSpace=a.SRGBColorSpace),o.anisotropy=8,i&&(o.wrapS=o.wrapT=a.RepeatWrapping),o.userData.keep=!0,o}var ia=(e,n="#fff",t=256,i=128,r="#14171c")=>Wt(t,i,s=>{s.font=`${i*.78}px Stencil, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",r&&(s.lineWidth=i*.16,s.strokeStyle=r,s.strokeText(e,t/2,i*.54,t-24)),s.fillStyle=n,s.fillText(e,t/2,i*.54,t-24)});function qo(){pt.ramp=Wt(1024,1024,(i,r,s)=>{i.fillStyle="#e9e4da",i.fillRect(0,0,r,s);for(let o=0;o<16;o++)i.fillStyle=`rgba(${tt()<.5?"120,104,84":"255,255,250"},${.03+tt()*.07})`,i.fillRect(o%4*256,(o>>2)*256,256,256);for(let o=0;o<2600;o++)i.fillStyle=`rgba(70,56,40,${tt()*.07})`,i.fillRect(tt()*r,tt()*s,1+tt()*3,2+tt()*26);for(let o=0;o<22;o++){i.strokeStyle=`rgba(40,34,30,${.08+tt()*.16})`,i.lineWidth=2+tt()*7;let l=tt()*r,d=tt()*s,T=(tt()-.5)*160;i.beginPath(),i.moveTo(l,d),i.quadraticCurveTo(l+T,d+120,l+T*.6,d+200+tt()*300),i.stroke()}i.strokeStyle="rgba(70,54,40,.55)",i.lineWidth=4;for(let o=0;o<=4;o++)i.beginPath(),i.moveTo(o*256,0),i.lineTo(o*256,s),i.moveTo(0,o*256),i.lineTo(r,o*256),i.stroke();i.fillStyle="rgba(50,40,30,.6)";for(let o=0;o<4;o++)for(let l=0;l<4;l++)for(let[d,T]of[[14,14],[242,14],[14,242],[242,242]])i.beginPath(),i.arc(l*256+d,o*256+T,4,0,7),i.fill()},!0);let e=(i,r,s,o,l,d)=>{i.fillStyle=o,i.fillRect(0,0,r,s);for(let T=0;T<700;T++)i.fillStyle=tt()<.5?l:d,i.globalAlpha=tt()*.16,i.fillRect(tt()*r,tt()*s,1+tt()*4,40+tt()*400);i.globalAlpha=1},n=(i,r,s,o,l)=>{i.save(),i.fillStyle=l,i.font=`${s*.2}px Stencil, sans-serif`,i.textAlign="center",i.textBaseline="middle";for(let d of[.25,.75])i.fillText(o,r/2,s*d,r*.76);i.restore()};pt.steel=Wt(512,1024,(i,r,s)=>{e(i,r,s,"#7b8791","#20262c","#dfe8ee");for(let o=0;o<5;o++)i.fillStyle=`rgba(${o%2?"20,26,32":"225,235,242"},.22)`,i.fillRect(0,s*(.08+o*.2),r,26+tt()*40);i.fillStyle="#171b20",i.fillRect(0,s*.5-5,r,10),n(i,r,s,"HEAVY","rgba(255,255,255,.8)")}),pt.road=Wt(512,1024,(i,r,s)=>{e(i,r,s,"#ff8a00","#8a3b00","#ffd08a"),i.fillStyle="#1a1c20";for(let o=-s;o<s*2;o+=170)i.beginPath(),i.moveTo(0,o),i.lineTo(r/2,o+90),i.lineTo(r,o),i.lineTo(r,o+70),i.lineTo(r/2,o+160),i.lineTo(0,o+70),i.fill()}),pt.spike=Wt(256,512,(i,r,s)=>e(i,r,s,"#a32222","#260606","#ff8d7a")),pt.gear=Wt(256,512,(i,r,s)=>{e(i,r,s,"#24a0b4","#062a33","#b9f4ff")}),pt.gold=Wt(512,1024,(i,r,s)=>{e(i,r,s,"#ffc12e","#a35b00","#fff3c0"),i.fillStyle="rgba(120,60,0,.7)",i.fillRect(0,s/2-5,r,10),n(i,r,s,"SOLID GOLD","rgba(122,62,0,.75)")});let t=(i,r,s,o,l)=>{i.fillStyle=o,i.fillRect(0,0,r,s),i.strokeStyle=l,i.lineCap="round";let d=bn(9);for(let T=0;T<46;T++){let b=d()*r,P=d()*s,M=d()*6;i.lineWidth=3+d()*9,i.beginPath(),i.moveTo(b,P);for(let L=0;L<7;L++)M+=(d()-.5)*1.9,b+=Math.cos(M)*34,P+=Math.sin(M)*34,i.lineTo(b,P);i.stroke()}};pt.lava=Wt(512,1024,(i,r,s)=>t(i,r,s,"#221a19","#ff6a1f")),pt.lavaE=Wt(512,1024,(i,r,s)=>t(i,r,s,"#000","#ff5a10")),pt.face=Wt(512,512,(i,r)=>{let s=r/2;i.fillStyle="#b9b4a9",i.fillRect(0,0,r,r);for(let o=60;o<s;o+=3)i.strokeStyle=`rgba(${tt()<.6?"60,58,54":"245,242,232"},${.2+tt()*.45})`,i.lineWidth=1+tt()*2,i.beginPath(),i.arc(s+(tt()-.5)*3,s+(tt()-.5)*3,o,0,7),i.stroke();i.strokeStyle="#23282e",i.lineWidth=9;for(let o=0;o<4;o++){let l=o*Math.PI/2+.5;i.beginPath(),i.moveTo(s+Math.cos(l)*70,s+Math.sin(l)*70),i.lineTo(s+Math.cos(l)*s,s+Math.sin(l)*s),i.stroke()}}),pt.pad=Wt(128,192,(i,r,s)=>{i.fillStyle="#0a7cff",i.fillRect(0,0,r,s),i.strokeStyle="#fff",i.lineWidth=18,i.lineJoin="round";for(let o=34;o<s;o+=62)i.beginPath(),i.moveTo(24,o+24),i.lineTo(r/2,o-18),i.lineTo(r-24,o+24),i.stroke()}),pt.brick=Wt(512,256,(i,r,s)=>{i.fillStyle="#d9c9b8",i.fillRect(0,0,r,s);for(let o=0;o<8;o++)for(let l=-1;l<8;l++){let d=150+tt()*50;i.fillStyle=`rgb(${d+20},${d*.42},${d*.32})`,i.fillRect(l*64+o%2*32+3,o*32+3,58,26)}}),pt.steelgate=Wt(512,256,(i,r,s)=>{i.fillStyle="#ffc21a",i.fillRect(0,0,r,s),i.fillStyle="#1a1c20";for(let o=-s;o<r+s;o+=128)i.beginPath(),i.moveTo(o,s),i.lineTo(o+64,s),i.lineTo(o+64+s,0),i.lineTo(o+s,0),i.fill();i.fillStyle="#5b6470",i.fillRect(0,0,r,26),i.fillRect(0,s-26,r,26),i.fillRect(0,0,22,s),i.fillRect(r-22,0,22,s),i.fillStyle="#c9d1da";for(let o=11;o<=r;o+=70)for(let l of[13,s-13])i.beginPath(),i.arc(o,l,6,0,7),i.fill()}),pt.lot=Wt(512,512,(i,r,s)=>{i.fillStyle="#5a6068",i.fillRect(0,0,r,s);for(let o=0;o<4e3;o++)i.fillStyle=`rgba(${tt()<.5?"20,24,30":"190,196,204"},${tt()*.14})`,i.fillRect(tt()*r,tt()*s,2,2)},!0),pt.win=Wt(128,256,(i,r,s)=>{i.fillStyle="#10131f",i.fillRect(0,0,r,s);for(let o=6;o<s;o+=16)for(let l=6;l<r;l+=15)tt()<.55&&(i.fillStyle=["#ffd98a","#fff3cf","#8fd4ff","#ff9ec7"][Math.floor(tt()*4)],i.globalAlpha=.35+tt()*.65,i.fillRect(l,o,9,9),i.globalAlpha=1)},!0)}var nr=[1.1,7.5,12],Yo={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function ir(e){let n=Yo[e]??Yo.steel,t=new f.Group,i=new f.Group;t.add(i);let r=(w,x)=>{let A=new a.Mesh(w,x);return A.castShadow=!0,i.add(A),A},s=new f.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let w=s.attributes.uv;for(let x=0;x<w.count;x++)w.setXY(x,1-w.getY(x),w.getX(x))}r(s,new f.MeshStandardMaterial({map:pt[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:pt[n.glow],emissiveIntensity:1.6}:{}}));let o=[];for(let w of[-1,1])o.push(new f.CylinderGeometry(w>0?.965:1,w>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-w*.985,0,0));if(e==="steel"||e==="gold")for(let w of[-.55,.55])o.push(new f.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(w,0,0));r(Kt(o),new f.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:a.DoubleSide}));let l=new f.RingGeometry(.3,.97,48,1);if(r(Kt([1,-1].map(w=>l.clone().rotateY(w*Math.PI/2).translate(w,0,0))),new f.MeshStandardMaterial({map:pt.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new f.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new f.MeshStandardMaterial({color:1316635,side:a.DoubleSide,roughness:.9})),e==="spike"){let w=[];for(let x=0;x<6;x++)for(let A=0;A<14;A++)w.push(new f.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((A+x%2/2)/14*Math.PI*2).translate(-.8+x*.32,0,0));r(Kt(w),new f.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let w=[];for(let x=0;x<18;x++)w.push(new a.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(x/18*Math.PI*2));r(Kt(w),new f.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let d=96,T=new a.BoxGeometry(.34,.035,.42,3,1,4),b=T.attributes.position;for(let w=0;w<b.count;w++){let x=b.getZ(w),A=b.getX(w),R=1.028+b.getY(w)+Math.sin(A*23+x*17)*.004;b.setXYZ(w,A+Math.sin(x*19)*.03,Math.cos(x)*R,Math.sin(x)*R)}let P=new f.InstancedMesh(T,new f.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),d);P.count=0,P.frustumCulled=!1,i.add(P);let M=new f.Object3D,L=new a.Color,h=0;for(let w=0;w<d;w++)P.setColorAt(w,L.set(16777215));let C=new a.Matrix4,u=new a.Vector3,p=w=>nr.some(x=>Math.abs(w-x)<.3)?.33:0,m=(w,x)=>{let A=Math.cos(w),R=Math.sin(w),c=0,v=(E,S)=>{c=Math.max(c,(E*R-S*A)*x+p(x+(E*A+S*R)*x))};for(let E=0;E<180;E++)v(Math.cos(E/90*Math.PI)*1.012,Math.sin(E/90*Math.PI)*1.012);for(let E of i.children){let S=E.geometry.attributes.position;if(E!==P)for(let I=0;I<S.count;I++)v(S.getY(I),S.getZ(I));else for(let I=0;I<P.count;I++){P.getMatrixAt(I,C);for(let F=0;F<S.count;F++)u.fromBufferAttribute(S,F).applyMatrix4(C),v(u.y,u.z)}}return c};return t.userData={spin:i,reach:m,clear(){h=0,P.count=0},stick(w,x,A,R=1){let c=h++%d;M.position.set(Math.max(-.8,Math.min(.8,x)),0,0),M.rotation.set(A,0,0),M.scale.set((.5+Math.random()*.9)*R,1+c%24*.0018,.7+Math.random()*.5),M.updateMatrix(),P.setMatrixAt(c,M.matrix),P.setColorAt(c,L.set(w)),P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0,P.count=Math.min(d,h)}},t}var qu=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0}],Ot=(e,n)=>new f.MeshLambertMaterial({color:e,...n}),vt=e=>Kt(e.map(n=>n.index?n.toNonIndexed():n)),aa=new a.ShaderMaterial({side:a.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new a.Color},low:{value:new a.Color},sun:{value:new a.Color},dir:{value:new a.Vector3},gnd:{value:new a.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Yu(e,n,t,i){let r=(m,w,x)=>{let A=[],R=[],c=[],v=m[0].length;m.forEach((S,I)=>S.forEach((F,N)=>{if(A.push(...F),R.push(...w?w(N,I):[0,0]),I&&N){let W=(I-1)*v+N-1,z=W+1,X=W+v,H=X+1;x?c.push(W,X,z,z,X,H):c.push(W,z,X,z,H,X)}}));let E=new a.BufferGeometry;return E.setAttribute("position",new a.Float32BufferAttribute(A,3)),E.setAttribute("uv",new a.Float32BufferAttribute(R,2)),E.setIndex(c),E.computeVertexNormals(),E},s=(m,w,x=0)=>[e.cx(w)+m,e.yAt(w)+x,-w],d=new f.MeshLambertMaterial({map:pt.ramp,color:t.ramp}),T=Ot(3881532,{side:a.DoubleSide}),b=Ot(2895411),P=Ot(2303274,{side:a.DoubleSide}),M=[],L=[];for(let m of e.pieces){let w=m.s.edge,x=hn(w,m.s),A=F=>hn(F,m.s),R=[],c=[];for(let F=9;F>0;F--)R.push(-m.s.flat-m.s.wall*F/9);for(let F=-3;F<=3;F++)R.push(m.s.flat*F/3);for(let F=1;F<=9;F++)R.push(m.s.flat+m.s.wall*F/9);let v=[0];for(let F=1;F<R.length;F++)v.push(v[F-1]+Math.hypot(R[F]-R[F-1],A(R[F])-A(R[F-1])));let E=m.a+(m.a>0?.001:0);for(let F=E;F<m.b-1;F+=3)c.push(F);c.push(m.b);for(let F=0;F<c.length-1;F+=40){let N=c.slice(F,F+40+1);if(N.length<2)break;let W=new a.Mesh(vt([r(N.map(X=>R.map(H=>s(H,X,A(H)))),(X,H)=>[v[X]/16,N[H]/16]),...[-1,1].map(X=>r(N.map(H=>[s(X*w,H,x),s(X*(w+1.6),H,x)]),(H,j)=>[H*.1,N[j]/16],X<0))]),d);W.receiveShadow=!0,n.add(W),n.add(new a.Mesh(vt([...[-1,1].map(X=>r(N.map(H=>[s(X*(w+1.6),H,x),s(X*(w+1.6),H,-2.4)]),null,X<0)),r(N.map(X=>[s(-w-1.6,X,-2.4),s(w+1.6,X,-2.4)]),null,!0)]),T));let z=[];for(let X of[-1,1]){for(let H=F?1:0;H<N.length;H++)if((F+H)%2===0||N[H]===m.b){let j=s(X*(w+1),N[H],x+.85);z.push(new a.BoxGeometry(.24,1.8,.24).translate(...j))}for(let H=1;H<N.length;H++)for(let j of[.8,1.6]){let Z=s(X*(w+1),N[H-1],x+j),D=s(X*(w+1),N[H],x+j),B=D[0]-Z[0],K=D[1]-Z[1],he=D[2]-Z[2],G=Math.hypot(B,K,he);z.push(new a.BoxGeometry(.14,.26,G).rotateX(Math.asin(-K/-G)*1).rotateY(Math.atan2(-B,-he)).translate((Z[0]+D[0])/2,(Z[1]+D[1])/2,(Z[2]+D[2])/2))}}n.add(new a.Mesh(vt(z),b))}let S=[-w-1.6,...R,w+1.6],I=F=>A(Math.max(-w,Math.min(w,F)));for(let F of[...m.a>0?[E]:[],m.b])M.push(r([S.map(N=>s(N,F,I(N)+.04)),S.map(N=>s(N,F,-2.4))]));m.a>0&&M.push(r([E,E+.7].map(F=>S.map(N=>s(N,F,I(N)+.05))))),L.push(r([m.b-1.6,m.b].map(F=>R.map(N=>s(N,F,A(N)+.06)))))}n.add(new a.Mesh(vt(M),P),new a.Mesh(vt(L),Ot(16730911)));let h=[];for(let m of e.gaps)for(let w=m.d-40;w<m.d-6;w+=11)for(let x of[-1,1])h.push(r([[s(0,w+4.4,.07),s(x*5.2,w,.07)],[s(0,w+1.4,.07),s(x*5.2,w-3,.07)]]));h.length&&n.add(new a.Mesh(vt(h),new f.MeshBasicMaterial({color:687359,side:a.DoubleSide})));let C=e.pads.map(m=>r([-3,-1,1,3].map(w=>[-1,-.33,.33,1].map(x=>[m.x+x*2.2,e.y(m.x+x*2.2,m.d+w)+.09,-m.d-w])),(w,x)=>[w/3,x/3]));C.length&&n.add(new a.Mesh(vt(C),new f.MeshBasicMaterial({map:pt.pad,side:a.DoubleSide})));let u=i.coins=new f.InstancedMesh(new f.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Ot(16762394,{emissive:9067008}),Math.max(1,e.coins.length));u.frustumCulled=!1,n.add(u);let p=[];for(let m=e.len-Ji;m<e.len-12;m+=13)for(let w of[-1,1])p.push(r([[s(0,m+5,.07),s(w*6.5,m,.07)],[s(0,m+1.8,.07),s(w*6.5,m-3.2,.07)]]));n.add(new a.Mesh(vt(p),new f.MeshBasicMaterial({color:16730911,side:a.DoubleSide})));for(let m of e.kicks){let x=[];for(let v=0;v<=8;v++){let E=m.d+m.len*v/8*.999;x.push([-1,-.5,0,.5,1].map(S=>[m.x+S*m.hw,e.y(m.x+S*m.hw*.98,E+.001)+.03,-E]))}let A=v=>[v[0],e.yAt(-v[2])-.4,v[2]],R=new a.Mesh(vt([r(x),r([x[8],x[8].map(A)]),...[0,4].map(v=>r(x.map(E=>[E[v],A(E[v])]),null,v===0))]),Ot(16730911,{side:a.DoubleSide}));R.receiveShadow=!0,R.castShadow=!0,n.add(R);let c=[];for(let v=0;v<3;v++){let E=m.d+2.6+v*2.6,S=I=>e.y(m.x,E+I)+.1;for(let I of[-1,1])c.push(r([[[m.x,S(1.5),-E-1.5],[m.x+I*2.2,S(0),-E]],[[m.x,S(.7),-E-.7],[m.x+I*2.2,S(-.8),-E+.8]]]))}n.add(new a.Mesh(vt(c),new f.MeshBasicMaterial({color:16777215,side:a.DoubleSide})))}}function Ku(e,n,t,i){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],s=[];for(let v=-160;v<=e.d1+950;v+=32)s.push(v);let o=i()*9,l=(v,E)=>{let S=Math.max(0,Math.abs(v)-45),I=Math.sin(v*.021+E*.013+o)*.5+Math.sin(v*.047-E*.029+o*2)*.3+Math.sin(E*.071+v*.09)*.2,F=Math.max(0,E-e.d1-90);return Math.min(S,200)*.17*(1+I)+(S>260?(t.night?20:150)*Math.min(1,(S-260)/60)*(.8+I*.5):0)+I*9+Math.min(1,F/700)*150*(.8+I*.6)},d=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,T=(v,E)=>d(E)+l(v,E),b=[],P=[],M=new a.Color(t.ground),L=new a.Color(t.rock),h=new a.Color,C=(v,E)=>[v+e.cx(E),T(v,E),-E],u=(v,E,S)=>{b.push(...v,...E,...S);let I=E[0]-v[0],F=E[1]-v[1],N=E[2]-v[2],W=S[0]-v[0],z=S[1]-v[1],X=S[2]-v[2],H=F*X-N*z,j=N*W-I*X,Z=I*z-F*W,D=Math.abs(j)/Math.hypot(H,j,Z);h.copy(L).lerp(M,Math.max(0,Math.min(1,(D-.62)*5))).offsetHSL(0,0,(i()-.5)*.035);for(let B=0;B<3;B++)P.push(h.r,h.g,h.b)};for(let v=0;v<s.length-1;v++)for(let E=0;E<r.length-1;E++){let S=C(r[E],s[v]),I=C(r[E+1],s[v]),F=C(r[E],s[v+1]),N=C(r[E+1],s[v+1]);u(S,I,F),u(I,N,F)}let p=new a.BufferGeometry;p.setAttribute("position",new a.Float32BufferAttribute(b,3)),p.setAttribute("color",new a.Float32BufferAttribute(P,3)),p.computeVertexNormals(),n.add(new a.Mesh(p,new f.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let m=new f.Object3D,w=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,x=v=>{let E=-120+i()*(e.d1+800);return[(i()<.5?-1:1)*(v+i()**1.6*330),E]};if(t.kind==="tower"){let v=new a.BoxGeometry(1,1,1).translate(0,.5,0),E=new f.InstancedMesh(v,new f.MeshBasicMaterial({map:pt.win}),w);for(let S=0;S<w;S++){let[I,F]=x(48);m.position.set(I+e.cx(F),T(I,F)-6,-F),m.scale.set(14+i()*16,26+i()*i()*170,14+i()*16),m.rotation.set(0,0,0),m.updateMatrix(),E.setMatrixAt(S,m.matrix),E.setColorAt(S,h.setHSL(.55+i()*.3,.35,.55+i()*.25))}E.frustumCulled=!1,n.add(E);return}let A=(v,E)=>{let S=v.index?v.toNonIndexed():v,I=S.attributes.position.count,F=new Float32Array(I*3);h.set(E);for(let N=0;N<I;N++)h.toArray(F,N*3);return S.setAttribute("color",new a.BufferAttribute(F,3)),S},R=t.kind==="pine"?Kt([A(new f.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,E,S])=>[A(new f.ConeGeometry(v,E,7).translate(0,S,0),t.tree),...t.snow?[A(new f.ConeGeometry(v*.72,E*.66,7).translate(0,S+E*.2,0),16777215)]:[]])]):Kt([A(new f.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),A(new f.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),A(new f.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),A(new f.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),A(new f.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),c=new f.InstancedMesh(R,new f.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),w);for(let v=0;v<w;v++){let[E,S]=x(30),I=(t.kind==="pine"?1.1:.9)+i()*1.3;m.position.set(E+e.cx(S),T(E,S)-1,-S),m.rotation.set(0,i()*6,0),m.scale.set(I,I*(.85+i()*.5),I),m.updateMatrix(),c.setMatrixAt(v,m.matrix),c.setColorAt(v,h.setHSL(0,0,.72+i()*.28))}c.frustumCulled=!1,n.add(c)}function $u(e,n,t,i,r){let s=new a.Vector3;for(let o of e.L.hazards){let l=e.cx(o.d),d=e.yAt(o.d),T=new f.Group;if(T.userData.h=o,o.type==="slick"){let P=[],M=[],L=u=>{for(let p=0;p<34;p++){let m=p/34*Math.PI*2,w=u*(1+.1*Math.sin(m*3+o.d)+.07*Math.sin(m*7)),x=o.u+Math.cos(m)*o.hw*w,A=o.d+Math.sin(m)*o.hl*w;P.push(e.cx(A)+x,e.y(e.cx(A)+x,A)+.07,-A)}},h=[.02,.35,.65,.85,1];h.forEach(L);for(let u=0;u<h.length-1;u++)for(let p=0;p<34;p++){let m=u*34+p,w=u*34+(p+1)%34;M.push(m,w,m+34,w,w+34,m+34)}let C=new a.BufferGeometry;C.setAttribute("position",new a.Float32BufferAttribute(P,3)),C.setIndex(M),C.computeVertexNormals(),T.add(new a.Mesh(C,new f.MeshStandardMaterial({color:t.snow?10478847:723986,roughness:.04,metalness:t.snow?.1:.35,transparent:!0,opacity:t.snow?.82:.93,side:a.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(o.type==="boulder"){let b=new f.IcosahedronGeometry(1,t.snow?3:1),P=b.attributes.position;for(let L=0;L<P.count;L++){s.fromBufferAttribute(P,L);let h=t.snow?1:1+.13*Math.sin(s.x*5.1+s.y*7.3)+.09*Math.sin(s.z*8.7+s.x*3);P.setXYZ(L,s.x*h,s.y*h,s.z*h)}b.computeVertexNormals();let M=new a.Mesh(b,new f.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new a.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));M.scale.setScalar(o.r),M.castShadow=!0,t.snow&&M.add(new a.Mesh(vt([0,1,2,3,4,5,6].map(L=>new f.IcosahedronGeometry(.17,0).translate(...s.setFromSphericalCoords(.95,L*.8+.3,L*2.4).toArray()))),Ot(8360870))),T.add(M),r.moving=!0}else if(o.type==="ball"){let b=e.shape(o.d),P=b.edge+2.4,M=o.L+o.r+.3,L=hn(b.edge,b),h=new a.Mesh(vt([...[-1,1].flatMap(w=>[new a.BoxGeometry(.9,M-L+3,.9).translate(w*P,(M+L)/2-1.5,0),new a.BoxGeometry(.4,6.4,.4).rotateZ(w*.8).translate(w*(P-2.2),M-2.2,0)]),new a.BoxGeometry(P*2+1,1,1.1).translate(0,M,0),new a.BoxGeometry(1.8,.9,1.7).translate(0,M-.7,0)]),Ot(16757274));h.position.set(l,d,-o.d),n.add(h);let C=T.userData.swing=new f.Group,u=o.L;C.position.set(l,d+M,-o.d);let p=new a.Mesh(vt([new f.SphereGeometry(o.r,22,16),new f.CylinderGeometry(.5,.7,.8,10).translate(0,o.r+.1,0)]).translate(0,-u,0),new f.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),m=new a.Mesh(new f.CylinderGeometry(o.r*1.012,o.r*1.012,.6,24,1,!0).translate(0,-u,0),Ot(16726815));p.castShadow=!0,C.add(p,m,new a.Mesh(vt(Array.from({length:14},(w,x)=>new a.BoxGeometry(x%2?.34:.14,(u-o.r)/14+.05,x%2?.14:.34).translate(0,-(x+.5)*(u-o.r)/14,0))),Ot(2303533))),T.add(C)}else if(o.type==="magnet"){let b=e.shape(o.d),P=o.side*(b.flat+4.5),M=hn(b.flat+4.5,b)+11,L=o.side*(b.edge+2.2),h=new f.Group,C=new f.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),u=[-1,1].map(x=>new f.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,x*2.6,0)),p=[-1,1].map(x=>new f.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,x*2.6,0));h.add(new a.Mesh(vt([C,...u]),Ot(15736622)),new a.Mesh(vt(p),new f.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),h.children[0].castShadow=!0,h.position.set(l+P,d+M,-o.d),o.side<0&&(h.rotation.y=Math.PI),h.rotation.order="YZX",h.scale.setScalar(1.7),T.userData.magnet=h,n.add(new a.Mesh(vt([new a.BoxGeometry(1,M+6,1).translate(l+L,d+M/2,-o.d),new a.BoxGeometry(Math.abs(L-P),1,1).translate(l+(L+P)/2,d+M,-o.d)]),Ot(16757274)));let m=[];for(let x of[-17,-8.5,0,8.5])for(let A of[-4.5,0,4.5]){let R=(c,v)=>{let E=o.d+x+v;return[e.cx(E)+A+c*o.side,e.y(e.cx(E)+A+c*o.side,E)+.08,-E]};for(let c of[-1,1])for(let v of[[R(1.5,0),R(0,c*2),R(-1.1,c*2)],[R(1.5,0),R(-1.1,c*2),R(.4,0)]])m.push(...v.flat())}let w=new a.BufferGeometry;w.setAttribute("position",new a.Float32BufferAttribute(m,3)),w.computeVertexNormals(),n.add(new a.Mesh(w,new f.MeshBasicMaterial({color:16723790,side:a.DoubleSide}))),T.add(h)}n.add(T),r.hazards.push(T)}}function Ko(e){let n=new f.Group,t=qu[e.L.world],i=bn(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[]};Yu(e,n,t,r),$u(e,n,t,i,r),Ku(e,n,t,i);let s=[];for(let h=24;h<e.len;h+=48){if(e.gapAt(h))continue;let C=e.shape(h).edge;for(let u of[-1,1])s.push(new a.BoxGeometry(1.5,90,1.5).translate(e.cx(h)+u*(C-1),e.yAt(h)-46.5,-h));s.push(new a.BoxGeometry(C*2,1.6,1.4).translate(e.cx(h),e.yAt(h)-14,-h))}for(let h=e.d0+14;h<e.d1;h+=48)for(let C of[-1,1])s.push(new a.BoxGeometry(3,90,3).translate(e.endX+C*(An-4),e.deckY-47,-h));n.add(new a.Mesh(vt(s),Ot(t.night?4870008:8091504)));let o=e.d1-e.d0,l=e.endX,d=e.deckY,T=new a.Mesh(new a.PlaneGeometry(An*2+4,o).rotateX(-Math.PI/2).translate(l,d,-(e.d0+o/2)),Ot(16777215,{map:pt.lot}));{let h=T.geometry.attributes.uv;for(let C=0;C<4;C++)h.setXY(C,h.getX(C)*6,h.getY(C)*o/9)}T.receiveShadow=!0,n.add(T);let b=[];for(let h of[-1,1])b.push(new a.BoxGeometry(1.4,3,o).translate(l+h*(An+1.3),d+.4,-(e.d0+o/2)));b.push(new a.BoxGeometry(An*2+4,2.4,.6).translate(l,d-1.3,-e.d0)),n.add(new a.Mesh(vt(b),Ot(16730911)));let P=[new a.PlaneGeometry(An*2,.3).rotateX(-Math.PI/2).translate(l,d+.03,4.6-e.row0)],M=vt([0,-1,1,-2,2].map(h=>new a.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(h*9,0,0)));for(let h=0;h<an;h++){let C=-(e.row0+h*e.rowGap+e.numAt+3);P.push(new a.PlaneGeometry(An*2,.3).rotateX(-Math.PI/2).translate(l,d+.03,C));let u=new a.Mesh(M,new f.MeshBasicMaterial({map:ia("x"+Qn[h],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.position.set(l,d+.05,C+3),u.material.map.userData.keep=!1,r.nums.push(u.material),n.add(u)}n.add(new a.Mesh(vt(P),new f.MeshBasicMaterial({color:16777215})));let L=r.boss=new f.Group;{let h=new f.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),C=new a.Mesh(vt([new f.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new f.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),h),u=new a.Mesh(vt(nr.map(w=>new f.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,w,0))),Ot(16730911));C.castShadow=!0;let p=new a.Mesh(new f.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new f.MeshBasicMaterial({map:ia("x5","#14171c",256,128,null),transparent:!0}));p.material.map.userData.keep=!1,p.position.y=9.8;let m=p.clone();m.rotation.y=1.12,L.add(C,u,p,m),L.position.set(l,d,-(e.boss+7)),n.add(L)}for(let h of e.L.walls){let C=e.cx(h.d)+h.u,u=new a.Mesh(new a.BoxGeometry(h.hw*2,h.h+2,1.3).translate(0,h.h/2-1,0),Ot(16777215,{map:h.steel?pt.steelgate:pt.brick}));h.amp&&n.add(new a.Mesh(vt([-.9,.9].map(m=>new a.BoxGeometry(26,.16,.22,1).translate(e.cx(h.d),e.yAt(h.d)+.08,m-h.d))),Ot(2895411))),u.castShadow=u.receiveShadow=!0,u.position.set(C,e.y(C,h.d),-h.d),n.add(u),r.walls.push(u)}return r.sign=(h,C,u,p,m=2.6)=>{let w=ia(h+"T","#ffffff");w.userData.keep=!1;let x=new f.Sprite(new f.SpriteMaterial({map:w,depthTest:!1,transparent:!0,fog:!1}));return x.scale.set(m*2,m,1),x.position.set(C,u,-p),x.renderOrder=8,x.userData.need=h,n.add(x),r.signs.push(x),x},r}function ra(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var Mt=1382429,yn=1780280,rr=12831441,wn=2830392,Ai=16774351,oa=13832731,ct=-1,bi=(e,n,t)=>e+(n-e)*t;function Zu(e,{g:n=.28,taper:t=.84,pillars:i=1.15,glassTo:r=99,step:s=.3,bed:o}={}){let l=[];for(let h=0;h<e.length-1;h++){let C=Math.max(1,Math.round((e[h+1][0]-e[h][0])/s));for(let u=0;u<C;u++)l.push(e[h].map((p,m)=>bi(p,e[h+1][m],u/C)))}l.push(e.at(-1));let d=([h,C,u,p,m])=>{let w=u>C+.02,x=m*t,A=[[0,n],[p*.8,n],[p,n+.12],[p*1.015,bi(n,C,.55)],[p*.985,C-.07],[p*.93,C]];return w?A.push([bi(p*.93,m,.9),C+.015],[bi(m,x,.5),bi(C,u,.5)],[x,u-.07],[x*.9,u],[0,u+.02]):A.push([p*.8,C+.015],[p*.6,C+.025],[p*.4,C+.03],[p*.2,C+.035],[0,C+.04]),A.map(([R,c])=>[R,c,h]).concat(A.slice(1,-1).reverse().map(([R,c])=>[-R,c,h]))},T=l.map(d),b=T[0].length,P=[],M=[],L=(h,C,u,p)=>{P.push(...h,...C,...u),M.push(p,p,p)};for(let h=0;h<T.length-1;h++){let[C,u,p]=l[h],[m,w,x]=l[h+1],A=p>u+.3&&x>w+.3,R=Math.abs(x-p)/(m-C)>.32,c=(C+m)/2,v=Math.abs((c/i%1+1)%1-.5)<.13;for(let E=0;E<b;E++){let S=T[h][E],I=T[h][(E+1)%b],F=T[h+1][E],N=T[h+1][(E+1)%b],W=E<b/2?E:b-1-E,z=ct;W===0||W===1?z=Mt:W>=6&&R&&(p>u+.02||x>w+.02)?z=(W>=8||A,yn):(W===6||W===7)&&A&&!v&&c<r?z=yn:o&&W>=6&&c>o&&!A&&(z=Mt),L(S,I,F,z),L(I,N,F,z)}}for(let[h,C]of[[0,0],[T.length-1,1]]){let u=T[h],p=[0,(u[0][1]+u[10][1])/2,u[0][2]];for(let m=0;m<b;m++){let w=u[m],x=u[(m+1)%b];C?L(p,w,x,ct):L(p,x,w,ct)}}return{pos:P,col:M}}var $o=()=>({geos:[],cols:[]}),xt=(e,n,t)=>{let i=n.index?n.toNonIndexed():n;e.geos.push(i),e.cols.push(new Array(i.attributes.position.count).fill(t))},Re=(e,n,t,i,r,s,o,l,d=1,T=1,b=1)=>xt(e,new a.BoxGeometry(t,i,r,d,T,b).translate(s,o,l),n),gn=(e,n,t)=>{let{pos:i,col:r}=Zu(n,t),s=i.length/9,o=new a.BufferGeometry;o.setAttribute("position",new a.Float32BufferAttribute(i,3)),o.setAttribute("uv",new a.Float32BufferAttribute(new Float32Array(s*6),2)),e.geos.push(bo(o,.6)),e.cols.push(r)};function Xn(e,{w:n,hl:t,nose:i,tail:r,belt:s,doors:o=[],sill:l=.42}){for(let d of[-1,1]){Re(e,Ai,n*.46,.13,.08,d*n*.66,i-.13,-t+.01),Re(e,oa,n*.44,.14,.08,d*n*.68,r-.16,t-.01);for(let T of o)Re(e,Mt,.02,s-l,.03,d*(n*1.012),(s+l)/2,T);Re(e,ct,.2,.14,.12,d*(n+.1),s+.08,(o[0]??-.6)+.08);for(let T of o.slice(1))Re(e,wn,.03,.04,.2,d*n*1.02,s-.15,T-.2)}Re(e,wn,n*1,.16,.1,0,i-.32,-t-.01,4);for(let d of[-t,t])Re(e,Mt,n*1.9,.16,.14,0,.38,d,6);Re(e,15921902,.5,.12,.03,0,.42,t+.08),Re(e,15921902,.5,.12,.03,0,.42,-t-.08)}function Zt(e,n,t,i,r,s=.24){for(let o of r)for(let l of[-1,1])n.at.push([l*t,i,o]),n.r=i,xt(e,new f.CylinderGeometry(i+.08,i+.08,.06,14).rotateZ(Math.PI/2).translate(l*(t-.005),i+.03,o),Mt),xt(n,new f.CylinderGeometry(i,i,s,14).rotateZ(Math.PI/2).translate(l*(t-s/2+.05),i,o),Mt),xt(n,new f.CylinderGeometry(i*.62,i*.62,.03,7).rotateZ(Math.PI/2).translate(l*(t+.06),i,o),rr)}var ju={hatch(e,n){gn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Xn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),Zt(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){gn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Xn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),Zt(e,n,.98,.35,[-1.45,1.4])},sport(e,n){gn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Xn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Re(e,Mt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Re(e,Mt,.06,.26,.2,t*.62,.97,2.05);Zt(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){gn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Xn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Re(e,wn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);Zt(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){gn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Xn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Re(e,ct,.1,.2,2,t*.97,1.22,1.62,1,1,7);Re(e,ct,2,.2,.1,0,1.22,2.6,6),Zt(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){gn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Xn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Re(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);Zt(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){gn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Xn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),Zt(e,n,1,.36,[-3.1,3.05])},bus(e,n){gn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Re(e,yn,2.3,1.25,.05,0,2,-5.22,5,3),Re(e,yn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Re(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Re(e,Ai,.4,.2,.06,t*.9,.85,-5.22),Re(e,oa,.3,.3,.06,t*1,1,5.22),Re(e,Mt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Re(e,Mt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Re(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);Zt(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){gn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Re(e,Mt,1,.24,7,0,.72,.8,3,1,18);let t=(i,r,s,o)=>xt(e,new f.CylinderGeometry(i,i,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,s),o);t(1.08,6.4,1.05,14278371);for(let i of[-1.4,1.05,3.5])t(1.1,.34,i,14753053);for(let i of[-1,1])Re(e,16756736,.03,.62,.62,i*1.1,1.85,0),Re(e,Ai,.36,.16,.06,i*.8,.95,-4.43),Re(e,oa,.3,.16,.06,i*.8,.8,4.3);Zt(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){gn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Re(e,Mt,1.6,.4,7.4,0,1.1,.1,4,1,18),Re(e,ct,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Re(e,ct,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let i of[-1,1])Re(e,wn,.08,1.5,.14,i*1.58,2.3,-.8+t*1.12,1,4);Re(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Re(e,Ai,.4,.2,.06,t*1,1.3,-4.02),Re(e,oa,.3,.2,.06,t*1.1,1.4,4.08);Zt(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){gn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Xn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])Re(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),Re(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);Re(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),Zt(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let i of[-1,1]){Re(e,Mt,.8,1,6.4,i*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)Re(e,wn,.1,.5,.6,i*1.7,.55,-2.1+r*.95)}Re(e,wn,2,.4,3,0,1.15,.4,4,1,6),Re(e,ct,3,1.4,3.4,0,2,1.4,7,3,8),Re(e,Mt,2.6,.3,1.2,0,2.8,2.3,5,1,3),Re(e,yn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),Re(e,ct,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(i,r,s,o,l,d,T)=>{let b=Math.hypot(d-o,T-l);xt(e,new a.BoxGeometry(r,s,b,2,2,Math.ceil(b/.45)).rotateX(Math.atan2(d-o,-(T-l))).translate(.6,(o+d)/2,(l+T)/2),i)};t(ct,.55,.6,2.2,-.2,3.7,-2.5),t(ct,.45,.5,3.75,-2.4,1.3,-4),t(rr,.2,.2,2.9,-.2,3.2,-2),Re(e,wn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let i=0;i<4;i++)Re(e,rr,.2,.3,.3,.6-.66+i*.44,.3,-4.45)},wagon(e,n){Re(e,Mt,2.2,.35,9,0,.95,0,4,1,20),Re(e,ct,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let i of[-1,1])Re(e,wn,.08,1.8,.14,i*1.53,2.05,-3.9+t*1.11,1,4);Re(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),Zt(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){Re(e,Mt,2.4,.45,10.6,0,.95,0,4,1,24),Re(e,ct,2.5,1.9,6.6,0,2.1,1.9,6,4,16),Re(e,ct,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),Re(e,Mt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),Re(e,yn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){Re(e,yn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),Re(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let i=0;i<5;i++)Re(e,wn,.05,.8,.8,t*1.26,2.4,-.4+i*1.15)}Re(e,ct,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),Re(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),Re(e,Ai,.7,.4,.08,0,2.2,-5.18,2),Re(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])xt(e,new f.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),Mt);Zt(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(i,r,s,o,l,d)=>xt(e,new f.CylinderGeometry(r,i,s,16,Math.max(2,Math.round(s/.45))).rotateX(-Math.PI/2).translate(0,o,l),d);t(1.15,1.15,6.4,1.9,0,ct),t(1.15,.45,1.6,1.86,-4,ct),t(.45,.12,.5,1.84,-5.05,Mt),t(.45,1.15,2.9,2.05,4.6,ct),Re(e,yn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let i of[-1,1]){xt(e,new a.BoxGeometry(4.4,.18,1.9,12,1,5).translate(i*3,0,0).rotateY(-i*.32).translate(0,1.45,.3),14673388),Re(e,16726832,.12,.7,1,i*5.05,1.75,2,1,2,2),xt(e,new a.BoxGeometry(2,.14,1.1,6,1,3).translate(i*1.1,2.5,5.2),14673388),xt(e,new f.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(i*2.4,.95,.2),16726832),xt(e,new f.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(i*2.4,.95,-.78),Mt);for(let r=0;r<9;r++)Re(e,yn,.05,.28,.3,i*1.14,2.1,-2.6+r*.66);Re(e,16726832,.04,.16,6.2,i*1.15,1.72,0,1,1,14)}xt(e,new a.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[i,r]of[[0,-3],[-1.3,1],[1.3,1]])Re(e,Mt,.14,.7,.14,i,.7,r),n.at.push([i,.32,r]),n.r=.32,xt(n,new f.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(i,.32,r),Mt)},barrel(e){let n=(t,i,r,s,o=1)=>xt(e,new f.CylinderGeometry(t,t,i,18,o).translate(0,r,0),s);n(1.14,2.9,1.47,ct,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,wn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let i=t/6*Math.PI*2;xt(e,new a.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(i),6481436)}for(let t=0;t<5;t++){let i=t*1.3+.4,r=.4+t*.37%.8;xt(e,new a.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(i),6481436)}},melon(e){let n=new f.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3){let s=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,o=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,l=Math.floor((Math.atan2(o,s)/Math.PI+1)*7)%2?1863212:6539583;i.push(l,l,l)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(i),xt(e,new f.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,i,r,s,o=1)=>xt(e,new f.CylinderGeometry(t,t,i,18,o).translate(0,r,0),s);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,ct,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,ct);for(let t=0;t<6;t++){let i=.3+t*.43%.9;xt(e,new a.BoxGeometry(.3,i,.08,1,2).translate(0,2.44-i/2,1.23).rotateY(t*1.05),ct)}xt(e,new f.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},loo(e){Re(e,ct,2.1,3,2.1,0,1.6,0,6,7,6),Re(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),Re(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),Re(e,Mt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])xt(e,new a.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),xt(e,new f.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),ct),xt(e,new a.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),Mt)}},Zo={},ar={},Qu=new a.Color,Ju=(e,n,t,i)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+i*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function ep(e,n){let t=e.attributes.position,i=e.attributes.normal,r=new Map,s=new Uint16Array(t.count),o=[],l=[],d=[];for(let M=0;M<t.count;M++){let L=t.getX(M),h=t.getY(M),C=t.getZ(M),u=`${Math.round(L*500)},${Math.round(h*500)},${Math.round(C*500)},${n[M]}`,p=r.get(u);p==null&&(r.set(u,p=d.length),o.push(L,h,C),l.push(0,0,0),d.push(n[M])),l[p*3]+=i.getX(M),l[p*3+1]+=i.getY(M),l[p*3+2]+=i.getZ(M),s[M]=p}let T=d.length,b=new Float32Array(T*3),P=new Float32Array(T);for(let M=0;M<T;M++){let[L,h,C]=[0,1,2].map(m=>Math.round(o[M*3+m]*20)/20),u=o[M*3+1];for(let m=0;m<3;m++)b[M*3+m]=Ju(L,h,C,m+1);P[M]=.04+u*.13+(b[M*3+1]+1)*.045*Math.min(1.6,u);let p=Math.hypot(l[M*3],l[M*3+1],l[M*3+2])||1;for(let m=0;m<3;m++)l[M*3+m]/=p}return{pos:new Float32Array(o),N:b,flat:P,paint:d,index:new a.BufferAttribute(s,1),normal:new a.Float32BufferAttribute(l,3)}}function jo(e,n){let t=e+n;if(ar[t])return ar[t];let i=Zo[e];if(!i){let o=$o(),l=$o();l.at=[],ju[e](o,l);let d=$t[e].big??1,T=Kt([...o.geos,...l.geos]).scale(d,d,d);for(let P of l.at)P.forEach((M,L)=>P[L]=M*d);l.r*=d;let b=[...o.cols.flat(),...l.cols.flat()];i=Zo[e]={geo:T,cols:b,body:o.cols.flat().length,soft:ep(T,b),wheels:{at:l.at,r:l.r}}}let r=new a.BufferGeometry,s=o=>{let l=new Float32Array(o.length*3);return o.forEach((d,T)=>Qu.set(d===ct?n:d).toArray(l,T*3)),new a.BufferAttribute(l,3)};return r.setAttribute("position",i.geo.attributes.position),r.setAttribute("normal",i.geo.attributes.normal),r.setAttribute("color",s(i.cols)),r.boundingSphere=new f.Sphere(new a.Vector3(0,$t[e].h/2,0),$t[e].hl*1.6+2),r.userData={kind:e,body:i.body,soft:i.soft,paint:s(i.soft.paint),wheels:i.wheels,keep:!0},ar[t]=r}var In=new a.Vector3,Un=new a.Vector3,Nn=new a.Vector3,sa=new f.Quaternion,la={},or=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function fi(e,n){let t=e.userData;if(t.cap)return;let i=e.geometry,{soft:r,kind:s,paint:o}=i.userData,l=(la[s]??(la[s]=[])).pop();if(!l){let d=new a.BufferGeometry,T=new a.BufferAttribute(new Float32Array(r.pos.length),3);T.setUsage(f.DynamicDrawUsage),d.setAttribute("position",T),d.setAttribute("normal",r.normal),d.setIndex(r.index),d.boundingSphere=i.boundingSphere.clone(),d.boundingSphere.radius+=3,l={g:d,cap:new Float32Array(r.flat.length)}}l.g.setAttribute("color",o),l.g.attributes.position.array.set(r.pos),l.g.attributes.position.needsUpdate=!0,l.g.setDrawRange(0,1/0),l.cap.fill(99),t.src=i,t.soft=l,t.cap=l.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=l.g,e.material=n}function wi(e){let n=e.userData;n.cap&&(la[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var Qo=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function Jo(e,n,t){let i=e.userData,r=i.src.userData.soft,s=i.c.K,o=r.pos,l=r.N,d=r.flat,T=i.cap,b=e.geometry.attributes.position.array,P=T.length,{R:M,W:L}=n,h=M*M;sa.copy(e.quaternion).invert(),In.copy(n.p).sub(e.position).applyQuaternion(sa),Un.copy(n.axis).applyQuaternion(sa),Nn.copy(n.fwd).applyQuaternion(sa);let C=In.y-M,u=or(1.6-C),p=Math.abs(Nn.x)*s.hw+Math.abs(Nn.z)*s.hl,m=In.x*Nn.x+In.z*Nn.z,w=-m,x=Math.sqrt(.6*M),A=i.bite=Math.max(i.bite,u*Math.max(0,Math.min(1,(x+.9-w+p)/(2*p+.9)))),R=i.c.state===1;R&&w+p<.4&&(i.slam||(i.hold=[Un.x,Un.z,In.x*Un.x+In.z*Un.z]),i.slam=Math.min(1,i.slam+t/.15));let[c,v,E]=i.slam?i.hold:[Un.x,Un.z,In.x*Un.x+In.z*Un.z],S=i.slam*i.slam,I=.85/(1+s.w*.22)*or(A*3)*u,F=Math.sin(I),N=Math.cos(I),W=(s.hl>4?.95:.55)*or(A*1.5-.15)*(1-S),z=Math.sin(W),X=Math.cos(W);for(let H=0,j=0;H<P;H++,j+=3){let Z=o[j],D=o[j+1],B=o[j+2],K=Z*Nn.x+B*Nn.z-m,he=Z*c+B*v-E,G=Math.abs(he)-L,ie=d[H],ge=D,Pe=0,_e=0;if(K>x){let Ye=K-x;ge=D*N+Ye*F,Pe=Ye*(N-1)-D*F}G>0&&W>0&&(_e=Math.max(G*(X-1)-ge*z,.05*D-G)*Math.sign(he),ge=ge*X+G*z);let Oe=K+Pe-.35;if(Oe<M&&Oe>-M){let Ye=Oe<=0?C:In.y-Math.sqrt(h-Oe*Oe);G>0&&(Ye+=G*2.4),Ye<ie&&(Ye=ie),Ye<T[H]&&(T[H]=Ye)}if(S&&T[H]>ie){let Ye=ie+(Math.max(D,ie)-ie)*(1-S);Ye<T[H]&&(T[H]=Ye)}ge>T[H]&&(ge=T[H]);let At=D>.15&&ge<D?1-ge/D:0,He=.3*At+Pe;K<0&&K>-2.6&&R&&(ge+=.45*At*Math.sin(-K*1.208)*u),b[j]=Z*(1+.22*At)+l[j]*.15*At+Nn.x*He+c*_e,b[j+1]=ge,b[j+2]=B*(1+.15*At)+l[j+2]*.15*At+Nn.z*He+v*_e}return e.geometry.attributes.position.needsUpdate=!0,w<-p-2.7&&(i.slam===1||!R)&&(i.out=!0),w}function es(e,n){let t=e.userData.rest+=n,i=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*i*r,1+1.6*i*r*r,1+.13*i*r),!1)}function sr(e,n,t=0){let i=e.userData,r=e.geometry.attributes.position.array,s=i.src.userData.soft.N,o=i.cap.length;for(let l=0,d=0;l<o;l++,d+=3){let T=n*(t?Math.max(.35,1+t*r[d]):1);r[d]=r[d]*(1-.1*T)+s[d]*.17*T,r[d+1]=r[d+1]*(1-.2*T)+s[d+1]*.15*T,r[d+2]=r[d+2]*(1-.07*T)+s[d+2]*.17*T}e.geometry.attributes.position.needsUpdate=!0}function ts(e){let t=new f.InstancedBufferGeometry,i=new a.PlaneGeometry(1,1);t.index=i.index,t.setAttribute("position",i.attributes.position);let r=new Float32Array(420*4),s=new Float32Array(420*4),o=new Float32Array(420*2),l=(z,X,H)=>{let j=new f.InstancedBufferAttribute(X,H);return j.setUsage(f.DynamicDrawUsage),t.setAttribute(z,j),j},d=l("ip",r,4),T=l("ic",s,4),b=l("ix",o,2);t.instanceCount=420;let P=new a.Mesh(t,new a.ShaderMaterial({transparent:!0,depthWrite:!1,blending:a.CustomBlending,blendSrc:a.OneFactor,blendDst:a.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));P.frustumCulled=!1,P.renderOrder=5,e.add(P);let M=Array.from({length:420},()=>({life:0,p:new a.Vector3,v:new a.Vector3,c:new a.Color,c2:new a.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),L=0,h=260,C=new f.InstancedMesh(new a.BoxGeometry(.07,.07,1),new f.MeshBasicMaterial({toneMapped:!1}),h);C.frustumCulled=!1,e.add(C);let u=Array.from({length:h},()=>({life:0,p:new a.Vector3,v:new a.Vector3})),p=0,m=new f.Object3D,w=new a.Color,x=new a.Vector3;for(let z=0;z<h;z++)C.setColorAt(z,w.set(16777215));let A=new a.BoxGeometry(1,.07,.8,4,1,3),R=A.attributes.position;for(let z=0;z<R.count;z++){let X=R.getX(z),H=R.getZ(z);R.setY(z,R.getY(z)+.16*Math.sin(X*4+H*3)+.1*Math.cos(H*7))}let c=new f.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=z=>new f.MeshStandardMaterial({metalness:.3,roughness:.45,...z}),E=(z,X,H,j,Z)=>{let D=new f.InstancedMesh(z,X,H);D.frustumCulled=!1,D.castShadow=!0,e.add(D);for(let B=0;B<H;B++)D.setColorAt(B,w.set(16777215));return{mesh:D,rad:j,bounce:Z,i:0,a:Array.from({length:H},()=>({life:0,p:new a.Vector3,v:new a.Vector3,r:new f.Euler,w:new a.Vector3,s:1}))}},S={wheel:E(c,v({color:2369582,roughness:.9}),60,.42,.62),plate:E(A,v({flatShading:!0}),130,.12,.35),glass:E(new f.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:E(new f.IcosahedronGeometry(.34,1),new f.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:E(new a.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3),coin:E(new f.CylinderGeometry(.62,.62,.16,16),v({color:16762394,emissive:9067008}),110,.1,.45)},I=z=>(Math.random()-.5)*2*z,F=new a.Matrix4().makeScale(0,0,0),N=!0,W={puff(z,X,H,j,Z,D,{to:B=D,add:K=0,a:he=.8,up:G=0}={}){let ie=M[L++%420];ie.p.copy(z),ie.v.copy(X),ie.life=ie.max=H,ie.s=j,ie.g=Z,ie.c.set(D),ie.c2.set(B),ie.add=K,ie.a=he,ie.up=G,ie.r=Math.random()*6},spark(z,X,H,j,Z=16760906){for(let D=0;D<X;D++){let B=u[p%h];B.p.copy(z),B.v.set(I(1),Math.random()*.9,I(1)).normalize().multiplyScalar(H*(.3+Math.random()*.8)).add(j),B.life=.35+Math.random()*.5,C.setColorAt(p%h,w.set(Z)),p++}C.instanceColor.needsUpdate=!0},junk(z,X,H,j,Z,D=1,B=2.4){let K=S[z],he=K.i++%K.a.length,G=K.a[he];G.p.copy(X),G.v.set(H.x+I(j),H.y+Math.random()*j,H.z+I(j)),G.w.set(I(14),I(10),I(14)),G.r.set(I(3),I(3),I(3)),G.life=B,G.s=D,Z!=null&&(K.mesh.setColorAt(he,w.set(Z)),K.mesh.instanceColor.needsUpdate=!0)},fire(z,X,H=1){let j=new a.Vector3;for(let Z=0;Z<9*H;Z++)x.set(I(6),4+Math.random()*9,I(6)).addScaledVector(X,.75),j.set(I(2.6*H),Math.random()*2,I(2.6*H)).add(z),W.puff(j,x,1+Math.random()*.9,1.6*H,4.5*H,5722187,{to:10130574,a:.32,up:3});for(let Z=0;Z<18*H;Z++)x.set(I(1),Math.random()*1.1,I(1)).normalize(),j.copy(x).multiplyScalar(Math.random()*1.7*H).add(z),x.multiplyScalar(5+Math.random()*12).add(X),W.puff(j,x,.4+Math.random()*.5,1.2*H,2.6*H,Z%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(z,X,H){let j=!1;for(let D=0;D<420;D++){let B=M[D];if(B.life>0){j=!0,B.life-=z;let K=Math.max(0,B.life/B.max);B.v.multiplyScalar(Math.exp(-1.8*z)),B.v.y+=B.up*z,B.p.addScaledVector(B.v,z),w.copy(B.c2).lerp(B.c,K),r[D*4]=B.p.x,r[D*4+1]=B.p.y,r[D*4+2]=B.p.z,r[D*4+3]=B.s+B.g*(1-K),s[D*4]=w.r,s[D*4+1]=w.g,s[D*4+2]=w.b,s[D*4+3]=B.a*Math.min(1,K*2),o[D*2]=B.r+(1-K),o[D*2+1]=B.add}else r[D*4+3]=0}(j||N)&&(d.needsUpdate=T.needsUpdate=b.needsUpdate=!0),N=j;let Z=!1;for(let D=0;D<h;D++){let B=u[D];B.life>0?(B.on=!0,B.life-=z,B.v.y-=24*z,B.p.addScaledVector(B.v,z),m.position.copy(B.p),m.lookAt(x.copy(B.p).add(B.v)),m.scale.set(1,1,Math.min(1.6,B.v.length()*.035)),m.updateMatrix(),C.setMatrixAt(D,m.matrix),Z=!0):B.on!==!1&&(B.on=!1,C.setMatrixAt(D,F),Z=!0)}Z&&(C.instanceMatrix.needsUpdate=!0);for(let D in S){let B=S[D],K=!1;for(let he=0;he<B.a.length;he++){let G=B.a[he];if(G.life>0){G.on=K=!0,G.life-=z,G.v.y-=26*z,G.p.addScaledVector(G.v,z),G.r.x+=G.w.x*z,G.r.y+=G.w.y*z,G.r.z+=G.w.z*z;let ie=X.y(G.p.x,-G.p.z);ie!=null&&G.p.y<ie+B.rad*G.s&&G.p.y>ie-6&&(G.p.y=ie+B.rad*G.s,G.v.y<0&&(G.v.y*=-B.bounce),G.v.x*=.86,G.v.z*=.86,G.w.multiplyScalar(.72),Math.abs(G.v.y)<1.2&&(G.v.y=0,G.r.x*=.7,G.r.z*=.7)),m.position.copy(G.p),m.rotation.copy(G.r),m.scale.setScalar(G.s*Math.min(1,G.life*2.5)*Math.max(0,Math.min(1,(G.p.distanceTo(H)-5)/7))),m.updateMatrix(),B.mesh.setMatrixAt(he,m.matrix)}else G.on!==!1&&(G.on=!1,K=!0,B.mesh.setMatrixAt(he,F))}K&&(B.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let z of M)z.life=0;for(let z of u)z.life=0;for(let z in S)for(let X of S[z].a)X.life=0}};return W}var di=90;function ns(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],i=[],r=[];t.forEach(([C,u])=>{for(let p=0;p<30;p++){let m=p/30*Math.PI*2,w=1+.13*Math.sin(m*3+1)+.1*Math.sin(m*5+2)+.08*Math.sin(m*8);i.push(Math.cos(m)*C*w,u,Math.sin(m)*C*w)}});for(let C=0;C<t.length-1;C++)for(let u=0;u<30;u++){let p=C*30+u,m=C*30+(u+1)%30;r.push(p,m,p+30,m,m+30,p+30)}let s=new a.BufferGeometry;s.setAttribute("position",new a.Float32BufferAttribute(i,3)),s.setIndex(r),s.computeVertexNormals();let o=new f.InstancedMesh(s,new f.MeshStandardMaterial({roughness:.08,metalness:0,side:a.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),di);o.frustumCulled=!1,o.receiveShadow=!0,e.add(o);let l=new f.Object3D,d=new a.Color,T=new f.Quaternion,b=new a.Vector3(0,1,0),P=new a.Matrix4().makeScale(0,0,0),M=Array.from({length:di},()=>({on:!1,p:new a.Vector3,n:new a.Vector3,flow:new a.Vector3})),L=0,h=!0;for(let C=0;C<di;C++)o.setMatrixAt(C,P),o.setColorAt(C,d.set(16777215));return{mesh:o,add(C,u,p,m,w,x,A,R=1,c=!1){let v=L++%di,E=M[v];E.on=!0,E.quick=c,E.t=c?9:0,E.p.set(C,u,p),E.n.set(m.x,m.y,m.z),E.flow.set(0,w,-1).normalize(),E.size=A,E.long=R,E.yaw=c?0:Math.random()*6.28,E.h=.7+Math.random()*.6,o.setColorAt(v,d.set(x)),o.instanceColor.needsUpdate=!0,c&&this.put(v,E)},put(C,u){let p=1-Math.exp(-7*u.t),m=Math.min(1,u.t/2.5),w=u.size*(.15+.7*p+.15*m);l.position.copy(u.p).addScaledVector(u.flow,u.quick?0:u.size*m*.5).addScaledVector(u.n,.05),l.quaternion.setFromUnitVectors(b,u.n).multiply(T.setFromAxisAngle(b,u.yaw)),l.scale.set(w,u.quick?.6:1+u.h*(1-m)*p,w*u.long),l.updateMatrix(),o.setMatrixAt(C,l.matrix),h=!0},update(C){for(let u=0;u<di;u++){let p=M[u];p.on&&p.t<2.5&&(p.t+=C,this.put(u,p))}h&&(o.instanceMatrix.needsUpdate=!0,h=!1)},clear(){for(let C=0;C<di;C++)M[C].on=!1,o.setMatrixAt(C,P);h=!0,L=0}}}var Ee=e=>document.getElementById(e),dt=(e=0,n=0,t=0)=>new a.Vector3(e,n,t),Xt=(e,n,t)=>Math.max(n,Math.min(t,e)),Ve=e=>(Math.random()-.5)*2*e,En=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),yt=new Wi({canvas:Ee("view"),antialias:!0,powerPreference:"high-performance"});yt.shadowMap.enabled=!0;yt.shadowMap.type=a.PCFShadowMap;yt.toneMapping=a.NoToneMapping;var bt=new f.Scene,nt=new a.PerspectiveCamera(60,1,.5,3200),us=new a.Mesh(new f.SphereGeometry(2900,32,20),aa);bt.add(us);bt.fog=new f.Fog(16777215,200,1500);var da=new f.HemisphereLight(16777215,16777215,1.5),on=new f.DirectionalLight(16777215,3);on.castShadow=!0;on.shadow.mapSize.set(1024,1024);Object.assign(on.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});on.shadow.bias=-8e-4;on.shadow.normalBias=.06;bt.add(da,on,on.target);var vr=new f.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),ps=new f.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:a.DoubleSide});vr.userData.keep=ps.userData.keep=!0;var Te={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},Rt="load",Ni=!1,Hn=1,lr=null,Ze,Qe,O,Vt,ke,Pn,Ii=0,hs=0,is=0,pr=0,Dn=[],Fn=new Set,Yn=[],Jn=0,ft=0,ua={x:0,v:0},va={x:0,v:0},xa={x:0,v:0},ms=0,Ln=0,cr=60,pa=0,qn=0,as=0,ha=0,Fi=dt(),je=dt(),Pi=dt(0,-.2,-1),_n=dt(),yi=dt(),Cn=dt(0,1,0),Ie=dt(),Ue=dt(),ei=dt(),Tt=dt(1,0,0),rs=dt(0,0,-1),mi=dt(0,1,0),pi=new f.Quaternion,os=new a.Matrix4,vn=new f.Object3D,tp=Oo(Ee("view"),()=>{Ce.unlock(),Rt==="ready"&&!Bn&&vs()}),Kn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function Mn(e,n){let t=Ee("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let i=document.createElement("small");i.textContent=n,t.append(i)}}function Nt(e,n){if(!n&&Ln-as<.9)return;as=Ln;let t=Ee("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function On(e){let n=e*(1+O.R*.25);va.v=Math.min(42,Math.max(n,va.v+n*.35)),xa.v=Math.min(3,Math.max(xa.v,e*.24))}function hr(e,n,t,i,r){for(let s=Math.ceil(r*240),o=r/Math.max(1,s);s-- >0;)e.v+=((n-e.x)*t*t-2*i*t*e.v)*o,e.x+=e.v*o;return e.x}function np(e){let n=aa.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Ie.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.night?1:0,bt.fog.color.set(e.haze),bt.fog.near=e.near*2.4,bt.fog.far=e.far*1.6,da.color.set(e.hemi),da.groundColor.set(e.bounce),da.intensity=e.night?1.5:1.25,on.color.set(e.sun),on.intensity=e.night?2.1:3.1;let t=new ii(yt),i=new f.Scene,r=new a.Mesh(new f.SphereGeometry(50,32,20),aa);i.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),lr?.dispose(),lr=t.fromScene(i,.03),bt.environment=lr.texture,bt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function xr(e){Hn=e,Qe&&(bt.remove(Qe.group),ra(Qe.group)),Ze=Vo(ko(e)),Qe=Ko(Ze),bt.add(Qe.group),np(Qe.K),mr(),ip()}function ip(){let e=[...Dn,...Qe.walls,...Qe.signs];for(let i of Qe.hazards)i.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Pn.add(O.x,O.y,-O.d-12,{x:0,y:1,z:0},0,16777215,1),Pn.update(.1);for(let i of e)i.visible=!0,i.frustumCulled=!1;let n={},t=Dn.filter(i=>{let r=i.userData.c,s=r.gold?"gold":r.kind;return(n[s]=(n[s]??0)+1)<5});yt.render(bt,nt);for(let i of t)fi(i,Ui(i.userData.c)),i.castShadow=!0;yt.render(bt,nt);for(let i of t)wi(i),i.material=i.userData.c.gold?Er:vr;for(let i of e)i.frustumCulled=!0;Pn.clear(),yr(0)}function gs(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(mi,Ie.set(n.n.x,n.n.y,n.n.z)).multiply(pi.setFromAxisAngle(mi,n.yaw))}var xn=null,ap=Kt([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,i,r])=>{let s=new a.BoxGeometry(e,n,t).translate(0,i,0);return s.setAttribute("color",new a.Float32BufferAttribute(new Array(72).fill(r),3)),s})),rp=new f.MeshLambertMaterial({vertexColors:!0}),op=new a.Matrix4().makeScale(0,0,0);function sp(){xn=new f.InstancedMesh(ap,rp,O.cars.length),xn.frustumCulled=!1;for(let e of O.cars)vn.position.set(e.x,e.y,-e.d),vn.quaternion.setFromUnitVectors(mi,Ie.set(e.n.x,e.n.y,e.n.z)).multiply(pi.setFromAxisAngle(mi,e.yaw)),vn.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),vn.updateMatrix(),xn.setMatrixAt(e.i,vn.matrix),xn.setColorAt(e.i,lp.set(e.color)),e.far=!0;vn.quaternion.identity(),bt.add(xn)}var lp=new a.Color;function cp(){xn&&(bt.remove(xn),xn.dispose(),xn=null);for(let e of Dn)bt.remove(e),wi(e);Dn=[],Fn.clear(),Yn.length=0}function Mr(){Vt&&(bt.remove(Vt),ra(Vt)),Vt=ir(Te.roll),bt.add(Vt)}function mr(){cp(),ke.clear(),Pn.clear(),Ii=pr=0,Vt.userData.clear(),O=new Ri(Ze,{...Te.up},void 0),Te.heavy&&(O.tons+=Oi),Rt="ready",Jn=0,ms=0,ft=0,pa=qn=0;for(let n of[ua,va,xa])n.x=n.v=0;for(let n of O.cars){let t=new a.Mesh(jo(n.kind,n.color),n.gold?Er:vr);t.castShadow=!0,t.userData.c=n,gs(t,n),t.visible=!1,bt.add(t),Dn.push(t)}sp();for(let n of Qe.signs)Qe.group.remove(n),n.material.map.dispose(),n.material.dispose();Qe.signs.length=0;for(let n of O.walls)n.sign=Qe.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d);for(let n of O.hazards)n.need&&(n.sign=Qe.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of Qe.hazards)n.visible=!0;for(let n of O.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=Qe.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of Qe.walls)n.visible=!0;for(let n of Qe.nums)n.color.set(16777215);Qe.boss.visible=!0,Fi.set(O.x,O.y,-O.d),je.copy(Fi),Pi.set(0,-.16,-1),ha=O.tons,Mp(),Ee("cheer").classList.remove("go"),Ee("home").hidden=!1,Ee("lv").hidden=Ee("coins").hidden=Ee("tons").hidden=!1,Ee("tons").className=gr?"home logo":"home",Ee("logo").hidden=!gr,Ee("party").textContent="",Ee("tb").innerHTML=Ei(0,O.total),ma=0,Kn(Ee("lv"),"Level "+Hn),Sa(),Ar(),As(),Sr();let e=si.find(n=>n.lv&&n.lv<=Te.lv&&!Te.up[n.id]);Mn(e?`New upgrade: ${e.name}!`:Ze.L.tip,e?e.say+". The first one is free":matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),wr(0,!0)}var Er=new f.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),_s=new f.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:a.DoubleSide}),Ui=e=>e.gold?_s:ps;Er.userData.keep=_s.userData.keep=!0;var gr=!0,ma=0,Sa=()=>{delete Ee("purse").dataset.to,Kn(Ee("purse"),En(Te.coins))},Sr=()=>{Ee("rolls").querySelector(".new").hidden=!Ti.some(e=>!Te.own.includes(e.id)&&Te.coins>=e.price)};function vs(){gr=!1,Ee("logo").hidden=!0,Te.heavy&&(Te.heavy=0,ti()),Rt="run",Ee("home").hidden=!0,Ee("tons").className="",Mn(""),Ce.tap(),O.v=17}var jt=e=>ei.set(O.vx*.5,0,-O.v*e),Tr=dt(),Rr=dt(),rn=dt(0,1,0),fp={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},dp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},Ma=e=>fp[e.kind]??0;function hi(e,{plate:n=0,glass:t=0,rock:i=0,size:r=1,push:s=1}){let o=Tr,l=Rr,d=Xt((e.x-O.x)/O.W,-1,1);rn.set(e.n.x,e.n.y,e.n.z);let T=Math.random(),b=(P,M,L,h)=>{for(let C=0;C<M;C++){T=(T+.382)%1;let u=T<.5+d*.35?1:-1;l.set(e.x,e.y,-e.d).addScaledVector(Tt,u*O.W*(.85+Math.random()*.2)-d*O.W).addScaledVector(rn,.3+Math.random()*e.K.h*.6),o.copy(Tt).multiplyScalar(u*(5+Math.random()*9)*s).addScaledVector(rn,(2.5+Math.random()*5.5)*s),o.z-=O.v*(.55+Math.random()*.3),o.x+=O.vx*.5,ke.junk(P,l,o,1.5,P==="plate"&&C%4===3?2830392:L,h*(.6+Math.random()*.8))}};b("plate",n,e.color,r),b("glass",t,null,1+r*.5),b("brick",i,9068344,.8+r*.4)}function ss(e,n=1){let t=Dn[e.i],{at:i,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,s=Tr,o=Rr;Qo(t);for(let l of i){o.fromArray(l).applyQuaternion(t.quaternion).add(t.position);let d=Math.sign(Ue.copy(o).sub(je).dot(Tt))||1;s.copy(Tt).multiplyScalar(d*(6+Math.random()*7)*n).addScaledVector(rn.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),s.z-=O.v*(.6+Math.random()*.25),ke.junk("wheel",o,s,1.5,null,r/.42)}}function ls(e,n,t){for(let i=0;i<n;i++){let r=i%2?1:-1;ke.puff(Ie.set(e.x,e.y,-e.d).addScaledVector(Tt,r*Math.min(O.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(rn.set(e.n.x,e.n.y,e.n.z),.3),Ue.copy(Tt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(rn,.8+Math.random()).add(ei.set(0,0,-O.v*.35)),.5,.9*t,2.6*t,Qe.K.snow?16777215:12891030,{a:.3})}}function ga(e,n,t){for(let i of[-1,1])ke.spark(Ie.set(e.x,e.y,-e.d).addScaledVector(Tt,i*Math.min(O.W,e.ex)).addScaledVector(rn.set(e.n.x,e.n.y,e.n.z),.35),n,6,Ue.copy(Tt).multiplyScalar(i*11).addScaledVector(rn,4).add(ei.set(0,0,-O.v*.6)),t)}var xs=(e,n)=>{for(let t=0;t<n;t++)Vt.userData.stick(t%5===4?2830392:e.color,(e.x-O.x)/O.W+Ve(Math.min(.75,e.ex/O.W*.8)),O.spin+Math.PI+Ve(.35),.8+e.K.w*.03)},up=e=>{let n=2*Math.min(e.ex,O.W);return(!e.ramp||!e.K.need||O.tons>=e.K.need)&&O.W+e.ex-Math.abs(e.x-O.x)>.3*n&&O.y-O.R<e.y+e.K.h*.85};function pp(e,n){if(e.K.goo)return;let t=Dn[e.i].userData,i=Ma(e),r=e.ramp?1:.3,s=i?5:2;for(;t.stage<s&&t.bite>(t.stage+.5)/s;)t.stage++,i?(hi(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+i*.5,push:1.1+i*.5}),xs(e,2),ga(e,3),i>.5&&(On(4*i*r),ls(e,2,1+i*.6))):hi(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,ls(e,i?6+i*6:2,1+i*.9),i>.5&&(On(11*i*r),Ce.slam(i)))}var Ms=e=>e.K.goo===1?e.color:e.K.goo;function cs(e,n=1){let t=Ms(e),i=Tr,r=Rr;rn.set(e.n.x,e.n.y,e.n.z);for(let o=0;o<15*n;o++){let l=o%2?1:-1,d=o%5===4;r.set(e.x,e.y,-e.d).addScaledVector(Tt,l*e.ex*(.4+Math.random()*.8)).addScaledVector(rn,.4+Math.random()*1.4),i.copy(Tt).multiplyScalar(l*(d?2+Math.random()*3:6+Math.random()*11)).addScaledVector(rn,d?11+Math.random()*6:3+Math.random()*6),i.z-=O.v*(.45+Math.random()*.4),ke.junk("blob",r,i,1.5,t,.6+Math.random()**2*1.7)}for(let o=0;o<5;o++)ke.puff(r.set(e.x+Ve(e.ex),e.y+.8,-e.d),i.copy(Tt).multiplyScalar(Ve(9)).addScaledVector(rn,2+Math.random()*3).add(ei.set(0,0,-O.v*.5)),.4,1,3,t,{a:.4});let s=Ze.slope(e.d);Pn.add(e.x,e.y,-e.d,e.n,s,t,3.1+Math.random()*.9,1.15);for(let o=0;o<3;o++){let l=e.x+Ve(5.5),d=e.d+1+Ve(4),T=Ze.y(l,d);T!=null&&Pn.add(l,T,-d,e.n,s,t,.5+Math.random()*.8)}hs=t,Ii=1.1}var hp=(e,n)=>{for(let t=0;t<n;t++)Vt.userData.stick(Ms(e),Xt((e.x-O.x)/O.W+Ve(.32),-.95,.95),O.spin+Math.PI+Ve(.9),1.1+Math.random()*.9)};function mp(e){if(Ii<=0||(Ii-=e,!O.ground||O.phase!=="run"||(is+=O.v*e)<1.5))return;is=0;let n=Xt(Ii/1.1,0,1),t=O.d-.6,i=je.x+Ve(O.W*.12),r=Ze.y(i,t);if(r==null)return;let s=O.W*(.25+.65*n);Pn.add(i,r,-t,O.n,Ze.slope(t),hs,s,(2.3+Math.random()*.8)/s,!0)}function fr(e,n,t,i,r,s,o="brick"){let l=jt(s?.65:.4).clone();for(let d=0;d<40;d++)Ie.set(e+Ve(i),n+Ve(i),t+Ve(i)),Ue.copy(l),Ue.x+=Math.sign(Ie.x-O.x||1)*(5+Math.random()*9),Ue.y+=2+Math.random()*6,ke.junk(o,Ie,Ue,5,r[d%r.length],.7+Math.random()*1.1)}var Ci={};function gp(e){let n=Math.max(0,O.t-Wn+(Rt==="ready"?Wn:Jn));for(let t of O.hazards){let i=Qe.hazards[t.i],r=t.d-O.d,s=Math.abs(r)<t.reach;if(t.need){if(i.visible=!t.state&&r>-45,!i.visible){t.sign.visible=!1;continue}let o=ci(t,n);O.place(Object.assign(Ci,t),n),t.type==="ball"?i.userData.swing.rotation.z=Math.asin(o/t.L):(i.children[0].position.set(Ci.x,Ci.y,-t.d),i.children[0].rotation.z=-o/t.r),t.sign.position.set(Ci.x,Ci.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let o=i.userData.magnet,l=s&&Rt==="run"?1:0;o.rotation.z=Math.sin(Ln*38)*.05*l,l&&e&&Math.random()<.7&&(Ie.copy(je).addScaledVector(Tt,t.side*O.W),Ue.copy(o.position).sub(Ie),ke.spark(Ie,2,5,ei.copy(Ue).multiplyScalar(1.6).add(jt(.9)),10473727))}}for(let t of O.walls)if(t.amp&&!t.state){let i=Ze.cx(t.d)+ci(t,n);Qe.walls[t.i].position.x=i,t.sign.position.x=i}}function Es(e){let n=e.c,t=n&&Dn[n.i];if(e.type==="boost")Ce.boost(e.f),Nt(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),ft=.2+e.f*.4;else if(e.type==="coin")Ce.coin(e.n),ke.spark(Ie.set(e.o.x,e.o.y,-e.o.d),4,7,jt(.8),16767050);else if(e.type==="pad")Ce.pad(),ft=Math.max(ft,.35),ke.spark(Ie.copy(je).addScaledVector(Cn,-O.R+.2),16,14,jt(.7),7323903);else if(e.type==="strip")Ce.pad();else if(e.type==="slick")Ce.slip(),Nt(O.grip>.4?"Grip holds!":Qe.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Ce.magnet(),Nt("Magnet!",!0),ft=Math.max(ft,.3);else if(e.type==="slam"){Ce.blast(e.n),ft=Math.max(ft,.7);for(let i=0;i<26;i++){let r=i/26*6.283,s=je.x+Math.cos(r)*O.W,o=je.z+Math.sin(r)*O.R;Ue.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-O.v*.55),ke.puff(Ie.set(s,O.y-O.R+.5,o),Ue,.55,1.3,3.4,i%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&Nt(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let i=e.h;if(e.ok){if(i.type==="ball")fr(i.x,i.y,-i.d,i.r,[3817289,16726815,2303533,5857388],!0,"plate"),Ce.wall(),Ce.clang();else{fr(i.x,i.y,-i.d,i.r,Qe.K.snow?[16777215,15135999,13625079]:[9209208,7301213,10985360],!0),Ce.rock();for(let r=0;r<10;r++)ke.puff(Ie.set(i.x+Ve(2),i.y+Ve(1.5),-i.d),Ue.set(Ve(7),3,-O.v*.5),.7,1.8,4.5,Qe.K.snow?16777215:12891030,{a:.6})}On(9),ft=Math.max(ft,.6),Nt(i.type==="ball"?"Wrecked it!":"Smash!",!0)}else Ce.bonk(),ft=1,Nt("Too heavy!",!0),ke.spark(Ie.copy(je).lerp(Ue.set(i.x,i.y,-i.d),.5),30,20,jt(.4))}else if(e.type==="crush"&&n.K.goo)fi(t,Ui(n)),t.visible=!0,Fn.add(t),Ce.splat(e.combo),On(4.5),cs(n),hp(n,6),hi(n,{plate:n.kind==="melon"||n.kind==="loo"?4:2}),Nt(n.kind==="loo"?"Eww!":"Splat!"),e.combo%10===0&&Nt(e.combo+" in a row!",!0);else if(e.type==="crush"){fi(t,Ui(n)),t.visible=!0,Fn.add(t);let i=Ma(n),r=n.ramp&&e.combo%10===0;if(Ce.crush(n.K.w,e.combo,i),On(n.ramp?3.2+n.K.w*.2+i*10:2),ss(n,1+i*.3),ga(n,3+Math.round(i*9)),xs(n,3+Math.round(i*6)),hi(n,i?{plate:4+Math.round(i*5),glass:6,size:1+i,push:1.1+i*.6}:{plate:3,glass:5}),n.gold)Ce.gold(),Nt("Gold! +25",!0),ga(n,14,16767050),On(7);else if(i>.5&&n.ramp){let s=n.prize&&O.cars.filter(o=>o.prize&&(o.state===1||o.state===2)).length;Nt(s?s+(s>1?" buses!":" bus!"):dp[n.kind]??"Boom!",!0)}else r&&(Nt(e.combo+" in a row!",!0),On(7),ga(n,12,16767050),hi(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&(cs(n,.6),Ce.splat(O.combo)),fi(t,Ui(n)),Fn.delete(t),t.visible=!0,sr(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(O.x-n.x)*.5),Yn.push({m:t,c:n,v:dt(n.fl.x,n.fl.y,-n.fl.d),w:dt(Ve(5)-3,Ve(3),-n.fl.x*.4+Ve(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ce.bonk(),ft=1,Nt("Too heavy!",!0),ke.spark(Ie.copy(je),30,20,jt(.4))):(e.why==="clip"&&(Ce.clip(),ft=Math.max(ft,.35),ke.spark(t.position,14,16,jt(.6))),ss(n),hi(n,{plate:2,glass:4}));else if(e.type==="boom")Ce.bang(),ft=1.3,Ie.set(e.x,e.y,-e.d),ke.fire(Ie,jt(.55).clone(),1.8),ke.spark(Ie,40,28,jt(.5)),Nt("Boom!",!0);else if(e.type==="wall"){let i=e.w;if(Qe.walls[i.i].visible=!1,i.sign.visible=!1,e.ok?Ce.wall():Ce.bonk(),ft=e.ok?.8:1.1,i.steel){e.ok&&Ce.clang(),fr(i.x,i.y+i.h/2,-i.d,i.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),ke.spark(Ie.copy(je),26,20,jt(.6)),Nt(e.ok?"Smash!":"Too heavy!",!0);return}let r=jt(e.ok?.65:.45).clone();r.y=1;for(let s=0;s<64;s++)Ie.set(i.x+Ve(i.hw),i.y+Math.random()*i.h,-i.d),Ue.copy(r),e.ok&&(Ue.x+=(Ie.x<O.x?-1:1)*(6+Math.random()*8)),ke.junk("brick",Ie,Ue,e.ok?5:9,[11883066,12871498,10240560,14272952][s%4]);for(let s=0;s<12;s++)ke.puff(Ie.set(i.x+Ve(i.hw),i.y+Math.random()*3,-i.d),Ue.set(Ve(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Nt(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ce.land(e.hit),ft=Math.max(ft,Math.min(1.2,.2+e.hit*.035));for(let i=0;i<14;i++){let r=i/14*6.28;ke.puff(Ie.set(je.x+Math.cos(r)*O.W,O.y-O.R+.4,je.z+Math.sin(r)*O.R),Ue.set(Math.cos(r)*9,1.5,Math.sin(r)*9-O.v*.4),.7,1.4,4,14274496,{a:.5})}ke.spark(Ie.set(je.x,O.y-O.R+.2,je.z),18,16,jt(.6))}else if(e.type==="launch")Mn("");else if(e.type==="row")Qe.nums[e.r-1].color.set(16761370),Ce.row(e.r),Nt("x"+e.mult,!0),ft=Math.max(ft,.4);else if(e.type==="stop")Ce.row(e.r),Nt("x"+e.mult+"!",!0);else if(e.type==="tease"){Ce.tease();let i=O.edge;for(let r=0;r<2;r++)i=Vt.userData.reach(O.spin+(Ze.boss-O.miss-i-O.d)/O.R,O.R);O.reach=i}else e.type==="short"?(Ce.short(),Nt(tr(e.m)+" short!",!0)):e.type==="jackpot"?_p():e.type==="over"&&Ce.win(e.r.stars)}function _p(){Qe.boss.visible=!1;let e=Ze.endX,n=Ze.deckY,t=-Ze.boss-7,i=16761370;for(let r=0;r<230;r++){let s=r*2.4,o=Math.random(),l=Math.cos(s),d=Math.sin(s),T=r<110;Ie.set(e+l*(T?5*o:7),n+1+Math.random()*13,t+d*(T?5*o:7)),Ue.set(l*(6+o*15),7+Math.random()*15,d*9-O.v*.5),T?ke.junk("coin",Ie,Ue,4,null,.8+o*.7,7):ke.junk("plate",Ie,Ue,4,r%5?i:16730911,1.2+o*1.9,5)}for(let r=0;r<40;r++)Ue.set(Ve(16),4+Math.random()*10,Ve(10)-O.v*.4),ke.puff(Ie.set(e+Ve(5),n+Math.random()*12,t+Ve(5)),Ue,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)ke.spark(Ie.set(e,n+3+r*3,t),40,34,jt(.4),16767050);for(let r=0;r<12;r++)Pn.add(e+Ve(r&&10),n,t+Ve(r&&9),mi,0,i,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)Vt.userData.stick(i,Ve(.95),O.spin+Ve(3.1),1.5);Ce.jackpot(),On(16),ft=1.4,Nt("Jackpot! x5",!0)}function vp(){Rt="end";let e=O.result,n=Te.stars[Hn]??0,t=Te.coins;Te.coins+=e.paid,e.stars>n&&(Te.stars[Hn]=e.stars),e.stars&&Hn>=Te.lv&&(Te.lv=Hn+1),e.paid>Te.best&&(Te.best=e.paid,qt.score(e.paid)),ti(),Mn("");let i=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;br(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Ei(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*na(Ze.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${i} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${un.speed}${Math.round((O.endV||O.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${tr(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${En(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Rs()?`<button class="btn ad" data-a="double">${un.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&Ka(e.jackpot?110:e.stars*18),$a(Ee("won"),e.paid,En),e.paid&&Ss(t,Te.coins)}function Ss(e,n){$a(Ee("purse"),n,En,e,1300),Ho(document.querySelector(".pay .coin"),t=>{Za(Ee("coins")),t%2===0&&Ce.coin(t/2)})}var ti=()=>{Te.t=Date.now(),qt.save(Te)},Oi=20,Ts=0,_a=!1,_r=!1,dr=!1,Rs=()=>qt.hasAds()&&performance.now()>=Ts;async function bs(e,n,t){if(_a)return;_a=!0;let i=n.lastElementChild;i.textContent="Loading ad";let r=null;try{r=await qt.rewardAd(e)}catch{Ts=performance.now()+9e4}_a=!1,r?(_r=!0,t(),ti(),Ce.gold()):n.isConnected&&(i.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function fs(e){if(dr)return;dr=!0;let n=_r||_a||!qt.hasAds()||Hn===1&&Te.lv<=2;_r=!1,Ee("fade").classList.add("on"),n||await Promise.race([qt.breakAd().catch(()=>{}),new Promise(t=>{let i=0,r=setInterval(()=>{!Ni&&++i>15&&(clearInterval(r),t())},100)})]),dr=!1,ys(e)}function As(){let e=Ee("heavy");e.hidden=!(Te.lv>1&&(Te.heavy||Rs())),e.disabled=!!Te.heavy,e.innerHTML=Te.heavy?`<span>+${Oi} tons<br>this run</span>`:`${un.film}<span>Watch ad:<br>+${Oi} tons</span>`}Ee("heavy").onclick=()=>{Ce.unlock(),Ce.tap(),bs("heavy-start",Ee("heavy"),()=>{Te.heavy=1,Rt==="ready"&&(O.tons+=Oi,ke.spark(je,30,14,dt(0,5,0)),ft=.5,As())})};function xp(e){let n=O.result;bs("double-coins",e,()=>{let t=Te.coins;Te.coins+=n.paid,Ss(t,Te.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${En(n.paid)} coins added</span>`)})}var Bn="";function br(e,n,t="result"){let i=Ee("sheet");Bn=t,Ee("party").textContent="",Ee("logo").hidden=!0,i.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,i.setAttribute("aria-label",e),i.hidden=!1,Ee("home").hidden=!0,Ee("tons").hidden=!0,Mn(""),i.style.animation="none",i.offsetWidth,i.style.animation="",Ee("in").scrollTop=0,matchMedia("(hover:hover)").matches&&i.querySelector(".main")?.focus({preventScroll:!0})}function Mp(){Ee("sheet").hidden=!0,Bn=""}function Ar(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${En(n)}</span>`:'<span class="cost free">Free!</span>';Ee("ups").classList.toggle("six",Te.lv>1),Ee("ups").innerHTML=si.filter(n=>!n.lv||Te.lv>1).map(n=>{let t=Te.up[n.id],i=Ja(n.id,t),r=Te.coins>=i;return n.lv>Te.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${un.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${i===1/0?" disabled":""}>${un[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(i)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${i===1/0?" disabled":""}>${un[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(i)}</button>`}).join("")}Ee("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Ce.unlock(),n.dataset.lock){let o=si.find(l=>l.id===n.dataset.lock);Ce.no(),Mn(`${o.name} unlocks at level ${o.lv}`,o.say);return}let t=n.dataset.up,i=Ja(t,Te.up[t]);if(Te.coins<i){Ce.no(),Mn(`${En(i-Te.coins)} more coins needed`,"Crush more cars to earn them");return}Te.coins-=i,Te.up[t]++,Ce.buy(),ti();let r=Ee("hint").innerHTML;O=Object.assign(O,{up:{...Te.up}});let s=new Ri(Ze,{...Te.up});O.tons=s.tons+(Te.heavy?Oi:0),O.vmax=s.vmax,O.wide=s.wide,O.grip=s.grip;{let o=si.find(l=>l.id===t);o.lv&&Mn(`${o.name}: ${o.is(Te.up[t])}`,o.say)}if(t==="weight")ke.spark(je,24,12,dt(0,4,0)),ft=.3;else if(t==="wide")for(let o of[-1,1])ke.spark(Ie.copy(je).addScaledVector(Tt,o*O.R*O.wide),22,10,Ue.copy(Tt).multiplyScalar(o*9),8382975);else t==="slam"?Es({type:"slam",n:0,r:O.W+Si(Te.up.slam)}):t==="grip"&&ke.spark(Ie.copy(je).setY(O.y-O.R+.3),30,9,dt(0,3,4),16757575);On(5),Sa(),Sr(),Ar(),Ee("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var ur={};function Ep(e){if(ur[e])return ur[e];let n=document.createElement("canvas"),t=n.getContext("2d"),i=new f.Scene,r=ir(e),s=new a.PerspectiveCamera(30,88/76,.1,20),o=new f.DirectionalLight(16777215,3.2),l=yt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),o.position.set(-2,4,4),i.add(r,o,new f.HemisphereLight(16777215,12110056,2)),i.environment=bt.environment,i.background=new a.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,s.position.set(0,1.5,4.9),s.lookAt(0,0,0),yt.setViewport(0,0,220/l,190/l),yt.setScissor(0,0,220/l,190/l),yt.setScissorTest(!0),yt.render(i,s),t.drawImage(yt.domElement,0,yt.domElement.height-190,220,190,0,0,220,190),yt.setScissorTest(!1),yt.setViewport(0,0,innerWidth,innerHeight),ra(r),ur[e]=n}function ws(){let e=Ti.every(n=>Te.own.includes(n.id));br("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${Ti.map(n=>{let t=Te.own.includes(n.id);return`<button data-roll="${n.id}" class="${Te.roll===n.id?"on":t?"own":Te.coins>=n.price?"can":""}"><span></span>${n.name}<b>${Te.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${En(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Ee("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(Ep(n.dataset.roll))}function Sp(){let e=Math.max(1,Te.lv-199),n=Object.values(Te.stars).reduce((t,i)=>t+i,0);br("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Te.lv-e+1},(t,i)=>Te.lv-i).map(t=>{let i=Te.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Hn?"orange on":i===3?"yellow":""}" aria-label="Level ${t}, ${i} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<i?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function ys(e){let n=Ee("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function Cs(e,n){Ce.unlock(),Ce.tap(),e==="double"?xp(n):e==="again"?fs(mr):e==="close"?(Bn==="rolls"&&Mr(),mr()):e==="next"&&fs(()=>xr(Hn+1))}Ee("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return Cs(n.dataset.a,n);if(n.dataset.lv){Ce.tap(),ys(()=>xr(+n.dataset.lv));return}let t=Ti.find(r=>r.id===n.dataset.roll);if(!t)return;if(Te.own.includes(t.id))Ce.tap();else{if(Te.coins<t.price){Ce.no(),n.querySelector("b").textContent=`${En(t.price-Te.coins)} to go`;return}Te.coins-=t.price,Te.own.push(t.id),Ce.buy()}Te.roll=t.id,ti(),Mr(),Sa();let i=Ee("in").scrollTop;ws(),Ee("sheet").style.animation="none",Ee("in").scrollTop=i});Ee("rolls").onclick=()=>{Ce.unlock(),Ce.tap(),Mn(""),ws()};Ee("levels").onclick=()=>{Ce.unlock(),Ce.tap(),Mn(""),Sp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Bn&&Bn!=="result"&&Cs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;Rt==="ready"&&!Bn?(Ce.unlock(),vs()):Ee("sheet").querySelector(".main")?.click()}});var ca=0,Li=0;function wr(e,n){Ln+=e;let t=nt.aspect>1,i=O.R,r=O.phase==="fly",s=O.phase==="deck"||O.phase==="over",o=Bn==="rolls";Ie.set(O.d<=Ze.len?(Ze.cx(O.d+16)-Ze.cx(O.d))/16:0,O.d<=Ze.len?(Ze.yAt(Math.min(Ze.len,O.d+90))-Ze.yAt(O.d))/Math.min(90,Math.max(1,Ze.len-O.d))*.9:-.08,-1).normalize(),r&&(Ie.y=Xt(O.vy/O.v,-.35,.1)),Pi.lerp(Ie.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize();let l=s&&O.left!=null?Xt((125-O.left)/95,0,1):0;qn+=((O.burst?.3:O.tease?1:l*.2)-qn)*(1-Math.exp(-3.2*e)),pa+=((O.burst?1:O.tease?1.57:l?.2+l*(t?.7:.5):O.phase==="over"?.7:r?.42:s?.2:0)-pa)*(1-Math.exp(-(O.tease?3.6:l?2.4:1.6)*e));let d=pa+(Rt==="ready"?Math.sin(Ln*.4)*.2+(o?.95:0):0);Li=n?0:Li+((O.tease&&!O.burst?Ls(1-O.left/9):0)-Li)*(1-Math.exp(-4*e));let T=((t?8.5:11)+i*(t?3.8:4.6))*(1+qn*(t?.15:.4)),b=((t?3.6:5)+i*(t?1.7:2.1))*(1-qn*.72);Ue.copy(Pi).multiplyScalar(-T*(o?t?.95:1.15:1)).applyAxisAngle(mi,d),Ue.y+=b,Ue.add(je),Ue.z-=qn*(O.edge+(O.miss??1)),n?_n.copy(Ue):(_n.x+=(Ue.x-_n.x)*(1-Math.exp(-9*e)),_n.y+=(Ue.y-_n.y)*(1-Math.exp(-14*e)),_n.z=Ue.z);let P=Ze.y(_n.x,-_n.z);if(P!=null&&_n.y<P+1.6&&(_n.y=P+1.6),yi.copy(je).addScaledVector(Pi,o?0:t?16-l*7:18-l*12),qn>.001&&yi.lerp(Ie.set(je.x,je.y+(t?1:-1.5)*(1-Li),je.z-O.edge-(O.miss??1)/2),qn),yi.y+=o?t?-i*1.1:-i*2.7:t?.4:0,Rt==="ready"&&!o&&(yi.y-=t?innerHeight<520?3:1.2:1),nt.position.copy(_n),nt.lookAt(yi),ft>.01){ft*=Math.exp(-6*e);let C=Math.min(1,ft)*.4;nt.position.x+=C*Math.sin(Ln*47+1),nt.position.y+=C*Math.sin(Ln*58)}nt.position.y-=hr(va,0,24,.42,e),nt.rotateZ(Xt(-O.steer*.035-(O.phase==="run"?O.n.x*.12:0),-.12,.12));let M=54+Xt(O.v-20,0,45)*.4+(O.boost&&O.v>45?9:0);cr+=(M-cr)*(n?1:1-Math.exp(-3*e));let L=Math.tan(cr*Math.PI/360);nt.fov=2*Math.atan(nt.aspect<1?Math.min(L*1.3,L/nt.aspect*.8):nt.aspect>2.2?L*.86:L),nt.fov=2*Math.atan(Math.tan(nt.fov/2)*(1-.55*Li))*180/Math.PI;let h=0;Rt==="ready"&&!o&&!Ee("home").hidden?(nt.clearViewOffset(),nt.updateMatrixWorld(),Ue.copy(je),Ue.y-=i,Ue.project(nt),h=Xt(((1-Ue.y)/2*innerHeight+14-Ee("home").getBoundingClientRect().top)/innerHeight,0,.3)):(Rt==="ready"||Rt==="end")&&Bn&&(nt.clearViewOffset(),nt.updateMatrixWorld(),Ue.copy(je).project(nt),h=Xt(((1-Ue.y)/2*innerHeight-Math.max(innerHeight*.14,(Ee("sheet").offsetTop+24)/2))/innerHeight,0,.55)),ca+=(h-ca)*(n?1:1-Math.exp(-5*e)),ca>.001?nt.setViewOffset(innerWidth,innerHeight,0,ca*innerHeight,innerWidth,innerHeight):nt.clearViewOffset(),nt.updateProjectionMatrix(),us.position.copy(nt.position),on.target.position.copy(je).addScaledVector(Pi,8),on.position.copy(on.target.position).add(Ie.set(...Qe.K.sunP).normalize().multiplyScalar(90)),Ee("streak").style.opacity=Rt==="run"?Xt((O.v-42)/26,0,.7):0}var Ls=e=>(e=Xt(e,0,1),e*e*(3-2*e)),ui={p:dt(),axis:dt(),fwd:dt(),R:1,W:1};function yr(e){let n=O.R,t=O.W;Cn.set(O.n.x,O.n.y,O.n.z),O.ground||Cn.set(O.n.x*.3,1,0).normalize(),rs.set(Xt(O.vx/Math.max(12,O.v),-.5,.5)*.7,0,-1).normalize(),Tt.crossVectors(rs,Cn).normalize(),Ie.copy(Cn),Ue.crossVectors(Tt,Ie).normalize(),os.makeBasis(Tt,Ie,Ue),pi.setFromRotationMatrix(os),e?Vt.quaternion.slerp(pi,1-Math.exp(-16*e)):Vt.quaternion.copy(pi);let i=Xt(hr(xa,0,30,.4,e),-.05,.07);Vt.position.copy(je).addScaledVector(Cn,Xt(ua.x,-.1,1)-n*i),Vt.scale.set(t*(1+i*.6),n*(1-i),n*(1+i*.5)),Vt.userData.spin.rotation.x=-O.spin+(e&&O.phase!=="over"?O.v/n*(Wn-Jn):0),ui.p.copy(je).addScaledVector(Cn,Math.max(0,ua.x)),ui.axis.copy(Tt),ui.fwd.copy(Ue).negate(),ui.R=n,ui.W=t;let r=O.d>Ze.len-230;for(let o of Dn){let l=o.userData.c;if(l.state===0){let d=l.d-O.d;o.visible=l.ramp?d<300&&d>-34:r&&d>-30,o.castShadow=d<60,l.far&&o.visible&&(l.far=!1,xn.setMatrixAt(l.i,op),xn.instanceMatrix.needsUpdate=!0),l.move&&o.visible&&gs(o,l),d>0&&d<l.ed+n+1.4&&e&&!o.userData.cap&&up(l)&&(fi(o,Ui(l)),Fn.add(o))}else l.state===1&&o.visible&&o.position.z>nt.position.z+12&&(o.visible=!1,Fn.delete(o),wi(o));l.sign&&(l.sign.visible=l.state===0&&o.visible&&l.d>O.d&&l.d-O.d<170,l.sign.position.x=l.x)}O.loot.forEach((o,l)=>{vn.position.set(o.x,o.y,-o.d),vn.rotation.set(0,Ln*3+l*.35,0),vn.scale.setScalar(o.got?0:1),vn.updateMatrix(),Qe.coins.setMatrixAt(l,vn.matrix)}),O.loot.length||(Qe.coins.visible=!1),Qe.coins.instanceMatrix.needsUpdate=!0;for(let o of Qe.signs)o.material.color.set(O.tons>=o.userData.need?8257370:16729139);for(let o of O.walls)o.state||(o.sign.visible=o.d-O.d<170&&o.d>O.d);let s=0;if(e)for(let o of Fn){let l=o.userData,d=l.c;if(d.state>1){Fn.delete(o);continue}if(!l.out){let T=Jo(o,ui,e);d.state===1&&(pp(d,T),s=Math.max(s,(.14+d.K.h*.13+Ma(d)*.5)*(d.ramp?1:.6)*Ls(1-(Math.abs(T)-d.ed*.6)/(d.ed*.4+2))))}if((l.slam>0?es(o,e)&&l.out:l.out)&&(Fn.delete(o),d.state===1&&(o.castShadow=!1,Math.random()<.1&&!Ma(d)&&o.visible))){let T=Math.random()<.5?1:-1;Yn.push({m:o,c:d,v:dt(T*(6+Math.random()*4),8+Math.random()*4,-O.v*.6),w:dt(6+Math.random()*5,Ve(3),Ve(5)),hits:1,burn:0})}}hr(ua,s,55,.6,e);for(let o=Yn.length-1;o>=0;o--){let l=Yn[o],d=l.m;if(!d.userData.cap){Yn.splice(o,1);continue}l.v.y-=25*e,d.position.addScaledVector(l.v,e);let T=l.w.length()*e;T>1e-5&&d.quaternion.premultiply(pi.setFromAxisAngle(Ie.copy(l.w).normalize(),T));let b=Ze.y(d.position.x,-d.position.z);if(!O.burst&&l.v.z<0&&-d.position.z>Ze.boss-1.5&&-d.position.z<Ze.boss+7&&Math.abs(d.position.x-Ze.endX)<8&&d.position.y<Ze.deckY+16&&(d.position.z=1.5-Ze.boss,l.v.z*=-.35,l.v.x+=Ve(5),O.clang||(O.clang=!0,Ce.clang()),ke.spark(d.position,10,12,dt(0,3,6))),b!=null&&d.position.y<b+.5&&d.position.y>b-7&&l.v.y<0){d.position.y=b+.5,l.hits++;let P=-l.v.y;if(l.v.y*=-.34,l.v.x*=.7,l.v.z*=.72,l.w.multiplyScalar(.62),P>5&&(sr(d,.5),ke.spark(d.position,7,9,Ie.copy(l.v).multiplyScalar(.5)),l.blow&&l.hits===1&&(l.burn=1.8,Ce.bang(.55),ke.fire(Ue.copy(d.position),Ie.copy(l.v).multiplyScalar(.5).clone(),.9),l.v.y+=9)),P<2.5){Yn.splice(o,1);continue}}l.burn>0&&e&&(l.burn-=e,Math.random()<.8&&ke.puff(Ie.copy(d.position).add(Ue.set(Ve(1),.6,Ve(1))),Ue.set(Ve(1),4,0).addScaledVector(l.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&ke.puff(Ie,Ue.set(Ve(1),5,0).addScaledVector(l.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(d.position.z>nt.position.z+14||d.position.y<Ze.deckY-90||d.position.distanceToSquared(nt.position)<40)&&(d.visible=!1,Yn.splice(o,1),wi(d))}if(e&&O.ground&&O.phase==="run"&&O.v>10&&(Math.random()<.35&&ke.puff(Ie.copy(je).addScaledVector(Tt,(Math.random()<.5?-1:1)*t).addScaledVector(Cn,-n+.3),Ue.set(Ve(2),1.6,-O.v*.25),.5,.6,1.8,Qe.K.snow?16777215:12167310,{a:.28}),Math.abs(O.steer)>.6&&Math.random()<.5&&ke.spark(Ie.copy(je).addScaledVector(Tt,-Math.sign(O.steer)*t).addScaledVector(Cn,-n+.1),2,7,Ue.set(0,2,-O.v*.4))),e&&O.boost&&O.fury>.4&&O.v>30&&O.phase!=="over")for(let o of[-1,1])ke.puff(Ie.copy(je).addScaledVector(Tt,o*t*1.05).addScaledVector(Ue,n*.5),ei.set(o*2+Ve(1.5),Ve(1.5)+1,-O.v*.55),.32,n*.55*O.fury,n*.5*O.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&ke.spark(Ie,1,8,ei);if(e&&Te.roll==="lava"&&Math.random()<.8&&ke.puff(Ie.copy(je).addScaledVector(Tt,Ve(t)).addScaledVector(Cn,Ve(n)),Ue.set(Ve(1),2,-O.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),gp(e),mp(e),Pn.update(e),e)for(let o of Dn){let l=o.userData.c;if(l.kind==="police"&&!l.state&&o.visible&&l.d-O.d<110&&(Ln>pr&&(pr=Ln+4,Ce.siren()),Math.random()<.16)){let d=Math.random()<.5?-1:1;ke.puff(Ie.set(l.x+d*.4,l.y+1.8,-l.d),Ue.set(0,.5,-l.go*O.vmax*.36||0),.16,1.5,2,d<0?16719920:3174655,{add:1,a:.9})}}ke.update(e,Ze,nt.position),yt.render(bt,nt)}function Tp(e){let n=tp.read();if(Rt==="ready"&&(O.R+=(Rp()-O.R)*Math.min(1,e*10),O.W=O.R*O.wide,O.y=Ze.y(O.x,O.d)+O.R/O.n.y,Fi.set(O.x,O.y,-O.d)),Rt==="run"||Rt==="end")for(Jn+=e;Jn>=Wn;){Jn-=Wn,Fi.set(O.x,O.y,-O.d),O.step(ds?ds(O):n);for(let t of O.events)Es(t);O.events.length=0}if(O.phase==="over"&&Rt==="run"&&(ms+=e)>(O.burst?1.5:O.near?1:1.3)&&vp(),ha+=(O.tons-ha)*Math.min(1,e*9),Kn(Ee("tn"),Math.round(ha)),Rt==="run"){if(Kn(Ee("purse"),En(Te.coins+O.coins)),Kn(Ee("cb"),O.combo>2?O.combo+" streak!":`${O.crushed} of ${O.total}`),O.crushed!==ma){ma=O.crushed;let t=Ee("tb").firstChild,i=ma/O.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,i*100)+"%",t.querySelectorAll("s").forEach((r,s)=>{i>=[.25,.55,.8][s]&&r.classList.add("on")})}}else Kn(Ee("cb"),Rt==="ready"?Zi[Ze.L.world]:"");Ce.roll(Math.abs(O.v),O.ground,O.R,1,Rt==="run"&&O.phase!=="over",O.left!=null)}var Rp=()=>Math.min(4.6,1.5*(O.tons/12)**.34),ds=null,Ea=0,fa=0,Di=Math.min(2,devicePixelRatio||1);function bp(e){Tp(e),je.set(O.x,O.y,-O.d),Rt!=="ready"&&je.lerpVectors(Fi,Ie.copy(je),Jn/Wn),wr(e),yr(e)}function Cr(e){if(Ni)return;requestAnimationFrame(Cr);let n=(e-Ea)/1e3;Ea=e;let t=Xt(n,0,.05);t<=0||(n>1/42&&n<.3?++fa>50&&Di>1&&(Di=Math.max(1,Di-.25),fa=0,yt.setPixelRatio(Di)):fa>0&&(fa-=.5),bp(t))}function Lr(){let e=innerWidth||1,n=innerHeight||1;yt.setPixelRatio(Di),yt.setSize(e,n,!1),nt.aspect=e/n,nt.updateProjectionMatrix(),O&&(wr(0,!0),yr(0))}function Ps(e){e!==Ni&&(Ni=e,Ce.setPaused(e),Bo(e),e?ti():(Ea=performance.now(),requestAnimationFrame(Cr)))}async function Ap(){let e=Ee("tons"),n=e.className,t=Ee("cheer"),i=Ee("hint").innerHTML,r=performance.now(),s=()=>new Promise(b=>{let P=setTimeout(b,80);requestAnimationFrame(()=>{clearTimeout(P),b()})});e.className="",Ee("streak").style.opacity=.5,Za(Ee("coins")),t.textContent="Boom!",t.className="go",await s(),await s();let o=Ee("sheet"),l=["roll","levels"].map(b=>`<span>${un[b]}9</span>`).join("");o.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${Ei(60,100)}<p class="count">60%</p><p class="chips">${l}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let b of o.querySelectorAll("i,s,.main"))b.style.animationDelay="0s";o.hidden=!1,Ka(18);for(let b of Ee("party").children)b.style.animationDelay="-.6s";let d=e.querySelector("i"),T=e.querySelectorAll("s");d.style.display="",d.style.width="2%",await s(),await s(),d.style.width="35%",T[0].classList.add("on"),Kn(Ee("cb"),"8 streak!"),t.className="bad go";for(let b=0;b<14||performance.now()-r<350;b++){if(await s(),b===5){d.style.width="90%";for(let P of T)P.classList.add("on");t.className="mult go"}b===7&&(t.textContent="3 inches short!",t.className="bad long go"),b===10&&(t.className="long go"),Vt.userData.reach(b,O.R)}o.hidden=!0,o.textContent="",Ee("party").textContent="",t.className="",t.textContent="",Ee("coins").classList.remove("bump"),Ee("streak").style.opacity=0,Ee("tb").innerHTML=Ei(0,O.total),Kn(Ee("cb"),Zi[Ze.L.world]),e.className=n,Ee("hint").innerHTML=i}qt.onPause(()=>Ps(!0));qt.onResume(()=>Ps(!1));Ce.setEnabled(qt.audioOn());qt.onAudio(e=>Ce.setEnabled(e));addEventListener("resize",Lr);Lr();yt.setClearColor(11130588);yt.clear();qt.firstFrame();Promise.all([qt.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{Te={...Te,...e,up:{...Te.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Te.t?Math.min(8,(Date.now()-Te.t)/36e5):0,t=Math.floor(n*(20+Te.lv*12+Te.up.money*14));qo(),Ce.prepare(),ke=ts(bt),Pn=ns(bt),Mr(),xr(Te.lv),Lr(),n>.25&&t>0&&(Te.coins+=t,ti(),Sa(),Sr(),Ar(),Mn(`Your scrapyard earned ${En(t)} coins`,"It keeps working while you are away")),await Ap(),Ea=performance.now(),Ni||requestAnimationFrame(Cr),Ee("loading").remove(),qt.ready()});Ee("rolls").innerHTML=`${un.roll}Rolls<i class="new" hidden></i>`;Ee("levels").innerHTML=`${un.levels}Levels`;Ee("swipe").innerHTML=un.hand;})();
