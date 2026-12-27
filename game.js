(()=>{var Bs=Object.create;var Or=Object.defineProperty;var Gs=Object.getOwnPropertyDescriptor;var Vs=Object.getOwnPropertyNames;var ks=Object.getPrototypeOf,zs=Object.prototype.hasOwnProperty;var hi=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Ws=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Vs(n))!zs.call(e,r)&&r!==t&&Or(e,r,{get:()=>n[r],enumerable:!(a=Gs(n,r))||a.enumerable});return e};var un=(e,n,t)=>(t=e!=null?Bs(ks(e)):{},Ws(n||!e||!e.__esModule?Or(t,"default",{value:e,enumerable:!0}):t,e));var Ta=hi((yp,Hr)=>{Hr.exports=__three});var xi=hi((Fp,Uo)=>{Uo.exports=__three.$levels});var Ki=hi((Op,No)=>{No.exports=__three.$track});var Oo=hi((Hp,Fo)=>{Fo.exports=__three.$sim});var Bo=hi((Bp,Ho)=>{Ho.exports=__three.$shop});var i=un(Ta(),1),c=un(Ta(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oo(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Xs(e){let n=new WeakMap;function t(d,g){let x=d.array,C=d.usage,_=x.byteLength,L=e.createBuffer();e.bindBuffer(g,L),e.bufferData(g,x,C),d.onUploadCallback();let E;if(x instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)E=e.HALF_FLOAT;else if(x instanceof Uint16Array)E=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)E=e.SHORT;else if(x instanceof Uint32Array)E=e.UNSIGNED_INT;else if(x instanceof Int32Array)E=e.INT;else if(x instanceof Int8Array)E=e.BYTE;else if(x instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:L,type:E,bytesPerElement:x.BYTES_PER_ELEMENT,version:d.version,size:_}}function a(d,g,x){let C=g.array,_=g.updateRanges;if(e.bindBuffer(x,d),_.length===0)e.bufferSubData(x,0,C);else{_.sort(r);let L=0;for(let E=1;E<_.length;E++){let T=_[L],u=_[E];u.start<=T.start+T.count+1?T.count=Math.max(T.count,u.start+u.count-T.start):(++L,_[L]=u)}_.length=L+1;for(let E=0,T=_.length;E<T;E++){let u=_[E];e.bufferSubData(x,u.start*C.BYTES_PER_ELEMENT,C,u.start,u.count)}g.clearUpdateRanges()}g.onUploadCallback()}function r(d,g){return d.start-g.start}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function s(d){d.isInterleavedBufferAttribute&&(d=d.data);let g=n.get(d);g&&(e.deleteBuffer(g.buffer),n.delete(d))}function l(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let C=n.get(d);(!C||C.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let x=n.get(d);if(x===void 0)n.set(d,t(d,g));else if(x.version<d.version){if(x.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(x.buffer,d,g),x.version=d.version}}return{get:o,remove:s,update:l}}var qs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ys=`#ifdef USE_ALPHAHASH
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
#endif`,$s=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ks=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qs=`#ifdef USE_ALPHATEST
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
#endif`,Js=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,el=`#ifdef USE_BATCHING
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
#endif`,tl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,il=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,al=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rl=`#ifdef USE_IRIDESCENCE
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
#endif`,ol=`#ifdef USE_BUMPMAP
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
#endif`,sl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ll=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ul=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ml=`#define PI 3.141592653589793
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
} // validated`,gl=`vec3 transformedNormal = objectNormal;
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
#endif`,_l=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,El=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ml="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tl=`#ifdef USE_ENVMAP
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
#endif`,Rl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Al=`#ifdef USE_ENVMAP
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
#endif`,wl=`#ifdef USE_ENVMAP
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
#endif`,yl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ll=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dl=`#ifdef USE_GRADIENTMAP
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
}`,Il=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ul=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ol=`#ifdef USE_ANISOTROPY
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
#endif`,Hl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vl=`varying vec3 vViewPosition;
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
#endif`,zl=`uniform sampler2D dfgLUT;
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
}`,Wl=`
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
#endif`,Xl=`#if defined( RE_IndirectDiffuse )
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
#endif`,ql=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yl=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$l=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ql=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ec=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tc=`#if defined( USE_POINTS_UV )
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
#endif`,nc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ic=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ac=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rc=`#if defined( USE_MORPHCOLORS )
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
#endif`,oc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sc=`#ifdef USE_MORPHTARGETS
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
#endif`,lc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hc=`#ifdef USE_NORMALMAP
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
#endif`,mc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_c=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ec=`#ifdef OPAQUE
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
#endif`,Sc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ac=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lc=`float getShadowMask() {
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
}`,Pc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dc=`#ifdef USE_SKINNING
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
#endif`,Ic=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uc=`#ifdef USE_SKINNING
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
#endif`,Nc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bc=`#ifdef USE_TRANSMISSION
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
#endif`,Gc=`#ifdef USE_TRANSMISSION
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
#endif`,Vc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qc=`uniform sampler2D t2D;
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
}`,Yc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$c=`uniform float backgroundBlurriness;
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
}`,Zc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qc=`#include <common>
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
}`,Jc=`#define DISTANCE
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
}`,ef=`#define DISTANCE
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
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,rf=`uniform vec3 diffuse;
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
}`,of=`#include <common>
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
}`,sf=`uniform vec3 diffuse;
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
}`,lf=`#define LAMBERT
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
}`,cf=`#define LAMBERT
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
}`,ff=`#define MATCAP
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
}`,df=`#define MATCAP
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
}`,uf=`#define NORMAL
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
}`,pf=`#define NORMAL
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
}`,hf=`#define PHONG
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
}`,mf=`#define PHONG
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
}`,gf=`#define STANDARD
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
}`,_f=`#define STANDARD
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
}`,vf=`#define TOON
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
}`,Ef=`#define TOON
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
}`,Sf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,Af=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:qs,alphahash_pars_fragment:Ys,alphamap_fragment:$s,alphamap_pars_fragment:Ks,alphatest_fragment:Zs,alphatest_pars_fragment:Qs,aomap_fragment:js,aomap_pars_fragment:Js,batching_pars_vertex:el,batching_vertex:tl,begin_vertex:nl,beginnormal_vertex:il,bsdfs:al,iridescence_fragment:rl,bumpmap_pars_fragment:ol,clipping_planes_fragment:sl,clipping_planes_pars_fragment:ll,clipping_planes_pars_vertex:cl,clipping_planes_vertex:fl,color_fragment:dl,color_pars_fragment:ul,color_pars_vertex:pl,color_vertex:hl,common:ml,defaultnormal_vertex:gl,displacementmap_pars_vertex:_l,displacementmap_vertex:vl,emissivemap_fragment:El,emissivemap_pars_fragment:xl,colorspace_fragment:Ml,colorspace_pars_fragment:Sl,envmap_fragment:Tl,envmap_common_pars_fragment:Rl,envmap_pars_fragment:Al,envmap_pars_vertex:bl,envmap_physical_pars_fragment:Ol,envmap_vertex:wl,fog_vertex:yl,fog_pars_vertex:Cl,fog_fragment:Ll,fog_pars_fragment:Pl,gradientmap_pars_fragment:Dl,lightmap_pars_fragment:Il,lights_lambert_fragment:Ul,lights_lambert_pars_fragment:Nl,lights_pars_begin:Fl,lights_toon_fragment:Hl,lights_toon_pars_fragment:Bl,lights_phong_fragment:Gl,lights_phong_pars_fragment:Vl,lights_physical_fragment:kl,lights_physical_pars_fragment:zl,lights_fragment_begin:Wl,lights_fragment_maps:Xl,lights_fragment_end:ql,lightprobes_pars_fragment:Yl,logdepthbuf_fragment:$l,logdepthbuf_pars_fragment:Kl,logdepthbuf_pars_vertex:Zl,logdepthbuf_vertex:Ql,map_fragment:jl,map_pars_fragment:Jl,map_particle_fragment:ec,map_particle_pars_fragment:tc,metalnessmap_fragment:nc,metalnessmap_pars_fragment:ic,morphinstance_vertex:ac,morphcolor_vertex:rc,morphnormal_vertex:oc,morphtarget_pars_vertex:sc,morphtarget_vertex:lc,normal_fragment_begin:cc,normal_fragment_maps:fc,normal_pars_fragment:dc,normal_pars_vertex:uc,normal_vertex:pc,normalmap_pars_fragment:hc,clearcoat_normal_fragment_begin:mc,clearcoat_normal_fragment_maps:gc,clearcoat_pars_fragment:_c,iridescence_pars_fragment:vc,opaque_fragment:Ec,packing:xc,premultiplied_alpha_fragment:Mc,project_vertex:Sc,dithering_fragment:Tc,dithering_pars_fragment:Rc,roughnessmap_fragment:Ac,roughnessmap_pars_fragment:bc,shadowmap_pars_fragment:wc,shadowmap_pars_vertex:yc,shadowmap_vertex:Cc,shadowmask_pars_fragment:Lc,skinbase_vertex:Pc,skinning_pars_vertex:Dc,skinning_vertex:Ic,skinnormal_vertex:Uc,specularmap_fragment:Nc,specularmap_pars_fragment:Fc,tonemapping_fragment:Oc,tonemapping_pars_fragment:Hc,transmission_fragment:Bc,transmission_pars_fragment:Gc,uv_pars_fragment:Vc,uv_pars_vertex:kc,uv_vertex:zc,worldpos_vertex:Wc,background_vert:Xc,background_frag:qc,backgroundCube_vert:Yc,backgroundCube_frag:$c,cube_vert:Kc,cube_frag:Zc,depth_vert:Qc,depth_frag:jc,distance_vert:Jc,distance_frag:ef,equirect_vert:tf,equirect_frag:nf,linedashed_vert:af,linedashed_frag:rf,meshbasic_vert:of,meshbasic_frag:sf,meshlambert_vert:lf,meshlambert_frag:cf,meshmatcap_vert:ff,meshmatcap_frag:df,meshnormal_vert:uf,meshnormal_frag:pf,meshphong_vert:hf,meshphong_frag:mf,meshphysical_vert:gf,meshphysical_frag:_f,meshtoon_vert:vf,meshtoon_frag:Ef,points_vert:xf,points_frag:Mf,shadow_vert:Sf,shadow_frag:Tf,sprite_vert:Rf,sprite_frag:Af},_i=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),l=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},Vi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gr(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Br(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Br(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ki(e,n,t){return new _i(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function ti(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:je.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function Br(e){return ti(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gr(e){return ti(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bf=256,Vr=256,wf=512,ba=class{constructor(n){this._cubeMapGenerator=new Vi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),bf),l=Math.min(2*s,Vr),d=2/l,g=2/s,x=Math.max(Math.sqrt(Math.max(o*o-g*g/3-d*d/6,0)),.25*g);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=ki(s,!1,!1),a.texture.minFilter=i.LinearFilter);let C=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=yf());let _=this._blurMaterial.uniforms;return _.envMap.value=C.texture,_.falloff.value=-.5/(x*x),_.level.value=Math.log2(C.width/l),_.sourceSize.value=l,_.radius.value=s>16?Math.ceil(4*x/d):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),Vr),wf);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ki(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function yf(){return ti("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},Rn={basic:{uniforms:(0,i.mergeUniforms)([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([Se.common,Se.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([Se.lights,Se.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Rn.physical={uniforms:(0,i.mergeUniforms)([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Bi={r:0,b:0,g:0},Cf=new i.Matrix4,so=new i.Matrix3;so.set(-1,0,0,0,1,0,0,0,1);function Lf(e,n,t,a,r,o){let s=new i.Color(0),l=r===!0?0:1,d,g,x=null,C=0,_=null,L=new WeakMap,E=null;function T(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let f=S.mapping;(f===i.CubeReflectionMapping||f===i.CubeRefractionMapping||f===i.EquirectangularReflectionMapping||f===i.EquirectangularRefractionMapping)&&y.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=u(y):S=n.get(S)}return S}function u(y){let S=y.background,f=L.get(y);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},L.set(y,f));let v=y.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==v){let w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;E===null&&(E=new ba(e)),f.renderTarget=E.fromTexture(S,v,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function p(y){let S=!1,f=T(y);f===null?D(s,l):f&&f.isColor&&(D(f,1),S=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(y,S){let f=T(S);f&&f.isCubeTexture?(g===void 0&&(g=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(v,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),g.material.uniforms.envMap.value=f,g.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(so),g.material.toneMapped=i.ColorManagement.getTransfer(f.colorSpace)!==i.SRGBTransfer,(x!==f||C!==f.version||_!==e.toneMapping)&&(g.material.needsUpdate=!0,x=f,C=f.version,_=e.toneMapping),g.layers.enableAll(),y.unshift(g,g.geometry,g.material,0,0,null)):f&&f.isTexture&&(d===void 0&&(d=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=f,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.toneMapped=i.ColorManagement.getTransfer(f.colorSpace)!==i.SRGBTransfer,f.matrixAutoUpdate===!0&&f.updateMatrix(),d.material.uniforms.uvTransform.value.copy(f.matrix),(x!==f||C!==f.version||_!==e.toneMapping)&&(d.material.needsUpdate=!0,x=f,C=f.version,_=e.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function D(y,S){y.getRGB(Bi,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Bi.r,Bi.g,Bi.b,S,o)}function P(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),L=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return s},setClearColor:function(y,S=1){s.set(y),l=S,D(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,D(s,l)},render:p,addToRenderList:M,dispose:P}}function Pf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=_(null),o=r,s=!1;function l(I,N,b,V,O){let G=!1,H=C(I,V,b,N);o!==H&&(o=H,g(o.object)),G=L(I,V,b,O),G&&E(I,V,b,O),O!==null&&n.update(O,e.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,P(I,N,b,V),O!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(O).buffer))}function d(){return e.createVertexArray()}function g(I){return e.bindVertexArray(I)}function x(I){return e.deleteVertexArray(I)}function C(I,N,b,V){let O=V.wireframe===!0,G=a[N.id];G===void 0&&(G={},a[N.id]=G);let H=I.isInstancedMesh===!0?I.id:0,q=G[H];q===void 0&&(q={},G[H]=q);let k=q[b.id];k===void 0&&(k={},q[b.id]=k);let X=k[O];return X===void 0&&(X=_(d()),k[O]=X),X}function _(I){let N=[],b=[],V=[];for(let O=0;O<t;O++)N[O]=0,b[O]=0,V[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:b,attributeDivisors:V,object:I,attributes:{},index:null}}function L(I,N,b,V){let O=o.attributes,G=N.attributes,H=0,q=b.getAttributes();for(let k in q)if(q[k].location>=0){let Z=O[k],ne=G[k];if(ne===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),Z===void 0||Z.attribute!==ne||ne&&Z.data!==ne.data)return!0;H++}return o.attributesNum!==H||o.index!==V}function E(I,N,b,V){let O={},G=N.attributes,H=0,q=b.getAttributes();for(let k in q)if(q[k].location>=0){let Z=G[k];Z===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let ne={};ne.attribute=Z,Z&&Z.data&&(ne.data=Z.data),O[k]=ne,H++}o.attributes=O,o.attributesNum=H,o.index=V}function T(){let I=o.newAttributes;for(let N=0,b=I.length;N<b;N++)I[N]=0}function u(I){p(I,0)}function p(I,N){let b=o.newAttributes,V=o.enabledAttributes,O=o.attributeDivisors;b[I]=1,V[I]===0&&(e.enableVertexAttribArray(I),V[I]=1),O[I]!==N&&(e.vertexAttribDivisor(I,N),O[I]=N)}function M(){let I=o.newAttributes,N=o.enabledAttributes;for(let b=0,V=N.length;b<V;b++)N[b]!==I[b]&&(e.disableVertexAttribArray(b),N[b]=0)}function D(I,N,b,V,O,G,H){H===!0?e.vertexAttribIPointer(I,N,b,O,G):e.vertexAttribPointer(I,N,b,V,O,G)}function P(I,N,b,V){T();let O=V.attributes,G=b.getAttributes(),H=N.defaultAttributeValues;for(let q in G){let k=G[q];if(k.location>=0){let X=O[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let Z=X.normalized,ne=X.itemSize,ye=n.get(X);if(ye===void 0)continue;let W=ye.buffer,ie=ye.type,de=ye.bytesPerElement,le=ie===e.INT||ie===e.UNSIGNED_INT||X.gpuType===i.IntType;if(X.isInterleavedBufferAttribute){let ae=X.data,Re=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ke=X.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ee=0;Ee<k.locationSize;Ee++)p(k.location+Ee,ae.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)u(k.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,W);for(let Ee=0;Ee<k.locationSize;Ee++)D(k.location+Ee,ne/k.locationSize,ie,Z,Re*de,(ke+ne/k.locationSize*Ee)*de,le)}else{if(X.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)p(k.location+ae,X.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<k.locationSize;ae++)u(k.location+ae);e.bindBuffer(e.ARRAY_BUFFER,W);for(let ae=0;ae<k.locationSize;ae++)D(k.location+ae,ne/k.locationSize,ie,Z,ne*de,ne/k.locationSize*ae*de,le)}}else if(H!==void 0){let Z=H[q];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(k.location,Z);break;case 3:e.vertexAttrib3fv(k.location,Z);break;case 4:e.vertexAttrib4fv(k.location,Z);break;default:e.vertexAttrib1fv(k.location,Z)}}}}M()}function y(){w();for(let I in a){let N=a[I];for(let b in N){let V=N[b];for(let O in V){let G=V[O];for(let H in G)x(G[H].object),delete G[H];delete V[O]}}delete a[I]}}function S(I){if(a[I.id]===void 0)return;let N=a[I.id];for(let b in N){let V=N[b];for(let O in V){let G=V[O];for(let H in G)x(G[H].object),delete G[H];delete V[O]}}delete a[I.id]}function f(I){for(let N in a){let b=a[N];for(let V in b){let O=b[V];if(O[I.id]===void 0)continue;let G=O[I.id];for(let H in G)x(G[H].object),delete G[H];delete O[I.id]}}}function v(I){for(let N in a){let b=a[N],V=I.isInstancedMesh===!0?I.id:0,O=b[V];if(O!==void 0){for(let G in O){let H=O[G];for(let q in H)x(H[q].object),delete H[q];delete O[G]}delete b[V],Object.keys(b).length===0&&delete a[N]}}}function w(){R(),s=!0,o!==r&&(o=r,g(o.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:w,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:T,enableAttribute:u,disableUnusedAttributes:M}}function Df(e,n,t){let a;function r(d){a=d}function o(d,g){e.drawArrays(a,d,g),t.update(g,a,1)}function s(d,g,x){x!==0&&(e.drawArraysInstanced(a,d,g,x),t.update(g,a,x))}function l(d,g,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,d,0,g,0,x);let _=0;for(let L=0;L<x;L++)_+=g[L];t.update(_,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=l}function If(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let f=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(f){return!(f!==i.RGBAFormat&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let v=f===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(f!==i.UnsignedByteType&&f!==i.FloatType&&!v&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function d(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp",x=d(g);x!==g&&((0,i.warn)("WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);let C=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let L=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),D=e.getParameter(e.MAX_VARYING_VECTORS),P=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:s,textureTypeReadable:l,precision:g,logarithmicDepthBuffer:_,reversedDepthBuffer:C,maxTextures:L,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:M,maxVaryings:D,maxFragmentUniforms:P,maxSamples:y,samples:S}}function Uf(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,l=new i.Matrix3,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(C,_){let L=C.length!==0||_||a!==0||r;return r=_,a=C.length,L},this.beginShadows=function(){o=!0,x(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(C,_){t=x(C,_,0)},this.setState=function(C,_,L){let E=C.clippingPlanes,T=C.clipIntersection,u=C.clipShadows,p=e.get(C);if(!r||E===null||E.length===0||o&&!u)o?x(null):g();else{let M=o?0:a,D=M*4,P=p.clippingState||null;d.value=P,P=x(E,_,D,L);for(let y=0;y!==D;++y)P[y]=t[y];p.clippingState=P,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=M}};function g(){d.value!==t&&(d.value=t,d.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function x(C,_,L,E){let T=C!==null?C.length:0,u=null;if(T!==0){if(u=d.value,E!==!0||u===null){let p=L+T*4,M=_.matrixWorldInverse;l.getNormalMatrix(M),(u===null||u.length<p)&&(u=new Float32Array(p));for(let D=0,P=L;D!==T;++D,P+=4)s.copy(C[D]).applyMatrix4(M,l),s.normal.toArray(u,P),u[P+3]=s.constant}d.value=u,d.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,u}}var kr=256,Nf=3,Ff=20,lo=256,co=16,Of=3,Hf=new i.Vector3,Bf=new i.Color,ei=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:l=Hf}=o,d=this._renderer;this._setSize(s);let g=this._allocateTarget(),x=this._getSourceTarget(!0);t>0&&(x.texture.mipmapsAutoUpdate=!1);let C=d.autoClear,_=d.autoClearColor,L=d.autoClearDepth,E=d.autoClearStencil,T=n.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,T===null&&(n.background=d.getClearColor(Bf));let u=new i.CubeCamera(a,r,x);return u.position.copy(l),u.update(d,n),d.autoClear=C,d.autoClearColor=_,d.autoClearDepth=L,d.autoClearStencil=E,n.background=T,t>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(kr,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?kr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=ki(n,!1,!1),a=Math.log2(n)-Nf;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=ki(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Gf(),this._integrationMaterial=Vf());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/co);for(let s=0;s<=a;s++){let l=e.lodToRoughness(s,a);if(s>a-Of)o.roughness.value=l,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let d=l>0?Math.log2(t)+.5*Math.log2(6/(lo*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=d,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=kf());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function Gf(){return ti("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lo}u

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
	`)}function Vf(){return ti("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:co}},`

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
	`)}function kf(){return ti("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ff}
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
	`)}function zf(e){let n=new WeakMap,t=new WeakMap,a=null;function r(_,L=!1){return _==null?null:L?s(_):o(_)}function o(_){if(_&&_.isTexture){let L=_.mapping;if(L===i.EquirectangularReflectionMapping||L===i.EquirectangularRefractionMapping)if(n.has(_)){let E=n.get(_).texture;return l(E,_.mapping)}else{let E=_.image;if(E&&E.height>0){let T=new _i(E.height);return T.fromEquirectangularTexture(e,_),n.set(_,T),_.addEventListener("dispose",g),l(T.texture,_.mapping)}else return null}}return _}function s(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){let L=_.mapping,E=L===i.EquirectangularReflectionMapping||L===i.EquirectangularRefractionMapping,T=L===i.CubeReflectionMapping||L===i.CubeRefractionMapping;if(E||T){let u=t.get(_),p=u!==void 0?u.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==p)return a===null&&(a=new ei(e)),u=E?a.fromEquirectangular(_,u):a.fromCubemap(_,u),u.texture.pmremVersion=_.pmremVersion,t.set(_,u),u.texture;if(u!==void 0)return u.texture;{let M=_.image;return E&&M&&M.height>0||T&&M&&d(M)?(a===null&&(a=new ei(e)),u=E?a.fromEquirectangular(_):a.fromCubemap(_),u.texture.pmremVersion=_.pmremVersion,t.set(_,u),_.addEventListener("dispose",x),u.texture):null}}}return _}function l(_,L){return L===i.EquirectangularReflectionMapping?_.mapping=i.CubeReflectionMapping:L===i.EquirectangularRefractionMapping&&(_.mapping=i.CubeRefractionMapping),_}function d(_){let L=0,E=6;for(let T=0;T<E;T++)_[T]!==void 0&&L++;return L===E}function g(_){let L=_.target;L.removeEventListener("dispose",g);let E=n.get(L);E!==void 0&&(n.delete(L),E.dispose())}function x(_){let L=_.target;L.removeEventListener("dispose",x);let E=t.get(L);E!==void 0&&(t.delete(L),E.dispose())}function C(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:C}}function Wf(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function Xf(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(E=>delete r[E]);function l(E){d(E.target)}function d(E){E.index!==null&&n.remove(E.index);for(let u in E.attributes)n.remove(E.attributes[u]);E.removeEventListener("dispose",l),delete r[E.id],s.unregister(E);let T=o.get(E);T&&(n.remove(T),o.delete(E)),a.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function g(E,T){return r[T.id]!==void 0||(T.addEventListener("dispose",l),r[T.id]=new WeakRef(T),s.register(T,T.id,T),t.memory.geometries++),T}function x(E){let T=E.attributes;for(let u in T)n.update(T[u],e.ARRAY_BUFFER)}function C(E){let T=E.index,u=E.attributes.position,p=0;if(u===void 0)return;let M=T!==null?T.count:u.count-1,D=u.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,P=new D(Math.ceil(M/3)*6,1),y=P.array;if(T!==null){let f=T.array;p=T.version;for(let v=0,w=0;v<M;v+=3){let R=f[v+0],I=f[v+1],N=f[v+2];y[w++]=R,y[w++]=I,y[w++]=I,y[w++]=N,y[w++]=N,y[w++]=R}}else{p=u.version;for(let f=0,v=0;f<M;f+=3){let w=f+0,R=f+1,I=f+2;y[v++]=w,y[v++]=R,y[v++]=R,y[v++]=I,y[v++]=I,y[v++]=w}}P.version=p;let S=o.get(E);S&&n.remove(S),o.set(E,P)}function _(E){let T=o.get(E);if(T){let u=E.index;u!==null&&T.version<u.version&&C(E)}else C(E);return o.get(E)}function L(){for(let E in r){let T=r[E].deref();T!==void 0&&d(T)}}return{get:g,update:x,getWireframeAttribute:_,dispose:L}}function qf(e,n,t){let a;function r(C){a=C}let o,s;function l(C){o=C.type,s=C.bytesPerElement}function d(C,_){e.drawElements(a,_,o,C*s),t.update(_,a,1)}function g(C,_,L){L!==0&&(e.drawElementsInstanced(a,_,o,C*s,L),t.update(_,a,L))}function x(C,_,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,o,C,0,L);let T=0;for(let u=0;u<L;u++)T+=_[u];t.update(T,a,1)}this.setMode=r,this.setIndex=l,this.render=d,this.renderInstances=g,this.renderMultiDraw=x}function Yf(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,l){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=l*(o/3);break;case e.LINES:t.lines+=l*(o/2);break;case e.LINE_STRIP:t.lines+=l*(o-1);break;case e.LINE_LOOP:t.lines+=l*o;break;case e.POINTS:t.points+=l*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function $f(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,l,d){let g=s.morphTargetInfluences,x=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,C=x!==void 0?x.length:0,_=a.get(l);if(_===void 0||_.count!==C){let w=function(){f.dispose(),a.delete(l),l.removeEventListener("dispose",w)};_!==void 0&&_.texture.dispose();let L=l.morphAttributes.position!==void 0,E=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],D=0;L===!0&&(D=1),E===!0&&(D=2),T===!0&&(D=3);let P=l.attributes.position.count*D,y=1;P>n.maxTextureSize&&(y=Math.ceil(P/n.maxTextureSize),P=n.maxTextureSize);let S=new Float32Array(P*y*4*C),f=new i.DataArrayTexture(S,P,y,C);f.type=i.FloatType,f.needsUpdate=!0;let v=D*4;for(let R=0;R<C;R++){let I=u[R],N=p[R],b=M[R],V=P*y*4*R;for(let O=0;O<I.count;O++){let G=O*v;L===!0&&(r.fromBufferAttribute(I,O),S[V+G+0]=r.x,S[V+G+1]=r.y,S[V+G+2]=r.z,S[V+G+3]=0),E===!0&&(r.fromBufferAttribute(N,O),S[V+G+4]=r.x,S[V+G+5]=r.y,S[V+G+6]=r.z,S[V+G+7]=0),T===!0&&(r.fromBufferAttribute(b,O),S[V+G+8]=r.x,S[V+G+9]=r.y,S[V+G+10]=r.z,S[V+G+11]=b.itemSize===4?r.w:1)}}_={count:C,texture:f,size:new i.Vector2(P,y)},a.set(l,_),l.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)d.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let L=0;for(let T=0;T<g.length;T++)L+=g[T];let E=l.morphTargetsRelative?1:1-L;d.getUniforms().setValue(e,"morphTargetBaseInfluence",E),d.getUniforms().setValue(e,"morphTargetInfluences",g)}d.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:o}}function Kf(e,n,t,a,r){let o=new WeakMap;function s(g){let x=r.render.frame,C=g.geometry,_=n.get(g,C);if(o.get(_)!==x&&(n.update(_),o.set(_,x)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),o.get(g)!==x&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),o.set(g,x))),g.isSkinnedMesh){let L=g.skeleton;o.get(L)!==x&&(L.update(),o.set(L,x))}return _}function l(){o=new WeakMap}function d(g){let x=g.target;x.removeEventListener("dispose",d),a.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:s,dispose:l}}var Zf={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function Qf(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,d=null,g=null,x=new i.BufferGeometry;x.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let C=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new i.Mesh(x,C),L=new i.OrthographicCamera(-1,1,1,-1,0,1),E=null,T=null,u=!1,p,M=null,D=[],P=!1,y=performance.now();this.setSize=function(S,f){s.setSize(S,f),l!==null&&l.setSize(S,f),d!==null&&d.setSize(S,f);for(let v=0;v<D.length;v++){let w=D[v];w.setSize&&w.setSize(S,f)}},this.setEffects=function(S){D=S,P=D.length>0&&D[0].isRenderPass===!0;let f=s.width,v=s.height;D.length>0&&l===null&&(l=new i.WebGLRenderTarget(f,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),d=new i.WebGLRenderTarget(f,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&D.some(R=>R.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&g===null&&(g=new i.DepthTexture(f,v),o===!0&&(g.format=i.DepthStencilFormat,g.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=w?g:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let R=0;R<D.length;R++){let I=D[R];I.setSize&&I.setSize(f,v),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(g)}},this.begin=function(S,f){if(u||S.toneMapping===i.NoToneMapping&&D.length===0)return!1;if(M=f,f!==null){let v=f.width,w=f.height;(s.width!==v||s.height!==w)&&this.setSize(v,w)}return P===!1&&S.setRenderTarget(s),p=S.toneMapping,S.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return P},this.end=function(S){S.toneMapping=p,u=!0;let f=performance.now(),v=(f-y)/1e3;y=f;let w=s,R=l;for(let I=0;I<D.length;I++){let N=D[I];N.enabled!==!1&&(N.render(S,R,w,v),N.needsSwap!==!1&&(w=R,R=R===l?d:l))}if(E!==S.outputColorSpace||T!==S.toneMapping){E=S.outputColorSpace,T=S.toneMapping,C.defines={},i.ColorManagement.getTransfer(E)===i.SRGBTransfer&&(C.defines.SRGB_TRANSFER="");let I=Zf[T];I&&(C.defines[I]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(M),S.render(_,L),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),g!==null&&g.dispose(),x.dispose(),C.dispose()}}var fo=new i.Texture,uo=new i.DepthTexture(1,1),po=new i.CubeDepthTexture(1),ho=new i.DataArrayTexture,mo=new i.Data3DTexture,go=new i.CubeTexture,zr=[],Wr=[],Xr=new Float32Array(16),qr=new Float32Array(9),Yr=new Float32Array(4);function ni(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=zr[r];if(o===void 0&&(o=new Float32Array(r),zr[r]=o),n!==0){a.toArray(o,0);for(let s=1,l=0;s!==n;++s)l+=t,e[s].toArray(o,l)}return o}function Ut(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function Nt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function Wi(e,n){let t=Wr[n];t===void 0&&(t=new Int32Array(n),Wr[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function jf(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Jf(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ut(t,n))return;e.uniform2fv(this.addr,n),Nt(t,n)}}function ed(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Ut(t,n))return;e.uniform3fv(this.addr,n),Nt(t,n)}}function td(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ut(t,n))return;e.uniform4fv(this.addr,n),Nt(t,n)}}function nd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ut(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Nt(t,n)}else{if(Ut(t,a))return;Yr.set(a),e.uniformMatrix2fv(this.addr,!1,Yr),Nt(t,a)}}function id(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ut(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Nt(t,n)}else{if(Ut(t,a))return;qr.set(a),e.uniformMatrix3fv(this.addr,!1,qr),Nt(t,a)}}function ad(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Ut(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Nt(t,n)}else{if(Ut(t,a))return;Xr.set(a),e.uniformMatrix4fv(this.addr,!1,Xr),Nt(t,a)}}function rd(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function od(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ut(t,n))return;e.uniform2iv(this.addr,n),Nt(t,n)}}function sd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ut(t,n))return;e.uniform3iv(this.addr,n),Nt(t,n)}}function ld(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ut(t,n))return;e.uniform4iv(this.addr,n),Nt(t,n)}}function cd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function fd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Ut(t,n))return;e.uniform2uiv(this.addr,n),Nt(t,n)}}function dd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Ut(t,n))return;e.uniform3uiv(this.addr,n),Nt(t,n)}}function ud(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Ut(t,n))return;e.uniform4uiv(this.addr,n),Nt(t,n)}}function Xi(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function pd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=Xi(uo):o=fo,t.setTexture2D(n||o,r)}function hd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||mo,r)}function md(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Xi(po):o=go,t.setTextureCube(n||o,r)}function gd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||ho,r)}function _d(e){switch(e){case 5126:return jf;case 35664:return Jf;case 35665:return ed;case 35666:return td;case 35674:return nd;case 35675:return id;case 35676:return ad;case 5124:case 35670:return rd;case 35667:case 35671:return od;case 35668:case 35672:return sd;case 35669:case 35673:return ld;case 5125:return cd;case 36294:return fd;case 36295:return dd;case 36296:return ud;case 35678:case 36198:case 36298:case 36306:case 35682:return pd;case 35679:case 36299:case 36307:return hd;case 35680:case 36300:case 36308:case 36293:return md;case 36289:case 36303:case 36311:case 36292:return gd}}function vd(e,n){e.uniform1fv(this.addr,n)}function Ed(e,n){let t=ni(n,this.size,2);e.uniform2fv(this.addr,t)}function xd(e,n){let t=ni(n,this.size,3);e.uniform3fv(this.addr,t)}function Md(e,n){let t=ni(n,this.size,4);e.uniform4fv(this.addr,t)}function Sd(e,n){let t=ni(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Td(e,n){let t=ni(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Rd(e,n){let t=ni(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ad(e,n){e.uniform1iv(this.addr,n)}function bd(e,n){e.uniform2iv(this.addr,n)}function wd(e,n){e.uniform3iv(this.addr,n)}function yd(e,n){e.uniform4iv(this.addr,n)}function Cd(e,n){e.uniform1uiv(this.addr,n)}function Ld(e,n){e.uniform2uiv(this.addr,n)}function Pd(e,n){e.uniform3uiv(this.addr,n)}function Dd(e,n){e.uniform4uiv(this.addr,n)}function Id(e,n,t){let a=this.cache,r=n.length,o=Wi(t,r);Ut(a,o)||(e.uniform1iv(this.addr,o),Nt(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=Xi(uo):s=fo;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||s,o[l])}function Ud(e,n,t){let a=this.cache,r=n.length,o=Wi(t,r);Ut(a,o)||(e.uniform1iv(this.addr,o),Nt(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||mo,o[s])}function Nd(e,n,t){let a=this.cache,r=n.length,o=Wi(t,r);Ut(a,o)||(e.uniform1iv(this.addr,o),Nt(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Xi(po):s=go;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||s,o[l])}function Fd(e,n,t){let a=this.cache,r=n.length,o=Wi(t,r);Ut(a,o)||(e.uniform1iv(this.addr,o),Nt(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||ho,o[s])}function Od(e){switch(e){case 5126:return vd;case 35664:return Ed;case 35665:return xd;case 35666:return Md;case 35674:return Sd;case 35675:return Td;case 35676:return Rd;case 5124:case 35670:return Ad;case 35667:case 35671:return bd;case 35668:case 35672:return wd;case 35669:case 35673:return yd;case 5125:return Cd;case 36294:return Ld;case 36295:return Pd;case 36296:return Dd;case 35678:case 36198:case 36298:case 36306:case 35682:return Id;case 35679:case 36299:case 36307:return Ud;case 35680:case 36300:case 36308:case 36293:return Nd;case 36289:case 36303:case 36311:case 36292:return Fd}}var wa=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=_d(t.type)}},ya=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Od(t.type)}},Ca=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let l=r[o];l.setValue(n,t[l.id],a)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function $r(e,n){e.seq.push(n),e.map[n.id]=n}function Hd(e,n,t){let a=e.name,r=a.length;for(Ra.lastIndex=0;;){let o=Ra.exec(a),s=Ra.lastIndex,l=o[1],d=o[2]==="]",g=o[3];if(d&&(l=l|0),g===void 0||g==="["&&s+2===r){$r(t,g===void 0?new wa(l,e,n):new ya(l,e,n));break}else{let C=t.map[l];C===void 0&&(C=new Ca(l),$r(t,C)),t=C}}}var Jn=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let l=n.getActiveUniform(t,s),d=n.getUniformLocation(t,l.name);Hd(l,d,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let l=t[o],d=a[l.id];d.needsUpdate!==!1&&l.setValue(n,d.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function Kr(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var Bd=37297,Gd=0;function Vd(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let l=s+1;a.push(`${l===n?">":" "} ${l}: ${t[s]}`)}return a.join(`
`)}var Zr=new i.Matrix3;function kd(e){i.ColorManagement._getMatrix(Zr,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${Zr.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Qr(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let l=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Vd(e.getShaderSource(n),l)}else return o}function zd(e,n){let t=kd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wd={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function Xd(e,n){let t=Wd[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gi=new i.Vector3;function qd(){i.ColorManagement.getLuminanceCoefficients(Gi);let e=Gi.x.toFixed(4),n=Gi.y.toFixed(4),t=Gi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gi).join(`
`)}function $d(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function Kd(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,l=1;o.type===e.FLOAT_MAT2&&(l=2),o.type===e.FLOAT_MAT3&&(l=3),o.type===e.FLOAT_MAT4&&(l=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:l}}return t}function gi(e){return e!==""}function jr(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Jr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Zd=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(e){return e.replace(Zd,Qd)}function Qd(e,n){let t=je[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return La(t)}var jd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eo(e){return e.replace(jd,Jd)}function Jd(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function to(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var eu={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function tu(e){return eu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nu={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function iu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":nu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var au={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function ru(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":au[e.combine]||"ENVMAP_BLENDING_NONE"}function ou(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,l=t.fragmentShader,d=tu(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=iu(t),C=ru(t),_=Yd(t),L=$d(o),E=r.createProgram(),T,u,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(gi).join(`
`),T.length>0&&(T+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(gi).join(`
`),u.length>0&&(u+=`
`)):(T=[to(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gi).join(`
`),u=[to(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?je.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?Xd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,zd("linearToOutputTexel",t.outputColorSpace),qd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gi).join(`
`)),s=La(s),s=jr(s,t),s=Jr(s,t),l=La(l),l=jr(l,t),l=Jr(l,t),s=eo(s),l=eo(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,u=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=p+T+s,D=p+u+l,P=Kr(r,r.VERTEX_SHADER,M),y=Kr(r,r.FRAGMENT_SHADER,D);r.attachShader(E,P),r.attachShader(E,y),t.index0AttributeName!==void 0?r.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function S(R){if(e.debug.checkShaderErrors){let I=r.getProgramInfoLog(E)||"",N=r.getShaderInfoLog(P)||"",b=r.getShaderInfoLog(y)||"",V=I.trim(),O=N.trim(),G=b.trim(),H=!0,q=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,E,P,y);else{let k=Qr(r,P,"vertex"),X=Qr(r,y,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+k+`
`+X)}else V!==""?(0,i.warn)("WebGLProgram: Program Info Log:",V):(O===""||G==="")&&(q=!1);q&&(R.diagnostics={runnable:H,programLog:V,vertexShader:{log:O,prefix:T},fragmentShader:{log:G,prefix:u}})}r.deleteShader(P),r.deleteShader(y),f=new Jn(r,E),v=Kd(r,E)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(E,Bd)),w},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gd++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=y,this}var su=0,Pa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new Da(n),t.set(n,a)),a}},Da=class{constructor(n){this.id=su++,this.code=n,this.usedTimes=0}};function lu(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function cu(e,n,t,a,r,o){let s=new i.Layers,l=new Pa,d=new Set,g=[],x=new Map,C=a.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function L(f){return d.add(f),f===0?"uv":`uv${f}`}function E(f,v,w,R,I,N){let b=R.fog,V=I.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=n.get(f.envMap||O,G),q=_[f.type],k=a.precision;f.precision!==null&&(k=a.getMaxPrecision(f.precision),k!==f.precision&&(0,i.warn)("WebGLProgram.getParameters:",f.precision,"not supported, using",k,"instead."));let X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=X!==void 0?X.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let ye,W,ie,de;if(q){let Me=Rn[q];ye=Me.vertexShader,W=Me.fragmentShader}else{ye=f.vertexShader,W=f.fragmentShader;let Me=l.getVertexShaderStage(f),Qe=l.getFragmentShaderStage(f);l.update(f,Me,Qe),ie=Me.id,de=Qe.id}let le=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),Re=I.isInstancedMesh===!0,ke=I.isBatchedMesh===!0,Ee=!!f.map,_e=!!f.matcap,He=!!H,We=He&&H.isPMREMTexture===!0,ht=!!f.aoMap,Ne=!!f.lightMap,qe=!!f.bumpMap&&f.wireframe===!1,it=!!f.normalMap,Qt=!!f.displacementMap,Vt=!!f.emissiveMap,en=!!f.metalnessMap,an=!!f.roughnessMap,rn=f.anisotropy>0,z=f.clearcoat>0,on=f.diffuseRoughness>0,Mt=f.dispersion>0,St=f.retroreflectivity>0,pe=f.iridescence>0,Dt=f.sheen>0,Ge=f.transmission>0,Ye=rn&&!!f.anisotropyMap,A=z&&!!f.clearcoatMap,h=z&&!!f.clearcoatNormalMap,Y=z&&!!f.clearcoatRoughnessMap,re=on&&!!f.diffuseRoughnessMap,te=pe&&!!f.iridescenceMap,fe=pe&&!!f.iridescenceThicknessMap,he=Dt&&!!f.sheenColorMap,J=Dt&&!!f.sheenRoughnessMap,ee=!!f.specularMap,ue=!!f.specularColorMap,Ce=!!f.specularIntensityMap,U=Ge&&!!f.transmissionMap,j=Ge&&!!f.thicknessMap,oe=!!f.gradientMap,ce=!!f.alphaMap,ve=f.alphaTest>0,xe=!!f.alphaHash,Ve=!!f.extensions,se=i.NoToneMapping;f.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(se=e.toneMapping);let Ze=We?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:ye,fragmentShader:W,defines:f.defines,customVertexShaderID:ie,customFragmentShaderID:de,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:k,batching:ke,batchingColor:ke&&I._colorsTexture!==null,instancing:Re,instancingColor:Re&&I.instanceColor!==null,instancingMorph:Re&&I.morphTexture!==null,outputColorSpace:le===null?e.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ee,matcap:_e,envMap:He,envMapMode:He&&H.mapping,envMapPMREM:We,envMapMaxLod:We?Ze.length-1:null,envMapSize:We?Ze[0].width:null,aoMap:ht,lightMap:Ne,bumpMap:qe,normalMap:it,displacementMap:Qt,emissiveMap:Vt,normalMapObjectSpace:it&&f.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:it&&f.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:it&&f.normalMapType===i.TangentSpaceNormalMap&&lu(f.normalMap.format),metalnessMap:en,roughnessMap:an,anisotropy:rn,anisotropyMap:Ye,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:h,clearcoatRoughnessMap:Y,diffuseRoughness:on,diffuseRoughnessMap:re,dispersion:Mt,retroreflection:St,iridescence:pe,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:Dt,sheenColorMap:he,sheenRoughnessMap:J,specularMap:ee,specularColorMap:ue,specularIntensityMap:Ce,transmission:Ge,transmissionMap:U,thicknessMap:j,gradientMap:oe,opaque:f.transparent===!1&&f.blending===i.NormalBlending&&f.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:xe,combine:f.combine,mapUv:Ee&&L(f.map.channel),aoMapUv:ht&&L(f.aoMap.channel),lightMapUv:Ne&&L(f.lightMap.channel),bumpMapUv:qe&&L(f.bumpMap.channel),normalMapUv:it&&L(f.normalMap.channel),displacementMapUv:Qt&&L(f.displacementMap.channel),emissiveMapUv:Vt&&L(f.emissiveMap.channel),metalnessMapUv:en&&L(f.metalnessMap.channel),roughnessMapUv:an&&L(f.roughnessMap.channel),anisotropyMapUv:Ye&&L(f.anisotropyMap.channel),clearcoatMapUv:A&&L(f.clearcoatMap.channel),clearcoatNormalMapUv:h&&L(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&L(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&L(f.diffuseRoughnessMap.channel),iridescenceMapUv:te&&L(f.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&L(f.iridescenceThicknessMap.channel),sheenColorMapUv:he&&L(f.sheenColorMap.channel),sheenRoughnessMapUv:J&&L(f.sheenRoughnessMap.channel),specularMapUv:ee&&L(f.specularMap.channel),specularColorMapUv:ue&&L(f.specularColorMap.channel),specularIntensityMapUv:Ce&&L(f.specularIntensityMap.channel),transmissionMapUv:U&&L(f.transmissionMap.channel),thicknessMapUv:j&&L(f.thicknessMap.channel),alphaMapUv:ce&&L(f.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(it||rn),vertexNormals:!!V.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Ee||ce),fog:!!b,useFog:f.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||V.attributes.normal===void 0&&it===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ne,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:se,decodeVideoTexture:Ee&&f.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(f.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:Vt&&f.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(f.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===i.DoubleSide,flipSided:f.side===i.BackSide,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ve&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&f.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ue.vertexUv1s=d.has(1),Ue.vertexUv2s=d.has(2),Ue.vertexUv3s=d.has(3),d.clear(),Ue}function T(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let w in f.defines)v.push(w),v.push(f.defines[w]);return f.isRawShaderMaterial===!1&&(u(v,f),p(v,f)),v.push(f.customProgramCacheKey),v.join()}function u(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function p(f,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function M(f){let v=_[f.type],w;if(v){let R=Rn[v];w=i.UniformsUtils.clone(R.uniforms)}else w=f.uniforms;return w}function D(f,v){let w=x.get(v);return w!==void 0?++w.usedTimes:(w=new ou(e,v,f,r),g.push(w),x.set(v,w)),w}function P(f){if(--f.usedTimes===0){let v=g.indexOf(f);g[v]=g[g.length-1],g.pop(),x.delete(f.cacheKey),f.destroy()}}function y(f){l.remove(f)}function S(){l.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:M,acquireProgram:D,releaseProgram:P,releaseShaderCache:y,programs:g,dispose:S}}function fu(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function a(s){e.delete(s)}function r(s,l,d){e.get(s)[l]=d}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function du(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function no(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function io(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(_){let L=0;return _.isInstancedMesh&&(L+=2),_.isSkinnedMesh&&(L+=1),L}function l(_,L,E,T,u,p){let M=e[n];return M===void 0?(M={id:_.id,object:_,geometry:L,material:E,materialVariant:s(_),groupOrder:T,renderOrder:_.renderOrder,z:u,group:p},e[n]=M):(M.id=_.id,M.object=_,M.geometry=L,M.material=E,M.materialVariant=s(_),M.groupOrder=T,M.renderOrder=_.renderOrder,M.z=u,M.group=p),n++,M}function d(_,L,E,T,u,p,M){M.reversedDepth===!0&&(u=-u);let D=l(_,L,E,T,u,p);E.transmission>0?a.push(D):E.transparent===!0?r.push(D):t.push(D)}function g(_,L,E,T,u,p){let M=l(_,L,E,T,u,p);E.transmission>0?a.unshift(M):E.transparent===!0?r.unshift(M):t.unshift(M)}function x(_,L){t.length>1&&t.sort(_||du),a.length>1&&a.sort(L||no),r.length>1&&r.sort(L||no)}function C(){for(let _=n,L=e.length;_<L;_++){let E=e[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:d,unshift:g,finish:C,sort:x}}function uu(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new io,e.set(a,[s])):r>=o.length?(s=new io,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function pu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function hu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var mu=0;function gu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function _u(e){let n=new pu,t=hu(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function l(g){let x=0,C=0,_=0,L=0,E=0,T=0,u=0,p=0,M=0,D=0,P=0,y=0,S=0,f=0,v=0,w=0;g.sort(gu);for(let I=0,N=g.length;I<N;I++){let b=g[I],V=b.color,O=b.intensity,G=b.distance,H=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===i.RGFormat?H=b.shadow.map.texture:H=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)x+=V.r*O,C+=V.g*O,_+=V.b*O;else if(b.isSunLight){let q=n.get(b);if(q.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,X=t.get(b);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),a.sunShadow[E]=X,a.sunShadowMap[E]=H;let Z=k.getViewportCount();for(let ne=0;ne<Z;ne++)a.sunShadowMatrix[T+ne]=k.getMatrix(ne),a.sunShadowCascade[T+ne]=k._cascadeData[ne];T+=Z,E++}a.sun[L]=q,L++}else if(b.isDirectionalLight){let q=n.get(b);if(q.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,X=t.get(b);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,a.directionalShadow[u]=X,a.directionalShadowMap[u]=H,a.directionalShadowMatrix[u]=b.shadow.matrix,y++}a.directional[u]=q,u++}else if(b.isSpotLight){let q=n.get(b);q.position.setFromMatrixPosition(b.matrixWorld),q.color.copy(V).multiplyScalar(O),q.distance=G,q.coneCos=Math.cos(b.angle),q.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),q.decay=b.decay,a.spot[M]=q;let k=b.shadow;if(b.map&&(a.spotLightMap[v]=b.map,v++,k.updateMatrices(b),b.castShadow&&w++),a.spotLightMatrix[M]=k.matrix,b.castShadow){let X=t.get(b);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,a.spotShadow[M]=X,a.spotShadowMap[M]=H,f++}M++}else if(b.isRectAreaLight){let q=n.get(b);q.color.copy(V).multiplyScalar(O),q.halfWidth.set(b.width*.5,0,0),q.halfHeight.set(0,b.height*.5,0),a.rectArea[D]=q,D++}else if(b.isPointLight){let q=n.get(b);if(q.color.copy(b.color).multiplyScalar(b.intensity),q.distance=b.distance,q.decay=b.decay,b.castShadow){let k=b.shadow,X=t.get(b);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,a.pointShadow[p]=X,a.pointShadowMap[p]=H,a.pointShadowMatrix[p]=b.shadow.matrix,S++}a.point[p]=q,p++}else if(b.isHemisphereLight){let q=n.get(b);q.skyColor.copy(b.color).multiplyScalar(O),q.groundColor.copy(b.groundColor).multiplyScalar(O),a.hemi[P]=q,P++}}D>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Se.LTC_FLOAT_1,a.rectAreaLTC2=Se.LTC_FLOAT_2):(a.rectAreaLTC1=Se.LTC_HALF_1,a.rectAreaLTC2=Se.LTC_HALF_2)),a.ambient[0]=x,a.ambient[1]=C,a.ambient[2]=_;let R=a.hash;(R.sunLength!==L||R.directionalLength!==u||R.pointLength!==p||R.spotLength!==M||R.rectAreaLength!==D||R.hemiLength!==P||R.numSunShadows!==E||R.numDirectionalShadows!==y||R.numPointShadows!==S||R.numSpotShadows!==f||R.numSpotMaps!==v)&&(a.sun.length=L,a.directional.length=u,a.spot.length=M,a.rectArea.length=D,a.point.length=p,a.hemi.length=P,a.sunShadow.length=E,a.sunShadowMap.length=E,a.sunShadowMatrix.length=T,a.sunShadowCascade.length=T,a.directionalShadow.length=y,a.directionalShadowMap.length=y,a.directionalShadowMatrix.length=y,a.pointShadow.length=S,a.pointShadowMap.length=S,a.pointShadowMatrix.length=S,a.spotShadow.length=f,a.spotShadowMap.length=f,a.spotLightMatrix.length=f+v-w,a.spotLightMap.length=v,a.numSpotLightShadowsWithMaps=w,R.sunLength=L,R.directionalLength=u,R.pointLength=p,R.spotLength=M,R.rectAreaLength=D,R.hemiLength=P,R.numSunShadows=E,R.numDirectionalShadows=y,R.numPointShadows=S,R.numSpotShadows=f,R.numSpotMaps=v,a.version=mu++)}function d(g,x){let C=0,_=0,L=0,E=0,T=0,u=0,p=x.matrixWorldInverse;for(let M=0,D=g.length;M<D;M++){let P=g[M];if(P.isSunLight){let y=a.sun[C];y.direction.setFromMatrixPosition(P.matrixWorld),y.direction.transformDirection(p),C++}else if(P.isDirectionalLight){let y=a.directional[_];y.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),_++}else if(P.isSpotLight){let y=a.spot[E];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),E++}else if(P.isRectAreaLight){let y=a.rectArea[T];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(p),s.identity(),o.copy(P.matrixWorld),o.premultiply(p),s.extractRotation(o),y.halfWidth.set(P.width*.5,0,0),y.halfHeight.set(0,P.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),T++}else if(P.isPointLight){let y=a.point[L];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(p),L++}else if(P.isHemisphereLight){let y=a.hemi[u];y.direction.setFromMatrixPosition(P.matrixWorld),y.direction.transformDirection(p),u++}}}return{setup:l,setupView:d,state:a}}function ao(e){let n=new _u(e),t=[],a=[],r=[];function o(C){x.camera=C,t.length=0,a.length=0,r.length=0}function s(C){C.isLightProbeGrid?r.push(C):t.push(C)}function l(C){a.push(C)}function d(){n.setup(t),r.sort((C,_)=>C.priority-_.priority||C.id-_.id)}function g(C){n.setupView(t,C)}let x={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:x,setupLights:d,setupLightsView:g,pushLight:s,pushShadow:l}}function vu(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),l;return s===void 0?(l=new ao(e),n.set(r,[l])):o>=s.length?(l=new ao(e),s.push(l)):l=s[o],l}function a(){n=new WeakMap}return{get:t,dispose:a}}var Eu=`void main() {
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
}`,Mu=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],Su=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],ro=new i.Matrix4,mi=new i.Vector3,Aa=new i.Vector3;function Tu(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,l=new i.MeshDepthMaterial,d=new i.MeshDistanceMaterial,g={},x=t.maxTextureSize,C={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},_=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:Eu,fragmentShader:xu}),L=_.clone();L.defines.HORIZONTAL_PASS=1;let E=new i.BufferGeometry;E.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new i.Mesh(E,_),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let p=this.type;this.render=function(S,f,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let w=e.getRenderTarget(),R=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),N=e.state;N.setBlending(i.NoBlending),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let b=p!==this.type;b&&f.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(O=>O.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,O=S.length;V<O;V++){let G=S[V],H=G.shadow;if(H===void 0){(0,i.warn)("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let q=H.getFrameExtents();r.multiply(q),o.copy(H.mapSize),(r.x>x||r.y>x)&&(r.x>x&&(o.x=Math.floor(x/q.x),r.x=o.x*q.x,H.mapSize.x=o.x),r.y>x&&(o.y=Math.floor(x/q.y),r.y=o.y*q.y,H.mapSize.y=o.y));let k=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||b===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===i.VSMShadowMap){if(G.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=i.DepthFormat,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=i.NearestFilter,H.map.depthTexture.magFilter=i.NearestFilter}else G.isPointLight?(H.map=new _i(r.x),H.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(H.map=new i.WebGLRenderTarget(r.x,r.y),H.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(H.map.depthTexture.compareFunction=k?i.GreaterEqualCompare:i.LessEqualCompare,H.map.depthTexture.minFilter=i.LinearFilter,H.map.depthTexture.magFilter=i.LinearFilter):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=i.NearestFilter,H.map.depthTexture.magFilter=i.NearestFilter);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,v);let Z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let ne=0;ne<X;ne++){let ye=H.getCamera(ne);if(G.isPointLight){let W=H.camera,ie=H.matrix,de=G.distance||W.far;de!==W.far&&(W.far=de,W.updateProjectionMatrix()),mi.setFromMatrixPosition(G.matrixWorld),W.position.copy(mi),Aa.copy(W.position),Aa.add(Mu[ne]),W.up.copy(Su[ne]),W.lookAt(Aa),W.updateMatrixWorld(),ie.makeTranslation(-mi.x,-mi.y,-mi.z),ro.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ro,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,ne),e.clear();else{ne===0&&(e.setRenderTarget(H.map),e.clear());let W=H.getViewport(ne);s.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),N.viewport(s)}a=H.getFrustum(ne),P(f,v,ye,G,Z,this.type)}H.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&M(H,v),H.needsUpdate=!1}p=this.type,u.needsUpdate=!1,e.setRenderTarget(w,R,I)};function M(S,f){let v=n.update(T);_.defines.VSM_SAMPLES!==S.blurSamples&&(_.defines.VSM_SAMPLES=S.blurSamples,L.defines.VSM_SAMPLES=S.blurSamples,_.needsUpdate=!0,L.needsUpdate=!0),S.mapPass===null?S.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),_.uniforms.shadow_pass.value=S.map.depthTexture,_.uniforms.resolution.value.set(S.map.width,S.map.height),_.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(f,null,v,_,T,null),L.uniforms.shadow_pass.value=S.mapPass.texture,L.uniforms.resolution.value.set(S.map.width,S.map.height),L.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(f,null,v,L,T,null)}function D(S,f,v,w){let R=null,I=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?d:l,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let N=R.uuid,b=f.uuid,V=g[N];V===void 0&&(V={},g[N]=V);let O=V[b];O===void 0&&(O=R.clone(),V[b]=O,f.addEventListener("dispose",y)),R=O}if(R.visible=f.visible,R.wireframe=f.wireframe,w===i.VSMShadowMap?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:C[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=e.properties.get(R);N.light=v}return R}function P(S,f,v,w,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===i.VSMShadowMap)&&(!S.frustumCulled||S.intersectsFrustum(a))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let V=n.update(S),O=S.material;if(Array.isArray(O)){let G=V.groups;for(let H=0,q=G.length;H<q;H++){let k=G[H],X=O[k.materialIndex];if(X&&X.visible){let Z=D(S,X,w,I);S.onBeforeShadow(e,S,f,v,V,Z,k),e.renderBufferDirect(v,null,V,Z,S,k),S.onAfterShadow(e,S,f,v,V,Z,k)}}}else if(O.visible){let G=D(S,O,w,I);S.onBeforeShadow(e,S,f,v,V,G,null),e.renderBufferDirect(v,null,V,G,S,null),S.onAfterShadow(e,S,f,v,V,G,null)}}let b=S.children;for(let V=0,O=b.length;V<O;V++)P(b[V],f,v,w,R,I)}function y(S){S.target.removeEventListener("dispose",y);for(let v in g){let w=g[v],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Ru(e,n){function t(){let U=!1,j=new i.Vector4,oe=null,ce=new i.Vector4(0,0,0,0);return{setMask:function(ve){oe!==ve&&!U&&(e.colorMask(ve,ve,ve,ve),oe=ve)},setLocked:function(ve){U=ve},setClear:function(ve,xe,Ve,se,Ze){Ze===!0&&(ve*=se,xe*=se,Ve*=se),j.set(ve,xe,Ve,se),ce.equals(j)===!1&&(e.clearColor(ve,xe,Ve,se),ce.copy(j))},reset:function(){U=!1,oe=null,ce.set(-1,0,0,0)}}}function a(){let U=!1,j=!1,oe=null,ce=null,ve=null;return{setReversed:function(xe){if(j!==xe){let Ve=n.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),j=xe;let se=ve;ve=null,this.setClear(se)}},getReversed:function(){return j},setTest:function(xe){xe?ae(e.DEPTH_TEST):Re(e.DEPTH_TEST)},setMask:function(xe){oe!==xe&&!U&&(e.depthMask(xe),oe=xe)},setFunc:function(xe){if(j&&(xe=i.ReversedDepthFuncs[xe]),ce!==xe){switch(xe){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=xe}},setLocked:function(xe){U=xe},setClear:function(xe){ve!==xe&&(ve=xe,j&&(xe=1-xe),e.clearDepth(xe))},reset:function(){U=!1,oe=null,ce=null,ve=null,j=!1}}}function r(){let U=!1,j=null,oe=null,ce=null,ve=null,xe=null,Ve=null,se=null,Ze=null;return{setTest:function(Ue){U||(Ue?ae(e.STENCIL_TEST):Re(e.STENCIL_TEST))},setMask:function(Ue){j!==Ue&&!U&&(e.stencilMask(Ue),j=Ue)},setFunc:function(Ue,Me,Qe){(oe!==Ue||ce!==Me||ve!==Qe)&&(e.stencilFunc(Ue,Me,Qe),oe=Ue,ce=Me,ve=Qe)},setOp:function(Ue,Me,Qe){(xe!==Ue||Ve!==Me||se!==Qe)&&(e.stencilOp(Ue,Me,Qe),xe=Ue,Ve=Me,se=Qe)},setLocked:function(Ue){U=Ue},setClear:function(Ue){Ze!==Ue&&(e.clearStencil(Ue),Ze=Ue)},reset:function(){U=!1,j=null,oe=null,ce=null,ve=null,xe=null,Ve=null,se=null,Ze=null}}}let o=new t,s=new a,l=new r,d={},g=new WeakMap,x={},C={},_={},L=new WeakMap,E=[],T=null,u=!1,p=null,M=null,D=null,P=null,y=null,S=null,f=null,v=new i.Color(0,0,0),w=0,R=!1,I=null,N=null,b=null,V=null,O=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=q>=2);let X=null,Z={},ne=e.getParameter(e.SCISSOR_BOX),ye=e.getParameter(e.VIEWPORT),W=new i.Vector4().fromArray(ne),ie=new i.Vector4().fromArray(ye);function de(U,j,oe,ce){let ve=new Uint8Array(4),xe=e.createTexture();e.bindTexture(U,xe),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ve=0;Ve<oe;Ve++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,ve):e.texImage2D(j+Ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return xe}let le={};le[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),l.setClear(0),ae(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),it(!1),Qt(i.CullFaceBack),ae(e.CULL_FACE),Ne(i.NoBlending);function ae(U){x[U]!==!0&&(e.enable(U),x[U]=!0)}function Re(U){x[U]!==!1&&(e.disable(U),x[U]=!1)}function ke(U,j){return U===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===j&&_[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),_[e.DRAW_FRAMEBUFFER]=j,_[e.READ_FRAMEBUFFER]=j,!0):_[U]===j?!1:(e.bindFramebuffer(U,j),_[U]=j,!0)}function Ee(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),_[U]||null}function _e(U,j){let oe=E,ce=!1;if(U){oe=L.get(j),oe===void 0&&(oe=[],L.set(j,oe));let ve=U.textures;if(oe.length!==ve.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let xe=0,Ve=ve.length;xe<Ve;xe++)oe[xe]=e.COLOR_ATTACHMENT0+xe;oe.length=ve.length,ce=!0}}else oe[0]!==e.BACK&&(oe[0]=e.BACK,ce=!0);ce&&e.drawBuffers(oe)}function He(U){return T!==U?(e.useProgram(U),T=U,!0):!1}let We={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};We[i.MinEquation]=e.MIN,We[i.MaxEquation]=e.MAX;let ht={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function Ne(U,j,oe,ce,ve,xe,Ve,se,Ze,Ue){if(U===i.NoBlending){u===!0&&(Re(e.BLEND),u=!1);return}if(u===!1&&(ae(e.BLEND),u=!0),U!==i.CustomBlending){if(U!==p||Ue!==R){if((M!==i.AddEquation||y!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),M=i.AddEquation,y=i.AddEquation),Ue)switch(U){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}else switch(U){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",U);break}D=null,P=null,S=null,f=null,v.set(0,0,0),w=0,p=U,R=Ue}return}ve=ve||j,xe=xe||oe,Ve=Ve||ce,(j!==M||ve!==y)&&(e.blendEquationSeparate(We[j],We[ve]),M=j,y=ve),(oe!==D||ce!==P||xe!==S||Ve!==f)&&(e.blendFuncSeparate(ht[oe],ht[ce],ht[xe],ht[Ve]),D=oe,P=ce,S=xe,f=Ve),(se.equals(v)===!1||Ze!==w)&&(e.blendColor(se.r,se.g,se.b,Ze),v.copy(se),w=Ze),p=U,R=!1}function qe(U,j){U.side===i.DoubleSide?Re(e.CULL_FACE):ae(e.CULL_FACE);let oe=U.side===i.BackSide;j&&(oe=!oe),it(oe),U.blending===i.NormalBlending&&U.transparent===!1?Ne(i.NoBlending):Ne(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);let ce=U.stencilWrite;l.setTest(ce),ce&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),en(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):Re(e.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){I!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),I=U)}function Qt(U){U!==i.CullFaceNone?(ae(e.CULL_FACE),U!==N&&(U===i.CullFaceBack?e.cullFace(e.BACK):U===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Re(e.CULL_FACE),N=U}function Vt(U){U!==b&&(H&&e.lineWidth(U),b=U)}function en(U,j,oe){U?(ae(e.POLYGON_OFFSET_FILL),(V!==j||O!==oe)&&(V=j,O=oe,s.getReversed()&&(j=-j,oe=-oe),e.polygonOffset(j,oe))):Re(e.POLYGON_OFFSET_FILL)}function an(U){U?ae(e.SCISSOR_TEST):Re(e.SCISSOR_TEST)}function rn(U){U===void 0&&(U=e.TEXTURE0+G-1),X!==U&&(e.activeTexture(U),X=U)}function z(U,j,oe){oe===void 0&&(X===null?oe=e.TEXTURE0+G-1:oe=X);let ce=Z[oe];ce===void 0&&(ce={type:void 0,texture:void 0},Z[oe]=ce),(ce.type!==U||ce.texture!==j)&&(X!==oe&&(e.activeTexture(oe),X=oe),e.bindTexture(U,j||le[U]),ce.type=U,ce.texture=j)}function on(){let U=Z[X];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Mt(){try{e.compressedTexImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function St(){try{e.compressedTexImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function pe(){try{e.texSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Dt(){try{e.texSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Ye(){try{e.compressedTexSubImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function A(){try{e.texStorage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function h(){try{e.texStorage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function Y(){try{e.texImage2D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function re(){try{e.texImage3D(...arguments)}catch(U){(0,i.error)("WebGLState:",U)}}function te(U){return C[U]!==void 0?C[U]:e.getParameter(U)}function fe(U,j){C[U]!==j&&(e.pixelStorei(U,j),C[U]=j)}function he(U){W.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function J(U){ie.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),ie.copy(U))}function ee(U,j){let oe=g.get(j);oe===void 0&&(oe=new WeakMap,g.set(j,oe));let ce=oe.get(U);ce===void 0&&(ce=e.getUniformBlockIndex(j,U.name),e.uniformBlockBinding(j,ce,ce),oe.set(U,ce))}function ue(U,j,oe){let ve=g.get(j).get(U);d[ve]!==oe&&(e.bindBufferBase(e.UNIFORM_BUFFER,ve,oe),d[ve]=oe)}function Ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),x={},C={},X=null,Z={},_={},d={},L=new WeakMap,E=[],T=null,u=!1,p=null,M=null,D=null,P=null,y=null,S=null,f=null,v=new i.Color(0,0,0),w=0,R=!1,I=null,N=null,b=null,V=null,O=null,W.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),l.reset()}return{buffers:{color:o,depth:s,stencil:l},enable:ae,disable:Re,bindFramebuffer:ke,getBoundFramebuffer:Ee,drawBuffers:_e,useProgram:He,setBlending:Ne,setMaterial:qe,setFlipSided:it,setCullFace:Qt,setLineWidth:Vt,setPolygonOffset:en,setScissorTest:an,activeTexture:rn,bindTexture:z,unbindTexture:on,compressedTexImage2D:Mt,compressedTexImage3D:St,texImage2D:Y,texImage3D:re,pixelStorei:fe,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:ue,texStorage2D:A,texStorage3D:h,texSubImage2D:pe,texSubImage3D:Dt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ye,scissor:he,viewport:J,reset:Ce}}function Au(e,n,t,a,r,o,s){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new i.Vector2,x=new WeakMap,C=new Set,_,L=new WeakMap,E=new Set,T=new FinalizationRegistry(A=>E.delete(A)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,h){return u?new OffscreenCanvas(A,h):(0,i.createElementNS)("canvas")}function M(A,h,Y){let re=1,te=Ye(A);if((te.width>Y||te.height>Y)&&(re=Y/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(re*te.width),he=Math.floor(re*te.height);_===void 0&&(_=p(fe,he));let J=h?p(fe,he):_;return J.width=fe,J.height=he,J.getContext("2d").drawImage(A,0,0,fe,he),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+he+")."),J}else return"data"in A&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function D(A){return A.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function P(A){e.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(A,h,Y,re,te,fe=!1){if(A!==null){if(e[A]!==void 0)return e[A];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;re&&(he=n.get("EXT_texture_norm16"),he||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=h;if(h===e.RED&&(Y===e.FLOAT&&(J=e.R32F),Y===e.HALF_FLOAT&&(J=e.R16F),Y===e.UNSIGNED_BYTE&&(J=e.R8),Y===e.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),Y===e.SHORT&&he&&(J=he.R16_SNORM_EXT)),h===e.RED_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.R8UI),Y===e.UNSIGNED_SHORT&&(J=e.R16UI),Y===e.UNSIGNED_INT&&(J=e.R32UI),Y===e.BYTE&&(J=e.R8I),Y===e.SHORT&&(J=e.R16I),Y===e.INT&&(J=e.R32I)),h===e.RG&&(Y===e.FLOAT&&(J=e.RG32F),Y===e.HALF_FLOAT&&(J=e.RG16F),Y===e.UNSIGNED_BYTE&&(J=e.RG8),Y===e.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),Y===e.SHORT&&he&&(J=he.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.RG8UI),Y===e.UNSIGNED_SHORT&&(J=e.RG16UI),Y===e.UNSIGNED_INT&&(J=e.RG32UI),Y===e.BYTE&&(J=e.RG8I),Y===e.SHORT&&(J=e.RG16I),Y===e.INT&&(J=e.RG32I)),h===e.RGB_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.RGB8UI),Y===e.UNSIGNED_SHORT&&(J=e.RGB16UI),Y===e.UNSIGNED_INT&&(J=e.RGB32UI),Y===e.BYTE&&(J=e.RGB8I),Y===e.SHORT&&(J=e.RGB16I),Y===e.INT&&(J=e.RGB32I)),h===e.RGBA_INTEGER&&(Y===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),Y===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),Y===e.UNSIGNED_INT&&(J=e.RGBA32UI),Y===e.BYTE&&(J=e.RGBA8I),Y===e.SHORT&&(J=e.RGBA16I),Y===e.INT&&(J=e.RGBA32I)),h===e.RGB&&(Y===e.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),Y===e.SHORT&&he&&(J=he.RGB16_SNORM_EXT),Y===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),Y===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),h===e.RGBA){let ee=fe?i.LinearTransfer:i.ColorManagement.getTransfer(te);Y===e.FLOAT&&(J=e.RGBA32F),Y===e.HALF_FLOAT&&(J=e.RGBA16F),Y===e.UNSIGNED_BYTE&&(J=ee===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),Y===e.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),Y===e.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),Y===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),Y===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function f(A,h){let Y;return A?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?Y=e.DEPTH24_STENCIL8:h===i.FloatType?Y=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(Y=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?Y=e.DEPTH_COMPONENT24:h===i.FloatType?Y=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(Y=e.DEPTH_COMPONENT16),Y}function v(A,h){return D(A)===!0||A.isFramebufferTexture&&A.minFilter!==i.NearestFilter&&A.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?h.mipmaps.length:1}function w(A){let h=new WeakRef(A);a.get(A).__ref=h,E.add(h),T.register(A,h,h)}function R(A){let h=a.get(A).__ref;h!==void 0&&(E.delete(h),T.unregister(h))}function I(A){b(A.target)}function N(A){V(A.target)}function b(A){A.removeEventListener("dispose",I),R(A),G(A),A.isVideoTexture&&x.delete(A),A.isHTMLTexture&&C.delete(A)}function V(A){A.removeEventListener("dispose",N),R(A),q(A)}function O(){for(let A of E){let h=A.deref();h!==void 0&&(h.isRenderTarget===!0?V(h):b(h))}E.clear(),C.clear()}function G(A){let h=a.get(A);if(h.__webglInit===void 0)return;let Y=A.source,re=L.get(Y);if(re){let te=re[h.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(A),Object.keys(re).length===0&&L.delete(Y)}a.remove(A)}function H(A){let h=a.get(A);e.deleteTexture(h.__webglTexture);let Y=A.source,re=L.get(Y);delete re[h.__cacheKey],s.memory.textures--}function q(A){let h=a.get(A);h.__depthDisposeCallback&&h.__depthDisposeCallback();let Y=A.depthTexture;if(Y&&Y.renderTarget===A&&b(Y),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(h.__webglFramebuffer[te]))for(let fe=0;fe<h.__webglFramebuffer[te].length;fe++)e.deleteFramebuffer(h.__webglFramebuffer[te][fe]);else e.deleteFramebuffer(h.__webglFramebuffer[te]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[te])}else{if(Array.isArray(h.__webglFramebuffer))for(let te=0;te<h.__webglFramebuffer.length;te++)e.deleteFramebuffer(h.__webglFramebuffer[te]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let te=0;te<h.__webglColorRenderbuffer.length;te++)h.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[te]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let re=A.textures;for(let te=0,fe=re.length;te<fe;te++){let he=a.get(re[te]);he.__webglTexture&&(e.deleteTexture(he.__webglTexture),s.memory.textures--),a.remove(re[te])}a.remove(A)}let k=0;function X(){k=0}function Z(){return k}function ne(A){k=A}function ye(){let A=k;return A>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,A}function W(A){let h=[];return h.push(A.wrapS),h.push(A.wrapT),h.push(A.wrapR||0),h.push(A.magFilter),h.push(A.minFilter),h.push(A.anisotropy),h.push(A.internalFormat),h.push(A.format),h.push(A.type),h.push(A.generateMipmaps),h.push(A.mipmapsAutoUpdate),h.push(A.premultiplyAlpha),h.push(A.flipY),h.push(A.unpackAlignment),h.push(A.colorSpace),h.join()}function ie(A,h){let Y=a.get(A);if(A.isVideoTexture&&Dt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){let re=A.image;if(re===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(Y,A,h);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,Y.__webglTexture,e.TEXTURE0+h)}function de(A,h){let Y=a.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){Ne(Y,A,h);return}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,Y.__webglTexture,e.TEXTURE0+h)}function le(A,h){let Y=a.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){Ne(Y,A,h);return}t.bindTexture(e.TEXTURE_3D,Y.__webglTexture,e.TEXTURE0+h)}function ae(A,h){let Y=a.get(A);if(A.version>0&&Y.__version!==A.version){qe(Y,A,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture,e.TEXTURE0+h)}let Re={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},ke={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},Ee={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function _e(A,h){let Y=h.magFilter,re=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((Y!==i.NearestFilter||re!==i.NearestFilter&&re!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=i.NearestFilter,re=re!==i.NearestFilter&&re!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(A,e.TEXTURE_WRAP_S,Re[h.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Re[h.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,Re[h.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,ke[Y]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ke[re]),h.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,Ee[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let te=n.get("EXT_texture_filter_anisotropic");e.texParameterf(A,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function He(A,h){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,h.addEventListener("dispose",I),w(h));let re=h.source,te=L.get(re);te===void 0&&(te={},L.set(re,te));let fe=W(h);if(fe!==A.__cacheKey){te[fe]===void 0&&(te[fe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),te[fe].usedTimes++;let he=te[A.__cacheKey];he!==void 0&&(te[A.__cacheKey].usedTimes--,he.usedTimes===0&&H(h)),A.__cacheKey=fe,A.__webglTexture=te[fe].texture}return Y}function We(A,h,Y){return Math.floor(Math.floor(A/Y)/h)}function ht(A,h,Y,re){let fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,Y,re,h.data);else{fe.sort((Ce,U)=>Ce.start-U.start);let he=0;for(let Ce=1;Ce<fe.length;Ce++){let U=fe[he],j=fe[Ce],oe=U.start+U.count,ce=We(j.start,h.width,4),ve=We(U.start,h.width,4);j.start<=oe+1&&ce===ve&&We(j.start+j.count-1,h.width,4)===ce?U.count=Math.max(U.count,j.start+j.count-U.start):(++he,fe[he]=j)}fe.length=he+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),ue=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Ce=0,U=fe.length;Ce<U;Ce++){let j=fe[Ce],oe=Math.floor(j.start/4),ce=Math.ceil(j.count/4),ve=oe%h.width,xe=Math.floor(oe/h.width),Ve=ce,se=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(e.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(e.TEXTURE_2D,0,ve,xe,Ve,se,Y,re,h.data)}A.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function Ne(A,h,Y){let re=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(re=e.TEXTURE_3D);let te=He(A,h),fe=h.source;t.bindTexture(re,A.__webglTexture,e.TEXTURE0+Y);let he=a.get(fe);if(fe.version!==he.__version||te===!0){if(t.activeTexture(e.TEXTURE0+Y),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let se=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),Ze=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),Ue=h.colorSpace===i.NoColorSpace||se===Ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let ee=M(h.image,!1,r.maxTextureSize);ee=Ge(h,ee);let ue=o.convert(h.format,h.colorSpace),Ce=o.convert(h.type),U=S(h.internalFormat,ue,Ce,h.normalized,h.colorSpace,h.isVideoTexture);_e(re,h);let j,oe=h.mipmaps,ce=h.isVideoTexture!==!0,ve=he.__version===void 0||te===!0,xe=fe.dataReady,Ve=v(h,ee);if(h.isDepthTexture)U=f(h.format===i.DepthStencilFormat,h.type),ve&&(ce?t.texStorage2D(e.TEXTURE_2D,1,U,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,U,ee.width,ee.height,0,ue,Ce,null));else if(h.isDataTexture)if(oe.length>0){ce&&ve&&t.texStorage2D(e.TEXTURE_2D,Ve,U,oe[0].width,oe[0].height);for(let se=0,Ze=oe.length;se<Ze;se++)j=oe[se],ce?xe&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,j.width,j.height,ue,Ce,j.data):t.texImage2D(e.TEXTURE_2D,se,U,j.width,j.height,0,ue,Ce,j.data);h.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(e.TEXTURE_2D,Ve,U,ee.width,ee.height),xe&&ht(h,ee,ue,Ce)):t.texImage2D(e.TEXTURE_2D,0,U,ee.width,ee.height,0,ue,Ce,ee.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,U,oe[0].width,oe[0].height,ee.depth);for(let se=0,Ze=oe.length;se<Ze;se++)if(j=oe[se],h.format!==i.RGBAFormat)if(ue!==null)if(ce){if(xe)if(h.layerUpdates.size>0){let Ue=(0,i.getByteLength)(j.width,j.height,h.format,h.type);for(let Me of h.layerUpdates){let Qe=j.data.subarray(Me*Ue/j.data.BYTES_PER_ELEMENT,(Me+1)*Ue/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,Me,j.width,j.height,1,ue,Qe)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,ee.depth,ue,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,U,j.width,j.height,ee.depth,0,j.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?xe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,ee.depth,ue,Ce,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,se,U,j.width,j.height,ee.depth,0,ue,Ce,j.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(e.TEXTURE_2D,Ve,U,oe[0].width,oe[0].height);for(let se=0,Ze=oe.length;se<Ze;se++)j=oe[se],h.format!==i.RGBAFormat?ue!==null?ce?xe&&t.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,j.width,j.height,ue,j.data):t.compressedTexImage2D(e.TEXTURE_2D,se,U,j.width,j.height,0,j.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?xe&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,j.width,j.height,ue,Ce,j.data):t.texImage2D(e.TEXTURE_2D,se,U,j.width,j.height,0,ue,Ce,j.data)}else if(h.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,U,ee.width,ee.height,ee.depth),xe)if(h.layerUpdates.size>0){let se=(0,i.getByteLength)(ee.width,ee.height,h.format,h.type);for(let Ze of h.layerUpdates){let Ue=ee.data.subarray(Ze*se/ee.data.BYTES_PER_ELEMENT,(Ze+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ze,ee.width,ee.height,1,ue,Ce,Ue)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,Ce,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,U,ee.width,ee.height,ee.depth,0,ue,Ce,ee.data);else if(h.isData3DTexture)ce?(ve&&t.texStorage3D(e.TEXTURE_3D,Ve,U,ee.width,ee.height,ee.depth),xe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,Ce,ee.data)):t.texImage3D(e.TEXTURE_3D,0,U,ee.width,ee.height,ee.depth,0,ue,Ce,ee.data);else if(h.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(e.TEXTURE_2D,Ve,U,ee.width,ee.height);else{let se=ee.width,Ze=ee.height;for(let Ue=0;Ue<Ve;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,U,se,Ze,0,ue,Ce,null),se>>=1,Ze>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let se=e.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==se){se.appendChild(ee),C.add(h),se.onpaint=Qe=>{let Pt=Qe.changedElements;for(let fn of C)Pt.includes(fn.image)&&(fn.needsUpdate=!0)},se.requestPaint();return}let Ze;try{Ze=se.getElementImageDefaultSize(ee)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;se.requestPaint();return}let Ue=Math.ceil(Ze.width),Me=Math.ceil(Ze.height);if(Ue===0||Me===0)return;(ve||A.__width!==Ue||A.__height!==Me)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ue,Me,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Ue,A.__height=Me),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Ue,height:Me}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ce&&ve){let se=Ye(oe[0]);t.texStorage2D(e.TEXTURE_2D,Ve,U,se.width,se.height)}for(let se=0,Ze=oe.length;se<Ze;se++)j=oe[se],ce?xe&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,ue,Ce,j):t.texImage2D(e.TEXTURE_2D,se,U,ue,Ce,j);h.generateMipmaps=!1}else if(ce){if(ve){let se=Ye(ee);t.texStorage2D(e.TEXTURE_2D,Ve,U,se.width,se.height)}xe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Ce,ee)}else t.texImage2D(e.TEXTURE_2D,0,U,ue,Ce,ee);D(h)&&h.mipmapsAutoUpdate===!0&&P(re),he.__version=fe.version,h.onUpdate&&h.onUpdate(h)}A.__version=h.version}function qe(A,h,Y){if(h.image.length!==6)return;let re=He(A,h),te=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+Y);let fe=a.get(te);if(te.version!==fe.__version||re===!0){t.activeTexture(e.TEXTURE0+Y);let he=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),J=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),ee=h.colorSpace===i.NoColorSpace||he===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=h.isCompressedTexture||h.image[0].isCompressedTexture,Ce=h.image[0]&&h.image[0].isDataTexture,U=[];for(let Me=0;Me<6;Me++)!ue&&!Ce?U[Me]=M(h.image[Me],!0,r.maxCubemapSize):U[Me]=Ce?h.image[Me].image:h.image[Me],U[Me]=Ge(h,U[Me]);let j=U[0],oe=o.convert(h.format,h.colorSpace),ce=o.convert(h.type),ve=S(h.internalFormat,oe,ce,h.normalized,h.colorSpace),xe=h.isVideoTexture!==!0,Ve=fe.__version===void 0||re===!0,se=te.dataReady,Ze=v(h,j);_e(e.TEXTURE_CUBE_MAP,h);let Ue;if(h.isDepthTexture){if(ve=f(h.format===i.DepthStencilFormat,h.type),Ve)if(xe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,j.width,j.height,0,oe,ce,null)}else if(ue){xe&&Ve&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,ve,j.width,j.height);for(let Me=0;Me<6;Me++){Ue=U[Me].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){let Pt=Ue[Qe];h.format!==i.RGBAFormat?oe!==null?xe?se&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,Pt.width,Pt.height,oe,Pt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,ve,Pt.width,Pt.height,0,Pt.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,Pt.width,Pt.height,oe,ce,Pt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,ve,Pt.width,Pt.height,0,oe,ce,Pt.data)}}}else{if(Ue=h.mipmaps,xe&&Ve){Ue.length>0&&Ze++;let Me=Ye(U[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,ve,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ce){xe?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,U[Me].width,U[Me].height,oe,ce,U[Me].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,U[Me].width,U[Me].height,0,oe,ce,U[Me].data);for(let Qe=0;Qe<Ue.length;Qe++){let fn=Ue[Qe].image[Me].image;xe?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,fn.width,fn.height,oe,ce,fn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,ve,fn.width,fn.height,0,oe,ce,fn.data)}}else{xe?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,oe,ce,U[Me]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,oe,ce,U[Me]);for(let Qe=0;Qe<Ue.length;Qe++){let Pt=Ue[Qe];xe?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,oe,ce,Pt.image[Me]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,ve,oe,ce,Pt.image[Me])}}}D(h)&&h.mipmapsAutoUpdate===!0&&P(e.TEXTURE_CUBE_MAP),fe.__version=te.version,h.onUpdate&&h.onUpdate(h)}A.__version=h.version}function it(A,h,Y,re,te,fe){let he=o.convert(Y.format,Y.colorSpace),J=o.convert(Y.type),ee=S(Y.internalFormat,he,J,Y.normalized,Y.colorSpace),ue=a.get(h),Ce=a.get(Y);if(Ce.__renderTarget=h,!ue.__hasExternalTextures){let U=Math.max(1,h.width>>fe),j=Math.max(1,h.height>>fe);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,ee,U,j,h.depth,0,he,J,null):t.texImage2D(te,fe,ee,U,j,0,he,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,A),pe(h)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,te,Ce.__webglTexture,0,St(h)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,te,Ce.__webglTexture,fe),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Qt(A,h,Y){if(e.bindRenderbuffer(e.RENDERBUFFER,A),h.depthBuffer){let re=h.depthTexture,te=re&&re.isDepthTexture?re.type:null,fe=f(h.stencilBuffer,te),he=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(h)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,St(h),fe,h.width,h.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,St(h),fe,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,fe,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,A)}else{let re=h.textures;for(let te=0;te<re.length;te++){let fe=re[te],he=o.convert(fe.format,fe.colorSpace),J=o.convert(fe.type),ee=S(fe.internalFormat,he,J,fe.normalized,fe.colorSpace);pe(h)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,St(h),ee,h.width,h.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,St(h),ee,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,ee,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Vt(A,h,Y){let re=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,A),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=a.get(h.depthTexture);te.__renderTarget=h;let fe=re?h.depthTexture.image[0]:h.depthTexture.image;(!te.__webglTexture||fe.width!==h.width||fe.height!==h.height)&&(fe.width=h.width,fe.height=h.height,h.depthTexture.needsUpdate=!0),re?ae(h.depthTexture,0):ie(h.depthTexture,0);let he=te.__webglTexture,J=St(h),ee=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+Y:e.TEXTURE_2D,ue=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)pe(h)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ee,he,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ue,ee,he,0);else if(h.depthTexture.format===i.DepthStencilFormat)pe(h)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ee,he,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ue,ee,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(A){let h=a.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),re){let te=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),h.__depthDisposeCallback=te}h.__boundDepthTexture=re}if(A.depthTexture&&!h.__autoAllocateDepthBuffer)if(Y)for(let re=0;re<6;re++)Vt(h.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?Vt(h.__webglFramebuffer[0],A,0):Vt(h.__webglFramebuffer,A,0);else if(Y){h.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[re]),h.__webglDepthbuffer[re]===void 0)h.__webglDepthbuffer[re]=e.createRenderbuffer(),Qt(h.__webglDepthbuffer[re],A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=h.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),Qt(h.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,fe)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function an(A,h,Y){let re=a.get(A);h!==void 0&&it(re.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Y!==void 0&&en(A)}function rn(A){let h=A.texture,Y=a.get(A),re=a.get(h);A.addEventListener("dispose",N),w(A);let te=A.textures,fe=A.isWebGLCubeRenderTarget===!0,he=te.length>1;if(he||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=h.version,s.memory.textures++),fe){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(h.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let ee=0;ee<h.mipmaps.length;ee++)Y.__webglFramebuffer[J][ee]=e.createFramebuffer()}else Y.__webglFramebuffer[J]=e.createFramebuffer()}else{if(h.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<h.mipmaps.length;J++)Y.__webglFramebuffer[J]=e.createFramebuffer()}else Y.__webglFramebuffer=e.createFramebuffer();if(he)for(let J=0,ee=te.length;J<ee;J++){let ue=a.get(te[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture(),s.memory.textures++)}if(A.samples>0&&pe(A)===!1){Y.__webglMultisampledFramebuffer=e.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let ee=te[J];Y.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let ue=o.convert(ee.format,ee.colorSpace),Ce=o.convert(ee.type),U=S(ee.internalFormat,ue,Ce,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),j=St(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,U,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=e.createRenderbuffer(),Qt(Y.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){t.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),_e(e.TEXTURE_CUBE_MAP,h);for(let J=0;J<6;J++)if(h.mipmaps.length>0)for(let ee=0;ee<h.mipmaps.length;ee++)it(Y.__webglFramebuffer[J][ee],A,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else it(Y.__webglFramebuffer[J],A,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);D(h)?P(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(he){for(let J=0,ee=te.length;J<ee;J++){let ue=te[J],Ce=a.get(ue),U=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(U,Ce.__webglTexture),_e(U,ue),it(Y.__webglFramebuffer,A,ue,e.COLOR_ATTACHMENT0+J,U,0),D(ue)&&P(U)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),_e(J,h),h.mipmaps.length>0)for(let ee=0;ee<h.mipmaps.length;ee++)it(Y.__webglFramebuffer[ee],A,h,e.COLOR_ATTACHMENT0,J,ee);else it(Y.__webglFramebuffer,A,h,e.COLOR_ATTACHMENT0,J,0);D(h)?P(J):h.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&en(A)}function z(A){let h=A.textures;for(let Y=0,re=h.length;Y<re;Y++){let te=h[Y];if(D(te)&&te.mipmapsAutoUpdate===!0){let fe=y(A),he=a.get(te).__webglTexture;t.bindTexture(fe,he),P(fe),t.unbindTexture()}}}let on=[];function Mt(A){if(A.samples>0){if(pe(A)===!1){let h=A.textures,Y=A.width,re=A.height,te=e.COLOR_BUFFER_BIT,fe=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=a.get(A),J=h.length>1;if(J)for(let ue=0;ue<h.length;ue++)t.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<h.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let Ce=a.get(h[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}e.blitFramebuffer(0,0,Y,re,0,0,Y,re,te,e.NEAREST),d===!0&&(on.length=0,on.push(e.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&on.push(fe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<h.length;ue++){t.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);let Ce=a.get(h[ue]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Ce,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&d){let h=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function St(A){return Math.min(r.maxSamples,A.samples)}function pe(A){let h=a.get(A);return A.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Dt(A){let h=s.render.frame;x.get(A)!==h&&(x.set(A,h),A.update())}function Ge(A,h){let Y=A.colorSpace,re=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==i.LinearSRGBColorSpace&&Y!==i.NoColorSpace&&(i.ColorManagement.getTransfer(Y)===i.SRGBTransfer?(re!==i.RGBAFormat||te!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",Y)),h}function Ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(g.width=A.naturalWidth||A.width,g.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(g.width=A.displayWidth,g.height=A.displayHeight):(g.width=A.width,g.height=A.height),g}this.allocateTextureUnit=ye,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=ne,this.setTexture2D=ie,this.setTexture2DArray=de,this.setTexture3D=le,this.setTextureCube=ae,this.rebindTextures=an,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=it,this.useMultisampledRTT=pe,this.dispose=O}function bu(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var wu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yu=`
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

}`,Ia=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:wu,fragmentShader:yu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ua=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,l="local-floor",d=1,g=null,x=null,C=null,_=null,L=null,E=null,T=typeof XRWebGLBinding<"u",u=new Ia,p={},M=t.getContextAttributes(),D=null,P=null,y=[],S=[],f=new i.Vector2,v=null,w=null,R=new i.PerspectiveCamera;R.viewport=new i.Vector4;let I=new i.PerspectiveCamera;I.viewport=new i.Vector4;let N=[R,I],b=new i.ArrayCamera,V=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=y[W];return ie===void 0&&(ie=new i.WebXRController,y[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=y[W];return ie===void 0&&(ie=new i.WebXRController,y[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=y[W];return ie===void 0&&(ie=new i.WebXRController,y[W]=ie),ie.getHandSpace()};function G(W){let ie=S.indexOf(W.inputSource);if(ie===-1)return;let de=y[ie];de!==void 0&&(de.update(W.inputSource,W.frame,g||s),de.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",q);for(let W=0;W<y.length;W++){let ie=S[W];ie!==null&&(S[W]=null,y[W].disconnect(ie))}V=null,O=null,u.reset();for(let W in p)delete p[W];if(n.setRenderTarget(D),L=null,_=null,C=null,r=null,P=null,ye.stop(),a.isPresenting=!1,n.setPixelRatio(v),n.setSize(f.width,f.height,!1),w!==null){let W=w.camera;W.fov=w.fov,W.zoom=w.zoom,W.updateProjectionMatrix(),w=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||s},this.setReferenceSpace=function(W){g=W},this.getBaseLayer=function(){return _!==null?_:L},this.getBinding=function(){return C===null&&T&&(C=new XRWebGLBinding(r,t)),C},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(D=n.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",H),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(f),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,le=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?i.DepthStencilFormat:i.DepthFormat,le=M.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Re={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:o};C=this.getBinding(),_=C.createProjectionLayer(Re),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),P=new i.WebGLRenderTarget(_.textureWidth,_.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(_.textureWidth,_.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};L=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:L}),n.setPixelRatio(1),n.setSize(L.framebufferWidth,L.framebufferHeight,!1),P=new i.WebGLRenderTarget(L.framebufferWidth,L.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1,storeMultisampledDepthBuffer:L.ignoreDepthValues===!1,storeMultisampledStencilBuffer:L.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(d),g=null,s=await r.requestReferenceSpace(l),ye.setContext(r),ye.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function q(W){for(let ie=0;ie<W.removed.length;ie++){let de=W.removed[ie],le=S.indexOf(de);le>=0&&(S[le]=null,y[le].disconnect(de))}for(let ie=0;ie<W.added.length;ie++){let de=W.added[ie],le=S.indexOf(de);if(le===-1){for(let Re=0;Re<y.length;Re++)if(Re>=S.length){S.push(de),le=Re;break}else if(S[Re]===null){S[Re]=de,le=Re;break}if(le===-1)break}let ae=y[le];ae&&ae.connect(de)}}function k(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ie=W.near,de=W.far;u.texture!==null&&(u.depthNear>0&&(ie=u.depthNear),u.depthFar>0&&(de=u.depthFar)),b.near=I.near=R.near=ie,b.far=I.far=R.far=de,(V!==b.near||O!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),V=b.near,O=b.far),b.layers.mask=W.layers.mask|6,R.layers.mask=b.layers.mask&-5,I.layers.mask=b.layers.mask&-3;let le=W.parent,ae=b.cameras;k(b,le);for(let Re=0;Re<ae.length;Re++)k(ae[Re],le);b.projectionMatrix.copy(R.projectionMatrix),b.projectionMatrixInverse.copy(R.projectionMatrixInverse),w===null&&W.isPerspectiveCamera&&(w={camera:W,fov:W.fov,zoom:W.zoom}),X(W,b,le)};function X(W,ie,de){de===null?W.matrix.copy(ie.matrixWorld):(W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(ie.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=i.RAD2DEG*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(_===null&&L===null))return d},this.setFoveation=function(W){d=W,_!==null&&(_.fixedFoveation=W),L!==null&&L.fixedFoveation!==void 0&&(L.fixedFoveation=W)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(b)},this.getCameraTexture=function(W){return p[W]};let Z=null;function ne(W,ie){if(x=ie.getViewerPose(g||s),E=ie,x!==null){let de=x.views;L!==null&&(n.setRenderTargetFramebuffer(P,L.framebuffer),n.setRenderTarget(P));let le=!1;de.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Ee=0;Ee<de.length;Ee++){let _e=de[Ee],He=null;if(L!==null)He=L.getViewport(_e);else{let ht=C.getViewSubImage(_,_e);He=ht.viewport,Ee===0&&(n.setRenderTargetTextures(P,ht.colorTexture,ht.depthStencilTexture),n.setRenderTarget(P))}let We=N[Ee];We===void 0&&(We=new i.PerspectiveCamera,We.layers.enable(Ee),We.viewport=new i.Vector4,N[Ee]=We),We.matrix.fromArray(_e.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(_e.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(He.x,He.y,He.width,He.height),Ee===0&&(b.matrix.copy(We.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(We)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){C=a.getBinding();let Ee=C.getDepthInformation(de[0]);Ee&&Ee.isValid&&Ee.texture&&u.init(Ee,r.renderState)}if(ae&&ae.includes("camera-access")&&T){n.state.unbindTexture(),C=a.getBinding();for(let Ee=0;Ee<de.length;Ee++){let _e=de[Ee].camera;if(_e){let He=p[_e];He||(He=new i.ExternalTexture,p[_e]=He);let We=C.getCameraImage(_e);He.sourceTexture=We}}}}for(let de=0;de<y.length;de++){let le=S[de],ae=y[de];le!==null&&ae!==void 0&&ae.update(le,ie,g||s)}Z&&Z(W,ie),ie.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ie}),E=null}let ye=new oo;ye.setAnimationLoop(ne),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},Cu=new i.Matrix4,_o=new i.Matrix3;_o.set(-1,0,0,0,1,0,0,0,1);function Lu(e,n){function t(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function a(u,p){p.color.getRGB(u.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function r(u,p,M,D,P){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(u,p):p.isMeshLambertMaterial?(o(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(u,p),C(u,p)):p.isMeshPhongMaterial?(o(u,p),x(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(u,p),_(u,p),p.isMeshPhysicalMaterial&&L(u,p,P)):p.isMeshMatcapMaterial?(o(u,p),E(u,p)):p.isMeshDepthMaterial?o(u,p):p.isMeshDistanceMaterial?(o(u,p),T(u,p)):p.isMeshNormalMaterial?o(u,p):p.isLineBasicMaterial?(s(u,p),p.isLineDashedMaterial&&l(u,p)):p.isPointsMaterial?d(u,p,M,D):p.isSpriteMaterial?g(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,t(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===i.BackSide&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,t(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===i.BackSide&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,t(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,t(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let M=n.get(p),D=M.envMap,P=M.envMapRotation;D&&(u.envMap.value=D,u.envMapRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(P)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(_o),u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,u.aoMapTransform))}function s(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform))}function l(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function d(u,p,M,D){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*M,u.scale.value=D*.5,p.map&&(u.map.value=p.map,t(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function g(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function x(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function C(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function _(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function L(u,p,M){u.ior.value=p.ior,p.diffuseRoughness>0&&(u.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===i.BackSide&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.retroreflectivity>0&&(u.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,u.specularIntensityMapTransform))}function E(u,p){p.matcap&&(u.matcap.value=p.matcap)}function T(u,p){let M=n.get(p).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function Pu(e,n,t,a){let r={},o={};function s(M,D){let P=D.program;a.uniformBlockBinding(M,P,r[M.id])}function l(M,D){let P=r[M.id];P===void 0&&(E(M),P=d(M),r[M.id]=P,M.addEventListener("dispose",u));let y=D.program;a.updateUBOMapping(M,y);let S=n.render.frame;o[M.id]!==S&&(g(M),o[M.id]=S)}function d(M){let D=e.createBuffer(),P=M.__size,y=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,D),e.bufferData(e.UNIFORM_BUFFER,P,y),e.bindBuffer(e.UNIFORM_BUFFER,null),D}function g(M){let D=r[M.id],P=M.uniforms,y=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,D);for(let S=0,f=P.length;S<f;S++){let v=P[S];if(Array.isArray(v))for(let w=0,R=v.length;w<R;w++)x(v[w],S,w,y);else x(v,S,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(M,D,P,y){if(_(M,D,P,y)===!0){let S=M.__offset,f=M.value;if(Array.isArray(f)){let v=0;for(let w=0;w<f.length;w++){let R=f[w],I=T(R,!0);C(R,M.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else C(f,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,M.__data)}}function C(M,D,P){typeof M=="number"||typeof M=="boolean"?D[P]=M:M.isMatrix3?(D[P]=M.elements[0],D[P+1]=M.elements[1],D[P+2]=M.elements[2],D[P+3]=0,D[P+4]=M.elements[3],D[P+5]=M.elements[4],D[P+6]=M.elements[5],D[P+7]=0,D[P+8]=M.elements[6],D[P+9]=M.elements[7],D[P+10]=M.elements[8],D[P+11]=0):ArrayBuffer.isView(M)?D.set(M.subarray(0,D.length-P),P):M.toArray(D,P)}function _(M,D,P,y){let S=M.value,f=D+"_"+P;if(Array.isArray(S)){y[f]===void 0&&(y[f]=[]);let v=y[f],w=!1;for(let R=0;R<S.length;R++)L(S[R],v,R)===!0&&(w=!0);return w}return L(S,y,f)}function L(M,D,P){if(D[P]===void 0)return typeof M=="number"||typeof M=="boolean"?D[P]=M:ArrayBuffer.isView(M)?D[P]=M.slice():D[P]=M.clone(),!0;{let y=D[P];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return D[P]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function E(M){let D=M.uniforms,P=0,y=16;for(let f=0,v=D.length;f<v;f++){let w=Array.isArray(D[f])?D[f]:[D[f]];for(let R=0,I=w.length;R<I;R++){let N=w[R],b=Array.isArray(N.value)?N.value:[N.value],V=Array.isArray(D[f])||Array.isArray(N.value),O=P;for(let H=0,q=b.length;H<q;H++){let k=b[H],X=T(k,V),Z=P%y,ne=Z%X.boundary,ye=Z+ne;P+=ne,ye!==0&&y-ye<X.storage&&(P+=y-ye),H===0&&(O=P),P+=X.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((P-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let S=P%y;return S>0&&(P+=y-S),M.__size=P,M.__cache={},this}function T(M,D){let P={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(P.boundary=4,P.storage=4):M.isVector2?(P.boundary=8,P.storage=8):M.isVector3||M.isColor?(P.boundary=16,P.storage=12):M.isVector4?(P.boundary=16,P.storage=16):M.isMatrix3?(P.boundary=16,P.storage=48):M.isMatrix4?(P.boundary=16,P.storage=64):M.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(P.boundary=16,P.storage=M.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",M),D===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function u(M){let D=M.target;D.removeEventListener("dispose",u),e.deleteBuffer(r[D.id]),delete r[D.id],delete o[D.id]}function p(){for(let M in r)e.deleteBuffer(r[M]);r={},o={}}return{bind:s,update:l,dispose:p}}var Du=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function Iu(){return Tn===null&&(Tn=new i.DataTexture(Du,16,16,i.RGFormat,i.HalfFloatType),Tn.name="DFG_LUT",Tn.minFilter=i.LinearFilter,Tn.magFilter=i.LinearFilter,Tn.wrapS=i.ClampToEdgeWrapping,Tn.wrapT=i.ClampToEdgeWrapping,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var zi=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:C=!1,reversedDepthBuffer:_=!1,outputBufferType:L=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=s;let T=L,u=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),p=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),M=new Uint32Array(4),D=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,f=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,b=null,V=null,O=null;this._outputColorSpace=i.SRGBColorSpace;let G=0,H=0,q=null,k=-1,X=null,Z=new i.Vector4,ne=new i.Vector4,ye=null,W=new i.Color(0),ie=0,de=t.width,le=t.height,ae=1,Re=null,ke=null,Ee=new i.Vector4(0,0,de,le),_e=new i.Vector4(0,0,de,le),He=!1,We=new i.Frustum,ht=new i.FrustumArray,Ne=!1,qe=!1,it=new i.Matrix4,Qt=new i.Vector3,Vt=new i.Vector4,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function rn(){return q===null?ae:1}let z=a;function on(m,B){return t.getContext(m,B)}let Mt,St,pe,Dt,Ge,Ye,A,h,Y,re,te,fe,he,J,ee,ue,Ce,U,j,oe,ce,ve,xe;try{let m={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:C};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){let B="webgl2";if(z=on(B,m),z===null)throw on(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(m){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),(0,i.error)("WebGLRenderer: "+m.message),m}function Ve(){Mt=new Wf(z),Mt.init(),ce=new bu(z,Mt),St=new If(z,Mt,n,ce),pe=new Ru(z,Mt),St.reversedDepthBuffer&&_&&pe.buffers.depth.setReversed(!0),b=z.createFramebuffer(),V=z.createFramebuffer(),O=z.createFramebuffer(),Dt=new Yf(z),Ge=new fu,Ye=new Au(z,Mt,pe,Ge,St,ce,Dt),A=new zf(R),h=new Xs(z),ve=new Pf(z,h),Y=new Xf(z,h,Dt,ve),re=new Kf(z,Y,h,ve,Dt),U=new $f(z,St,Ye),ee=new Uf(Ge),te=new cu(R,A,Mt,St,ve,ee),fe=new Lu(R,Ge),he=new uu,J=new vu(Mt),Ce=new Lf(R,A,pe,re,E,d),ue=new Tu(R,re,St),xe=new Pu(z,Dt,St,pe),j=new Df(z,Mt,Dt),oe=new qf(z,Mt,Dt),Dt.programs=te.programs,R.capabilities=St,R.extensions=Mt,R.properties=Ge,R.renderLists=he,R.shadowMap=ue,R.state=pe,R.info=Dt}T!==i.UnsignedByteType&&(w=new Qf(T,t.width,t.height,l,r,o));let se=new Ua(R,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let m=Mt.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=Mt.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(m){m===void 0||m===ae||(ae=m,this.setSize(de,le,!1))},this.getSize=function(m){return m.set(de,le)},this.setSize=function(m,B,Q=!0){if(se.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}de=m,le=B,t.width=Math.floor(m*ae),t.height=Math.floor(B*ae),Q===!0&&(t.style.width=m+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,m,B)},this.getDrawingBufferSize=function(m){return m.set(de*ae,le*ae).floor()},this.setDrawingBufferSize=function(m,B,Q){de=m,le=B,ae=Q,t.width=Math.floor(m*Q),t.height=Math.floor(B*Q),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,m,B)},this.setEffects=function(m){if(T===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let B=0;B<m.length;B++)if(m[B].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(Z)},this.getViewport=function(m){return m.copy(Ee)},this.setViewport=function(m,B,Q,$){m.isVector4?Ee.set(m.x,m.y,m.z,m.w):Ee.set(m,B,Q,$),pe.viewport(Z.copy(Ee).multiplyScalar(rn()).round())},this.getScissor=function(m){return m.copy(_e)},this.setScissor=function(m,B,Q,$){m.isVector4?_e.set(m.x,m.y,m.z,m.w):_e.set(m,B,Q,$),pe.scissor(ne.copy(_e).multiplyScalar(rn()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(m){pe.setScissorTest(He=m)},this.setOpaqueSort=function(m){Re=m},this.setTransparentSort=function(m){ke=m},this.getClearColor=function(m){return m.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(m=!0,B=!0,Q=!0){let $=0;if(m){let K=!1;if(q!==null){let me=q.texture.format;K=u.has(me)}if(K){let me=q.texture.type,Le=p.has(me),ge=Ce.getClearColor(),Ae=Ce.getClearAlpha(),Fe=ge.r,ze=ge.g,tt=ge.b;Le?(M[0]=Fe,M[1]=ze,M[2]=tt,M[3]=Ae,z.clearBufferuiv(z.COLOR,0,M)):(D[0]=Fe,D[1]=ze,D[2]=tt,D[3]=Ae,z.clearBufferiv(z.COLOR,0,D))}else $|=z.COLOR_BUFFER_BIT}B&&($|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),N=m},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),w!==null&&w.dispose(),Ce.dispose(),he.dispose(),J.dispose(),Ye.dispose(),Ge.dispose(),A.dispose(),re.dispose(),Y.dispose(),ve.dispose(),xe.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",wr),se.removeEventListener("sessionend",yr),Xn.stop()};function Ze(m){m.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),I=!0}function Ue(){(0,i.log)("WebGLRenderer: Context Restored."),I=!1;let m=Dt.autoReset,B=ue.enabled,Q=ue.autoUpdate,$=ue.needsUpdate,K=ue.type;Ve(),Dt.autoReset=m,ue.enabled=B,ue.autoUpdate=Q,ue.needsUpdate=$,ue.type=K}function Me(m){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function Qe(m){let B=m.target;B.removeEventListener("dispose",Qe),Pt(B)}function Pt(m){fn(m),Ge.remove(m)}function fn(m){let B=Ge.get(m).programs;B!==void 0&&(B.forEach(function(Q){te.releaseProgram(Q)}),(m.isShaderMaterial||m.isNodeMaterial)&&te.releaseShaderCache(m))}this.renderBufferDirect=function(m,B,Q,$,K,me){B===null&&(B=en);let Le=K.isMesh&&K.matrixWorld.determinantAffine()<0,ge=Fs(m,B,Q,$,K);pe.setMaterial($,Le);let Ae=Q.index,Fe=1;if($.wireframe===!0){if(Ae=Y.getWireframeAttribute(Q),Ae===void 0)return;Fe=2}let ze=Q.drawRange,tt=Q.attributes.position,De=ze.start*Fe,Je=(ze.start+ze.count)*Fe;me!==null&&(De=Math.max(De,me.start*Fe),Je=Math.min(Je,(me.start+me.count)*Fe)),Ae!==null?(De=Math.max(De,0),Je=Math.min(Je,Ae.count)):tt!=null&&(De=Math.max(De,0),Je=Math.min(Je,tt.count));let At=Je-De;if(At<0||At===1/0)return;ve.setup(K,$,ge,Q,Ae);let gt,mt=j;if(Ae!==null&&(gt=h.get(Ae),mt=oe,mt.setIndex(gt)),K.isMesh)$.wireframe===!0?(pe.setLineWidth($.wireframeLinewidth*rn()),mt.setMode(z.LINES)):mt.setMode(z.TRIANGLES);else if(K.isLine){let kt=$.linewidth;kt===void 0&&(kt=1),pe.setLineWidth(kt*rn()),K.isLineSegments?mt.setMode(z.LINES):K.isLineLoop?mt.setMode(z.LINE_LOOP):mt.setMode(z.LINE_STRIP)}else K.isPoints?mt.setMode(z.POINTS):K.isSprite&&mt.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let kt=K._multiDrawStarts,Pe=K._multiDrawCounts,qt=K._multiDrawCount,ct=Ae?h.get(Ae).bytesPerElement:1,qn=Ge.get($).currentProgram.getUniforms();for(let zt=0;zt<qt;zt++)qn.setValue(z,"_gl_DrawID",zt),mt.render(kt[zt]/ct,Pe[zt])}else if(K.isInstancedMesh)mt.renderInstances(De,At,K.count);else if(Q.isInstancedBufferGeometry){let kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Pe=Math.min(Q.instanceCount,kt);mt.renderInstances(De,At,Pe)}else mt.render(De,At)};function br(m,B,Q,$){N!==null&&m.isNodeMaterial&&N.setObject($,m),Ne===!0&&ee.setState(m,Q,!1),m.transparent===!0&&m.side===i.DoubleSide&&m.forceSinglePass===!1?(m.side=i.BackSide,m.needsUpdate=!0,pi(m,B,$),m.side=i.FrontSide,m.needsUpdate=!0,pi(m,B,$),m.side=i.DoubleSide):pi(m,B,$)}this.compile=function(m,B,Q=null){Q===null&&(Q=m),N!==null&&N.renderStart(m,B,Q),S=J.get(Q),S.init(B),v.push(S),Q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),m!==Q&&m.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),qe=this.localClippingEnabled,Ne=ee.init(this.clippingPlanes,qe),Ne===!0&&ee.setGlobalState(this.clippingPlanes,B),N!==null&&ue.render(S.state.shadowsArray,Q,B);let $=new Set;return m.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let me=K.material;if(me)if(Array.isArray(me))for(let Le=0;Le<me.length;Le++){let ge=me[Le];br(ge,Q,B,K),$.add(ge)}else br(me,Q,B,K),$.add(me)}),S=v.pop(),N!==null&&N.renderEnd(),$},this.compileAsync=function(m,B,Q=null){let $=this.compile(m,B,Q);return new Promise(K=>{function me(){if($.forEach(function(Le){let Ae=Ge.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&$.delete(Le)}),$.size===0){K(m);return}setTimeout(me,10)}Mt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ma=null;function Us(m){Ma&&Ma(m)}function wr(){Xn.stop()}function yr(){Xn.start()}let Xn=new oo;Xn.setAnimationLoop(Us),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(m){Ma=m,se.setAnimationLoop(m),m===null?Xn.stop():Xn.start()},se.addEventListener("sessionstart",wr),se.addEventListener("sessionend",yr),this.render=function(m,B){if(B!==void 0&&B.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(m,B);let Q=se.enabled===!0&&se.isPresenting===!0,$=w!==null&&(q===null||Q)&&w.begin(R,q);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),m.isScene===!0&&m.onBeforeRender(R,m,B,q),S=J.get(m,v.length),S.init(B),S.state.textureUnits=Ye.getTextureUnits(),v.push(S),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):We.setFromProjectionMatrix(it,i.WebGLCoordinateSystem,B.reversedDepth),qe=this.localClippingEnabled,Ne=ee.init(this.clippingPlanes,qe),y=he.get(m,f.length),y.init(),f.push(y),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Sa(Le,B,-1/0,R.sortObjects)}Sa(m,B,0,R.sortObjects),y.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&y.sort(Re,ke),an=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,an&&Ce.addToRenderList(y,m),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&ee.beginShadows();let K=S.state.shadowsArray;if(ue.render(K,m,B),Ne===!0&&ee.endShadows(),($&&w.hasRenderPass())===!1){let Le=y.opaque,ge=y.transmissive;if(S.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(ge.length>0)for(let Fe=0,ze=Ae.length;Fe<ze;Fe++){let tt=Ae[Fe];Lr(Le,ge,m,tt)}an&&Ce.render(m);for(let Fe=0,ze=Ae.length;Fe<ze;Fe++){let tt=Ae[Fe];Cr(y,m,tt,tt.viewport)}}else ge.length>0&&Lr(Le,ge,m,B),an&&Ce.render(m),Cr(y,m,B)}q!==null&&H===0&&(Ye.updateMultisampleRenderTarget(q),Ye.updateRenderTargetMipmap(q)),$&&w.end(R),m.isScene===!0&&m.onAfterRender(R,m,B),ve.resetDefaultState(),k=-1,X=null,v.pop(),v.length>0?(S=v[v.length-1],Ye.setTextureUnits(S.state.textureUnits),Ne===!0&&ee.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?y=f[f.length-1]:y=null,N!==null&&N.renderEnd()};function Sa(m,B,Q,$){if(m.visible===!1)return;if(m.layers.test(B.layers)){if(m.isGroup)Q=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(B);else if(m.isLight)S.pushLight(m),m.castShadow&&S.pushShadow(m);else if(m.isSprite){let Le=B.isArrayCamera?ht:We;if(!m.frustumCulled||m.intersectsFrustum(Le)){$&&Vt.setFromMatrixPosition(m.matrixWorld).applyMatrix4(it);let ge=re.update(m),Ae=m.material;Ae.visible&&y.push(m,ge,Ae,Q,Vt.z,null,B)}}else if(m.isMesh||m.isLine||m.isPoints){let Le=B.isArrayCamera?ht:We;if(!m.frustumCulled||m.intersectsFrustum(Le)){let ge=re.update(m),Ae=m.material;if($&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Vt.copy(m.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Vt.copy(ge.boundingSphere.center)),Vt.applyMatrix4(m.matrixWorld).applyMatrix4(it)),Array.isArray(Ae)){let Fe=ge.groups;for(let ze=0,tt=Fe.length;ze<tt;ze++){let De=Fe[ze],Je=Ae[De.materialIndex];Je&&Je.visible&&y.push(m,ge,Je,Q,Vt.z,De,B)}}else Ae.visible&&y.push(m,ge,Ae,Q,Vt.z,null,B)}}}let me=m.children;for(let Le=0,ge=me.length;Le<ge;Le++)Sa(me[Le],B,Q,$)}function Cr(m,B,Q,$){let{opaque:K,transmissive:me,transparent:Le}=m;S.setupLightsView(Q),Ne===!0&&ee.setGlobalState(R.clippingPlanes,Q),$&&pe.viewport(Z.copy($)),K.length>0&&Oi(K,B,Q),me.length>0&&Oi(me,B,Q),Le.length>0&&Oi(Le,B,Q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Lr(m,B,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let De=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:De?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,St.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let me=S.state.transmissionRenderTarget[$.id],Le=$.viewport||Z;me.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(W),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),an&&Ce.render(Q);let ze=R.toneMapping;R.toneMapping=i.NoToneMapping;let tt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Ne===!0&&ee.setGlobalState(R.clippingPlanes,$),Oi(m,Q,$),Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Je=0,At=B.length;Je<At;Je++){let gt=B[Je],{object:mt,geometry:kt,material:Pe,group:qt}=gt;if(Pe.side===i.DoubleSide&&mt.layers.test($.layers)){let ct=Pe.side;Pe.side=i.BackSide,Pe.needsUpdate=!0,Pr(mt,Q,$,kt,Pe,qt),Pe.side=ct,Pe.needsUpdate=!0,De=!0}}De===!0&&(Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me))}R.setRenderTarget(ge,Ae,Fe),R.setClearColor(W,ie),tt!==void 0&&($.viewport=tt),R.toneMapping=ze}function Oi(m,B,Q){let $=B.isScene===!0?B.overrideMaterial:null;for(let K=0,me=m.length;K<me;K++){let Le=m[K],{object:ge,geometry:Ae,group:Fe}=Le,ze=Le.material;ze.allowOverride===!0&&$!==null&&(ze=$),ge.layers.test(Q.layers)&&Pr(ge,B,Q,Ae,ze,Fe)}}function Pr(m,B,Q,$,K,me){N!==null&&K.isNodeMaterial&&N.setObject(m,K),m.onBeforeRender(R,B,Q,$,K,me),m.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),K.onBeforeRender(R,B,Q,$,m,me),K.transparent===!0&&K.side===i.DoubleSide&&K.forceSinglePass===!1?(K.side=i.BackSide,K.needsUpdate=!0,R.renderBufferDirect(Q,B,$,K,m,me),K.side=i.FrontSide,K.needsUpdate=!0,R.renderBufferDirect(Q,B,$,K,m,me),K.side=i.DoubleSide):R.renderBufferDirect(Q,B,$,K,m,me),m.onAfterRender(R,B,Q,$,K,me)}function Dr(m){let B=0;for(let Q of m)Q.texture!==null&&B++;return B}function pi(m,B,Q){B.isScene!==!0&&(B=en);let $=Ge.get(m),K=S.state.lights,me=S.state.shadowsArray,Le=K.state.version,ge=te.getParameters(m,K.state,me,B,Q,S.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ge),Fe=$.programs;$.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let ze=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;$.envMap=A.get(m.envMap||$.environment,ze),$.envMapRotation=$.environment!==null&&m.envMap===null?B.environmentRotation:m.envMapRotation,Fe===void 0&&(m.addEventListener("dispose",Qe),Fe=new Map,$.programs=Fe,$.programVariants=new Map);let tt=Fe.get(Ae);if(tt!==void 0){if($.currentProgram===tt&&$.lightsStateVersion===Le)return Ur(m,ge),tt}else ge.uniforms=te.getUniforms(m),N!==null&&m.isNodeMaterial&&N.build(m,Q,ge),m.onBeforeCompile(ge,R),tt=te.acquireProgram(ge,Ae),Fe.set(Ae,tt),$.uniforms=ge.uniforms;let De=$.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(De.clippingPlanes=ee.uniform),Ur(m,ge),$.needsLights=Hs(m),$.lightsStateVersion=Le,$.needsLights&&(De.ambientLightColor.value=K.state.ambient,De.sunLights.value=K.state.sun,De.sunLightShadows.value=K.state.sunShadow,De.directionalLights.value=K.state.directional,De.directionalLightShadows.value=K.state.directionalShadow,De.spotLights.value=K.state.spot,De.spotLightShadows.value=K.state.spotShadow,De.rectAreaLights.value=K.state.rectArea,De.ltc_1.value=K.state.rectAreaLTC1,De.ltc_2.value=K.state.rectAreaLTC2,De.pointLights.value=K.state.point,De.pointLightShadows.value=K.state.pointShadow,De.hemisphereLights.value=K.state.hemi,De.sunShadowMatrix.value=K.state.sunShadowMatrix,De.sunShadowCascade.value=K.state.sunShadowCascade,De.directionalShadowMatrix.value=K.state.directionalShadowMatrix,De.spotLightMatrix.value=K.state.spotLightMatrix,De.spotLightMap.value=K.state.spotLightMap,De.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Dr(S.state.lightProbeGridArray),$.currentProgram=tt,$.uniformsList=null,tt}function Ns(m,B,Q,$,K){let me=Ge.get(m),Le=me.currentProgram.id+","+$+","+K,ge=me.programVariants.get(Le);return ge===void 0?(ge=pi(m,B,Q),me.programVariants.set(Le,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=$,me.toneMapping=K),ge}function Ir(m){if(m.uniformsList===null){let B=m.currentProgram.getUniforms();m.uniformsList=Jn.seqWithValue(B.seq,m.uniforms)}return m.uniformsList}function Ur(m,B){let Q=Ge.get(m);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Fs(m,B,Q,$,K){B.isScene!==!0&&(B=en),Ye.resetTextureUnits();let me=B.fog,Le=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,ge=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:i.ColorManagement.workingColorSpace,Ae=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Fe=A.get($.envMap||Le,Ae),ze=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,tt=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),De=!!Q.morphAttributes.position,Je=!!Q.morphAttributes.normal,At=!!Q.morphAttributes.color,gt=i.NoToneMapping;$.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(gt=R.toneMapping);let mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,kt=mt!==void 0?mt.length:0,Pe=Ge.get($),qt=S.state.lights;if(Ne===!0&&(qe===!0||m!==X)){let xt=m===X&&$.id===k;ee.setState($,m,xt)}let ct=!1,qn=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==qt.state.version||K.isBatchedMesh&&Pe.batching===!1||!K.isBatchedMesh&&Pe.batching===!0||K.isBatchedMesh&&Pe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Pe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Pe.instancing===!1||!K.isInstancedMesh&&Pe.instancing===!0||K.isSkinnedMesh&&Pe.skinning===!1||!K.isSkinnedMesh&&Pe.skinning===!0||K.isInstancedMesh&&Pe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Pe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Pe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Pe.instancingMorph===!1&&K.morphTexture!==null||Pe.envMap!==Fe||$.fog===!0&&Pe.fog!==me||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==ze||Pe.vertexTangents!==tt||Pe.morphTargets!==De||Pe.morphNormals!==Je||Pe.morphColors!==At||Pe.morphTargetsCount!==kt||Pe.numLightProbeGrids!==Dr(S.state.lightProbeGridArray)?ct=!0:(Pe.outputColorSpace!==ge||Pe.toneMapping!==gt)&&(qn=!0):(ct=!0,Pe.__version=$.version);let zt=Pe.currentProgram;(ct===!0||qn===!0)&&(zt=qn===!0?Ns($,B,K,ge,gt):pi($,B,K),N&&$.isNodeMaterial&&N.onUpdateProgram($,zt,Pe));let Hi=!1,Gn=!1,Yn=!1,ot=zt.getUniforms(),Bt=Pe.uniforms;if(pe.useProgram(zt.program)&&(Hi=!0,Gn=!0,Yn=!0),$.id!==k&&(k=$.id,Gn=!0),Hi||X!==m){pe.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",m.projectionMatrix),ot.setValue(z,"viewMatrix",m.matrixWorldInverse);let It=ot.map.cameraPosition;It!==void 0&&It.setValue(z,Qt.setFromMatrixPosition(m.matrixWorld)),St.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ot.setValue(z,"isOrthographic",m.isOrthographicCamera===!0),X!==m&&(X=m,Gn=!0,Yn=!0)}if(Pe.needsLights&&(qt.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",qt.state.sunShadowMap,Ye),qt.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",qt.state.directionalShadowMap,Ye),qt.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",qt.state.spotShadowMap,Ye),qt.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",qt.state.pointShadowMap,Ye)),K.isSkinnedMesh){ot.setOptional(z,K,"bindMatrix"),ot.setOptional(z,K,"bindMatrixInverse");let xt=K.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ot.setValue(z,"boneTexture",xt.boneTexture,Ye))}K.isBatchedMesh&&(ot.setOptional(z,K,"batchingTexture"),ot.setValue(z,"batchingTexture",K._matricesTexture,Ye),ot.setOptional(z,K,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",K._indirectTexture,Ye),ot.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",K._colorsTexture,Ye));let dn=Q.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&U.update(K,Q,zt),(Gn||Pe.receiveShadow!==K.receiveShadow)&&(Pe.receiveShadow=K.receiveShadow,ot.setValue(z,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(Bt.envMapIntensity.value=B.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Iu()),Gn){if(ot.setValue(z,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&Os(Bt,Yn),me&&$.fog===!0&&fe.refreshFogUniforms(Bt,me),fe.refreshMaterialUniforms(Bt,$,ae,le,S.state.transmissionRenderTarget[m.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let xt=P,It=0;for(let Sn of S.state.lightProbeGridArray)Sn.texture!==null&&(xt.textures[It]=Sn.texture,xt.min[It]=Sn.boundingBox.min,xt.max[It]=Sn.boundingBox.max,xt.resolution[It]=Sn.resolution,xt.intensity[It]=Sn.intensity,It++);for(let Sn in xt)xt[Sn].length=It;Bt.probesSH.value=xt.textures,Bt.probesMin.value=xt.min,Bt.probesMax.value=xt.max,Bt.probesResolution.value=xt.resolution,Bt.probesIntensity.value=xt.intensity}Jn.upload(z,Ir(Pe),Bt,Ye)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Jn.upload(z,Ir(Pe),Bt,Ye),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ot.setValue(z,"center",K.center),ot.setValue(z,"modelViewMatrix",K.modelViewMatrix),ot.setValue(z,"normalMatrix",K.normalMatrix),ot.setValue(z,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let xt=$.uniformsGroups;for(let It=0,Sn=xt.length;It<Sn;It++){let Fr=xt[It];xe.update(Fr,zt),xe.bind(Fr,zt)}}return zt}function Os(m,B){m.ambientLightColor.needsUpdate=B,m.sunLights.needsUpdate=B,m.sunLightShadows.needsUpdate=B,m.directionalLights.needsUpdate=B,m.directionalLightShadows.needsUpdate=B,m.pointLights.needsUpdate=B,m.pointLightShadows.needsUpdate=B,m.spotLights.needsUpdate=B,m.spotLightShadows.needsUpdate=B,m.rectAreaLights.needsUpdate=B,m.hemisphereLights.needsUpdate=B}function Hs(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(m,B,Q){let $=Ge.get(m);$.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ge.get(m.texture).__webglTexture=B,Ge.get(m.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,B){let Q=Ge.get(m);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(m,B=0,Q=0){q=m,G=B,H=Q;let $=null,K=!1,me=!1;if(m){let ge=Ge.get(m);if(ge.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,ge.__webglFramebuffer),Z.copy(m.viewport),ne.copy(m.scissor),ye=m.scissorTest,pe.viewport(Z),pe.scissor(ne),pe.setScissorTest(ye),k=-1;return}else if(ge.__webglFramebuffer===void 0)Ye.setupRenderTarget(m);else if(ge.__hasExternalTextures)Ye.rebindTextures(m,Ge.get(m.texture).__webglTexture,Ge.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let ze=m.depthTexture;if(ge.__boundDepthTexture!==ze){if(ze!==null&&Ge.has(ze)&&(m.width!==ze.image.width||m.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(m)}}let Ae=m.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(me=!0);let Fe=Ge.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(Fe[B])?$=Fe[B][Q]:$=Fe[B],K=!0):m.samples>0&&Ye.useMultisampledRTT(m)===!1?$=Ge.get(m).__webglMultisampledFramebuffer:Array.isArray(Fe)?$=Fe[Q]:$=Fe,Z.copy(m.viewport),ne.copy(m.scissor),ye=m.scissorTest}else Z.copy(Ee).multiplyScalar(ae).round(),ne.copy(_e).multiplyScalar(ae).round(),ye=He;if(Q!==0&&($=b),pe.bindFramebuffer(z.FRAMEBUFFER,$)&&pe.drawBuffers(m,$),pe.viewport(Z),pe.scissor(ne),pe.setScissorTest(ye),K){let ge=Ge.get(m.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,Q)}else if(me){let ge=B;for(let Ae=0;Ae<m.textures.length;Ae++){let Fe=Ge.get(m.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,Q,ge)}}else if(m!==null&&Q!==0){let ge=Ge.get(m.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,Q)}k=-1};function Nr(m){let B=Ge.get(m);return(B.__readFormat!==m.format||B.__readType!==m.type)&&(B.__readFormat=m.format,B.__readType=m.type,B.__formatReadable=St.textureFormatReadable(m.format),B.__typeReadable=St.textureTypeReadable(m.type)),B}this.readRenderTargetPixels=function(m,B,Q,$,K,me,Le,ge=0){if(!(m&&m.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Fe=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ae);try{let ze=m.textures[ge],tt=ze.format,De=ze.type;m.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ge);let Je=Nr(ze);if(Je.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=m.width-$&&Q>=0&&Q<=m.height-K&&z.readPixels(B,Q,$,K,ce.convert(tt),ce.convert(De),me)}finally{pe.bindFramebuffer(z.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(m,B,Q,$,K,me,Le,ge=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=m.width-$&&Q>=0&&Q<=m.height-K){let Fe=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ae);let ze=m.textures[ge],tt=ze.format,De=ze.type;m.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ge);let Je=Nr(ze);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),z.readPixels(B,Q,$,K,ce.convert(tt),ce.convert(De),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(z.READ_FRAMEBUFFER,Fe);let gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await(0,i.probeAsync)(z,gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(At),z.deleteSync(gt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,B=null,Q=0){let $=Math.pow(2,-Q),K=Math.floor(m.image.width*$),me=Math.floor(m.image.height*$),Le=B!==null?B.x:0,ge=B!==null?B.y:0;Ye.setTexture2D(m,0),pe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Le,ge,K,me),pe.unbindTexture()},this.copyTextureToTexture=function(m,B,Q=null,$=null,K=0,me=0){let Le,ge,Ae,Fe,ze,tt,De,Je,At,gt=m.isCompressedTexture?m.mipmaps[me]:m.image;if(Q!==null)Le=Q.max.x-Q.min.x,ge=Q.max.y-Q.min.y,Ae=Q.isBox3?Q.max.z-Q.min.z:1,Fe=Q.min.x,ze=Q.min.y,tt=Q.isBox3?Q.min.z:0;else{let ot=Math.pow(2,-K);Le=Math.floor(m.width*ot),ge=Math.floor(m.height*ot),m.isDataArrayTexture?Ae=gt.depth:m.isData3DTexture?Ae=Math.floor(gt.depth*ot):Ae=1,Fe=0,ze=0,tt=0}$!==null?(De=$.x,Je=$.y,At=$.z):(De=0,Je=0,At=0);let mt=ce.convert(B.format),kt=ce.convert(B.type),Pe;B.isData3DTexture?(Ye.setTexture3D(B,0),Pe=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Pe=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Pe=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let qt=pe.getParameter(z.UNPACK_ROW_LENGTH),ct=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),qn=pe.getParameter(z.UNPACK_SKIP_PIXELS),zt=pe.getParameter(z.UNPACK_SKIP_ROWS),Hi=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,gt.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),pe.pixelStorei(z.UNPACK_SKIP_ROWS,ze),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,tt);let Gn=m.isDataArrayTexture||m.isData3DTexture,Yn=B.isDataArrayTexture||B.isData3DTexture;if(m.isDepthTexture){let ot=Ge.get(m),Bt=Ge.get(B),dn=Ge.get(ot.__renderTarget),xt=Ge.get(Bt.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,dn.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let It=0;It<Ae;It++)Gn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(m).__webglTexture,K,tt+It),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,me,At+It)),z.blitFramebuffer(Fe,ze,Fe+Le,ze+ge,De,Je,De+Le,Je+ge,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||m.isRenderTargetTexture||Ge.has(m)){let ot=Ge.get(m),Bt=Ge.get(B);pe.bindFramebuffer(z.READ_FRAMEBUFFER,V),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let dn=0;dn<Ae;dn++)Gn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,K,tt+dn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,K),Yn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.__webglTexture,me,At+dn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bt.__webglTexture,me),K!==0?z.blitFramebuffer(Fe,ze,Fe+Le,ze+ge,De,Je,De+Le,Je+ge,z.COLOR_BUFFER_BIT,z.NEAREST):Yn?z.copyTexSubImage3D(Pe,me,De,Je,At+dn,Fe,ze,Le,ge):z.copyTexSubImage2D(Pe,me,De,Je,Fe,ze,Le,ge);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Yn?m.isDataTexture||m.isData3DTexture?z.texSubImage3D(Pe,me,De,Je,At,Le,ge,Ae,mt,kt,gt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,me,De,Je,At,gt.width,gt.height,Ae,mt,gt.data):z.texSubImage3D(Pe,me,De,Je,At,Le,ge,Ae,mt,kt,gt):m.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,me,De,Je,Le,ge,mt,kt,gt.data):m.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,me,De,Je,gt.width,gt.height,mt,gt.data):z.texSubImage2D(z.TEXTURE_2D,me,De,Je,Le,ge,mt,kt,gt);pe.pixelStorei(z.UNPACK_ROW_LENGTH,qt),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,qn),pe.pixelStorei(z.UNPACK_SKIP_ROWS,zt),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Hi),me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),pe.unbindTexture()},this.initRenderTarget=function(m){Ge.get(m).__webglFramebuffer===void 0&&Ye.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Ye.setTextureCube(m,0):m.isData3DTexture?Ye.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Ye.setTexture2DArray(m,0):Ye.setTexture2D(m,0),pe.unbindTexture()},this.resetState=function(){G=0,H=0,q=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function Yt(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},l=e[0].morphTargetsRelative,d=new i.BufferGeometry;d.morphTargetsRelative=l;let g=0;for(let x=0;x<e.length;++x){let C=e[x],_=0,L=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let E in C.attributes){if(!a.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;o[E]===void 0&&(o[E]=[]),o[E].push(C.attributes[E]),_++}if(_!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of attributes."),null;if(l!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let E in C.morphAttributes){if(!r.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[E].length!==e[0].morphAttributes[E].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have the same number of morph targets for the "'+E+'" morph attribute.'),null;s[E]===void 0&&(s[E]=[]),s[E].push(C.morphAttributes[E]),L++}if(L!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of morph attributes."),null;if(n){let E;if(t)E=C.index.count;else if(C.attributes.position!==void 0)E=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". The geometry must have either an index or a position attribute"),null;d.addGroup(g,E,x),g+=E}}if(t){let x=0,C=[];for(let _=0;_<e.length;++_){let L=e[_].index;for(let E=0;E<L.count;++E)C.push(L.getX(E)+x);x+=e[_].attributes.position.count}d.setIndex(C)}for(let x in o){let C=vo(o[x]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" attribute."),null;d.setAttribute(x,C)}for(let x in s){let C=s[x][0].length;if(C!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[x]=[];for(let _=0;_<C;++_){let L=[];for(let T=0;T<s[x].length;++T)L.push(s[x][T][_]);let E=vo(L);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" morphAttribute."),null;d.morphAttributes[x].push(E)}}}return d}function vo(e){let n,t,a,r=-1,o=0;for(let g=0;g<e.length;++g){let x=e[g];if(n===void 0&&(n=x.array.constructor),n!==x.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=x.itemSize),t!==x.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=x.normalized),a!==x.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let C=x.isInterleavedBufferAttribute?i.FloatType:x.gpuType;if(r===-1&&(r=C),r!==C)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=x.count*t}let s=new n(o),l=new i.BufferAttribute(s,t,a),d=0;for(let g=0;g<e.length;++g){let x=e[g];if(x.isInterleavedBufferAttribute){let C=d/t;for(let _=0,L=x.count;_<L;_++)for(let E=0;E<t;E++){let T=x.getComponent(_,E);l.setComponent(_+C,E,T)}}else s.set(x.array,d);d+=x.count*t}return r!==void 0&&(l.gpuType=r),l}var Uu=new Float64Array(1),Lp=new Int32Array(Uu.buffer);function Eo(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let y=0;y<o;y++)s[3*y+0]=r.getX(y),s[3*y+1]=r.getY(y),s[3*y+2]=r.getZ(y)}let l=Math.cos(n),d=(1+1e-10)/t,g=o/3,x=new Float64Array(g*3);for(let y=0;y<g;y++){let S=9*y,f=s[S+0],v=s[S+1],w=s[S+2],R=s[S+3],I=s[S+4],N=s[S+5],b=s[S+6],V=s[S+7],O=s[S+8],G=b-R,H=V-I,q=O-N,k=f-R,X=v-I,Z=w-N,ne=H*Z-q*X,ye=q*k-G*Z,W=G*X-H*k,ie=1/(Math.sqrt(ne*ne+ye*ye+W*W)||1);x[3*y+0]=ne*ie,x[3*y+1]=ye*ie,x[3*y+2]=W*ie}let C=new Int32Array(o),_=new Float64Array(o*3),L=1;for(;L<o*2;)L<<=1;let E=L-1,T=new Int32Array(L),u=0;for(let y=0;y<o;y++){let S=3*y,f=Math.trunc(s[S+0]*d),v=Math.trunc(s[S+1]*d),w=Math.trunc(s[S+2]*d),R=(Math.imul(f,73856093)^Math.imul(v,19349663)^Math.imul(w,83492791))&E;for(;;){let I=T[R];if(I===0){let b=3*u;_[b+0]=f,_[b+1]=v,_[b+2]=w,T[R]=u+1,C[y]=u++;break}let N=3*(I-1);if(_[N+0]===f&&_[N+1]===v&&_[N+2]===w){C[y]=I-1;break}R=R+1&E}}let p=new Int32Array(u+1);for(let y=0;y<o;y++)p[C[y]+1]++;for(let y=0;y<u;y++)p[y+1]+=p[y];let M=new Int32Array(o),D=p.slice(0,u);for(let y=0;y<g;y++){let S=3*y;M[D[C[S+0]]++]=y,M[D[C[S+1]]++]=y,M[D[C[S+2]]++]=y}let P=new Float32Array(o*3);for(let y=0;y<g;y++){let S=3*y,f=x[S+0],v=x[S+1],w=x[S+2];for(let R=0;R<3;R++){let I=S+R,N=C[I],b=0,V=0,O=0;for(let H=p[N],q=p[N+1];H<q;H++){let k=3*M[H],X=x[k+0],Z=x[k+1],ne=x[k+2];f*X+v*Z+w*ne>l&&(b+=X,V+=Z,O+=ne)}let G=1/(Math.sqrt(b*b+V*V+O*O)||1);P[3*I+0]=b*G,P[3*I+1]=V*G,P[3*I+2]=O*G}}return a.setAttribute("normal",new i.BufferAttribute(P,3,!1)),a}var Ft=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,xo=!1;var jt={firstFrame(){Ft?.game.firstFrameReady()},ready(){Ft?.game.gameReady()},audioOn:()=>Ft?Ft.system.isAudioEnabled():!0,onAudio(e){Ft?.system.onAudioEnabledChange(e)},onPause(e){Ft?.system.onPause(e)},onResume(e){Ft?.system.onResume(e)},score(e){try{Ft?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Ft?.ads||!1,async breakAd(){Ft&&await Ft.ads?.requestInterstitialAd()},async rewardAd(e){return Ft?await Ft.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Ft){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Ft.game.loadData();return xo=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Ft.health?.logWarning(),{}}},save(e){if(Ft)xo&&Ft.game.saveData(JSON.stringify(e)).catch(()=>Ft.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var at,In,Mo,Na,So,To,ii,qi,Fa,sn=[],Ro=[],pn=[],Oa=[],Ao=0,Dn=null,Yi=!0,za=!1,Ha=0,bo=0,wo=0,Ba=0,Ga=()=>{at&&(In.gain.setTargetAtTime(Yi?.85:0,at.currentTime,.02),za||!Yi?at.suspend():at.resume())},dt=()=>at&&Yi&&!za,et=Math.random,ka=32e3;function vi(e,n){let t=Math.floor(ka*e),a=new Float32Array(t);n(a,t,ka);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var ai=e=>{let n=at.createBuffer(1,e.length,ka);return n.copyToChannel(e,0),n},Va=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),l=Math.min(e.length-s,Math.floor(r*5*n)),d=a*2*Math.PI/n;for(let g=0;g<l;g++)e[s+g]+=Math.sin(g*d)*Math.exp(-g/(r*n))*o},yo=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),l=Math.min(e.length-s,Math.floor(a*5*n)),d=0;for(let g=0;g<l;g++)d+=(et()*2-1-d)*o,e[s+g]+=d*Math.exp(-g/(a*n))*r},Co=(e,n=0)=>vi(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let l=0;l<r*(.22+n*.2);l++){let d=l/r;o+=2*Math.PI*(46+90*Math.exp(-d*28))*s/r,t[l]+=Math.sin(o)*Math.exp(-d*(15-n*7))*(1.1+n*.4)}yo(t,r,0,.05,1.5,.35);for(let l=0;l<26+n*26;l++){let d=(.34+n*.4)*et()**1.5;yo(t,r,d,.004+et()*(.016+n*.014),(.9-d*(1.8-n))*(.4+et()),.2+et()*.6),l%3===0&&Va(t,r,d,(240+et()*900+e*60)*s,.02+et()*.05,.2)}for(let l of[173,291,437,688])Va(t,r,.01,l*s*(.9+et()*.25),.07+n*.08,.16);for(let l=0;l<9+n*14;l++)Va(t,r,.05+et()*(.4+n*.4),2600+et()*4200,.012+et()*.02,.09)}),Nu=e=>vi(.6,(n,t,a)=>{let r=0,o=0;for(let s=0;s<t;s++){let l=s/a,d=.04+.35*Math.exp(-l*16);r+=(et()*2-1-r)*d,o+=2*Math.PI*(70+330*Math.exp(-l*26))/a,n[s]=r*Math.exp(-l*9)*2.4+Math.sin(o)*Math.exp(-l*17)}for(let s=0;s<9+e*3;s++){let l=Math.floor((.05+et()*.38)*a),d=240+et()*420,g=Math.floor((.03+et()*.05)*a),x=0;for(let C=0;C<g&&l+C<t;C++){let _=C/g;x+=2*Math.PI*d*(1+_*1.4)/a,n[l+C]+=Math.sin(x)*Math.sin(_*Math.PI)*.42*(1-s*.04)}}}),Fu=()=>vi(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let l=s/t,d=et()*2-1;a+=(d-a)*(.03+.4*Math.exp(-l*9)),r+=(d-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-l*10))/t,e[s]=a*Math.exp(-l*4.2)*1.5+r*Math.exp(-l*2)*5+Math.sin(o)*Math.exp(-l*5)}}),Ou=()=>vi(2,(e,n,t)=>{let a=(o,s,l,d)=>{let g=Math.floor(o*n),x=Math.floor(l*5*t),C=s*2*Math.PI/t;for(let _=0;_<x;_++)e[(g+_)%n]+=Math.sin(_*C)*Math.exp(-_/(l*t))*d},r=(o,s,l,d)=>{let g=Math.floor(o*n),x=Math.floor(s*5*t),C=0;for(let _=0;_<x;_++)C+=(et()*2-1-C)*d,e[(g+_)%n]+=C*Math.min(1,_/60)*Math.exp(-_/(s*t))*l};for(let[o,s]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let l=0;l<n;l++){let d=l/n*2*Math.PI;e[l]+=Math.sin(d*o*2)*s*(.7+.3*Math.sin(d*6+o))}for(let o=0;o<150;o++)r((o+et())/150,.02+et()*.03,.9+et()*.8,.05+et()*.05);for(let o=0;o<12;o++){let s=(o+et()*.12)/12,l=o%3?.55:1;a(s,58,.07,1.1*l);for(let d of[186,262,411,596])a(s,d*(.96+et()*.08),.035+et()*.03,.42*l);r(s,.012,1.6*l,.3)}for(let o=0;o<46;o++)a(et(),300+et()*620,.012+et()*.03,.09)}),Hu=e=>[112,171,268,391].forEach((n,t)=>ut(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function Ct(e,n,t=1,a,r=0){if(Ha>14)return;let o=at.createBufferSource(),s=at.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let l=at.createBiquadFilter();l.type="lowpass",l.frequency.value=a,o.connect(l).connect(s)}else o.connect(s);s.connect(In),Ha++,o.onended=()=>Ha--,o.start(r)}function ut(e,n,t,a,r="triangle",o){let s=at.createOscillator(),l=at.createGain(),d=at.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,d),o&&s.frequency.exponentialRampToValueAtTime(o,d+t),l.gain.setValueAtTime(0,d),l.gain.linearRampToValueAtTime(a,d+.006),l.gain.exponentialRampToValueAtTime(1e-4,d+t),s.connect(l).connect(In),s.start(d),s.stop(d+t+.02)}var Lo=[0,2,4,7,9],Ie={prepare(){Dn??(Dn={noise:vi(2,e=>{for(let n=0;n<e.length;n++)e[n]=et()*2-1}),crunch:[0,1,2,3,4].map(e=>Co(e)),heavy:[0,1].map(e=>Co(e,1)),bangs:[Fu()],steel:Ou(),splats:[0,1,2].map(Nu)})},setEnabled(e){Yi=e,Ga()},setPaused(e){za=e,Ga()},unlock(){if(at){at.state!=="running"&&dt()&&at.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;at=new e,In=at.createGain(),In.gain.value=0;let n=at.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,In.connect(n).connect(at.destination),Ie.prepare(),Mo=ai(Dn.noise),sn=Dn.crunch.map(ai),Ro=Dn.heavy.map(ai),pn=Dn.bangs.map(ai),Na=ai(Dn.steel),Oa=Dn.splats.map(ai),Dn={};let t=(a,r,o)=>{let s=at.createBufferSource(),l=at.createBiquadFilter(),d=at.createGain();return s.buffer=Mo,s.loop=!0,l.type=a,l.frequency.value=r,l.Q.value=o,d.gain.value=0,s.connect(l).connect(d).connect(In),s.start(0,et()),[l,d]};[So,To]=t("lowpass",120,1.4),ii=at.createBufferSource(),qi=at.createGain(),ii.buffer=Na,ii.loop=!0,qi.gain.value=0,ii.connect(qi).connect(In),ii.start(0),Fa=t("bandpass",2300,1.2)[1],Ga()},roll(e,n,t,a,r,o){if(!dt())return;let s=at.currentTime;So.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),s,.05),ii.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),s,.08),To.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),qi.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,s,.05),Fa.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!dt())return;let a=at.currentTime,r=Math.max(a,bo+.03),o=t>.5?Ro:sn;if(!(r>a+.1)&&(bo=r,Ba=(Ba+1+Math.floor(et()*(o.length-1)))%o.length,Ct(o[Ba],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+et()*.12)*(1+Math.min(n,24)*.008),0,r),Fa.gain.setTargetAtTime(.12,a,.01),n>1)){let s=Math.min(n-2,19),l=330*2**((Lo[s%5]+12*Math.floor(s/5))/12);ut(l,r-a+.02,.22,.09),ut(l*2,r-a+.02,.12,.035,"sine")}},slam(e){dt()&&at.currentTime>wo+.12&&(wo=at.currentTime,Ct(pn[0],.5*e,1.5,380),Ct(sn[0],.35*e,.7,1800))},boost(e=1){if(!dt())return;let n=at.currentTime,t=at.createBufferSource(),a=at.createBiquadFilter(),r=at.createGain();t.buffer=Na,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),a.type="lowpass",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(a).connect(r).connect(In),t.start(n),t.stop(n+4.4),Ct(pn[0],.45+.4*e,.8,600),Hu(e),ut(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(dt()){ut(130,0,1.5,.1,"sawtooth",520),ut(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)ut(78,n,.16,.4,"sine",46)}},short(){dt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>ut(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){dt()&&[180,271,433,690].forEach(e=>ut(e,0,.9,.09,"triangle",e*.98))},coin(e){if(dt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);ut(n,0,.07,.04,"square"),ut(n*1.5,.05,.18,.04,"square")}},pad(){dt()&&(ut(140,0,.5,.12,"sawtooth",620),Ct(pn[0],.3,1.9))},splat(e){if(!dt())return;let n=at.currentTime,t=Math.max(n,Ao+.045);if(t>n+.16)return;Ao=t,Ct(Oa[Math.floor(et()*Oa.length)],.85,.85+et()*.35,0,t),Ct(sn[0],.22,1.7,1600,t);let a=Math.min(e,19);ut(330*2**((Lo[a%5]+12*Math.floor(a/5))/12),t-n+.02,.2,.06)},slip(){dt()&&ut(980,0,.75,.07,"sine",210)},magnet(){dt()&&(ut(62,0,1.1,.16,"sawtooth",96),ut(124,0,1.1,.06,"square",190))},siren(){if(dt())for(let e=0;e<4;e++)ut(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){dt()&&(Ct(pn[0],.7,1.35),Ct(sn[1],.5,.5,1100))},blast(e){dt()&&(Ct(pn[0],.75,.8,700),ut(70,0,.5,.35,"sine",32),e>2&&Ct(sn[2],.5,1.1,0,at.currentTime+.06))},clip(){dt()&&Ct(sn[Math.floor(et()*sn.length)],.6,1.35+et()*.2)},bang(e=1){dt()&&Ct(pn[0],.95*e,.9+et()*.25)},land(e){dt()&&Ct(pn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){dt()&&([98,147,233,371].forEach(e=>ut(e,0,.7,.14,"triangle",e*.94)),Ct(sn[0],.7,.7))},wall(){dt()&&(Ct(pn[0],.6,1.7),Ct(sn[0],.5,.62,1500))},gold(){dt()&&[0,4,7,12,16].forEach((e,n)=>ut(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(dt()){let n=262*2**(e/12);ut(n,0,.35,.16),ut(n*1.5,0,.35,.09)}},tap(){dt()&&ut(560,0,.06,.07,"sine")},buy(){dt()&&([0,7,12].forEach((e,n)=>ut(330*2**(e/12),n*.05,.3,.12)),Ct(sn[0],.25,1.8))},no(){dt()&&ut(190,0,.16,.1,"triangle",140)},jackpot(){if(!dt())return;let e=at.currentTime;Ct(pn[0],1,.75),Ct(sn[0],.8,.5,1600),Ct(pn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>ut(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)ut(1300+et()*1500,.4+n*.075,.09,.03,"square")},win(e){dt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>ut(392*2**(n/12),.1+t*.09,.5,.13))}};function Po(e,n){let t={x:0,y:0,held:!1},a={},r=null,o=0,s=0,l=0,d=0,g=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",_=>{if(r===null){r=_.pointerId,o=l=_.clientX,s=d=_.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",_=>{if(_.pointerId!==r)return;l=_.clientX,d=_.clientY;let L=g(),E=T=>Math.max(-L,Math.min(L,T));o=l-E(l-o),s=d-E(d-s)});let x=_=>{_.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",x),addEventListener("pointercancel",x);let C={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",_=>{let L=C[_.key];L&&(a[L]=1,_.repeat||n())}),addEventListener("keyup",_=>{let L=C[_.key];L&&(a[L]=0)}),addEventListener("blur",()=>{for(let _ in a)a[_]=0;r=null,t.held=!1}),t.read=()=>{let _=g(),L=T=>Math.max(-1,Math.min(1,T)),E=T=>Math.abs(T)<.06?0:T;return t.x=L((a.r?1:0)-(a.l?1:0)+(r!==null?E((l-o)/_):0)),t.y=L((a.u?1:0)-(a.d?1:0)+(r!==null?E((s-d)/_):0)),t},t}var Wa=e=>document.getElementById(e),Xa=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,hn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,mn={weight:hn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:hn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:hn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:hn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:hn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:hn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:hn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:hn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:hn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),lock:hn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:hn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},Ei=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function qa(e){let n=Wa("party");if(n.textContent="",!Xa())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function Do(e,n){if(!e||Xa())return;let t=e.getBoundingClientRect(),a=Wa("coins").getBoundingClientRect(),r=Wa("party");for(let o=0;o<9;o++){let s=document.createElement("i"),l=t.left+t.width/2-14,d=t.top+t.height/2-14,g=a.left+6-l,x=a.top+5-d,C=(Math.random()-.5)*130,_=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${l}px;top:${d}px`,r.append(s);let L=s.animate([{transform:"scale(.3)"},{transform:`translate(${C}px,${_}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${g}px,${x}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});L.onfinish=()=>{s.remove(),n(o)}}}function Ya(e,n,t,a=0,r=700){if(!e)return;if(Xa()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let l=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-l)**3)),l<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function $a(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var $i=[];function Io(e){e?($i=document.getAnimations().filter(n=>n.playState==="running"),$i.forEach(n=>n.pause())):($i.forEach(n=>n.play()),$i=[])}var Fi=un(xi(),1),ps=un(Ki(),1),Gt=un(Oo(),1),Zt=un(Bo(),1);var Ka=un(xi(),1),pt={},st=(0,Ka.rng)(77);function $t(e,n,t,a,r=!0){let o=document.createElement("canvas");o.width=e,o.height=n,t(o.getContext("2d"),e,n);let s=new c.CanvasTexture(o);return r&&(s.colorSpace=i.SRGBColorSpace),s.anisotropy=8,a&&(s.wrapS=s.wrapT=i.RepeatWrapping),s.userData.keep=!0,s}var Zi=(e,n="#fff",t=256,a=128,r="#14171c")=>$t(t,a,o=>{o.font=`${a*.78}px Stencil, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",r&&(o.lineWidth=a*.16,o.strokeStyle=r,o.strokeText(e,t/2,a*.54,t-24)),o.fillStyle=n,o.fillText(e,t/2,a*.54,t-24)});function Go(){pt.ramp=$t(1024,1024,(a,r,o)=>{a.fillStyle="#e9e4da",a.fillRect(0,0,r,o);for(let s=0;s<16;s++)a.fillStyle=`rgba(${st()<.5?"120,104,84":"255,255,250"},${.03+st()*.07})`,a.fillRect(s%4*256,(s>>2)*256,256,256);for(let s=0;s<2600;s++)a.fillStyle=`rgba(70,56,40,${st()*.07})`,a.fillRect(st()*r,st()*o,1+st()*3,2+st()*26);for(let s=0;s<22;s++){a.strokeStyle=`rgba(40,34,30,${.08+st()*.16})`,a.lineWidth=2+st()*7;let l=st()*r,d=st()*o,g=(st()-.5)*160;a.beginPath(),a.moveTo(l,d),a.quadraticCurveTo(l+g,d+120,l+g*.6,d+200+st()*300),a.stroke()}a.strokeStyle="rgba(70,54,40,.55)",a.lineWidth=4;for(let s=0;s<=4;s++)a.beginPath(),a.moveTo(s*256,0),a.lineTo(s*256,o),a.moveTo(0,s*256),a.lineTo(r,s*256),a.stroke();a.fillStyle="rgba(50,40,30,.6)";for(let s=0;s<4;s++)for(let l=0;l<4;l++)for(let[d,g]of[[14,14],[242,14],[14,242],[242,242]])a.beginPath(),a.arc(l*256+d,s*256+g,4,0,7),a.fill()},!0);let e=(a,r,o,s,l,d)=>{a.fillStyle=s,a.fillRect(0,0,r,o);for(let g=0;g<700;g++)a.fillStyle=st()<.5?l:d,a.globalAlpha=st()*.16,a.fillRect(st()*r,st()*o,1+st()*4,40+st()*400);a.globalAlpha=1},n=(a,r,o,s,l)=>{a.save(),a.fillStyle=l,a.font=`${o*.2}px Stencil, sans-serif`,a.textAlign="center",a.textBaseline="middle";for(let d of[.25,.75])a.fillText(s,r/2,o*d,r*.76);a.restore()};pt.steel=$t(512,1024,(a,r,o)=>{e(a,r,o,"#7b8791","#20262c","#dfe8ee");for(let s=0;s<5;s++)a.fillStyle=`rgba(${s%2?"20,26,32":"225,235,242"},.22)`,a.fillRect(0,o*(.08+s*.2),r,26+st()*40);a.fillStyle="#171b20",a.fillRect(0,o*.5-5,r,10),n(a,r,o,"HEAVY","rgba(255,255,255,.8)")}),pt.road=$t(512,1024,(a,r,o)=>{e(a,r,o,"#ff8a00","#8a3b00","#ffd08a"),a.fillStyle="#1a1c20";for(let s=-o;s<o*2;s+=170)a.beginPath(),a.moveTo(0,s),a.lineTo(r/2,s+90),a.lineTo(r,s),a.lineTo(r,s+70),a.lineTo(r/2,s+160),a.lineTo(0,s+70),a.fill()}),pt.spike=$t(256,512,(a,r,o)=>e(a,r,o,"#a32222","#260606","#ff8d7a")),pt.gear=$t(256,512,(a,r,o)=>{e(a,r,o,"#24a0b4","#062a33","#b9f4ff")}),pt.gold=$t(512,1024,(a,r,o)=>{e(a,r,o,"#ffc12e","#a35b00","#fff3c0"),a.fillStyle="rgba(120,60,0,.7)",a.fillRect(0,o/2-5,r,10),n(a,r,o,"SOLID GOLD","rgba(122,62,0,.75)")});let t=(a,r,o,s,l)=>{a.fillStyle=s,a.fillRect(0,0,r,o),a.strokeStyle=l,a.lineCap="round";let d=(0,Ka.rng)(9);for(let g=0;g<46;g++){let x=d()*r,C=d()*o,_=d()*6;a.lineWidth=3+d()*9,a.beginPath(),a.moveTo(x,C);for(let L=0;L<7;L++)_+=(d()-.5)*1.9,x+=Math.cos(_)*34,C+=Math.sin(_)*34,a.lineTo(x,C);a.stroke()}};pt.lava=$t(512,1024,(a,r,o)=>t(a,r,o,"#221a19","#ff6a1f")),pt.lavaE=$t(512,1024,(a,r,o)=>t(a,r,o,"#000","#ff5a10")),pt.face=$t(512,512,(a,r)=>{let o=r/2;a.fillStyle="#b9b4a9",a.fillRect(0,0,r,r);for(let s=60;s<o;s+=3)a.strokeStyle=`rgba(${st()<.6?"60,58,54":"245,242,232"},${.2+st()*.45})`,a.lineWidth=1+st()*2,a.beginPath(),a.arc(o+(st()-.5)*3,o+(st()-.5)*3,s,0,7),a.stroke();a.strokeStyle="#23282e",a.lineWidth=9;for(let s=0;s<4;s++){let l=s*Math.PI/2+.5;a.beginPath(),a.moveTo(o+Math.cos(l)*70,o+Math.sin(l)*70),a.lineTo(o+Math.cos(l)*o,o+Math.sin(l)*o),a.stroke()}}),pt.pad=$t(128,192,(a,r,o)=>{a.fillStyle="#0a7cff",a.fillRect(0,0,r,o),a.strokeStyle="#fff",a.lineWidth=18,a.lineJoin="round";for(let s=34;s<o;s+=62)a.beginPath(),a.moveTo(24,s+24),a.lineTo(r/2,s-18),a.lineTo(r-24,s+24),a.stroke()}),pt.brick=$t(512,256,(a,r,o)=>{a.fillStyle="#d9c9b8",a.fillRect(0,0,r,o);for(let s=0;s<8;s++)for(let l=-1;l<8;l++){let d=150+st()*50;a.fillStyle=`rgb(${d+20},${d*.42},${d*.32})`,a.fillRect(l*64+s%2*32+3,s*32+3,58,26)}}),pt.steelgate=$t(512,256,(a,r,o)=>{a.fillStyle="#ffc21a",a.fillRect(0,0,r,o),a.fillStyle="#1a1c20";for(let s=-o;s<r+o;s+=128)a.beginPath(),a.moveTo(s,o),a.lineTo(s+64,o),a.lineTo(s+64+o,0),a.lineTo(s+o,0),a.fill();a.fillStyle="#5b6470",a.fillRect(0,0,r,26),a.fillRect(0,o-26,r,26),a.fillRect(0,0,22,o),a.fillRect(r-22,0,22,o),a.fillStyle="#c9d1da";for(let s=11;s<=r;s+=70)for(let l of[13,o-13])a.beginPath(),a.arc(s,l,6,0,7),a.fill()}),pt.lot=$t(512,512,(a,r,o)=>{a.fillStyle="#5a6068",a.fillRect(0,0,r,o);for(let s=0;s<4e3;s++)a.fillStyle=`rgba(${st()<.5?"20,24,30":"190,196,204"},${st()*.14})`,a.fillRect(st()*r,st()*o,2,2)},!0),pt.win=$t(128,256,(a,r,o)=>{a.fillStyle="#10131f",a.fillRect(0,0,r,o);for(let s=6;s<o;s+=16)for(let l=6;l<r;l+=15)st()<.55&&(a.fillStyle=["#ffd98a","#fff3cf","#8fd4ff","#ff9ec7"][Math.floor(st()*4)],a.globalAlpha=.35+st()*.65,a.fillRect(l,s,9,9),a.globalAlpha=1)},!0)}var Za=[1.1,7.5,12],Vo={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function Qa(e){let n=Vo[e]??Vo.steel,t=new c.Group,a=new c.Group;t.add(a);let r=(D,P)=>{let y=new i.Mesh(D,P);return y.castShadow=!0,a.add(y),y},o=new c.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let D=o.attributes.uv;for(let P=0;P<D.count;P++)D.setXY(P,1-D.getY(P),D.getX(P))}r(o,new c.MeshStandardMaterial({map:pt[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:pt[n.glow],emissiveIntensity:1.6}:{}}));let s=[];for(let D of[-1,1])s.push(new c.CylinderGeometry(D>0?.965:1,D>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-D*.985,0,0));if(e==="steel"||e==="gold")for(let D of[-.55,.55])s.push(new c.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(D,0,0));r(Yt(s),new c.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let l=new c.RingGeometry(.3,.97,48,1);if(r(Yt([1,-1].map(D=>l.clone().rotateY(D*Math.PI/2).translate(D,0,0))),new c.MeshStandardMaterial({map:pt.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new c.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new c.MeshStandardMaterial({color:1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let D=[];for(let P=0;P<6;P++)for(let y=0;y<14;y++)D.push(new c.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((y+P%2/2)/14*Math.PI*2).translate(-.8+P*.32,0,0));r(Yt(D),new c.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let D=[];for(let P=0;P<18;P++)D.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(P/18*Math.PI*2));r(Yt(D),new c.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let d=96,g=new i.BoxGeometry(.34,.035,.42,3,1,4),x=g.attributes.position;for(let D=0;D<x.count;D++){let P=x.getZ(D),y=x.getX(D),S=1.028+x.getY(D)+Math.sin(y*23+P*17)*.004;x.setXYZ(D,y+Math.sin(P*19)*.03,Math.cos(P)*S,Math.sin(P)*S)}let C=new c.InstancedMesh(g,new c.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),d);C.count=0,C.frustumCulled=!1,a.add(C);let _=new c.Object3D,L=new i.Color,E=0;for(let D=0;D<d;D++)C.setColorAt(D,L.set(16777215));let T=new i.Matrix4,u=new i.Vector3,p=D=>Za.some(P=>Math.abs(D-P)<.3)?.33:0,M=(D,P)=>{let y=Math.cos(D),S=Math.sin(D),f=0,v=(w,R)=>{f=Math.max(f,(w*S-R*y)*P+p(P+(w*y+R*S)*P))};for(let w=0;w<180;w++)v(Math.cos(w/90*Math.PI)*1.012,Math.sin(w/90*Math.PI)*1.012);for(let w of a.children){let R=w.geometry.attributes.position;if(w!==C)for(let I=0;I<R.count;I++)v(R.getY(I),R.getZ(I));else for(let I=0;I<C.count;I++){C.getMatrixAt(I,T);for(let N=0;N<R.count;N++)u.fromBufferAttribute(R,N).applyMatrix4(T),v(u.y,u.z)}}return f};return t.userData={spin:a,reach:M,clear(){E=0,C.count=0},stick(D,P,y,S=1){let f=E++%d;_.position.set(Math.max(-.8,Math.min(.8,P)),0,0),_.rotation.set(y,0,0),_.scale.set((.5+Math.random()*.9)*S,1+f%24*.0018,.7+Math.random()*.5),_.updateMatrix(),C.setMatrixAt(f,_.matrix),C.setColorAt(f,L.set(D)),C.instanceMatrix.needsUpdate=!0,C.instanceColor.needsUpdate=!0,C.count=Math.min(d,E)}},t}var Wt=un(Ki(),1),oi=un(xi(),1);var $n=un(Ki(),1),ko=[16758062,16732072,3528447,6160266,16742972,11037695],zo=[16727972,16751164,3528447,9067519].map(e=>new i.Color(e)),Qi=16752704,Bu=[9125849,3127462,14209610,14700687],qo={value:0},ja={transparent:!0,depthWrite:!1,blending:i.AdditiveBlending},Si=e=>(e.userData.keep=!0,e),Wo=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],Gu=Si(new i.ShaderMaterial({...ja,uniforms:{t:qo},vertexShader:"attribute vec4 ip;attribute vec3 ic;uniform float t;varying vec2 u;varying vec3 c;void main(){u=position.xy;vec4 p=modelViewMatrix*vec4(ip.xyz,1.);float z=length(p.xyz),s=max(ip.w,z*.0026);c=ic*(.8+.2*sin(t*2.4+ip.z*.12))*smoothstep(3.,14.,z)*(1.-.72*smoothstep(150.,700.,z));p.xyz*=1.-min(.5,s*.5/z);p.xy+=u*s;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float d=length(u);if(d>1.)discard;vec2 a=abs(u);float h=pow(1.-d,2.6)*.55,s=(max(0.,1.-a.x*16.)+max(0.,1.-a.y*16.))*(1.-d)*(1.-d)*.5,k=smoothstep(.24,.13,d);gl_FragColor=vec4(c*(h+s)+mix(c,vec3(1.),.55)*k,1.);}"})),Vu=Si(new i.ShaderMaterial({...ja,side:i.DoubleSide,vertexShader:"varying vec3 n,v,c;varying float y;void main(){y=position.y;mat3 m=mat3(instanceMatrix);vec3 q=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));n=normalMatrix*(m*q);vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);v=p.xyz;c=instanceColor*smoothstep(9.,34.,length(p.xyz));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v,c;varying float y;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*e*e*(1.-y)*(1.-y*.6),1.);}"})),ku=Si(new c.MeshBasicMaterial({vertexColors:!0,toneMapped:!1,side:i.DoubleSide})),zu=Si(new i.ShaderMaterial({...ja,vertexColors:!0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"varying vec3 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);c=color*(1.-.85*smoothstep(90.,420.,length(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),Wu=Si(new c.MeshLambertMaterial({color:8358088})),Yo=new c.CylinderGeometry(1,.05,1,20,1,!0).translate(0,.5,0);Yo.userData.keep=!0;var ri=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),Ji=new i.Color,Mi=new c.Object3D,Xu=ri(0,1,0),Xo=e=>{let n=(e/90%4+4)%4,t=Math.floor(n);return Ji.copy(zo[t]).lerp(zo[(t+1)%4],n-t)};function ji(e){let n=e[0].length,t=[],a=[],r=[];e.forEach((s,l)=>s.forEach((d,g)=>{if(t.push(d[0],d[1],d[2]),a.push(d[3],d[4],d[5]),l&&g){let x=(l-1)*n+g-1,C=x+1,_=x+n;r.push(x,C,_,C,_+1,_)}}));let o=new i.BufferGeometry;return o.setAttribute("position",new i.Float32BufferAttribute(t,3)),o.setAttribute("color",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o}function $o(e,n,t){let a=[],r=[],o=[],s=[],l=[],d=(w,R,I,N,b,V=1)=>a.push(w,R,I,N,...Wo(b).map(O=>O*V)),g=(w,R,I)=>[e.cx(R)+w,e.yAt(R)+e.slant(R)*w+I,-R],x=(w,R,I)=>[...w,R.r*I,R.g*I,R.b*I],C=w=>e.L.hazards.every(R=>R.type!=="ball"&&R.type!=="magnet"||Math.abs(R.d-w)>8),_=(w,R,I,N,b,V,O)=>{s.push(new c.CylinderGeometry(.2,.32,b+3,6).translate(R,I+b/2-1.5,N),new c.TorusGeometry(3.4,.2,5,7,Math.PI/2).rotateY(w>0?0:Math.PI).translate(R-w*3.4,I+b,N),new i.BoxGeometry(2.6,.42,1.2).translate(R-w*4.4,I+b+3.35,N));let G=ri(R-w*4.6,I+b+3,N);d(G.x,G.y,G.z,3.4,Qi),l.push([G,ri(...V).sub(G),8,Qi,.3]),O&&o.push(O)},L=0;for(let w of e.pieces)for(let R of e.runs(w.a+.3,w.b-.3,4)){let I=R[0],N=R.at(-1),b=O=>{let G=e.shape(O);return[G.edge,(0,$n.wallY)(G.edge,G),G]};for(let O of[-1,1]){r.push(ji(R.map(G=>{let H=Xo(G+(O>0?180:0)),[q,k]=b(G);return[x(g(O*(q+.1),G,k+.09),H,1),x(g(O*(q+.75),G,k+.09),H,1)]}))),o.push(ji(R.map(G=>{let H=Xo(G+(O>0?180:0)),[q,,k]=b(G);return[0,1.2,2.6,4.6].map((X,Z)=>x(g(O*(q-X),G,(0,$n.wallY)(q-X,k)+.05),H,[.34,.15,.05,0][Z]))})));for(let G=I+2;G<N;G+=6)d(...g(O*(b(G)[0]+1),G,b(G)[1]+2.05),1.9,ko[Math.round(G/6+(O>0?3:0))%6])}let V=O=>e.steps.length&&I>0&&(e.steps.findIndex(G=>G.d+.001===I)%2||Math.abs(e.slant(O))>0);for(let O=Math.max(34,I+(N-I<40?(N-I)/2:11));O<N-(N-I<40?4:9);O+=26){if(!C(O)||V(O))continue;let[G,H,q]=b(O),k=L++%2?1:-1,X=Ji.set(Qi).clone(),Z=[];for(let ne=0;ne<=10;ne++)Z.push(Array.from({length:11},(ye,W)=>{let ie=O+(ne/5-1)*12,de=k*4+(W/5-1)*9.5,le=Math.max(0,1-(ne/5-1)**2-(W/5-1)**2);return ie<I||ie>N?x(g(de,Math.max(I,Math.min(N,ie)),0),X,0):x(g(de,ie,(0,$n.wallY)(de,q)+.05),X,le*le*.26)}));_(k,...g(k*(G+1.9),O,H),12,g(k*3.5,O,0),ji(Z))}}let E=e.endX,T=e.deckY;for(let w=e.d0+4;w<e.d1;w+=6)for(let R of[-1,1])d(E+R*($n.DECK+1.3),T+2.3,-w,1.9,ko[Math.round(w/6+(R>0?3:0))%6]);for(let w=e.d0+24;w<e.d1-8;w+=44)for(let R of w<e.row0?[-1,1]:[-1]){let I=Ji.set(Qi).clone(),N=[];for(let b=0;b<=10;b++)N.push(Array.from({length:11},(V,O)=>{let G=Math.max(0,1-(b/5-1)**2-(O/5-1)**2);return x([E+R*13+(O/5-1)*13,T+.06,-w-(b/5-1)*15],I,G*G*.26)}));_(R,E+R*($n.DECK+2.6),T,-w,14,[E+R*12,T,-w],ji(N))}t.forEach(([w,R,I,N,b],V)=>{if(V%4)return;let O=[6160266,16758062,3528447,16732072][(V>>2)%4];for(let G of[-1,1])for(let H of[-1,1])d(w+G*N/2,R+.8,I+H*b/2,2.6,O,.9)});let u=[];for(let w=0;w<12;w++){let R=w%2?1:-1,I=60+w*(e.d1+420)/11,N=e.cx(I)+R*(95+w*67%170);u.push(l.length),l.push([ri(N,e.yAt(Math.min(I,e.len))-40,-I),ri(-R*.32,1,-.12).multiplyScalar(520),34+w%3*9,Bu[w%4],.62,w*1.7])}let p=new i.PlaneGeometry(2,2),M=new c.InstancedBufferGeometry,D=new c.InstancedInterleavedBuffer(new Float32Array(a),7);M.index=p.index,M.setAttribute("position",p.attributes.position),M.setAttribute("ip",new c.InterleavedBufferAttribute(D,4,0)),M.setAttribute("ic",new c.InterleavedBufferAttribute(D,3,4)),M.instanceCount=a.length/7;let P=new c.InstancedMesh(Yo,Vu,l.length),y=(w,R)=>{let[I,N,b]=l[w];Mi.position.copy(I),S.copy(N).normalize(),R&&(S.x+=Math.sin(R*.33)*.42,S.z+=Math.cos(R*.21)*.2,S.normalize()),Mi.quaternion.setFromUnitVectors(Xu,S),Mi.scale.set(b,N.length(),b),Mi.updateMatrix(),P.setMatrixAt(w,Mi.matrix)},S=ri();l.forEach((w,R)=>{y(R),P.setColorAt(R,Ji.setRGB(...Wo(w[3]).map(I=>I*w[4])))});let f=w=>Yt(w.map(R=>R.index?R.toNonIndexed():R)),v=[new i.Mesh(f(s),Wu),new i.Mesh(f(r),ku),new i.Mesh(f(o),zu),P,new i.Mesh(M,Gu)];return v.forEach((w,R)=>{w.frustumCulled=!1,R>1&&(w.renderOrder=R)}),n.add(...v),w=>{qo.value=w;for(let R of u)y(R,w+l[R][5]*7+.01);P.instanceMatrix.needsUpdate=!0}}var qu=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0}],Ot=(e,n)=>new c.MeshLambertMaterial({color:e,...n}),ft=e=>Yt(e.map(n=>n.index?n.toNonIndexed():n)),ea=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Yu(e,n,t,a){let r=(N,b,V)=>{let O=[],G=[],H=[],q=N[0].length;N.forEach((X,Z)=>X.forEach((ne,ye)=>{if(O.push(...ne),G.push(...b?b(ye,Z):[0,0]),Z&&ye){let W=(Z-1)*q+ye-1,ie=W+1,de=W+q,le=de+1;V?H.push(W,de,ie,ie,de,le):H.push(W,ie,de,ie,le,de)}}));let k=new i.BufferGeometry;return k.setAttribute("position",new i.Float32BufferAttribute(O,3)),k.setAttribute("uv",new i.Float32BufferAttribute(G,2)),k.setIndex(H),k.computeVertexNormals(),k},o=(N,b,V=0)=>[e.cx(b)+N,e.yAt(b)+e.slant(b)*N+V,-b],d=e.L.ramp,g=d==="zigzag",x=d==="stairs",C=new c.MeshLambertMaterial({map:pt.ramp,color:t.ramp}),_=Ot(3881532,{side:i.DoubleSide}),L=Ot(2895411),E=Ot(2303274,{side:i.DoubleSide}),T=new c.MeshLambertMaterial({map:pt.ramp,color:new i.Color(t.ramp).multiply(new i.Color(t.night?7306192:t.snow?8369372:14717018))}),u=[],p=[],M=[],D=[],P=[],y=[],S=N=>{let b=e.shape(N),V=[];for(let O=9;O>0;O--)V.push(-b.flat-b.wall*O/9);if(b.mid)for(let O of[-b.flat,-(b.flat+b.mid)/2,...[-4,-3,-2,-1,0,1,2,3,4].map(G=>b.mid*G/4),(b.flat+b.mid)/2,b.flat])V.push(O);else for(let O=-3;O<=3;O++)V.push(b.flat*O/3);for(let O=1;O<=9;O++)V.push(b.flat+b.wall*O/9);return{s:b,E:b.edge,top:(0,Wt.wallY)(b.edge,b),us:V,W:O=>(0,Wt.wallY)(Math.max(-b.edge,Math.min(b.edge,O)),b)}},f=0;for(let N of e.pieces){let b=N.a+(N.a>0?.001:0),V=[],O=[],G=[],H=0,q=k=>{if(!H)return;let X=new i.Mesh(ft(V),k??C);X.receiveShadow=!0,n.add(X,new i.Mesh(ft(O),_)),G.length&&n.add(new i.Mesh(ft(G),L)),V=[],O=[],G=[],H=0};for(let k of e.runs(b,N.b,3)){let X=g&&e.tread(k[0]).bank,Z=k[0],ne=k.at(-1),ye=k.map(S),W=ye.map(({us:le,W:ae})=>{let Re=[0];for(let ke=1;ke<le.length;ke++)Re.push(Re[ke-1]+Math.hypot(le[ke]-le[ke-1],ae(le[ke])-ae(le[ke-1])));return Re});if(X){let le=Math.sign(X),{us:ae,W:Re,E:ke,top:Ee}=ye[0],_e=Ne=>e.yAt(Ne)-Math.abs(X)*(ke+1.2)-1.5,He=[-ke-1.2,...ae,ke+1.2],We=Ne=>Re(Ne),ht=(Ne,qe,it)=>[e.cx(qe)+Ne,it,-qe];M.push(r(k.map(Ne=>ae.map(qe=>o(qe,Ne,We(qe)))),(Ne,qe)=>[W[qe][Ne]/16,k[qe]/16])),p.push(r([ne-1.1,ne].map(Ne=>ae.map(qe=>o(qe,Ne,We(qe)+.06)))));for(let Ne of[-1,1])D.push(r(k.map(qe=>[o(Ne*ke,qe,Ee),o(Ne*(ke+1.2),qe,Ee)]),(qe,it)=>[k[it]/12,.1+qe*.1],Ne<0));for(let Ne of[-1,1])D.push(r(k.map(qe=>[o(Ne*(ke+1.2),qe,Ee),ht(Ne*(ke+1.2),qe,_e(qe))]),(qe,it)=>[k[it]/12,qe*(Ne===le?.9:.3)],Ne<0));for(let Ne of[Z,ne])D.push(r([He.map(qe=>o(qe,Ne,We(qe))),He.map(qe=>ht(qe,Ne,_e(Ne)))],(qe,it)=>[He[qe]/12,it*.6],Ne===Z));for(let Ne of[Z+(ne-Z)*.3,Z+(ne-Z)*.7])P.push(new c.CylinderGeometry(1.15,1.15,70,14).rotateZ(Math.PI/2).translate(e.cx(Ne)+le*(ke+36),e.yAt(Ne)+.6,-Ne),new c.CylinderGeometry(1.9,1.9,1,14).rotateZ(Math.PI/2).translate(e.cx(Ne)+le*(ke+1.8),e.yAt(Ne)+.6,-Ne));continue}for(let le=0;le<k.length-1;le+=40){let ae=k.slice(le,le+40+1),Re=ye.slice(le,le+40+1);H+=ae.length,V.push(r(ae.map((Ee,_e)=>Re[_e].us.map(He=>o(He,Ee,Re[_e].W(He)))),(Ee,_e)=>[W[le+_e][Ee]/16,ae[_e]/16]),...[-1,1].map(Ee=>r(ae.map((_e,He)=>[o(Ee*Re[He].E,_e,Re[He].top),o(Ee*(Re[He].E+1.6),_e,Re[He].top)]),(_e,He)=>[_e*.1,ae[He]/16],Ee<0))),O.push(...[-1,1].map(Ee=>r(ae.map((_e,He)=>[o(Ee*(Re[He].E+1.6),_e,Re[He].top),o(Ee*(Re[He].E+1.6),_e,-2.4)]),null,Ee<0)),r(ae.map((Ee,_e)=>[o(-Re[_e].E-1.6,Ee,-2.4),o(Re[_e].E+1.6,Ee,-2.4)]),null,!0));let ke=(Ee,_e)=>o(Ee*(Re[_e].E+1),ae[_e],Re[_e].top);for(let Ee of[-1,1]){for(let _e=le?1:0;_e<ae.length;_e++)if((le+_e)%2===0||ae[_e]===N.b){let He=ke(Ee,_e);G.push(new i.BoxGeometry(.24,1.8,.24).translate(He[0],He[1]+.85,He[2]))}for(let _e=1;_e<ae.length;_e++)for(let He of[.8,1.6]){let We=ke(Ee,_e-1),ht=ke(Ee,_e),Ne=ht[0]-We[0],qe=ht[1]-We[1],it=ht[2]-We[2],Qt=Math.hypot(Ne,qe,it);G.push(new i.BoxGeometry(.14,.26,Qt).rotateX(Math.asin(-qe/-Qt)*1).rotateY(Math.atan2(-Ne,-it)).translate((We[0]+ht[0])/2,(We[1]+ht[1])/2+He,(We[2]+ht[2])/2))}}H>=40&&!x&&q()}x&&q(Z===b||ne===N.b||f++%2?C:T);let ie=(le,{us:ae,W:Re,E:ke},Ee)=>{let _e=[-ke-1.6,...ae,ke+1.6];return[_e.map(He=>o(He,le,Re(He)+Ee)),_e]},de=[Z,ne].map((le,ae)=>[le,ye[ae?ye.length-1:0]]);for(let[le,ae]of de){if(le===Z&&N.a<0&&Z===b)continue;let Re=le===ne&&ne!==N.b?Math.max(2.4,e.steps.find(_e=>_e.d===le).drop+.4):2.4,[ke,Ee]=ie(le,ae,.04);u.push(r([ke,Ee.map(_e=>o(_e,le,-Re))]))}Z===b&&N.a>0&&u.push(r([b,b+.7].map(le=>ie(le,ye[0],.05)[0]))),ne===N.b?p.push(r([N.b-1.6,N.b].map(le=>{let ae=S(le);return ae.us.map(Re=>o(Re,le,ae.W(Re)+.06))}))):(x?y:p).push(r([ne-1.3,ne].map(le=>{let ae=ye.at(-1);return ae.us.map(Re=>o(Re,le,ae.W(Re)+.06))})))}q()}if(M.length){let N=new i.Mesh(ft(M),new c.MeshStandardMaterial({map:pt.ramp,color:t.night?11844848:15660024,metalness:.85,roughness:.32}));N.receiveShadow=!0;let b=new i.Mesh(ft(D),new c.MeshLambertMaterial({map:pt.ramp,color:t.night?11569784:15252868,side:i.DoubleSide}));n.add(N,b,new i.Mesh(ft(P),new c.MeshStandardMaterial({color:11187131,metalness:.9,roughness:.28})))}if(y.length&&n.add(new i.Mesh(ft(y),new c.MeshLambertMaterial({color:16761370,side:i.DoubleSide}))),d==="twin"){let N=e.gaps.slice(0,-1).map((b,V)=>{let O=[];for(let G=b.end+55;G<e.gaps[V+1].d-55;G+=4)O.push(G);return O}).filter(b=>b.length>1).map(b=>r(b.map(V=>[-.55,.55].map(O=>o(O,V,(0,Wt.wallY)(O,e.shape(V))+.06)))));N.length&&n.add(new i.Mesh(ft(N),new c.MeshLambertMaterial({color:16761370,side:i.DoubleSide})))}if(d==="tunnel"){let N=[16730911,16761370,1626080,16719784,4972570],b=N.map(()=>[]),V=[],O=0;for(let G of e.pieces)if(G.s.edge>17.9&&G.s.R===11.2){let H=G.s.edge+1.2,q=(0,Wt.wallY)(G.s.edge,G.s),k=[];for(let X=G.a+3;X<G.b-1;X+=13)k.push(X);for(let X of k)b[O++%5].push(new c.TorusGeometry(H,.5,6,26,Math.PI).translate(...o(0,X,q)));for(let X=1;X<k.length;X++)for(let Z of[.22,.5,.78]){let ne=o(Math.cos(Z*Math.PI)*H,k[X-1],q+Math.sin(Z*Math.PI)*H),ye=o(Math.cos(Z*Math.PI)*H,k[X],q+Math.sin(Z*Math.PI)*H),W=new i.Vector3(...ye).sub(new i.Vector3(...ne));V.push(new c.CylinderGeometry(.13,.13,W.length(),5).applyQuaternion(new c.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),W.clone().normalize())).translate((ne[0]+ye[0])/2,(ne[1]+ye[1])/2,(ne[2]+ye[2])/2))}}b.forEach((G,H)=>G.length&&n.add(new i.Mesh(ft(G),t.night?new c.MeshBasicMaterial({color:N[H]}):Ot(N[H],{emissive:N[H],emissiveIntensity:.35})))),V.length&&n.add(new i.Mesh(ft(V),L))}u.length&&n.add(new i.Mesh(ft(u),E)),p.length&&n.add(new i.Mesh(ft(p),Ot(16730911)));let v=[];for(let N of e.gaps)for(let b=N.d-40;b<N.d-6;b+=11)for(let V of[-1,1])v.push(r([[o(0,b+4.4,.07),o(V*5.2,b,.07)],[o(0,b+1.4,.07),o(V*5.2,b-3,.07)]]));v.length&&n.add(new i.Mesh(ft(v),new c.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let w=e.pads.map(N=>r([-3,-1,1,3].map(b=>[-1,-.33,.33,1].map(V=>[N.x+V*2.2,e.y(N.x+V*2.2,N.d+b)+.09,-N.d-b])),(b,V)=>[b/3,V/3]));w.length&&n.add(new i.Mesh(ft(w),new c.MeshBasicMaterial({map:pt.pad,side:i.DoubleSide})));let R=a.coins=new c.InstancedMesh(new c.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Ot(16762394,{emissive:9067008}),Math.max(1,e.coins.length));R.frustumCulled=!1,n.add(R);let I=[];for(let N=e.len-Wt.RUSH;N<e.len-12;N+=13)for(let b of[-1,1])I.push(r([[o(0,N+5,.07),o(b*6.5,N,.07)],[o(0,N+1.8,.07),o(b*6.5,N-3.2,.07)]]));n.add(new i.Mesh(ft(I),new c.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let N of e.kicks){let V=[];for(let q=0;q<=8;q++){let k=N.d+N.len*q/8*.999;V.push([-1,-.5,0,.5,1].map(X=>[N.x+X*N.hw,e.y(N.x+X*N.hw*.98,k+.001)+.03,-k]))}let O=q=>[q[0],e.yAt(-q[2])-.4,q[2]],G=new i.Mesh(ft([r(V),r([V[8],V[8].map(O)]),...[0,4].map(q=>r(V.map(k=>[k[q],O(k[q])]),null,q===0))]),Ot(16730911,{side:i.DoubleSide}));G.receiveShadow=!0,G.castShadow=!0,n.add(G);let H=[];for(let q=0;q<3;q++){let k=N.d+2.6+q*2.6,X=Z=>e.y(N.x,k+Z)+.1;for(let Z of[-1,1])H.push(r([[[N.x,X(1.5),-k-1.5],[N.x+Z*2.2,X(0),-k]],[[N.x,X(.7),-k-.7],[N.x+Z*2.2,X(-.8),-k+.8]]]))}n.add(new i.Mesh(ft(H),new c.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function $u(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let v=-160;v<=e.d1+950;v+=32)o.push(v);let s=a()*9,l=(v,w)=>{let R=Math.max(0,Math.abs(v)-45),I=Math.sin(v*.021+w*.013+s)*.5+Math.sin(v*.047-w*.029+s*2)*.3+Math.sin(w*.071+v*.09)*.2,N=Math.max(0,w-e.d1-90);return Math.min(R,200)*.17*(1+I)+(R>260?(t.night?20:150)*Math.min(1,(R-260)/60)*(.8+I*.5):0)+I*9+Math.min(1,N/700)*150*(.8+I*.6)},d=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,g=(v,w)=>d(w)+l(v,w),x=[],C=[],_=new i.Color(t.ground),L=new i.Color(t.rock),E=new i.Color,T=(v,w)=>[v+e.cx(w),g(v,w),-w],u=(v,w,R)=>{x.push(...v,...w,...R);let I=w[0]-v[0],N=w[1]-v[1],b=w[2]-v[2],V=R[0]-v[0],O=R[1]-v[1],G=R[2]-v[2],H=N*G-b*O,q=b*V-I*G,k=I*O-N*V,X=Math.abs(q)/Math.hypot(H,q,k);E.copy(L).lerp(_,Math.max(0,Math.min(1,(X-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let Z=0;Z<3;Z++)C.push(E.r,E.g,E.b)};for(let v=0;v<o.length-1;v++)for(let w=0;w<r.length-1;w++){let R=T(r[w],o[v]),I=T(r[w+1],o[v]),N=T(r[w],o[v+1]),b=T(r[w+1],o[v+1]);u(R,I,N),u(I,b,N)}let p=new i.BufferGeometry;p.setAttribute("position",new i.Float32BufferAttribute(x,3)),p.setAttribute("color",new i.Float32BufferAttribute(C,3)),p.computeVertexNormals(),n.add(new i.Mesh(p,new c.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let M=new c.Object3D,D=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,P=v=>{let w=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(v+a()**1.6*330),w]};if(t.kind==="tower"){let v=new i.BoxGeometry(1,1,1).translate(0,.5,0),w=new c.InstancedMesh(v,new c.MeshBasicMaterial({map:pt.win}),D),R=[];for(let I=0;I<D;I++){let[N,b]=P(48);M.position.set(N+e.cx(b),g(N,b)-6,-b),M.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),M.rotation.set(0,0,0),M.updateMatrix(),w.setMatrixAt(I,M.matrix),w.setColorAt(I,E.setHSL(.55+a()*.3,.35,.55+a()*.25)),R.push([M.position.x,M.position.y+M.scale.y,-b,M.scale.x,M.scale.z])}return w.frustumCulled=!1,n.add(w),R}let y=(v,w)=>{let R=v.index?v.toNonIndexed():v,I=R.attributes.position.count,N=new Float32Array(I*3);E.set(w);for(let b=0;b<I;b++)E.toArray(N,b*3);return R.setAttribute("color",new i.BufferAttribute(N,3)),R},S=t.kind==="pine"?Yt([y(new c.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,w,R])=>[y(new c.ConeGeometry(v,w,7).translate(0,R,0),t.tree),...t.snow?[y(new c.ConeGeometry(v*.72,w*.66,7).translate(0,R+w*.2,0),16777215)]:[]])]):Yt([y(new c.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),y(new c.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),y(new c.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),y(new c.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),y(new c.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),f=new c.InstancedMesh(S,new c.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),D);for(let v=0;v<D;v++){let[w,R]=P(30),I=(t.kind==="pine"?1.1:.9)+a()*1.3;M.position.set(w+e.cx(R),g(w,R)-1,-R),M.rotation.set(0,a()*6,0),M.scale.set(I,I*(.85+a()*.5),I),M.updateMatrix(),f.setMatrixAt(v,M.matrix),f.setColorAt(v,E.setHSL(0,0,.72+a()*.28))}f.frustumCulled=!1,n.add(f)}function Ku(e,n,t,a,r){let o=new i.Vector3;for(let s of e.L.hazards){let l=e.cx(s.d),d=e.yAt(s.d),g=new c.Group;if(g.userData.h=s,s.type==="slick"){let C=[],_=[],L=u=>{for(let p=0;p<34;p++){let M=p/34*Math.PI*2,D=u*(1+.1*Math.sin(M*3+s.d)+.07*Math.sin(M*7)),P=s.u+Math.cos(M)*s.hw*D,y=s.d+Math.sin(M)*s.hl*D;C.push(e.cx(y)+P,e.y(e.cx(y)+P,y)+.07,-y)}},E=[.02,.35,.65,.85,1];E.forEach(L);for(let u=0;u<E.length-1;u++)for(let p=0;p<34;p++){let M=u*34+p,D=u*34+(p+1)%34;_.push(M,D,M+34,D,D+34,M+34)}let T=new i.BufferGeometry;T.setAttribute("position",new i.Float32BufferAttribute(C,3)),T.setIndex(_),T.computeVertexNormals(),g.add(new i.Mesh(T,new c.MeshStandardMaterial({color:t.snow?10478847:723986,roughness:.04,metalness:t.snow?.1:.35,transparent:!0,opacity:t.snow?.82:.93,side:i.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(s.type==="boulder"){let x=new c.IcosahedronGeometry(1,t.snow?3:1),C=x.attributes.position;for(let L=0;L<C.count;L++){o.fromBufferAttribute(C,L);let E=t.snow?1:1+.13*Math.sin(o.x*5.1+o.y*7.3)+.09*Math.sin(o.z*8.7+o.x*3);C.setXYZ(L,o.x*E,o.y*E,o.z*E)}x.computeVertexNormals();let _=new i.Mesh(x,new c.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new i.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));_.scale.setScalar(s.r),_.castShadow=!0,t.snow&&_.add(new i.Mesh(ft([0,1,2,3,4,5,6].map(L=>new c.IcosahedronGeometry(.17,0).translate(...o.setFromSphericalCoords(.95,L*.8+.3,L*2.4).toArray()))),Ot(8360870))),g.add(_),r.moving=!0}else if(s.type==="ball"){let x=e.shape(s.d),C=x.edge+2.4,_=s.L+s.r+.3,L=(0,Wt.wallY)(x.edge,x),E=new i.Mesh(ft([...[-1,1].flatMap(D=>[new i.BoxGeometry(.9,_-L+3,.9).translate(D*C,(_+L)/2-1.5,0),new i.BoxGeometry(.4,6.4,.4).rotateZ(D*.8).translate(D*(C-2.2),_-2.2,0)]),new i.BoxGeometry(C*2+1,1,1.1).translate(0,_,0),new i.BoxGeometry(1.8,.9,1.7).translate(0,_-.7,0)]),Ot(16757274));E.position.set(l,d,-s.d),n.add(E);let T=g.userData.swing=new c.Group,u=s.L;T.position.set(l,d+_,-s.d);let p=new i.Mesh(ft([new c.SphereGeometry(s.r,22,16),new c.CylinderGeometry(.5,.7,.8,10).translate(0,s.r+.1,0)]).translate(0,-u,0),new c.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),M=new i.Mesh(new c.CylinderGeometry(s.r*1.012,s.r*1.012,.6,24,1,!0).translate(0,-u,0),Ot(16726815));p.castShadow=!0,T.add(p,M,new i.Mesh(ft(Array.from({length:14},(D,P)=>new i.BoxGeometry(P%2?.34:.14,(u-s.r)/14+.05,P%2?.14:.34).translate(0,-(P+.5)*(u-s.r)/14,0))),Ot(2303533))),g.add(T)}else if(s.type==="magnet"){let x=e.shape(s.d),C=s.side*(x.flat+4.5),_=(0,Wt.wallY)(x.flat+4.5,x)+11,L=s.side*(x.edge+2.2),E=new c.Group,T=new c.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),u=[-1,1].map(P=>new c.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,P*2.6,0)),p=[-1,1].map(P=>new c.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,P*2.6,0));E.add(new i.Mesh(ft([T,...u]),Ot(15736622)),new i.Mesh(ft(p),new c.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),E.children[0].castShadow=!0,E.position.set(l+C,d+_,-s.d),s.side<0&&(E.rotation.y=Math.PI),E.rotation.order="YZX",E.scale.setScalar(1.7),g.userData.magnet=E,n.add(new i.Mesh(ft([new i.BoxGeometry(1,_+6,1).translate(l+L,d+_/2,-s.d),new i.BoxGeometry(Math.abs(L-C),1,1).translate(l+(L+C)/2,d+_,-s.d)]),Ot(16757274)));let M=[];for(let P of[-17,-8.5,0,8.5])for(let y of[-4.5,0,4.5]){let S=(f,v)=>{let w=s.d+P+v;return[e.cx(w)+y+f*s.side,e.y(e.cx(w)+y+f*s.side,w)+.08,-w]};for(let f of[-1,1])for(let v of[[S(1.5,0),S(0,f*2),S(-1.1,f*2)],[S(1.5,0),S(-1.1,f*2),S(.4,0)]])M.push(...v.flat())}let D=new i.BufferGeometry;D.setAttribute("position",new i.Float32BufferAttribute(M,3)),D.computeVertexNormals(),n.add(new i.Mesh(D,new c.MeshBasicMaterial({color:16723790,side:i.DoubleSide}))),g.add(E)}n.add(g),r.hazards.push(g)}}function Ko(e){let n=new c.Group,t=qu[e.L.world],a=(0,oi.rng)(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[]};Yu(e,n,t,r),Ku(e,n,t,a,r);let o=$u(e,n,t,a);t.night&&(r.tick=$o(e,n,o));let s=[];for(let T=24;T<e.len;T+=48){if(e.gapAt(T)||e.slant(T)&&e.steps.length)continue;let u=e.shape(T).edge;for(let p of[-1,1])s.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(T)+p*(u-1),e.yAt(T)-46.5,-T));s.push(new i.BoxGeometry(u*2,1.6,1.4).translate(e.cx(T),e.yAt(T)-14,-T))}for(let T=e.d0+14;T<e.d1;T+=48)for(let u of[-1,1])s.push(new i.BoxGeometry(3,90,3).translate(e.endX+u*(Wt.DECK-4),e.deckY-47,-T));n.add(new i.Mesh(ft(s),Ot(t.night?4870008:8091504)));let l=e.d1-e.d0,d=e.endX,g=e.deckY,x=new i.Mesh(new i.PlaneGeometry(Wt.DECK*2+4,l).rotateX(-Math.PI/2).translate(d,g,-(e.d0+l/2)),Ot(16777215,{map:pt.lot}));{let T=x.geometry.attributes.uv;for(let u=0;u<4;u++)T.setXY(u,T.getX(u)*6,T.getY(u)*l/9)}x.receiveShadow=!0,n.add(x);let C=[];for(let T of[-1,1])C.push(new i.BoxGeometry(1.4,3,l).translate(d+T*(Wt.DECK+1.3),g+.4,-(e.d0+l/2)));C.push(new i.BoxGeometry(Wt.DECK*2+4,2.4,.6).translate(d,g-1.3,-e.d0)),n.add(new i.Mesh(ft(C),Ot(16730911)));let _=[new i.PlaneGeometry(Wt.DECK*2,.3).rotateX(-Math.PI/2).translate(d,g+.03,4.6-e.row0)],L=ft([0,-1,1,-2,2].map(T=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(T*9,0,0)));for(let T=0;T<oi.ROWS;T++){let u=-(e.row0+T*e.rowGap+e.numAt+3);_.push(new i.PlaneGeometry(Wt.DECK*2,.3).rotateX(-Math.PI/2).translate(d,g+.03,u));let p=new i.Mesh(L,new c.MeshBasicMaterial({map:Zi("x"+oi.MULT[T],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));p.position.set(d,g+.05,u+3),p.material.map.userData.keep=!1,r.nums.push(p.material),n.add(p)}n.add(new i.Mesh(ft(_),new c.MeshBasicMaterial({color:16777215})));let E=r.boss=new c.Group;{let T=new c.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),u=new i.Mesh(ft([new c.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new c.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),T),p=new i.Mesh(ft(Za.map(P=>new c.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,P,0))),Ot(16730911));u.castShadow=!0;let M=new i.Mesh(new c.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new c.MeshBasicMaterial({map:Zi("x5","#14171c",256,128,null),transparent:!0}));M.material.map.userData.keep=!1,M.position.y=9.8;let D=M.clone();D.rotation.y=1.12,E.add(u,p,M,D),E.position.set(d,g,-(e.boss+7)),n.add(E)}for(let T of e.L.walls){let u=e.cx(T.d)+T.u,p=new i.Mesh(new i.BoxGeometry(T.hw*2,T.h+2,1.3).translate(0,T.h/2-1,0),Ot(16777215,{map:T.steel?pt.steelgate:pt.brick}));T.amp&&n.add(new i.Mesh(ft([-.9,.9].map(D=>new i.BoxGeometry(26,.16,.22,1).translate(e.cx(T.d),e.yAt(T.d)+.08,D-T.d))),Ot(2895411))),p.castShadow=p.receiveShadow=!0,p.position.set(u,e.y(u,T.d),-T.d),p.rotation.z=Math.atan(e.slant(T.d)),n.add(p),r.walls.push(p)}return r.sign=(T,u,p,M,D=2.6)=>{let P=Zi(T+"T","#ffffff");P.userData.keep=!1;let y=new c.Sprite(new c.SpriteMaterial({map:P,depthTest:!1,transparent:!0,fog:!1}));return y.scale.set(D*2,D,1),y.position.set(u,p,-M),y.renderOrder=8,y.userData.need=T,n.add(y),r.signs.push(y),y},r}function ta(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var na=un(xi(),1),Rt=1382429,bn=1780280,er=12831441,An=2830392,Ri=16774351,ia=13832731,_t=-1,Ti=(e,n,t)=>e+(n-e)*t;function Zu(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let l=[];for(let E=0;E<e.length-1;E++){let T=Math.max(1,Math.round((e[E+1][0]-e[E][0])/o));for(let u=0;u<T;u++)l.push(e[E].map((p,M)=>Ti(p,e[E+1][M],u/T)))}l.push(e.at(-1));let d=([E,T,u,p,M])=>{let D=u>T+.02,P=M*t,y=[[0,n],[p*.8,n],[p,n+.12],[p*1.015,Ti(n,T,.55)],[p*.985,T-.07],[p*.93,T]];return D?y.push([Ti(p*.93,M,.9),T+.015],[Ti(M,P,.5),Ti(T,u,.5)],[P,u-.07],[P*.9,u],[0,u+.02]):y.push([p*.8,T+.015],[p*.6,T+.025],[p*.4,T+.03],[p*.2,T+.035],[0,T+.04]),y.map(([S,f])=>[S,f,E]).concat(y.slice(1,-1).reverse().map(([S,f])=>[-S,f,E]))},g=l.map(d),x=g[0].length,C=[],_=[],L=(E,T,u,p)=>{C.push(...E,...T,...u),_.push(p,p,p)};for(let E=0;E<g.length-1;E++){let[T,u,p]=l[E],[M,D,P]=l[E+1],y=p>u+.3&&P>D+.3,S=Math.abs(P-p)/(M-T)>.32,f=(T+M)/2,v=Math.abs((f/a%1+1)%1-.5)<.13;for(let w=0;w<x;w++){let R=g[E][w],I=g[E][(w+1)%x],N=g[E+1][w],b=g[E+1][(w+1)%x],V=w<x/2?w:x-1-w,O=_t;V===0||V===1?O=Rt:V>=6&&S&&(p>u+.02||P>D+.02)?O=(V>=8||y,bn):(V===6||V===7)&&y&&!v&&f<r?O=bn:s&&V>=6&&f>s&&!y&&(O=Rt),L(R,I,N,O),L(I,b,N,O)}}for(let[E,T]of[[0,0],[g.length-1,1]]){let u=g[E],p=[0,(u[0][1]+u[10][1])/2,u[0][2]];for(let M=0;M<x;M++){let D=u[M],P=u[(M+1)%x];T?L(p,D,P,_t):L(p,P,D,_t)}}return{pos:C,col:_}}var Zo=()=>({geos:[],cols:[]}),Tt=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},we=(e,n,t,a,r,o,s,l,d=1,g=1,x=1)=>Tt(e,new i.BoxGeometry(t,a,r,d,g,x).translate(o,s,l),n),gn=(e,n,t)=>{let{pos:a,col:r}=Zu(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(Eo(s,.6)),e.cols.push(r)};function Vn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:l=.42}){for(let d of[-1,1]){we(e,Ri,n*.46,.13,.08,d*n*.66,a-.13,-t+.01),we(e,ia,n*.44,.14,.08,d*n*.68,r-.16,t-.01);for(let g of s)we(e,Rt,.02,o-l,.03,d*(n*1.012),(o+l)/2,g);we(e,_t,.2,.14,.12,d*(n+.1),o+.08,(s[0]??-.6)+.08);for(let g of s.slice(1))we(e,An,.03,.04,.2,d*n*1.02,o-.15,g-.2)}we(e,An,n*1,.16,.1,0,a-.32,-t-.01,4);for(let d of[-t,t])we(e,Rt,n*1.9,.16,.14,0,.38,d,6);we(e,15921902,.5,.12,.03,0,.42,t+.08),we(e,15921902,.5,.12,.03,0,.42,-t-.08)}function tn(e,n,t,a,r,o=.24){for(let s of r)for(let l of[-1,1])n.at.push([l*t,a,s]),n.r=a,Tt(e,new c.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(l*(t-.005),a+.03,s),Rt),Tt(n,new c.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(l*(t-o/2+.05),a,s),Rt),Tt(n,new c.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(l*(t+.06),a,s),er)}var Qu={hatch(e,n){gn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Vn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),tn(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){gn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Vn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),tn(e,n,.98,.35,[-1.45,1.4])},sport(e,n){gn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Vn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),we(e,Rt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])we(e,Rt,.06,.26,.2,t*.62,.97,2.05);tn(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){gn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Vn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])we(e,An,.06,.06,2.1,t*.7,1.86,.65,1,1,6);tn(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){gn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Vn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])we(e,_t,.1,.2,2,t*.97,1.22,1.62,1,1,7);we(e,_t,2,.2,.1,0,1.22,2.6,6),tn(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){gn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Vn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])we(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);tn(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){gn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Vn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),tn(e,n,1,.36,[-3.1,3.05])},bus(e,n){gn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),we(e,bn,2.3,1.25,.05,0,2,-5.22,5,3),we(e,bn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])we(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),we(e,Ri,.4,.2,.06,t*.9,.85,-5.22),we(e,ia,.3,.3,.06,t*1,1,5.22),we(e,Rt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])we(e,Rt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])we(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);tn(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){gn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),we(e,Rt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>Tt(e,new c.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])we(e,16756736,.03,.62,.62,a*1.1,1.85,0),we(e,Ri,.36,.16,.06,a*.8,.95,-4.43),we(e,ia,.3,.16,.06,a*.8,.8,4.3);tn(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){gn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),we(e,Rt,1.6,.4,7.4,0,1.1,.1,4,1,18),we(e,_t,3.1,1.5,5.2,0,2.3,1.45,8,4,14),we(e,_t,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])we(e,An,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);we(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])we(e,Ri,.4,.2,.06,t*1,1.3,-4.02),we(e,ia,.3,.2,.06,t*1.1,1.4,4.08);tn(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){gn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Vn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])we(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),we(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);we(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),tn(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let a of[-1,1]){we(e,Rt,.8,1,6.4,a*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)we(e,An,.1,.5,.6,a*1.7,.55,-2.1+r*.95)}we(e,An,2,.4,3,0,1.15,.4,4,1,6),we(e,_t,3,1.4,3.4,0,2,1.4,7,3,8),we(e,Rt,2.6,.3,1.2,0,2.8,2.3,5,1,3),we(e,bn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),we(e,_t,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(a,r,o,s,l,d,g)=>{let x=Math.hypot(d-s,g-l);Tt(e,new i.BoxGeometry(r,o,x,2,2,Math.ceil(x/.45)).rotateX(Math.atan2(d-s,-(g-l))).translate(.6,(s+d)/2,(l+g)/2),a)};t(_t,.55,.6,2.2,-.2,3.7,-2.5),t(_t,.45,.5,3.75,-2.4,1.3,-4),t(er,.2,.2,2.9,-.2,3.2,-2),we(e,An,1.7,.9,.9,.6,.75,-4,4,3,3);for(let a=0;a<4;a++)we(e,er,.2,.3,.3,.6-.66+a*.44,.3,-4.45)},wagon(e,n){we(e,Rt,2.2,.35,9,0,.95,0,4,1,20),we(e,_t,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let a of[-1,1])we(e,An,.08,1.8,.14,a*1.53,2.05,-3.9+t*1.11,1,4);we(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),tn(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){we(e,Rt,2.4,.45,10.6,0,.95,0,4,1,24),we(e,_t,2.5,1.9,6.6,0,2.1,1.9,6,4,16),we(e,_t,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),we(e,Rt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),we(e,bn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){we(e,bn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),we(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let a=0;a<5;a++)we(e,An,.05,.8,.8,t*1.26,2.4,-.4+a*1.15)}we(e,_t,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),we(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),we(e,Ri,.7,.4,.08,0,2.2,-5.18,2),we(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])Tt(e,new c.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),Rt);tn(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(a,r,o,s,l,d)=>Tt(e,new c.CylinderGeometry(r,a,o,16,Math.max(2,Math.round(o/.45))).rotateX(-Math.PI/2).translate(0,s,l),d);t(1.15,1.15,6.4,1.9,0,_t),t(1.15,.45,1.6,1.86,-4,_t),t(.45,.12,.5,1.84,-5.05,Rt),t(.45,1.15,2.9,2.05,4.6,_t),we(e,bn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let a of[-1,1]){Tt(e,new i.BoxGeometry(4.4,.18,1.9,12,1,5).translate(a*3,0,0).rotateY(-a*.32).translate(0,1.45,.3),14673388),we(e,16726832,.12,.7,1,a*5.05,1.75,2,1,2,2),Tt(e,new i.BoxGeometry(2,.14,1.1,6,1,3).translate(a*1.1,2.5,5.2),14673388),Tt(e,new c.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(a*2.4,.95,.2),16726832),Tt(e,new c.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(a*2.4,.95,-.78),Rt);for(let r=0;r<9;r++)we(e,bn,.05,.28,.3,a*1.14,2.1,-2.6+r*.66);we(e,16726832,.04,.16,6.2,a*1.15,1.72,0,1,1,14)}Tt(e,new i.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[a,r]of[[0,-3],[-1.3,1],[1.3,1]])we(e,Rt,.14,.7,.14,a,.7,r),n.at.push([a,.32,r]),n.r=.32,Tt(n,new c.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(a,.32,r),Rt)},barrel(e){let n=(t,a,r,o,s=1)=>Tt(e,new c.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.14,2.9,1.47,_t,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,An);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let a=t/6*Math.PI*2;Tt(e,new i.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(a),6481436)}for(let t=0;t<5;t++){let a=t*1.3+.4,r=.4+t*.37%.8;Tt(e,new i.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(a),6481436)}},melon(e){let n=new c.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,l=Math.floor((Math.atan2(s,o)/Math.PI+1)*7)%2?1863212:6539583;a.push(l,l,l)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(a),Tt(e,new c.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,a,r,o,s=1)=>Tt(e,new c.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,_t,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,_t);for(let t=0;t<6;t++){let a=.3+t*.43%.9;Tt(e,new i.BoxGeometry(.3,a,.08,1,2).translate(0,2.44-a/2,1.23).rotateY(t*1.05),_t)}Tt(e,new c.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},loo(e){we(e,_t,2.1,3,2.1,0,1.6,0,6,7,6),we(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),we(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),we(e,Rt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])Tt(e,new i.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),Tt(e,new c.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),_t),Tt(e,new i.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),Rt)}},Qo={},Ja={},ju=new i.Color,Ju=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function ep(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],l=[],d=[];for(let _=0;_<t.count;_++){let L=t.getX(_),E=t.getY(_),T=t.getZ(_),u=`${Math.round(L*500)},${Math.round(E*500)},${Math.round(T*500)},${n[_]}`,p=r.get(u);p==null&&(r.set(u,p=d.length),s.push(L,E,T),l.push(0,0,0),d.push(n[_])),l[p*3]+=a.getX(_),l[p*3+1]+=a.getY(_),l[p*3+2]+=a.getZ(_),o[_]=p}let g=d.length,x=new Float32Array(g*3),C=new Float32Array(g);for(let _=0;_<g;_++){let[L,E,T]=[0,1,2].map(M=>Math.round(s[_*3+M]*20)/20),u=s[_*3+1];for(let M=0;M<3;M++)x[_*3+M]=Ju(L,E,T,M+1);C[_]=.04+u*.13+(x[_*3+1]+1)*.045*Math.min(1.6,u);let p=Math.hypot(l[_*3],l[_*3+1],l[_*3+2])||1;for(let M=0;M<3;M++)l[_*3+M]/=p}return{pos:new Float32Array(s),N:x,flat:C,paint:d,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(l,3)}}function jo(e,n){let t=e+n;if(Ja[t])return Ja[t];let a=Qo[e];if(!a){let s=Zo(),l=Zo();l.at=[],Qu[e](s,l);let d=na.KINDS[e].big??1,g=Yt([...s.geos,...l.geos]).scale(d,d,d);for(let C of l.at)C.forEach((_,L)=>C[L]=_*d);l.r*=d;let x=[...s.cols.flat(),...l.cols.flat()];a=Qo[e]={geo:g,cols:x,body:s.cols.flat().length,soft:ep(g,x),wheels:{at:l.at,r:l.r}}}let r=new i.BufferGeometry,o=s=>{let l=new Float32Array(s.length*3);return s.forEach((d,g)=>ju.set(d===_t?n:d).toArray(l,g*3)),new i.BufferAttribute(l,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new c.Sphere(new i.Vector3(0,na.KINDS[e].h/2,0),na.KINDS[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},Ja[t]=r}var Un=new i.Vector3,Nn=new i.Vector3,Fn=new i.Vector3,aa=new c.Quaternion,ra={},tr=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function si(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,l=(ra[o]??(ra[o]=[])).pop();if(!l){let d=new i.BufferGeometry,g=new i.BufferAttribute(new Float32Array(r.pos.length),3);g.setUsage(c.DynamicDrawUsage),d.setAttribute("position",g),d.setAttribute("normal",r.normal),d.setIndex(r.index),d.boundingSphere=a.boundingSphere.clone(),d.boundingSphere.radius+=3,l={g:d,cap:new Float32Array(r.flat.length)}}l.g.setAttribute("color",s),l.g.attributes.position.array.set(r.pos),l.g.attributes.position.needsUpdate=!0,l.g.setDrawRange(0,1/0),l.cap.fill(99),t.src=a,t.soft=l,t.cap=l.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=l.g,e.material=n}function Ai(e){let n=e.userData;n.cap&&(ra[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var Jo=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function es(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,l=r.N,d=r.flat,g=a.cap,x=e.geometry.attributes.position.array,C=g.length,{R:_,W:L}=n,E=_*_;aa.copy(e.quaternion).invert(),Un.copy(n.p).sub(e.position).applyQuaternion(aa),Nn.copy(n.axis).applyQuaternion(aa),Fn.copy(n.fwd).applyQuaternion(aa);let T=Un.y-_,u=tr(1.6-T),p=Math.abs(Fn.x)*o.hw+Math.abs(Fn.z)*o.hl,M=Un.x*Fn.x+Un.z*Fn.z,D=-M,P=Math.sqrt(.6*_),y=a.bite=Math.max(a.bite,u*Math.max(0,Math.min(1,(P+.9-D+p)/(2*p+.9)))),S=a.c.state===1;S&&D+p<.4&&(a.slam||(a.hold=[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z]),a.slam=Math.min(1,a.slam+t/.15));let[f,v,w]=a.slam?a.hold:[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z],R=a.slam*a.slam,I=.85/(1+o.w*.22)*tr(y*3)*u,N=Math.sin(I),b=Math.cos(I),V=(o.hl>4?.95:.55)*tr(y*1.5-.15)*(1-R),O=Math.sin(V),G=Math.cos(V);for(let H=0,q=0;H<C;H++,q+=3){let k=s[q],X=s[q+1],Z=s[q+2],ne=k*Fn.x+Z*Fn.z-M,ye=k*f+Z*v-w,W=Math.abs(ye)-L,ie=d[H],de=X,le=0,ae=0;if(ne>P){let _e=ne-P;de=X*b+_e*N,le=_e*(b-1)-X*N}W>0&&V>0&&(ae=Math.max(W*(G-1)-de*O,.05*X-W)*Math.sign(ye),de=de*G+W*O);let Re=ne+le-.35;if(Re<_&&Re>-_){let _e=Re<=0?T:Un.y-Math.sqrt(E-Re*Re);W>0&&(_e+=W*2.4),_e<ie&&(_e=ie),_e<g[H]&&(g[H]=_e)}if(R&&g[H]>ie){let _e=ie+(Math.max(X,ie)-ie)*(1-R);_e<g[H]&&(g[H]=_e)}de>g[H]&&(de=g[H]);let ke=X>.15&&de<X?1-de/X:0,Ee=.3*ke+le;ne<0&&ne>-2.6&&S&&(de+=.45*ke*Math.sin(-ne*1.208)*u),x[q]=k*(1+.22*ke)+l[q]*.15*ke+Fn.x*Ee+f*ae,x[q+1]=de,x[q+2]=Z*(1+.15*ke)+l[q+2]*.15*ke+Fn.z*Ee+v*ae}return e.geometry.attributes.position.needsUpdate=!0,D<-p-2.7&&(a.slam===1||!S)&&(a.out=!0),D}function ts(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function nr(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let l=0,d=0;l<s;l++,d+=3){let g=n*(t?Math.max(.35,1+t*r[d]):1);r[d]=r[d]*(1-.1*g)+o[d]*.17*g,r[d+1]=r[d+1]*(1-.2*g)+o[d+1]*.15*g,r[d+2]=r[d+2]*(1-.07*g)+o[d+2]*.17*g}e.geometry.attributes.position.needsUpdate=!0}function ns(e){let t=new c.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),l=(O,G,H)=>{let q=new c.InstancedBufferAttribute(G,H);return q.setUsage(c.DynamicDrawUsage),t.setAttribute(O,q),q},d=l("ip",r,4),g=l("ic",o,4),x=l("ix",s,2);t.instanceCount=420;let C=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));C.frustumCulled=!1,C.renderOrder=5,e.add(C);let _=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),L=0,E=260,T=new c.InstancedMesh(new i.BoxGeometry(.07,.07,1),new c.MeshBasicMaterial({toneMapped:!1}),E);T.frustumCulled=!1,e.add(T);let u=Array.from({length:E},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),p=0,M=new c.Object3D,D=new i.Color,P=new i.Vector3;for(let O=0;O<E;O++)T.setColorAt(O,D.set(16777215));let y=new i.BoxGeometry(1,.07,.8,4,1,3),S=y.attributes.position;for(let O=0;O<S.count;O++){let G=S.getX(O),H=S.getZ(O);S.setY(O,S.getY(O)+.16*Math.sin(G*4+H*3)+.1*Math.cos(H*7))}let f=new c.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=O=>new c.MeshStandardMaterial({metalness:.3,roughness:.45,...O}),w=(O,G,H,q,k)=>{let X=new c.InstancedMesh(O,G,H);X.frustumCulled=!1,X.castShadow=!0,e.add(X);for(let Z=0;Z<H;Z++)X.setColorAt(Z,D.set(16777215));return{mesh:X,rad:q,bounce:k,i:0,a:Array.from({length:H},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new c.Euler,w:new i.Vector3,s:1}))}},R={wheel:w(f,v({color:2369582,roughness:.9}),60,.42,.62),plate:w(y,v({flatShading:!0}),130,.12,.35),glass:w(new c.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:w(new c.IcosahedronGeometry(.34,1),new c.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:w(new i.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3),coin:w(new c.CylinderGeometry(.62,.62,.16,16),v({color:16762394,emissive:9067008}),110,.1,.45)},I=O=>(Math.random()-.5)*2*O,N=new i.Matrix4().makeScale(0,0,0),b=!0,V={puff(O,G,H,q,k,X,{to:Z=X,add:ne=0,a:ye=.8,up:W=0}={}){let ie=_[L++%420];ie.p.copy(O),ie.v.copy(G),ie.life=ie.max=H,ie.s=q,ie.g=k,ie.c.set(X),ie.c2.set(Z),ie.add=ne,ie.a=ye,ie.up=W,ie.r=Math.random()*6},spark(O,G,H,q,k=16760906){for(let X=0;X<G;X++){let Z=u[p%E];Z.p.copy(O),Z.v.set(I(1),Math.random()*.9,I(1)).normalize().multiplyScalar(H*(.3+Math.random()*.8)).add(q),Z.life=.35+Math.random()*.5,T.setColorAt(p%E,D.set(k)),p++}T.instanceColor.needsUpdate=!0},junk(O,G,H,q,k,X=1,Z=2.4){let ne=R[O],ye=ne.i++%ne.a.length,W=ne.a[ye];W.p.copy(G),W.v.set(H.x+I(q),H.y+Math.random()*q,H.z+I(q)),W.w.set(I(14),I(10),I(14)),W.r.set(I(3),I(3),I(3)),W.life=Z,W.s=X,k!=null&&(ne.mesh.setColorAt(ye,D.set(k)),ne.mesh.instanceColor.needsUpdate=!0)},fire(O,G,H=1){let q=new i.Vector3;for(let k=0;k<9*H;k++)P.set(I(6),4+Math.random()*9,I(6)).addScaledVector(G,.75),q.set(I(2.6*H),Math.random()*2,I(2.6*H)).add(O),V.puff(q,P,1+Math.random()*.9,1.6*H,4.5*H,5722187,{to:10130574,a:.32,up:3});for(let k=0;k<18*H;k++)P.set(I(1),Math.random()*1.1,I(1)).normalize(),q.copy(P).multiplyScalar(Math.random()*1.7*H).add(O),P.multiplyScalar(5+Math.random()*12).add(G),V.puff(q,P,.4+Math.random()*.5,1.2*H,2.6*H,k%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(O,G,H){let q=!1;for(let X=0;X<420;X++){let Z=_[X];if(Z.life>0){q=!0,Z.life-=O;let ne=Math.max(0,Z.life/Z.max);Z.v.multiplyScalar(Math.exp(-1.8*O)),Z.v.y+=Z.up*O,Z.p.addScaledVector(Z.v,O),D.copy(Z.c2).lerp(Z.c,ne),r[X*4]=Z.p.x,r[X*4+1]=Z.p.y,r[X*4+2]=Z.p.z,r[X*4+3]=Z.s+Z.g*(1-ne),o[X*4]=D.r,o[X*4+1]=D.g,o[X*4+2]=D.b,o[X*4+3]=Z.a*Math.min(1,ne*2),s[X*2]=Z.r+(1-ne),s[X*2+1]=Z.add}else r[X*4+3]=0}(q||b)&&(d.needsUpdate=g.needsUpdate=x.needsUpdate=!0),b=q;let k=!1;for(let X=0;X<E;X++){let Z=u[X];Z.life>0?(Z.on=!0,Z.life-=O,Z.v.y-=24*O,Z.p.addScaledVector(Z.v,O),M.position.copy(Z.p),M.lookAt(P.copy(Z.p).add(Z.v)),M.scale.set(1,1,Math.min(1.6,Z.v.length()*.035)),M.updateMatrix(),T.setMatrixAt(X,M.matrix),k=!0):Z.on!==!1&&(Z.on=!1,T.setMatrixAt(X,N),k=!0)}k&&(T.instanceMatrix.needsUpdate=!0);for(let X in R){let Z=R[X],ne=!1;for(let ye=0;ye<Z.a.length;ye++){let W=Z.a[ye];if(W.life>0){W.on=ne=!0,W.life-=O,W.v.y-=26*O,W.p.addScaledVector(W.v,O),W.r.x+=W.w.x*O,W.r.y+=W.w.y*O,W.r.z+=W.w.z*O;let ie=G.y(W.p.x,-W.p.z);ie!=null&&W.p.y<ie+Z.rad*W.s&&W.p.y>ie-6&&(W.p.y=ie+Z.rad*W.s,W.v.y<0&&(W.v.y*=-Z.bounce),W.v.x*=.86,W.v.z*=.86,W.w.multiplyScalar(.72),Math.abs(W.v.y)<1.2&&(W.v.y=0,W.r.x*=.7,W.r.z*=.7)),M.position.copy(W.p),M.rotation.copy(W.r),M.scale.setScalar(W.s*Math.min(1,W.life*2.5)*Math.max(0,Math.min(1,(W.p.distanceTo(H)-5)/7))),M.updateMatrix(),Z.mesh.setMatrixAt(ye,M.matrix)}else W.on!==!1&&(W.on=!1,ne=!0,Z.mesh.setMatrixAt(ye,N))}ne&&(Z.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let O of _)O.life=0;for(let O of u)O.life=0;for(let O in R)for(let G of R[O].a)G.life=0}};return V}var li=90;function is(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],a=[],r=[];t.forEach(([T,u])=>{for(let p=0;p<30;p++){let M=p/30*Math.PI*2,D=1+.13*Math.sin(M*3+1)+.1*Math.sin(M*5+2)+.08*Math.sin(M*8);a.push(Math.cos(M)*T*D,u,Math.sin(M)*T*D)}});for(let T=0;T<t.length-1;T++)for(let u=0;u<30;u++){let p=T*30+u,M=T*30+(u+1)%30;r.push(p,M,p+30,M,M+30,p+30)}let o=new i.BufferGeometry;o.setAttribute("position",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o.computeVertexNormals();let s=new c.InstancedMesh(o,new c.MeshStandardMaterial({roughness:.08,metalness:0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),li);s.frustumCulled=!1,s.receiveShadow=!0,e.add(s);let l=new c.Object3D,d=new i.Color,g=new c.Quaternion,x=new i.Vector3(0,1,0),C=new i.Matrix4().makeScale(0,0,0),_=Array.from({length:li},()=>({on:!1,p:new i.Vector3,n:new i.Vector3,flow:new i.Vector3})),L=0,E=!0;for(let T=0;T<li;T++)s.setMatrixAt(T,C),s.setColorAt(T,d.set(16777215));return{mesh:s,add(T,u,p,M,D,P,y,S=1,f=!1){let v=L++%li,w=_[v];w.on=!0,w.quick=f,w.t=f?9:0,w.p.set(T,u,p),w.n.set(M.x,M.y,M.z),w.flow.set(0,D,-1).normalize(),w.size=y,w.long=S,w.yaw=f?0:Math.random()*6.28,w.h=.7+Math.random()*.6,s.setColorAt(v,d.set(P)),s.instanceColor.needsUpdate=!0,f&&this.put(v,w)},put(T,u){let p=1-Math.exp(-7*u.t),M=Math.min(1,u.t/2.5),D=u.size*(.15+.7*p+.15*M);l.position.copy(u.p).addScaledVector(u.flow,u.quick?0:u.size*M*.5).addScaledVector(u.n,.05),l.quaternion.setFromUnitVectors(x,u.n).multiply(g.setFromAxisAngle(x,u.yaw)),l.scale.set(D,u.quick?.6:1+u.h*(1-M)*p,D*u.long),l.updateMatrix(),s.setMatrixAt(T,l.matrix),E=!0},update(T){for(let u=0;u<li;u++){let p=_[u];p.on&&p.t<2.5&&(p.t+=T,this.put(u,p))}E&&(s.instanceMatrix.needsUpdate=!0,E=!1)},clear(){for(let T=0;T<li;T++)_[T].on=!1,s.setMatrixAt(T,C);E=!0,L=0}}}var Te=e=>document.getElementById(e),Et=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),Kt=(e,n,t)=>Math.max(n,Math.min(t,e)),Ke=e=>(Math.random()-.5)*2*e,Mn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),Lt=new zi({canvas:Te("view"),antialias:!0,powerPreference:"high-performance"});Lt.shadowMap.enabled=!0;Lt.shadowMap.type=i.PCFShadowMap;Lt.toneMapping=i.NoToneMapping;var yt=new c.Scene,lt=new i.PerspectiveCamera(60,1,.5,3200),hs=new i.Mesh(new c.SphereGeometry(2900,32,20),ea);yt.add(hs);yt.fog=new c.Fog(16777215,200,1500);var ca=new c.HemisphereLight(16777215,16777215,1.5),cn=new c.DirectionalLight(16777215,3);cn.castShadow=!0;cn.shadow.mapSize.set(1024,1024);Object.assign(cn.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});cn.shadow.bias=-8e-4;cn.shadow.normalBias=.06;yt.add(ca,cn,cn.target);var pr=new c.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),ms=new c.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});pr.userData.keep=ms.userData.keep=!0;var be={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},wt="load",Ii=!1,Hn=1,ir=null,Xe,rt,F,Xt,$e,Cn,Pi=0,gs=0,as=0,lr=0,Ln=[],On=new Set,zn=[],Zn=0,vt=0,fa={x:0,v:0},ga={x:0,v:0},_a={x:0,v:0},_s=0,Jt=0,ar=60,da=0,kn=0,rs=0,ua=0,Ui=Et(),nt=Et(),yi=Et(0,-.2,-1),_n=Et(),Kn=Et(),wn=Et(0,1,0),Oe=Et(),Be=Et(),Qn=Et(),bt=Et(1,0,0),os=Et(0,0,-1),ui=Et(0,1,0),fi=new c.Quaternion,ss=new i.Matrix4,vn=new c.Object3D,tp=Po(Te("view"),()=>{Ie.unlock(),wt==="ready"&&!Bn&&xs()}),Wn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function xn(e,n){let t=Te("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function Ht(e,n){if(!n&&Jt-rs<.9)return;rs=Jt;let t=Te("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function yn(e){let n=e*(1+F.R*.25);ga.v=Math.min(42,Math.max(n,ga.v+n*.35)),_a.v=Math.min(3,Math.max(_a.v,e*.24))}function cr(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function np(e){let n=ea.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Oe.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.night?1:0,yt.fog.color.set(e.haze),yt.fog.near=e.near*2.4,yt.fog.far=e.far*1.6,ca.color.set(e.hemi),ca.groundColor.set(e.bounce),ca.intensity=e.night?1.5:1.25,cn.color.set(e.sun),cn.intensity=e.night?2.1:3.1;let t=new ei(Lt),a=new c.Scene,r=new i.Mesh(new c.SphereGeometry(50,32,20),ea);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),ir?.dispose(),ir=t.fromScene(a,.03),yt.environment=ir.texture,yt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function hr(e){Hn=e,rt&&(yt.remove(rt.group),ta(rt.group)),Xe=(0,ps.makeTrack)((0,Fi.level)(e)),rt=Ko(Xe),yt.add(rt.group),np(rt.K),fr(),ip()}function ip(){let e=[...Ln,...rt.walls,...rt.signs];for(let a of rt.hazards)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Cn.add(F.x,F.y,-F.d-12,{x:0,y:1,z:0},0,16777215,1),Cn.update(.1);for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Ln.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});Lt.render(yt,lt);for(let a of t)si(a,Di(a.userData.c)),a.castShadow=!0;Lt.render(yt,lt);for(let a of t)Ai(a),a.material=a.userData.c.gold?gr:pr;for(let a of e)a.frustumCulled=!0;Cn.clear(),Tr(0)}function vs(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(ui,Oe.set(n.n.x,n.n.y,n.n.z)).multiply(fi.setFromAxisAngle(ui,n.yaw))}var En=null,ap=Yt([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),rp=new c.MeshLambertMaterial({vertexColors:!0}),op=new i.Matrix4().makeScale(0,0,0);function sp(){En=new c.InstancedMesh(ap,rp,F.cars.length),En.frustumCulled=!1;for(let e of F.cars)vn.position.set(e.x,e.y,-e.d),vn.quaternion.setFromUnitVectors(ui,Oe.set(e.n.x,e.n.y,e.n.z)).multiply(fi.setFromAxisAngle(ui,e.yaw)),vn.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),vn.updateMatrix(),En.setMatrixAt(e.i,vn.matrix),En.setColorAt(e.i,lp.set(e.color)),e.far=!0;vn.quaternion.identity(),yt.add(En)}var lp=new i.Color;function cp(){En&&(yt.remove(En),En.dispose(),En=null);for(let e of Ln)yt.remove(e),Ai(e);Ln=[],On.clear(),zn.length=0}function mr(){Xt&&(yt.remove(Xt),ta(Xt)),Xt=Qa(be.roll),yt.add(Xt)}function fr(){cp(),$e.clear(),Cn.clear(),Pi=lr=0,Xt.userData.clear(),F=new Gt.Sim(Xe,{...be.up},void 0),be.heavy&&(F.tons+=Ni),wt="ready",Zn=0,_s=0,vt=0,da=kn=0;for(let n of[fa,ga,_a])n.x=n.v=0;for(let n of F.cars){let t=new i.Mesh(jo(n.kind,n.color),n.gold?gr:pr);t.castShadow=!0,t.userData.c=n,vs(t,n),t.visible=!1,yt.add(t),Ln.push(t)}sp();for(let n of rt.signs)rt.group.remove(n),n.material.map.dispose(),n.material.dispose();rt.signs.length=0;for(let n of F.walls)n.sign=rt.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d);for(let n of F.hazards)n.need&&(n.sign=rt.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of rt.hazards)n.visible=!0;for(let n of F.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=rt.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of rt.walls)n.visible=!0;for(let n of rt.nums)n.color.set(16777215);rt.boss.visible=!0,Ui.set(F.x,F.y,-F.d),nt.copy(Ui),yi.set(0,-.16,-1),ua=F.tons,xp(),Te("cheer").classList.remove("go"),Te("home").hidden=!1,Te("lv").hidden=Te("coins").hidden=Te("tons").hidden=!1,Te("tons").className=Ci?"home logo":"home",Te("logo").hidden=!Ci,Te("party").textContent="",Te("tb").innerHTML=Ei(0,F.total),pa=0,Wn(Te("lv"),"Level "+Hn),xa(),Mr(),ys(),_r();let e=Zt.UPS.find(n=>n.lv&&n.lv<=be.lv&&!be.up[n.id]);xn(e?`New upgrade: ${e.name}!`:Ci&&Xe.L.name||Xe.L.tip,e?e.say+". The first one is free":Ci&&Xe.L.name?Xe.L.tip:matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),Sr(0,!0)}var gr=new c.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),Es=new c.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),Di=e=>e.gold?Es:ms;gr.userData.keep=Es.userData.keep=!0;var Ci=!0,pa=0,dr=-9,xa=()=>{delete Te("purse").dataset.to,Wn(Te("purse"),Mn(be.coins))},_r=()=>{Te("rolls").querySelector(".new").hidden=!Zt.ROLLS.some(e=>!be.own.includes(e.id)&&be.coins>=e.price)};function xs(){Ci=!1,Te("logo").hidden=!0,be.heavy&&(be.heavy=0,jn()),wt="run",Te("home").hidden=!0,Te("tons").className="",xn(""),Ie.tap(),F.v=17}var nn=e=>Qn.set(F.vx*.5,0,-F.v*e),vr=Et(),Er=Et(),ln=Et(0,1,0),fp={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},dp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},va=e=>fp[e.kind]??0;function di(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=vr,l=Er,d=Kt((e.x-F.x)/F.W,-1,1);ln.set(e.n.x,e.n.y,e.n.z);let g=Math.random(),x=(C,_,L,E)=>{for(let T=0;T<_;T++){g=(g+.382)%1;let u=g<.5+d*.35?1:-1;l.set(e.x,e.y,-e.d).addScaledVector(bt,u*F.W*(.85+Math.random()*.2)-d*F.W).addScaledVector(ln,.3+Math.random()*e.K.h*.6),s.copy(bt).multiplyScalar(u*(5+Math.random()*9)*o).addScaledVector(ln,(2.5+Math.random()*5.5)*o),s.z-=F.v*(.55+Math.random()*.3),s.x+=F.vx*.5,$e.junk(C,l,s,1.5,C==="plate"&&T%4===3?2830392:L,E*(.6+Math.random()*.8))}};x("plate",n,e.color,r),x("glass",t,null,1+r*.5),x("brick",a,9068344,.8+r*.4)}function ls(e,n=1){let t=Ln[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=vr,s=Er;Jo(t);for(let l of a){s.fromArray(l).applyQuaternion(t.quaternion).add(t.position);let d=Math.sign(Be.copy(s).sub(nt).dot(bt))||1;o.copy(bt).multiplyScalar(d*(6+Math.random()*7)*n).addScaledVector(ln.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=F.v*(.6+Math.random()*.25),$e.junk("wheel",s,o,1.5,null,r/.42)}}function cs(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;$e.puff(Oe.set(e.x,e.y,-e.d).addScaledVector(bt,r*Math.min(F.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(ln.set(e.n.x,e.n.y,e.n.z),.3),Be.copy(bt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(ln,.8+Math.random()).add(Qn.set(0,0,-F.v*.35)),.5,.9*t,2.6*t,rt.K.snow?16777215:12891030,{a:.3})}}function ha(e,n,t){for(let a of[-1,1])$e.spark(Oe.set(e.x,e.y,-e.d).addScaledVector(bt,a*Math.min(F.W,e.ex)).addScaledVector(ln.set(e.n.x,e.n.y,e.n.z),.35),n,6,Be.copy(bt).multiplyScalar(a*11).addScaledVector(ln,4).add(Qn.set(0,0,-F.v*.6)),t)}var Ms=(e,n)=>{for(let t=0;t<n;t++)Xt.userData.stick(t%5===4?2830392:e.color,(e.x-F.x)/F.W+Ke(Math.min(.75,e.ex/F.W*.8)),F.spin+Math.PI+Ke(.35),.8+e.K.w*.03)},up=e=>{let n=2*Math.min(e.ex,F.W);return(!e.ramp||!e.K.need||F.tons>=e.K.need)&&F.W+e.ex-Math.abs(e.x-F.x)>.3*n&&F.y-F.R<e.y+e.K.h*.85};function pp(e,n){if(e.K.goo)return;let t=Ln[e.i].userData,a=va(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(di(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),Ms(e,2),ha(e,3),a>.5&&(yn(4*a*r),cs(e,2,1+a*.6))):di(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,cs(e,a?6+a*6:2,1+a*.9),a>.5&&(yn(11*a*r),Ie.slam(a)))}var Ss=e=>e.K.goo===1?e.color:e.K.goo;function fs(e,n=1){let t=Ss(e),a=vr,r=Er;ln.set(e.n.x,e.n.y,e.n.z);for(let s=0;s<15*n;s++){let l=s%2?1:-1,d=s%5===4;r.set(e.x,e.y,-e.d).addScaledVector(bt,l*e.ex*(.4+Math.random()*.8)).addScaledVector(ln,.4+Math.random()*1.4),a.copy(bt).multiplyScalar(l*(d?2+Math.random()*3:6+Math.random()*11)).addScaledVector(ln,d?11+Math.random()*6:3+Math.random()*6),a.z-=F.v*(.45+Math.random()*.4),$e.junk("blob",r,a,1.5,t,.6+Math.random()**2*1.7)}for(let s=0;s<5;s++)$e.puff(r.set(e.x+Ke(e.ex),e.y+.8,-e.d),a.copy(bt).multiplyScalar(Ke(9)).addScaledVector(ln,2+Math.random()*3).add(Qn.set(0,0,-F.v*.5)),.4,1,3,t,{a:.4});let o=Xe.slope(e.d);Cn.add(e.x,e.y,-e.d,e.n,o,t,3.1+Math.random()*.9,1.15);for(let s=0;s<3;s++){let l=e.x+Ke(5.5),d=e.d+1+Ke(4),g=Xe.y(l,d);g!=null&&Cn.add(l,g,-d,e.n,o,t,.5+Math.random()*.8)}gs=t,Pi=1.1}var hp=(e,n)=>{for(let t=0;t<n;t++)Xt.userData.stick(Ss(e),Kt((e.x-F.x)/F.W+Ke(.32),-.95,.95),F.spin+Math.PI+Ke(.9),1.1+Math.random()*.9)};function mp(e){if(Pi<=0||(Pi-=e,!F.ground||F.phase!=="run"||(as+=F.v*e)<1.5))return;as=0;let n=Kt(Pi/1.1,0,1),t=F.d-.6,a=nt.x+Ke(F.W*.12),r=Xe.y(a,t);if(r==null)return;let o=F.W*(.25+.65*n);Cn.add(a,r,-t,F.n,Xe.slope(t),gs,o,(2.3+Math.random()*.8)/o,!0)}function rr(e,n,t,a,r,o,s="brick"){let l=nn(o?.65:.4).clone();for(let d=0;d<40;d++)Oe.set(e+Ke(a),n+Ke(a),t+Ke(a)),Be.copy(l),Be.x+=Math.sign(Oe.x-F.x||1)*(5+Math.random()*9),Be.y+=2+Math.random()*6,$e.junk(s,Oe,Be,5,r[d%r.length],.7+Math.random()*1.1)}var bi={};function gp(e){let n=Math.max(0,F.t-Gt.STEP+(wt==="ready"?Gt.STEP:Zn));for(let t of F.hazards){let a=rt.hazards[t.i],r=t.d-F.d,o=Math.abs(r)<t.reach;if(t.need){if(a.visible=!t.state&&r>-45,!a.visible){t.sign.visible=!1;continue}let s=(0,Gt.swing)(t,n);F.place(Object.assign(bi,t),n),t.type==="ball"?a.userData.swing.rotation.z=Math.asin(s/t.L):(a.children[0].position.set(bi.x,bi.y,-t.d),a.children[0].rotation.z=-s/t.r),t.sign.position.set(bi.x,bi.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let s=a.userData.magnet,l=o&&wt==="run"?1:0;s.rotation.z=Math.sin(Jt*38)*.05*l,l&&e&&Math.random()<.7&&(Oe.copy(nt).addScaledVector(bt,t.side*F.W),Be.copy(s.position).sub(Oe),$e.spark(Oe,2,5,Qn.copy(Be).multiplyScalar(1.6).add(nn(.9)),10473727))}}for(let t of F.walls)if(t.amp&&!t.state){let a=Xe.cx(t.d)+(0,Gt.swing)(t,n);rt.walls[t.i].position.x=a,t.sign.position.x=a}}function Ts(e){let n=e.c,t=n&&Ln[n.i];if(e.type==="boost")Ie.boost(e.f),Ht(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),vt=.2+e.f*.4;else if(e.type==="coin")Ie.coin(e.n),$e.spark(Oe.set(e.o.x,e.o.y,-e.o.d),4,7,nn(.8),16767050);else if(e.type==="pad")Ie.pad(),vt=Math.max(vt,.35),$e.spark(Oe.copy(nt).addScaledVector(wn,-F.R+.2),16,14,nn(.7),7323903);else if(e.type==="strip")Ie.pad();else if(e.type==="slick")Ie.slip(),Ht(F.grip>.4?"Grip holds!":rt.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Ie.magnet(),Ht("Magnet!",!0),vt=Math.max(vt,.3);else if(e.type==="slam"){Ie.blast(e.n),vt=Math.max(vt,.7);for(let a=0;a<26;a++){let r=a/26*6.283,o=nt.x+Math.cos(r)*F.W,s=nt.z+Math.sin(r)*F.R;Be.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-F.v*.55),$e.puff(Oe.set(o,F.y-F.R+.5,s),Be,.55,1.3,3.4,a%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&Ht(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let a=e.h;if(e.ok){if(a.type==="ball")rr(a.x,a.y,-a.d,a.r,[3817289,16726815,2303533,5857388],!0,"plate"),Ie.wall(),Ie.clang();else{rr(a.x,a.y,-a.d,a.r,rt.K.snow?[16777215,15135999,13625079]:[9209208,7301213,10985360],!0),Ie.rock();for(let r=0;r<10;r++)$e.puff(Oe.set(a.x+Ke(2),a.y+Ke(1.5),-a.d),Be.set(Ke(7),3,-F.v*.5),.7,1.8,4.5,rt.K.snow?16777215:12891030,{a:.6})}yn(9),vt=Math.max(vt,.6),Ht(a.type==="ball"?"Wrecked it!":"Smash!",!0)}else Ie.bonk(),vt=1,Ht("Too heavy!",!0),$e.spark(Oe.copy(nt).lerp(Be.set(a.x,a.y,-a.d),.5),30,20,nn(.4))}else if(e.type==="crush"&&n.K.goo)si(t,Di(n)),t.visible=!0,On.add(t),Ie.splat(e.combo),yn(4.5),fs(n),hp(n,6),di(n,{plate:n.kind==="melon"||n.kind==="loo"?4:2}),Ht(n.kind==="loo"?"Eww!":"Splat!"),e.combo%10===0&&Ht(e.combo+" in a row!",!0);else if(e.type==="crush"){si(t,Di(n)),t.visible=!0,On.add(t);let a=va(n),r=n.ramp&&e.combo%10===0;if(Ie.crush(n.K.w,e.combo,a),yn(n.ramp?3.2+n.K.w*.2+a*10:2),ls(n,1+a*.3),ha(n,3+Math.round(a*9)),Ms(n,3+Math.round(a*6)),di(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold)Ie.gold(),Ht("Gold! +25",!0),ha(n,14,16767050),yn(7);else if(a>.5&&n.ramp){let o=n.prize&&F.cars.filter(s=>s.prize&&(s.state===1||s.state===2)).length;Ht(o?o+(o>1?" buses!":" bus!"):dp[n.kind]??"Boom!",!0)}else r&&(Ht(e.combo+" in a row!",!0),yn(7),ha(n,12,16767050),di(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&(fs(n,.6),Ie.splat(F.combo)),si(t,Di(n)),On.delete(t),t.visible=!0,nr(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(F.x-n.x)*.5),zn.push({m:t,c:n,v:Et(n.fl.x,n.fl.y,-n.fl.d),w:Et(Ke(5)-3,Ke(3),-n.fl.x*.4+Ke(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ie.bonk(),vt=1,Ht("Too heavy!",!0),$e.spark(Oe.copy(nt),30,20,nn(.4))):(e.why==="clip"&&(Ie.clip(),vt=Math.max(vt,.35),$e.spark(t.position,14,16,nn(.6))),ls(n),di(n,{plate:2,glass:4}));else if(e.type==="boom")Ie.bang(),vt=1.3,Oe.set(e.x,e.y,-e.d),$e.fire(Oe,nn(.55).clone(),1.8),$e.spark(Oe,40,28,nn(.5)),Ht("Boom!",!0);else if(e.type==="wall"){let a=e.w;if(rt.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?Ie.wall():Ie.bonk(),vt=e.ok?.8:1.1,a.steel){e.ok&&Ie.clang(),rr(a.x,a.y+a.h/2,-a.d,a.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),$e.spark(Oe.copy(nt),26,20,nn(.6)),Ht(e.ok?"Smash!":"Too heavy!",!0);return}let r=nn(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)Oe.set(a.x+Ke(a.hw),a.y+Math.random()*a.h,-a.d),Be.copy(r),e.ok&&(Be.x+=(Oe.x<F.x?-1:1)*(6+Math.random()*8)),$e.junk("brick",Oe,Be,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)$e.puff(Oe.set(a.x+Ke(a.hw),a.y+Math.random()*3,-a.d),Be.set(Ke(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Ht(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ie.land(e.hit),e.step&&(yn(5+e.hit*.45),dr=Jt),vt=Math.max(vt,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;$e.puff(Oe.set(nt.x+Math.cos(r)*F.W,F.y-F.R+.4,nt.z+Math.sin(r)*F.R),Be.set(Math.cos(r)*9,1.5,Math.sin(r)*9-F.v*.4),.7,1.4,4,14274496,{a:.5})}$e.spark(Oe.set(nt.x,F.y-F.R+.2,nt.z),18,16,nn(.6))}else if(e.type==="launch")xn("");else if(e.type==="row")rt.nums[e.r-1].color.set(16761370),Ie.row(e.r),Ht("x"+e.mult,!0),vt=Math.max(vt,.4);else if(e.type==="stop")Ie.row(e.r),Ht("x"+e.mult+"!",!0);else if(e.type==="tease"){Ie.tease();let a=F.edge;for(let r=0;r<2;r++)a=Xt.userData.reach(F.spin+(Xe.boss-F.miss-a-F.d)/F.R,F.R);F.reach=a}else e.type==="short"?(Ie.short(),Ht((0,Gt.inches)(e.m)+" short!",!0)):e.type==="jackpot"?_p():e.type==="over"&&Ie.win(e.r.stars)}function _p(){rt.boss.visible=!1;let e=Xe.endX,n=Xe.deckY,t=-Xe.boss-7,a=16761370;for(let r=0;r<230;r++){let o=r*2.4,s=Math.random(),l=Math.cos(o),d=Math.sin(o),g=r<110;Oe.set(e+l*(g?5*s:7),n+1+Math.random()*13,t+d*(g?5*s:7)),Be.set(l*(6+s*15),7+Math.random()*15,d*9-F.v*.5),g?$e.junk("coin",Oe,Be,4,null,.8+s*.7,7):$e.junk("plate",Oe,Be,4,r%5?a:16730911,1.2+s*1.9,5)}for(let r=0;r<40;r++)Be.set(Ke(16),4+Math.random()*10,Ke(10)-F.v*.4),$e.puff(Oe.set(e+Ke(5),n+Math.random()*12,t+Ke(5)),Be,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)$e.spark(Oe.set(e,n+3+r*3,t),40,34,nn(.4),16767050);for(let r=0;r<12;r++)Cn.add(e+Ke(r&&10),n,t+Ke(r&&9),ui,0,a,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)Xt.userData.stick(a,Ke(.95),F.spin+Ke(3.1),1.5);Ie.jackpot(),yn(16),vt=1.4,Ht("Jackpot! x5",!0)}function vp(){wt="end";let e=F.result,n=be.stars[Hn]??0,t=be.coins;be.coins+=e.paid,e.stars>n&&(be.stars[Hn]=e.stars),e.stars&&Hn>=be.lv&&(be.lv=Hn+1),e.paid>be.best&&(be.best=e.paid,jt.score(e.paid)),jn(),xn("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;xr(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Ei(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*(0,Gt.perfect)(Xe.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${mn.speed}${Math.round((F.endV||F.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${(0,Gt.inches)(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${Mn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&bs()?`<button class="btn ad" data-a="double">${mn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&qa(e.jackpot?110:e.stars*18),Ya(Te("won"),e.paid,Mn),e.paid&&Rs(t,be.coins)}function Rs(e,n){Ya(Te("purse"),n,Mn,e,1300),Do(document.querySelector(".pay .coin"),t=>{$a(Te("coins")),t%2===0&&Ie.coin(t/2)})}var jn=()=>{be.t=Date.now(),jt.save(be)},Ni=20,As=0,ma=!1,ur=!1,or=!1,bs=()=>jt.hasAds()&&performance.now()>=As;async function ws(e,n,t){if(ma)return;ma=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await jt.rewardAd(e)}catch{As=performance.now()+9e4}ma=!1,r?(ur=!0,t(),jn(),Ie.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function ds(e){if(or)return;or=!0;let n=ur||ma||!jt.hasAds()||Hn===1&&be.lv<=2;ur=!1,Te("fade").classList.add("on"),n||await Promise.race([jt.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!Ii&&++a>15&&(clearInterval(r),t())},100)})]),or=!1,Ls(e)}function ys(){let e=Te("heavy");e.hidden=!(be.lv>1&&(be.heavy||bs())),e.disabled=!!be.heavy,e.innerHTML=be.heavy?`<span>+${Ni} tons<br>this run</span>`:`${mn.film}<span>Watch ad:<br>+${Ni} tons</span>`}Te("heavy").onclick=()=>{Ie.unlock(),Ie.tap(),ws("heavy-start",Te("heavy"),()=>{be.heavy=1,wt==="ready"&&(F.tons+=Ni,$e.spark(nt,30,14,Et(0,5,0)),vt=.5,ys())})};function Ep(e){let n=F.result;ws("double-coins",e,()=>{let t=be.coins;be.coins+=n.paid,Rs(t,be.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${Mn(n.paid)} coins added</span>`)})}var Bn="";function xr(e,n,t="result"){let a=Te("sheet");Bn=t,Te("party").textContent="",Te("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,Te("home").hidden=!0,Te("tons").hidden=!0,xn(""),a.style.animation="none",a.offsetWidth,a.style.animation="",Te("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function xp(){Te("sheet").hidden=!0,Bn=""}function Mr(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${Mn(n)}</span>`:'<span class="cost free">Free!</span>';Te("ups").classList.toggle("six",be.lv>1),Te("ups").innerHTML=Zt.UPS.filter(n=>!n.lv||be.lv>1).map(n=>{let t=be.up[n.id],a=(0,Zt.price)(n.id,t),r=be.coins>=a;return n.lv>be.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${mn.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${a===1/0?" disabled":""}>${mn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${a===1/0?" disabled":""}>${mn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(a)}</button>`}).join("")}Te("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Ie.unlock(),n.dataset.lock){let s=Zt.UPS.find(l=>l.id===n.dataset.lock);Ie.no(),xn(`${s.name} unlocks at level ${s.lv}`,s.say);return}let t=n.dataset.up,a=(0,Zt.price)(t,be.up[t]);if(be.coins<a){Ie.no(),xn(`${Mn(a-be.coins)} more coins needed`,"Crush more cars to earn them");return}be.coins-=a,be.up[t]++,Ie.buy(),jn();let r=Te("hint").innerHTML;F=Object.assign(F,{up:{...be.up}});let o=new Gt.Sim(Xe,{...be.up});F.tons=o.tons+(be.heavy?Ni:0),F.vmax=o.vmax,F.wide=o.wide,F.grip=o.grip;{let s=Zt.UPS.find(l=>l.id===t);s.lv&&xn(`${s.name}: ${s.is(be.up[t])}`,s.say)}if(t==="weight")$e.spark(nt,24,12,Et(0,4,0)),vt=.3;else if(t==="wide")for(let s of[-1,1])$e.spark(Oe.copy(nt).addScaledVector(bt,s*F.R*F.wide),22,10,Be.copy(bt).multiplyScalar(s*9),8382975);else t==="slam"?Ts({type:"slam",n:0,r:F.W+(0,Zt.SLAM)(be.up.slam)}):t==="grip"&&$e.spark(Oe.copy(nt).setY(F.y-F.R+.3),30,9,Et(0,3,4),16757575);yn(5),xa(),_r(),Mr(),Te("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var sr={};function Mp(e){if(sr[e])return sr[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new c.Scene,r=Qa(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new c.DirectionalLight(16777215,3.2),l=Lt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new c.HemisphereLight(16777215,12110056,2)),a.environment=yt.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),Lt.setViewport(0,0,220/l,190/l),Lt.setScissor(0,0,220/l,190/l),Lt.setScissorTest(!0),Lt.render(a,o),t.drawImage(Lt.domElement,0,Lt.domElement.height-190,220,190,0,0,220,190),Lt.setScissorTest(!1),Lt.setViewport(0,0,innerWidth,innerHeight),ta(r),sr[e]=n}function Cs(){let e=Zt.ROLLS.every(n=>be.own.includes(n.id));xr("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${Zt.ROLLS.map(n=>{let t=be.own.includes(n.id);return`<button data-roll="${n.id}" class="${be.roll===n.id?"on":t?"own":be.coins>=n.price?"can":""}"><span></span>${n.name}<b>${be.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${Mn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Te("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(Mp(n.dataset.roll))}function Sp(){let e=Math.max(1,be.lv-199),n=Object.values(be.stars).reduce((t,a)=>t+a,0);xr("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:be.lv-e+1},(t,a)=>be.lv-a).map(t=>{let a=be.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Hn?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function Ls(e){let n=Te("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function Ps(e,n){Ie.unlock(),Ie.tap(),e==="double"?Ep(n):e==="again"?ds(fr):e==="close"?(Bn==="rolls"&&mr(),fr()):e==="next"&&ds(()=>hr(Hn+1))}Te("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return Ps(n.dataset.a,n);if(n.dataset.lv){Ie.tap(),Ls(()=>hr(+n.dataset.lv));return}let t=Zt.ROLLS.find(r=>r.id===n.dataset.roll);if(!t)return;if(be.own.includes(t.id))Ie.tap();else{if(be.coins<t.price){Ie.no(),n.querySelector("b").textContent=`${Mn(t.price-be.coins)} to go`;return}be.coins-=t.price,be.own.push(t.id),Ie.buy()}be.roll=t.id,jn(),mr(),xa();let a=Te("in").scrollTop;Cs(),Te("sheet").style.animation="none",Te("in").scrollTop=a});Te("rolls").onclick=()=>{Ie.unlock(),Ie.tap(),xn(""),Cs()};Te("levels").onclick=()=>{Ie.unlock(),Ie.tap(),xn(""),Sp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Bn&&Bn!=="result"&&Ps("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;wt==="ready"&&!Bn?(Ie.unlock(),xs()):Te("sheet").querySelector(".main")?.click()}});var oa=0,wi=0,sa=0;function Sr(e,n){Jt+=e,rt.tick?.(Jt);let t=lt.aspect>1,a=F.R,r=F.phase==="fly",o=F.phase==="deck"||F.phase==="over",s=Bn==="rolls";Oe.set(F.d<=Xe.len?(Xe.mid(F.d+16)-Xe.mid(F.d))/16:0,F.d<=Xe.len?(Xe.line(Math.min(Xe.len,F.d+90))-Xe.line(F.d))/Math.min(90,Math.max(1,Xe.len-F.d))*.9:-.08,-1).normalize(),r&&(Oe.y=Kt(F.vy/F.v,-.35,.1)),yi.lerp(Oe.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize(),sa+=((Xe.stepped(F.d+60)||Xe.stepped(F.d)?1:0)-sa)*(n?1:1-Math.exp(-1.5*e));let l=sa*.7*(Xe.line(Math.min(Xe.len,F.d))+a-nt.y)*(F.d<=Xe.len?1:0),d=o&&F.left!=null?Kt((125-F.left)/95,0,1):0;kn+=((F.burst?.3:F.tease?1:d*.2)-kn)*(1-Math.exp(-3.2*e)),da+=((F.burst?1:F.tease?1.57:d?.2+d*(t?.7:.5):F.phase==="over"?.7:r?.42:o?.2:0)-da)*(1-Math.exp(-(F.tease?3.6:d?2.4:1.6)*e));let g=da+(wt==="ready"?Math.sin(Jt*.4)*.2+(s?.95:0):0);wi=n?0:wi+((F.tease&&!F.burst?Ds(1-F.left/9):0)-wi)*(1-Math.exp(-4*e));let x=((t?8.5:11)+a*(t?3.8:4.6))*(1+kn*(t?.15:.4)),C=((t?3.6:5)+a*(t?1.7:2.1))*(1-kn*.72);Be.copy(yi).multiplyScalar(-x*(s?t?.95:1.15:1)).applyAxisAngle(ui,g),Be.y+=C*(1+.3*sa),Be.add(nt),Be.y+=l,Be.z-=kn*(F.edge+(F.miss??1)),n?_n.copy(Be):(_n.x+=(Be.x-_n.x)*(1-Math.exp(-9*e)),_n.y+=(Be.y-_n.y)*(1-Math.exp(-14*e)),_n.z=Be.z);let _=Xe.y(_n.x,-_n.z);if(_!=null&&_n.y<_+1.6&&(_n.y=_+1.6),Kn.copy(nt),Kn.y+=l,Kn.addScaledVector(yi,s?0:t?16-d*7:18-d*12),kn>.001&&Kn.lerp(Oe.set(nt.x,nt.y+(t?1:-1.5)*(1-wi),nt.z-F.edge-(F.miss??1)/2),kn),Kn.y+=s?t?-a*1.1:-a*2.7:t?.4:0,wt==="ready"&&!s&&(Kn.y-=t?innerHeight<520?3:1.2:1),lt.position.copy(_n),lt.lookAt(Kn),vt>.01){vt*=Math.exp(-6*e);let u=Math.min(1,vt)*.4;lt.position.x+=u*Math.sin(Jt*47+1),lt.position.y+=u*Math.sin(Jt*58)}lt.position.y-=cr(ga,0,24,.42,e),lt.rotateZ(Kt(-F.steer*.035-(F.phase==="run"?F.n.x*.12:0),-.12,.12));let L=54+Kt(F.v-20,0,45)*.4+(F.boost&&F.v>45?9:0);ar+=(L-ar)*(n?1:1-Math.exp(-3*e));let E=Math.tan(ar*Math.PI/360);lt.fov=2*Math.atan(lt.aspect<1?Math.min(E*1.3,E/lt.aspect*.8):lt.aspect>2.2?E*.86:E),lt.fov=2*Math.atan(Math.tan(lt.fov/2)*(1-.55*wi))*180/Math.PI;let T=0;wt==="ready"&&!s&&!Te("home").hidden?(lt.clearViewOffset(),lt.updateMatrixWorld(),Be.copy(nt),Be.y-=a,Be.project(lt),T=Kt(((1-Be.y)/2*innerHeight+14-Te("home").getBoundingClientRect().top)/innerHeight,0,.3)):(wt==="ready"||wt==="end")&&Bn&&(lt.clearViewOffset(),lt.updateMatrixWorld(),Be.copy(nt).project(lt),T=Kt(((1-Be.y)/2*innerHeight-Math.max(innerHeight*.14,(Te("sheet").offsetTop+24)/2))/innerHeight,0,.55)),oa+=(T-oa)*(n?1:1-Math.exp(-5*e)),oa>.001?lt.setViewOffset(innerWidth,innerHeight,0,oa*innerHeight,innerWidth,innerHeight):lt.clearViewOffset(),lt.updateProjectionMatrix(),hs.position.copy(lt.position),cn.target.position.copy(nt).addScaledVector(yi,8),cn.position.copy(cn.target.position).add(Oe.set(...rt.K.sunP).normalize().multiplyScalar(90)),Te("streak").style.opacity=wt==="run"?Kt((F.v-42)/26,0,.7):0}var Ds=e=>(e=Kt(e,0,1),e*e*(3-2*e)),ci={p:Et(),axis:Et(),fwd:Et(),R:1,W:1};function Tr(e){let n=F.R,t=F.W;wn.set(F.n.x,F.n.y,F.n.z),F.ground||wn.set(F.n.x*.3,1,0).normalize(),os.set(Kt(F.vx/Math.max(12,F.v),-.5,.5)*.7+Xe.turn(F.d),0,-1).normalize(),bt.crossVectors(os,wn).normalize(),Oe.copy(wn),Be.crossVectors(bt,Oe).normalize(),ss.makeBasis(bt,Oe,Be),fi.setFromRotationMatrix(ss),e?Xt.quaternion.slerp(fi,1-Math.exp(-16*e)):Xt.quaternion.copy(fi);let a=Kt(cr(_a,0,30,.4,e),-.05,.07);Xt.position.copy(nt).addScaledVector(wn,Kt(fa.x,-.1,1)-n*a),Xt.scale.set(t*(1+a*.6),n*(1-a),n*(1+a*.5)),Xt.userData.spin.rotation.x=-F.spin+(e&&F.phase!=="over"?F.v/n*(Gt.STEP-Zn):0),ci.p.copy(nt).addScaledVector(wn,Math.max(0,fa.x)),ci.axis.copy(bt),ci.fwd.copy(Be).negate(),ci.R=n,ci.W=t;let r=F.d>Xe.len-230,o=Jt-dr<.34?Math.sin((Jt-dr)/.34*Math.PI):0;for(let l of Ln){let d=l.userData.c;if(d.state===0){let g=d.d-F.d;l.visible=d.ramp?g<300&&g>-34:r&&g>-30,l.castShadow=g<60,d.far&&l.visible&&(d.far=!1,En.setMatrixAt(d.i,op),En.instanceMatrix.needsUpdate=!0),(d.move||d.up)&&l.visible&&vs(l,d),o>0&&l.visible&&g>0&&g<34&&!l.userData.cap?(d.up=o*(1-g/40)*1.1,l.position.y+=d.up,l.rotateZ(d.up*(d.i%2?.16:-.16))):d.up=0,g>0&&g<d.ed+n+1.4&&e&&!l.userData.cap&&up(d)&&(si(l,Di(d)),On.add(l))}else d.state===1&&l.visible&&l.position.z>lt.position.z+12&&(l.visible=!1,On.delete(l),Ai(l));d.sign&&(d.sign.visible=d.state===0&&l.visible&&d.d>F.d&&d.d-F.d<170,d.sign.position.x=d.x)}F.loot.forEach((l,d)=>{vn.position.set(l.x,l.y,-l.d),vn.rotation.set(0,Jt*3+d*.35,0),vn.scale.setScalar(l.got?0:1),vn.updateMatrix(),rt.coins.setMatrixAt(d,vn.matrix)}),F.loot.length||(rt.coins.visible=!1),rt.coins.instanceMatrix.needsUpdate=!0;for(let l of rt.signs)l.material.color.set(F.tons>=l.userData.need?8257370:16729139);for(let l of F.walls)l.state||(l.sign.visible=l.d-F.d<170&&l.d>F.d);let s=0;if(e)for(let l of On){let d=l.userData,g=d.c;if(g.state>1){On.delete(l);continue}if(!d.out){let x=es(l,ci,e);g.state===1&&(pp(g,x),s=Math.max(s,(.14+g.K.h*.13+va(g)*.5)*(g.ramp?1:.6)*Ds(1-(Math.abs(x)-g.ed*.6)/(g.ed*.4+2))))}if((d.slam>0?ts(l,e)&&d.out:d.out)&&(On.delete(l),g.state===1&&(l.castShadow=!1,Math.random()<.1&&!va(g)&&l.visible))){let x=Math.random()<.5?1:-1;zn.push({m:l,c:g,v:Et(x*(6+Math.random()*4),8+Math.random()*4,-F.v*.6),w:Et(6+Math.random()*5,Ke(3),Ke(5)),hits:1,burn:0})}}cr(fa,s,55,.6,e);for(let l=zn.length-1;l>=0;l--){let d=zn[l],g=d.m;if(!g.userData.cap){zn.splice(l,1);continue}d.v.y-=25*e,g.position.addScaledVector(d.v,e);let x=d.w.length()*e;x>1e-5&&g.quaternion.premultiply(fi.setFromAxisAngle(Oe.copy(d.w).normalize(),x));let C=Xe.y(g.position.x,-g.position.z);if(!F.burst&&d.v.z<0&&-g.position.z>Xe.boss-1.5&&-g.position.z<Xe.boss+7&&Math.abs(g.position.x-Xe.endX)<8&&g.position.y<Xe.deckY+16&&(g.position.z=1.5-Xe.boss,d.v.z*=-.35,d.v.x+=Ke(5),F.clang||(F.clang=!0,Ie.clang()),$e.spark(g.position,10,12,Et(0,3,6))),C!=null&&g.position.y<C+.5&&g.position.y>C-7&&d.v.y<0){g.position.y=C+.5,d.hits++;let _=-d.v.y;if(d.v.y*=-.34,d.v.x*=.7,d.v.z*=.72,d.w.multiplyScalar(.62),_>5&&(nr(g,.5),$e.spark(g.position,7,9,Oe.copy(d.v).multiplyScalar(.5)),d.blow&&d.hits===1&&(d.burn=1.8,Ie.bang(.55),$e.fire(Be.copy(g.position),Oe.copy(d.v).multiplyScalar(.5).clone(),.9),d.v.y+=9)),_<2.5){zn.splice(l,1);continue}}d.burn>0&&e&&(d.burn-=e,Math.random()<.8&&$e.puff(Oe.copy(g.position).add(Be.set(Ke(1),.6,Ke(1))),Be.set(Ke(1),4,0).addScaledVector(d.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&$e.puff(Oe,Be.set(Ke(1),5,0).addScaledVector(d.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(g.position.z>lt.position.z+14||g.position.y<Xe.deckY-90||g.position.distanceToSquared(lt.position)<40)&&(g.visible=!1,zn.splice(l,1),Ai(g))}if(e&&F.ground&&F.phase==="run"&&F.v>10&&(Math.random()<.35&&$e.puff(Oe.copy(nt).addScaledVector(bt,(Math.random()<.5?-1:1)*t).addScaledVector(wn,-n+.3),Be.set(Ke(2),1.6,-F.v*.25),.5,.6,1.8,rt.K.snow?16777215:12167310,{a:.28}),Math.abs(F.steer)>.6&&Math.random()<.5&&$e.spark(Oe.copy(nt).addScaledVector(bt,-Math.sign(F.steer)*t).addScaledVector(wn,-n+.1),2,7,Be.set(0,2,-F.v*.4))),e&&F.boost&&F.fury>.4&&F.v>30&&F.phase!=="over")for(let l of[-1,1])$e.puff(Oe.copy(nt).addScaledVector(bt,l*t*1.05).addScaledVector(Be,n*.5),Qn.set(l*2+Ke(1.5),Ke(1.5)+1,-F.v*.55),.32,n*.55*F.fury,n*.5*F.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&$e.spark(Oe,1,8,Qn);if(e&&be.roll==="lava"&&Math.random()<.8&&$e.puff(Oe.copy(nt).addScaledVector(bt,Ke(t)).addScaledVector(wn,Ke(n)),Be.set(Ke(1),2,-F.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),gp(e),mp(e),Cn.update(e),e)for(let l of Ln){let d=l.userData.c;if(d.kind==="police"&&!d.state&&l.visible&&d.d-F.d<110&&(Jt>lr&&(lr=Jt+4,Ie.siren()),Math.random()<.16)){let g=Math.random()<.5?-1:1;$e.puff(Oe.set(d.x+g*.4,d.y+1.8,-d.d),Be.set(0,.5,-d.go*F.vmax*.36||0),.16,1.5,2,g<0?16719920:3174655,{add:1,a:.9})}}$e.update(e,Xe,lt.position),Lt.render(yt,lt)}function Tp(e){let n=tp.read();if(wt==="ready"&&(F.R+=(Rp()-F.R)*Math.min(1,e*10),F.W=F.R*F.wide,F.y=Xe.y(F.x,F.d)+F.R/F.n.y,Ui.set(F.x,F.y,-F.d)),wt==="run"||wt==="end")for(Zn+=e;Zn>=Gt.STEP;){Zn-=Gt.STEP,Ui.set(F.x,F.y,-F.d),F.step(us?us(F):n);for(let t of F.events)Ts(t);F.events.length=0}if(F.phase==="over"&&wt==="run"&&(_s+=e)>(F.burst?1.5:F.near?1:1.3)&&vp(),ua+=(F.tons-ua)*Math.min(1,e*9),Wn(Te("tn"),Math.round(ua)),wt==="run"){if(Wn(Te("purse"),Mn(be.coins+F.coins)),Wn(Te("cb"),F.combo>2?F.combo+" streak!":`${F.crushed} of ${F.total}`),F.crushed!==pa){pa=F.crushed;let t=Te("tb").firstChild,a=pa/F.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else Wn(Te("cb"),wt==="ready"?Xe.L.name||Fi.WORLDS[Xe.L.world]:"");Ie.roll(Math.abs(F.v),F.ground,F.R,1,wt==="run"&&F.phase!=="over",F.left!=null)}var Rp=()=>Math.min(4.6,1.5*(F.tons/12)**.34),us=null,Ea=0,la=0,Li=Math.min(2,devicePixelRatio||1);function Ap(e){Tp(e),nt.set(F.x,F.y,-F.d),wt!=="ready"&&nt.lerpVectors(Ui,Oe.copy(nt),Zn/Gt.STEP),Sr(e),Tr(e)}function Rr(e){if(Ii)return;requestAnimationFrame(Rr);let n=(e-Ea)/1e3;Ea=e;let t=Kt(n,0,.05);t<=0||(n>1/42&&n<.3?++la>50&&Li>1&&(Li=Math.max(1,Li-.25),la=0,Lt.setPixelRatio(Li)):la>0&&(la-=.5),Ap(t))}function Ar(){let e=innerWidth||1,n=innerHeight||1;Lt.setPixelRatio(Li),Lt.setSize(e,n,!1),lt.aspect=e/n,lt.updateProjectionMatrix(),F&&(Sr(0,!0),Tr(0))}function Is(e){e!==Ii&&(Ii=e,Ie.setPaused(e),Io(e),e?jn():(Ea=performance.now(),requestAnimationFrame(Rr)))}async function bp(){let e=Te("tons"),n=e.className,t=Te("cheer"),a=Te("hint").innerHTML,r=performance.now(),o=()=>new Promise(x=>{let C=setTimeout(x,80);requestAnimationFrame(()=>{clearTimeout(C),x()})});e.className="",Te("streak").style.opacity=.5,$a(Te("coins")),t.textContent="Boom!",t.className="go",await o(),await o();let s=Te("sheet"),l=["roll","levels"].map(x=>`<span>${mn[x]}9</span>`).join("");s.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${Ei(60,100)}<p class="count">60%</p><p class="chips">${l}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let x of s.querySelectorAll("i,s,.main"))x.style.animationDelay="0s";s.hidden=!1,qa(18);for(let x of Te("party").children)x.style.animationDelay="-.6s";let d=e.querySelector("i"),g=e.querySelectorAll("s");d.style.display="",d.style.width="2%",await o(),await o(),d.style.width="35%",g[0].classList.add("on"),Wn(Te("cb"),"8 streak!"),t.className="bad go";for(let x=0;x<14||performance.now()-r<350;x++){if(await o(),x===5){d.style.width="90%";for(let C of g)C.classList.add("on");t.className="mult go"}x===7&&(t.textContent="3 inches short!",t.className="bad long go"),x===10&&(t.className="long go"),Xt.userData.reach(x,F.R)}s.hidden=!0,s.textContent="",Te("party").textContent="",t.className="",t.textContent="",Te("coins").classList.remove("bump"),Te("streak").style.opacity=0,Te("tb").innerHTML=Ei(0,F.total),Wn(Te("cb"),Fi.WORLDS[Xe.L.world]),e.className=n,Te("hint").innerHTML=a}jt.onPause(()=>Is(!0));jt.onResume(()=>Is(!1));Ie.setEnabled(jt.audioOn());jt.onAudio(e=>Ie.setEnabled(e));addEventListener("resize",Ar);Ar();Lt.setClearColor(11130588);Lt.clear();jt.firstFrame();Promise.all([jt.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{be={...be,...e,up:{...be.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=be.t?Math.min(8,(Date.now()-be.t)/36e5):0,t=Math.floor(n*(20+be.lv*12+be.up.money*14));Go(),Ie.prepare(),$e=ns(yt),Cn=is(yt),mr(),hr(be.lv),Ar(),n>.25&&t>0&&(be.coins+=t,jn(),xa(),_r(),Mr(),xn(`Your scrapyard earned ${Mn(t)} coins`,"It keeps working while you are away")),await bp(),Ea=performance.now(),Ii||requestAnimationFrame(Rr),Te("loading").remove(),jt.ready()});Te("rolls").innerHTML=`${mn.roll}Rolls<i class="new" hidden></i>`;Te("levels").innerHTML=`${mn.levels}Levels`;Te("swipe").innerHTML=mn.hand;})();
