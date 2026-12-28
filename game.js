(()=>{var Sl=Object.create;var oo=Object.defineProperty;var Tl=Object.getOwnPropertyDescriptor;var Rl=Object.getOwnPropertyNames;var bl=Object.getPrototypeOf,Al=Object.prototype.hasOwnProperty;var gn=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var wl=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Rl(n))!Al.call(e,r)&&r!==t&&oo(e,r,{get:()=>n[r],enumerable:!(a=Tl(n,r))||a.enumerable});return e};var Ot=(e,n,t)=>(t=e!=null?Sl(bl(e)):{},wl(n||!e||!e.__esModule?oo(t,"default",{value:e,enumerable:!0}):t,e));var Xa=gn((ph,so)=>{so.exports=__three});var Yo=gn((Eh,qo)=>{qo.exports=__three.$music});var oa=gn((Th,os)=>{os.exports=__three.$power});var da=gn((bh,fs)=>{fs.exports=__three.$levels});var _r=gn((Ah,ds)=>{ds.exports=__three.$track});var ps=gn((wh,us)=>{us.exports=__three.$sim});var ms=gn((yh,hs)=>{hs.exports=__three.$shop});var ua=gn((Ch,gs)=>{gs.exports=__three.$paint});var vr=gn((Lh,_s)=>{_s.exports=__three.$looks});var Ms=gn((Ih,xs)=>{xs.exports=__three.$lights});var Ts=gn((Uh,Ss)=>{Ss.exports=__three.$places});var i=Ot(Xa(),1),l=Ot(Xa(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lo(){let e=null,n=!1,t=null,a=null;function r(o,s){a=e.requestAnimationFrame(r),t(o,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(a=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function yl(e){let n=new WeakMap;function t(p,g){let x=p.array,C=p.usage,_=x.byteLength,w=e.createBuffer();e.bindBuffer(g,w),e.bufferData(g,x,C),p.onUploadCallback();let T;if(x instanceof Float32Array)T=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)T=e.HALF_FLOAT;else if(x instanceof Uint16Array)T=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)T=e.SHORT;else if(x instanceof Uint32Array)T=e.UNSIGNED_INT;else if(x instanceof Int32Array)T=e.INT;else if(x instanceof Int8Array)T=e.BYTE;else if(x instanceof Uint8Array)T=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)T=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:w,type:T,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:_}}function a(p,g,x){let C=g.array,_=g.updateRanges;if(e.bindBuffer(x,p),_.length===0)e.bufferSubData(x,0,C);else{_.sort(r);let w=0;for(let T=1;T<_.length;T++){let P=_[w],u=_[T];u.start<=P.start+P.count+1?P.count=Math.max(P.count,u.start+u.count-P.start):(++w,_[w]=u)}_.length=w+1;for(let T=0,P=_.length;T<P;T++){let u=_[T];e.bufferSubData(x,u.start*C.BYTES_PER_ELEMENT,C,u.start,u.count)}g.clearUpdateRanges()}g.onUploadCallback()}function r(p,g){return p.start-g.start}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);let g=n.get(p);g&&(e.deleteBuffer(g.buffer),n.delete(p))}function c(p,g){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let C=n.get(p);(!C||C.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let x=n.get(p);if(x===void 0)n.set(p,t(p,g));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(x.buffer,p,g),x.version=p.version}}return{get:o,remove:s,update:c}}var Cl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ll=`#ifdef USE_ALPHAHASH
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
#endif`,Pl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Il=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ul=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nl=`#ifdef USE_AOMAP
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
#endif`,Fl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ol=`#ifdef USE_BATCHING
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
#endif`,Hl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kl=`#ifdef USE_IRIDESCENCE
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
#endif`,zl=`#ifdef USE_BUMPMAP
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
#endif`,Wl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ql=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$l=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ql=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jl=`#define PI 3.141592653589793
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
} // validated`,Jl=`vec3 transformedNormal = objectNormal;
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
#endif`,ec=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ic=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ac="gl_FragColor = linearToOutputTexel( gl_FragColor );",rc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oc=`#ifdef USE_ENVMAP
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
#endif`,sc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lc=`#ifdef USE_ENVMAP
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
#endif`,cc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fc=`#ifdef USE_ENVMAP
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
#endif`,dc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mc=`#ifdef USE_GRADIENTMAP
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
}`,gc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_c=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ec=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xc=`#ifdef USE_ANISOTROPY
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
#endif`,Mc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bc=`PhysicalMaterial material;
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
#endif`,Ac=`uniform sampler2D dfgLUT;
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
}`,wc=`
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
#endif`,yc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lc=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ic=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hc=`#if defined( USE_POINTS_UV )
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
#endif`,Bc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kc=`#if defined( USE_MORPHCOLORS )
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
#endif`,zc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wc=`#ifdef USE_MORPHTARGETS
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
#endif`,Xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qc=`#ifdef USE_NORMALMAP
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
#endif`,jc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hf=`float getShadowMask() {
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
}`,mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,_f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lf=`uniform sampler2D t2D;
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform float backgroundBlurriness;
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`#include <common>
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
}`,Ff=`#if DEPTH_PACKING == 3200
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
}`,Of=`#define DISTANCE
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
}`,Hf=`#define DISTANCE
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,zf=`#include <common>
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#define LAMBERT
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
}`,qf=`#define LAMBERT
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
}`,Yf=`#define MATCAP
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
}`,$f=`#define MATCAP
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
}`,Kf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,Qf=`#define PHONG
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
}`,jf=`#define PHONG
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
}`,Jf=`#define STANDARD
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
}`,ed=`#define STANDARD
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
}`,td=`#define TOON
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
}`,nd=`#define TOON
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
}`,id=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,rd=`#include <common>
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
}`,od=`uniform vec3 color;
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
}`,sd=`uniform float rotation;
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
}`,ld=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Cl,alphahash_pars_fragment:Ll,alphamap_fragment:Pl,alphamap_pars_fragment:Dl,alphatest_fragment:Il,alphatest_pars_fragment:Ul,aomap_fragment:Nl,aomap_pars_fragment:Fl,batching_pars_vertex:Ol,batching_vertex:Hl,begin_vertex:Bl,beginnormal_vertex:Gl,bsdfs:Vl,iridescence_fragment:kl,bumpmap_pars_fragment:zl,clipping_planes_fragment:Wl,clipping_planes_pars_fragment:Xl,clipping_planes_pars_vertex:ql,clipping_planes_vertex:Yl,color_fragment:$l,color_pars_fragment:Kl,color_pars_vertex:Zl,color_vertex:Ql,common:jl,defaultnormal_vertex:Jl,displacementmap_pars_vertex:ec,displacementmap_vertex:tc,emissivemap_fragment:nc,emissivemap_pars_fragment:ic,colorspace_fragment:ac,colorspace_pars_fragment:rc,envmap_fragment:oc,envmap_common_pars_fragment:sc,envmap_pars_fragment:lc,envmap_pars_vertex:cc,envmap_physical_pars_fragment:xc,envmap_vertex:fc,fog_vertex:dc,fog_pars_vertex:uc,fog_fragment:pc,fog_pars_fragment:hc,gradientmap_pars_fragment:mc,lightmap_pars_fragment:gc,lights_lambert_fragment:_c,lights_lambert_pars_fragment:vc,lights_pars_begin:Ec,lights_toon_fragment:Mc,lights_toon_pars_fragment:Sc,lights_phong_fragment:Tc,lights_phong_pars_fragment:Rc,lights_physical_fragment:bc,lights_physical_pars_fragment:Ac,lights_fragment_begin:wc,lights_fragment_maps:yc,lights_fragment_end:Cc,lightprobes_pars_fragment:Lc,logdepthbuf_fragment:Pc,logdepthbuf_pars_fragment:Dc,logdepthbuf_pars_vertex:Ic,logdepthbuf_vertex:Uc,map_fragment:Nc,map_pars_fragment:Fc,map_particle_fragment:Oc,map_particle_pars_fragment:Hc,metalnessmap_fragment:Bc,metalnessmap_pars_fragment:Gc,morphinstance_vertex:Vc,morphcolor_vertex:kc,morphnormal_vertex:zc,morphtarget_pars_vertex:Wc,morphtarget_vertex:Xc,normal_fragment_begin:qc,normal_fragment_maps:Yc,normal_pars_fragment:$c,normal_pars_vertex:Kc,normal_vertex:Zc,normalmap_pars_fragment:Qc,clearcoat_normal_fragment_begin:jc,clearcoat_normal_fragment_maps:Jc,clearcoat_pars_fragment:ef,iridescence_pars_fragment:tf,opaque_fragment:nf,packing:af,premultiplied_alpha_fragment:rf,project_vertex:of,dithering_fragment:sf,dithering_pars_fragment:lf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:ff,shadowmap_pars_fragment:df,shadowmap_pars_vertex:uf,shadowmap_vertex:pf,shadowmask_pars_fragment:hf,skinbase_vertex:mf,skinning_pars_vertex:gf,skinning_vertex:_f,skinnormal_vertex:vf,specularmap_fragment:Ef,specularmap_pars_fragment:xf,tonemapping_fragment:Mf,tonemapping_pars_fragment:Sf,transmission_fragment:Tf,transmission_pars_fragment:Rf,uv_pars_fragment:bf,uv_pars_vertex:Af,uv_vertex:wf,worldpos_vertex:yf,background_vert:Cf,background_frag:Lf,backgroundCube_vert:Pf,backgroundCube_frag:Df,cube_vert:If,cube_frag:Uf,depth_vert:Nf,depth_frag:Ff,distance_vert:Of,distance_frag:Hf,equirect_vert:Bf,equirect_frag:Gf,linedashed_vert:Vf,linedashed_frag:kf,meshbasic_vert:zf,meshbasic_frag:Wf,meshlambert_vert:Xf,meshlambert_frag:qf,meshmatcap_vert:Yf,meshmatcap_frag:$f,meshnormal_vert:Kf,meshnormal_frag:Zf,meshphong_vert:Qf,meshphong_frag:jf,meshphysical_vert:Jf,meshphysical_frag:ed,meshtoon_vert:td,meshtoon_frag:nd,points_vert:id,points_frag:ad,shadow_vert:rd,shadow_frag:od,sprite_vert:sd,sprite_frag:ld},bi=class extends i.WebGLRenderTarget{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let a={width:n,height:n,depth:1},r=[a,a,a,a,a,a];this.texture=new i.CubeTexture(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new i.BoxGeometry(5,5,5),o=new i.ShaderMaterial({name:"CubemapFromEquirect",uniforms:(0,i.cloneUniforms)(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:i.BackSide,blending:i.NoBlending});o.uniforms.tEquirect.value=t;let s=new i.Mesh(r,o),c=t.minFilter;return t.minFilter===i.LinearMipmapLinearFilter&&(t.minFilter=i.LinearFilter),new i.CubeCamera(1,10,this).update(n,s),t.minFilter=c,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,a=!0,r=!0){let o=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,a,r);n.setRenderTarget(o)}},ji=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new i.CubeCamera(1,10,null),this._boxMesh=new i.Mesh(new i.BoxGeometry(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let a;return n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?(this._cubemapMaterial===null&&(this._cubemapMaterial=co(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lo(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=n,this.render(t,0,a),t}render(n,t,a){let r=this._boxMesh,o=this._cubeCamera;r.material=a,o.renderTarget=n,o.activeMipmapLevel=t;let s=n.width>>t;n.viewport.set(0,0,s,s),o.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=co(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ji(e,n,t){return new bi(e,{minFilter:i.LinearMipmapLinearFilter,generateMipmaps:n,type:i.HalfFloatType,colorSpace:i.LinearSRGBColorSpace,depthBuffer:t})}function li(e,n,t){return new i.ShaderMaterial({name:e,uniforms:n,vertexShader:it.cube_vert,fragmentShader:t,side:i.BackSide,blending:i.NoBlending,depthTest:!1,depthWrite:!1})}function lo(e){return li(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function co(e){return li(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cd=256,fo=256,fd=512,$a=class{constructor(n){this._cubeMapGenerator=new ji(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,a=null){let r=t*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max((0,i.floorPowerOfTwo)(6/o),16),cd),c=Math.min(2*s,fo),p=2/c,g=2/s,x=Math.max(Math.sqrt(Math.max(o*o-g*g/3-p*p/6,0)),.25*g);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=Ji(s,!1,!1),a.texture.minFilter=i.LinearFilter);let C=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=dd());let _=this._blurMaterial.uniforms;return _.envMap.value=C.texture,_.falloff.value=-.5/(x*x),_.level.value=Math.log2(C.width/c),_.sourceSize.value=c,_.radius.value=s>16?Math.ceil(4*x/p):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max((0,i.floorPowerOfTwo)(r),fo),fd);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ji(o,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function dd(){return li("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new i.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new i.Matrix3},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new i.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new i.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new i.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new i.Matrix3},normalScale:{value:new i.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new i.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new i.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new i.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new i.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new i.Color(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0},uvTransform:{value:new i.Matrix3}},sprite:{diffuse:{value:new i.Color(16777215)},opacity:{value:1},center:{value:new i.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new i.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new i.Matrix3},alphaTest:{value:0}}},Rn={basic:{uniforms:(0,i.mergeUniforms)([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:(0,i.mergeUniforms)([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new i.Color(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:(0,i.mergeUniforms)([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new i.Color(0)},specular:{value:new i.Color(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:(0,i.mergeUniforms)([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new i.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:(0,i.mergeUniforms)([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new i.Color(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:(0,i.mergeUniforms)([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:(0,i.mergeUniforms)([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:(0,i.mergeUniforms)([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:(0,i.mergeUniforms)([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:(0,i.mergeUniforms)([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:(0,i.mergeUniforms)([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new i.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new i.Matrix3}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:(0,i.mergeUniforms)([Re.common,Re.displacementmap,{referencePosition:{value:new i.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:(0,i.mergeUniforms)([Re.lights,Re.fog,{color:{value:new i.Color(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Rn.physical={uniforms:(0,i.mergeUniforms)([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new i.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new i.Matrix3},clearcoatNormalScale:{value:new i.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new i.Matrix3},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new i.Matrix3},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new i.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new i.Matrix3},sheen:{value:0},sheenColor:{value:new i.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new i.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new i.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new i.Matrix3},transmissionSamplerSize:{value:new i.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new i.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new i.Color(0)},specularColor:{value:new i.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new i.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new i.Matrix3},anisotropyVector:{value:new i.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new i.Matrix3}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Zi={r:0,b:0,g:0},ud=new i.Matrix4,Po=new i.Matrix3;Po.set(-1,0,0,0,1,0,0,0,1);function pd(e,n,t,a,r,o){let s=new i.Color(0),c=r===!0?0:1,p,g,x=null,C=0,_=null,w=new WeakMap,T=null;function P(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let f=M.mapping;(f===i.CubeReflectionMapping||f===i.CubeRefractionMapping||f===i.EquirectangularReflectionMapping||f===i.EquirectangularRefractionMapping)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=u(S):M=n.get(M)}return M}function u(S){let M=S.background,f=w.get(S);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},w.set(S,f));let v=S.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==v){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;T===null&&(T=new $a(e)),f.renderTarget=T.fromTexture(M,v,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=v}return f.renderTarget.texture}function d(S){let M=!1,f=P(S);f===null?N(s,c):f&&f.isColor&&(N(f,1),M=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(S,M){let f=P(M);f&&f.isCubeTexture?(g===void 0&&(g=new i.Mesh(new i.BoxGeometry(1,1,1),new i.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,i.cloneUniforms)(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:i.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(v,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),g.material.uniforms.envMap.value=f,g.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(ud.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(Po),g.material.toneMapped=i.ColorManagement.getTransfer(f.colorSpace)!==i.SRGBTransfer,(x!==f||C!==f.version||_!==e.toneMapping)&&(g.material.needsUpdate=!0,x=f,C=f.version,_=e.toneMapping),g.layers.enableAll(),S.unshift(g,g.geometry,g.material,0,0,null)):f&&f.isTexture&&(p===void 0&&(p=new i.Mesh(new i.PlaneGeometry(2,2),new i.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,i.cloneUniforms)(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:i.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=f,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.toneMapped=i.ColorManagement.getTransfer(f.colorSpace)!==i.SRGBTransfer,f.matrixAutoUpdate===!0&&f.updateMatrix(),p.material.uniforms.uvTransform.value.copy(f.matrix),(x!==f||C!==f.version||_!==e.toneMapping)&&(p.material.needsUpdate=!0,x=f,C=f.version,_=e.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null))}function N(S,M){S.getRGB(Zi,(0,i.getUnlitUniformColorSpace)(e)),t.buffers.color.setClear(Zi.r,Zi.g,Zi.b,M,o)}function A(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),w=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return s},setClearColor:function(S,M=1){s.set(S),c=M,N(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,N(s,c)},render:d,addToRenderList:E,dispose:A}}function hd(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=_(null),o=r,s=!1;function c(O,X,H,W,V){let Z=!1,G=C(O,W,H,X);o!==G&&(o=G,g(o.object)),Z=w(O,W,H,V),Z&&T(O,W,H,V),V!==null&&n.update(V,e.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,A(O,X,H,W),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(V).buffer))}function p(){return e.createVertexArray()}function g(O){return e.bindVertexArray(O)}function x(O){return e.deleteVertexArray(O)}function C(O,X,H,W){let V=W.wireframe===!0,Z=a[X.id];Z===void 0&&(Z={},a[X.id]=Z);let G=O.isInstancedMesh===!0?O.id:0,Q=Z[G];Q===void 0&&(Q={},Z[G]=Q);let K=Q[H.id];K===void 0&&(K={},Q[H.id]=K);let Y=K[V];return Y===void 0&&(Y=_(p()),K[V]=Y),Y}function _(O){let X=[],H=[],W=[];for(let V=0;V<t;V++)X[V]=0,H[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:H,attributeDivisors:W,object:O,attributes:{},index:null}}function w(O,X,H,W){let V=o.attributes,Z=X.attributes,G=0,Q=H.getAttributes();for(let K in Q)if(Q[K].location>=0){let ee=V[K],ue=Z[K];if(ue===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor)),ee===void 0||ee.attribute!==ue||ue&&ee.data!==ue.data)return!0;G++}return o.attributesNum!==G||o.index!==W}function T(O,X,H,W){let V={},Z=X.attributes,G=0,Q=H.getAttributes();for(let K in Q)if(Q[K].location>=0){let ee=Z[K];ee===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor));let ue={};ue.attribute=ee,ee&&ee.data&&(ue.data=ee.data),V[K]=ue,G++}o.attributes=V,o.attributesNum=G,o.index=W}function P(){let O=o.newAttributes;for(let X=0,H=O.length;X<H;X++)O[X]=0}function u(O){d(O,0)}function d(O,X){let H=o.newAttributes,W=o.enabledAttributes,V=o.attributeDivisors;H[O]=1,W[O]===0&&(e.enableVertexAttribArray(O),W[O]=1),V[O]!==X&&(e.vertexAttribDivisor(O,X),V[O]=X)}function E(){let O=o.newAttributes,X=o.enabledAttributes;for(let H=0,W=X.length;H<W;H++)X[H]!==O[H]&&(e.disableVertexAttribArray(H),X[H]=0)}function N(O,X,H,W,V,Z,G){G===!0?e.vertexAttribIPointer(O,X,H,V,Z):e.vertexAttribPointer(O,X,H,W,V,Z)}function A(O,X,H,W){P();let V=W.attributes,Z=H.getAttributes(),G=X.defaultAttributeValues;for(let Q in Z){let K=Z[Q];if(K.location>=0){let Y=V[Q];if(Y===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),Y!==void 0){let ee=Y.normalized,ue=Y.itemSize,We=n.get(Y);if(We===void 0)continue;let L=We.buffer,k=We.type,ae=We.bytesPerElement,me=k===e.INT||k===e.UNSIGNED_INT||Y.gpuType===i.IntType;if(Y.isInterleavedBufferAttribute){let ce=Y.data,Le=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,qe=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let re=0;re<K.locationSize;re++)d(K.location+re,ce.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let re=0;re<K.locationSize;re++)u(K.location+re);e.bindBuffer(e.ARRAY_BUFFER,L);for(let re=0;re<K.locationSize;re++)N(K.location+re,ue/K.locationSize,k,ee,Le*ae,(qe+ue/K.locationSize*re)*ae,me)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<K.locationSize;ce++)d(K.location+ce,Y.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<K.locationSize;ce++)u(K.location+ce);e.bindBuffer(e.ARRAY_BUFFER,L);for(let ce=0;ce<K.locationSize;ce++)N(K.location+ce,ue/K.locationSize,k,ee,ue*ae,ue/K.locationSize*ce*ae,me)}}else if(G!==void 0){let ee=G[Q];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(K.location,ee);break;case 3:e.vertexAttrib3fv(K.location,ee);break;case 4:e.vertexAttrib4fv(K.location,ee);break;default:e.vertexAttrib1fv(K.location,ee)}}}}E()}function S(){U();for(let O in a){let X=a[O];for(let H in X){let W=X[H];for(let V in W){let Z=W[V];for(let G in Z)x(Z[G].object),delete Z[G];delete W[V]}}delete a[O]}}function M(O){if(a[O.id]===void 0)return;let X=a[O.id];for(let H in X){let W=X[H];for(let V in W){let Z=W[V];for(let G in Z)x(Z[G].object),delete Z[G];delete W[V]}}delete a[O.id]}function f(O){for(let X in a){let H=a[X];for(let W in H){let V=H[W];if(V[O.id]===void 0)continue;let Z=V[O.id];for(let G in Z)x(Z[G].object),delete Z[G];delete V[O.id]}}}function v(O){for(let X in a){let H=a[X],W=O.isInstancedMesh===!0?O.id:0,V=H[W];if(V!==void 0){for(let Z in V){let G=V[Z];for(let Q in G)x(G[Q].object),delete G[Q];delete V[Z]}delete H[W],Object.keys(H).length===0&&delete a[X]}}}function U(){D(),s=!0,o!==r&&(o=r,g(o.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:U,resetDefaultState:D,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:f,initAttributes:P,enableAttribute:u,disableUnusedAttributes:E}}function md(e,n,t){let a;function r(p){a=p}function o(p,g){e.drawArrays(a,p,g),t.update(g,a,1)}function s(p,g,x){x!==0&&(e.drawArraysInstanced(a,p,g,x),t.update(g,a,x))}function c(p,g,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,g,0,x);let _=0;for(let w=0;w<x;w++)_+=g[w];t.update(_,a,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=c}function gd(e,n,t,a){let r;function o(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let f=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(f){return!(f!==i.RGBAFormat&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){let v=f===i.HalfFloatType&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(f!==i.UnsignedByteType&&f!==i.FloatType&&!v&&a.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp",x=p(g);x!==g&&((0,i.warn)("WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);let C=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&(0,i.warn)("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&(0,i.warn)("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:p,textureFormatReadable:s,textureTypeReadable:c,precision:g,logarithmicDepthBuffer:_,reversedDepthBuffer:C,maxTextures:w,maxVertexTextures:T,maxTextureSize:P,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:E,maxVaryings:N,maxFragmentUniforms:A,maxSamples:S,samples:M}}function _d(e){let n=this,t=null,a=0,r=!1,o=!1,s=new i.Plane,c=new i.Matrix3,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(C,_){let w=C.length!==0||_||a!==0||r;return r=_,a=C.length,w},this.beginShadows=function(){o=!0,x(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(C,_){t=x(C,_,0)},this.setState=function(C,_,w){let T=C.clippingPlanes,P=C.clipIntersection,u=C.clipShadows,d=e.get(C);if(!r||T===null||T.length===0||o&&!u)o?x(null):g();else{let E=o?0:a,N=E*4,A=d.clippingState||null;p.value=A,A=x(T,_,N,w);for(let S=0;S!==N;++S)A[S]=t[S];d.clippingState=A,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=E}};function g(){p.value!==t&&(p.value=t,p.needsUpdate=a>0),n.numPlanes=a,n.numIntersection=0}function x(C,_,w,T){let P=C!==null?C.length:0,u=null;if(P!==0){if(u=p.value,T!==!0||u===null){let d=w+P*4,E=_.matrixWorldInverse;c.getNormalMatrix(E),(u===null||u.length<d)&&(u=new Float32Array(d));for(let N=0,A=w;N!==P;++N,A+=4)s.copy(C[N]).applyMatrix4(E,c),s.normal.toArray(u,A),u[A+3]=s.constant}p.value=u,p.needsUpdate=!0}return n.numPlanes=P,n.numIntersection=0,u}}var uo=256,vd=3,Ed=20,Do=256,Io=16,xd=3,Md=new i.Vector3,Sd=new i.Color,si=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ji(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,a=.1,r=100,o={}){let{size:s=256,position:c=Md}=o,p=this._renderer;this._setSize(s);let g=this._allocateTarget(),x=this._getSourceTarget(!0);t>0&&(x.texture.mipmapsAutoUpdate=!1);let C=p.autoClear,_=p.autoClearColor,w=p.autoClearDepth,T=p.autoClearStencil,P=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,P===null&&(n.background=p.getClearColor(Sd));let u=new i.CubeCamera(a,r,x);return u.position.copy(c),u.update(p,n),p.autoClear=C,p.autoClearColor=_,p.autoClearDepth=w,p.autoClearStencil=T,n.background=P,t>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(uo,(0,i.floorPowerOfTwo)(n))}_fromTexture(n,t){n.mapping===i.CubeReflectionMapping||n.mapping===i.CubeRefractionMapping?this._setSize(n.image.length===0?uo:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let n=this._cubeSize,t=Ji(n,!1,!1),a=Math.log2(n)-vd;for(let r=0;r<=a;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||n&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Ji(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Td(),this._integrationMaterial=Rd());let t=this._cubeSize,a=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Io);for(let s=0;s<=a;s++){let c=e.lodToRoughness(s,a);if(s>a-xd)o.roughness.value=c,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{let p=c>0?Math.log2(t)+.5*Math.log2(6/(Do*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=p,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=bd());let a=this._blurMaterial,r=a.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(n,0,a),r.envMap.value=n.texture,this._cubeMapGenerator.render(o,0,a)}};function Td(){return li("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Do}u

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
	`)}function Rd(){return li("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Io}},`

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
	`)}function bd(){return li("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ed}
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
	`)}function Ad(e){let n=new WeakMap,t=new WeakMap,a=null;function r(_,w=!1){return _==null?null:w?s(_):o(_)}function o(_){if(_&&_.isTexture){let w=_.mapping;if(w===i.EquirectangularReflectionMapping||w===i.EquirectangularRefractionMapping)if(n.has(_)){let T=n.get(_).texture;return c(T,_.mapping)}else{let T=_.image;if(T&&T.height>0){let P=new bi(T.height);return P.fromEquirectangularTexture(e,_),n.set(_,P),_.addEventListener("dispose",g),c(P.texture,_.mapping)}else return null}}return _}function s(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){let w=_.mapping,T=w===i.EquirectangularReflectionMapping||w===i.EquirectangularRefractionMapping,P=w===i.CubeReflectionMapping||w===i.CubeRefractionMapping;if(T||P){let u=t.get(_),d=u!==void 0?u.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==d)return a===null&&(a=new si(e)),u=T?a.fromEquirectangular(_,u):a.fromCubemap(_,u),u.texture.pmremVersion=_.pmremVersion,t.set(_,u),u.texture;if(u!==void 0)return u.texture;{let E=_.image;return T&&E&&E.height>0||P&&E&&p(E)?(a===null&&(a=new si(e)),u=T?a.fromEquirectangular(_):a.fromCubemap(_),u.texture.pmremVersion=_.pmremVersion,t.set(_,u),_.addEventListener("dispose",x),u.texture):null}}}return _}function c(_,w){return w===i.EquirectangularReflectionMapping?_.mapping=i.CubeReflectionMapping:w===i.EquirectangularRefractionMapping&&(_.mapping=i.CubeRefractionMapping),_}function p(_){let w=0,T=6;for(let P=0;P<T;P++)_[P]!==void 0&&w++;return w===T}function g(_){let w=_.target;w.removeEventListener("dispose",g);let T=n.get(w);T!==void 0&&(n.delete(w),T.dispose())}function x(_){let w=_.target;w.removeEventListener("dispose",x);let T=t.get(w);T!==void 0&&(t.delete(w),T.dispose())}function C(){n=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:C}}function wd(e){let n={};function t(a){if(n[a]!==void 0)return n[a];let r=e.getExtension(a);return n[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let r=t(a);return r===null&&(0,i.warnOnce)("WebGLRenderer: "+a+" extension not supported."),r}}}function yd(e,n,t,a){let r={},o=new WeakMap,s=new FinalizationRegistry(T=>delete r[T]);function c(T){p(T.target)}function p(T){T.index!==null&&n.remove(T.index);for(let u in T.attributes)n.remove(T.attributes[u]);T.removeEventListener("dispose",c),delete r[T.id],s.unregister(T);let P=o.get(T);P&&(n.remove(P),o.delete(T)),a.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function g(T,P){return r[P.id]!==void 0||(P.addEventListener("dispose",c),r[P.id]=new WeakRef(P),s.register(P,P.id,P),t.memory.geometries++),P}function x(T){let P=T.attributes;for(let u in P)n.update(P[u],e.ARRAY_BUFFER)}function C(T){let P=T.index,u=T.attributes.position,d=0;if(u===void 0)return;let E=P!==null?P.count:u.count-1,N=u.count>=65535?i.Uint32BufferAttribute:i.Uint16BufferAttribute,A=new N(Math.ceil(E/3)*6,1),S=A.array;if(P!==null){let f=P.array;d=P.version;for(let v=0,U=0;v<E;v+=3){let D=f[v+0],O=f[v+1],X=f[v+2];S[U++]=D,S[U++]=O,S[U++]=O,S[U++]=X,S[U++]=X,S[U++]=D}}else{d=u.version;for(let f=0,v=0;f<E;f+=3){let U=f+0,D=f+1,O=f+2;S[v++]=U,S[v++]=D,S[v++]=D,S[v++]=O,S[v++]=O,S[v++]=U}}A.version=d;let M=o.get(T);M&&n.remove(M),o.set(T,A)}function _(T){let P=o.get(T);if(P){let u=T.index;u!==null&&P.version<u.version&&C(T)}else C(T);return o.get(T)}function w(){for(let T in r){let P=r[T].deref();P!==void 0&&p(P)}}return{get:g,update:x,getWireframeAttribute:_,dispose:w}}function Cd(e,n,t){let a;function r(C){a=C}let o,s;function c(C){o=C.type,s=C.bytesPerElement}function p(C,_){e.drawElements(a,_,o,C*s),t.update(_,a,1)}function g(C,_,w){w!==0&&(e.drawElementsInstanced(a,_,o,C*s,w),t.update(_,a,w))}function x(C,_,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,o,C,0,w);let P=0;for(let u=0;u<w;u++)P+=_[u];t.update(P,a,1)}this.setMode=r,this.setIndex=c,this.render=p,this.renderInstances=g,this.renderMultiDraw=x}function Ld(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(o,s,c){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=c*(o/3);break;case e.LINES:t.lines+=c*(o/2);break;case e.LINE_STRIP:t.lines+=c*(o-1);break;case e.LINE_LOOP:t.lines+=c*o;break;case e.POINTS:t.points+=c*o;break;default:(0,i.error)("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:a}}function Pd(e,n,t){let a=new WeakMap,r=new i.Vector4;function o(s,c,p){let g=s.morphTargetInfluences,x=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,C=x!==void 0?x.length:0,_=a.get(c);if(_===void 0||_.count!==C){let U=function(){f.dispose(),a.delete(c),c.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let w=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,P=c.morphAttributes.color!==void 0,u=c.morphAttributes.position||[],d=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],N=0;w===!0&&(N=1),T===!0&&(N=2),P===!0&&(N=3);let A=c.attributes.position.count*N,S=1;A>n.maxTextureSize&&(S=Math.ceil(A/n.maxTextureSize),A=n.maxTextureSize);let M=new Float32Array(A*S*4*C),f=new i.DataArrayTexture(M,A,S,C);f.type=i.FloatType,f.needsUpdate=!0;let v=N*4;for(let D=0;D<C;D++){let O=u[D],X=d[D],H=E[D],W=A*S*4*D;for(let V=0;V<O.count;V++){let Z=V*v;w===!0&&(r.fromBufferAttribute(O,V),M[W+Z+0]=r.x,M[W+Z+1]=r.y,M[W+Z+2]=r.z,M[W+Z+3]=0),T===!0&&(r.fromBufferAttribute(X,V),M[W+Z+4]=r.x,M[W+Z+5]=r.y,M[W+Z+6]=r.z,M[W+Z+7]=0),P===!0&&(r.fromBufferAttribute(H,V),M[W+Z+8]=r.x,M[W+Z+9]=r.y,M[W+Z+10]=r.z,M[W+Z+11]=H.itemSize===4?r.w:1)}}_={count:C,texture:f,size:new i.Vector2(A,S)},a.set(c,_),c.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let w=0;for(let P=0;P<g.length;P++)w+=g[P];let T=c.morphTargetsRelative?1:1-w;p.getUniforms().setValue(e,"morphTargetBaseInfluence",T),p.getUniforms().setValue(e,"morphTargetInfluences",g)}p.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:o}}function Dd(e,n,t,a,r){let o=new WeakMap;function s(g){let x=r.render.frame,C=g.geometry,_=n.get(g,C);if(o.get(_)!==x&&(n.update(_),o.set(_,x)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),o.get(g)!==x&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),o.set(g,x))),g.isSkinnedMesh){let w=g.skeleton;o.get(w)!==x&&(w.update(),o.set(w,x))}return _}function c(){o=new WeakMap}function p(g){let x=g.target;x.removeEventListener("dispose",p),a.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:s,dispose:c}}var Id={[i.LinearToneMapping]:"LINEAR_TONE_MAPPING",[i.ReinhardToneMapping]:"REINHARD_TONE_MAPPING",[i.CineonToneMapping]:"CINEON_TONE_MAPPING",[i.ACESFilmicToneMapping]:"ACES_FILMIC_TONE_MAPPING",[i.AgXToneMapping]:"AGX_TONE_MAPPING",[i.NeutralToneMapping]:"NEUTRAL_TONE_MAPPING",[i.CustomToneMapping]:"CUSTOM_TONE_MAPPING"};function Ud(e,n,t,a,r,o){let s=new i.WebGLRenderTarget(n,t,{type:e,depthBuffer:r,stencilBuffer:o,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,p=null,g=null,x=new i.BufferGeometry;x.setAttribute("position",new i.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new i.Float32BufferAttribute([0,2,0,0,2,0],2));let C=new i.RawShaderMaterial({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new i.Mesh(x,C),w=new i.OrthographicCamera(-1,1,1,-1,0,1),T=null,P=null,u=!1,d,E=null,N=[],A=!1,S=performance.now();this.setSize=function(M,f){s.setSize(M,f),c!==null&&c.setSize(M,f),p!==null&&p.setSize(M,f);for(let v=0;v<N.length;v++){let U=N[v];U.setSize&&U.setSize(M,f)}},this.setEffects=function(M){N=M,A=N.length>0&&N[0].isRenderPass===!0;let f=s.width,v=s.height;N.length>0&&c===null&&(c=new i.WebGLRenderTarget(f,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}),p=new i.WebGLRenderTarget(f,v,{type:i.HalfFloatType,depthBuffer:!1,stencilBuffer:!1}));let U=r===!0&&N.some(D=>D.needsDepthTexture===!0);U!==(s.depthTexture!==null)&&(U===!0&&g===null&&(g=new i.DepthTexture(f,v),o===!0&&(g.format=i.DepthStencilFormat,g.type=i.UnsignedInt248Type)),s.dispose(),s.depthTexture=U?g:null,s.resolveDepthBuffer=U,s.storeMultisampledDepthBuffer=U);for(let D=0;D<N.length;D++){let O=N[D];O.setSize&&O.setSize(f,v),U&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(g)}},this.begin=function(M,f){if(u||M.toneMapping===i.NoToneMapping&&N.length===0)return!1;if(E=f,f!==null){let v=f.width,U=f.height;(s.width!==v||s.height!==U)&&this.setSize(v,U)}return A===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=i.NoToneMapping,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=d,u=!0;let f=performance.now(),v=(f-S)/1e3;S=f;let U=s,D=c;for(let O=0;O<N.length;O++){let X=N[O];X.enabled!==!1&&(X.render(M,D,U,v),X.needsSwap!==!1&&(U=D,D=D===c?p:c))}if(T!==M.outputColorSpace||P!==M.toneMapping){T=M.outputColorSpace,P=M.toneMapping,C.defines={},i.ColorManagement.getTransfer(T)===i.SRGBTransfer&&(C.defines.SRGB_TRANSFER="");let O=Id[P];O&&(C.defines[O]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(E),M.render(_,w),E=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),p!==null&&p.dispose(),g!==null&&g.dispose(),x.dispose(),C.dispose()}}var Uo=new i.Texture,No=new i.DepthTexture(1,1),Fo=new i.CubeDepthTexture(1),Oo=new i.DataArrayTexture,Ho=new i.Data3DTexture,Bo=new i.CubeTexture,po=[],ho=[],mo=new Float32Array(16),go=new Float32Array(9),_o=new Float32Array(4);function ci(e,n,t){let a=e[0];if(a<=0||a>0)return e;let r=n*t,o=po[r];if(o===void 0&&(o=new Float32Array(r),po[r]=o),n!==0){a.toArray(o,0);for(let s=1,c=0;s!==n;++s)c+=t,e[s].toArray(o,c)}return o}function Vt(e,n){if(e.length!==n.length)return!1;for(let t=0,a=e.length;t<a;t++)if(e[t]!==n[t])return!1;return!0}function kt(e,n){for(let t=0,a=n.length;t<a;t++)e[t]=n[t]}function ta(e,n){let t=ho[n];t===void 0&&(t=new Int32Array(n),ho[n]=t);for(let a=0;a!==n;++a)t[a]=e.allocateTextureUnit();return t}function Nd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Fd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Vt(t,n))return;e.uniform2fv(this.addr,n),kt(t,n)}}function Od(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Vt(t,n))return;e.uniform3fv(this.addr,n),kt(t,n)}}function Hd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Vt(t,n))return;e.uniform4fv(this.addr,n),kt(t,n)}}function Bd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Vt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),kt(t,n)}else{if(Vt(t,a))return;_o.set(a),e.uniformMatrix2fv(this.addr,!1,_o),kt(t,a)}}function Gd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Vt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),kt(t,n)}else{if(Vt(t,a))return;go.set(a),e.uniformMatrix3fv(this.addr,!1,go),kt(t,a)}}function Vd(e,n){let t=this.cache,a=n.elements;if(a===void 0){if(Vt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),kt(t,n)}else{if(Vt(t,a))return;mo.set(a),e.uniformMatrix4fv(this.addr,!1,mo),kt(t,a)}}function kd(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function zd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Vt(t,n))return;e.uniform2iv(this.addr,n),kt(t,n)}}function Wd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Vt(t,n))return;e.uniform3iv(this.addr,n),kt(t,n)}}function Xd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Vt(t,n))return;e.uniform4iv(this.addr,n),kt(t,n)}}function qd(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Yd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Vt(t,n))return;e.uniform2uiv(this.addr,n),kt(t,n)}}function $d(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Vt(t,n))return;e.uniform3uiv(this.addr,n),kt(t,n)}}function Kd(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Vt(t,n))return;e.uniform4uiv(this.addr,n),kt(t,n)}}function na(e){return e.version===0&&(e.compareFunction=i.AlwaysCompare,e.needsUpdate=!0),e}function Zd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_2D_SHADOW?o=na(No):o=Uo,t.setTexture2D(n||o,r)}function Qd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(n||Ho,r)}function jd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=na(Fo):o=Bo,t.setTextureCube(n||o,r)}function Jd(e,n,t){let a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(n||Oo,r)}function eu(e){switch(e){case 5126:return Nd;case 35664:return Fd;case 35665:return Od;case 35666:return Hd;case 35674:return Bd;case 35675:return Gd;case 35676:return Vd;case 5124:case 35670:return kd;case 35667:case 35671:return zd;case 35668:case 35672:return Wd;case 35669:case 35673:return Xd;case 5125:return qd;case 36294:return Yd;case 36295:return $d;case 36296:return Kd;case 35678:case 36198:case 36298:case 36306:case 35682:return Zd;case 35679:case 36299:case 36307:return Qd;case 35680:case 36300:case 36308:case 36293:return jd;case 36289:case 36303:case 36311:case 36292:return Jd}}function tu(e,n){e.uniform1fv(this.addr,n)}function nu(e,n){let t=ci(n,this.size,2);e.uniform2fv(this.addr,t)}function iu(e,n){let t=ci(n,this.size,3);e.uniform3fv(this.addr,t)}function au(e,n){let t=ci(n,this.size,4);e.uniform4fv(this.addr,t)}function ru(e,n){let t=ci(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ou(e,n){let t=ci(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function su(e,n){let t=ci(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function lu(e,n){e.uniform1iv(this.addr,n)}function cu(e,n){e.uniform2iv(this.addr,n)}function fu(e,n){e.uniform3iv(this.addr,n)}function du(e,n){e.uniform4iv(this.addr,n)}function uu(e,n){e.uniform1uiv(this.addr,n)}function pu(e,n){e.uniform2uiv(this.addr,n)}function hu(e,n){e.uniform3uiv(this.addr,n)}function mu(e,n){e.uniform4uiv(this.addr,n)}function gu(e,n,t){let a=this.cache,r=n.length,o=ta(t,r);Vt(a,o)||(e.uniform1iv(this.addr,o),kt(a,o));let s;this.type===e.SAMPLER_2D_SHADOW?s=na(No):s=Uo;for(let c=0;c!==r;++c)t.setTexture2D(n[c]||s,o[c])}function _u(e,n,t){let a=this.cache,r=n.length,o=ta(t,r);Vt(a,o)||(e.uniform1iv(this.addr,o),kt(a,o));for(let s=0;s!==r;++s)t.setTexture3D(n[s]||Ho,o[s])}function vu(e,n,t){let a=this.cache,r=n.length,o=ta(t,r);Vt(a,o)||(e.uniform1iv(this.addr,o),kt(a,o));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=na(Fo):s=Bo;for(let c=0;c!==r;++c)t.setTextureCube(n[c]||s,o[c])}function Eu(e,n,t){let a=this.cache,r=n.length,o=ta(t,r);Vt(a,o)||(e.uniform1iv(this.addr,o),kt(a,o));for(let s=0;s!==r;++s)t.setTexture2DArray(n[s]||Oo,o[s])}function xu(e){switch(e){case 5126:return tu;case 35664:return nu;case 35665:return iu;case 35666:return au;case 35674:return ru;case 35675:return ou;case 35676:return su;case 5124:case 35670:return lu;case 35667:case 35671:return cu;case 35668:case 35672:return fu;case 35669:case 35673:return du;case 5125:return uu;case 36294:return pu;case 36295:return hu;case 36296:return mu;case 35678:case 36198:case 36298:case 36306:case 35682:return gu;case 35679:case 36299:case 36307:return _u;case 35680:case 36300:case 36308:case 36293:return vu;case 36289:case 36303:case 36311:case 36292:return Eu}}var Ka=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.setValue=eu(t.type)}},Za=class{constructor(n,t,a){this.id=n,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xu(t.type)}},Qa=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,a){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let c=r[o];c.setValue(n,t[c.id],a)}}},qa=/(\w+)(\])?(\[|\.)?/g;function vo(e,n){e.seq.push(n),e.map[n.id]=n}function Mu(e,n,t){let a=e.name,r=a.length;for(qa.lastIndex=0;;){let o=qa.exec(a),s=qa.lastIndex,c=o[1],p=o[2]==="]",g=o[3];if(p&&(c=c|0),g===void 0||g==="["&&s+2===r){vo(t,g===void 0?new Ka(c,e,n):new Za(c,e,n));break}else{let C=t.map[c];C===void 0&&(C=new Qa(c),vo(t,C)),t=C}}}var oi=class{constructor(n,t){this.seq=[],this.map={};let a=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let c=n.getActiveUniform(t,s),p=n.getUniformLocation(t,c.name);Mu(c,p,this)}let r=[],o=[];for(let s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(n,t,a,r){let o=this.map[t];o!==void 0&&o.setValue(n,a,r)}setOptional(n,t,a){let r=t[a];r!==void 0&&this.setValue(n,a,r)}static upload(n,t,a,r){for(let o=0,s=t.length;o!==s;++o){let c=t[o],p=a[c.id];p.needsUpdate!==!1&&c.setValue(n,p.value,r)}}static seqWithValue(n,t){let a=[];for(let r=0,o=n.length;r!==o;++r){let s=n[r];s.id in t&&a.push(s)}return a}};function Eo(e,n,t){let a=e.createShader(n);return e.shaderSource(a,t),e.compileShader(a),a}var Su=37297,Tu=0;function Ru(e,n){let t=e.split(`
`),a=[],r=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let s=r;s<o;s++){let c=s+1;a.push(`${c===n?">":" "} ${c}: ${t[s]}`)}return a.join(`
`)}var xo=new i.Matrix3;function bu(e){i.ColorManagement._getMatrix(xo,i.ColorManagement.workingColorSpace,e);let n=`mat3( ${xo.elements.map(t=>t.toFixed(4))} )`;switch(i.ColorManagement.getTransfer(e)){case i.LinearTransfer:return[n,"LinearTransferOETF"];case i.SRGBTransfer:return[n,"sRGBTransferOETF"];default:return(0,i.warn)("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Mo(e,n,t){let a=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(a&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let c=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Ru(e.getShaderSource(n),c)}else return o}function Au(e,n){let t=bu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wu={[i.LinearToneMapping]:"Linear",[i.ReinhardToneMapping]:"Reinhard",[i.CineonToneMapping]:"Cineon",[i.ACESFilmicToneMapping]:"ACESFilmic",[i.AgXToneMapping]:"AgX",[i.NeutralToneMapping]:"Neutral",[i.CustomToneMapping]:"Custom"};function yu(e,n){let t=wu[n];return t===void 0?((0,i.warn)("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qi=new i.Vector3;function Cu(){i.ColorManagement.getLuminanceCoefficients(Qi);let e=Qi.x.toFixed(4),n=Qi.y.toFixed(4),t=Qi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ri).join(`
`)}function Pu(e){let n=[];for(let t in e){let a=e[t];a!==!1&&n.push("#define "+t+" "+a)}return n.join(`
`)}function Du(e,n){let t={},a=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let o=e.getActiveAttrib(n,r),s=o.name,c=1;o.type===e.FLOAT_MAT2&&(c=2),o.type===e.FLOAT_MAT3&&(c=3),o.type===e.FLOAT_MAT4&&(c=4),t[s]={type:o.type,location:e.getAttribLocation(n,s),locationSize:c}}return t}function Ri(e){return e!==""}function So(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function To(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Iu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(e){return e.replace(Iu,Uu)}function Uu(e,n){let t=it[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ja(t)}var Nu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ro(e){return e.replace(Nu,Fu)}function Fu(e,n,t,a){let r="";for(let o=parseInt(n);o<parseInt(t);o++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function bo(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var Ou={[i.PCFShadowMap]:"SHADOWMAP_TYPE_PCF",[i.VSMShadowMap]:"SHADOWMAP_TYPE_VSM"};function Hu(e){return Ou[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bu={[i.CubeRefractionMapping]:"ENVMAP_MODE_REFRACTION"};function Gu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Bu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vu={[i.MultiplyOperation]:"ENVMAP_BLENDING_MULTIPLY",[i.MixOperation]:"ENVMAP_BLENDING_MIX",[i.AddOperation]:"ENVMAP_BLENDING_ADD"};function ku(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Vu[e.combine]||"ENVMAP_BLENDING_NONE"}function zu(e,n,t,a){let r=e.getContext(),o=t.defines,s=t.vertexShader,c=t.fragmentShader,p=Hu(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=Gu(t),C=ku(t),_=Lu(t),w=Pu(o),T=r.createProgram(),P,u,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Ri).join(`
`),P.length>0&&(P+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Ri).join(`
`),u.length>0&&(u+=`
`)):(P=[bo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),u=[bo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==i.NoToneMapping?"#define TONE_MAPPING":"",t.toneMapping!==i.NoToneMapping?it.tonemapping_pars_fragment:"",t.toneMapping!==i.NoToneMapping?yu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Au("linearToOutputTexel",t.outputColorSpace),Cu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ri).join(`
`)),s=ja(s),s=So(s,t),s=To(s,t),c=ja(c),c=So(c,t),c=To(c,t),s=Ro(s),c=Ro(c),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,P=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,u=["#define varying in",t.glslVersion===i.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=d+P+s,N=d+u+c,A=Eo(r,r.VERTEX_SHADER,E),S=Eo(r,r.FRAGMENT_SHADER,N);r.attachShader(T,A),r.attachShader(T,S),t.index0AttributeName!==void 0?r.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function M(D){if(e.debug.checkShaderErrors){let O=r.getProgramInfoLog(T)||"",X=r.getShaderInfoLog(A)||"",H=r.getShaderInfoLog(S)||"",W=O.trim(),V=X.trim(),Z=H.trim(),G=!0,Q=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,T,A,S);else{let K=Mo(r,A,"vertex"),Y=Mo(r,S,"fragment");(0,i.error)("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+K+`
`+Y)}else W!==""?(0,i.warn)("WebGLProgram: Program Info Log:",W):(V===""||Z==="")&&(Q=!1);Q&&(D.diagnostics={runnable:G,programLog:W,vertexShader:{log:V,prefix:P},fragmentShader:{log:Z,prefix:u}})}r.deleteShader(A),r.deleteShader(S),f=new oi(r,T),v=Du(r,T)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(T,Su)),U},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tu++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=A,this.fragmentShader=S,this}var Wu=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,a){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,a=t.get(n);return a===void 0&&(a=new Set,t.set(n,a)),a}_getShaderStage(n){let t=this.shaderCache,a=t.get(n);return a===void 0&&(a=new er(n),t.set(n,a)),a}},er=class{constructor(n){this.id=Wu++,this.code=n,this.usedTimes=0}};function Xu(e){return e===i.RGFormat||e===i.RG11_EAC_Format||e===i.RED_GREEN_RGTC2_Format}function qu(e,n,t,a,r,o){let s=new i.Layers,c=new Ja,p=new Set,g=[],x=new Map,C=a.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(f){return p.add(f),f===0?"uv":`uv${f}`}function T(f,v,U,D,O,X){let H=D.fog,W=O.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=n.get(f.envMap||V,Z),Q=_[f.type],K=a.precision;f.precision!==null&&(K=a.getMaxPrecision(f.precision),K!==f.precision&&(0,i.warn)("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Y!==void 0?Y.length:0,ue=0;W.morphAttributes.position!==void 0&&(ue=1),W.morphAttributes.normal!==void 0&&(ue=2),W.morphAttributes.color!==void 0&&(ue=3);let We,L,k,ae;if(Q){let Te=Rn[Q];We=Te.vertexShader,L=Te.fragmentShader}else{We=f.vertexShader,L=f.fragmentShader;let Te=c.getVertexShaderStage(f),nt=c.getFragmentShaderStage(f);c.update(f,Te,nt),k=Te.id,ae=nt.id}let me=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,qe=O.isBatchedMesh===!0,re=!!f.map,De=!!f.matcap,je=!!G,Qe=je&&G.isPMREMTexture===!0,xt=!!f.aoMap,ct=!!f.lightMap,bt=!!f.bumpMap&&f.wireframe===!1,tt=!!f.normalMap,St=!!f.displacementMap,ut=!!f.emissiveMap,$t=!!f.metalnessMap,Jt=!!f.roughnessMap,nn=f.anisotropy>0,y=f.clearcoat>0,Ge=f.diffuseRoughness>0,we=f.dispersion>0,Me=f.retroreflectivity>0,oe=f.iridescence>0,Xe=f.sheen>0,pe=f.transmission>0,ye=nn&&!!f.anisotropyMap,R=y&&!!f.clearcoatMap,h=y&&!!f.clearcoatNormalMap,B=y&&!!f.clearcoatRoughnessMap,ie=Ge&&!!f.diffuseRoughnessMap,ne=oe&&!!f.iridescenceMap,he=oe&&!!f.iridescenceThicknessMap,_e=Xe&&!!f.sheenColorMap,J=Xe&&!!f.sheenRoughnessMap,te=!!f.specularMap,ge=!!f.specularColorMap,Ie=!!f.specularIntensityMap,I=pe&&!!f.transmissionMap,j=pe&&!!f.thicknessMap,se=!!f.gradientMap,fe=!!f.alphaMap,xe=f.alphaTest>0,Se=!!f.alphaHash,Ye=!!f.extensions,le=i.NoToneMapping;f.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(le=e.toneMapping);let et=Qe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:Q,shaderType:f.type,shaderName:f.name,vertexShader:We,fragmentShader:L,defines:f.defines,customVertexShaderID:k,customFragmentShaderID:ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:qe,batchingColor:qe&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,outputColorSpace:me===null?e.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:i.ColorManagement.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:re,matcap:De,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?et.length-1:null,envMapSize:Qe?et[0].width:null,aoMap:xt,lightMap:ct,bumpMap:bt,normalMap:tt,displacementMap:St,emissiveMap:ut,normalMapObjectSpace:tt&&f.normalMapType===i.ObjectSpaceNormalMap,normalMapTangentSpace:tt&&f.normalMapType===i.TangentSpaceNormalMap,packedNormalMap:tt&&f.normalMapType===i.TangentSpaceNormalMap&&Xu(f.normalMap.format),metalnessMap:$t,roughnessMap:Jt,anisotropy:nn,anisotropyMap:ye,clearcoat:y,clearcoatMap:R,clearcoatNormalMap:h,clearcoatRoughnessMap:B,diffuseRoughness:Ge,diffuseRoughnessMap:ie,dispersion:we,retroreflection:Me,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:he,sheen:Xe,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:te,specularColorMap:ge,specularIntensityMap:Ie,transmission:pe,transmissionMap:I,thicknessMap:j,gradientMap:se,opaque:f.transparent===!1&&f.blending===i.NormalBlending&&f.alphaToCoverage===!1,alphaMap:fe,alphaTest:xe,alphaHash:Se,combine:f.combine,mapUv:re&&w(f.map.channel),aoMapUv:xt&&w(f.aoMap.channel),lightMapUv:ct&&w(f.lightMap.channel),bumpMapUv:bt&&w(f.bumpMap.channel),normalMapUv:tt&&w(f.normalMap.channel),displacementMapUv:St&&w(f.displacementMap.channel),emissiveMapUv:ut&&w(f.emissiveMap.channel),metalnessMapUv:$t&&w(f.metalnessMap.channel),roughnessMapUv:Jt&&w(f.roughnessMap.channel),anisotropyMapUv:ye&&w(f.anisotropyMap.channel),clearcoatMapUv:R&&w(f.clearcoatMap.channel),clearcoatNormalMapUv:h&&w(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&w(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&w(f.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&w(f.iridescenceMap.channel),iridescenceThicknessMapUv:he&&w(f.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&w(f.sheenColorMap.channel),sheenRoughnessMapUv:J&&w(f.sheenRoughnessMap.channel),specularMapUv:te&&w(f.specularMap.channel),specularColorMapUv:ge&&w(f.specularColorMap.channel),specularIntensityMapUv:Ie&&w(f.specularIntensityMap.channel),transmissionMapUv:I&&w(f.transmissionMap.channel),thicknessMapUv:j&&w(f.thicknessMap.channel),alphaMapUv:fe&&w(f.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(tt||nn),vertexNormals:!!W.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(re||fe),fog:!!H,useFog:f.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||W.attributes.normal===void 0&&tt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Te=>Te.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:le,decodeVideoTexture:re&&f.map.isVideoTexture===!0&&i.ColorManagement.getTransfer(f.map.colorSpace)===i.SRGBTransfer,decodeVideoTextureEmissive:ut&&f.emissiveMap.isVideoTexture===!0&&i.ColorManagement.getTransfer(f.emissiveMap.colorSpace)===i.SRGBTransfer,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===i.DoubleSide,flipSided:f.side===i.BackSide,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ye&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&f.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Be.vertexUv1s=p.has(1),Be.vertexUv2s=p.has(2),Be.vertexUv3s=p.has(3),p.clear(),Be}function P(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let U in f.defines)v.push(U),v.push(f.defines[U]);return f.isRawShaderMaterial===!1&&(u(v,f),d(v,f)),v.push(f.customProgramCacheKey),v.join()}function u(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapPMREM),f.push(v.envMapMaxLod),f.push(v.envMapSize),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.diffuseRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbeGrids),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function d(f,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function E(f){let v=_[f.type],U;if(v){let D=Rn[v];U=i.UniformsUtils.clone(D.uniforms)}else U=f.uniforms;return U}function N(f,v){let U=x.get(v);return U!==void 0?++U.usedTimes:(U=new zu(e,v,f,r),g.push(U),x.set(v,U)),U}function A(f){if(--f.usedTimes===0){let v=g.indexOf(f);g[v]=g[g.length-1],g.pop(),x.delete(f.cacheKey),f.destroy()}}function S(f){c.remove(f)}function M(){c.dispose()}return{getParameters:T,getProgramCacheKey:P,getUniforms:E,acquireProgram:N,releaseProgram:A,releaseShaderCache:S,programs:g,dispose:M}}function Yu(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let c=e.get(s);return c===void 0&&(c={},e.set(s,c)),c}function a(s){e.delete(s)}function r(s,c,p){e.get(s)[c]=p}function o(){e=new WeakMap}return{has:n,get:t,remove:a,update:r,dispose:o}}function $u(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ao(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function wo(){let e=[],n=0,t=[],a=[],r=[];function o(){n=0,t.length=0,a.length=0,r.length=0}function s(_){let w=0;return _.isInstancedMesh&&(w+=2),_.isSkinnedMesh&&(w+=1),w}function c(_,w,T,P,u,d){let E=e[n];return E===void 0?(E={id:_.id,object:_,geometry:w,material:T,materialVariant:s(_),groupOrder:P,renderOrder:_.renderOrder,z:u,group:d},e[n]=E):(E.id=_.id,E.object=_,E.geometry=w,E.material=T,E.materialVariant=s(_),E.groupOrder=P,E.renderOrder=_.renderOrder,E.z=u,E.group=d),n++,E}function p(_,w,T,P,u,d,E){E.reversedDepth===!0&&(u=-u);let N=c(_,w,T,P,u,d);T.transmission>0?a.push(N):T.transparent===!0?r.push(N):t.push(N)}function g(_,w,T,P,u,d){let E=c(_,w,T,P,u,d);T.transmission>0?a.unshift(E):T.transparent===!0?r.unshift(E):t.unshift(E)}function x(_,w){t.length>1&&t.sort(_||$u),a.length>1&&a.sort(w||Ao),r.length>1&&r.sort(w||Ao)}function C(){for(let _=n,w=e.length;_<w;_++){let T=e[_];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:a,transparent:r,init:o,push:p,unshift:g,finish:C,sort:x}}function Ku(){let e=new WeakMap;function n(a,r){let o=e.get(a),s;return o===void 0?(s=new wo,e.set(a,[s])):r>=o.length?(s=new wo,o.push(s)):s=o[r],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function Zu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new i.Vector3,color:new i.Color};break;case"SpotLight":t={position:new i.Vector3,direction:new i.Vector3,color:new i.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new i.Vector3,color:new i.Color,distance:0,decay:0};break;case"HemisphereLight":t={direction:new i.Vector3,skyColor:new i.Color,groundColor:new i.Color};break;case"RectAreaLight":t={color:new i.Color,position:new i.Vector3,halfWidth:new i.Vector3,halfHeight:new i.Vector3};break}return e[n.id]=t,t}}}function Qu(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var ju=0;function Ju(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function ep(e){let n=new Zu,t=Qu(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new i.Vector3,o=new i.Matrix4,s=new i.Matrix4;function c(g){let x=0,C=0,_=0,w=0,T=0,P=0,u=0,d=0,E=0,N=0,A=0,S=0,M=0,f=0,v=0,U=0;g.sort(Ju);for(let O=0,X=g.length;O<X;O++){let H=g[O],W=H.color,V=H.intensity,Z=H.distance,G=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===i.RGFormat?G=H.shadow.map.texture:G=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)x+=W.r*V,C+=W.g*V,_+=W.b*V;else if(H.isSunLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),a.sunShadow[T]=Y,a.sunShadowMap[T]=G;let ee=K.getViewportCount();for(let ue=0;ue<ee;ue++)a.sunShadowMatrix[P+ue]=K.getMatrix(ue),a.sunShadowCascade[P+ue]=K._cascadeData[ue];P+=ee,T++}a.sun[w]=Q,w++}else if(H.isDirectionalLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.directionalShadow[u]=Y,a.directionalShadowMap[u]=G,a.directionalShadowMatrix[u]=H.shadow.matrix,S++}a.directional[u]=Q,u++}else if(H.isSpotLight){let Q=n.get(H);Q.position.setFromMatrixPosition(H.matrixWorld),Q.color.copy(W).multiplyScalar(V),Q.distance=Z,Q.coneCos=Math.cos(H.angle),Q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Q.decay=H.decay,a.spot[E]=Q;let K=H.shadow;if(H.map&&(a.spotLightMap[v]=H.map,v++,K.updateMatrices(H),H.castShadow&&U++),a.spotLightMatrix[E]=K.matrix,H.castShadow){let Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,a.spotShadow[E]=Y,a.spotShadowMap[E]=G,f++}E++}else if(H.isRectAreaLight){let Q=n.get(H);Q.color.copy(W).multiplyScalar(V),Q.halfWidth.set(H.width*.5,0,0),Q.halfHeight.set(0,H.height*.5,0),a.rectArea[N]=Q,N++}else if(H.isPointLight){let Q=n.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),Q.distance=H.distance,Q.decay=H.decay,H.castShadow){let K=H.shadow,Y=t.get(H);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,a.pointShadow[d]=Y,a.pointShadowMap[d]=G,a.pointShadowMatrix[d]=H.shadow.matrix,M++}a.point[d]=Q,d++}else if(H.isHemisphereLight){let Q=n.get(H);Q.skyColor.copy(H.color).multiplyScalar(V),Q.groundColor.copy(H.groundColor).multiplyScalar(V),a.hemi[A]=Q,A++}}N>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Re.LTC_FLOAT_1,a.rectAreaLTC2=Re.LTC_FLOAT_2):(a.rectAreaLTC1=Re.LTC_HALF_1,a.rectAreaLTC2=Re.LTC_HALF_2)),a.ambient[0]=x,a.ambient[1]=C,a.ambient[2]=_;let D=a.hash;(D.sunLength!==w||D.directionalLength!==u||D.pointLength!==d||D.spotLength!==E||D.rectAreaLength!==N||D.hemiLength!==A||D.numSunShadows!==T||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==f||D.numSpotMaps!==v)&&(a.sun.length=w,a.directional.length=u,a.spot.length=E,a.rectArea.length=N,a.point.length=d,a.hemi.length=A,a.sunShadow.length=T,a.sunShadowMap.length=T,a.sunShadowMatrix.length=P,a.sunShadowCascade.length=P,a.directionalShadow.length=S,a.directionalShadowMap.length=S,a.directionalShadowMatrix.length=S,a.pointShadow.length=M,a.pointShadowMap.length=M,a.pointShadowMatrix.length=M,a.spotShadow.length=f,a.spotShadowMap.length=f,a.spotLightMatrix.length=f+v-U,a.spotLightMap.length=v,a.numSpotLightShadowsWithMaps=U,D.sunLength=w,D.directionalLength=u,D.pointLength=d,D.spotLength=E,D.rectAreaLength=N,D.hemiLength=A,D.numSunShadows=T,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=f,D.numSpotMaps=v,a.version=ju++)}function p(g,x){let C=0,_=0,w=0,T=0,P=0,u=0,d=x.matrixWorldInverse;for(let E=0,N=g.length;E<N;E++){let A=g[E];if(A.isSunLight){let S=a.sun[C];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(d),C++}else if(A.isDirectionalLight){let S=a.directional[_];S.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),_++}else if(A.isSpotLight){let S=a.spot[T];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),T++}else if(A.isRectAreaLight){let S=a.rectArea[P];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(d),s.identity(),o.copy(A.matrixWorld),o.premultiply(d),s.extractRotation(o),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),P++}else if(A.isPointLight){let S=a.point[w];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(d),w++}else if(A.isHemisphereLight){let S=a.hemi[u];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(d),u++}}}return{setup:c,setupView:p,state:a}}function yo(e){let n=new ep(e),t=[],a=[],r=[];function o(C){x.camera=C,t.length=0,a.length=0,r.length=0}function s(C){C.isLightProbeGrid?r.push(C):t.push(C)}function c(C){a.push(C)}function p(){n.setup(t),r.sort((C,_)=>C.priority-_.priority||C.id-_.id)}function g(C){n.setupView(t,C)}let x={lightsArray:t,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:x,setupLights:p,setupLightsView:g,pushLight:s,pushShadow:c}}function tp(e){let n=new WeakMap;function t(r,o=0){let s=n.get(r),c;return s===void 0?(c=new yo(e),n.set(r,[c])):o>=s.length?(c=new yo(e),s.push(c)):c=s[o],c}function a(){n=new WeakMap}return{get:t,dispose:a}}var np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ip=`uniform sampler2D shadow_pass;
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
}`,ap=[new i.Vector3(1,0,0),new i.Vector3(-1,0,0),new i.Vector3(0,1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1)],rp=[new i.Vector3(0,-1,0),new i.Vector3(0,-1,0),new i.Vector3(0,0,1),new i.Vector3(0,0,-1),new i.Vector3(0,-1,0),new i.Vector3(0,-1,0)],Co=new i.Matrix4,Ti=new i.Vector3,Ya=new i.Vector3;function op(e,n,t){let a=new i.Frustum,r=new i.Vector2,o=new i.Vector2,s=new i.Vector4,c=new i.MeshDepthMaterial,p=new i.MeshDistanceMaterial,g={},x=t.maxTextureSize,C={[i.FrontSide]:i.BackSide,[i.BackSide]:i.FrontSide,[i.DoubleSide]:i.DoubleSide},_=new i.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i.Vector2},radius:{value:4}},vertexShader:np,fragmentShader:ip}),w=_.clone();w.defines.HORIZONTAL_PASS=1;let T=new i.BufferGeometry;T.setAttribute("position",new i.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new i.Mesh(T,_),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i.PCFShadowMap;let d=this.type;this.render=function(M,f,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===i.PCFSoftShadowMap&&((0,i.warn)("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i.PCFShadowMap);let U=e.getRenderTarget(),D=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),X=e.state;X.setBlending(i.NoBlending),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=d!==this.type;H&&f.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=M.length;W<V;W++){let Z=M[W],G=Z.shadow;if(G===void 0){(0,i.warn)("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let Q=G.getFrameExtents();r.multiply(Q),o.copy(G.mapSize),(r.x>x||r.y>x)&&(r.x>x&&(o.x=Math.floor(x/Q.x),r.x=o.x*Q.x,G.mapSize.x=o.x),r.y>x&&(o.y=Math.floor(x/Q.y),r.y=o.y*Q.y,G.mapSize.y=o.y));let K=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===i.VSMShadowMap){if(Z.isPointLight){(0,i.warn)("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType,minFilter:i.LinearFilter,magFilter:i.LinearFilter,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new i.DepthTexture(r.x,r.y,i.FloatType),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=i.DepthFormat,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=i.NearestFilter,G.map.depthTexture.magFilter=i.NearestFilter}else Z.isPointLight?(G.map=new bi(r.x),G.map.depthTexture=new i.CubeDepthTexture(r.x,i.UnsignedIntType)):(G.map=new i.WebGLRenderTarget(r.x,r.y),G.map.depthTexture=new i.DepthTexture(r.x,r.y,i.UnsignedIntType)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=i.DepthFormat,this.type===i.PCFShadowMap?(G.map.depthTexture.compareFunction=K?i.GreaterEqualCompare:i.LessEqualCompare,G.map.depthTexture.minFilter=i.LinearFilter,G.map.depthTexture.magFilter=i.LinearFilter):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=i.NearestFilter,G.map.depthTexture.magFilter=i.NearestFilter);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,v);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let ue=0;ue<Y;ue++){let We=G.getCamera(ue);if(Z.isPointLight){let L=G.camera,k=G.matrix,ae=Z.distance||L.far;ae!==L.far&&(L.far=ae,L.updateProjectionMatrix()),Ti.setFromMatrixPosition(Z.matrixWorld),L.position.copy(Ti),Ya.copy(L.position),Ya.add(ap[ue]),L.up.copy(rp[ue]),L.lookAt(Ya),L.updateMatrixWorld(),k.makeTranslation(-Ti.x,-Ti.y,-Ti.z),Co.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Co,L.coordinateSystem,L.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,ue),e.clear();else{ue===0&&(e.setRenderTarget(G.map),e.clear());let L=G.getViewport(ue);s.set(o.x*L.x,o.y*L.y,o.x*L.z,o.y*L.w),X.viewport(s)}a=G.getFrustum(ue),A(f,v,We,Z,ee,this.type)}G.isPointLightShadow!==!0&&this.type===i.VSMShadowMap&&E(G,v),G.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(U,D,O)};function E(M,f){let v=n.update(P);_.defines.VSM_SAMPLES!==M.blurSamples&&(_.defines.VSM_SAMPLES=M.blurSamples,w.defines.VSM_SAMPLES=M.blurSamples,_.needsUpdate=!0,w.needsUpdate=!0),M.mapPass===null?M.mapPass=new i.WebGLRenderTarget(r.x,r.y,{format:i.RGFormat,type:i.HalfFloatType}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),_.uniforms.shadow_pass.value=M.map.depthTexture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(f,null,v,_,P,null),w.uniforms.shadow_pass.value=M.mapPass.texture,w.uniforms.resolution.value.set(M.map.width,M.map.height),w.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(f,null,v,w,P,null)}function N(M,f,v,U){let D=null,O=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)D=O;else if(D=v.isPointLight===!0?p:c,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let X=D.uuid,H=f.uuid,W=g[X];W===void 0&&(W={},g[X]=W);let V=W[H];V===void 0&&(V=D.clone(),W[H]=V,f.addEventListener("dispose",S)),D=V}if(D.visible=f.visible,D.wireframe=f.wireframe,U===i.VSMShadowMap?D.side=f.shadowSide!==null?f.shadowSide:f.side:D.side=f.shadowSide!==null?f.shadowSide:C[f.side],D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=e.properties.get(D);X.light=v}return D}function A(M,f,v,U,D,O){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===i.VSMShadowMap)&&(!M.frustumCulled||M.intersectsFrustum(a))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let W=n.update(M),V=M.material;if(Array.isArray(V)){let Z=W.groups;for(let G=0,Q=Z.length;G<Q;G++){let K=Z[G],Y=V[K.materialIndex];if(Y&&Y.visible){let ee=N(M,Y,U,O);M.onBeforeShadow(e,M,f,v,W,ee,K),e.renderBufferDirect(v,null,W,ee,M,K),M.onAfterShadow(e,M,f,v,W,ee,K)}}}else if(V.visible){let Z=N(M,V,U,O);M.onBeforeShadow(e,M,f,v,W,Z,null),e.renderBufferDirect(v,null,W,Z,M,null),M.onAfterShadow(e,M,f,v,W,Z,null)}}let H=M.children;for(let W=0,V=H.length;W<V;W++)A(H[W],f,v,U,D,O)}function S(M){M.target.removeEventListener("dispose",S);for(let v in g){let U=g[v],D=M.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function sp(e,n){function t(){let I=!1,j=new i.Vector4,se=null,fe=new i.Vector4(0,0,0,0);return{setMask:function(xe){se!==xe&&!I&&(e.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){I=xe},setClear:function(xe,Se,Ye,le,et){et===!0&&(xe*=le,Se*=le,Ye*=le),j.set(xe,Se,Ye,le),fe.equals(j)===!1&&(e.clearColor(xe,Se,Ye,le),fe.copy(j))},reset:function(){I=!1,se=null,fe.set(-1,0,0,0)}}}function a(){let I=!1,j=!1,se=null,fe=null,xe=null;return{setReversed:function(Se){if(j!==Se){let Ye=n.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),j=Se;let le=xe;xe=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(Se){Se?ce(e.DEPTH_TEST):Le(e.DEPTH_TEST)},setMask:function(Se){se!==Se&&!I&&(e.depthMask(Se),se=Se)},setFunc:function(Se){if(j&&(Se=i.ReversedDepthFuncs[Se]),fe!==Se){switch(Se){case i.NeverDepth:e.depthFunc(e.NEVER);break;case i.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case i.LessDepth:e.depthFunc(e.LESS);break;case i.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case i.EqualDepth:e.depthFunc(e.EQUAL);break;case i.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case i.GreaterDepth:e.depthFunc(e.GREATER);break;case i.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Se}},setLocked:function(Se){I=Se},setClear:function(Se){xe!==Se&&(xe=Se,j&&(Se=1-Se),e.clearDepth(Se))},reset:function(){I=!1,se=null,fe=null,xe=null,j=!1}}}function r(){let I=!1,j=null,se=null,fe=null,xe=null,Se=null,Ye=null,le=null,et=null;return{setTest:function(Be){I||(Be?ce(e.STENCIL_TEST):Le(e.STENCIL_TEST))},setMask:function(Be){j!==Be&&!I&&(e.stencilMask(Be),j=Be)},setFunc:function(Be,Te,nt){(se!==Be||fe!==Te||xe!==nt)&&(e.stencilFunc(Be,Te,nt),se=Be,fe=Te,xe=nt)},setOp:function(Be,Te,nt){(Se!==Be||Ye!==Te||le!==nt)&&(e.stencilOp(Be,Te,nt),Se=Be,Ye=Te,le=nt)},setLocked:function(Be){I=Be},setClear:function(Be){et!==Be&&(e.clearStencil(Be),et=Be)},reset:function(){I=!1,j=null,se=null,fe=null,xe=null,Se=null,Ye=null,le=null,et=null}}}let o=new t,s=new a,c=new r,p={},g=new WeakMap,x={},C={},_={},w=new WeakMap,T=[],P=null,u=!1,d=null,E=null,N=null,A=null,S=null,M=null,f=null,v=new i.Color(0,0,0),U=0,D=!1,O=null,X=null,H=null,W=null,V=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=Q>=2);let Y=null,ee={},ue=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),L=new i.Vector4().fromArray(ue),k=new i.Vector4().fromArray(We);function ae(I,j,se,fe){let xe=new Uint8Array(4),Se=e.createTexture();e.bindTexture(I,Se),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ye=0;Ye<se;Ye++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(j+Ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return Se}let me={};me[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),me[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),me[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),ce(e.DEPTH_TEST),s.setFunc(i.LessEqualDepth),tt(!1),St(i.CullFaceBack),ce(e.CULL_FACE),ct(i.NoBlending);function ce(I){x[I]!==!0&&(e.enable(I),x[I]=!0)}function Le(I){x[I]!==!1&&(e.disable(I),x[I]=!1)}function qe(I,j){return I===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===j&&_[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),_[e.DRAW_FRAMEBUFFER]=j,_[e.READ_FRAMEBUFFER]=j,!0):_[I]===j?!1:(e.bindFramebuffer(I,j),_[I]=j,!0)}function re(I){return I===e.FRAMEBUFFER&&(I=e.DRAW_FRAMEBUFFER),_[I]||null}function De(I,j){let se=T,fe=!1;if(I){se=w.get(j),se===void 0&&(se=[],w.set(j,se));let xe=I.textures;if(se.length!==xe.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Se=0,Ye=xe.length;Se<Ye;Se++)se[Se]=e.COLOR_ATTACHMENT0+Se;se.length=xe.length,fe=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,fe=!0);fe&&e.drawBuffers(se)}function je(I){return P!==I?(e.useProgram(I),P=I,!0):!1}let Qe={[i.AddEquation]:e.FUNC_ADD,[i.SubtractEquation]:e.FUNC_SUBTRACT,[i.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};Qe[i.MinEquation]=e.MIN,Qe[i.MaxEquation]=e.MAX;let xt={[i.ZeroFactor]:e.ZERO,[i.OneFactor]:e.ONE,[i.SrcColorFactor]:e.SRC_COLOR,[i.SrcAlphaFactor]:e.SRC_ALPHA,[i.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[i.DstColorFactor]:e.DST_COLOR,[i.DstAlphaFactor]:e.DST_ALPHA,[i.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[i.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[i.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[i.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[i.ConstantColorFactor]:e.CONSTANT_COLOR,[i.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[i.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[i.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function ct(I,j,se,fe,xe,Se,Ye,le,et,Be){if(I===i.NoBlending){u===!0&&(Le(e.BLEND),u=!1);return}if(u===!1&&(ce(e.BLEND),u=!0),I!==i.CustomBlending){if(I!==d||Be!==D){if((E!==i.AddEquation||S!==i.AddEquation)&&(e.blendEquation(e.FUNC_ADD),E=i.AddEquation,S=i.AddEquation),Be)switch(I){case i.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case i.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:(0,i.error)("WebGLState: Invalid blending: ",I);break}else switch(I){case i.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i.SubtractiveBlending:(0,i.error)("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i.MultiplyBlending:(0,i.error)("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:(0,i.error)("WebGLState: Invalid blending: ",I);break}N=null,A=null,M=null,f=null,v.set(0,0,0),U=0,d=I,D=Be}return}xe=xe||j,Se=Se||se,Ye=Ye||fe,(j!==E||xe!==S)&&(e.blendEquationSeparate(Qe[j],Qe[xe]),E=j,S=xe),(se!==N||fe!==A||Se!==M||Ye!==f)&&(e.blendFuncSeparate(xt[se],xt[fe],xt[Se],xt[Ye]),N=se,A=fe,M=Se,f=Ye),(le.equals(v)===!1||et!==U)&&(e.blendColor(le.r,le.g,le.b,et),v.copy(le),U=et),d=I,D=!1}function bt(I,j){I.side===i.DoubleSide?Le(e.CULL_FACE):ce(e.CULL_FACE);let se=I.side===i.BackSide;j&&(se=!se),tt(se),I.blending===i.NormalBlending&&I.transparent===!1?ct(i.NoBlending):ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),o.setMask(I.colorWrite);let fe=I.stencilWrite;c.setTest(fe),fe&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$t(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):Le(e.SAMPLE_ALPHA_TO_COVERAGE)}function tt(I){O!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),O=I)}function St(I){I!==i.CullFaceNone?(ce(e.CULL_FACE),I!==X&&(I===i.CullFaceBack?e.cullFace(e.BACK):I===i.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Le(e.CULL_FACE),X=I}function ut(I){I!==H&&(G&&e.lineWidth(I),H=I)}function $t(I,j,se){I?(ce(e.POLYGON_OFFSET_FILL),(W!==j||V!==se)&&(W=j,V=se,s.getReversed()&&(j=-j,se=-se),e.polygonOffset(j,se))):Le(e.POLYGON_OFFSET_FILL)}function Jt(I){I?ce(e.SCISSOR_TEST):Le(e.SCISSOR_TEST)}function nn(I){I===void 0&&(I=e.TEXTURE0+Z-1),Y!==I&&(e.activeTexture(I),Y=I)}function y(I,j,se){se===void 0&&(Y===null?se=e.TEXTURE0+Z-1:se=Y);let fe=ee[se];fe===void 0&&(fe={type:void 0,texture:void 0},ee[se]=fe),(fe.type!==I||fe.texture!==j)&&(Y!==se&&(e.activeTexture(se),Y=se),e.bindTexture(I,j||me[I]),fe.type=I,fe.texture=j)}function Ge(){let I=ee[Y];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function Me(){try{e.compressedTexImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function oe(){try{e.texSubImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function pe(){try{e.compressedTexSubImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function ye(){try{e.compressedTexSubImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function R(){try{e.texStorage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function h(){try{e.texStorage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function B(){try{e.texImage2D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function ie(){try{e.texImage3D(...arguments)}catch(I){(0,i.error)("WebGLState:",I)}}function ne(I){return C[I]!==void 0?C[I]:e.getParameter(I)}function he(I,j){C[I]!==j&&(e.pixelStorei(I,j),C[I]=j)}function _e(I){L.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),L.copy(I))}function J(I){k.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),k.copy(I))}function te(I,j){let se=g.get(j);se===void 0&&(se=new WeakMap,g.set(j,se));let fe=se.get(I);fe===void 0&&(fe=e.getUniformBlockIndex(j,I.name),e.uniformBlockBinding(j,fe,fe),se.set(I,fe))}function ge(I,j,se){let xe=g.get(j).get(I);p[xe]!==se&&(e.bindBufferBase(e.UNIFORM_BUFFER,xe,se),p[xe]=se)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),x={},C={},Y=null,ee={},_={},p={},w=new WeakMap,T=[],P=null,u=!1,d=null,E=null,N=null,A=null,S=null,M=null,f=null,v=new i.Color(0,0,0),U=0,D=!1,O=null,X=null,H=null,W=null,V=null,L.set(0,0,e.canvas.width,e.canvas.height),k.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:ce,disable:Le,bindFramebuffer:qe,getBoundFramebuffer:re,drawBuffers:De,useProgram:je,setBlending:ct,setMaterial:bt,setFlipSided:tt,setCullFace:St,setLineWidth:ut,setPolygonOffset:$t,setScissorTest:Jt,activeTexture:nn,bindTexture:y,unbindTexture:Ge,compressedTexImage2D:we,compressedTexImage3D:Me,texImage2D:B,texImage3D:ie,pixelStorei:he,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:R,texStorage3D:h,texSubImage2D:oe,texSubImage3D:Xe,compressedTexSubImage2D:pe,compressedTexSubImage3D:ye,scissor:_e,viewport:J,reset:Ie}}function lp(e,n,t,a,r,o,s){let c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new i.Vector2,x=new WeakMap,C=new Set,_,w=new WeakMap,T=new Set,P=new FinalizationRegistry(R=>T.delete(R)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,h){return u?new OffscreenCanvas(R,h):(0,i.createElementNS)("canvas")}function E(R,h,B){let ie=1,ne=ye(R);if((ne.width>B||ne.height>B)&&(ie=B/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let he=Math.floor(ie*ne.width),_e=Math.floor(ie*ne.height);_===void 0&&(_=d(he,_e));let J=h?d(he,_e):_;return J.width=he,J.height=_e,J.getContext("2d").drawImage(R,0,0,he,_e),(0,i.warn)("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+he+"x"+_e+")."),J}else return"data"in R&&(0,i.warn)("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function N(R){return R.type===i.FloatType&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function A(R){e.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(R,h,B,ie,ne,he=!1){if(R!==null){if(e[R]!==void 0)return e[R];(0,i.warn)("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;ie&&(_e=n.get("EXT_texture_norm16"),_e||(0,i.warn)("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=h;if(h===e.RED&&(B===e.FLOAT&&(J=e.R32F),B===e.HALF_FLOAT&&(J=e.R16F),B===e.UNSIGNED_BYTE&&(J=e.R8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),B===e.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),h===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.R8UI),B===e.UNSIGNED_SHORT&&(J=e.R16UI),B===e.UNSIGNED_INT&&(J=e.R32UI),B===e.BYTE&&(J=e.R8I),B===e.SHORT&&(J=e.R16I),B===e.INT&&(J=e.R32I)),h===e.RG&&(B===e.FLOAT&&(J=e.RG32F),B===e.HALF_FLOAT&&(J=e.RG16F),B===e.UNSIGNED_BYTE&&(J=e.RG8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),B===e.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),h===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RG8UI),B===e.UNSIGNED_SHORT&&(J=e.RG16UI),B===e.UNSIGNED_INT&&(J=e.RG32UI),B===e.BYTE&&(J=e.RG8I),B===e.SHORT&&(J=e.RG16I),B===e.INT&&(J=e.RG32I)),h===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGB8UI),B===e.UNSIGNED_SHORT&&(J=e.RGB16UI),B===e.UNSIGNED_INT&&(J=e.RGB32UI),B===e.BYTE&&(J=e.RGB8I),B===e.SHORT&&(J=e.RGB16I),B===e.INT&&(J=e.RGB32I)),h===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),B===e.UNSIGNED_INT&&(J=e.RGBA32UI),B===e.BYTE&&(J=e.RGBA8I),B===e.SHORT&&(J=e.RGBA16I),B===e.INT&&(J=e.RGBA32I)),h===e.RGB&&(B===e.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),B===e.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),h===e.RGBA){let te=he?i.LinearTransfer:i.ColorManagement.getTransfer(ne);B===e.FLOAT&&(J=e.RGBA32F),B===e.HALF_FLOAT&&(J=e.RGBA16F),B===e.UNSIGNED_BYTE&&(J=te===i.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),B===e.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&n.get("EXT_color_buffer_float"),J}function f(R,h){let B;return R?h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?B=e.DEPTH24_STENCIL8:h===i.FloatType?B=e.DEPTH32F_STENCIL8:h===i.UnsignedShortType&&(B=e.DEPTH24_STENCIL8,(0,i.warn)("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===i.UnsignedIntType||h===i.UnsignedInt248Type?B=e.DEPTH_COMPONENT24:h===i.FloatType?B=e.DEPTH_COMPONENT32F:h===i.UnsignedShortType&&(B=e.DEPTH_COMPONENT16),B}function v(R,h){return N(R)===!0||R.isFramebufferTexture&&R.minFilter!==i.NearestFilter&&R.minFilter!==i.LinearFilter?Math.log2(Math.max(h.width,h.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?h.mipmaps.length:1}function U(R){let h=new WeakRef(R);a.get(R).__ref=h,T.add(h),P.register(R,h,h)}function D(R){let h=a.get(R).__ref;h!==void 0&&(T.delete(h),P.unregister(h))}function O(R){H(R.target)}function X(R){W(R.target)}function H(R){R.removeEventListener("dispose",O),D(R),Z(R),R.isVideoTexture&&x.delete(R),R.isHTMLTexture&&C.delete(R)}function W(R){R.removeEventListener("dispose",X),D(R),Q(R)}function V(){for(let R of T){let h=R.deref();h!==void 0&&(h.isRenderTarget===!0?W(h):H(h))}T.clear(),C.clear()}function Z(R){let h=a.get(R);if(h.__webglInit===void 0)return;let B=R.source,ie=w.get(B);if(ie){let ne=ie[h.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(R),Object.keys(ie).length===0&&w.delete(B)}a.remove(R)}function G(R){let h=a.get(R);e.deleteTexture(h.__webglTexture);let B=R.source,ie=w.get(B);delete ie[h.__cacheKey],s.memory.textures--}function Q(R){let h=a.get(R);h.__depthDisposeCallback&&h.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&H(B),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(h.__webglFramebuffer[ne]))for(let he=0;he<h.__webglFramebuffer[ne].length;he++)e.deleteFramebuffer(h.__webglFramebuffer[ne][he]);else e.deleteFramebuffer(h.__webglFramebuffer[ne]);h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer[ne])}else{if(Array.isArray(h.__webglFramebuffer))for(let ne=0;ne<h.__webglFramebuffer.length;ne++)e.deleteFramebuffer(h.__webglFramebuffer[ne]);else e.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&e.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&e.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let ne=0;ne<h.__webglColorRenderbuffer.length;ne++)h.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(h.__webglColorRenderbuffer[ne]);h.__webglDepthRenderbuffer&&e.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let ie=R.textures;for(let ne=0,he=ie.length;ne<he;ne++){let _e=a.get(ie[ne]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),a.remove(ie[ne])}a.remove(R)}let K=0;function Y(){K=0}function ee(){return K}function ue(R){K=R}function We(){let R=K;return R>=r.maxTextures&&(0,i.warn)("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,R}function L(R){let h=[];return h.push(R.wrapS),h.push(R.wrapT),h.push(R.wrapR||0),h.push(R.magFilter),h.push(R.minFilter),h.push(R.anisotropy),h.push(R.internalFormat),h.push(R.format),h.push(R.type),h.push(R.generateMipmaps),h.push(R.mipmapsAutoUpdate),h.push(R.premultiplyAlpha),h.push(R.flipY),h.push(R.unpackAlignment),h.push(R.colorSpace),h.join()}function k(R,h){let B=a.get(R);if(R.isVideoTexture&&Xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let ie=R.image;if(ie===null)(0,i.warn)("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)(0,i.warn)("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(B,R,h);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+h)}function ae(R,h){let B=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ct(B,R,h);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+h)}function me(R,h){let B=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ct(B,R,h);return}t.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+h)}function ce(R,h){let B=a.get(R);if(R.version>0&&B.__version!==R.version){bt(B,R,h);return}t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+h)}let Le={[i.RepeatWrapping]:e.REPEAT,[i.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[i.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},qe={[i.NearestFilter]:e.NEAREST,[i.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[i.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[i.LinearFilter]:e.LINEAR,[i.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[i.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},re={[i.NeverCompare]:e.NEVER,[i.AlwaysCompare]:e.ALWAYS,[i.LessCompare]:e.LESS,[i.LessEqualCompare]:e.LEQUAL,[i.EqualCompare]:e.EQUAL,[i.GreaterEqualCompare]:e.GEQUAL,[i.GreaterCompare]:e.GREATER,[i.NotEqualCompare]:e.NOTEQUAL};function De(R,h){let B=h.magFilter,ie=h.minFilter;if(h.type===i.FloatType&&h.format!==i.DepthFormat&&h.format!==i.DepthStencilFormat&&n.has("OES_texture_float_linear")===!1&&((B!==i.NearestFilter||ie!==i.NearestFilter&&ie!==i.NearestMipmapNearestFilter)&&(0,i.warnOnce)("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=i.NearestFilter,ie=ie!==i.NearestFilter&&ie!==i.LinearFilter&&h.mipmaps.length>0?i.NearestMipmapNearestFilter:i.NearestFilter),e.texParameteri(R,e.TEXTURE_WRAP_S,Le[h.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Le[h.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Le[h.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,qe[B]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,qe[ie]),h.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,re[h.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===i.NearestFilter||h.minFilter!==i.NearestMipmapLinearFilter&&h.minFilter!==i.LinearMipmapLinearFilter||h.type===i.FloatType&&n.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||a.get(h).__currentAnisotropy){let ne=n.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,r.getMaxAnisotropy())),a.get(h).__currentAnisotropy=h.anisotropy}}}function je(R,h){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,h.addEventListener("dispose",O),U(h));let ie=h.source,ne=w.get(ie);ne===void 0&&(ne={},w.set(ie,ne));let he=L(h);if(he!==R.__cacheKey){ne[he]===void 0&&(ne[he]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ne[he].usedTimes++;let _e=ne[R.__cacheKey];_e!==void 0&&(ne[R.__cacheKey].usedTimes--,_e.usedTimes===0&&G(h)),R.__cacheKey=he,R.__webglTexture=ne[he].texture}return B}function Qe(R,h,B){return Math.floor(Math.floor(R/B)/h)}function xt(R,h,B,ie){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,B,ie,h.data);else{he.sort((Ie,I)=>Ie.start-I.start);let _e=0;for(let Ie=1;Ie<he.length;Ie++){let I=he[_e],j=he[Ie],se=I.start+I.count,fe=Qe(j.start,h.width,4),xe=Qe(I.start,h.width,4);j.start<=se+1&&fe===xe&&Qe(j.start+j.count-1,h.width,4)===fe?I.count=Math.max(I.count,j.start+j.count-I.start):(++_e,he[_e]=j)}he.length=_e+1;let J=t.getParameter(e.UNPACK_ROW_LENGTH),te=t.getParameter(e.UNPACK_SKIP_PIXELS),ge=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,h.width);for(let Ie=0,I=he.length;Ie<I;Ie++){let j=he[Ie],se=Math.floor(j.start/4),fe=Math.ceil(j.count/4),xe=se%h.width,Se=Math.floor(se/h.width),Ye=fe,le=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(e.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(e.TEXTURE_2D,0,xe,Se,Ye,le,B,ie,h.data)}R.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,J),t.pixelStorei(e.UNPACK_SKIP_PIXELS,te),t.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function ct(R,h,B){let ie=e.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),h.isData3DTexture&&(ie=e.TEXTURE_3D);let ne=je(R,h),he=h.source;t.bindTexture(ie,R.__webglTexture,e.TEXTURE0+B);let _e=a.get(he);if(he.version!==_e.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let le=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),et=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),Be=h.colorSpace===i.NoColorSpace||le===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment);let te=E(h.image,!1,r.maxTextureSize);te=pe(h,te);let ge=o.convert(h.format,h.colorSpace),Ie=o.convert(h.type),I=M(h.internalFormat,ge,Ie,h.normalized,h.colorSpace,h.isVideoTexture);De(ie,h);let j,se=h.mipmaps,fe=h.isVideoTexture!==!0,xe=_e.__version===void 0||ne===!0,Se=he.dataReady,Ye=v(h,te);if(h.isDepthTexture)I=f(h.format===i.DepthStencilFormat,h.type),xe&&(fe?t.texStorage2D(e.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,I,te.width,te.height,0,ge,Ie,null));else if(h.isDataTexture)if(se.length>0){fe&&xe&&t.texStorage2D(e.TEXTURE_2D,Ye,I,se[0].width,se[0].height);for(let le=0,et=se.length;le<et;le++)j=se[le],fe?Se&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,Ie,j.data):t.texImage2D(e.TEXTURE_2D,le,I,j.width,j.height,0,ge,Ie,j.data);h.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(e.TEXTURE_2D,Ye,I,te.width,te.height),Se&&xt(h,te,ge,Ie)):t.texImage2D(e.TEXTURE_2D,0,I,te.width,te.height,0,ge,Ie,te.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,I,se[0].width,se[0].height,te.depth);for(let le=0,et=se.length;le<et;le++)if(j=se[le],h.format!==i.RGBAFormat)if(ge!==null)if(fe){if(Se)if(h.layerUpdates.size>0){let Be=(0,i.getByteLength)(j.width,j.height,h.format,h.type);for(let Te of h.layerUpdates){let nt=j.data.subarray(Te*Be/j.data.BYTES_PER_ELEMENT,(Te+1)*Be/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,Te,j.width,j.height,1,ge,nt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ge,j.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,le,I,j.width,j.height,te.depth,0,j.data,0,0);else(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ge,Ie,j.data):t.texImage3D(e.TEXTURE_2D_ARRAY,le,I,j.width,j.height,te.depth,0,ge,Ie,j.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{fe&&xe&&t.texStorage2D(e.TEXTURE_2D,Ye,I,se[0].width,se[0].height);for(let le=0,et=se.length;le<et;le++)j=se[le],h.format!==i.RGBAFormat?ge!==null?fe?Se&&t.compressedTexSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(e.TEXTURE_2D,le,I,j.width,j.height,0,j.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Se&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,j.width,j.height,ge,Ie,j.data):t.texImage2D(e.TEXTURE_2D,le,I,j.width,j.height,0,ge,Ie,j.data)}else if(h.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,I,te.width,te.height,te.depth),Se)if(h.layerUpdates.size>0){let le=(0,i.getByteLength)(te.width,te.height,h.format,h.type);for(let et of h.layerUpdates){let Be=te.data.subarray(et*le/te.data.BYTES_PER_ELEMENT,(et+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,te.width,te.height,1,ge,Ie,Be)}h.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ie,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,ge,Ie,te.data);else if(h.isData3DTexture)fe?(xe&&t.texStorage3D(e.TEXTURE_3D,Ye,I,te.width,te.height,te.depth),Se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ie,te.data)):t.texImage3D(e.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,ge,Ie,te.data);else if(h.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(e.TEXTURE_2D,Ye,I,te.width,te.height);else{let le=te.width,et=te.height;for(let Be=0;Be<Ye;Be++)t.texImage2D(e.TEXTURE_2D,Be,I,le,et,0,ge,Ie,null),le>>=1,et>>=1}}else if(h.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let le=e.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),C.add(h),le.onpaint=nt=>{let Ft=nt.changedElements;for(let hn of C)Ft.includes(hn.image)&&(hn.needsUpdate=!0)},le.requestPaint();return}let et;try{et=le.getElementImageDefaultSize(te)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;le.requestPaint();return}let Be=Math.ceil(et.width),Te=Math.ceil(et.height);if(Be===0||Te===0)return;(xe||R.__width!==Be||R.__height!==Te)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,Te,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Be,R.__height=Te),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Be,height:Te}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(se.length>0){if(fe&&xe){let le=ye(se[0]);t.texStorage2D(e.TEXTURE_2D,Ye,I,le.width,le.height)}for(let le=0,et=se.length;le<et;le++)j=se[le],fe?Se&&t.texSubImage2D(e.TEXTURE_2D,le,0,0,ge,Ie,j):t.texImage2D(e.TEXTURE_2D,le,I,ge,Ie,j);h.generateMipmaps=!1}else if(fe){if(xe){let le=ye(te);t.texStorage2D(e.TEXTURE_2D,Ye,I,le.width,le.height)}Se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Ie,te)}else t.texImage2D(e.TEXTURE_2D,0,I,ge,Ie,te);N(h)&&h.mipmapsAutoUpdate===!0&&A(ie),_e.__version=he.version,h.onUpdate&&h.onUpdate(h)}R.__version=h.version}function bt(R,h,B){if(h.image.length!==6)return;let ie=je(R,h),ne=h.source;t.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+B);let he=a.get(ne);if(ne.version!==he.__version||ie===!0){t.activeTexture(e.TEXTURE0+B);let _e=i.ColorManagement.getPrimaries(i.ColorManagement.workingColorSpace),J=h.colorSpace===i.NoColorSpace?null:i.ColorManagement.getPrimaries(h.colorSpace),te=h.colorSpace===i.NoColorSpace||_e===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=h.isCompressedTexture||h.image[0].isCompressedTexture,Ie=h.image[0]&&h.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++)!ge&&!Ie?I[Te]=E(h.image[Te],!0,r.maxCubemapSize):I[Te]=Ie?h.image[Te].image:h.image[Te],I[Te]=pe(h,I[Te]);let j=I[0],se=o.convert(h.format,h.colorSpace),fe=o.convert(h.type),xe=M(h.internalFormat,se,fe,h.normalized,h.colorSpace),Se=h.isVideoTexture!==!0,Ye=he.__version===void 0||ie===!0,le=ne.dataReady,et=v(h,j);De(e.TEXTURE_CUBE_MAP,h);let Be;if(h.isDepthTexture){if(xe=f(h.format===i.DepthStencilFormat,h.type),Ye)if(Se)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let Te=0;Te<6;Te++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,j.width,j.height,0,se,fe,null)}else if(ge){Se&&Ye&&t.texStorage2D(e.TEXTURE_CUBE_MAP,et,xe,j.width,j.height);for(let Te=0;Te<6;Te++){Be=I[Te].mipmaps;for(let nt=0;nt<Be.length;nt++){let Ft=Be[nt];h.format!==i.RGBAFormat?se!==null?Se?le&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,0,0,Ft.width,Ft.height,se,Ft.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,xe,Ft.width,Ft.height,0,Ft.data):(0,i.warn)("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,0,0,Ft.width,Ft.height,se,fe,Ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,xe,Ft.width,Ft.height,0,se,fe,Ft.data)}}}else{if(Be=h.mipmaps,Se&&Ye){Be.length>0&&et++;let Te=ye(I[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,et,xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){Se?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,se,fe,I[Te].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,I[Te].width,I[Te].height,0,se,fe,I[Te].data);for(let nt=0;nt<Be.length;nt++){let hn=Be[nt].image[Te].image;Se?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,0,0,hn.width,hn.height,se,fe,hn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,xe,hn.width,hn.height,0,se,fe,hn.data)}}else{Se?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,fe,I[Te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,se,fe,I[Te]);for(let nt=0;nt<Be.length;nt++){let Ft=Be[nt];Se?le&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,0,0,se,fe,Ft.image[Te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,xe,se,fe,Ft.image[Te])}}}N(h)&&h.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),he.__version=ne.version,h.onUpdate&&h.onUpdate(h)}R.__version=h.version}function tt(R,h,B,ie,ne,he){let _e=o.convert(B.format,B.colorSpace),J=o.convert(B.type),te=M(B.internalFormat,_e,J,B.normalized,B.colorSpace),ge=a.get(h),Ie=a.get(B);if(Ie.__renderTarget=h,!ge.__hasExternalTextures){let I=Math.max(1,h.width>>he),j=Math.max(1,h.height>>he);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,he,te,I,j,h.depth,0,_e,J,null):t.texImage2D(ne,he,te,I,j,0,_e,J,null)}t.bindFramebuffer(e.FRAMEBUFFER,R),oe(h)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,ne,Ie.__webglTexture,0,Me(h)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,ne,Ie.__webglTexture,he),t.bindFramebuffer(e.FRAMEBUFFER,null)}function St(R,h,B){if(e.bindRenderbuffer(e.RENDERBUFFER,R),h.depthBuffer){let ie=h.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,he=f(h.stencilBuffer,ne),_e=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;oe(h)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(h),he,h.width,h.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(h),he,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,he,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,R)}else{let ie=h.textures;for(let ne=0;ne<ie.length;ne++){let he=ie[ne],_e=o.convert(he.format,he.colorSpace),J=o.convert(he.type),te=M(he.internalFormat,_e,J,he.normalized,he.colorSpace);oe(h)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(h),te,h.width,h.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(h),te,h.width,h.height):e.renderbufferStorage(e.RENDERBUFFER,te,h.width,h.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ut(R,h,B){let ie=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,R),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=a.get(h.depthTexture);ne.__renderTarget=h;let he=ie?h.depthTexture.image[0]:h.depthTexture.image;(!ne.__webglTexture||he.width!==h.width||he.height!==h.height)&&(he.width=h.width,he.height=h.height,h.depthTexture.needsUpdate=!0),ie?ce(h.depthTexture,0):k(h.depthTexture,0);let _e=ne.__webglTexture,J=Me(h),te=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,ge=h.depthTexture.format===i.DepthStencilFormat?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(h.depthTexture.format===i.DepthFormat)oe(h)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,te,_e,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ge,te,_e,0);else if(h.depthTexture.format===i.DepthStencilFormat)oe(h)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,te,_e,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ge,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(R){let h=a.get(R),B=R.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),ie){let ne=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),h.__depthDisposeCallback=ne}h.__boundDepthTexture=ie}if(R.depthTexture&&!h.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)ut(h.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?ut(h.__webglFramebuffer[0],R,0):ut(h.__webglFramebuffer,R,0);else if(B){h.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[ie]),h.__webglDepthbuffer[ie]===void 0)h.__webglDepthbuffer[ie]=e.createRenderbuffer(),St(h.__webglDepthbuffer[ie],R,!1);else{let ne=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=h.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=e.createRenderbuffer(),St(h.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=h.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(R,h,B){let ie=a.get(R);h!==void 0&&tt(ie.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&$t(R)}function nn(R){let h=R.texture,B=a.get(R),ie=a.get(h);R.addEventListener("dispose",X),U(R);let ne=R.textures,he=R.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=h.version,s.memory.textures++),he){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(h.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let te=0;te<h.mipmaps.length;te++)B.__webglFramebuffer[J][te]=e.createFramebuffer()}else B.__webglFramebuffer[J]=e.createFramebuffer()}else{if(h.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<h.mipmaps.length;J++)B.__webglFramebuffer[J]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(_e)for(let J=0,te=ne.length;J<te;J++){let ge=a.get(ne[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&oe(R)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<ne.length;J++){let te=ne[J];B.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let ge=o.convert(te.format,te.colorSpace),Ie=o.convert(te.type),I=M(te.internalFormat,ge,Ie,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),j=Me(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,I,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,B.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),St(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){t.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),De(e.TEXTURE_CUBE_MAP,h);for(let J=0;J<6;J++)if(h.mipmaps.length>0)for(let te=0;te<h.mipmaps.length;te++)tt(B.__webglFramebuffer[J][te],R,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else tt(B.__webglFramebuffer[J],R,h,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);N(h)?A(e.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,te=ne.length;J<te;J++){let ge=ne[J],Ie=a.get(ge),I=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(I,Ie.__webglTexture),De(I,ge),tt(B.__webglFramebuffer,R,ge,e.COLOR_ATTACHMENT0+J,I,0),N(ge)&&A(I)}t.unbindTexture()}else{let J=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),De(J,h),h.mipmaps.length>0)for(let te=0;te<h.mipmaps.length;te++)tt(B.__webglFramebuffer[te],R,h,e.COLOR_ATTACHMENT0,J,te);else tt(B.__webglFramebuffer,R,h,e.COLOR_ATTACHMENT0,J,0);N(h)?A(J):h.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&$t(R)}function y(R){let h=R.textures;for(let B=0,ie=h.length;B<ie;B++){let ne=h[B];if(N(ne)&&ne.mipmapsAutoUpdate===!0){let he=S(R),_e=a.get(ne).__webglTexture;t.bindTexture(he,_e),A(he),t.unbindTexture()}}}let Ge=[];function we(R){if(R.samples>0){if(oe(R)===!1){let h=R.textures,B=R.width,ie=R.height,ne=e.COLOR_BUFFER_BIT,he=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=a.get(R),J=h.length>1;if(J)for(let ge=0;ge<h.length;ge++)t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<h.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ie=a.get(h[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ie,0)}e.blitFramebuffer(0,0,B,ie,0,0,B,ie,ne,e.NEAREST),p===!0&&(Ge.length=0,Ge.push(e.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ge.push(he),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<h.length;ge++){t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ie=a.get(h[ge]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Ie,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&p){let h=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[h])}}}function Me(R){return Math.min(r.maxSamples,R.samples)}function oe(R){let h=a.get(R);return R.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Xe(R){let h=s.render.frame;x.get(R)!==h&&(x.set(R,h),R.update())}function pe(R,h){let B=R.colorSpace,ie=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==i.LinearSRGBColorSpace&&B!==i.NoColorSpace&&(i.ColorManagement.getTransfer(B)===i.SRGBTransfer?(ie!==i.RGBAFormat||ne!==i.UnsignedByteType)&&(0,i.warn)("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):(0,i.error)("WebGLTextures: Unsupported texture color space:",B)),h}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(g.width=R.naturalWidth||R.width,g.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(g.width=R.displayWidth,g.height=R.displayHeight):(g.width=R.width,g.height=R.height),g}this.allocateTextureUnit=We,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=ue,this.setTexture2D=k,this.setTexture2DArray=ae,this.setTexture3D=me,this.setTextureCube=ce,this.rebindTextures=Jt,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=oe,this.dispose=V}function cp(e,n){function t(a,r=i.NoColorSpace){let o,s=i.ColorManagement.getTransfer(r);if(a===i.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===i.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===i.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===i.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===i.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===i.ByteType)return e.BYTE;if(a===i.ShortType)return e.SHORT;if(a===i.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===i.IntType)return e.INT;if(a===i.UnsignedIntType)return e.UNSIGNED_INT;if(a===i.FloatType)return e.FLOAT;if(a===i.HalfFloatType)return e.HALF_FLOAT;if(a===i.AlphaFormat)return e.ALPHA;if(a===i.RGBFormat)return e.RGB;if(a===i.RGBAFormat)return e.RGBA;if(a===i.DepthFormat)return e.DEPTH_COMPONENT;if(a===i.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===i.RedFormat)return e.RED;if(a===i.RedIntegerFormat)return e.RED_INTEGER;if(a===i.RGFormat)return e.RG;if(a===i.RGIntegerFormat)return e.RG_INTEGER;if(a===i.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===i.RGB_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT1_Format||a===i.RGBA_S3TC_DXT3_Format||a===i.RGBA_S3TC_DXT5_Format)if(s===i.SRGBTransfer)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===i.RGB_S3TC_DXT1_Format)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT1_Format)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===i.RGBA_S3TC_DXT3_Format)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===i.RGBA_S3TC_DXT5_Format)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===i.RGB_PVRTC_4BPPV1_Format||a===i.RGB_PVRTC_2BPPV1_Format||a===i.RGBA_PVRTC_4BPPV1_Format||a===i.RGBA_PVRTC_2BPPV1_Format)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===i.RGB_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i.RGB_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===i.RGBA_PVRTC_4BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===i.RGBA_PVRTC_2BPPV1_Format)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format||a===i.RGBA_ETC2_EAC_Format||a===i.R11_EAC_Format||a===i.SIGNED_R11_EAC_Format||a===i.RG11_EAC_Format||a===i.SIGNED_RG11_EAC_Format)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(a===i.RGB_ETC1_Format||a===i.RGB_ETC2_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===i.RGBA_ETC2_EAC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(a===i.R11_EAC_Format)return o.COMPRESSED_R11_EAC;if(a===i.SIGNED_R11_EAC_Format)return o.COMPRESSED_SIGNED_R11_EAC;if(a===i.RG11_EAC_Format)return o.COMPRESSED_RG11_EAC;if(a===i.SIGNED_RG11_EAC_Format)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===i.RGBA_ASTC_4x4_Format||a===i.RGBA_ASTC_5x4_Format||a===i.RGBA_ASTC_5x5_Format||a===i.RGBA_ASTC_6x5_Format||a===i.RGBA_ASTC_6x6_Format||a===i.RGBA_ASTC_8x5_Format||a===i.RGBA_ASTC_8x6_Format||a===i.RGBA_ASTC_8x8_Format||a===i.RGBA_ASTC_10x5_Format||a===i.RGBA_ASTC_10x6_Format||a===i.RGBA_ASTC_10x8_Format||a===i.RGBA_ASTC_10x10_Format||a===i.RGBA_ASTC_12x10_Format||a===i.RGBA_ASTC_12x12_Format)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(a===i.RGBA_ASTC_4x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===i.RGBA_ASTC_5x4_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===i.RGBA_ASTC_5x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===i.RGBA_ASTC_6x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===i.RGBA_ASTC_6x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===i.RGBA_ASTC_8x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i.RGBA_ASTC_8x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===i.RGBA_ASTC_8x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i.RGBA_ASTC_10x5_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===i.RGBA_ASTC_10x6_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===i.RGBA_ASTC_10x8_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===i.RGBA_ASTC_10x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===i.RGBA_ASTC_12x10_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===i.RGBA_ASTC_12x12_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===i.RGBA_BPTC_Format||a===i.RGB_BPTC_SIGNED_Format||a===i.RGB_BPTC_UNSIGNED_Format)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(a===i.RGBA_BPTC_Format)return s===i.SRGBTransfer?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===i.RGB_BPTC_SIGNED_Format)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===i.RGB_BPTC_UNSIGNED_Format)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===i.RED_RGTC1_Format||a===i.SIGNED_RED_RGTC1_Format||a===i.RED_GREEN_RGTC2_Format||a===i.SIGNED_RED_GREEN_RGTC2_Format)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(a===i.RED_RGTC1_Format)return o.COMPRESSED_RED_RGTC1_EXT;if(a===i.SIGNED_RED_RGTC1_Format)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===i.RED_GREEN_RGTC2_Format)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===i.SIGNED_RED_GREEN_RGTC2_Format)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===i.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:t}}var fp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dp=`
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

}`,tr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let a=new i.ExternalTexture(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,a=new i.ShaderMaterial({vertexShader:fp,fragmentShader:dp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new i.Mesh(new i.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nr=class extends i.EventDispatcher{constructor(n,t){super();let a=this,r=null,o=1,s=null,c="local-floor",p=1,g=null,x=null,C=null,_=null,w=null,T=null,P=typeof XRWebGLBinding<"u",u=new tr,d={},E=t.getContextAttributes(),N=null,A=null,S=[],M=[],f=new i.Vector2,v=null,U=null,D=new i.PerspectiveCamera;D.viewport=new i.Vector4;let O=new i.PerspectiveCamera;O.viewport=new i.Vector4;let X=[D,O],H=new i.ArrayCamera,W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let k=S[L];return k===void 0&&(k=new i.WebXRController,S[L]=k),k.getTargetRaySpace()},this.getControllerGrip=function(L){let k=S[L];return k===void 0&&(k=new i.WebXRController,S[L]=k),k.getGripSpace()},this.getHand=function(L){let k=S[L];return k===void 0&&(k=new i.WebXRController,S[L]=k),k.getHandSpace()};function Z(L){let k=M.indexOf(L.inputSource);if(k===-1)return;let ae=S[k];ae!==void 0&&(ae.update(L.inputSource,L.frame,g||s),ae.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Q);for(let L=0;L<S.length;L++){let k=M[L];k!==null&&(M[L]=null,S[L].disconnect(k))}W=null,V=null,u.reset();for(let L in d)delete d[L];if(n.setRenderTarget(N),w=null,_=null,C=null,r=null,A=null,We.stop(),a.isPresenting=!1,n.setPixelRatio(v),n.setSize(f.width,f.height,!1),U!==null){let L=U.camera;L.fov=U.fov,L.zoom=U.zoom,L.updateProjectionMatrix(),U=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){o=L,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){c=L,a.isPresenting===!0&&(0,i.warn)("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||s},this.setReferenceSpace=function(L){g=L},this.getBaseLayer=function(){return _!==null?_:w},this.getBinding=function(){return C===null&&P&&(C=new XRWebGLBinding(r,t)),C},this.getFrame=function(){return T},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(N=n.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(f),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,me=null,ce=null;E.depth&&(ce=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=E.stencil?i.DepthStencilFormat:i.DepthFormat,me=E.stencil?i.UnsignedInt248Type:i.UnsignedIntType);let Le={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:o};C=this.getBinding(),_=C.createProjectionLayer(Le),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),A=new i.WebGLRenderTarget(_.textureWidth,_.textureHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,depthTexture:new i.DepthTexture(_.textureWidth,_.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};w=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:w}),n.setPixelRatio(1),n.setSize(w.framebufferWidth,w.framebufferHeight,!1),A=new i.WebGLRenderTarget(w.framebufferWidth,w.framebufferHeight,{format:i.RGBAFormat,type:i.UnsignedByteType,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),g=null,s=await r.requestReferenceSpace(c),We.setContext(r),We.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Q(L){for(let k=0;k<L.removed.length;k++){let ae=L.removed[k],me=M.indexOf(ae);me>=0&&(M[me]=null,S[me].disconnect(ae))}for(let k=0;k<L.added.length;k++){let ae=L.added[k],me=M.indexOf(ae);if(me===-1){for(let Le=0;Le<S.length;Le++)if(Le>=M.length){M.push(ae),me=Le;break}else if(M[Le]===null){M[Le]=ae,me=Le;break}if(me===-1)break}let ce=S[me];ce&&ce.connect(ae)}}function K(L,k){k===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(k.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let k=L.near,ae=L.far;u.texture!==null&&(u.depthNear>0&&(k=u.depthNear),u.depthFar>0&&(ae=u.depthFar)),H.near=O.near=D.near=k,H.far=O.far=D.far=ae,(W!==H.near||V!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,V=H.far),H.layers.mask=L.layers.mask|6,D.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let me=L.parent,ce=H.cameras;K(H,me);for(let Le=0;Le<ce.length;Le++)K(ce[Le],me);H.projectionMatrix.copy(D.projectionMatrix),H.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&L.isPerspectiveCamera&&(U={camera:L,fov:L.fov,zoom:L.zoom}),Y(L,H,me)};function Y(L,k,ae){ae===null?L.matrix.copy(k.matrixWorld):(L.matrix.copy(ae.matrixWorld),L.matrix.invert(),L.matrix.multiply(k.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=i.RAD2DEG*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(_===null&&w===null))return p},this.setFoveation=function(L){p=L,_!==null&&(_.fixedFoveation=L),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=L)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(H)},this.getCameraTexture=function(L){return d[L]};let ee=null;function ue(L,k){if(x=k.getViewerPose(g||s),T=k,x!==null){let ae=x.views;w!==null&&(n.setRenderTargetFramebuffer(A,w.framebuffer),n.setRenderTarget(A));let me=!1;ae.length!==H.cameras.length&&(H.cameras.length=0,me=!0);for(let re=0;re<ae.length;re++){let De=ae[re],je=null;if(w!==null)je=w.getViewport(De);else{let xt=C.getViewSubImage(_,De);je=xt.viewport,re===0&&(n.setRenderTargetTextures(A,xt.colorTexture,xt.depthStencilTexture),n.setRenderTarget(A))}let Qe=X[re];Qe===void 0&&(Qe=new i.PerspectiveCamera,Qe.layers.enable(re),Qe.viewport=new i.Vector4,X[re]=Qe),Qe.matrix.fromArray(De.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(De.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(je.x,je.y,je.width,je.height),re===0&&(H.matrix.copy(Qe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),me===!0&&H.cameras.push(Qe)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&P){C=a.getBinding();let re=C.getDepthInformation(ae[0]);re&&re.isValid&&re.texture&&u.init(re,r.renderState)}if(ce&&ce.includes("camera-access")&&P){n.state.unbindTexture(),C=a.getBinding();for(let re=0;re<ae.length;re++){let De=ae[re].camera;if(De){let je=d[De];je||(je=new i.ExternalTexture,d[De]=je);let Qe=C.getCameraImage(De);je.sourceTexture=Qe}}}}for(let ae=0;ae<S.length;ae++){let me=M[ae],ce=S[ae];me!==null&&ce!==void 0&&ce.update(me,k,g||s)}ee&&ee(L,k),k.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:k}),T=null}let We=new Lo;We.setAnimationLoop(ue),this.setAnimationLoop=function(L){ee=L},this.dispose=function(){}}},up=new i.Matrix4,Go=new i.Matrix3;Go.set(-1,0,0,0,1,0,0,0,1);function pp(e,n){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function a(u,d){d.color.getRGB(u.fogColor.value,(0,i.getUnlitUniformColorSpace)(e)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function r(u,d,E,N,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(u,d):d.isMeshLambertMaterial?(o(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(u,d),C(u,d)):d.isMeshPhongMaterial?(o(u,d),x(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(u,d),_(u,d),d.isMeshPhysicalMaterial&&w(u,d,A)):d.isMeshMatcapMaterial?(o(u,d),T(u,d)):d.isMeshDepthMaterial?o(u,d):d.isMeshDistanceMaterial?(o(u,d),P(u,d)):d.isMeshNormalMaterial?o(u,d):d.isLineBasicMaterial?(s(u,d),d.isLineDashedMaterial&&c(u,d)):d.isPointsMaterial?p(u,d,E,N):d.isSpriteMaterial?g(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===i.BackSide&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===i.BackSide&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let E=n.get(d),N=E.envMap,A=E.envMapRotation;N&&(u.envMap.value=N,u.envMapRotation.value.setFromMatrix4(up.makeRotationFromEuler(A)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Go),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function s(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function c(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function p(u,d,E,N){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*E,u.scale.value=N*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function g(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function x(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function C(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function _(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function w(u,d,E){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===i.BackSide&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function T(u,d){d.matcap&&(u.matcap.value=d.matcap)}function P(u,d){let E=n.get(d).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function hp(e,n,t,a){let r={},o={};function s(E,N){let A=N.program;a.uniformBlockBinding(E,A,r[E.id])}function c(E,N){let A=r[E.id];A===void 0&&(T(E),A=p(E),r[E.id]=A,E.addEventListener("dispose",u));let S=N.program;a.updateUBOMapping(E,S);let M=n.render.frame;o[E.id]!==M&&(g(E),o[E.id]=M)}function p(E){let N=e.createBuffer(),A=E.__size,S=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,A,S),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function g(E){let N=r[E.id],A=E.uniforms,S=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let M=0,f=A.length;M<f;M++){let v=A[M];if(Array.isArray(v))for(let U=0,D=v.length;U<D;U++)x(v[U],M,U,S);else x(v,M,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(E,N,A,S){if(_(E,N,A,S)===!0){let M=E.__offset,f=E.value;if(Array.isArray(f)){let v=0;for(let U=0;U<f.length;U++){let D=f[U],O=P(D,!0);C(D,E.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else C(f,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,E.__data)}}function C(E,N,A){typeof E=="number"||typeof E=="boolean"?N[A]=E:E.isMatrix3?(N[A]=E.elements[0],N[A+1]=E.elements[1],N[A+2]=E.elements[2],N[A+3]=0,N[A+4]=E.elements[3],N[A+5]=E.elements[4],N[A+6]=E.elements[5],N[A+7]=0,N[A+8]=E.elements[6],N[A+9]=E.elements[7],N[A+10]=E.elements[8],N[A+11]=0):ArrayBuffer.isView(E)?N.set(E.subarray(0,N.length-A),A):E.toArray(N,A)}function _(E,N,A,S){let M=E.value,f=N+"_"+A;if(Array.isArray(M)){S[f]===void 0&&(S[f]=[]);let v=S[f],U=!1;for(let D=0;D<M.length;D++)w(M[D],v,D)===!0&&(U=!0);return U}return w(M,S,f)}function w(E,N,A){if(N[A]===void 0)return typeof E=="number"||typeof E=="boolean"?N[A]=E:ArrayBuffer.isView(E)?N[A]=E.slice():N[A]=E.clone(),!0;{let S=N[A];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return N[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function T(E){let N=E.uniforms,A=0,S=16;for(let f=0,v=N.length;f<v;f++){let U=Array.isArray(N[f])?N[f]:[N[f]];for(let D=0,O=U.length;D<O;D++){let X=U[D],H=Array.isArray(X.value)?X.value:[X.value],W=Array.isArray(N[f])||Array.isArray(X.value),V=A;for(let G=0,Q=H.length;G<Q;G++){let K=H[G],Y=P(K,W),ee=A%S,ue=ee%Y.boundary,We=ee+ue;A+=ue,We!==0&&S-We<Y.storage&&(A+=S-We),G===0&&(V=A),A+=Y.storage}let Z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Z((A-V)/Float32Array.BYTES_PER_ELEMENT),X.__offset=V}}let M=A%S;return M>0&&(A+=S-M),E.__size=A,E.__cache={},this}function P(E,N){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?(0,i.warn)("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):(0,i.warn)("WebGLRenderer: Unsupported uniform value type.",E),N===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function u(E){let N=E.target;N.removeEventListener("dispose",u),e.deleteBuffer(r[N.id]),delete r[N.id],delete o[N.id]}function d(){for(let E in r)e.deleteBuffer(r[E]);r={},o={}}return{bind:s,update:c,dispose:d}}var mp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function gp(){return Tn===null&&(Tn=new i.DataTexture(mp,16,16,i.RGFormat,i.HalfFloatType),Tn.name="DFG_LUT",Tn.minFilter=i.LinearFilter,Tn.magFilter=i.LinearFilter,Tn.wrapS=i.ClampToEdgeWrapping,Tn.wrapT=i.ClampToEdgeWrapping,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var ea=class{constructor(n={}){let{canvas:t=(0,i.createCanvasElement)(),context:a=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:C=!1,reversedDepthBuffer:_=!1,outputBufferType:w=i.UnsignedByteType}=n;this.isWebGLRenderer=!0;let T;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=a.getContextAttributes().alpha}else T=s;let P=w,u=new Set([i.RGBAIntegerFormat,i.RGIntegerFormat,i.RedIntegerFormat]),d=new Set([i.UnsignedByteType,i.UnsignedIntType,i.UnsignedShortType,i.UnsignedInt248Type,i.UnsignedShort4444Type,i.UnsignedShort5551Type]),E=new Uint32Array(4),N=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,f=[],v=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=i.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,X=null,H=null,W=null,V=null;this._outputColorSpace=i.SRGBColorSpace;let Z=0,G=0,Q=null,K=-1,Y=null,ee=new i.Vector4,ue=new i.Vector4,We=null,L=new i.Color(0),k=0,ae=t.width,me=t.height,ce=1,Le=null,qe=null,re=new i.Vector4(0,0,ae,me),De=new i.Vector4(0,0,ae,me),je=!1,Qe=new i.Frustum,xt=new i.FrustumArray,ct=!1,bt=!1,tt=new i.Matrix4,St=new i.Vector3,ut=new i.Vector4,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function nn(){return Q===null?ce:1}let y=a;function Ge(m,F){return t.getContext(m,F)}let we,Me,oe,Xe,pe,ye,R,h,B,ie,ne,he,_e,J,te,ge,Ie,I,j,se,fe,xe,Se;try{let m={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:C};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${i.REVISION}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),y===null){let F="webgl2";if(y=Ge(F,m),y===null)throw Ge(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(m){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),(0,i.error)("WebGLRenderer: "+m.message),m}function Ye(){we=new wd(y),we.init(),fe=new cp(y,we),Me=new gd(y,we,n,fe),oe=new sp(y,we),Me.reversedDepthBuffer&&_&&oe.buffers.depth.setReversed(!0),H=y.createFramebuffer(),W=y.createFramebuffer(),V=y.createFramebuffer(),Xe=new Ld(y),pe=new Yu,ye=new lp(y,we,oe,pe,Me,fe,Xe),R=new Ad(D),h=new yl(y),xe=new hd(y,h),B=new yd(y,h,Xe,xe),ie=new Dd(y,B,h,xe,Xe),I=new Pd(y,Me,ye),te=new _d(pe),ne=new qu(D,R,we,Me,xe,te),he=new pp(D,pe),_e=new Ku,J=new tp(we),Ie=new pd(D,R,oe,ie,T,p),ge=new op(D,ie,Me),Se=new hp(y,Xe,Me,oe),j=new md(y,we,Xe),se=new Cd(y,we,Xe),Xe.programs=ne.programs,D.capabilities=Me,D.extensions=we,D.properties=pe,D.renderLists=_e,D.shadowMap=ge,D.state=oe,D.info=Xe}P!==i.UnsignedByteType&&(U=new Ud(P,t.width,t.height,c,r,o));let le=new nr(D,y);this.xr=le,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let m=we.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=we.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(m){m===void 0||m===ce||(ce=m,this.setSize(ae,me,!1))},this.getSize=function(m){return m.set(ae,me)},this.setSize=function(m,F,$=!0){if(le.isPresenting){(0,i.warn)("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=m,me=F,t.width=Math.floor(m*ce),t.height=Math.floor(F*ce),$===!0&&(t.style.width=m+"px",t.style.height=F+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,m,F)},this.getDrawingBufferSize=function(m){return m.set(ae*ce,me*ce).floor()},this.setDrawingBufferSize=function(m,F,$){ae=m,me=F,ce=$,t.width=Math.floor(m*$),t.height=Math.floor(F*$),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,m,F)},this.setEffects=function(m){if(P===i.UnsignedByteType){(0,i.error)("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let F=0;F<m.length;F++)if(m[F].isOutputPass===!0){(0,i.warn)("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(ee)},this.getViewport=function(m){return m.copy(re)},this.setViewport=function(m,F,$,z){m.isVector4?re.set(m.x,m.y,m.z,m.w):re.set(m,F,$,z),oe.viewport(ee.copy(re).multiplyScalar(nn()).round())},this.getScissor=function(m){return m.copy(De)},this.setScissor=function(m,F,$,z){m.isVector4?De.set(m.x,m.y,m.z,m.w):De.set(m,F,$,z),oe.scissor(ue.copy(De).multiplyScalar(nn()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(m){oe.setScissorTest(je=m)},this.setOpaqueSort=function(m){Le=m},this.setTransparentSort=function(m){qe=m},this.getClearColor=function(m){return m.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(m=!0,F=!0,$=!0){let z=0;if(m){let q=!1;if(Q!==null){let ve=Q.texture.format;q=u.has(ve)}if(q){let ve=Q.texture.type,Ue=d.has(ve),Ee=Ie.getClearColor(),be=Ie.getClearAlpha(),ke=Ee.r,Ke=Ee.g,lt=Ee.b;Ue?(E[0]=ke,E[1]=Ke,E[2]=lt,E[3]=be,y.clearBufferuiv(y.COLOR,0,E)):(N[0]=ke,N[1]=Ke,N[2]=lt,N[3]=be,y.clearBufferiv(y.COLOR,0,N))}else z|=y.COLOR_BUFFER_BIT}F&&(z|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&y.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),X=m},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),U!==null&&U.dispose(),Ie.dispose(),_e.dispose(),J.dispose(),ye.dispose(),pe.dispose(),R.dispose(),ie.dispose(),B.dispose(),xe.dispose(),Se.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Zr),le.removeEventListener("sessionend",Qr),$n.stop()};function et(m){m.preventDefault(),(0,i.log)("WebGLRenderer: Context Lost."),O=!0}function Be(){(0,i.log)("WebGLRenderer: Context Restored."),O=!1;let m=Xe.autoReset,F=ge.enabled,$=ge.autoUpdate,z=ge.needsUpdate,q=ge.type;Ye(),Xe.autoReset=m,ge.enabled=F,ge.autoUpdate=$,ge.needsUpdate=z,ge.type=q}function Te(m){(0,i.error)("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function nt(m){let F=m.target;F.removeEventListener("dispose",nt),Ft(F)}function Ft(m){hn(m),pe.remove(m)}function hn(m){let F=pe.get(m).programs;F!==void 0&&(F.forEach(function($){ne.releaseProgram($)}),(m.isShaderMaterial||m.isNodeMaterial)&&ne.releaseShaderCache(m))}this.renderBufferDirect=function(m,F,$,z,q,ve){F===null&&(F=$t);let Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ee=El(m,F,$,z,q);oe.setMaterial(z,Ue);let be=$.index,ke=1;if(z.wireframe===!0){if(be=B.getWireframeAttribute($),be===void 0)return;ke=2}let Ke=$.drawRange,lt=$.attributes.position,Oe=Ke.start*ke,at=(Ke.start+Ke.count)*ke;ve!==null&&(Oe=Math.max(Oe,ve.start*ke),at=Math.min(at,(ve.start+ve.count)*ke)),be!==null?(Oe=Math.max(Oe,0),at=Math.min(at,be.count)):lt!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,lt.count));let Pt=at-Oe;if(Pt<0||Pt===1/0)return;xe.setup(q,z,Ee,$,be);let At,Tt=j;if(be!==null&&(At=h.get(be),Tt=se,Tt.setIndex(At)),q.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*nn()),Tt.setMode(y.LINES)):Tt.setMode(y.TRIANGLES);else if(q.isLine){let Kt=z.linewidth;Kt===void 0&&(Kt=1),oe.setLineWidth(Kt*nn()),q.isLineSegments?Tt.setMode(y.LINES):q.isLineLoop?Tt.setMode(y.LINE_LOOP):Tt.setMode(y.LINE_STRIP)}else q.isPoints?Tt.setMode(y.POINTS):q.isSprite&&Tt.setMode(y.TRIANGLES);if(q.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Kt=q._multiDrawStarts,Ne=q._multiDrawCounts,en=q._multiDrawCount,gt=be?h.get(be).bytesPerElement:1,Kn=pe.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<en;Zt++)Kn.setValue(y,"_gl_DrawID",Zt),Tt.render(Kt[Zt]/gt,Ne[Zt])}else if(q.isInstancedMesh)Tt.renderInstances(Oe,Pt,q.count);else if($.isInstancedBufferGeometry){let Kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ne=Math.min($.instanceCount,Kt);Tt.renderInstances(Oe,Pt,Ne)}else Tt.render(Oe,Pt)};function Kr(m,F,$,z){X!==null&&m.isNodeMaterial&&X.setObject(z,m),ct===!0&&te.setState(m,$,!1),m.transparent===!0&&m.side===i.DoubleSide&&m.forceSinglePass===!1?(m.side=i.BackSide,m.needsUpdate=!0,Si(m,F,z),m.side=i.FrontSide,m.needsUpdate=!0,Si(m,F,z),m.side=i.DoubleSide):Si(m,F,z)}this.compile=function(m,F,$=null){$===null&&($=m),X!==null&&X.renderStart(m,F,$),M=J.get($),M.init(F),v.push(M),$.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),m!==$&&m.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),X!==null&&X.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,ct=te.init(this.clippingPlanes,bt),ct===!0&&te.setGlobalState(this.clippingPlanes,F),X!==null&&ge.render(M.state.shadowsArray,$,F);let z=new Set;return m.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let Ee=ve[Ue];Kr(Ee,$,F,q),z.add(Ee)}else Kr(ve,$,F,q),z.add(ve)}),M=v.pop(),X!==null&&X.renderEnd(),z},this.compileAsync=function(m,F,$=null){let z=this.compile(m,F,$);return new Promise(q=>{function ve(){if(z.forEach(function(Ue){let be=pe.get(Ue).currentProgram;(be===void 0||be.isReady())&&z.delete(Ue)}),z.size===0){q(m);return}setTimeout(ve,10)}we.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let za=null;function _l(m){za&&za(m)}function Zr(){$n.stop()}function Qr(){$n.start()}let $n=new Lo;$n.setAnimationLoop(_l),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(m){za=m,le.setAnimationLoop(m),m===null?$n.stop():$n.start()},le.addEventListener("sessionstart",Zr),le.addEventListener("sessionend",Qr),this.render=function(m,F){if(F!==void 0&&F.isCamera!==!0){(0,i.error)("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(m,F);let $=le.enabled===!0&&le.isPresenting===!0,z=U!==null&&(Q===null||$)&&U.begin(D,Q);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),m.isScene===!0&&m.onBeforeRender(D,m,F,Q),M=J.get(m,v.length),M.init(F),M.state.textureUnits=ye.getTextureUnits(),v.push(M),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?xt.setFromArrayCamera(F):Qe.setFromProjectionMatrix(tt,i.WebGLCoordinateSystem,F.reversedDepth),bt=this.localClippingEnabled,ct=te.init(this.clippingPlanes,bt),S=_e.get(m,f.length),S.init(),f.push(S),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ue=D.xr.getDepthSensingMesh();Ue!==null&&Wa(Ue,F,-1/0,D.sortObjects)}Wa(m,F,0,D.sortObjects),S.finish(),X!==null&&X.updateLights(M.state.lightsArray),D.sortObjects===!0&&S.sort(Le,qe),Jt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Jt&&Ie.addToRenderList(S,m),this.info.autoReset===!0&&this.info.reset(),ct===!0&&te.beginShadows();let q=M.state.shadowsArray;if(ge.render(q,m,F),ct===!0&&te.endShadows(),(z&&U.hasRenderPass())===!1){let Ue=S.opaque,Ee=S.transmissive;if(M.setupLights(),F.isArrayCamera){let be=F.cameras;if(Ee.length>0)for(let ke=0,Ke=be.length;ke<Ke;ke++){let lt=be[ke];Jr(Ue,Ee,m,lt)}Jt&&Ie.render(m);for(let ke=0,Ke=be.length;ke<Ke;ke++){let lt=be[ke];jr(S,m,lt,lt.viewport)}}else Ee.length>0&&Jr(Ue,Ee,m,F),Jt&&Ie.render(m),jr(S,m,F)}Q!==null&&G===0&&(ye.updateMultisampleRenderTarget(Q),ye.updateRenderTargetMipmap(Q)),z&&U.end(D),m.isScene===!0&&m.onAfterRender(D,m,F),xe.resetDefaultState(),K=-1,Y=null,v.pop(),v.length>0?(M=v[v.length-1],ye.setTextureUnits(M.state.textureUnits),ct===!0&&te.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?S=f[f.length-1]:S=null,X!==null&&X.renderEnd()};function Wa(m,F,$,z){if(m.visible===!1)return;if(m.layers.test(F.layers)){if(m.isGroup)$=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(F);else if(m.isLight)M.pushLight(m),m.castShadow&&M.pushShadow(m);else if(m.isSprite){let Ue=F.isArrayCamera?xt:Qe;if(!m.frustumCulled||m.intersectsFrustum(Ue)){z&&ut.setFromMatrixPosition(m.matrixWorld).applyMatrix4(tt);let Ee=ie.update(m),be=m.material;be.visible&&S.push(m,Ee,be,$,ut.z,null,F)}}else if(m.isMesh||m.isLine||m.isPoints){let Ue=F.isArrayCamera?xt:Qe;if(!m.frustumCulled||m.intersectsFrustum(Ue)){let Ee=ie.update(m),be=m.material;if(z&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),ut.copy(m.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ut.copy(Ee.boundingSphere.center)),ut.applyMatrix4(m.matrixWorld).applyMatrix4(tt)),Array.isArray(be)){let ke=Ee.groups;for(let Ke=0,lt=ke.length;Ke<lt;Ke++){let Oe=ke[Ke],at=be[Oe.materialIndex];at&&at.visible&&S.push(m,Ee,at,$,ut.z,Oe,F)}}else be.visible&&S.push(m,Ee,be,$,ut.z,null,F)}}}let ve=m.children;for(let Ue=0,Ee=ve.length;Ue<Ee;Ue++)Wa(ve[Ue],F,$,z)}function jr(m,F,$,z){let{opaque:q,transmissive:ve,transparent:Ue}=m;M.setupLightsView($),ct===!0&&te.setGlobalState(D.clippingPlanes,$),z&&oe.viewport(ee.copy(z)),q.length>0&&$i(q,F,$),ve.length>0&&$i(ve,F,$),Ue.length>0&&$i(Ue,F,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Jr(m,F,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Oe=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new i.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:Oe?i.HalfFloatType:i.UnsignedByteType,minFilter:i.LinearMipmapLinearFilter,samples:Math.max(4,Me.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i.ColorManagement.workingColorSpace})}let ve=M.state.transmissionRenderTarget[z.id],Ue=z.viewport||ee;ve.setSize(Ue.z*D.transmissionResolutionScale,Ue.w*D.transmissionResolutionScale);let Ee=D.getRenderTarget(),be=D.getActiveCubeFace(),ke=D.getActiveMipmapLevel();D.setRenderTarget(ve),D.getClearColor(L),k=D.getClearAlpha(),k<1&&D.setClearColor(16777215,.5),D.clear(),Jt&&Ie.render($);let Ke=D.toneMapping;D.toneMapping=i.NoToneMapping;let lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),ct===!0&&te.setGlobalState(D.clippingPlanes,z),$i(m,$,z),ye.updateMultisampleRenderTarget(ve),ye.updateRenderTargetMipmap(ve),we.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Pt=F.length;at<Pt;at++){let At=F[at],{object:Tt,geometry:Kt,material:Ne,group:en}=At;if(Ne.side===i.DoubleSide&&Tt.layers.test(z.layers)){let gt=Ne.side;Ne.side=i.BackSide,Ne.needsUpdate=!0,eo(Tt,$,z,Kt,Ne,en),Ne.side=gt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(ye.updateMultisampleRenderTarget(ve),ye.updateRenderTargetMipmap(ve))}D.setRenderTarget(Ee,be,ke),D.setClearColor(L,k),lt!==void 0&&(z.viewport=lt),D.toneMapping=Ke}function $i(m,F,$){let z=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ve=m.length;q<ve;q++){let Ue=m[q],{object:Ee,geometry:be,group:ke}=Ue,Ke=Ue.material;Ke.allowOverride===!0&&z!==null&&(Ke=z),Ee.layers.test($.layers)&&eo(Ee,F,$,be,Ke,ke)}}function eo(m,F,$,z,q,ve){X!==null&&q.isNodeMaterial&&X.setObject(m,q),m.onBeforeRender(D,F,$,z,q,ve),m.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),q.onBeforeRender(D,F,$,z,m,ve),q.transparent===!0&&q.side===i.DoubleSide&&q.forceSinglePass===!1?(q.side=i.BackSide,q.needsUpdate=!0,D.renderBufferDirect($,F,z,q,m,ve),q.side=i.FrontSide,q.needsUpdate=!0,D.renderBufferDirect($,F,z,q,m,ve),q.side=i.DoubleSide):D.renderBufferDirect($,F,z,q,m,ve),m.onAfterRender(D,F,$,z,q,ve)}function to(m){let F=0;for(let $ of m)$.texture!==null&&F++;return F}function Si(m,F,$){F.isScene!==!0&&(F=$t);let z=pe.get(m),q=M.state.lights,ve=M.state.shadowsArray,Ue=q.state.version,Ee=ne.getParameters(m,q.state,ve,F,$,M.state.lightProbeGridArray),be=ne.getProgramCacheKey(Ee),ke=z.programs;z.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let Ke=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;z.envMap=R.get(m.envMap||z.environment,Ke),z.envMapRotation=z.environment!==null&&m.envMap===null?F.environmentRotation:m.envMapRotation,ke===void 0&&(m.addEventListener("dispose",nt),ke=new Map,z.programs=ke,z.programVariants=new Map);let lt=ke.get(be);if(lt!==void 0){if(z.currentProgram===lt&&z.lightsStateVersion===Ue)return io(m,Ee),lt}else Ee.uniforms=ne.getUniforms(m),X!==null&&m.isNodeMaterial&&X.build(m,$,Ee),m.onBeforeCompile(Ee,D),lt=ne.acquireProgram(Ee,be),ke.set(be,lt),z.uniforms=Ee.uniforms;let Oe=z.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Oe.clippingPlanes=te.uniform),io(m,Ee),z.needsLights=Ml(m),z.lightsStateVersion=Ue,z.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),z.numLightProbeGrids=to(M.state.lightProbeGridArray),z.currentProgram=lt,z.uniformsList=null,lt}function vl(m,F,$,z,q){let ve=pe.get(m),Ue=ve.currentProgram.id+","+z+","+q,Ee=ve.programVariants.get(Ue);return Ee===void 0?(Ee=Si(m,F,$),ve.programVariants.set(Ue,Ee)):(ve.currentProgram=Ee,ve.uniformsList=null,ve.outputColorSpace=z,ve.toneMapping=q),Ee}function no(m){if(m.uniformsList===null){let F=m.currentProgram.getUniforms();m.uniformsList=oi.seqWithValue(F.seq,m.uniforms)}return m.uniformsList}function io(m,F){let $=pe.get(m);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function El(m,F,$,z,q){F.isScene!==!0&&(F=$t),ye.resetTextureUnits();let ve=F.fog,Ue=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Ee=Q===null?D.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:i.ColorManagement.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ke=R.get(z.envMap||Ue,be),Ke=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Oe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,Pt=!!$.morphAttributes.color,At=i.NoToneMapping;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=D.toneMapping);let Tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Kt=Tt!==void 0?Tt.length:0,Ne=pe.get(z),en=M.state.lights;if(ct===!0&&(bt===!0||m!==Y)){let wt=m===Y&&z.id===K;te.setState(z,m,wt)}let gt=!1,Kn=!1;z.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==en.state.version||q.isBatchedMesh&&Ne.batching===!1||!q.isBatchedMesh&&Ne.batching===!0||q.isBatchedMesh&&Ne.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ne.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ne.instancing===!1||!q.isInstancedMesh&&Ne.instancing===!0||q.isSkinnedMesh&&Ne.skinning===!1||!q.isSkinnedMesh&&Ne.skinning===!0||q.isInstancedMesh&&Ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ne.instancingMorph===!1&&q.morphTexture!==null||Ne.envMap!==ke||z.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==te.numPlanes||Ne.numIntersection!==te.numIntersection)||Ne.vertexAlphas!==Ke||Ne.vertexTangents!==lt||Ne.morphTargets!==Oe||Ne.morphNormals!==at||Ne.morphColors!==Pt||Ne.morphTargetsCount!==Kt||Ne.numLightProbeGrids!==to(M.state.lightProbeGridArray)?gt=!0:(Ne.outputColorSpace!==Ee||Ne.toneMapping!==At)&&(Kn=!0):(gt=!0,Ne.__version=z.version);let Zt=Ne.currentProgram;(gt===!0||Kn===!0)&&(Zt=Kn===!0?vl(z,F,q,Ee,At):Si(z,F,q),X&&z.isNodeMaterial&&X.onUpdateProgram(z,Zt,Ne));let Ki=!1,Gn=!1,Zn=!1,ft=Zt.getUniforms(),Xt=Ne.uniforms;if(oe.useProgram(Zt.program)&&(Ki=!0,Gn=!0,Zn=!0),z.id!==K&&(K=z.id,Gn=!0),Ki||Y!==m){oe.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),ft.setValue(y,"projectionMatrix",m.projectionMatrix),ft.setValue(y,"viewMatrix",m.matrixWorldInverse);let Gt=ft.map.cameraPosition;Gt!==void 0&&Gt.setValue(y,St.setFromMatrixPosition(m.matrixWorld)),Me.logarithmicDepthBuffer&&ft.setValue(y,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(y,"isOrthographic",m.isOrthographicCamera===!0),Y!==m&&(Y=m,Gn=!0,Zn=!0)}if(Ne.needsLights&&(en.state.sunShadowMap.length>0&&ft.setValue(y,"sunShadowMap",en.state.sunShadowMap,ye),en.state.directionalShadowMap.length>0&&ft.setValue(y,"directionalShadowMap",en.state.directionalShadowMap,ye),en.state.spotShadowMap.length>0&&ft.setValue(y,"spotShadowMap",en.state.spotShadowMap,ye),en.state.pointShadowMap.length>0&&ft.setValue(y,"pointShadowMap",en.state.pointShadowMap,ye)),q.isSkinnedMesh){ft.setOptional(y,q,"bindMatrix"),ft.setOptional(y,q,"bindMatrixInverse");let wt=q.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ft.setValue(y,"boneTexture",wt.boneTexture,ye))}q.isBatchedMesh&&(ft.setOptional(y,q,"batchingTexture"),ft.setValue(y,"batchingTexture",q._matricesTexture,ye),ft.setOptional(y,q,"batchingIdTexture"),ft.setValue(y,"batchingIdTexture",q._indirectTexture,ye),ft.setOptional(y,q,"batchingColorTexture"),q._colorsTexture!==null&&ft.setValue(y,"batchingColorTexture",q._colorsTexture,ye));let mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&I.update(q,$,Zt),(Gn||Ne.receiveShadow!==q.receiveShadow)&&(Ne.receiveShadow=q.receiveShadow,ft.setValue(y,"receiveShadow",q.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(Xt.envMapIntensity.value=F.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=gp()),Gn){if(ft.setValue(y,"toneMappingExposure",D.toneMappingExposure),Ne.needsLights&&xl(Xt,Zn),ve&&z.fog===!0&&he.refreshFogUniforms(Xt,ve),he.refreshMaterialUniforms(Xt,z,ce,me,M.state.transmissionRenderTarget[m.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let wt=A,Gt=0;for(let Sn of M.state.lightProbeGridArray)Sn.texture!==null&&(wt.textures[Gt]=Sn.texture,wt.min[Gt]=Sn.boundingBox.min,wt.max[Gt]=Sn.boundingBox.max,wt.resolution[Gt]=Sn.resolution,wt.intensity[Gt]=Sn.intensity,Gt++);for(let Sn in wt)wt[Sn].length=Gt;Xt.probesSH.value=wt.textures,Xt.probesMin.value=wt.min,Xt.probesMax.value=wt.max,Xt.probesResolution.value=wt.resolution,Xt.probesIntensity.value=wt.intensity}oi.upload(y,no(Ne),Xt,ye)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(oi.upload(y,no(Ne),Xt,ye),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(y,"center",q.center),ft.setValue(y,"modelViewMatrix",q.modelViewMatrix),ft.setValue(y,"normalMatrix",q.normalMatrix),ft.setValue(y,"modelMatrix",q.matrixWorld),z.uniformsGroups!==void 0){let wt=z.uniformsGroups;for(let Gt=0,Sn=wt.length;Gt<Sn;Gt++){let ro=wt[Gt];Se.update(ro,Zt),Se.bind(ro,Zt)}}return Zt}function xl(m,F){m.ambientLightColor.needsUpdate=F,m.sunLights.needsUpdate=F,m.sunLightShadows.needsUpdate=F,m.directionalLights.needsUpdate=F,m.directionalLightShadows.needsUpdate=F,m.pointLights.needsUpdate=F,m.pointLightShadows.needsUpdate=F,m.spotLights.needsUpdate=F,m.spotLightShadows.needsUpdate=F,m.rectAreaLights.needsUpdate=F,m.hemisphereLights.needsUpdate=F}function Ml(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(m,F,$){let z=pe.get(m);z.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),pe.get(m.texture).__webglTexture=F,pe.get(m.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,F){let $=pe.get(m);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(m,F=0,$=0){Q=m,Z=F,G=$;let z=null,q=!1,ve=!1;if(m){let Ee=pe.get(m);if(Ee.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(y.FRAMEBUFFER,Ee.__webglFramebuffer),ee.copy(m.viewport),ue.copy(m.scissor),We=m.scissorTest,oe.viewport(ee),oe.scissor(ue),oe.setScissorTest(We),K=-1;return}else if(Ee.__webglFramebuffer===void 0)ye.setupRenderTarget(m);else if(Ee.__hasExternalTextures)ye.rebindTextures(m,pe.get(m.texture).__webglTexture,pe.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let Ke=m.depthTexture;if(Ee.__boundDepthTexture!==Ke){if(Ke!==null&&pe.has(Ke)&&(m.width!==Ke.image.width||m.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(m)}}let be=m.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ve=!0);let ke=pe.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?z=ke[F][$]:z=ke[F],q=!0):m.samples>0&&ye.useMultisampledRTT(m)===!1?z=pe.get(m).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[$]:z=ke,ee.copy(m.viewport),ue.copy(m.scissor),We=m.scissorTest}else ee.copy(re).multiplyScalar(ce).round(),ue.copy(De).multiplyScalar(ce).round(),We=je;if($!==0&&(z=H),oe.bindFramebuffer(y.FRAMEBUFFER,z)&&oe.drawBuffers(m,z),oe.viewport(ee),oe.scissor(ue),oe.setScissorTest(We),q){let Ee=pe.get(m.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,$)}else if(ve){let Ee=F;for(let be=0;be<m.textures.length;be++){let ke=pe.get(m.textures[be]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+be,ke.__webglTexture,$,Ee)}}else if(m!==null&&$!==0){let Ee=pe.get(m.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Ee.__webglTexture,$)}K=-1};function ao(m){let F=pe.get(m);return(F.__readFormat!==m.format||F.__readType!==m.type)&&(F.__readFormat=m.format,F.__readType=m.type,F.__formatReadable=Me.textureFormatReadable(m.format),F.__typeReadable=Me.textureTypeReadable(m.type)),F}this.readRenderTargetPixels=function(m,F,$,z,q,ve,Ue,Ee=0){if(!(m&&m.isWebGLRenderTarget)){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=pe.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ue!==void 0&&(be=be[Ue]),Array.isArray(be)&&(be=be[0]),be){let ke=oe.getBoundFramebuffer(y.READ_FRAMEBUFFER);oe.bindFramebuffer(y.READ_FRAMEBUFFER,be);try{let Ke=m.textures[Ee],lt=Ke.format,Oe=Ke.type;m.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Ee);let at=ao(Ke);if(at.__formatReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){(0,i.error)("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=m.width-z&&$>=0&&$<=m.height-q&&y.readPixels(F,$,z,q,fe.convert(lt),fe.convert(Oe),ve)}finally{oe.bindFramebuffer(y.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(m,F,$,z,q,ve,Ue,Ee=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=pe.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Ue!==void 0&&(be=be[Ue]),Array.isArray(be)&&(be=be[0]),be)if(F>=0&&F<=m.width-z&&$>=0&&$<=m.height-q){let ke=oe.getBoundFramebuffer(y.READ_FRAMEBUFFER);oe.bindFramebuffer(y.READ_FRAMEBUFFER,be);let Ke=m.textures[Ee],lt=Ke.format,Oe=Ke.type;m.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Ee);let at=ao(Ke);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Pt),y.bufferData(y.PIXEL_PACK_BUFFER,ve.byteLength,y.STREAM_READ),y.readPixels(F,$,z,q,fe.convert(lt),fe.convert(Oe),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(y.READ_FRAMEBUFFER,ke);let At=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await(0,i.probeAsync)(y,At,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Pt),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,ve),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(Pt),y.deleteSync(At),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,F=null,$=0){let z=Math.pow(2,-$),q=Math.floor(m.image.width*z),ve=Math.floor(m.image.height*z),Ue=F!==null?F.x:0,Ee=F!==null?F.y:0;ye.setTexture2D(m,0),oe.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,$,0,0,Ue,Ee,q,ve),oe.unbindTexture()},this.copyTextureToTexture=function(m,F,$=null,z=null,q=0,ve=0){let Ue,Ee,be,ke,Ke,lt,Oe,at,Pt,At=m.isCompressedTexture?m.mipmaps[ve]:m.image;if($!==null)Ue=$.max.x-$.min.x,Ee=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Ke=$.min.y,lt=$.isBox3?$.min.z:0;else{let ft=Math.pow(2,-q);Ue=Math.floor(m.width*ft),Ee=Math.floor(m.height*ft),m.isDataArrayTexture?be=At.depth:m.isData3DTexture?be=Math.floor(At.depth*ft):be=1,ke=0,Ke=0,lt=0}z!==null?(Oe=z.x,at=z.y,Pt=z.z):(Oe=0,at=0,Pt=0);let Tt=fe.convert(F.format),Kt=fe.convert(F.type),Ne;F.isData3DTexture?(ye.setTexture3D(F,0),Ne=y.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ye.setTexture2DArray(F,0),Ne=y.TEXTURE_2D_ARRAY):(ye.setTexture2D(F,0),Ne=y.TEXTURE_2D),oe.activeTexture(y.TEXTURE0),oe.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,F.flipY),oe.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),oe.pixelStorei(y.UNPACK_ALIGNMENT,F.unpackAlignment);let en=oe.getParameter(y.UNPACK_ROW_LENGTH),gt=oe.getParameter(y.UNPACK_IMAGE_HEIGHT),Kn=oe.getParameter(y.UNPACK_SKIP_PIXELS),Zt=oe.getParameter(y.UNPACK_SKIP_ROWS),Ki=oe.getParameter(y.UNPACK_SKIP_IMAGES);oe.pixelStorei(y.UNPACK_ROW_LENGTH,At.width),oe.pixelStorei(y.UNPACK_IMAGE_HEIGHT,At.height),oe.pixelStorei(y.UNPACK_SKIP_PIXELS,ke),oe.pixelStorei(y.UNPACK_SKIP_ROWS,Ke),oe.pixelStorei(y.UNPACK_SKIP_IMAGES,lt);let Gn=m.isDataArrayTexture||m.isData3DTexture,Zn=F.isDataArrayTexture||F.isData3DTexture;if(m.isDepthTexture){let ft=pe.get(m),Xt=pe.get(F),mn=pe.get(ft.__renderTarget),wt=pe.get(Xt.__renderTarget);oe.bindFramebuffer(y.READ_FRAMEBUFFER,mn.__webglFramebuffer),oe.bindFramebuffer(y.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Gt=0;Gt<be;Gt++)Gn&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,pe.get(m).__webglTexture,q,lt+Gt),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,ve,Pt+Gt)),y.blitFramebuffer(ke,Ke,ke+Ue,Ke+Ee,Oe,at,Oe+Ue,at+Ee,y.DEPTH_BUFFER_BIT,y.NEAREST);oe.bindFramebuffer(y.READ_FRAMEBUFFER,null),oe.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(q!==0||m.isRenderTargetTexture||pe.has(m)){let ft=pe.get(m),Xt=pe.get(F);oe.bindFramebuffer(y.READ_FRAMEBUFFER,W),oe.bindFramebuffer(y.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<be;mn++)Gn?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ft.__webglTexture,q,lt+mn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,ft.__webglTexture,q),Zn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Xt.__webglTexture,ve,Pt+mn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Xt.__webglTexture,ve),q!==0?y.blitFramebuffer(ke,Ke,ke+Ue,Ke+Ee,Oe,at,Oe+Ue,at+Ee,y.COLOR_BUFFER_BIT,y.NEAREST):Zn?y.copyTexSubImage3D(Ne,ve,Oe,at,Pt+mn,ke,Ke,Ue,Ee):y.copyTexSubImage2D(Ne,ve,Oe,at,ke,Ke,Ue,Ee);oe.bindFramebuffer(y.READ_FRAMEBUFFER,null),oe.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Zn?m.isDataTexture||m.isData3DTexture?y.texSubImage3D(Ne,ve,Oe,at,Pt,Ue,Ee,be,Tt,Kt,At.data):F.isCompressedArrayTexture?y.compressedTexSubImage3D(Ne,ve,Oe,at,Pt,At.width,At.height,be,Tt,At.data):y.texSubImage3D(Ne,ve,Oe,at,Pt,Ue,Ee,be,Tt,Kt,At):m.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,ve,Oe,at,Ue,Ee,Tt,Kt,At.data):m.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,ve,Oe,at,At.width,At.height,Tt,At.data):y.texSubImage2D(y.TEXTURE_2D,ve,Oe,at,Ue,Ee,Tt,Kt,At);oe.pixelStorei(y.UNPACK_ROW_LENGTH,en),oe.pixelStorei(y.UNPACK_IMAGE_HEIGHT,gt),oe.pixelStorei(y.UNPACK_SKIP_PIXELS,Kn),oe.pixelStorei(y.UNPACK_SKIP_ROWS,Zt),oe.pixelStorei(y.UNPACK_SKIP_IMAGES,Ki),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&y.generateMipmap(Ne),oe.unbindTexture()},this.initRenderTarget=function(m){pe.get(m).__webglFramebuffer===void 0&&ye.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?ye.setTextureCube(m,0):m.isData3DTexture?ye.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?ye.setTexture2DArray(m,0):ye.setTexture2D(m,0),oe.unbindTexture()},this.resetState=function(){Z=0,G=0,Q=null,oe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return i.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=i.ColorManagement._getDrawingBufferColorSpace(n),t.unpackColorSpace=i.ColorManagement._getUnpackColorSpace()}};function an(e,n=!1){let t=e[0].index!==null,a=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),o={},s={},c=e[0].morphTargetsRelative,p=new i.BufferGeometry;p.morphTargetsRelative=c;let g=0;for(let x=0;x<e.length;++x){let C=e[x],_=0,w=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let T in C.attributes){if(!a.has(T))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have compatible attributes; make sure "'+T+'" attribute exists among all geometries, or in none of them.'),null;o[T]===void 0&&(o[T]=[]),o[T].push(C.attributes[T]),_++}if(_!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of attributes."),null;if(c!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let T in C.morphAttributes){if(!r.has(T))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[T].length!==e[0].morphAttributes[T].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+'. All geometries must have the same number of morph targets for the "'+T+'" morph attribute.'),null;s[T]===void 0&&(s[T]=[]),s[T].push(C.morphAttributes[T]),w++}if(w!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". Make sure all geometries have the same number of morph attributes."),null;if(n){let T;if(t)T=C.index.count;else if(C.attributes.position!==void 0)T=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+x+". The geometry must have either an index or a position attribute"),null;p.addGroup(g,T,x),g+=T}}if(t){let x=0,C=[];for(let _=0;_<e.length;++_){let w=e[_].index;for(let T=0;T<w.count;++T)C.push(w.getX(T)+x);x+=e[_].attributes.position.count}p.setIndex(C)}for(let x in o){let C=Vo(o[x]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" attribute."),null;p.setAttribute(x,C)}for(let x in s){let C=s[x][0].length;if(C!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[x]=[];for(let _=0;_<C;++_){let w=[];for(let P=0;P<s[x].length;++P)w.push(s[x][P][_]);let T=Vo(w);if(!T)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+x+" morphAttribute."),null;p.morphAttributes[x].push(T)}}}return p}function Vo(e){let n,t,a,r=-1,o=0;for(let g=0;g<e.length;++g){let x=e[g];if(n===void 0&&(n=x.array.constructor),n!==x.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=x.itemSize),t!==x.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=x.normalized),a!==x.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let C=x.isInterleavedBufferAttribute?i.FloatType:x.gpuType;if(r===-1&&(r=C),r!==C)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=x.count*t}let s=new n(o),c=new i.BufferAttribute(s,t,a),p=0;for(let g=0;g<e.length;++g){let x=e[g];if(x.isInterleavedBufferAttribute){let C=p/t;for(let _=0,w=x.count;_<w;_++)for(let T=0;T<t;T++){let P=x.getComponent(_,T);c.setComponent(_+C,T,P)}}else s.set(x.array,p);p+=x.count*t}return r!==void 0&&(c.gpuType=r),c}var _p=new Float64Array(1),mh=new Int32Array(_p.buffer);function ko(e,n=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let a=e.index?e.toNonIndexed():e,r=a.attributes.position,o=r.count,s;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)s=r.array;else{s=new Float64Array(o*3);for(let S=0;S<o;S++)s[3*S+0]=r.getX(S),s[3*S+1]=r.getY(S),s[3*S+2]=r.getZ(S)}let c=Math.cos(n),p=(1+1e-10)/t,g=o/3,x=new Float64Array(g*3);for(let S=0;S<g;S++){let M=9*S,f=s[M+0],v=s[M+1],U=s[M+2],D=s[M+3],O=s[M+4],X=s[M+5],H=s[M+6],W=s[M+7],V=s[M+8],Z=H-D,G=W-O,Q=V-X,K=f-D,Y=v-O,ee=U-X,ue=G*ee-Q*Y,We=Q*K-Z*ee,L=Z*Y-G*K,k=1/(Math.sqrt(ue*ue+We*We+L*L)||1);x[3*S+0]=ue*k,x[3*S+1]=We*k,x[3*S+2]=L*k}let C=new Int32Array(o),_=new Float64Array(o*3),w=1;for(;w<o*2;)w<<=1;let T=w-1,P=new Int32Array(w),u=0;for(let S=0;S<o;S++){let M=3*S,f=Math.trunc(s[M+0]*p),v=Math.trunc(s[M+1]*p),U=Math.trunc(s[M+2]*p),D=(Math.imul(f,73856093)^Math.imul(v,19349663)^Math.imul(U,83492791))&T;for(;;){let O=P[D];if(O===0){let H=3*u;_[H+0]=f,_[H+1]=v,_[H+2]=U,P[D]=u+1,C[S]=u++;break}let X=3*(O-1);if(_[X+0]===f&&_[X+1]===v&&_[X+2]===U){C[S]=O-1;break}D=D+1&T}}let d=new Int32Array(u+1);for(let S=0;S<o;S++)d[C[S]+1]++;for(let S=0;S<u;S++)d[S+1]+=d[S];let E=new Int32Array(o),N=d.slice(0,u);for(let S=0;S<g;S++){let M=3*S;E[N[C[M+0]]++]=S,E[N[C[M+1]]++]=S,E[N[C[M+2]]++]=S}let A=new Float32Array(o*3);for(let S=0;S<g;S++){let M=3*S,f=x[M+0],v=x[M+1],U=x[M+2];for(let D=0;D<3;D++){let O=M+D,X=C[O],H=0,W=0,V=0;for(let G=d[X],Q=d[X+1];G<Q;G++){let K=3*E[G],Y=x[K+0],ee=x[K+1],ue=x[K+2];f*Y+v*ee+U*ue>c&&(H+=Y,W+=ee,V+=ue)}let Z=1/(Math.sqrt(H*H+W*W+V*V)||1);A[3*O+0]=H*Z,A[3*O+1]=W*Z,A[3*O+2]=V*Z}}return a.setAttribute("normal",new i.BufferAttribute(A,3,!1)),a}var zt=typeof ytgame<"u"&&ytgame.IN_PLAYABLES_ENV?ytgame:null,zo=!1;var rn={firstFrame(){zt?.game.firstFrameReady()},ready(){zt?.game.gameReady()},audioOn:()=>zt?zt.system.isAudioEnabled():!0,onAudio(e){zt?.system.onAudioEnabledChange(e)},onPause(e){zt?.system.onPause(e)},onResume(e){zt?.system.onResume(e)},score(e){try{zt?.engagement?.sendScore({value:e})?.catch?.(()=>{})}catch{}},hasAds:()=>!!zt?.ads||!1,async breakAd(){zt&&await zt.ads?.requestInterstitialAd()},async rewardAd(e){return zt?await zt.ads.requestRewardedAd(e)===!0:!1},async load(){if(!zt){try{return JSON.parse(localStorage.getItem("coil-crush")||"{}")}catch{}return{}}try{let e=await zt.game.loadData();return zo=!0,e?JSON.parse(e):{}}catch(e){return console.warn("load failed",e),zt.health?.logWarning(),{}}},save(e){if(zt)zo&&zt.game.saveData(JSON.stringify(e)).catch(()=>zt.health?.logWarning());else try{localStorage.setItem("coil-crush",JSON.stringify(e))}catch{}}};var Wo=[{name:"Car crusher",thump:[128,46,.07,.5],folds:34,over:.34,early:1.6,band:[260,1500],dec:[.004,.018],q:1.3,wave:0,top:3600},{name:"Tin can",thump:[170,78,.035,.25],folds:64,over:.3,early:1.2,band:[650,2100],dec:[.0018,.007],q:1.1,wave:0,top:4200},{name:"Gravel",thump:[120,55,.045,.3],folds:150,over:.34,early:1,band:[380,1700],dec:[.0014,.006],q:.8,wave:3,top:3200}];function Xo(e,n,t,a=0,r=0,o=Math.random){let s=e.length,c=1-r*.3,p=t.over*(1+r*.8),g=Math.round(t.folds*(1+r*.8));for(let S=0;S<g;S++){let M=S?o()**t.early:0;if(t.wave){let V=M*t.wave;M=(Math.floor(V)+(V%1)**1.7)/t.wave}let f=M*p,v=Math.floor(f*n),U=(t.dec[0]+o()**2*(t.dec[1]-t.dec[0]))*(1+r*.6),D=Math.min(s-v,Math.floor(U*6*n)),O=2*Math.sin(Math.PI*Math.min(.16,t.band[0]*(t.band[1]/t.band[0])**o()*c*(1+a*.03)/n)),X=(S?.25+1.5*o()**3:1.6)*(1-.72*M),H=0,W=0;for(let V=0;V<D;V++){let Z=(o()*2-1)*Math.exp(-V/(U*n))*Math.min(1,V/12);H+=O*W,W+=O*(Z-H-W/t.q),e[v+V]+=(W*1.1+H*.5)*X}}let x=1-Math.exp(-2*Math.PI*t.top*(1-r*.25)/n),C=0,_=0;for(let S=0;S<s;S++)C+=(e[S]-C)*x,_+=(C-_)*x,e[S]=_;let w=0,T=Math.floor(n*Math.min(.3,p));for(let S=0;S<T;S++)w+=e[S]*e[S];let P=.2/Math.sqrt(w/T||1),[u,d,E,N]=t.thump,A=0;for(let S=0;S<s;S++){let M=S/n,f=Math.exp(-M/(E*(1+r*.7)));A+=2*Math.PI*(d+(u-d)*Math.exp(-M*28))*c/n,e[S]=Math.tanh((e[S]*P+Math.sin(A)*f*N*Math.min(1,S/40))*1.25)*Math.min(1,(s-S)/400)}return e}var ei=Ot(Yo(),1),Ze,Pn,$o,ir,Ko,Zo,fi,ia,ar,ln=[],rr=[],Qo=[],on=[],or=[],jo=0,sr=0,bn=null,ra=!0,pr=!1,lr=0,aa=0,Jo=0,cr=0,vp={home:[.9,0,0],run:[1,1,1],end:[.75,1,0],tease:[.4,0,0],done:[.9,.35,0]},dr=.6,Jn,Vn=-1,di=-1,Ai=-1,wi=null,ui=null,pi=[],ur="",es=!0,ts=()=>{let e=Ze?.currentTime;for(let[n,t]of pi)t.gain.cancelScheduledValues(e),t.gain.setTargetAtTime(0,e,.25),n.stop(e+1.5);pi=[],ur=""},Ep=()=>{let e=Ze.currentTime+.06;pi=["bed","beat","lead"].map(n=>{let t=Ze.createBuffer(1,ui.length,ei.RATE),a=Ze.createBufferSource(),r=Ze.createGain();return t.copyToChannel(ui[n],0),a.buffer=t,a.loop=!0,r.gain.value=0,a.connect(r).connect(Jn),a.start(e),[a,r]}),ui=null},yi=(e,n)=>{if(!pi.length)return;let t=Ze.currentTime;Jn.gain.cancelScheduledValues(t),Jn.gain.setTargetAtTime(dr*e,t,.012),Jn.gain.setTargetAtTime(dr,t+n,.16)},fr=()=>{Ze&&(Pn.gain.setTargetAtTime(ra?.85:0,Ze.currentTime,.02),pr||!ra?Ze.suspend():Ze.resume())},dt=()=>Ze&&ra&&!pr,ot=Math.random,Ci=32e3;function Li(e,n){let t=Math.floor(Ci*e),a=new Float32Array(t);n(a,t,Ci);let r=0;for(let o of a)r=Math.max(r,Math.abs(o));for(let o=0;o<t;o++)a[o]*=.9/(r||1);return a}var jn=e=>{let n=Ze.createBuffer(1,e.length,Ci);return n.copyToChannel(e,0),n},ns=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),c=Math.min(e.length-s,Math.floor(r*5*n)),p=a*2*Math.PI/n;for(let g=0;g<c;g++)e[s+g]+=Math.sin(g*p)*Math.exp(-g/(r*n))*o},is=(e,n,t,a,r,o)=>{let s=Math.floor(t*n),c=Math.min(e.length-s,Math.floor(a*5*n)),p=0;for(let g=0;g<c;g++)p+=(ot()*2-1-p)*o,e[s+g]+=p*Math.exp(-g/(a*n))*r},as=(e,n=0)=>Li(.75+n*.5,(t,a,r)=>{let o=0,s=1-n*.3;for(let c=0;c<r*(.22+n*.2);c++){let p=c/r;o+=2*Math.PI*(46+90*Math.exp(-p*28))*s/r,t[c]+=Math.sin(o)*Math.exp(-p*(15-n*7))*(1.1+n*.4)}is(t,r,0,.05,1.5,.35);for(let c=0;c<26+n*26;c++){let p=(.34+n*.4)*ot()**1.5;is(t,r,p,.004+ot()*(.016+n*.014),(.9-p*(1.8-n))*(.4+ot()),.2+ot()*.6),c%3===0&&ns(t,r,p,(240+ot()*900+e*60)*s,.02+ot()*.05,.2)}for(let c of[173,291,437,688])ns(t,r,.01,c*s*(.9+ot()*.25),.07+n*.08,.16)}),xp=e=>Li(.6,(n,t,a)=>{let r=0,o=0;for(let s=0;s<t;s++){let c=s/a,p=.04+.35*Math.exp(-c*16);r+=(ot()*2-1-r)*p,o+=2*Math.PI*(70+330*Math.exp(-c*26))/a,n[s]=r*Math.exp(-c*9)*2.4+Math.sin(o)*Math.exp(-c*17)}for(let s=0;s<9+e*3;s++){let c=Math.floor((.05+ot()*.38)*a),p=240+ot()*420,g=Math.floor((.03+ot()*.05)*a),x=0;for(let C=0;C<g&&c+C<t;C++){let _=C/g;x+=2*Math.PI*p*(1+_*1.4)/a,n[c+C]+=Math.sin(x)*Math.sin(_*Math.PI)*.42*(1-s*.04)}}}),Mp=()=>Li(1.7,(e,n,t)=>{let a=0,r=0,o=0;for(let s=0;s<n;s++){let c=s/t,p=ot()*2-1;a+=(p-a)*(.03+.4*Math.exp(-c*9)),r+=(p-r)*.012,o+=2*Math.PI*(30+60*Math.exp(-c*10))/t,e[s]=a*Math.exp(-c*4.2)*1.5+r*Math.exp(-c*2)*5+Math.sin(o)*Math.exp(-c*5)}}),Sp=()=>Li(2,(e,n,t)=>{let a=(o,s,c,p)=>{let g=Math.floor(o*n),x=Math.floor(c*5*t),C=s*2*Math.PI/t;for(let _=0;_<x;_++)e[(g+_)%n]+=Math.sin(_*C)*Math.exp(-_/(c*t))*p},r=(o,s,c,p)=>{let g=Math.floor(o*n),x=Math.floor(s*5*t),C=0;for(let _=0;_<x;_++)C+=(ot()*2-1-C)*p,e[(g+_)%n]+=C*Math.min(1,_/60)*Math.exp(-_/(s*t))*c};for(let[o,s]of[[44,.26],[66,.28],[98.5,.26],[147,.24],[221,.17],[294,.1]])for(let c=0;c<n;c++){let p=c/n*2*Math.PI;e[c]+=Math.sin(p*o*2)*s*(.7+.3*Math.sin(p*6+o))}for(let o=0;o<150;o++)r((o+ot())/150,.02+ot()*.03,.9+ot()*.8,.05+ot()*.05);for(let o=0;o<12;o++){let s=(o+ot()*.12)/12,c=o%3?.55:1;a(s,58,.07,1.1*c);for(let p of[186,262,411,596])a(s,p*(.96+ot()*.08),.035+ot()*.03,.42*c);r(s,.012,1.6*c,.3)}for(let o=0;o<46;o++)a(ot(),300+ot()*620,.012+ot()*.03,.09)}),Tp=e=>[112,171,268,391].forEach((n,t)=>Mt(n,0,1.1-t*.18,(.13-t*.02)*(.5+e*.5),"triangle",n*.985));function Rt(e,n,t=1,a,r=0){if(lr>14)return;let o=Ze.createBufferSource(),s=Ze.createGain();if(o.buffer=e,o.playbackRate.value=t,s.gain.value=n,a){let c=Ze.createBiquadFilter();c.type="lowpass",c.frequency.value=a,o.connect(c).connect(s)}else o.connect(s);s.connect(Pn),lr++,o.onended=()=>lr--,o.start(r)}function Mt(e,n,t,a,r="triangle",o){let s=Ze.createOscillator(),c=Ze.createGain(),p=Ze.currentTime+n;s.type=r,s.frequency.setValueAtTime(e,p),o&&s.frequency.exponentialRampToValueAtTime(o,p+t),c.gain.setValueAtTime(0,p),c.gain.linearRampToValueAtTime(a,p+.006),c.gain.exponentialRampToValueAtTime(1e-4,p+t),s.connect(c).connect(Pn),s.start(p),s.stop(p+t+.02)}var Fe={prepare(){bn??(bn={noise:Li(2,e=>{for(let n=0;n<e.length;n++)e[n]=ot()*2-1}),crunch:[0,1,2,3,4].map(e=>as(e)),heavy:[0,1].map(e=>as(e,1)),crisps:[0,1,2].flatMap(e=>Wo.map(n=>Xo(new Float32Array(Math.floor(Ci*(n.over+.22))),Ci,n,e,0))),bangs:[Mp()],steel:Sp(),splats:[0,1,2].map(xp)})},setEnabled(e){ra=e,fr()},setPaused(e){pr=e,fr()},unlock(){if(Ze){Ze.state!=="running"&&dt()&&Ze.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Ze=new e,Pn=Ze.createGain(),Pn.gain.value=0;let n=Ze.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,Pn.connect(n).connect(Ze.destination),Jn=Ze.createGain(),Jn.gain.value=dr,Jn.connect(Ze.destination),Fe.prepare(),$o=jn(bn.noise),ln=bn.crunch.map(jn),rr=bn.heavy.map(jn),Qo=bn.crisps.map(jn),on=bn.bangs.map(jn),ir=jn(bn.steel),or=bn.splats.map(jn),bn={};let t=(a,r,o)=>{let s=Ze.createBufferSource(),c=Ze.createBiquadFilter(),p=Ze.createGain();return s.buffer=$o,s.loop=!0,c.type=a,c.frequency.value=r,c.Q.value=o,p.gain.value=0,s.connect(c).connect(p).connect(Pn),s.start(0,ot()),[c,p]};[Ko,Zo]=t("lowpass",120,1.4),fi=Ze.createBufferSource(),ia=Ze.createGain(),fi.buffer=ir,fi.loop=!0,ia.gain.value=0,fi.connect(ia).connect(Pn),fi.start(0),ar=t("bandpass",2300,1.2)[1],fr()},music(e,n,t,a=e){if(t!==es&&(es=t,t||(Ze&&ts(),Vn=di=Ai=-1,wi=ui=null)),!t)return;let r=e%ei.SONGS.length,o=Vn===r?a%ei.SONGS.length:r;if(Vn>=0&&Vn!==r&&(ts(),Vn=-1),o!==Vn&&o!==di&&o!==Ai&&(Ai=o,di=-1,ui=null,wi=(0,ei.renderSong)(o)),wi){let s=performance.now(),c=n==="home"||n==="done"?3:1.5,p;do p=wi.next();while(!p.done&&performance.now()-s<c);p.done&&(ui=p.value,di=Ai,Ai=-1,wi=null)}if(di===r&&Vn!==r&&dt()&&Ze.state==="running"&&(Ep(),Vn=r,di=-1),pi.length&&n!==ur){ur=n;let s=Ze.currentTime;pi.forEach(([,c],p)=>c.gain.setTargetAtTime(vp[n][p],s,n==="run"?.12:.35))}},roll(e,n,t,a,r,o){if(!dt())return;let s=Ze.currentTime;Ko.frequency.setTargetAtTime(Math.min(165,60+e*2.4)*(1.25-t*.12),s,.05),fi.playbackRate.setTargetAtTime((.6+Math.min(80,e)*.0135)*(1.12-t*.05),s,.08),Zo.gain.setTargetAtTime(r&&n?Math.min(.75,o?Math.sqrt(e)*.115:e*.016):0,s,.04),ia.gain.setTargetAtTime(r&&n?Math.min(.42,.05+e*.0062):0,s,.05),ar.gain.setTargetAtTime(0,s,.06)},crush(e,n,t=0){if(!dt())return;let a=Ze.currentTime,r=Math.max(a,aa+.03),o=t>.5?rr:ln;r>a+.1||(aa=r,yi(t>.5?.4:.6,t>.5?.35:.16),cr=(cr+1+Math.floor(ot()*(o.length-1)))%o.length,Rt(o[cr],Math.min(1,.6+e*.04),(t>.5?1.08-t*.22:1.2-Math.min(.3,e*.05))*(.94+ot()*.12)*(1+Math.min(n,24)*.008),0,r),ar.gain.setTargetAtTime(.12,a,.01))},slam(e){dt()&&Ze.currentTime>Jo+.12&&(Jo=Ze.currentTime,Rt(on[0],.5*e,1.5,380),Rt(ln[0],.35*e,.7,1800))},boost(e=1){if(!dt())return;let n=Ze.currentTime,t=Ze.createBufferSource(),a=Ze.createBiquadFilter(),r=Ze.createGain();t.buffer=ir,t.loop=!0,t.playbackRate.setValueAtTime(.55,n),t.playbackRate.exponentialRampToValueAtTime(1.15+.75*e,n+2.6),a.type="lowpass",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(900+900*e,n+2.6),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.35+.4*e,n+.25),r.gain.setTargetAtTime(0,n+2.3,.4),t.connect(a).connect(r).connect(Pn),t.start(n),t.stop(n+4.4),Rt(on[0],.45+.4*e,.8,600),Tp(e),Mt(41,0,2.6,.3,"triangle",58+24*e)},tease(){if(dt()){Mt(130,0,1.5,.1,"sawtooth",520),Mt(195,0,1.5,.07,"triangle",780);for(let e=0,n=0;e<6;e++,n+=.3-e*.022)Mt(78,n,.16,.4,"sine",46)}},short(){dt()&&[[392,0],[370,.2],[349,.4],[311,.6]].forEach(([e,n],t)=>Mt(e,n,t>2?.8:.2,.15,"triangle",t>2?262:e*.97))},clang(){dt()&&[180,271,433,690].forEach(e=>Mt(e,0,.9,.09,"triangle",e*.98))},coin(e){if(dt()){let n=880*2**([0,2,4,7,9,12,14,16][e%8]/12);Mt(n,0,.07,.04,"square"),Mt(n*1.5,.05,.18,.04,"square")}},pad(){dt()&&(Mt(140,0,.5,.12,"sawtooth",620),Rt(on[0],.3,1.9))},crisp(){if(!dt())return;let e=Ze.currentTime,n=Math.max(e,aa+.03);n>e+.1||(aa=n,yi(.7,.14),sr=(sr+1+Math.floor(ot()*2)+3*Math.floor(ot()*3))%9,Rt(Qo[sr],.8,.94+ot()*.14,0,n))},splat(){if(!dt())return;let e=Ze.currentTime,n=Math.max(e,jo+.045);n>e+.16||(jo=n,Rt(or[Math.floor(ot()*or.length)],.85,.85+ot()*.35,0,n),Rt(ln[0],.22,1.7,1600,n))},slip(){dt()&&Mt(980,0,.75,.07,"sine",210)},magnet(){dt()&&(Mt(62,0,1.1,.16,"sawtooth",96),Mt(124,0,1.1,.06,"square",190))},siren(){if(dt())for(let e=0;e<4;e++)Mt(e%2?660:880,e*.24,.23,.05,"square",e%2?640:900)},rock(){dt()&&(Rt(on[0],.7,1.35),Rt(ln[1],.5,.5,1100))},blast(e){dt()&&(Rt(on[0],.75,.8,700),Mt(70,0,.5,.35,"sine",32),e>2&&Rt(ln[2],.5,1.1,0,Ze.currentTime+.06))},clip(){dt()&&Rt(ln[Math.floor(ot()*ln.length)],.6,1.35+ot()*.2)},bang(e=1){dt()&&(yi(.35,.5),Rt(on[0],.95*e,.9+ot()*.25))},land(e){dt()&&Rt(on[0],Math.min(.8,.2+e*.02),1.5,420)},bonk(){dt()&&([98,147,233,371].forEach(e=>Mt(e,0,.7,.14,"triangle",e*.94)),Rt(ln[0],.7,.7))},wall(){dt()&&(Rt(on[0],.6,1.7),Rt(ln[0],.5,.62,1500))},gold(){dt()&&[0,4,7,12,16].forEach((e,n)=>Mt(784*2**(e/12),n*.05,.3,.07,"square"))},power(e){dt()&&(yi(.35,.6),Rt(on[0],.95,e?.62:.85,900),Rt(rr[0],e?.7:.4,.6,1100),[55,82.5,110].forEach((n,t)=>Mt(n,t*.05,e?1.1:.7,.24-t*.04,"triangle",n*(e?2.4:1.8))))},spent(){dt()&&(Mt(150,0,.35,.16,"triangle",62),Rt(on[0],.2,1.6,400))},shake(){if(dt())for(let e=0;e<6;e++)Rt(ln[e%5],.2+e*.05,1.25+e*.06,1300,Ze.currentTime+e*.17),Mt(70+e*9,e*.17,.12,.22,"sine",48)},chest(e){dt()&&(yi(.5,.7),Rt(on[0],.8,1.1,1500),Rt(ln[1],.4,.8,2200),[0,4,7,12,16,19].slice(0,4+e).forEach((n,t)=>Mt(262*2**(n/12),.05+t*.09,.55,.15)))},row(e){if(dt()){let n=262*2**(e/12);Mt(n,0,.35,.16),Mt(n*1.5,0,.35,.09)}},tap(){dt()&&Mt(560,0,.06,.07,"sine")},no(){dt()&&Mt(190,0,.16,.1,"triangle",140)},jackpot(){if(!dt())return;let e=Ze.currentTime;Rt(on[0],1,.75),Rt(ln[0],.8,.5,1600),Rt(on[0],.5,1.3,0,e+.12),this.clang(),[0,4,7,12,16,19,24,28,31].forEach((n,t)=>Mt(523*2**(n/12),.15+t*.07,.45,.08,"square"));for(let n=0;n<16;n++)Mt(1300+ot()*1500,.4+n*.075,.09,.03,"square")},win(e){dt()&&[0,4,7,12,16,19,24].slice(0,1+e*2).forEach((n,t)=>Mt(392*2**(n/12),.1+t*.09,.5,.13))}};function rs(e,n){let t={x:0,held:!1},a={},r=null,o=0,s=0,c=0,p=0,g=()=>Math.max(54,Math.min(110,Math.min(innerWidth,innerHeight)*.19));e.addEventListener("pointerdown",_=>{if(r===null){r=_.pointerId,o=c=_.clientX,s=p=_.clientY,t.held=!0;try{e.setPointerCapture(r)}catch{}n()}}),addEventListener("pointermove",_=>{if(_.pointerId!==r)return;c=_.clientX,p=_.clientY;let w=g(),T=P=>Math.max(-w,Math.min(w,P));o=c-T(c-o),s=p-T(p-s)});let x=_=>{_.pointerId===r&&(r=null,t.held=!1)};addEventListener("pointerup",x),addEventListener("pointercancel",x);let C={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"d",S:"d"};return addEventListener("keydown",_=>{let w=C[_.key];w&&(a[w]=1,_.repeat||n())}),addEventListener("keyup",_=>{let w=C[_.key];w&&(a[w]=0)}),addEventListener("blur",()=>{for(let _ in a)a[_]=0;r=null,t.held=!1}),t.read=()=>{let _=g(),w=P=>Math.max(-1,Math.min(1,P)),T=P=>Math.abs(P)<.06?0:P;return t.x=w((a.r?1:0)-(a.l?1:0)+(r!==null?T((c-o)/_):0)),t},t}var ss=Ot(oa(),1),hr=e=>document.getElementById(e),mr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ti=e=>`<svg viewBox="0 0 48 48" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,Dn={speed:ti('<path d="M29 3 9 27h12l-4 18 22-26H26z" fill="#ffd93b"/><path d="M26 10 15 24h6" fill="none" stroke="#fff6c4"/>'),roll:ti('<path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17z" fill="#8fa3bd"/><path d="M29 6.500v35M37 9v30" stroke="#dfe8f5" stroke-width="3"/><path d="M17 6h16c7 0 12 8 12 18s-5 18-12 18H17" fill="none"/><ellipse cx="17" cy="24" rx="13" ry="18" fill="#eef3fb"/><ellipse cx="17" cy="24" rx="8" ry="12" fill="none" stroke="#8fa3bd"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#1b1d4d"/>'),levels:ti('<path d="M12 5v40" stroke-width="6"/><path d="M14 7c8-5 14 5 27 0v20c-13 5-19-5-27 0z" fill="#ff4b3e"/><path d="m27.500 10 2.200 4.500 5 .7-3.600 3.400.9 4.900-4.500-2.400-4.400 2.400.8-4.900-3.600-3.400 5-.7z" fill="#fff" stroke="none"/>'),film:ti('<rect x="4" y="9" width="40" height="30" rx="6" fill="#fff"/><path d="m20 17 12 7-12 7z" fill="#9147ff"/>'),music:ti('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/>'),noMusic:ti('<path d="M18 35V11l20-4v24" fill="none" stroke-width="7"/><path d="M18 35V11l20-4v24" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="13" cy="36" rx="6.500" ry="5.200" fill="#fff"/><ellipse cx="33" cy="32" rx="6.500" ry="5.200" fill="#fff"/><path d="M7 7l34 34" stroke-width="10"/><path d="M7 7l34 34" stroke="#ff4b3e" stroke-width="5"/>'),hand:ti('<path d="M18 26V9a4 4 0 0 1 8 0v11l12 3c3 1 4 3 4 6l-2 9c-1 5-4 7-9 7h-6c-4 0-6-1-8-4l-8-11c-2-3 1-6 4-5z" fill="#fff"/><path d="M26 20v6M33 22v5" fill="none"/>')},hi='<svg class="chest" viewBox="0 0 120 108" aria-hidden="true" stroke="#1b1d4d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M16 46h88v50a7 7 0 0 1-7 7H23a7 7 0 0 1-7-7z" fill="#a9561f"/><path d="M19 56h82" stroke="#7a3a10"/><path d="M29 48v54M91 48v54" stroke-width="15"/><path d="M29 50v51M91 50v51" stroke="#ffc721" stroke-width="7"/><g class="lid"><path d="M12 50V34C12 16 25 5 42 5h36c17 0 30 11 30 29v16z" fill="#d9772c"/><path d="M22 27c3-8 10-12 20-12h12" fill="none" stroke="#ffb06a"/><path d="M29 10v39M91 10v39" stroke-width="15"/><path d="M29 11v37M91 11v37" stroke="#ffc721" stroke-width="7"/><rect x="47" y="36" width="26" height="29" rx="6" fill="#ffc721"/><circle cx="60" cy="48" r="4" fill="#1b1d4d" stroke="none"/><path d="M60 49v7"/></g></svg>',la=e=>{let n=ss.POWERS[e];return`<svg class="power" viewBox="-12 -12 72 72" aria-hidden="true" stroke="#1b1d4d" stroke-width="3" stroke-linejoin="round"><circle cx="24" cy="24" r="33" fill="#${n.color.toString(16).padStart(6,"0")}" stroke="#fff" stroke-width="5"/><circle cx="24" cy="24" r="36" fill="none"/>${n.art.map(([t,a])=>`<path d="${t}" fill="${a}"/>`).join("")}</svg>`},Pi=(e,n)=>`<span class="bar"><i style="${e?"":"display:none;"}width:${Math.min(100,e/Math.max(1,n)*100)}%"></i>${[25,55,80].map(t=>`<s style="left:${t}%" class="${e/n*100>=t?"on":""}"></s>`).join("")}</span>`;function ca(e){let n=hr("party");if(n.textContent="",!mr())for(let t=0;t<e;t++){let a=document.createElement("i");a.className="bit",a.style.cssText=`left:${Math.random()*100}%;background:${["#ffc721","#ff5a1f","#1f9dff","#25b84a","#ff4fa0","#9147ff"][t%6]};--x:${(Math.random()-.5)*160}px;--a:${(Math.random()-.5)*1900}deg;animation-duration:${1.7+Math.random()*1.6}s;animation-delay:${.25+Math.random()*.7}s`,a.onanimationend=()=>a.remove(),n.append(a)}}function ls(e,n){if(!e||mr())return;let t=e.getBoundingClientRect(),a=hr("coins").getBoundingClientRect(),r=hr("party");for(let o=0;o<9;o++){let s=document.createElement("i"),c=t.left+t.width/2-14,p=t.top+t.height/2-14,g=a.left+6-c,x=a.top+5-p,C=(Math.random()-.5)*130,_=-20-Math.random()*70;s.className="coin",s.style.cssText=`left:${c}px;top:${p}px`,r.append(s);let w=s.animate([{transform:"scale(.3)"},{transform:`translate(${C}px,${_}px) scale(1.25)`,offset:.35,easing:"cubic-bezier(.6,0,.9,.6)"},{transform:`translate(${g}px,${x}px) scale(.9)`}],{duration:760,delay:o*65,fill:"backwards",easing:"ease-out"});w.onfinish=()=>{s.remove(),n(o)}}}function gr(e,n,t,a=0,r=700){if(!e)return;if(mr()){e.textContent=t(n);return}let o=performance.now(),s=()=>{if(!e.isConnected||e.dataset.to!==String(n))return;let c=Math.min(1,(performance.now()-o)/r);e.textContent=t(a+(n-a)*(1-(1-c)**3)),c<1&&requestAnimationFrame(s)};e.dataset.to=n,s()}function fa(e){e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}var sa=[];function cs(e){e?(sa=document.getAnimations().filter(n=>n.playState==="running"),sa.forEach(n=>n.pause())):(sa.forEach(n=>n.play()),sa=[])}var pn=Ot(da(),1),Ws=Ot(_r(),1),Yt=Ot(ps(),1),Wt=Ot(ms(),1),ri=Ot(oa(),1),Xs=Ot(ua(),1),qs=Ot(vr(),1);var pa=Ot(ua(),1),Es=Ot(vr(),1),Er=[1.1,7.5,12],vs={steel:{map:"steel",metalness:.88,roughness:.34},road:{map:"road",metalness:.25,roughness:.5},spike:{map:"spike",metalness:.7,roughness:.35},gear:{map:"gear",metalness:.7,roughness:.3},gold:{map:"gold",metalness:1,roughness:.2},lava:{map:"lava",metalness:.1,roughness:.8,glow:"lavaE"}};function xr(e){let n=(0,Es.look)(e),t=n?{metalness:n.metal??0,roughness:n.rough}:vs[e]??vs.steel,a=new l.Group,r=new l.Group;a.add(r);let o=(A,S)=>{let M=new i.Mesh(A,S);return M.castShadow=!0,r.add(M),M},s=new l.CylinderGeometry(1,1,1.94,56,1,!0).rotateZ(Math.PI/2);{let A=s.attributes.uv;for(let S=0;S<A.count;S++)A.setXY(S,1-A.getY(S),A.getX(S))}o(s,new l.MeshStandardMaterial({map:n?.map??pa.tex[t.map],metalness:t.metalness,roughness:t.roughness,...n?.glow?{emissive:16777215,emissiveMap:n.map,emissiveIntensity:n.glow}:t.glow?{emissive:16777215,emissiveMap:pa.tex[t.glow],emissiveIntensity:1.6}:{}}));let c=[];for(let A of[-1,1])c.push(new l.CylinderGeometry(A>0?.965:1,A>0?1:.965,.035,56,1,!0).rotateZ(Math.PI/2).translate(-A*.985,0,0));if(e==="steel"||e==="gold"||n?.bands)for(let A of[-.55,.55])c.push(new l.CylinderGeometry(1.012,1.012,.07,56,1,!0).rotateZ(Math.PI/2).translate(A,0,0));o(an(c),new l.MeshStandardMaterial(n?{color:n.rim,metalness:n.bands?.8:n.metal??0,roughness:n.bands?.25:n.rough,side:i.DoubleSide}:{color:e==="gold"?16769162:10134958,metalness:.9,roughness:.25,side:i.DoubleSide}));let p=n?.solid?new l.CircleGeometry(.97,48):new l.RingGeometry(.3,.97,48,1);if(o(an([1,-1].map(A=>p.clone().rotateY(A*Math.PI/2).translate(A,0,0))),new l.MeshStandardMaterial(n?{map:n.end,metalness:n.metal??0,roughness:n.rough,...n.glow&&{emissive:16777215,emissiveMap:n.end,emissiveIntensity:n.glow}}:{map:pa.tex.face,color:e==="gold"?16765786:e==="lava"?6963256:16777215,metalness:.4,roughness:.55})),n?.solid||o(new l.CylinderGeometry(.3,.3,2,28,1,!0).rotateZ(Math.PI/2),new l.MeshStandardMaterial({color:n?.core??1316635,side:i.DoubleSide,roughness:.9})),e==="spike"){let A=[];for(let S=0;S<6;S++)for(let M=0;M<14;M++)A.push(new l.ConeGeometry(.085,.2,6).translate(0,1.08,0).rotateX((M+S%2/2)/14*Math.PI*2).translate(-.8+S*.32,0,0));o(an(A),new l.MeshStandardMaterial({color:14673386,metalness:.95,roughness:.2}))}if(n?.teeth){let A=[];for(let S=0;S<22;S++)for(let M of[-1,1])A.push(new i.BoxGeometry(.86,.11,.15).translate(M*.5,1.035,0).rotateX((S+(M>0?.5:0))/22*Math.PI*2));o(an(A),new l.MeshStandardMaterial({color:n.teeth,roughness:.95}))}if(e==="gear"){let A=[];for(let S=0;S<18;S++)A.push(new i.BoxGeometry(1.98,.13,.17).translate(0,1.045,0).rotateX(S/18*Math.PI*2));o(an(A),new l.MeshStandardMaterial({color:5755878,metalness:.8,roughness:.28}))}let g=96,x=new i.BoxGeometry(.34,.035,.42,3,1,4),C=x.attributes.position;for(let A=0;A<C.count;A++){let S=C.getZ(A),M=C.getX(A),f=1.028+C.getY(A)+Math.sin(M*23+S*17)*.004;C.setXYZ(A,M+Math.sin(S*19)*.03,Math.cos(S)*f,Math.sin(S)*f)}let _=new l.InstancedMesh(x,new l.MeshStandardMaterial({metalness:.35,roughness:.4,flatShading:!0}),g);_.count=0,_.frustumCulled=!1,r.add(_);let w=new l.Object3D,T=new i.Color,P=0;for(let A=0;A<g;A++)_.setColorAt(A,T.set(16777215));let u=new i.Matrix4,d=new i.Vector3,E=A=>Er.some(S=>Math.abs(A-S)<.3)?.33:0,N=(A,S)=>{let M=Math.cos(A),f=Math.sin(A),v=0,U=(D,O)=>{v=Math.max(v,(D*f-O*M)*S+E(S+(D*M+O*f)*S))};for(let D=0;D<180;D++)U(Math.cos(D/90*Math.PI)*1.012,Math.sin(D/90*Math.PI)*1.012);for(let D of r.children){let O=D.geometry.attributes.position;if(D!==_)for(let X=0;X<O.count;X++)U(O.getY(X),O.getZ(X));else for(let X=0;X<_.count;X++){_.getMatrixAt(X,u);for(let H=0;H<O.count;H++)d.fromBufferAttribute(O,H).applyMatrix4(u),U(d.y,d.z)}}return v};return a.userData={spin:r,reach:N,clear(){P=0,_.count=0},stick(A,S,M,f=1){let v=P++%g;w.position.set(Math.max(-.8,Math.min(.8,S)),0,0),w.rotation.set(M,0,0),w.scale.set((.5+Math.random()*.9)*f,1+v%24*.0018,.7+Math.random()*.5),w.updateMatrix(),_.setMatrixAt(v,w.matrix),_.setColorAt(v,T.set(A)),_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0,_.count=Math.min(g,P)}},a}var Qt=Ot(_r(),1),mi=Ot(da(),1),Dt=Ot(ua(),1),Sr=Ot(oa(),1),bs=Ot(Ms(),1),As=Ot(Ts(),1),Rp=[{top:3114664,low:11130588,haze:10472916,sun:16773330,sunP:[.55,.62,.3],ramp:15849910,ground:6262586,rock:10134924,tree:2906672,kind:"pine",cloud:.55,hemi:13954290,bounce:9075288,near:160,far:1500},{top:3826352,low:16757370,haze:15769708,sun:16763274,sunP:[.7,.4,.2],ramp:16048840,ground:12871215,rock:10239778,tree:5208634,kind:"cactus",cloud:.35,hemi:16767421,bounce:10113072,near:200,far:1700},{top:2912196,low:14216442,haze:13624564,sun:16775402,sunP:[.5,.55,.3],ramp:12176600,ground:15988988,rock:8360870,tree:3104090,kind:"pine",snow:!0,cloud:.6,hemi:14873087,bounce:10335432,near:180,far:1500},{top:659244,low:5975928,haze:3810656,sun:12175615,sunP:[.45,.7,.3],ramp:10133700,ground:1514032,rock:2303816,tree:0,kind:"tower",cloud:.25,hemi:9411824,bounce:5913216,near:160,far:1500,night:!0},{top:1869532,low:11855607,haze:12577012,sun:16774364,sunP:[.5,.62,.3],ramp:15983558,ground:16774104,rock:0,kind:"beach",cloud:.4,hemi:15005439,bounce:14206874,near:300,far:2100,dust:16773071,slick:[4182766,.8,.02],balls:"beach",legs:16183266},{top:262927,low:3807854,haze:657440,sun:16773852,sunP:[.6,.55,.35],ramp:13226222,ground:0,rock:9077928,kind:"space",cloud:0,hemi:11187455,bounce:3826360,near:500,far:2600,night:!0,space:!0,dust:11187967,slick:[6160234,.85,.05],balls:"asteroid",legs:0,lit:[1.35,2.6]},{top:15001316,low:14606815,haze:14212315,sun:16777215,sunP:[.3,.9,.25],ramp:11451852,ground:0,rock:0,kind:"market",cloud:0,hemi:16777215,bounce:11844027,near:300,far:1600,dust:15921906,slick:[16645627,.97,.12],balls:"orange",legs:10135220,lit:[2,.75]},{top:15332346,low:16183266,haze:15131868,sun:16773334,sunP:[.62,.7,.15],ramp:16751164,ground:0,rock:0,kind:"bedroom",cloud:0,hemi:16775406,bounce:13215354,near:420,far:2300,dust:15787220,slick:[16732058,.82,.04],balls:"marble",legs:16763194,lit:[1.9,2.3]}],It=(e,n)=>new l.MeshLambertMaterial({color:e,...n}),rt=e=>an(e.map(n=>n.index?n.toNonIndexed():n)),ha=new i.ShaderMaterial({side:i.BackSide,depthWrite:!1,fog:!1,uniforms:{top:{value:new i.Color},low:{value:new i.Color},sun:{value:new i.Color},dir:{value:new i.Vector3},gnd:{value:new i.Color},cl:{value:.5},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;varying vec3 d;uniform vec3 top,low,sun,dir,gnd;uniform float cl,night;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);if(night>1.5){vec2 p=v.xy/(abs(v.z)+.55);float f=n(p*2.2+7.)*.5+n(p*4.9)*.3+n(p*11.)*.2,e=n(p*1.6-3.)*.55+n(p*5.3+1.)*.3+n(p*12.)*.15;vec3 k=top+low*smoothstep(.45,.85,f)*1.5+vec3(.02,.2,.34)*smoothstep(.5,.85,e);for(int i=0;i<2;i++){float g=i==0?120.:260.;vec2 q=p*g,j=floor(q);float w=h(j+float(i)*17.);if(w>.985)k+=smoothstep(.42,.0,length(fract(q)-.5))*(.4+60.*(w-.985))*mix(vec3(1.),vec3(.65,.8,1.),h(j+3.));}float s2=max(0.,dot(v,dir));k+=sun*(pow(s2,900.)*5.+pow(s2,30.)*.35);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
return;}vec3 c=mix(low,top,smoothstep(0.,.5,v.y));float s=max(0.,dot(v,dir));if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3)*.15+n(p*9.1)*.08;float a=smoothstep(.62-cl*.24,.8,f)*smoothstep(.02,.16,v.y);c=mix(c,mix(vec3(1.),sun,.35)*(1.-night*.75),a*.82);if(night>.5){float st=step(.9965,h(floor(v.xz/(v.y+.3)*170.)));c+=st*(1.-a)*.8;}}
  c+=sun*(pow(s,700.)*3.+pow(s,14.)*.2);c=mix(c,gnd,smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});function bp(e,n,t,a){let r=(L,k,ae)=>{let me=[],ce=[],Le=[],qe=L[0].length;L.forEach((De,je)=>De.forEach((Qe,xt)=>{if(me.push(...Qe),ce.push(...k?k(xt,je):[0,0]),je&&xt){let ct=(je-1)*qe+xt-1,bt=ct+1,tt=ct+qe,St=tt+1;ae?Le.push(ct,tt,bt,bt,tt,St):Le.push(ct,bt,tt,bt,St,tt)}}));let re=new i.BufferGeometry;return re.setAttribute("position",new i.Float32BufferAttribute(me,3)),re.setAttribute("uv",new i.Float32BufferAttribute(ce,2)),re.setIndex(Le),re.computeVertexNormals(),re},o=(L,k,ae=0)=>[e.cx(k)+L,e.yAt(k)+e.slant(k)*L+ae,-k],p=e.L.mix,g=e.L.ramp,x=e.own,C={stairs:[0,t.night?7306192:t.snow?8369372:14717018],rainbow:[16730955,16751150,16766510,5230922,3126527,5925887,12602367],ski:[16777215,3117055],bolt:[16765466,16751135],broken:[9080984]},_={ski:[[16777215,15745130],[16777215,3127402]],bolt:[[5951999,3832831],[16747216,12606207]]},w=e.steps.length>0&&g!=="zigzag",T=L=>L.coat??(L.coat=((p&&L.pal?_[L.k]?.[L.pal-1]:null)??C[L.k]).map(k=>L.k==="stairs"?k?P(k):N:L.k==="broken"?new l.MeshLambertMaterial({map:Dt.tex.lot,color:14672874}):new l.MeshLambertMaterial({map:Dt.tex.ramp,color:k}))),P=L=>new l.MeshLambertMaterial({map:Dt.tex.ramp,color:new i.Color(t.ramp).multiply(new i.Color(L))}),u,d,E=L=>{let k=x(L);return!p||L<60||L>e.len-190?N:k.k==="water"?u??(u=new l.MeshLambertMaterial({map:Dt.tex.ramp,color:3982578})):k.tone?d??(d=P(C.stairs[1])):N},N=new l.MeshLambertMaterial({map:Dt.tex.ramp,color:g==="water"?3982578:t.ramp}),A=It(3881532,{side:i.DoubleSide}),S=It(2895411),M=It(2303274,{side:i.DoubleSide}),f=[],v=[],U=[],D=[],O=[],X=[],H=[],W=[],V=[],Z=[],G=[],Q=L=>{let k=e.shape(L),ae=[];for(let me=9;me>0;me--)ae.push(-k.flat-k.wall*me/9);if(k.mid)for(let me of[-k.flat,-(k.flat+k.mid)/2,...[-4,-3,-2,-1,0,1,2,3,4].map(ce=>k.mid*ce/4),(k.flat+k.mid)/2,k.flat])ae.push(me);else for(let me=-3;me<=3;me++)ae.push(k.flat*me/3);for(let me=1;me<=9;me++)ae.push(k.flat+k.wall*me/9);return{s:k,E:k.edge,top:(0,Qt.wallY)(k.edge,k),us:ae,W:me=>(0,Qt.wallY)(Math.max(-k.edge,Math.min(k.edge,me)),k)}},K=0;for(let L of e.pieces){let k=L.a+(L.a>0?.001:0),ae=[],me=[],ce=[],Le=0,qe=re=>{if(!Le)return;let De=new i.Mesh(rt(ae),re??N);De.receiveShadow=!0,n.add(De,new i.Mesh(rt(me),A)),ce.length&&re?.map!==Dt.tex.lot&&n.add(new i.Mesh(rt(ce),S)),ae=[],me=[],ce=[],Le=0};for(let re of e.runs(k,L.b,3)){let De=e.tread(re[0]),je=De.k,Qe=x(re[0]),xt=je==="broken",ct=je==="zigzag"&&De.bank,bt=[0];for(let y=1;y<re.length;y++)(y-bt.at(-1)>=40||p&&y<re.length-1&&E(re[y])!==E(re[y-1]))&&bt.push(y);bt.at(-1)!==re.length-1&&bt.push(re.length-1);let tt=re[0],St=re.at(-1),ut=re.map(Q),$t=ut.map(({us:y,W:Ge})=>{let we=[0];for(let Me=1;Me<y.length;Me++)we.push(we[Me-1]+Math.hypot(y[Me]-y[Me-1],Ge(y[Me])-Ge(y[Me-1])));return we});if(ct){let y=Math.sign(ct),{us:Ge,W:we,E:Me,top:oe}=ut[0],Xe=h=>e.yAt(h)-Math.abs(ct)*(Me+1.2)-1.5,pe=[-Me-1.2,...Ge,Me+1.2],ye=h=>we(h),R=(h,B,ie)=>[e.cx(B)+h,ie,-B];V.push(r(re.map(h=>Ge.map(B=>o(B,h,ye(B)))),(h,B)=>[$t[B][h]/16,re[B]/16])),W.push(r([St-1.1,St].map(h=>Ge.map(B=>o(B,h,ye(B)+.06)))));for(let h of[-1,1])Z.push(r(re.map(B=>[o(h*Me,B,oe),o(h*(Me+1.2),B,oe)]),(B,ie)=>[re[ie]/12,.1+B*.1],h<0));for(let h of[-1,1])Z.push(r(re.map(B=>[o(h*(Me+1.2),B,oe),R(h*(Me+1.2),B,Xe(B))]),(B,ie)=>[re[ie]/12,B*(h===y?.9:.3)],h<0));for(let h of[tt,St])Z.push(r([pe.map(B=>o(B,h,ye(B))),pe.map(B=>R(B,h,Xe(h)))],(B,ie)=>[pe[B]/12,ie*.6],h===tt));continue}for(let y=1;y<bt.length;y++){let Ge=bt[y-1],we=re.slice(Ge,bt[y]+1),Me=ut.slice(Ge,bt[y]+1);Le+=we.length,ae.push(r(we.map((Xe,pe)=>Me[pe].us.map(ye=>o(ye,Xe,Me[pe].W(ye)))),(Xe,pe)=>[$t[Ge+pe][Xe]/16,we[pe]/16]),...[-1,1].map(Xe=>r(we.map((pe,ye)=>[o(Xe*Me[ye].E,pe,Me[ye].top),o(Xe*(Me[ye].E+1.6),pe,Me[ye].top)]),(pe,ye)=>[pe*.1,we[ye]/16],Xe<0))),me.push(...[-1,1].map(Xe=>r(we.map((pe,ye)=>[o(Xe*(Me[ye].E+1.6),pe,Me[ye].top),o(Xe*(Me[ye].E+1.6),pe,-2.4)]),null,Xe<0)),r(we.map((Xe,pe)=>[o(-Me[pe].E-1.6,Xe,-2.4),o(Me[pe].E+1.6,Xe,-2.4)]),null,!0));let oe=(Xe,pe)=>o(Xe*(Me[pe].E+1),we[pe],Me[pe].top);for(let Xe of[-1,1]){for(let pe=Ge?1:0;pe<we.length;pe++)if((Ge+pe)%2===0||we[pe]===L.b){let ye=oe(Xe,pe);ce.push(new i.BoxGeometry(.24,1.8,.24).translate(ye[0],ye[1]+.85,ye[2]))}for(let pe=1;pe<we.length;pe++)for(let ye of[.8,1.6]){let R=oe(Xe,pe-1),h=oe(Xe,pe),B=h[0]-R[0],ie=h[1]-R[1],ne=h[2]-R[2],he=Math.hypot(B,ie,ne);ce.push(new i.BoxGeometry(.14,.26,he).rotateX(Math.asin(-ie/-he)*1).rotateY(Math.atan2(-B,-ne)).translate((R[0]+h[0])/2,(R[1]+h[1])/2+ye,(R[2]+h[2])/2))}}p&&!je?qe(E((we[0]+we.at(-1))/2)):Le>=40&&!w&&qe()}if(w){let y=je&&T(Qe);qe(y?y[K++%y.length]:N)}for(let y of p?p.secs.filter(Ge=>Ge.k==="water"):g==="water"?[{a:60,b:e.len-190}]:[]){let Ge=re.map((Me,oe)=>oe).filter(Me=>re[Me]>y.a+4&&re[Me]<y.b-15),we=ut[0].us.map((Me,oe)=>oe).filter(Me=>Me>3&&Me<ut[0].us.length-4);Ge.length>1&&f.push(r(Ge.map(Me=>we.map(oe=>o(ut[Me].us[oe],re[Me],ut[Me].W(ut[Me].us[oe])+.05))),(Me,oe)=>[Me/5,re[Ge[oe]]/26]))}for(let y=0;y+2<re.length;y+=5)x(re[y]).k==="twister"&&(!p||re[y]>x(re[y]).a&&re[y+2]<x(re[y]).b)&&v.push(r([0,1,2].map(Ge=>ut[y+Ge].us.map(we=>o(we,re[y+Ge],ut[y+Ge].W(we)+.045)))));if(xt){for(let y of[-1,1])U.push(r(re.map((Ge,we)=>[o(y*12.2,Ge,.05),o(y*12.7,Ge,.05)])));for(let y=tt+3;y<St-6;y+=9)D.push(r([y,y+5].map(Ge=>[o(-.35,Ge,.05),o(.35,Ge,.05)])));for(let y of[tt,St])for(let Ge=-15;Ge<=15;Ge+=2.3){let we=Math.abs(Math.sin(Ge*12.9+y*7.3)),Me=y===tt?-1:1,oe=o(Ge,y+Me*.25,-.75-we*1.2);O.push(new i.BoxGeometry(1+we*1.5,.7+we*.9,.6+we*1.1).rotateY(we*3).rotateX(we*2).translate(...oe)),we>.35&&X.push(new l.CylinderGeometry(.1,.1,2.6+we*2,5).rotateX(Math.PI/2+(we-.6)*.9).translate(oe[0]+.8,oe[1]+.35,oe[2]-Me*1.4))}}let Jt=(y,{us:Ge,W:we,E:Me},oe)=>{let Xe=[-Me-1.6,...Ge,Me+1.6];return[Xe.map(pe=>o(pe,y,we(pe)+oe)),Xe]},nn=[tt,St].map((y,Ge)=>[y,ut[Ge?ut.length-1:0]]);for(let[y,Ge]of nn){if(y===tt&&L.a<0&&tt===k)continue;let we=y===St&&St!==L.b?Math.max(2.4,e.steps.find(Xe=>Xe.d===y).drop+.4):2.4,[Me,oe]=Jt(y,Ge,.04);H.push(r([Me,oe.map(Xe=>o(Xe,y,-we))]))}tt===k&&L.a>0&&H.push(r([k,k+.7].map(y=>Jt(y,ut[0],.05)[0]))),St===L.b?W.push(r([L.b-1.6,L.b].map(y=>{let Ge=Q(y);return Ge.us.map(we=>o(we,y,Ge.W(we)+.06))}))):({broken:O,zigzag:W}[e.steps.find(y=>y.d===St).k??g]??G).push(r([St-1.3,St].map(y=>{let Ge=ut.at(-1);return Ge.us.map(we=>o(we,y,Ge.W(we)+.06))})))}qe()}if(V.length){let L=new i.Mesh(rt(V),new l.MeshStandardMaterial({map:Dt.tex.ramp,color:t.night?11844848:15660024,metalness:.85,roughness:.32}));L.receiveShadow=!0;let k=new i.Mesh(rt(Z),new l.MeshLambertMaterial({map:Dt.tex.ramp,color:t.night?11569784:15252868,side:i.DoubleSide}));n.add(L,k)}if(G.length&&n.add(new i.Mesh(rt(G),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide}))),f.length){let L=Dt.tex.flow,k=new i.Mesh(rt(f),new l.MeshBasicMaterial({map:L,color:14678271,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:i.DoubleSide}));k.renderOrder=1,n.add(k),a.moves.push(ae=>{L.offset.y=-(ae*1.1)%1})}if(v.length&&n.add(new i.Mesh(rt(v),new l.MeshLambertMaterial({color:16726876,side:i.DoubleSide}))),U.length&&n.add(new i.Mesh(rt(U),new l.MeshLambertMaterial({color:16777215,side:i.DoubleSide})),new i.Mesh(rt(D),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})),new i.Mesh(rt(O),It(12170410,{side:i.DoubleSide})),new i.Mesh(rt(X),It(9062956))),e.gaps.some(L=>L.shape==="twin")){let L=e.gaps.slice(0,-1).map((k,ae)=>{let me=[];if(k.shape==="twin")for(let ce=k.end+55;ce<e.gaps[ae+1].d-55;ce+=4)me.push(ce);return me}).filter(k=>k.length>1).map(k=>r(k.map(ae=>[-.55,.55].map(me=>o(me,ae,(0,Qt.wallY)(me,e.shape(ae))+.06)))));L.length&&n.add(new i.Mesh(rt(L),new l.MeshLambertMaterial({color:16761370,side:i.DoubleSide})))}if(e.gaps.some(L=>L.shape==="tube")){let L=[16730911,16761370,1626080,16719784,4972570],k=L.map(()=>[]),ae=[],me=0;for(let ce of e.pieces)if(ce.s.R===11.2){let Le=ce.s.edge+1.2,qe=(0,Qt.wallY)(ce.s.edge,ce.s),re=[];for(let De=ce.a+3;De<ce.b-1;De+=13)re.push(De);for(let De of re)k[me++%5].push(new l.TorusGeometry(Le,.5,6,26,Math.PI).translate(...o(0,De,qe)));for(let De=1;De<re.length;De++)for(let je of[.22,.5,.78]){let Qe=o(Math.cos(je*Math.PI)*Le,re[De-1],qe+Math.sin(je*Math.PI)*Le),xt=o(Math.cos(je*Math.PI)*Le,re[De],qe+Math.sin(je*Math.PI)*Le),ct=new i.Vector3(...xt).sub(new i.Vector3(...Qe));ae.push(new l.CylinderGeometry(.13,.13,ct.length(),5).applyQuaternion(new l.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),ct.clone().normalize())).translate((Qe[0]+xt[0])/2,(Qe[1]+xt[1])/2,(Qe[2]+xt[2])/2))}}k.forEach((ce,Le)=>ce.length&&n.add(new i.Mesh(rt(ce),t.night?new l.MeshBasicMaterial({color:L[Le]}):It(L[Le],{emissive:L[Le],emissiveIntensity:.35})))),ae.length&&n.add(new i.Mesh(rt(ae),S))}H.length&&n.add(new i.Mesh(rt(H),M)),W.length&&n.add(new i.Mesh(rt(W),It(16730911)));let Y=[];for(let L of e.gaps)for(let k=L.d-40;k<L.d-6;k+=11)for(let ae of[-1,1])Y.push(r([[o(0,k+4.4,.07),o(ae*5.2,k,.07)],[o(0,k+1.4,.07),o(ae*5.2,k-3,.07)]]));Y.length&&n.add(new i.Mesh(rt(Y),new l.MeshBasicMaterial({color:687359,side:i.DoubleSide})));let ee=e.pads.map(L=>r([-3,-1,1,3].map(k=>[-1,-.33,.33,1].map(ae=>[L.x+ae*2.2,e.y(L.x+ae*2.2,L.d+k)+.09,-L.d-k])),(k,ae)=>[k/3,ae/3]));ee.length&&n.add(new i.Mesh(rt(ee),new l.MeshBasicMaterial({map:Dt.tex.pad,side:i.DoubleSide})));let ue=a.coins=new l.InstancedMesh(new l.CylinderGeometry(.95,.95,.22,18).rotateX(Math.PI/2),It(16762394,{emissive:9067008}),Math.max(1,e.coins.length));ue.frustumCulled=!1,n.add(ue);let We=[];for(let L=e.len-Qt.RUSH;L<e.len-12;L+=13)for(let k of[-1,1])We.push(r([[o(0,L+5,.07),o(k*6.5,L,.07)],[o(0,L+1.8,.07),o(k*6.5,L-3.2,.07)]]));n.add(new i.Mesh(rt(We),new l.MeshBasicMaterial({color:16730911,side:i.DoubleSide})));for(let L of e.kicks){let ae=[];for(let qe=0;qe<=8;qe++){let re=L.d+L.len*qe/8*.999;ae.push([-1,-.5,0,.5,1].map(De=>[L.x+De*L.hw,e.y(L.x+De*L.hw*.98,re+.001)+.03,-re]))}let me=qe=>[qe[0],e.yAt(-qe[2])-.4,qe[2]],ce=new i.Mesh(rt([r(ae),r([ae[8],ae[8].map(me)]),...[0,4].map(qe=>r(ae.map(re=>[re[qe],me(re[qe])]),null,qe===0))]),It(16730911,{side:i.DoubleSide}));ce.receiveShadow=!0,ce.castShadow=!0,n.add(ce);let Le=[];for(let qe=0;qe<3;qe++){let re=L.d+2.6+qe*2.6,De=je=>e.y(L.x,re+je)+.1;for(let je of[-1,1])Le.push(r([[[L.x,De(1.5),-re-1.5],[L.x+je*2.2,De(0),-re]],[[L.x,De(.7),-re-.7],[L.x+je*2.2,De(-.8),-re+.8]]]))}n.add(new i.Mesh(rt(Le),new l.MeshBasicMaterial({color:16777215,side:i.DoubleSide})))}}function Ap(e,n,t,a){let r=[-760,-600,-470,-370,-290,-225,-170,-125,-90,-60,-35,0,35,60,90,125,170,225,290,370,470,600,760],o=[];for(let v=-160;v<=e.d1+950;v+=32)o.push(v);let s=a()*9,c=(v,U)=>{let D=Math.max(0,Math.abs(v)-45),O=Math.sin(v*.021+U*.013+s)*.5+Math.sin(v*.047-U*.029+s*2)*.3+Math.sin(U*.071+v*.09)*.2,X=Math.max(0,U-e.d1-90);return Math.min(D,200)*.17*(1+O)+(D>260?(t.night?20:150)*Math.min(1,(D-260)/60)*(.8+O*.5):0)+O*9+Math.min(1,X/700)*150*(.8+O*.6)},p=v=>e.yAt(Math.min(Math.max(v,0),e.len))-46-Math.max(0,v-e.len)*.03,g=(v,U)=>p(U)+c(v,U),x=[],C=[],_=new i.Color(t.ground),w=new i.Color(t.rock),T=new i.Color,P=(v,U)=>[v+e.cx(U),g(v,U),-U],u=(v,U,D)=>{x.push(...v,...U,...D);let O=U[0]-v[0],X=U[1]-v[1],H=U[2]-v[2],W=D[0]-v[0],V=D[1]-v[1],Z=D[2]-v[2],G=X*Z-H*V,Q=H*W-O*Z,K=O*V-X*W,Y=Math.abs(Q)/Math.hypot(G,Q,K);T.copy(w).lerp(_,Math.max(0,Math.min(1,(Y-.62)*5))).offsetHSL(0,0,(a()-.5)*.035);for(let ee=0;ee<3;ee++)C.push(T.r,T.g,T.b)};for(let v=0;v<o.length-1;v++)for(let U=0;U<r.length-1;U++){let D=P(r[U],o[v]),O=P(r[U+1],o[v]),X=P(r[U],o[v+1]),H=P(r[U+1],o[v+1]);u(D,O,X),u(O,H,X)}let d=new i.BufferGeometry;d.setAttribute("position",new i.Float32BufferAttribute(x,3)),d.setAttribute("color",new i.Float32BufferAttribute(C,3)),d.computeVertexNormals(),n.add(new i.Mesh(d,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0})));let E=new l.Object3D,N=t.kind==="tower"?420:t.kind==="cactus"?380:1e3,A=v=>{let U=-120+a()*(e.d1+800);return[(a()<.5?-1:1)*(v+a()**1.6*330),U]};if(t.kind==="tower"){let v=new i.BoxGeometry(1,1,1).translate(0,.5,0),U=new l.InstancedMesh(v,new l.MeshBasicMaterial({map:Dt.tex.win}),N),D=[];for(let O=0;O<N;O++){let[X,H]=A(48);E.position.set(X+e.cx(H),g(X,H)-6,-H),E.scale.set(14+a()*16,26+a()*a()*170,14+a()*16),E.rotation.set(0,0,0),E.updateMatrix(),U.setMatrixAt(O,E.matrix),U.setColorAt(O,T.setHSL(.55+a()*.3,.35,.55+a()*.25)),D.push([E.position.x,E.position.y+E.scale.y,-H,E.scale.x,E.scale.z])}return U.frustumCulled=!1,n.add(U),D}let S=(v,U)=>{let D=v.index?v.toNonIndexed():v,O=D.attributes.position.count,X=new Float32Array(O*3);T.set(U);for(let H=0;H<O;H++)T.toArray(X,H*3);return D.setAttribute("color",new i.BufferAttribute(X,3)),D},M=t.kind==="pine"?an([S(new l.CylinderGeometry(.35,.5,4,5).translate(0,1.5,0),5914672),...[[3.4,5,5],[2.7,4.6,8],[1.8,4.4,11]].flatMap(([v,U,D])=>[S(new l.ConeGeometry(v,U,7).translate(0,D,0),t.tree),...t.snow?[S(new l.ConeGeometry(v*.72,U*.66,7).translate(0,D+U*.2,0),16777215)]:[]])]):an([S(new l.CylinderGeometry(.9,1,9,7).translate(0,4.5,0),t.tree),S(new l.CylinderGeometry(.6,.6,3.6,6).translate(2.4,6.4,0),t.tree),S(new l.CylinderGeometry(.55,.55,2.4,6).rotateZ(Math.PI/2).translate(1.4,4.8,0),t.tree),S(new l.CylinderGeometry(.55,.55,3,6).translate(-2.2,5.4,0),t.tree),S(new l.CylinderGeometry(.5,.5,2.2,6).rotateZ(Math.PI/2).translate(-1.3,4.1,0),t.tree)]),f=new l.InstancedMesh(M,new l.MeshLambertMaterial({vertexColors:!0,flatShading:!0}),N);for(let v=0;v<N;v++){let[U,D]=A(30),O=(t.kind==="pine"?1.1:.9)+a()*1.3;E.position.set(U+e.cx(D),g(U,D)-1,-D),E.rotation.set(0,a()*6,0),E.scale.set(O,O*(.85+a()*.5),O),E.updateMatrix(),f.setMatrixAt(v,E.matrix),f.setColorAt(v,T.setHSL(0,0,.72+a()*.28))}f.frustumCulled=!1,n.add(f)}function wp(e){let n=new l.SphereGeometry(1,26,18).toNonIndexed(),t=n.attributes.position,a=[],r=new i.Color;for(let s=0;s<t.count;s+=3){let c=(t.getX(s)+t.getX(s+1)+t.getX(s+2))/3,p=(t.getY(s)+t.getY(s+1)+t.getY(s+2))/3,g=(t.getZ(s)+t.getZ(s+1)+t.getZ(s+2))/3,x=Math.atan2(g,c)/Math.PI+1;r.set(e==="beach"?Math.abs(p)>.96?16777215:[16726862,16777215,2068479,16777215,16761370,16777215][Math.floor(x*3)%6]:e==="orange"?p>.97?4164140:s/3%5?16747028:16087560:[1616127,737198,16777215,16732058][Math.floor((x*2+p*1.4+4)%4)]);for(let C=0;C<3;C++)r.toArray(a,a.length)}n.setAttribute("color",new i.Float32BufferAttribute(a,3));let o=new i.Mesh(n,e==="marble"?new l.MeshStandardMaterial({vertexColors:!0,roughness:.06,metalness:.15}):new l.MeshLambertMaterial({vertexColors:!0}));return e==="orange"&&o.add(new i.Mesh(rt([new l.CylinderGeometry(.05,.07,.22,6).translate(0,1.06,0),new l.SphereGeometry(.28,8,5).scale(1.3,.12,.7).translate(.3,1.08,0)]),It(4164140))),o}function yp(e,n,t,a,r){let o=new i.Vector3;for(let s of e.L.hazards){let c=e.cx(s.d),p=e.yAt(s.d),g=new l.Group;if(g.userData.h=s,s.type==="slick"){let C=[],_=[],w=u=>{for(let d=0;d<34;d++){let E=d/34*Math.PI*2,N=u*(1+.1*Math.sin(E*3+s.d)+.07*Math.sin(E*7)),A=s.u+Math.cos(E)*s.hw*N,S=s.d+Math.sin(E)*s.hl*N;C.push(e.cx(S)+A,e.y(e.cx(S)+A,S)+.07,-S)}},T=[.02,.35,.65,.85,1];T.forEach(w);for(let u=0;u<T.length-1;u++)for(let d=0;d<34;d++){let E=u*34+d,N=u*34+(d+1)%34;_.push(E,N,E+34,N,N+34,E+34)}let P=new i.BufferGeometry;P.setAttribute("position",new i.Float32BufferAttribute(C,3)),P.setIndex(_),P.computeVertexNormals(),g.add(new i.Mesh(P,new l.MeshStandardMaterial({color:t.slick?.[0]??(t.snow?10478847:723986),roughness:t.slick?.[2]??.04,metalness:t.snow||t.slick?.1:.35,transparent:!0,opacity:t.slick?.[1]??(t.snow?.82:.93),side:i.DoubleSide,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})))}else if(s.type==="boulder"&&t.balls&&t.balls!=="asteroid"){let x=wp(t.balls);x.scale.setScalar(s.r),x.castShadow=!0,g.add(x),r.moving=!0}else if(s.type==="boulder"){let x=new l.IcosahedronGeometry(1,t.snow?3:1),C=x.attributes.position;for(let w=0;w<C.count;w++){o.fromBufferAttribute(C,w);let T=t.snow?1:1+.13*Math.sin(o.x*5.1+o.y*7.3)+.09*Math.sin(o.z*8.7+o.x*3);C.setXYZ(w,o.x*T,o.y*T,o.z*T)}x.computeVertexNormals();let _=new i.Mesh(x,new l.MeshLambertMaterial({color:t.snow?16777215:t.night?8028054:new i.Color(t.rock).offsetHSL(0,0,-.05),flatShading:!t.snow,map:null}));_.scale.setScalar(s.r),_.castShadow=!0,t.snow&&_.add(new i.Mesh(rt([0,1,2,3,4,5,6].map(w=>new l.IcosahedronGeometry(.17,0).translate(...o.setFromSphericalCoords(.95,w*.8+.3,w*2.4).toArray()))),It(8360870))),g.add(_),r.moving=!0}else if(s.type==="ball"){let x=e.shape(s.d),C=x.edge+2.4,_=s.L+s.r+.3,w=(0,Qt.wallY)(x.edge,x),T=new i.Mesh(rt([...[-1,1].flatMap(N=>[new i.BoxGeometry(.9,_-w+3,.9).translate(N*C,(_+w)/2-1.5,0),new i.BoxGeometry(.4,6.4,.4).rotateZ(N*.8).translate(N*(C-2.2),_-2.2,0)]),new i.BoxGeometry(C*2+1,1,1.1).translate(0,_,0),new i.BoxGeometry(1.8,.9,1.7).translate(0,_-.7,0)]),It(16757274));T.position.set(c,p,-s.d),n.add(T);let P=g.userData.swing=new l.Group,u=s.L;P.position.set(c,p+_,-s.d);let d=new i.Mesh(rt([new l.SphereGeometry(s.r,22,16),new l.CylinderGeometry(.5,.7,.8,10).translate(0,s.r+.1,0)]).translate(0,-u,0),new l.MeshStandardMaterial({color:3817289,metalness:.75,roughness:.35})),E=new i.Mesh(new l.CylinderGeometry(s.r*1.012,s.r*1.012,.6,24,1,!0).translate(0,-u,0),It(16726815));d.castShadow=!0,P.add(d,E,new i.Mesh(rt(Array.from({length:14},(N,A)=>new i.BoxGeometry(A%2?.34:.14,(u-s.r)/14+.05,A%2?.14:.34).translate(0,-(A+.5)*(u-s.r)/14,0))),It(2303533))),g.add(P)}else if(s.type==="magnet"){let x=e.shape(s.d),C=s.side*(x.flat+4.5),_=(0,Qt.wallY)(x.flat+4.5,x)+11,w=s.side*(x.edge+2.2),T=new l.Group,P=new l.TorusGeometry(2.6,.85,10,18,Math.PI).rotateZ(-Math.PI/2),u=[-1,1].map(A=>new l.CylinderGeometry(.85,.85,1.8,12).rotateZ(Math.PI/2).translate(-.9,A*2.6,0)),d=[-1,1].map(A=>new l.CylinderGeometry(.88,.88,1.3,12).rotateZ(Math.PI/2).translate(-2.4,A*2.6,0));T.add(new i.Mesh(rt([P,...u]),It(15736622)),new i.Mesh(rt(d),new l.MeshStandardMaterial({color:15133938,metalness:.8,roughness:.25}))),T.children[0].castShadow=!0,T.position.set(c+C,p+_,-s.d),s.side<0&&(T.rotation.y=Math.PI),T.rotation.order="YZX",T.scale.setScalar(1.7),g.userData.magnet=T,n.add(new i.Mesh(rt([new i.BoxGeometry(1,_+6,1).translate(c+w,p+_/2,-s.d),new i.BoxGeometry(Math.abs(w-C),1,1).translate(c+(w+C)/2,p+_,-s.d)]),It(16757274)));let E=[];for(let A of[-17,-8.5,0,8.5])for(let S of[-4.5,0,4.5]){let M=(f,v)=>{let U=s.d+A+v;return[e.cx(U)+S+f*s.side,e.y(e.cx(U)+S+f*s.side,U)+.08,-U]};for(let f of[-1,1])for(let v of[[M(1.5,0),M(0,f*2),M(-1.1,f*2)],[M(1.5,0),M(-1.1,f*2),M(.4,0)]])E.push(...v.flat())}let N=new i.BufferGeometry;N.setAttribute("position",new i.Float32BufferAttribute(E,3)),N.computeVertexNormals(),n.add(new i.Mesh(N,new l.MeshBasicMaterial({color:16723790,side:i.DoubleSide}))),g.add(T)}n.add(g),r.hazards.push(g)}}var Mr={},Cp=e=>Mr[e]??(Mr[e]=(0,Dt.cv)(256,256,n=>{let t=Sr.POWERS[e],a=(r,o)=>{n.fillStyle=o,n.beginPath(),n.arc(128,128,r,0,7),n.fill()};a(127,"#1b1d4d"),a(117,"#fff"),a(101,"#"+t.color.toString(16).padStart(6,"0")),n.globalAlpha=.3,n.fillStyle="#fff",n.beginPath(),n.ellipse(128,72,78,38,0,0,7),n.fill(),n.globalAlpha=1,n.translate(56,56),n.scale(3,3),n.lineJoin="round",n.lineWidth=5,n.strokeStyle="#1b1d4d";for(let[r]of t.art)n.stroke(new Path2D(r));for(let[r,o]of t.art)n.fillStyle=o,n.fill(new Path2D(r)),n.lineWidth=2,n.stroke(new Path2D(r))})),Rs,Lp=()=>Rs??(Rs=(0,Dt.cv)(8,128,(e,n,t)=>{let a=e.createLinearGradient(0,0,0,t);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"#fff"),e.fillStyle=a,e.fillRect(0,0,n,t)}));function Pp(e){let n=new l.Group,t=Sr.POWERS[e.id].color,a=new l.Sprite(new l.SpriteMaterial({map:Cp(e.id),transparent:!0,fog:!1})),r=new i.Mesh(new l.CylinderGeometry(2.3,2.3,24,24,1,!0).translate(0,12,0),new l.MeshBasicMaterial({color:t,map:Lp(),transparent:!0,blending:i.AdditiveBlending,depthWrite:!1,side:i.DoubleSide,fog:!1})),o=[];for(let s=0;s<6;s++)o.push(new l.TorusGeometry(2.7,.24,6,6,.72).rotateX(Math.PI/2).rotateY(s*Math.PI/3));return a.renderOrder=7,r.renderOrder=6,n.add(a,r,new i.Mesh(rt(o).translate(0,.5,0),new l.MeshBasicMaterial({color:t,fog:!1}))),n}function ws(e){let n=new l.Group,t=Rp[e.L.world],a=(0,mi.rng)(e.L.n*31+2),r={group:n,K:t,walls:[],hazards:[],signs:[],nums:[],moves:[]};bp(e,n,t,r),yp(e,n,t,a,r);let o=As.PLACES[t.kind],s=o?o(e,n,t,a):null,c=o?[]:Ap(e,n,t,a);if(s&&r.moves.push(s),t.night&&r.moves.push((0,bs.lights)(e,n,c,t.space)),r.tick=u=>{for(let d of r.moves)d(u)},t.legs!==0){let u=[];if(e.L.ramp==="broken")for(let d=0;d<e.steps.length-1;d++){let E=(e.steps[d].d+e.steps[d+1].d)/2;u.push(new i.BoxGeometry(9,100,5).translate(e.cx(E),e.yAt(E)-53.5,-E),new i.BoxGeometry(26,3,6).translate(e.cx(E),e.yAt(E)-6.5,-E))}for(let d=24;d<e.len;d+=48){if(e.gapAt(d)||e.slant(d)&&e.steps.length)continue;let E=e.shape(d).edge;for(let N of[-1,1])u.push(new i.BoxGeometry(1.5,90,1.5).translate(e.cx(d)+N*(E-1),e.yAt(d)-46.5+Math.min(0,N*e.slant(d)*(E-1)),-d));u.push(new i.BoxGeometry(E*2,1.6,1.4).translate(e.cx(d),e.yAt(d)-14,-d))}for(let d=e.d0+14;d<e.d1;d+=48)for(let E of[-1,1])u.push(new i.BoxGeometry(3,90,3).translate(e.endX+E*(Qt.DECK-4),e.deckY-47,-d));n.add(new i.Mesh(rt(u),It(t.legs??(t.night?4870008:8091504))))}let p=e.d1-e.d0,g=e.endX,x=e.deckY,C=new i.Mesh(new i.PlaneGeometry(Qt.DECK*2+4,p).rotateX(-Math.PI/2).translate(g,x,-(e.d0+p/2)),It(16777215,{map:Dt.tex.lot}));{let u=C.geometry.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,u.getX(d)*6,u.getY(d)*p/9)}C.receiveShadow=!0,n.add(C);let _=[];for(let u of[-1,1])_.push(new i.BoxGeometry(1.4,3,p).translate(g+u*(Qt.DECK+1.3),x+.4,-(e.d0+p/2)));_.push(new i.BoxGeometry(Qt.DECK*2+4,2.4,.6).translate(g,x-1.3,-e.d0)),n.add(new i.Mesh(rt(_),It(16730911)));let w=[new i.PlaneGeometry(Qt.DECK*2,.3).rotateX(-Math.PI/2).translate(g,x+.03,4.6-e.row0)],T=rt([0,-1,1,-2,2].map(u=>new i.PlaneGeometry(9,4.5).rotateX(-Math.PI/2).translate(u*9,0,0)));for(let u=0;u<mi.ROWS;u++){let d=-(e.row0+u*e.rowGap+e.numAt+3);w.push(new i.PlaneGeometry(Qt.DECK*2,.3).rotateX(-Math.PI/2).translate(g,x+.03,d));let E=new i.Mesh(T,new l.MeshBasicMaterial({map:(0,Dt.label)("x"+mi.MULT[u],"#ffffff",256,128,null),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));E.position.set(g,x+.05,d+3),E.material.map.userData.keep=!1,r.nums.push(E.material),n.add(E)}n.add(new i.Mesh(rt(w),new l.MeshBasicMaterial({color:16777215})));let P=r.boss=new l.Group;{let u=new l.MeshStandardMaterial({color:16761370,metalness:.95,roughness:.22}),d=new i.Mesh(rt([new l.CylinderGeometry(7,7,13,36).translate(0,7.5,0),new l.SphereGeometry(7,36,10,0,7,0,Math.PI/2).scale(1,.35,1).translate(0,14,0)]),u),E=new i.Mesh(rt(Er.map(S=>new l.TorusGeometry(7.05,.28,8,40).rotateX(Math.PI/2).translate(0,S,0))),It(16730911));d.castShadow=!0;let N=new i.Mesh(new l.CylinderGeometry(7.1,7.1,4,24,1,!0,Math.PI-.62+Math.PI,1.24),new l.MeshBasicMaterial({map:(0,Dt.label)("x5","#14171c",256,128,null),transparent:!0}));N.material.map.userData.keep=!1,N.position.y=9.8;let A=N.clone();A.rotation.y=1.12,P.add(d,E,N,A),P.position.set(g,x,-(e.boss+7)),n.add(P)}r.ups=e.ups.map(u=>{let d=Pp(u);return d.position.set(u.x,u.y,-u.d),n.add(d),d});for(let u of e.L.walls){let d=e.cx(u.d)+u.u,E=new i.Mesh(new i.BoxGeometry(u.hw*2,u.h+2,1.3).translate(0,u.h/2-1,0),It(16777215,{map:u.steel?Dt.tex.steelgate:Dt.tex.brick}));u.amp&&n.add(new i.Mesh(rt([-.9,.9].map(A=>new i.BoxGeometry(26,.16,.22,1).translate(e.cx(u.d),e.yAt(u.d)+.08,A-u.d))),It(2895411))),E.castShadow=E.receiveShadow=!0,E.position.set(d,e.y(d,u.d),-u.d),E.rotation.z=Math.atan(e.slant(u.d)),n.add(E),r.walls.push(E)}return r.sign=(u,d,E,N,A=2.6)=>{let S=(0,Dt.label)(u+"T","#ffffff");S.userData.keep=!1;let M=new l.Sprite(new l.SpriteMaterial({map:S,depthTest:!1,transparent:!0,fog:!1}));return M.scale.set(A*2,A,1),M.position.set(d,E,-N),M.renderOrder=8,M.userData.need=u,n.add(M),r.signs.push(M),M},r}function ma(e){e.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&!n.geometry.userData.keep&&!n.isSprite&&n.geometry.dispose();for(let t of[n.material].flat())t&&!t.userData.keep&&(t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose())})}var ga=Ot(da(),1),yt=1382429,wn=1780280,Rr=12831441,An=2830392,Ii=16774351,_a=13832731,_t=-1,Di=(e,n,t)=>e+(n-e)*t;function Dp(e,{g:n=.28,taper:t=.84,pillars:a=1.15,glassTo:r=99,step:o=.3,bed:s}={}){let c=[];for(let T=0;T<e.length-1;T++){let P=Math.max(1,Math.round((e[T+1][0]-e[T][0])/o));for(let u=0;u<P;u++)c.push(e[T].map((d,E)=>Di(d,e[T+1][E],u/P)))}c.push(e.at(-1));let p=([T,P,u,d,E])=>{let N=u>P+.02,A=E*t,S=[[0,n],[d*.8,n],[d,n+.12],[d*1.015,Di(n,P,.55)],[d*.985,P-.07],[d*.93,P]];return N?S.push([Di(d*.93,E,.9),P+.015],[Di(E,A,.5),Di(P,u,.5)],[A,u-.07],[A*.9,u],[0,u+.02]):S.push([d*.8,P+.015],[d*.6,P+.025],[d*.4,P+.03],[d*.2,P+.035],[0,P+.04]),S.map(([M,f])=>[M,f,T]).concat(S.slice(1,-1).reverse().map(([M,f])=>[-M,f,T]))},g=c.map(p),x=g[0].length,C=[],_=[],w=(T,P,u,d)=>{C.push(...T,...P,...u),_.push(d,d,d)};for(let T=0;T<g.length-1;T++){let[P,u,d]=c[T],[E,N,A]=c[T+1],S=d>u+.3&&A>N+.3,M=Math.abs(A-d)/(E-P)>.32,f=(P+E)/2,v=Math.abs((f/a%1+1)%1-.5)<.13;for(let U=0;U<x;U++){let D=g[T][U],O=g[T][(U+1)%x],X=g[T+1][U],H=g[T+1][(U+1)%x],W=U<x/2?U:x-1-U,V=_t;W===0||W===1?V=yt:W>=6&&M&&(d>u+.02||A>N+.02)?V=(W>=8||S,wn):(W===6||W===7)&&S&&!v&&f<r?V=wn:s&&W>=6&&f>s&&!S&&(V=yt),w(D,O,X,V),w(O,H,X,V)}}for(let[T,P]of[[0,0],[g.length-1,1]]){let u=g[T],d=[0,(u[0][1]+u[10][1])/2,u[0][2]];for(let E=0;E<x;E++){let N=u[E],A=u[(E+1)%x];P?w(d,N,A,_t):w(d,A,N,_t)}}return{pos:C,col:_}}var ys=()=>({geos:[],cols:[]}),pt=(e,n,t)=>{let a=n.index?n.toNonIndexed():n;e.geos.push(a),e.cols.push(new Array(a.attributes.position.count).fill(t))},Ae=(e,n,t,a,r,o,s,c,p=1,g=1,x=1)=>pt(e,new i.BoxGeometry(t,a,r,p,g,x).translate(o,s,c),n),_n=(e,n,t)=>{let{pos:a,col:r}=Dp(n,t),o=a.length/9,s=new i.BufferGeometry;s.setAttribute("position",new i.Float32BufferAttribute(a,3)),s.setAttribute("uv",new i.Float32BufferAttribute(new Float32Array(o*6),2)),e.geos.push(ko(s,.6)),e.cols.push(r)};function kn(e,{w:n,hl:t,nose:a,tail:r,belt:o,doors:s=[],sill:c=.42}){for(let p of[-1,1]){Ae(e,Ii,n*.46,.13,.08,p*n*.66,a-.13,-t+.01),Ae(e,_a,n*.44,.14,.08,p*n*.68,r-.16,t-.01);for(let g of s)Ae(e,yt,.02,o-c,.03,p*(n*1.012),(o+c)/2,g);Ae(e,_t,.2,.14,.12,p*(n+.1),o+.08,(s[0]??-.6)+.08);for(let g of s.slice(1))Ae(e,An,.03,.04,.2,p*n*1.02,o-.15,g-.2)}Ae(e,An,n*1,.16,.1,0,a-.32,-t-.01,4);for(let p of[-t,t])Ae(e,yt,n*1.9,.16,.14,0,.38,p,6);Ae(e,15921902,.5,.12,.03,0,.42,t+.08),Ae(e,15921902,.5,.12,.03,0,.42,-t-.08)}function cn(e,n,t,a,r,o=.24){for(let s of r)for(let c of[-1,1])n.at.push([c*t,a,s]),n.r=a,pt(e,new l.CylinderGeometry(a+.08,a+.08,.06,14).rotateZ(Math.PI/2).translate(c*(t-.005),a+.03,s),yt),pt(n,new l.CylinderGeometry(a,a,o,14).rotateZ(Math.PI/2).translate(c*(t-o/2+.05),a,s),yt),pt(n,new l.CylinderGeometry(a*.62,a*.62,.03,7).rotateZ(Math.PI/2).translate(c*(t+.06),a,s),Rr)}var Ip={hatch(e,n){_n(e,[[-2,.7,.7,.8,.7],[-1.8,.84,.84,.92,.78],[-.95,.96,.96,.95,.86],[-.25,.98,1.47,.95,.86],[1.35,1,1.44,.95,.85],[1.88,.98,1,.92,.82],[2,.86,.86,.84,.74]]),kn(e,{w:.92,hl:2,nose:.82,tail:.96,belt:.97,doors:[-.75,.45]}),cn(e,n,.95,.34,[-1.25,1.22])},sedan(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),kn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]}),cn(e,n,.98,.35,[-1.45,1.4])},sport(e,n){_n(e,[[-2.3,.48,.48,.82,.7],[-1.9,.64,.64,.98,.8],[-.8,.8,.8,1,.84],[.05,.84,1.14,1,.8],[.6,.88,1.14,1.02,.78],[1.7,.9,.92,1.02,.78],[2.3,.84,.84,.95,.76]],{g:.2}),kn(e,{w:.96,hl:2.3,nose:.68,tail:.86,belt:.82,doors:[-.5,.7],sill:.32}),Ae(e,yt,1.9,.06,.34,0,1.12,2.05,6);for(let t of[-1,1])Ae(e,yt,.06,.26,.2,t*.62,.97,2.05);cn(e,n,1,.36,[-1.42,1.42],.3)},suv(e,n){_n(e,[[-2.4,.86,.86,.9,.8],[-2.15,1.04,1.04,1.02,.88],[-1.2,1.14,1.14,1.05,.93],[-.62,1.16,1.8,1.05,.93],[1.95,1.18,1.76,1.05,.92],[2.32,1.16,1.2,1.02,.9],[2.4,1,1,.95,.84]],{g:.38}),kn(e,{w:1,hl:2.4,nose:1.02,tail:1.16,belt:1.15,doors:[-1,.15,1.2],sill:.52});for(let t of[-1,1])Ae(e,An,.06,.06,2.1,t*.7,1.86,.65,1,1,6);cn(e,n,1.05,.42,[-1.5,1.45],.28)},pickup(e,n){_n(e,[[-2.65,.84,.84,.92,.8],[-2.4,1.02,1.02,1.03,.88],[-1.35,1.12,1.12,1.05,.92],[-.8,1.14,1.8,1.05,.92],[.45,1.14,1.8,1.05,.92],[.6,1.12,1.12,1.05,.9],[2.65,1.12,1.12,1.03,.9]],{g:.4,bed:.6}),kn(e,{w:1,hl:2.65,nose:1,tail:1.08,belt:1.13,doors:[-1.1,.35],sill:.54});for(let t of[-1,1])Ae(e,_t,.1,.2,2,t*.97,1.22,1.62,1,1,7);Ae(e,_t,2,.2,.1,0,1.22,2.6,6),cn(e,n,1.05,.45,[-1.65,1.6],.3)},van(e,n){_n(e,[[-2.6,.9,.9,.92,.84],[-2.4,1.14,1.14,1.05,.98],[-1.95,1.24,1.3,1.08,1.02],[-1.3,1.28,2.26,1.08,1.04],[2.5,1.28,2.3,1.08,1.04],[2.6,1.24,2.2,1.04,1]],{g:.36,taper:.95,glassTo:-.35}),kn(e,{w:1.03,hl:2.6,nose:1.08,tail:1.3,belt:1.27,doors:[-1.5,-.35],sill:.5});for(let t of[-1,1])Ae(e,16777215,.02,.36,2.2,t*1.09,.92,1,1,1,7);cn(e,n,1.08,.4,[-1.7,1.65])},limo(e,n){_n(e,[[-4.1,.66,.66,.82,.7],[-3.85,.84,.84,.97,.8],[-2.7,.95,.95,1,.86],[-2,.97,1.43,1,.86],[2.5,.99,1.43,1,.85],[3.2,.98,1,1,.84],[3.95,.94,.94,.95,.8],[4.1,.82,.82,.88,.72]]),kn(e,{w:.96,hl:4.1,nose:.82,tail:.94,belt:.97,doors:[-2.5,-1.3,.1,1.5,2.7]}),cn(e,n,1,.36,[-3.1,3.05])},bus(e,n){_n(e,[[-5.2,1.3,2.7,1.24,1.22],[-5.05,1.32,2.9,1.3,1.29],[5.05,1.32,2.9,1.3,1.29],[5.2,1.3,2.75,1.25,1.24]],{g:.4,taper:.97,step:.38,pillars:1.5}),Ae(e,wn,2.3,1.25,.05,0,2,-5.22,5,3),Ae(e,wn,1.9,.7,.05,0,2.2,5.22,5,2);for(let t of[-1,1])Ae(e,16777215,.02,.12,9.8,t*1.325,1.1,0,1,1,26),Ae(e,Ii,.4,.2,.06,t*.9,.85,-5.22),Ae(e,_a,.3,.3,.06,t*1,1,5.22),Ae(e,yt,.18,.4,.1,t*1.42,2.1,-5.1);for(let t of[-5.2,5.2])Ae(e,yt,2.5,.2,.14,0,.5,t,8);for(let t of[-2.6,0,2.6])Ae(e,14673386,1.4,.16,1.4,0,2.98,t,4,1,4);cn(e,n,1.3,.5,[-3.5,3.1],.34)},fuel(e,n){_n(e,[[-4.4,1.1,1.1,1.1,1],[-4.25,1.4,1.45,1.2,1.15],[-3.95,1.45,2.4,1.22,1.18],[-2.7,1.45,2.45,1.22,1.18]],{g:.5,taper:.95,pillars:9}),Ae(e,yt,1,.24,7,0,.72,.8,3,1,18);let t=(a,r,o,s)=>pt(e,new l.CylinderGeometry(a,a,r,18,Math.max(1,Math.round(r/.4)),!1).rotateX(Math.PI/2).translate(0,1.85,o),s);t(1.08,6.4,1.05,14278371);for(let a of[-1.4,1.05,3.5])t(1.1,.34,a,14753053);for(let a of[-1,1])Ae(e,16756736,.03,.62,.62,a*1.1,1.85,0),Ae(e,Ii,.36,.16,.06,a*.8,.95,-4.43),Ae(e,_a,.3,.16,.06,a*.8,.8,4.3);cn(e,n,1.2,.48,[-3.3,2,3.2],.36)},dump(e,n){_n(e,[[-4,1.5,1.5,1.3,1.1],[-3.8,1.8,1.8,1.45,1.2],[-3.2,1.9,1.95,1.5,1.2],[-2.8,1.95,3,1.5,1.2],[-1.7,1.95,3.05,1.5,1.2]],{g:.9,taper:.93,pillars:9}),Ae(e,yt,1.6,.4,7.4,0,1.1,.1,4,1,18),Ae(e,_t,3.1,1.5,5.2,0,2.3,1.45,8,4,14),Ae(e,_t,2.9,.12,1.6,0,3.3,-2,7,1,4);for(let t=0;t<5;t++)for(let a of[-1,1])Ae(e,An,.08,1.5,.14,a*1.58,2.3,-.8+t*1.12,1,4);Ae(e,8018490,2.8,.5,4.8,0,3.2,1.45,7,1,12);for(let t of[-1,1])Ae(e,Ii,.4,.2,.06,t*1,1.3,-4.02),Ae(e,_a,.3,.2,.06,t*1.1,1.4,4.08);cn(e,n,1.6,.85,[-2.7,1.2,3],.55)},police(e,n){_n(e,[[-2.35,.66,.66,.82,.7],[-2.1,.82,.82,.95,.8],[-1.05,.94,.94,.98,.86],[-.3,.96,1.42,.98,.86],[.75,.98,1.42,.98,.85],[1.5,.98,1,.98,.84],[2.2,.95,.95,.94,.8],[2.35,.82,.82,.86,.72]]),kn(e,{w:.94,hl:2.35,nose:.8,tail:.94,belt:.96,doors:[-.85,.2,1.1]});for(let t of[-1,1])Ae(e,16185595,.04,.5,1.9,t*1,.68,.12,1,2,6),Ae(e,t<0?16719662:2059263,.66,.2,.34,t*.36,1.54,.2,2);Ae(e,16185595,1.3,.05,.95,0,1.45,.3,3,1,3),cn(e,n,.98,.35,[-1.45,1.4])},digger(e,n){for(let a of[-1,1]){Ae(e,yt,.8,1,6.4,a*1.28,.55,.2,2,2,14);for(let r=0;r<6;r++)Ae(e,An,.1,.5,.6,a*1.7,.55,-2.1+r*.95)}Ae(e,An,2,.4,3,0,1.15,.4,4,1,6),Ae(e,_t,3,1.4,3.4,0,2,1.4,7,3,8),Ae(e,yt,2.6,.3,1.2,0,2.8,2.3,5,1,3),Ae(e,wn,1.3,1.6,1.6,-.8,2.6,-.8,3,3,3),Ae(e,_t,1.45,.14,1.8,-.8,3.45,-.8,3,1,3);let t=(a,r,o,s,c,p,g)=>{let x=Math.hypot(p-s,g-c);pt(e,new i.BoxGeometry(r,o,x,2,2,Math.ceil(x/.45)).rotateX(Math.atan2(p-s,-(g-c))).translate(.6,(s+p)/2,(c+g)/2),a)};t(_t,.55,.6,2.2,-.2,3.7,-2.5),t(_t,.45,.5,3.75,-2.4,1.3,-4),t(Rr,.2,.2,2.9,-.2,3.2,-2),Ae(e,An,1.7,.9,.9,.6,.75,-4,4,3,3);for(let a=0;a<4;a++)Ae(e,Rr,.2,.3,.3,.6-.66+a*.44,.3,-4.45)},wagon(e,n){Ae(e,yt,2.2,.35,9,0,.95,0,4,1,20),Ae(e,_t,3,1.9,8.6,0,2.05,0,7,4,20);for(let t=0;t<8;t++)for(let a of[-1,1])Ae(e,An,.08,1.8,.14,a*1.53,2.05,-3.9+t*1.11,1,4);Ae(e,1842466,2.7,.5,8.2,0,3,0,6,1,18),cn(e,n,1.3,.55,[-3.3,-2.1,2.1,3.3],.3)},train(e,n){Ae(e,yt,2.4,.45,10.6,0,.95,0,4,1,24),Ae(e,_t,2.5,1.9,6.6,0,2.1,1.9,6,4,16),Ae(e,_t,3.1,2.5,2.3,0,2.4,-2.4,7,5,6),Ae(e,yt,3.2,.16,2.6,0,3.7,-2.4,6,1,6),Ae(e,wn,2.6,.9,.06,0,2.95,-3.57,5,2);for(let t of[-1,1]){Ae(e,wn,.06,.85,1.3,t*1.56,2.95,-2.4,1,2,3),Ae(e,16765466,.04,.35,6.5,t*1.27,1.7,1.9,1,1,14);for(let a=0;a<5;a++)Ae(e,An,.05,.8,.8,t*1.26,2.4,-.4+a*1.15)}Ae(e,_t,2.3,1.3,1.7,0,1.8,-4.3,5,3,4),Ae(e,16765466,2.36,.4,.06,0,1.6,-5.18,5),Ae(e,Ii,.7,.4,.08,0,2.2,-5.18,2),Ae(e,12722202,2.7,.7,.3,0,.65,-5.25,6,2);for(let t of[.6,2.4])pt(e,new l.CylinderGeometry(.34,.4,.7,10).translate(0,3.3,t),yt);cn(e,n,1.35,.6,[-3.9,-2.6,2.6,3.9],.3)},plane(e,n){let t=(a,r,o,s,c,p)=>pt(e,new l.CylinderGeometry(r,a,o,16,Math.max(2,Math.round(o/.45))).rotateX(-Math.PI/2).translate(0,s,c),p);t(1.15,1.15,6.4,1.9,0,_t),t(1.15,.45,1.6,1.86,-4,_t),t(.45,.12,.5,1.84,-5.05,yt),t(.45,1.15,2.9,2.05,4.6,_t),Ae(e,wn,1.3,.45,.7,0,2.55,-3.55,4,2,2);for(let a of[-1,1]){pt(e,new i.BoxGeometry(4.4,.18,1.9,12,1,5).translate(a*3,0,0).rotateY(-a*.32).translate(0,1.45,.3),14673388),Ae(e,16726832,.12,.7,1,a*5.05,1.75,2,1,2,2),pt(e,new i.BoxGeometry(2,.14,1.1,6,1,3).translate(a*1.1,2.5,5.2),14673388),pt(e,new l.CylinderGeometry(.5,.42,1.9,12,5).rotateX(-Math.PI/2).translate(a*2.4,.95,.2),16726832),pt(e,new l.CylinderGeometry(.4,.4,.1,12).rotateX(Math.PI/2).translate(a*2.4,.95,-.78),yt);for(let r=0;r<9;r++)Ae(e,wn,.05,.28,.3,a*1.14,2.1,-2.6+r*.66);Ae(e,16726832,.04,.16,6.2,a*1.15,1.72,0,1,1,14)}pt(e,new i.BoxGeometry(.2,2.1,1.7,1,5,4).translate(0,3.3,5.1),16726832);for(let[a,r]of[[0,-3],[-1.3,1],[1.3,1]])Ae(e,yt,.14,.7,.14,a,.7,r),n.at.push([a,.32,r]),n.r=.32,pt(n,new l.CylinderGeometry(.32,.32,.26,12).rotateZ(Math.PI/2).translate(a,.32,r),yt)},barrel(e){let n=(t,a,r,o,s=1)=>pt(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.14,2.9,1.47,_t,8);for(let t of[.1,1,1.95,2.88])n(1.21,.18,t,An);n(1,.1,2.97,6481436),n(1.155,.5,1.48,1382429,2);for(let t=0;t<6;t++){let a=t/6*Math.PI*2;pt(e,new i.BoxGeometry(.42,.42,.05).rotateZ(Math.PI/4).translate(0,1.48,1.17).rotateY(a),6481436)}for(let t=0;t<5;t++){let a=t*1.3+.4,r=.4+t*.37%.8;pt(e,new i.BoxGeometry(.26,r,.08,1,2).translate(0,2.95-r/2,1.2).rotateY(a),6481436)}},melon(e){let n=new l.SphereGeometry(1,28,16).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,c=Math.floor((Math.atan2(s,o)/Math.PI+1)*7)%2?1863212:6539583;a.push(c,c,c)}n.scale(1.42,1.38,1.85).translate(0,1.38,0),e.geos.push(n),e.cols.push(a),pt(e,new l.CylinderGeometry(.12,.16,.5,7).rotateX(1.2).translate(0,1.75,1.95),8018476)},paint(e){let n=(t,a,r,o,s=1)=>pt(e,new l.CylinderGeometry(t,t,a,18,s).translate(0,r,0),o);n(1.16,2.4,1.2,14015458,7),n(1.18,1.3,1.15,_t,4);for(let t of[.08,2.38])n(1.24,.16,t,11187133);n(1.05,.1,2.44,_t);for(let t=0;t<6;t++){let a=.3+t*.43%.9;pt(e,new i.BoxGeometry(.3,a,.08,1,2).translate(0,2.44-a/2,1.23).rotateY(t*1.05),_t)}pt(e,new l.TorusGeometry(1.2,.05,5,16,Math.PI).rotateX(.7).translate(0,2,0),9147550)},sweet(e){let n=new l.SphereGeometry(1,24,14).toNonIndexed(),t=n.attributes.position,a=[];for(let r=0;r<t.count;r+=3){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,s=Math.atan2((t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3),c=Math.floor((s/Math.PI+1)*4+o*1.2+8)%2?_t:16777215;a.push(c,c,c)}n.scale(1.05,1.05,1.05).translate(0,1.07,0),e.geos.push(n),e.cols.push(a);for(let r of[-1,1])pt(e,new l.CylinderGeometry(.95,.16,.75,12,2,!0).rotateZ(-r*Math.PI/2).translate(r*1.36,1.07,0),_t),pt(e,new l.CylinderGeometry(.93,.1,.7,12,2).rotateZ(-r*Math.PI/2).translate(r*1.33,1.07,0),16771572)},lolly(e){pt(e,new l.CylinderGeometry(.13,.13,2.2,8,5).translate(0,1.1,0),16643818);let n=new l.CylinderGeometry(1.45,1.45,.6,30,1).toNonIndexed().rotateX(Math.PI/2);pt(e,n,_t);for(let t of[-1,1])for(let a=0;a<26;a++){let r=a/26*13,o=.12+a/26*1.2;pt(e,new i.BoxGeometry(.12+o*.36,.24,.08).rotateZ(r+Math.PI/2+.12).translate(Math.cos(r)*o,Math.sin(r)*o,t*.31),16777215)}for(let t of e.geos.slice(1))t.translate(0,2.85,0)},drop(e){pt(e,new l.CylinderGeometry(.82,1.32,1.5,18,4).translate(0,.78,0),_t),pt(e,new l.SphereGeometry(.82,18,6,0,7,0,Math.PI/2).translate(0,1.52,0),_t);for(let n=0;n<46;n++){let t=n*2.4,a=n*.618%1,r=.15+a*2,o=r<1.53?1.32-(r-.03)/1.5*.5:Math.sqrt(Math.max(0,.67-(r-1.52)**2));pt(e,new i.BoxGeometry(.15,.15,.15).rotateY(t).translate(Math.cos(t)*o,r,Math.sin(t)*o),16777215)}},loo(e){Ae(e,_t,2.1,3,2.1,0,1.6,0,6,7,6),Ae(e,16054008,2.3,.2,2.3,0,3.2,0,5,1,5),Ae(e,16054008,1.5,.25,1.5,0,3.4,0,3,1,3),Ae(e,yt,2.2,.16,2.2,0,.1,0,4,1,4);for(let n of[0,1,2,3])pt(e,new i.BoxGeometry(1.4,2.5,.05,3,5).translate(0,1.5,1.07).rotateY(n*Math.PI/2),16054008),pt(e,new l.CylinderGeometry(.3,.3,.05,12).rotateX(Math.PI/2).translate(0,2.2,1.12).rotateY(n*Math.PI/2),_t),pt(e,new i.BoxGeometry(.12,.3,.05).translate(.5,1.4,1.12).rotateY(n*Math.PI/2),yt)}},Cs={},Tr={},Up=new i.Color,Np=(e,n,t,a)=>{let r=Math.sin(e*12.99+n*78.23+t*37.72+a*11.3)*43758.5453;return(r-Math.floor(r))*2-1};function Fp(e,n){let t=e.attributes.position,a=e.attributes.normal,r=new Map,o=new Uint16Array(t.count),s=[],c=[],p=[];for(let _=0;_<t.count;_++){let w=t.getX(_),T=t.getY(_),P=t.getZ(_),u=`${Math.round(w*500)},${Math.round(T*500)},${Math.round(P*500)},${n[_]}`,d=r.get(u);d==null&&(r.set(u,d=p.length),s.push(w,T,P),c.push(0,0,0),p.push(n[_])),c[d*3]+=a.getX(_),c[d*3+1]+=a.getY(_),c[d*3+2]+=a.getZ(_),o[_]=d}let g=p.length,x=new Float32Array(g*3),C=new Float32Array(g);for(let _=0;_<g;_++){let[w,T,P]=[0,1,2].map(E=>Math.round(s[_*3+E]*20)/20),u=s[_*3+1];for(let E=0;E<3;E++)x[_*3+E]=Np(w,T,P,E+1);C[_]=.04+u*.13+(x[_*3+1]+1)*.045*Math.min(1.6,u);let d=Math.hypot(c[_*3],c[_*3+1],c[_*3+2])||1;for(let E=0;E<3;E++)c[_*3+E]/=d}return{pos:new Float32Array(s),N:x,flat:C,paint:p,index:new i.BufferAttribute(o,1),normal:new i.Float32BufferAttribute(c,3)}}function va(e,n){let t=e+n;if(Tr[t])return Tr[t];let a=Cs[e];if(!a){let s=ys(),c=ys();c.at=[],Ip[e](s,c);let p=ga.KINDS[e].big??1,g=an([...s.geos,...c.geos]).scale(p,p,p);for(let C of c.at)C.forEach((_,w)=>C[w]=_*p);c.r*=p;let x=[...s.cols.flat(),...c.cols.flat()];a=Cs[e]={geo:g,cols:x,body:s.cols.flat().length,soft:Fp(g,x),wheels:{at:c.at,r:c.r}}}let r=new i.BufferGeometry,o=s=>{let c=new Float32Array(s.length*3);return s.forEach((p,g)=>Up.set(p===_t?n:p).toArray(c,g*3)),new i.BufferAttribute(c,3)};return r.setAttribute("position",a.geo.attributes.position),r.setAttribute("normal",a.geo.attributes.normal),r.setAttribute("color",o(a.cols)),r.boundingSphere=new l.Sphere(new i.Vector3(0,ga.KINDS[e].h/2,0),ga.KINDS[e].hl*1.6+2),r.userData={kind:e,body:a.body,soft:a.soft,paint:o(a.soft.paint),wheels:a.wheels,keep:!0},Tr[t]=r}var In=new i.Vector3,Un=new i.Vector3,Nn=new i.Vector3,Ea=new l.Quaternion,xa={},br=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function gi(e,n){let t=e.userData;if(t.cap)return;let a=e.geometry,{soft:r,kind:o,paint:s}=a.userData,c=(xa[o]??(xa[o]=[])).pop();if(!c){let p=new i.BufferGeometry,g=new i.BufferAttribute(new Float32Array(r.pos.length),3);g.setUsage(l.DynamicDrawUsage),p.setAttribute("position",g),p.setAttribute("normal",r.normal),p.setIndex(r.index),p.boundingSphere=a.boundingSphere.clone(),p.boundingSphere.radius+=3,c={g:p,cap:new Float32Array(r.flat.length)}}c.g.setAttribute("color",s),c.g.attributes.position.array.set(r.pos),c.g.attributes.position.needsUpdate=!0,c.g.setDrawRange(0,1/0),c.cap.fill(99),t.src=a,t.soft=c,t.cap=c.cap,t.bite=t.slam=t.rest=t.stage=0,t.out=!1,e.geometry=c.g,e.material=n}function Ui(e){let n=e.userData;n.cap&&(xa[n.src.userData.kind].push(n.soft),e.geometry=n.src,n.cap=n.soft=null)}var Ls=e=>e.geometry.setDrawRange(0,e.userData.src.userData.body);function Ps(e,n,t){let a=e.userData,r=a.src.userData.soft,o=a.c.K,s=r.pos,c=r.N,p=r.flat,g=a.cap,x=e.geometry.attributes.position.array,C=g.length,{R:_,W:w}=n,T=_*_;Ea.copy(e.quaternion).invert(),In.copy(n.p).sub(e.position).applyQuaternion(Ea),Un.copy(n.axis).applyQuaternion(Ea),Nn.copy(n.fwd).applyQuaternion(Ea);let P=In.y-_,u=br(1.6-P),d=Math.abs(Nn.x)*o.hw+Math.abs(Nn.z)*o.hl,E=In.x*Nn.x+In.z*Nn.z,N=-E,A=Math.sqrt(.6*_),S=a.bite=Math.max(a.bite,u*Math.max(0,Math.min(1,(A+.9-N+d)/(2*d+.9)))),M=a.c.state===1;M&&N+d<.4&&(a.slam||(a.hold=[Un.x,Un.z,In.x*Un.x+In.z*Un.z]),a.slam=Math.min(1,a.slam+t/.15));let[f,v,U]=a.slam?a.hold:[Un.x,Un.z,In.x*Un.x+In.z*Un.z],D=a.slam*a.slam,O=.85/(1+o.w*.22)*br(S*3)*u,X=Math.sin(O),H=Math.cos(O),W=(o.hl>4?.95:.55)*br(S*1.5-.15)*(1-D),V=Math.sin(W),Z=Math.cos(W);for(let G=0,Q=0;G<C;G++,Q+=3){let K=s[Q],Y=s[Q+1],ee=s[Q+2],ue=K*Nn.x+ee*Nn.z-E,We=K*f+ee*v-U,L=Math.abs(We)-w,k=p[G],ae=Y,me=0,ce=0;if(ue>A){let De=ue-A;ae=Y*H+De*X,me=De*(H-1)-Y*X}L>0&&W>0&&(ce=Math.max(L*(Z-1)-ae*V,.05*Y-L)*Math.sign(We),ae=ae*Z+L*V);let Le=ue+me-.35;if(Le<_&&Le>-_){let De=Le<=0?P:In.y-Math.sqrt(T-Le*Le);L>0&&(De+=L*2.4),De<k&&(De=k),De<g[G]&&(g[G]=De)}if(D&&g[G]>k){let De=k+(Math.max(Y,k)-k)*(1-D);De<g[G]&&(g[G]=De)}ae>g[G]&&(ae=g[G]);let qe=Y>.15&&ae<Y?1-ae/Y:0,re=.3*qe+me;ue<0&&ue>-2.6&&M&&(ae+=.45*qe*Math.sin(-ue*1.208)*u),x[Q]=K*(1+.22*qe)+c[Q]*.15*qe+Nn.x*re+f*ce,x[Q+1]=ae,x[Q+2]=ee*(1+.15*qe)+c[Q+2]*.15*qe+Nn.z*re+v*ce}return e.geometry.attributes.position.needsUpdate=!0,N<-d-2.7&&(a.slam===1||!M)&&(a.out=!0),N}function Ds(e,n){let t=e.userData.rest+=n,a=Math.exp(-8*t),r=Math.sin(23*t);return t>.5?(e.scale.set(1,1,1),!0):(e.scale.set(1+.13*a*r,1+1.6*a*r*r,1+.13*a*r),!1)}function Ar(e,n,t=0){let a=e.userData,r=e.geometry.attributes.position.array,o=a.src.userData.soft.N,s=a.cap.length;for(let c=0,p=0;c<s;c++,p+=3){let g=n*(t?Math.max(.35,1+t*r[p]):1);r[p]=r[p]*(1-.1*g)+o[p]*.17*g,r[p+1]=r[p+1]*(1-.2*g)+o[p+1]*.15*g,r[p+2]=r[p+2]*(1-.07*g)+o[p+2]*.17*g}e.geometry.attributes.position.needsUpdate=!0}function Is(e){let t=new l.InstancedBufferGeometry,a=new i.PlaneGeometry(1,1);t.index=a.index,t.setAttribute("position",a.attributes.position);let r=new Float32Array(420*4),o=new Float32Array(420*4),s=new Float32Array(420*2),c=(V,Z,G)=>{let Q=new l.InstancedBufferAttribute(Z,G);return Q.setUsage(l.DynamicDrawUsage),t.setAttribute(V,Q),Q},p=c("ip",r,4),g=c("ic",o,4),x=c("ix",s,2);t.instanceCount=420;let C=new i.Mesh(t,new i.ShaderMaterial({transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,vertexShader:"attribute vec4 ip,ic;attribute vec2 ix;varying vec4 c;varying vec2 u,x;void main(){c=ic;x=ix;u=position.xy*2.;vec4 m=viewMatrix*vec4(ip.xyz,1.);float s=sin(ix.x),k=cos(ix.x);m.xy+=mat2(k,s,-s,k)*position.xy*ip.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying vec2 u,x;void main(){float d=length(u)+.07*sin(atan(u.y,u.x)*3.+x.x*9.);float a=smoothstep(1.,.15,d)*c.a;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb*a,a*(1.-x.y));}"}));C.frustumCulled=!1,C.renderOrder=5,e.add(C);let _=Array.from({length:420},()=>({life:0,p:new i.Vector3,v:new i.Vector3,c:new i.Color,c2:new i.Color,s:1,g:0,max:1,r:0,add:0,a:1,up:0})),w=0,T=260,P=new l.InstancedMesh(new i.BoxGeometry(.07,.07,1),new l.MeshBasicMaterial({toneMapped:!1}),T);P.frustumCulled=!1,e.add(P);let u=Array.from({length:T},()=>({life:0,p:new i.Vector3,v:new i.Vector3})),d=0,E=new l.Object3D,N=new i.Color,A=new i.Vector3;for(let V=0;V<T;V++)P.setColorAt(V,N.set(16777215));let S=new i.BoxGeometry(1,.07,.8,4,1,3),M=S.attributes.position;for(let V=0;V<M.count;V++){let Z=M.getX(V),G=M.getZ(V);M.setY(V,M.getY(V)+.16*Math.sin(Z*4+G*3)+.1*Math.cos(G*7))}let f=new l.CylinderGeometry(.42,.42,.28,12).rotateZ(Math.PI/2),v=V=>new l.MeshStandardMaterial({metalness:.3,roughness:.45,...V}),U=(V,Z,G,Q,K)=>{let Y=new l.InstancedMesh(V,Z,G);Y.frustumCulled=!1,Y.castShadow=!0,e.add(Y);for(let ee=0;ee<G;ee++)Y.setColorAt(ee,N.set(16777215));return{mesh:Y,rad:Q,bounce:K,i:0,a:Array.from({length:G},()=>({life:0,p:new i.Vector3,v:new i.Vector3,r:new l.Euler,w:new i.Vector3,s:1}))}},D={wheel:U(f,v({color:2369582,roughness:.9}),60,.42,.62),plate:U(S,v({flatShading:!0}),130,.12,.35),glass:U(new l.TetrahedronGeometry(.16),v({color:12576511,metalness:.9,roughness:.1}),160,.08,.4),blob:U(new l.IcosahedronGeometry(.34,1),new l.MeshStandardMaterial({roughness:.12,metalness:0}),150,.05,0),brick:U(new i.BoxGeometry(.9,.42,.5),v({metalness:0,roughness:.9}),110,.22,.3),coin:U(new l.CylinderGeometry(.62,.62,.16,16),v({color:16762394,emissive:9067008}),110,.1,.45)},O=V=>(Math.random()-.5)*2*V,X=new i.Matrix4().makeScale(0,0,0),H=!0,W={puff(V,Z,G,Q,K,Y,{to:ee=Y,add:ue=0,a:We=.8,up:L=0}={}){let k=_[w++%420];k.p.copy(V),k.v.copy(Z),k.life=k.max=G,k.s=Q,k.g=K,k.c.set(Y),k.c2.set(ee),k.add=ue,k.a=We,k.up=L,k.r=Math.random()*6},spark(V,Z,G,Q,K=16760906){for(let Y=0;Y<Z;Y++){let ee=u[d%T];ee.p.copy(V),ee.v.set(O(1),Math.random()*.9,O(1)).normalize().multiplyScalar(G*(.3+Math.random()*.8)).add(Q),ee.life=.35+Math.random()*.5,P.setColorAt(d%T,N.set(K)),d++}P.instanceColor.needsUpdate=!0},junk(V,Z,G,Q,K,Y=1,ee=2.4){let ue=D[V],We=ue.i++%ue.a.length,L=ue.a[We];L.p.copy(Z),L.v.set(G.x+O(Q),G.y+Math.random()*Q,G.z+O(Q)),L.w.set(O(14),O(10),O(14)),L.r.set(O(3),O(3),O(3)),L.life=ee,L.s=Y,K!=null&&(ue.mesh.setColorAt(We,N.set(K)),ue.mesh.instanceColor.needsUpdate=!0)},fire(V,Z,G=1){let Q=new i.Vector3;for(let K=0;K<9*G;K++)A.set(O(6),4+Math.random()*9,O(6)).addScaledVector(Z,.75),Q.set(O(2.6*G),Math.random()*2,O(2.6*G)).add(V),W.puff(Q,A,1+Math.random()*.9,1.6*G,4.5*G,5722187,{to:10130574,a:.32,up:3});for(let K=0;K<18*G;K++)A.set(O(1),Math.random()*1.1,O(1)).normalize(),Q.copy(A).multiplyScalar(Math.random()*1.7*G).add(V),A.multiplyScalar(5+Math.random()*12).add(Z),W.puff(Q,A,.4+Math.random()*.5,1.2*G,2.6*G,K%3?16734736:16752688,{to:11739146,add:.75,a:.62})},update(V,Z,G){let Q=!1;for(let Y=0;Y<420;Y++){let ee=_[Y];if(ee.life>0){Q=!0,ee.life-=V;let ue=Math.max(0,ee.life/ee.max);ee.v.multiplyScalar(Math.exp(-1.8*V)),ee.v.y+=ee.up*V,ee.p.addScaledVector(ee.v,V),N.copy(ee.c2).lerp(ee.c,ue),r[Y*4]=ee.p.x,r[Y*4+1]=ee.p.y,r[Y*4+2]=ee.p.z,r[Y*4+3]=ee.s+ee.g*(1-ue),o[Y*4]=N.r,o[Y*4+1]=N.g,o[Y*4+2]=N.b,o[Y*4+3]=ee.a*Math.min(1,ue*2),s[Y*2]=ee.r+(1-ue),s[Y*2+1]=ee.add}else r[Y*4+3]=0}(Q||H)&&(p.needsUpdate=g.needsUpdate=x.needsUpdate=!0),H=Q;let K=!1;for(let Y=0;Y<T;Y++){let ee=u[Y];ee.life>0?(ee.on=!0,ee.life-=V,ee.v.y-=24*V,ee.p.addScaledVector(ee.v,V),E.position.copy(ee.p),E.lookAt(A.copy(ee.p).add(ee.v)),E.scale.set(1,1,Math.min(1.6,ee.v.length()*.035)),E.updateMatrix(),P.setMatrixAt(Y,E.matrix),K=!0):ee.on!==!1&&(ee.on=!1,P.setMatrixAt(Y,X),K=!0)}K&&(P.instanceMatrix.needsUpdate=!0);for(let Y in D){let ee=D[Y],ue=!1;for(let We=0;We<ee.a.length;We++){let L=ee.a[We];if(L.life>0){L.on=ue=!0,L.life-=V,L.v.y-=26*V,L.p.addScaledVector(L.v,V),L.r.x+=L.w.x*V,L.r.y+=L.w.y*V,L.r.z+=L.w.z*V;let k=Z.y(L.p.x,-L.p.z);k!=null&&L.p.y<k+ee.rad*L.s&&L.p.y>k-6&&(L.p.y=k+ee.rad*L.s,L.v.y<0&&(L.v.y*=-ee.bounce),L.v.x*=.86,L.v.z*=.86,L.w.multiplyScalar(.72),Math.abs(L.v.y)<1.2&&(L.v.y=0,L.r.x*=.7,L.r.z*=.7)),E.position.copy(L.p),E.rotation.copy(L.r),E.scale.setScalar(L.s*Math.min(1,L.life*2.5)*Math.max(0,Math.min(1,(L.p.distanceTo(G)-5)/7))),E.updateMatrix(),ee.mesh.setMatrixAt(We,E.matrix)}else L.on!==!1&&(L.on=!1,ue=!0,ee.mesh.setMatrixAt(We,X))}ue&&(ee.mesh.instanceMatrix.needsUpdate=!0)}},clear(){for(let V of _)V.life=0;for(let V of u)V.life=0;for(let V in D)for(let Z of D[V].a)Z.life=0}};return W}var _i=90;function Us(e){let t=[[0,.1],[.5,.1],[.8,.09],[.93,.055],[1,0]],a=[],r=[];t.forEach(([P,u])=>{for(let d=0;d<30;d++){let E=d/30*Math.PI*2,N=1+.13*Math.sin(E*3+1)+.1*Math.sin(E*5+2)+.08*Math.sin(E*8);a.push(Math.cos(E)*P*N,u,Math.sin(E)*P*N)}});for(let P=0;P<t.length-1;P++)for(let u=0;u<30;u++){let d=P*30+u,E=P*30+(u+1)%30;r.push(d,E,d+30,E,E+30,d+30)}let o=new i.BufferGeometry;o.setAttribute("position",new i.Float32BufferAttribute(a,3)),o.setIndex(r),o.computeVertexNormals();let s=new l.InstancedMesh(o,new l.MeshStandardMaterial({roughness:.08,metalness:0,side:i.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_i);s.frustumCulled=!1,s.receiveShadow=!0,e.add(s);let c=new l.Object3D,p=new i.Color,g=new l.Quaternion,x=new i.Vector3(0,1,0),C=new i.Matrix4().makeScale(0,0,0),_=Array.from({length:_i},()=>({on:!1,p:new i.Vector3,n:new i.Vector3,flow:new i.Vector3})),w=0,T=!0;for(let P=0;P<_i;P++)s.setMatrixAt(P,C),s.setColorAt(P,p.set(16777215));return{mesh:s,add(P,u,d,E,N,A,S,M=1,f=!1){let v=w++%_i,U=_[v];U.on=!0,U.quick=f,U.t=f?9:0,U.p.set(P,u,d),U.n.set(E.x,E.y,E.z),U.flow.set(0,N,-1).normalize(),U.size=S,U.long=M,U.yaw=f?0:Math.random()*6.28,U.h=.7+Math.random()*.6,s.setColorAt(v,p.set(A)),s.instanceColor.needsUpdate=!0,f&&this.put(v,U)},put(P,u){let d=1-Math.exp(-7*u.t),E=Math.min(1,u.t/2.5),N=u.size*(.15+.7*d+.15*E);c.position.copy(u.p).addScaledVector(u.flow,u.quick?0:u.size*E*.5).addScaledVector(u.n,.05),c.quaternion.setFromUnitVectors(x,u.n).multiply(g.setFromAxisAngle(x,u.yaw)),c.scale.set(N,u.quick?.6:1+u.h*(1-E)*d,N*u.long),c.updateMatrix(),s.setMatrixAt(P,c.matrix),T=!0},update(P){for(let u=0;u<_i;u++){let d=_[u];d.on&&d.t<2.5&&(d.t+=P,this.put(u,d))}T&&(s.instanceMatrix.needsUpdate=!0,T=!1)},clear(){for(let P=0;P<_i;P++)_[P].on=!1,s.setMatrixAt(P,C);T=!0,w=0}}}var de=e=>document.getElementById(e),Et=(e=0,n=0,t=0)=>new i.Vector3(e,n,t),qt=(e,n,t)=>Math.max(n,Math.min(t,e)),$e=e=>(Math.random()-.5)*2*e,yn=e=>e>=1e6?+(e/1e6).toFixed(1)+"M":e>=1e4?+(e/1e3).toFixed(1)+"K":String(Math.floor(e)),Ut=new ea({canvas:de("view"),antialias:!0,powerPreference:"high-performance"});Ut.shadowMap.enabled=!0;Ut.shadowMap.type=i.PCFShadowMap;Ut.toneMapping=i.NoToneMapping;var Lt=new l.Scene,ht=new i.PerspectiveCamera(60,1,.5,3200),Ys=new i.Mesh(new l.SphereGeometry(2900,32,20),ha);Lt.add(Ys);Lt.fog=new l.Fog(16777215,200,1500);var Ta=new l.HemisphereLight(16777215,16777215,1.5),un=new l.DirectionalLight(16777215,3);un.castShadow=!0;un.shadow.mapSize.set(1024,1024);Object.assign(un.shadow.camera,{left:-30,right:30,top:34,bottom:-26,near:1,far:200});un.shadow.bias=-8e-4;un.shadow.normalBias=.06;Lt.add(Ta,un,un.target);var Vr=new l.MeshStandardMaterial({vertexColors:!0,metalness:.35,roughness:.32}),$s=new l.MeshStandardMaterial({vertexColors:!0,metalness:.45,roughness:.36,flatShading:!0,side:i.DoubleSide});Vr.userData.keep=$s.userData.keep=!0;var Pe={v:1,lv:1,coins:0,own:["steel"],roll:"steel",stars:{},best:0,t:0,heavy:0,music:1},Ct="load",Wi=!1,Mn=1,wr=null,Ve,st,b,Bt,ze,Cn,Gi=0,Ks=0,Ns=0,Ur=0,Ln=[],On=new Set,Wn=[],ai=0,vt=0,Ra={x:0,v:0},Pa={x:0,v:0},Xi={x:0,v:0},Zs=0,Nt=0,kr=0,Nr="",Fr=0,yr=60,ba=0,zn=0,Fs=0,Aa=0,qi=Et(),Je=Et(),ii=Et(0,-.2,-1),vn=Et(),ni=Et(),fn=Et(0,1,0),Ce=Et(),He=Et(),Hn=Et(),mt=Et(1,0,0),Cr=Et(0,0,-1),xi=Et(0,1,0),Fn=new l.Quaternion,Lr=new i.Matrix4,En=new l.Object3D,Op=rs(de("view"),()=>{Fe.unlock(),Ct==="ready"&&!sn&&el()}),Xn=(e,n)=>{e.textContent!==String(n)&&(e.textContent=n)};function Bn(e,n){let t=de("hint");if(t.style.opacity=e?1:0,e&&(t.textContent=e,n)){let a=document.createElement("small");a.textContent=n,t.append(a)}}function Ht(e,n){if(!n&&Nt-Fs<.9)return;Fs=Nt;let t=de("cheer");t.textContent=e,t.className=/heavy|Slow|short/.test(e)?"bad":/^x/.test(e)?"mult":"",e.length>12&&t.classList.add("long"),t.offsetWidth,t.classList.add("go")}function dn(e){let n=e*(1+b.R*.25);Pa.v=Math.min(42,Math.max(n,Pa.v+n*.35)),Xi.v=Math.min(3,Math.max(Xi.v,e*.24))}function Or(e,n,t,a,r){for(let o=Math.ceil(r*240),s=r/Math.max(1,o);o-- >0;)e.v+=((n-e.x)*t*t-2*a*t*e.v)*s,e.x+=e.v*s;return e.x}function Hp(e){let n=ha.uniforms;n.top.value.set(e.top),n.low.value.set(e.low),n.sun.value.set(e.sun),n.dir.value.set(...e.sunP).multiply(Ce.set(1,1,-1)).normalize(),n.gnd.value.set(e.haze),n.cl.value=e.cloud,n.night.value=e.space?2:e.night?1:0,Lt.fog.color.set(e.haze),Lt.fog.near=e.near*2.4,Lt.fog.far=e.far*1.6,Ta.color.set(e.hemi),Ta.groundColor.set(e.bounce),Ta.intensity=e.lit?.[0]??(e.night?1.5:1.25),un.color.set(e.sun),un.intensity=e.lit?.[1]??(e.night?2.1:3.1);let t=new si(Ut),a=new l.Scene,r=new i.Mesh(new l.SphereGeometry(50,32,20),ha);a.add(r),n.gnd.value.set(e.ramp).multiplyScalar(.55),wr?.dispose(),wr=t.fromScene(a,.03),Lt.environment=wr.texture,Lt.environmentIntensity=e.night?1.4:.9,r.geometry.dispose(),t.dispose(),n.gnd.value.set(e.haze)}function zr(e){Mn=e,st&&(Lt.remove(st.group),ma(st.group)),Ve=(0,Ws.makeTrack)((0,pn.level)(e)),st=ws(Ve),Lt.add(st.group),Hp(st.K),Hr(),Bp()}function Bp(){if(Ve.ups.some(a=>a.id==="gold"))for(let a of new Set(b.cars.map(r=>r.kind)))va(a,pn.GOLD);qn.visible=!0;for(let a of Da)a.visible=!0;let e=[...Ln,...st.walls,...st.signs];for(let a of st.ups)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});for(let a of st.hazards)a.traverse(r=>{(r.isMesh||r.isSprite)&&e.push(r)});Cn.add(b.x,b.y,-b.d-12,{x:0,y:1,z:0},0,16777215,1),Cn.update(.1);for(let a of e)a.visible=!0,a.frustumCulled=!1;let n={},t=Ln.filter(a=>{let r=a.userData.c,o=r.gold?"gold":r.kind;return(n[o]=(n[o]??0)+1)<5});Ut.render(Lt,ht);for(let a of t)gi(a,Vi(a.userData.c)),a.castShadow=!0;Ut.render(Lt,ht);for(let a of t)Ui(a),a.material=a.userData.c.gold?Ha:Vr;for(let a of e)a.frustumCulled=!0;Cn.clear(),qr(0)}function Qs(e,n){e.position.set(n.x,n.y,-n.d),e.quaternion.setFromUnitVectors(xi,Ce.set(n.n.x,n.n.y,n.n.z)).multiply(Fn.setFromAxisAngle(xi,n.yaw))}var xn=null,Gp=an([[1,.6,1,.3,1],[.86,.4,.55,.8,.16]].map(([e,n,t,a,r])=>{let o=new i.BoxGeometry(e,n,t).translate(0,a,0);return o.setAttribute("color",new i.Float32BufferAttribute(new Array(72).fill(r),3)),o})),Vp=new l.MeshLambertMaterial({vertexColors:!0}),kp=new i.Matrix4().makeScale(0,0,0);function zp(){xn=new l.InstancedMesh(Gp,Vp,b.cars.length),xn.frustumCulled=!1;for(let e of b.cars)En.position.set(e.x,e.y,-e.d),En.quaternion.setFromUnitVectors(xi,Ce.set(e.n.x,e.n.y,e.n.z)).multiply(Fn.setFromAxisAngle(xi,e.yaw)),En.scale.set((e.K.far??e.K.hw)*1.9,e.K.h*(e.K.far?.6:1),e.K.hl*1.9),En.updateMatrix(),xn.setMatrixAt(e.i,En.matrix),xn.setColorAt(e.i,Wp.set(e.color)),e.far=!0;En.quaternion.identity(),Lt.add(xn)}var Wp=new i.Color;function Xp(){xn&&(Lt.remove(xn),xn.dispose(),xn=null);for(let e of Ln)Lt.remove(e),Ui(e);Ln=[],On.clear(),Wn.length=0}var Da=[],qn=null,js=new l.CylinderGeometry(1.07,1.07,2.1,40).rotateZ(Math.PI/2);js.userData.keep=!0;function Oa(){Bt&&(Lt.remove(Bt,...Da),ma(Bt)),Bt=xr(Pe.roll),qn=new i.Mesh(js,new l.MeshBasicMaterial({transparent:!0,blending:i.AdditiveBlending,depthWrite:!1,toneMapped:!1})),qn.visible=!1,qn.renderOrder=4,Bt.add(qn),Lt.add(Bt),Da=tl.map(()=>{let e=new l.Group,n=new l.Group;e.add(n);for(let t of Bt.userData.spin.children)if(!t.isInstancedMesh){let a=new i.Mesh(t.geometry,t.material);a.castShadow=!0,n.add(a)}return e.userData.spin=n,e.visible=!1,Lt.add(e),e})}function Hr(){Xp(),ze.clear(),Cn.clear(),Gi=Ur=0,Bt.userData.clear(),b=new Yt.Sim(Ve,void 0),Pe.heavy&&(b.tons+=Ua),Ct="ready",kr=Fr=0,ai=0,Zs=0,vt=0,ba=zn=0;for(let n of[Ra,Pa,Xi])n.x=n.v=0;for(let n of b.cars){let t=new i.Mesh(va(n.kind,n.color),n.gold?Ha:Vr);t.castShadow=!0,t.userData.c=n,Qs(t,n),t.visible=!1,Lt.add(t),Ln.push(t)}zp();for(let n of st.signs)st.group.remove(n),n.material.map.dispose(),n.material.dispose();st.signs.length=0;for(let n of b.walls)n.sign=st.sign(n.need,n.x,n.y+(n.prize?1:n.h+1.7),n.d),n.sign.userData.wall=n;for(let n of b.hazards)n.need&&(n.sign=st.sign(n.need,n.x,n.y+n.r+1.6,n.d));for(let n of st.hazards)n.visible=!0;for(let n of b.cars)n.K.need&&n.ramp&&!n.prize&&(n.sign=st.sign(n.K.need,n.x,n.y+n.K.h+1.8,n.d));for(let n of st.walls)n.visible=!0;for(let n of st.nums)n.color.set(16777215);st.boss.visible=!0,qi.set(b.x,b.y,-b.d),Je.copy(qi),ii.set(0,-.16,-1),Aa=b.tons,sh(),de("cheer").classList.remove("go"),de("home").hidden=!1,de("lv").hidden=de("coins").hidden=de("tons").hidden=!1,de("tons").className=Hi?"home logo":"home",de("logo").hidden=!Hi,de("party").textContent="",de("tb").innerHTML=Pi(0,b.total),wa=0,Xn(de("lv"),"Level "+Mn),Ba(),cl(),ll(),Nr="",de("pw").hidden=!0;let e=ri.POWERS[Ve.L.fresh];Bn(e?`New: ${e.name}!`:Hi&&Ve.L.name||Ve.L.tip,e?e.say:Hi&&Ve.L.name?Ve.L.tip:Ve.L.parts?Ve.L.parts[0].toUpperCase()+Ve.L.parts.slice(1):matchMedia("(pointer:coarse)").matches?"Touch and drag to steer":"Click and drag, or use the arrow keys"),e&&de("hint").insertAdjacentHTML("afterbegin",la(Ve.L.fresh)),Xr(0,!0)}var Ha=new l.MeshStandardMaterial({vertexColors:!0,metalness:.95,roughness:.18,emissive:5912576}),Js=new l.MeshStandardMaterial({vertexColors:!0,metalness:.9,roughness:.24,emissive:5912576,flatShading:!0,side:i.DoubleSide}),Vi=e=>e.gold?Js:$s;Ha.userData.keep=Js.userData.keep=!0;var Hi=!0,wa=0,Br=-9,Ba=()=>{delete de("purse").dataset.to,Xn(de("purse"),yn(Pe.coins))};function el(){Hi=!1,de("logo").hidden=!0,Pe.heavy&&(Pe.heavy=0,Yn()),Ct="run",de("home").hidden=!0,de("tons").className="",Bn(""),Fe.tap(),b.v=17}var tn=e=>Hn.set(b.vx*.5,0,-b.v*e),Ga=Et(),Va=Et(),jt=Et(0,1,0),qp={limo:.25,police:.3,fuel:.6,bus:.75,dump:1,digger:1,wagon:.9,train:1.15,plane:1.2},Yp={bus:"Bus flattened!",dump:"Monster crush!",digger:"Digger flattened!",wagon:"Train wreck!",train:"Train wreck!",plane:"Jet crushed!"},Ia=e=>qp[e.kind]??0,tl=[-1,1],$p=e=>e.by?b.twins[e.by>0?1:0].x:b.x;function Ei(e,{plate:n=0,glass:t=0,rock:a=0,size:r=1,push:o=1}){let s=Ga,c=Va,p=qt((e.x-$p(e))/b.W,-1,1);jt.set(e.n.x,e.n.y,e.n.z);let g=Math.random(),x=(C,_,w,T)=>{for(let P=0;P<_;P++){g=(g+.382)%1;let u=g<.5+p*.35?1:-1;c.set(e.x,e.y,-e.d).addScaledVector(mt,u*b.W*(.85+Math.random()*.2)-p*b.W).addScaledVector(jt,.3+Math.random()*e.K.h*.6),s.copy(mt).multiplyScalar(u*(5+Math.random()*9)*o).addScaledVector(jt,(2.5+Math.random()*5.5)*o),s.z-=b.v*(.55+Math.random()*.3),s.x+=b.vx*.5,ze.junk(C,c,s,1.5,C==="plate"&&P%4===3?2830392:w,T*(.6+Math.random()*.8))}};x("plate",n,e.color,r),x("glass",t,null,1+r*.5),x("brick",a,9068344,.8+r*.4)}function Os(e,n=1){let t=Ln[e.i],{at:a,r}=t.geometry.userData.wheels??t.userData.src.userData.wheels,o=Ga,s=Va;Ls(t);for(let c of a){s.fromArray(c).applyQuaternion(t.quaternion).add(t.position);let p=Math.sign(He.copy(s).sub(Je).dot(mt))||1;o.copy(mt).multiplyScalar(p*(6+Math.random()*7)*n).addScaledVector(jt.set(e.n.x,e.n.y,e.n.z),4+Math.random()*5),o.z-=b.v*(.6+Math.random()*.25),ze.junk("wheel",s,o,1.5,null,r/.42)}}var Wr=e=>st.K.snow?16777215:st.K.dust??e;function Hs(e,n,t){for(let a=0;a<n;a++){let r=a%2?1:-1;ze.puff(Ce.set(e.x,e.y,-e.d).addScaledVector(mt,r*Math.min(b.W,e.ex)*(.7+Math.random()*.4)).addScaledVector(jt.set(e.n.x,e.n.y,e.n.z),.3),He.copy(mt).multiplyScalar(r*(5+Math.random()*5)*t).addScaledVector(jt,.8+Math.random()).add(Hn.set(0,0,-b.v*.35)),.5,.9*t,2.6*t,Wr(12891030),{a:.3})}}function ya(e,n,t){for(let a of[-1,1])ze.spark(Ce.set(e.x,e.y,-e.d).addScaledVector(mt,a*Math.min(b.W,e.ex)).addScaledVector(jt.set(e.n.x,e.n.y,e.n.z),.35),n,6,He.copy(mt).multiplyScalar(a*11).addScaledVector(jt,4).add(Hn.set(0,0,-b.v*.6)),t)}var nl=(e,n)=>{if(!e.by)for(let t=0;t<n;t++)Bt.userData.stick(t%5===4?2830392:e.color,(e.x-b.x)/b.W+$e(Math.min(.75,e.ex/b.W*.8)),b.spin+Math.PI+$e(.35),.8+e.K.w*.03)},Kp=e=>{let n=2*Math.min(e.ex,b.W),t=(a,r)=>b.W+e.ex-Math.abs(e.x-a)>.3*n&&r-b.R<e.y+e.K.h*.85;return(!e.ramp||!e.K.need||b.might>=e.K.need)&&(t(b.x,b.y)||b.twin>.5&&b.twins.some(a=>t(a.x,a.y)))};function Zp(e,n){if(e.K.goo)return;let t=Ln[e.i].userData,a=Ia(e),r=e.ramp?1:.3,o=a?5:2;for(;t.stage<o&&t.bite>(t.stage+.5)/o;)t.stage++,a?(Ei(e,e.kind==="dump"?{plate:3,rock:8,size:2,push:1.7}:{plate:2,glass:e.kind==="bus"?7:3,size:1+a*.5,push:1.1+a*.5}),nl(e,2),ya(e,3),a>.5&&(dn(4*a*r),Hs(e,2,1+a*.6))):Ei(e,{plate:1,glass:2});t.slam===1&&!t.down&&(t.down=!0,Hs(e,a?6+a*6:2,1+a*.9),a>.5&&(dn(11*a*r),Fe.slam(a)))}var il=e=>e.K.goo===1?e.color:e.K.goo;function Qp(e,n=1){let t=il(e),a=Ga,r=Va;jt.set(e.n.x,e.n.y,e.n.z);for(let s=0;s<15*n;s++){let c=s%2?1:-1,p=s%5===4;r.set(e.x,e.y,-e.d).addScaledVector(mt,c*e.ex*(.4+Math.random()*.8)).addScaledVector(jt,.4+Math.random()*1.4),a.copy(mt).multiplyScalar(c*(p?2+Math.random()*3:6+Math.random()*11)).addScaledVector(jt,p?11+Math.random()*6:3+Math.random()*6),a.z-=b.v*(.45+Math.random()*.4),ze.junk("blob",r,a,1.5,t,.6+Math.random()**2*1.7)}for(let s=0;s<5;s++)ze.puff(r.set(e.x+$e(e.ex),e.y+.8,-e.d),a.copy(mt).multiplyScalar($e(9)).addScaledVector(jt,2+Math.random()*3).add(Hn.set(0,0,-b.v*.5)),.4,1,3,t,{a:.4});let o=Ve.slope(e.d);Cn.add(e.x,e.y,-e.d,e.n,o,t,3.1+Math.random()*.9,1.15);for(let s=0;s<3;s++){let c=e.x+$e(5.5),p=e.d+1+$e(4),g=Ve.y(c,p);g!=null&&Cn.add(c,g,-p,e.n,o,t,.5+Math.random()*.8)}Ks=t,Gi=1.1}function Bs(e,n=1){if(e.K.crisp?Fe.crisp():Fe.splat(),!pn.SWEETS.includes(e.kind)){Qp(e,n),n===1&&(Gs(e,6),Ei(e,{plate:e.K.crisp||e.kind==="melon"?4:2}));return}let t=Ga,a=Va;jt.set(e.n.x,e.n.y,e.n.z);for(let r=0;r<22*n;r++){let o=r%2?1:-1;a.set(e.x,e.y,-e.d).addScaledVector(mt,o*e.ex*(.3+Math.random()*.8)).addScaledVector(jt,.4+Math.random()*1.8),t.copy(mt).multiplyScalar(o*(4+Math.random()*11)).addScaledVector(jt,4+Math.random()*9),t.z-=b.v*(.45+Math.random()*.4),ze.junk(r%3?"brick":"glass",a,t,1.5,r%4===3?16777215:e.color,.45+Math.random()*.8)}for(let r=0;r<6;r++)ze.puff(a.set(e.x+$e(e.ex),e.y+.8,-e.d),t.copy(mt).multiplyScalar($e(9)).addScaledVector(jt,2+Math.random()*3).add(Hn.set(0,0,-b.v*.5)),.45,1,3,r%2?16777215:e.color,{a:.45});n===1&&Gs(e,3)}var Gs=(e,n)=>{for(let t=0;t<n;t++)Bt.userData.stick(il(e),qt((e.x-b.x)/b.W+$e(.32),-.95,.95),b.spin+Math.PI+$e(.9),1.1+Math.random()*.9)};function jp(e){if(Gi<=0||(Gi-=e,!b.ground||b.phase!=="run"||(Ns+=b.v*e)<1.5))return;Ns=0;let n=qt(Gi/1.1,0,1),t=b.d-.6,a=Je.x+$e(b.W*.12),r=Ve.y(a,t);if(r==null)return;let o=b.W*(.25+.65*n);Cn.add(a,r,-t,b.n,Ve.slope(t),Ks,o,(2.3+Math.random()*.8)/o,!0)}function Pr(e,n,t,a,r,o,s="brick"){let c=tn(o?.65:.4).clone();for(let p=0;p<40;p++)Ce.set(e+$e(a),n+$e(a),t+$e(a)),He.copy(c),He.x+=Math.sign(Ce.x-b.x||1)*(5+Math.random()*9),He.y+=2+Math.random()*6,ze.junk(s,Ce,He,5,r[p%r.length],.7+Math.random()*1.1)}var Jp={fire:.55,stomp:.4,gold:.5,vacuum:.42,triple:.25};function eh(e){b.ups.forEach((r,o)=>{let s=st.ups[o],c=r.d-b.d;if(s.visible=!r.got&&c>-25&&c<340,!s.visible)return;let p=qt(c/150,0,1);s.position.set(r.x,r.y,-r.d);let[g,x,C]=s.children;g.position.y=4.4+p*3+Math.sin(Nt*3.2)*.5,g.scale.setScalar((5.6+p*5.5)*(1+.06*Math.sin(Nt*6.4))),x.material.opacity=.42+.12*Math.sin(Nt*5),C.rotation.y=Nt*1.6});let n=Object.keys(b.pow)[0]??"",t=ri.POWERS[n];if(qn.visible=!!t,n!==Nr){Nr=n;let r=de("pw");r.hidden=!t,t&&(r.style.setProperty("--c","#"+t.color.toString(16).padStart(6,"0")),r.firstElementChild.innerHTML=la(n))}if(!t)return;let a=b.pow[n]-b.d;if(de("pw").lastElementChild.firstElementChild.style.transform=`scaleX(${qt(a/Math.max(1,b.pow[n]-kr),0,1)})`,qn.material.color.set(t.color),qn.material.opacity=Jp[n]*qt(a/14,0,1)*(.8+.2*Math.sin(Nt*16)),!(!e||b.phase!=="run"))if(n==="fire")for(let r=0;r<3;r++){let o=$e(1);ze.puff(Ce.copy(Je).addScaledVector(mt,o*th()).addScaledVector(fn,b.R*(.2+Math.random()*.8)),He.set($e(2),3,-b.v*.5),.36,b.R*.75,b.R*.5,r%3?16734736:16756784,{to:11739146,add:.85,a:.7,up:5})}else if(n==="vacuum")for(let r=0;r<2;r++){let o=Math.random()<.5?-1:1,s=12+Math.random()*30;Ce.copy(Je).addScaledVector(mt,o*(8+Math.random()*8)).addScaledVector(ii,s),ze.spark(Ce,2,3,He.copy(mt).multiplyScalar(-o*30).addScaledVector(ii,b.v*.4),13081599)}else n==="gold"&&Math.random()<.5&&ze.spark(Ce.copy(Je).addScaledVector(mt,$e(b.W)).addScaledVector(fn,b.R),2,6,He.set(0,4,-b.v*.5),16769658)}var th=()=>b.W+b.off,Ni={};function nh(e){let n=Math.max(0,b.t-Yt.STEP+(Ct==="ready"?Yt.STEP:ai));for(let t of b.hazards){let a=st.hazards[t.i],r=t.d-b.d,o=Math.abs(r)<t.reach;if(t.need){if(a.visible=!t.state&&r>-45,!a.visible){t.sign.visible=!1;continue}let s=(0,Yt.swing)(t,n);b.place(Object.assign(Ni,t),n),t.type==="ball"?a.userData.swing.rotation.z=Math.asin(s/t.L):(a.children[0].position.set(Ni.x,Ni.y,-t.d),a.children[0].rotation.z=-s/t.r),t.sign.position.set(Ni.x,Ni.y+t.r+1.7,-t.d),t.sign.visible=r>0&&r<170}else if(t.type==="magnet"){let s=a.userData.magnet,c=o&&Ct==="run"?1:0;s.rotation.z=Math.sin(Nt*38)*.05*c,c&&e&&Math.random()<.7&&(Ce.copy(Je).addScaledVector(mt,t.side*b.W),He.copy(s.position).sub(Ce),ze.spark(Ce,2,5,Hn.copy(He).multiplyScalar(1.6).add(tn(.9)),10473727))}}for(let t of b.walls)if(t.amp&&!t.state){let a=Ve.cx(t.d)+(0,Yt.swing)(t,n);st.walls[t.i].position.x=a,t.sign.position.x=a}}function ih(e){let n=e.c,t=n&&Ln[n.i];if(e.type==="boost")Fe.boost(e.f),Ht(e.f>.85?"Full speed!":e.f>.4?"Good speed!":"Slow roll!",!0),vt=.2+e.f*.4;else if(e.type==="coin")Fe.coin(e.n),ze.spark(Ce.set(e.o.x,e.o.y,-e.o.d),4,7,tn(.8),16767050);else if(e.type==="pad")Fe.pad(),vt=Math.max(vt,.35),ze.spark(Ce.copy(Je).addScaledVector(fn,-b.R+.2),16,14,tn(.7),7323903);else if(e.type==="strip")Fe.pad();else if(e.type==="slick")Fe.slip(),Ht(st.K.snow?"Icy!":"Slippery!",!0);else if(e.type==="magnet")Fe.magnet(),Ht("Magnet!",!0),vt=Math.max(vt,.3);else if(e.type==="slam")Fe.blast(e.n),vt=Math.max(vt,e.wave?.5:.7),e.wave?(Dr(e.r,4063090,15138793,2472010),dn(6)):(Dr(e.r,16766042,16777215,16758154),e.n>2&&Ht(`Slam! ${e.n} cars`,!0));else if(e.type==="power"){let a=ri.POWERS[e.o.id];Fe.power(e.plus>0),Ht(a.name+"!",!0),dn(13),vt=Math.max(vt,.9),kr=b.d,Dr(b.W+13,a.color,16777215,a.color),ze.spark(Je,34,20,tn(.85),a.color),e.plus>0&&(Xi.v=-3,fa(de("tn").parentElement))}else if(e.type==="spent"){Fe.spent();for(let a=0;a<8;a++)ze.puff(Ce.copy(Je).addScaledVector(mt,$e(b.W)),He.set($e(6),4,-b.v*.4),.5,1,3,ri.POWERS[e.id].color,{a:.4})}else if(e.type==="gild")t.userData.cap||(t.geometry=va(n.kind,pn.GOLD),t.material=Ha),t.visible&&ze.spark(Ce.set(n.x,n.y+1.5,-n.d),3,7,Et(0,4,0),16769658);else if(e.type==="blaze")Nt>Fr&&(Fr=Nt+.12,ze.fire(Ce.set(n.x,n.y+1,-n.d),tn(.62).clone(),.85),Fe.bang(.5),vt=Math.max(vt,.6));else if(e.type==="smash"){let a=e.h;if(e.ok){if(a.type==="ball")Pr(a.x,a.y,-a.d,a.r,[3817289,16726815,2303533,5857388],!0,"plate"),Fe.wall(),Fe.clang();else{Pr(a.x,a.y,-a.d,a.r,st.K.snow?[16777215,15135999,13625079]:{beach:[16726862,16777215,2068479,16761370],orange:[16747028,16757575,16773328],marble:[1616127,16777215,16732058,737198],asteroid:[9077928,6972552,11183300]}[st.K.balls]??[9209208,7301213,10985360],!0),Fe.rock();for(let r=0;r<10;r++)ze.puff(Ce.set(a.x+$e(2),a.y+$e(1.5),-a.d),He.set($e(7),3,-b.v*.5),.7,1.8,4.5,Wr(12891030),{a:.6})}dn(9),vt=Math.max(vt,.6),Ht(a.type==="ball"?"Wrecked it!":"Smash!",!0)}else Fe.bonk(),vt=1,Ht("Too heavy!",!0),ze.spark(Ce.copy(Je).lerp(He.set(a.x,a.y,-a.d),.5),30,20,tn(.4))}else if(e.type==="crush"&&n.K.goo)gi(t,Vi(n)),t.visible=!0,On.add(t),Bs(n),dn(4.5),Ht(n.kind==="loo"?"Eww!":n.K.crisp?"Crunch!":"Splat!"),e.combo%10===0&&Ht(e.combo+" in a row!",!0);else if(e.type==="crush"){gi(t,Vi(n)),t.visible=!0,On.add(t);let a=Ia(n),r=n.ramp&&e.combo%10===0;if(Fe.crush(n.K.w,e.combo,a),dn(n.ramp?3.2+n.K.w*.2+a*10:2),Os(n,1+a*.3),ya(n,3+Math.round(a*9)),nl(n,3+Math.round(a*6)),Ei(n,a?{plate:4+Math.round(a*5),glass:6,size:1+a,push:1.1+a*.6}:{plate:3,glass:5}),n.gold){b.has("gold")||(Ht("Gold car!",!0),dn(7)),ya(n,9,16767050);for(let o=0;o<4;o++){let s=o%2?1:-1;ze.junk("coin",Ce.set(n.x,n.y+1,-n.d).addScaledVector(mt,s*n.ex),He.set(s*(5+Math.random()*8),8+Math.random()*6,-b.v*.75),2,null,.8+Math.random()*.5)}}else if(a>.5&&n.ramp){let o=n.prize&&b.cars.filter(s=>s.prize===n.prize&&(s.state===1||s.state===2)).length;Ht(o?o+(n.kind==="dump"?o>1?" trucks!":" truck!":o>1?" buses!":" bus!"):Yp[n.kind]??"Boom!",!0)}else r&&(Ht(e.combo+" in a row!",!0),dn(7),ya(n,12,16767050),Ei(n,{plate:4,glass:4,push:1.3}))}else if(e.type==="fling"||e.type==="bonk")n.K.goo&&Bs(n,.6),gi(t,Vi(n)),On.delete(t),t.visible=!0,Ar(t,e.type==="bonk"?.8:e.why==="boom"?1.5:1.1,e.why==="boom"?0:Math.sign(b.x-n.x)*.5),Wn.push({m:t,c:n,v:Et(n.fl.x,n.fl.y,-n.fl.d),w:Et($e(5)-3,$e(3),-n.fl.x*.4+$e(2)),hits:0,burn:e.why==="boom"?1.6:Math.random()<.22?1.4:0,blow:e.why!=="row"&&Math.random()<.25}),e.type==="bonk"?(Fe.bonk(),vt=1,Ht("Too heavy!",!0),ze.spark(Ce.copy(Je),30,20,tn(.4))):(e.why==="clip"&&(Fe.clip(),vt=Math.max(vt,.35),ze.spark(t.position,14,16,tn(.6))),Os(n),Ei(n,{plate:2,glass:4}));else if(e.type==="boom")Fe.bang(),vt=1.3,Ce.set(e.x,e.y,-e.d),ze.fire(Ce,tn(.55).clone(),1.8),ze.spark(Ce,40,28,tn(.5)),Ht("Boom!",!0);else if(e.type==="wall"){let a=e.w;if(st.walls[a.i].visible=!1,a.sign.visible=!1,e.ok?Fe.wall():Fe.bonk(),vt=e.ok?.8:1.1,a.steel){e.ok&&Fe.clang(),Pr(a.x,a.y+a.h/2,-a.d,a.hw*.7,[16761370,1711136,5989488],e.ok,"plate"),ze.spark(Ce.copy(Je),26,20,tn(.6)),Ht(e.ok?"Smash!":"Too heavy!",!0);return}let r=tn(e.ok?.65:.45).clone();r.y=1;for(let o=0;o<64;o++)Ce.set(a.x+$e(a.hw),a.y+Math.random()*a.h,-a.d),He.copy(r),e.ok&&(He.x+=(Ce.x<b.x?-1:1)*(6+Math.random()*8)),ze.junk("brick",Ce,He,e.ok?5:9,[11883066,12871498,10240560,14272952][o%4]);for(let o=0;o<12;o++)ze.puff(Ce.set(a.x+$e(a.hw),a.y+Math.random()*3,-a.d),He.set($e(4),3,r.z*.5),.9,2,5,13214604,{a:.55});Ht(e.ok?"Smash!":"Too heavy!",!0)}else if(e.type==="land"){Fe.land(e.hit),e.step&&(dn(5+e.hit*.45),Br=Nt),vt=Math.max(vt,Math.min(1.2,.2+e.hit*.035));for(let a=0;a<14;a++){let r=a/14*6.28;ze.puff(Ce.set(Je.x+Math.cos(r)*b.W,b.y-b.R+.4,Je.z+Math.sin(r)*b.R),He.set(Math.cos(r)*9,1.5,Math.sin(r)*9-b.v*.4),.7,1.4,4,14274496,{a:.5})}ze.spark(Ce.set(Je.x,b.y-b.R+.2,Je.z),18,16,tn(.6))}else if(e.type==="launch")Bn("");else if(e.type==="row")st.nums[e.r-1].color.set(16761370),Fe.row(e.r),Ht("x"+e.mult,!0),vt=Math.max(vt,.4);else if(e.type==="stop")Fe.row(e.r),Ht("x"+e.mult+"!",!0);else if(e.type==="tease"){Fe.tease();let a=b.edge;for(let r=0;r<2;r++)a=Bt.userData.reach(b.spin+(Ve.boss-b.miss-a-b.d)/b.R,b.R);b.reach=a}else e.type==="short"?(Fe.short(),Ht((0,Yt.inches)(e.m)+" short!",!0)):e.type==="jackpot"?ah():e.type==="over"&&Fe.win(e.r.stars)}function Dr(e,n,t,a){for(let r=0;r<26;r++){let o=r/26*6.283,s=Je.x+Math.cos(o)*b.W,c=Je.z+Math.sin(o)*b.R;He.set(Math.cos(o)*e*2.6,1.2,Math.sin(o)*e*2.6-b.v*.55),ze.puff(Ce.set(s,b.y-b.R+.5,c),He,.55,1.3,3.4,r%2?n:t,{to:a,a:.6,add:.3})}}function ah(){st.boss.visible=!1;let e=Ve.endX,n=Ve.deckY,t=-Ve.boss-7,a=16761370;for(let r=0;r<230;r++){let o=r*2.4,s=Math.random(),c=Math.cos(o),p=Math.sin(o),g=r<110;Ce.set(e+c*(g?5*s:7),n+1+Math.random()*13,t+p*(g?5*s:7)),He.set(c*(6+s*15),7+Math.random()*15,p*9-b.v*.5),g?ze.junk("coin",Ce,He,4,null,.8+s*.7,7):ze.junk("plate",Ce,He,4,r%5?a:16730911,1.2+s*1.9,5)}for(let r=0;r<40;r++)He.set($e(16),4+Math.random()*10,$e(10)-b.v*.4),ze.puff(Ce.set(e+$e(5),n+Math.random()*12,t+$e(5)),He,.6+Math.random()*.6,3,6,r%2?16769658:16777215,{to:16756784,a:.55,add:.4});for(let r=0;r<4;r++)ze.spark(Ce.set(e,n+3+r*3,t),40,34,tn(.4),16767050);for(let r=0;r<12;r++)Cn.add(e+$e(r&&10),n,t+$e(r&&9),xi,0,a,r?1.5+Math.random()*3:8);for(let r=0;r<26;r++)Bt.userData.stick(a,$e(.95),b.spin+$e(3.1),1.5);Fe.jackpot(),dn(16),vt=1.4,Ht("Jackpot! x5",!0)}function rh(){Ct="end";let e=b.result,n=Pe.stars[Mn]??0,t=Pe.coins;Pe.coins+=e.paid,e.stars>n&&(Pe.stars[Mn]=e.stars),e.stars&&Mn>=Pe.lv&&(Pe.lv=Mn+1),e.paid>Pe.best&&(Pe.best=e.paid,rn.score(e.paid)),Yn(),Bn("");let a=Math.ceil(e.total*[.25,.55,.8,0][e.stars])-e.crushed;ka(e.jackpot?"Jackpot!":["Oops!","Nice crush!","Big smash!","Total wreck!"][e.stars],`<div class="two"><div><div class="stars" role="img" aria-label="${e.stars} of 3 stars">${[0,1,2].map(r=>`<i class="${r<e.stars?"on":""}"></i>`).join("")}</div><p class="count">${e.crushed} of ${e.total} cars crushed</p>${Pi(e.crushed,e.total)}<p>${e.miss!=null||e.jackpot?`Best streak ${e.best}, final weight ${e.tons} tons`:e.stars===3?`So close! ${Math.max(1,Math.ceil(e.total*(0,Yt.perfect)(Ve.L.n)-1e-6)-e.crushed)} more to reach the barrel`:`${a} more for ${e.stars?"the next star":"a star and the next level"}`}${e.stars===3||e.miss!=null||e.jackpot?"":". Crush more to roll further!"}</p></div><div><p class="chips"><span>${Dn.speed}${Math.round((b.endV||b.v)*3.6)} km/h at the end</span>${e.miss!=null?`<span class="miss">${(0,Yt.inches)(e.miss)} from the x5</span>`:`<span class="miss">${e.jackpot?"You hit it! 1 in 10,000":"Stopped on x"+e.mult}</span>`}${Mi()?`<span class="prize${Yi()?" can":""}">${hi}${Yi()?"Chest ready!":`${yn(Pe.coins)} / ${Wt.CHEST}`}</span>`:""}</p><p class="pay"><i class="coin"></i><b id="won">0</b>${e.mult>1?`<small>${yn(e.coins)} x ${e.mult}</small>`:""}</p>${e.paid>0&&ol()?`<button class="btn ad" data-a="double">${Dn.film}<span>Watch ad: double your coins</span></button>`:""}<div class="row">${e.stars?'<button class="btn" data-a="again">Again</button><button class="btn green main" data-a="next">Next level</button>':'<button class="btn green main" data-a="again">Try again</button>'}</div></div></div>`),e.stars>1&&ca(e.jackpot?110:e.stars*18),gr(de("won"),e.paid,yn),e.paid&&al(t,Pe.coins)}function al(e,n){gr(de("purse"),n,yn,e,1300),ls(document.querySelector(".pay .coin"),t=>{fa(de("coins")),t%2===0&&Fe.coin(t/2)})}var Yn=()=>{Pe.t=Date.now(),rn.save(Pe)},Ua=20,rl=0,Ca=!1,Gr=!1,Ir=!1,ol=()=>rn.hasAds()&&performance.now()>=rl;async function sl(e,n,t){if(Ca)return;Ca=!0;let a=n.lastElementChild;a.textContent="Loading ad";let r=null;try{r=await rn.rewardAd(e)}catch{rl=performance.now()+9e4}Ca=!1,r?(Gr=!0,t(),Yn(),Fe.gold()):n.isConnected&&(a.textContent=r===null?"No ad right now":"Ad not finished, no reward",n.disabled=!0)}async function Vs(e){if(Ir)return;Ir=!0;let n=Gr||Ca||!rn.hasAds()||Mn===1&&Pe.lv<=2;Gr=!1,de("fade").classList.add("on"),n||await Promise.race([rn.breakAd().catch(()=>{}),new Promise(t=>{let a=0,r=setInterval(()=>{!Wi&&++a>15&&(clearInterval(r),t())},100)})]),Ir=!1,ul(e)}function ll(){let e=de("heavy");e.hidden=!(Pe.lv>1&&(Pe.heavy||ol())),e.disabled=!!Pe.heavy,e.innerHTML=Pe.heavy?`<span>+${Ua} tons<br>this run</span>`:`${Dn.film}<span>Watch ad:<br>+${Ua} tons</span>`}de("heavy").onclick=()=>{Fe.unlock(),Fe.tap(),sl("heavy-start",de("heavy"),()=>{Pe.heavy=1,Ct==="ready"&&(b.tons+=Ua,ze.spark(Je,30,14,Et(0,5,0)),vt=.5,ll())})};function oh(e){let n=b.result;sl("double-coins",e,()=>{let t=Pe.coins;Pe.coins+=n.paid,al(t,Pe.coins),e.isConnected&&(e.disabled=!0,e.innerHTML=`<span>+${yn(n.paid)} coins added</span>`)})}var sn="";function ka(e,n,t="result"){let a=de("sheet");sn=t,de("party").textContent="",de("logo").hidden=!0,a.innerHTML=`<h2 class="ribbon">${e}</h2><div id="in">${n}</div>`,a.setAttribute("aria-label",e),a.hidden=!1,de("home").hidden=!0,de("tons").hidden=!0,Bn(""),a.style.animation="none",a.offsetWidth,a.style.animation="",de("in").scrollTop=0,matchMedia("(hover:hover)").matches&&a.querySelector(".main")?.focus({preventScroll:!0})}function sh(){de("sheet").hidden=!0,sn=""}var Mi=()=>Wt.ROLLS.length-Pe.own.length,Yi=()=>Math.min(Mi(),Math.floor(Pe.coins/Wt.CHEST));function cl(){let e=de("chest"),n=Yi();e.className=n?"btn can":"btn",e.disabled=!Mi(),e.innerHTML=Mi()?`${hi}<span><b>Mystery chest</b><span class="bar"><i style="width:${Math.min(100,Pe.coins/Wt.CHEST*100)}%"></i><em>${n>1?n+" chests to open!":n?"Tap to open!":`${yn(Pe.coins)} / ${Wt.CHEST}`}</em></span></span>${n?'<i class="new"></i>':""}`:`${hi}<span><b>You found every roll!</b><small>All ${Wt.ROLLS.length} are in your collection</small></span>`}de("chest").onclick=()=>{Fe.unlock(),Yi()?fl():(Fe.no(),Bn(`${yn(Wt.CHEST-Pe.coins)} more coins to go`,"Each chest hides a new roll"))};var La=null;function fl(){let e=(0,Wt.surprise)(Pe.own),[n]=Wt.TIERS[e.tier];Pe.coins-=Wt.CHEST,Pe.own.push(e.id),Pe.roll=e.id,Yn(),Ba(),Fe.shake(),ka("Mystery chest",`<button id="box" aria-label="Open the chest"><i class="rays"></i>${hi}<span class="out"></span></button><p class="name" aria-live="polite">What is inside?</p><p class="tier">&nbsp;</p><div class="row" style="visibility:hidden">${Yi()?'<button class="btn yellow" data-a="chest">Open another</button>':""}<button class="btn green main" data-a="close">Roll it!</button></div>`,"chest"),setTimeout(()=>Na(e.id),250);let t=setTimeout(()=>La?.(),matchMedia("(prefers-reduced-motion: reduce)").matches?0:1150);La=()=>{if(La=null,clearTimeout(t),sn!=="chest")return;let a=de("in").children;Oa(),de("box").querySelector(".out").append(Na(e.id)),de("box").className="open t"+e.tier,a[1].textContent=e.name,a[2].innerHTML=`<b class="t${e.tier}">${n}</b>${Mi()?`${Pe.own.length} of ${Wt.ROLLS.length} rolls found`:"That was the last one. You have them all!"}`,a[3].style.visibility="",Fe.chest(e.tier),ca(18+e.tier*26);for(let r of tl)ze.spark(Ce.copy(Je).addScaledVector(mt,r*b.W),26,13,Et(r*6,5,3),16767050);dn(7)}}var ki=[],zi={};function Na(e){if(zi[e])return zi[e];let n=document.createElement("canvas"),t=n.getContext("2d"),a=new l.Scene,r=xr(e),o=new i.PerspectiveCamera(30,88/76,.1,20),s=new l.DirectionalLight(16777215,3.2),c=Ut.getPixelRatio();if(n.width=220,n.height=190,n.setAttribute("aria-hidden","true"),s.position.set(-2,4,4),a.add(r,s,new l.HemisphereLight(16777215,12110056,2)),a.environment=Lt.environment,a.background=new i.Color("#bfe0ff"),r.rotation.set(.1,.62,.05),r.userData.spin.rotation.x=.5,o.position.set(0,1.5,4.9),o.lookAt(0,0,0),Ut.setViewport(0,0,220/c,190/c),Ut.setScissor(0,0,220/c,190/c),Ut.setScissorTest(!0),Ut.render(a,o),t.drawImage(Ut.domElement,0,Ut.domElement.height-190,220,190,0,0,220,190),Ut.setScissorTest(!1),Ut.setViewport(0,0,innerWidth,innerHeight),ma(r),e!==Pe.roll){let p=(0,qs.look)(e);p?.map.dispose(),p?.end.dispose()}return zi[e]=n}function dl(){let e=!Mi();ka("Rolls",`<p>${e?"You found every roll there is!":`${Pe.own.length} of ${Wt.ROLLS.length} found. The rest are hiding in mystery chests. All of them crush the same.`}</p><div class="list">${Wt.ROLLS.map(n=>Pe.own.includes(n.id)?`<button data-roll="${n.id}" class="${Pe.roll===n.id?"on":"own"}"><span></span>${n.name}<b>${Pe.roll===n.id?"Rolling":"Use"}</b></button>`:`<div class="t${n.tier}" aria-label="Not found yet"><i>?</i>${Wt.TIERS[n.tier][0]}</div>`).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"rolls"),ki=[];for(let n of de("in").querySelectorAll("[data-roll]")){let t=n.dataset.roll,a=()=>n.firstChild.replaceWith(Na(t));zi[t]?a():ki.push(a)}}function lh(){let e=Math.max(1,Pe.lv-199),n=Object.values(Pe.stars).reduce((t,a)=>t+a,0);ka("Levels",`<p>${n} ${n===1?"star":"stars"} so far. New levels never run out!</p><div class="grid">${Array.from({length:Pe.lv-e+1},(t,a)=>Pe.lv-a).map(t=>{let a=Pe.stars[t]??0;return`<button data-lv="${t}" class="btn ${t===Mn?"orange on":a===3?"yellow":""}" aria-label="Level ${t}, ${a} stars">${t}<span class="pips">${[0,1,2].map(r=>`<i class="${r<a?"on":""}"></i>`).join("")}</span></button>`}).join("")}</div><div class="row"><button class="btn green main" data-a="close">Done</button></div>`,"levels")}function ul(e){let n=de("fade");n.classList.add("on"),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}function pl(e,n){Fe.unlock(),Fe.tap(),e==="double"?oh(n):e==="again"?Vs(Hr):e==="chest"?fl():e==="close"?(sn!=="levels"&&Oa(),Hr()):e==="next"&&Vs(()=>zr(Mn+1))}de("sheet").addEventListener("click",e=>{let n=e.target.closest("button");if(!n)return;if(n.id==="box")return La?.();if(n.dataset.a)return pl(n.dataset.a,n);if(n.dataset.lv){Fe.tap(),ul(()=>zr(+n.dataset.lv));return}let t=Wt.ROLLS.find(r=>r.id===n.dataset.roll);if(!t||!Pe.own.includes(t.id))return;Fe.tap(),Pe.roll=t.id,Yn(),Oa(),Ba();let a=de("in").scrollTop;dl(),de("sheet").style.animation="none",de("in").scrollTop=a});var hl=()=>{de("tune").innerHTML=Dn[Pe.music?"music":"noMusic"],de("tune").setAttribute("aria-pressed",!!Pe.music)};de("tune").onclick=()=>{Fe.unlock(),Fe.tap(),Pe.music=Pe.music?0:1,Yn(),hl()};de("rolls").onclick=()=>{Fe.unlock(),Fe.tap(),Bn(""),dl()};de("levels").onclick=()=>{Fe.unlock(),Fe.tap(),Bn(""),lh()};addEventListener("keydown",e=>{if(e.key==="Escape"&&sn&&sn!=="result"&&pl("close"),(e.key==="Enter"||e.key===" ")&&!e.repeat){if(e.target.closest?.("button"))return;Ct==="ready"&&!sn?(Fe.unlock(),el()):de("sheet").querySelector(".main")?.click()}});var Ma=0,Fi=0,Sa=0;function Xr(e,n){Nt+=e,st.tick?.(Nt);let t=ht.aspect>1,a=b.R,r=b.phase==="fly",o=b.phase==="deck"||b.phase==="over",s=sn==="rolls"||sn==="chest";Ce.set(b.d<=Ve.len?(Ve.mid(b.d+16)-Ve.mid(b.d))/16:0,b.d<=Ve.len?(Ve.line(Math.min(Ve.len,b.d+90))-Ve.line(b.d))/Math.min(90,Math.max(1,Ve.len-b.d))*.9:-.08,-1).normalize(),r&&(Ce.y=qt(b.vy/b.v,-.35,.1)),ii.lerp(Ce.normalize(),n?1:1-Math.exp(-(r?2.4:4.5)*e)).normalize(),Sa+=((Ve.stepped(b.d+60)||Ve.stepped(b.d)?1:0)-Sa)*(n?1:1-Math.exp(-1.5*e));let c=Sa*.7*(Ve.line(Math.min(Ve.len,b.d))+a-Je.y)*(b.d<=Ve.len?1:0),p=o&&b.left!=null?qt((125-b.left)/95,0,1):0;zn+=((b.burst?.3:b.tease?1:p*.2)-zn)*(1-Math.exp(-3.2*e)),ba+=((b.burst?1:b.tease?1.57:p?.2+p*(t?.7:.5):b.phase==="over"?.7:r?.42:o?.2:0)-ba)*(1-Math.exp(-(b.tease?3.6:p?2.4:1.6)*e));let g=ba+(Ct==="ready"?Math.sin(Nt*.4)*.2+(s?.95:0):0);Fi=n?0:Fi+((b.tease&&!b.burst?ml(1-b.left/9):0)-Fi)*(1-Math.exp(-4*e));let x=((t?8.5:11)+a*(t?3.8:4.6))*(1+zn*(t?.15:.4)),C=((t?3.6:5)+a*(t?1.7:2.1))*(1-zn*.72);He.copy(ii).multiplyScalar(-x*(s?t?.95:1.15:1)).applyAxisAngle(xi,g),He.y+=C*(1+.3*Sa),He.add(Je),He.y+=c,He.z-=zn*(b.edge+(b.miss??1)),n?vn.copy(He):(vn.x+=(He.x-vn.x)*(1-Math.exp(-9*e)),vn.y+=(He.y-vn.y)*(1-Math.exp(-14*e)),vn.z=He.z);let _=Ve.y(vn.x,-vn.z);if(_!=null&&vn.y<_+1.6&&(vn.y=_+1.6),ni.copy(Je),ni.y+=c,ni.addScaledVector(ii,s?0:t?16-p*7:18-p*12),zn>.001&&ni.lerp(Ce.set(Je.x,Je.y+(t?1:-1.5)*(1-Fi),Je.z-b.edge-(b.miss??1)/2),zn),ni.y+=s?t?-a*1.1:-a*2.7:t?.4:0,Ct==="ready"&&!s&&(ni.y-=t?innerHeight<520?3:1.2:1),ht.position.copy(vn),ht.lookAt(ni),vt>.01){vt*=Math.exp(-6*e);let u=Math.min(1,vt)*.4;ht.position.x+=u*Math.sin(Nt*47+1),ht.position.y+=u*Math.sin(Nt*58)}ht.position.y-=Or(Pa,0,24,.42,e),ht.rotateZ(qt(-b.steer*.035-(b.phase==="run"?b.n.x*.12:0),-.12,.12));let w=54+qt(b.v-20,0,45)*.4+(b.boost&&b.v>45?9:0);yr+=(w-yr)*(n?1:1-Math.exp(-3*e));let T=Math.tan(yr*Math.PI/360);ht.fov=2*Math.atan(ht.aspect<1?Math.min(T*1.3,T/ht.aspect*.8):ht.aspect>2.2?T*.86:T),ht.fov=2*Math.atan(Math.tan(ht.fov/2)*(1-.55*Fi))*180/Math.PI;let P=0;Ct==="ready"&&!s&&!de("home").hidden?(ht.clearViewOffset(),ht.updateMatrixWorld(),He.copy(Je),He.y-=a,He.project(ht),P=qt(((1-He.y)/2*innerHeight+14-de("home").getBoundingClientRect().top)/innerHeight,0,.3)):(Ct==="ready"||Ct==="end")&&sn&&(ht.clearViewOffset(),ht.updateMatrixWorld(),He.copy(Je).project(ht),P=qt(((1-He.y)/2*innerHeight-Math.max(innerHeight*.14,(de("sheet").offsetTop+24)/2))/innerHeight,0,.55)),Ma+=(P-Ma)*(n?1:1-Math.exp(-5*e)),Ma>.001?ht.setViewOffset(innerWidth,innerHeight,0,Ma*innerHeight,innerWidth,innerHeight):ht.clearViewOffset(),ht.updateProjectionMatrix(),Ys.position.copy(ht.position),un.target.position.copy(Je).addScaledVector(ii,8),un.position.copy(un.target.position).add(Ce.set(...st.K.sunP).normalize().multiplyScalar(90)),de("streak").style.opacity=Ct==="run"?qt((b.v-42)/26,0,.7):0}var ml=e=>(e=qt(e,0,1),e*e*(3-2*e)),vi={p:Et(),axis:Et(),fwd:Et(),R:1,W:1},ks=[0,1].map(()=>({p:Et(),axis:Et(),fwd:Et(),R:1,W:1}));function qr(e){let n=b.R,t=b.W;fn.set(b.n.x,b.n.y,b.n.z),b.ground||fn.set(b.n.x*.3,1,0).normalize(),Cr.set(qt(b.vx/Math.max(12,b.v),-.5,.5)*.7+Ve.turn(b.d),0,-1).normalize(),mt.crossVectors(Cr,fn).normalize(),Ce.copy(fn),He.crossVectors(mt,Ce).normalize(),Lr.makeBasis(mt,Ce,He),Fn.setFromRotationMatrix(Lr),e?Bt.quaternion.slerp(Fn,1-Math.exp(-16*e)):Bt.quaternion.copy(Fn);let a=qt(Or(Xi,0,30,.4,e),-.05,.07);Bt.position.copy(Je).addScaledVector(fn,qt(Ra.x,-.1,1)-n*a),Bt.scale.set(t*(1+a*.6),n*(1-a),n*(1+a*.5)),Bt.userData.spin.rotation.x=-b.spin+(e&&b.phase!=="over"?b.v/n*(Yt.STEP-ai):0),vi.p.copy(Je).addScaledVector(fn,Math.max(0,Ra.x)),vi.axis.copy(mt),vi.fwd.copy(He).negate(),vi.R=n,vi.W=t;let r=b.d>Ve.len-230,o=Nt-Br<.34?Math.sin((Nt-Br)/.34*Math.PI):0;b.twins.forEach((c,p)=>{let g=Da[p];if(g.visible=b.twin>.03,!g.visible)return;let x=ks[p],C=.4+.6*b.twin;x.p.set(Je.x+c.x-b.x,Je.y+c.y-b.y,Je.z),Ce.set(c.n.x,c.n.y,c.n.z),x.axis.crossVectors(Cr,Ce).normalize(),He.crossVectors(x.axis,Ce).normalize(),x.fwd.copy(He).negate(),x.R=n,x.W=t,Fn.setFromRotationMatrix(Lr.makeBasis(x.axis,Ce,He)),e?g.quaternion.slerp(Fn,1-Math.exp(-16*e)):g.quaternion.copy(Fn),g.position.copy(x.p),g.scale.copy(Bt.scale).multiplyScalar(C),g.userData.spin.rotation.x=Bt.userData.spin.rotation.x}),eh(e);for(let c of Ln){let p=c.userData.c;if(p.state===0){let g=p.d-b.d;c.visible=p.ramp?g<300&&g>-34:r&&g>-30,c.castShadow=g<60,p.far&&c.visible&&(p.far=!1,xn.setMatrixAt(p.i,kp),xn.instanceMatrix.needsUpdate=!0),(p.move||p.up||p.pull)&&c.visible&&Qs(c,p),o>0&&c.visible&&g>0&&g<34&&!c.userData.cap?(p.up=o*(1-g/40)*1.1,c.position.y+=p.up,c.rotateZ(p.up*(p.i%2?.16:-.16))):p.up=0,g>0&&g<p.ed+n+1.4&&e&&!c.userData.cap&&Kp(p)&&(gi(c,Vi(p)),On.add(c))}else p.state===1&&c.visible&&c.position.z>ht.position.z+12&&(c.visible=!1,On.delete(c),Ui(c));p.sign&&(p.sign.visible=p.state===0&&c.visible&&p.d>b.d&&p.d-b.d<170,p.sign.position.x=p.x)}b.loot.forEach((c,p)=>{En.position.set(c.x,c.y,-c.d),En.rotation.set(0,Nt*3+p*.35,0),En.scale.setScalar(c.got?0:1),En.updateMatrix(),st.coins.setMatrixAt(p,En.matrix)}),b.loot.length||(st.coins.visible=!1),st.coins.instanceMatrix.needsUpdate=!0;for(let c of st.signs)c.material.color.set(b.might>=c.userData.need||c.userData.wall?.sure?8257370:16729139);for(let c of b.walls)c.state||(c.sign.visible=c.d-b.d<170&&c.d>b.d);let s=0;if(e)for(let c of On){let p=c.userData,g=p.c;if(g.state>1){On.delete(c);continue}if(!p.out){let x=Ps(c,g.by?ks[g.by>0?1:0]:vi,e);g.state===1&&(Zp(g,x),g.by||(s=Math.max(s,(.14+g.K.h*.13+Ia(g)*.5)*(g.ramp?1:.6)*ml(1-(Math.abs(x)-g.ed*.6)/(g.ed*.4+2)))))}if((p.slam>0?Ds(c,e)&&p.out:p.out)&&(On.delete(c),g.state===1&&(c.castShadow=!1,Math.random()<.1&&!Ia(g)&&c.visible))){let x=Math.random()<.5?1:-1;Wn.push({m:c,c:g,v:Et(x*(6+Math.random()*4),8+Math.random()*4,-b.v*.6),w:Et(6+Math.random()*5,$e(3),$e(5)),hits:1,burn:0})}}Or(Ra,s,55,.6,e);for(let c=Wn.length-1;c>=0;c--){let p=Wn[c],g=p.m;if(!g.userData.cap){Wn.splice(c,1);continue}p.v.y-=25*e,g.position.addScaledVector(p.v,e);let x=p.w.length()*e;x>1e-5&&g.quaternion.premultiply(Fn.setFromAxisAngle(Ce.copy(p.w).normalize(),x));let C=Ve.y(g.position.x,-g.position.z);if(!b.burst&&p.v.z<0&&-g.position.z>Ve.boss-1.5&&-g.position.z<Ve.boss+7&&Math.abs(g.position.x-Ve.endX)<8&&g.position.y<Ve.deckY+16&&(g.position.z=1.5-Ve.boss,p.v.z*=-.35,p.v.x+=$e(5),b.clang||(b.clang=!0,Fe.clang()),ze.spark(g.position,10,12,Et(0,3,6))),C!=null&&g.position.y<C+.5&&g.position.y>C-7&&p.v.y<0){g.position.y=C+.5,p.hits++;let _=-p.v.y;if(p.v.y*=-.34,p.v.x*=.7,p.v.z*=.72,p.w.multiplyScalar(.62),_>5&&(Ar(g,.5),ze.spark(g.position,7,9,Ce.copy(p.v).multiplyScalar(.5)),p.blow&&p.hits===1&&(p.burn=1.8,Fe.bang(.55),ze.fire(He.copy(g.position),Ce.copy(p.v).multiplyScalar(.5).clone(),.9),p.v.y+=9)),_<2.5){Wn.splice(c,1);continue}}p.burn>0&&e&&(p.burn-=e,Math.random()<.8&&ze.puff(Ce.copy(g.position).add(He.set($e(1),.6,$e(1))),He.set($e(1),4,0).addScaledVector(p.v,.3),.5,1.3,2.4,16752682,{to:11545096,add:1,up:6}),Math.random()<.6&&ze.puff(Ce,He.set($e(1),5,0).addScaledVector(p.v,.2),1.2,1.1,3.5,3025706,{to:7828078,a:.5,up:3})),(g.position.z>ht.position.z+14||g.position.y<Ve.deckY-90||g.position.distanceToSquared(ht.position)<40+p.c.K.hl**2*5)&&(g.visible=!1,Wn.splice(c,1),Ui(g))}if(e&&b.ground&&b.phase==="run"&&b.v>10&&(Math.random()<.35&&ze.puff(Ce.copy(Je).addScaledVector(mt,(Math.random()<.5?-1:1)*t).addScaledVector(fn,-n+.3),He.set($e(2),1.6,-b.v*.25),.5,.6,1.8,Wr(12167310),{a:.28}),Math.abs(b.steer)>.6&&Math.random()<.5&&ze.spark(Ce.copy(Je).addScaledVector(mt,-Math.sign(b.steer)*t).addScaledVector(fn,-n+.1),2,7,He.set(0,2,-b.v*.4))),e&&b.phase==="run"&&b.ground&&Ve.own(b.d).k==="water"&&b.d>Ve.own(b.d).a+10&&b.d<Ve.own(b.d).b-15)for(let c of[-1,1])ze.puff(Ce.copy(Je).addScaledVector(mt,c*t*(.7+Math.random()*.4)).addScaledVector(fn,-n+.4),He.copy(mt).multiplyScalar(c*(4+Math.random()*7)).add(Hn.set(0,3+Math.random()*4,-b.v*.55)),.5,.7,2.6,Math.random()<.5?16777215:10479871,{a:.5}),Math.random()<.5&&ze.junk("blob",Ce,He.multiplyScalar(1.3),1.5,12579583,.35+Math.random()*.5);if(e&&b.boost&&b.fury>.4&&b.v>30&&b.phase!=="over")for(let c of[-1,1])ze.puff(Ce.copy(Je).addScaledVector(mt,c*t*1.05).addScaledVector(He,n*.5),Hn.set(c*2+$e(1.5),$e(1.5)+1,-b.v*.55),.32,n*.55*b.fury,n*.5*b.fury,Math.random()<.6?16734736:16752688,{to:11739146,add:.8,a:.7}),Math.random()<.5&&ze.spark(Ce,1,8,Hn);if(e&&Pe.roll==="lava"&&Math.random()<.8&&ze.puff(Ce.copy(Je).addScaledVector(mt,$e(t)).addScaledVector(fn,$e(n)),He.set($e(1),2,-b.v*.4),.6,1,1.6,16747038,{to:10492932,add:1,up:5}),nh(e),jp(e),Cn.update(e),e)for(let c of Ln){let p=c.userData.c;if(p.kind==="police"&&!p.state&&c.visible&&p.d-b.d<110&&(Nt>Ur&&(Ur=Nt+4,Fe.siren()),Math.random()<.16)){let g=Math.random()<.5?-1:1;ze.puff(Ce.set(p.x+g*.4,p.y+1.8,-p.d),He.set(0,.5,-p.go*b.vmax*.36||0),.16,1.5,2,g<0?16719920:3174655,{add:1,a:.9})}}ze.update(e,Ve,ht.position),Ut.render(Lt,ht)}function ch(e){let n=Op.read();if(Ct==="ready"&&(b.R+=((0,ri.radius)(b.tons,b.big)-b.R)*Math.min(1,e*10),b.W=b.R*b.wide,b.y=Ve.y(b.x,b.d)+b.R/b.n.y,qi.set(b.x,b.y,-b.d)),Ct==="run"||Ct==="end")for(ai+=e;ai>=Yt.STEP;){ai-=Yt.STEP,qi.set(b.x,b.y,-b.d),b.step(zs?zs(b):n);for(let t of b.events)ih(t);b.events.length=0}if(b.phase==="over"&&Ct==="run"&&(Zs+=e)>(b.burst?1.5:b.near?1:1.3)&&rh(),Aa+=(b.tons-Aa)*Math.min(1,e*9),Xn(de("tn"),Math.round(Aa)),Ct==="run"){if(Xn(de("purse"),yn(Pe.coins+b.coins)),Xn(de("cb"),b.combo>2?b.combo+" streak!":`${b.crushed} of ${b.total}`),b.crushed!==wa){wa=b.crushed;let t=de("tb").firstChild,a=wa/b.total;t.firstChild.style.display="",t.firstChild.style.width=Math.min(100,a*100)+"%",t.querySelectorAll("s").forEach((r,o)=>{a>=[.25,.55,.8][o]&&r.classList.add("on")})}}else Xn(de("cb"),Ct==="ready"?Ve.L.name||pn.WORLDS[Ve.L.world]:"");Fe.music(Ve.L.world,sn==="result"?"done":Ct!=="run"?"home":b.tease?"tease":b.left!=null||b.phase==="over"?"end":"run",!!Pe.music,(0,pn.worldOf)(sn==="result"&&b.result?.stars?Mn+1:Mn)),Fe.roll(Math.abs(b.v),b.ground,b.R,1,Ct==="run"&&b.phase!=="over",b.left!=null)}var zs=null,Fa=0,Oi=0,Bi=Math.min(2,devicePixelRatio||1);function fh(e){ch(e),Je.set(b.x,b.y,-b.d),Ct!=="ready"&&Je.lerpVectors(qi,Ce.copy(Je),ai/Yt.STEP),Xr(e),qr(e)}function Yr(e){if(Wi)return;requestAnimationFrame(Yr);let n=(e-Fa)/1e3;Fa=e;let t=qt(n,0,.05);t<=0||(ki.length&&(Oi=0,sn==="rolls"?ki.shift()():ki=[]),n>1/42&&n<.3?++Oi>50&&Bi>1&&(Bi=Math.max(1,Bi-.25),Oi=0,Ut.setPixelRatio(Bi)):Oi>0&&(Oi-=.5),fh(t))}function $r(){let e=innerWidth||1,n=innerHeight||1;Ut.setPixelRatio(Bi),Ut.setSize(e,n,!1),ht.aspect=e/n,ht.updateProjectionMatrix(),b&&(Xr(0,!0),qr(0))}function gl(e){e!==Wi&&(Wi=e,Fe.setPaused(e),cs(e),e?Yn():(Fa=performance.now(),requestAnimationFrame(Yr)))}async function dh(){let e=de("tons"),n=e.className,t=de("cheer"),a=de("hint").innerHTML,r=performance.now(),o=()=>new Promise(x=>{let C=setTimeout(x,80);requestAnimationFrame(()=>{clearTimeout(C),x()})});e.className="",de("streak").style.opacity=.5,fa(de("coins")),t.textContent="Boom!",t.className="go",await o(),await o(),Na(Pe.roll);let s=de("sheet"),c=["roll","levels"].map(x=>`<span>${Dn[x]}9</span>`).join("");s.innerHTML=`<h2 class="ribbon">Level 1</h2><div id="in"><button id="box" class="open t2" style="position:absolute;top:0"><i class="rays"></i>${hi}<span class="out"></span></button><div class="stars"><i class="on"></i><i class="on"></i><i></i></div>${Pi(60,100)}<p class="count">60%</p><p class="chips">${c}<span class="miss">9</span></p><p class="pay"><i class="coin"></i><b>99</b></p><div class="row"><button class="btn">Again</button><button class="btn green main">Next</button></div></div>`;for(let x of s.querySelectorAll("i,s,.main"))x.style.animationDelay="0s";de("box").lastChild.append(zi[Pe.roll]),s.hidden=!1,de("pw").hidden=!1,de("pw").style.setProperty("--c","#ff7a00"),de("pw").firstElementChild.innerHTML=la("fire"),ca(18);for(let x of de("party").children)x.style.animationDelay="-.6s";let p=de("tb").querySelector("i"),g=e.querySelectorAll("s");p.style.display="",p.style.width="2%",await o(),await o(),p.style.width="35%",g[0].classList.add("on"),Xn(de("cb"),"8 streak!"),t.className="bad go";for(let x=0;x<14||performance.now()-r<350;x++){if(await o(),x===5){p.style.width="90%";for(let C of g)C.classList.add("on");t.className="mult go"}x===7&&(t.textContent="3 inches short!",t.className="bad long go"),x===10&&(t.className="long go"),Bt.userData.reach(x,b.R),de("pw").lastElementChild.firstElementChild.style.transform=`scaleX(${1-x/15})`}de("pw").hidden=!0,s.hidden=!0,s.textContent="",de("party").textContent="",t.className="",t.textContent="",de("coins").classList.remove("bump"),de("streak").style.opacity=0,de("tb").innerHTML=Pi(0,b.total),Xn(de("cb"),pn.WORLDS[Ve.L.world]),e.className=n,de("hint").innerHTML=a}rn.onPause(()=>gl(!0));rn.onResume(()=>gl(!1));Fe.setEnabled(rn.audioOn());rn.onAudio(e=>Fe.setEnabled(e));addEventListener("resize",$r);$r();Ut.setClearColor(11130588);Ut.clear();rn.firstFrame();Promise.all([rn.load(),document.fonts.load("40px Stencil").catch(()=>0),document.fonts.load("40px Lilita").catch(()=>0)]).then(async([e])=>{Pe={...Pe,...e,stars:{...e.stars},own:e.own?.length?e.own:["steel"]};let n=Pe.t?Math.min(8,(Date.now()-Pe.t)/36e5):0,t=Math.floor(n*(20+Math.min(20,Pe.lv)));delete Pe.up,(0,Xs.paintAll)(),hl(),Fe.prepare(),ze=Is(Lt),Cn=Us(Lt),Oa(),zr(Pe.lv),$r(),n>.25&&t>0&&(Pe.coins+=t,Yn(),Ba(),cl(),Bn(`Your scrapyard earned ${yn(t)} coins`,"It keeps working while you are away")),await dh(),Fa=performance.now(),Wi||requestAnimationFrame(Yr),de("loading").remove(),rn.ready()});de("rolls").innerHTML=`${Dn.roll}Rolls`;de("levels").innerHTML=`${Dn.levels}Levels`;de("swipe").innerHTML=Dn.hand;})();
