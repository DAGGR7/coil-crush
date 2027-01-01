(()=>{var wl=Object.create;var ho=Object.defineProperty;var yl=Object.getOwnPropertyDescriptor;var Cl=Object.getOwnPropertyNames;var Ll=Object.getPrototypeOf,Pl=Object.prototype.hasOwnProperty;var En=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var Dl=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Cl(n))!Pl.call(e,r)&&r!==t&&ho(e,r,{get:()=>n[r],enumerable:!(a=yl(n,r))||a.enumerable});return e};var Ht=(e,n,t)=>(t=e!=null?wl(Ll(e)):{},Dl(n||!e||!e.__esModule?ho(t,"default",{value:e,enumerable:!0}):t,e));var Qa=En((Rh,mo)=>{mo.exports=__three});var es=En((Lh,Jo)=>{Jo.exports=__three.$music});var la=En((Uh,hs)=>{hs.exports=__three.$power});var pa=En((Fh,vs)=>{vs.exports=__three.$levels});var Tr=En((Oh,Es)=>{Es.exports=__three.$track});var Ms=En((Hh,xs)=>{xs.exports=__three.$sim});var Ts=En((Bh,Ss)=>{Ss.exports=__three.$shop});var ha=En((Gh,Rs)=>{Rs.exports=__three.$paint});var Rr=En((Vh,bs)=>{bs.exports=__three.$looks});var Cs=En((Wh,ys)=>{ys.exports=__three.$lights});var Ps=En((Xh,Ls)=>{Ls.exports=__three.$places});var i=Ht(Qa(),1),l=Ht(Qa(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Oo(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Il(e){let n=new WeakMap;function t(u,m){let v=u.array,R=u.usage,g=v.byteLength,w=e.createBuffer();e.bindBuffer(m,w),e.bufferData(m,v,R),u.onUploadCallback();let S;if(v instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)S=e.HALF_FLOAT;else if(v instanceof Uint16Array)S=e.UNSIGNED_SHORT;else if(v instanceof Int16Array)S=e.SHORT;else if(v instanceof Uint32Array)S=e.UNSIGNED_INT;else if(v instanceof Int32Array)S=e.INT;else if(v instanceof Int8Array)S=e.BYTE;else if(v instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:w,type:S,bytesPerElement:v.BYTES_PER_ELEMENT,version:u.version,size:g}}function a(u,m,v){let R=m.array,g=m.updateRanges;if(e.bindBuffer(v,u),g.length===0)e.bufferSubData(v,0,R);else{g.sort(r);let w=0;for(let S=1;S<g.length;S++){let P=g[w],d=g[S];d.start<=P.start+P.count+1?P.count=Math.max(P.count,d.start+d.count-P.start):(++w,g[w]=d)}g.length=w+1;for(let S=0,P=g.length;S<P;S++){let d=g[S];e.bufferSubData(v,d.start*R.BYTES_PER_ELEMENT,R,d.start,d.count)}m.clearUpdateRanges()}m.onUploadCallback()}function r(u,m){return u.start-m.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function s(u){u.isInterleavedBufferAttribute&&(u=u.data);let m=n.get(u);m&&(e.deleteBuffer(m.buffer),n.delete(u))}function p(u,m){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let R=n.get(u);(!R||R.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let v=n.get(u);if(v===void 0)n.set(u,t(u,m));else if(v.version<u.version){if(v.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(v.buffer,u,m),v.version=u.version}}return{get:o,remove:s,update:p}}var Ul=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nl=`#ifdef USE_ALPHAHASH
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
#endif`,Fl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ol=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gl=`#ifdef USE_AOMAP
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
#endif`,Vl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kl=`#ifdef USE_BATCHING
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
#endif`,zl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ql=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yl=`#ifdef USE_IRIDESCENCE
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
#endif`,$l=`#ifdef USE_BUMPMAP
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
#endif`,Kl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ql=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ec=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ic=`#define PI 3.141592653589793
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
} // validated`,ac=`vec3 transformedNormal = objectNormal;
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
#endif`,rc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cc="gl_FragColor = linearToOutputTexel( gl_FragColor );",fc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dc=`#ifdef USE_ENVMAP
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
#endif`,uc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pc=`#ifdef USE_ENVMAP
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
#endif`,hc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mc=`#ifdef USE_ENVMAP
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
#endif`,gc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_c=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ec=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xc=`#ifdef USE_GRADIENTMAP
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
}`,Mc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bc=`#ifdef USE_ANISOTROPY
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
#endif`,Ac=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lc=`PhysicalMaterial material;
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
#endif`,Pc=`uniform sampler2D dfgLUT;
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
}`,Dc=`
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
#endif`,Ic=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zc=`#if defined( USE_POINTS_UV )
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
#endif`,Wc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yc=`#if defined( USE_MORPHCOLORS )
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
#endif`,$c=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kc=`#ifdef USE_MORPHTARGETS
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
#endif`,Zc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nf=`#ifdef USE_NORMALMAP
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
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ef=`float getShadowMask() {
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
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,Sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,Rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nf=`uniform sampler2D t2D;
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`uniform float backgroundBlurriness;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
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
}`,Vf=`#if DEPTH_PACKING == 3200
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
}`,kf=`#define DISTANCE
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
}`,zf=`#define DISTANCE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`uniform float scale;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Zf=`#define LAMBERT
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
}`,Qf=`#define LAMBERT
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
}`,jf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
}`,ed=`#define NORMAL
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
}`,td=`#define NORMAL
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
}`,nd=`#define PHONG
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
}`,id=`#define PHONG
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
}`,ad=`#define STANDARD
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
}`,rd=`#define STANDARD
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
}`,od=`#define TOON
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
}`,sd=`#define TOON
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
}`,ld=`uniform float size;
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
}`,cd=`uniform vec3 diffuse;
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
}`,fd=`#include <common>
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
}`,dd=`uniform vec3 color;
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
}`,ud=`uniform float rotation;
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
}`,pd=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Ul,alphahash_pars_fragment:Nl,alphamap_fragment:Fl,alphamap_pars_fragment:Ol,alphatest_fragment:Hl,alphatest_pars_fragment:Bl,aomap_fragment:Gl,aomap_pars_fragment:Vl,batching_pars_vertex:kl,batching_vertex:zl,begin_vertex:Wl,beginnormal_vertex:Xl,bsdfs:ql,iridescence_fragment:Yl,bumpmap_pars_fragment:$l,clipping_planes_fragment:Kl,clipping_planes_pars_fragment:Zl,clipping_planes_pars_vertex:Ql,clipping_planes_vertex:jl,color_fragment:Jl,color_pars_fragment:ec,color_pars_vertex:tc,color_vertex:nc,common:ic,defaultnormal_vertex:ac,displacementmap_pars_vertex:rc,displacementmap_vertex:oc,emissivemap_fragment:sc,emissivemap_pars_fragment:lc,colorspace_fragment:cc,colorspace_pars_fragment:fc,envmap_fragment:dc,envmap_common_pars_fragment:uc,envmap_pars_fragment:pc,envmap_pars_vertex:hc,envmap_physical_pars_fragment:bc,envmap_vertex:mc,fog_vertex:gc,fog_pars_vertex:_c,fog_fragment:vc,fog_pars_fragment:Ec,gradientmap_pars_fragment:xc,lightmap_pars_fragment:Mc,lights_lambert_fragment:Sc,lights_lambert_pars_fragment:Tc,lights_pars_begin:Rc,lights_toon_fragment:Ac,lights_toon_pars_fragment:wc,lights_phong_fragment:yc,lights_phong_pars_fragment:Cc,lights_physical_fragment:Lc,lights_physical_pars_fragment:Pc,lights_fragment_begin:Dc,lights_fragment_maps:Ic,lights_fragment_end:Uc,lightprobes_pars_fragment:Nc,logdepthbuf_fragment:Fc,logdepthbuf_pars_fragment:Oc,logdepthbuf_pars_vertex:Hc,logdepthbuf_vertex:Bc,map_fragment:Gc,map_pars_fragment:Vc,map_particle_fragment:kc,map_particle_pars_fragment:zc,metalnessmap_fragment:Wc,metalnessmap_pars_fragment:Xc,morphinstance_vertex:qc,morphcolor_vertex:Yc,morphnormal_vertex:$c,morphtarget_pars_vertex:Kc,morphtarget_vertex:Zc,normal_fragment_begin:Qc,normal_fragment_maps:jc,normal_pars_fragment:Jc,normal_pars_vertex:ef,normal_vertex:tf,normalmap_pars_fragment:nf,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:rf,clearcoat_pars_fragment:of,iridescence_pars_fragment:sf,opaque_fragment:lf,packing:cf,premultiplied_alpha_fragment:ff,project_vertex:df,dithering_fragment:uf,dithering_pars_fragment:pf,roughnessmap_fragment:hf,roughnessmap_pars_fragment:mf,shadowmap_pars_fragment:gf,shadowmap_pars_vertex:_f,shadowmap_vertex:vf,shadowmask_pars_fragment:Ef,skinbase_vertex:xf,skinning_pars_vertex:Mf,skinning_vertex:Sf,skinnormal_vertex:Tf,specularmap_fragment:Rf,specularmap_pars_fragment:bf,tonemapping_fragment:Af,tonemapping_pars_fragment:wf,transmission_fragment:yf,transmission_pars_fragment:Cf,uv_pars_fragment:Lf,uv_pars_vertex:Pf,uv_vertex:Df,worldpos_vertex:If,background_vert:Uf,background_frag:Nf,backgroundCube_vert:Ff,backgroundCube_frag:Of,cube_vert:Hf,cube_frag:Bf,depth_vert:Gf,depth_frag:Vf,distance_vert:kf,distance_frag:zf,equirect_vert:Wf,equirect_frag:Xf,linedashed_vert:qf,linedashed_frag:Yf,meshbasic_vert:$f,meshbasic_frag:Kf,meshlambert_vert:Zf,meshlambert_frag:Qf,meshmatcap_vert:jf,meshmatcap_frag:Jf,meshnormal_vert:ed,meshnormal_frag:td,meshphong_vert:nd,meshphong_frag:id,meshphysical_vert:ad,meshphysical_frag:rd,meshtoon_vert:od,meshtoon_frag:sd,points_vert:ld,points_frag:cd,shadow_vert:fd,shadow_frag:dd,sprite_vert:ud,sprite_frag:pd},Ai=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),p=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=p,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},ea=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=_o(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=go(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_o(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=go(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ta(e,n,t){return new Ai(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function fi(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:it.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function go(e){return fi(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _o(e){return fi(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hd=256,vo=256,md=512,er=class{constructor(n){this._cubeMapGenerator=new ea(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),hd),p=Math.min(2*s,vo),u=2/p,m=2/s,v=Math.max(Math.sqrt(Math.max(o*o-m*m/3-u*u/6,0)),.25*m);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=ta(s,!1,!1),a.texture.minFilter=i.LinearFilter);let R=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=gd());let g=this._blurMaterial.uniforms;return g.envMap.value=R.texture,g.falloff.value=-.5/(v*v),g.level.value=Math.log2(R.width/p),g.sourceSize.value=p,g.radius.value=s>16?Math.ceil(4*v/u):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),vo),md);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ta(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function gd(){return fi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},wn={basic:{uniforms:(0,i.mergeUniforms)([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([be.points,be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([be.common,be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([be.sprite,be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([be.common,be.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([be.lights,be.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};wn.physical={uniforms:(0,i.mergeUniforms)([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ji={r:0,b:0,g:0},_d=new i.Matrix4,Ho=new i.Matrix3;Ho.set(-1,0,0,0,1,0,0,0,1);function vd(e,n,t,a,r,o){let s=new i.Color(0),p=r===!0?0:1,u,m,v=null,R=0,g=null,w=new WeakMap,S=null;function P(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let c=M.mapping;(c===i.CubeReflectionMapping||c===i.CubeRefractionMapping||c===i.EquirectangularReflectionMapping||c===i.EquirectangularRefractionMapping)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(T):M=n.get(M)}return M}function d(T){let M=T.background,c=w.get(T);c===void 0&&(c={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){c.texture.removeEventListener("dispose",c.onTextureDispose),c.texture=null,c.renderTarget.dispose(),c.renderTarget=null}},w.set(T,c));let E=T.backgroundBlurriness;if(c.texture!==M||c.version!==M.pmremVersion||c.blurriness!==E){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;S===null&&(S=new er(e)),c.renderTarget=S.fromTexture(M,E,c.renderTarget),c.texture!==M&&(c.texture!==null&&c.texture.removeEventListener("dispose",c.onTextureDispose),M.addEventListener("dispose",c.onTextureDispose),c.texture=M),c.version=M.pmremVersion,c.blurriness=E}return c.renderTarget.texture}function f(T){let M=!1,c=P(T);c===null?U(s,p):c&&c.isColor&&(U(c,1),M=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(T,M){let c=P(M);c&&c.isCubeTexture?(m===void 0&&(m=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(E,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),m.material.uniforms.envMap.value=c,m.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(_d.makeRotationFromEuler(M.backgroundRotation)).transpose(),c.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(Ho),m.material.toneMapped=i.ColorManagement.getTransfer(c.colorSpace)!==i.SRGBTransfer,(v!==c||R!==c.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,v=c,R=c.version,g=e.toneMapping),m.layers.enableAll(),T.unshift(m,m.geometry,m.material,0,0,null)):c&&c.isTexture&&(u===void 0&&(u=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=c,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=i.ColorManagement.getTransfer(c.colorSpace)!==i.SRGBTransfer,c.matrixAutoUpdate===!0&&c.updateMatrix(),u.material.uniforms.uvTransform.value.copy(c.matrix),(v!==c||R!==c.version||g!==e.toneMapping)&&(u.material.needsUpdate=!0,v=c,R=c.version,g=e.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function U(T,M){T.getRGB(ji,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(ji.r,ji.g,ji.b,M,o)}function y(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),w=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return s},setClearColor:function(T,M=1){s.set(T),p=M,U(s,p)},getClearAlpha:function(){return p},setClearAlpha:function(T){p=T,U(s,p)},render:f,addToRenderList:x,dispose:y}}function Ed(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=g(null),o=r,s=!1;function p(O,X,H,W,V){let Z=!1,G=R(O,W,H,X);o!==G&&(o=G,m(o.object)),Z=w(O,W,H,V),Z&&S(O,W,H,V),V!==null&&n.update(V,e.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,y(O,X,H,W),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(V).buffer))}function u(){return e.createVertexArray()}function m(O){return e.bindVertexArray(O)}function v(O){return e.deleteVertexArray(O)}function R(O,X,H,W){let V=W.wireframe===!0,Z=a[X.id];Z===void 0&&(Z={},a[X.id]=Z);let G=O.isInstancedMesh===!0?O.id:0,Q=Z[G];Q===void 0&&(Q={},Z[G]=Q);let K=Q[H.id];K===void 0&&(K={},Q[H.id]=K);let Y=K[V];return Y===void 0&&(Y=g(u()),K[V]=Y),Y}function g(O){let X=[],H=[],W=[];for(let V=0;V<t;V++)X[V]=0,H[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:H,attributeDivisors:W,object:O,attributes:{},index:null}}function w(O,X,H,W){let V=o.attributes,Z=X.attributes,G=0,Q=H.getAttributes();for(let K in Q)if(Q[K].location>=0){let ee=V[K],ue=Z[K];if(ue===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor)),ee===void 0||ee.attribute!==ue||ue&&ee.data!==ue.data)return!0;G++}return o.attributesNum!==G||o.index!==W}function S(O,X,H,W){let V={},Z=X.attributes,G=0,Q=H.getAttributes();for(let K in Q)if(Q[K].location>=0){let ee=Z[K];ee===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor));let ue={};ue.attribute=ee,ee&&ee.data&&(ue.data=ee.data),V[K]=ue,G++}o.attributes=V,o.attributesNum=G,o.index=W}function P(){let O=o.newAttributes;for(let X=0,H=O.length;X<H;X++)O[X]=0}function d(O){f(O,0)}function f(O,X){let H=o.newAttributes,W=o.enabledAttributes,V=o.attributeDivisors;H[O]=1,W[O]===0&&(e.enableVertexAttribArray(O),W[O]=1),V[O]!==X&&(e.vertexAttribDivisor(O,X),V[O]=X)}function x(){let O=o.newAttributes,X=o.enabledAttributes;for(let H=0,W=X.length;H<W;H++)X[H]!==O[H]&&(e.disableVertexAttribArray(H),X[H]=0)}function U(O,X,H,W,V,Z,G){G===!0?e.vertexAttribIPointer(O,X,H,V,Z):e.vertexAttribPointer(O,X,H,W,V,Z)}function y(O,X,H,W){P();let V=W.attributes,Z=H.getAttributes(),G=X.defaultAttributeValues;for(let Q in Z){let K=Z[Q];if(K.location>=0){let Y=V[Q];if(Y===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),Y!==void 0){let ee=Y.normalized,ue=Y.itemSize,Xe=n.get(Y);if(Xe===void 0)continue;let L=Xe.buffer,k=Xe.type,ae=Xe.bytesPerElement,me=k===e.INT||k===e.UNSIGNED_INT||Y.gpuType===i.IntType;if(Y.isInterleavedBufferAttribute){let ce=Y.data,Ie=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,$e=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let re=0;re<K.locationSize;re++)f(K.location+re,ce.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<K.locationSize;re++)d(K.location+re);e.bindBuffer(e.ARRAY_BUFFER,L);for(let re=0;re<K.locationSize;re++)U(K.location+re,ue/K.locationSize,k,ee,Ie*ae,($e+ue/K.locationSize*re)*ae,me)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<K.locationSize;ce++)f(K.location+ce,Y.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<K.locationSize;ce++)d(K.location+ce);e.bindBuffer(e.ARRAY_BUFFER,L);for(let ce=0;ce<K.locationSize;ce++)U(K.location+ce,ue/K.locationSize,k,ee,ue*ae,ue/K.locationSize*ce*ae,me)}}else if(G!==void 0){let ee=G[Q];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(K.location,ee);break;case 3:e.vertexAttrib3fv(K.location,ee);break;case 4:e.vertexAttrib4fv(K.location,ee);break;default:e.vertexAttrib1fv(K.location,ee)}}}}x()}function T(){N();for(let O in a){let X=a[O];for(let H in X){let W=X[H];for(let V in W){let Z=W[V];for(let G in Z)v(Z[G].object),delete Z[G];delete W[V]}}delete a[O]}}function M(O){if(a[O.id]===void 0)return;let X=a[O.id];for(let H in X){let W=X[H];for(let V in W){let Z=W[V];for(let G in Z)v(Z[G].object),delete Z[G];delete W[V]}}delete a[O.id]}function c(O){for(let X in a){let H=a[X];for(let W in H){let V=H[W];if(V[O.id]===void 0)continue;let Z=V[O.id];for(let G in Z)v(Z[G].object),delete Z[G];delete V[O.id]}}}function E(O){for(let X in a){let H=a[X],W=O.isInstancedMesh===!0?O.id:0,V=H[W];if(V!==void 0){for(let Z in V){let G=V[Z];for(let Q in G)v(G[Q].object),delete G[Q];delete V[Z]}delete H[W],Object.keys(H).length===0&&delete a[X]}}}function N(){D(),s=!0,o!==r&&(o=r,m(o.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:p,reset:N,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:c,initAttributes:P,enableAttribute:d,disableUnusedAttributes:x}}function xd(e,n,t){let a;function r(u){a=u}function o(u,m){e.drawArrays(a,u,m),t.update(m,a,1)}function s(u,m,v){v!==0&&(e.drawArraysInstanced(a,u,m,v),t.update(m,a,v))}function p(u,m,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,u,0,m,0,v);let g=0;for(let w=0;w<v;w++)g+=m[w];t.update(g,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=p}function Md(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let c=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(c){return!(c!==i.RGBAFormat&&a.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(c){let E=c===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(c!==i.UnsignedByteType&&c!==i.FloatType&&!E&&a.convert(c)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function u(c){if(c==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";c="mediump"}return c==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp",v=u(m);v!==m&&((0,i.warn)("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);let R=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&R===!1;t.reversedDepthBuffer===!0&&R===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&R===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:s,textureTypeReadable:p,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:R,maxTextures:w,maxVertexTextures:S,maxTextureSize:P,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:x,maxVaryings:U,maxFragmentUniforms:y,maxSamples:T,samples:M}}function Sd(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,p=new i.Matrix3,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(R,g){let w=R.length!==0||g||a!==0||r;return r=g,a=R.length,w},this.beginShadows=function(){o=!0,v(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(R,g){t=v(R,g,0)},this.setState=function(R,g,w){let S=R.clippingPlanes,P=R.clipIntersection,d=R.clipShadows,f=e.get(R);if(!r||S===null||S.length===0||o&&!d)o?v(null):m();else{let x=o?0:a,U=x*4,y=f.clippingState||null;u.value=y,y=v(S,g,U,w);for(let T=0;T!==U;++T)y[T]=t[T];f.clippingState=y,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=x}};function m(){u.value!==t&&(u.value=t,u.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function v(R,g,w,S){let P=R!==null?R.length:0,d=null;if(P!==0){if(d=u.value,S!==!0||d===null){let f=w+P*4,x=g.matrixWorldInverse;p.getNormalMatrix(x),(d===null||d.length<f)&&(d=new Float32Array(f));for(let U=0,y=w;U!==P;++U,y+=4)s.copy(R[U]).applyMatrix4(x,p),s.normal.toArray(d,y),d[y+3]=s.constant}u.value=d,u.needsUpdate=!0}return n.numPlanes=P,n.numIntersection=0,d}}var Eo=256,Td=3,Rd=20,Bo=256,Go=16,bd=3,Ad=new i.Vector3,wd=new i.Color,ci=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ea(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:p=Ad}=o,u=this._renderer;this._setSize(s);let m=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);let R=u.autoClear,g=u.autoClearColor,w=u.autoClearDepth,S=u.autoClearStencil,P=n.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,P===null&&(n.background=u.getClearColor(wd));let d=new i.CubeCamera(a,r,v);return d.position.copy(p),d.update(u,n),u.autoClear=R,u.autoClearColor=g,u.autoClearDepth=w,u.autoClearStencil=S,n.background=P,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Eo,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?Eo:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=ta(n,!1,!1),a=Math.log2(n)-Td;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=ta(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=yd(),this._integrationMaterial=Cd());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Go);for(let s=0;s<=a;s++){let p=e.lodToRoughness(s,a);if(s>a-bd)o.roughness.value=p,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let u=p>0?Math.log2(t)+.5*Math.log2(6/(Bo*Math.pow(p,4)))+.5:0;r.roughness.value=p,r.lodBias.value=u,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Ld());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function yd(){return fi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bo}u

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
	`)}function Cd(){return fi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Go}},`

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
	`)}function Ld(){return fi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rd}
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
	`)}function Pd(e){let n=new WeakMap,t=new WeakMap,a=null;function r(g,w=!1){return g==null?null:w?s(g):o(g)}function o(g){if(g&&g.isTexture){let w=g.mapping;if(w===i.EquirectangularReflectionMapping||w===i.EquirectangularRefractionMapping)if(n.has(g)){let S=n.get(g).texture;return p(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let P=new Ai(S.height);return P.fromEquirectangularTexture(e,g),n.set(g,P),g.addEventListener("dispose",m),p(P.texture,g.mapping)}else return null}}return g}function s(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let w=g.mapping,S=w===i.EquirectangularReflectionMapping||w===i.EquirectangularRefractionMapping,P=w===i.CubeReflectionMapping||w===i.CubeRefractionMapping;if(S||P){let d=t.get(g),f=d!==void 0?d.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return a===null&&(a=new ci(e)),d=S?a.fromEquirectangular(g,d):a.fromCubemap(g,d),d.texture.pmremVersion=g.pmremVersion,t.set(g,d),d.texture;if(d!==void 0)return d.texture;{let x=g.image;return S&&x&&x.height>0||P&&x&&u(x)?(a===null&&(a=new ci(e)),d=S?a.fromEquirectangular(g):a.fromCubemap(g),d.texture.pmremVersion=g.pmremVersion,t.set(g,d),g.addEventListener("dispose",v),d.texture):null}}}return g}function p(g,w){return w===i.EquirectangularReflectionMapping?g.mapping=i.CubeReflectionMapping:w===i.EquirectangularRefractionMapping&&(g.mapping=i.CubeRefractionMapping),g}function u(g){let w=0,S=6;for(let P=0;P<S;P++)g[P]!==void 0&&w++;return w===S}function m(g){let w=g.target;w.removeEventListener("dispose",m);let S=n.get(w);S!==void 0&&(n.delete(w),S.dispose())}function v(g){let w=g.target;w.removeEventListener("dispose",v);let S=t.get(w);S!==void 0&&(t.delete(w),S.dispose())}function R(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:R}}function Dd(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function Id(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(S=>delete r[S]);function p(S){u(S.target)}function u(S){S.index!==null&&n.remove(S.index);for(let d in S.attributes)n.remove(S.attributes[d]);S.removeEventListener("dispose",p),delete r[S.id],s.unregister(S);let P=o.get(S);P&&(n.remove(P),o.delete(S)),a.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function m(S,P){return r[P.id]!==void 0||(P.addEventListener("dispose",p),r[P.id]=new WeakRef(P),s.register(P,P.id,P),t.memory.geometries++),P}function v(S){let P=S.attributes;for(let d in P)n.update(P[d],e.ARRAY_BUFFER)}function R(S){let P=S.index,d=S.attributes.position,f=0;if(d===void 0)return;let x=P!==null?P.count:d.count-1,U=d.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,y=new U(Math.ceil(x/3)*6,1),T=y.array;if(P!==null){let c=P.array;f=P.version;for(let E=0,N=0;E<x;E+=3){let D=c[E+0],O=c[E+1],X=c[E+2];T[N++]=D,T[N++]=O,T[N++]=O,T[N++]=X,T[N++]=X,T[N++]=D}}else{f=d.version;for(let c=0,E=0;c<x;c+=3){let N=c+0,D=c+1,O=c+2;T[E++]=N,T[E++]=D,T[E++]=D,T[E++]=O,T[E++]=O,T[E++]=N}}y.version=f;let M=o.get(S);M&&n.remove(M),o.set(S,y)}function g(S){let P=o.get(S);if(P){let d=S.index;d!==null&&P.version<d.version&&R(S)}else R(S);return o.get(S)}function w(){for(let S in r){let P=r[S].deref();P!==void 0&&u(P)}}return{get:m,update:v,getWireframeAttribute:g,dispose:w}}function Ud(e,n,t){let a;function r(R){a=R}let o,s;function p(R){o=R.type,s=R.bytesPerElement}function u(R,g){e.drawElements(a,g,o,R*s),t.update(g,a,1)}function m(R,g,w){w!==0&&(e.drawElementsInstanced(a,g,o,R*s,w),t.update(g,a,w))}function v(R,g,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,g,0,o,R,0,w);let P=0;for(let d=0;d<w;d++)P+=g[d];t.update(P,a,1)}this.setMode=r,this.setIndex=p,this.render=u,this.renderInstances=m,this.renderMultiDraw=v}function Nd(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,p){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=p*(o/3);break;case e.LINES:t.lines+=p*(o/2);break;case e.LINE_STRIP:t.lines+=p*(o-1);break;case e.LINE_LOOP:t.lines+=p*o;break;case e.POINTS:t.points+=p*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function Fd(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,p,u){let m=s.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,R=v!==void 0?v.length:0,g=a.get(p);if(g===void 0||g.count!==R){let N=function(){c.dispose(),a.delete(p),p.removeEventListener("dispose",N)};g!==void 0&&g.texture.dispose();let w=p.morphAttributes.position!==void 0,S=p.morphAttributes.normal!==void 0,P=p.morphAttributes.color!==void 0,d=p.morphAttributes.position||[],f=p.morphAttributes.normal||[],x=p.morphAttributes.color||[],U=0;w===!0&&(U=1),S===!0&&(U=2),P===!0&&(U=3);let y=p.attributes.position.count*U,T=1;y>n.maxTextureSize&&(T=Math.ceil(y/n.maxTextureSize),y=n.maxTextureSize);let M=new Float32Array(y*T*4*R),c=new i.DataArrayTexture(M,y,T,R);c.type=i.FloatType,c.needsUpdate=!0;let E=U*4;for(let D=0;D<R;D++){let O=d[D],X=f[D],H=x[D],W=y*T*4*D;for(let V=0;V<O.count;V++){let Z=V*E;w===!0&&(r.fromBufferAttribute(O,V),M[W+Z+0]=r.x,M[W+Z+1]=r.y,M[W+Z+2]=r.z,M[W+Z+3]=0),S===!0&&(r.fromBufferAttribute(X,V),M[W+Z+4]=r.x,M[W+Z+5]=r.y,M[W+Z+6]=r.z,M[W+Z+7]=0),P===!0&&(r.fromBufferAttribute(H,V),M[W+Z+8]=r.x,M[W+Z+9]=r.y,M[W+Z+10]=r.z,M[W+Z+11]=H.itemSize===4?r.w:1)}}g={count:R,texture:c,size:new i.Vector2(y,T)},a.set(p,g),p.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)u.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let w=0;for(let P=0;P<m.length;P++)w+=m[P];let S=p.morphTargetsRelative?1:1-w;u.getUniforms().setValue(e,"morphTargetBaseInfluence",S),u.getUniforms().setValue(e,"morphTargetInfluences",m)}u.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:o}}function Od(e,n,t,a,r){let o=new WeakMap;function s(m){let v=r.render.frame,R=m.geometry,g=n.get(m,R);if(o.get(g)!==v&&(n.update(g),o.set(g,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",u)===!1&&m.addEventListener("dispose",u),o.get(m)!==v&&(t.update(m.instanceMatrix,e.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,e.ARRAY_BUFFER),o.set(m,v))),m.isSkinnedMesh){let w=m.skeleton;o.get(w)!==v&&(w.update(),o.set(w,v))}return g}function p(){o=new WeakMap}function u(m){let v=m.target;v.removeEventListener("dispose",u),a.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:s,dispose:p}}var Hd={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function Bd(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),p=null,u=null,m=null,v=new i.BufferGeometry;v.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let R=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new i.Mesh(v,R),w=new i.OrthographicCamera(-1,1,1,-1,0,1),S=null,P=null,d=!1,f,x=null,U=[],y=!1,T=performance.now();this.setSize=function(M,c){s.setSize(M,c),p!==null&&p.setSize(M,c),u!==null&&u.setSize(M,c);for(let E=0;E<U.length;E++){let N=U[E];N.setSize&&N.setSize(M,c)}},this.setEffects=function(M){U=M,y=U.length>0&&U[0].isRenderPass===!0;let c=s.width,E=s.height;U.length>0&&p===null&&(p=new i.WebGLRenderTarget(c,E,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),u=new i.WebGLRenderTarget(c,E,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&U.some(D=>D.needsDepthTexture===!0);N!==(s.depthTexture!==null)&&(N===!0&&m===null&&(m=new i.DepthTexture(c,E),o===!0&&(m.format=i.DepthStencilFormat,m.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=N?m:null,s.resolveDepthBuffer=N,s.storeMultisampledDepthBuffer=N);for(let D=0;D<U.length;D++){let O=U[D];O.setSize&&O.setSize(c,E),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(m)}},this.begin=function(M,c){if(d||M.toneMapping===i.NoToneMapping&&U.length===0)return!1;if(x=c,c!==null){let E=c.width,N=c.height;(s.width!==E||s.height!==N)&&this.setSize(E,N)}return y===!1&&M.setRenderTarget(s),f=M.toneMapping,M.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=f,d=!0;let c=performance.now(),E=(c-T)/1e3;T=c;let N=s,D=p;for(let O=0;O<U.length;O++){let X=U[O];X.enabled!==!1&&(X.render(M,D,N,E),X.needsSwap!==!1&&(N=D,D=D===p?u:p))}if(S!==M.outputColorSpace||P!==M.toneMapping){S=M.outputColorSpace,P=M.toneMapping,R.defines={},i.ColorManagement.getTransfer(S)===i.SRGBTransfer&&(R.defines.SRGB_TRANSFER="");let O=Hd[P];O&&(R.defines[O]=""),R.needsUpdate=!0}R.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(x),M.render(g,w),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),p!==null&&p.dispose(),u!==null&&u.dispose(),m!==null&&m.dispose(),v.dispose(),R.dispose()}}var Vo=new i.Texture,ko=new i.DepthTexture(1,1),zo=new i.CubeDepthTexture(1),Wo=new i.DataArrayTexture,Xo=new i.Data3DTexture,qo=new i.CubeTexture,xo=[],Mo=[],So=new Float32Array(16),To=new Float32Array(9),Ro=new Float32Array(4);function di(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=xo[r];if(o===void 0&&(o=new Float32Array(r),xo[r]=o),n!==0){a.toArray(o,0);for(let s=1,p=0;s!==n;++s)p+=t,e[s].toArray(o,p)}return o}function kt(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function zt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function ia(e,n){let t=Mo[n];t===void 0&&(t=new Int32Array(n),Mo[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function Gd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Vd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(kt(t,n))return;e.uniform2fv(this.addr,n),zt(t,n)}}function kd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(kt(t,n))return;e.uniform3fv(this.addr,n),zt(t,n)}}function zd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(kt(t,n))return;e.uniform4fv(this.addr,n),zt(t,n)}}function Wd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(kt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),zt(t,n)}else{if(kt(t,a))return;Ro.set(a),e.uniformMatrix2fv(this.addr,!1,Ro),zt(t,a)}}function Xd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(kt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),zt(t,n)}else{if(kt(t,a))return;To.set(a),e.uniformMatrix3fv(this.addr,!1,To),zt(t,a)}}function qd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(kt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),zt(t,n)}else{if(kt(t,a))return;So.set(a),e.uniformMatrix4fv(this.addr,!1,So),zt(t,a)}}function Yd(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function $d(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(kt(t,n))return;e.uniform2iv(this.addr,n),zt(t,n)}}function Kd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(kt(t,n))return;e.uniform3iv(this.addr,n),zt(t,n)}}function Zd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(kt(t,n))return;e.uniform4iv(this.addr,n),zt(t,n)}}function Qd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function jd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(kt(t,n))return;e.uniform2uiv(this.addr,n),zt(t,n)}}function Jd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(kt(t,n))return;e.uniform3uiv(this.addr,n),zt(t,n)}}function eu(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(kt(t,n))return;e.uniform4uiv(this.addr,n),zt(t,n)}}function aa(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function tu(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=aa(ko):o=Vo,t.setTexture2D(n||o,r)}function nu(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||Xo,r)}function iu(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=aa(zo):o=qo,t.setTextureCube(n||o,r)}function au(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||Wo,r)}function ru(e){switch(e){case 5126:return Gd;case 35664:return Vd;case 35665:return kd;case 35666:return zd;case 35674:return Wd;case 35675:return Xd;case 35676:return qd;case 5124:case 35670:return Yd;case 35667:case 35671:return $d;case 35668:case 35672:return Kd;case 35669:case 35673:return Zd;case 5125:return Qd;case 36294:return jd;case 36295:return Jd;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return tu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return au}}function ou(e,n){e.uniform1fv(this.addr,n)}function su(e,n){let t=di(n,this.size,2);e.uniform2fv(this.addr,t)}function lu(e,n){let t=di(n,this.size,3);e.uniform3fv(this.addr,t)}function cu(e,n){let t=di(n,this.size,4);e.uniform4fv(this.addr,t)}function fu(e,n){let t=di(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function du(e,n){let t=di(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function uu(e,n){let t=di(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function pu(e,n){e.uniform1iv(this.addr,n)}function hu(e,n){e.uniform2iv(this.addr,n)}function mu(e,n){e.uniform3iv(this.addr,n)}function gu(e,n){e.uniform4iv(this.addr,n)}function _u(e,n){e.uniform1uiv(this.addr,n)}function vu(e,n){e.uniform2uiv(this.addr,n)}function Eu(e,n){e.uniform3uiv(this.addr,n)}function xu(e,n){e.uniform4uiv(this.addr,n)}function Mu(e,n,t){let a=this.cache,r=n.length,o=ia(t,r);kt(a,o)||(e.uniform1iv(this.addr,o),zt(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=aa(ko):s=Vo;for(let p=0;p!==r;++p)t.setTexture2D(n[p]||s,o[p])}function Su(e,n,t){let a=this.cache,r=n.length,o=ia(t,r);kt(a,o)||(e.uniform1iv(this.addr,o),zt(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||Xo,o[s])}function Tu(e,n,t){let a=this.cache,r=n.length,o=ia(t,r);kt(a,o)||(e.uniform1iv(this.addr,o),zt(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=aa(zo):s=qo;for(let p=0;p!==r;++p)t.setTextureCube(n[p]||s,o[p])}function Ru(e,n,t){let a=this.cache,r=n.length,o=ia(t,r);kt(a,o)||(e.uniform1iv(this.addr,o),zt(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||Wo,o[s])}function bu(e){switch(e){case 5126:return ou;case 35664:return su;case 35665:return lu;case 35666:return cu;case 35674:return fu;case 35675:return du;case 35676:return uu;case 5124:case 35670:return pu;case 35667:case 35671:return hu;case 35668:case 35672:return mu;case 35669:case 35673:return gu;case 5125:return _u;case 36294:return vu;case 36295:return Eu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Mu;case 35679:case 36299:case 36307:return Su;case 35680:case 36300:case 36308:case 36293:return Tu;case 36289:case 36303:case 36311:case 36292:return Ru}}var tr=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=ru(t.type)}},nr=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bu(t.type)}},ir=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let p=r[o];p.setValue(n,t[p.id],a)}}},ja=/(\w+)(\])?(\[|\.)?/g;function bo(e,n){e.seq.push(n),e.map[n.id]=n}function Au(e,n,t){let a=e.name,r=a.length;for(ja.lastIndex=0;;){let o=ja.exec(a),s=ja.lastIndex,p=o[1],u=o[2]==="]",m=o[3];if(u&&(p=p|0),m===void 0||m==="["&&s+2===r){bo(t,m===void 0?new tr(p,e,n):new nr(p,e,n));break}else{let R=t.map[p];R===void 0&&(R=new ir(p),bo(t,R)),t=R}}}var li=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let p=n.getActiveUniform(t,s),u=n.getUniformLocation(t,p.name);Au(p,u,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let p=t[o],u=a[p.id];u.needsUpdate!==!1&&p.setValue(n,u.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function Ao(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var wu=37297,yu=0;function Cu(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let p=s+1;a.push(`${p===n?">":" "} ${p}: ${t[s]}`)}return a.join(`
`)}var wo=new i.Matrix3;function Lu(e){i.ColorManagement._getMatrix(wo,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${wo.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function yo(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let p=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Cu(e.getShaderSource(n),p)}else return o}function Pu(e,n){let t=Lu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Du={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function Iu(e,n){let t=Du[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ji=new i.Vector3;function Uu(){i.ColorManagement.getLuminanceCoefficients(Ji);let e=Ji.x.toFixed(4),n=Ji.y.toFixed(4),t=Ji.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bi).join(`
`)}function Fu(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function Ou(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,p=1;o.type===e.FLOAT_MAT2&&(p=2),o.type===e.FLOAT_MAT3&&(p=3),o.type===e.FLOAT_MAT4&&(p=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:p}}return t}function bi(e){return e!==""}function Co(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Lo(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Hu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ar(e){return e.replace(Hu,Bu)}function Bu(e,n){let t=it[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ar(t)}var Gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Po(e){return e.replace(Gu,Vu)}function Vu(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Do(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var ku={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function zu(e){return ku[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wu={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function Xu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Wu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qu={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function Yu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":qu[e.combine]||"ENVMAP_BLENDING_NONE"}function $u(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,p=t.fragmentShader,u=zu(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=Xu(t),R=Yu(t),g=Nu(t),w=Fu(o),S=r.createProgram(),P,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(bi).join(`
`),P.length>0&&(P+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(bi).join(`
`),d.length>0&&(d+=`
`)):(P=[Do(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bi).join(`
`),d=[Do(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMap?"#define "+R:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?it.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?Iu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Pu("linearToOutputTexel",t.outputColorSpace),Uu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bi).join(`
`)),s=ar(s),s=Co(s,t),s=Lo(s,t),p=ar(p),p=Co(p,t),p=Lo(p,t),s=Po(s),p=Po(p),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,P=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,d=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=f+P+s,U=f+d+p,y=Ao(r,r.VERTEX_SHADER,x),T=Ao(r,r.FRAGMENT_SHADER,U);r.attachShader(S,y),r.attachShader(S,T),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function M(D){if(e.debug.checkShaderErrors){let O=r.getProgramInfoLog(S)||"",X=r.getShaderInfoLog(y)||"",H=r.getShaderInfoLog(T)||"",W=O.trim(),V=X.trim(),Z=H.trim(),G=!0,Q=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,y,T);else{let K=yo(r,y,"vertex"),Y=yo(r,T,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+K+`
`+Y)}else W!==""?(0,i.warn)("WebGLProgram: Program Info Log:",W):(V===""||Z==="")&&(Q=!1);Q&&(D.diagnostics={runnable:G,programLog:W,vertexShader:{log:V,prefix:P},fragmentShader:{log:Z,prefix:d}})}r.deleteShader(y),r.deleteShader(T),c=new li(r,S),E=Ou(r,S)}let c;this.getUniforms=function(){return c===void 0&&M(this),c};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(S,wu)),N},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yu++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=y,this.fragmentShader=T,this}var Ku=0,rr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new or(n),t.set(n,a)),a}},or=class{constructor(n){this.id=Ku++,this.code=n,this.usedTimes=0}};function Zu(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function Qu(e,n,t,a,r,o){let s=new i.Layers,p=new rr,u=new Set,m=[],v=new Map,R=a.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(c){return u.add(c),c===0?"uv":`uv${c}`}function S(c,E,N,D,O,X){let H=D.fog,W=O.geometry,V=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?D.environment:null,Z=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,G=n.get(c.envMap||V,Z),Q=g[c.type],K=a.precision;c.precision!==null&&(K=a.getMaxPrecision(c.precision),K!==c.precision&&(0,i.warn)("WebGLProgram.getParameters:",c.precision,"not supported, using",K,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Y!==void 0?Y.length:0,ue=0;W.morphAttributes.position!==void 0&&(ue=1),W.morphAttributes.normal!==void 0&&(ue=2),W.morphAttributes.color!==void 0&&(ue=3);let Xe,L,k,ae;if(Q){let Re=wn[Q];Xe=Re.vertexShader,L=Re.fragmentShader}else{Xe=c.vertexShader,L=c.fragmentShader;let Re=p.getVertexShaderStage(c),nt=p.getFragmentShaderStage(c);p.update(c,Re,nt),k=Re.id,ae=nt.id}let me=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,$e=O.isBatchedMesh===!0,re=!!c.map,Ue=!!c.matcap,Je=!!G,je=Je&&G.isPMREMTexture===!0,Mt=!!c.aoMap,ft=!!c.lightMap,bt=!!c.bumpMap&&c.wireframe===!1,tt=!!c.normalMap,Tt=!!c.displacementMap,mt=!!c.emissiveMap,Kt=!!c.metalnessMap,nn=!!c.roughnessMap,on=c.anisotropy>0,C=c.clearcoat>0,ze=c.diffuseRoughness>0,Ce=c.dispersion>0,Se=c.retroreflectivity>0,oe=c.iridescence>0,qe=c.sheen>0,pe=c.transmission>0,Pe=on&&!!c.anisotropyMap,b=C&&!!c.clearcoatMap,h=C&&!!c.clearcoatNormalMap,B=C&&!!c.clearcoatRoughnessMap,ie=ze&&!!c.diffuseRoughnessMap,ne=oe&&!!c.iridescenceMap,he=oe&&!!c.iridescenceThicknessMap,_e=qe&&!!c.sheenColorMap,J=qe&&!!c.sheenRoughnessMap,te=!!c.specularMap,ge=!!c.specularColorMap,Ne=!!c.specularIntensityMap,I=pe&&!!c.transmissionMap,j=pe&&!!c.thicknessMap,se=!!c.gradientMap,de=!!c.alphaMap,Me=c.alphaTest>0,Te=!!c.alphaHash,Ke=!!c.extensions,le=i.NoToneMapping;c.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(le=e.toneMapping);let et=je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ke={shaderID:Q,shaderType:c.type,shaderName:c.name,vertexShader:Xe,fragmentShader:L,defines:c.defines,customVertexShaderID:k,customFragmentShaderID:ae,isRawShaderMaterial:c.isRawShaderMaterial===!0,glslVersion:c.glslVersion,precision:K,batching:$e,batchingColor:$e&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,outputColorSpace:me===null?e.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!c.alphaToCoverage,map:re,matcap:Ue,envMap:Je,envMapMode:Je&&G.mapping,envMapPMREM:je,envMapMaxLod:je?et.length-1:null,envMapSize:je?et[0].width:null,aoMap:Mt,lightMap:ft,bumpMap:bt,normalMap:tt,displacementMap:Tt,emissiveMap:mt,normalMapObjectSpace:tt&&c.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:tt&&c.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:tt&&c.normalMapType===i.TangentSpaceNormalMap&&Zu(c.normalMap.format),metalnessMap:Kt,roughnessMap:nn,anisotropy:on,anisotropyMap:Pe,clearcoat:C,clearcoatMap:b,clearcoatNormalMap:h,clearcoatRoughnessMap:B,diffuseRoughness:ze,diffuseRoughnessMap:ie,dispersion:Ce,retroreflection:Se,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:he,sheen:qe,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:te,specularColorMap:ge,specularIntensityMap:Ne,transmission:pe,transmissionMap:I,thicknessMap:j,gradientMap:se,opaque:c.transparent===!1&&c.blending===i.NormalBlending&&c.alphaToCoverage===!1,alphaMap:de,alphaTest:Me,alphaHash:Te,combine:c.combine,mapUv:re&&w(c.map.channel),aoMapUv:Mt&&w(c.aoMap.channel),lightMapUv:ft&&w(c.lightMap.channel),bumpMapUv:bt&&w(c.bumpMap.channel),normalMapUv:tt&&w(c.normalMap.channel),displacementMapUv:Tt&&w(c.displacementMap.channel),emissiveMapUv:mt&&w(c.emissiveMap.channel),metalnessMapUv:Kt&&w(c.metalnessMap.channel),roughnessMapUv:nn&&w(c.roughnessMap.channel),anisotropyMapUv:Pe&&w(c.anisotropyMap.channel),clearcoatMapUv:b&&w(c.clearcoatMap.channel),clearcoatNormalMapUv:h&&w(c.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&w(c.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&w(c.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&w(c.iridescenceMap.channel),iridescenceThicknessMapUv:he&&w(c.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&w(c.sheenColorMap.channel),sheenRoughnessMapUv:J&&w(c.sheenRoughnessMap.channel),specularMapUv:te&&w(c.specularMap.channel),specularColorMapUv:ge&&w(c.specularColorMap.channel),specularIntensityMapUv:Ne&&w(c.specularIntensityMap.channel),transmissionMapUv:I&&w(c.transmissionMap.channel),thicknessMapUv:j&&w(c.thicknessMap.channel),alphaMapUv:de&&w(c.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(tt||on),vertexNormals:!!W.attributes.normal,vertexColors:c.vertexColors,vertexAlphas:c.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(re||de),fog:!!H,useFog:c.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:c.wireframe===!1&&(c.flatShading===!0||W.attributes.normal===void 0&&tt===!1&&(c.isMeshLambertMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isMeshPhysicalMaterial)),sizeAttenuation:c.sizeAttenuation===!0,logarithmicDepthBuffer:R,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Re=>Re.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:c.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:le,decodeVideoTexture:re&&c.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(c.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:mt&&c.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(c.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:c.premultipliedAlpha,doubleSided:c.side===i.DoubleSide,flipSided:c.side===i.BackSide,useDepthPacking:c.depthPacking>=0,depthPacking:c.depthPacking||0,index0AttributeName:c.index0AttributeName,extensionClipCullDistance:Ke&&c.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&c.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:c.customProgramCacheKey()};return ke.vertexUv1s=u.has(1),ke.vertexUv2s=u.has(2),ke.vertexUv3s=u.has(3),u.clear(),ke}function P(c){let E=[];if(c.shaderID?E.push(c.shaderID):(E.push(c.customVertexShaderID),E.push(c.customFragmentShaderID)),c.defines!==void 0)for(let N in c.defines)E.push(N),E.push(c.defines[N]);return c.isRawShaderMaterial===!1&&(d(E,c),f(E,c)),E.push(c.customProgramCacheKey),E.join()}function d(c,E){c.push(E.precision),c.push(E.outputColorSpace),c.push(E.envMapMode),c.push(E.envMapPMREM),c.push(E.envMapMaxLod),c.push(E.envMapSize),c.push(E.mapUv),c.push(E.alphaMapUv),c.push(E.lightMapUv),c.push(E.aoMapUv),c.push(E.bumpMapUv),c.push(E.normalMapUv),c.push(E.displacementMapUv),c.push(E.emissiveMapUv),c.push(E.metalnessMapUv),c.push(E.roughnessMapUv),c.push(E.anisotropyMapUv),c.push(E.clearcoatMapUv),c.push(E.clearcoatNormalMapUv),c.push(E.clearcoatRoughnessMapUv),c.push(E.diffuseRoughnessMapUv),c.push(E.iridescenceMapUv),c.push(E.iridescenceThicknessMapUv),c.push(E.sheenColorMapUv),c.push(E.sheenRoughnessMapUv),c.push(E.specularMapUv),c.push(E.specularColorMapUv),c.push(E.specularIntensityMapUv),c.push(E.transmissionMapUv),c.push(E.thicknessMapUv),c.push(E.combine),c.push(E.fogExp2),c.push(E.sizeAttenuation),c.push(E.morphTargetsCount),c.push(E.numSunLights),c.push(E.numDirLights),c.push(E.numPointLights),c.push(E.numSpotLights),c.push(E.numSpotLightMaps),c.push(E.numHemiLights),c.push(E.numRectAreaLights),c.push(E.numSunLightShadows),c.push(E.numDirLightShadows),c.push(E.numPointLightShadows),c.push(E.numSpotLightShadows),c.push(E.numSpotLightShadowsWithMaps),c.push(E.numLightProbeGrids),c.push(E.shadowMapType),c.push(E.toneMapping),c.push(E.numClippingPlanes),c.push(E.numClipIntersection),c.push(E.depthPacking)}function f(c,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.retroreflection&&s.enable(24),E.diffuseRoughness&&s.enable(25),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),c.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),c.push(s.mask)}function x(c){let E=g[c.type],N;if(E){let D=wn[E];N=i.UniformsUtils.clone(D.uniforms)}else N=c.uniforms;return N}function U(c,E){let N=v.get(E);return N!==void 0?++N.usedTimes:(N=new $u(e,E,c,r),m.push(N),v.set(E,N)),N}function y(c){if(--c.usedTimes===0){let E=m.indexOf(c);m[E]=m[m.length-1],m.pop(),v.delete(c.cacheKey),c.destroy()}}function T(c){p.remove(c)}function M(){p.dispose()}return{getParameters:S,getProgramCacheKey:P,getUniforms:x,acquireProgram:U,releaseProgram:y,releaseShaderCache:T,programs:m,dispose:M}}function ju(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let p=e.get(s);return p===void 0&&(p={},e.set(s,p)),p}function a(s){e.delete(s)}function r(s,p,u){e.get(s)[p]=u}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function Ju(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Io(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Uo(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(g){let w=0;return g.isInstancedMesh&&(w+=2),g.isSkinnedMesh&&(w+=1),w}function p(g,w,S,P,d,f){let x=e[n];return x===void 0?(x={id:g.id,object:g,geometry:w,material:S,materialVariant:s(g),groupOrder:P,renderOrder:g.renderOrder,z:d,group:f},e[n]=x):(x.id=g.id,x.object=g,x.geometry=w,x.material=S,x.materialVariant=s(g),x.groupOrder=P,x.renderOrder=g.renderOrder,x.z=d,x.group=f),n++,x}function u(g,w,S,P,d,f,x){x.reversedDepth===!0&&(d=-d);let U=p(g,w,S,P,d,f);S.transmission>0?a.push(U):S.transparent===!0?r.push(U):t.push(U)}function m(g,w,S,P,d,f){let x=p(g,w,S,P,d,f);S.transmission>0?a.unshift(x):S.transparent===!0?r.unshift(x):t.unshift(x)}function v(g,w){t.length>1&&t.sort(g||Ju),a.length>1&&a.sort(w||Io),r.length>1&&r.sort(w||Io)}function R(){for(let g=n,w=e.length;g<w;g++){let S=e[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:u,unshift:m,finish:R,sort:v}}function ep(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new Uo,e.set(a,[s])):r>=o.length?(s=new Uo,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function tp(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function np(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var ip=0;function ap(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function rp(e){let n=new tp,t=np(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function p(m){let v=0,R=0,g=0,w=0,S=0,P=0,d=0,f=0,x=0,U=0,y=0,T=0,M=0,c=0,E=0,N=0;m.sort(ap);for(let O=0,X=m.length;O<X;O++){let H=m[O],W=H.color,V=H.intensity,Z=H.distance,G=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===i.RGFormat?G=H.shadow.map.texture:G=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=W.r*V,R+=W.g*V,g+=W.b*V;else if(H.isSunLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),a.sunShadow[S]=Y,a.sunShadowMap[S]=G;let ee=K.getViewportCount();for(let ue=0;ue<ee;ue++)a.sunShadowMatrix[P+ue]=K.getMatrix(ue),a.sunShadowCascade[P+ue]=K._cascadeData[ue];P+=ee,S++}a.sun[w]=Q,w++}else if(H.isDirectionalLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.directionalShadow[d]=Y,a.directionalShadowMap[d]=G,a.directionalShadowMatrix[d]=H.shadow.matrix,T++}a.directional[d]=Q,d++}else if(H.isSpotLight){let Q=n.get(H);Q.position.setFromMatrixPosition(H.matrixWorld),Q.color.copy(W).multiplyScalar(V),Q.distance=Z,Q.coneCos=Math.cos(H.angle),Q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Q.decay=H.decay,a.spot[x]=Q;let K=H.shadow;if(H.map&&(a.spotLightMap[E]=H.map,E++,K.updateMatrices(H),H.castShadow&&N++),a.spotLightMatrix[x]=K.matrix,H.castShadow){let Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.spotShadow[x]=Y,a.spotShadowMap[x]=G,c++}x++}else if(H.isRectAreaLight){let Q=n.get(H);Q.color.copy(W).multiplyScalar(V),Q.halfWidth.set(H.width*.5,0,0),Q.halfHeight.set(0,H.height*.5,0),a.rectArea[U]=Q,U++}else if(H.isPointLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),Q.distance=H.distance,Q.decay=H.decay,H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,a.pointShadow[f]=Y,a.pointShadowMap[f]=G,a.pointShadowMatrix[f]=H.shadow.matrix,M++}a.point[f]=Q,f++}else if(H.isHemisphereLight){let Q=n.get(H);Q.skyColor.copy(H.color).multiplyScalar(V),Q.groundColor.copy(H.groundColor).multiplyScalar(V),a.hemi[y]=Q,y++}}U>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=be.LTC_FLOAT_1,a.rectAreaLTC2=be.LTC_FLOAT_2):(a.rectAreaLTC1=be.LTC_HALF_1,a.rectAreaLTC2=be.LTC_HALF_2)),a.ambient[0]=v,a.ambient[1]=R,a.ambient[2]=g;let D=a.hash;(D.sunLength!==w||D.directionalLength!==d||D.pointLength!==f||D.spotLength!==x||D.rectAreaLength!==U||D.hemiLength!==y||D.numSunShadows!==S||D.numDirectionalShadows!==T||D.numPointShadows!==M||D.numSpotShadows!==c||D.numSpotMaps!==E)&&(a.sun.length=w,a.directional.length=d,a.spot.length=x,a.rectArea.length=U,a.point.length=f,a.hemi.length=y,a.sunShadow.length=S,a.sunShadowMap.length=S,a.sunShadowMatrix.length=P,a.sunShadowCascade.length=P,a.directionalShadow.length=T,a.directionalShadowMap.length=T,a.directionalShadowMatrix.length=T,a.pointShadow.length=M,a.pointShadowMap.length=M,a.pointShadowMatrix.length=M,a.spotShadow.length=c,a.spotShadowMap.length=c,a.spotLightMatrix.length=c+E-N,a.spotLightMap.length=E,a.numSpotLightShadowsWithMaps=N,D.sunLength=w,D.directionalLength=d,D.pointLength=f,D.spotLength=x,D.rectAreaLength=U,D.hemiLength=y,D.numSunShadows=S,D.numDirectionalShadows=T,D.numPointShadows=M,D.numSpotShadows=c,D.numSpotMaps=E,a.version=ip++)}function u(m,v){let R=0,g=0,w=0,S=0,P=0,d=0,f=v.matrixWorldInverse;for(let x=0,U=m.length;x<U;x++){let y=m[x];if(y.isSunLight){let T=a.sun[R];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),R++}else if(y.isDirectionalLight){let T=a.directional[g];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),g++}else if(y.isSpotLight){let T=a.spot[S];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),S++}else if(y.isRectAreaLight){let T=a.rectArea[P];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),s.identity(),o.copy(y.matrixWorld),o.premultiply(f),s.extractRotation(o),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),P++}else if(y.isPointLight){let T=a.point[w];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),w++}else if(y.isHemisphereLight){let T=a.hemi[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),d++}}}return{setup:p,setupView:u,state:a}}function No(e){let n=new rp(e),t=[],a=[],r=[];function o(R){v.camera=R,t.length=0,a.length=0,r.length=0}function s(R){R.isLightProbeGrid?r.push(R):t.push(R)}function p(R){a.push(R)}function u(){n.setup(t),r.sort((R,g)=>R.priority-g.priority||R.id-g.id)}function m(R){n.setupView(t,R)}let v={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:v,setupLights:u,setupLightsView:m,pushLight:s,pushShadow:p}}function op(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),p;return s===void 0?(p=new No(e),n.set(r,[p])):o>=s.length?(p=new No(e),s.push(p)):p=s[o],p}function a(){n=new WeakMap}return{get:t,dispose:a}}var sp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lp=`uniform sampler2D shadow_pass;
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
}`,cp=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],fp=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],Fo=new i.Matrix4,Ri=new i.Vector3,Ja=new i.Vector3;function dp(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,p=new i.MeshDepthMaterial,u=new i.MeshDistanceMaterial,m={},v=t.maxTextureSize,R={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},g=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:sp,fragmentShader:lp}),w=g.clone();w.defines.HORIZONTAL_PASS=1;let S=new i.BufferGeometry;S.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new i.Mesh(S,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let f=this.type;this.render=function(M,c,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let N=e.getRenderTarget(),D=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),X=e.state;X.setBlending(i.NoBlending),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=f!==this.type;H&&c.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=M.length;W<V;W++){let Z=M[W],G=Z.shadow;if(G===void 0){(0,i.warn)("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let Q=G.getFrameExtents();r.multiply(Q),o.copy(G.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(o.x=Math.floor(v/Q.x),r.x=o.x*Q.x,G.mapSize.x=o.x),r.y>v&&(o.y=Math.floor(v/Q.y),r.y=o.y*Q.y,G.mapSize.y=o.y));let K=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===i.VSMShadowMap){if(Z.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=i.DepthFormat,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=i.NearestFilter,G.map.depthTexture.magFilter=i.NearestFilter}else Z.isPointLight?(G.map=new Ai(r.x),G.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(G.map=new i.WebGLRenderTarget(r.x,r.y),G.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(G.map.depthTexture.compareFunction=K?i.GreaterEqualCompare:i.LessEqualCompare,G.map.depthTexture.minFilter=i.LinearFilter,G.map.depthTexture.magFilter=i.LinearFilter):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=i.NearestFilter,G.map.depthTexture.magFilter=i.NearestFilter);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,E);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let ue=0;ue<Y;ue++){let Xe=G.getCamera(ue);if(Z.isPointLight){let L=G.camera,k=G.matrix,ae=Z.distance||L.far;ae!==L.far&&(L.far=ae,L.updateProjectionMatrix()),Ri.setFromMatrixPosition(Z.matrixWorld),L.position.copy(Ri),Ja.copy(L.position),Ja.add(cp[ue]),L.up.copy(fp[ue]),L.lookAt(Ja),L.updateMatrixWorld(),k.makeTranslation(-Ri.x,-Ri.y,-Ri.z),Fo.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Fo,L.coordinateSystem,L.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,ue),e.clear();else{ue===0&&(e.setRenderTarget(G.map),e.clear());let L=G.getViewport(ue);s.set(o.x*L.x,o.y*L.y,o.x*L.z,o.y*L.w),X.viewport(s)}a=G.getFrustum(ue),y(c,E,Xe,Z,ee,this.type)}G.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&x(G,E),G.needsUpdate=!1}f=this.type,d.needsUpdate=!1,e.setRenderTarget(N,D,O)};function x(M,c){let E=n.update(P);g.defines.VSM_SAMPLES!==M.blurSamples&&(g.defines.VSM_SAMPLES=M.blurSamples,w.defines.VSM_SAMPLES=M.blurSamples,g.needsUpdate=!0,w.needsUpdate=!0),M.mapPass===null?M.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),g.uniforms.shadow_pass.value=M.map.depthTexture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(c,null,E,g,P,null),w.uniforms.shadow_pass.value=M.mapPass.texture,w.uniforms.resolution.value.set(M.map.width,M.map.height),w.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(c,null,E,w,P,null)}function U(M,c,E,N){let D=null,O=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)D=O;else if(D=E.isPointLight===!0?u:p,e.localClippingEnabled&&c.clipShadows===!0&&Array.isArray(c.clippingPlanes)&&c.clippingPlanes.length!==0||c.displacementMap&&c.displacementScale!==0||c.alphaMap&&c.alphaTest>0||c.map&&c.alphaTest>0||c.alphaToCoverage===!0){let X=D.uuid,H=c.uuid,W=m[X];W===void 0&&(W={},m[X]=W);let V=W[H];V===void 0&&(V=D.clone(),W[H]=V,c.addEventListener("dispose",T)),D=V}if(D.visible=c.visible,D.wireframe=c.wireframe,N===i.VSMShadowMap?D.side=c.shadowSide!==null?c.shadowSide:c.side:D.side=c.shadowSide!==null?c.shadowSide:R[c.side],D.alphaMap=c.alphaMap,D.alphaTest=c.alphaToCoverage===!0?.5:c.alphaTest,D.map=c.map,D.clipShadows=c.clipShadows,D.clippingPlanes=c.clippingPlanes,D.clipIntersection=c.clipIntersection,D.displacementMap=c.displacementMap,D.displacementScale=c.displacementScale,D.displacementBias=c.displacementBias,D.wireframeLinewidth=c.wireframeLinewidth,D.linewidth=c.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=e.properties.get(D);X.light=E}return D}function y(M,c,E,N,D,O){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===i.VSMShadowMap)&&(!M.frustumCulled||M.intersectsFrustum(a))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let W=n.update(M),V=M.material;if(Array.isArray(V)){let Z=W.groups;for(let G=0,Q=Z.length;G<Q;G++){let K=Z[G],Y=V[K.materialIndex];if(Y&&Y.visible){let ee=U(M,Y,N,O);M.onBeforeShadow(e,M,c,E,W,ee,K),e.renderBufferDirect(E,null,W,ee,M,K),M.onAfterShadow(e,M,c,E,W,ee,K)}}}else if(V.visible){let Z=U(M,V,N,O);M.onBeforeShadow(e,M,c,E,W,Z,null),e.renderBufferDirect(E,null,W,Z,M,null),M.onAfterShadow(e,M,c,E,W,Z,null)}}let H=M.children;for(let W=0,V=H.length;W<V;W++)y(H[W],c,E,N,D,O)}function T(M){M.target.removeEventListener("dispose",T);for(let E in m){let N=m[E],D=M.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function up(e,n){function t(){let I=!1,j=new i.Vector4,se=null,de=new i.Vector4(0,0,0,0);return{setMask:function(Me){se!==Me&&!I&&(e.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){I=Me},setClear:function(Me,Te,Ke,le,et){et===!0&&(Me*=le,Te*=le,Ke*=le),j.set(Me,Te,Ke,le),de.equals(j)===!1&&(e.clearColor(Me,Te,Ke,le),de.copy(j))},reset:function(){I=!1,se=null,de.set(-1,0,0,0)}}}function a(){let I=!1,j=!1,se=null,de=null,Me=null;return{setReversed:function(Te){if(j!==Te){let Ke=n.get("EXT_clip_control");Te?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),j=Te;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(Te){Te?ce(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(Te){se!==Te&&!I&&(e.depthMask(Te),se=Te)},setFunc:function(Te){if(j&&(Te=i.ReversedDepthFuncs[Te]),de!==Te){switch(Te){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=Te}},setLocked:function(Te){I=Te},setClear:function(Te){Me!==Te&&(Me=Te,j&&(Te=1-Te),e.clearDepth(Te))},reset:function(){I=!1,se=null,de=null,Me=null,j=!1}}}function r(){let I=!1,j=null,se=null,de=null,Me=null,Te=null,Ke=null,le=null,et=null;return{setTest:function(ke){I||(ke?ce(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(ke){j!==ke&&!I&&(e.stencilMask(ke),j=ke)},setFunc:function(ke,Re,nt){(se!==ke||de!==Re||Me!==nt)&&(e.stencilFunc(ke,Re,nt),se=ke,de=Re,Me=nt)},setOp:function(ke,Re,nt){(Te!==ke||Ke!==Re||le!==nt)&&(e.stencilOp(ke,Re,nt),Te=ke,Ke=Re,le=nt)},setLocked:function(ke){I=ke},setClear:function(ke){et!==ke&&(e.clearStencil(ke),et=ke)},reset:function(){I=!1,j=null,se=null,de=null,Me=null,Te=null,Ke=null,le=null,et=null}}}let o=new t,s=new a,p=new r,u={},m=new WeakMap,v={},R={},g={},w=new WeakMap,S=[],P=null,d=!1,f=null,x=null,U=null,y=null,T=null,M=null,c=null,E=new i.Color(0,0,0),N=0,D=!1,O=null,X=null,H=null,W=null,V=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=Q>=2);let Y=null,ee={},ue=e.getParameter(e.SCISSOR_BOX),Xe=e.getParameter(e.VIEWPORT),L=new i.Vector4().fromArray(ue),k=new i.Vector4().fromArray(Xe);function ae(I,j,se,de){let Me=new Uint8Array(4),Te=e.createTexture();e.bindTexture(I,Te),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ke=0;Ke<se;Ke++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,Me):e.texImage2D(j+Ke,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return Te}let me={};me[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),me[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),me[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),p.setClear(0),ce(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),tt(!1),Tt(i.CullFaceBack),ce(e.CULL_FACE),ft(i.NoBlending);function ce(I){v[I]!==!0&&(e.enable(I),v[I]=!0)}function Ie(I){v[I]!==!1&&(e.disable(I),v[I]=!1)}function $e(I,j){return I===e.FRAMEBUFFER?g[e.DRAW_FRAMEBUFFER]===j&&g[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),g[e.DRAW_FRAMEBUFFER]=j,g[e.READ_FRAMEBUFFER]=j,!0):g[I]===j?!1:(e.bindFramebuffer(I,j),g[I]=j,!0)}function re(I){return I===e.FRAMEBUFFER&&(I=e.DRAW_FRAMEBUFFER),g[I]||null}function Ue(I,j){let se=S,de=!1;if(I){se=w.get(j),se===void 0&&(se=[],w.set(j,se));let Me=I.textures;if(se.length!==Me.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Ke=Me.length;Te<Ke;Te++)se[Te]=e.COLOR_ATTACHMENT0+Te;se.length=Me.length,de=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,de=!0);de&&e.drawBuffers(se)}function Je(I){return P!==I?(e.useProgram(I),P=I,!0):!1}let je={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};je[i.MinEquation]=e.MIN,je[i.MaxEquation]=e.MAX;let Mt={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ft(I,j,se,de,Me,Te,Ke,le,et,ke){if(I===i.NoBlending){d===!0&&(Ie(e.BLEND),d=!1);return}if(d===!1&&(ce(e.BLEND),d=!0),I!==i.CustomBlending){if(I!==f||ke!==D){if((x!==i.AddEquation||T!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),x=i.AddEquation,T=i.AddEquation),ke)switch(I){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",I);break}else switch(I){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",I);break}U=null,y=null,M=null,c=null,E.set(0,0,0),N=0,f=I,D=ke}return}Me=Me||j,Te=Te||se,Ke=Ke||de,(j!==x||Me!==T)&&(e.blendEquationSeparate(je[j],je[Me]),x=j,T=Me),(se!==U||de!==y||Te!==M||Ke!==c)&&(e.blendFuncSeparate(Mt[se],Mt[de],Mt[Te],Mt[Ke]),U=se,y=de,M=Te,c=Ke),(le.equals(E)===!1||et!==N)&&(e.blendColor(le.r,le.g,le.b,et),E.copy(le),N=et),f=I,D=!1}function bt(I,j){I.side===i.DoubleSide?Ie(e.CULL_FACE):ce(e.CULL_FACE);let se=I.side===i.BackSide;j&&(se=!se),tt(se),I.blending===i.NormalBlending&&I.transparent===!1?ft(i.NoBlending):ft(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),o.setMask(I.colorWrite);let de=I.stencilWrite;p.setTest(de),de&&(p.setMask(I.stencilWriteMask),p.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),p.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function tt(I){O!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),O=I)}function Tt(I){I!==i.CullFaceNone?(ce(e.CULL_FACE),I!==X&&(I===i.CullFaceBack?e.cullFace(e.BACK):I===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),X=I}function mt(I){I!==H&&(G&&e.lineWidth(I),H=I)}function Kt(I,j,se){I?(ce(e.POLYGON_OFFSET_FILL),(W!==j||V!==se)&&(W=j,V=se,s.getReversed()&&(j=-j,se=-se),e.polygonOffset(j,se))):Ie(e.POLYGON_OFFSET_FILL)}function nn(I){I?ce(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function on(I){I===void 0&&(I=e.TEXTURE0+Z-1),Y!==I&&(e.activeTexture(I),Y=I)}function C(I,j,se){se===void 0&&(Y===null?se=e.TEXTURE0+Z-1:se=Y);let de=ee[se];de===void 0&&(de={type:void 0,texture:void 0},ee[se]=de),(de.type!==I||de.texture!==j)&&(Y!==se&&(e.activeTexture(se),Y=se),e.bindTexture(I,j||me[I]),de.type=I,de.texture=j)}function ze(){let I=ee[Y];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function oe(){try{e.texSubImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function qe(){try{e.texSubImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function pe(){try{e.compressedTexSubImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function b(){try{e.texStorage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function h(){try{e.texStorage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function B(){try{e.texImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function ie(){try{e.texImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function ne(I){return R[I]!==void 0?R[I]:e.getParameter(I)}function he(I,j){R[I]!==j&&(e.pixelStorei(I,j),R[I]=j)}function _e(I){L.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),L.copy(I))}function J(I){k.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),k.copy(I))}function te(I,j){let se=m.get(j);se===void 0&&(se=new WeakMap,m.set(j,se));let de=se.get(I);de===void 0&&(de=e.getUniformBlockIndex(j,I.name),e.uniformBlockBinding(j,de,de),se.set(I,de))}function ge(I,j,se){let Me=m.get(j).get(I);u[Me]!==se&&(e.bindBufferBase(e.UNIFORM_BUFFER,Me,se),u[Me]=se)}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},R={},Y=null,ee={},g={},u={},w=new WeakMap,S=[],P=null,d=!1,f=null,x=null,U=null,y=null,T=null,M=null,c=null,E=new i.Color(0,0,0),N=0,D=!1,O=null,X=null,H=null,W=null,V=null,L.set(0,0,e.canvas.width,e.canvas.height),k.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),p.reset()}return{buffers:{color:o,depth:s,stencil:p},enable:ce,disable:Ie,bindFramebuffer:$e,getBoundFramebuffer:re,drawBuffers:Ue,useProgram:Je,setBlending:ft,setMaterial:bt,setFlipSided:tt,setCullFace:Tt,setLineWidth:mt,setPolygonOffset:Kt,setScissorTest:nn,activeTexture:on,bindTexture:C,unbindTexture:ze,compressedTexImage2D:Ce,compressedTexImage3D:Se,texImage2D:B,texImage3D:ie,pixelStorei:he,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:b,texStorage3D:h,texSubImage2D:oe,texSubImage3D:qe,compressedTexSubImage2D:pe,compressedTexSubImage3D:Pe,scissor:_e,viewport:J,reset:Ne}}function pp(e,n,t,a,r,o,s){let p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new i.Vector2,v=new WeakMap,R=new Set,g,w=new WeakMap,S=new Set,P=new FinalizationRegistry(b=>S.delete(b)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,h){return d?new OffscreenCanvas(b,h):(0,i.createElementNS)("canvas")}function x(b,h,B){let ie=1,ne=Pe(b);if((ne.width>B||ne.height>B)&&(ie=B/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let he=Math.floor(ie*ne.width),_e=Math.floor(ie*ne.height);g===void 0&&(g=f(he,_e));let J=h?f(he,_e):g;return J.width=he,J.height=_e,J.getContext("2d").drawImage(b,0,0,he,_e),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+he+"x"+_e+")."),J}else return"data"in b&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),b;return b}function U(b){return b.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function y(b){e.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(b,h,B,ie,ne,he=!1){if(b!==null){if(e[b]!==void 0)return e[b];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let _e;ie&&(_e=n.get("EXT_texture_norm16"),_e||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=h;if(h===e.RED&&(B===e.FLOAT&&(J=e.R32F),B===e.HALF_FLOAT&&(J=e.R16F),B===e.UNSIGNED_BYTE&&(J=e.R8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),B===e.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),h===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.R8UI),B===e.UNSIGNED_SHORT&&(J=e.R16UI),B===e.UNSIGNED_INT&&(J=e.R32UI),B===e.BYTE&&(J=e.R8I),B===e.SHORT&&(J=e.R16I),B===e.INT&&(J=e.R32I)),h===e.RG&&(B===e.FLOAT&&(J=e.RG32F),B===e.HALF_FLOAT&&(J=e.RG16F),B===e.UNSIGNED_BYTE&&(J=e.RG8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),B===e.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RG8UI),B===e.UNSIGNED_SHORT&&(J=e.RG16UI),B===e.UNSIGNED_INT&&(J=e.RG32UI),B===e.BYTE&&(J=e.RG8I),B===e.SHORT&&(J=e.RG16I),B===e.INT&&(J=e.RG32I)),h===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGB8UI),B===e.UNSIGNED_SHORT&&(J=e.RGB16UI),B===e.UNSIGNED_INT&&(J=e.RGB32UI),B===e.BYTE&&(J=e.RGB8I),B===e.SHORT&&(J=e.RGB16I),B===e.INT&&(J=e.RGB32I)),h===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),B===e.UNSIGNED_INT&&(J=e.RGBA32UI),B===e.BYTE&&(J=e.RGBA8I),B===e.SHORT&&(J=e.RGBA16I),B===e.INT&&(J=e.RGBA32I)),h===e.RGB&&(B===e.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),B===e.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),h===e.RGBA){let te=he?i.LinearTransfer:i.ColorManagement.getTransfer(ne);B===e.FLOAT&&(J=e.RGBA32F),B===e.HALF_FLOAT&&(J=e.RGBA16F),B===e.UNSIGNED_BYTE&&(J=te===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),B===e.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function c(b,h){let B;return b?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?B=e.DEPTH24_STENCIL8:h===i.FloatType?B=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(B=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?B=e.DEPTH_COMPONENT24:h===i.FloatType?B=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(B=e.DEPTH_COMPONENT16),B}function E(b,h){return U(b)===!0||b.isFramebufferTexture&&b.minFilter!==i.NearestFilter&&b.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?h.mipmaps.length:1}function N(b){let h=new WeakRef(b);a.get(b).__ref=h,S.add(h),P.register(b,h,h)}function D(b){let h=a.get(b).__ref;h!==void 0&&(S.delete(h),P.unregister(h))}function O(b){H(b.target)}function X(b){W(b.target)}function H(b){b.removeEventListener("dispose",O),D(b),Z(b),b.isVideoTexture&&v.delete(b),b.isHTMLTexture&&R.delete(b)}function W(b){b.removeEventListener("dispose",X),D(b),Q(b)}function V(){for(let b of S){let h=b.deref();h!==void 0&&(h.isRenderTarget===!0?W(h):H(h))}S.clear(),R.clear()}function Z(b){let h=a.get(b);if(h.__webglInit===void 0)return;let B=b.source,ie=w.get(B);if(ie){let ne=ie[h.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(b),Object.keys(ie).length===0&&w.delete(B)}a.remove(b)}function G(b){let h=a.get(b);e.deleteTexture(h.__webglTexture);let B=b.source,ie=w.get(B);delete ie[h.__cacheKey],s.memory.textures--}function Q(b){let h=a.get(b);h.__depthDisposeCallback&&h.__depthDisposeCallback();let B=b.depthTexture;if(B&&B.renderTarget===b&&H(B),b.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(h.__webglFramebuffer[ne]))for(let he=0;he<h.__webglFramebuffer[ne].length;he++)e.deleteFramebuffer(h.__webglFramebuffer[ne][he]);else e.deleteFramebuffer(h.__webglFramebuffer[ne]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[ne])}else{if(Array.isArray(h.__webglFramebuffer))for(let ne=0;ne<h.__webglFramebuffer.length;ne++)e.deleteFramebuffer(h.__webglFramebuffer[ne]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let ne=0;ne<h.__webglColorRenderbuffer.length;ne++)h.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[ne]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ie=b.textures;for(let ne=0,he=ie.length;ne<he;ne++){let _e=a.get(ie[ne]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),a.remove(ie[ne])}a.remove(b)}let K=0;function Y(){K=0}function ee(){return K}function ue(b){K=b}function Xe(){let b=K;return b>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,b}function L(b){let h=[];return h.push(b.wrapS),h.push(b.wrapT),h.push(b.wrapR||0),h.push(b.magFilter),h.push(b.minFilter),h.push(b.anisotropy),h.push(b.internalFormat),h.push(b.format),h.push(b.type),h.push(b.generateMipmaps),h.push(b.mipmapsAutoUpdate),h.push(b.premultiplyAlpha),h.push(b.flipY),h.push(b.unpackAlignment),h.push(b.colorSpace),h.join()}function k(b,h){let B=a.get(b);if(b.isVideoTexture&&qe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let ie=b.image;if(ie===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(B,b,h);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+h)}function ae(b,h){let B=a.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){ft(B,b,h);return}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+h)}function me(b,h){let B=a.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){ft(B,b,h);return}t.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+h)}function ce(b,h){let B=a.get(b);if(b.version>0&&B.__version!==b.version){bt(B,b,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+h)}let Ie={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},$e={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},re={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function Ue(b,h){let B=h.magFilter,ie=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((B!==i.NearestFilter||ie!==i.NearestFilter&&ie!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=i.NearestFilter,ie=ie!==i.NearestFilter&&ie!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(b,e.TEXTURE_WRAP_S,Ie[h.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,Ie[h.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,Ie[h.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,$e[B]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,$e[ie]),h.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,re[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let ne=n.get("EXT_texture_filter_anisotropic");e.texParameterf(b,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function Je(b,h){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,h.addEventListener("dispose",O),N(h));let ie=h.source,ne=w.get(ie);ne===void 0&&(ne={},w.set(ie,ne));let he=L(h);if(he!==b.__cacheKey){ne[he]===void 0&&(ne[he]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ne[he].usedTimes++;let _e=ne[b.__cacheKey];_e!==void 0&&(ne[b.__cacheKey].usedTimes--,_e.usedTimes===0&&G(h)),b.__cacheKey=he,b.__webglTexture=ne[he].texture}return B}function je(b,h,B){return Math.floor(Math.floor(b/B)/h)}function Mt(b,h,B,ie){let he=b.updateRanges;if(he.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,B,ie,h.data);else{he.sort((Ne,I)=>Ne.start-I.start);let _e=0;for(let Ne=1;Ne<he.length;Ne++){let I=he[_e],j=he[Ne],se=I.start+I.count,de=je(j.start,h.width,4),Me=je(I.start,h.width,4);j.start<=se+1&&de===Me&&je(j.start+j.count-1,h.width,4)===de?I.count=Math.max(I.count,j.start+j.count-I.start):(++_e,he[_e]=j)}he.length=_e+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),te=t.getParameter(e.UNPACK_SKIP_PIXELS),ge=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Ne=0,I=he.length;Ne<I;Ne++){let j=he[Ne],se=Math.floor(j.start/4),de=Math.ceil(j.count/4),Me=se%h.width,Te=Math.floor(se/h.width),Ke=de,le=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(e.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(e.TEXTURE_2D,0,Me,Te,Ke,le,B,ie,h.data)}b.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,te),t.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function ft(b,h,B){let ie=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ie=e.TEXTURE_3D);let ne=Je(b,h),he=h.source;t.bindTexture(ie,b.__webglTexture,e.TEXTURE0+B);let _e=a.get(he);if(he.version!==_e.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let le=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),et=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),ke=h.colorSpace===i.NoColorSpace||le===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let te=x(h.image,!1,r.maxTextureSize);te=pe(h,te);let ge=o.convert(h.format,h.colorSpace),Ne=o.convert(h.type),I=M(h.internalFormat,ge,Ne,h.normalized,h.colorSpace,h.isVideoTexture);Ue(ie,h);let j,se=h.mipmaps,de=h.isVideoTexture!==!0,Me=_e.__version===void 0||ne===!0,Te=he.dataReady,Ke=E(h,te);if(h.isDepthTexture)I=c(h.format===i.DepthStencilFormat,h.type),Me&&(de?t.texStorage2D(e.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,I,te.width,te.height,0,ge,Ne,null));else if(h.isDataTexture)if(se.length>0){de&&Me&&t.texStorage2D(e.TEXTURE_2D,Ke,I,se[0].width,se[0].height);for(let le=0,et=se.length;le<et;le++)j=se[le],de?Te&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,Ne,j.data):t.texImage2D(e.TEXTURE_2D,le,I,j.width,j.height,0,ge,Ne,j.data);h.generateMipmaps=!1}else de?(Me&&t.texStorage2D(e.TEXTURE_2D,Ke,I,te.width,te.height),Te&&Mt(h,te,ge,Ne)):t.texImage2D(e.TEXTURE_2D,0,I,te.width,te.height,0,ge,Ne,te.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){de&&Me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ke,I,se[0].width,se[0].height,te.depth);for(let le=0,et=se.length;le<et;le++)if(j=se[le],h.format!==i.RGBAFormat)if(ge!==null)if(de){if(Te)if(h.layerUpdates.size>0){let ke=(0,i.getByteLength)(j.width,j.height,h.format,h.type);for(let Re of h.layerUpdates){let nt=j.data.subarray(Re*ke/j.data.BYTES_PER_ELEMENT,(Re+1)*ke/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,Re,j.width,j.height,1,ge,nt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ge,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,I,j.width,j.height,te.depth,0,j.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Te&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ge,Ne,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,le,I,j.width,j.height,te.depth,0,ge,Ne,j.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{de&&Me&&t.texStorage2D(e.TEXTURE_2D,Ke,I,se[0].width,se[0].height);for(let le=0,et=se.length;le<et;le++)j=se[le],h.format!==i.RGBAFormat?ge!==null?de?Te&&t.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(e.TEXTURE_2D,le,I,j.width,j.height,0,j.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Te&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,Ne,j.data):t.texImage2D(e.TEXTURE_2D,le,I,j.width,j.height,0,ge,Ne,j.data)}else if(h.isDataArrayTexture)if(de){if(Me&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ke,I,te.width,te.height,te.depth),Te)if(h.layerUpdates.size>0){let le=(0,i.getByteLength)(te.width,te.height,h.format,h.type);for(let et of h.layerUpdates){let ke=te.data.subarray(et*le/te.data.BYTES_PER_ELEMENT,(et+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,te.width,te.height,1,ge,Ne,ke)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ne,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,ge,Ne,te.data);else if(h.isData3DTexture)de?(Me&&t.texStorage3D(e.TEXTURE_3D,Ke,I,te.width,te.height,te.depth),Te&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ne,te.data)):t.texImage3D(e.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,ge,Ne,te.data);else if(h.isFramebufferTexture){if(Me)if(de)t.texStorage2D(e.TEXTURE_2D,Ke,I,te.width,te.height);else{let le=te.width,et=te.height;for(let ke=0;ke<Ke;ke++)t.texImage2D(e.TEXTURE_2D,ke,I,le,et,0,ge,Ne,null),le>>=1,et>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let le=e.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),R.add(h),le.onpaint=nt=>{let Ot=nt.changedElements;for(let _n of R)Ot.includes(_n.image)&&(_n.needsUpdate=!0)},le.requestPaint();return}let et;try{et=le.getElementImageDefaultSize(te)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;le.requestPaint();return}let ke=Math.ceil(et.width),Re=Math.ceil(et.height);if(ke===0||Re===0)return;(Me||b.__width!==ke||b.__height!==Re)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ke,Re,0,e.RGBA,e.UNSIGNED_BYTE,null),b.__width=ke,b.__height=Re),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:ke,height:Re}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(de&&Me){let le=Pe(se[0]);t.texStorage2D(e.TEXTURE_2D,Ke,I,le.width,le.height)}for(let le=0,et=se.length;le<et;le++)j=se[le],de?Te&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,ge,Ne,j):t.texImage2D(e.TEXTURE_2D,le,I,ge,Ne,j);h.generateMipmaps=!1}else if(de){if(Me){let le=Pe(te);t.texStorage2D(e.TEXTURE_2D,Ke,I,le.width,le.height)}Te&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Ne,te)}else t.texImage2D(e.TEXTURE_2D,0,I,ge,Ne,te);U(h)&&h.mipmapsAutoUpdate===!0&&y(ie),_e.__version=he.version,h.onUpdate&&h.onUpdate(h)}b.__version=h.version}function bt(b,h,B){if(h.image.length!==6)return;let ie=Je(b,h),ne=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+B);let he=a.get(ne);if(ne.version!==he.__version||ie===!0){t.activeTexture(e.TEXTURE0+B);let _e=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),J=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),te=h.colorSpace===i.NoColorSpace||_e===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=h.isCompressedTexture||h.image[0].isCompressedTexture,Ne=h.image[0]&&h.image[0].isDataTexture,I=[];for(let Re=0;Re<6;Re++)!ge&&!Ne?I[Re]=x(h.image[Re],!0,r.maxCubemapSize):I[Re]=Ne?h.image[Re].image:h.image[Re],I[Re]=pe(h,I[Re]);let j=I[0],se=o.convert(h.format,h.colorSpace),de=o.convert(h.type),Me=M(h.internalFormat,se,de,h.normalized,h.colorSpace),Te=h.isVideoTexture!==!0,Ke=he.__version===void 0||ie===!0,le=ne.dataReady,et=E(h,j);Ue(e.TEXTURE_CUBE_MAP,h);let ke;if(h.isDepthTexture){if(Me=c(h.format===i.DepthStencilFormat,h.type),Ke)if(Te)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Re=0;Re<6;Re++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Me,j.width,j.height,0,se,de,null)}else if(ge){Te&&Ke&&t.texStorage2D(e.TEXTURE_CUBE_MAP,et,Me,j.width,j.height);for(let Re=0;Re<6;Re++){ke=I[Re].mipmaps;for(let nt=0;nt<ke.length;nt++){let Ot=ke[nt];h.format!==i.RGBAFormat?se!==null?Te?le&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Ot.width,Ot.height,se,Ot.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Me,Ot.width,Ot.height,0,Ot.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Ot.width,Ot.height,se,de,Ot.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Me,Ot.width,Ot.height,0,se,de,Ot.data)}}}else{if(ke=h.mipmaps,Te&&Ke){ke.length>0&&et++;let Re=Pe(I[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,et,Me,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ne){Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,I[Re].width,I[Re].height,se,de,I[Re].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Me,I[Re].width,I[Re].height,0,se,de,I[Re].data);for(let nt=0;nt<ke.length;nt++){let _n=ke[nt].image[Re].image;Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,_n.width,_n.height,se,de,_n.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Me,_n.width,_n.height,0,se,de,_n.data)}}else{Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se,de,I[Re]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Me,se,de,I[Re]);for(let nt=0;nt<ke.length;nt++){let Ot=ke[nt];Te?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,se,de,Ot.image[Re]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Me,se,de,Ot.image[Re])}}}U(h)&&h.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),he.__version=ne.version,h.onUpdate&&h.onUpdate(h)}b.__version=h.version}function tt(b,h,B,ie,ne,he){let _e=o.convert(B.format,B.colorSpace),J=o.convert(B.type),te=M(B.internalFormat,_e,J,B.normalized,B.colorSpace),ge=a.get(h),Ne=a.get(B);if(Ne.__renderTarget=h,!ge.__hasExternalTextures){let I=Math.max(1,h.width>>he),j=Math.max(1,h.height>>he);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,he,te,I,j,h.depth,0,_e,J,null):t.texImage2D(ne,he,te,I,j,0,_e,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,b),oe(h)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,ne,Ne.__webglTexture,0,Se(h)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,ne,Ne.__webglTexture,he),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(b,h,B){if(e.bindRenderbuffer(e.RENDERBUFFER,b),h.depthBuffer){let ie=h.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,he=c(h.stencilBuffer,ne),_e=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;oe(h)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(h),he,h.width,h.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(h),he,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,he,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,b)}else{let ie=h.textures;for(let ne=0;ne<ie.length;ne++){let he=ie[ne],_e=o.convert(he.format,he.colorSpace),J=o.convert(he.type),te=M(he.internalFormat,_e,J,he.normalized,he.colorSpace);oe(h)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(h),te,h.width,h.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(h),te,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,te,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function mt(b,h,B){let ie=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,b),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=a.get(h.depthTexture);ne.__renderTarget=h;let he=ie?h.depthTexture.image[0]:h.depthTexture.image;(!ne.__webglTexture||he.width!==h.width||he.height!==h.height)&&(he.width=h.width,he.height=h.height,h.depthTexture.needsUpdate=!0),ie?ce(h.depthTexture,0):k(h.depthTexture,0);let _e=ne.__webglTexture,J=Se(h),te=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,ge=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)oe(h)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,te,_e,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ge,te,_e,0);else if(h.depthTexture.format===i.DepthStencilFormat)oe(h)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,te,_e,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ge,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(b){let h=a.get(b),B=b.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==b.depthTexture){let ie=b.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ie){let ne=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),h.__depthDisposeCallback=ne}h.__boundDepthTexture=ie}if(b.depthTexture&&!h.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)mt(h.__webglFramebuffer[ie],b,ie);else b.texture.mipmaps.length>0?mt(h.__webglFramebuffer[0],b,0):mt(h.__webglFramebuffer,b,0);else if(B){h.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[ie]),h.__webglDepthbuffer[ie]===void 0)h.__webglDepthbuffer[ie]=e.createRenderbuffer(),Tt(h.__webglDepthbuffer[ie],b,!1);else{let ne=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=h.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),Tt(h.__webglDepthbuffer,b,!1);else{let ne=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function nn(b,h,B){let ie=a.get(b);h!==void 0&&tt(ie.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Kt(b)}function on(b){let h=b.texture,B=a.get(b),ie=a.get(h);b.addEventListener("dispose",X),N(b);let ne=b.textures,he=b.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=h.version,s.memory.textures++),he){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(h.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let te=0;te<h.mipmaps.length;te++)B.__webglFramebuffer[J][te]=e.createFramebuffer()}else B.__webglFramebuffer[J]=e.createFramebuffer()}else{if(h.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<h.mipmaps.length;J++)B.__webglFramebuffer[J]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(_e)for(let J=0,te=ne.length;J<te;J++){let ge=a.get(ne[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(b.samples>0&&oe(b)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<ne.length;J++){let te=ne[J];B.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let ge=o.convert(te.format,te.colorSpace),Ne=o.convert(te.type),I=M(te.internalFormat,ge,Ne,te.normalized,te.colorSpace,b.isXRRenderTarget===!0),j=Se(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,I,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,B.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Tt(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){t.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),Ue(e.TEXTURE_CUBE_MAP,h);for(let J=0;J<6;J++)if(h.mipmaps.length>0)for(let te=0;te<h.mipmaps.length;te++)tt(B.__webglFramebuffer[J][te],b,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else tt(B.__webglFramebuffer[J],b,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);U(h)?y(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,te=ne.length;J<te;J++){let ge=ne[J],Ne=a.get(ge),I=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(I=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(I,Ne.__webglTexture),Ue(I,ge),tt(B.__webglFramebuffer,b,ge,e.COLOR_ATTACHMENT0+J,I,0),U(ge)&&y(I)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),Ue(J,h),h.mipmaps.length>0)for(let te=0;te<h.mipmaps.length;te++)tt(B.__webglFramebuffer[te],b,h,e.COLOR_ATTACHMENT0,J,te);else tt(B.__webglFramebuffer,b,h,e.COLOR_ATTACHMENT0,J,0);U(h)?y(J):h.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Kt(b)}function C(b){let h=b.textures;for(let B=0,ie=h.length;B<ie;B++){let ne=h[B];if(U(ne)&&ne.mipmapsAutoUpdate===!0){let he=T(b),_e=a.get(ne).__webglTexture;t.bindTexture(he,_e),y(he),t.unbindTexture()}}}let ze=[];function Ce(b){if(b.samples>0){if(oe(b)===!1){let h=b.textures,B=b.width,ie=b.height,ne=e.COLOR_BUFFER_BIT,he=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=a.get(b),J=h.length>1;if(J)for(let ge=0;ge<h.length;ge++)t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<h.length;ge++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ne=a.get(h[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ne,0)}e.blitFramebuffer(0,0,B,ie,0,0,B,ie,ne,e.NEAREST),u===!0&&(ze.length=0,ze.push(e.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ze.push(he),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<h.length;ge++){t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ne=a.get(h[ge]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Ne,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&u){let h=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function Se(b){return Math.min(r.maxSamples,b.samples)}function oe(b){let h=a.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function qe(b){let h=s.render.frame;v.get(b)!==h&&(v.set(b,h),b.update())}function pe(b,h){let B=b.colorSpace,ie=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==i.LinearSRGBColorSpace&&B!==i.NoColorSpace&&(i.ColorManagement.getTransfer(B)===i.SRGBTransfer?(ie!==i.RGBAFormat||ne!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",B)),h}function Pe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(m.width=b.naturalWidth||b.width,m.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(m.width=b.displayWidth,m.height=b.displayHeight):(m.width=b.width,m.height=b.height),m}this.allocateTextureUnit=Xe,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=ue,this.setTexture2D=k,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=ce,this.rebindTextures=nn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=oe,this.dispose=V}function hp(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var mp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gp=`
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

}`,sr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:mp,fragmentShader:gp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lr=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,p="local-floor",u=1,m=null,v=null,R=null,g=null,w=null,S=null,P=typeof XRWebGLBinding<"u",d=new sr,f={},x=t.getContextAttributes(),U=null,y=null,T=[],M=[],c=new i.Vector2,E=null,N=null,D=new i.PerspectiveCamera;D.viewport=new i.Vector4;let O=new i.PerspectiveCamera;O.viewport=new i.Vector4;let X=[D,O],H=new i.ArrayCamera,W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let k=T[L];return k===void 0&&(k=new i.WebXRController,T[L]=k),k.getTargetRaySpace()},this.getControllerGrip=function(L){let k=T[L];return k===void 0&&(k=new i.WebXRController,T[L]=k),k.getGripSpace()},this.getHand=function(L){let k=T[L];return k===void 0&&(k=new i.WebXRController,T[L]=k),k.getHandSpace()};function Z(L){let k=M.indexOf(L.inputSource);if(k===-1)return;let ae=T[k];ae!==void 0&&(ae.update(L.inputSource,L.frame,m||s),ae.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Q);for(let L=0;L<T.length;L++){let k=M[L];k!==null&&(M[L]=null,T[L].disconnect(k))}W=null,V=null,d.reset();for(let L in f)delete f[L];if(n.setRenderTarget(U),w=null,g=null,R=null,r=null,y=null,Xe.stop(),a.isPresenting=!1,n.setPixelRatio(E),n.setSize(c.width,c.height,!1),N!==null){let L=N.camera;L.fov=N.fov,L.zoom=N.zoom,L.updateProjectionMatrix(),N=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){o=L,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){p=L,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||s},this.setReferenceSpace=function(L){m=L},this.getBaseLayer=function(){return g!==null?g:w},this.getBinding=function(){return R===null&&P&&(R=new XRWebGLBinding(r,t)),R},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(U=n.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=n.getPixelRatio(),n.getSize(c),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=x.stencil?i.DepthStencilFormat:i.DepthFormat,me=x.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Ie={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:o};R=this.getBinding(),g=R.createProjectionLayer(Ie),r.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),y=new i.WebGLRenderTarget(g.textureWidth,g.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(g.textureWidth,g.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};w=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:w}),n.setPixelRatio(1),n.setSize(w.framebufferWidth,w.framebufferHeight,!1),y=new i.WebGLRenderTarget(w.framebufferWidth,w.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),m=null,s=await r.requestReferenceSpace(p),Xe.setContext(r),Xe.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Q(L){for(let k=0;k<L.removed.length;k++){let ae=L.removed[k],me=M.indexOf(ae);me>=0&&(M[me]=null,T[me].disconnect(ae))}for(let k=0;k<L.added.length;k++){let ae=L.added[k],me=M.indexOf(ae);if(me===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=M.length){M.push(ae),me=Ie;break}else if(M[Ie]===null){M[Ie]=ae,me=Ie;break}if(me===-1)break}let ce=T[me];ce&&ce.connect(ae)}}function K(L,k){k===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(k.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let k=L.near,ae=L.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(ae=d.depthFar)),H.near=O.near=D.near=k,H.far=O.far=D.far=ae,(W!==H.near||V!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,V=H.far),H.layers.mask=L.layers.mask|6,D.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let me=L.parent,ce=H.cameras;K(H,me);for(let Ie=0;Ie<ce.length;Ie++)K(ce[Ie],me);H.projectionMatrix.copy(D.projectionMatrix),H.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&L.isPerspectiveCamera&&(N={camera:L,fov:L.fov,zoom:L.zoom}),Y(L,H,me)};function Y(L,k,ae){ae===null?L.matrix.copy(k.matrixWorld):(L.matrix.copy(ae.matrixWorld),L.matrix.invert(),L.matrix.multiply(k.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=i.RAD2DEG*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(g===null&&w===null))return u},this.setFoveation=function(L){u=L,g!==null&&(g.fixedFoveation=L),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=L)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(L){return f[L]};let ee=null;function ue(L,k){if(v=k.getViewerPose(m||s),S=k,v!==null){let ae=v.views;w!==null&&(n.setRenderTargetFramebuffer(y,w.framebuffer),n.setRenderTarget(y));let me=!1;ae.length!==H.cameras.length&&(H.cameras.length=0,me=!0);for(let re=0;re<ae.length;re++){let Ue=ae[re],Je=null;if(w!==null)Je=w.getViewport(Ue);else{let Mt=R.getViewSubImage(g,Ue);Je=Mt.viewport,re===0&&(n.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),n.setRenderTarget(y))}let je=X[re];je===void 0&&(je=new i.PerspectiveCamera,je.layers.enable(re),je.viewport=new i.Vector4,X[re]=je),je.matrix.fromArray(Ue.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ue.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(Je.x,Je.y,Je.width,Je.height),re===0&&(H.matrix.copy(je.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),me===!0&&H.cameras.push(je)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&P){R=a.getBinding();let re=R.getDepthInformation(ae[0]);re&&re.isValid&&re.texture&&d.init(re,r.renderState)}if(ce&&ce.includes("camera-access")&&P){n.state.unbindTexture(),R=a.getBinding();for(let re=0;re<ae.length;re++){let Ue=ae[re].camera;if(Ue){let Je=f[Ue];Je||(Je=new i.ExternalTexture,f[Ue]=Je);let je=R.getCameraImage(Ue);Je.sourceTexture=je}}}}for(let ae=0;ae<T.length;ae++){let me=M[ae],ce=T[ae];me!==null&&ce!==void 0&&ce.update(me,k,m||s)}ee&&ee(L,k),k.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:k}),S=null}let Xe=new Oo;Xe.setAnimationLoop(ue),this.setAnimationLoop=function(L){ee=L},this.dispose=function(){}}},_p=new i.Matrix4,Yo=new i.Matrix3;Yo.set(-1,0,0,0,1,0,0,0,1);function vp(e,n){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function a(d,f){f.color.getRGB(d.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function r(d,f,x,U,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?o(d,f):f.isMeshLambertMaterial?(o(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(o(d,f),R(d,f)):f.isMeshPhongMaterial?(o(d,f),v(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(o(d,f),g(d,f),f.isMeshPhysicalMaterial&&w(d,f,y)):f.isMeshMatcapMaterial?(o(d,f),S(d,f)):f.isMeshDepthMaterial?o(d,f):f.isMeshDistanceMaterial?(o(d,f),P(d,f)):f.isMeshNormalMaterial?o(d,f):f.isLineBasicMaterial?(s(d,f),f.isLineDashedMaterial&&p(d,f)):f.isPointsMaterial?u(d,f,x,U):f.isSpriteMaterial?m(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===i.BackSide&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===i.BackSide&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let x=n.get(f),U=x.envMap,y=x.envMapRotation;U&&(d.envMap.value=U,d.envMapRotation.value.setFromMatrix4(_p.makeRotationFromEuler(y)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Yo),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function s(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function p(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function u(d,f,x,U){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*x,d.scale.value=U*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function m(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function v(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function R(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function g(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function w(d,f,x){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===i.BackSide&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function S(d,f){f.matcap&&(d.matcap.value=f.matcap)}function P(d,f){let x=n.get(f).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function Ep(e,n,t,a){let r={},o={};function s(x,U){let y=U.program;a.uniformBlockBinding(x,y,r[x.id])}function p(x,U){let y=r[x.id];y===void 0&&(S(x),y=u(x),r[x.id]=y,x.addEventListener("dispose",d));let T=U.program;a.updateUBOMapping(x,T);let M=n.render.frame;o[x.id]!==M&&(m(x),o[x.id]=M)}function u(x){let U=e.createBuffer(),y=x.__size,T=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,U),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),U}function m(x){let U=r[x.id],y=x.uniforms,T=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,U);for(let M=0,c=y.length;M<c;M++){let E=y[M];if(Array.isArray(E))for(let N=0,D=E.length;N<D;N++)v(E[N],M,N,T);else v(E,M,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(x,U,y,T){if(g(x,U,y,T)===!0){let M=x.__offset,c=x.value;if(Array.isArray(c)){let E=0;for(let N=0;N<c.length;N++){let D=c[N],O=P(D,!0);R(D,x.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else R(c,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,x.__data)}}function R(x,U,y){typeof x=="number"||typeof x=="boolean"?U[y]=x:x.isMatrix3?(U[y]=x.elements[0],U[y+1]=x.elements[1],U[y+2]=x.elements[2],U[y+3]=0,U[y+4]=x.elements[3],U[y+5]=x.elements[4],U[y+6]=x.elements[5],U[y+7]=0,U[y+8]=x.elements[6],U[y+9]=x.elements[7],U[y+10]=x.elements[8],U[y+11]=0):ArrayBuffer.isView(x)?U.set(x.subarray(0,U.length-y),y):x.toArray(U,y)}function g(x,U,y,T){let M=x.value,c=U+"_"+y;if(Array.isArray(M)){T[c]===void 0&&(T[c]=[]);let E=T[c],N=!1;for(let D=0;D<M.length;D++)w(M[D],E,D)===!0&&(N=!0);return N}return w(M,T,c)}function w(x,U,y){if(U[y]===void 0)return typeof x=="number"||typeof x=="boolean"?U[y]=x:ArrayBuffer.isView(x)?U[y]=x.slice():U[y]=x.clone(),!0;{let T=U[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return U[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function S(x){let U=x.uniforms,y=0,T=16;for(let c=0,E=U.length;c<E;c++){let N=Array.isArray(U[c])?U[c]:[U[c]];for(let D=0,O=N.length;D<O;D++){let X=N[D],H=Array.isArray(X.value)?X.value:[X.value],W=Array.isArray(U[c])||Array.isArray(X.value),V=y;for(let G=0,Q=H.length;G<Q;G++){let K=H[G],Y=P(K,W),ee=y%T,ue=ee%Y.boundary,Xe=ee+ue;y+=ue,Xe!==0&&T-Xe<Y.storage&&(y+=T-Xe),G===0&&(V=y),y+=Y.storage}let Z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Z((y-V)/Float32Array.BYTES_PER_ELEMENT),X.__offset=V}}let M=y%T;return M>0&&(y+=T-M),x.__size=y,x.__cache={},this}function P(x,U){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",x),U===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(x){let U=x.target;U.removeEventListener("dispose",d),e.deleteBuffer(r[U.id]),delete r[U.id],delete o[U.id]}function f(){for(let x in r)e.deleteBuffer(r[x]);r={},o={}}return{bind:s,update:p,dispose:f}}var xp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function Mp(){return An===null&&(An=new i.DataTexture(xp,16,16,i.RGFormat,i.HalfFloatType),An.name="DFG_LUT",An.minFilter=i.LinearFilter,An.magFilter=i.LinearFilter,An.wrapS=i.ClampToEdgeWrapping,An.wrapT=i.ClampToEdgeWrapping,An.generateMipmaps=!1,An.needsUpdate=!0),An}var na=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:p=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:R=!1,reversedDepthBuffer:g=!1,outputBufferType:w=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=a.getContextAttributes().alpha}else S=s;let P=w,d=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),f=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),x=new Uint32Array(4),U=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,c=[],E=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,X=null,H=null,W=null,V=null;this._outputColorSpace=i.SRGBColorSpace;let Z=0,G=0,Q=null,K=-1,Y=null,ee=new i.Vector4,ue=new i.Vector4,Xe=null,L=new i.Color(0),k=0,ae=t.width,me=t.height,ce=1,Ie=null,$e=null,re=new i.Vector4(0,0,ae,me),Ue=new i.Vector4(0,0,ae,me),Je=!1,je=new i.Frustum,Mt=new i.FrustumArray,ft=!1,bt=!1,tt=new i.Matrix4,Tt=new i.Vector3,mt=new i.Vector4,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function on(){return Q===null?ce:1}let C=a;function ze(_,F){return t.getContext(_,F)}let Ce,Se,oe,qe,pe,Pe,b,h,B,ie,ne,he,_e,J,te,ge,Ne,I,j,se,de,Me,Te;try{let _={alpha:!0,depth:r,stencil:o,antialias:p,premultipliedAlpha:u,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:R};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Re,!1),C===null){let F="webgl2";if(C=ze(F,_),C===null)throw ze(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(_){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),(0,i.error)("WebGLRenderer: "+_.message),_}function Ke(){Ce=new Dd(C),Ce.init(),de=new hp(C,Ce),Se=new Md(C,Ce,n,de),oe=new up(C,Ce),Se.reversedDepthBuffer&&g&&oe.buffers.depth.setReversed(!0),H=C.createFramebuffer(),W=C.createFramebuffer(),V=C.createFramebuffer(),qe=new Nd(C),pe=new ju,Pe=new pp(C,Ce,oe,pe,Se,de,qe),b=new Pd(D),h=new Il(C),Me=new Ed(C,h),B=new Id(C,h,qe,Me),ie=new Od(C,B,h,Me,qe),I=new Fd(C,Se,Pe),te=new Sd(pe),ne=new Qu(D,b,Ce,Se,Me,te),he=new vp(D,pe),_e=new ep,J=new op(Ce),Ne=new vd(D,b,oe,ie,S,u),ge=new dp(D,ie,Se),Te=new Ep(C,qe,Se,oe),j=new xd(C,Ce,qe),se=new Ud(C,Ce,qe),qe.programs=ne.programs,D.capabilities=Se,D.extensions=Ce,D.properties=pe,D.renderLists=_e,D.shadowMap=ge,D.state=oe,D.info=qe}P!==i.UnsignedByteType&&(N=new Bd(P,t.width,t.height,p,r,o));let le=new lr(D,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let _=Ce.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ce.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(_){_===void 0||_===ce||(ce=_,this.setSize(ae,me,!1))},this.getSize=function(_){return _.set(ae,me)},this.setSize=function(_,F,$=!0){if(le.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=_,me=F,t.width=Math.floor(_*ce),t.height=Math.floor(F*ce),$===!0&&(t.style.width=_+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(ae*ce,me*ce).floor()},this.setDrawingBufferSize=function(_,F,$){ae=_,me=F,ce=$,t.width=Math.floor(_*$),t.height=Math.floor(F*$),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,F)},this.setEffects=function(_){if(P===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let F=0;F<_.length;F++)if(_[F].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ee)},this.getViewport=function(_){return _.copy(re)},this.setViewport=function(_,F,$,z){_.isVector4?re.set(_.x,_.y,_.z,_.w):re.set(_,F,$,z),oe.viewport(ee.copy(re).multiplyScalar(on()).round())},this.getScissor=function(_){return _.copy(Ue)},this.setScissor=function(_,F,$,z){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,F,$,z),oe.scissor(ue.copy(Ue).multiplyScalar(on()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(_){oe.setScissorTest(Je=_)},this.setOpaqueSort=function(_){Ie=_},this.setTransparentSort=function(_){$e=_},this.getClearColor=function(_){return _.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(_=!0,F=!0,$=!0){let z=0;if(_){let q=!1;if(Q!==null){let ve=Q.texture.format;q=d.has(ve)}if(q){let ve=Q.texture.type,Oe=f.has(ve),Ee=Ne.getClearColor(),we=Ne.getClearAlpha(),We=Ee.r,Qe=Ee.g,lt=Ee.b;Oe?(x[0]=We,x[1]=Qe,x[2]=lt,x[3]=we,C.clearBufferuiv(C.COLOR,0,x)):(U[0]=We,U[1]=Qe,U[2]=lt,U[3]=we,C.clearBufferiv(C.COLOR,0,U))}else z|=C.COLOR_BUFFER_BIT}F&&(z|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),X=_},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),N!==null&&N.dispose(),Ne.dispose(),_e.dispose(),J.dispose(),Pe.dispose(),pe.dispose(),b.dispose(),ie.dispose(),B.dispose(),Me.dispose(),Te.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",io),le.removeEventListener("sessionend",ao),Qn.stop()};function et(_){_.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),O=!0}function ke(){(0,i.log)("WebGLRenderer: Context Restored."),O=!1;let _=qe.autoReset,F=ge.enabled,$=ge.autoUpdate,z=ge.needsUpdate,q=ge.type;Ke(),qe.autoReset=_,ge.enabled=F,ge.autoUpdate=$,ge.needsUpdate=z,ge.type=q}function Re(_){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function nt(_){let F=_.target;F.removeEventListener("dispose",nt),Ot(F)}function Ot(_){_n(_),pe.remove(_)}function _n(_){let F=pe.get(_).programs;F!==void 0&&(F.forEach(function($){ne.releaseProgram($)}),(_.isShaderMaterial||_.isNodeMaterial)&&ne.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,$,z,q,ve){F===null&&(F=Kt);let Oe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ee=Rl(_,F,$,z,q);oe.setMaterial(z,Oe);let we=$.index,We=1;if(z.wireframe===!0){if(we=B.getWireframeAttribute($),we===void 0)return;We=2}let Qe=$.drawRange,lt=$.attributes.position,Ve=Qe.start*We,rt=(Qe.start+Qe.count)*We;ve!==null&&(Ve=Math.max(Ve,ve.start*We),rt=Math.min(rt,(ve.start+ve.count)*We)),we!==null?(Ve=Math.max(Ve,0),rt=Math.min(rt,we.count)):lt!=null&&(Ve=Math.max(Ve,0),rt=Math.min(rt,lt.count));let It=rt-Ve;if(It<0||It===1/0)return;Me.setup(q,z,Ee,$,we);let At,Rt=j;if(we!==null&&(At=h.get(we),Rt=se,Rt.setIndex(At)),q.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*on()),Rt.setMode(C.LINES)):Rt.setMode(C.TRIANGLES);else if(q.isLine){let Zt=z.linewidth;Zt===void 0&&(Zt=1),oe.setLineWidth(Zt*on()),q.isLineSegments?Rt.setMode(C.LINES):q.isLineLoop?Rt.setMode(C.LINE_LOOP):Rt.setMode(C.LINE_STRIP)}else q.isPoints?Rt.setMode(C.POINTS):q.isSprite&&Rt.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zt=q._multiDrawStarts,He=q._multiDrawCounts,an=q._multiDrawCount,_t=we?h.get(we).bytesPerElement:1,jn=pe.get(z).currentProgram.getUniforms();for(let Qt=0;Qt<an;Qt++)jn.setValue(C,"_gl_DrawID",Qt),Rt.render(Zt[Qt]/_t,He[Qt])}else if(q.isInstancedMesh)Rt.renderInstances(Ve,It,q.count);else if($.isInstancedBufferGeometry){let Zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,Zt);Rt.renderInstances(Ve,It,He)}else Rt.render(Ve,It)};function no(_,F,$,z){X!==null&&_.isNodeMaterial&&X.setObject(z,_),ft===!0&&te.setState(_,$,!1),_.transparent===!0&&_.side===i.DoubleSide&&_.forceSinglePass===!1?(_.side=i.BackSide,_.needsUpdate=!0,Ti(_,F,z),_.side=i.FrontSide,_.needsUpdate=!0,Ti(_,F,z),_.side=i.DoubleSide):Ti(_,F,z)}this.compile=function(_,F,$=null){$===null&&($=_),X!==null&&X.renderStart(_,F,$),M=J.get($),M.init(F),E.push(M),$.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),_!==$&&_.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),X!==null&&X.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,ft=te.init(this.clippingPlanes,bt),ft===!0&&te.setGlobalState(this.clippingPlanes,F),X!==null&&ge.render(M.state.shadowsArray,$,F);let z=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Oe=0;Oe<ve.length;Oe++){let Ee=ve[Oe];no(Ee,$,F,q),z.add(Ee)}else no(ve,$,F,q),z.add(ve)}),M=E.pop(),X!==null&&X.renderEnd(),z},this.compileAsync=function(_,F,$=null){let z=this.compile(_,F,$);return new Promise(q=>{function ve(){if(z.forEach(function(Oe){let we=pe.get(Oe).currentProgram;(we===void 0||we.isReady())&&z.delete(Oe)}),z.size===0){q(_);return}setTimeout(ve,10)}Ce.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ka=null;function Sl(_){Ka&&Ka(_)}function io(){Qn.stop()}function ao(){Qn.start()}let Qn=new Oo;Qn.setAnimationLoop(Sl),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(_){Ka=_,le.setAnimationLoop(_),_===null?Qn.stop():Qn.start()},le.addEventListener("sessionstart",io),le.addEventListener("sessionend",ao),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(_,F);let $=le.enabled===!0&&le.isPresenting===!0,z=N!==null&&(Q===null||$)&&N.begin(D,Q);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),_.isScene===!0&&_.onBeforeRender(D,_,F,Q),M=J.get(_,E.length),M.init(F),M.state.textureUnits=Pe.getTextureUnits(),E.push(M),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Mt.setFromArrayCamera(F):je.setFromProjectionMatrix(tt,i.WebGLCoordinateSystem,F.reversedDepth),bt=this.localClippingEnabled,ft=te.init(this.clippingPlanes,bt),T=_e.get(_,c.length),T.init(),c.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Oe=D.xr.getDepthSensingMesh();Oe!==null&&Za(Oe,F,-1/0,D.sortObjects)}Za(_,F,0,D.sortObjects),T.finish(),X!==null&&X.updateLights(M.state.lightsArray),D.sortObjects===!0&&T.sort(Ie,$e),nn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,nn&&Ne.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),ft===!0&&te.beginShadows();let q=M.state.shadowsArray;if(ge.render(q,_,F),ft===!0&&te.endShadows(),(z&&N.hasRenderPass())===!1){let Oe=T.opaque,Ee=T.transmissive;if(M.setupLights(),F.isArrayCamera){let we=F.cameras;if(Ee.length>0)for(let We=0,Qe=we.length;We<Qe;We++){let lt=we[We];oo(Oe,Ee,_,lt)}nn&&Ne.render(_);for(let We=0,Qe=we.length;We<Qe;We++){let lt=we[We];ro(T,_,lt,lt.viewport)}}else Ee.length>0&&oo(Oe,Ee,_,F),nn&&Ne.render(_),ro(T,_,F)}Q!==null&&G===0&&(Pe.updateMultisampleRenderTarget(Q),Pe.updateRenderTargetMipmap(Q)),z&&N.end(D),_.isScene===!0&&_.onAfterRender(D,_,F),Me.resetDefaultState(),K=-1,Y=null,E.pop(),E.length>0?(M=E[E.length-1],Pe.setTextureUnits(M.state.textureUnits),ft===!0&&te.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,c.pop(),c.length>0?T=c[c.length-1]:T=null,X!==null&&X.renderEnd()};function Za(_,F,$,z){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)$=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)M.pushLight(_),_.castShadow&&M.pushShadow(_);else if(_.isSprite){let Oe=F.isArrayCamera?Mt:je;if(!_.frustumCulled||_.intersectsFrustum(Oe)){z&&mt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(tt);let Ee=ie.update(_),we=_.material;we.visible&&T.push(_,Ee,we,$,mt.z,null,F)}}else if(_.isMesh||_.isLine||_.isPoints){let Oe=F.isArrayCamera?Mt:je;if(!_.frustumCulled||_.intersectsFrustum(Oe)){let Ee=ie.update(_),we=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),mt.copy(_.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),mt.copy(Ee.boundingSphere.center)),mt.applyMatrix4(_.matrixWorld).applyMatrix4(tt)),Array.isArray(we)){let We=Ee.groups;for(let Qe=0,lt=We.length;Qe<lt;Qe++){let Ve=We[Qe],rt=we[Ve.materialIndex];rt&&rt.visible&&T.push(_,Ee,rt,$,mt.z,Ve,F)}}else we.visible&&T.push(_,Ee,we,$,mt.z,null,F)}}}let ve=_.children;for(let Oe=0,Ee=ve.length;Oe<Ee;Oe++)Za(ve[Oe],F,$,z)}function ro(_,F,$,z){let{opaque:q,transmissive:ve,transparent:Oe}=_;M.setupLightsView($),ft===!0&&te.setGlobalState(D.clippingPlanes,$),z&&oe.viewport(ee.copy(z)),q.length>0&&Zi(q,F,$),ve.length>0&&Zi(ve,F,$),Oe.length>0&&Zi(Oe,F,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function oo(_,F,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Ve=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Ve?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,Se.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let ve=M.state.transmissionRenderTarget[z.id],Oe=z.viewport||ee;ve.setSize(Oe.z*D.transmissionResolutionScale,Oe.w*D.transmissionResolutionScale);let Ee=D.getRenderTarget(),we=D.getActiveCubeFace(),We=D.getActiveMipmapLevel();D.setRenderTarget(ve),D.getClearColor(L),k=D.getClearAlpha(),k<1&&D.setClearColor(16777215,.5),D.clear(),nn&&Ne.render($);let Qe=D.toneMapping;D.toneMapping=i.NoToneMapping;let lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),ft===!0&&te.setGlobalState(D.clippingPlanes,z),Zi(_,$,z),Pe.updateMultisampleRenderTarget(ve),Pe.updateRenderTargetMipmap(ve),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let rt=0,It=F.length;rt<It;rt++){let At=F[rt],{object:Rt,geometry:Zt,material:He,group:an}=At;if(He.side===i.DoubleSide&&Rt.layers.test(z.layers)){let _t=He.side;He.side=i.BackSide,He.needsUpdate=!0,so(Rt,$,z,Zt,He,an),He.side=_t,He.needsUpdate=!0,Ve=!0}}Ve===!0&&(Pe.updateMultisampleRenderTarget(ve),Pe.updateRenderTargetMipmap(ve))}D.setRenderTarget(Ee,we,We),D.setClearColor(L,k),lt!==void 0&&(z.viewport=lt),D.toneMapping=Qe}function Zi(_,F,$){let z=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ve=_.length;q<ve;q++){let Oe=_[q],{object:Ee,geometry:we,group:We}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&z!==null&&(Qe=z),Ee.layers.test($.layers)&&so(Ee,F,$,we,Qe,We)}}function so(_,F,$,z,q,ve){X!==null&&q.isNodeMaterial&&X.setObject(_,q),_.onBeforeRender(D,F,$,z,q,ve),_.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(D,F,$,z,_,ve),q.transparent===!0&&q.side===i.DoubleSide&&q.forceSinglePass===!1?(q.side=i.BackSide,q.needsUpdate=!0,D.renderBufferDirect($,F,z,q,_,ve),q.side=i.FrontSide,q.needsUpdate=!0,D.renderBufferDirect($,F,z,q,_,ve),q.side=i.DoubleSide):D.renderBufferDirect($,F,z,q,_,ve),_.onAfterRender(D,F,$,z,q,ve)}function lo(_){let F=0;for(let $ of _)$.texture!==null&&F++;return F}function Ti(_,F,$){F.isScene!==!0&&(F=Kt);let z=pe.get(_),q=M.state.lights,ve=M.state.shadowsArray,Oe=q.state.version,Ee=ne.getParameters(_,q.state,ve,F,$,M.state.lightProbeGridArray),we=ne.getProgramCacheKey(Ee),We=z.programs;z.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let Qe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;z.envMap=b.get(_.envMap||z.environment,Qe),z.envMapRotation=z.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,We===void 0&&(_.addEventListener("dispose",nt),We=new Map,z.programs=We,z.programVariants=new Map);let lt=We.get(we);if(lt!==void 0){if(z.currentProgram===lt&&z.lightsStateVersion===Oe)return fo(_,Ee),lt}else Ee.uniforms=ne.getUniforms(_),X!==null&&_.isNodeMaterial&&X.build(_,$,Ee),_.onBeforeCompile(Ee,D),lt=ne.acquireProgram(Ee,we),We.set(we,lt),z.uniforms=Ee.uniforms;let Ve=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ve.clippingPlanes=te.uniform),fo(_,Ee),z.needsLights=Al(_),z.lightsStateVersion=Oe,z.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.sunLights.value=q.state.sun,Ve.sunLightShadows.value=q.state.sunShadow,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.sunShadowMatrix.value=q.state.sunShadowMatrix,Ve.sunShadowCascade.value=q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),z.numLightProbeGrids=lo(M.state.lightProbeGridArray),z.currentProgram=lt,z.uniformsList=null,lt}function Tl(_,F,$,z,q){let ve=pe.get(_),Oe=ve.currentProgram.id+","+z+","+q,Ee=ve.programVariants.get(Oe);return Ee===void 0?(Ee=Ti(_,F,$),ve.programVariants.set(Oe,Ee)):(ve.currentProgram=Ee,ve.uniformsList=null,ve.outputColorSpace=z,ve.toneMapping=q),Ee}function co(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=li.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function fo(_,F){let $=pe.get(_);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Rl(_,F,$,z,q){F.isScene!==!0&&(F=Kt),Pe.resetTextureUnits();let ve=F.fog,Oe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Ee=Q===null?D.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:i.ColorManagement.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,We=b.get(z.envMap||Oe,we),Qe=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ve=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,It=!!$.morphAttributes.color,At=i.NoToneMapping;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=D.toneMapping);let Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Zt=Rt!==void 0?Rt.length:0,He=pe.get(z),an=M.state.lights;if(ft===!0&&(bt===!0||_!==Y)){let wt=_===Y&&z.id===K;te.setState(z,_,wt)}let _t=!1,jn=!1;z.version===He.__version?He.needsLights&&He.lightsStateVersion!==an.state.version||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==We||z.fog===!0&&He.fog!==ve||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==te.numPlanes||He.numIntersection!==te.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==lt||He.morphTargets!==Ve||He.morphNormals!==rt||He.morphColors!==It||He.morphTargetsCount!==Zt||He.numLightProbeGrids!==lo(M.state.lightProbeGridArray)?_t=!0:(He.outputColorSpace!==Ee||He.toneMapping!==At)&&(jn=!0):(_t=!0,He.__version=z.version);let Qt=He.currentProgram;(_t===!0||jn===!0)&&(Qt=jn===!0?Tl(z,F,q,Ee,At):Ti(z,F,q),X&&z.isNodeMaterial&&X.onUpdateProgram(z,Qt,He));let Qi=!1,kn=!1,Jn=!1,ut=Qt.getUniforms(),Yt=He.uniforms;if(oe.useProgram(Qt.program)&&(Qi=!0,kn=!0,Jn=!0),z.id!==K&&(K=z.id,kn=!0),Qi||Y!==_){oe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ut.setValue(C,"projectionMatrix",_.projectionMatrix),ut.setValue(C,"viewMatrix",_.matrixWorldInverse);let Vt=ut.map.cameraPosition;Vt!==void 0&&Vt.setValue(C,Tt.setFromMatrixPosition(_.matrixWorld)),Se.logarithmicDepthBuffer&&ut.setValue(C,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ut.setValue(C,"isOrthographic",_.isOrthographicCamera===!0),Y!==_&&(Y=_,kn=!0,Jn=!0)}if(He.needsLights&&(an.state.sunShadowMap.length>0&&ut.setValue(C,"sunShadowMap",an.state.sunShadowMap,Pe),an.state.directionalShadowMap.length>0&&ut.setValue(C,"directionalShadowMap",an.state.directionalShadowMap,Pe),an.state.spotShadowMap.length>0&&ut.setValue(C,"spotShadowMap",an.state.spotShadowMap,Pe),an.state.pointShadowMap.length>0&&ut.setValue(C,"pointShadowMap",an.state.pointShadowMap,Pe)),q.isSkinnedMesh){ut.setOptional(C,q,"bindMatrix"),ut.setOptional(C,q,"bindMatrixInverse");let wt=q.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ut.setValue(C,"boneTexture",wt.boneTexture,Pe))}q.isBatchedMesh&&(ut.setOptional(C,q,"batchingTexture"),ut.setValue(C,"batchingTexture",q._matricesTexture,Pe),ut.setOptional(C,q,"batchingIdTexture"),ut.setValue(C,"batchingIdTexture",q._indirectTexture,Pe),ut.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(C,"batchingColorTexture",q._colorsTexture,Pe));let vn=$.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&I.update(q,$,Qt),(kn||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,ut.setValue(C,"receiveShadow",q.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(Yt.envMapIntensity.value=F.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Mp()),kn){if(ut.setValue(C,"toneMappingExposure",D.toneMappingExposure),He.needsLights&&bl(Yt,Jn),ve&&z.fog===!0&&he.refreshFogUniforms(Yt,ve),he.refreshMaterialUniforms(Yt,z,ce,me,M.state.transmissionRenderTarget[_.id]),He.needsLights&&He.numLightProbeGrids>0){let wt=y,Vt=0;for(let bn of M.state.lightProbeGridArray)bn.texture!==null&&(wt.textures[Vt]=bn.texture,wt.min[Vt]=bn.boundingBox.min,wt.max[Vt]=bn.boundingBox.max,wt.resolution[Vt]=bn.resolution,wt.intensity[Vt]=bn.intensity,Vt++);for(let bn in wt)wt[bn].length=Vt;Yt.probesSH.value=wt.textures,Yt.probesMin.value=wt.min,Yt.probesMax.value=wt.max,Yt.probesResolution.value=wt.resolution,Yt.probesIntensity.value=wt.intensity}li.upload(C,co(He),Yt,Pe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(li.upload(C,co(He),Yt,Pe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ut.setValue(C,"center",q.center),ut.setValue(C,"modelViewMatrix",q.modelViewMatrix),ut.setValue(C,"normalMatrix",q.normalMatrix),ut.setValue(C,"modelMatrix",q.matrixWorld),z.uniformsGroups!==void 0){let wt=z.uniformsGroups;for(let Vt=0,bn=wt.length;Vt<bn;Vt++){let po=wt[Vt];Te.update(po,Qt),Te.bind(po,Qt)}}return Qt}function bl(_,F){_.ambientLightColor.needsUpdate=F,_.sunLights.needsUpdate=F,_.sunLightShadows.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function Al(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(_,F,$){let z=pe.get(_);z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),pe.get(_.texture).__webglTexture=F,pe.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,F){let $=pe.get(_);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(_,F=0,$=0){Q=_,Z=F,G=$;let z=null,q=!1,ve=!1;if(_){let Ee=pe.get(_);if(Ee.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(C.FRAMEBUFFER,Ee.__webglFramebuffer),ee.copy(_.viewport),ue.copy(_.scissor),Xe=_.scissorTest,oe.viewport(ee),oe.scissor(ue),oe.setScissorTest(Xe),K=-1;return}else if(Ee.__webglFramebuffer===void 0)Pe.setupRenderTarget(_);else if(Ee.__hasExternalTextures)Pe.rebindTextures(_,pe.get(_.texture).__webglTexture,pe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Qe=_.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&pe.has(Qe)&&(_.width!==Qe.image.width||_.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(_)}}let we=_.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ve=!0);let We=pe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(We[F])?z=We[F][$]:z=We[F],q=!0):_.samples>0&&Pe.useMultisampledRTT(_)===!1?z=pe.get(_).__webglMultisampledFramebuffer:Array.isArray(We)?z=We[$]:z=We,ee.copy(_.viewport),ue.copy(_.scissor),Xe=_.scissorTest}else ee.copy(re).multiplyScalar(ce).round(),ue.copy(Ue).multiplyScalar(ce).round(),Xe=Je;if($!==0&&(z=H),oe.bindFramebuffer(C.FRAMEBUFFER,z)&&oe.drawBuffers(_,z),oe.viewport(ee),oe.scissor(ue),oe.setScissorTest(Xe),q){let Ee=pe.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,$)}else if(ve){let Ee=F;for(let we=0;we<_.textures.length;we++){let We=pe.get(_.textures[we]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+we,We.__webglTexture,$,Ee)}}else if(_!==null&&$!==0){let Ee=pe.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ee.__webglTexture,$)}K=-1};function uo(_){let F=pe.get(_);return(F.__readFormat!==_.format||F.__readType!==_.type)&&(F.__readFormat=_.format,F.__readType=_.type,F.__formatReadable=Se.textureFormatReadable(_.format),F.__typeReadable=Se.textureTypeReadable(_.type)),F}this.readRenderTargetPixels=function(_,F,$,z,q,ve,Oe,Ee=0){if(!(_&&_.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Oe!==void 0&&(we=we[Oe]),Array.isArray(we)&&(we=we[0]),we){let We=oe.getBoundFramebuffer(C.READ_FRAMEBUFFER);oe.bindFramebuffer(C.READ_FRAMEBUFFER,we);try{let Qe=_.textures[Ee],lt=Qe.format,Ve=Qe.type;_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ee);let rt=uo(Qe);if(rt.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-z&&$>=0&&$<=_.height-q&&C.readPixels(F,$,z,q,de.convert(lt),de.convert(Ve),ve)}finally{oe.bindFramebuffer(C.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(_,F,$,z,q,ve,Oe,Ee=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Oe!==void 0&&(we=we[Oe]),Array.isArray(we)&&(we=we[0]),we)if(F>=0&&F<=_.width-z&&$>=0&&$<=_.height-q){let We=oe.getBoundFramebuffer(C.READ_FRAMEBUFFER);oe.bindFramebuffer(C.READ_FRAMEBUFFER,we);let Qe=_.textures[Ee],lt=Qe.format,Ve=Qe.type;_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ee);let rt=uo(Qe);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,It),C.bufferData(C.PIXEL_PACK_BUFFER,ve.byteLength,C.STREAM_READ),C.readPixels(F,$,z,q,de.convert(lt),de.convert(Ve),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(C.READ_FRAMEBUFFER,We);let At=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await(0,i.probeAsync)(C,At,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,It),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ve),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(It),C.deleteSync(At),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,F=null,$=0){let z=Math.pow(2,-$),q=Math.floor(_.image.width*z),ve=Math.floor(_.image.height*z),Oe=F!==null?F.x:0,Ee=F!==null?F.y:0;Pe.setTexture2D(_,0),oe.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,Oe,Ee,q,ve),oe.unbindTexture()},this.copyTextureToTexture=function(_,F,$=null,z=null,q=0,ve=0){let Oe,Ee,we,We,Qe,lt,Ve,rt,It,At=_.isCompressedTexture?_.mipmaps[ve]:_.image;if($!==null)Oe=$.max.x-$.min.x,Ee=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,We=$.min.x,Qe=$.min.y,lt=$.isBox3?$.min.z:0;else{let ut=Math.pow(2,-q);Oe=Math.floor(_.width*ut),Ee=Math.floor(_.height*ut),_.isDataArrayTexture?we=At.depth:_.isData3DTexture?we=Math.floor(At.depth*ut):we=1,We=0,Qe=0,lt=0}z!==null?(Ve=z.x,rt=z.y,It=z.z):(Ve=0,rt=0,It=0);let Rt=de.convert(F.format),Zt=de.convert(F.type),He;F.isData3DTexture?(Pe.setTexture3D(F,0),He=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Pe.setTexture2DArray(F,0),He=C.TEXTURE_2D_ARRAY):(Pe.setTexture2D(F,0),He=C.TEXTURE_2D),oe.activeTexture(C.TEXTURE0),oe.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),oe.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),oe.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let an=oe.getParameter(C.UNPACK_ROW_LENGTH),_t=oe.getParameter(C.UNPACK_IMAGE_HEIGHT),jn=oe.getParameter(C.UNPACK_SKIP_PIXELS),Qt=oe.getParameter(C.UNPACK_SKIP_ROWS),Qi=oe.getParameter(C.UNPACK_SKIP_IMAGES);oe.pixelStorei(C.UNPACK_ROW_LENGTH,At.width),oe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At.height),oe.pixelStorei(C.UNPACK_SKIP_PIXELS,We),oe.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),oe.pixelStorei(C.UNPACK_SKIP_IMAGES,lt);let kn=_.isDataArrayTexture||_.isData3DTexture,Jn=F.isDataArrayTexture||F.isData3DTexture;if(_.isDepthTexture){let ut=pe.get(_),Yt=pe.get(F),vn=pe.get(ut.__renderTarget),wt=pe.get(Yt.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,vn.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Vt=0;Vt<we;Vt++)kn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(_).__webglTexture,q,lt+Vt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,ve,It+Vt)),C.blitFramebuffer(We,Qe,We+Oe,Qe+Ee,Ve,rt,Ve+Oe,rt+Ee,C.DEPTH_BUFFER_BIT,C.NEAREST);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||pe.has(_)){let ut=pe.get(_),Yt=pe.get(F);oe.bindFramebuffer(C.READ_FRAMEBUFFER,W),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,V);for(let vn=0;vn<we;vn++)kn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ut.__webglTexture,q,lt+vn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ut.__webglTexture,q),Jn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,ve,It+vn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,ve),q!==0?C.blitFramebuffer(We,Qe,We+Oe,Qe+Ee,Ve,rt,Ve+Oe,rt+Ee,C.COLOR_BUFFER_BIT,C.NEAREST):Jn?C.copyTexSubImage3D(He,ve,Ve,rt,It+vn,We,Qe,Oe,Ee):C.copyTexSubImage2D(He,ve,Ve,rt,We,Qe,Oe,Ee);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Jn?_.isDataTexture||_.isData3DTexture?C.texSubImage3D(He,ve,Ve,rt,It,Oe,Ee,we,Rt,Zt,At.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(He,ve,Ve,rt,It,At.width,At.height,we,Rt,At.data):C.texSubImage3D(He,ve,Ve,rt,It,Oe,Ee,we,Rt,Zt,At):_.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ve,Ve,rt,Oe,Ee,Rt,Zt,At.data):_.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ve,Ve,rt,At.width,At.height,Rt,At.data):C.texSubImage2D(C.TEXTURE_2D,ve,Ve,rt,Oe,Ee,Rt,Zt,At);oe.pixelStorei(C.UNPACK_ROW_LENGTH,an),oe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t),oe.pixelStorei(C.UNPACK_SKIP_PIXELS,jn),oe.pixelStorei(C.UNPACK_SKIP_ROWS,Qt),oe.pixelStorei(C.UNPACK_SKIP_IMAGES,Qi),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&C.generateMipmap(He),oe.unbindTexture()},this.initRenderTarget=function(_){pe.get(_).__webglFramebuffer===void 0&&Pe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Pe.setTextureCube(_,0):_.isData3DTexture?Pe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Pe.setTexture2DArray(_,0):Pe.setTexture2D(_,0),oe.unbindTexture()},this.resetState=function(){Z=0,G=0,Q=null,oe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function sn(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},p=e[0].morphTargetsRelative,u=new i.BufferGeometry;u.morphTargetsRelative=p;let m=0;for(let v=0;v<e.length;++v){let R=e[v],g=0,w=0;if(t!==(R.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in R.attributes){if(!a.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;o[S]===void 0&&(o[S]=[]),o[S].push(R.attributes[S]),g++}if(g!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of attributes."),null;if(p!==R.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in R.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+".  .morphAttributes must be consistent throughout all geometries."),null;if(R.morphAttributes[S].length!==e[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;s[S]===void 0&&(s[S]=[]),s[S].push(R.morphAttributes[S]),w++}if(w!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of morph attributes."),null;if(n){let S;if(t)S=R.index.count;else if(R.attributes.position!==void 0)S=R.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". The geometry must have either an index or a position attribute"),null;u.addGroup(m,S,v),m+=S}}if(t){let v=0,R=[];for(let g=0;g<e.length;++g){let w=e[g].index;for(let S=0;S<w.count;++S)R.push(w.getX(S)+v);v+=e[g].attributes.position.count}u.setIndex(R)}for(let v in o){let R=$o(o[v]);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" attribute."),null;u.setAttribute(v,R)}for(let v in s){let R=s[v][0].length;if(R!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[v]=[];for(let g=0;g<R;++g){let w=[];for(let P=0;P<s[v].length;++P)w.push(s[v][P][g]);let S=$o(w);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" morphAttribute."),null;u.morphAttributes[v].push(S)}}}return u}function $o(e){let n,t,a,r=-1,o=0;for(let m=0;m<e.length;++m){let v=e[m];if(n===void 0&&(n=v.array.constructor),n!==v.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=v.itemSize),t!==v.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=v.normalized),a!==v.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let R=v.isInterleavedBufferAttribute?i.FloatType:v.gpuType;if(r===-1&&(r=R),r!==R)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=v.count*t}let s=new n(o),p=new i.BufferAttribute(s,t,a),u=0;for(let m=0;m<e.length;++m){let v=e[m];if(v.isInterleavedBufferAttribute){let R=u/t;for(let g=0,w=v.count;g<w;g++)for(let S=0;S<t;S++){let P=v.getComponent(g,S);p.setComponent(g+R,S,P)}}else s.set(v.array,u);u+=v.count*t}return r!==void 0&&(p.gpuType=r),p}var Sp=new Float64Array(1),Ah=new Int32Array(Sp.buffer);function Ko(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let T=0;T<o;T++)s[3*T+0]=r.getX(T),s[3*T+1]=r.getY(T),s[3*T+2]=r.getZ(T)}let p=Math.cos(n),u=(1+1e-10)/t,m=o/3,v=new Float64Array(m*3);for(let T=0;T<m;T++){let M=9*T,c=s[M+0],E=s[M+1],N=s[M+2],D=s[M+3],O=s[M+4],X=s[M+5],H=s[M+6],W=s[M+7],V=s[M+8],Z=H-D,G=W-O,Q=V-X,K=c-D,Y=E-O,ee=N-X,ue=G*ee-Q*Y,Xe=Q*K-Z*ee,L=Z*Y-G*K,k=1/(Math.sqrt(ue*ue+Xe*Xe+L*L)||1);v[3*T+0]=ue*k,v[3*T+1]=Xe*k,v[3*T+2]=L*k}let R=new Int32Array(o),g=new Float64Array(o*3),w=1;for(;w<o*2;)w<<=1;let S=w-1,P=new Int32Array(w),d=0;for(let T=0;T<o;T++){let M=3*T,c=Math.trunc(s[M+0]*u),E=Math.trunc(s[M+1]*u),N=Math.trunc(s[M+2]*u),D=(Math.imul(c,73856093)^Math.imul(E,19349663)^Math.imul(N,83492791))&S;for(;;){let O=P[D];if(O===0){let H=3*d;g[H+0]=c,g[H+1]=E,g[H+2]=N,P[D]=d+1,R[T]=d++;break}let X=3*(O-1);if(g[X+0]===c&&g[X+1]===E&&g[X+2]===N){R[T]=O-1;break}D=D+1&S}}let f=new Int32Array(d+1);for(let T=0;T<o;T++)f[R[T]+1]++;for(let T=0;T<d;T++)f[T+1]+=f[T];let x=new Int32Array(o),U=f.slice(0,d);for(let T=0;T<m;T++){let M=3*T;x[U[R[M+0]]++]=T,x[U[R[M+1]]++]=T,x[U[R[M+2]]++]=T}let y=new Float32Array(o*3);for(let T=0;T<m;T++){let M=3*T,c=v[M+0],E=v[M+1],N=v[M+2];for(let D=0;D<3;D++){let O=M+D,X=R[O],H=0,W=0,V=0;for(let G=f[X],Q=f[X+1];G<Q;G++){let K=3*x[G],Y=v[K+0],ee=v[K+1],ue=v[K+2];c*Y+E*ee+N*ue>p&&(H+=Y,W+=ee,V+=ue)}let Z=1/(Math.sqrt(H*H+W*W+V*V)||1);y[3*O+0]=H*Z,y[3*O+1]=W*Z,y[3*O+2]=V*Z}}return a.setAttribute("normal",new i.BufferAttribute(y,3,!1)),a}var Wt=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,Zo=!1;var ln={firstFrame(){Wt?.game.firstFrameReady()},ready(){Wt?.game.gameReady()},audioOn:()=>Wt?Wt.system.isAudioEnabled():!0,onAudio(e){Wt?.system.onAudioEnabledChange(e)},onPause(e){Wt?.system.onPause(e)},onResume(e){Wt?.system.onResume(e)},score(e){try{Wt?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!Wt?.ads||!1,async breakAd(){Wt&&await Wt.ads?.requestInterstitialAd()},async rewardAd(e){return Wt?await Wt.ads.requestRewardedAd(e)===!0:!1},async load(){if(!Wt){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await Wt.game.loadData();return Zo=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),Wt.health?.logWarning(),{}}},save(e){if(Wt)Zo&&Wt.game.saveData(JSON.stringify(e)).catch(()=>Wt.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var Qo=[{name:"Car crusher",thump:[128,46,.07,.5],folds:34,over:.34,early:1.6,band:[260,1500],dec:[.004,.018],q:1.3,wave:0,top:3600},{name:"Tin can",thump:[170,78,.035,.25],folds:64,over:.3,early:1.2,band:[650,2100],dec:[.0018,.007],q:1.1,wave:0,top:4200},{name:"Gravel",thump:[120,55,.045,.3],folds:150,over:.34,early:1,band:[380,1700],dec:[.0014,.006],q:.8,wave:3,top:3200}];function jo(e,n,t,a=0,r=0,o=Math.random){let s=e.length,p=1-r*.3,u=t.over*(1+r*.8),m=Math.round(t.folds*(1+r*.8));for(let T=0;T<m;T++){let M=T?o()**t.early:0;if(t.wave){let V=M*t.wave;M=(Math.floor(V)+(V%1)**1.7)/t.wave}let c=M*u,E=Math.floor(c*n),N=(t.dec[0]+o()**2*(t.dec[1]-t.dec[0]))*(1+r*.6),D=Math.min(s-E,Math.floor(N*6*n)),O=2*Math.sin(Math.PI*Math.min(.16,t.band[0]*(t.band[1]/t.band[0])**o()*p*(1+a*.03)/n)),X=(T?.25+1.5*o()**3:1.6)*(1-.72*M),H=0,W=0;for(let V=0;V<D;V++){let Z=(o()*2-1)*Math.exp(-V/(N*n))*Math.min(1,V/12);H+=O*W,W+=O*(Z-H-W/t.q),e[E+V]+=(W*1.1+H*.5)*X}}let v=1-Math.exp(-2*Math.PI*t.top*(1-r*.25)/n),R=0,g=0;for(let T=0;T<s;T++)R+=(e[T]-R)*v,g+=(R-g)*v,e[T]=g;let w=0,S=Math.floor(n*Math.min(.3,u));for(let T=0;T<S;T++)w+=e[T]*e[T];let P=.2/Math.sqrt(w/S||1),[d,f,x,U]=t.thump,y=0;for(let T=0;T<s;T++){let M=T/n,c=Math.exp(-M/(x*(1+r*.7)));y+=2*Math.PI*(f+(d-f)*Math.exp(-M*28))*p/n,e[T]=Math.tanh((e[T]*P+Math.sin(y)*c*U*Math.min(1,T/40))*1.25)*Math.min(1,(s-T)/400)}return e}var ii=Ht(es(),1),Ye,In,ts,cr,ns,is,ui,ra,fr,rn=[],dr=[],as=[],cn=[],ur=[],rs=0,pr=0,yn=null,sa=!0,Er=!1,hr=0,os=0,oa=0,ss=0,mr=0,Tp={home:[.9,0,0],run:[1,1,1],end:[.75,1,0],tease:[.4,0,0],done:[.9,.35,0]},_r=.6,ni,zn=-1,pi=-1,wi=-1,yi=null,hi=null,mi=[],vr="",ls=!0,cs=()=>{let e=Ye?.currentTime;for(let[n,t]of mi)t.gain.cancelScheduledValues(e),t.gain.setTargetAtTime(0,e,.25),n.stop(e+1.5);mi=[],vr=""},Rp=()=>{let e=Ye.currentTime+.06;mi=["bed","beat","lead"].map(n=>{let t=Ye.createBuffer(1,hi.length,ii.RATE),a=Ye.createBufferSource(),r=Ye.createGain();return t.copyToChannel(hi[n],0),a.buffer=t,a.loop=!0,r.gain.value=0,a.connect(r).connect(ni),a.start(e),[a,r]}),hi=null},Ci=(e,n)=>{if(!mi.length)return;let t=Ye.currentTime;ni.gain.cancelScheduledValues(t),ni.gain.setTargetAtTime(_r*e,t,.012),ni.gain.setTargetAtTime(_r,t+n,.16)},gr=()=>{Ye&&(In.gain.setTargetAtTime(sa?.85:0,Ye.currentTime,.02),Er||!sa?Ye.suspend():Ye.resume())},dt=()=>Ye&&sa&&!Er,at=Math.random,Li=32e3;function Pi(e,n){let t=Math.floor(Li*e),a=new Float32Array(t);n(a,t,Li);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var ti=e=>{let n=Ye.createBuffer(1,e.length,Li);return n.copyToChannel(e,0),n},fs=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),p=Math.min(e.length-s,Math.floor(r*5*n)),u=a*2*Math.PI/n;for(let m=0;m<p;m++)e[s+m]+=Math.sin(m*u)*Math.exp(-m/(r*n))*o},ds=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),p=Math.min(e.length-s,Math.floor(a*5*n)),u=0;for(let m=0;m<p;m++)u+=(at()*2-1-u)*o,e[s+m]+=u*Math.exp(-m/(a*n))*r},us=(e,n=0)=>Pi(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let p=0;p<r*(.22+n*.2);p++){let u=p/r;o+=2*Math.PI*(46+90*Math.exp(-u*28))*s/r,t[p]+=Math.sin(o)*Math.exp(-u*(15-n*7))*(1.1+n*.4)}ds(t,r,0,.05,1.5,.35);for(let p=0;p<26+n*26;p++){let u=(.34+n*.4)*at()**1.5;ds(t,r,u,.004+at()*(.016+n*.014),(.9-u*(1.8-n))*(.4+at()),.2+at()*.6),p%3===0&&fs(t,r,u,(240+at()*900+e*60)*s,.02+at()*.05,.2)}for(let p of[173,291,437,688])fs(t,r,.01,p*s*(.9+at()*.25),.07+n*.08,.16)}),bp=e=>Pi(.6,(n,t,a)=>{let r=0,o=0;for(let s=0;s<t;s++){let p=s/a,u=.04+.35*Math.exp(-p*16);r+=(at()*2-1-r)*u,o+=2*Math.PI*(70+330*Math.exp(-p*26))/a,n[s]=r*Math.exp(-p*9)*2.4+Math.sin(o)*Math.exp(-p*17)}for(let s=0;s<9+e*3;s++){let p=Math.floor((.05+at()*.38)*a),u=240+at()*420,m=Math.floor((.03+at()*.05)*a),v=0;for(let R=0;R<m&&p+R<t;R++){let g=R/m;v+=2*Math.PI*u*(1+g*1.4)/a,n[p+R]+=Math.sin(v)*Math.sin(g*Math.PI)*.42*(1-s*.04)}}}),Ap=()=>Pi(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let p=s/t,u=at()*2-1;a+=(u-a)*(.03+.4*Math.exp(-p*9)),r+=(u-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-p*10))/t,e[s]=a*Math.exp(-p*4.2)*1.5+r*Math.exp(-p*2)*5+Math.sin(o)*Math.exp(-p*5)}}),wp=()=>Pi(2,(e,n,t)=>{let a=(o,s,p,u)=>{let m=Math.floor(o*n),v=Math.floor(p*5*t),R=s*2*Math.PI/t;for(let g=0;g<v;g++)e[(m+g)%n]+=Math.sin(g*R)*Math.exp(-g/(p*t))*u},r=(o,s,p,u)=>{let m=Math.floor(o*n),v=Math.floor(s*5*t),R=0;for(let g=0;g<v;g++)R+=(at()*2-1-R)*u,e[(m+g)%n]+=R*Math.min(1,g/60)*Math.exp(-g/(s*t))*p};for(let[o,s]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let p=0;p<n;p++){let u=p/n*2*Math.PI;e[p]+=Math.sin(u*o*2)*s*(.7+.3*Math.sin(u*6+o))}for(let o=0;o<150;o++)r((o+at())/150,.02+at()*.03,.9+at()*.8,.05+at()*.05);for(let o=0;o<12;o++){let s=(o+at()*.12)/12,p=o%3?.55:1;a(s,58,.07,1.1*p);for(let u of[186,262,411,596])a(s,u*(.96+at()*.08),.035+at()*.03,.42*p);r(s,.012,1.6*p,.3)}for(let o=0;o<46;o++)a(at(),300+at()*620,.012+at()*.03,.09)}),yp=e=>[112,171,268,391].forEach((n,t)=>xt(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function St(e,n,t=1,a,r=0){if(hr>14)return;let o=Ye.createBufferSource(),s=Ye.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let p=Ye.createBiquadFilter();p.type="lowpass",p.frequency.value=a,o.connect(p).connect(s)}else o.connect(s);s.connect(In),hr++,o.onended=()=>hr--,o.start(r)}function xt(e,n,t,a,r="triangle",o){let s=Ye.createOscillator(),p=Ye.createGain(),u=Ye.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,u),o&&s.frequency.exponentialRampToValueAtTime(o,u+t),p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(a,u+.006),p.gain.exponentialRampToValueAtTime(1e-4,u+t),s.connect(p).connect(In),s.start(u),s.stop(u+t+.02)}var De={prepare(){yn??(yn={noise:Pi(2,e=>{for(let n=0;n<e.length;n++)e[n]=at()*2-1}),crunch:[0,1,2,3,4].map(e=>us(e)),heavy:[0,1].map(e=>us(e,1)),crisps:[0,1,2].flatMap(e=>Qo.map(n=>jo(new Float32Array(Math.floor(Li*(n.over+.22))),Li,n,e,0))),bangs:[Ap()],steel:wp(),splats:[0,1,2].map(bp)})},setEnabled(e){sa=e,gr()},setPaused(e){Er=e,gr()},unlock(){if(Ye){Ye.state!=="running"&&dt()&&Ye.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Ye=new e,In=Ye.createGain(),In.gain.value=0;let n=Ye.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,In.connect(n).connect(Ye.destination),ni=Ye.createGain(),ni.gain.value=_r,ni.connect(Ye.destination),De.prepare(),ts=ti(yn.noise),rn=yn.crunch.map(ti),dr=yn.heavy.map(ti),as=yn.crisps.map(ti),cn=yn.bangs.map(ti),cr=ti(yn.steel),ur=yn.splats.map(ti),yn={};let t=(a,r,o)=>{let s=Ye.createBufferSource(),p=Ye.createBiquadFilter(),u=Ye.createGain();return s.buffer=ts,s.loop=!0,p.type=a,p.frequency.value=r,p.Q.value=o,u.gain.value=0,s.connect(p).connect(u).connect(In),s.start(0,at()),[p,u]};[ns,is]=t("lowpass",120,1.4),ui=Ye.createBufferSource(),ra=Ye.createGain(),ui.buffer=cr,ui.loop=!0,ra.gain.value=0,ui.connect(ra).connect(In),ui.start(0),fr=t("bandpass",2300,1.2)[1],gr()},music(e,n,t,a=e){if(t!==ls&&(ls=t,t||(Ye&&cs(),zn=pi=wi=-1,yi=hi=null)),!t)return;let r=e%ii.SONGS.length,o=zn===r?a%ii.SONGS.length:r;if(zn>=0&&zn!==r&&(cs(),zn=-1),o!==zn&&o!==pi&&o!==wi&&(wi=o,pi=-1,hi=null,yi=(0,ii.renderSong)(o)),yi){let s=performance.now(),p=n==="home"||n==="done"?3:1.5,u;do u=yi.next();while(!u.done&&performance.now()-s<p);u.done&&(hi=u.value,pi=wi,wi=-1,yi=null)}if(pi===r&&zn!==r&&dt()&&Ye.state==="running"&&(Rp(),zn=r,pi=-1),mi.length&&n!==vr){vr=n;let s=Ye.currentTime;mi.forEach(([,p],u)=>p.gain.setTargetAtTime(Tp[n][u],s,n==="run"?.12:.35))}},roll(e,n,t,a,r,o){if(!dt())return;let s=Ye.currentTime;ns.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),s,.05),ui.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),s,.08),is.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),ra.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,s,.05),fr.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!dt())return;let a=Ye.currentTime,r=Math.max(a,oa+.03),o=t>.5?dr:rn;r>a+.1||(oa=r,Ci(t>.5?.4:.6,t>.5?.35:.16),mr=(mr+1+Math.floor(at()*(o.length-1)))%o.length,St(o[mr],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+at()*.12)*(1+Math.min(n,24)*.008),0,r),fr.gain.setTargetAtTime(.12,a,.01))},slam(e){dt()&&Ye.currentTime>ss+.12&&(ss=Ye.currentTime,St(cn[0],.5*e,1.5,380),St(rn[0],.35*e,.7,1800))},boost(e=1){if(!dt())return;let n=Ye.currentTime,t=Ye.createBufferSource(),a=Ye.createBiquadFilter(),r=Ye.createGain();t.buffer=cr,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),a.type="lowpass",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(a).connect(r).connect(In),t.start(n),t.stop(n+4.4),St(cn[0],.45+.4*e,.8,600),yp(e),xt(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(dt()){xt(130,0,1.5,.1,"sawtooth",520),xt(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)xt(78,n,.16,.4,"sine",46)}},short(){dt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>xt(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){dt()&&[180,271,433,690].forEach(e=>xt(e,0,.9,.09,"triangle",e*.98))},coin(e){if(dt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);xt(n,0,.07,.04,"square"),xt(n*1.5,.05,.18,.04,"square")}},pad(){dt()&&(xt(140,0,.5,.12,"sawtooth",620),St(cn[0],.3,1.9))},crisp(){if(!dt())return;let e=Ye.currentTime,n=Math.max(e,oa+.03);n>e+.1||(oa=n,Ci(.7,.14),pr=(pr+1+Math.floor(at()*2)+3*Math.floor(at()*3))%9,St(as[pr],.8,.94+at()*.14,0,n))},splat(){if(!dt())return;let e=Ye.currentTime,n=Math.max(e,rs+.045);n>e+.16||(rs=n,St(ur[Math.floor(at()*ur.length)],.85,.85+at()*.35,0,n),St(rn[0],.22,1.7,1600,n))},slip(){dt()&&xt(980,0,.75,.07,"sine",210)},magnet(){dt()&&(xt(62,0,1.1,.16,"sawtooth",96),xt(124,0,1.1,.06,"square",190))},siren(){if(dt())for(let e=0;e<4;e++)xt(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){dt()&&(St(cn[0],.7,1.35),St(rn[1],.5,.5,1100))},blast(e){dt()&&(St(cn[0],.75,.8,700),xt(70,0,.5,.35,"sine",32),e>2&&St(rn[2],.5,1.1,0,Ye.currentTime+.06))},clip(){dt()&&St(rn[Math.floor(at()*rn.length)],.6,1.35+at()*.2)},bang(e=1){dt()&&(Ci(.35,.5),St(cn[0],.95*e,.9+at()*.25))},land(e){dt()&&St(cn[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){dt()&&([98,147,233,371].forEach(e=>xt(e,0,.7,.14,"triangle",e*.94)),St(rn[0],.7,.7))},wall(){dt()&&(St(cn[0],.6,1.7),St(rn[0],.5,.62,1500))},gold(){dt()&&[0,4,7,12,16].forEach((e,n)=>xt(784*2**(e/12),n*.05,.3,.07,"square"))},power(e){dt()&&(Ci(.35,.6),St(cn[0],.95,e?.62:.85,900),St(dr[0],e?.7:.4,.6,1100),[55,82.5,110].forEach((n,t)=>xt(n,t*.05,e?1.1:.7,.24-t*.04,"triangle",n*(e?2.4:1.8))))},zap(){dt()&&Ye.currentTime>os+.09&&(os=Ye.currentTime,xt(150,0,.13,.13,"sawtooth",48),St(rn[Math.floor(at()*rn.length)],.5,1.1+at()*.2))},spent(){dt()&&(xt(150,0,.35,.16,"triangle",62),St(cn[0],.2,1.6,400))},shake(){if(dt())for(let e=0;e<6;e++)St(rn[e%5],.2+e*.05,1.25+e*.06,1300,Ye.currentTime+e*.17),xt(70+e*9,e*.17,.12,.22,"sine",48)},chest(e){dt()&&(Ci(.5,.7),St(cn[0],.8,1.1,1500),St(rn[1],.4,.8,2200),[0,4,7,12,16,19].slice(0,4+e).forEach((n,t)=>xt(262*2**(n/12),.05+t*.09,.55,.15)))},row(e){if(dt()){let n=262*2**(e/12);xt(n,0,.35,.16),xt(n*1.5,0,.35,.09)}},tap(){dt()&&xt(560,0,.06,.07,"sine")},no(){dt()&&xt(190,0,.16,.1,"triangle",140)},jackpot(){if(!dt())return;let e=Ye.currentTime;St(cn[0],1,.75),St(rn[0],.8,.5,1600),St(cn[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>xt(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)xt(1300+at()*1500,.4+n*.075,.09,.03,"square")},win(e){dt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>xt(392*2**(n/12),.1+t*.09,.5,.13))}};function ps(e,n){let t={x:0,held:!1},a={},r=null,o=0,s=0,p=0,u=0,m=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",g=>{if(r===null){r=g.pointerId,o=p=g.clientX,s=u=g.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",g=>{if(g.pointerId!==r)return;p=g.clientX,u=g.clientY;let w=m(),S=P=>Math.max(-w,Math.min(w,P));o=p-S(p-o),s=u-S(u-s)});let v=g=>{g.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",v),addEventListener("pointercancel",v);let R={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",g=>{let w=R[g.key];w&&(a[w]=1,g.repeat||n())}),addEventListener("keyup",g=>{let w=R[g.key];w&&(a[w]=0)}),addEventListener("blur",()=>{for(let g in a)a[g]=0;r=null,t.held=!1}),t.read=()=>{let g=m(),w=P=>Math.max(-1,Math.min(1,P)),S=P=>Math.abs(P)<.06?0:P;return t.x=w((a.r?1:0)-(a.l?1:0)+(r!==null?S((p-o)/g):0)),t},t}var ms=Ht(la(),1),xr=e=>document.getElementById(e),Mr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ai=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,xn={speed:ai('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),roll:ai('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:ai('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:ai('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),music:ai('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/>'),noMusic:ai('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/><path d="M7 7l34 34" stroke-width="10"/><path d="M7 7l34 34" stroke="#ff4b3e" stroke-width="5"/>'),hand:ai('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},gi='<svg class="chest" viewBox="0 0 120 108" aria-hidden="true" stroke="#1b1d4d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M16 46h88v50a7 7 0 0 1-7 7H23a7 7 0 0 1-7-7z" fill="#a9561f"/><path d="M19 56h82" stroke="#7a3a10"/><path d="M29 48v54M91 48v54" stroke-width="15"/><path d="M29 50v51M91 50v51" stroke="#ffc721" stroke-width="7"/><g class="lid"><path d="M12 50V34C12 16 25 5 42 5h36c17 0 30 11 30 29v16z" fill="#d9772c"/><path d="M22 27c3-8 10-12 20-12h12" fill="none" stroke="#ffb06a"/><path d="M29 10v39M91 10v39" stroke-width="15"/><path d="M29 11v37M91 11v37" stroke="#ffc721" stroke-width="7"/><rect x="47" y="36" width="26" height="29" rx="6" fill="#ffc721"/><circle cx="60" cy="48" r="4" fill="#1b1d4d" stroke="none"/><path d="M60 49v7"/></g></svg>',fa=e=>{let n=ms.POWERS[e];return`<svg class="power" viewBox="-12 -12 72 72" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round"><circle cx="24" cy="24" r="33" fill="#${n.color.toString(16).padStart(6,"0")}" stroke="#fff" stroke-width="5"/><circle cx="24" cy="24" r="36" fill="none"/>${n.art.map(([t,a])=>`<path d="${t}" fill="${a}"/>`).join("")}</svg>`},Di=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function da(e){let n=xr("party");if(n.textContent="",!Mr())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function gs(e,n){if(!e||Mr())return;let t=e.getBoundingClientRect(),a=xr("coins").getBoundingClientRect(),r=xr("party");for(let o=0;o<9;o++){let s=document.createElement("i"),p=t.left+t.width/2-14,u=t.top+t.height/2-14,m=a.left+6-p,v=a.top+5-u,R=(Math.random()-.5)*130,g=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${p}px;top:${u}px`,r.append(s);let w=s.animate([{transform:"scale(.3)"},{transform:`translate(${R}px,${g}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${m}px,${v}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});w.onfinish=()=>{s.remove(),n(o)}}}function Sr(e,n,t,a=0,r=700){if(!e)return;if(Mr()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let p=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-p)**3)),p<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function ua(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var ca=[];function _s(e){e?(ca=document.getAnimations().filter(n=>n.playState==="running"),ca.forEach(n=>n.pause())):(ca.forEach(n=>n.play()),ca=[])}var gn=Ht(pa(),1),js=Ht(Tr(),1),Xt=Ht(Ms(),1),qt=Ht(Ts(),1),si=Ht(la(),1),Js=Ht(ha(),1),el=Ht(Rr(),1);var ma=Ht(ha(),1),ws=Ht(Rr(),1),br=[1.1,7.5,12],As={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function Ar(e){let n=(0,ws.look)(e),t=n?{metalness:n.metal??0,roughness:n.rough}:As[e]??As.steel,a=new l.Group,r=new l.Group;a.add(r);let o=(y,T)=>{let M=new i.Mesh(y,T);return M.castShadow=!0,r.add(M),M},s=new l.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let y=s.attributes.uv;for(let T=0;T<y.count;T++)y.setXY(T,1-y.getY(T),y.getX(T))}o(s,new l.MeshStandardMaterial({map:n?.map??ma.tex[t.map],metalness:t.metalness,roughness:t.roughness,...n?.glow?{emissive:16777215,emissiveMap:n.map,emissiveIntensity:n.glow}:t.glow?{emissive:16777215,emissiveMap:ma.tex[t.glow],emissiveIntensity:1.6}:{}}));let p=[];for(let y of[-1,1])p.push(new l.CylinderGeometry(y>0?.965:1,y>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-y*.985,0,0));if(e==="steel"||e==="gold"||n?.bands)for(let y of[-.55,.55])p.push(new l.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(y,0,0));o(sn(p),new l.MeshStandardMaterial(n?{color:n.rim,metalness:n.bands?.8:n.metal??0,roughness:n.bands?.25:n.rough,side:i.DoubleSide}:{color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let u=n?.solid?new l.CircleGeometry(.97,48):new l.RingGeometry(.3,.97,48,1);if(o(sn([1,-1].map(y=>u.clone().rotateY(y*Math.PI/2).translate(y,0,0))),new l.MeshStandardMaterial(n?{map:n.end,metalness:n.metal??0,roughness:n.rough,...n.glow&&{emissive:16777215,emissiveMap:n.end,emissiveIntensity:n.glow}}:{map:ma.tex.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),n?.solid||o(new l.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new l.MeshStandardMaterial({color:n?.core??1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let y=[];for(let T=0;T<6;T++)for(let M=0;M<14;M++)y.push(new l.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((M+T%2/2)/14*Math.PI*2).translate(-.8+T*.32,0,0));o(sn(y),new l.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(n?.teeth){let y=[];for(let T=0;T<22;T++)for(let M of[-1,1])y.push(new i.BoxGeometry(.86,.11,.15).translate(M*.5,1.035,0).rotateX((T+(M>0?.5:0))/22*Math.PI*2));o(sn(y),new l.MeshStandardMaterial({color:n.teeth,roughness:.95}))}if(e==="gear"){let y=[];for(let T=0;T<18;T++)y.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(T/18*Math.PI*2));o(sn(y),new l.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let m=96,v=new i.BoxGeometry(.34,.035,.42,3,1,4),R=v.attributes.position;for(let y=0;y<R.count;y++){let T=R.getZ(y),M=R.getX(y),c=1.028+R.getY(y)+Math.sin(M*23+T*17)*.004;R.setXYZ(y,M+Math.sin(T*19)*.03,Math.cos(T)*c,Math.sin(T)*c)}let g=new l.InstancedMesh(v,new l.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),m);g.count=0,g.frustumCulled=!1,r.add(g);let w=new l.Object3D,S=new i.Color,P=0;for(let y=0;y<m;y++)g.setColorAt(y,S.set(16777215));let d=new i.Matrix4,f=new i.Vector3,x=y=>br.some(T=>Math.abs(y-T)<.3)?.33:0,U=(y,T)=>{let M=Math.cos(y),c=Math.sin(y),E=0,N=(D,O)=>{E=Math.max(E,(D*c-O*M)*T+x(T+(D*M+O*c)*T))};for(let D=0;D<180;D++)N(Math.cos(D/90*Math.PI)*1.012,Math.sin(D/90*Math.PI)*1.012);for(let D of r.children){let O=D.geometry.attributes.position;if(D!==g)for(let X=0;X<O.count;X++)N(O.getY(X),O.getZ(X));else for(let X=0;X<g.count;X++){g.getMatrixAt(X,d);for(let H=0;H<O.count;H++)f.fromBufferAttribute(O,H).applyMatrix4(d),N(f.y,f.z)}}return E};return a.userData={spin:r,reach:U,clear(){P=0,g.count=0},stick(y,T,M,c=1){let E=P++%m;w.position.set(Math.max(-.8,Math.min(.8,T)),0,0),w.rotation.set(M,0,0),w.scale.set((.5+Math.random()*.9)*c,1+E%24*.0018,.7+Math.random()*.5),w.updateMatrix(),g.setMatrixAt(E,w.matrix),g.setColorAt(E,S.set(y)),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.count=Math.min(m,P)}},a}var jt=Ht(Tr(),1),_i=Ht(pa(),1),Ut=Ht(ha(),1),yr=Ht(la(),1),Is=Ht(Cs(),1),Us=Ht(Ps(),1),Cp=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0},{top:1869532,low:11855607,haze:12577012,sun:16774364,sunP:[.5,.62,.3],ramp:15983558,ground:16774104,rock:0,kind:"beach",cloud:.4,hemi:15005439,bounce:14206874,near:300,far:2100,dust:16773071,slick:[4182766,.8,.02],balls:"beach",legs:16183266},{top:262927,low:3807854,haze:657440,sun:16773852,sunP:[.6,.55,.35],ramp:13226222,ground:0,rock:9077928,kind:"space",cloud:0,hemi:11187455,bounce:3826360,near:500,far:2600,night:!0,space:!0,dust:11187967,slick:[6160234,.85,.05],balls:"asteroid",legs:0,lit:[1.35,2.6]},{top:15001316,low:14606815,haze:14212315,sun:16777215,sunP:[.3,.9,.25],ramp:11451852,ground:0,rock:0,kind:"market",cloud:0,hemi:16777215,bounce:11844027,near:300,far:1600,dust:15921906,slick:[16645627,.97,.12],balls:"orange",legs:10135220,lit:[2,.75]},{top:15332346,low:16183266,haze:15131868,sun:16773334,sunP:[.62,.7,.15],ramp:16751164,ground:0,rock:0,kind:"bedroom",cloud:0,hemi:16775406,bounce:13215354,near:420,far:2300,dust:15787220,slick:[16732058,.82,.04],balls:"marble",legs:16763194,lit:[1.9,2.3]}],Nt=(e,n)=>new l.MeshLambertMaterial({color:e,...n}),ot=e=>sn(e.map(n=>n.index?n.toNonIndexed():n)),ga=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);if(night>1.5){vec2 p=v.xy/(abs(v.z)+.55);float f=n(p*2.2+7.)*.5+n(p*4.9)*.3+n(p*11.)*.2,e=n(p*1.6-3.)*.55+n(p*5.3+1.)*.3+n(p*12.)*.15;vec3 k=top+low*smoothstep(.45,.85,f)*1.5+vec3(.02,.2,.34)*smoothstep(.5,.85,e);for(int i=0;i<2;i++){float g=i==0?120.:260.;vec2 q=p*g,j=floor(q);float w=h(j+float(i)*17.);if(w>.985)k+=smoothstep(.42,.0,length(fract(q)-.5))*(.4+60.*(w-.985))*mix(vec3(1.),vec3(.65,.8,1.),h(j+3.));}float s2=max(0.,dot(v,dir));k+=sun*(pow(s2,900.)*5.+pow(s2,30.)*.35);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
return;}vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function Lp(e,n,t,a){let r=(L,k,ae)=>{let me=[],ce=[],Ie=[],$e=L[0].length;L.forEach((Ue,Je)=>Ue.forEach((je,Mt)=>{if(me.push(...je),ce.push(...k?k(Mt,Je):[0,0]),Je&&Mt){let ft=(Je-1)*$e+Mt-1,bt=ft+1,tt=ft+$e,Tt=tt+1;ae?Ie.push(ft,tt,bt,bt,tt,Tt):Ie.push(ft,bt,tt,bt,Tt,tt)}}));let re=new i.BufferGeometry;return re.setAttribute("position",new i.Float32BufferAttribute(me,3)),re.setAttribute("uv",new i.Float32BufferAttribute(ce,2)),re.setIndex(Ie),re.computeVertexNormals(),re},o=(L,k,ae=0)=>[e.cx(k)+L,e.yAt(k)+e.slant(k)*L+ae,-k],u=e.L.mix,m=e.L.ramp,v=e.own,R={stairs:[0,t.night?7306192:t.snow?8369372:14717018],rainbow:[16730955,16751150,16766510,5230922,3126527,5925887,12602367],ski:[16777215,3117055],bolt:[16765466,16751135],broken:[9080984]},g={ski:[[16777215,15745130],[16777215,3127402]],bolt:[[5951999,3832831],[16747216,12606207]]},w=e.steps.length>0&&m!=="zigzag",S=L=>L.coat??(L.coat=((u&&L.pal?g[L.k]?.[L.pal-1]:null)??R[L.k]).map(k=>L.k==="stairs"?k?P(k):U:L.k==="broken"?new l.MeshLambertMaterial({map:Ut.tex.lot,color:14672874}):new l.MeshLambertMaterial({map:Ut.tex.ramp,color:k}))),P=L=>new l.MeshLambertMaterial({map:Ut.tex.ramp,color:new i.Color(t.ramp).multiply(new i.Color(L))}),d,f,x=L=>{let k=v(L);return!u||L<60||L>e.len-190?U:k.k==="water"?d??(d=new l.MeshLambertMaterial({map:Ut.tex.ramp,color:3982578})):k.tone?f??(f=P(R.stairs[1])):U},U=new l.MeshLambertMaterial({map:Ut.tex.ramp,color:m==="water"?3982578:t.ramp}),y=Nt(3881532,{side:i.DoubleSide}),T=Nt(2895411),M=Nt(2303274,{side:i.DoubleSide}),c=[],E=[],N=[],D=[],O=[],X=[],H=[],W=[],V=[],Z=[],G=[],Q=L=>{let k=e.shape(L),ae=[];for(let me=9;me>0;me--)ae.push(-k.flat-k.wall*me/9);if(k.mid)for(let me of[-k.flat,-(k.flat+k.mid)/2,...[-4,-3,-2,-1,0,1,2,3,4].map(ce=>k.mid*ce/4),(k.flat+k.mid)/2,k.flat])ae.push(me);else for(let me=-3;me<=3;me++)ae.push(k.flat*me/3);for(let me=1;me<=9;me++)ae.push(k.flat+k.wall*me/9);return{s:k,E:k.edge,top:(0,jt.wallY)(k.edge,k),us:ae,W:me=>(0,jt.wallY)(Math.max(-k.edge,Math.min(k.edge,me)),k)}},K=0;for(let L of e.pieces){let k=L.a+(L.a>0?.001:0),ae=[],me=[],ce=[],Ie=0,$e=re=>{if(!Ie)return;let Ue=new i.Mesh(ot(ae),re??U);Ue.receiveShadow=!0,n.add(Ue,new i.Mesh(ot(me),y)),ce.length&&re?.map!==Ut.tex.lot&&n.add(new i.Mesh(ot(ce),T)),ae=[],me=[],ce=[],Ie=0};for(let re of e.runs(k,L.b,3)){let Ue=e.tread(re[0]),Je=Ue.k,je=v(re[0]),Mt=Je==="broken",ft=Je==="zigzag"&&Ue.bank,bt=[0];for(let C=1;C<re.length;C++)(C-bt.at(-1)>=40||u&&C<re.length-1&&x(re[C])!==x(re[C-1]))&&bt.push(C);bt.at(-1)!==re.length-1&&bt.push(re.length-1);let tt=re[0],Tt=re.at(-1),mt=re.map(Q),Kt=mt.map(({us:C,W:ze})=>{let Ce=[0];for(let Se=1;Se<C.length;Se++)Ce.push(Ce[Se-1]+Math.hypot(C[Se]-C[Se-1],ze(C[Se])-ze(C[Se-1])));return Ce});if(ft){let C=Math.sign(ft),{us:ze,W:Ce,E:Se,top:oe}=mt[0],qe=h=>e.yAt(h)-Math.abs(ft)*(Se+1.2)-1.5,pe=[-Se-1.2,...ze,Se+1.2],Pe=h=>Ce(h),b=(h,B,ie)=>[e.cx(B)+h,ie,-B];V.push(r(re.map(h=>ze.map(B=>o(B,h,Pe(B)))),(h,B)=>[Kt[B][h]/16,re[B]/16])),W.push(r([Tt-1.1,Tt].map(h=>ze.map(B=>o(B,h,Pe(B)+.06)))));for(let h of[-1,1])Z.push(r(re.map(B=>[o(h*Se,B,oe),o(h*(Se+1.2),B,oe)]),(B,ie)=>[re[ie]/12,.1+B*.1],h<0));for(let h of[-1,1])Z.push(r(re.map(B=>[o(h*(Se+1.2),B,oe),b(h*(Se+1.2),B,qe(B))]),(B,ie)=>[re[ie]/12,B*(h===C?.9:.3)],h<0));for(let h of[tt,Tt])Z.push(r([pe.map(B=>o(B,h,Pe(B))),pe.map(B=>b(B,h,qe(h)))],(B,ie)=>[pe[B]/12,ie*.6],h===tt));continue}for(let C=1;C<bt.length;C++){let ze=bt[C-1],Ce=re.slice(ze,bt[C]+1),Se=mt.slice(ze,bt[C]+1);Ie+=Ce.length,ae.push(r(Ce.map((qe,pe)=>Se[pe].us.map(Pe=>o(Pe,qe,Se[pe].W(Pe)))),(qe,pe)=>[Kt[ze+pe][qe]/16,Ce[pe]/16]),...[-1,1].map(qe=>r(Ce.map((pe,Pe)=>[o(qe*Se[Pe].E,pe,Se[Pe].top),o(qe*(Se[Pe].E+1.6),pe,Se[Pe].top)]),(pe,Pe)=>[pe*.1,Ce[Pe]/16],qe<0))),me.push(...[-1,1].map(qe=>r(Ce.map((pe,Pe)=>[o(qe*(Se[Pe].E+1.6),pe,Se[Pe].top),o(qe*(Se[Pe].E+1.6),pe,-2.4)]),null,qe<0)),r(Ce.map((qe,pe)=>[o(-Se[pe].E-1.6,qe,-2.4),o(Se[pe].E+1.6,qe,-2.4)]),null,!0));let oe=(qe,pe)=>o(qe*(Se[pe].E+1),Ce[pe],Se[pe].top);for(let qe of[-1,1]){for(let pe=ze?1:0;pe<Ce.length;pe++)if((ze+pe)%2===0||Ce[pe]===L.b){let Pe=oe(qe,pe);ce.push(new i.BoxGeometry(.24,1.8,.24).translate(Pe[0],Pe[1]+.85,Pe[2]))}for(let pe=1;pe<Ce.length;pe++)for(let Pe of[.8,1.6]){let b=oe(qe,pe-1),h=oe(qe,pe),B=h[0]-b[0],ie=h[1]-b[1],ne=h[2]-b[2],he=Math.hypot(B,ie,ne);ce.push(new i.BoxGeometry(.14,.26,he).rotateX(Math.asin(-ie/-he)*1).rotateY(Math.atan2(-B,-ne)).translate((b[0]+h[0])/2,(b[1]+h[1])/2+Pe,(b[2]+h[2])/2))}}u&&!Je?$e(x((Ce[0]+Ce.at(-1))/2)):Ie>=40&&!w&&$e()}if(w){let C=Je&&S(je);$e(C?C[K++%C.length]:U)}for(let C of u?u.secs.filter(ze=>ze.k==="water"):m==="water"?[{a:60,b:e.len-190}]:[]){let ze=re.map((Se,oe)=>oe).filter(Se=>re[Se]>C.a+4&&re[Se]<C.b-15),Ce=mt[0].us.map((Se,oe)=>oe).filter(Se=>Se>3&&Se<mt[0].us.length-4);ze.length>1&&c.push(r(ze.map(Se=>Ce.map(oe=>o(mt[Se].us[oe],re[Se],mt[Se].W(mt[Se].us[oe])+.05))),(Se,oe)=>[Se/5,re[ze[oe]]/26]))}for(let C=0;C+2<re.length;C+=5)v(re[C]).k==="twister"&&(!u||re[C]>v(re[C]).a&&re[C+2]<v(re[C]).b)&&E.push(r([0,1,2].map(ze=>mt[C+ze].us.map(Ce=>o(Ce,re[C+ze],mt[C+ze].W(Ce)+.045)))));if(Mt){for(let C of[-1,1])N.push(r(re.map((ze,Ce)=>[o(C*12.2,ze,.05),o(C*12.7,ze,.05)])));for(let C=tt+3;C<Tt-6;C+=9)D.push(r([C,C+5].map(ze=>[o(-.35,ze,.05),o(.35,ze,.05)])));for(let C of[tt,Tt])for(let ze=-15;ze<=15;ze+=2.3){let Ce=Math.abs(Math.sin(ze*12.9+C*7.3)),Se=C===tt?-1:1,oe=o(ze,C+Se*.25,-.75-Ce*1.2);O.push(new i.BoxGeometry(1+Ce*1.5,.7+Ce*.9,.6+Ce*1.1).rotateY(Ce*3).rotateX(Ce*2).translate(...oe)),Ce>.35&&X.push(new l.CylinderGeometry(.1,.1,2.6+Ce*2,5).rotateX(Math.PI/2+(Ce-.6)*.9).translate(oe[0]+.8,oe[1]+.35,oe[2]-Se*1.4))}}let nn=(C,{us:ze,W:Ce,E:Se},oe)=>{let qe=[-Se-1.6,...ze,Se+1.6];return[qe.map(pe=>o(pe,C,Ce(pe)+oe)),qe]},on=[tt,Tt].map((C,ze)=>[C,mt[ze?mt.length-1:0]]);for(let[C,ze]of on){if(C===tt&&L.a<0&&tt===k)continue;let Ce=C===Tt&&Tt!==L.b?Math.max(2.4,e.steps.find(qe=>qe.d===C).drop+.4):2.4,[Se,oe]=nn(C,ze,.04);H.push(r([Se,oe.map(qe=>o(qe,C,-Ce))]))}tt===k&&L.a>0&&H.push(r([k,k+.7].map(C=>nn(C,mt[0],.05)[0]))),Tt===L.b?W.push(r([L.b-1.6,L.b].map(C=>{let ze=Q(C);return ze.us.map(Ce=>o(Ce,C,ze.W(Ce)+.06))}))):({broken:O,zigzag:W}[e.steps.find(C=>C.d===Tt).k??m]??G).push(r([Tt-1.3,Tt].map(C=>{let ze=mt.at(-1);return ze.us.map(Ce=>o(Ce,C,ze.W(Ce)+.06))})))}$e()}if(V.length){let L=new i.Mesh(ot(V),new l.MeshStandardMaterial({map:Ut.tex.ramp,color:t.night?11844848:15660024,metalness:.85,roughness:.32}));L.receiveShadow=!0;let k=new i.Mesh(ot(Z),new l.MeshLambertMaterial({map:Ut.tex.ramp,color:t.night?11569784:15252868,side:i.DoubleSide}));n.add(L,k)}if(G.length&&n.add(new i.Mesh(ot(G),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide}))),c.length){let L=Ut.tex.flow,k=new i.Mesh(ot(c),new l.MeshBasicMaterial({map:L,color:14678271,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:i.DoubleSide}));k.renderOrder=1,n.add(k),a.moves.push(ae=>{L.offset.y=-(ae*1.1)%1})}if(E.length&&n.add(new i.Mesh(ot(E),new l.MeshLambertMaterial({color:16726876,side:i.DoubleSide}))),N.length&&n.add(new i.Mesh(ot(N),new l.MeshLambertMaterial({color:16777215,side:i.DoubleSide})),new i.Mesh(ot(D),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})),new i.Mesh(ot(O),Nt(12170410,{side:i.DoubleSide})),new i.Mesh(ot(X),Nt(9062956))),e.gaps.some(L=>L.shape==="twin")){let L=e.gaps.slice(0,-1).map((k,ae)=>{let me=[];if(k.shape==="twin")for(let ce=k.end+55;ce<e.gaps[ae+1].d-55;ce+=4)me.push(ce);return me}).filter(k=>k.length>1).map(k=>r(k.map(ae=>[-.55,.55].map(me=>o(me,ae,(0,jt.wallY)(me,e.shape(ae))+.06)))));L.length&&n.add(new i.Mesh(ot(L),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})))}if(e.gaps.some(L=>L.shape==="tube")){let L=[16730911,16761370,1626080,16719784,4972570],k=L.map(()=>[]),ae=[],me=0;for(let ce of e.pieces)if(ce.s.R===11.2){let Ie=ce.s.edge+1.2,$e=(0,jt.wallY)(ce.s.edge,ce.s),re=[];for(let Ue=ce.a+3;Ue<ce.b-1;Ue+=13)re.push(Ue);for(let Ue of re)k[me++%5].push(new l.TorusGeometry(Ie,.5,6,26,Math.PI).translate(...o(0,Ue,$e)));for(let Ue=1;Ue<re.length;Ue++)for(let Je of[.22,.5,.78]){let je=o(Math.cos(Je*Math.PI)*Ie,re[Ue-1],$e+Math.sin(Je*Math.PI)*Ie),Mt=o(Math.cos(Je*Math.PI)*Ie,re[Ue],$e+Math.sin(Je*Math.PI)*Ie),ft=new i.Vector3(...Mt).sub(new i.Vector3(...je));ae.push(new l.CylinderGeometry(.13,.13,ft.length(),5).applyQuaternion(new l.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),ft.clone().normalize())).translate((je[0]+Mt[0])/2,(je[1]+Mt[1])/2,(je[2]+Mt[2])/2))}}k.forEach((ce,Ie)=>ce.length&&n.add(new i.Mesh(ot(ce),t.night?new l.MeshBasicMaterial({color:L[Ie]}):Nt(L[Ie],{emissive:L[Ie],emissiveIntensity:.35})))),ae.length&&n.add(new i.Mesh(ot(ae),T))}H.length&&n.add(new i.Mesh(ot(H),M)),W.length&&n.add(new i.Mesh(ot(W),Nt(16730911)));let Y=[];for(let L of e.gaps)for(let k=L.d-40;k<L.d-6;k+=11)for(let ae of[-1,1])Y.push(r([[o(0,k+4.4,.07),o(ae*5.2,k,.07)],[o(0,k+1.4,.07),o(ae*5.2,k-3,.07)]]));Y.length&&n.add(new i.Mesh(ot(Y),new l.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let ee=e.pads.map(L=>r([-3,-1,1,3].map(k=>[-1,-.33,.33,1].map(ae=>[L.x+ae*2.2,e.y(L.x+ae*2.2,L.d+k)+.09,-L.d-k])),(k,ae)=>[k/3,ae/3]));ee.length&&n.add(new i.Mesh(ot(ee),new l.MeshBasicMaterial({map:Ut.tex.pad,side:i.DoubleSide})));let ue=a.coins=new l.InstancedMesh(new l.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),Nt(16762394,{emissive:9067008}),Math.max(1,e.coins.length));ue.frustumCulled=!1,n.add(ue);let Xe=[];for(let L=e.len-jt.RUSH;L<e.len-12;L+=13)for(let k of[-1,1])Xe.push(r([[o(0,L+5,.07),o(k*6.5,L,.07)],[o(0,L+1.8,.07),o(k*6.5,L-3.2,.07)]]));n.add(new i.Mesh(ot(Xe),new l.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let L of e.kicks){let ae=[];for(let $e=0;$e<=8;$e++){let re=L.d+L.len*$e/8*.999;ae.push([-1,-.5,0,.5,1].map(Ue=>[L.x+Ue*L.hw,e.y(L.x+Ue*L.hw*.98,re+.001)+.03,-re]))}let me=$e=>[$e[0],e.yAt(-$e[2])-.4,$e[2]],ce=new i.Mesh(ot([r(ae),r([ae[8],ae[8].map(me)]),...[0,4].map($e=>r(ae.map(re=>[re[$e],me(re[$e])]),null,$e===0))]),Nt(16730911,{side:i.DoubleSide}));ce.receiveShadow=!0,ce.castShadow=!0,n.add(ce);let Ie=[];for(let $e=0;$e<3;$e++){let re=L.d+2.6+$e*2.6,Ue=Je=>e.y(L.x,re+Je)+.1;for(let Je of[-1,1])Ie.push(r([[[L.x,Ue(1.5),-re-1.5],[L.x+Je*2.2,Ue(0),-re]],[[L.x,Ue(.7),-re-.7],[L.x+Je*2.2,Ue(-.8),-re+.8]]]))}n.add(new i.Mesh(ot(Ie),new l.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function Pp(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let E=-160;E<=e.d1+950;E+=32)o.push(E);let s=a()*9,p=(E,N)=>{let D=Math.max(0,Math.abs(E)-45),O=Math.sin(E*.021+N*.013+s)*.5+Math.sin(E*.047-N*.029+s*2)*.3+Math.sin(N*.071+E*.09)*.2,X=Math.max(0,N-e.d1-90);return Math.min(D,200)*.17*(1+O)+(D>260?(t.night?20:150)*Math.min(1,(D-260)/60)*(.8+O*.5):0)+O*9+Math.min(1,X/700)*150*(.8+O*.6)},u=E=>e.yAt(Math.min(Math.max(E,0),e.len))-46-Math.max(0,E-e.len)*.03,m=(E,N)=>u(N)+p(E,N),v=[],R=[],g=new i.Color(t.ground),w=new i.Color(t.rock),S=new i.Color,P=(E,N)=>[E+e.cx(N),m(E,N),-N],d=(E,N,D)=>{v.push(...E,...N,...D);let O=N[0]-E[0],X=N[1]-E[1],H=N[2]-E[2],W=D[0]-E[0],V=D[1]-E[1],Z=D[2]-E[2],G=X*Z-H*V,Q=H*W-O*Z,K=O*V-X*W,Y=Math.abs(Q)/Math.hypot(G,Q,K);S.copy(w).lerp(g,Math.max(0,Math.min(1,(Y-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let ee=0;ee<3;ee++)R.push(S.r,S.g,S.b)};for(let E=0;E<o.length-1;E++)for(let N=0;N<r.length-1;N++){let D=P(r[N],o[E]),O=P(r[N+1],o[E]),X=P(r[N],o[E+1]),H=P(r[N+1],o[E+1]);d(D,O,X),d(O,H,X)}let f=new i.BufferGeometry;f.setAttribute("position",new i.Float32BufferAttribute(v,3)),f.setAttribute("color",new i.Float32BufferAttribute(R,3)),f.computeVertexNormals(),n.add(new i.Mesh(f,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let x=new l.Object3D,U=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,y=E=>{let N=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(E+a()**1.6*330),N]};if(t.kind==="tower"){let E=new i.BoxGeometry(1,1,1).translate(0,.5,0),N=new l.InstancedMesh(E,new l.MeshBasicMaterial({map:Ut.tex.win}),U),D=[];for(let O=0;O<U;O++){let[X,H]=y(48);x.position.set(X+e.cx(H),m(X,H)-6,-H),x.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),x.rotation.set(0,0,0),x.updateMatrix(),N.setMatrixAt(O,x.matrix),N.setColorAt(O,S.setHSL(.55+a()*.3,.35,.55+a()*.25)),D.push([x.position.x,x.position.y+x.scale.y,-H,x.scale.x,x.scale.z])}return N.frustumCulled=!1,n.add(N),D}let T=(E,N)=>{let D=E.index?E.toNonIndexed():E,O=D.attributes.position.count,X=new Float32Array(O*3);S.set(N);for(let H=0;H<O;H++)S.toArray(X,H*3);return D.setAttribute("color",new i.BufferAttribute(X,3)),D},M=t.kind==="pine"?sn([T(new l.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([E,N,D])=>[T(new l.ConeGeometry(E,N,7).translate(0,D,0),t.tree),...t.snow?[T(new l.ConeGeometry(E*.72,N*.66,7).translate(0,D+N*.2,0),16777215)]:[]])]):sn([T(new l.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),T(new l.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),T(new l.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),T(new l.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),T(new l.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),c=new l.InstancedMesh(M,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),U);for(let E=0;E<U;E++){let[N,D]=y(30),O=(t.kind==="pine"?1.1:.9)+a()*1.3;x.position.set(N+e.cx(D),m(N,D)-1,-D),x.rotation.set(0,a()*6,0),x.scale.set(O,O*(.85+a()*.5),O),x.updateMatrix(),c.setMatrixAt(E,x.matrix),c.setColorAt(E,S.setHSL(0,0,.72+a()*.28))}c.frustumCulled=!1,n.add(c)}function Dp(e){let n=new l.SphereGeometry(1,26,18).toNonIndexed(),t=n.attributes.position,a=[],r=new i.Color;for(let s=0;s<t.count;s+=3){let p=(t.getX(s)+t.getX(s+1)+t.getX(s+2))/3,u=(t.getY(s)+t.getY(s+1)+t.getY(s+2))/3,m=(t.getZ(s)+t.getZ(s+1)+t.getZ(s+2))/3,v=Math.atan2(m,p)/Math.PI+1;r.set(e==="beach"?Math.abs(u)>.96?16777215:[16726862,16777215,2068479,16777215,16761370,16777215][Math.floor(v*3)%6]:e==="orange"?u>.97?4164140:s/3%5?16747028:16087560:[1616127,737198,16777215,16732058][Math.floor((v*2+u*1.4+4)%4)]);for(let R=0;R<3;R++)r.toArray(a,a.length)}n.setAttribute("color",new i.Float32BufferAttribute(a,3));let o=new i.Mesh(n,e==="marble"?new l.MeshStandardMaterial({vertexColors:!0,roughness:.06,metalness:.15}):new l.MeshLambertMaterial({vertexColors:!0}));return e==="orange"&&o.add(new i.Mesh(ot([new l.CylinderGeometry(.05,.07,.22,6).translate(0,1.06,0),new l.SphereGeometry(.28,8,5).scale(1.3,.12,.7).translate(.3,1.08,0)]),Nt(4164140))),o}function Ip(e,n,t,a,r){let o=new i.Vector3;for(let s of e.L.hazards){let p=e.cx(s.d),u=e.yAt(s.d),m=new l.Group;if(m.userData.h=s,s.type==="slick"){let R=[],g=[],w=d=>{for(let f=0;f<34;f++){let x=f/34*Math.PI*2,U=d*(1+.1*Math.sin(x*3+s.d)+.07*Math.sin(x*7)),y=s.u+Math.cos(x)*s.hw*U,T=s.d+Math.sin(x)*s.hl*U;R.push(e.cx(T)+y,e.y(e.cx(T)+y,T)+.07,-T)}},S=[.02,.35,.65,.85,1];S.forEach(w);for(let d=0;d<S.length-1;d++)for(let f=0;f<34;f++){let x=d*34+f,U=d*34+(f+1)%34;g.push(x,U,x+34,U,U+34,x+34)}let P=new i.BufferGeometry;P.setAttribute("position",new i.Float32BufferAttribute(R,3)),P.setIndex(g),P.computeVertexNormals(),m.add(new i.Mesh(P,new l.MeshStandardMaterial({color:t.slick?.[0]??(t.snow?10478847:723986),roughness:t.slick?.[2]??.04,metalness:t.snow||t.slick?.1:.35,transparent:!0,opacity:t.slick?.[1]??(t.snow?.82:.93),side:i.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(s.type==="boulder"&&t.balls&&t.balls!=="asteroid"){let v=Dp(t.balls);v.scale.setScalar(s.r),v.castShadow=!0,m.add(v),r.moving=!0}else if(s.type==="boulder"){let v=new l.IcosahedronGeometry(1,t.snow?3:1),R=v.attributes.position;for(let w=0;w<R.count;w++){o.fromBufferAttribute(R,w);let S=t.snow?1:1+.13*Math.sin(o.x*5.1+o.y*7.3)+.09*Math.sin(o.z*8.7+o.x*3);R.setXYZ(w,o.x*S,o.y*S,o.z*S)}v.computeVertexNormals();let g=new i.Mesh(v,new l.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new i.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));g.scale.setScalar(s.r),g.castShadow=!0,t.snow&&g.add(new i.Mesh(ot([0,1,2,3,4,5,6].map(w=>new l.IcosahedronGeometry(.17,0).translate(...o.setFromSphericalCoords(.95,w*.8+.3,w*2.4).toArray()))),Nt(8360870))),m.add(g),r.moving=!0}else if(s.type==="ball"){let v=e.shape(s.d),R=v.edge+2.4,g=s.L+s.r+.3,w=(0,jt.wallY)(v.edge,v),S=new i.Mesh(ot([...[-1,1].flatMap(U=>[new i.BoxGeometry(.9,g-w+3,.9).translate(U*R,(g+w)/2-1.5,0),new i.BoxGeometry(.4,6.4,.4).rotateZ(U*.8).translate(U*(R-2.2),g-2.2,0)]),new i.BoxGeometry(R*2+1,1,1.1).translate(0,g,0),new i.BoxGeometry(1.8,.9,1.7).translate(0,g-.7,0)]),Nt(16757274));S.position.set(p,u,-s.d),n.add(S);let P=m.userData.swing=new l.Group,d=s.L;P.position.set(p,u+g,-s.d);let f=new i.Mesh(ot([new l.SphereGeometry(s.r,22,16),new l.CylinderGeometry(.5,.7,.8,10).translate(0,s.r+.1,0)]).translate(0,-d,0),new l.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),x=new i.Mesh(new l.CylinderGeometry(s.r*1.012,s.r*1.012,.6,24,1,!0).translate(0,-d,0),Nt(16726815));f.castShadow=!0,P.add(f,x,new i.Mesh(ot(Array.from({length:14},(U,y)=>new i.BoxGeometry(y%2?.34:.14,(d-s.r)/14+.05,y%2?.14:.34).translate(0,-(y+.5)*(d-s.r)/14,0))),Nt(2303533))),m.add(P)}else if(s.type==="magnet"){let v=e.shape(s.d),R=s.side*(v.flat+4.5),g=(0,jt.wallY)(v.flat+4.5,v)+11,w=s.side*(v.edge+2.2),S=new l.Group,P=new l.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),d=[-1,1].map(y=>new l.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,y*2.6,0)),f=[-1,1].map(y=>new l.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,y*2.6,0));S.add(new i.Mesh(ot([P,...d]),Nt(15736622)),new i.Mesh(ot(f),new l.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),S.children[0].castShadow=!0,S.position.set(p+R,u+g,-s.d),s.side<0&&(S.rotation.y=Math.PI),S.rotation.order="YZX",S.scale.setScalar(1.7),m.userData.magnet=S,n.add(new i.Mesh(ot([new i.BoxGeometry(1,g+6,1).translate(p+w,u+g/2,-s.d),new i.BoxGeometry(Math.abs(w-R),1,1).translate(p+(w+R)/2,u+g,-s.d)]),Nt(16757274)));let x=[];for(let y of[-17,-8.5,0,8.5])for(let T of[-4.5,0,4.5]){let M=(c,E)=>{let N=s.d+y+E;return[e.cx(N)+T+c*s.side,e.y(e.cx(N)+T+c*s.side,N)+.08,-N]};for(let c of[-1,1])for(let E of[[M(1.5,0),M(0,c*2),M(-1.1,c*2)],[M(1.5,0),M(-1.1,c*2),M(.4,0)]])x.push(...E.flat())}let U=new i.BufferGeometry;U.setAttribute("position",new i.Float32BufferAttribute(x,3)),U.computeVertexNormals(),n.add(new i.Mesh(U,new l.MeshBasicMaterial({color:16723790,side:i.DoubleSide}))),m.add(S)}n.add(m),r.hazards.push(m)}}var wr={},Up=e=>wr[e]??(wr[e]=(0,Ut.cv)(256,256,n=>{let t=yr.POWERS[e],a=(r,o)=>{n.fillStyle=o,n.beginPath(),n.arc(128,128,r,0,7),n.fill()};a(127,"#1b1d4d"),a(117,"#fff"),a(101,"#"+t.color.toString(16).padStart(6,"0")),n.globalAlpha=.3,n.fillStyle="#fff",n.beginPath(),n.ellipse(128,72,78,38,0,0,7),n.fill(),n.globalAlpha=1,n.translate(56,56),n.scale(3,3),n.lineJoin="round",n.lineWidth=5,n.strokeStyle="#1b1d4d";for(let[r]of t.art)n.stroke(new Path2D(r));for(let[r,o]of t.art)n.fillStyle=o,n.fill(new Path2D(r)),n.lineWidth=2,n.stroke(new Path2D(r))})),Ds,Np=()=>Ds??(Ds=(0,Ut.cv)(8,128,(e,n,t)=>{let a=e.createLinearGradient(0,0,0,t);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),e.fillStyle=a,e.fillRect(0,0,n,t)}));function Fp(e){let n=new l.Group,t=yr.POWERS[e.id].color,a=new l.Sprite(new l.SpriteMaterial({map:Up(e.id),transparent:!0,fog:!1})),r=new i.Mesh(new l.CylinderGeometry(1.8,1.8,24,24,1,!0).translate(0,12,0),new l.MeshBasicMaterial({color:t,map:Np(),transparent:!0,blending:i.AdditiveBlending,depthWrite:!1,side:i.DoubleSide,fog:!1})),o=[];for(let s=0;s<6;s++)o.push(new l.TorusGeometry(2.1,.22,6,6,.72).rotateX(Math.PI/2).rotateY(s*Math.PI/3));return a.renderOrder=7,r.renderOrder=6,n.add(a,r,new i.Mesh(ot(o).translate(0,.5,0),new l.MeshBasicMaterial({color:t,fog:!1}))),n}function Ns(e){let n=new l.Group,t=Cp[e.L.world],a=(0,_i.rng)(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[],moves:[]};Lp(e,n,t,r),Ip(e,n,t,a,r);let o=Us.PLACES[t.kind],s=o?o(e,n,t,a):null,p=o?[]:Pp(e,n,t,a);if(s&&r.moves.push(s),t.night&&r.moves.push((0,Is.lights)(e,n,p,t.space)),r.tick=d=>{for(let f of r.moves)f(d)},r.near=d=>{for(let[f,x,U,y]of n.userData.bands??[])f.visible=U>d&&x<d+y},t.legs!==0){let d=[];if(e.L.ramp==="broken")for(let f=0;f<e.steps.length-1;f++){let x=(e.steps[f].d+e.steps[f+1].d)/2;d.push(new i.BoxGeometry(9,100,5).translate(e.cx(x),e.yAt(x)-53.5,-x),new i.BoxGeometry(26,3,6).translate(e.cx(x),e.yAt(x)-6.5,-x))}for(let f=24;f<e.len;f+=48){if(e.gapAt(f)||e.slant(f)&&e.steps.length)continue;let x=e.shape(f).edge;for(let U of[-1,1])d.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(f)+U*(x-1),e.yAt(f)-46.5+Math.min(0,U*e.slant(f)*(x-1)),-f));d.push(new i.BoxGeometry(x*2,1.6,1.4).translate(e.cx(f),e.yAt(f)-14,-f))}for(let f=e.d0+14;f<e.d1;f+=48)for(let x of[-1,1])d.push(new i.BoxGeometry(3,90,3).translate(e.endX+x*(jt.DECK-4),e.deckY-47,-f));n.add(new i.Mesh(ot(d),Nt(t.legs??(t.night?4870008:8091504))))}let u=e.d1-e.d0,m=e.endX,v=e.deckY,R=new i.Mesh(new i.PlaneGeometry(jt.DECK*2+4,u).rotateX(-Math.PI/2).translate(m,v,-(e.d0+u/2)),Nt(16777215,{map:Ut.tex.lot}));{let d=R.geometry.attributes.uv;for(let f=0;f<4;f++)d.setXY(f,d.getX(f)*6,d.getY(f)*u/9)}R.receiveShadow=!0,n.add(R);let g=[];for(let d of[-1,1])g.push(new i.BoxGeometry(1.4,3,u).translate(m+d*(jt.DECK+1.3),v+.4,-(e.d0+u/2)));g.push(new i.BoxGeometry(jt.DECK*2+4,2.4,.6).translate(m,v-1.3,-e.d0)),n.add(new i.Mesh(ot(g),Nt(16730911)));let w=[new i.PlaneGeometry(jt.DECK*2,.3).rotateX(-Math.PI/2).translate(m,v+.03,4.6-e.row0)],S=ot([0,-1,1,-2,2].map(d=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(d*9,0,0)));for(let d=0;d<_i.ROWS;d++){let f=-(e.row0+d*e.rowGap+e.numAt+3);w.push(new i.PlaneGeometry(jt.DECK*2,.3).rotateX(-Math.PI/2).translate(m,v+.03,f));let x=new i.Mesh(S,new l.MeshBasicMaterial({map:(0,Ut.label)("x"+_i.MULT[d],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));x.position.set(m,v+.05,f+3),x.material.map.userData.keep=!1,r.nums.push(x.material),n.add(x)}n.add(new i.Mesh(ot(w),new l.MeshBasicMaterial({color:16777215})));let P=r.boss=new l.Group;{let d=new l.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),f=new i.Mesh(ot([new l.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new l.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),d),x=new i.Mesh(ot(br.map(T=>new l.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,T,0))),Nt(16730911));f.castShadow=!0;let U=new i.Mesh(new l.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new l.MeshBasicMaterial({map:(0,Ut.label)("x5","#14171c",256,128,null),transparent:!0}));U.material.map.userData.keep=!1,U.position.y=9.8;let y=U.clone();y.rotation.y=1.12,P.add(f,x,U,y),P.position.set(m,v,-(e.boss+7)),n.add(P)}r.ups=e.ups.map(d=>{let f=Fp(d);return f.position.set(d.x,d.y,-d.d),n.add(f),f});for(let d of e.L.walls){let f=e.cx(d.d)+d.u,x=new i.Mesh(new i.BoxGeometry(d.hw*2,d.h+2,1.3).translate(0,d.h/2-1,0),Nt(16777215,{map:d.steel?Ut.tex.steelgate:Ut.tex.brick}));d.amp&&n.add(new i.Mesh(ot([-.9,.9].map(y=>new i.BoxGeometry(26,.16,.22,1).translate(e.cx(d.d),e.yAt(d.d)+.08,y-d.d))),Nt(2895411))),x.castShadow=x.receiveShadow=!0,x.position.set(f,e.y(f,d.d),-d.d),x.rotation.z=Math.atan(e.slant(d.d)),n.add(x),r.walls.push(x)}return r.sign=(d,f,x,U,y=2.6)=>{let T=(0,Ut.label)(d+"T","#ffffff");T.userData.keep=!1;let M=new l.Sprite(new l.SpriteMaterial({map:T,depthTest:!1,transparent:!0,fog:!1}));return M.scale.set(y*2,y,1),M.position.set(f,x,-U),M.renderOrder=8,M.userData.need=d,n.add(M),r.signs.push(M),M},r}function _a(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var va=Ht(pa(),1),Pt=1382429,Ln=1780280,Lr=12831441,Cn=2830392,Ui=16774351,Ea=13832731,vt=-1,Ii=(e,n,t)=>e+(n-e)*t;function Op(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let p=[];for(let S=0;S<e.length-1;S++){let P=Math.max(1,Math.round((e[S+1][0]-e[S][0])/o));for(let d=0;d<P;d++)p.push(e[S].map((f,x)=>Ii(f,e[S+1][x],d/P)))}p.push(e.at(-1));let u=([S,P,d,f,x])=>{let U=d>P+.02,y=x*t,T=[[0,n],[f*.8,n],[f,n+.12],[f*1.015,Ii(n,P,.55)],[f*.985,P-.07],[f*.93,P]];return U?T.push([Ii(f*.93,x,.9),P+.015],[Ii(x,y,.5),Ii(P,d,.5)],[y,d-.07],[y*.9,d],[0,d+.02]):T.push([f*.8,P+.015],[f*.6,P+.025],[f*.4,P+.03],[f*.2,P+.035],[0,P+.04]),T.map(([M,c])=>[M,c,S]).concat(T.slice(1,-1).reverse().map(([M,c])=>[-M,c,S]))},m=p.map(u),v=m[0].length,R=[],g=[],w=(S,P,d,f)=>{R.push(...S,...P,...d),g.push(f,f,f)};for(let S=0;S<m.length-1;S++){let[P,d,f]=p[S],[x,U,y]=p[S+1],T=f>d+.3&&y>U+.3,M=Math.abs(y-f)/(x-P)>.32,c=(P+x)/2,E=Math.abs((c/a%1+1)%1-.5)<.13;for(let N=0;N<v;N++){let D=m[S][N],O=m[S][(N+1)%v],X=m[S+1][N],H=m[S+1][(N+1)%v],W=N<v/2?N:v-1-N,V=vt;W===0||W===1?V=Pt:W>=6&&M&&(f>d+.02||y>U+.02)?V=(W>=8||T,Ln):(W===6||W===7)&&T&&!E&&c<r?V=Ln:s&&W>=6&&c>s&&!T&&(V=Pt),w(D,O,X,V),w(O,H,X,V)}}for(let[S,P]of[[0,0],[m.length-1,1]]){let d=m[S],f=[0,(d[0][1]+d[10][1])/2,d[0][2]];for(let x=0;x<v;x++){let U=d[x],y=d[(x+1)%v];P?w(f,U,y,vt):w(f,y,U,vt)}}return{pos:R,col:g}}var Fs=()=>({geos:[],cols:[]}),gt=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},ye=(e,n,t,a,r,o,s,p,u=1,m=1,v=1)=>gt(e,new i.BoxGeometry(t,a,r,u,m,v).translate(o,s,p),n),Mn=(e,n,t)=>{let{pos:a,col:r}=Op(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(Ko(s,.6)),e.cols.push(r)};function Wn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:p=.42}){for(let u of[-1,1]){ye(e,Ui,n*.46,.13,.08,u*n*.66,a-.13,-t+.01),ye(e,Ea,n*.44,.14,.08,u*n*.68,r-.16,t-.01);for(let m of s)ye(e,Pt,.02,o-p,.03,u*(n*1.012),(o+p)/2,m);ye(e,vt,.2,.14,.12,u*(n+.1),o+.08,(s[0]??-.6)+.08);for(let m of s.slice(1))ye(e,Cn,.03,.04,.2,u*n*1.02,o-.15,m-.2)}ye(e,Cn,n*1,.16,.1,0,a-.32,-t-.01,4);for(let u of[-t,t])ye(e,Pt,n*1.9,.16,.14,0,.38,u,6);ye(e,15921902,.5,.12,.03,0,.42,t+.08),ye(e,15921902,.5,.12,.03,0,.42,-t-.08)}function fn(e,n,t,a,r,o=.24){for(let s of r)for(let p of[-1,1])n.at.push([p*t,a,s]),n.r=a,gt(e,new l.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(p*(t-.005),a+.03,s),Pt),gt(n,new l.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(p*(t-o/2+.05),a,s),Pt),gt(n,new l.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(p*(t+.06),a,s),Lr)}var Hp={hatch(e,n){Mn(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),Wn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),fn(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){Mn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Wn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),fn(e,n,.98,.35,[-1.45,1.4])},sport(e,n){Mn(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),Wn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),ye(e,Pt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])ye(e,Pt,.06,.26,.2,t*.62,.97,2.05);fn(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){Mn(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),Wn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])ye(e,Cn,.06,.06,2.1,t*.7,1.86,.65,1,1,6);fn(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){Mn(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),Wn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])ye(e,vt,.1,.2,2,t*.97,1.22,1.62,1,1,7);ye(e,vt,2,.2,.1,0,1.22,2.6,6),fn(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){Mn(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),Wn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])ye(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);fn(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){Mn(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),Wn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),fn(e,n,1,.36,[-3.1,3.05])},bus(e,n){Mn(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),ye(e,Ln,2.3,1.25,.05,0,2,-5.22,5,3),ye(e,Ln,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])ye(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),ye(e,Ui,.4,.2,.06,t*.9,.85,-5.22),ye(e,Ea,.3,.3,.06,t*1,1,5.22),ye(e,Pt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])ye(e,Pt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])ye(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);fn(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){Mn(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),ye(e,Pt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>gt(e,new l.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])ye(e,16756736,.03,.62,.62,a*1.1,1.85,0),ye(e,Ui,.36,.16,.06,a*.8,.95,-4.43),ye(e,Ea,.3,.16,.06,a*.8,.8,4.3);fn(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){Mn(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),ye(e,Pt,1.6,.4,7.4,0,1.1,.1,4,1,18),ye(e,vt,3.1,1.5,5.2,0,2.3,1.45,8,4,14),ye(e,vt,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])ye(e,Cn,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);ye(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])ye(e,Ui,.4,.2,.06,t*1,1.3,-4.02),ye(e,Ea,.3,.2,.06,t*1.1,1.4,4.08);fn(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){Mn(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),Wn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])ye(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),ye(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);ye(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),fn(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let a of[-1,1]){ye(e,Pt,.8,1,6.4,a*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)ye(e,Cn,.1,.5,.6,a*1.7,.55,-2.1+r*.95)}ye(e,Cn,2,.4,3,0,1.15,.4,4,1,6),ye(e,vt,3,1.4,3.4,0,2,1.4,7,3,8),ye(e,Pt,2.6,.3,1.2,0,2.8,2.3,5,1,3),ye(e,Ln,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),ye(e,vt,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(a,r,o,s,p,u,m)=>{let v=Math.hypot(u-s,m-p);gt(e,new i.BoxGeometry(r,o,v,2,2,Math.ceil(v/.45)).rotateX(Math.atan2(u-s,-(m-p))).translate(.6,(s+u)/2,(p+m)/2),a)};t(vt,.55,.6,2.2,-.2,3.7,-2.5),t(vt,.45,.5,3.75,-2.4,1.3,-4),t(Lr,.2,.2,2.9,-.2,3.2,-2),ye(e,Cn,1.7,.9,.9,.6,.75,-4,4,3,3);for(let a=0;a<4;a++)ye(e,Lr,.2,.3,.3,.6-.66+a*.44,.3,-4.45)},wagon(e,n){ye(e,Pt,2.2,.35,9,0,.95,0,4,1,20),ye(e,vt,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let a of[-1,1])ye(e,Cn,.08,1.8,.14,a*1.53,2.05,-3.9+t*1.11,1,4);ye(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),fn(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){ye(e,Pt,2.4,.45,10.6,0,.95,0,4,1,24),ye(e,vt,2.5,1.9,6.6,0,2.1,1.9,6,4,16),ye(e,vt,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),ye(e,Pt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),ye(e,Ln,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){ye(e,Ln,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),ye(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let a=0;a<5;a++)ye(e,Cn,.05,.8,.8,t*1.26,2.4,-.4+a*1.15)}ye(e,vt,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),ye(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),ye(e,Ui,.7,.4,.08,0,2.2,-5.18,2),ye(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])gt(e,new l.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),Pt);fn(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(a,r,o,s,p,u)=>gt(e,new l.CylinderGeometry(r,a,o,16,Math.max(2,Math.round(o/.45))).rotateX(-Math.PI/2).translate(0,s,p),u);t(1.15,1.15,6.4,1.9,0,vt),t(1.15,.45,1.6,1.86,-4,vt),t(.45,.12,.5,1.84,-5.05,Pt),t(.45,1.15,2.9,2.05,4.6,vt),ye(e,Ln,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let a of[-1,1]){gt(e,new i.BoxGeometry(4.4,.18,1.9,12,1,5).translate(a*3,0,0).rotateY(-a*.32).translate(0,1.45,.3),14673388),ye(e,16726832,.12,.7,1,a*5.05,1.75,2,1,2,2),gt(e,new i.BoxGeometry(2,.14,1.1,6,1,3).translate(a*1.1,2.5,5.2),14673388),gt(e,new l.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(a*2.4,.95,.2),16726832),gt(e,new l.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(a*2.4,.95,-.78),Pt);for(let r=0;r<9;r++)ye(e,Ln,.05,.28,.3,a*1.14,2.1,-2.6+r*.66);ye(e,16726832,.04,.16,6.2,a*1.15,1.72,0,1,1,14)}gt(e,new i.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[a,r]of[[0,-3],[-1.3,1],[1.3,1]])ye(e,Pt,.14,.7,.14,a,.7,r),n.at.push([a,.32,r]),n.r=.32,gt(n,new l.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(a,.32,r),Pt)},barrel(e){let n=(t,a,r,o,s=1)=>gt(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.14,2.9,1.47,vt,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,Cn);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let a=t/6*Math.PI*2;gt(e,new i.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(a),6481436)}for(let t=0;t<5;t++){let a=t*1.3+.4,r=.4+t*.37%.8;gt(e,new i.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(a),6481436)}},melon(e){let n=new l.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,p=Math.floor((Math.atan2(s,o)/Math.PI+1)*7)%2?1863212:6539583;a.push(p,p,p)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(a),gt(e,new l.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,a,r,o,s=1)=>gt(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,vt,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,vt);for(let t=0;t<6;t++){let a=.3+t*.43%.9;gt(e,new i.BoxGeometry(.3,a,.08,1,2).translate(0,2.44-a/2,1.23).rotateY(t*1.05),vt)}gt(e,new l.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},sweet(e){let n=new l.SphereGeometry(1,24,14).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=Math.atan2((t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3),p=Math.floor((s/Math.PI+1)*4+o*1.2+8)%2?vt:16777215;a.push(p,p,p)}n.scale(1.05,1.05,1.05).translate(0,1.07,0),e.geos.push(n),e.cols.push(a);for(let r of[-1,1])gt(e,new l.CylinderGeometry(.95,.16,.75,12,2,!0).rotateZ(-r*Math.PI/2).translate(r*1.36,1.07,0),vt),gt(e,new l.CylinderGeometry(.93,.1,.7,12,2).rotateZ(-r*Math.PI/2).translate(r*1.33,1.07,0),16771572)},lolly(e){gt(e,new l.CylinderGeometry(.13,.13,2.2,8,5).translate(0,1.1,0),16643818);let n=new l.CylinderGeometry(1.45,1.45,.6,30,1).toNonIndexed().rotateX(Math.PI/2);gt(e,n,vt);for(let t of[-1,1])for(let a=0;a<26;a++){let r=a/26*13,o=.12+a/26*1.2;gt(e,new i.BoxGeometry(.12+o*.36,.24,.08).rotateZ(r+Math.PI/2+.12).translate(Math.cos(r)*o,Math.sin(r)*o,t*.31),16777215)}for(let t of e.geos.slice(1))t.translate(0,2.85,0)},drop(e){gt(e,new l.CylinderGeometry(.82,1.32,1.5,18,4).translate(0,.78,0),vt),gt(e,new l.SphereGeometry(.82,18,6,0,7,0,Math.PI/2).translate(0,1.52,0),vt);for(let n=0;n<46;n++){let t=n*2.4,a=n*.618%1,r=.15+a*2,o=r<1.53?1.32-(r-.03)/1.5*.5:Math.sqrt(Math.max(0,.67-(r-1.52)**2));gt(e,new i.BoxGeometry(.15,.15,.15).rotateY(t).translate(Math.cos(t)*o,r,Math.sin(t)*o),16777215)}},loo(e){ye(e,vt,2.1,3,2.1,0,1.6,0,6,7,6),ye(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),ye(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),ye(e,Pt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])gt(e,new i.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),gt(e,new l.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),vt),gt(e,new i.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),Pt)}},Os={},Cr={},Bp=new i.Color,Gp=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function Vp(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],p=[],u=[];for(let g=0;g<t.count;g++){let w=t.getX(g),S=t.getY(g),P=t.getZ(g),d=`${Math.round(w*500)},${Math.round(S*500)},${Math.round(P*500)},${n[g]}`,f=r.get(d);f==null&&(r.set(d,f=u.length),s.push(w,S,P),p.push(0,0,0),u.push(n[g])),p[f*3]+=a.getX(g),p[f*3+1]+=a.getY(g),p[f*3+2]+=a.getZ(g),o[g]=f}let m=u.length,v=new Float32Array(m*3),R=new Float32Array(m);for(let g=0;g<m;g++){let[w,S,P]=[0,1,2].map(x=>Math.round(s[g*3+x]*20)/20),d=s[g*3+1];for(let x=0;x<3;x++)v[g*3+x]=Gp(w,S,P,x+1);R[g]=.04+d*.13+(v[g*3+1]+1)*.045*Math.min(1.6,d);let f=Math.hypot(p[g*3],p[g*3+1],p[g*3+2])||1;for(let x=0;x<3;x++)p[g*3+x]/=f}return{pos:new Float32Array(s),N:v,flat:R,paint:u,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(p,3)}}function xa(e,n){let t=e+n;if(Cr[t])return Cr[t];let a=Os[e];if(!a){let s=Fs(),p=Fs();p.at=[],Hp[e](s,p);let u=va.KINDS[e].big??1,m=sn([...s.geos,...p.geos]).scale(u,u,u);for(let R of p.at)R.forEach((g,w)=>R[w]=g*u);p.r*=u;let v=[...s.cols.flat(),...p.cols.flat()];a=Os[e]={geo:m,cols:v,body:s.cols.flat().length,soft:Vp(m,v),wheels:{at:p.at,r:p.r}}}let r=new i.BufferGeometry,o=s=>{let p=new Float32Array(s.length*3);return s.forEach((u,m)=>Bp.set(u===vt?n:u).toArray(p,m*3)),new i.BufferAttribute(p,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new l.Sphere(new i.Vector3(0,va.KINDS[e].h/2,0),va.KINDS[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},Cr[t]=r}var Un=new i.Vector3,Nn=new i.Vector3,Fn=new i.Vector3,Ma=new l.Quaternion,Sa={},Pr=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function vi(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,p=(Sa[o]??(Sa[o]=[])).pop();if(!p){let u=new i.BufferGeometry,m=new i.BufferAttribute(new Float32Array(r.pos.length),3);m.setUsage(l.DynamicDrawUsage),u.setAttribute("position",m),u.setAttribute("normal",r.normal),u.setIndex(r.index),u.boundingSphere=a.boundingSphere.clone(),u.boundingSphere.radius+=3,p={g:u,cap:new Float32Array(r.flat.length)}}p.g.setAttribute("color",s),p.g.attributes.position.array.set(r.pos),p.g.attributes.position.needsUpdate=!0,p.g.setDrawRange(0,1/0),p.cap.fill(99),t.src=a,t.soft=p,t.cap=p.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=p.g,e.material=n}function Ni(e){let n=e.userData;n.cap&&(Sa[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var Hs=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function Bs(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,p=r.N,u=r.flat,m=a.cap,v=e.geometry.attributes.position.array,R=m.length,{R:g,W:w}=n,S=g*g;Ma.copy(e.quaternion).invert(),Un.copy(n.p).sub(e.position).applyQuaternion(Ma),Nn.copy(n.axis).applyQuaternion(Ma),Fn.copy(n.fwd).applyQuaternion(Ma);let P=Un.y-g,d=Pr(1.6-P),f=Math.abs(Fn.x)*o.hw+Math.abs(Fn.z)*o.hl,x=Un.x*Fn.x+Un.z*Fn.z,U=-x,y=Math.sqrt(.6*g),T=a.bite=Math.max(a.bite,d*Math.max(0,Math.min(1,(y+.9-U+f)/(2*f+.9)))),M=a.c.state===1;M&&U+f<.4&&(a.slam||(a.hold=[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z]),a.slam=Math.min(1,a.slam+t/.15));let[c,E,N]=a.slam?a.hold:[Nn.x,Nn.z,Un.x*Nn.x+Un.z*Nn.z],D=a.slam*a.slam,O=.85/(1+o.w*.22)*Pr(T*3)*d,X=Math.sin(O),H=Math.cos(O),W=(o.hl>4?.95:.55)*Pr(T*1.5-.15)*(1-D),V=Math.sin(W),Z=Math.cos(W);for(let G=0,Q=0;G<R;G++,Q+=3){let K=s[Q],Y=s[Q+1],ee=s[Q+2],ue=K*Fn.x+ee*Fn.z-x,Xe=K*c+ee*E-N,L=Math.abs(Xe)-w,k=u[G],ae=Y,me=0,ce=0;if(ue>y){let Ue=ue-y;ae=Y*H+Ue*X,me=Ue*(H-1)-Y*X}L>0&&W>0&&(ce=Math.max(L*(Z-1)-ae*V,.05*Y-L)*Math.sign(Xe),ae=ae*Z+L*V);let Ie=ue+me-.35;if(Ie<g&&Ie>-g){let Ue=Ie<=0?P:Un.y-Math.sqrt(S-Ie*Ie);L>0&&(Ue+=L*2.4),Ue<k&&(Ue=k),Ue<m[G]&&(m[G]=Ue)}if(D&&m[G]>k){let Ue=k+(Math.max(Y,k)-k)*(1-D);Ue<m[G]&&(m[G]=Ue)}ae>m[G]&&(ae=m[G]);let $e=Y>.15&&ae<Y?1-ae/Y:0,re=.3*$e+me;ue<0&&ue>-2.6&&M&&(ae+=.45*$e*Math.sin(-ue*1.208)*d),v[Q]=K*(1+.22*$e)+p[Q]*.15*$e+Fn.x*re+c*ce,v[Q+1]=ae,v[Q+2]=ee*(1+.15*$e)+p[Q+2]*.15*$e+Fn.z*re+E*ce}return e.geometry.attributes.position.needsUpdate=!0,U<-f-2.7&&(a.slam===1||!M)&&(a.out=!0),U}function Gs(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function Ta(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let p=0,u=0;p<s;p++,u+=3){let m=n*(t?Math.max(.35,1+t*r[u]):1);r[u]=r[u]*(1-.1*m)+o[u]*.17*m,r[u+1]=r[u+1]*(1-.2*m)+o[u+1]*.15*m,r[u+2]=r[u+2]*(1-.07*m)+o[u+2]*.17*m}e.geometry.attributes.position.needsUpdate=!0}function Vs(e){let t=new l.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),p=(V,Z,G)=>{let Q=new l.InstancedBufferAttribute(Z,G);return Q.setUsage(l.DynamicDrawUsage),t.setAttribute(V,Q),Q},u=p("ip",r,4),m=p("ic",o,4),v=p("ix",s,2);t.instanceCount=420;let R=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));R.frustumCulled=!1,R.renderOrder=5,e.add(R);let g=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),w=0,S=260,P=new l.InstancedMesh(new i.BoxGeometry(.07,.07,1),new l.MeshBasicMaterial({toneMapped:!1}),S);P.frustumCulled=!1,e.add(P);let d=Array.from({length:S},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),f=0,x=new l.Object3D,U=new i.Color,y=new i.Vector3;for(let V=0;V<S;V++)P.setColorAt(V,U.set(16777215));let T=new i.BoxGeometry(1,.07,.8,4,1,3),M=T.attributes.position;for(let V=0;V<M.count;V++){let Z=M.getX(V),G=M.getZ(V);M.setY(V,M.getY(V)+.16*Math.sin(Z*4+G*3)+.1*Math.cos(G*7))}let c=new l.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),E=V=>new l.MeshStandardMaterial({metalness:.3,roughness:.45,...V}),N=(V,Z,G,Q,K)=>{let Y=new l.InstancedMesh(V,Z,G);Y.frustumCulled=!1,Y.castShadow=!0,e.add(Y);for(let ee=0;ee<G;ee++)Y.setColorAt(ee,U.set(16777215));return{mesh:Y,rad:Q,bounce:K,i:0,a:Array.from({length:G},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new l.Euler,w:new i.Vector3,s:1}))}},D={wheel:N(c,E({color:2369582,roughness:.9}),60,.42,.62),plate:N(T,E({flatShading:!0}),130,.12,.35),glass:N(new l.TetrahedronGeometry(.16),E({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:N(new l.IcosahedronGeometry(.34,1),new l.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:N(new i.BoxGeometry(.9,.42,.5),E({metalness:0,roughness:.9}),110,.22,.3),coin:N(new l.CylinderGeometry(.62,.62,.16,16),E({color:16762394,emissive:9067008}),110,.1,.45)},O=V=>(Math.random()-.5)*2*V,X=new i.Matrix4().makeScale(0,0,0),H=!0,W={puff(V,Z,G,Q,K,Y,{to:ee=Y,add:ue=0,a:Xe=.8,up:L=0}={}){let k=g[w++%420];k.p.copy(V),k.v.copy(Z),k.life=k.max=G,k.s=Q,k.g=K,k.c.set(Y),k.c2.set(ee),k.add=ue,k.a=Xe,k.up=L,k.r=Math.random()*6},spark(V,Z,G,Q,K=16760906){for(let Y=0;Y<Z;Y++){let ee=d[f%S];ee.p.copy(V),ee.v.set(O(1),Math.random()*.9,O(1)).normalize().multiplyScalar(G*(.3+Math.random()*.8)).add(Q),ee.life=.35+Math.random()*.5,P.setColorAt(f%S,U.set(K)),f++}P.instanceColor.needsUpdate=!0},junk(V,Z,G,Q,K,Y=1,ee=2.4){let ue=D[V],Xe=ue.i++%ue.a.length,L=ue.a[Xe];L.p.copy(Z),L.v.set(G.x+O(Q),G.y+Math.random()*Q,G.z+O(Q)),L.w.set(O(14),O(10),O(14)),L.r.set(O(3),O(3),O(3)),L.life=ee,L.s=Y,K!=null&&(ue.mesh.setColorAt(Xe,U.set(K)),ue.mesh.instanceColor.needsUpdate=!0)},fire(V,Z,G=1){let Q=new i.Vector3;for(let K=0;K<9*G;K++)y.set(O(6),4+Math.random()*9,O(6)).addScaledVector(Z,.75),Q.set(O(2.6*G),Math.random()*2,O(2.6*G)).add(V),W.puff(Q,y,1+Math.random()*.9,1.6*G,4.5*G,5722187,{to:10130574,a:.32,up:3});for(let K=0;K<18*G;K++)y.set(O(1),Math.random()*1.1,O(1)).normalize(),Q.copy(y).multiplyScalar(Math.random()*1.7*G).add(V),y.multiplyScalar(5+Math.random()*12).add(Z),W.puff(Q,y,.4+Math.random()*.5,1.2*G,2.6*G,K%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(V,Z,G){let Q=!1;for(let Y=0;Y<420;Y++){let ee=g[Y];if(ee.life>0){Q=!0,ee.life-=V;let ue=Math.max(0,ee.life/ee.max);ee.v.multiplyScalar(Math.exp(-1.8*V)),ee.v.y+=ee.up*V,ee.p.addScaledVector(ee.v,V),U.copy(ee.c2).lerp(ee.c,ue),r[Y*4]=ee.p.x,r[Y*4+1]=ee.p.y,r[Y*4+2]=ee.p.z,r[Y*4+3]=ee.s+ee.g*(1-ue),o[Y*4]=U.r,o[Y*4+1]=U.g,o[Y*4+2]=U.b,o[Y*4+3]=ee.a*Math.min(1,ue*2),s[Y*2]=ee.r+(1-ue),s[Y*2+1]=ee.add}else r[Y*4+3]=0}(Q||H)&&(u.needsUpdate=m.needsUpdate=v.needsUpdate=!0),H=Q;let K=!1;for(let Y=0;Y<S;Y++){let ee=d[Y];ee.life>0?(ee.on=!0,ee.life-=V,ee.v.y-=24*V,ee.p.addScaledVector(ee.v,V),x.position.copy(ee.p),x.lookAt(y.copy(ee.p).add(ee.v)),x.scale.set(1,1,Math.min(1.6,ee.v.length()*.035)),x.updateMatrix(),P.setMatrixAt(Y,x.matrix),K=!0):ee.on!==!1&&(ee.on=!1,P.setMatrixAt(Y,X),K=!0)}K&&(P.instanceMatrix.needsUpdate=!0);for(let Y in D){let ee=D[Y],ue=!1;for(let Xe=0;Xe<ee.a.length;Xe++){let L=ee.a[Xe];if(L.life>0){L.on=ue=!0,L.life-=V,L.v.y-=26*V,L.p.addScaledVector(L.v,V),L.r.x+=L.w.x*V,L.r.y+=L.w.y*V,L.r.z+=L.w.z*V;let k=Z.y(L.p.x,-L.p.z);k!=null&&L.p.y<k+ee.rad*L.s&&L.p.y>k-6&&(L.p.y=k+ee.rad*L.s,L.v.y<0&&(L.v.y*=-ee.bounce),L.v.x*=.86,L.v.z*=.86,L.w.multiplyScalar(.72),Math.abs(L.v.y)<1.2&&(L.v.y=0,L.r.x*=.7,L.r.z*=.7)),x.position.copy(L.p),x.rotation.copy(L.r),x.scale.setScalar(L.s*Math.min(1,L.life*2.5)*Math.max(0,Math.min(1,(L.p.distanceTo(G)-5)/7))),x.updateMatrix(),ee.mesh.setMatrixAt(Xe,x.matrix)}else L.on!==!1&&(L.on=!1,ue=!0,ee.mesh.setMatrixAt(Xe,X))}ue&&(ee.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let V of g)V.life=0;for(let V of d)V.life=0;for(let V in D)for(let Z of D[V].a)Z.life=0}};return W}var Ei=90;function ks(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],a=[],r=[];t.forEach(([P,d])=>{for(let f=0;f<30;f++){let x=f/30*Math.PI*2,U=1+.13*Math.sin(x*3+1)+.1*Math.sin(x*5+2)+.08*Math.sin(x*8);a.push(Math.cos(x)*P*U,d,Math.sin(x)*P*U)}});for(let P=0;P<t.length-1;P++)for(let d=0;d<30;d++){let f=P*30+d,x=P*30+(d+1)%30;r.push(f,x,f+30,x,x+30,f+30)}let o=new i.BufferGeometry;o.setAttribute("position",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o.computeVertexNormals();let s=new l.InstancedMesh(o,new l.MeshStandardMaterial({roughness:.08,metalness:0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ei);s.frustumCulled=!1,s.receiveShadow=!0,e.add(s);let p=new l.Object3D,u=new i.Color,m=new l.Quaternion,v=new i.Vector3(0,1,0),R=new i.Matrix4().makeScale(0,0,0),g=Array.from({length:Ei},()=>({on:!1,p:new i.Vector3,n:new i.Vector3,flow:new i.Vector3})),w=0,S=!0;for(let P=0;P<Ei;P++)s.setMatrixAt(P,R),s.setColorAt(P,u.set(16777215));return{mesh:s,add(P,d,f,x,U,y,T,M=1,c=!1){let E=w++%Ei,N=g[E];N.on=!0,N.quick=c,N.t=c?9:0,N.p.set(P,d,f),N.n.set(x.x,x.y,x.z),N.flow.set(0,U,-1).normalize(),N.size=T,N.long=M,N.yaw=c?0:Math.random()*6.28,N.h=.7+Math.random()*.6,s.setColorAt(E,u.set(y)),s.instanceColor.needsUpdate=!0,c&&this.put(E,N)},put(P,d){let f=1-Math.exp(-7*d.t),x=Math.min(1,d.t/2.5),U=d.size*(.15+.7*f+.15*x);p.position.copy(d.p).addScaledVector(d.flow,d.quick?0:d.size*x*.5).addScaledVector(d.n,.05),p.quaternion.setFromUnitVectors(v,d.n).multiply(m.setFromAxisAngle(v,d.yaw)),p.scale.set(U,d.quick?.6:1+d.h*(1-x)*f,U*d.long),p.updateMatrix(),s.setMatrixAt(P,p.matrix),S=!0},update(P){for(let d=0;d<Ei;d++){let f=g[d];f.on&&f.t<2.5&&(f.t+=P,this.put(d,f))}S&&(s.instanceMatrix.needsUpdate=!0,S=!1)},clear(){for(let P=0;P<Ei;P++)g[P].on=!1,s.setMatrixAt(P,R);S=!0,w=0}}}var fe=e=>document.getElementById(e),Et=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),Jt=(e,n,t)=>Math.max(n,Math.min(t,e)),Ge=e=>(Math.random()-.5)*2*e,pn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),Ft=new na({canvas:fe("view"),antialias:!0,powerPreference:"high-performance"});Ft.shadowMap.enabled=!0;Ft.shadowMap.type=i.PCFShadowMap;Ft.toneMapping=i.NoToneMapping;var Lt=new l.Scene,ht=new i.PerspectiveCamera(60,1,.5,3200),Xr=new i.Mesh(new l.SphereGeometry(2900,32,20),ga);Lt.add(Xr);Lt.fog=new l.Fog(16777215,200,1500);var Aa=new l.HemisphereLight(16777215,16777215,1.5),hn=new l.DirectionalLight(16777215,3);hn.castShadow=!0;hn.shadow.mapSize.set(1024,1024);Object.assign(hn.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});hn.shadow.bias=-8e-4;hn.shadow.normalBias=.06;Lt.add(Aa,hn,hn.target);var qr=new l.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),tl=new l.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});qr.userData.keep=tl.userData.keep=!0;var Le={v:1,lv:1,coins:0,own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0,music:1},yt="load",Xi=!1,Rn=1,Dr=null,Be,st,A,Gt,Fe,Pn,Vi=0,nl=0,zs=0,Br=0,Dn=[],Gn=new Set,Xn=[],$n=0,pt=0,wa={x:0,v:0},Na={x:0,v:0},qi={x:0,v:0},il=0,Ct=0,Yr=0,Gr="",Vr=0,Ir=60,ya=0,Hn=0,Ws=0,Ca=0,Yi=Et(),Ze=Et(),oi=Et(0,-.2,-1),dn=Et(),On=Et(),Dt=Et(0,1,0),xe=Et(),Ae=Et(),mn=Et(),ct=Et(1,0,0),Ur=Et(0,0,-1),Si=Et(0,1,0),Bn=new l.Quaternion,Nr=new i.Matrix4,Sn=new l.Object3D,kp=ps(fe("view"),()=>{De.unlock(),yt==="ready"&&!tn&&!fe("loading")&&sl()}),qn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function Vn(e,n){let t=fe("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function Bt(e,n){if(!n&&Ct-Ws<.9)return;Ws=Ct;let t=fe("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function un(e){let n=e*(1+A.R*.25);Na.v=Math.min(42,Math.max(n,Na.v+n*.35)),qi.v=Math.min(3,Math.max(qi.v,e*.24))}function La(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function zp(e){let n=ga.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(xe.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.space?2:e.night?1:0,Lt.fog.color.set(e.haze),Lt.fog.near=e.near*2.4;{let o=Math.max(1,(Be.len+500)/2100);Lt.fog.far=e.far*1.6*o,ht.far=3200*o,Xr.scale.setScalar(o)}Aa.color.set(e.hemi),Aa.groundColor.set(e.bounce),Aa.intensity=e.lit?.[0]??(e.night?1.5:1.25),hn.color.set(e.sun),hn.intensity=e.lit?.[1]??(e.night?2.1:3.1);let t=new ci(Ft),a=new l.Scene,r=new i.Mesh(new l.SphereGeometry(50,32,20),ga);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),Dr?.dispose(),Dr=t.fromScene(a,.03),Lt.environment=Dr.texture,Lt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function $r(e){Rn=e,st&&(Lt.remove(st.group),_a(st.group)),Be=(0,js.makeTrack)((0,gn.level)(e)),st=Ns(Be),Lt.add(st.group),zp(st.K),kr(),Wp()}function Wp(){if(Be.ups.some(a=>a.id==="gold"))for(let a of new Set(A.cars.map(r=>r.kind)))xa(a,gn.GOLD);Yn.visible=!0;for(let a of Fa)a.visible=!0;let e=[...Dn,...st.walls,...st.signs];for(let a of st.ups)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});for(let a of st.hazards)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Pn.add(A.x,A.y,-A.d-12,{x:0,y:1,z:0},0,16777215,1),Pn.update(.1);for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Dn.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});Ft.render(Lt,ht);for(let a of t)vi(a,ki(a.userData.c)),a.castShadow=!0;Ft.render(Lt,ht);for(let a of t)Ni(a),a.material=a.userData.c.gold?za:qr;for(let a of e)a.frustumCulled=!0;Pn.clear(),Ki(0)}function al(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(Si,xe.set(n.n.x,n.n.y,n.n.z)).multiply(Bn.setFromAxisAngle(Si,n.yaw))}var Tn=null,Xp=sn([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),qp=new l.MeshLambertMaterial({vertexColors:!0}),Yp=new i.Matrix4().makeScale(0,0,0);function $p(){Tn=new l.InstancedMesh(Xp,qp,A.cars.length),Tn.frustumCulled=!1;for(let e of A.cars)Sn.position.set(e.x,e.y,-e.d),Sn.quaternion.setFromUnitVectors(Si,xe.set(e.n.x,e.n.y,e.n.z)).multiply(Bn.setFromAxisAngle(Si,e.yaw)),Sn.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),Sn.updateMatrix(),Tn.setMatrixAt(e.i,Sn.matrix),Tn.setColorAt(e.i,Kp.set(e.color)),e.far=!0;Sn.quaternion.identity(),Lt.add(Tn)}var Kp=new i.Color;function Zp(){Tn&&(Lt.remove(Tn),Tn.dispose(),Tn=null);for(let e of Dn)Lt.remove(e),Ni(e);Dn=[],Gn.clear(),Xn.length=0}var Fa=[],Yn=null,rl=new l.CylinderGeometry(1.07,1.07,2.1,40).rotateZ(Math.PI/2);rl.userData.keep=!0;function ka(){Gt&&(Lt.remove(Gt,...Fa),_a(Gt)),Gt=Ar(Le.roll),Yn=new i.Mesh(rl,new l.MeshBasicMaterial({transparent:!0,blending:i.AdditiveBlending,depthWrite:!1,toneMapped:!1})),Yn.visible=!1,Yn.renderOrder=4,Gt.add(Yn),Lt.add(Gt),Fa=ll.map(()=>{let e=new l.Group,n=new l.Group;e.add(n);for(let t of Gt.userData.spin.children)if(!t.isInstancedMesh){let a=new i.Mesh(t.geometry,t.material);a.castShadow=!0,n.add(a)}return e.userData.spin=n,e.visible=!1,Lt.add(e),e})}function kr(){Zp(),Fe.clear(),Pn.clear(),Vi=Br=0,Gt.userData.clear(),A=new Xt.Sim(Be,void 0),Le.heavy&&(A.tons+=Ba),yt="ready",Yr=Vr=0,$n=0,il=0,pt=0,ya=Hn=0;for(let n of[wa,Na,qi])n.x=n.v=0;for(let n of A.cars){let t=new i.Mesh(xa(n.kind,n.color),n.gold?za:qr);t.castShadow=!0,t.userData.c=n,al(t,n),t.visible=!1,Lt.add(t),Dn.push(t)}$p();for(let n of st.signs)st.group.remove(n),n.material.map.dispose(),n.material.dispose();st.signs.length=0;for(let n of A.walls)n.sign=st.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d),n.sign.userData.wall=n;for(let n of A.hazards)n.need&&(n.sign=st.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of st.hazards)n.visible=!0;for(let n of st.walls)n.visible=!0;for(let n of st.nums)n.color.set(16777215);st.boss.visible=!0,Yi.set(A.x,A.y,-A.d),Ze.copy(Yi),oi.set(0,-.16,-1),Ca=A.tons,vh(),fe("cheer").classList.remove("go"),fe("home").hidden=!1,fe("lv").hidden=fe("coins").hidden=fe("tons").hidden=!1,fe("tons").className=Bi?"home logo":"home",fe("logo").hidden=!Bi,fe("party").textContent="",fe("tb").innerHTML=Di(0,A.total),Pa=0,qn(fe("lv"),"Level "+Rn),Wa(),Qr(),hl(),Gr="",fe("pw").hidden=!0;let e=si.POWERS[Be.L.fresh];Vn(e?`New: ${e.name}!`:Bi&&Be.L.name||Be.L.tip,e?e.say:Bi&&Be.L.name?Be.L.tip:Be.L.parts?Be.L.parts[0].toUpperCase()+Be.L.parts.slice(1):matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),e&&fe("hint").insertAdjacentHTML("afterbegin",fa(Be.L.fresh)),Jr(0,!0)}var za=new l.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),ol=new l.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),ki=e=>e.gold?ol:tl;za.userData.keep=ol.userData.keep=!0;var Bi=!0,Pa=0,zr=-9,Wa=()=>{delete fe("purse").dataset.to,qn(fe("purse"),pn(Le.coins))};function sl(){Bi=!1,fe("logo").hidden=!0,Le.heavy&&(Le.heavy=0,Zn()),yt="run",fe("home").hidden=!0,fe("tons").className="",Vn(""),De.tap(),A.v=17}var $t=e=>mn.set(A.vx*.5,0,-A.v*e),Xa=Et(),qa=Et(),en=Et(0,1,0),Qp={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},jp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},Oa=e=>Qp[e.kind]??0,ll=[-1,1],Jp=e=>e.by?A.twins[e.by>0?1:0].x:A.x;function Mi(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=Xa,p=qa,u=Jt((e.x-Jp(e))/A.W,-1,1);en.set(e.n.x,e.n.y,e.n.z);let m=Math.random(),v=(R,g,w,S)=>{for(let P=0;P<g;P++){m=(m+.382)%1;let d=m<.5+u*.35?1:-1;p.set(e.x,e.y,-e.d).addScaledVector(ct,d*A.W*(.85+Math.random()*.2)-u*A.W).addScaledVector(en,.3+Math.random()*e.K.h*.6),s.copy(ct).multiplyScalar(d*(5+Math.random()*9)*o).addScaledVector(en,(2.5+Math.random()*5.5)*o),s.z-=A.v*(.55+Math.random()*.3),s.x+=A.vx*.5,Fe.junk(R,p,s,1.5,R==="plate"&&P%4===3?2830392:w,S*(.6+Math.random()*.8))}};v("plate",n,e.color,r),v("glass",t,null,1+r*.5),v("brick",a,9068344,.8+r*.4)}function Xs(e,n=1){let t=Dn[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=Xa,s=qa;Hs(t);for(let p of a){s.fromArray(p).applyQuaternion(t.quaternion).add(t.position);let u=Math.sign(Ae.copy(s).sub(Ze).dot(ct))||1;o.copy(ct).multiplyScalar(u*(6+Math.random()*7)*n).addScaledVector(en.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=A.v*(.6+Math.random()*.25),Fe.junk("wheel",s,o,1.5,null,r/.42)}}var Kr=e=>st.K.snow?16777215:st.K.dust??e;function qs(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;Fe.puff(xe.set(e.x,e.y,-e.d).addScaledVector(ct,r*Math.min(A.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(en.set(e.n.x,e.n.y,e.n.z),.3),Ae.copy(ct).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(en,.8+Math.random()).add(mn.set(0,0,-A.v*.35)),.5,.9*t,2.6*t,Kr(12891030),{a:.3})}}function Da(e,n,t){for(let a of[-1,1])Fe.spark(xe.set(e.x,e.y,-e.d).addScaledVector(ct,a*Math.min(A.W,e.ex)).addScaledVector(en.set(e.n.x,e.n.y,e.n.z),.35),n,6,Ae.copy(ct).multiplyScalar(a*11).addScaledVector(en,4).add(mn.set(0,0,-A.v*.6)),t)}var cl=(e,n)=>{if(!e.by)for(let t=0;t<n;t++)Gt.userData.stick(t%5===4?2830392:e.color,(e.x-A.x)/A.W+Ge(Math.min(.75,e.ex/A.W*.8)),A.spin+Math.PI+Ge(.35),.8+e.K.w*.03)},eh=e=>{let n=2*Math.min(e.ex,A.W),t=(a,r)=>A.W+e.ex-Math.abs(e.x-a)>Xt.GRAZE*n&&r-A.R<e.y+e.K.h*.85;return(!e.prize||A.might>=e.K.need)&&(t(A.x,A.y)||A.twin>.5&&A.twins.some(a=>t(a.x,a.y)))};function th(e,n){if(e.K.goo)return;let t=Dn[e.i].userData,a=Oa(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(Mi(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),cl(e,2),Da(e,3),a>.5&&(un(4*a*r),qs(e,2,1+a*.6))):Mi(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,qs(e,a?6+a*6:2,1+a*.9),a>.5&&(un(11*a*r),De.slam(a)))}var fl=e=>e.K.goo===1?e.color:e.K.goo;function nh(e,n=1){let t=fl(e),a=Xa,r=qa;en.set(e.n.x,e.n.y,e.n.z);for(let s=0;s<15*n;s++){let p=s%2?1:-1,u=s%5===4;r.set(e.x,e.y,-e.d).addScaledVector(ct,p*e.ex*(.4+Math.random()*.8)).addScaledVector(en,.4+Math.random()*1.4),a.copy(ct).multiplyScalar(p*(u?2+Math.random()*3:6+Math.random()*11)).addScaledVector(en,u?11+Math.random()*6:3+Math.random()*6),a.z-=A.v*(.45+Math.random()*.4),Fe.junk("blob",r,a,1.5,t,.6+Math.random()**2*1.7)}for(let s=0;s<5;s++)Fe.puff(r.set(e.x+Ge(e.ex),e.y+.8,-e.d),a.copy(ct).multiplyScalar(Ge(9)).addScaledVector(en,2+Math.random()*3).add(mn.set(0,0,-A.v*.5)),.4,1,3,t,{a:.4});let o=Be.slope(e.d);Pn.add(e.x,e.y,-e.d,e.n,o,t,3.1+Math.random()*.9,1.15);for(let s=0;s<3;s++){let p=e.x+Ge(5.5),u=e.d+1+Ge(4),m=Be.y(p,u);m!=null&&Pn.add(p,m,-u,e.n,o,t,.5+Math.random()*.8)}nl=t,Vi=1.1}function Ys(e,n=1){if(e.K.crisp?De.crisp():De.splat(),!gn.SWEETS.includes(e.kind)){nh(e,n),n===1&&($s(e,6),Mi(e,{plate:e.K.crisp||e.kind==="melon"?4:2}));return}let t=Xa,a=qa;en.set(e.n.x,e.n.y,e.n.z);for(let r=0;r<22*n;r++){let o=r%2?1:-1;a.set(e.x,e.y,-e.d).addScaledVector(ct,o*e.ex*(.3+Math.random()*.8)).addScaledVector(en,.4+Math.random()*1.8),t.copy(ct).multiplyScalar(o*(4+Math.random()*11)).addScaledVector(en,4+Math.random()*9),t.z-=A.v*(.45+Math.random()*.4),Fe.junk(r%3?"brick":"glass",a,t,1.5,r%4===3?16777215:e.color,.45+Math.random()*.8)}for(let r=0;r<6;r++)Fe.puff(a.set(e.x+Ge(e.ex),e.y+.8,-e.d),t.copy(ct).multiplyScalar(Ge(9)).addScaledVector(en,2+Math.random()*3).add(mn.set(0,0,-A.v*.5)),.45,1,3,r%2?16777215:e.color,{a:.45});n===1&&$s(e,3)}var $s=(e,n)=>{for(let t=0;t<n;t++)Gt.userData.stick(fl(e),Jt((e.x-A.x)/A.W+Ge(.32),-.95,.95),A.spin+Math.PI+Ge(.9),1.1+Math.random()*.9)};function ih(e){if(Vi<=0||(Vi-=e,!A.ground||A.phase!=="run"||(zs+=A.v*e)<1.5))return;zs=0;let n=Jt(Vi/1.1,0,1),t=A.d-.6,a=Ze.x+Ge(A.W*.12),r=Be.y(a,t);if(r==null)return;let o=A.W*(.25+.65*n);Pn.add(a,r,-t,A.n,Be.slope(t),nl,o,(2.3+Math.random()*.8)/o,!0)}function Fr(e,n,t,a,r,o,s="brick"){let p=$t(o?.65:.4).clone();for(let u=0;u<40;u++)xe.set(e+Ge(a),n+Ge(a),t+Ge(a)),Ae.copy(p),Ae.x+=Math.sign(xe.x-A.x||1)*(5+Math.random()*9),Ae.y+=2+Math.random()*6,Fe.junk(s,xe,Ae,5,r[u%r.length],.7+Math.random()*1.1)}var ah={fire:.55,stomp:.4,gold:.5,vacuum:.42,triple:.25,rocket:.45,bolt:.45,grow:.3,meteor:.4},rh=(()=>{let e=[],n=(a,r)=>{let o=0,s=0,p=[];for(let u=0;u<=11;u++)p.push([o,s,-u/11]),o=u>9?0:Ge(.055),s=u>9?0:Ge(.055);for(let u=0;u<11;u++){let[m,v]=[p[u],p[u+1]],R=r?[0,a,0]:[a,0,0],g=(w,S)=>[w[0]+R[0]*S,w[1]+R[1]*S,w[2]];e.push(...g(m,-1),...g(m,1),...g(v,1),...g(m,-1),...g(v,1),...g(v,-1))}};n(.012,0),n(.012,1);let t=new i.BufferGeometry;return t.setAttribute("position",new i.Float32BufferAttribute(e,3)),t})(),oh=new l.MeshBasicMaterial({color:14220287,blending:i.AdditiveBlending,transparent:!0,depthWrite:!1,side:i.DoubleSide,toneMapped:!1,fog:!1}),Ha=[0,1,2,3].map(()=>{let e=new i.Mesh(rh,oh);return e.frustumCulled=e.visible=!1,e.renderOrder=6,e.userData.t=0,Lt.add(e),e}),sh=0,lh=new l.MeshStandardMaterial({color:4858902,emissive:16730640,emissiveIntensity:.9,roughness:.9,flatShading:!0}),dl=[0,1,2].map(()=>{let e=new i.Mesh(new l.IcosahedronGeometry(1.9,1),lh);return e.visible=!1,Lt.add(e),e});function ch(e){let n=Ha[sh++%4];Ae.set(e.x,e.y+e.K.h*.6,-e.d),xe.copy(Ae).add(mn.set(Ge(9),40,-6)),n.position.copy(xe),n.lookAt(mn.copy(xe).multiplyScalar(2).sub(Ae)),n.scale.set(1,1,1).multiplyScalar(xe.distanceTo(Ae)),n.rotateZ(Ge(3)),n.visible=!0,n.userData.t=.15,Fe.puff(Ae,mn.set(0,1,-A.v*.4),.16,4,5,13170943,{add:1,a:.9}),Fe.spark(Ae,9,13,$t(.5),12121343)}function fh(e){for(let n of Ha)n.visible&&(n.userData.t-=e)<=0&&(n.visible=!1);dl.forEach((n,t)=>{let a=A.rocks[t];if(n.visible=!!a,!a)return;let r=Math.max(0,a.t-(yt==="run"?$n:0))/.42;if(n.position.set(a.x+a.side*16*r,a.y+1+48*r,-a.d+14*r),n.rotation.set(Ct*9,Ct*7,0),e)for(let o=0;o<2;o++)Fe.puff(xe.copy(n.position).add(Ae.set(Ge(.8),Ge(.8),Ge(.8))),Ae.set(a.side*12,26,8),.34,2.6,1.6,o?16752688:16734736,{to:8002568,add:.8,a:.75})})}function dh(e){A.ups.forEach((r,o)=>{let s=st.ups[o],p=r.d-A.d;if(s.visible=!r.got&&p>-25&&p<340,!s.visible)return;let u=Jt(p/150,0,1);s.position.set(r.x,r.y,-r.d);let[m,v,R]=s.children;m.position.y=4.4+u*3+Math.sin(Ct*3.2)*.5,m.scale.setScalar((5.6+u*5.5)*(1+.06*Math.sin(Ct*6.4))),v.material.opacity=.42+.12*Math.sin(Ct*5),R.rotation.y=Ct*1.6});let n=Object.keys(A.pow)[0]??"",t=si.POWERS[n];if(Yn.visible=!!t,n!==Gr){Gr=n;let r=fe("pw");r.hidden=!t,t&&(r.style.setProperty("--c","#"+t.color.toString(16).padStart(6,"0")),r.firstElementChild.innerHTML=fa(n))}if(!t)return;let a=A.pow[n]-A.d;if(fe("pw").lastElementChild.firstElementChild.style.transform=`scaleX(${Jt(a/Math.max(1,A.pow[n]-Yr),0,1)})`,Yn.material.color.set(t.color),Yn.material.opacity=ah[n]*Jt(a/14,0,1)*(.8+.2*Math.sin(Ct*16)),!(!e||A.phase!=="run"))if(n==="fire")for(let r=0;r<3;r++){let o=Ge(1);Fe.puff(xe.copy(Ze).addScaledVector(ct,o*uh()).addScaledVector(Dt,A.R*(.2+Math.random()*.8)),Ae.set(Ge(2),3,-A.v*.5),.36,A.R*.75,A.R*.5,r%3?16734736:16756784,{to:11739146,add:.85,a:.7,up:5})}else if(n==="vacuum")for(let r=0;r<2;r++){let o=Math.random()<.5?-1:1,s=12+Math.random()*30;xe.copy(Ze).addScaledVector(ct,o*(8+Math.random()*8)).addScaledVector(oi,s),Fe.spark(xe,2,3,Ae.copy(ct).multiplyScalar(-o*30).addScaledVector(oi,A.v*.4),13081599)}else if(n==="rocket")for(let r of[-1,1])Fe.puff(xe.copy(Ze).addScaledVector(ct,r*A.W*1.05),Ae.set(r*2+Ge(1.5),Ge(1.5)+1,-A.v*.5),.34,A.R*.7,A.R*.5,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.75}),Math.random()<.6&&Fe.spark(xe,1,8,Ae,16760906);else n==="bolt"&&Math.random()<.5?Fe.spark(xe.copy(Ze).addScaledVector(ct,Ge(A.W)).addScaledVector(Dt,A.R*(.5+Math.random()*.5)),2,7,Ae.set(0,2,-A.v*.7),12121343):n==="grow"&&Math.random()<.6?Fe.puff(xe.copy(Ze).addScaledVector(ct,Ge(A.W)).addScaledVector(Dt,A.R*.6),Ae.set(Ge(2),3,-A.v*.4),.5,.8,1.8,15003391,{a:.5}):n==="gold"&&Math.random()<.5&&Fe.spark(xe.copy(Ze).addScaledVector(ct,Ge(A.W)).addScaledVector(Dt,A.R),2,6,Ae.set(0,4,-A.v*.5),16769658)}var uh=()=>A.W+A.off,Fi={};function ph(e){let n=Math.max(0,A.t-Xt.STEP+(yt==="ready"?Xt.STEP:$n));for(let t of A.hazards){let a=st.hazards[t.i],r=t.d-A.d,o=Math.abs(r)<t.reach;if(t.need){if(a.visible=!t.state&&r>-45,!a.visible){t.sign.visible=!1;continue}let s=(0,Xt.swing)(t,n);A.place(Object.assign(Fi,t),n),t.type==="ball"?a.userData.swing.rotation.z=Math.asin(s/t.L):(a.children[0].position.set(Fi.x,Fi.y,-t.d),a.children[0].rotation.z=-s/t.r),t.sign.position.set(Fi.x,Fi.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let s=a.userData.magnet,p=o&&yt==="run"?1:0;s.rotation.z=Math.sin(Ct*38)*.05*p,p&&e&&Math.random()<.7&&(xe.copy(Ze).addScaledVector(ct,t.side*A.W),Ae.copy(s.position).sub(xe),Fe.spark(xe,2,5,mn.copy(Ae).multiplyScalar(1.6).add($t(.9)),10473727))}}for(let t of A.walls)if(t.amp&&!t.state){let a=Be.cx(t.d)+(0,Xt.swing)(t,n);st.walls[t.i].position.x=a,t.sign.position.x=a}}function hh(e){let n=e.c,t=n&&Dn[n.i];if(e.type==="boost")De.boost(e.f),Bt(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),pt=.2+e.f*.4;else if(e.type==="coin")De.coin(e.n),Fe.spark(xe.set(e.o.x,e.o.y,-e.o.d),4,7,$t(.8),16767050);else if(e.type==="pad")De.pad(),pt=Math.max(pt,.35),Fe.spark(xe.copy(Ze).addScaledVector(Dt,-A.R+.2),16,14,$t(.7),7323903);else if(e.type==="strip")De.pad();else if(e.type==="slick")De.slip(),Bt(st.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")De.magnet(),Bt("Magnet!",!0),pt=Math.max(pt,.3);else if(e.type==="slam")De.blast(e.n),pt=Math.max(pt,e.wave?.5:.7),e.wave?(Or(e.r,4063090,15138793,2472010),un(6)):(Or(e.r,16766042,16777215,16758154),e.n>2&&Bt(`Slam! ${e.n} cars`,!0));else if(e.type==="power"){let a=si.POWERS[e.o.id];De.power(e.plus>0),Bt(a.name+"!",!0),un(13),pt=Math.max(pt,.9),Yr=A.d,Or(A.W+13,a.color,16777215,a.color),Fe.spark(Ze,34,20,$t(.85),a.color),e.plus>0&&(qi.v=-3,ua(fe("tn").parentElement))}else if(e.type==="spent"){De.spent();for(let a=0;a<8;a++)Fe.puff(xe.copy(Ze).addScaledVector(ct,Ge(A.W)),Ae.set(Ge(6),4,-A.v*.4),.5,1,3,si.POWERS[e.id].color,{a:.4})}else if(e.type==="zap")ch(e.c);else if(e.type==="impact"){De.bang(.7),pt=Math.max(pt,.8),Fe.fire(xe.set(e.o.x,e.o.y,-e.o.d),$t(.5).clone(),1.3),Fe.spark(xe,16,22,$t(.45));for(let a=0;a<8;a++)Fe.junk("brick",xe,Et(Ge(12),9+Math.random()*8,-A.v*.6),3,a%2?4858902:16734736,1+Math.random())}else if(e.type==="gild")t.userData.cap||(t.geometry=xa(n.kind,gn.GOLD),t.material=za),t.visible&&Fe.spark(xe.set(n.x,n.y+1.5,-n.d),3,7,Et(0,4,0),16769658);else if(e.type==="blaze")Ct>Vr&&(Vr=Ct+.12,Fe.fire(xe.set(n.x,n.y+1,-n.d),$t(.62).clone(),.85),De.bang(.5),pt=Math.max(pt,.6));else if(e.type==="smash"){let a=e.h;if(e.ok){if(a.type==="ball")Fr(a.x,a.y,-a.d,a.r,[3817289,16726815,2303533,5857388],!0,"plate"),De.wall(),De.clang();else{Fr(a.x,a.y,-a.d,a.r,st.K.snow?[16777215,15135999,13625079]:{beach:[16726862,16777215,2068479,16761370],orange:[16747028,16757575,16773328],marble:[1616127,16777215,16732058,737198],asteroid:[9077928,6972552,11183300]}[st.K.balls]??[9209208,7301213,10985360],!0),De.rock();for(let r=0;r<10;r++)Fe.puff(xe.set(a.x+Ge(2),a.y+Ge(1.5),-a.d),Ae.set(Ge(7),3,-A.v*.5),.7,1.8,4.5,Kr(12891030),{a:.6})}un(9),pt=Math.max(pt,.6),Bt(a.type==="ball"?"Wrecked it!":"Smash!",!0)}else De.bonk(),pt=1,Bt("Too heavy!",!0),Fe.spark(xe.copy(Ze).lerp(Ae.set(a.x,a.y,-a.d),.5),30,20,$t(.4))}else if(e.type==="crush"&&n.K.goo)vi(t,ki(n)),t.visible=!0,Gn.add(t),Ys(n),un(4.5),Bt(n.kind==="loo"?"Eww!":n.K.crisp?"Crunch!":"Splat!"),e.combo%10===0&&Bt(e.combo+" in a row!",!0);else if(e.type==="crush"){vi(t,ki(n)),t.visible=!0,Gn.add(t);let a=Oa(n),r=n.ramp&&e.combo%10===0;if(De.crush(n.K.w,e.combo,a),un(n.ramp?3.2+n.K.w*.2+a*10:2),Xs(n,1+a*.3),Da(n,3+Math.round(a*9)),cl(n,3+Math.round(a*6)),Mi(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold){A.has("gold")||(Bt("Gold car!",!0),un(7)),Da(n,9,16767050);for(let o=0;o<4;o++){let s=o%2?1:-1;Fe.junk("coin",xe.set(n.x,n.y+1,-n.d).addScaledVector(ct,s*n.ex),Ae.set(s*(5+Math.random()*8),8+Math.random()*6,-A.v*.75),2,null,.8+Math.random()*.5)}}else if(a>.5&&n.ramp){let o=n.prize&&A.cars.filter(s=>s.prize===n.prize&&(s.state===1||s.state===2)).length;Bt(o?o+(n.kind==="dump"?o>1?" trucks!":" truck!":o>1?" buses!":" bus!"):jp[n.kind]??"Boom!",!0)}else r&&(Bt(e.combo+" in a row!",!0),un(7),Da(n,12,16767050),Mi(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&Ys(n,.6),vi(t,ki(n)),Gn.delete(t),t.visible=!0,Ta(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(A.x-n.x)*.5),Xn.push({m:t,c:n,v:Et(n.fl.x,n.fl.y,-n.fl.d),w:Et(Ge(5)-3,Ge(3),-n.fl.x*.4+Ge(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.why==="zap"&&(De.zap(),Ta(t,.9),pt=Math.max(pt,.25)),e.type==="bonk"?(De.bonk(),pt=.6,Bt("Too heavy!",!0),Fe.spark(xe.copy(Ze),30,20,$t(.4))):(e.why==="clip"&&(De.clip(),pt=Math.max(pt,.35),Fe.spark(t.position,14,16,$t(.6))),Xs(n),Mi(n,{plate:2,glass:4}));else if(e.type==="boom")De.bang(),pt=1.3,xe.set(e.x,e.y,-e.d),Fe.fire(xe,$t(.55).clone(),1.8),Fe.spark(xe,40,28,$t(.5)),Bt("Boom!",!0);else if(e.type==="wall"){let a=e.w;if(st.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?De.wall():De.bonk(),pt=e.ok?.8:1.1,a.steel){e.ok&&De.clang(),Fr(a.x,a.y+a.h/2,-a.d,a.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),Fe.spark(xe.copy(Ze),26,20,$t(.6)),Bt(e.ok?"Smash!":"Too heavy!",!0);return}let r=$t(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)xe.set(a.x+Ge(a.hw),a.y+Math.random()*a.h,-a.d),Ae.copy(r),e.ok&&(Ae.x+=(xe.x<A.x?-1:1)*(6+Math.random()*8)),Fe.junk("brick",xe,Ae,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)Fe.puff(xe.set(a.x+Ge(a.hw),a.y+Math.random()*3,-a.d),Ae.set(Ge(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Bt(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){De.land(e.hit),e.step&&(un(5+e.hit*.45),zr=Ct),pt=Math.max(pt,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;Fe.puff(xe.set(Ze.x+Math.cos(r)*A.W,A.y-A.R+.4,Ze.z+Math.sin(r)*A.R),Ae.set(Math.cos(r)*9,1.5,Math.sin(r)*9-A.v*.4),.7,1.4,4,14274496,{a:.5})}Fe.spark(xe.set(Ze.x,A.y-A.R+.2,Ze.z),18,16,$t(.6))}else if(e.type==="launch")Vn("");else if(e.type==="row")st.nums[e.r-1].color.set(16761370),De.row(e.r),Bt("x"+e.mult,!0),pt=Math.max(pt,.4);else if(e.type==="stop")De.row(e.r),Bt("x"+e.mult+"!",!0);else if(e.type==="tease"){De.tease();let a=A.edge;for(let r=0;r<2;r++)a=Gt.userData.reach(A.spin+(Be.boss-A.miss-a-A.d)/A.R,A.R);A.reach=a}else e.type==="short"?(De.short(),Bt((0,Xt.inches)(e.m)+" short!",!0)):e.type==="jackpot"?mh():e.type==="over"&&De.win(e.r.stars)}function Or(e,n,t,a){for(let r=0;r<26;r++){let o=r/26*6.283,s=Ze.x+Math.cos(o)*A.W,p=Ze.z+Math.sin(o)*A.R;Ae.set(Math.cos(o)*e*2.6,1.2,Math.sin(o)*e*2.6-A.v*.55),Fe.puff(xe.set(s,A.y-A.R+.5,p),Ae,.55,1.3,3.4,r%2?n:t,{to:a,a:.6,add:.3})}}function mh(){st.boss.visible=!1;let e=Be.endX,n=Be.deckY,t=-Be.boss-7,a=16761370;for(let r=0;r<230;r++){let o=r*2.4,s=Math.random(),p=Math.cos(o),u=Math.sin(o),m=r<110;xe.set(e+p*(m?5*s:7),n+1+Math.random()*13,t+u*(m?5*s:7)),Ae.set(p*(6+s*15),7+Math.random()*15,u*9-A.v*.5),m?Fe.junk("coin",xe,Ae,4,null,.8+s*.7,7):Fe.junk("plate",xe,Ae,4,r%5?a:16730911,1.2+s*1.9,5)}for(let r=0;r<40;r++)Ae.set(Ge(16),4+Math.random()*10,Ge(10)-A.v*.4),Fe.puff(xe.set(e+Ge(5),n+Math.random()*12,t+Ge(5)),Ae,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)Fe.spark(xe.set(e,n+3+r*3,t),40,34,$t(.4),16767050);for(let r=0;r<12;r++)Pn.add(e+Ge(r&&10),n,t+Ge(r&&9),Si,0,a,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)Gt.userData.stick(a,Ge(.95),A.spin+Ge(3.1),1.5);De.jackpot(),un(16),pt=1.4,Bt("Jackpot! x5",!0)}function gh(){yt="end";let e=A.result,n=Le.stars[Rn]??0,t=Le.coins;Le.coins+=e.paid,e.stars>n&&(Le.stars[Rn]=e.stars),e.stars&&Rn>=Le.lv&&(Le.lv=Rn+1),e.paid>Le.best&&(Le.best=e.paid,ln.score(e.paid)),Zn(),Vn("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;$a(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Di(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.wide?"You rolled past the barrel! Steer into it next time":e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*(0,Xt.perfect)(Be.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot||e.wide?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${xn.speed}${Math.round((A.endV||A.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${(0,Xt.inches)(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}${Kn()?`<span class="prize${$i()?" can":""}">${gi}${$i()?"Chest ready!":`${pn(Le.coins)} / ${pn(qt.CHEST)}`}</span>`:""}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${pn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&Ya()?`<button class="btn ad" data-a="double">${xn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&da(e.jackpot?110:e.stars*18),Sr(fe("won"),e.paid,pn),e.paid&&ul(t,Le.coins)}function ul(e,n){Sr(fe("purse"),n,pn,e,1300),gs(document.querySelector(".pay .coin"),t=>{ua(fe("coins")),t%2===0&&De.coin(t/2)})}var Zn=()=>{Le.t=Date.now(),ln.save(Le)},Ba=20,pl=0,Ia=!1,Wr=!1,Hr=!1,Ya=()=>ln.hasAds()&&performance.now()>=pl;async function Zr(e,n,t){if(Ia)return;Ia=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await ln.rewardAd(e)}catch{pl=performance.now()+9e4}Ia=!1,r?(Wr=!0,t(),Zn(),De.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function Ks(e){if(Hr)return;Hr=!0;let n=Wr||Ia||!ln.hasAds()||Rn===1&&Le.lv<=2;Wr=!1,fe("fade").classList.add("on"),n||await Promise.race([ln.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!Xi&&++a>15&&(clearInterval(r),t())},100)})]),Hr=!1,_l(e)}function hl(){let e=fe("heavy");e.hidden=!(Le.lv>1&&(Le.heavy||Ya())),e.disabled=!!Le.heavy,e.innerHTML=Le.heavy?`<span>+${Ba} tons<br>this run</span>`:`${xn.film}<span>Watch ad:<br>+${Ba} tons</span>`}fe("heavy").onclick=()=>{De.unlock(),De.tap(),Zr("heavy-start",fe("heavy"),()=>{Le.heavy=1,yt==="ready"&&(A.tons+=Ba,Fe.spark(Ze,30,14,Et(0,5,0)),pt=.5,hl())})};function _h(e){let n=A.result;Zr("double-coins",e,()=>{let t=Le.coins;Le.coins+=n.paid,ul(t,Le.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${pn(n.paid)} coins added</span>`)})}var tn="";function $a(e,n,t="result"){let a=fe("sheet");tn=t,fe("party").textContent="",fe("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,fe("home").hidden=!0,fe("tons").hidden=!0,Vn(""),a.style.animation="none",a.offsetWidth,a.style.animation="",fe("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function vh(){fe("sheet").hidden=!0,tn=""}var Kn=()=>qt.ROLLS.length-Le.own.length,$i=()=>Math.min(Kn(),(Le.won||0)+Math.floor(Le.coins/qt.CHEST));function Qr(){let e=fe("chest"),n=$i();e.className=n?"btn can":"btn",e.disabled=!Kn(),e.innerHTML=Kn()?`${gi}<span><b>Mystery chest</b><span class="bar"><i style="width:${Math.min(100,Le.coins/qt.CHEST*100)}%"></i><em>${n>1?n+" chests to open!":n?"Tap to open!":`${pn(Le.coins)} / ${pn(qt.CHEST)}`}</em></span></span>${n?'<i class="new"></i>':""}`:`${gi}<span><b>You found every roll!</b><small>All ${qt.ROLLS.length} are in your collection</small></span>`;let t=fe("chestad");t.hidden=!Kn()||n>0||!Ya(),t.disabled=!1,t.innerHTML=`${xn.film}<span>Watch ad<br>to open</span>`}var ml=e=>Zr("open-chest",e,()=>{Le.won=(Le.won||0)+1,tn==="chest"||yt==="ready"&&!tn?jr():Qr()});fe("chestad").onclick=()=>{De.unlock(),De.tap(),ml(fe("chestad"))};fe("chest").onclick=()=>{De.unlock(),$i()?jr():(De.no(),Vn(`${pn(qt.CHEST-Le.coins)} more coins to go`,fe("chestad").hidden?"Each chest hides a new roll":"Or watch an ad to open one now"))};var Ua=null;function jr(){let e=(0,qt.surprise)(Le.own),[n]=qt.TIERS[e.tier];Le.won?Le.won--:Le.coins-=qt.CHEST,Le.own.push(e.id),Le.roll=e.id,Zn(),Wa(),De.shake(),$a("Mystery chest",`<button id="box" aria-label="Open the chest"><i class="rays"></i>${gi}<span class="out"></span></button><p class="name" aria-live="polite">What is inside?</p><p class="tier">&nbsp;</p><div class="row" style="visibility:hidden">${$i()?'<button class="btn yellow" data-a="chest">Open another</button>':Kn()&&Ya()?`<button class="btn ad" data-a="adchest">${xn.film}<span>Watch ad:<br>1 more</span></button>`:""}<button class="btn green main" data-a="close">Roll it!</button></div>`,"chest"),setTimeout(()=>Ga(e.id),250);let t=setTimeout(()=>Ua?.(),matchMedia("(prefers-reduced-motion: reduce)").matches?0:1150);Ua=()=>{if(Ua=null,clearTimeout(t),tn!=="chest")return;let a=fe("in").children;ka(),fe("box").querySelector(".out").append(Ga(e.id)),fe("box").className="open t"+e.tier,a[1].textContent=e.name,a[2].innerHTML=`<b class="t${e.tier}">${n}</b>${Kn()?`${Le.own.length} of ${qt.ROLLS.length} rolls found`:"That was the last one. You have them all!"}`,a[3].style.visibility="",De.chest(e.tier),da(18+e.tier*26);for(let r of ll)Fe.spark(xe.copy(Ze).addScaledVector(ct,r*A.W),26,13,Et(r*6,5,3),16767050);un(7)}}var zi=[],Wi={};function Ga(e){if(Wi[e])return Wi[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new l.Scene,r=Ar(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new l.DirectionalLight(16777215,3.2),p=Ft.getPixelRatio();if(n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new l.HemisphereLight(16777215,12110056,2)),a.environment=Lt.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),Ft.setViewport(0,0,220/p,190/p),Ft.setScissor(0,0,220/p,190/p),Ft.setScissorTest(!0),Ft.render(a,o),t.drawImage(Ft.domElement,0,Ft.domElement.height-190,220,190,0,0,220,190),Ft.setScissorTest(!1),Ft.setViewport(0,0,innerWidth,innerHeight),_a(r),e!==Le.roll){let u=(0,el.look)(e);u?.map.dispose(),u?.end.dispose()}return Wi[e]=n}function gl(){let e=!Kn();$a("Rolls",`<p>${e?"You found every roll there is!":`${Le.own.length} of ${qt.ROLLS.length} found. The rest are hiding in mystery chests. All of them crush the same.`}</p><div class="list">${qt.ROLLS.map(n=>Le.own.includes(n.id)?`<button data-roll="${n.id}" class="${Le.roll===n.id?"on":"own"}"><span></span>${n.name}<b>${Le.roll===n.id?"Rolling":"Use"}</b></button>`:`<div class="t${n.tier}" aria-label="Not found yet"><i>?</i>${qt.TIERS[n.tier][0]}</div>`).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls"),zi=[];for(let n of fe("in").querySelectorAll("[data-roll]")){let t=n.dataset.roll,a=()=>n.firstChild.replaceWith(Ga(t));Wi[t]?a():zi.push(a)}}function Eh(){let e=Math.max(1,Le.lv-199),n=Object.values(Le.stars).reduce((t,a)=>t+a,0);$a("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Le.lv-e+1},(t,a)=>Le.lv-a).map(t=>{let a=Le.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Rn?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function _l(e){let n=fe("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function vl(e,n){De.unlock(),De.tap(),e==="double"?_h(n):e==="again"?Ks(kr):e==="chest"?jr():e==="adchest"?ml(n):e==="close"?(tn!=="levels"&&ka(),kr()):e==="next"&&Ks(()=>$r(Rn+1))}fe("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.id==="box")return Ua?.();if(n.dataset.a)return vl(n.dataset.a,n);if(n.dataset.lv){De.tap(),_l(()=>$r(+n.dataset.lv));return}let t=qt.ROLLS.find(r=>r.id===n.dataset.roll);if(!t||!Le.own.includes(t.id))return;De.tap(),Le.roll=t.id,Zn(),ka(),Wa();let a=fe("in").scrollTop;gl(),fe("sheet").style.animation="none",fe("in").scrollTop=a});var El=()=>{fe("tune").innerHTML=xn[Le.music?"music":"noMusic"],fe("tune").setAttribute("aria-pressed",!!Le.music)};fe("tune").onclick=()=>{De.unlock(),De.tap(),Le.music=Le.music?0:1,Zn(),El(),fe("tune").blur()};fe("rolls").onclick=()=>{De.unlock(),De.tap(),Vn(""),gl()};fe("levels").onclick=()=>{De.unlock(),De.tap(),Vn(""),Eh()};addEventListener("keydown",e=>{if(!fe("loading")&&(e.key==="Escape"&&tn&&tn!=="result"&&vl("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat)){if(e.target.closest?.("button"))return;yt==="ready"&&!tn?(De.unlock(),sl()):fe("sheet").querySelector(".main")?.click()}});var Ra=0,Oi=0,ba=0,ri={x:0,v:0,till:0};function Jr(e,n){Ct+=e,st.tick?.(Ct),st.near(A.d-40);let t=ht.aspect>1,a=A.R,r=A.phase==="fly",o=A.phase==="deck"||A.phase==="over",s=tn==="rolls"||tn==="chest";xe.set(A.d<=Be.len?(Be.mid(Math.min(Be.len,A.d+80))-Be.mid(Math.max(0,A.d-20)))/100*.7:0,A.d<=Be.len?(Be.line(Math.min(Be.len,A.d+90))-Be.line(A.d))/Math.min(90,Math.max(1,Be.len-A.d))*.9:-.08,-1).normalize(),r&&(xe.y=Jt(A.vy/A.v,-.35,.1)),oi.lerp(xe.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize(),ba+=((Be.stepped(A.d+60)||Be.stepped(A.d)?1:0)-ba)*(n?1:1-Math.exp(-1.5*e));let p=ba*.7*(Be.line(Math.min(Be.len,A.d))+a-Ze.y)*(A.d<=Be.len?1:0);Hn+=((A.burst?.3:A.tease?1:0)-Hn)*(1-Math.exp(-3.2*e)),ya+=((A.burst?1:A.tease?1.57:r||o?.1:0)-ya)*(1-Math.exp(-(A.tease?3.6:1.6)*e));let u=ya+(yt==="ready"?Math.sin(Ct*.4)*.2+(s?.95:0):0);Oi=n?0:Oi+((A.tease&&!A.burst?xl(1-A.left/9):0)-Oi)*(1-Math.exp(-4*e));let m=((t?8.5:11)+a*(t?3.8:4.6))*(1+Hn*(t?.15:.4)),v=((t?3.6:5)+a*(t?1.7:2.1))*(1-Hn*.72);Ae.copy(oi).multiplyScalar(-m*(s?t?.95:1.15:1)).applyAxisAngle(Si,u),Ae.y+=v*(1+.3*ba),Ae.add(Ze),Ae.x-=(Ze.x-Be.mid(Math.min(Be.len,A.d)))*.2*(1-Hn),Ae.y+=p,Ae.z-=Hn*(A.edge+(A.miss??1)),n?dn.copy(Ae):(dn.x+=(Ae.x-dn.x)*(1-Math.exp(-9*e)),dn.y+=(Ae.y-dn.y)*(1-Math.exp(-14*e)),dn.z=Ae.z);let R=Be.y(dn.x,-dn.z);if(R!=null&&dn.y<R+1.6&&(dn.y=R+1.6),On.copy(Ze),n||(On.x-=(Ae.x-dn.x)*.6+(Ze.x-Be.mid(Math.min(Be.len,A.d)))*.2,On.y-=(Ae.y-dn.y)*.6),On.y+=p,On.addScaledVector(oi,s?0:t?16:18),Hn>.001&&On.lerp(xe.set(Ze.x,Ze.y+(t?1:-1.5)*(1-Oi),Ze.z-A.edge-(A.miss??1)/2),Hn),On.y+=s?t?-a*1.1:-a*2.7:t?.4:0,yt==="ready"&&!s&&(On.y-=t?innerHeight<520?3:1.2:1),ht.position.copy(dn),ht.lookAt(On),pt>.01){pt*=Math.exp(-6*e);let P=Math.min(1,pt)*.4;ht.position.x+=P*Math.sin(Ct*47+1),ht.position.y+=P*Math.sin(Ct*58)}ht.position.y-=La(Na,0,24,.42,e),ht.rotateZ(-A.steer*.01);let g=54+Jt(A.v-20,0,45)*.4+(A.boost&&A.v>45?9:0);Ir+=(g-Ir)*(n?1:1-Math.exp(-3*e));let w=Math.tan(Ir*Math.PI/360);ht.fov=2*Math.atan(ht.aspect<1?Math.min(w*1.3,w/ht.aspect*.8):ht.aspect>2.2?w*.86:w),ht.fov=2*Math.atan(Math.tan(ht.fov/2)*(1-.55*Oi))*180/Math.PI;let S=0;yt==="ready"&&!s&&!fe("home").hidden?(ht.clearViewOffset(),ht.updateMatrixWorld(),Ae.copy(Ze),Ae.y-=a,Ae.project(ht),S=Jt(((1-Ae.y)/2*innerHeight+14-fe("home").getBoundingClientRect().top)/innerHeight,0,.3)):(yt==="ready"||yt==="end")&&tn&&(ht.clearViewOffset(),ht.updateMatrixWorld(),Ae.copy(Ze).project(ht),S=Jt(((1-Ae.y)/2*innerHeight-Math.max(innerHeight*.14,(fe("sheet").offsetTop+24)/2))/innerHeight,0,.55)),Ra+=(S-Ra)*(n?1:1-Math.exp(-5*e)),Ra>.001?ht.setViewOffset(innerWidth,innerHeight,0,Ra*innerHeight,innerWidth,innerHeight):ht.clearViewOffset(),ht.updateProjectionMatrix(),Xr.position.copy(ht.position),hn.target.position.copy(Ze).addScaledVector(oi,8),hn.position.copy(hn.target.position).add(xe.set(...st.K.sunP).normalize().multiplyScalar(90)),fe("streak").style.opacity=yt==="run"?Jt((A.v-42)/26,0,.7):0}var xl=e=>(e=Jt(e,0,1),e*e*(3-2*e)),xi={p:Et(),axis:Et(),fwd:Et(),R:1,W:1},Zs=[0,1].map(()=>({p:Et(),axis:Et(),fwd:Et(),R:1,W:1}));function Ki(e){let n=A.R,t=A.W;Dt.set(A.n.x,A.n.y,A.n.z),A.phase==="run"&&Be.tread(A.d).bank&&(ri.till=Ct+.7);let a=e&&Ct<ri.till;if(a){let u=Math.hypot(Dt.x,Dt.y);La(ri,Math.atan2(Dt.x,Dt.y),10,1,e),Dt.x=Math.sin(ri.x)*u,Dt.y=Math.cos(ri.x)*u}else A.ground||Dt.set(A.n.x*.3,1,0).normalize(),ri.x=Math.atan2(Dt.x,Dt.y),ri.v=0;Ur.set(Jt(A.vx/Math.max(12,A.v),-.5,.5)*.7+Be.turn(A.d),0,-1).normalize(),ct.crossVectors(Ur,Dt).normalize(),xe.copy(Dt),Ae.crossVectors(ct,xe).normalize(),Nr.makeBasis(ct,xe,Ae),Bn.setFromRotationMatrix(Nr),e?Gt.quaternion.slerp(Bn,1-Math.exp(-16*e)):Gt.quaternion.copy(Bn);let r=Jt(La(qi,0,30,.4,e),-.05,.07);Gt.position.copy(Ze).addScaledVector(Dt,Jt(wa.x,-.1,1)-n*r),Gt.scale.set(t*(1+r*.6),n*(1-r),n*(1+r*.5)),Gt.userData.spin.rotation.x=-A.spin+(e&&A.phase!=="over"?A.v/n*(Xt.STEP-$n):0),xi.p.copy(Ze).addScaledVector(Dt,Math.max(0,wa.x)),xi.axis.copy(ct),xi.fwd.copy(Ae).negate(),xi.R=n,xi.W=t;let o=A.d>Be.len-230,s=Ct-zr<.34?Math.sin((Ct-zr)/.34*Math.PI):0;A.twins.forEach((u,m)=>{let v=Fa[m];if(v.visible=A.twin>.03,!v.visible)return;let R=Zs[m],g=.4+.6*A.twin;R.p.set(Ze.x+u.x-A.x,Ze.y+u.y-A.y,Ze.z),a?xe.copy(Dt):xe.set(u.n.x,u.n.y,u.n.z),R.axis.crossVectors(Ur,xe).normalize(),Ae.crossVectors(R.axis,xe).normalize(),R.fwd.copy(Ae).negate(),R.R=n,R.W=t,Bn.setFromRotationMatrix(Nr.makeBasis(R.axis,xe,Ae)),e?v.quaternion.slerp(Bn,1-Math.exp(-16*e)):v.quaternion.copy(Bn),v.position.copy(R.p),v.scale.copy(Gt.scale).multiplyScalar(g),v.userData.spin.rotation.x=Gt.userData.spin.rotation.x}),dh(e),fh(e);for(let u of Dn){let m=u.userData.c;if(m.state===0){let v=m.d-A.d;u.visible=m.ramp?v<300&&v>-34:o&&v>-30,u.castShadow=v<60,m.far&&u.visible&&(m.far=!1,Tn.setMatrixAt(m.i,Yp),Tn.instanceMatrix.needsUpdate=!0),(m.move||m.up||m.pull)&&u.visible&&al(u,m),s>0&&u.visible&&v>0&&v<34&&!u.userData.cap?(m.up=s*(1-v/40)*1.1,u.position.y+=m.up,u.rotateZ(m.up*(m.i%2?.16:-.16))):m.up=0,v>0&&v<m.ed+n+1.4&&e&&!u.userData.cap&&eh(m)&&(vi(u,ki(m)),Gn.add(u))}else m.state===1&&u.visible&&u.position.z>ht.position.z+12&&(u.visible=!1,Gn.delete(u),Ni(u))}A.loot.forEach((u,m)=>{Sn.position.set(u.x,u.y,-u.d),Sn.rotation.set(0,Ct*3+m*.35,0),Sn.scale.setScalar(u.got?0:1),Sn.updateMatrix(),st.coins.setMatrixAt(m,Sn.matrix)}),A.loot.length||(st.coins.visible=!1),st.coins.instanceMatrix.needsUpdate=!0;for(let u of st.signs)u.material.color.set(A.might>=u.userData.need||u.userData.wall?.sure?8257370:16729139);for(let u of A.walls)u.state||(u.sign.visible=u.d-A.d<170&&u.d>A.d);let p=0;if(e)for(let u of Gn){let m=u.userData,v=m.c;if(v.state>1){Gn.delete(u);continue}if(!m.out){let R=Bs(u,v.by?Zs[v.by>0?1:0]:xi,e);v.state===1&&(th(v,R),v.by||(p=Math.max(p,(.14+v.K.h*.13+Oa(v)*.5)*(v.ramp?1:.6)*xl(1-(Math.abs(R)-v.ed*.6)/(v.ed*.4+2)))))}if((m.slam>0?Gs(u,e)&&m.out:m.out)&&(Gn.delete(u),v.state===1&&(u.castShadow=!1,Math.random()<.1&&!Oa(v)&&u.visible))){let R=Math.random()<.5?1:-1;Xn.push({m:u,c:v,v:Et(R*(6+Math.random()*4),8+Math.random()*4,-A.v*.6),w:Et(6+Math.random()*5,Ge(3),Ge(5)),hits:1,burn:0})}}La(wa,p,55,.6,e);for(let u=Xn.length-1;u>=0;u--){let m=Xn[u],v=m.m;if(!v.userData.cap){Xn.splice(u,1);continue}m.v.y-=25*e,v.position.addScaledVector(m.v,e);let R=m.w.length()*e;R>1e-5&&v.quaternion.premultiply(Bn.setFromAxisAngle(xe.copy(m.w).normalize(),R));let g=Be.y(v.position.x,-v.position.z);if(!A.burst&&m.v.z<0&&-v.position.z>Be.boss-1.5&&-v.position.z<Be.boss+7&&Math.abs(v.position.x-Be.endX)<8&&v.position.y<Be.deckY+16&&(v.position.z=1.5-Be.boss,m.v.z*=-.35,m.v.x+=Ge(5),A.clang||(A.clang=!0,De.clang()),Fe.spark(v.position,10,12,Et(0,3,6))),g!=null&&v.position.y<g+.5&&v.position.y>g-7&&m.v.y<0){v.position.y=g+.5,m.hits++;let w=-m.v.y;if(m.v.y*=-.34,m.v.x*=.7,m.v.z*=.72,m.w.multiplyScalar(.62),w>5&&(Ta(v,.5),Fe.spark(v.position,7,9,xe.copy(m.v).multiplyScalar(.5)),m.blow&&m.hits===1&&(m.burn=1.8,De.bang(.55),Fe.fire(Ae.copy(v.position),xe.copy(m.v).multiplyScalar(.5).clone(),.9),m.v.y+=9)),w<2.5){Xn.splice(u,1);continue}}m.burn>0&&e&&(m.burn-=e,Math.random()<.8&&Fe.puff(xe.copy(v.position).add(Ae.set(Ge(1),.6,Ge(1))),Ae.set(Ge(1),4,0).addScaledVector(m.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&Fe.puff(xe,Ae.set(Ge(1),5,0).addScaledVector(m.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(v.position.z>ht.position.z+14||v.position.y<Be.deckY-90||v.position.distanceToSquared(ht.position)<40+m.c.K.hl**2*5)&&(v.visible=!1,Xn.splice(u,1),Ni(v))}if(e&&A.ground&&A.phase==="run"&&A.v>10&&(Math.random()<.35&&Fe.puff(xe.copy(Ze).addScaledVector(ct,(Math.random()<.5?-1:1)*t).addScaledVector(Dt,-n+.3),Ae.set(Ge(2),1.6,-A.v*.25),.5,.6,1.8,Kr(12167310),{a:.28}),Math.abs(A.steer)>.6&&Math.random()<.5&&Fe.spark(xe.copy(Ze).addScaledVector(ct,-Math.sign(A.steer)*t).addScaledVector(Dt,-n+.1),2,7,Ae.set(0,2,-A.v*.4))),e&&A.phase==="run"&&A.ground&&Be.own(A.d).k==="water"&&A.d>Be.own(A.d).a+10&&A.d<Be.own(A.d).b-15)for(let u of[-1,1])Fe.puff(xe.copy(Ze).addScaledVector(ct,u*t*(.7+Math.random()*.4)).addScaledVector(Dt,-n+.4),Ae.copy(ct).multiplyScalar(u*(4+Math.random()*7)).add(mn.set(0,3+Math.random()*4,-A.v*.55)),.5,.7,2.6,Math.random()<.5?16777215:10479871,{a:.5}),Math.random()<.5&&Fe.junk("blob",xe,Ae.multiplyScalar(1.3),1.5,12579583,.35+Math.random()*.5);if(e&&A.boost&&A.fury>.4&&A.v>30&&A.phase!=="over")for(let u of[-1,1])Fe.puff(xe.copy(Ze).addScaledVector(ct,u*t*1.05).addScaledVector(Ae,n*.5),mn.set(u*2+Ge(1.5),Ge(1.5)+1,-A.v*.55),.32,n*.55*A.fury,n*.5*A.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&Fe.spark(xe,1,8,mn);if(e&&Le.roll==="lava"&&Math.random()<.8&&Fe.puff(xe.copy(Ze).addScaledVector(ct,Ge(t)).addScaledVector(Dt,Ge(n)),Ae.set(Ge(1),2,-A.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),ph(e),ih(e),Pn.update(e),e)for(let u of Dn){let m=u.userData.c;if(m.kind==="police"&&!m.state&&u.visible&&m.d-A.d<110&&(Ct>Br&&(Br=Ct+4,De.siren()),Math.random()<.16)){let v=Math.random()<.5?-1:1;Fe.puff(xe.set(m.x+v*.4,m.y+1.8,-m.d),Ae.set(0,.5,-m.go*A.vmax*.36||0),.16,1.5,2,v<0?16719920:3174655,{add:1,a:.9})}}Fe.update(e,Be,ht.position),Ft.render(Lt,ht)}function xh(e){let n=kp.read();if(yt==="ready"&&(A.R+=((0,si.radius)(A.tons,A.big)-A.R)*Math.min(1,e*10),A.W=A.R*A.wide,A.y=Be.y(A.x,A.d)+A.R/A.n.y,Yi.set(A.x,A.y,-A.d)),yt==="run"||yt==="end")for($n+=e;$n>=Xt.STEP;){$n-=Xt.STEP,Yi.set(A.x,A.y,-A.d),A.step(Qs?Qs(A):n);for(let t of A.events)hh(t);A.events.length=0}if(A.phase==="over"&&yt==="run"&&(il+=e)>(A.burst?1.5:A.near?1:1.3)&&gh(),Ca+=(A.tons-Ca)*Math.min(1,e*9),qn(fe("tn"),Math.round(Ca)),yt==="run"){if(qn(fe("purse"),pn(Le.coins+A.coins)),qn(fe("cb"),A.combo>2?A.combo+" streak!":`${A.crushed} of ${A.total}`),A.crushed!==Pa){Pa=A.crushed;let t=fe("tb").firstChild,a=Pa/A.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else qn(fe("cb"),yt==="ready"?Be.L.name||gn.WORLDS[Be.L.world]:"");De.music(Be.L.world,tn==="result"?"done":yt!=="run"?"home":A.tease?"tease":A.left!=null||A.phase==="over"?"end":"run",!!Le.music,(0,gn.worldOf)(tn==="result"&&A.result?.stars?Rn+1:Rn)),De.roll(Math.abs(A.v),A.ground,A.R,1,yt==="run"&&A.phase!=="over",A.left!=null)}var Qs=null,Va=0,Hi=0,Gi=Math.min(2,devicePixelRatio||1);function Mh(e){xh(e),Ze.set(A.x,A.y,-A.d),yt!=="ready"&&Ze.lerpVectors(Yi,xe.copy(Ze),$n/Xt.STEP),Jr(e),Ki(e)}function eo(e){if(Xi)return;requestAnimationFrame(eo);let n=(e-Va)/1e3;Va=e;let t=Jt(n,0,.05);t<=0||(zi.length&&(Hi=0,tn==="rolls"?zi.shift()():zi=[]),n>1/42&&n<.3?++Hi>50&&Gi>1&&(Gi=Math.max(1,Gi-.25),Hi=0,Ft.setPixelRatio(Gi)):Hi>0&&(Hi-=.5),Mh(t))}function to(){let e=innerWidth||1,n=innerHeight||1;Ft.setPixelRatio(Gi),Ft.setSize(e,n,!1),ht.aspect=e/n,ht.updateProjectionMatrix(),A&&(Jr(0,!0),Ki(0))}function Ml(e){e!==Xi&&(Xi=e,De.setPaused(e),_s(e),e?Zn():(Va=performance.now(),requestAnimationFrame(eo)))}async function Sh(){for(let R of Ha)R.visible=!0,R.position.copy(Ze),R.userData.t=1;let e=[0,1,2].map(R=>({x:A.x+R,y:A.y,d:A.d+6,t:.02,side:1}));A.rocks.push(...e);for(let R of dl)R.frustumCulled=!1;Ki(0),Ft.getContext().finish(),A.rocks.length=0,Ki(0);for(let R of Ha)R.visible=!1;let n=fe("tons"),t=n.className,a=fe("cheer"),r=fe("hint").innerHTML,o=performance.now(),s=()=>new Promise(R=>{let g=setTimeout(R,80);requestAnimationFrame(()=>{clearTimeout(g),R()})});n.className="",fe("streak").style.opacity=.5,ua(fe("coins")),a.textContent="Boom!",a.className="go",await s(),await s(),Ga(Le.roll);let p=fe("sheet"),u=["roll","levels"].map(R=>`<span>${xn[R]}9</span>`).join("");p.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><button id="box" class="open t2" style="position:absolute;top:0"><i class="rays"></i>${gi}<span class="out"></span></button><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${Di(60,100)}<p class="count">60%</p><p class="chips">${u}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let R of p.querySelectorAll("i,s,.main"))R.style.animationDelay="0s";fe("box").lastChild.append(Wi[Le.roll]),p.hidden=!1,fe("pw").hidden=!1,fe("pw").style.setProperty("--c","#ff7a00"),fe("pw").firstElementChild.innerHTML=fa("fire"),da(18);for(let R of fe("party").children)R.style.animationDelay="-.6s";let m=fe("tb").querySelector("i"),v=n.querySelectorAll("s");m.style.display="",m.style.width="2%",await s(),await s(),m.style.width="35%",v[0].classList.add("on"),qn(fe("cb"),"8 streak!"),a.className="bad go";for(let R=0;R<14||performance.now()-o<350;R++){if(await s(),R===5){m.style.width="90%";for(let g of v)g.classList.add("on");a.className="mult go"}R===7&&(a.textContent="3 inches short!",a.className="bad long go"),R===10&&(a.className="long go"),Gt.userData.reach(R,A.R),fe("pw").lastElementChild.firstElementChild.style.transform=`scaleX(${1-R/15})`}fe("pw").hidden=!0,p.hidden=!0,p.textContent="",fe("party").textContent="",a.className="",a.textContent="",fe("coins").classList.remove("bump"),fe("streak").style.opacity=0,fe("tb").innerHTML=Di(0,A.total),qn(fe("cb"),gn.WORLDS[Be.L.world]),n.className=t,fe("hint").innerHTML=r}ln.onPause(()=>Ml(!0));ln.onResume(()=>Ml(!1));De.setEnabled(ln.audioOn());ln.onAudio(e=>De.setEnabled(e));addEventListener("resize",to);to();Ft.setClearColor(11130588);Ft.clear();ln.firstFrame();Promise.all([ln.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{Le={...Le,...e,stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Le.t?Math.min(8,(Date.now()-Le.t)/36e5):0,t=Math.floor(n*(20+Math.min(20,Le.lv)));delete Le.up,(0,Js.paintAll)(),El(),fe("tune").hidden=!1,De.prepare(),Fe=Vs(Lt),Pn=ks(Lt),ka(),$r(Le.lv),to(),n>.25&&t>0&&(Le.coins+=t,Zn(),Wa(),Qr(),Vn(`Your scrapyard earned ${pn(t)} coins`,"It keeps working while you are away")),await Sh(),Va=performance.now(),Xi||requestAnimationFrame(eo),fe("loading").remove(),ln.ready()});fe("rolls").innerHTML=`${xn.roll}Rolls`;fe("levels").innerHTML=`${xn.levels}Levels`;fe("swipe").innerHTML=xn.hand;})();
