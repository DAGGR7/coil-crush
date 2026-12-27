(()=>{var Js=Object.create;var jr=Object.defineProperty;var el=Object.getOwnPropertyDescriptor;var tl=Object.getOwnPropertyNames;var nl=Object.getPrototypeOf,il=Object.prototype.hasOwnProperty;var al=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var rl=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of tl(n))!il.call(e,r)&&r!==t&&jr(e,r,{get:()=>n[r],enumerable:!(i=el(n,r))||i.enumerable});return e};var Qr=(e,n,t)=>(t=e!=null?Js(nl(e)):{},rl(n||!e||!e.__esModule?jr(t,"default",{value:e,enumerable:!0}):t,e));var Ia=al((eh,Jr)=>{Jr.exports=__three});var a=Qr(Ia(),1),u=Qr(Ia(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function So(){let e=null,n=!1,t=null,i=null;function r(s,o){i=e.requestAnimationFrame(r),t(s,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function ol(e){let n=new WeakMap;function t(d,T){let A=d.array,D=d.usage,v=A.byteLength,w=e.createBuffer();e.bindBuffer(T,w),e.bufferData(T,A,D),d.onUploadCallback();let h;if(A instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)h=e.HALF_FLOAT;else if(A instanceof Uint16Array)h=e.UNSIGNED_SHORT;else if(A instanceof Int16Array)h=e.SHORT;else if(A instanceof Uint32Array)h=e.UNSIGNED_INT;else if(A instanceof Int32Array)h=e.INT;else if(A instanceof Int8Array)h=e.BYTE;else if(A instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:w,type:h,bytesPerElement:A.BYTES_PER_ELEMENT,version:d.version,size:v}}function i(d,T,A){let D=T.array,v=T.updateRanges;if(e.bindBuffer(A,d),v.length===0)e.bufferSubData(A,0,D);else{v.sort(r);let w=0;for(let h=1;h<v.length;h++){let R=v[w],p=v[h];p.start<=R.start+R.count+1?R.count=Math.max(R.count,p.start+p.count-R.start):(++w,v[w]=p)}v.length=w+1;for(let h=0,R=v.length;h<R;h++){let p=v[h];e.bufferSubData(A,p.start*D.BYTES_PER_ELEMENT,D,p.start,p.count)}T.clearUpdateRanges()}T.onUploadCallback()}function r(d,T){return d.start-T.start}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function o(d){d.isInterleavedBufferAttribute&&(d=d.data);let T=n.get(d);T&&(e.deleteBuffer(T.buffer),n.delete(d))}function l(d,T){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let D=n.get(d);(!D||D.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let A=n.get(d);if(A===void 0)n.set(d,t(d,T));else if(A.version<d.version){if(A.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,d,T),A.version=d.version}}return{get:s,remove:o,update:l}}var sl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ll=`#ifdef USE_ALPHAHASH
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
#endif`,cl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ul=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pl=`#ifdef USE_AOMAP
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
#endif`,hl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ml=`#ifdef USE_BATCHING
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
#endif`,gl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_l=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ml=`#ifdef USE_IRIDESCENCE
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
#endif`,El=`#ifdef USE_BUMPMAP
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
#endif`,Sl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Al=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ll=`#define PI 3.141592653589793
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
} // validated`,Pl=`vec3 transformedNormal = objectNormal;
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
#endif`,Dl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Il=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ul=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ol=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Bl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gl=`#ifdef USE_ENVMAP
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
#endif`,kl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vl=`#ifdef USE_ENVMAP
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
#endif`,zl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ql=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yl=`#ifdef USE_GRADIENTMAP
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
}`,Kl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$l=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ql=`#ifdef USE_ANISOTROPY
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
#endif`,Jl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ec=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ic=`PhysicalMaterial material;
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
#endif`,ac=`uniform sampler2D dfgLUT;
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
}`,rc=`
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
#endif`,oc=`#if defined( RE_IndirectDiffuse )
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
#endif`,sc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gc=`#if defined( USE_POINTS_UV )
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
#endif`,_c=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mc=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ec=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sc=`#ifdef USE_MORPHTARGETS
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
#endif`,Tc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ac=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cc=`#ifdef USE_NORMALMAP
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
#endif`,Lc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ic=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xc=`float getShadowMask() {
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
}`,qc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yc=`#ifdef USE_SKINNING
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
#endif`,Kc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$c=`#ifdef USE_SKINNING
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
#endif`,Zc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#ifdef USE_TRANSMISSION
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`uniform float backgroundBlurriness;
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`#include <common>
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
}`,hf=`#if DEPTH_PACKING == 3200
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
}`,mf=`#define DISTANCE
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
}`,gf=`#define DISTANCE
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`uniform float scale;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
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
}`,Sf=`uniform vec3 diffuse;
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
}`,Tf=`#define LAMBERT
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
}`,Rf=`#define LAMBERT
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
}`,bf=`#define MATCAP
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
}`,Af=`#define MATCAP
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
}`,wf=`#define NORMAL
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
}`,yf=`#define NORMAL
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
}`,Cf=`#define PHONG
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
}`,Lf=`#define PHONG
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
}`,Pf=`#define STANDARD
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
}`,Df=`#define STANDARD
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
}`,If=`#define TOON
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
}`,Uf=`#define TOON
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
}`,Nf=`uniform float size;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,Hf=`uniform vec3 color;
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
}`,Bf=`uniform float rotation;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:sl,alphahash_pars_fragment:ll,alphamap_fragment:cl,alphamap_pars_fragment:fl,alphatest_fragment:dl,alphatest_pars_fragment:ul,aomap_fragment:pl,aomap_pars_fragment:hl,batching_pars_vertex:ml,batching_vertex:gl,begin_vertex:_l,beginnormal_vertex:vl,bsdfs:xl,iridescence_fragment:Ml,bumpmap_pars_fragment:El,clipping_planes_fragment:Sl,clipping_planes_pars_fragment:Tl,clipping_planes_pars_vertex:Rl,clipping_planes_vertex:bl,color_fragment:Al,color_pars_fragment:wl,color_pars_vertex:yl,color_vertex:Cl,common:Ll,defaultnormal_vertex:Pl,displacementmap_pars_vertex:Dl,displacementmap_vertex:Il,emissivemap_fragment:Ul,emissivemap_pars_fragment:Nl,colorspace_fragment:Fl,colorspace_pars_fragment:Ol,envmap_fragment:Hl,envmap_common_pars_fragment:Bl,envmap_pars_fragment:Gl,envmap_pars_vertex:kl,envmap_physical_pars_fragment:Ql,envmap_vertex:Vl,fog_vertex:zl,fog_pars_vertex:Wl,fog_fragment:Xl,fog_pars_fragment:ql,gradientmap_pars_fragment:Yl,lightmap_pars_fragment:Kl,lights_lambert_fragment:$l,lights_lambert_pars_fragment:Zl,lights_pars_begin:jl,lights_toon_fragment:Jl,lights_toon_pars_fragment:ec,lights_phong_fragment:tc,lights_phong_pars_fragment:nc,lights_physical_fragment:ic,lights_physical_pars_fragment:ac,lights_fragment_begin:rc,lights_fragment_maps:oc,lights_fragment_end:sc,lightprobes_pars_fragment:lc,logdepthbuf_fragment:cc,logdepthbuf_pars_fragment:fc,logdepthbuf_pars_vertex:dc,logdepthbuf_vertex:uc,map_fragment:pc,map_pars_fragment:hc,map_particle_fragment:mc,map_particle_pars_fragment:gc,metalnessmap_fragment:_c,metalnessmap_pars_fragment:vc,morphinstance_vertex:xc,morphcolor_vertex:Mc,morphnormal_vertex:Ec,morphtarget_pars_vertex:Sc,morphtarget_vertex:Tc,normal_fragment_begin:Rc,normal_fragment_maps:bc,normal_pars_fragment:Ac,normal_pars_vertex:wc,normal_vertex:yc,normalmap_pars_fragment:Cc,clearcoat_normal_fragment_begin:Lc,clearcoat_normal_fragment_maps:Pc,clearcoat_pars_fragment:Dc,iridescence_pars_fragment:Ic,opaque_fragment:Uc,packing:Nc,premultiplied_alpha_fragment:Fc,project_vertex:Oc,dithering_fragment:Hc,dithering_pars_fragment:Bc,roughnessmap_fragment:Gc,roughnessmap_pars_fragment:kc,shadowmap_pars_fragment:Vc,shadowmap_pars_vertex:zc,shadowmap_vertex:Wc,shadowmask_pars_fragment:Xc,skinbase_vertex:qc,skinning_pars_vertex:Yc,skinning_vertex:Kc,skinnormal_vertex:$c,specularmap_fragment:Zc,specularmap_pars_fragment:jc,tonemapping_fragment:Qc,tonemapping_pars_fragment:Jc,transmission_fragment:ef,transmission_pars_fragment:tf,uv_pars_fragment:nf,uv_pars_vertex:af,uv_vertex:rf,worldpos_vertex:of,background_vert:sf,background_frag:lf,backgroundCube_vert:cf,backgroundCube_frag:ff,cube_vert:df,cube_frag:uf,depth_vert:pf,depth_frag:hf,distance_vert:mf,distance_frag:gf,equirect_vert:_f,equirect_frag:vf,linedashed_vert:xf,linedashed_frag:Mf,meshbasic_vert:Ef,meshbasic_frag:Sf,meshlambert_vert:Tf,meshlambert_frag:Rf,meshmatcap_vert:bf,meshmatcap_frag:Af,meshnormal_vert:wf,meshnormal_frag:yf,meshphong_vert:Cf,meshphong_frag:Lf,meshphysical_vert:Pf,meshphysical_frag:Df,meshtoon_vert:If,meshtoon_frag:Uf,points_vert:Nf,points_frag:Ff,shadow_vert:Of,shadow_frag:Hf,sprite_vert:Bf,sprite_frag:Gf},Si=class extends a.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new a.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new a.BoxGeometry(5,5,5),s=new a.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,a.cloneUniforms)(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:a.BackSide,blending:a.NoBlending});s.uniforms.tEquirect.value=t;let o=new a.Mesh(r,s),l=t.minFilter;return t.minFilter===a.LinearMipmapLinearFilter&&(t.minFilter=a.LinearFilter),new a.CubeCamera(1,10,this).update(n,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){let s=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(s)}},Yi=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new a.CubeCamera(1,10,null),this._boxMesh=new a.Mesh(new a.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=to(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eo(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=n,s.activeMipmapLevel=t;let o=n.width>>t;n.viewport.set(0,0,o,o),s.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=to(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ki(e,n,t){return new Si(e,{minFilter:a.LinearMipmapLinearFilter,generateMipmaps:n,type:a.HalfFloatType,colorSpace:a.LinearSRGBColorSpace,depthBuffer:t})}function ai(e,n,t){return new a.ShaderMaterial({name:e,uniforms:n,vertexShader:Xe.cube_vert,fragmentShader:t,side:a.BackSide,blending:a.NoBlending,depthTest:!1,depthWrite:!1})}function eo(e){return ai(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function to(e){return ai(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kf=256,no=256,Vf=512,Fa=class{constructor(n){this._cubeMapGenerator=new Yi(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max((0,a.floorPowerOfTwo)(6/s),16),kf),l=Math.min(2*o,no),d=2/l,T=2/o,A=Math.max(Math.sqrt(Math.max(s*s-T*T/3-d*d/6,0)),.25*T);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ki(o,!1,!1),i.texture.minFilter=a.LinearFilter);let D=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=zf());let v=this._blurMaterial.uniforms;return v.envMap.value=D.texture,v.falloff.value=-.5/(A*A),v.level.value=Math.log2(D.width/l),v.sourceSize.value=l,v.radius.value=o>16?Math.ceil(4*A/d):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max((0,a.floorPowerOfTwo)(r),no),Vf);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ki(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function zf(){return ai("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new a.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new a.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new a.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new a.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new a.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new a.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new a.Matrix3},normalScale:{value:new a.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new a.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new a.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new a.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new a.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new a.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0},uvTransform:{value:new a.Matrix3}},sprite:{diffuse:{value:new a.Color(16777215)},opacity:{value:1},center:{value:new a.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new a.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new a.Matrix3},alphaTest:{value:0}}},wn={basic:{uniforms:(0,a.mergeUniforms)([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:(0,a.mergeUniforms)([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:(0,a.mergeUniforms)([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)},specular:{value:new a.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:(0,a.mergeUniforms)([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:(0,a.mergeUniforms)([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new a.Color(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:(0,a.mergeUniforms)([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:(0,a.mergeUniforms)([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:(0,a.mergeUniforms)([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:(0,a.mergeUniforms)([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:(0,a.mergeUniforms)([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:(0,a.mergeUniforms)([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new a.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new a.Matrix3}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:(0,a.mergeUniforms)([Me.common,Me.displacementmap,{referencePosition:{value:new a.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:(0,a.mergeUniforms)([Me.lights,Me.fog,{color:{value:new a.Color(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};wn.physical={uniforms:(0,a.mergeUniforms)([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new a.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new a.Matrix3},clearcoatNormalScale:{value:new a.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new a.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new a.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new a.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new a.Matrix3},sheen:{value:0},sheenColor:{value:new a.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new a.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new a.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new a.Matrix3},transmissionSamplerSize:{value:new a.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new a.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new a.Color(0)},specularColor:{value:new a.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new a.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new a.Matrix3},anisotropyVector:{value:new a.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new a.Matrix3}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Xi={r:0,b:0,g:0},Wf=new a.Matrix4,To=new a.Matrix3;To.set(-1,0,0,0,1,0,0,0,1);function Xf(e,n,t,i,r,s){let o=new a.Color(0),l=r===!0?0:1,d,T,A=null,D=0,v=null,w=new WeakMap,h=null;function R(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let c=b.mapping;(c===a.CubeReflectionMapping||c===a.CubeRefractionMapping||c===a.EquirectangularReflectionMapping||c===a.EquirectangularRefractionMapping)&&y.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(y):b=n.get(b)}return b}function p(y){let b=y.background,c=w.get(y);c===void 0&&(c={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){c.texture.removeEventListener("dispose",c.onTextureDispose),c.texture=null,c.renderTarget.dispose(),c.renderTarget=null}},w.set(y,c));let E=y.backgroundBlurriness;if(c.texture!==b||c.version!==b.pmremVersion||c.blurriness!==E){let g=b.image;if(!(g&&(b.isCubeTexture===!0?g.length===6&&g.includes(void 0)===!1:g.height>0)))return null;h===null&&(h=new Fa(e)),c.renderTarget=h.fromTexture(b,E,c.renderTarget),c.texture!==b&&(c.texture!==null&&c.texture.removeEventListener("dispose",c.onTextureDispose),b.addEventListener("dispose",c.onTextureDispose),c.texture=b),c.version=b.pmremVersion,c.blurriness=E}return c.renderTarget.texture}function f(y){let b=!1,c=R(y);c===null?C(o,l):c&&c.isColor&&(C(c,1),b=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(y,b){let c=R(b);c&&c.isCubeTexture?(T===void 0&&(T=new a.Mesh(new a.BoxGeometry(1,1,1),new a.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,a.cloneUniforms)(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:a.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),T.geometry.deleteAttribute("uv"),T.onBeforeRender=function(E,g,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(T.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(T)),T.material.uniforms.envMap.value=c,T.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,T.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,T.material.uniforms.backgroundRotation.value.setFromMatrix4(Wf.makeRotationFromEuler(b.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&T.material.uniforms.backgroundRotation.value.premultiply(To),T.material.toneMapped=a.ColorManagement.getTransfer(c.colorSpace)!==a.SRGBTransfer,(A!==c||D!==c.version||v!==e.toneMapping)&&(T.material.needsUpdate=!0,A=c,D=c.version,v=e.toneMapping),T.layers.enableAll(),y.unshift(T,T.geometry,T.material,0,0,null)):c&&c.isTexture&&(d===void 0&&(d=new a.Mesh(new a.PlaneGeometry(2,2),new a.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,a.cloneUniforms)(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:a.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=c,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=a.ColorManagement.getTransfer(c.colorSpace)!==a.SRGBTransfer,c.matrixAutoUpdate===!0&&c.updateMatrix(),d.material.uniforms.uvTransform.value.copy(c.matrix),(A!==c||D!==c.version||v!==e.toneMapping)&&(d.material.needsUpdate=!0,A=c,D=c.version,v=e.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function C(y,b){y.getRGB(Xi,(0,a.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Xi.r,Xi.g,Xi.b,b,s)}function S(){T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),w=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,C(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,C(o,l)},render:f,addToRenderList:m,dispose:S}}function qf(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=v(null),s=r,o=!1;function l(P,N,I,X,k){let z=!1,O=D(P,X,I,N);s!==O&&(s=O,T(s.object)),z=w(P,X,I,k),z&&h(P,X,I,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(P,N,I,X),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function d(){return e.createVertexArray()}function T(P){return e.bindVertexArray(P)}function A(P){return e.deleteVertexArray(P)}function D(P,N,I,X){let k=X.wireframe===!0,z=i[N.id];z===void 0&&(z={},i[N.id]=z);let O=P.isInstancedMesh===!0?P.id:0,Z=z[O];Z===void 0&&(Z={},z[O]=Z);let $=Z[I.id];$===void 0&&($={},Z[I.id]=$);let U=$[k];return U===void 0&&(U=v(d()),$[k]=U),U}function v(P){let N=[],I=[],X=[];for(let k=0;k<t;k++)N[k]=0,I[k]=0,X[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:X,object:P,attributes:{},index:null}}function w(P,N,I,X){let k=s.attributes,z=N.attributes,O=0,Z=I.getAttributes();for(let $ in Z)if(Z[$].location>=0){let B=k[$],q=z[$];if(q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;O++}return s.attributesNum!==O||s.index!==X}function h(P,N,I,X){let k={},z=N.attributes,O=0,Z=I.getAttributes();for(let $ in Z)if(Z[$].location>=0){let B=z[$];B===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(B=P.instanceColor));let q={};q.attribute=B,B&&B.data&&(q.data=B.data),k[$]=q,O++}s.attributes=k,s.attributesNum=O,s.index=X}function R(){let P=s.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function p(P){f(P,0)}function f(P,N){let I=s.newAttributes,X=s.enabledAttributes,k=s.attributeDivisors;I[P]=1,X[P]===0&&(e.enableVertexAttribArray(P),X[P]=1),k[P]!==N&&(e.vertexAttribDivisor(P,N),k[P]=N)}function m(){let P=s.newAttributes,N=s.enabledAttributes;for(let I=0,X=N.length;I<X;I++)N[I]!==P[I]&&(e.disableVertexAttribArray(I),N[I]=0)}function C(P,N,I,X,k,z,O){O===!0?e.vertexAttribIPointer(P,N,I,k,z):e.vertexAttribPointer(P,N,I,X,k,z)}function S(P,N,I,X){R();let k=X.attributes,z=I.getAttributes(),O=N.defaultAttributeValues;for(let Z in z){let $=z[Z];if($.location>=0){let U=k[Z];if(U===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let B=U.normalized,q=U.itemSize,ce=n.get(U);if(ce===void 0)continue;let G=ce.buffer,ie=ce.type,ge=ce.bytesPerElement,Pe=ie===e.INT||ie===e.UNSIGNED_INT||U.gpuType===a.IntType;if(U.isInterleavedBufferAttribute){let _e=U.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,At=U.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let He=0;He<$.locationSize;He++)f($.location+He,_e.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let He=0;He<$.locationSize;He++)p($.location+He);e.bindBuffer(e.ARRAY_BUFFER,G);for(let He=0;He<$.locationSize;He++)C($.location+He,q/$.locationSize,ie,B,Oe*ge,(At+q/$.locationSize*He)*ge,Pe)}else{if(U.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)f($.location+_e,U.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let _e=0;_e<$.locationSize;_e++)p($.location+_e);e.bindBuffer(e.ARRAY_BUFFER,G);for(let _e=0;_e<$.locationSize;_e++)C($.location+_e,q/$.locationSize,ie,B,q*ge,q/$.locationSize*_e*ge,Pe)}}else if(O!==void 0){let B=O[Z];if(B!==void 0)switch(B.length){case 2:e.vertexAttrib2fv($.location,B);break;case 3:e.vertexAttrib3fv($.location,B);break;case 4:e.vertexAttrib4fv($.location,B);break;default:e.vertexAttrib1fv($.location,B)}}}}m()}function y(){g();for(let P in i){let N=i[P];for(let I in N){let X=N[I];for(let k in X){let z=X[k];for(let O in z)A(z[O].object),delete z[O];delete X[k]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let I in N){let X=N[I];for(let k in X){let z=X[k];for(let O in z)A(z[O].object),delete z[O];delete X[k]}}delete i[P.id]}function c(P){for(let N in i){let I=i[N];for(let X in I){let k=I[X];if(k[P.id]===void 0)continue;let z=k[P.id];for(let O in z)A(z[O].object),delete z[O];delete k[P.id]}}}function E(P){for(let N in i){let I=i[N],X=P.isInstancedMesh===!0?P.id:0,k=I[X];if(k!==void 0){for(let z in k){let O=k[z];for(let Z in O)A(O[Z].object),delete O[Z];delete k[z]}delete I[X],Object.keys(I).length===0&&delete i[N]}}}function g(){_(),o=!0,s!==r&&(s=r,T(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:g,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:c,initAttributes:R,enableAttribute:p,disableUnusedAttributes:m}}function Yf(e,n,t){let i;function r(d){i=d}function s(d,T){e.drawArrays(i,d,T),t.update(T,i,1)}function o(d,T,A){A!==0&&(e.drawArraysInstanced(i,d,T,A),t.update(T,i,A))}function l(d,T,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,T,0,A);let v=0;for(let w=0;w<A;w++)v+=T[w];t.update(v,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function Kf(e,n,t,i){let r;function s(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let c=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(c){return!(c!==a.RGBAFormat&&i.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(c){let E=c===a.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(c!==a.UnsignedByteType&&c!==a.FloatType&&!E&&i.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function d(c){if(c==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let T=t.precision!==void 0?t.precision:"highp",A=d(T);A!==T&&((0,a.warn)("WebGLRenderer:",T,"not supported, using",A,"instead."),T=A);let D=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&D===!1;t.reversedDepthBuffer===!0&&D===!1&&(0,a.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&D===!0&&(0,a.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:d,textureFormatReadable:o,textureTypeReadable:l,precision:T,logarithmicDepthBuffer:v,reversedDepthBuffer:D,maxTextures:w,maxVertexTextures:h,maxTextureSize:R,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:m,maxVaryings:C,maxFragmentUniforms:S,maxSamples:y,samples:b}}function $f(e){let n=this,t=null,i=0,r=!1,s=!1,o=new a.Plane,l=new a.Matrix3,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(D,v){let w=D.length!==0||v||i!==0||r;return r=v,i=D.length,w},this.beginShadows=function(){s=!0,A(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(D,v){t=A(D,v,0)},this.setState=function(D,v,w){let h=D.clippingPlanes,R=D.clipIntersection,p=D.clipShadows,f=e.get(D);if(!r||h===null||h.length===0||s&&!p)s?A(null):T();else{let m=s?0:i,C=m*4,S=f.clippingState||null;d.value=S,S=A(h,v,C,w);for(let y=0;y!==C;++y)S[y]=t[y];f.clippingState=S,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=m}};function T(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(D,v,w,h){let R=D!==null?D.length:0,p=null;if(R!==0){if(p=d.value,h!==!0||p===null){let f=w+R*4,m=v.matrixWorldInverse;l.getNormalMatrix(m),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,S=w;C!==R;++C,S+=4)o.copy(D[C]).applyMatrix4(m,l),o.normal.toArray(p,S),p[S+3]=o.constant}d.value=p,d.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,p}}var io=256,Zf=3,jf=20,Ro=256,bo=16,Qf=3,Jf=new a.Vector3,ed=new a.Color,ii=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yi(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,s={}){let{size:o=256,position:l=Jf}=s,d=this._renderer;this._setSize(o);let T=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);let D=d.autoClear,v=d.autoClearColor,w=d.autoClearDepth,h=d.autoClearStencil,R=n.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,R===null&&(n.background=d.getClearColor(ed));let p=new a.CubeCamera(i,r,A);return p.position.copy(l),p.update(d,n),d.autoClear=D,d.autoClearColor=v,d.autoClearDepth=w,d.autoClearStencil=h,n.background=R,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(T,t)),this._applyPMREM(T),T}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(io,(0,a.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===a.CubeReflectionMapping||n.mapping===a.CubeRefractionMapping?this._setSize(n.image.length===0?io:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let n=this._cubeSize,t=Ki(n,!1,!1),i=Math.log2(n)-Zf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ki(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=td(),this._integrationMaterial=nd());let t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bo);for(let o=0;o<=i;o++){let l=e.lodToRoughness(o,i);if(o>i-Qf)s.roughness.value=l,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{let d=l>0?Math.log2(t)+.5*Math.log2(6/(Ro*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=d,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=id());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}};function td(){return ai("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ro}u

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
	`)}function nd(){return ai("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bo}},`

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
	`)}function id(){return ai("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jf}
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
	`)}function ad(e){let n=new WeakMap,t=new WeakMap,i=null;function r(v,w=!1){return v==null?null:w?o(v):s(v)}function s(v){if(v&&v.isTexture){let w=v.mapping;if(w===a.EquirectangularReflectionMapping||w===a.EquirectangularRefractionMapping)if(n.has(v)){let h=n.get(v).texture;return l(h,v.mapping)}else{let h=v.image;if(h&&h.height>0){let R=new Si(h.height);return R.fromEquirectangularTexture(e,v),n.set(v,R),v.addEventListener("dispose",T),l(R.texture,v.mapping)}else return null}}return v}function o(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){let w=v.mapping,h=w===a.EquirectangularReflectionMapping||w===a.EquirectangularRefractionMapping,R=w===a.CubeReflectionMapping||w===a.CubeRefractionMapping;if(h||R){let p=t.get(v),f=p!==void 0?p.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==f)return i===null&&(i=new ii(e)),p=h?i.fromEquirectangular(v,p):i.fromCubemap(v,p),p.texture.pmremVersion=v.pmremVersion,t.set(v,p),p.texture;if(p!==void 0)return p.texture;{let m=v.image;return h&&m&&m.height>0||R&&m&&d(m)?(i===null&&(i=new ii(e)),p=h?i.fromEquirectangular(v):i.fromCubemap(v),p.texture.pmremVersion=v.pmremVersion,t.set(v,p),v.addEventListener("dispose",A),p.texture):null}}}return v}function l(v,w){return w===a.EquirectangularReflectionMapping?v.mapping=a.CubeReflectionMapping:w===a.EquirectangularRefractionMapping&&(v.mapping=a.CubeRefractionMapping),v}function d(v){let w=0,h=6;for(let R=0;R<h;R++)v[R]!==void 0&&w++;return w===h}function T(v){let w=v.target;w.removeEventListener("dispose",T);let h=n.get(w);h!==void 0&&(n.delete(w),h.dispose())}function A(v){let w=v.target;w.removeEventListener("dispose",A);let h=t.get(w);h!==void 0&&(t.delete(w),h.dispose())}function D(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:D}}function rd(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&(0,a.warnOnce)("WebGLRenderer: "+i+" extension not supported."),r}}}function od(e,n,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(h=>delete r[h]);function l(h){d(h.target)}function d(h){h.index!==null&&n.remove(h.index);for(let p in h.attributes)n.remove(h.attributes[p]);h.removeEventListener("dispose",l),delete r[h.id],o.unregister(h);let R=s.get(h);R&&(n.remove(R),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function T(h,R){return r[R.id]!==void 0||(R.addEventListener("dispose",l),r[R.id]=new WeakRef(R),o.register(R,R.id,R),t.memory.geometries++),R}function A(h){let R=h.attributes;for(let p in R)n.update(R[p],e.ARRAY_BUFFER)}function D(h){let R=h.index,p=h.attributes.position,f=0;if(p===void 0)return;let m=R!==null?R.count:p.count-1,C=p.count>=65535?a.Uint32BufferAttribute:a.Uint16BufferAttribute,S=new C(Math.ceil(m/3)*6,1),y=S.array;if(R!==null){let c=R.array;f=R.version;for(let E=0,g=0;E<m;E+=3){let _=c[E+0],P=c[E+1],N=c[E+2];y[g++]=_,y[g++]=P,y[g++]=P,y[g++]=N,y[g++]=N,y[g++]=_}}else{f=p.version;for(let c=0,E=0;c<m;c+=3){let g=c+0,_=c+1,P=c+2;y[E++]=g,y[E++]=_,y[E++]=_,y[E++]=P,y[E++]=P,y[E++]=g}}S.version=f;let b=s.get(h);b&&n.remove(b),s.set(h,S)}function v(h){let R=s.get(h);if(R){let p=h.index;p!==null&&R.version<p.version&&D(h)}else D(h);return s.get(h)}function w(){for(let h in r){let R=r[h].deref();R!==void 0&&d(R)}}return{get:T,update:A,getWireframeAttribute:v,dispose:w}}function sd(e,n,t){let i;function r(D){i=D}let s,o;function l(D){s=D.type,o=D.bytesPerElement}function d(D,v){e.drawElements(i,v,s,D*o),t.update(v,i,1)}function T(D,v,w){w!==0&&(e.drawElementsInstanced(i,v,s,D*o,w),t.update(v,i,w))}function A(D,v,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,s,D,0,w);let R=0;for(let p=0;p<w;p++)R+=v[p];t.update(R,i,1)}this.setMode=r,this.setIndex=l,this.render=d,this.renderInstances=T,this.renderMultiDraw=A}function ld(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=l*(s/3);break;case e.LINES:t.lines+=l*(s/2);break;case e.LINE_STRIP:t.lines+=l*(s-1);break;case e.LINE_LOOP:t.lines+=l*s;break;case e.POINTS:t.points+=l*s;break;default:(0,a.error)("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cd(e,n,t){let i=new WeakMap,r=new a.Vector4;function s(o,l,d){let T=o.morphTargetInfluences,A=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,D=A!==void 0?A.length:0,v=i.get(l);if(v===void 0||v.count!==D){let g=function(){c.dispose(),i.delete(l),l.removeEventListener("dispose",g)};v!==void 0&&v.texture.dispose();let w=l.morphAttributes.position!==void 0,h=l.morphAttributes.normal!==void 0,R=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],m=l.morphAttributes.color||[],C=0;w===!0&&(C=1),h===!0&&(C=2),R===!0&&(C=3);let S=l.attributes.position.count*C,y=1;S>n.maxTextureSize&&(y=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);let b=new Float32Array(S*y*4*D),c=new a.DataArrayTexture(b,S,y,D);c.type=a.FloatType,c.needsUpdate=!0;let E=C*4;for(let _=0;_<D;_++){let P=p[_],N=f[_],I=m[_],X=S*y*4*_;for(let k=0;k<P.count;k++){let z=k*E;w===!0&&(r.fromBufferAttribute(P,k),b[X+z+0]=r.x,b[X+z+1]=r.y,b[X+z+2]=r.z,b[X+z+3]=0),h===!0&&(r.fromBufferAttribute(N,k),b[X+z+4]=r.x,b[X+z+5]=r.y,b[X+z+6]=r.z,b[X+z+7]=0),R===!0&&(r.fromBufferAttribute(I,k),b[X+z+8]=r.x,b[X+z+9]=r.y,b[X+z+10]=r.z,b[X+z+11]=I.itemSize===4?r.w:1)}}v={count:D,texture:c,size:new a.Vector2(S,y)},i.set(l,v),l.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)d.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let w=0;for(let R=0;R<T.length;R++)w+=T[R];let h=l.morphTargetsRelative?1:1-w;d.getUniforms().setValue(e,"morphTargetBaseInfluence",h),d.getUniforms().setValue(e,"morphTargetInfluences",T)}d.getUniforms().setValue(e,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}return{update:s}}function fd(e,n,t,i,r){let s=new WeakMap;function o(T){let A=r.render.frame,D=T.geometry,v=n.get(T,D);if(s.get(v)!==A&&(n.update(v),s.set(v,A)),T.isInstancedMesh&&(T.hasEventListener("dispose",d)===!1&&T.addEventListener("dispose",d),s.get(T)!==A&&(t.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&t.update(T.instanceColor,e.ARRAY_BUFFER),s.set(T,A))),T.isSkinnedMesh){let w=T.skeleton;s.get(w)!==A&&(w.update(),s.set(w,A))}return v}function l(){s=new WeakMap}function d(T){let A=T.target;A.removeEventListener("dispose",d),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:o,dispose:l}}var dd={[a.LinearToneMapping]:"LINEAR_TONE_MAPPING",[a.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[a.CineonToneMapping]:"CINEON_TONE_MAPPING",[a.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[a.AgXToneMapping]:"AGX_TONE_MAPPING",[a.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[a.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function ud(e,n,t,i,r,s){let o=new a.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,d=null,T=null,A=new a.BufferGeometry;A.setAttribute("position",new a.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new a.Float32BufferAttribute([0,2,0,0,2,0],2));let D=new a.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new a.Mesh(A,D),w=new a.OrthographicCamera(-1,1,1,-1,0,1),h=null,R=null,p=!1,f,m=null,C=[],S=!1,y=performance.now();this.setSize=function(b,c){o.setSize(b,c),l!==null&&l.setSize(b,c),d!==null&&d.setSize(b,c);for(let E=0;E<C.length;E++){let g=C[E];g.setSize&&g.setSize(b,c)}},this.setEffects=function(b){C=b,S=C.length>0&&C[0].isRenderPass===!0;let c=o.width,E=o.height;C.length>0&&l===null&&(l=new a.WebGLRenderTarget(c,E,{type:a.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),d=new a.WebGLRenderTarget(c,E,{type:a.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let g=r===!0&&C.some(_=>_.needsDepthTexture===!0);g!==(o.depthTexture!==null)&&(g===!0&&T===null&&(T=new a.DepthTexture(c,E),s===!0&&(T.format=a.DepthStencilFormat,T.type=a.UnsignedInt248Type)),o.dispose(),o.depthTexture=g?T:null,o.resolveDepthBuffer=g,o.storeMultisampledDepthBuffer=g);for(let _=0;_<C.length;_++){let P=C[_];P.setSize&&P.setSize(c,E),g&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(T)}},this.begin=function(b,c){if(p||b.toneMapping===a.NoToneMapping&&C.length===0)return!1;if(m=c,c!==null){let E=c.width,g=c.height;(o.width!==E||o.height!==g)&&this.setSize(E,g)}return S===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=a.NoToneMapping,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=f,p=!0;let c=performance.now(),E=(c-y)/1e3;y=c;let g=o,_=l;for(let P=0;P<C.length;P++){let N=C[P];N.enabled!==!1&&(N.render(b,_,g,E),N.needsSwap!==!1&&(g=_,_=_===l?d:l))}if(h!==b.outputColorSpace||R!==b.toneMapping){h=b.outputColorSpace,R=b.toneMapping,D.defines={},a.ColorManagement.getTransfer(h)===a.SRGBTransfer&&(D.defines.SRGB_TRANSFER="");let P=dd[R];P&&(D.defines[P]=""),D.needsUpdate=!0}D.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(m),b.render(v,w),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),T!==null&&T.dispose(),A.dispose(),D.dispose()}}var Ao=new a.Texture,wo=new a.DepthTexture(1,1),yo=new a.CubeDepthTexture(1),Co=new a.DataArrayTexture,Lo=new a.Data3DTexture,Po=new a.CubeTexture,ao=[],ro=[],oo=new Float32Array(16),so=new Float32Array(9),lo=new Float32Array(4);function ri(e,n,t){let i=e[0];if(i<=0||i>0)return e;let r=n*t,s=ao[r];if(s===void 0&&(s=new Float32Array(r),ao[r]=s),n!==0){i.toArray(s,0);for(let o=1,l=0;o!==n;++o)l+=t,e[o].toArray(s,l)}return s}function Dt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function It(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Zi(e,n){let t=ro[n];t===void 0&&(t=new Int32Array(n),ro[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function pd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function hd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2fv(this.addr,n),It(t,n)}}function md(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Dt(t,n))return;e.uniform3fv(this.addr,n),It(t,n)}}function gd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4fv(this.addr,n),It(t,n)}}function _d(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),It(t,n)}else{if(Dt(t,i))return;lo.set(i),e.uniformMatrix2fv(this.addr,!1,lo),It(t,i)}}function vd(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),It(t,n)}else{if(Dt(t,i))return;so.set(i),e.uniformMatrix3fv(this.addr,!1,so),It(t,i)}}function xd(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),It(t,n)}else{if(Dt(t,i))return;oo.set(i),e.uniformMatrix4fv(this.addr,!1,oo),It(t,i)}}function Md(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Ed(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2iv(this.addr,n),It(t,n)}}function Sd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Dt(t,n))return;e.uniform3iv(this.addr,n),It(t,n)}}function Td(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4iv(this.addr,n),It(t,n)}}function Rd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function bd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2uiv(this.addr,n),It(t,n)}}function Ad(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Dt(t,n))return;e.uniform3uiv(this.addr,n),It(t,n)}}function wd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4uiv(this.addr,n),It(t,n)}}function ji(e){return e.version===0&&(e.compareFunction=a.AlwaysCompare,e.needsUpdate=!0),e}function yd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?s=ji(wo):s=Ao,t.setTexture2D(n||s,r)}function Cd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Lo,r)}function Ld(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=ji(yo):s=Po,t.setTextureCube(n||s,r)}function Pd(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Co,r)}function Dd(e){switch(e){case 5126:return pd;case 35664:return hd;case 35665:return md;case 35666:return gd;case 35674:return _d;case 35675:return vd;case 35676:return xd;case 5124:case 35670:return Md;case 35667:case 35671:return Ed;case 35668:case 35672:return Sd;case 35669:case 35673:return Td;case 5125:return Rd;case 36294:return bd;case 36295:return Ad;case 36296:return wd;case 35678:case 36198:case 36298:case 36306:case 35682:return yd;case 35679:case 36299:case 36307:return Cd;case 35680:case 36300:case 36308:case 36293:return Ld;case 36289:case 36303:case 36311:case 36292:return Pd}}function Id(e,n){e.uniform1fv(this.addr,n)}function Ud(e,n){let t=ri(n,this.size,2);e.uniform2fv(this.addr,t)}function Nd(e,n){let t=ri(n,this.size,3);e.uniform3fv(this.addr,t)}function Fd(e,n){let t=ri(n,this.size,4);e.uniform4fv(this.addr,t)}function Od(e,n){let t=ri(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Hd(e,n){let t=ri(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Bd(e,n){let t=ri(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Gd(e,n){e.uniform1iv(this.addr,n)}function kd(e,n){e.uniform2iv(this.addr,n)}function Vd(e,n){e.uniform3iv(this.addr,n)}function zd(e,n){e.uniform4iv(this.addr,n)}function Wd(e,n){e.uniform1uiv(this.addr,n)}function Xd(e,n){e.uniform2uiv(this.addr,n)}function qd(e,n){e.uniform3uiv(this.addr,n)}function Yd(e,n){e.uniform4uiv(this.addr,n)}function Kd(e,n,t){let i=this.cache,r=n.length,s=Zi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));let o;this.type===e.SAMPLER_2D_SHADOW?o=ji(wo):o=Ao;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||o,s[l])}function $d(e,n,t){let i=this.cache,r=n.length,s=Zi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Lo,s[o])}function Zd(e,n,t){let i=this.cache,r=n.length,s=Zi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=ji(yo):o=Po;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||o,s[l])}function jd(e,n,t){let i=this.cache,r=n.length,s=Zi(t,r);Dt(i,s)||(e.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Co,s[o])}function Qd(e){switch(e){case 5126:return Id;case 35664:return Ud;case 35665:return Nd;case 35666:return Fd;case 35674:return Od;case 35675:return Hd;case 35676:return Bd;case 5124:case 35670:return Gd;case 35667:case 35671:return kd;case 35668:case 35672:return Vd;case 35669:case 35673:return zd;case 5125:return Wd;case 36294:return Xd;case 36295:return qd;case 36296:return Yd;case 35678:case 36198:case 36298:case 36306:case 35682:return Kd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return Zd;case 36289:case 36303:case 36311:case 36292:return jd}}var Oa=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dd(t.type)}},Ha=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qd(t.type)}},Ba=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(n,t[l.id],i)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function co(e,n){e.seq.push(n),e.map[n.id]=n}function Jd(e,n,t){let i=e.name,r=i.length;for(Ua.lastIndex=0;;){let s=Ua.exec(i),o=Ua.lastIndex,l=s[1],d=s[2]==="]",T=s[3];if(d&&(l=l|0),T===void 0||T==="["&&o+2===r){co(t,T===void 0?new Oa(l,e,n):new Ha(l,e,n));break}else{let D=t.map[l];D===void 0&&(D=new Ba(l),co(t,D)),t=D}}}var ni=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=n.getActiveUniform(t,o),d=n.getUniformLocation(t,l.name);Jd(l,d,this)}let r=[],s=[];for(let o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(n,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(n,i,r)}setOptional(n,t,i){let r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let s=0,o=t.length;s!==o;++s){let l=t[s],d=i[l.id];d.needsUpdate!==!1&&l.setValue(n,d.value,r)}}static seqWithValue(n,t){let i=[];for(let r=0,s=n.length;r!==s;++r){let o=n[r];o.id in t&&i.push(o)}return i}};function fo(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var eu=37297,tu=0;function nu(e,n){let t=e.split(`
`),i=[],r=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let o=r;o<s;o++){let l=o+1;i.push(`${l===n?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var uo=new a.Matrix3;function iu(e){a.ColorManagement._getMatrix(uo,a.ColorManagement.workingColorSpace,e);let n=`mat3( ${uo.elements.map(t=>t.toFixed(4))} )`;switch(a.ColorManagement.getTransfer(e)){case a.LinearTransfer:return[n,"LinearTransferOETF"];case a.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,a.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function po(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+nu(e.getShaderSource(n),l)}else return s}function au(e,n){let t=iu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ru={[a.LinearToneMapping]:"Linear",[a.ReinhardToneMapping]:"Reinhard",[a.CineonToneMapping]:"Cineon",[a.ACESFilmicToneMapping]:"ACESFilmic",[a.AgXToneMapping]:"AgX",[a.NeutralToneMapping]:"Neutral",[a.CustomToneMapping]:"Custom"};function ou(e,n){let t=ru[n];return t===void 0?((0,a.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qi=new a.Vector3;function su(){a.ColorManagement.getLuminanceCoefficients(qi);let e=qi.x.toFixed(4),n=qi.y.toFixed(4),t=qi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ei).join(`
`)}function cu(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function fu(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(n,r),o=s.name,l=1;s.type===e.FLOAT_MAT2&&(l=2),s.type===e.FLOAT_MAT3&&(l=3),s.type===e.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:e.getAttribLocation(n,o),locationSize:l}}return t}function Ei(e){return e!==""}function ho(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function mo(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var du=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(e){return e.replace(du,uu)}function uu(e,n){let t=Xe[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Ga(t)}var pu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function go(e){return e.replace(pu,hu)}function hu(e,n,t,i){let r="";for(let s=parseInt(n);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _o(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var mu={[a.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[a.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function gu(e){return mu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _u={[a.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function vu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":_u[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xu={[a.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[a.MixOperation]:"ENVMAP_BLENDING_MIX",[a.AddOperation]:"ENVMAP_BLENDING_ADD"};function Mu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":xu[e.combine]||"ENVMAP_BLENDING_NONE"}function Eu(e,n,t,i){let r=e.getContext(),s=t.defines,o=t.vertexShader,l=t.fragmentShader,d=gu(t),T=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=vu(t),D=Mu(t),v=lu(t),w=cu(s),h=r.createProgram(),R,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Ei).join(`
`),R.length>0&&(R+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Ei).join(`
`),p.length>0&&(p+=`
`)):(R=[_o(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ei).join(`
`),p=[_o(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+A:"",t.envMap?"#define "+D:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==a.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==a.NoToneMapping?Xe.tonemapping_pars_fragment:"",t.toneMapping!==a.NoToneMapping?ou("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,au("linearToOutputTexel",t.outputColorSpace),su(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ei).join(`
`)),o=Ga(o),o=ho(o,t),o=mo(o,t),l=Ga(l),l=ho(l,t),l=mo(l,t),o=go(o),l=go(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,R=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,p=["#define varying in",t.glslVersion===a.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===a.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let m=f+R+o,C=f+p+l,S=fo(r,r.VERTEX_SHADER,m),y=fo(r,r.FRAGMENT_SHADER,C);r.attachShader(h,S),r.attachShader(h,y),t.index0AttributeName!==void 0?r.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function b(_){if(e.debug.checkShaderErrors){let P=r.getProgramInfoLog(h)||"",N=r.getShaderInfoLog(S)||"",I=r.getShaderInfoLog(y)||"",X=P.trim(),k=N.trim(),z=I.trim(),O=!0,Z=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,h,S,y);else{let $=po(r,S,"vertex"),U=po(r,y,"fragment");(0,a.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+X+`
`+$+`
`+U)}else X!==""?(0,a.warn)("WebGLProgram: Program Info Log:",X):(k===""||z==="")&&(Z=!1);Z&&(_.diagnostics={runnable:O,programLog:X,vertexShader:{log:k,prefix:R},fragmentShader:{log:z,prefix:p}})}r.deleteShader(S),r.deleteShader(y),c=new ni(r,h),E=fu(r,h)}let c;this.getUniforms=function(){return c===void 0&&b(this),c};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(h,eu)),g},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tu++,this.cacheKey=n,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=y,this}var Su=0,ka=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new Va(n),t.set(n,i)),i}},Va=class{constructor(n){this.id=Su++,this.code=n,this.usedTimes=0}};function Tu(e){return e===a.RGFormat||e===a.RG11_EAC_Format||e===a.RED_GREEN_RGTC2_Format}function Ru(e,n,t,i,r,s){let o=new a.Layers,l=new ka,d=new Set,T=[],A=new Map,D=i.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(c){return d.add(c),c===0?"uv":`uv${c}`}function h(c,E,g,_,P,N){let I=_.fog,X=P.geometry,k=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?_.environment:null,z=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,O=n.get(c.envMap||k,z),Z=v[c.type],$=i.precision;c.precision!==null&&($=i.getMaxPrecision(c.precision),$!==c.precision&&(0,a.warn)("WebGLProgram.getParameters:",c.precision,"not supported, using",$,"instead."));let U=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,B=U!==void 0?U.length:0,q=0;X.morphAttributes.position!==void 0&&(q=1),X.morphAttributes.normal!==void 0&&(q=2),X.morphAttributes.color!==void 0&&(q=3);let ce,G,ie,ge;if(Z){let xe=wn[Z];ce=xe.vertexShader,G=xe.fragmentShader}else{ce=c.vertexShader,G=c.fragmentShader;let xe=l.getVertexShaderStage(c),We=l.getFragmentShaderStage(c);l.update(c,xe,We),ie=xe.id,ge=We.id}let Pe=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,He=!!c.map,Ye=!!c.matcap,ht=!!O,$e=ht&&O.isPMREMTexture===!0,Ht=!!c.aoMap,Et=!!c.lightMap,en=!!c.bumpMap&&c.wireframe===!1,mt=!!c.normalMap,fn=!!c.displacementMap,Bt=!!c.emissiveMap,Zt=!!c.metalnessMap,tn=!!c.roughnessMap,nn=c.anisotropy>0,W=c.clearcoat>0,an=c.diffuseRoughness>0,gt=c.dispersion>0,_t=c.retroreflectivity>0,de=c.iridescence>0,Lt=c.sheen>0,Ne=c.transmission>0,Ge=nn&&!!c.anisotropyMap,L=W&&!!c.clearcoatMap,x=W&&!!c.clearcoatNormalMap,Y=W&&!!c.clearcoatRoughnessMap,ae=an&&!!c.diffuseRoughnessMap,ne=de&&!!c.iridescenceMap,le=de&&!!c.iridescenceThicknessMap,ue=Lt&&!!c.sheenColorMap,ee=Lt&&!!c.sheenRoughnessMap,te=!!c.specularMap,fe=!!c.specularColorMap,be=!!c.specularIntensityMap,F=Ne&&!!c.transmissionMap,J=Ne&&!!c.thicknessMap,re=!!c.gradientMap,se=!!c.alphaMap,me=c.alphaTest>0,ve=!!c.alphaHash,Fe=!!c.extensions,oe=a.NoToneMapping;c.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(oe=e.toneMapping);let ze=$e?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Le={shaderID:Z,shaderType:c.type,shaderName:c.name,vertexShader:ce,fragmentShader:G,defines:c.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:$,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:a.ColorManagement.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:He,matcap:Ye,envMap:ht,envMapMode:ht&&O.mapping,envMapPMREM:$e,envMapMaxLod:$e?ze.length-1:null,envMapSize:$e?ze[0].width:null,aoMap:Ht,lightMap:Et,bumpMap:en,normalMap:mt,displacementMap:fn,emissiveMap:Bt,normalMapObjectSpace:mt&&c.normalMapType===a.ObjectSpaceNormalMap,normalMapTangentSpace:mt&&c.normalMapType===a.TangentSpaceNormalMap,packedNormalMap:mt&&c.normalMapType===a.TangentSpaceNormalMap&&Tu(c.normalMap.format),metalnessMap:Zt,roughnessMap:tn,anisotropy:nn,anisotropyMap:Ge,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:x,clearcoatRoughnessMap:Y,diffuseRoughness:an,diffuseRoughnessMap:ae,dispersion:gt,retroreflection:_t,iridescence:de,iridescenceMap:ne,iridescenceThicknessMap:le,sheen:Lt,sheenColorMap:ue,sheenRoughnessMap:ee,specularMap:te,specularColorMap:fe,specularIntensityMap:be,transmission:Ne,transmissionMap:F,thicknessMap:J,gradientMap:re,opaque:c.transparent===!1&&c.blending===a.NormalBlending&&c.alphaToCoverage===!1,alphaMap:se,alphaTest:me,alphaHash:ve,combine:c.combine,mapUv:He&&w(c.map.channel),aoMapUv:Ht&&w(c.aoMap.channel),lightMapUv:Et&&w(c.lightMap.channel),bumpMapUv:en&&w(c.bumpMap.channel),normalMapUv:mt&&w(c.normalMap.channel),displacementMapUv:fn&&w(c.displacementMap.channel),emissiveMapUv:Bt&&w(c.emissiveMap.channel),metalnessMapUv:Zt&&w(c.metalnessMap.channel),roughnessMapUv:tn&&w(c.roughnessMap.channel),anisotropyMapUv:Ge&&w(c.anisotropyMap.channel),clearcoatMapUv:L&&w(c.clearcoatMap.channel),clearcoatNormalMapUv:x&&w(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&w(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&w(c.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&w(c.iridescenceMap.channel),iridescenceThicknessMapUv:le&&w(c.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&w(c.sheenColorMap.channel),sheenRoughnessMapUv:ee&&w(c.sheenRoughnessMap.channel),specularMapUv:te&&w(c.specularMap.channel),specularColorMapUv:fe&&w(c.specularColorMap.channel),specularIntensityMapUv:be&&w(c.specularIntensityMap.channel),transmissionMapUv:F&&w(c.transmissionMap.channel),thicknessMapUv:J&&w(c.thicknessMap.channel),alphaMapUv:se&&w(c.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(mt||nn),vertexNormals:!!X.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!X.attributes.uv&&(He||se),fog:!!I,useFog:c.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||X.attributes.normal===void 0&&mt===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:D,reversedDepthBuffer:_e,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&g.length>0,shadowMapType:e.shadowMap.type,toneMapping:oe,decodeVideoTexture:He&&c.map.isVideoTexture===!0&&a.ColorManagement.getTransfer(c.map.colorSpace)===a.SRGBTransfer,decodeVideoTextureEmissive:Bt&&c.emissiveMap.isVideoTexture===!0&&a.ColorManagement.getTransfer(c.emissiveMap.colorSpace)===a.SRGBTransfer,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===a.DoubleSide,flipSided:c.side===a.BackSide,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:Fe&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&c.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return Le.vertexUv1s=d.has(1),Le.vertexUv2s=d.has(2),Le.vertexUv3s=d.has(3),d.clear(),Le}function R(c){let E=[];if(c.shaderID?E.push(c.shaderID):(E.push(c.customVertexShaderID),E.push(c.customFragmentShaderID)),c.defines!==void 0)for(let g in c.defines)E.push(g),E.push(c.defines[g]);return c.isRawShaderMaterial===!1&&(p(E,c),f(E,c)),E.push(c.customProgramCacheKey),E.join()}function p(c,E){c.push(E.precision),c.push(E.outputColorSpace),c.push(E.envMapMode),c.push(E.envMapPMREM),c.push(E.envMapMaxLod),c.push(E.envMapSize),c.push(E.mapUv),c.push(E.alphaMapUv),c.push(E.lightMapUv),c.push(E.aoMapUv),c.push(E.bumpMapUv),c.push(E.normalMapUv),c.push(E.displacementMapUv),c.push(E.emissiveMapUv),c.push(E.metalnessMapUv),c.push(E.roughnessMapUv),c.push(E.anisotropyMapUv),c.push(E.clearcoatMapUv),c.push(E.clearcoatNormalMapUv),c.push(E.clearcoatRoughnessMapUv),c.push(E.diffuseRoughnessMapUv),c.push(E.iridescenceMapUv),c.push(E.iridescenceThicknessMapUv),c.push(E.sheenColorMapUv),c.push(E.sheenRoughnessMapUv),c.push(E.specularMapUv),c.push(E.specularColorMapUv),c.push(E.specularIntensityMapUv),c.push(E.transmissionMapUv),c.push(E.thicknessMapUv),c.push(E.combine),c.push(E.fogExp2),c.push(E.sizeAttenuation),c.push(E.morphTargetsCount),c.push(E.numSunLights),c.push(E.numDirLights),c.push(E.numPointLights),c.push(E.numSpotLights),c.push(E.numSpotLightMaps),c.push(E.numHemiLights),c.push(E.numRectAreaLights),c.push(E.numSunLightShadows),c.push(E.numDirLightShadows),c.push(E.numPointLightShadows),c.push(E.numSpotLightShadows),c.push(E.numSpotLightShadowsWithMaps),c.push(E.numLightProbeGrids),c.push(E.shadowMapType),c.push(E.toneMapping),c.push(E.numClippingPlanes),c.push(E.numClipIntersection),c.push(E.depthPacking)}function f(c,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),c.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),c.push(o.mask)}function m(c){let E=v[c.type],g;if(E){let _=wn[E];g=a.UniformsUtils.clone(_.uniforms)}else g=c.uniforms;return g}function C(c,E){let g=A.get(E);return g!==void 0?++g.usedTimes:(g=new Eu(e,E,c,r),T.push(g),A.set(E,g)),g}function S(c){if(--c.usedTimes===0){let E=T.indexOf(c);T[E]=T[T.length-1],T.pop(),A.delete(c.cacheKey),c.destroy()}}function y(c){l.remove(c)}function b(){l.dispose()}return{getParameters:h,getProgramCacheKey:R,getUniforms:m,acquireProgram:C,releaseProgram:S,releaseShaderCache:y,programs:T,dispose:b}}function bu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function r(o,l,d){e.get(o)[l]=d}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:s}}function Au(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function vo(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function xo(){let e=[],n=0,t=[],i=[],r=[];function s(){n=0,t.length=0,i.length=0,r.length=0}function o(v){let w=0;return v.isInstancedMesh&&(w+=2),v.isSkinnedMesh&&(w+=1),w}function l(v,w,h,R,p,f){let m=e[n];return m===void 0?(m={id:v.id,object:v,geometry:w,material:h,materialVariant:o(v),groupOrder:R,renderOrder:v.renderOrder,z:p,group:f},e[n]=m):(m.id=v.id,m.object=v,m.geometry=w,m.material=h,m.materialVariant=o(v),m.groupOrder=R,m.renderOrder=v.renderOrder,m.z=p,m.group=f),n++,m}function d(v,w,h,R,p,f,m){m.reversedDepth===!0&&(p=-p);let C=l(v,w,h,R,p,f);h.transmission>0?i.push(C):h.transparent===!0?r.push(C):t.push(C)}function T(v,w,h,R,p,f){let m=l(v,w,h,R,p,f);h.transmission>0?i.unshift(m):h.transparent===!0?r.unshift(m):t.unshift(m)}function A(v,w){t.length>1&&t.sort(v||Au),i.length>1&&i.sort(w||vo),r.length>1&&r.sort(w||vo)}function D(){for(let v=n,w=e.length;v<w;v++){let h=e[v];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:d,unshift:T,finish:D,sort:A}}function wu(){let e=new WeakMap;function n(i,r){let s=e.get(i),o;return s===void 0?(o=new xo,e.set(i,[o])):r>=s.length?(o=new xo,s.push(o)):o=s[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function yu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new a.Vector3,color:new a.Color};break;case"SpotLight":t={position:new a.Vector3,direction:new a.Vector3,color:new a.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new a.Vector3,color:new a.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new a.Vector3,skyColor:new a.Color,groundColor:new a.Color};break;case"RectAreaLight":t={color:new a.Color,position:new a.Vector3,halfWidth:new a.Vector3,halfHeight:new a.Vector3};break}return e[n.id]=t,t}}}function Cu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new a.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Lu=0;function Pu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Du(e){let n=new yu,t=Cu(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new a.Vector3,s=new a.Matrix4,o=new a.Matrix4;function l(T){let A=0,D=0,v=0,w=0,h=0,R=0,p=0,f=0,m=0,C=0,S=0,y=0,b=0,c=0,E=0,g=0;T.sort(Pu);for(let P=0,N=T.length;P<N;P++){let I=T[P],X=I.color,k=I.intensity,z=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===a.RGFormat?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)A+=X.r*k,D+=X.g*k,v+=X.b*k;else if(I.isSunLight){let Z=n.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[h]=U,i.sunShadowMap[h]=O;let B=$.getViewportCount();for(let q=0;q<B;q++)i.sunShadowMatrix[R+q]=$.getMatrix(q),i.sunShadowCascade[R+q]=$._cascadeData[q];R+=B,h++}i.sun[w]=Z,w++}else if(I.isDirectionalLight){let Z=n.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=I.shadow.matrix,y++}i.directional[p]=Z,p++}else if(I.isSpotLight){let Z=n.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(X).multiplyScalar(k),Z.distance=z,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[m]=Z;let $=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,$.updateMatrices(I),I.castShadow&&g++),i.spotLightMatrix[m]=$.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,i.spotShadow[m]=U,i.spotShadowMap[m]=O,c++}m++}else if(I.isRectAreaLight){let Z=n.get(I);Z.color.copy(X).multiplyScalar(k),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[C]=Z,C++}else if(I.isPointLight){let Z=n.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let $=I.shadow,U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,U.shadowCameraNear=$.camera.near,U.shadowCameraFar=$.camera.far,i.pointShadow[f]=U,i.pointShadowMap[f]=O,i.pointShadowMatrix[f]=I.shadow.matrix,b++}i.point[f]=Z,f++}else if(I.isHemisphereLight){let Z=n.get(I);Z.skyColor.copy(I.color).multiplyScalar(k),Z.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[S]=Z,S++}}C>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=D,i.ambient[2]=v;let _=i.hash;(_.sunLength!==w||_.directionalLength!==p||_.pointLength!==f||_.spotLength!==m||_.rectAreaLength!==C||_.hemiLength!==S||_.numSunShadows!==h||_.numDirectionalShadows!==y||_.numPointShadows!==b||_.numSpotShadows!==c||_.numSpotMaps!==E)&&(i.sun.length=w,i.directional.length=p,i.spot.length=m,i.rectArea.length=C,i.point.length=f,i.hemi.length=S,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=R,i.sunShadowCascade.length=R,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=c,i.spotShadowMap.length=c,i.spotLightMatrix.length=c+E-g,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=g,_.sunLength=w,_.directionalLength=p,_.pointLength=f,_.spotLength=m,_.rectAreaLength=C,_.hemiLength=S,_.numSunShadows=h,_.numDirectionalShadows=y,_.numPointShadows=b,_.numSpotShadows=c,_.numSpotMaps=E,i.version=Lu++)}function d(T,A){let D=0,v=0,w=0,h=0,R=0,p=0,f=A.matrixWorldInverse;for(let m=0,C=T.length;m<C;m++){let S=T[m];if(S.isSunLight){let y=i.sun[D];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(f),D++}else if(S.isDirectionalLight){let y=i.directional[v];y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),v++}else if(S.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),h++}else if(S.isRectAreaLight){let y=i.rectArea[R];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),o.identity(),s.copy(S.matrixWorld),s.premultiply(f),o.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),R++}else if(S.isPointLight){let y=i.point[w];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(f),w++}else if(S.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(f),p++}}}return{setup:l,setupView:d,state:i}}function Mo(e){let n=new Du(e),t=[],i=[],r=[];function s(D){A.camera=D,t.length=0,i.length=0,r.length=0}function o(D){D.isLightProbeGrid?r.push(D):t.push(D)}function l(D){i.push(D)}function d(){n.setup(t),r.sort((D,v)=>D.priority-v.priority||D.id-v.id)}function T(D){n.setupView(t,D)}let A={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:A,setupLights:d,setupLightsView:T,pushLight:o,pushShadow:l}}function Iu(e){let n=new WeakMap;function t(r,s=0){let o=n.get(r),l;return o===void 0?(l=new Mo(e),n.set(r,[l])):s>=o.length?(l=new Mo(e),o.push(l)):l=o[s],l}function i(){n=new WeakMap}return{get:t,dispose:i}}var Uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nu=`uniform sampler2D shadow_pass;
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
}`,Fu=[new a.Vector3(1,0,0),new a.Vector3(-1,0,0),new a.Vector3(0,1,0),new a.Vector3(0,-1,0),new a.Vector3(0,0,1),new a.Vector3(0,0,-1)],Ou=[new a.Vector3(0,-1,0),new a.Vector3(0,-1,0),new a.Vector3(0,0,1),new a.Vector3(0,0,-1),new a.Vector3(0,-1,0),new a.Vector3(0,-1,0)],Eo=new a.Matrix4,Mi=new a.Vector3,Na=new a.Vector3;function Hu(e,n,t){let i=new a.Frustum,r=new a.Vector2,s=new a.Vector2,o=new a.Vector4,l=new a.MeshDepthMaterial,d=new a.MeshDistanceMaterial,T={},A=t.maxTextureSize,D={[a.FrontSide]:a.BackSide,[a.BackSide]:a.FrontSide,[a.DoubleSide]:a.DoubleSide},v=new a.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new a.Vector2},radius:{value:4}},vertexShader:Uu,fragmentShader:Nu}),w=v.clone();w.defines.HORIZONTAL_PASS=1;let h=new a.BufferGeometry;h.setAttribute("position",new a.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new a.Mesh(h,v),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a.PCFShadowMap;let f=this.type;this.render=function(b,c,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===a.PCFSoftShadowMap&&((0,a.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=a.PCFShadowMap);let g=e.getRenderTarget(),_=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),N=e.state;N.setBlending(a.NoBlending),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=f!==this.type;I&&c.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(k=>k.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,k=b.length;X<k;X++){let z=b[X],O=z.shadow;if(O===void 0){(0,a.warn)("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Z=O.getFrameExtents();r.multiply(Z),s.copy(O.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(s.x=Math.floor(A/Z.x),r.x=s.x*Z.x,O.mapSize.x=s.x),r.y>A&&(s.y=Math.floor(A/Z.y),r.y=s.y*Z.y,O.mapSize.y=s.y));let $=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=$,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===a.VSMShadowMap){if(z.isPointLight){(0,a.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new a.WebGLRenderTarget(r.x,r.y,{format:a.RGFormat,type:a.HalfFloatType,minFilter:a.LinearFilter,magFilter:a.LinearFilter,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new a.DepthTexture(r.x,r.y,a.FloatType),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=a.DepthFormat,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=a.NearestFilter,O.map.depthTexture.magFilter=a.NearestFilter}else z.isPointLight?(O.map=new Si(r.x),O.map.depthTexture=new a.CubeDepthTexture(r.x,a.UnsignedIntType)):(O.map=new a.WebGLRenderTarget(r.x,r.y),O.map.depthTexture=new a.DepthTexture(r.x,r.y,a.UnsignedIntType)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=a.DepthFormat,this.type===a.PCFShadowMap?(O.map.depthTexture.compareFunction=$?a.GreaterEqualCompare:a.LessEqualCompare,O.map.depthTexture.minFilter=a.LinearFilter,O.map.depthTexture.magFilter=a.LinearFilter):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=a.NearestFilter,O.map.depthTexture.magFilter=a.NearestFilter);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let U=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,E);let B=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let q=0;q<U;q++){let ce=O.getCamera(q);if(z.isPointLight){let G=O.camera,ie=O.matrix,ge=z.distance||G.far;ge!==G.far&&(G.far=ge,G.updateProjectionMatrix()),Mi.setFromMatrixPosition(z.matrixWorld),G.position.copy(Mi),Na.copy(G.position),Na.add(Fu[q]),G.up.copy(Ou[q]),G.lookAt(Na),G.updateMatrixWorld(),ie.makeTranslation(-Mi.x,-Mi.y,-Mi.z),Eo.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Eo,G.coordinateSystem,G.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,q),e.clear();else{q===0&&(e.setRenderTarget(O.map),e.clear());let G=O.getViewport(q);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),N.viewport(o)}i=O.getFrustum(q),S(c,E,ce,z,B,this.type)}O.isPointLightShadow!==!0&&this.type===a.VSMShadowMap&&m(O,E),O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(g,_,P)};function m(b,c){let E=n.update(R);v.defines.VSM_SAMPLES!==b.blurSamples&&(v.defines.VSM_SAMPLES=b.blurSamples,w.defines.VSM_SAMPLES=b.blurSamples,v.needsUpdate=!0,w.needsUpdate=!0),b.mapPass===null?b.mapPass=new a.WebGLRenderTarget(r.x,r.y,{format:a.RGFormat,type:a.HalfFloatType}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),v.uniforms.shadow_pass.value=b.map.depthTexture,v.uniforms.resolution.value.set(b.map.width,b.map.height),v.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(c,null,E,v,R,null),w.uniforms.shadow_pass.value=b.mapPass.texture,w.uniforms.resolution.value.set(b.map.width,b.map.height),w.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(c,null,E,w,R,null)}function C(b,c,E,g){let _=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)_=P;else if(_=E.isPointLight===!0?d:l,e.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let N=_.uuid,I=c.uuid,X=T[N];X===void 0&&(X={},T[N]=X);let k=X[I];k===void 0&&(k=_.clone(),X[I]=k,c.addEventListener("dispose",y)),_=k}if(_.visible=c.visible,_.wireframe=c.wireframe,g===a.VSMShadowMap?_.side=c.shadowSide!==null?c.shadowSide:c.side:_.side=c.shadowSide!==null?c.shadowSide:D[c.side],_.alphaMap=c.alphaMap,_.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,_.map=c.map,_.clipShadows=c.clipShadows,_.clippingPlanes=c.clippingPlanes,_.clipIntersection=c.clipIntersection,_.displacementMap=c.displacementMap,_.displacementScale=c.displacementScale,_.displacementBias=c.displacementBias,_.wireframeLinewidth=c.wireframeLinewidth,_.linewidth=c.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=e.properties.get(_);N.light=E}return _}function S(b,c,E,g,_,P){if(b.visible===!1)return;if(b.layers.test(_)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===a.VSMShadowMap)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let X=n.update(b),k=b.material;if(Array.isArray(k)){let z=X.groups;for(let O=0,Z=z.length;O<Z;O++){let $=z[O],U=k[$.materialIndex];if(U&&U.visible){let B=C(b,U,g,P);b.onBeforeShadow(e,b,c,E,X,B,$),e.renderBufferDirect(E,null,X,B,b,$),b.onAfterShadow(e,b,c,E,X,B,$)}}}else if(k.visible){let z=C(b,k,g,P);b.onBeforeShadow(e,b,c,E,X,z,null),e.renderBufferDirect(E,null,X,z,b,null),b.onAfterShadow(e,b,c,E,X,z,null)}}let I=b.children;for(let X=0,k=I.length;X<k;X++)S(I[X],c,E,g,_,P)}function y(b){b.target.removeEventListener("dispose",y);for(let E in T){let g=T[E],_=b.target.uuid;_ in g&&(g[_].dispose(),delete g[_])}}}function Bu(e,n){function t(){let F=!1,J=new a.Vector4,re=null,se=new a.Vector4(0,0,0,0);return{setMask:function(me){re!==me&&!F&&(e.colorMask(me,me,me,me),re=me)},setLocked:function(me){F=me},setClear:function(me,ve,Fe,oe,ze){ze===!0&&(me*=oe,ve*=oe,Fe*=oe),J.set(me,ve,Fe,oe),se.equals(J)===!1&&(e.clearColor(me,ve,Fe,oe),se.copy(J))},reset:function(){F=!1,re=null,se.set(-1,0,0,0)}}}function i(){let F=!1,J=!1,re=null,se=null,me=null;return{setReversed:function(ve){if(J!==ve){let Fe=n.get("EXT_clip_control");ve?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),J=ve;let oe=me;me=null,this.setClear(oe)}},getReversed:function(){return J},setTest:function(ve){ve?_e(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(ve){re!==ve&&!F&&(e.depthMask(ve),re=ve)},setFunc:function(ve){if(J&&(ve=a.ReversedDepthFuncs[ve]),se!==ve){switch(ve){case a.NeverDepth:e.depthFunc(e.NEVER);break;case a.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case a.LessDepth:e.depthFunc(e.LESS);break;case a.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case a.EqualDepth:e.depthFunc(e.EQUAL);break;case a.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case a.GreaterDepth:e.depthFunc(e.GREATER);break;case a.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=ve}},setLocked:function(ve){F=ve},setClear:function(ve){me!==ve&&(me=ve,J&&(ve=1-ve),e.clearDepth(ve))},reset:function(){F=!1,re=null,se=null,me=null,J=!1}}}function r(){let F=!1,J=null,re=null,se=null,me=null,ve=null,Fe=null,oe=null,ze=null;return{setTest:function(Le){F||(Le?_e(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(Le){J!==Le&&!F&&(e.stencilMask(Le),J=Le)},setFunc:function(Le,xe,We){(re!==Le||se!==xe||me!==We)&&(e.stencilFunc(Le,xe,We),re=Le,se=xe,me=We)},setOp:function(Le,xe,We){(ve!==Le||Fe!==xe||oe!==We)&&(e.stencilOp(Le,xe,We),ve=Le,Fe=xe,oe=We)},setLocked:function(Le){F=Le},setClear:function(Le){ze!==Le&&(e.clearStencil(Le),ze=Le)},reset:function(){F=!1,J=null,re=null,se=null,me=null,ve=null,Fe=null,oe=null,ze=null}}}let s=new t,o=new i,l=new r,d={},T=new WeakMap,A={},D={},v={},w=new WeakMap,h=[],R=null,p=!1,f=null,m=null,C=null,S=null,y=null,b=null,c=null,E=new a.Color(0,0,0),g=0,_=!1,P=null,N=null,I=null,X=null,k=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec($)[1]),O=Z>=1):$.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=Z>=2);let U=null,B={},q=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),G=new a.Vector4().fromArray(q),ie=new a.Vector4().fromArray(ce);function ge(F,J,re,se){let me=new Uint8Array(4),ve=e.createTexture();e.bindTexture(F,ve),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Fe=0;Fe<re;Fe++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(J,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,me):e.texImage2D(J+Fe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return ve}let Pe={};Pe[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),_e(e.DEPTH_TEST),o.setFunc(a.LessEqualDepth),mt(!1),fn(a.CullFaceBack),_e(e.CULL_FACE),Et(a.NoBlending);function _e(F){A[F]!==!0&&(e.enable(F),A[F]=!0)}function Oe(F){A[F]!==!1&&(e.disable(F),A[F]=!1)}function At(F,J){return F===e.FRAMEBUFFER?v[e.DRAW_FRAMEBUFFER]===J&&v[e.READ_FRAMEBUFFER]===J?!1:(e.bindFramebuffer(e.FRAMEBUFFER,J),v[e.DRAW_FRAMEBUFFER]=J,v[e.READ_FRAMEBUFFER]=J,!0):v[F]===J?!1:(e.bindFramebuffer(F,J),v[F]=J,!0)}function He(F){return F===e.FRAMEBUFFER&&(F=e.DRAW_FRAMEBUFFER),v[F]||null}function Ye(F,J){let re=h,se=!1;if(F){re=w.get(J),re===void 0&&(re=[],w.set(J,re));let me=F.textures;if(re.length!==me.length||re[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,Fe=me.length;ve<Fe;ve++)re[ve]=e.COLOR_ATTACHMENT0+ve;re.length=me.length,se=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,se=!0);se&&e.drawBuffers(re)}function ht(F){return R!==F?(e.useProgram(F),R=F,!0):!1}let $e={[a.AddEquation]:e.FUNC_ADD,[a.SubtractEquation]:e.FUNC_SUBTRACT,[a.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};$e[a.MinEquation]=e.MIN,$e[a.MaxEquation]=e.MAX;let Ht={[a.ZeroFactor]:e.ZERO,[a.OneFactor]:e.ONE,[a.SrcColorFactor]:e.SRC_COLOR,[a.SrcAlphaFactor]:e.SRC_ALPHA,[a.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[a.DstColorFactor]:e.DST_COLOR,[a.DstAlphaFactor]:e.DST_ALPHA,[a.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[a.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[a.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[a.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[a.ConstantColorFactor]:e.CONSTANT_COLOR,[a.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[a.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[a.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function Et(F,J,re,se,me,ve,Fe,oe,ze,Le){if(F===a.NoBlending){p===!0&&(Oe(e.BLEND),p=!1);return}if(p===!1&&(_e(e.BLEND),p=!0),F!==a.CustomBlending){if(F!==f||Le!==_){if((m!==a.AddEquation||y!==a.AddEquation)&&(e.blendEquation(e.FUNC_ADD),m=a.AddEquation,y=a.AddEquation),Le)switch(F){case a.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case a.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case a.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case a.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,a.error)("WebGLState: Invalid blending: ",F);break}else switch(F){case a.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case a.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case a.SubtractiveBlending:(0,a.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a.MultiplyBlending:(0,a.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,a.error)("WebGLState: Invalid blending: ",F);break}C=null,S=null,b=null,c=null,E.set(0,0,0),g=0,f=F,_=Le}return}me=me||J,ve=ve||re,Fe=Fe||se,(J!==m||me!==y)&&(e.blendEquationSeparate($e[J],$e[me]),m=J,y=me),(re!==C||se!==S||ve!==b||Fe!==c)&&(e.blendFuncSeparate(Ht[re],Ht[se],Ht[ve],Ht[Fe]),C=re,S=se,b=ve,c=Fe),(oe.equals(E)===!1||ze!==g)&&(e.blendColor(oe.r,oe.g,oe.b,ze),E.copy(oe),g=ze),f=F,_=!1}function en(F,J){F.side===a.DoubleSide?Oe(e.CULL_FACE):_e(e.CULL_FACE);let re=F.side===a.BackSide;J&&(re=!re),mt(re),F.blending===a.NormalBlending&&F.transparent===!1?Et(a.NoBlending):Et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let se=F.stencilWrite;l.setTest(se),se&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){P!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),P=F)}function fn(F){F!==a.CullFaceNone?(_e(e.CULL_FACE),F!==N&&(F===a.CullFaceBack?e.cullFace(e.BACK):F===a.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),N=F}function Bt(F){F!==I&&(O&&e.lineWidth(F),I=F)}function Zt(F,J,re){F?(_e(e.POLYGON_OFFSET_FILL),(X!==J||k!==re)&&(X=J,k=re,o.getReversed()&&(J=-J,re=-re),e.polygonOffset(J,re))):Oe(e.POLYGON_OFFSET_FILL)}function tn(F){F?_e(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function nn(F){F===void 0&&(F=e.TEXTURE0+z-1),U!==F&&(e.activeTexture(F),U=F)}function W(F,J,re){re===void 0&&(U===null?re=e.TEXTURE0+z-1:re=U);let se=B[re];se===void 0&&(se={type:void 0,texture:void 0},B[re]=se),(se.type!==F||se.texture!==J)&&(U!==re&&(e.activeTexture(re),U=re),e.bindTexture(F,J||Pe[F]),se.type=F,se.texture=J)}function an(){let F=B[U];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function gt(){try{e.compressedTexImage2D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function _t(){try{e.compressedTexImage3D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function de(){try{e.texSubImage2D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function Lt(){try{e.texSubImage3D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function L(){try{e.texStorage2D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function x(){try{e.texStorage3D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function Y(){try{e.texImage2D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function ae(){try{e.texImage3D(...arguments)}catch(F){(0,a.error)("WebGLState:",F)}}function ne(F){return D[F]!==void 0?D[F]:e.getParameter(F)}function le(F,J){D[F]!==J&&(e.pixelStorei(F,J),D[F]=J)}function ue(F){G.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),G.copy(F))}function ee(F){ie.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),ie.copy(F))}function te(F,J){let re=T.get(J);re===void 0&&(re=new WeakMap,T.set(J,re));let se=re.get(F);se===void 0&&(se=e.getUniformBlockIndex(J,F.name),e.uniformBlockBinding(J,se,se),re.set(F,se))}function fe(F,J,re){let me=T.get(J).get(F);d[me]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,re),d[me]=re)}function be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),A={},D={},U=null,B={},v={},d={},w=new WeakMap,h=[],R=null,p=!1,f=null,m=null,C=null,S=null,y=null,b=null,c=null,E=new a.Color(0,0,0),g=0,_=!1,P=null,N=null,I=null,X=null,k=null,G.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:_e,disable:Oe,bindFramebuffer:At,getBoundFramebuffer:He,drawBuffers:Ye,useProgram:ht,setBlending:Et,setMaterial:en,setFlipSided:mt,setCullFace:fn,setLineWidth:Bt,setPolygonOffset:Zt,setScissorTest:tn,activeTexture:nn,bindTexture:W,unbindTexture:an,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:Y,texImage3D:ae,pixelStorei:le,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:fe,texStorage2D:L,texStorage3D:x,texSubImage2D:de,texSubImage3D:Lt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ge,scissor:ue,viewport:ee,reset:be}}function Gu(e,n,t,i,r,s,o){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new a.Vector2,A=new WeakMap,D=new Set,v,w=new WeakMap,h=new Set,R=new FinalizationRegistry(L=>h.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,x){return p?new OffscreenCanvas(L,x):(0,a.createElementNS)("canvas")}function m(L,x,Y){let ae=1,ne=Ge(L);if((ne.width>Y||ne.height>Y)&&(ae=Y/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let le=Math.floor(ae*ne.width),ue=Math.floor(ae*ne.height);v===void 0&&(v=f(le,ue));let ee=x?f(le,ue):v;return ee.width=le,ee.height=ue,ee.getContext("2d").drawImage(L,0,0,le,ue),(0,a.warn)("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+le+"x"+ue+")."),ee}else return"data"in L&&(0,a.warn)("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function C(L){return L.type===a.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){e.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(L,x,Y,ae,ne,le=!1){if(L!==null){if(e[L]!==void 0)return e[L];(0,a.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue;ae&&(ue=n.get("EXT_texture_norm16"),ue||(0,a.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=x;if(x===e.RED&&(Y===e.FLOAT&&(ee=e.R32F),Y===e.HALF_FLOAT&&(ee=e.R16F),Y===e.UNSIGNED_BYTE&&(ee=e.R8),Y===e.UNSIGNED_SHORT&&ue&&(ee=ue.R16_EXT),Y===e.SHORT&&ue&&(ee=ue.R16_SNORM_EXT)),x===e.RED_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ee=e.R8UI),Y===e.UNSIGNED_SHORT&&(ee=e.R16UI),Y===e.UNSIGNED_INT&&(ee=e.R32UI),Y===e.BYTE&&(ee=e.R8I),Y===e.SHORT&&(ee=e.R16I),Y===e.INT&&(ee=e.R32I)),x===e.RG&&(Y===e.FLOAT&&(ee=e.RG32F),Y===e.HALF_FLOAT&&(ee=e.RG16F),Y===e.UNSIGNED_BYTE&&(ee=e.RG8),Y===e.UNSIGNED_SHORT&&ue&&(ee=ue.RG16_EXT),Y===e.SHORT&&ue&&(ee=ue.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ee=e.RG8UI),Y===e.UNSIGNED_SHORT&&(ee=e.RG16UI),Y===e.UNSIGNED_INT&&(ee=e.RG32UI),Y===e.BYTE&&(ee=e.RG8I),Y===e.SHORT&&(ee=e.RG16I),Y===e.INT&&(ee=e.RG32I)),x===e.RGB_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ee=e.RGB8UI),Y===e.UNSIGNED_SHORT&&(ee=e.RGB16UI),Y===e.UNSIGNED_INT&&(ee=e.RGB32UI),Y===e.BYTE&&(ee=e.RGB8I),Y===e.SHORT&&(ee=e.RGB16I),Y===e.INT&&(ee=e.RGB32I)),x===e.RGBA_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ee=e.RGBA8UI),Y===e.UNSIGNED_SHORT&&(ee=e.RGBA16UI),Y===e.UNSIGNED_INT&&(ee=e.RGBA32UI),Y===e.BYTE&&(ee=e.RGBA8I),Y===e.SHORT&&(ee=e.RGBA16I),Y===e.INT&&(ee=e.RGBA32I)),x===e.RGB&&(Y===e.UNSIGNED_SHORT&&ue&&(ee=ue.RGB16_EXT),Y===e.SHORT&&ue&&(ee=ue.RGB16_SNORM_EXT),Y===e.UNSIGNED_INT_5_9_9_9_REV&&(ee=e.RGB9_E5),Y===e.UNSIGNED_INT_10F_11F_11F_REV&&(ee=e.R11F_G11F_B10F)),x===e.RGBA){let te=le?a.LinearTransfer:a.ColorManagement.getTransfer(ne);Y===e.FLOAT&&(ee=e.RGBA32F),Y===e.HALF_FLOAT&&(ee=e.RGBA16F),Y===e.UNSIGNED_BYTE&&(ee=te===a.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),Y===e.UNSIGNED_SHORT&&ue&&(ee=ue.RGBA16_EXT),Y===e.SHORT&&ue&&(ee=ue.RGBA16_SNORM_EXT),Y===e.UNSIGNED_SHORT_4_4_4_4&&(ee=e.RGBA4),Y===e.UNSIGNED_SHORT_5_5_5_1&&(ee=e.RGB5_A1)}return(ee===e.R16F||ee===e.R32F||ee===e.RG16F||ee===e.RG32F||ee===e.RGBA16F||ee===e.RGBA32F)&&n.get("EXT_color_buffer_float"),ee}function c(L,x){let Y;return L?x===null||x===a.UnsignedIntType||x===a.UnsignedInt248Type?Y=e.DEPTH24_STENCIL8:x===a.FloatType?Y=e.DEPTH32F_STENCIL8:x===a.UnsignedShortType&&(Y=e.DEPTH24_STENCIL8,(0,a.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===a.UnsignedIntType||x===a.UnsignedInt248Type?Y=e.DEPTH_COMPONENT24:x===a.FloatType?Y=e.DEPTH_COMPONENT32F:x===a.UnsignedShortType&&(Y=e.DEPTH_COMPONENT16),Y}function E(L,x){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==a.NearestFilter&&L.minFilter!==a.LinearFilter?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function g(L){let x=new WeakRef(L);i.get(L).__ref=x,h.add(x),R.register(L,x,x)}function _(L){let x=i.get(L).__ref;x!==void 0&&(h.delete(x),R.unregister(x))}function P(L){I(L.target)}function N(L){X(L.target)}function I(L){L.removeEventListener("dispose",P),_(L),z(L),L.isVideoTexture&&A.delete(L),L.isHTMLTexture&&D.delete(L)}function X(L){L.removeEventListener("dispose",N),_(L),Z(L)}function k(){for(let L of h){let x=L.deref();x!==void 0&&(x.isRenderTarget===!0?X(x):I(x))}h.clear(),D.clear()}function z(L){let x=i.get(L);if(x.__webglInit===void 0)return;let Y=L.source,ae=w.get(Y);if(ae){let ne=ae[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(L),Object.keys(ae).length===0&&w.delete(Y)}i.remove(L)}function O(L){let x=i.get(L);e.deleteTexture(x.__webglTexture);let Y=L.source,ae=w.get(Y);delete ae[x.__cacheKey],o.memory.textures--}function Z(L){let x=i.get(L);x.__depthDisposeCallback&&x.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&I(Y),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let le=0;le<x.__webglFramebuffer[ne].length;le++)e.deleteFramebuffer(x.__webglFramebuffer[ne][le]);else e.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)e.deleteFramebuffer(x.__webglFramebuffer[ne]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ae=L.textures;for(let ne=0,le=ae.length;ne<le;ne++){let ue=i.get(ae[ne]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ae[ne])}i.remove(L)}let $=0;function U(){$=0}function B(){return $}function q(L){$=L}function ce(){let L=$;return L>=r.maxTextures&&(0,a.warn)("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,L}function G(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.mipmapsAutoUpdate),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function ie(L,x){let Y=i.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ae=L.image;if(ae===null)(0,a.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)(0,a.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Y,L,x);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,Y.__webglTexture,e.TEXTURE0+x)}function ge(L,x){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Et(Y,L,x);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,Y.__webglTexture,e.TEXTURE0+x)}function Pe(L,x){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Et(Y,L,x);return}t.bindTexture(e.TEXTURE_3D,Y.__webglTexture,e.TEXTURE0+x)}function _e(L,x){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){en(Y,L,x);return}t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture,e.TEXTURE0+x)}let Oe={[a.RepeatWrapping]:e.REPEAT,[a.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[a.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},At={[a.NearestFilter]:e.NEAREST,[a.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[a.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[a.LinearFilter]:e.LINEAR,[a.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[a.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},He={[a.NeverCompare]:e.NEVER,[a.AlwaysCompare]:e.ALWAYS,[a.LessCompare]:e.LESS,[a.LessEqualCompare]:e.LEQUAL,[a.EqualCompare]:e.EQUAL,[a.GreaterEqualCompare]:e.GEQUAL,[a.GreaterCompare]:e.GREATER,[a.NotEqualCompare]:e.NOTEQUAL};function Ye(L,x){let Y=x.magFilter,ae=x.minFilter;if(x.type===a.FloatType&&x.format!==a.DepthFormat&&x.format!==a.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((Y!==a.NearestFilter||ae!==a.NearestFilter&&ae!==a.NearestMipmapNearestFilter)&&(0,a.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=a.NearestFilter,ae=ae!==a.NearestFilter&&ae!==a.LinearFilter&&x.mipmaps.length>0?a.NearestMipmapNearestFilter:a.NearestFilter),e.texParameteri(L,e.TEXTURE_WRAP_S,Oe[x.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Oe[x.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Oe[x.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,At[Y]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,At[ae]),x.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,He[x.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===a.NearestFilter||x.minFilter!==a.NearestMipmapLinearFilter&&x.minFilter!==a.LinearMipmapLinearFilter||x.type===a.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let ne=n.get("EXT_texture_filter_anisotropic");e.texParameterf(L,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ht(L,x){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",P),g(x));let ae=x.source,ne=w.get(ae);ne===void 0&&(ne={},w.set(ae,ne));let le=G(x);if(le!==L.__cacheKey){ne[le]===void 0&&(ne[le]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ne[le].usedTimes++;let ue=ne[L.__cacheKey];ue!==void 0&&(ne[L.__cacheKey].usedTimes--,ue.usedTimes===0&&O(x)),L.__cacheKey=le,L.__webglTexture=ne[le].texture}return Y}function $e(L,x,Y){return Math.floor(Math.floor(L/Y)/x)}function Ht(L,x,Y,ae){let le=L.updateRanges;if(le.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,Y,ae,x.data);else{le.sort((be,F)=>be.start-F.start);let ue=0;for(let be=1;be<le.length;be++){let F=le[ue],J=le[be],re=F.start+F.count,se=$e(J.start,x.width,4),me=$e(F.start,x.width,4);J.start<=re+1&&se===me&&$e(J.start+J.count-1,x.width,4)===se?F.count=Math.max(F.count,J.start+J.count-F.start):(++ue,le[ue]=J)}le.length=ue+1;let ee=t.getParameter(e.UNPACK_ROW_LENGTH),te=t.getParameter(e.UNPACK_SKIP_PIXELS),fe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let be=0,F=le.length;be<F;be++){let J=le[be],re=Math.floor(J.start/4),se=Math.ceil(J.count/4),me=re%x.width,ve=Math.floor(re/x.width),Fe=se,oe=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,me),t.pixelStorei(e.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(e.TEXTURE_2D,0,me,ve,Fe,oe,Y,ae,x.data)}L.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,ee),t.pixelStorei(e.UNPACK_SKIP_PIXELS,te),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Et(L,x,Y){let ae=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=e.TEXTURE_3D);let ne=ht(L,x),le=x.source;t.bindTexture(ae,L.__webglTexture,e.TEXTURE0+Y);let ue=i.get(le);if(le.version!==ue.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+Y),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=a.ColorManagement.getPrimaries(a.ColorManagement.workingColorSpace),ze=x.colorSpace===a.NoColorSpace?null:a.ColorManagement.getPrimaries(x.colorSpace),Le=x.colorSpace===a.NoColorSpace||oe===ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let te=m(x.image,!1,r.maxTextureSize);te=Ne(x,te);let fe=s.convert(x.format,x.colorSpace),be=s.convert(x.type),F=b(x.internalFormat,fe,be,x.normalized,x.colorSpace,x.isVideoTexture);Ye(ae,x);let J,re=x.mipmaps,se=x.isVideoTexture!==!0,me=ue.__version===void 0||ne===!0,ve=le.dataReady,Fe=E(x,te);if(x.isDepthTexture)F=c(x.format===a.DepthStencilFormat,x.type),me&&(se?t.texStorage2D(e.TEXTURE_2D,1,F,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,F,te.width,te.height,0,fe,be,null));else if(x.isDataTexture)if(re.length>0){se&&me&&t.texStorage2D(e.TEXTURE_2D,Fe,F,re[0].width,re[0].height);for(let oe=0,ze=re.length;oe<ze;oe++)J=re[oe],se?ve&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,J.width,J.height,fe,be,J.data):t.texImage2D(e.TEXTURE_2D,oe,F,J.width,J.height,0,fe,be,J.data);x.generateMipmaps=!1}else se?(me&&t.texStorage2D(e.TEXTURE_2D,Fe,F,te.width,te.height),ve&&Ht(x,te,fe,be)):t.texImage2D(e.TEXTURE_2D,0,F,te.width,te.height,0,fe,be,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){se&&me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,F,re[0].width,re[0].height,te.depth);for(let oe=0,ze=re.length;oe<ze;oe++)if(J=re[oe],x.format!==a.RGBAFormat)if(fe!==null)if(se){if(ve)if(x.layerUpdates.size>0){let Le=(0,a.getByteLength)(J.width,J.height,x.format,x.type);for(let xe of x.layerUpdates){let We=J.data.subarray(xe*Le/J.data.BYTES_PER_ELEMENT,(xe+1)*Le/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,xe,J.width,J.height,1,fe,We)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,te.depth,fe,J.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,F,J.width,J.height,te.depth,0,J.data,0,0);else(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ve&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,te.depth,fe,be,J.data):t.texImage3D(e.TEXTURE_2D_ARRAY,oe,F,J.width,J.height,te.depth,0,fe,be,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{se&&me&&t.texStorage2D(e.TEXTURE_2D,Fe,F,re[0].width,re[0].height);for(let oe=0,ze=re.length;oe<ze;oe++)J=re[oe],x.format!==a.RGBAFormat?fe!==null?se?ve&&t.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(e.TEXTURE_2D,oe,F,J.width,J.height,0,J.data):(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ve&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,J.width,J.height,fe,be,J.data):t.texImage2D(e.TEXTURE_2D,oe,F,J.width,J.height,0,fe,be,J.data)}else if(x.isDataArrayTexture)if(se){if(me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,F,te.width,te.height,te.depth),ve)if(x.layerUpdates.size>0){let oe=(0,a.getByteLength)(te.width,te.height,x.format,x.type);for(let ze of x.layerUpdates){let Le=te.data.subarray(ze*oe/te.data.BYTES_PER_ELEMENT,(ze+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ze,te.width,te.height,1,fe,be,Le)}x.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,be,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,F,te.width,te.height,te.depth,0,fe,be,te.data);else if(x.isData3DTexture)se?(me&&t.texStorage3D(e.TEXTURE_3D,Fe,F,te.width,te.height,te.depth),ve&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,be,te.data)):t.texImage3D(e.TEXTURE_3D,0,F,te.width,te.height,te.depth,0,fe,be,te.data);else if(x.isFramebufferTexture){if(me)if(se)t.texStorage2D(e.TEXTURE_2D,Fe,F,te.width,te.height);else{let oe=te.width,ze=te.height;for(let Le=0;Le<Fe;Le++)t.texImage2D(e.TEXTURE_2D,Le,F,oe,ze,0,fe,be,null),oe>>=1,ze>>=1}}else if(x.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let oe=e.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==oe){oe.appendChild(te),D.add(x),oe.onpaint=We=>{let Ct=We.changedElements;for(let dn of D)Ct.includes(dn.image)&&(dn.needsUpdate=!0)},oe.requestPaint();return}let ze;try{ze=oe.getElementImageDefaultSize(te)}catch(We){if(We.name!=="InvalidStateError")throw We;oe.requestPaint();return}let Le=Math.ceil(ze.width),xe=Math.ceil(ze.height);if(Le===0||xe===0)return;(me||L.__width!==Le||L.__height!==xe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Le,xe,0,e.RGBA,e.UNSIGNED_BYTE,null),L.__width=Le,L.__height=xe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Le,height:xe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(se&&me){let oe=Ge(re[0]);t.texStorage2D(e.TEXTURE_2D,Fe,F,oe.width,oe.height)}for(let oe=0,ze=re.length;oe<ze;oe++)J=re[oe],se?ve&&t.texSubImage2D(e.TEXTURE_2D,oe,0,0,fe,be,J):t.texImage2D(e.TEXTURE_2D,oe,F,fe,be,J);x.generateMipmaps=!1}else if(se){if(me){let oe=Ge(te);t.texStorage2D(e.TEXTURE_2D,Fe,F,oe.width,oe.height)}ve&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,be,te)}else t.texImage2D(e.TEXTURE_2D,0,F,fe,be,te);C(x)&&x.mipmapsAutoUpdate===!0&&S(ae),ue.__version=le.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function en(L,x,Y){if(x.image.length!==6)return;let ae=ht(L,x),ne=x.source;t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+Y);let le=i.get(ne);if(ne.version!==le.__version||ae===!0){t.activeTexture(e.TEXTURE0+Y);let ue=a.ColorManagement.getPrimaries(a.ColorManagement.workingColorSpace),ee=x.colorSpace===a.NoColorSpace?null:a.ColorManagement.getPrimaries(x.colorSpace),te=x.colorSpace===a.NoColorSpace||ue===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,be=x.image[0]&&x.image[0].isDataTexture,F=[];for(let xe=0;xe<6;xe++)!fe&&!be?F[xe]=m(x.image[xe],!0,r.maxCubemapSize):F[xe]=be?x.image[xe].image:x.image[xe],F[xe]=Ne(x,F[xe]);let J=F[0],re=s.convert(x.format,x.colorSpace),se=s.convert(x.type),me=b(x.internalFormat,re,se,x.normalized,x.colorSpace),ve=x.isVideoTexture!==!0,Fe=le.__version===void 0||ae===!0,oe=ne.dataReady,ze=E(x,J);Ye(e.TEXTURE_CUBE_MAP,x);let Le;if(x.isDepthTexture){if(me=c(x.format===a.DepthStencilFormat,x.type),Fe)if(ve)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,J.width,J.height,0,re,se,null)}else if(fe){ve&&Fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ze,me,J.width,J.height);for(let xe=0;xe<6;xe++){Le=F[xe].mipmaps;for(let We=0;We<Le.length;We++){let Ct=Le[We];x.format!==a.RGBAFormat?re!==null?ve?oe&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,Ct.width,Ct.height,re,Ct.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,me,Ct.width,Ct.height,0,Ct.data):(0,a.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,Ct.width,Ct.height,re,se,Ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,me,Ct.width,Ct.height,0,re,se,Ct.data)}}}else{if(Le=x.mipmaps,ve&&Fe){Le.length>0&&ze++;let xe=Ge(F[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ze,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(be){ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,F[xe].width,F[xe].height,re,se,F[xe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,F[xe].width,F[xe].height,0,re,se,F[xe].data);for(let We=0;We<Le.length;We++){let dn=Le[We].image[xe].image;ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,dn.width,dn.height,re,se,dn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,me,dn.width,dn.height,0,re,se,dn.data)}}else{ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,re,se,F[xe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,re,se,F[xe]);for(let We=0;We<Le.length;We++){let Ct=Le[We];ve?oe&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,re,se,Ct.image[xe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,me,re,se,Ct.image[xe])}}}C(x)&&x.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),le.__version=ne.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function mt(L,x,Y,ae,ne,le){let ue=s.convert(Y.format,Y.colorSpace),ee=s.convert(Y.type),te=b(Y.internalFormat,ue,ee,Y.normalized,Y.colorSpace),fe=i.get(x),be=i.get(Y);if(be.__renderTarget=x,!fe.__hasExternalTextures){let F=Math.max(1,x.width>>le),J=Math.max(1,x.height>>le);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,le,te,F,J,x.depth,0,ue,ee,null):t.texImage2D(ne,le,te,F,J,0,ue,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,L),de(x)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,ne,be.__webglTexture,0,_t(x)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,ne,be.__webglTexture,le),t.bindFramebuffer(e.FRAMEBUFFER,null)}function fn(L,x,Y){if(e.bindRenderbuffer(e.RENDERBUFFER,L),x.depthBuffer){let ae=x.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,le=c(x.stencilBuffer,ne),ue=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(x)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(x),le,x.width,x.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(x),le,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,le,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,L)}else{let ae=x.textures;for(let ne=0;ne<ae.length;ne++){let le=ae[ne],ue=s.convert(le.format,le.colorSpace),ee=s.convert(le.type),te=b(le.internalFormat,ue,ee,le.normalized,le.colorSpace);de(x)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(x),te,x.width,x.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(x),te,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,te,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(L,x,Y){let ae=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(x.depthTexture);ne.__renderTarget=x;let le=ae?x.depthTexture.image[0]:x.depthTexture.image;(!ne.__webglTexture||le.width!==x.width||le.height!==x.height)&&(le.width=x.width,le.height=x.height,x.depthTexture.needsUpdate=!0),ae?_e(x.depthTexture,0):ie(x.depthTexture,0);let ue=ne.__webglTexture,ee=_t(x),te=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+Y:e.TEXTURE_2D,fe=x.depthTexture.format===a.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===a.DepthFormat)de(x)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,te,ue,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,fe,te,ue,0);else if(x.depthTexture.format===a.DepthStencilFormat)de(x)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,te,ue,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,fe,te,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(L){let x=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){let ae=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ae){let ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=ae}if(L.depthTexture&&!x.__autoAllocateDepthBuffer)if(Y)for(let ae=0;ae<6;ae++)Bt(x.__webglFramebuffer[ae],L,ae);else L.texture.mipmaps.length>0?Bt(x.__webglFramebuffer[0],L,0):Bt(x.__webglFramebuffer,L,0);else if(Y){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]===void 0)x.__webglDepthbuffer[ae]=e.createRenderbuffer(),fn(x.__webglDepthbuffer[ae],L,!1);else{let ne=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),fn(x.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,le)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function tn(L,x,Y){let ae=i.get(L);x!==void 0&&mt(ae.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Y!==void 0&&Zt(L)}function nn(L){let x=L.texture,Y=i.get(L),ae=i.get(x);L.addEventListener("dispose",N),g(L);let ne=L.textures,le=L.isWebGLCubeRenderTarget===!0,ue=ne.length>1;if(ue||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=x.version,o.memory.textures++),le){Y.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0){Y.__webglFramebuffer[ee]=[];for(let te=0;te<x.mipmaps.length;te++)Y.__webglFramebuffer[ee][te]=e.createFramebuffer()}else Y.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(x.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ee=0;ee<x.mipmaps.length;ee++)Y.__webglFramebuffer[ee]=e.createFramebuffer()}else Y.__webglFramebuffer=e.createFramebuffer();if(ue)for(let ee=0,te=ne.length;ee<te;ee++){let fe=i.get(ne[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){Y.__webglMultisampledFramebuffer=e.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];Y.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);let fe=s.convert(te.format,te.colorSpace),be=s.convert(te.type),F=b(te.internalFormat,fe,be,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),J=_t(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,F,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,Y.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=e.createRenderbuffer(),fn(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){t.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,x);for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)mt(Y.__webglFramebuffer[ee][te],L,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else mt(Y.__webglFramebuffer[ee],L,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);C(x)?S(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let ee=0,te=ne.length;ee<te;ee++){let fe=ne[ee],be=i.get(fe),F=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(F,be.__webglTexture),Ye(F,fe),mt(Y.__webglFramebuffer,L,fe,e.COLOR_ATTACHMENT0+ee,F,0),C(fe)&&S(F)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),Ye(ee,x),x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)mt(Y.__webglFramebuffer[te],L,x,e.COLOR_ATTACHMENT0,ee,te);else mt(Y.__webglFramebuffer,L,x,e.COLOR_ATTACHMENT0,ee,0);C(x)?S(ee):x.mipmaps.length>0&&e.texParameteri(ee,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Zt(L)}function W(L){let x=L.textures;for(let Y=0,ae=x.length;Y<ae;Y++){let ne=x[Y];if(C(ne)&&ne.mipmapsAutoUpdate===!0){let le=y(L),ue=i.get(ne).__webglTexture;t.bindTexture(le,ue),S(le),t.unbindTexture()}}}let an=[];function gt(L){if(L.samples>0){if(de(L)===!1){let x=L.textures,Y=L.width,ae=L.height,ne=e.COLOR_BUFFER_BIT,le=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(L),ee=x.length>1;if(ee)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);let be=i.get(x[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,ne,e.NEAREST),d===!0&&(an.length=0,an.push(e.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&an.push(le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);let be=i.get(x[fe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,be,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&d){let x=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function _t(L){return Math.min(r.maxSamples,L.samples)}function de(L){let x=i.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Lt(L){let x=o.render.frame;A.get(L)!==x&&(A.set(L,x),L.update())}function Ne(L,x){let Y=L.colorSpace,ae=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==a.LinearSRGBColorSpace&&Y!==a.NoColorSpace&&(a.ColorManagement.getTransfer(Y)===a.SRGBTransfer?(ae!==a.RGBAFormat||ne!==a.UnsignedByteType)&&(0,a.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,a.error)("WebGLTextures: Unsupported texture color space:",Y)),x}function Ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(T.width=L.naturalWidth||L.width,T.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(T.width=L.displayWidth,T.height=L.displayHeight):(T.width=L.width,T.height=L.height),T}this.allocateTextureUnit=ce,this.resetTextureUnits=U,this.getTextureUnits=B,this.setTextureUnits=q,this.setTexture2D=ie,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=_e,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=de,this.dispose=k}function ku(e,n){function t(i,r=a.NoColorSpace){let s,o=a.ColorManagement.getTransfer(r);if(i===a.UnsignedByteType)return e.UNSIGNED_BYTE;if(i===a.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(i===a.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(i===a.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===a.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===a.ByteType)return e.BYTE;if(i===a.ShortType)return e.SHORT;if(i===a.UnsignedShortType)return e.UNSIGNED_SHORT;if(i===a.IntType)return e.INT;if(i===a.UnsignedIntType)return e.UNSIGNED_INT;if(i===a.FloatType)return e.FLOAT;if(i===a.HalfFloatType)return e.HALF_FLOAT;if(i===a.AlphaFormat)return e.ALPHA;if(i===a.RGBFormat)return e.RGB;if(i===a.RGBAFormat)return e.RGBA;if(i===a.DepthFormat)return e.DEPTH_COMPONENT;if(i===a.DepthStencilFormat)return e.DEPTH_STENCIL;if(i===a.RedFormat)return e.RED;if(i===a.RedIntegerFormat)return e.RED_INTEGER;if(i===a.RGFormat)return e.RG;if(i===a.RGIntegerFormat)return e.RG_INTEGER;if(i===a.RGBAIntegerFormat)return e.RGBA_INTEGER;if(i===a.RGB_S3TC_DXT1_Format||i===a.RGBA_S3TC_DXT1_Format||i===a.RGBA_S3TC_DXT3_Format||i===a.RGBA_S3TC_DXT5_Format)if(o===a.SRGBTransfer)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===a.RGB_S3TC_DXT1_Format)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT1_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT3_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===a.RGBA_S3TC_DXT5_Format)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===a.RGB_S3TC_DXT1_Format)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT1_Format)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===a.RGBA_S3TC_DXT3_Format)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===a.RGBA_S3TC_DXT5_Format)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===a.RGB_PVRTC_4BPPV1_Format||i===a.RGB_PVRTC_2BPPV1_Format||i===a.RGBA_PVRTC_4BPPV1_Format||i===a.RGBA_PVRTC_2BPPV1_Format)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===a.RGB_PVRTC_4BPPV1_Format)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===a.RGB_PVRTC_2BPPV1_Format)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===a.RGBA_PVRTC_4BPPV1_Format)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===a.RGBA_PVRTC_2BPPV1_Format)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===a.RGB_ETC1_Format||i===a.RGB_ETC2_Format||i===a.RGBA_ETC2_EAC_Format||i===a.R11_EAC_Format||i===a.SIGNED_R11_EAC_Format||i===a.RG11_EAC_Format||i===a.SIGNED_RG11_EAC_Format)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===a.RGB_ETC1_Format||i===a.RGB_ETC2_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===a.RGBA_ETC2_EAC_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===a.R11_EAC_Format)return s.COMPRESSED_R11_EAC;if(i===a.SIGNED_R11_EAC_Format)return s.COMPRESSED_SIGNED_R11_EAC;if(i===a.RG11_EAC_Format)return s.COMPRESSED_RG11_EAC;if(i===a.SIGNED_RG11_EAC_Format)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===a.RGBA_ASTC_4x4_Format||i===a.RGBA_ASTC_5x4_Format||i===a.RGBA_ASTC_5x5_Format||i===a.RGBA_ASTC_6x5_Format||i===a.RGBA_ASTC_6x6_Format||i===a.RGBA_ASTC_8x5_Format||i===a.RGBA_ASTC_8x6_Format||i===a.RGBA_ASTC_8x8_Format||i===a.RGBA_ASTC_10x5_Format||i===a.RGBA_ASTC_10x6_Format||i===a.RGBA_ASTC_10x8_Format||i===a.RGBA_ASTC_10x10_Format||i===a.RGBA_ASTC_12x10_Format||i===a.RGBA_ASTC_12x12_Format)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===a.RGBA_ASTC_4x4_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===a.RGBA_ASTC_5x4_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===a.RGBA_ASTC_5x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===a.RGBA_ASTC_6x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===a.RGBA_ASTC_6x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===a.RGBA_ASTC_8x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===a.RGBA_ASTC_8x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===a.RGBA_ASTC_8x8_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===a.RGBA_ASTC_10x5_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===a.RGBA_ASTC_10x6_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===a.RGBA_ASTC_10x8_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===a.RGBA_ASTC_10x10_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===a.RGBA_ASTC_12x10_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===a.RGBA_ASTC_12x12_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===a.RGBA_BPTC_Format||i===a.RGB_BPTC_SIGNED_Format||i===a.RGB_BPTC_UNSIGNED_Format)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===a.RGBA_BPTC_Format)return o===a.SRGBTransfer?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===a.RGB_BPTC_SIGNED_Format)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===a.RGB_BPTC_UNSIGNED_Format)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===a.RED_RGTC1_Format||i===a.SIGNED_RED_RGTC1_Format||i===a.RED_GREEN_RGTC2_Format||i===a.SIGNED_RED_GREEN_RGTC2_Format)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===a.RED_RGTC1_Format)return s.COMPRESSED_RED_RGTC1_EXT;if(i===a.SIGNED_RED_RGTC1_Format)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===a.RED_GREEN_RGTC2_Format)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===a.SIGNED_RED_GREEN_RGTC2_Format)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===a.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var Vu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zu=`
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

}`,za=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new a.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new a.ShaderMaterial({vertexShader:Vu,fragmentShader:zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new a.Mesh(new a.PlaneGeometry(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wa=class extends a.EventDispatcher{constructor(n,t){super();let i=this,r=null,s=1,o=null,l="local-floor",d=1,T=null,A=null,D=null,v=null,w=null,h=null,R=typeof XRWebGLBinding<"u",p=new za,f={},m=t.getContextAttributes(),C=null,S=null,y=[],b=[],c=new a.Vector2,E=null,g=null,_=new a.PerspectiveCamera;_.viewport=new a.Vector4;let P=new a.PerspectiveCamera;P.viewport=new a.Vector4;let N=[_,P],I=new a.ArrayCamera,X=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=y[G];return ie===void 0&&(ie=new a.WebXRController,y[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=y[G];return ie===void 0&&(ie=new a.WebXRController,y[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=y[G];return ie===void 0&&(ie=new a.WebXRController,y[G]=ie),ie.getHandSpace()};function z(G){let ie=b.indexOf(G.inputSource);if(ie===-1)return;let ge=y[ie];ge!==void 0&&(ge.update(G.inputSource,G.frame,T||o),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let G=0;G<y.length;G++){let ie=b[G];ie!==null&&(b[G]=null,y[G].disconnect(ie))}X=null,k=null,p.reset();for(let G in f)delete f[G];if(n.setRenderTarget(C),w=null,v=null,D=null,r=null,S=null,ce.stop(),i.isPresenting=!1,n.setPixelRatio(E),n.setSize(c.width,c.height,!1),g!==null){let G=g.camera;G.fov=g.fov,G.zoom=g.zoom,G.updateProjectionMatrix(),g=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&(0,a.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,i.isPresenting===!0&&(0,a.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||o},this.setReferenceSpace=function(G){T=G},this.getBaseLayer=function(){return v!==null?v:w},this.getBinding=function(){return D===null&&R&&(D=new XRWebGLBinding(r,t)),D},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=n.getPixelRatio(),n.getSize(c),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?a.DepthStencilFormat:a.DepthFormat,Pe=m.stencil?a.UnsignedInt248Type:a.UnsignedIntType);let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};D=this.getBinding(),v=D.createProjectionLayer(Oe),r.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),S=new a.WebGLRenderTarget(v.textureWidth,v.textureHeight,{format:a.RGBAFormat,type:a.UnsignedByteType,depthTexture:new a.DepthTexture(v.textureWidth,v.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:n.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};w=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:w}),n.setPixelRatio(1),n.setSize(w.framebufferWidth,w.framebufferHeight,!1),S=new a.WebGLRenderTarget(w.framebufferWidth,w.framebufferHeight,{format:a.RGBAFormat,type:a.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(d),T=null,o=await r.requestReferenceSpace(l),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(G){for(let ie=0;ie<G.removed.length;ie++){let ge=G.removed[ie],Pe=b.indexOf(ge);Pe>=0&&(b[Pe]=null,y[Pe].disconnect(ge))}for(let ie=0;ie<G.added.length;ie++){let ge=G.added[ie],Pe=b.indexOf(ge);if(Pe===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=b.length){b.push(ge),Pe=Oe;break}else if(b[Oe]===null){b[Oe]=ge,Pe=Oe;break}if(Pe===-1)break}let _e=y[Pe];_e&&_e.connect(ge)}}function $(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let ie=G.near,ge=G.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),I.near=P.near=_.near=ie,I.far=P.far=_.far=ge,(X!==I.near||k!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),X=I.near,k=I.far),I.layers.mask=G.layers.mask|6,_.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Pe=G.parent,_e=I.cameras;$(I,Pe);for(let Oe=0;Oe<_e.length;Oe++)$(_e[Oe],Pe);I.projectionMatrix.copy(_.projectionMatrix),I.projectionMatrixInverse.copy(_.projectionMatrixInverse),g===null&&G.isPerspectiveCamera&&(g={camera:G,fov:G.fov,zoom:G.zoom}),U(G,I,Pe)};function U(G,ie,ge){ge===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=a.RAD2DEG*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(v===null&&w===null))return d},this.setFoveation=function(G){d=G,v!==null&&(v.fixedFoveation=G),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(G){return f[G]};let B=null;function q(G,ie){if(A=ie.getViewerPose(T||o),h=ie,A!==null){let ge=A.views;w!==null&&(n.setRenderTargetFramebuffer(S,w.framebuffer),n.setRenderTarget(S));let Pe=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,Pe=!0);for(let He=0;He<ge.length;He++){let Ye=ge[He],ht=null;if(w!==null)ht=w.getViewport(Ye);else{let Ht=D.getViewSubImage(v,Ye);ht=Ht.viewport,He===0&&(n.setRenderTargetTextures(S,Ht.colorTexture,Ht.depthStencilTexture),n.setRenderTarget(S))}let $e=N[He];$e===void 0&&($e=new a.PerspectiveCamera,$e.layers.enable(He),$e.viewport=new a.Vector4,N[He]=$e),$e.matrix.fromArray(Ye.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ye.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ht.x,ht.y,ht.width,ht.height),He===0&&(I.matrix.copy($e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pe===!0&&I.cameras.push($e)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&R){D=i.getBinding();let He=D.getDepthInformation(ge[0]);He&&He.isValid&&He.texture&&p.init(He,r.renderState)}if(_e&&_e.includes("camera-access")&&R){n.state.unbindTexture(),D=i.getBinding();for(let He=0;He<ge.length;He++){let Ye=ge[He].camera;if(Ye){let ht=f[Ye];ht||(ht=new a.ExternalTexture,f[Ye]=ht);let $e=D.getCameraImage(Ye);ht.sourceTexture=$e}}}}for(let ge=0;ge<y.length;ge++){let Pe=b[ge],_e=y[ge];Pe!==null&&_e!==void 0&&_e.update(Pe,ie,T||o)}B&&B(G,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),h=null}let ce=new So;ce.setAnimationLoop(q),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}},Wu=new a.Matrix4,Do=new a.Matrix3;Do.set(-1,0,0,0,1,0,0,0,1);function Xu(e,n){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,(0,a.getUnlitUniformColorSpace)(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,m,C,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(p,f):f.isMeshLambertMaterial?(s(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(p,f),D(p,f)):f.isMeshPhongMaterial?(s(p,f),A(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(p,f),v(p,f),f.isMeshPhysicalMaterial&&w(p,f,S)):f.isMeshMatcapMaterial?(s(p,f),h(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),R(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&l(p,f)):f.isPointsMaterial?d(p,f,m,C):f.isSpriteMaterial?T(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===a.BackSide&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===a.BackSide&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let m=n.get(f),C=m.envMap,S=m.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(Wu.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Do),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function l(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function d(p,f,m,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*m,p.scale.value=C*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function T(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function A(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function D(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function v(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function w(p,f,m){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===a.BackSide&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=m.texture,p.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function h(p,f){f.matcap&&(p.matcap.value=f.matcap)}function R(p,f){let m=n.get(f).light;p.referencePosition.value.setFromMatrixPosition(m.matrixWorld),p.nearDistance.value=m.shadow.camera.near,p.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qu(e,n,t,i){let r={},s={};function o(m,C){let S=C.program;i.uniformBlockBinding(m,S,r[m.id])}function l(m,C){let S=r[m.id];S===void 0&&(h(m),S=d(m),r[m.id]=S,m.addEventListener("dispose",p));let y=C.program;i.updateUBOMapping(m,y);let b=n.render.frame;s[m.id]!==b&&(T(m),s[m.id]=b)}function d(m){let C=e.createBuffer(),S=m.__size,y=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,S,y),e.bindBuffer(e.UNIFORM_BUFFER,null),C}function T(m){let C=r[m.id],S=m.uniforms,y=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let b=0,c=S.length;b<c;b++){let E=S[b];if(Array.isArray(E))for(let g=0,_=E.length;g<_;g++)A(E[g],b,g,y);else A(E,b,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(m,C,S,y){if(v(m,C,S,y)===!0){let b=m.__offset,c=m.value;if(Array.isArray(c)){let E=0;for(let g=0;g<c.length;g++){let _=c[g],P=R(_,!0);D(_,m.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else D(c,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,m.__data)}}function D(m,C,S){typeof m=="number"||typeof m=="boolean"?C[S]=m:m.isMatrix3?(C[S]=m.elements[0],C[S+1]=m.elements[1],C[S+2]=m.elements[2],C[S+3]=0,C[S+4]=m.elements[3],C[S+5]=m.elements[4],C[S+6]=m.elements[5],C[S+7]=0,C[S+8]=m.elements[6],C[S+9]=m.elements[7],C[S+10]=m.elements[8],C[S+11]=0):ArrayBuffer.isView(m)?C.set(m.subarray(0,C.length-S),S):m.toArray(C,S)}function v(m,C,S,y){let b=m.value,c=C+"_"+S;if(Array.isArray(b)){y[c]===void 0&&(y[c]=[]);let E=y[c],g=!1;for(let _=0;_<b.length;_++)w(b[_],E,_)===!0&&(g=!0);return g}return w(b,y,c)}function w(m,C,S){if(C[S]===void 0)return typeof m=="number"||typeof m=="boolean"?C[S]=m:ArrayBuffer.isView(m)?C[S]=m.slice():C[S]=m.clone(),!0;{let y=C[S];if(typeof m=="number"||typeof m=="boolean"){if(y!==m)return C[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(y.equals(m)===!1)return y.copy(m),!0}}return!1}function h(m){let C=m.uniforms,S=0,y=16;for(let c=0,E=C.length;c<E;c++){let g=Array.isArray(C[c])?C[c]:[C[c]];for(let _=0,P=g.length;_<P;_++){let N=g[_],I=Array.isArray(N.value)?N.value:[N.value],X=Array.isArray(C[c])||Array.isArray(N.value),k=S;for(let O=0,Z=I.length;O<Z;O++){let $=I[O],U=R($,X),B=S%y,q=B%U.boundary,ce=B+q;S+=q,ce!==0&&y-ce<U.storage&&(S+=y-ce),O===0&&(k=S),S+=U.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((S-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let b=S%y;return b>0&&(S+=y-b),m.__size=S,m.__cache={},this}function R(m,C){let S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?(0,a.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):(0,a.warn)("WebGLRenderer: Unsupported uniform value type.",m),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(m){let C=m.target;C.removeEventListener("dispose",p),e.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function f(){for(let m in r)e.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:l,dispose:f}}var Yu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function Ku(){return An===null&&(An=new a.DataTexture(Yu,16,16,a.RGFormat,a.HalfFloatType),An.name="DFG_LUT",An.minFilter=a.LinearFilter,An.magFilter=a.LinearFilter,An.wrapS=a.ClampToEdgeWrapping,An.wrapT=a.ClampToEdgeWrapping,An.generateMipmaps=!1,An.needsUpdate=!0),An}var $i=class{constructor(n={}){let{canvas:t=(0,a.createCanvasElement)(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:T=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:D=!1,reversedDepthBuffer:v=!1,outputBufferType:w=a.UnsignedByteType}=n;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let R=w,p=new Set([a.RGBAIntegerFormat,a.RGIntegerFormat,a.RedIntegerFormat]),f=new Set([a.UnsignedByteType,a.UnsignedIntType,a.UnsignedShortType,a.UnsignedInt248Type,a.UnsignedShort4444Type,a.UnsignedShort5551Type]),m=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,b=null,c=[],E=[],g=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=a.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,P=!1,N=null,I=null,X=null,k=null;this._outputColorSpace=a.SRGBColorSpace;let z=0,O=0,Z=null,$=-1,U=null,B=new a.Vector4,q=new a.Vector4,ce=null,G=new a.Color(0),ie=0,ge=t.width,Pe=t.height,_e=1,Oe=null,At=null,He=new a.Vector4(0,0,ge,Pe),Ye=new a.Vector4(0,0,ge,Pe),ht=!1,$e=new a.Frustum,Ht=new a.FrustumArray,Et=!1,en=!1,mt=new a.Matrix4,fn=new a.Vector3,Bt=new a.Vector4,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function nn(){return Z===null?_e:1}let W=i;function an(M,V){return t.getContext(M,V)}let gt,_t,de,Lt,Ne,Ge,L,x,Y,ae,ne,le,ue,ee,te,fe,be,F,J,re,se,me,ve;try{let M={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:T,powerPreference:A,failIfMajorPerformanceCaveat:D};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${a.REVISION}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),W===null){let V="webgl2";if(W=an(V,M),W===null)throw an(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(M){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),(0,a.error)("WebGLRenderer: "+M.message),M}function Fe(){gt=new rd(W),gt.init(),se=new ku(W,gt),_t=new Kf(W,gt,n,se),de=new Bu(W,gt),_t.reversedDepthBuffer&&v&&de.buffers.depth.setReversed(!0),I=W.createFramebuffer(),X=W.createFramebuffer(),k=W.createFramebuffer(),Lt=new ld(W),Ne=new bu,Ge=new Gu(W,gt,de,Ne,_t,se,Lt),L=new ad(_),x=new ol(W),me=new qf(W,x),Y=new od(W,x,Lt,me),ae=new fd(W,Y,x,me,Lt),F=new cd(W,_t,Ge),te=new $f(Ne),ne=new Ru(_,L,gt,_t,me,te),le=new Xu(_,Ne),ue=new wu,ee=new Iu(gt),be=new Xf(_,L,de,ae,h,d),fe=new Hu(_,ae,_t),ve=new qu(W,Lt,_t,de),J=new Yf(W,gt,Lt),re=new sd(W,gt,Lt),Lt.programs=ne.programs,_.capabilities=_t,_.extensions=gt,_.properties=Ne,_.renderLists=ue,_.shadowMap=fe,_.state=de,_.info=Lt}R!==a.UnsignedByteType&&(g=new ud(R,t.width,t.height,l,r,s));let oe=new Wa(_,W);this.xr=oe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){M===void 0||M===_e||(_e=M,this.setSize(ge,Pe,!1))},this.getSize=function(M){return M.set(ge,Pe)},this.setSize=function(M,V,Q=!0){if(oe.isPresenting){(0,a.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=M,Pe=V,t.width=Math.floor(M*_e),t.height=Math.floor(V*_e),Q===!0&&(t.style.width=M+"px",t.style.height=V+"px"),g!==null&&g.setSize(t.width,t.height),this.setViewport(0,0,M,V)},this.getDrawingBufferSize=function(M){return M.set(ge*_e,Pe*_e).floor()},this.setDrawingBufferSize=function(M,V,Q){ge=M,Pe=V,_e=Q,t.width=Math.floor(M*Q),t.height=Math.floor(V*Q),g!==null&&g.setSize(t.width,t.height),this.setViewport(0,0,M,V)},this.setEffects=function(M){if(R===a.UnsignedByteType){(0,a.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let V=0;V<M.length;V++)if(M[V].isOutputPass===!0){(0,a.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}g.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(B)},this.getViewport=function(M){return M.copy(He)},this.setViewport=function(M,V,Q,K){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,V,Q,K),de.viewport(B.copy(He).multiplyScalar(nn()).round())},this.getScissor=function(M){return M.copy(Ye)},this.setScissor=function(M,V,Q,K){M.isVector4?Ye.set(M.x,M.y,M.z,M.w):Ye.set(M,V,Q,K),de.scissor(q.copy(Ye).multiplyScalar(nn()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(M){de.setScissorTest(ht=M)},this.setOpaqueSort=function(M){Oe=M},this.setTransparentSort=function(M){At=M},this.getClearColor=function(M){return M.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(M=!0,V=!0,Q=!0){let K=0;if(M){let j=!1;if(Z!==null){let pe=Z.texture.format;j=p.has(pe)}if(j){let pe=Z.texture.type,Ae=f.has(pe),he=be.getClearColor(),Se=be.getClearAlpha(),De=he.r,Be=he.g,Ze=he.b;Ae?(m[0]=De,m[1]=Be,m[2]=Ze,m[3]=Se,W.clearBufferuiv(W.COLOR,0,m)):(C[0]=De,C[1]=Be,C[2]=Ze,C[3]=Se,W.clearBufferiv(W.COLOR,0,C))}else K|=W.COLOR_BUFFER_BIT}V&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),g!==null&&g.dispose(),be.dispose(),ue.dispose(),ee.dispose(),Ge.dispose(),Ne.dispose(),L.dispose(),ae.dispose(),Y.dispose(),me.dispose(),ve.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",kr),oe.removeEventListener("sessionend",Vr),$n.stop()};function ze(M){M.preventDefault(),(0,a.log)("WebGLRenderer: Context Lost."),P=!0}function Le(){(0,a.log)("WebGLRenderer: Context Restored."),P=!1;let M=Lt.autoReset,V=fe.enabled,Q=fe.autoUpdate,K=fe.needsUpdate,j=fe.type;Fe(),Lt.autoReset=M,fe.enabled=V,fe.autoUpdate=Q,fe.needsUpdate=K,fe.type=j}function xe(M){(0,a.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function We(M){let V=M.target;V.removeEventListener("dispose",We),Ct(V)}function Ct(M){dn(M),Ne.remove(M)}function dn(M){let V=Ne.get(M).programs;V!==void 0&&(V.forEach(function(Q){ne.releaseProgram(Q)}),(M.isShaderMaterial||M.isNodeMaterial)&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,V,Q,K,j,pe){V===null&&(V=Zt);let Ae=j.isMesh&&j.matrixWorld.determinantAffine()<0,he=Zs(M,V,Q,K,j);de.setMaterial(K,Ae);let Se=Q.index,De=1;if(K.wireframe===!0){if(Se=Y.getWireframeAttribute(Q),Se===void 0)return;De=2}let Be=Q.drawRange,Ze=Q.attributes.position,ye=Be.start*De,qe=(Be.start+Be.count)*De;pe!==null&&(ye=Math.max(ye,pe.start*De),qe=Math.min(qe,(pe.start+pe.count)*De)),Se!==null?(ye=Math.max(ye,0),qe=Math.min(qe,Se.count)):Ze!=null&&(ye=Math.max(ye,0),qe=Math.min(qe,Ze.count));let St=qe-ye;if(St<0||St===1/0)return;me.setup(j,K,he,Q,Se);let lt,st=J;if(Se!==null&&(lt=x.get(Se),st=re,st.setIndex(lt)),j.isMesh)K.wireframe===!0?(de.setLineWidth(K.wireframeLinewidth*nn()),st.setMode(W.LINES)):st.setMode(W.TRIANGLES);else if(j.isLine){let Gt=K.linewidth;Gt===void 0&&(Gt=1),de.setLineWidth(Gt*nn()),j.isLineSegments?st.setMode(W.LINES):j.isLineLoop?st.setMode(W.LINE_LOOP):st.setMode(W.LINE_STRIP)}else j.isPoints?st.setMode(W.POINTS):j.isSprite&&st.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))st.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Gt=j._multiDrawStarts,we=j._multiDrawCounts,zt=j._multiDrawCount,at=Se?x.get(Se).bytesPerElement:1,Zn=Ne.get(K).currentProgram.getUniforms();for(let kt=0;kt<zt;kt++)Zn.setValue(W,"_gl_DrawID",kt),st.render(Gt[kt]/at,we[kt])}else if(j.isInstancedMesh)st.renderInstances(ye,St,j.count);else if(Q.isInstancedBufferGeometry){let Gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,we=Math.min(Q.instanceCount,Gt);st.renderInstances(ye,St,we)}else st.render(ye,St)};function Gr(M,V,Q,K){N!==null&&M.isNodeMaterial&&N.setObject(K,M),Et===!0&&te.setState(M,Q,!1),M.transparent===!0&&M.side===a.DoubleSide&&M.forceSinglePass===!1?(M.side=a.BackSide,M.needsUpdate=!0,xi(M,V,K),M.side=a.FrontSide,M.needsUpdate=!0,xi(M,V,K),M.side=a.DoubleSide):xi(M,V,K)}this.compile=function(M,V,Q=null){Q===null&&(Q=M),N!==null&&N.renderStart(M,V,Q),b=ee.get(Q),b.init(V),E.push(b),Q.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),M!==Q&&M.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),en=this.localClippingEnabled,Et=te.init(this.clippingPlanes,en),Et===!0&&te.setGlobalState(this.clippingPlanes,V),N!==null&&fe.render(b.state.shadowsArray,Q,V);let K=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let pe=j.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let he=pe[Ae];Gr(he,Q,V,j),K.add(he)}else Gr(pe,Q,V,j),K.add(pe)}),b=E.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(M,V,Q=null){let K=this.compile(M,V,Q);return new Promise(j=>{function pe(){if(K.forEach(function(Ae){let Se=Ne.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&K.delete(Ae)}),K.size===0){j(M);return}setTimeout(pe,10)}gt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Pa=null;function Ks(M){Pa&&Pa(M)}function kr(){$n.stop()}function Vr(){$n.start()}let $n=new So;$n.setAnimationLoop(Ks),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(M){Pa=M,oe.setAnimationLoop(M),M===null?$n.stop():$n.start()},oe.addEventListener("sessionstart",kr),oe.addEventListener("sessionend",Vr),this.render=function(M,V){if(V!==void 0&&V.isCamera!==!0){(0,a.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(M,V);let Q=oe.enabled===!0&&oe.isPresenting===!0,K=g!==null&&(Z===null||Q)&&g.begin(_,Z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(g===null||g.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(V),V=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,V,Z),b=ee.get(M,E.length),b.init(V),b.state.textureUnits=Ge.getTextureUnits(),E.push(b),mt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ht.setFromArrayCamera(V):$e.setFromProjectionMatrix(mt,a.WebGLCoordinateSystem,V.reversedDepth),en=this.localClippingEnabled,Et=te.init(this.clippingPlanes,en),y=ue.get(M,c.length),y.init(),c.push(y),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&Da(Ae,V,-1/0,_.sortObjects)}Da(M,V,0,_.sortObjects),y.finish(),N!==null&&N.updateLights(b.state.lightsArray),_.sortObjects===!0&&y.sort(Oe,At),tn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,tn&&be.addToRenderList(y,M),this.info.autoReset===!0&&this.info.reset(),Et===!0&&te.beginShadows();let j=b.state.shadowsArray;if(fe.render(j,M,V),Et===!0&&te.endShadows(),(K&&g.hasRenderPass())===!1){let Ae=y.opaque,he=y.transmissive;if(b.setupLights(),V.isArrayCamera){let Se=V.cameras;if(he.length>0)for(let De=0,Be=Se.length;De<Be;De++){let Ze=Se[De];Wr(Ae,he,M,Ze)}tn&&be.render(M);for(let De=0,Be=Se.length;De<Be;De++){let Ze=Se[De];zr(y,M,Ze,Ze.viewport)}}else he.length>0&&Wr(Ae,he,M,V),tn&&be.render(M),zr(y,M,V)}Z!==null&&O===0&&(Ge.updateMultisampleRenderTarget(Z),Ge.updateRenderTargetMipmap(Z)),K&&g.end(_),M.isScene===!0&&M.onAfterRender(_,M,V),me.resetDefaultState(),$=-1,U=null,E.pop(),E.length>0?(b=E[E.length-1],Ge.setTextureUnits(b.state.textureUnits),Et===!0&&te.setGlobalState(_.clippingPlanes,b.state.camera)):b=null,c.pop(),c.length>0?y=c[c.length-1]:y=null,N!==null&&N.renderEnd()};function Da(M,V,Q,K){if(M.visible===!1)return;if(M.layers.test(V.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(V);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ae=V.isArrayCamera?Ht:$e;if(!M.frustumCulled||M.intersectsFrustum(Ae)){K&&Bt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let he=ae.update(M),Se=M.material;Se.visible&&y.push(M,he,Se,Q,Bt.z,null,V)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=V.isArrayCamera?Ht:$e;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let he=ae.update(M),Se=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Bt.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Bt.copy(he.boundingSphere.center)),Bt.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(Se)){let De=he.groups;for(let Be=0,Ze=De.length;Be<Ze;Be++){let ye=De[Be],qe=Se[ye.materialIndex];qe&&qe.visible&&y.push(M,he,qe,Q,Bt.z,ye,V)}}else Se.visible&&y.push(M,he,Se,Q,Bt.z,null,V)}}}let pe=M.children;for(let Ae=0,he=pe.length;Ae<he;Ae++)Da(pe[Ae],V,Q,K)}function zr(M,V,Q,K){let{opaque:j,transmissive:pe,transparent:Ae}=M;b.setupLightsView(Q),Et===!0&&te.setGlobalState(_.clippingPlanes,Q),K&&de.viewport(B.copy(K)),j.length>0&&zi(j,V,Q),pe.length>0&&zi(pe,V,Q),Ae.length>0&&zi(Ae,V,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Wr(M,V,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let ye=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new a.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:ye?a.HalfFloatType:a.UnsignedByteType,minFilter:a.LinearMipmapLinearFilter,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:a.ColorManagement.workingColorSpace})}let pe=b.state.transmissionRenderTarget[K.id],Ae=K.viewport||B;pe.setSize(Ae.z*_.transmissionResolutionScale,Ae.w*_.transmissionResolutionScale);let he=_.getRenderTarget(),Se=_.getActiveCubeFace(),De=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(G),ie=_.getClearAlpha(),ie<1&&_.setClearColor(16777215,.5),_.clear(),tn&&be.render(Q);let Be=_.toneMapping;_.toneMapping=a.NoToneMapping;let Ze=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),Et===!0&&te.setGlobalState(_.clippingPlanes,K),zi(M,Q,K),Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let qe=0,St=V.length;qe<St;qe++){let lt=V[qe],{object:st,geometry:Gt,material:we,group:zt}=lt;if(we.side===a.DoubleSide&&st.layers.test(K.layers)){let at=we.side;we.side=a.BackSide,we.needsUpdate=!0,Xr(st,Q,K,Gt,we,zt),we.side=at,we.needsUpdate=!0,ye=!0}}ye===!0&&(Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe))}_.setRenderTarget(he,Se,De),_.setClearColor(G,ie),Ze!==void 0&&(K.viewport=Ze),_.toneMapping=Be}function zi(M,V,Q){let K=V.isScene===!0?V.overrideMaterial:null;for(let j=0,pe=M.length;j<pe;j++){let Ae=M[j],{object:he,geometry:Se,group:De}=Ae,Be=Ae.material;Be.allowOverride===!0&&K!==null&&(Be=K),he.layers.test(Q.layers)&&Xr(he,V,Q,Se,Be,De)}}function Xr(M,V,Q,K,j,pe){N!==null&&j.isNodeMaterial&&N.setObject(M,j),M.onBeforeRender(_,V,Q,K,j,pe),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(_,V,Q,K,M,pe),j.transparent===!0&&j.side===a.DoubleSide&&j.forceSinglePass===!1?(j.side=a.BackSide,j.needsUpdate=!0,_.renderBufferDirect(Q,V,K,j,M,pe),j.side=a.FrontSide,j.needsUpdate=!0,_.renderBufferDirect(Q,V,K,j,M,pe),j.side=a.DoubleSide):_.renderBufferDirect(Q,V,K,j,M,pe),M.onAfterRender(_,V,Q,K,j,pe)}function qr(M){let V=0;for(let Q of M)Q.texture!==null&&V++;return V}function xi(M,V,Q){V.isScene!==!0&&(V=Zt);let K=Ne.get(M),j=b.state.lights,pe=b.state.shadowsArray,Ae=j.state.version,he=ne.getParameters(M,j.state,pe,V,Q,b.state.lightProbeGridArray),Se=ne.getProgramCacheKey(he),De=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let Be=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=L.get(M.envMap||K.environment,Be),K.envMapRotation=K.environment!==null&&M.envMap===null?V.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",We),De=new Map,K.programs=De,K.programVariants=new Map);let Ze=De.get(Se);if(Ze!==void 0){if(K.currentProgram===Ze&&K.lightsStateVersion===Ae)return Kr(M,he),Ze}else he.uniforms=ne.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,Q,he),M.onBeforeCompile(he,_),Ze=ne.acquireProgram(he,Se),De.set(Se,Ze),K.uniforms=he.uniforms;let ye=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=te.uniform),Kr(M,he),K.needsLights=Qs(M),K.lightsStateVersion=Ae,K.needsLights&&(ye.ambientLightColor.value=j.state.ambient,ye.sunLights.value=j.state.sun,ye.sunLightShadows.value=j.state.sunShadow,ye.directionalLights.value=j.state.directional,ye.directionalLightShadows.value=j.state.directionalShadow,ye.spotLights.value=j.state.spot,ye.spotLightShadows.value=j.state.spotShadow,ye.rectAreaLights.value=j.state.rectArea,ye.ltc_1.value=j.state.rectAreaLTC1,ye.ltc_2.value=j.state.rectAreaLTC2,ye.pointLights.value=j.state.point,ye.pointLightShadows.value=j.state.pointShadow,ye.hemisphereLights.value=j.state.hemi,ye.sunShadowMatrix.value=j.state.sunShadowMatrix,ye.sunShadowCascade.value=j.state.sunShadowCascade,ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ye.spotLightMatrix.value=j.state.spotLightMatrix,ye.spotLightMap.value=j.state.spotLightMap,ye.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=qr(b.state.lightProbeGridArray),K.currentProgram=Ze,K.uniformsList=null,Ze}function $s(M,V,Q,K,j){let pe=Ne.get(M),Ae=pe.currentProgram.id+","+K+","+j,he=pe.programVariants.get(Ae);return he===void 0?(he=xi(M,V,Q),pe.programVariants.set(Ae,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=K,pe.toneMapping=j),he}function Yr(M){if(M.uniformsList===null){let V=M.currentProgram.getUniforms();M.uniformsList=ni.seqWithValue(V.seq,M.uniforms)}return M.uniformsList}function Kr(M,V){let Q=Ne.get(M);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Zs(M,V,Q,K,j){V.isScene!==!0&&(V=Zt),Ge.resetTextureUnits();let pe=V.fog,Ae=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,he=Z===null?_.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:a.ColorManagement.workingColorSpace,Se=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,De=L.get(K.envMap||Ae,Se),Be=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ze=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ye=!!Q.morphAttributes.position,qe=!!Q.morphAttributes.normal,St=!!Q.morphAttributes.color,lt=a.NoToneMapping;K.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(lt=_.toneMapping);let st=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Gt=st!==void 0?st.length:0,we=Ne.get(K),zt=b.state.lights;if(Et===!0&&(en===!0||M!==U)){let ut=M===U&&K.id===$;te.setState(K,M,ut)}let at=!1,Zn=!1;K.version===we.__version?we.needsLights&&we.lightsStateVersion!==zt.state.version||j.isBatchedMesh&&we.batching===!1||!j.isBatchedMesh&&we.batching===!0||j.isBatchedMesh&&we.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&we.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&we.instancing===!1||!j.isInstancedMesh&&we.instancing===!0||j.isSkinnedMesh&&we.skinning===!1||!j.isSkinnedMesh&&we.skinning===!0||j.isInstancedMesh&&we.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&we.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&we.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&we.instancingMorph===!1&&j.morphTexture!==null||we.envMap!==De||K.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==Be||we.vertexTangents!==Ze||we.morphTargets!==ye||we.morphNormals!==qe||we.morphColors!==St||we.morphTargetsCount!==Gt||we.numLightProbeGrids!==qr(b.state.lightProbeGridArray)?at=!0:(we.outputColorSpace!==he||we.toneMapping!==lt)&&(Zn=!0):(at=!0,we.__version=K.version);let kt=we.currentProgram;(at===!0||Zn===!0)&&(kt=Zn===!0?$s(K,V,j,he,lt):xi(K,V,j),N&&K.isNodeMaterial&&N.onUpdateProgram(K,kt,we));let Wi=!1,zn=!1,jn=!1,tt=kt.getUniforms(),Ft=we.uniforms;if(de.useProgram(kt.program)&&(Wi=!0,zn=!0,jn=!0),K.id!==$&&($=K.id,zn=!0),Wi||U!==M){de.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),tt.setValue(W,"projectionMatrix",M.projectionMatrix),tt.setValue(W,"viewMatrix",M.matrixWorldInverse);let Pt=tt.map.cameraPosition;Pt!==void 0&&Pt.setValue(W,fn.setFromMatrixPosition(M.matrixWorld)),_t.logarithmicDepthBuffer&&tt.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&tt.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),U!==M&&(U=M,zn=!0,jn=!0)}if(we.needsLights&&(zt.state.sunShadowMap.length>0&&tt.setValue(W,"sunShadowMap",zt.state.sunShadowMap,Ge),zt.state.directionalShadowMap.length>0&&tt.setValue(W,"directionalShadowMap",zt.state.directionalShadowMap,Ge),zt.state.spotShadowMap.length>0&&tt.setValue(W,"spotShadowMap",zt.state.spotShadowMap,Ge),zt.state.pointShadowMap.length>0&&tt.setValue(W,"pointShadowMap",zt.state.pointShadowMap,Ge)),j.isSkinnedMesh){tt.setOptional(W,j,"bindMatrix"),tt.setOptional(W,j,"bindMatrixInverse");let ut=j.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),tt.setValue(W,"boneTexture",ut.boneTexture,Ge))}j.isBatchedMesh&&(tt.setOptional(W,j,"batchingTexture"),tt.setValue(W,"batchingTexture",j._matricesTexture,Ge),tt.setOptional(W,j,"batchingIdTexture"),tt.setValue(W,"batchingIdTexture",j._indirectTexture,Ge),tt.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&tt.setValue(W,"batchingColorTexture",j._colorsTexture,Ge));let un=Q.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&F.update(j,Q,kt),(zn||we.receiveShadow!==j.receiveShadow)&&(we.receiveShadow=j.receiveShadow,tt.setValue(W,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(Ft.envMapIntensity.value=V.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Ku()),zn){if(tt.setValue(W,"toneMappingExposure",_.toneMappingExposure),we.needsLights&&js(Ft,jn),pe&&K.fog===!0&&le.refreshFogUniforms(Ft,pe),le.refreshMaterialUniforms(Ft,K,_e,Pe,b.state.transmissionRenderTarget[M.id]),we.needsLights&&we.numLightProbeGrids>0){let ut=S,Pt=0;for(let bn of b.state.lightProbeGridArray)bn.texture!==null&&(ut.textures[Pt]=bn.texture,ut.min[Pt]=bn.boundingBox.min,ut.max[Pt]=bn.boundingBox.max,ut.resolution[Pt]=bn.resolution,ut.intensity[Pt]=bn.intensity,Pt++);for(let bn in ut)ut[bn].length=Pt;Ft.probesSH.value=ut.textures,Ft.probesMin.value=ut.min,Ft.probesMax.value=ut.max,Ft.probesResolution.value=ut.resolution,Ft.probesIntensity.value=ut.intensity}ni.upload(W,Yr(we),Ft,Ge)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ni.upload(W,Yr(we),Ft,Ge),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&tt.setValue(W,"center",j.center),tt.setValue(W,"modelViewMatrix",j.modelViewMatrix),tt.setValue(W,"normalMatrix",j.normalMatrix),tt.setValue(W,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let ut=K.uniformsGroups;for(let Pt=0,bn=ut.length;Pt<bn;Pt++){let Zr=ut[Pt];ve.update(Zr,kt),ve.bind(Zr,kt)}}return kt}function js(M,V){M.ambientLightColor.needsUpdate=V,M.sunLights.needsUpdate=V,M.sunLightShadows.needsUpdate=V,M.directionalLights.needsUpdate=V,M.directionalLightShadows.needsUpdate=V,M.pointLights.needsUpdate=V,M.pointLightShadows.needsUpdate=V,M.spotLights.needsUpdate=V,M.spotLightShadows.needsUpdate=V,M.rectAreaLights.needsUpdate=V,M.hemisphereLights.needsUpdate=V}function Qs(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(M,V,Q){let K=Ne.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ne.get(M.texture).__webglTexture=V,Ne.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,V){let Q=Ne.get(M);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(M,V=0,Q=0){Z=M,z=V,O=Q;let K=null,j=!1,pe=!1;if(M){let he=Ne.get(M);if(he.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(W.FRAMEBUFFER,he.__webglFramebuffer),B.copy(M.viewport),q.copy(M.scissor),ce=M.scissorTest,de.viewport(B),de.scissor(q),de.setScissorTest(ce),$=-1;return}else if(he.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(he.__hasExternalTextures)Ge.rebindTextures(M,Ne.get(M.texture).__webglTexture,Ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(he.__boundDepthTexture!==Be){if(Be!==null&&Ne.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let Se=M.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let De=Ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[V])?K=De[V][Q]:K=De[V],j=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?K=Ne.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?K=De[Q]:K=De,B.copy(M.viewport),q.copy(M.scissor),ce=M.scissorTest}else B.copy(He).multiplyScalar(_e).round(),q.copy(Ye).multiplyScalar(_e).round(),ce=ht;if(Q!==0&&(K=I),de.bindFramebuffer(W.FRAMEBUFFER,K)&&de.drawBuffers(M,K),de.viewport(B),de.scissor(q),de.setScissorTest(ce),j){let he=Ne.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,he.__webglTexture,Q)}else if(pe){let he=V;for(let Se=0;Se<M.textures.length;Se++){let De=Ne.get(M.textures[Se]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Se,De.__webglTexture,Q,he)}}else if(M!==null&&Q!==0){let he=Ne.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,he.__webglTexture,Q)}$=-1};function $r(M){let V=Ne.get(M);return(V.__readFormat!==M.format||V.__readType!==M.type)&&(V.__readFormat=M.format,V.__readType=M.type,V.__formatReadable=_t.textureFormatReadable(M.format),V.__typeReadable=_t.textureTypeReadable(M.type)),V}this.readRenderTargetPixels=function(M,V,Q,K,j,pe,Ae,he=0){if(!(M&&M.isWebGLRenderTarget)){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se){let De=de.getBoundFramebuffer(W.READ_FRAMEBUFFER);de.bindFramebuffer(W.READ_FRAMEBUFFER,Se);try{let Be=M.textures[he],Ze=Be.format,ye=Be.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+he);let qe=$r(Be);if(qe.__formatReadable===!1){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){(0,a.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=M.width-K&&Q>=0&&Q<=M.height-j&&W.readPixels(V,Q,K,j,se.convert(Ze),se.convert(ye),pe)}finally{de.bindFramebuffer(W.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,V,Q,K,j,pe,Ae,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se)if(V>=0&&V<=M.width-K&&Q>=0&&Q<=M.height-j){let De=de.getBoundFramebuffer(W.READ_FRAMEBUFFER);de.bindFramebuffer(W.READ_FRAMEBUFFER,Se);let Be=M.textures[he],Ze=Be.format,ye=Be.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+he);let qe=$r(Be);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.bufferData(W.PIXEL_PACK_BUFFER,pe.byteLength,W.STREAM_READ),W.readPixels(V,Q,K,j,se.convert(Ze),se.convert(ye),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(W.READ_FRAMEBUFFER,De);let lt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await(0,a.probeAsync)(W,lt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(St),W.deleteSync(lt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,V=null,Q=0){let K=Math.pow(2,-Q),j=Math.floor(M.image.width*K),pe=Math.floor(M.image.height*K),Ae=V!==null?V.x:0,he=V!==null?V.y:0;Ge.setTexture2D(M,0),de.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,Ae,he,j,pe),de.unbindTexture()},this.copyTextureToTexture=function(M,V,Q=null,K=null,j=0,pe=0){let Ae,he,Se,De,Be,Ze,ye,qe,St,lt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(Q!==null)Ae=Q.max.x-Q.min.x,he=Q.max.y-Q.min.y,Se=Q.isBox3?Q.max.z-Q.min.z:1,De=Q.min.x,Be=Q.min.y,Ze=Q.isBox3?Q.min.z:0;else{let tt=Math.pow(2,-j);Ae=Math.floor(M.width*tt),he=Math.floor(M.height*tt),M.isDataArrayTexture?Se=lt.depth:M.isData3DTexture?Se=Math.floor(lt.depth*tt):Se=1,De=0,Be=0,Ze=0}K!==null?(ye=K.x,qe=K.y,St=K.z):(ye=0,qe=0,St=0);let st=se.convert(V.format),Gt=se.convert(V.type),we;V.isData3DTexture?(Ge.setTexture3D(V,0),we=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ge.setTexture2DArray(V,0),we=W.TEXTURE_2D_ARRAY):(Ge.setTexture2D(V,0),we=W.TEXTURE_2D),de.activeTexture(W.TEXTURE0),de.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),de.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),de.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let zt=de.getParameter(W.UNPACK_ROW_LENGTH),at=de.getParameter(W.UNPACK_IMAGE_HEIGHT),Zn=de.getParameter(W.UNPACK_SKIP_PIXELS),kt=de.getParameter(W.UNPACK_SKIP_ROWS),Wi=de.getParameter(W.UNPACK_SKIP_IMAGES);de.pixelStorei(W.UNPACK_ROW_LENGTH,lt.width),de.pixelStorei(W.UNPACK_IMAGE_HEIGHT,lt.height),de.pixelStorei(W.UNPACK_SKIP_PIXELS,De),de.pixelStorei(W.UNPACK_SKIP_ROWS,Be),de.pixelStorei(W.UNPACK_SKIP_IMAGES,Ze);let zn=M.isDataArrayTexture||M.isData3DTexture,jn=V.isDataArrayTexture||V.isData3DTexture;if(M.isDepthTexture){let tt=Ne.get(M),Ft=Ne.get(V),un=Ne.get(tt.__renderTarget),ut=Ne.get(Ft.__renderTarget);de.bindFramebuffer(W.READ_FRAMEBUFFER,un.__webglFramebuffer),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<Se;Pt++)zn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.get(M).__webglTexture,j,Ze+Pt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.get(V).__webglTexture,pe,St+Pt)),W.blitFramebuffer(De,Be,De+Ae,Be+he,ye,qe,ye+Ae,qe+he,W.DEPTH_BUFFER_BIT,W.NEAREST);de.bindFramebuffer(W.READ_FRAMEBUFFER,null),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(j!==0||M.isRenderTargetTexture||Ne.has(M)){let tt=Ne.get(M),Ft=Ne.get(V);de.bindFramebuffer(W.READ_FRAMEBUFFER,X),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,k);for(let un=0;un<Se;un++)zn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.__webglTexture,j,Ze+un):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,tt.__webglTexture,j),jn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ft.__webglTexture,pe,St+un):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ft.__webglTexture,pe),j!==0?W.blitFramebuffer(De,Be,De+Ae,Be+he,ye,qe,ye+Ae,qe+he,W.COLOR_BUFFER_BIT,W.NEAREST):jn?W.copyTexSubImage3D(we,pe,ye,qe,St+un,De,Be,Ae,he):W.copyTexSubImage2D(we,pe,ye,qe,De,Be,Ae,he);de.bindFramebuffer(W.READ_FRAMEBUFFER,null),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else jn?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(we,pe,ye,qe,St,Ae,he,Se,st,Gt,lt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(we,pe,ye,qe,St,lt.width,lt.height,Se,st,lt.data):W.texSubImage3D(we,pe,ye,qe,St,Ae,he,Se,st,Gt,lt):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,pe,ye,qe,Ae,he,st,Gt,lt.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,pe,ye,qe,lt.width,lt.height,st,lt.data):W.texSubImage2D(W.TEXTURE_2D,pe,ye,qe,Ae,he,st,Gt,lt);de.pixelStorei(W.UNPACK_ROW_LENGTH,zt),de.pixelStorei(W.UNPACK_IMAGE_HEIGHT,at),de.pixelStorei(W.UNPACK_SKIP_PIXELS,Zn),de.pixelStorei(W.UNPACK_SKIP_ROWS,kt),de.pixelStorei(W.UNPACK_SKIP_IMAGES,Wi),pe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(we),de.unbindTexture()},this.initRenderTarget=function(M){Ne.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),de.unbindTexture()},this.resetState=function(){z=0,O=0,Z=null,de.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return a.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=a.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=a.ColorManagement._getUnpackColorSpace()}};function Wt(e,n=!1){let t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},l=e[0].morphTargetsRelative,d=new a.BufferGeometry;d.morphTargetsRelative=l;let T=0;for(let A=0;A<e.length;++A){let D=e[A],v=0,w=0;if(t!==(D.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in D.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(D.attributes[h]),v++}if(v!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(l!==D.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in D.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(D.morphAttributes[h].length!==e[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(D.morphAttributes[h]),w++}if(w!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(n){let h;if(t)h=D.index.count;else if(D.attributes.position!==void 0)h=D.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;d.addGroup(T,h,A),T+=h}}if(t){let A=0,D=[];for(let v=0;v<e.length;++v){let w=e[v].index;for(let h=0;h<w.count;++h)D.push(w.getX(h)+A);A+=e[v].attributes.position.count}d.setIndex(D)}for(let A in s){let D=Io(s[A]);if(!D)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;d.setAttribute(A,D)}for(let A in o){let D=o[A][0].length;if(D!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[A]=[];for(let v=0;v<D;++v){let w=[];for(let R=0;R<o[A].length;++R)w.push(o[A][R][v]);let h=Io(w);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;d.morphAttributes[A].push(h)}}}return d}function Io(e){let n,t,i,r=-1,s=0;for(let T=0;T<e.length;++T){let A=e[T];if(n===void 0&&(n=A.array.constructor),n!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let D=A.isInterleavedBufferAttribute?a.FloatType:A.gpuType;if(r===-1&&(r=D),r!==D)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=A.count*t}let o=new n(s),l=new a.BufferAttribute(o,t,i),d=0;for(let T=0;T<e.length;++T){let A=e[T];if(A.isInterleavedBufferAttribute){let D=d/t;for(let v=0,w=A.count;v<w;v++)for(let h=0;h<t;h++){let R=A.getComponent(v,h);l.setComponent(v+D,h,R)}}else o.set(A.array,d);d+=A.count*t}return r!==void 0&&(l.gpuType=r),l}var $u=new Float64Array(1),nh=new Int32Array($u.buffer);function Uo(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let i=e.index?e.toNonIndexed():e,r=i.attributes.position,s=r.count,o;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)o=r.array;else{o=new Float64Array(s*3);for(let y=0;y<s;y++)o[3*y+0]=r.getX(y),o[3*y+1]=r.getY(y),o[3*y+2]=r.getZ(y)}let l=Math.cos(n),d=(1+1e-10)/t,T=s/3,A=new Float64Array(T*3);for(let y=0;y<T;y++){let b=9*y,c=o[b+0],E=o[b+1],g=o[b+2],_=o[b+3],P=o[b+4],N=o[b+5],I=o[b+6],X=o[b+7],k=o[b+8],z=I-_,O=X-P,Z=k-N,$=c-_,U=E-P,B=g-N,q=O*B-Z*U,ce=Z*$-z*B,G=z*U-O*$,ie=1/(Math.sqrt(q*q+ce*ce+G*G)||1);A[3*y+0]=q*ie,A[3*y+1]=ce*ie,A[3*y+2]=G*ie}let D=new Int32Array(s),v=new Float64Array(s*3),w=1;for(;w<s*2;)w<<=1;let h=w-1,R=new Int32Array(w),p=0;for(let y=0;y<s;y++){let b=3*y,c=Math.trunc(o[b+0]*d),E=Math.trunc(o[b+1]*d),g=Math.trunc(o[b+2]*d),_=(Math.imul(c,73856093)^Math.imul(E,19349663)^Math.imul(g,83492791))&h;for(;;){let P=R[_];if(P===0){let I=3*p;v[I+0]=c,v[I+1]=E,v[I+2]=g,R[_]=p+1,D[y]=p++;break}let N=3*(P-1);if(v[N+0]===c&&v[N+1]===E&&v[N+2]===g){D[y]=P-1;break}_=_+1&h}}let f=new Int32Array(p+1);for(let y=0;y<s;y++)f[D[y]+1]++;for(let y=0;y<p;y++)f[y+1]+=f[y];let m=new Int32Array(s),C=f.slice(0,p);for(let y=0;y<T;y++){let b=3*y;m[C[D[b+0]]++]=y,m[C[D[b+1]]++]=y,m[C[D[b+2]]++]=y}let S=new Float32Array(s*3);for(let y=0;y<T;y++){let b=3*y,c=A[b+0],E=A[b+1],g=A[b+2];for(let _=0;_<3;_++){let P=b+_,N=D[P],I=0,X=0,k=0;for(let O=f[N],Z=f[N+1];O<Z;O++){let $=3*m[O],U=A[$+0],B=A[$+1],q=A[$+2];c*U+E*B+g*q>l&&(I+=U,X+=B,k+=q)}let z=1/(Math.sqrt(I*I+X*X+k*k)||1);S[3*P+0]=I*z,S[3*P+1]=X*z,S[3*P+2]=k*z}}return i.setAttribute("normal",new a.BufferAttribute(S,3,!1)),i}var Ut=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,No=!1;var $t={firstFrame(){Ut?.game.firstFrameReady()},ready(){Ut?.game.gameReady()},audioOn:()=>Ut?Ut.system.isAudioEnabled():!0,onAudio(e){Ut?.system.onAudioEnabledChange(e)},onPause(e){Ut?.system.onPause(e)},onResume(e){Ut?.system.onResume(e)},score(e){try{Ut?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Ut?.ads||!1,async breakAd(){Ut&&await Ut.ads?.requestInterstitialAd()},async rewardAd(e){return Ut?await Ut.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Ut){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Ut.game.loadData();return No=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Ut.health?.logWarning(),{}}},save(e){if(Ut)No&&Ut.game.saveData(JSON.stringify(e)).catch(()=>Ut.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var Qe,Nn,Fo,Xa,Oo,Ho,oi,Qi,qa,rn=[],Bo=[],pn=[],Ya=[],Go=0,Un=null,Ji=!0,Ja=!1,Ka=0,ko=0,Vo=0,$a=0,Za=()=>{Qe&&(Nn.gain.setTargetAtTime(Ji?.85:0,Qe.currentTime,.02),Ja||!Ji?Qe.suspend():Qe.resume())},rt=()=>Qe&&Ji&&!Ja,Ke=Math.random,Qa=32e3;function Ti(e,n){let t=Math.floor(Qa*e),i=new Float32Array(t);n(i,t,Qa);let r=0;for(let s of i)r=Math.max(r,Math.abs(s));for(let s=0;s<t;s++)i[s]*=.9/(r||1);return i}var si=e=>{let n=Qe.createBuffer(1,e.length,Qa);return n.copyToChannel(e,0),n},ja=(e,n,t,i,r,s)=>{let o=Math.floor(t*n),l=Math.min(e.length-o,Math.floor(r*5*n)),d=i*2*Math.PI/n;for(let T=0;T<l;T++)e[o+T]+=Math.sin(T*d)*Math.exp(-T/(r*n))*s},zo=(e,n,t,i,r,s)=>{let o=Math.floor(t*n),l=Math.min(e.length-o,Math.floor(i*5*n)),d=0;for(let T=0;T<l;T++)d+=(Ke()*2-1-d)*s,e[o+T]+=d*Math.exp(-T/(i*n))*r},Wo=(e,n=0)=>Ti(.75+n*.5,(t,i,r)=>{let s=0,o=1-n*.3;for(let l=0;l<r*(.22+n*.2);l++){let d=l/r;s+=2*Math.PI*(46+90*Math.exp(-d*28))*o/r,t[l]+=Math.sin(s)*Math.exp(-d*(15-n*7))*(1.1+n*.4)}zo(t,r,0,.05,1.5,.35);for(let l=0;l<26+n*26;l++){let d=(.34+n*.4)*Ke()**1.5;zo(t,r,d,.004+Ke()*(.016+n*.014),(.9-d*(1.8-n))*(.4+Ke()),.2+Ke()*.6),l%3===0&&ja(t,r,d,(240+Ke()*900+e*60)*o,.02+Ke()*.05,.2)}for(let l of[173,291,437,688])ja(t,r,.01,l*o*(.9+Ke()*.25),.07+n*.08,.16);for(let l=0;l<9+n*14;l++)ja(t,r,.05+Ke()*(.4+n*.4),2600+Ke()*4200,.012+Ke()*.02,.09)}),Zu=e=>Ti(.6,(n,t,i)=>{let r=0,s=0;for(let o=0;o<t;o++){let l=o/i,d=.04+.35*Math.exp(-l*16);r+=(Ke()*2-1-r)*d,s+=2*Math.PI*(70+330*Math.exp(-l*26))/i,n[o]=r*Math.exp(-l*9)*2.4+Math.sin(s)*Math.exp(-l*17)}for(let o=0;o<9+e*3;o++){let l=Math.floor((.05+Ke()*.38)*i),d=240+Ke()*420,T=Math.floor((.03+Ke()*.05)*i),A=0;for(let D=0;D<T&&l+D<t;D++){let v=D/T;A+=2*Math.PI*d*(1+v*1.4)/i,n[l+D]+=Math.sin(A)*Math.sin(v*Math.PI)*.42*(1-o*.04)}}}),ju=()=>Ti(1.7,(e,n,t)=>{let i=0,r=0,s=0;for(let o=0;o<n;o++){let l=o/t,d=Ke()*2-1;i+=(d-i)*(.03+.4*Math.exp(-l*9)),r+=(d-r)*.012,s+=2*Math.PI*(30+60*Math.exp(-l*10))/t,e[o]=i*Math.exp(-l*4.2)*1.5+r*Math.exp(-l*2)*5+Math.sin(s)*Math.exp(-l*5)}}),Qu=()=>Ti(2,(e,n,t)=>{let i=(s,o,l,d)=>{let T=Math.floor(s*n),A=Math.floor(l*5*t),D=o*2*Math.PI/t;for(let v=0;v<A;v++)e[(T+v)%n]+=Math.sin(v*D)*Math.exp(-v/(l*t))*d},r=(s,o,l,d)=>{let T=Math.floor(s*n),A=Math.floor(o*5*t),D=0;for(let v=0;v<A;v++)D+=(Ke()*2-1-D)*d,e[(T+v)%n]+=D*Math.min(1,v/60)*Math.exp(-v/(o*t))*l};for(let[s,o]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let l=0;l<n;l++){let d=l/n*2*Math.PI;e[l]+=Math.sin(d*s*2)*o*(.7+.3*Math.sin(d*6+s))}for(let s=0;s<150;s++)r((s+Ke())/150,.02+Ke()*.03,.9+Ke()*.8,.05+Ke()*.05);for(let s=0;s<12;s++){let o=(s+Ke()*.12)/12,l=s%3?.55:1;i(o,58,.07,1.1*l);for(let d of[186,262,411,596])i(o,d*(.96+Ke()*.08),.035+Ke()*.03,.42*l);r(o,.012,1.6*l,.3)}for(let s=0;s<46;s++)i(Ke(),300+Ke()*620,.012+Ke()*.03,.09)}),Ju=e=>[112,171,268,391].forEach((n,t)=>ot(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function wt(e,n,t=1,i,r=0){if(Ka>14)return;let s=Qe.createBufferSource(),o=Qe.createGain();if(s.buffer=e,s.playbackRate.value=t,o.gain.value=n,i){let l=Qe.createBiquadFilter();l.type="lowpass",l.frequency.value=i,s.connect(l).connect(o)}else s.connect(o);o.connect(Nn),Ka++,s.onended=()=>Ka--,s.start(r)}function ot(e,n,t,i,r="triangle",s){let o=Qe.createOscillator(),l=Qe.createGain(),d=Qe.currentTime+n;o.type=r,o.frequency.setValueAtTime(e,d),s&&o.frequency.exponentialRampToValueAtTime(s,d+t),l.gain.setValueAtTime(0,d),l.gain.linearRampToValueAtTime(i,d+.006),l.gain.exponentialRampToValueAtTime(1e-4,d+t),o.connect(l).connect(Nn),o.start(d),o.stop(d+t+.02)}var Xo=[0,2,4,7,9],Ce={prepare(){Un??(Un={noise:Ti(2,e=>{for(let n=0;n<e.length;n++)e[n]=Ke()*2-1}),crunch:[0,1,2,3,4].map(e=>Wo(e)),heavy:[0,1].map(e=>Wo(e,1)),bangs:[ju()],steel:Qu(),splats:[0,1,2].map(Zu)})},setEnabled(e){Ji=e,Za()},setPaused(e){Ja=e,Za()},unlock(){if(Qe){Qe.state!=="running"&&rt()&&Qe.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Qe=new e,Nn=Qe.createGain(),Nn.gain.value=0;let n=Qe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,Nn.connect(n).connect(Qe.destination),Ce.prepare(),Fo=si(Un.noise),rn=Un.crunch.map(si),Bo=Un.heavy.map(si),pn=Un.bangs.map(si),Xa=si(Un.steel),Ya=Un.splats.map(si),Un={};let t=(i,r,s)=>{let o=Qe.createBufferSource(),l=Qe.createBiquadFilter(),d=Qe.createGain();return o.buffer=Fo,o.loop=!0,l.type=i,l.frequency.value=r,l.Q.value=s,d.gain.value=0,o.connect(l).connect(d).connect(Nn),o.start(0,Ke()),[l,d]};[Oo,Ho]=t("lowpass",120,1.4),oi=Qe.createBufferSource(),Qi=Qe.createGain(),oi.buffer=Xa,oi.loop=!0,Qi.gain.value=0,oi.connect(Qi).connect(Nn),oi.start(0),qa=t("bandpass",2300,1.2)[1],Za()},roll(e,n,t,i,r,s){if(!rt())return;let o=Qe.currentTime;Oo.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),o,.05),oi.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),o,.08),Ho.gain.setTargetAtTime(r&&n?Math.min(.75,s?Math.sqrt(e)*.115:e*.016):0,o,.04),Qi.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,o,.05),qa.gain.setTargetAtTime(0,o,.06)},crush(e,n,t=0){if(!rt())return;let i=Qe.currentTime,r=Math.max(i,ko+.03),s=t>.5?Bo:rn;if(!(r>i+.1)&&(ko=r,$a=($a+1+Math.floor(Ke()*(s.length-1)))%s.length,wt(s[$a],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+Ke()*.12)*(1+Math.min(n,24)*.008),0,r),qa.gain.setTargetAtTime(.12,i,.01),n>1)){let o=Math.min(n-2,19),l=330*2**((Xo[o%5]+12*Math.floor(o/5))/12);ot(l,r-i+.02,.22,.09),ot(l*2,r-i+.02,.12,.035,"sine")}},slam(e){rt()&&Qe.currentTime>Vo+.12&&(Vo=Qe.currentTime,wt(pn[0],.5*e,1.5,380),wt(rn[0],.35*e,.7,1800))},boost(e=1){if(!rt())return;let n=Qe.currentTime,t=Qe.createBufferSource(),i=Qe.createBiquadFilter(),r=Qe.createGain();t.buffer=Xa,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),i.type="lowpass",i.frequency.setValueAtTime(420,n),i.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(i).connect(r).connect(Nn),t.start(n),t.stop(n+4.4),wt(pn[0],.45+.4*e,.8,600),Ju(e),ot(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(rt()){ot(130,0,1.5,.1,"sawtooth",520),ot(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)ot(78,n,.16,.4,"sine",46)}},short(){rt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>ot(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){rt()&&[180,271,433,690].forEach(e=>ot(e,0,.9,.09,"triangle",e*.98))},coin(e){if(rt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);ot(n,0,.07,.04,"square"),ot(n*1.5,.05,.18,.04,"square")}},pad(){rt()&&(ot(140,0,.5,.12,"sawtooth",620),wt(pn[0],.3,1.9))},splat(e){if(!rt())return;let n=Qe.currentTime,t=Math.max(n,Go+.045);if(t>n+.16)return;Go=t,wt(Ya[Math.floor(Ke()*Ya.length)],.85,.85+Ke()*.35,0,t),wt(rn[0],.22,1.7,1600,t);let i=Math.min(e,19);ot(330*2**((Xo[i%5]+12*Math.floor(i/5))/12),t-n+.02,.2,.06)},slip(){rt()&&ot(980,0,.75,.07,"sine",210)},magnet(){rt()&&(ot(62,0,1.1,.16,"sawtooth",96),ot(124,0,1.1,.06,"square",190))},siren(){if(rt())for(let e=0;e<4;e++)ot(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){rt()&&(wt(pn[0],.7,1.35),wt(rn[1],.5,.5,1100))},blast(e){rt()&&(wt(pn[0],.75,.8,700),ot(70,0,.5,.35,"sine",32),e>2&&wt(rn[2],.5,1.1,0,Qe.currentTime+.06))},clip(){rt()&&wt(rn[Math.floor(Ke()*rn.length)],.6,1.35+Ke()*.2)},bang(e=1){rt()&&wt(pn[0],.95*e,.9+Ke()*.25)},land(e){rt()&&wt(pn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){rt()&&([98,147,233,371].forEach(e=>ot(e,0,.7,.14,"triangle",e*.94)),wt(rn[0],.7,.7))},wall(){rt()&&(wt(pn[0],.6,1.7),wt(rn[0],.5,.62,1500))},gold(){rt()&&[0,4,7,12,16].forEach((e,n)=>ot(784*2**(e/12),n*.05,.3,.07,"square"))},row(e){if(rt()){let n=262*2**(e/12);ot(n,0,.35,.16),ot(n*1.5,0,.35,.09)}},tap(){rt()&&ot(560,0,.06,.07,"sine")},buy(){rt()&&([0,7,12].forEach((e,n)=>ot(330*2**(e/12),n*.05,.3,.12)),wt(rn[0],.25,1.8))},no(){rt()&&ot(190,0,.16,.1,"triangle",140)},jackpot(){if(!rt())return;let e=Qe.currentTime;wt(pn[0],1,.75),wt(rn[0],.8,.5,1600),wt(pn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>ot(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)ot(1300+Ke()*1500,.4+n*.075,.09,.03,"square")},win(e){rt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>ot(392*2**(n/12),.1+t*.09,.5,.13))}};function qo(e,n){let t={x:0,y:0,held:!1},i={},r=null,s=0,o=0,l=0,d=0,T=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",v=>{if(r===null){r=v.pointerId,s=l=v.clientX,o=d=v.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",v=>{if(v.pointerId!==r)return;l=v.clientX,d=v.clientY;let w=T(),h=R=>Math.max(-w,Math.min(w,R));s=l-h(l-s),o=d-h(d-o)});let A=v=>{v.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",A),addEventListener("pointercancel",A);let D={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",v=>{let w=D[v.key];w&&(i[w]=1,v.repeat||n())}),addEventListener("keyup",v=>{let w=D[v.key];w&&(i[w]=0)}),addEventListener("blur",()=>{for(let v in i)i[v]=0;r=null,t.held=!1}),t.read=()=>{let v=T(),w=R=>Math.max(-1,Math.min(1,R)),h=R=>Math.abs(R)<.06?0:R;return t.x=w((i.r?1:0)-(i.l?1:0)+(r!==null?h((l-s)/v):0)),t.y=w((i.u?1:0)-(i.d?1:0)+(r!==null?h((o-d)/v):0)),t},t}var er=e=>document.getElementById(e),tr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,hn=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,mn={weight:hn('<path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke-width="8"/><path d="M17 16a7 7 0 1 1 14 0" fill="none" stroke="#dfe6ff" stroke-width="3.4"/><path d="M13 16h22l7 26H6z" fill="#dfe6ff"/><path d="M13 16h9l-6 26H6z" fill="#fff" stroke="none"/><path d="M13 16h22l7 26H6z" fill="none"/><path d="M18 34h12" stroke-width="5"/>'),speed:hn('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),money:hn('<ellipse cx="24" cy="36" rx="17" ry="8" fill="#f09a00"/><path d="M7 28v8M41 28v8"/><ellipse cx="24" cy="27" rx="17" ry="8" fill="#ffb300"/><path d="M7 18v9M41 18v9"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#ffd93b"/><ellipse cx="24" cy="16.500" rx="8" ry="3.200" fill="#fff0a8" stroke="#c97a00" stroke-width="2"/>'),roll:hn('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:hn('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:hn('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),wide:hn('<rect x="13" y="13" width="22" height="22" rx="4" fill="#dfe6ff"/><path d="M20 13v22M28 13v22" stroke="#8fa3bd"/><rect x="13" y="13" width="22" height="22" rx="4" fill="none"/><path d="M10 15 2 24l8 9zM38 15l8 9-8 9z" fill="#ffd93b"/>'),slam:hn('<path d="m24 3 5 9 10-4-3 10 10 5-10 5 3 10-10-4-5 9-5-9-10 4 3-10-10-5 10-5-3-10 10 4z" fill="#ffd93b"/><path d="M24 14v13m-6-5 6 7 6-7" fill="none" stroke-width="5"/>'),grip:hn('<circle cx="24" cy="24" r="19" fill="#dfe6ff"/><circle cx="24" cy="24" r="11" fill="#ffb300"/><circle cx="24" cy="24" r="4.500" fill="#fff"/><path d="M5 24h8M35 24h8M24 35v8"/>'),lock:hn('<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke-width="7"/><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#c9d1e6" stroke-width="2.600"/><rect x="9" y="21" width="30" height="22" rx="5" fill="#c9d1e6"/><circle cx="24" cy="31" r="3" fill="#1b1d4d"/>'),hand:hn('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},Ri=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function nr(e){let n=er("party");if(n.textContent="",!tr())for(let t=0;t<e;t++){let i=document.createElement("i");i.className="bit",i.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,i.onanimationend=()=>i.remove(),n.append(i)}}function Yo(e,n){if(!e||tr())return;let t=e.getBoundingClientRect(),i=er("coins").getBoundingClientRect(),r=er("party");for(let s=0;s<9;s++){let o=document.createElement("i"),l=t.left+t.width/2-14,d=t.top+t.height/2-14,T=i.left+6-l,A=i.top+5-d,D=(Math.random()-.5)*130,v=-20-Math.random()*70;o.className="coin",o.style.cssText=`left:${l}px;top:${d}px`,r.append(o);let w=o.animate([{transform:"scale(.3)"},{transform:`translate(${D}px,${v}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${T}px,${A}px) scale(.9)`}],{duration:760,delay:s*65,fill:"backwards",easing:"ease-out"});w.onfinish=()=>{o.remove(),n(s)}}}function ir(e,n,t,i=0,r=700){if(!e)return;if(tr()){e.textContent=t(n);return}let s=performance.now(),o=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let l=Math.min(1,(performance.now()-s)/r);e.textContent=t(i+(n-i)*(1-(1-l)**3)),l<1&&requestAnimationFrame(o)};e.dataset.to=n,o()}function ar(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var ea=[];function Ko(e){e?(ea=document.getAnimations().filter(n=>n.playState==="running"),ea.forEach(n=>n.pause())):(ea.forEach(n=>n.play()),ea=[])}function gn(e){let n=e*2654435761>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Xt={hatch:{w:1.2,hw:.95,hl:2,h:1.5,pay:1},sedan:{w:1.6,hw:.98,hl:2.35,h:1.45,pay:1},sport:{w:1.5,hw:1.02,hl:2.3,h:1.18,pay:2},suv:{w:2.3,hw:1.05,hl:2.4,h:1.85,pay:1},pickup:{w:2.5,hw:1.05,hl:2.65,h:1.85,pay:2},van:{w:3,hw:1.08,hl:2.6,h:2.35,pay:2},limo:{w:4,hw:1,hl:4.1,h:1.45,pay:4},bus:{w:11,hw:1.3,hl:5.2,h:3,pay:8,need:40},fuel:{w:8,hw:1.25,hl:4.4,h:2.9,pay:6,boom:1},dump:{w:18,hw:1.6,hl:4,h:3.5,pay:14,need:70},police:{w:1.8,hw:.98,hl:2.35,h:1.6,pay:6},digger:{w:22,hw:2.7,hl:7,h:6.1,pay:20,need:110,big:1.6},wagon:{w:14,hw:2.4,hl:7.1,h:5,pay:16,need:130,big:1.55},train:{w:26,hw:2.5,hl:8.4,h:6,pay:28,need:160,big:1.55},plane:{w:24,hw:7.8,hl:9.3,h:6.6,pay:40,need:180,big:1.5,far:2.2}};Object.assign(Xt,{barrel:{w:.5,hw:1.2,hl:1.2,h:3,pay:3,goo:6481436,color:16757504},melon:{w:.6,hw:1.45,hl:1.9,h:2.8,pay:3,goo:16720960,color:3120698},paint:{w:.5,hw:1.25,hl:1.25,h:2.6,pay:4,goo:1},loo:{w:.6,hw:1.15,hl:1.15,h:3.5,pay:5,goo:1871103,color:1616072}});var on=[16719784,4972570,1626080,16066331,14871058,2372584,16054008,16742930,9055208],ep=16761370,ta=["Misty canyon","Red desert","Snow pass","Night city"],tp={1:"Crush every car",2:"Burst everything that oozes",3:"Red numbers are too heavy for you",4:"They are running away!",5:"Fuel trucks blow up everything near them",6:"Buses need 40 tons",7:"Hit the wedges to jump",8:"Traffic is crossing",9:"Dump trucks need 70 tons",10:"Ice! You will slide",11:"Smash the snowballs or dodge them",12:"Watch the wrecking ball",13:"Police cars swerve away from you",14:"Diggers need 110 tons",15:"The steel gates move",16:"Steer away from the magnets",17:"Green number: smash it. Red number: dodge it",18:"A whole train! It needs 160 tons",19:"Long streaks pay more",20:"Crush the jet! It needs 180 tons"},$o=["Green number: smash it. Red number: dodge it","Crush more cars to roll further at the end","Jets, trains and diggers pay the most","Long streaks pay more"];function np(e,n,t){let i=gn(e*101+9),r=t.cars.filter(w=>!w.move).sort((w,h)=>w.d-h.d),s=["barrel","melon",...e>2?["paint","paint"]:[],...e>4?["loo"]:[]],o=["hatch","sedan",...e>1?["suv","sport"]:[],...e>3?["pickup","van"]:[]],l=w=>w[Math.floor(i()*w.length)],d=w=>{let h=18.5;for(let R of t.gaps)w>R.d&&(h={pipe:18.5,tray:20,deep:15.5}[R.shape]);return h},T=w=>{let h=null,R=null;for(let p of r)if(p.d<=w)h=p;else{R=p;break}return h&&R?h.u+(R.u-h.u)*(w-h.d)/(R.d-h.d):(h??R)?.u??0},A=(w,h,R,p)=>Math.abs(h)+R<d(w)-1.5&&t.cars.every(f=>{let m=Xt[f.kind],C=Math.abs(Math.sin(f.yaw)),S=Math.abs(Math.cos(f.yaw)),y=m.need?3:.5;return Math.abs(f.d-w)>C*m.hw+S*m.hl+p+y||Math.abs(f.u-h)>S*m.hw+C*m.hl+R+y-.2})&&t.gaps.every(f=>w<f.d-7||w>f.d+f.len+14)&&t.kicks.every(f=>w<f.d-5||w>f.d+f.len+4)&&t.walls.every(f=>Math.abs(f.d-w)>6)&&t.hazards.every(f=>Math.abs(f.d-w)>(f.type==="slick"?f.hl:9)),D=(w,h,R,p)=>{let f=Xt[R],m=Math.abs(Math.sin(p)),C=Math.abs(Math.cos(p));A(w,h,C*f.hw+m*f.hl,m*f.hw+C*f.hl)&&t.cars.push({kind:R,d:w,u:h,yaw:p,color:f.color??l(on),extra:!0})},v=(w,h,R)=>{let p=Math.max(-d(w)+7,Math.min(d(w)-7,h));for(let f=-1;f<=1;f++)D(w+(f?1.8:0),p+f*3.3,R,i()*6)};for(let w=e===1?62:44,h=0;w<n-152;w+=7.5,h++){let R=T(w),p=R>2?-1:R<-2?1:i()<.5?-1:1;if(h%3===2?v(w,R,l(s)):D(w,R+(i()-.5)*2,l(o),(i()<.5?1:-1)*Math.PI/2+(i()-.5)*.5),h%2){let f=l(s),m=R+p*(8.5+i()*2.5);for(let C=0;C<3;C++)D(w+C*3.4,m+(i()-.5)*2.4,f,i()*6)}}for(let w=n-146,h=0;w<n-58;w+=14.5,h++)v(w,[0,-4,4][h%3],s[h%s.length])}function Zo(e){let n=gn(e*7+3),t=U=>U[Math.floor(n()*U.length)],i=Math.min(1600,850+e*45),r=[],s=[],o=[],l=[],d=[],T=[],A=[],D=e<2?["hatch","sedan"]:e<4?["hatch","sedan","suv","sport"]:["hatch","sedan","suv","sport","pickup","van",...e>5?["limo"]:[]],v=(U,B,q)=>Math.max(20,Math.round((60+Math.min(e,60)*.7+U/i*200)*(B+n()*q)/5)*5),w=12+Math.min(12,Math.max(0,e-3)*.6),h=0,R=18.5,p="",f=Math.floor(n()*on.length),m=(U,B,q={})=>{f=(f+1+Math.floor(n()*(on.length-1)))%on.length;let ce=q.kind??t(D);r.push({kind:ce,d:U,u:Math.max(3-R,Math.min(R-3,B)),yaw:(n()<.5?1:-1)*Math.PI/2+(n()-.5)*.5,color:on[f],...q})},C=U=>{U.prize=!0,U.h=2,U.need=Math.max(Xt.bus.need,U.need),r.length-=3;for(let B=0;B<6;B++)r.push({kind:"bus",d:U.d+5+B*5.6,u:U.u,yaw:Math.PI/2,color:on[(f+B)%on.length],prize:!0})},S={line(U){let q=h+(n()-.5)*14;for(let ce=0;ce<5;ce++)m(U+ce*10,h+(q-h)*ce/4);return h=q,52},rows(U){for(let B=0;B<3;B++)for(let q=-1;q<=1;q++)m(U+B*14,h+q*5.6);return 46},zig(U){let B=n()<.5?1:-1;for(let q=0;q<6;q++)m(U+q*10,h+B*Math.sin(q/5*Math.PI*2)*6);return 62},wallride(U){let B=h>0?1:h<0?-1:n()<.5?1:-1;for(let q=0;q<6;q++)m(U+q*9,B*(8+6.5*Math.sin(q/5*Math.PI)));return h=B*7,58},goo(U){let B=e===1?"barrel":t(["barrel","barrel","melon",...e>2?["paint","paint"]:[],...e>4?["loo"]:[]]),q=Math.min(R*.4,6),ce=Math.max(-q+3,Math.min(q-3,h));for(let G=0;G<3;G++)for(let ie=0;ie<=G;ie++)m(U+4+G*5,ce+(ie-G/2)*3.4,{kind:B,yaw:n()*6,color:Xt[B].color??t(on)});h=ce;for(let G=0;G<2;G++)m(U+24+G*9,h+(n()-.5)*4);return 44},lot(U){for(let B=0;B<4;B++)for(let q=0;q<2;q++)m(U+B*6.5,h+(q-.5)*3.2,{yaw:(n()-.5)*.1+(q?0:Math.PI)});return 34},bricks(U){let B=n()<.5?-1:1,q=Math.round((16+U/i*Math.min(200,46+e*13))*(.7+n()*.75)/5)*5;s.push({d:U,u:-B*4.2,hw:5.6,h:3.4,need:Math.max(15,q)});for(let ce=0;ce<3;ce++)m(U+14+ce*9,-B*4.2);if(U>i*.34&&R>16&&!s.some(ce=>ce.prize)&&C(s.at(-1)),n()<.7)for(let ce=0;ce<2;ce++)m(U+2+ce*10,B*6.8);return h=-B*4,46},flee(U){for(let B=0;B<4;B++)m(U+B*9,h+(B%2?3:-3),{yaw:0,move:"flee"});return 60},cross(U){for(let B=0;B<4;B++)m(U+B*12,0,{move:"cross",amp:6+n()*3,rate:.9+n()*.5,ph:n()*6});return h*=.5,54},boom(U){m(U+16,h,{kind:"fuel"});for(let B=0;B<8;B++){let q=B/8*Math.PI*2+.4;m(U+16+Math.sin(q)*11,h+Math.cos(q)*7.5)}return 44},big(U){let B=U/i,q=(G,ie,ge)=>e===G?B>.5:e>G&&B>ie&&n()<ge,ce=q(20,.66,.45)?"plane":q(18,.55,.45)?"train":q(14,.5,.45)?"digger":e>=9&&B>.55&&n()<.6?"dump":"bus";if(ce==="plane"){m(U+12,h=Math.max(-2,Math.min(2,h)),{kind:ce,yaw:(n()-.5)*.5,color:16054008});for(let G=0;G<3;G++)m(U+34+G*9,h+(n()-.5)*6);return 64}if(ce==="train"){h=Math.max(-4,Math.min(4,h));let G=t(on);return["train","wagon","wagon"].forEach((ie,ge)=>m(U+46-ge*17,h+(n()-.5)*1.2,{kind:ie,color:G,yaw:(n()-.5)*.12})),66}m(U+6,h,{kind:ce});for(let G=0;G<3;G++)m(U+24+G*9,h+(n()-.5)*5);return 52},slick(U){let B=h>0?-1:1;o.push({type:"slick",d:U+12,u:h,hw:7.5,hl:13}),m(U+6,h-2),m(U+14,h+2.5);for(let q=0;q<4;q++)m(U+28+q*8,h+B*(3+q*1.8));return h+=B*7,60},boulder(U){let B=Math.min(11,R-4.5),q=1.25+n()*.5,ce=n()*6;for(let G=0;G<2;G++)o.push({type:"boulder",d:U+10+G*20,u:0,amp:B,rate:q,ph:ce+G*2.2,r:2.4+n()*.9,need:v(U,.55,.6)});for(let G=0;G<5;G++)m(U+2+G*10,(G%2?1:-1)*(2+n()*4));return h=0,56},ball(U){o.push({type:"ball",d:U+18,u:0,amp:8+n()*2,rate:1.1+n()*.5,ph:n()*6,r:2.9,L:22,need:v(U,.7,.75)});let B=n()<.5?-1:1;for(let q=0;q<5;q++)m(U+4+q*9,B*(4-q*2));return h=-B*4,56},police(U){for(let B=0;B<5;B++)m(U+B*9,h+(B%2?3.2:-3.2),{kind:"police",color:2107450,yaw:0,move:"dodge"});return 62},gate(U){s.push({d:U+14,u:0,hw:4.6,h:4.6,amp:Math.min(7,R-9.5),rate:.9+n()*.5,ph:n()*6,steel:!0,need:v(U,.7,.7)});for(let B=0;B<3;B++)for(let q of[-1,1])m(U+24+B*9,q*(3.4+B));return 54},magnet(U){let B=n()<.5?-1:1;o.push({type:"magnet",d:U+24,u:B,side:B,reach:28}),s.push({d:U+40,u:B*7,hw:4,h:3.4,steel:!0,need:v(U,.95,.6)});for(let q=0;q<6;q++)m(U+4+q*9,-B*(2.5+3.5*Math.sin(q/5*Math.PI)));return h=-B*3,62},jump(U){if(l.length>1||U>i-330||U+190>X(U))return S.line(U);l.push({d:U,u:h,hw:4.6,len:11,h:2.4});for(let B=0;B<4;B++)for(let q=0;q<2;q++)m(U+62+B*9,h+(q-.5)*4.6);return 96}},y=["line","rows","zig","lot","goo",...e>1?["wallride"]:[],...e>2?["bricks","bricks"]:[],...e>3?["flee"]:[],...e>4?["boom","boom"]:[],...e>5?["big"]:[],...e>6?["jump"]:[],...e>7?["cross"]:[]],b=["bricks","big",...e>9?["slick","slick"]:[],...e>10?["boulder","boulder"]:[],...e>11?["ball","ball"]:[],...e>12?["police"]:[],...e>13?["big"]:[],...e>14?["gate","gate"]:[],...e>15?["magnet","magnet"]:[]],c=()=>e>9&&n()<Math.min(.62,.36+(e-10)*.012)?t(b):t(y),E={1:"goo",2:"goo",3:"bricks",4:"flee",5:"boom",6:"big",7:"jump",8:"cross",9:"big",10:"slick",11:"boulder",12:"ball",13:"police",14:"big",15:"gate",16:"magnet",18:"big",20:"big"}[e],g=e===14||e===18||e===20,_=Math.min(5,2+Math.floor(e/4)),P=130,N=Array.from({length:_},(U,B)=>P+(i-360-P)*(B+.3+n()*.2)/_),I=0;function X(U){return N.find(B=>B>U-60)??1e9}function k(U){let B=!N.length,q=B?"pipe":d.length%2?t(["deep","pipe"]):t(["tray","tray","deep"]),ce=I>4?-1:I<-4?1:n()<.5?-1:1,G=ce*(e===1?3:4+n()*4);I+=G;let ie={d:Math.round(U+10),len:14+Math.floor(n()*4),shift:G,shape:q};d.push(ie),R={pipe:18.5,tray:20,deep:15.5}[q],h=0;let ge=ie.d+ie.len+20,Pe=q==="deep"?4:4.8;for(let _e=0;_e<4;_e++)for(let Oe=-1;Oe<=1;Oe++)m(ge+_e*9+(Oe&1)*3,Oe*Pe);return ge+46}let z=[[e<3?.3:.12+n()*.12,"goo"],[.5+n()*.15,"goo"],...E&&E!=="goo"?[[g?.64:.26,E]]:[],...e>8&&!g?[[.68+n()*.06,"big"]]:[]].sort((U,B)=>U[0]-B[0]),O=e===1?46:60,Z=!0;for(;O<i-150;){if(N.length&&O>N[0]){N.shift(),O=k(O);continue}if(!Z&&n()<.3)T.push({d:O+2,u:h}),O+=14;else if(!Z&&n()<.35){let B=Math.max(-9,Math.min(9,h+(n()-.5)*14));for(let q=0;q<6;q++)A.push({d:O+q*4,u:h+(B-h)*q/5});h=B,O+=28}let U=Z?e===1?"line":t(["line","lot"]):c();!Z&&z.length&&O>i*z[0][0]?U=z.shift()[1]:U===p&&(U=c()),U==="big"&&O<i*.35&&(U="rows"),p=U,Z=!1,O+=S[U](O)+12+n()*8,h=Math.max(-9,Math.min(9,h+(n()-.5)*w))}let $=r.filter(U=>!Xt[U.kind].need&&U.kind!=="fuel"&&U.kind!=="police"&&!Xt[U.kind].goo&&!U.move);for(let U=0;U<2;U++){let B=$[Math.floor((.25+n()*.7)*$.length)];B&&(B.gold=!0,B.color=ep)}return np(e,i,{cars:r,walls:s,hazards:o,kicks:l,gaps:d}),{n:e,len:i,gaps:d,pads:T,coins:A,world:Math.floor((e-1)/4)%ta.length,cars:r,walls:s,hazards:o,kicks:l,tip:tp[e]??$o[e%$o.length],bend:Math.min(.3,.06+e*.02),seed:e}}var sn=12,Qn=[1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,5],na=["hatch","hatch","sedan","sport","suv","pickup","van","van","limo","bus","bus","dump"];var ip=13,jt=24,aa=175,or=45,ia={pipe:{flat:9,wall:9.5,R:11},tray:{flat:14.5,wall:5.5,R:6.2},deep:{flat:6.5,wall:9,R:9.6}};for(let e of Object.values(ia))e.edge=e.flat+e.wall;var qt=(e,n=ia.pipe)=>{let t=Math.min(n.wall,Math.max(0,Math.abs(e)-n.flat));return n.R-Math.sqrt(n.R*n.R-t*t)},li=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),rr=(e,n,t)=>e+(n-e)*t;function jo(e){let n=gn(e.seed*13+1),t=e.len,i=n()*6,r=n()*6,s=n()*6,o=[],l=[0],d=[],T=[];{let g=-14,_=ia.pipe,P=0;for(let N of e.gaps){let I={...N,end:N.d+N.len,i:d.length,off0:P,off1:P+N.shift,s0:_,s1:ia[N.shape]};d.push(I),T.push({a:g,b:I.d,s:_,off:P}),g=I.end,_=I.s1,P=I.off1}T.push({a:g,b:t,s:_,off:P,last:!0})}let A=g=>{let P=-.24-.28*(1-Math.max(0,Math.min(1,g/(t-95))))+.012*Math.sin(g/40+i);for(let N of d)g<=N.d&&(P=rr(P,P+.12,li((g-(N.d-24))/22)));return P*(1-li((g-(t-95))/65))+.24*li((g-(t-48))/44)};for(let g of d)g.drop=-A(g.d)*g.len+13*(g.len/45)**2+1.5;for(let g=0;g<=t+1;g++){let _=d.find(P=>g>P.d&&g<P.end);o.push(_?(-_.drop-A(_.d)/2-A(_.end)/2)/(_.len-1):A(g)),g&&l.push(l[g-1]+(o[g-1]+o[g])/2)}let D=g=>{for(let _ of d)if(g>_.d&&g<_.end)return _;return null},v=g=>{for(let _ of T)if(g<=_.b)return _;return T[T.length-1]},w=g=>(g=Math.min(g,t),li(g/160)*e.bend*(34*Math.sin(g/150+s)-34*Math.sin(s)+13*Math.sin(g/71+i)-13*Math.sin(i))),h=g=>{let _=D(g);return w(g)+(_?rr(_.off0,_.off1,li((g-_.d)/_.len)):v(g).off)},R=g=>{if(g<=0)return o[0]*g;let _=Math.min(t,Math.floor(g)),P=g-_;return l[_]+o[_]*P+(o[_+1]-o[_])*P*P/2},p=R(t)-ip,f=h(t),m=t+6,C=t+138,S=15,y=C+sn*S+16,b=y+70,c=e.kicks.map(g=>({...g,x:h(g.d)+g.u})),E={L:e,len:t,numAt:7.4,cx:h,curve:w,yAt:R,deckY:p,endX:f,d0:m,d1:b,row0:C,rowGap:S,boss:y,kicks:c,gaps:d,pieces:T,gapAt:D,pieceAt:v,shape:g=>v(g).s,slope:g=>o[Math.max(0,Math.min(t,Math.round(g)))],nextGap:g=>{for(let _ of d)if(_.d>=g)return _;return null},room(g,_){let P=I=>I.edge-.4-_*.75,N=D(g);return N?rr(P(N.s0),Math.min(P(N.s1),N.s1.flat+1.5),li((g-N.d)/N.len)):P(v(g).s)},y(g,_){if(_<=t){if(D(_))return null;let P=R(_)+qt(g-h(_),v(_).s);for(let N of c)_>N.d&&_<N.d+N.len&&Math.abs(g-N.x)<N.hw&&(P+=N.h*((_-N.d)/N.len)**1.5);return P}return _>=m&&_<=b?p:null},normal(g,_,P){let I=E.y(g,_)??0;if(P.x=P.z=0,P.y=1,_>t-.4||D(_))return I;let X=v(_),k=Math.max(X.a+.01,_-.4),z=Math.min(X.b,_+.4),O=($,U)=>R(U)+qt($-h(U),X.s);P.x=-(O(g+.4,_)-O(g-.4,_))/(2*.4),P.z=(O(g,z)-O(g,k))/(z-k);let Z=Math.hypot(P.x,1,P.z);return P.x/=Z,P.y/=Z,P.z/=Z,I}};E.coins=[];for(let g of d)for(let _=0;_<7;_++){let P=1+_*4,N=g.d+P,I=P/48,X=R(g.d)+2.6+A(g.d)*P-13*I*I;E.coins.push({d:N,x:h(N),y:N<g.end?X:Math.max(X,R(N)+1.6)})}for(let g of e.coins){let _=h(g.d)+g.u;E.coins.push({d:g.d,x:_,y:E.y(_,g.d)+1.6})}return E.pads=e.pads.map(g=>{let _=h(g.d)+g.u;return{...g,x:_,y:E.y(_,g.d)}}),E}var ci=[{id:"weight",name:"Weight",base:60,up:1.26,is:e=>12+e*3+" tons"},{id:"speed",name:"Speed",base:60,up:1.26,max:26,is:e=>"+"+Math.round(e*2.5)+"%"},{id:"money",name:"Income",base:80,up:1.26,is:e=>"+"+e*15+"%"},{id:"wide",name:"Width",base:170,up:3,max:5,lv:4,is:e=>e*5+"% wider",say:"Hits more cars at once"},{id:"slam",name:"Slam",base:180,up:3,max:5,lv:7,is:e=>Math.round(bi(e))+" m blast",say:"Every landing knocks cars flying"},{id:"grip",name:"Grip",base:140,up:3,max:5,lv:10,is:e=>e*15+"% less slip",say:"Beats ice, oil and magnets"}],bi=e=>e?4+e*1.8:0,sr=(e,n)=>{let t=ci.find(i=>i.id===e);return n>=(t.max??1e9)?1/0:t.lv&&!n?0:Math.round(t.base*t.up**n/5)*5},Ai=[{id:"steel",name:"Steel coil",price:0,dot:"#4a5561"},{id:"road",name:"Road roller",price:800,dot:"#ff8a00"},{id:"spike",name:"Spike drum",price:2500,dot:"#8c1d1d"},{id:"gear",name:"Giant gear",price:6e3,dot:"#1f7a8c"},{id:"gold",name:"Gold coil",price:15e3,dot:"#ffc21a"},{id:"lava",name:"Lava roll",price:4e4,dot:"#ff3d00"}];var Wn=1/120,ap=26,lr=e=>Math.min(4.6,1.5*(e/12)**.34),ra=e=>12+e.weight*3,rp=e=>34*(1+Math.min(26,e.speed)*.025),oa=e=>1+e.money*.15,di=(e,n)=>e.u+(e.amp?e.amp*Math.sin(n*e.rate+e.ph):0),op=e=>52+Math.min(e,30)*7,sp=[.79,.85,.84,.87,.88,.91,.92,.92,.92],sa=e=>sp[e-1]??.9+Math.max(0,Math.min(.04,(e-9)*.002)),Qo=(e,n)=>{let t=Math.max(0,(e-.3)/(sa(n)-.3));return t>1-1e-9?1:t},fi=(e,n,t)=>e+(n-e)*t,es=.0254,cr=e=>{let n=Math.max(1,Math.round(e/es));return n+(n===1?" inch":" inches")},lp=(e,n)=>Math.sqrt(2*n*Math.max(0,e)),cp=1e-4,fp=e=>e>=1?sn+1:1+Math.floor(e*sn),Jo=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),_n=(e,n,t)=>Math.max(n,Math.min(t,e)),wi=class{constructor(n,t,i=Math.random()){this.luck=i,this.track=n,this.L=n.L,this.up=t,this.tons=ra(t),this.vmax=rp(t),this.t=0,this.phase="run",this.events=[],this.R=lr(this.tons),this.wide=1.02*(1+(t.wide??0)*.05),this.grip=Math.min(5,t.grip??0)*.15,this.slip=0,this.W=this.R*this.wide,this.x=0,this.d=6,this.v=0,this.vx=0,this.vy=0,this.y=n.y(0,6)+this.R,this.ground=!0,this.spin=0,this.steer=0,this.n={x:0,y:1,z:0},this.combo=0,this.comboT=0,this.best=0,this.crushed=0,this.coins=0,this.row=0,this.E=this.E0=0,this.air=0,this.cars=n.L.cars.map((s,o)=>this.put({...s,x:n.cx(s.d)+s.u,i:o,ramp:!0})),this.total=this.cars.filter(s=>!s.K.goo).length;let r=gn(n.L.n*91+5);for(let s=0;s<sn;s++){let o=Xt[na[s]],l=Math.max(3.4,o.hw*2+1.5),d=Math.floor((jt-3)/l);for(let T=-d;T<=d;T++)this.cars.push(this.put({kind:na[s],d:n.row0+s*n.rowGap,x:n.endX+T*l,yaw:0,color:on[Math.floor(r()*on.length)],i:this.cars.length,row:s}))}this.walls=n.L.walls.map((s,o)=>({...s,i:o,x:n.cx(s.d)+s.u,y:n.y(n.cx(s.d)+s.u,s.d),state:0})),this.hazards=n.L.hazards.map((s,o)=>{let l={...s,i:o,state:0,cool:0};return this.place(l,0),l});for(let s of this.walls)s.x=n.cx(s.d)+di(s,0);this.loot=n.coins.map(s=>({...s})),this.pads=n.pads.map(s=>({...s})),this.got=0}place(n,t){let i=this.track,r=di(n,t);if(n.x=i.cx(n.d)+r,n.type==="ball")n.y=i.yAt(n.d)+n.L+n.r+.3-Math.sqrt(n.L*n.L-r*r);else if(n.type==="boulder"){let s=i.shape(n.d),o=Math.max(0,Math.abs(r)-s.flat);n.y=i.yAt(n.d)+qt(r,s)+n.r/Math.sqrt(1+(o/s.R)**2/Math.max(.1,1-(o/s.R)**2))}else n.y=i.yAt(n.d);return n}knock(n,t){this.tons=Math.max(ra(this.up)*.8,this.tons*.92),this.combo=0,(!this.track.nextGap(this.d)||this.track.nextGap(this.d).d-this.d>or+15)&&(this.v*=t),this.vx=n*13}slam(){let n=bi(this.up.slam??0);if(!n)return;let t=0;for(let i of this.cars)if(!i.state&&i.ramp&&!(i.K.need>this.tons)){let r=i.x-this.x,s=i.d-this.d,o=Math.hypot(Math.max(0,Math.abs(r)-this.W),s);o<n&&s>-4&&(t++,this.fling(i,(Math.sign(r)||1)*(5+7*Math.random()),this.v*.55+6*Math.random(),12+7*(1-o/n),"slam"),i.K.boom&&this.boom(i))}this.emit("slam",{n:t,r:this.W+n})}put(n){let t=Xt[n.kind];n.K=t,n.state=0,n.n={x:0,y:1,z:0},n.y=this.track.normal(n.x,n.d,n.n);let i=Math.abs(Math.sin(n.yaw)),r=Math.abs(Math.cos(n.yaw));return n.ex=r*t.hw+i*t.hl,n.ed=i*t.hw+r*t.hl,n}hitRate(){let n=0;for(let t of this.cars)t.ramp&&!t.K.goo&&(t.state===1||t.state===2||t.d<this.d)&&n++;return n?this.crushed/n:1}emit(n,t){this.events.push({type:n,...t})}gain(n){this.crushed+=n.ramp&&!n.K.goo?1:0,this.combo++,this.comboT=1.25,this.best=Math.max(this.best,this.combo),this.coins+=(n.gold?25:n.K.pay*(n.extra?.35:1))*(1+Math.min(this.combo,50)*.02)*oa(this.up),this.tons+=n.K.w*(n.extra?.15:n.ramp?.6:.1)}fling(n,t,i,r,s){n.state=2,n.fl={x:t,y:r,d:i},this.gain(n),this.emit("fling",{c:n,why:s})}boom(n){this.emit("boom",{x:n.x,y:n.y+1.5,d:n.d,c:n});for(let t of this.cars)if(!t.state&&Math.abs(t.d-n.d)<16){let i=t.x-n.x,r=t.d-n.d,s=Math.hypot(i,r);if(s<16){let o=20*(1.3-s/16);this.fling(t,i/(s+.1)*o,r/(s+.1)*o+this.v*.4,13+12*(1-s/16),"boom"),t.K.boom&&this.boom(t)}}}hit(n){let t=n.K,i=Math.min(this.W+n.ex-Math.abs(n.x-this.x),2*Math.min(n.ex,this.W))/(2*Math.min(n.ex,this.W)),r=Math.sign(n.x-this.x)||1;if(t.need&&this.tons<t.need&&n.ramp){if(n.state=3,this.tons=Math.max(ra(this.up)*.8,this.tons*.92),n.fl={x:r*5,y:9,d:this.v*.9},this.v*=.42,this.combo=0,this.emit("bonk",{c:n}),n.prize)for(let s of this.cars)s.prize&&!s.state&&(s.state=3,s.fl={x:r*(4+Math.random()*5),y:8,d:this.v},this.emit("fling",{c:s,why:"row"}));return}if(i<.3&&!t.goo){this.fling(n,r*(9+this.v*.12),this.v*.8,9+this.v*.12,"clip"),t.boom&&this.boom(n);return}if(n.state=1,this.gain(n),this.emit("crush",{c:n,over:i,combo:this.combo}),t.boom&&this.boom(n),!n.ramp){for(let s of this.cars)if(!s.state&&s.row===n.row&&Math.abs(s.x-this.x)<this.W+7){let o=Math.sign(s.x-this.x)||1;Math.abs(s.x-this.x)>this.W+s.ex*.4&&this.fling(s,o*(6+8*Math.random()),this.v*.5,7+7*Math.random(),"row")}}}step(n){let t=Wn,i=this.track,r=i.len;if(this.t+=t,this.phase==="over")return this.movers(t);this.steer+=(_n(n.x,-1,1)-this.steer)*Math.min(1,14*t),this.R+=(lr(this.tons)-this.R)*Math.min(1,7*t),this.W=this.R*this.wide,this.slip=Math.max(0,this.slip-t);let s=this.d>r,o=i.shape(this.d).flat,l=this.x-i.cx(this.d),d=this.d;if(!s){let S=this.vmax*(.62+1.35*Math.max(-.05,-i.slope(this.d)));this.ground&&(this.v+=(S-this.v)*(S>this.v?.85:.25)*t+(this.v<14?13*t:0)),this.v=Math.min(this.v,66);let y=i.nextGap(this.d);if(y&&this.ground&&y.d-this.d<or){let c=_n(this.vmax*1.2,46,62);this.v<c&&(this.v=Math.min(c,this.v+42*t)),this.jump!==y.i&&(this.jump=y.i,this.emit("strip",{}))}let b=i.gapAt(this.d);if(b&&this.over!==b.i&&(this.over=b.i,this.emit("leap",{})),this.d>r-aa){this.boost||(this.boost=!0,this.fury=Qo(this.hitRate(),i.L.n),this.emit("boost",{f:this.fury}));let c=fi(41,_n(this.vmax*1.6,60,76),this.fury);this.v<c&&(this.v+=(c-this.v)*1.5*t+9*t)}}let T=!s&&this.ground&&Math.abs(l)>o?-Math.sign(l)*(qt(Math.abs(l)+.3,i.shape(this.d))-qt(Math.abs(l)-.3,i.shape(this.d)))/.6*13:0,A=0;if(!s)for(let S of this.hazards){let y=S.d-this.d;S.type==="slick"?this.ground&&Math.abs(y)<S.hl&&Math.abs(S.x-this.x)<S.hw+this.W*.3&&(S.state||(S.state=1,this.emit("slick",{h:S})),this.slip=.55):S.type==="magnet"&&Math.abs(y)<S.reach&&(A+=S.side*14*Jo((1-Math.abs(y)/S.reach)*1.6)*(1-this.grip),S.state||(S.state=1,this.emit("magnet",{h:S})))}this.mag=A;let D=7*(1+this.grip*.7),v=_n(this.slip/.3,0,1)*(1-this.grip);this.vx+=(this.steer*(s?15*_n(this.v/25,0,1):23*(1+this.grip*.35))+T*.55+A-this.vx)*(this.ground?fi(D,1.1,v):3.2)*t,this.d+=this.v*t,this.x+=this.vx*t+(d<=r?i.curve(this.d)-i.curve(d):0);let w=s?(S=>(jt-1-this.W)*(1-S)+1.5*S)(this.near?Jo((this.d-i.boss+150)/75):0):i.room(this.d,this.W),h=i.cx(this.d);Math.abs(this.x-h)>w&&(this.x=h+Math.sign(this.x-h)*w,this.vx=0),this.spin+=this.v*t/this.R;let R=i.y(this.x,this.d);i.normal(this.x,this.d,this.n);let p=!s&&R!=null&&Math.abs(this.x-h)>o-this.W?Math.min(1,(Math.abs(this.x-h)-o+this.W)/3)*this.W*this.W/(2*i.shape(this.d).R):0,f=R==null?-1e9:R+this.R/Math.max(.6,this.n.y)+p,m=this.y;if(this.vy-=ap*t,this.y+=this.vy*t,this.y<=f){let S=_n((f-m)/t,-60,40),y=S-this.vy;if(this.y=this.ground||f-this.y<.3?f:this.y+.3,!this.ground&&this.air>.18&&(this.emit("land",{hit:y,big:this.d>r}),this.phase==="run"&&this.slam()),this.vy=Math.min(S,this.boost?18:10),this.ground=!0,this.air=0,this.phase==="fly"){this.phase="deck",this.E0=this.E=this.v*.58*(this.tons/op(i.L.n))**.6,this.cruise=fi(24,Math.max(56,this.v*.9),this.fury),this.goal=fp(this.fury),this.near=this.goal>sn,this.lucky=this.near&&this.luck<cp;{let b=sa(i.L.n);this.miss=Math.round(5-4*_n((this.hitRate()-b)/(1-b),0,1))*es}this.stopD=this.lucky?i.boss+9:this.near?i.boss-this.miss-this.edge:this.spot(this.goal),this.brake=Math.max(fi(7,11,this.fury),this.v*this.v/2/Math.max(1,this.stopD-this.d))}}else this.air+=t,this.air>.06&&(this.ground=!1);this.phase==="run"&&this.d>r&&(this.phase="fly",this.fury=Qo(this.hitRate(),i.L.n),this.v=_n(this.v,fi(36,44,this.fury),fi(42,76,this.fury)),this.vy=_n(this.vy,8,13.5),this.ground=!1,this.emit("launch",{})),this.phase==="deck"&&this.deck(t),this.ground&&!this.near&&(this.comboT-=t)<0&&this.combo&&(this.combo=0);let C=this.y-this.R;for(let S of this.cars){if(S.state)continue;let y=S.d-this.d;y>14||y<-12||Math.abs(y)<S.ed+this.R*.8&&Math.abs(S.x-this.x)<this.W+S.ex-.25&&C<S.y+S.K.h*.85+(Math.abs(this.x-h)>o?1.5:0)&&this.hit(S)}for(let S of this.walls)if(!S.state&&this.d+this.R*.8>S.d&&this.d<S.d+3&&Math.abs(S.x-this.x)<S.hw+this.W-.3&&C<S.y+S.h){if(S.steel&&this.tons<S.need){S.state=1,this.knock(Math.sign(this.x-S.x)||1,.6),this.emit("wall",{w:S,ok:!1});continue}S.state=1;let y=this.tons>=S.need;y?this.coins+=8*oa(this.up):(this.v*=.4,this.tons=Math.max(ra(this.up)*.8,this.tons*.92),this.combo=0),this.emit("wall",{w:S,ok:y})}for(let S of this.hazards)if(S.need&&!S.state&&(S.cool-=t)<=0&&Math.abs(S.d-this.d)<this.R+S.r&&Math.abs(S.x-this.x)<this.W+S.r-.3&&Math.abs(S.y-this.y)<this.R+S.r){let y=this.tons>=S.need;y?(S.state=1,this.coins+=15*oa(this.up),this.tons+=2,this.combo++,this.comboT=1.25):(S.cool=1.5,this.knock(Math.sign(this.x-S.x)||1,.6)),this.emit("smash",{h:S,ok:y})}for(let S of this.loot)!S.got&&Math.abs(S.d-this.d)<this.R+.8&&Math.abs(S.x-this.x)<this.W+1&&Math.abs(S.y-this.y)<this.R+1.8&&(S.got=!0,this.got++,this.coins+=2*oa(this.up),this.emit("coin",{o:S,n:this.got}));for(let S of this.pads)!S.got&&this.ground&&Math.abs(S.d-this.d)<3.5&&Math.abs(S.x-this.x)<this.W+1.8&&(S.got=!0,this.v=Math.min(66,this.v+11),this.emit("pad",{o:S}));this.movers(t)}spot(n){let t=this.track,i=Xt[na[n]];return t.row0+(n-1)*t.rowGap+Math.min(t.numAt,i?t.rowGap-i.hl-lr(this.tons+12)*.8-.4:99)}get edge(){return this.reach??this.R*1.1}deck(n){let t=this.track,i=Math.floor(_n((this.d+this.R*.6-t.row0-3.5)/t.rowGap+1,0,sn+2));for(;this.row<i&&this.row<sn;)this.row++,this.emit("row",{r:this.row,mult:Qn[this.row-1]});let r=this.left=(this.near&&!this.lucky?t.boss-this.miss-this.edge:this.stopD)-this.d,s=this.lucky?t.boss-this.edge-this.d:r;this.v=Math.min(this.v+(this.cruise-this.v)*(this.cruise>this.v?2:.9)*n,lp(r,this.brake)),!this.endV&&this.d>=t.row0&&(this.endV=this.v),this.near&&s<16&&!this.tease&&(this.tease=!0,this.emit("tease",{})),this.lucky&&s<=0&&!this.burst&&(this.burst=!0,this.row=sn+1,this.emit("jackpot",{})),r<.01&&(this.v=0,this.lucky||(this.near?(this.miss=t.boss-this.edge-this.d,this.emit("short",{m:this.miss})):this.emit("stop",{r:this.row,mult:Qn[this.row-1]})),this.finish())}finish(){this.phase="over";let n=this.total?this.crushed/this.total:1;this.result={pct:n,stars:n>=.8?3:n>=.55?2:n>=.25?1:0,crushed:this.crushed,total:this.total,mult:this.row?Qn[this.row-1]:1,coins:Math.round(this.coins),paid:Math.round(this.coins*(this.row?Qn[this.row-1]:1)),tons:Math.round(this.tons),best:this.best,miss:this.near&&!this.lucky?this.miss:null,jackpot:!!this.lucky},this.emit("over",{r:this.result})}movers(n){for(let t of this.hazards)t.amp&&!t.state&&this.place(t,this.t);for(let t of this.walls)t.amp&&(t.x=this.track.cx(t.d)+di(t,this.t));for(let t of this.cars){if(t.state||!t.move)continue;let i=t.d-this.d;if(i>220||i<-20)continue;let r=this.track;if(t.move==="flee")i<75&&(t.go=Math.min(1,(t.go??0)+n*.8)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.42*n,t.x=r.cx(t.d)+t.u);else if(t.move==="dodge"){i<80&&(t.go=Math.min(1,(t.go??0)+n*.9)),t.go&&t.d<Math.min(r.len-130,(r.nextGap(t.d)?.d??1e9)-9)&&(t.d+=t.go*this.vmax*.36*n);let l=i<42?Math.sign(t.x-this.x)||1:0,d=r.shape(t.d).flat+2;t.sw=(t.sw??0)+(l-(t.sw??0))*5*n,t.u=_n(t.u+t.sw*7.5*n,-d,d),t.x=r.cx(t.d)+t.u,t.yaw=-t.sw*.4}else{let l=this.t*t.rate+t.ph;t.x=r.cx(t.d)+Math.sin(l)*t.amp,t.yaw=Math.cos(l)>0?-Math.PI/2:Math.PI/2}this.track.normal(t.x,t.d,t.n),t.y=r.y(t.x,t.d);let s=Math.abs(Math.sin(t.yaw)),o=Math.abs(Math.cos(t.yaw));t.ex=o*t.K.hw+s*t.K.hl,t.ed=s*t.K.hw+o*t.K.hl}}};var pt={},nt=gn(77);function Yt(e,n,t,i,r=!0){let s=document.createElement("canvas");s.width=e,s.height=n,t(s.getContext("2d"),e,n);let o=new u.CanvasTexture(s);return r&&(o.colorSpace=a.SRGBColorSpace),o.anisotropy=8,i&&(o.wrapS=o.wrapT=a.RepeatWrapping),o.userData.keep=!0,o}var la=(e,n="#fff",t=256,i=128,r="#14171c")=>Yt(t,i,s=>{s.font=`${i*.78}px Stencil, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",r&&(s.lineWidth=i*.16,s.strokeStyle=r,s.strokeText(e,t/2,i*.54,t-24)),s.fillStyle=n,s.fillText(e,t/2,i*.54,t-24)});function ts(){pt.ramp=Yt(1024,1024,(i,r,s)=>{i.fillStyle="#e9e4da",i.fillRect(0,0,r,s);for(let o=0;o<16;o++)i.fillStyle=`rgba(${nt()<.5?"120,104,84":"255,255,250"},${.03+nt()*.07})`,i.fillRect(o%4*256,(o>>2)*256,256,256);for(let o=0;o<2600;o++)i.fillStyle=`rgba(70,56,40,${nt()*.07})`,i.fillRect(nt()*r,nt()*s,1+nt()*3,2+nt()*26);for(let o=0;o<22;o++){i.strokeStyle=`rgba(40,34,30,${.08+nt()*.16})`,i.lineWidth=2+nt()*7;let l=nt()*r,d=nt()*s,T=(nt()-.5)*160;i.beginPath(),i.moveTo(l,d),i.quadraticCurveTo(l+T,d+120,l+T*.6,d+200+nt()*300),i.stroke()}i.strokeStyle="rgba(70,54,40,.55)",i.lineWidth=4;for(let o=0;o<=4;o++)i.beginPath(),i.moveTo(o*256,0),i.lineTo(o*256,s),i.moveTo(0,o*256),i.lineTo(r,o*256),i.stroke();i.fillStyle="rgba(50,40,30,.6)";for(let o=0;o<4;o++)for(let l=0;l<4;l++)for(let[d,T]of[[14,14],[242,14],[14,242],[242,242]])i.beginPath(),i.arc(l*256+d,o*256+T,4,0,7),i.fill()},!0);let e=(i,r,s,o,l,d)=>{i.fillStyle=o,i.fillRect(0,0,r,s);for(let T=0;T<700;T++)i.fillStyle=nt()<.5?l:d,i.globalAlpha=nt()*.16,i.fillRect(nt()*r,nt()*s,1+nt()*4,40+nt()*400);i.globalAlpha=1},n=(i,r,s,o,l)=>{i.save(),i.fillStyle=l,i.font=`${s*.2}px Stencil, sans-serif`,i.textAlign="center",i.textBaseline="middle";for(let d of[.25,.75])i.fillText(o,r/2,s*d,r*.76);i.restore()};pt.steel=Yt(512,1024,(i,r,s)=>{e(i,r,s,"#7b8791","#20262c","#dfe8ee");for(let o=0;o<5;o++)i.fillStyle=`rgba(${o%2?"20,26,32":"225,235,242"},.22)`,i.fillRect(0,s*(.08+o*.2),r,26+nt()*40);i.fillStyle="#171b20",i.fillRect(0,s*.5-5,r,10),n(i,r,s,"HEAVY","rgba(255,255,255,.8)")}),pt.road=Yt(512,1024,(i,r,s)=>{e(i,r,s,"#ff8a00","#8a3b00","#ffd08a"),i.fillStyle="#1a1c20";for(let o=-s;o<s*2;o+=170)i.beginPath(),i.moveTo(0,o),i.lineTo(r/2,o+90),i.lineTo(r,o),i.lineTo(r,o+70),i.lineTo(r/2,o+160),i.lineTo(0,o+70),i.fill()}),pt.spike=Yt(256,512,(i,r,s)=>e(i,r,s,"#a32222","#260606","#ff8d7a")),pt.gear=Yt(256,512,(i,r,s)=>{e(i,r,s,"#24a0b4","#062a33","#b9f4ff")}),pt.gold=Yt(512,1024,(i,r,s)=>{e(i,r,s,"#ffc12e","#a35b00","#fff3c0"),i.fillStyle="rgba(120,60,0,.7)",i.fillRect(0,s/2-5,r,10),n(i,r,s,"SOLID GOLD","rgba(122,62,0,.75)")});let t=(i,r,s,o,l)=>{i.fillStyle=o,i.fillRect(0,0,r,s),i.strokeStyle=l,i.lineCap="round";let d=gn(9);for(let T=0;T<46;T++){let A=d()*r,D=d()*s,v=d()*6;i.lineWidth=3+d()*9,i.beginPath(),i.moveTo(A,D);for(let w=0;w<7;w++)v+=(d()-.5)*1.9,A+=Math.cos(v)*34,D+=Math.sin(v)*34,i.lineTo(A,D);i.stroke()}};pt.lava=Yt(512,1024,(i,r,s)=>t(i,r,s,"#221a19","#ff6a1f")),pt.lavaE=Yt(512,1024,(i,r,s)=>t(i,r,s,"#000","#ff5a10")),pt.face=Yt(512,512,(i,r)=>{let s=r/2;i.fillStyle="#b9b4a9",i.fillRect(0,0,r,r);for(let o=60;o<s;o+=3)i.strokeStyle=`rgba(${nt()<.6?"60,58,54":"245,242,232"},${.2+nt()*.45})`,i.lineWidth=1+nt()*2,i.beginPath(),i.arc(s+(nt()-.5)*3,s+(nt()-.5)*3,o,0,7),i.stroke();i.strokeStyle="#23282e",i.lineWidth=9;for(let o=0;o<4;o++){let l=o*Math.PI/2+.5;i.beginPath(),i.moveTo(s+Math.cos(l)*70,s+Math.sin(l)*70),i.lineTo(s+Math.cos(l)*s,s+Math.sin(l)*s),i.stroke()}}),pt.pad=Yt(128,192,(i,r,s)=>{i.fillStyle="#0a7cff",i.fillRect(0,0,r,s),i.strokeStyle="#fff",i.lineWidth=18,i.lineJoin="round";for(let o=34;o<s;o+=62)i.beginPath(),i.moveTo(24,o+24),i.lineTo(r/2,o-18),i.lineTo(r-24,o+24),i.stroke()}),pt.brick=Yt(512,256,(i,r,s)=>{i.fillStyle="#d9c9b8",i.fillRect(0,0,r,s);for(let o=0;o<8;o++)for(let l=-1;l<8;l++){let d=150+nt()*50;i.fillStyle=`rgb(${d+20},${d*.42},${d*.32})`,i.fillRect(l*64+o%2*32+3,o*32+3,58,26)}}),pt.steelgate=Yt(512,256,(i,r,s)=>{i.fillStyle="#ffc21a",i.fillRect(0,0,r,s),i.fillStyle="#1a1c20";for(let o=-s;o<r+s;o+=128)i.beginPath(),i.moveTo(o,s),i.lineTo(o+64,s),i.lineTo(o+64+s,0),i.lineTo(o+s,0),i.fill();i.fillStyle="#5b6470",i.fillRect(0,0,r,26),i.fillRect(0,s-26,r,26),i.fillRect(0,0,22,s),i.fillRect(r-22,0,22,s),i.fillStyle="#c9d1da";for(let o=11;o<=r;o+=70)for(let l of[13,s-13])i.beginPath(),i.arc(o,l,6,0,7),i.fill()}),pt.lot=Yt(512,512,(i,r,s)=>{i.fillStyle="#5a6068",i.fillRect(0,0,r,s);for(let o=0;o<4e3;o++)i.fillStyle=`rgba(${nt()<.5?"20,24,30":"190,196,204"},${nt()*.14})`,i.fillRect(nt()*r,nt()*s,2,2)},!0),pt.win=Yt(128,256,(i,r,s)=>{i.fillStyle="#10131f",i.fillRect(0,0,r,s);for(let o=6;o<s;o+=16)for(let l=6;l<r;l+=15)nt()<.55&&(i.fillStyle=["#ffd98a","#fff3cf","#8fd4ff","#ff9ec7"][Math.floor(nt()*4)],i.globalAlpha=.35+nt()*.65,i.fillRect(l,o,9,9),i.globalAlpha=1)},!0)}var fr=[1.1,7.5,12],ns={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function dr(e){let n=ns[e]??ns.steel,t=new u.Group,i=new u.Group;t.add(i);let r=(C,S)=>{let y=new a.Mesh(C,S);return y.castShadow=!0,i.add(y),y},s=new u.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let C=s.attributes.uv;for(let S=0;S<C.count;S++)C.setXY(S,1-C.getY(S),C.getX(S))}r(s,new u.MeshStandardMaterial({map:pt[n.map],metalness:n.metalness,roughness:n.roughness,...n.glow?{emissive:16777215,emissiveMap:pt[n.glow],emissiveIntensity:1.6}:{}}));let o=[];for(let C of[-1,1])o.push(new u.CylinderGeometry(C>0?.965:1,C>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-C*.985,0,0));if(e==="steel"||e==="gold")for(let C of[-.55,.55])o.push(new u.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(C,0,0));r(Wt(o),new u.MeshStandardMaterial({color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:a.DoubleSide}));let l=new u.RingGeometry(.3,.97,48,1);if(r(Wt([1,-1].map(C=>l.clone().rotateY(C*Math.PI/2).translate(C,0,0))),new u.MeshStandardMaterial({map:pt.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),r(new u.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new u.MeshStandardMaterial({color:1316635,side:a.DoubleSide,roughness:.9})),e==="spike"){let C=[];for(let S=0;S<6;S++)for(let y=0;y<14;y++)C.push(new u.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((y+S%2/2)/14*Math.PI*2).translate(-.8+S*.32,0,0));r(Wt(C),new u.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(e==="gear"){let C=[];for(let S=0;S<18;S++)C.push(new a.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(S/18*Math.PI*2));r(Wt(C),new u.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let d=96,T=new a.BoxGeometry(.34,.035,.42,3,1,4),A=T.attributes.position;for(let C=0;C<A.count;C++){let S=A.getZ(C),y=A.getX(C),b=1.028+A.getY(C)+Math.sin(y*23+S*17)*.004;A.setXYZ(C,y+Math.sin(S*19)*.03,Math.cos(S)*b,Math.sin(S)*b)}let D=new u.InstancedMesh(T,new u.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),d);D.count=0,D.frustumCulled=!1,i.add(D);let v=new u.Object3D,w=new a.Color,h=0;for(let C=0;C<d;C++)D.setColorAt(C,w.set(16777215));let R=new a.Matrix4,p=new a.Vector3,f=C=>fr.some(S=>Math.abs(C-S)<.3)?.33:0,m=(C,S)=>{let y=Math.cos(C),b=Math.sin(C),c=0,E=(g,_)=>{c=Math.max(c,(g*b-_*y)*S+f(S+(g*y+_*b)*S))};for(let g=0;g<180;g++)E(Math.cos(g/90*Math.PI)*1.012,Math.sin(g/90*Math.PI)*1.012);for(let g of i.children){let _=g.geometry.attributes.position;if(g!==D)for(let P=0;P<_.count;P++)E(_.getY(P),_.getZ(P));else for(let P=0;P<D.count;P++){D.getMatrixAt(P,R);for(let N=0;N<_.count;N++)p.fromBufferAttribute(_,N).applyMatrix4(R),E(p.y,p.z)}}return c};return t.userData={spin:i,reach:m,clear(){h=0,D.count=0},stick(C,S,y,b=1){let c=h++%d;v.position.set(Math.max(-.8,Math.min(.8,S)),0,0),v.rotation.set(y,0,0),v.scale.set((.5+Math.random()*.9)*b,1+c%24*.0018,.7+Math.random()*.5),v.updateMatrix(),D.setMatrixAt(c,v.matrix),D.setColorAt(c,w.set(C)),D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0,D.count=Math.min(d,h)}},t}var is=[16758062,16732072,3528447,6160266,16742972,11037695],as=[16727972,16751164,3528447,9067519].map(e=>new a.Color(e)),ca=16752704,dp=[9125849,3127462,14209610,14700687],ss={value:0},ur={transparent:!0,depthWrite:!1,blending:a.AdditiveBlending},Ci=e=>(e.userData.keep=!0,e),rs=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],up=Ci(new a.ShaderMaterial({...ur,uniforms:{t:ss},vertexShader:"attribute vec4 ip;attribute vec3 ic;uniform float t;varying vec2 u;varying vec3 c;void main(){u=position.xy;vec4 p=modelViewMatrix*vec4(ip.xyz,1.);float z=length(p.xyz),s=max(ip.w,z*.0026);c=ic*(.8+.2*sin(t*2.4+ip.z*.12))*smoothstep(3.,14.,z)*(1.-.72*smoothstep(150.,700.,z));p.xyz*=1.-min(.5,s*.5/z);p.xy+=u*s;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float d=length(u);if(d>1.)discard;vec2 a=abs(u);float h=pow(1.-d,2.6)*.55,s=(max(0.,1.-a.x*16.)+max(0.,1.-a.y*16.))*(1.-d)*(1.-d)*.5,k=smoothstep(.24,.13,d);gl_FragColor=vec4(c*(h+s)+mix(c,vec3(1.),.55)*k,1.);}"})),pp=Ci(new a.ShaderMaterial({...ur,side:a.DoubleSide,vertexShader:"varying vec3 n,v,c;varying float y;void main(){y=position.y;mat3 m=mat3(instanceMatrix);vec3 q=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));n=normalMatrix*(m*q);vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);v=p.xyz;c=instanceColor*smoothstep(9.,34.,length(p.xyz));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v,c;varying float y;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*e*e*(1.-y)*(1.-y*.6),1.);}"})),hp=Ci(new u.MeshBasicMaterial({vertexColors:!0,toneMapped:!1,side:a.DoubleSide})),mp=Ci(new a.ShaderMaterial({...ur,vertexColors:!0,side:a.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"varying vec3 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);c=color*(1.-.85*smoothstep(90.,420.,length(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),gp=Ci(new u.MeshLambertMaterial({color:8358088})),ls=new u.CylinderGeometry(1,.05,1,20,1,!0).translate(0,.5,0);ls.userData.keep=!0;var ui=(e=0,n=0,t=0)=>new a.Vector3(e,n,t),da=new a.Color,yi=new u.Object3D,_p=ui(0,1,0),os=e=>{let n=(e/90%4+4)%4,t=Math.floor(n);return da.copy(as[t]).lerp(as[(t+1)%4],n-t)};function fa(e){let n=e[0].length,t=[],i=[],r=[];e.forEach((o,l)=>o.forEach((d,T)=>{if(t.push(d[0],d[1],d[2]),i.push(d[3],d[4],d[5]),l&&T){let A=(l-1)*n+T-1,D=A+1,v=A+n;r.push(A,D,v,D,v+1,v)}}));let s=new a.BufferGeometry;return s.setAttribute("position",new a.Float32BufferAttribute(t,3)),s.setAttribute("color",new a.Float32BufferAttribute(i,3)),s.setIndex(r),s}function cs(e,n,t){let i=[],r=[],s=[],o=[],l=[],d=(g,_,P,N,I,X=1)=>i.push(g,_,P,N,...rs(I).map(k=>k*X)),T=(g,_,P)=>[e.cx(_)+g,e.yAt(_)+P,-_],A=(g,_,P)=>[...g,_.r*P,_.g*P,_.b*P],D=g=>e.L.hazards.every(_=>_.type!=="ball"&&_.type!=="magnet"||Math.abs(_.d-g)>8),v=(g,_,P,N,I,X,k)=>{o.push(new u.CylinderGeometry(.2,.32,I+3,6).translate(_,P+I/2-1.5,N),new u.TorusGeometry(3.4,.2,5,7,Math.PI/2).rotateY(g>0?0:Math.PI).translate(_-g*3.4,P+I,N),new a.BoxGeometry(2.6,.42,1.2).translate(_-g*4.4,P+I+3.35,N));let z=ui(_-g*4.6,P+I+3,N);d(z.x,z.y,z.z,3.4,ca),l.push([z,ui(...X).sub(z),8,ca,.3]),k&&s.push(k)},w=0;for(let g of e.pieces){let _=g.s.edge,P=qt(_,g.s),N=g.a+.3,I=g.b-.3,X=[];for(let k=N;k<I;k+=4)X.push(k);X.push(I);for(let k of[-1,1]){r.push(fa(X.map(z=>{let O=os(z+(k>0?180:0));return[A(T(k*(_+.1),z,P+.09),O,1),A(T(k*(_+.75),z,P+.09),O,1)]}))),s.push(fa(X.map(z=>{let O=os(z+(k>0?180:0));return[0,1.2,2.6,4.6].map((Z,$)=>A(T(k*(_-Z),z,qt(_-Z,g.s)+.05),O,[.34,.15,.05,0][$]))})));for(let z=N+2;z<I;z+=6)d(...T(k*(_+1),z,P+2.05),1.9,is[Math.round(z/6+(k>0?3:0))%6])}for(let k=Math.max(34,N+11);k<I-9;k+=26){if(!D(k))continue;let z=w++%2?1:-1,O=da.set(ca).clone(),Z=[];for(let $=0;$<=10;$++)Z.push(Array.from({length:11},(U,B)=>{let q=k+($/5-1)*12,ce=z*4+(B/5-1)*9.5,G=Math.max(0,1-($/5-1)**2-(B/5-1)**2);return q<N||q>I?A(T(ce,Math.max(N,Math.min(I,q)),0),O,0):A(T(ce,q,qt(ce,g.s)+.05),O,G*G*.26)}));v(z,...T(z*(_+1.9),k,P),12,T(z*3.5,k,0),fa(Z))}}let h=e.endX,R=e.deckY;for(let g=e.d0+4;g<e.d1;g+=6)for(let _ of[-1,1])d(h+_*(jt+1.3),R+2.3,-g,1.9,is[Math.round(g/6+(_>0?3:0))%6]);for(let g=e.d0+24;g<e.d1-8;g+=44)for(let _ of g<e.row0?[-1,1]:[-1]){let P=da.set(ca).clone(),N=[];for(let I=0;I<=10;I++)N.push(Array.from({length:11},(X,k)=>{let z=Math.max(0,1-(I/5-1)**2-(k/5-1)**2);return A([h+_*13+(k/5-1)*13,R+.06,-g-(I/5-1)*15],P,z*z*.26)}));v(_,h+_*(jt+2.6),R,-g,14,[h+_*12,R,-g],fa(N))}t.forEach(([g,_,P,N,I],X)=>{if(X%4)return;let k=[6160266,16758062,3528447,16732072][(X>>2)%4];for(let z of[-1,1])for(let O of[-1,1])d(g+z*N/2,_+.8,P+O*I/2,2.6,k,.9)});let p=[];for(let g=0;g<12;g++){let _=g%2?1:-1,P=60+g*(e.d1+420)/11,N=e.cx(P)+_*(95+g*67%170);p.push(l.length),l.push([ui(N,e.yAt(Math.min(P,e.len))-40,-P),ui(-_*.32,1,-.12).multiplyScalar(520),34+g%3*9,dp[g%4],.62,g*1.7])}let f=new a.PlaneGeometry(2,2),m=new u.InstancedBufferGeometry,C=new u.InstancedInterleavedBuffer(new Float32Array(i),7);m.index=f.index,m.setAttribute("position",f.attributes.position),m.setAttribute("ip",new u.InterleavedBufferAttribute(C,4,0)),m.setAttribute("ic",new u.InterleavedBufferAttribute(C,3,4)),m.instanceCount=i.length/7;let S=new u.InstancedMesh(ls,pp,l.length),y=(g,_)=>{let[P,N,I]=l[g];yi.position.copy(P),b.copy(N).normalize(),_&&(b.x+=Math.sin(_*.33)*.42,b.z+=Math.cos(_*.21)*.2,b.normalize()),yi.quaternion.setFromUnitVectors(_p,b),yi.scale.set(I,N.length(),I),yi.updateMatrix(),S.setMatrixAt(g,yi.matrix)},b=ui();l.forEach((g,_)=>{y(_),S.setColorAt(_,da.setRGB(...rs(g[3]).map(P=>P*g[4])))});let c=g=>Wt(g.map(_=>_.index?_.toNonIndexed():_)),E=[new a.Mesh(c(o),gp),new a.Mesh(c(r),hp),new a.Mesh(c(s),mp),S,new a.Mesh(m,up)];return E.forEach((g,_)=>{g.frustumCulled=!1,_>1&&(g.renderOrder=_)}),n.add(...E),g=>{ss.value=g;for(let _ of p)y(_,g+l[_][5]*7+.01);S.instanceMatrix.needsUpdate=!0}}var vp=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0}],Ot=(e,n)=>new u.MeshLambertMaterial({color:e,...n}),vt=e=>Wt(e.map(n=>n.index?n.toNonIndexed():n)),ua=new a.ShaderMaterial({side:a.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new a.Color},low:{value:new a.Color},sun:{value:new a.Color},dir:{value:new a.Vector3},gnd:{value:new a.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function xp(e,n,t,i){let r=(m,C,S)=>{let y=[],b=[],c=[],E=m[0].length;m.forEach((_,P)=>_.forEach((N,I)=>{if(y.push(...N),b.push(...C?C(I,P):[0,0]),P&&I){let X=(P-1)*E+I-1,k=X+1,z=X+E,O=z+1;S?c.push(X,z,k,k,z,O):c.push(X,k,z,k,O,z)}}));let g=new a.BufferGeometry;return g.setAttribute("position",new a.Float32BufferAttribute(y,3)),g.setAttribute("uv",new a.Float32BufferAttribute(b,2)),g.setIndex(c),g.computeVertexNormals(),g},s=(m,C,S=0)=>[e.cx(C)+m,e.yAt(C)+S,-C],d=new u.MeshLambertMaterial({map:pt.ramp,color:t.ramp}),T=Ot(3881532,{side:a.DoubleSide}),A=Ot(2895411),D=Ot(2303274,{side:a.DoubleSide}),v=[],w=[];for(let m of e.pieces){let C=m.s.edge,S=qt(C,m.s),y=N=>qt(N,m.s),b=[],c=[];for(let N=9;N>0;N--)b.push(-m.s.flat-m.s.wall*N/9);for(let N=-3;N<=3;N++)b.push(m.s.flat*N/3);for(let N=1;N<=9;N++)b.push(m.s.flat+m.s.wall*N/9);let E=[0];for(let N=1;N<b.length;N++)E.push(E[N-1]+Math.hypot(b[N]-b[N-1],y(b[N])-y(b[N-1])));let g=m.a+(m.a>0?.001:0);for(let N=g;N<m.b-1;N+=3)c.push(N);c.push(m.b);for(let N=0;N<c.length-1;N+=40){let I=c.slice(N,N+40+1);if(I.length<2)break;let X=new a.Mesh(vt([r(I.map(z=>b.map(O=>s(O,z,y(O)))),(z,O)=>[E[z]/16,I[O]/16]),...[-1,1].map(z=>r(I.map(O=>[s(z*C,O,S),s(z*(C+1.6),O,S)]),(O,Z)=>[O*.1,I[Z]/16],z<0))]),d);X.receiveShadow=!0,n.add(X),n.add(new a.Mesh(vt([...[-1,1].map(z=>r(I.map(O=>[s(z*(C+1.6),O,S),s(z*(C+1.6),O,-2.4)]),null,z<0)),r(I.map(z=>[s(-C-1.6,z,-2.4),s(C+1.6,z,-2.4)]),null,!0)]),T));let k=[];for(let z of[-1,1]){for(let O=N?1:0;O<I.length;O++)if((N+O)%2===0||I[O]===m.b){let Z=s(z*(C+1),I[O],S+.85);k.push(new a.BoxGeometry(.24,1.8,.24).translate(...Z))}for(let O=1;O<I.length;O++)for(let Z of[.8,1.6]){let $=s(z*(C+1),I[O-1],S+Z),U=s(z*(C+1),I[O],S+Z),B=U[0]-$[0],q=U[1]-$[1],ce=U[2]-$[2],G=Math.hypot(B,q,ce);k.push(new a.BoxGeometry(.14,.26,G).rotateX(Math.asin(-q/-G)*1).rotateY(Math.atan2(-B,-ce)).translate(($[0]+U[0])/2,($[1]+U[1])/2,($[2]+U[2])/2))}}n.add(new a.Mesh(vt(k),A))}let _=[-C-1.6,...b,C+1.6],P=N=>y(Math.max(-C,Math.min(C,N)));for(let N of[...m.a>0?[g]:[],m.b])v.push(r([_.map(I=>s(I,N,P(I)+.04)),_.map(I=>s(I,N,-2.4))]));m.a>0&&v.push(r([g,g+.7].map(N=>_.map(I=>s(I,N,P(I)+.05))))),w.push(r([m.b-1.6,m.b].map(N=>b.map(I=>s(I,N,y(I)+.06)))))}n.add(new a.Mesh(vt(v),D),new a.Mesh(vt(w),Ot(16730911)));let h=[];for(let m of e.gaps)for(let C=m.d-40;C<m.d-6;C+=11)for(let S of[-1,1])h.push(r([[s(0,C+4.4,.07),s(S*5.2,C,.07)],[s(0,C+1.4,.07),s(S*5.2,C-3,.07)]]));h.length&&n.add(new a.Mesh(vt(h),new u.MeshBasicMaterial({color:687359,side:a.DoubleSide})));let R=e.pads.map(m=>r([-3,-1,1,3].map(C=>[-1,-.33,.33,1].map(S=>[m.x+S*2.2,e.y(m.x+S*2.2,m.d+C)+.09,-m.d-C])),(C,S)=>[C/3,S/3]));R.length&&n.add(new a.Mesh(vt(R),new u.MeshBasicMaterial({map:pt.pad,side:a.DoubleSide})));let p=i.coins=new u.InstancedMesh(new u.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Ot(16762394,{emissive:9067008}),Math.max(1,e.coins.length));p.frustumCulled=!1,n.add(p);let f=[];for(let m=e.len-aa;m<e.len-12;m+=13)for(let C of[-1,1])f.push(r([[s(0,m+5,.07),s(C*6.5,m,.07)],[s(0,m+1.8,.07),s(C*6.5,m-3.2,.07)]]));n.add(new a.Mesh(vt(f),new u.MeshBasicMaterial({color:16730911,side:a.DoubleSide})));for(let m of e.kicks){let S=[];for(let E=0;E<=8;E++){let g=m.d+m.len*E/8*.999;S.push([-1,-.5,0,.5,1].map(_=>[m.x+_*m.hw,e.y(m.x+_*m.hw*.98,g+.001)+.03,-g]))}let y=E=>[E[0],e.yAt(-E[2])-.4,E[2]],b=new a.Mesh(vt([r(S),r([S[8],S[8].map(y)]),...[0,4].map(E=>r(S.map(g=>[g[E],y(g[E])]),null,E===0))]),Ot(16730911,{side:a.DoubleSide}));b.receiveShadow=!0,b.castShadow=!0,n.add(b);let c=[];for(let E=0;E<3;E++){let g=m.d+2.6+E*2.6,_=P=>e.y(m.x,g+P)+.1;for(let P of[-1,1])c.push(r([[[m.x,_(1.5),-g-1.5],[m.x+P*2.2,_(0),-g]],[[m.x,_(.7),-g-.7],[m.x+P*2.2,_(-.8),-g+.8]]]))}n.add(new a.Mesh(vt(c),new u.MeshBasicMaterial({color:16777215,side:a.DoubleSide})))}}function Mp(e,n,t,i){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],s=[];for(let E=-160;E<=e.d1+950;E+=32)s.push(E);let o=i()*9,l=(E,g)=>{let _=Math.max(0,Math.abs(E)-45),P=Math.sin(E*.021+g*.013+o)*.5+Math.sin(E*.047-g*.029+o*2)*.3+Math.sin(g*.071+E*.09)*.2,N=Math.max(0,g-e.d1-90);return Math.min(_,200)*.17*(1+P)+(_>260?(t.night?20:150)*Math.min(1,(_-260)/60)*(.8+P*.5):0)+P*9+Math.min(1,N/700)*150*(.8+P*.6)},d=E=>e.yAt(Math.min(Math.max(E,0),e.len))-46-Math.max(0,E-e.len)*.03,T=(E,g)=>d(g)+l(E,g),A=[],D=[],v=new a.Color(t.ground),w=new a.Color(t.rock),h=new a.Color,R=(E,g)=>[E+e.cx(g),T(E,g),-g],p=(E,g,_)=>{A.push(...E,...g,..._);let P=g[0]-E[0],N=g[1]-E[1],I=g[2]-E[2],X=_[0]-E[0],k=_[1]-E[1],z=_[2]-E[2],O=N*z-I*k,Z=I*X-P*z,$=P*k-N*X,U=Math.abs(Z)/Math.hypot(O,Z,$);h.copy(w).lerp(v,Math.max(0,Math.min(1,(U-.62)*5))).offsetHSL(0,0,(i()-.5)*.035);for(let B=0;B<3;B++)D.push(h.r,h.g,h.b)};for(let E=0;E<s.length-1;E++)for(let g=0;g<r.length-1;g++){let _=R(r[g],s[E]),P=R(r[g+1],s[E]),N=R(r[g],s[E+1]),I=R(r[g+1],s[E+1]);p(_,P,N),p(P,I,N)}let f=new a.BufferGeometry;f.setAttribute("position",new a.Float32BufferAttribute(A,3)),f.setAttribute("color",new a.Float32BufferAttribute(D,3)),f.computeVertexNormals(),n.add(new a.Mesh(f,new u.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let m=new u.Object3D,C=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,S=E=>{let g=-120+i()*(e.d1+800);return[(i()<.5?-1:1)*(E+i()**1.6*330),g]};if(t.kind==="tower"){let E=new a.BoxGeometry(1,1,1).translate(0,.5,0),g=new u.InstancedMesh(E,new u.MeshBasicMaterial({map:pt.win}),C),_=[];for(let P=0;P<C;P++){let[N,I]=S(48);m.position.set(N+e.cx(I),T(N,I)-6,-I),m.scale.set(14+i()*16,26+i()*i()*170,14+i()*16),m.rotation.set(0,0,0),m.updateMatrix(),g.setMatrixAt(P,m.matrix),g.setColorAt(P,h.setHSL(.55+i()*.3,.35,.55+i()*.25)),_.push([m.position.x,m.position.y+m.scale.y,-I,m.scale.x,m.scale.z])}return g.frustumCulled=!1,n.add(g),_}let y=(E,g)=>{let _=E.index?E.toNonIndexed():E,P=_.attributes.position.count,N=new Float32Array(P*3);h.set(g);for(let I=0;I<P;I++)h.toArray(N,I*3);return _.setAttribute("color",new a.BufferAttribute(N,3)),_},b=t.kind==="pine"?Wt([y(new u.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([E,g,_])=>[y(new u.ConeGeometry(E,g,7).translate(0,_,0),t.tree),...t.snow?[y(new u.ConeGeometry(E*.72,g*.66,7).translate(0,_+g*.2,0),16777215)]:[]])]):Wt([y(new u.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),y(new u.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),y(new u.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),y(new u.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),y(new u.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),c=new u.InstancedMesh(b,new u.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),C);for(let E=0;E<C;E++){let[g,_]=S(30),P=(t.kind==="pine"?1.1:.9)+i()*1.3;m.position.set(g+e.cx(_),T(g,_)-1,-_),m.rotation.set(0,i()*6,0),m.scale.set(P,P*(.85+i()*.5),P),m.updateMatrix(),c.setMatrixAt(E,m.matrix),c.setColorAt(E,h.setHSL(0,0,.72+i()*.28))}c.frustumCulled=!1,n.add(c)}function Ep(e,n,t,i,r){let s=new a.Vector3;for(let o of e.L.hazards){let l=e.cx(o.d),d=e.yAt(o.d),T=new u.Group;if(T.userData.h=o,o.type==="slick"){let D=[],v=[],w=p=>{for(let f=0;f<34;f++){let m=f/34*Math.PI*2,C=p*(1+.1*Math.sin(m*3+o.d)+.07*Math.sin(m*7)),S=o.u+Math.cos(m)*o.hw*C,y=o.d+Math.sin(m)*o.hl*C;D.push(e.cx(y)+S,e.y(e.cx(y)+S,y)+.07,-y)}},h=[.02,.35,.65,.85,1];h.forEach(w);for(let p=0;p<h.length-1;p++)for(let f=0;f<34;f++){let m=p*34+f,C=p*34+(f+1)%34;v.push(m,C,m+34,C,C+34,m+34)}let R=new a.BufferGeometry;R.setAttribute("position",new a.Float32BufferAttribute(D,3)),R.setIndex(v),R.computeVertexNormals(),T.add(new a.Mesh(R,new u.MeshStandardMaterial({color:t.snow?10478847:723986,roughness:.04,metalness:t.snow?.1:.35,transparent:!0,opacity:t.snow?.82:.93,side:a.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(o.type==="boulder"){let A=new u.IcosahedronGeometry(1,t.snow?3:1),D=A.attributes.position;for(let w=0;w<D.count;w++){s.fromBufferAttribute(D,w);let h=t.snow?1:1+.13*Math.sin(s.x*5.1+s.y*7.3)+.09*Math.sin(s.z*8.7+s.x*3);D.setXYZ(w,s.x*h,s.y*h,s.z*h)}A.computeVertexNormals();let v=new a.Mesh(A,new u.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new a.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));v.scale.setScalar(o.r),v.castShadow=!0,t.snow&&v.add(new a.Mesh(vt([0,1,2,3,4,5,6].map(w=>new u.IcosahedronGeometry(.17,0).translate(...s.setFromSphericalCoords(.95,w*.8+.3,w*2.4).toArray()))),Ot(8360870))),T.add(v),r.moving=!0}else if(o.type==="ball"){let A=e.shape(o.d),D=A.edge+2.4,v=o.L+o.r+.3,w=qt(A.edge,A),h=new a.Mesh(vt([...[-1,1].flatMap(C=>[new a.BoxGeometry(.9,v-w+3,.9).translate(C*D,(v+w)/2-1.5,0),new a.BoxGeometry(.4,6.4,.4).rotateZ(C*.8).translate(C*(D-2.2),v-2.2,0)]),new a.BoxGeometry(D*2+1,1,1.1).translate(0,v,0),new a.BoxGeometry(1.8,.9,1.7).translate(0,v-.7,0)]),Ot(16757274));h.position.set(l,d,-o.d),n.add(h);let R=T.userData.swing=new u.Group,p=o.L;R.position.set(l,d+v,-o.d);let f=new a.Mesh(vt([new u.SphereGeometry(o.r,22,16),new u.CylinderGeometry(.5,.7,.8,10).translate(0,o.r+.1,0)]).translate(0,-p,0),new u.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),m=new a.Mesh(new u.CylinderGeometry(o.r*1.012,o.r*1.012,.6,24,1,!0).translate(0,-p,0),Ot(16726815));f.castShadow=!0,R.add(f,m,new a.Mesh(vt(Array.from({length:14},(C,S)=>new a.BoxGeometry(S%2?.34:.14,(p-o.r)/14+.05,S%2?.14:.34).translate(0,-(S+.5)*(p-o.r)/14,0))),Ot(2303533))),T.add(R)}else if(o.type==="magnet"){let A=e.shape(o.d),D=o.side*(A.flat+4.5),v=qt(A.flat+4.5,A)+11,w=o.side*(A.edge+2.2),h=new u.Group,R=new u.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),p=[-1,1].map(S=>new u.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,S*2.6,0)),f=[-1,1].map(S=>new u.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,S*2.6,0));h.add(new a.Mesh(vt([R,...p]),Ot(15736622)),new a.Mesh(vt(f),new u.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),h.children[0].castShadow=!0,h.position.set(l+D,d+v,-o.d),o.side<0&&(h.rotation.y=Math.PI),h.rotation.order="YZX",h.scale.setScalar(1.7),T.userData.magnet=h,n.add(new a.Mesh(vt([new a.BoxGeometry(1,v+6,1).translate(l+w,d+v/2,-o.d),new a.BoxGeometry(Math.abs(w-D),1,1).translate(l+(w+D)/2,d+v,-o.d)]),Ot(16757274)));let m=[];for(let S of[-17,-8.5,0,8.5])for(let y of[-4.5,0,4.5]){let b=(c,E)=>{let g=o.d+S+E;return[e.cx(g)+y+c*o.side,e.y(e.cx(g)+y+c*o.side,g)+.08,-g]};for(let c of[-1,1])for(let E of[[b(1.5,0),b(0,c*2),b(-1.1,c*2)],[b(1.5,0),b(-1.1,c*2),b(.4,0)]])m.push(...E.flat())}let C=new a.BufferGeometry;C.setAttribute("position",new a.Float32BufferAttribute(m,3)),C.computeVertexNormals(),n.add(new a.Mesh(C,new u.MeshBasicMaterial({color:16723790,side:a.DoubleSide}))),T.add(h)}n.add(T),r.hazards.push(T)}}function fs(e){let n=new u.Group,t=vp[e.L.world],i=gn(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[]};xp(e,n,t,r),Ep(e,n,t,i,r);let s=Mp(e,n,t,i);t.night&&(r.tick=cs(e,n,s));let o=[];for(let R=24;R<e.len;R+=48){if(e.gapAt(R))continue;let p=e.shape(R).edge;for(let f of[-1,1])o.push(new a.BoxGeometry(1.5,90,1.5).translate(e.cx(R)+f*(p-1),e.yAt(R)-46.5,-R));o.push(new a.BoxGeometry(p*2,1.6,1.4).translate(e.cx(R),e.yAt(R)-14,-R))}for(let R=e.d0+14;R<e.d1;R+=48)for(let p of[-1,1])o.push(new a.BoxGeometry(3,90,3).translate(e.endX+p*(jt-4),e.deckY-47,-R));n.add(new a.Mesh(vt(o),Ot(t.night?4870008:8091504)));let l=e.d1-e.d0,d=e.endX,T=e.deckY,A=new a.Mesh(new a.PlaneGeometry(jt*2+4,l).rotateX(-Math.PI/2).translate(d,T,-(e.d0+l/2)),Ot(16777215,{map:pt.lot}));{let R=A.geometry.attributes.uv;for(let p=0;p<4;p++)R.setXY(p,R.getX(p)*6,R.getY(p)*l/9)}A.receiveShadow=!0,n.add(A);let D=[];for(let R of[-1,1])D.push(new a.BoxGeometry(1.4,3,l).translate(d+R*(jt+1.3),T+.4,-(e.d0+l/2)));D.push(new a.BoxGeometry(jt*2+4,2.4,.6).translate(d,T-1.3,-e.d0)),n.add(new a.Mesh(vt(D),Ot(16730911)));let v=[new a.PlaneGeometry(jt*2,.3).rotateX(-Math.PI/2).translate(d,T+.03,4.6-e.row0)],w=vt([0,-1,1,-2,2].map(R=>new a.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(R*9,0,0)));for(let R=0;R<sn;R++){let p=-(e.row0+R*e.rowGap+e.numAt+3);v.push(new a.PlaneGeometry(jt*2,.3).rotateX(-Math.PI/2).translate(d,T+.03,p));let f=new a.Mesh(w,new u.MeshBasicMaterial({map:la("x"+Qn[R],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.set(d,T+.05,p+3),f.material.map.userData.keep=!1,r.nums.push(f.material),n.add(f)}n.add(new a.Mesh(vt(v),new u.MeshBasicMaterial({color:16777215})));let h=r.boss=new u.Group;{let R=new u.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),p=new a.Mesh(vt([new u.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new u.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),R),f=new a.Mesh(vt(fr.map(S=>new u.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,S,0))),Ot(16730911));p.castShadow=!0;let m=new a.Mesh(new u.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new u.MeshBasicMaterial({map:la("x5","#14171c",256,128,null),transparent:!0}));m.material.map.userData.keep=!1,m.position.y=9.8;let C=m.clone();C.rotation.y=1.12,h.add(p,f,m,C),h.position.set(d,T,-(e.boss+7)),n.add(h)}for(let R of e.L.walls){let p=e.cx(R.d)+R.u,f=new a.Mesh(new a.BoxGeometry(R.hw*2,R.h+2,1.3).translate(0,R.h/2-1,0),Ot(16777215,{map:R.steel?pt.steelgate:pt.brick}));R.amp&&n.add(new a.Mesh(vt([-.9,.9].map(C=>new a.BoxGeometry(26,.16,.22,1).translate(e.cx(R.d),e.yAt(R.d)+.08,C-R.d))),Ot(2895411))),f.castShadow=f.receiveShadow=!0,f.position.set(p,e.y(p,R.d),-R.d),n.add(f),r.walls.push(f)}return r.sign=(R,p,f,m,C=2.6)=>{let S=la(R+"T","#ffffff");S.userData.keep=!1;let y=new u.Sprite(new u.SpriteMaterial({map:S,depthTest:!1,transparent:!0,fog:!1}));return y.scale.set(C*2,C,1),y.position.set(p,f,-m),y.renderOrder=8,y.userData.need=R,n.add(y),r.signs.push(y),y},r}function pa(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var Mt=1382429,Cn=1780280,hr=12831441,yn=2830392,Pi=16774351,ha=13832731,ct=-1,Li=(e,n,t)=>e+(n-e)*t;function Sp(e,{g:n=.28,taper:t=.84,pillars:i=1.15,glassTo:r=99,step:s=.3,bed:o}={}){let l=[];for(let h=0;h<e.length-1;h++){let R=Math.max(1,Math.round((e[h+1][0]-e[h][0])/s));for(let p=0;p<R;p++)l.push(e[h].map((f,m)=>Li(f,e[h+1][m],p/R)))}l.push(e.at(-1));let d=([h,R,p,f,m])=>{let C=p>R+.02,S=m*t,y=[[0,n],[f*.8,n],[f,n+.12],[f*1.015,Li(n,R,.55)],[f*.985,R-.07],[f*.93,R]];return C?y.push([Li(f*.93,m,.9),R+.015],[Li(m,S,.5),Li(R,p,.5)],[S,p-.07],[S*.9,p],[0,p+.02]):y.push([f*.8,R+.015],[f*.6,R+.025],[f*.4,R+.03],[f*.2,R+.035],[0,R+.04]),y.map(([b,c])=>[b,c,h]).concat(y.slice(1,-1).reverse().map(([b,c])=>[-b,c,h]))},T=l.map(d),A=T[0].length,D=[],v=[],w=(h,R,p,f)=>{D.push(...h,...R,...p),v.push(f,f,f)};for(let h=0;h<T.length-1;h++){let[R,p,f]=l[h],[m,C,S]=l[h+1],y=f>p+.3&&S>C+.3,b=Math.abs(S-f)/(m-R)>.32,c=(R+m)/2,E=Math.abs((c/i%1+1)%1-.5)<.13;for(let g=0;g<A;g++){let _=T[h][g],P=T[h][(g+1)%A],N=T[h+1][g],I=T[h+1][(g+1)%A],X=g<A/2?g:A-1-g,k=ct;X===0||X===1?k=Mt:X>=6&&b&&(f>p+.02||S>C+.02)?k=(X>=8||y,Cn):(X===6||X===7)&&y&&!E&&c<r?k=Cn:o&&X>=6&&c>o&&!y&&(k=Mt),w(_,P,N,k),w(P,I,N,k)}}for(let[h,R]of[[0,0],[T.length-1,1]]){let p=T[h],f=[0,(p[0][1]+p[10][1])/2,p[0][2]];for(let m=0;m<A;m++){let C=p[m],S=p[(m+1)%A];R?w(f,C,S,ct):w(f,S,C,ct)}}return{pos:D,col:v}}var ds=()=>({geos:[],cols:[]}),xt=(e,n,t)=>{let i=n.index?n.toNonIndexed():n;e.geos.push(i),e.cols.push(new Array(i.attributes.position.count).fill(t))},Re=(e,n,t,i,r,s,o,l,d=1,T=1,A=1)=>xt(e,new a.BoxGeometry(t,i,r,d,T,A).translate(s,o,l),n),vn=(e,n,t)=>{let{pos:i,col:r}=Sp(n,t),s=i.length/9,o=new a.BufferGeometry;o.setAttribute("position",new a.Float32BufferAttribute(i,3)),o.setAttribute("uv",new a.Float32BufferAttribute(new Float32Array(s*6),2)),e.geos.push(Uo(o,.6)),e.cols.push(r)};function Xn(e,{w:n,hl:t,nose:i,tail:r,belt:s,doors:o=[],sill:l=.42}){for(let d of[-1,1]){Re(e,Pi,n*.46,.13,.08,d*n*.66,i-.13,-t+.01),Re(e,ha,n*.44,.14,.08,d*n*.68,r-.16,t-.01);for(let T of o)Re(e,Mt,.02,s-l,.03,d*(n*1.012),(s+l)/2,T);Re(e,ct,.2,.14,.12,d*(n+.1),s+.08,(o[0]??-.6)+.08);for(let T of o.slice(1))Re(e,yn,.03,.04,.2,d*n*1.02,s-.15,T-.2)}Re(e,yn,n*1,.16,.1,0,i-.32,-t-.01,4);for(let d of[-t,t])Re(e,Mt,n*1.9,.16,.14,0,.38,d,6);Re(e,15921902,.5,.12,.03,0,.42,t+.08),Re(e,15921902,.5,.12,.03,0,.42,-t-.08)}function Qt(e,n,t,i,r,s=.24){for(let o of r)for(let l of[-1,1])n.at.push([l*t,i,o]),n.r=i,xt(e,new u.CylinderGeometry(i+.08,i+.08,.06,14).rotateZ(Math.PI/2).translate(l*(t-.005),i+.03,o),Mt),xt(n,new u.CylinderGeometry(i,i,s,14).rotateZ(Math.PI/2).translate(l*(t-s/2+.05),i,o),Mt),xt(n,new u.CylinderGeometry(i*.62,i*.62,.03,7).rotateZ(Math.PI/2).translate(l*(t+.06),i,o),hr)}var Tp={hatch(e,n){vn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Xn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),Qt(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){vn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Xn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),Qt(e,n,.98,.35,[-1.45,1.4])},sport(e,n){vn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Xn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Re(e,Mt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Re(e,Mt,.06,.26,.2,t*.62,.97,2.05);Qt(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){vn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Xn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Re(e,yn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);Qt(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){vn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Xn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Re(e,ct,.1,.2,2,t*.97,1.22,1.62,1,1,7);Re(e,ct,2,.2,.1,0,1.22,2.6,6),Qt(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){vn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Xn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Re(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);Qt(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){vn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Xn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),Qt(e,n,1,.36,[-3.1,3.05])},bus(e,n){vn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Re(e,Cn,2.3,1.25,.05,0,2,-5.22,5,3),Re(e,Cn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Re(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Re(e,Pi,.4,.2,.06,t*.9,.85,-5.22),Re(e,ha,.3,.3,.06,t*1,1,5.22),Re(e,Mt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Re(e,Mt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Re(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);Qt(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){vn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Re(e,Mt,1,.24,7,0,.72,.8,3,1,18);let t=(i,r,s,o)=>xt(e,new u.CylinderGeometry(i,i,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,s),o);t(1.08,6.4,1.05,14278371);for(let i of[-1.4,1.05,3.5])t(1.1,.34,i,14753053);for(let i of[-1,1])Re(e,16756736,.03,.62,.62,i*1.1,1.85,0),Re(e,Pi,.36,.16,.06,i*.8,.95,-4.43),Re(e,ha,.3,.16,.06,i*.8,.8,4.3);Qt(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){vn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Re(e,Mt,1.6,.4,7.4,0,1.1,.1,4,1,18),Re(e,ct,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Re(e,ct,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let i of[-1,1])Re(e,yn,.08,1.5,.14,i*1.58,2.3,-.8+t*1.12,1,4);Re(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Re(e,Pi,.4,.2,.06,t*1,1.3,-4.02),Re(e,ha,.3,.2,.06,t*1.1,1.4,4.08);Qt(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){vn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Xn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])Re(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),Re(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);Re(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),Qt(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let i of[-1,1]){Re(e,Mt,.8,1,6.4,i*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)Re(e,yn,.1,.5,.6,i*1.7,.55,-2.1+r*.95)}Re(e,yn,2,.4,3,0,1.15,.4,4,1,6),Re(e,ct,3,1.4,3.4,0,2,1.4,7,3,8),Re(e,Mt,2.6,.3,1.2,0,2.8,2.3,5,1,3),Re(e,Cn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),Re(e,ct,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(i,r,s,o,l,d,T)=>{let A=Math.hypot(d-o,T-l);xt(e,new a.BoxGeometry(r,s,A,2,2,Math.ceil(A/.45)).rotateX(Math.atan2(d-o,-(T-l))).translate(.6,(o+d)/2,(l+T)/2),i)};t(ct,.55,.6,2.2,-.2,3.7,-2.5),t(ct,.45,.5,3.75,-2.4,1.3,-4),t(hr,.2,.2,2.9,-.2,3.2,-2),Re(e,yn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let i=0;i<4;i++)Re(e,hr,.2,.3,.3,.6-.66+i*.44,.3,-4.45)},wagon(e,n){Re(e,Mt,2.2,.35,9,0,.95,0,4,1,20),Re(e,ct,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let i of[-1,1])Re(e,yn,.08,1.8,.14,i*1.53,2.05,-3.9+t*1.11,1,4);Re(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),Qt(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){Re(e,Mt,2.4,.45,10.6,0,.95,0,4,1,24),Re(e,ct,2.5,1.9,6.6,0,2.1,1.9,6,4,16),Re(e,ct,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),Re(e,Mt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),Re(e,Cn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){Re(e,Cn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),Re(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let i=0;i<5;i++)Re(e,yn,.05,.8,.8,t*1.26,2.4,-.4+i*1.15)}Re(e,ct,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),Re(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),Re(e,Pi,.7,.4,.08,0,2.2,-5.18,2),Re(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])xt(e,new u.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),Mt);Qt(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(i,r,s,o,l,d)=>xt(e,new u.CylinderGeometry(r,i,s,16,Math.max(2,Math.round(s/.45))).rotateX(-Math.PI/2).translate(0,o,l),d);t(1.15,1.15,6.4,1.9,0,ct),t(1.15,.45,1.6,1.86,-4,ct),t(.45,.12,.5,1.84,-5.05,Mt),t(.45,1.15,2.9,2.05,4.6,ct),Re(e,Cn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let i of[-1,1]){xt(e,new a.BoxGeometry(4.4,.18,1.9,12,1,5).translate(i*3,0,0).rotateY(-i*.32).translate(0,1.45,.3),14673388),Re(e,16726832,.12,.7,1,i*5.05,1.75,2,1,2,2),xt(e,new a.BoxGeometry(2,.14,1.1,6,1,3).translate(i*1.1,2.5,5.2),14673388),xt(e,new u.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(i*2.4,.95,.2),16726832),xt(e,new u.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(i*2.4,.95,-.78),Mt);for(let r=0;r<9;r++)Re(e,Cn,.05,.28,.3,i*1.14,2.1,-2.6+r*.66);Re(e,16726832,.04,.16,6.2,i*1.15,1.72,0,1,1,14)}xt(e,new a.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[i,r]of[[0,-3],[-1.3,1],[1.3,1]])Re(e,Mt,.14,.7,.14,i,.7,r),n.at.push([i,.32,r]),n.r=.32,xt(n,new u.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(i,.32,r),Mt)},barrel(e){let n=(t,i,r,s,o=1)=>xt(e,new u.CylinderGeometry(t,t,i,18,o).translate(0,r,0),s);n(1.14,2.9,1.47,ct,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,yn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let i=t/6*Math.PI*2;xt(e,new a.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(i),6481436)}for(let t=0;t<5;t++){let i=t*1.3+.4,r=.4+t*.37%.8;xt(e,new a.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(i),6481436)}},melon(e){let n=new u.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3){let s=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,o=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,l=Math.floor((Math.atan2(o,s)/Math.PI+1)*7)%2?1863212:6539583;i.push(l,l,l)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(i),xt(e,new u.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,i,r,s,o=1)=>xt(e,new u.CylinderGeometry(t,t,i,18,o).translate(0,r,0),s);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,ct,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,ct);for(let t=0;t<6;t++){let i=.3+t*.43%.9;xt(e,new a.BoxGeometry(.3,i,.08,1,2).translate(0,2.44-i/2,1.23).rotateY(t*1.05),ct)}xt(e,new u.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},loo(e){Re(e,ct,2.1,3,2.1,0,1.6,0,6,7,6),Re(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),Re(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),Re(e,Mt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])xt(e,new a.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),xt(e,new u.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),ct),xt(e,new a.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),Mt)}},us={},pr={},Rp=new a.Color,bp=(e,n,t,i)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+i*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function Ap(e,n){let t=e.attributes.position,i=e.attributes.normal,r=new Map,s=new Uint16Array(t.count),o=[],l=[],d=[];for(let v=0;v<t.count;v++){let w=t.getX(v),h=t.getY(v),R=t.getZ(v),p=`${Math.round(w*500)},${Math.round(h*500)},${Math.round(R*500)},${n[v]}`,f=r.get(p);f==null&&(r.set(p,f=d.length),o.push(w,h,R),l.push(0,0,0),d.push(n[v])),l[f*3]+=i.getX(v),l[f*3+1]+=i.getY(v),l[f*3+2]+=i.getZ(v),s[v]=f}let T=d.length,A=new Float32Array(T*3),D=new Float32Array(T);for(let v=0;v<T;v++){let[w,h,R]=[0,1,2].map(m=>Math.round(o[v*3+m]*20)/20),p=o[v*3+1];for(let m=0;m<3;m++)A[v*3+m]=bp(w,h,R,m+1);D[v]=.04+p*.13+(A[v*3+1]+1)*.045*Math.min(1.6,p);let f=Math.hypot(l[v*3],l[v*3+1],l[v*3+2])||1;for(let m=0;m<3;m++)l[v*3+m]/=f}return{pos:new Float32Array(o),N:A,flat:D,paint:d,index:new a.BufferAttribute(s,1),normal:new a.Float32BufferAttribute(l,3)}}function ps(e,n){let t=e+n;if(pr[t])return pr[t];let i=us[e];if(!i){let o=ds(),l=ds();l.at=[],Tp[e](o,l);let d=Xt[e].big??1,T=Wt([...o.geos,...l.geos]).scale(d,d,d);for(let D of l.at)D.forEach((v,w)=>D[w]=v*d);l.r*=d;let A=[...o.cols.flat(),...l.cols.flat()];i=us[e]={geo:T,cols:A,body:o.cols.flat().length,soft:Ap(T,A),wheels:{at:l.at,r:l.r}}}let r=new a.BufferGeometry,s=o=>{let l=new Float32Array(o.length*3);return o.forEach((d,T)=>Rp.set(d===ct?n:d).toArray(l,T*3)),new a.BufferAttribute(l,3)};return r.setAttribute("position",i.geo.attributes.position),r.setAttribute("normal",i.geo.attributes.normal),r.setAttribute("color",s(i.cols)),r.boundingSphere=new u.Sphere(new a.Vector3(0,Xt[e].h/2,0),Xt[e].hl*1.6+2),r.userData={kind:e,body:i.body,soft:i.soft,paint:s(i.soft.paint),wheels:i.wheels,keep:!0},pr[t]=r}var Fn=new a.Vector3,On=new a.Vector3,Hn=new a.Vector3,ma=new u.Quaternion,ga={},mr=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function pi(e,n){let t=e.userData;if(t.cap)return;let i=e.geometry,{soft:r,kind:s,paint:o}=i.userData,l=(ga[s]??(ga[s]=[])).pop();if(!l){let d=new a.BufferGeometry,T=new a.BufferAttribute(new Float32Array(r.pos.length),3);T.setUsage(u.DynamicDrawUsage),d.setAttribute("position",T),d.setAttribute("normal",r.normal),d.setIndex(r.index),d.boundingSphere=i.boundingSphere.clone(),d.boundingSphere.radius+=3,l={g:d,cap:new Float32Array(r.flat.length)}}l.g.setAttribute("color",o),l.g.attributes.position.array.set(r.pos),l.g.attributes.position.needsUpdate=!0,l.g.setDrawRange(0,1/0),l.cap.fill(99),t.src=i,t.soft=l,t.cap=l.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=l.g,e.material=n}function Di(e){let n=e.userData;n.cap&&(ga[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var hs=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function ms(e,n,t){let i=e.userData,r=i.src.userData.soft,s=i.c.K,o=r.pos,l=r.N,d=r.flat,T=i.cap,A=e.geometry.attributes.position.array,D=T.length,{R:v,W:w}=n,h=v*v;ma.copy(e.quaternion).invert(),Fn.copy(n.p).sub(e.position).applyQuaternion(ma),On.copy(n.axis).applyQuaternion(ma),Hn.copy(n.fwd).applyQuaternion(ma);let R=Fn.y-v,p=mr(1.6-R),f=Math.abs(Hn.x)*s.hw+Math.abs(Hn.z)*s.hl,m=Fn.x*Hn.x+Fn.z*Hn.z,C=-m,S=Math.sqrt(.6*v),y=i.bite=Math.max(i.bite,p*Math.max(0,Math.min(1,(S+.9-C+f)/(2*f+.9)))),b=i.c.state===1;b&&C+f<.4&&(i.slam||(i.hold=[On.x,On.z,Fn.x*On.x+Fn.z*On.z]),i.slam=Math.min(1,i.slam+t/.15));let[c,E,g]=i.slam?i.hold:[On.x,On.z,Fn.x*On.x+Fn.z*On.z],_=i.slam*i.slam,P=.85/(1+s.w*.22)*mr(y*3)*p,N=Math.sin(P),I=Math.cos(P),X=(s.hl>4?.95:.55)*mr(y*1.5-.15)*(1-_),k=Math.sin(X),z=Math.cos(X);for(let O=0,Z=0;O<D;O++,Z+=3){let $=o[Z],U=o[Z+1],B=o[Z+2],q=$*Hn.x+B*Hn.z-m,ce=$*c+B*E-g,G=Math.abs(ce)-w,ie=d[O],ge=U,Pe=0,_e=0;if(q>S){let Ye=q-S;ge=U*I+Ye*N,Pe=Ye*(I-1)-U*N}G>0&&X>0&&(_e=Math.max(G*(z-1)-ge*k,.05*U-G)*Math.sign(ce),ge=ge*z+G*k);let Oe=q+Pe-.35;if(Oe<v&&Oe>-v){let Ye=Oe<=0?R:Fn.y-Math.sqrt(h-Oe*Oe);G>0&&(Ye+=G*2.4),Ye<ie&&(Ye=ie),Ye<T[O]&&(T[O]=Ye)}if(_&&T[O]>ie){let Ye=ie+(Math.max(U,ie)-ie)*(1-_);Ye<T[O]&&(T[O]=Ye)}ge>T[O]&&(ge=T[O]);let At=U>.15&&ge<U?1-ge/U:0,He=.3*At+Pe;q<0&&q>-2.6&&b&&(ge+=.45*At*Math.sin(-q*1.208)*p),A[Z]=$*(1+.22*At)+l[Z]*.15*At+Hn.x*He+c*_e,A[Z+1]=ge,A[Z+2]=B*(1+.15*At)+l[Z+2]*.15*At+Hn.z*He+E*_e}return e.geometry.attributes.position.needsUpdate=!0,C<-f-2.7&&(i.slam===1||!b)&&(i.out=!0),C}function gs(e,n){let t=e.userData.rest+=n,i=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*i*r,1+1.6*i*r*r,1+.13*i*r),!1)}function gr(e,n,t=0){let i=e.userData,r=e.geometry.attributes.position.array,s=i.src.userData.soft.N,o=i.cap.length;for(let l=0,d=0;l<o;l++,d+=3){let T=n*(t?Math.max(.35,1+t*r[d]):1);r[d]=r[d]*(1-.1*T)+s[d]*.17*T,r[d+1]=r[d+1]*(1-.2*T)+s[d+1]*.15*T,r[d+2]=r[d+2]*(1-.07*T)+s[d+2]*.17*T}e.geometry.attributes.position.needsUpdate=!0}function _s(e){let t=new u.InstancedBufferGeometry,i=new a.PlaneGeometry(1,1);t.index=i.index,t.setAttribute("position",i.attributes.position);let r=new Float32Array(420*4),s=new Float32Array(420*4),o=new Float32Array(420*2),l=(k,z,O)=>{let Z=new u.InstancedBufferAttribute(z,O);return Z.setUsage(u.DynamicDrawUsage),t.setAttribute(k,Z),Z},d=l("ip",r,4),T=l("ic",s,4),A=l("ix",o,2);t.instanceCount=420;let D=new a.Mesh(t,new a.ShaderMaterial({transparent:!0,depthWrite:!1,blending:a.CustomBlending,blendSrc:a.OneFactor,blendDst:a.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));D.frustumCulled=!1,D.renderOrder=5,e.add(D);let v=Array.from({length:420},()=>({life:0,p:new a.Vector3,v:new a.Vector3,c:new a.Color,c2:new a.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),w=0,h=260,R=new u.InstancedMesh(new a.BoxGeometry(.07,.07,1),new u.MeshBasicMaterial({toneMapped:!1}),h);R.frustumCulled=!1,e.add(R);let p=Array.from({length:h},()=>({life:0,p:new a.Vector3,v:new a.Vector3})),f=0,m=new u.Object3D,C=new a.Color,S=new a.Vector3;for(let k=0;k<h;k++)R.setColorAt(k,C.set(16777215));let y=new a.BoxGeometry(1,.07,.8,4,1,3),b=y.attributes.position;for(let k=0;k<b.count;k++){let z=b.getX(k),O=b.getZ(k);b.setY(k,b.getY(k)+.16*Math.sin(z*4+O*3)+.1*Math.cos(O*7))}let c=new u.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),E=k=>new u.MeshStandardMaterial({metalness:.3,roughness:.45,...k}),g=(k,z,O,Z,$)=>{let U=new u.InstancedMesh(k,z,O);U.frustumCulled=!1,U.castShadow=!0,e.add(U);for(let B=0;B<O;B++)U.setColorAt(B,C.set(16777215));return{mesh:U,rad:Z,bounce:$,i:0,a:Array.from({length:O},()=>({life:0,p:new a.Vector3,v:new a.Vector3,r:new u.Euler,w:new a.Vector3,s:1}))}},_={wheel:g(c,E({color:2369582,roughness:.9}),60,.42,.62),plate:g(y,E({flatShading:!0}),130,.12,.35),glass:g(new u.TetrahedronGeometry(.16),E({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:g(new u.IcosahedronGeometry(.34,1),new u.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:g(new a.BoxGeometry(.9,.42,.5),E({metalness:0,roughness:.9}),110,.22,.3),coin:g(new u.CylinderGeometry(.62,.62,.16,16),E({color:16762394,emissive:9067008}),110,.1,.45)},P=k=>(Math.random()-.5)*2*k,N=new a.Matrix4().makeScale(0,0,0),I=!0,X={puff(k,z,O,Z,$,U,{to:B=U,add:q=0,a:ce=.8,up:G=0}={}){let ie=v[w++%420];ie.p.copy(k),ie.v.copy(z),ie.life=ie.max=O,ie.s=Z,ie.g=$,ie.c.set(U),ie.c2.set(B),ie.add=q,ie.a=ce,ie.up=G,ie.r=Math.random()*6},spark(k,z,O,Z,$=16760906){for(let U=0;U<z;U++){let B=p[f%h];B.p.copy(k),B.v.set(P(1),Math.random()*.9,P(1)).normalize().multiplyScalar(O*(.3+Math.random()*.8)).add(Z),B.life=.35+Math.random()*.5,R.setColorAt(f%h,C.set($)),f++}R.instanceColor.needsUpdate=!0},junk(k,z,O,Z,$,U=1,B=2.4){let q=_[k],ce=q.i++%q.a.length,G=q.a[ce];G.p.copy(z),G.v.set(O.x+P(Z),O.y+Math.random()*Z,O.z+P(Z)),G.w.set(P(14),P(10),P(14)),G.r.set(P(3),P(3),P(3)),G.life=B,G.s=U,$!=null&&(q.mesh.setColorAt(ce,C.set($)),q.mesh.instanceColor.needsUpdate=!0)},fire(k,z,O=1){let Z=new a.Vector3;for(let $=0;$<9*O;$++)S.set(P(6),4+Math.random()*9,P(6)).addScaledVector(z,.75),Z.set(P(2.6*O),Math.random()*2,P(2.6*O)).add(k),X.puff(Z,S,1+Math.random()*.9,1.6*O,4.5*O,5722187,{to:10130574,a:.32,up:3});for(let $=0;$<18*O;$++)S.set(P(1),Math.random()*1.1,P(1)).normalize(),Z.copy(S).multiplyScalar(Math.random()*1.7*O).add(k),S.multiplyScalar(5+Math.random()*12).add(z),X.puff(Z,S,.4+Math.random()*.5,1.2*O,2.6*O,$%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(k,z,O){let Z=!1;for(let U=0;U<420;U++){let B=v[U];if(B.life>0){Z=!0,B.life-=k;let q=Math.max(0,B.life/B.max);B.v.multiplyScalar(Math.exp(-1.8*k)),B.v.y+=B.up*k,B.p.addScaledVector(B.v,k),C.copy(B.c2).lerp(B.c,q),r[U*4]=B.p.x,r[U*4+1]=B.p.y,r[U*4+2]=B.p.z,r[U*4+3]=B.s+B.g*(1-q),s[U*4]=C.r,s[U*4+1]=C.g,s[U*4+2]=C.b,s[U*4+3]=B.a*Math.min(1,q*2),o[U*2]=B.r+(1-q),o[U*2+1]=B.add}else r[U*4+3]=0}(Z||I)&&(d.needsUpdate=T.needsUpdate=A.needsUpdate=!0),I=Z;let $=!1;for(let U=0;U<h;U++){let B=p[U];B.life>0?(B.on=!0,B.life-=k,B.v.y-=24*k,B.p.addScaledVector(B.v,k),m.position.copy(B.p),m.lookAt(S.copy(B.p).add(B.v)),m.scale.set(1,1,Math.min(1.6,B.v.length()*.035)),m.updateMatrix(),R.setMatrixAt(U,m.matrix),$=!0):B.on!==!1&&(B.on=!1,R.setMatrixAt(U,N),$=!0)}$&&(R.instanceMatrix.needsUpdate=!0);for(let U in _){let B=_[U],q=!1;for(let ce=0;ce<B.a.length;ce++){let G=B.a[ce];if(G.life>0){G.on=q=!0,G.life-=k,G.v.y-=26*k,G.p.addScaledVector(G.v,k),G.r.x+=G.w.x*k,G.r.y+=G.w.y*k,G.r.z+=G.w.z*k;let ie=z.y(G.p.x,-G.p.z);ie!=null&&G.p.y<ie+B.rad*G.s&&G.p.y>ie-6&&(G.p.y=ie+B.rad*G.s,G.v.y<0&&(G.v.y*=-B.bounce),G.v.x*=.86,G.v.z*=.86,G.w.multiplyScalar(.72),Math.abs(G.v.y)<1.2&&(G.v.y=0,G.r.x*=.7,G.r.z*=.7)),m.position.copy(G.p),m.rotation.copy(G.r),m.scale.setScalar(G.s*Math.min(1,G.life*2.5)*Math.max(0,Math.min(1,(G.p.distanceTo(O)-5)/7))),m.updateMatrix(),B.mesh.setMatrixAt(ce,m.matrix)}else G.on!==!1&&(G.on=!1,q=!0,B.mesh.setMatrixAt(ce,N))}q&&(B.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let k of v)k.life=0;for(let k of p)k.life=0;for(let k in _)for(let z of _[k].a)z.life=0}};return X}var hi=90;function vs(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],i=[],r=[];t.forEach(([R,p])=>{for(let f=0;f<30;f++){let m=f/30*Math.PI*2,C=1+.13*Math.sin(m*3+1)+.1*Math.sin(m*5+2)+.08*Math.sin(m*8);i.push(Math.cos(m)*R*C,p,Math.sin(m)*R*C)}});for(let R=0;R<t.length-1;R++)for(let p=0;p<30;p++){let f=R*30+p,m=R*30+(p+1)%30;r.push(f,m,f+30,m,m+30,f+30)}let s=new a.BufferGeometry;s.setAttribute("position",new a.Float32BufferAttribute(i,3)),s.setIndex(r),s.computeVertexNormals();let o=new u.InstancedMesh(s,new u.MeshStandardMaterial({roughness:.08,metalness:0,side:a.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),hi);o.frustumCulled=!1,o.receiveShadow=!0,e.add(o);let l=new u.Object3D,d=new a.Color,T=new u.Quaternion,A=new a.Vector3(0,1,0),D=new a.Matrix4().makeScale(0,0,0),v=Array.from({length:hi},()=>({on:!1,p:new a.Vector3,n:new a.Vector3,flow:new a.Vector3})),w=0,h=!0;for(let R=0;R<hi;R++)o.setMatrixAt(R,D),o.setColorAt(R,d.set(16777215));return{mesh:o,add(R,p,f,m,C,S,y,b=1,c=!1){let E=w++%hi,g=v[E];g.on=!0,g.quick=c,g.t=c?9:0,g.p.set(R,p,f),g.n.set(m.x,m.y,m.z),g.flow.set(0,C,-1).normalize(),g.size=y,g.long=b,g.yaw=c?0:Math.random()*6.28,g.h=.7+Math.random()*.6,o.setColorAt(E,d.set(S)),o.instanceColor.needsUpdate=!0,c&&this.put(E,g)},put(R,p){let f=1-Math.exp(-7*p.t),m=Math.min(1,p.t/2.5),C=p.size*(.15+.7*f+.15*m);l.position.copy(p.p).addScaledVector(p.flow,p.quick?0:p.size*m*.5).addScaledVector(p.n,.05),l.quaternion.setFromUnitVectors(A,p.n).multiply(T.setFromAxisAngle(A,p.yaw)),l.scale.set(C,p.quick?.6:1+p.h*(1-m)*f,C*p.long),l.updateMatrix(),o.setMatrixAt(R,l.matrix),h=!0},update(R){for(let p=0;p<hi;p++){let f=v[p];f.on&&f.t<2.5&&(f.t+=R,this.put(p,f))}h&&(o.instanceMatrix.needsUpdate=!0,h=!1)},clear(){for(let R=0;R<hi;R++)v[R].on=!1,o.setMatrixAt(R,D);h=!0,w=0}}}var Ee=e=>document.getElementById(e),dt=(e=0,n=0,t=0)=>new a.Vector3(e,n,t),Kt=(e,n,t)=>Math.max(n,Math.min(t,e)),Ve=e=>(Math.random()-.5)*2*e,Rn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),yt=new $i({canvas:Ee("view"),antialias:!0,powerPreference:"high-performance"});yt.shadowMap.enabled=!0;yt.shadowMap.type=a.PCFShadowMap;yt.toneMapping=a.NoToneMapping;var bt=new u.Scene,it=new a.PerspectiveCamera(60,1,.5,3200),ys=new a.Mesh(new u.SphereGeometry(2900,32,20),ua);bt.add(ys);bt.fog=new u.Fog(16777215,200,1500);var xa=new u.HemisphereLight(16777215,16777215,1.5),cn=new u.DirectionalLight(16777215,3);cn.castShadow=!0;cn.shadow.mapSize.set(1024,1024);Object.assign(cn.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});cn.shadow.bias=-8e-4;cn.shadow.normalBias=.06;bt.add(xa,cn,cn.target);var wr=new u.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),Cs=new u.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:a.DoubleSide});wr.userData.keep=Cs.userData.keep=!0;var Te={v:1,lv:1,coins:0,up:{weight:0,speed:0,money:0,wide:0,slam:0,grip:0},own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0},Rt="load",Gi=!1,kn=1,_r=null,je,Je,H,Vt,ke,Pn,Hi=0,Ls=0,xs=0,Sr=0,Dn=[],Bn=new Set,Yn=[],Jn=0,ft=0,Ma={x:0,v:0},Aa={x:0,v:0},wa={x:0,v:0},Ps=0,En=0,vr=60,Ea=0,qn=0,Ms=0,Sa=0,ki=dt(),et=dt(),Fi=dt(0,-.2,-1),xn=dt(),Ii=dt(),Ln=dt(0,1,0),Ie=dt(),Ue=dt(),ei=dt(),Tt=dt(1,0,0),Es=dt(0,0,-1),vi=dt(0,1,0),gi=new u.Quaternion,Ss=new a.Matrix4,Mn=new u.Object3D,wp=qo(Ee("view"),()=>{Ce.unlock(),Rt==="ready"&&!Vn&&Us()}),Kn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function Tn(e,n){let t=Ee("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let i=document.createElement("small");i.textContent=n,t.append(i)}}function Nt(e,n){if(!n&&En-Ms<.9)return;Ms=En;let t=Ee("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function Gn(e){let n=e*(1+H.R*.25);Aa.v=Math.min(42,Math.max(n,Aa.v+n*.35)),wa.v=Math.min(3,Math.max(wa.v,e*.24))}function Tr(e,n,t,i,r){for(let s=Math.ceil(r*240),o=r/Math.max(1,s);s-- >0;)e.v+=((n-e.x)*t*t-2*i*t*e.v)*o,e.x+=e.v*o;return e.x}function yp(e){let n=ua.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Ie.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.night?1:0,bt.fog.color.set(e.haze),bt.fog.near=e.near*2.4,bt.fog.far=e.far*1.6,xa.color.set(e.hemi),xa.groundColor.set(e.bounce),xa.intensity=e.night?1.5:1.25,cn.color.set(e.sun),cn.intensity=e.night?2.1:3.1;let t=new ii(yt),i=new u.Scene,r=new a.Mesh(new u.SphereGeometry(50,32,20),ua);i.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),_r?.dispose(),_r=t.fromScene(i,.03),bt.environment=_r.texture,bt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function yr(e){kn=e,Je&&(bt.remove(Je.group),pa(Je.group)),je=jo(Zo(e)),Je=fs(je),bt.add(Je.group),yp(Je.K),Rr(),Cp()}function Cp(){let e=[...Dn,...Je.walls,...Je.signs];for(let i of Je.hazards)i.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Pn.add(H.x,H.y,-H.d-12,{x:0,y:1,z:0},0,16777215,1),Pn.update(.1);for(let i of e)i.visible=!0,i.frustumCulled=!1;let n={},t=Dn.filter(i=>{let r=i.userData.c,s=r.gold?"gold":r.kind;return(n[s]=(n[s]??0)+1)<5});yt.render(bt,it);for(let i of t)pi(i,Bi(i.userData.c)),i.castShadow=!0;yt.render(bt,it);for(let i of t)Di(i),i.material=i.userData.c.gold?Lr:wr;for(let i of e)i.frustumCulled=!0;Pn.clear(),Or(0)}function Ds(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(vi,Ie.set(n.n.x,n.n.y,n.n.z)).multiply(gi.setFromAxisAngle(vi,n.yaw))}var Sn=null,Lp=Wt([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,i,r])=>{let s=new a.BoxGeometry(e,n,t).translate(0,i,0);return s.setAttribute("color",new a.Float32BufferAttribute(new Array(72).fill(r),3)),s})),Pp=new u.MeshLambertMaterial({vertexColors:!0}),Dp=new a.Matrix4().makeScale(0,0,0);function Ip(){Sn=new u.InstancedMesh(Lp,Pp,H.cars.length),Sn.frustumCulled=!1;for(let e of H.cars)Mn.position.set(e.x,e.y,-e.d),Mn.quaternion.setFromUnitVectors(vi,Ie.set(e.n.x,e.n.y,e.n.z)).multiply(gi.setFromAxisAngle(vi,e.yaw)),Mn.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),Mn.updateMatrix(),Sn.setMatrixAt(e.i,Mn.matrix),Sn.setColorAt(e.i,Up.set(e.color)),e.far=!0;Mn.quaternion.identity(),bt.add(Sn)}var Up=new a.Color;function Np(){Sn&&(bt.remove(Sn),Sn.dispose(),Sn=null);for(let e of Dn)bt.remove(e),Di(e);Dn=[],Bn.clear(),Yn.length=0}function Cr(){Vt&&(bt.remove(Vt),pa(Vt)),Vt=dr(Te.roll),bt.add(Vt)}function Rr(){Np(),ke.clear(),Pn.clear(),Hi=Sr=0,Vt.userData.clear(),H=new wi(je,{...Te.up},void 0),Te.heavy&&(H.tons+=Vi),Rt="ready",Jn=0,Ps=0,ft=0,Ea=qn=0;for(let n of[Ma,Aa,wa])n.x=n.v=0;for(let n of H.cars){let t=new a.Mesh(ps(n.kind,n.color),n.gold?Lr:wr);t.castShadow=!0,t.userData.c=n,Ds(t,n),t.visible=!1,bt.add(t),Dn.push(t)}Ip();for(let n of Je.signs)Je.group.remove(n),n.material.map.dispose(),n.material.dispose();Je.signs.length=0;for(let n of H.walls)n.sign=Je.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d);for(let n of H.hazards)n.need&&(n.sign=Je.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of Je.hazards)n.visible=!0;for(let n of H.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=Je.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of Je.walls)n.visible=!0;for(let n of Je.nums)n.color.set(16777215);Je.boss.visible=!0,ki.set(H.x,H.y,-H.d),et.copy(ki),Fi.set(0,-.16,-1),Sa=H.tons,qp(),Ee("cheer").classList.remove("go"),Ee("home").hidden=!1,Ee("lv").hidden=Ee("coins").hidden=Ee("tons").hidden=!1,Ee("tons").className=br?"home logo":"home",Ee("logo").hidden=!br,Ee("party").textContent="",Ee("tb").innerHTML=Ri(0,H.total),Ta=0,Kn(Ee("lv"),"Level "+kn),La(),Nr(),Vs(),Pr();let e=ci.find(n=>n.lv&&n.lv<=Te.lv&&!Te.up[n.id]);Tn(e?`New upgrade: ${e.name}!`:je.L.tip,e?e.say+". The first one is free":matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),Fr(0,!0)}var Lr=new u.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),Is=new u.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:a.DoubleSide}),Bi=e=>e.gold?Is:Cs;Lr.userData.keep=Is.userData.keep=!0;var br=!0,Ta=0,La=()=>{delete Ee("purse").dataset.to,Kn(Ee("purse"),Rn(Te.coins))},Pr=()=>{Ee("rolls").querySelector(".new").hidden=!Ai.some(e=>!Te.own.includes(e.id)&&Te.coins>=e.price)};function Us(){br=!1,Ee("logo").hidden=!0,Te.heavy&&(Te.heavy=0,ti()),Rt="run",Ee("home").hidden=!0,Ee("tons").className="",Tn(""),Ce.tap(),H.v=17}var Jt=e=>ei.set(H.vx*.5,0,-H.v*e),Dr=dt(),Ir=dt(),ln=dt(0,1,0),Fp={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},Op={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},ya=e=>Fp[e.kind]??0;function _i(e,{plate:n=0,glass:t=0,rock:i=0,size:r=1,push:s=1}){let o=Dr,l=Ir,d=Kt((e.x-H.x)/H.W,-1,1);ln.set(e.n.x,e.n.y,e.n.z);let T=Math.random(),A=(D,v,w,h)=>{for(let R=0;R<v;R++){T=(T+.382)%1;let p=T<.5+d*.35?1:-1;l.set(e.x,e.y,-e.d).addScaledVector(Tt,p*H.W*(.85+Math.random()*.2)-d*H.W).addScaledVector(ln,.3+Math.random()*e.K.h*.6),o.copy(Tt).multiplyScalar(p*(5+Math.random()*9)*s).addScaledVector(ln,(2.5+Math.random()*5.5)*s),o.z-=H.v*(.55+Math.random()*.3),o.x+=H.vx*.5,ke.junk(D,l,o,1.5,D==="plate"&&R%4===3?2830392:w,h*(.6+Math.random()*.8))}};A("plate",n,e.color,r),A("glass",t,null,1+r*.5),A("brick",i,9068344,.8+r*.4)}function Ts(e,n=1){let t=Dn[e.i],{at:i,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,s=Dr,o=Ir;hs(t);for(let l of i){o.fromArray(l).applyQuaternion(t.quaternion).add(t.position);let d=Math.sign(Ue.copy(o).sub(et).dot(Tt))||1;s.copy(Tt).multiplyScalar(d*(6+Math.random()*7)*n).addScaledVector(ln.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),s.z-=H.v*(.6+Math.random()*.25),ke.junk("wheel",o,s,1.5,null,r/.42)}}function Rs(e,n,t){for(let i=0;i<n;i++){let r=i%2?1:-1;ke.puff(Ie.set(e.x,e.y,-e.d).addScaledVector(Tt,r*Math.min(H.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(ln.set(e.n.x,e.n.y,e.n.z),.3),Ue.copy(Tt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(ln,.8+Math.random()).add(ei.set(0,0,-H.v*.35)),.5,.9*t,2.6*t,Je.K.snow?16777215:12891030,{a:.3})}}function Ra(e,n,t){for(let i of[-1,1])ke.spark(Ie.set(e.x,e.y,-e.d).addScaledVector(Tt,i*Math.min(H.W,e.ex)).addScaledVector(ln.set(e.n.x,e.n.y,e.n.z),.35),n,6,Ue.copy(Tt).multiplyScalar(i*11).addScaledVector(ln,4).add(ei.set(0,0,-H.v*.6)),t)}var Ns=(e,n)=>{for(let t=0;t<n;t++)Vt.userData.stick(t%5===4?2830392:e.color,(e.x-H.x)/H.W+Ve(Math.min(.75,e.ex/H.W*.8)),H.spin+Math.PI+Ve(.35),.8+e.K.w*.03)},Hp=e=>{let n=2*Math.min(e.ex,H.W);return(!e.ramp||!e.K.need||H.tons>=e.K.need)&&H.W+e.ex-Math.abs(e.x-H.x)>.3*n&&H.y-H.R<e.y+e.K.h*.85};function Bp(e,n){if(e.K.goo)return;let t=Dn[e.i].userData,i=ya(e),r=e.ramp?1:.3,s=i?5:2;for(;t.stage<s&&t.bite>(t.stage+.5)/s;)t.stage++,i?(_i(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+i*.5,push:1.1+i*.5}),Ns(e,2),Ra(e,3),i>.5&&(Gn(4*i*r),Rs(e,2,1+i*.6))):_i(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,Rs(e,i?6+i*6:2,1+i*.9),i>.5&&(Gn(11*i*r),Ce.slam(i)))}var Fs=e=>e.K.goo===1?e.color:e.K.goo;function bs(e,n=1){let t=Fs(e),i=Dr,r=Ir;ln.set(e.n.x,e.n.y,e.n.z);for(let o=0;o<15*n;o++){let l=o%2?1:-1,d=o%5===4;r.set(e.x,e.y,-e.d).addScaledVector(Tt,l*e.ex*(.4+Math.random()*.8)).addScaledVector(ln,.4+Math.random()*1.4),i.copy(Tt).multiplyScalar(l*(d?2+Math.random()*3:6+Math.random()*11)).addScaledVector(ln,d?11+Math.random()*6:3+Math.random()*6),i.z-=H.v*(.45+Math.random()*.4),ke.junk("blob",r,i,1.5,t,.6+Math.random()**2*1.7)}for(let o=0;o<5;o++)ke.puff(r.set(e.x+Ve(e.ex),e.y+.8,-e.d),i.copy(Tt).multiplyScalar(Ve(9)).addScaledVector(ln,2+Math.random()*3).add(ei.set(0,0,-H.v*.5)),.4,1,3,t,{a:.4});let s=je.slope(e.d);Pn.add(e.x,e.y,-e.d,e.n,s,t,3.1+Math.random()*.9,1.15);for(let o=0;o<3;o++){let l=e.x+Ve(5.5),d=e.d+1+Ve(4),T=je.y(l,d);T!=null&&Pn.add(l,T,-d,e.n,s,t,.5+Math.random()*.8)}Ls=t,Hi=1.1}var Gp=(e,n)=>{for(let t=0;t<n;t++)Vt.userData.stick(Fs(e),Kt((e.x-H.x)/H.W+Ve(.32),-.95,.95),H.spin+Math.PI+Ve(.9),1.1+Math.random()*.9)};function kp(e){if(Hi<=0||(Hi-=e,!H.ground||H.phase!=="run"||(xs+=H.v*e)<1.5))return;xs=0;let n=Kt(Hi/1.1,0,1),t=H.d-.6,i=et.x+Ve(H.W*.12),r=je.y(i,t);if(r==null)return;let s=H.W*(.25+.65*n);Pn.add(i,r,-t,H.n,je.slope(t),Ls,s,(2.3+Math.random()*.8)/s,!0)}function xr(e,n,t,i,r,s,o="brick"){let l=Jt(s?.65:.4).clone();for(let d=0;d<40;d++)Ie.set(e+Ve(i),n+Ve(i),t+Ve(i)),Ue.copy(l),Ue.x+=Math.sign(Ie.x-H.x||1)*(5+Math.random()*9),Ue.y+=2+Math.random()*6,ke.junk(o,Ie,Ue,5,r[d%r.length],.7+Math.random()*1.1)}var Ui={};function Vp(e){let n=Math.max(0,H.t-Wn+(Rt==="ready"?Wn:Jn));for(let t of H.hazards){let i=Je.hazards[t.i],r=t.d-H.d,s=Math.abs(r)<t.reach;if(t.need){if(i.visible=!t.state&&r>-45,!i.visible){t.sign.visible=!1;continue}let o=di(t,n);H.place(Object.assign(Ui,t),n),t.type==="ball"?i.userData.swing.rotation.z=Math.asin(o/t.L):(i.children[0].position.set(Ui.x,Ui.y,-t.d),i.children[0].rotation.z=-o/t.r),t.sign.position.set(Ui.x,Ui.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let o=i.userData.magnet,l=s&&Rt==="run"?1:0;o.rotation.z=Math.sin(En*38)*.05*l,l&&e&&Math.random()<.7&&(Ie.copy(et).addScaledVector(Tt,t.side*H.W),Ue.copy(o.position).sub(Ie),ke.spark(Ie,2,5,ei.copy(Ue).multiplyScalar(1.6).add(Jt(.9)),10473727))}}for(let t of H.walls)if(t.amp&&!t.state){let i=je.cx(t.d)+di(t,n);Je.walls[t.i].position.x=i,t.sign.position.x=i}}function Os(e){let n=e.c,t=n&&Dn[n.i];if(e.type==="boost")Ce.boost(e.f),Nt(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),ft=.2+e.f*.4;else if(e.type==="coin")Ce.coin(e.n),ke.spark(Ie.set(e.o.x,e.o.y,-e.o.d),4,7,Jt(.8),16767050);else if(e.type==="pad")Ce.pad(),ft=Math.max(ft,.35),ke.spark(Ie.copy(et).addScaledVector(Ln,-H.R+.2),16,14,Jt(.7),7323903);else if(e.type==="strip")Ce.pad();else if(e.type==="slick")Ce.slip(),Nt(H.grip>.4?"Grip holds!":Je.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Ce.magnet(),Nt("Magnet!",!0),ft=Math.max(ft,.3);else if(e.type==="slam"){Ce.blast(e.n),ft=Math.max(ft,.7);for(let i=0;i<26;i++){let r=i/26*6.283,s=et.x+Math.cos(r)*H.W,o=et.z+Math.sin(r)*H.R;Ue.set(Math.cos(r)*e.r*2.6,1.2,Math.sin(r)*e.r*2.6-H.v*.55),ke.puff(Ie.set(s,H.y-H.R+.5,o),Ue,.55,1.3,3.4,i%2?16766042:16777215,{to:16758154,a:.6,add:.3})}e.n>2&&Nt(`Slam! ${e.n} cars`,!0)}else if(e.type==="smash"){let i=e.h;if(e.ok){if(i.type==="ball")xr(i.x,i.y,-i.d,i.r,[3817289,16726815,2303533,5857388],!0,"plate"),Ce.wall(),Ce.clang();else{xr(i.x,i.y,-i.d,i.r,Je.K.snow?[16777215,15135999,13625079]:[9209208,7301213,10985360],!0),Ce.rock();for(let r=0;r<10;r++)ke.puff(Ie.set(i.x+Ve(2),i.y+Ve(1.5),-i.d),Ue.set(Ve(7),3,-H.v*.5),.7,1.8,4.5,Je.K.snow?16777215:12891030,{a:.6})}Gn(9),ft=Math.max(ft,.6),Nt(i.type==="ball"?"Wrecked it!":"Smash!",!0)}else Ce.bonk(),ft=1,Nt("Too heavy!",!0),ke.spark(Ie.copy(et).lerp(Ue.set(i.x,i.y,-i.d),.5),30,20,Jt(.4))}else if(e.type==="crush"&&n.K.goo)pi(t,Bi(n)),t.visible=!0,Bn.add(t),Ce.splat(e.combo),Gn(4.5),bs(n),Gp(n,6),_i(n,{plate:n.kind==="melon"||n.kind==="loo"?4:2}),Nt(n.kind==="loo"?"Eww!":"Splat!"),e.combo%10===0&&Nt(e.combo+" in a row!",!0);else if(e.type==="crush"){pi(t,Bi(n)),t.visible=!0,Bn.add(t);let i=ya(n),r=n.ramp&&e.combo%10===0;if(Ce.crush(n.K.w,e.combo,i),Gn(n.ramp?3.2+n.K.w*.2+i*10:2),Ts(n,1+i*.3),Ra(n,3+Math.round(i*9)),Ns(n,3+Math.round(i*6)),_i(n,i?{plate:4+Math.round(i*5),glass:6,size:1+i,push:1.1+i*.6}:{plate:3,glass:5}),n.gold)Ce.gold(),Nt("Gold! +25",!0),Ra(n,14,16767050),Gn(7);else if(i>.5&&n.ramp){let s=n.prize&&H.cars.filter(o=>o.prize&&(o.state===1||o.state===2)).length;Nt(s?s+(s>1?" buses!":" bus!"):Op[n.kind]??"Boom!",!0)}else r&&(Nt(e.combo+" in a row!",!0),Gn(7),Ra(n,12,16767050),_i(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&(bs(n,.6),Ce.splat(H.combo)),pi(t,Bi(n)),Bn.delete(t),t.visible=!0,gr(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(H.x-n.x)*.5),Yn.push({m:t,c:n,v:dt(n.fl.x,n.fl.y,-n.fl.d),w:dt(Ve(5)-3,Ve(3),-n.fl.x*.4+Ve(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Ce.bonk(),ft=1,Nt("Too heavy!",!0),ke.spark(Ie.copy(et),30,20,Jt(.4))):(e.why==="clip"&&(Ce.clip(),ft=Math.max(ft,.35),ke.spark(t.position,14,16,Jt(.6))),Ts(n),_i(n,{plate:2,glass:4}));else if(e.type==="boom")Ce.bang(),ft=1.3,Ie.set(e.x,e.y,-e.d),ke.fire(Ie,Jt(.55).clone(),1.8),ke.spark(Ie,40,28,Jt(.5)),Nt("Boom!",!0);else if(e.type==="wall"){let i=e.w;if(Je.walls[i.i].visible=!1,i.sign.visible=!1,e.ok?Ce.wall():Ce.bonk(),ft=e.ok?.8:1.1,i.steel){e.ok&&Ce.clang(),xr(i.x,i.y+i.h/2,-i.d,i.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),ke.spark(Ie.copy(et),26,20,Jt(.6)),Nt(e.ok?"Smash!":"Too heavy!",!0);return}let r=Jt(e.ok?.65:.45).clone();r.y=1;for(let s=0;s<64;s++)Ie.set(i.x+Ve(i.hw),i.y+Math.random()*i.h,-i.d),Ue.copy(r),e.ok&&(Ue.x+=(Ie.x<H.x?-1:1)*(6+Math.random()*8)),ke.junk("brick",Ie,Ue,e.ok?5:9,[11883066,12871498,10240560,14272952][s%4]);for(let s=0;s<12;s++)ke.puff(Ie.set(i.x+Ve(i.hw),i.y+Math.random()*3,-i.d),Ue.set(Ve(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Nt(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Ce.land(e.hit),ft=Math.max(ft,Math.min(1.2,.2+e.hit*.035));for(let i=0;i<14;i++){let r=i/14*6.28;ke.puff(Ie.set(et.x+Math.cos(r)*H.W,H.y-H.R+.4,et.z+Math.sin(r)*H.R),Ue.set(Math.cos(r)*9,1.5,Math.sin(r)*9-H.v*.4),.7,1.4,4,14274496,{a:.5})}ke.spark(Ie.set(et.x,H.y-H.R+.2,et.z),18,16,Jt(.6))}else if(e.type==="launch")Tn("");else if(e.type==="row")Je.nums[e.r-1].color.set(16761370),Ce.row(e.r),Nt("x"+e.mult,!0),ft=Math.max(ft,.4);else if(e.type==="stop")Ce.row(e.r),Nt("x"+e.mult+"!",!0);else if(e.type==="tease"){Ce.tease();let i=H.edge;for(let r=0;r<2;r++)i=Vt.userData.reach(H.spin+(je.boss-H.miss-i-H.d)/H.R,H.R);H.reach=i}else e.type==="short"?(Ce.short(),Nt(cr(e.m)+" short!",!0)):e.type==="jackpot"?zp():e.type==="over"&&Ce.win(e.r.stars)}function zp(){Je.boss.visible=!1;let e=je.endX,n=je.deckY,t=-je.boss-7,i=16761370;for(let r=0;r<230;r++){let s=r*2.4,o=Math.random(),l=Math.cos(s),d=Math.sin(s),T=r<110;Ie.set(e+l*(T?5*o:7),n+1+Math.random()*13,t+d*(T?5*o:7)),Ue.set(l*(6+o*15),7+Math.random()*15,d*9-H.v*.5),T?ke.junk("coin",Ie,Ue,4,null,.8+o*.7,7):ke.junk("plate",Ie,Ue,4,r%5?i:16730911,1.2+o*1.9,5)}for(let r=0;r<40;r++)Ue.set(Ve(16),4+Math.random()*10,Ve(10)-H.v*.4),ke.puff(Ie.set(e+Ve(5),n+Math.random()*12,t+Ve(5)),Ue,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)ke.spark(Ie.set(e,n+3+r*3,t),40,34,Jt(.4),16767050);for(let r=0;r<12;r++)Pn.add(e+Ve(r&&10),n,t+Ve(r&&9),vi,0,i,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)Vt.userData.stick(i,Ve(.95),H.spin+Ve(3.1),1.5);Ce.jackpot(),Gn(16),ft=1.4,Nt("Jackpot! x5",!0)}function Wp(){Rt="end";let e=H.result,n=Te.stars[kn]??0,t=Te.coins;Te.coins+=e.paid,e.stars>n&&(Te.stars[kn]=e.stars),e.stars&&kn>=Te.lv&&(Te.lv=kn+1),e.paid>Te.best&&(Te.best=e.paid,$t.score(e.paid)),ti(),Tn("");let i=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;Ur(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Ri(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*sa(je.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${i} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${mn.speed}${Math.round((H.endV||H.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${cr(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${Rn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Gs()?`<button class="btn ad" data-a="double">${mn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&nr(e.jackpot?110:e.stars*18),ir(Ee("won"),e.paid,Rn),e.paid&&Hs(t,Te.coins)}function Hs(e,n){ir(Ee("purse"),n,Rn,e,1300),Yo(document.querySelector(".pay .coin"),t=>{ar(Ee("coins")),t%2===0&&Ce.coin(t/2)})}var ti=()=>{Te.t=Date.now(),$t.save(Te)},Vi=20,Bs=0,ba=!1,Ar=!1,Mr=!1,Gs=()=>$t.hasAds()&&performance.now()>=Bs;async function ks(e,n,t){if(ba)return;ba=!0;let i=n.lastElementChild;i.textContent="Loading ad";let r=null;try{r=await $t.rewardAd(e)}catch{Bs=performance.now()+9e4}ba=!1,r?(Ar=!0,t(),ti(),Ce.gold()):n.isConnected&&(i.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function As(e){if(Mr)return;Mr=!0;let n=Ar||ba||!$t.hasAds()||kn===1&&Te.lv<=2;Ar=!1,Ee("fade").classList.add("on"),n||await Promise.race([$t.breakAd().catch(()=>{}),new Promise(t=>{let i=0,r=setInterval(()=>{!Gi&&++i>15&&(clearInterval(r),t())},100)})]),Mr=!1,Ws(e)}function Vs(){let e=Ee("heavy");e.hidden=!(Te.lv>1&&(Te.heavy||Gs())),e.disabled=!!Te.heavy,e.innerHTML=Te.heavy?`<span>+${Vi} tons<br>this run</span>`:`${mn.film}<span>Watch ad:<br>+${Vi} tons</span>`}Ee("heavy").onclick=()=>{Ce.unlock(),Ce.tap(),ks("heavy-start",Ee("heavy"),()=>{Te.heavy=1,Rt==="ready"&&(H.tons+=Vi,ke.spark(et,30,14,dt(0,5,0)),ft=.5,Vs())})};function Xp(e){let n=H.result;ks("double-coins",e,()=>{let t=Te.coins;Te.coins+=n.paid,Hs(t,Te.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${Rn(n.paid)} coins added</span>`)})}var Vn="";function Ur(e,n,t="result"){let i=Ee("sheet");Vn=t,Ee("party").textContent="",Ee("logo").hidden=!0,i.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,i.setAttribute("aria-label",e),i.hidden=!1,Ee("home").hidden=!0,Ee("tons").hidden=!0,Tn(""),i.style.animation="none",i.offsetWidth,i.style.animation="",Ee("in").scrollTop=0,matchMedia("(hover:hover)").matches&&i.querySelector(".main")?.focus({preventScroll:!0})}function qp(){Ee("sheet").hidden=!0,Vn=""}function Nr(){let e=n=>n===1/0?'<span class="cost max">Maxed</span>':n?`<span class="cost"><i class="coin"></i>${Rn(n)}</span>`:'<span class="cost free">Free!</span>';Ee("ups").classList.toggle("six",Te.lv>1),Ee("ups").innerHTML=ci.filter(n=>!n.lv||Te.lv>1).map(n=>{let t=Te.up[n.id],i=sr(n.id,t),r=Te.coins>=i;return n.lv>Te.lv?`<button class="mini locked" data-lock="${n.id}" aria-label="${n.name}, unlocks at level ${n.lv}">${mn.lock}<b>${n.name}</b><small>-</small><span class="cost">Level ${n.lv}</span></button>`:n.lv?`<button data-up="${n.id}" class="mini ${r?"can":""}"${i===1/0?" disabled":""}>${mn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(i)}</button>`:`<button data-up="${n.id}" class="${r?"can":""}"${i===1/0?" disabled":""}>${mn[n.id]}<b>${n.name}</b><small>${n.is(t)}</small>${e(i)}</button>`}).join("")}Ee("ups").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(Ce.unlock(),n.dataset.lock){let o=ci.find(l=>l.id===n.dataset.lock);Ce.no(),Tn(`${o.name} unlocks at level ${o.lv}`,o.say);return}let t=n.dataset.up,i=sr(t,Te.up[t]);if(Te.coins<i){Ce.no(),Tn(`${Rn(i-Te.coins)} more coins needed`,"Crush more cars to earn them");return}Te.coins-=i,Te.up[t]++,Ce.buy(),ti();let r=Ee("hint").innerHTML;H=Object.assign(H,{up:{...Te.up}});let s=new wi(je,{...Te.up});H.tons=s.tons+(Te.heavy?Vi:0),H.vmax=s.vmax,H.wide=s.wide,H.grip=s.grip;{let o=ci.find(l=>l.id===t);o.lv&&Tn(`${o.name}: ${o.is(Te.up[t])}`,o.say)}if(t==="weight")ke.spark(et,24,12,dt(0,4,0)),ft=.3;else if(t==="wide")for(let o of[-1,1])ke.spark(Ie.copy(et).addScaledVector(Tt,o*H.R*H.wide),22,10,Ue.copy(Tt).multiplyScalar(o*9),8382975);else t==="slam"?Os({type:"slam",n:0,r:H.W+bi(Te.up.slam)}):t==="grip"&&ke.spark(Ie.copy(et).setY(H.y-H.R+.3),30,9,dt(0,3,4),16757575);Gn(5),La(),Pr(),Nr(),Ee("ups").querySelector(`[data-up=${t}]`)?.classList.add("hit")});var Er={};function Yp(e){if(Er[e])return Er[e];let n=document.createElement("canvas"),t=n.getContext("2d"),i=new u.Scene,r=dr(e),s=new a.PerspectiveCamera(30,88/76,.1,20),o=new u.DirectionalLight(16777215,3.2),l=yt.getPixelRatio();return n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),o.position.set(-2,4,4),i.add(r,o,new u.HemisphereLight(16777215,12110056,2)),i.environment=bt.environment,i.background=new a.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,s.position.set(0,1.5,4.9),s.lookAt(0,0,0),yt.setViewport(0,0,220/l,190/l),yt.setScissor(0,0,220/l,190/l),yt.setScissorTest(!0),yt.render(i,s),t.drawImage(yt.domElement,0,yt.domElement.height-190,220,190,0,0,220,190),yt.setScissorTest(!1),yt.setViewport(0,0,innerWidth,innerHeight),pa(r),Er[e]=n}function zs(){let e=Ai.every(n=>Te.own.includes(n.id));Ur("Rolls",`<p>${e?"You own every roll there is!":"New looks. All of them crush the same."}</p><div class="list">${Ai.map(n=>{let t=Te.own.includes(n.id);return`<button data-roll="${n.id}" class="${Te.roll===n.id?"on":t?"own":Te.coins>=n.price?"can":""}"><span></span>${n.name}<b>${Te.roll===n.id?"Rolling":t?"Use":`<i class="coin"></i>${Rn(n.price)}`}</b></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls");for(let n of Ee("in").querySelectorAll("[data-roll]"))n.firstChild.replaceWith(Yp(n.dataset.roll))}function Kp(){let e=Math.max(1,Te.lv-199),n=Object.values(Te.stars).reduce((t,i)=>t+i,0);Ur("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Te.lv-e+1},(t,i)=>Te.lv-i).map(t=>{let i=Te.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===kn?"orange on":i===3?"yellow":""}" aria-label="Level ${t}, ${i} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<i?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function Ws(e){let n=Ee("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function Xs(e,n){Ce.unlock(),Ce.tap(),e==="double"?Xp(n):e==="again"?As(Rr):e==="close"?(Vn==="rolls"&&Cr(),Rr()):e==="next"&&As(()=>yr(kn+1))}Ee("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.dataset.a)return Xs(n.dataset.a,n);if(n.dataset.lv){Ce.tap(),Ws(()=>yr(+n.dataset.lv));return}let t=Ai.find(r=>r.id===n.dataset.roll);if(!t)return;if(Te.own.includes(t.id))Ce.tap();else{if(Te.coins<t.price){Ce.no(),n.querySelector("b").textContent=`${Rn(t.price-Te.coins)} to go`;return}Te.coins-=t.price,Te.own.push(t.id),Ce.buy()}Te.roll=t.id,ti(),Cr(),La();let i=Ee("in").scrollTop;zs(),Ee("sheet").style.animation="none",Ee("in").scrollTop=i});Ee("rolls").onclick=()=>{Ce.unlock(),Ce.tap(),Tn(""),zs()};Ee("levels").onclick=()=>{Ce.unlock(),Ce.tap(),Tn(""),Kp()};addEventListener("keydown",e=>{if(e.key==="Escape"&&Vn&&Vn!=="result"&&Xs("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;Rt==="ready"&&!Vn?(Ce.unlock(),Us()):Ee("sheet").querySelector(".main")?.click()}});var _a=0,Ni=0;function Fr(e,n){En+=e,Je.tick?.(En);let t=it.aspect>1,i=H.R,r=H.phase==="fly",s=H.phase==="deck"||H.phase==="over",o=Vn==="rolls";Ie.set(H.d<=je.len?(je.cx(H.d+16)-je.cx(H.d))/16:0,H.d<=je.len?(je.yAt(Math.min(je.len,H.d+90))-je.yAt(H.d))/Math.min(90,Math.max(1,je.len-H.d))*.9:-.08,-1).normalize(),r&&(Ie.y=Kt(H.vy/H.v,-.35,.1)),Fi.lerp(Ie.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize();let l=s&&H.left!=null?Kt((125-H.left)/95,0,1):0;qn+=((H.burst?.3:H.tease?1:l*.2)-qn)*(1-Math.exp(-3.2*e)),Ea+=((H.burst?1:H.tease?1.57:l?.2+l*(t?.7:.5):H.phase==="over"?.7:r?.42:s?.2:0)-Ea)*(1-Math.exp(-(H.tease?3.6:l?2.4:1.6)*e));let d=Ea+(Rt==="ready"?Math.sin(En*.4)*.2+(o?.95:0):0);Ni=n?0:Ni+((H.tease&&!H.burst?qs(1-H.left/9):0)-Ni)*(1-Math.exp(-4*e));let T=((t?8.5:11)+i*(t?3.8:4.6))*(1+qn*(t?.15:.4)),A=((t?3.6:5)+i*(t?1.7:2.1))*(1-qn*.72);Ue.copy(Fi).multiplyScalar(-T*(o?t?.95:1.15:1)).applyAxisAngle(vi,d),Ue.y+=A,Ue.add(et),Ue.z-=qn*(H.edge+(H.miss??1)),n?xn.copy(Ue):(xn.x+=(Ue.x-xn.x)*(1-Math.exp(-9*e)),xn.y+=(Ue.y-xn.y)*(1-Math.exp(-14*e)),xn.z=Ue.z);let D=je.y(xn.x,-xn.z);if(D!=null&&xn.y<D+1.6&&(xn.y=D+1.6),Ii.copy(et).addScaledVector(Fi,o?0:t?16-l*7:18-l*12),qn>.001&&Ii.lerp(Ie.set(et.x,et.y+(t?1:-1.5)*(1-Ni),et.z-H.edge-(H.miss??1)/2),qn),Ii.y+=o?t?-i*1.1:-i*2.7:t?.4:0,Rt==="ready"&&!o&&(Ii.y-=t?innerHeight<520?3:1.2:1),it.position.copy(xn),it.lookAt(Ii),ft>.01){ft*=Math.exp(-6*e);let R=Math.min(1,ft)*.4;it.position.x+=R*Math.sin(En*47+1),it.position.y+=R*Math.sin(En*58)}it.position.y-=Tr(Aa,0,24,.42,e),it.rotateZ(Kt(-H.steer*.035-(H.phase==="run"?H.n.x*.12:0),-.12,.12));let v=54+Kt(H.v-20,0,45)*.4+(H.boost&&H.v>45?9:0);vr+=(v-vr)*(n?1:1-Math.exp(-3*e));let w=Math.tan(vr*Math.PI/360);it.fov=2*Math.atan(it.aspect<1?Math.min(w*1.3,w/it.aspect*.8):it.aspect>2.2?w*.86:w),it.fov=2*Math.atan(Math.tan(it.fov/2)*(1-.55*Ni))*180/Math.PI;let h=0;Rt==="ready"&&!o&&!Ee("home").hidden?(it.clearViewOffset(),it.updateMatrixWorld(),Ue.copy(et),Ue.y-=i,Ue.project(it),h=Kt(((1-Ue.y)/2*innerHeight+14-Ee("home").getBoundingClientRect().top)/innerHeight,0,.3)):(Rt==="ready"||Rt==="end")&&Vn&&(it.clearViewOffset(),it.updateMatrixWorld(),Ue.copy(et).project(it),h=Kt(((1-Ue.y)/2*innerHeight-Math.max(innerHeight*.14,(Ee("sheet").offsetTop+24)/2))/innerHeight,0,.55)),_a+=(h-_a)*(n?1:1-Math.exp(-5*e)),_a>.001?it.setViewOffset(innerWidth,innerHeight,0,_a*innerHeight,innerWidth,innerHeight):it.clearViewOffset(),it.updateProjectionMatrix(),ys.position.copy(it.position),cn.target.position.copy(et).addScaledVector(Fi,8),cn.position.copy(cn.target.position).add(Ie.set(...Je.K.sunP).normalize().multiplyScalar(90)),Ee("streak").style.opacity=Rt==="run"?Kt((H.v-42)/26,0,.7):0}var qs=e=>(e=Kt(e,0,1),e*e*(3-2*e)),mi={p:dt(),axis:dt(),fwd:dt(),R:1,W:1};function Or(e){let n=H.R,t=H.W;Ln.set(H.n.x,H.n.y,H.n.z),H.ground||Ln.set(H.n.x*.3,1,0).normalize(),Es.set(Kt(H.vx/Math.max(12,H.v),-.5,.5)*.7,0,-1).normalize(),Tt.crossVectors(Es,Ln).normalize(),Ie.copy(Ln),Ue.crossVectors(Tt,Ie).normalize(),Ss.makeBasis(Tt,Ie,Ue),gi.setFromRotationMatrix(Ss),e?Vt.quaternion.slerp(gi,1-Math.exp(-16*e)):Vt.quaternion.copy(gi);let i=Kt(Tr(wa,0,30,.4,e),-.05,.07);Vt.position.copy(et).addScaledVector(Ln,Kt(Ma.x,-.1,1)-n*i),Vt.scale.set(t*(1+i*.6),n*(1-i),n*(1+i*.5)),Vt.userData.spin.rotation.x=-H.spin+(e&&H.phase!=="over"?H.v/n*(Wn-Jn):0),mi.p.copy(et).addScaledVector(Ln,Math.max(0,Ma.x)),mi.axis.copy(Tt),mi.fwd.copy(Ue).negate(),mi.R=n,mi.W=t;let r=H.d>je.len-230;for(let o of Dn){let l=o.userData.c;if(l.state===0){let d=l.d-H.d;o.visible=l.ramp?d<300&&d>-34:r&&d>-30,o.castShadow=d<60,l.far&&o.visible&&(l.far=!1,Sn.setMatrixAt(l.i,Dp),Sn.instanceMatrix.needsUpdate=!0),l.move&&o.visible&&Ds(o,l),d>0&&d<l.ed+n+1.4&&e&&!o.userData.cap&&Hp(l)&&(pi(o,Bi(l)),Bn.add(o))}else l.state===1&&o.visible&&o.position.z>it.position.z+12&&(o.visible=!1,Bn.delete(o),Di(o));l.sign&&(l.sign.visible=l.state===0&&o.visible&&l.d>H.d&&l.d-H.d<170,l.sign.position.x=l.x)}H.loot.forEach((o,l)=>{Mn.position.set(o.x,o.y,-o.d),Mn.rotation.set(0,En*3+l*.35,0),Mn.scale.setScalar(o.got?0:1),Mn.updateMatrix(),Je.coins.setMatrixAt(l,Mn.matrix)}),H.loot.length||(Je.coins.visible=!1),Je.coins.instanceMatrix.needsUpdate=!0;for(let o of Je.signs)o.material.color.set(H.tons>=o.userData.need?8257370:16729139);for(let o of H.walls)o.state||(o.sign.visible=o.d-H.d<170&&o.d>H.d);let s=0;if(e)for(let o of Bn){let l=o.userData,d=l.c;if(d.state>1){Bn.delete(o);continue}if(!l.out){let T=ms(o,mi,e);d.state===1&&(Bp(d,T),s=Math.max(s,(.14+d.K.h*.13+ya(d)*.5)*(d.ramp?1:.6)*qs(1-(Math.abs(T)-d.ed*.6)/(d.ed*.4+2))))}if((l.slam>0?gs(o,e)&&l.out:l.out)&&(Bn.delete(o),d.state===1&&(o.castShadow=!1,Math.random()<.1&&!ya(d)&&o.visible))){let T=Math.random()<.5?1:-1;Yn.push({m:o,c:d,v:dt(T*(6+Math.random()*4),8+Math.random()*4,-H.v*.6),w:dt(6+Math.random()*5,Ve(3),Ve(5)),hits:1,burn:0})}}Tr(Ma,s,55,.6,e);for(let o=Yn.length-1;o>=0;o--){let l=Yn[o],d=l.m;if(!d.userData.cap){Yn.splice(o,1);continue}l.v.y-=25*e,d.position.addScaledVector(l.v,e);let T=l.w.length()*e;T>1e-5&&d.quaternion.premultiply(gi.setFromAxisAngle(Ie.copy(l.w).normalize(),T));let A=je.y(d.position.x,-d.position.z);if(!H.burst&&l.v.z<0&&-d.position.z>je.boss-1.5&&-d.position.z<je.boss+7&&Math.abs(d.position.x-je.endX)<8&&d.position.y<je.deckY+16&&(d.position.z=1.5-je.boss,l.v.z*=-.35,l.v.x+=Ve(5),H.clang||(H.clang=!0,Ce.clang()),ke.spark(d.position,10,12,dt(0,3,6))),A!=null&&d.position.y<A+.5&&d.position.y>A-7&&l.v.y<0){d.position.y=A+.5,l.hits++;let D=-l.v.y;if(l.v.y*=-.34,l.v.x*=.7,l.v.z*=.72,l.w.multiplyScalar(.62),D>5&&(gr(d,.5),ke.spark(d.position,7,9,Ie.copy(l.v).multiplyScalar(.5)),l.blow&&l.hits===1&&(l.burn=1.8,Ce.bang(.55),ke.fire(Ue.copy(d.position),Ie.copy(l.v).multiplyScalar(.5).clone(),.9),l.v.y+=9)),D<2.5){Yn.splice(o,1);continue}}l.burn>0&&e&&(l.burn-=e,Math.random()<.8&&ke.puff(Ie.copy(d.position).add(Ue.set(Ve(1),.6,Ve(1))),Ue.set(Ve(1),4,0).addScaledVector(l.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&ke.puff(Ie,Ue.set(Ve(1),5,0).addScaledVector(l.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(d.position.z>it.position.z+14||d.position.y<je.deckY-90||d.position.distanceToSquared(it.position)<40)&&(d.visible=!1,Yn.splice(o,1),Di(d))}if(e&&H.ground&&H.phase==="run"&&H.v>10&&(Math.random()<.35&&ke.puff(Ie.copy(et).addScaledVector(Tt,(Math.random()<.5?-1:1)*t).addScaledVector(Ln,-n+.3),Ue.set(Ve(2),1.6,-H.v*.25),.5,.6,1.8,Je.K.snow?16777215:12167310,{a:.28}),Math.abs(H.steer)>.6&&Math.random()<.5&&ke.spark(Ie.copy(et).addScaledVector(Tt,-Math.sign(H.steer)*t).addScaledVector(Ln,-n+.1),2,7,Ue.set(0,2,-H.v*.4))),e&&H.boost&&H.fury>.4&&H.v>30&&H.phase!=="over")for(let o of[-1,1])ke.puff(Ie.copy(et).addScaledVector(Tt,o*t*1.05).addScaledVector(Ue,n*.5),ei.set(o*2+Ve(1.5),Ve(1.5)+1,-H.v*.55),.32,n*.55*H.fury,n*.5*H.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&ke.spark(Ie,1,8,ei);if(e&&Te.roll==="lava"&&Math.random()<.8&&ke.puff(Ie.copy(et).addScaledVector(Tt,Ve(t)).addScaledVector(Ln,Ve(n)),Ue.set(Ve(1),2,-H.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),Vp(e),kp(e),Pn.update(e),e)for(let o of Dn){let l=o.userData.c;if(l.kind==="police"&&!l.state&&o.visible&&l.d-H.d<110&&(En>Sr&&(Sr=En+4,Ce.siren()),Math.random()<.16)){let d=Math.random()<.5?-1:1;ke.puff(Ie.set(l.x+d*.4,l.y+1.8,-l.d),Ue.set(0,.5,-l.go*H.vmax*.36||0),.16,1.5,2,d<0?16719920:3174655,{add:1,a:.9})}}ke.update(e,je,it.position),yt.render(bt,it)}function $p(e){let n=wp.read();if(Rt==="ready"&&(H.R+=(Zp()-H.R)*Math.min(1,e*10),H.W=H.R*H.wide,H.y=je.y(H.x,H.d)+H.R/H.n.y,ki.set(H.x,H.y,-H.d)),Rt==="run"||Rt==="end")for(Jn+=e;Jn>=Wn;){Jn-=Wn,ki.set(H.x,H.y,-H.d),H.step(ws?ws(H):n);for(let t of H.events)Os(t);H.events.length=0}if(H.phase==="over"&&Rt==="run"&&(Ps+=e)>(H.burst?1.5:H.near?1:1.3)&&Wp(),Sa+=(H.tons-Sa)*Math.min(1,e*9),Kn(Ee("tn"),Math.round(Sa)),Rt==="run"){if(Kn(Ee("purse"),Rn(Te.coins+H.coins)),Kn(Ee("cb"),H.combo>2?H.combo+" streak!":`${H.crushed} of ${H.total}`),H.crushed!==Ta){Ta=H.crushed;let t=Ee("tb").firstChild,i=Ta/H.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,i*100)+"%",t.querySelectorAll("s").forEach((r,s)=>{i>=[.25,.55,.8][s]&&r.classList.add("on")})}}else Kn(Ee("cb"),Rt==="ready"?ta[je.L.world]:"");Ce.roll(Math.abs(H.v),H.ground,H.R,1,Rt==="run"&&H.phase!=="over",H.left!=null)}var Zp=()=>Math.min(4.6,1.5*(H.tons/12)**.34),ws=null,Ca=0,va=0,Oi=Math.min(2,devicePixelRatio||1);function jp(e){$p(e),et.set(H.x,H.y,-H.d),Rt!=="ready"&&et.lerpVectors(ki,Ie.copy(et),Jn/Wn),Fr(e),Or(e)}function Hr(e){if(Gi)return;requestAnimationFrame(Hr);let n=(e-Ca)/1e3;Ca=e;let t=Kt(n,0,.05);t<=0||(n>1/42&&n<.3?++va>50&&Oi>1&&(Oi=Math.max(1,Oi-.25),va=0,yt.setPixelRatio(Oi)):va>0&&(va-=.5),jp(t))}function Br(){let e=innerWidth||1,n=innerHeight||1;yt.setPixelRatio(Oi),yt.setSize(e,n,!1),it.aspect=e/n,it.updateProjectionMatrix(),H&&(Fr(0,!0),Or(0))}function Ys(e){e!==Gi&&(Gi=e,Ce.setPaused(e),Ko(e),e?ti():(Ca=performance.now(),requestAnimationFrame(Hr)))}async function Qp(){let e=Ee("tons"),n=e.className,t=Ee("cheer"),i=Ee("hint").innerHTML,r=performance.now(),s=()=>new Promise(A=>{let D=setTimeout(A,80);requestAnimationFrame(()=>{clearTimeout(D),A()})});e.className="",Ee("streak").style.opacity=.5,ar(Ee("coins")),t.textContent="Boom!",t.className="go",await s(),await s();let o=Ee("sheet"),l=["roll","levels"].map(A=>`<span>${mn[A]}9</span>`).join("");o.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${Ri(60,100)}<p class="count">60%</p><p class="chips">${l}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let A of o.querySelectorAll("i,s,.main"))A.style.animationDelay="0s";o.hidden=!1,nr(18);for(let A of Ee("party").children)A.style.animationDelay="-.6s";let d=e.querySelector("i"),T=e.querySelectorAll("s");d.style.display="",d.style.width="2%",await s(),await s(),d.style.width="35%",T[0].classList.add("on"),Kn(Ee("cb"),"8 streak!"),t.className="bad go";for(let A=0;A<14||performance.now()-r<350;A++){if(await s(),A===5){d.style.width="90%";for(let D of T)D.classList.add("on");t.className="mult go"}A===7&&(t.textContent="3 inches short!",t.className="bad long go"),A===10&&(t.className="long go"),Vt.userData.reach(A,H.R)}o.hidden=!0,o.textContent="",Ee("party").textContent="",t.className="",t.textContent="",Ee("coins").classList.remove("bump"),Ee("streak").style.opacity=0,Ee("tb").innerHTML=Ri(0,H.total),Kn(Ee("cb"),ta[je.L.world]),e.className=n,Ee("hint").innerHTML=i}$t.onPause(()=>Ys(!0));$t.onResume(()=>Ys(!1));Ce.setEnabled($t.audioOn());$t.onAudio(e=>Ce.setEnabled(e));addEventListener("resize",Br);Br();yt.setClearColor(11130588);yt.clear();$t.firstFrame();Promise.all([$t.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{Te={...Te,...e,up:{...Te.up,...e.up},stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Te.t?Math.min(8,(Date.now()-Te.t)/36e5):0,t=Math.floor(n*(20+Te.lv*12+Te.up.money*14));ts(),Ce.prepare(),ke=_s(bt),Pn=vs(bt),Cr(),yr(Te.lv),Br(),n>.25&&t>0&&(Te.coins+=t,ti(),La(),Pr(),Nr(),Tn(`Your scrapyard earned ${Rn(t)} coins`,"It keeps working while you are away")),await Qp(),Ca=performance.now(),Gi||requestAnimationFrame(Hr),Ee("loading").remove(),$t.ready()});Ee("rolls").innerHTML=`${mn.roll}Rolls<i class="new" hidden></i>`;Ee("levels").innerHTML=`${mn.levels}Levels`;Ee("swipe").innerHTML=mn.hand;})();
