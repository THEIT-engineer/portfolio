/* =====================================================================
   Shaders GLSL de la scène spatiale
   ===================================================================== */

/* Bruit simplex 3D (Ashima Arts / Stefan Gustavson, licence MIT) + fbm */
export const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){
  float f=0.0; float a=0.5;
  for(int i=0;i<5;i++){ f+=a*snoise(p); p*=2.02; a*=0.5; }
  return f;
}
`;

/* ---------------------------------------------------------------- Étoiles */
export const STAR_VERT = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.72 + 0.28 * sin(uTime * (0.5 + aPhase * 1.6) + aPhase * 6.2831);
  vAlpha = tw;
  vColor = aColor;
  gl_PointSize = aSize * uPixelRatio * (0.85 + 0.15 * tw);
}
`;

export const STAR_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.5, 0.0, d);
  float a = pow(core, 2.2);
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;

/* Poussière galactique : très grands points diffus, à peine visibles */
export const DUST_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a = a * a * 0.05;
  gl_FragColor = vec4(vColor, a);
}
`;

/* ---------------------------------------------------------------- Planètes */
export const PLANET_VERT = /* glsl */ `
varying vec3 vObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main(){
  vObj = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const PLANET_FRAG = /* glsl */ `
uniform float uTime;
uniform float uSeed;
uniform float uGas;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
uniform vec3 uAtmo;
uniform float uGlow;
varying vec3 vObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
${NOISE}
void main(){
  vec3 n = vObj;
  vec3 col;
  if (uGas > 0.5) {
    // Géante gazeuse : bandes de latitude déformées par turbulence
    float warp = fbm(n * vec3(2.2, 7.0, 2.2) + vec3(uSeed, uTime * 0.015, 0.0));
    float band = n.y * 7.0 + warp * 1.6;
    float t = 0.5 + 0.5 * sin(band * 2.2 + uSeed);
    float t2 = 0.5 + 0.5 * sin(band * 5.3 + uSeed * 2.0);
    col = mix(uC, uB, t);
    col = mix(col, uA, smoothstep(0.55, 1.0, t2) * 0.55);
    float storm = smoothstep(0.62, 0.9, fbm(n * 3.0 + uSeed * 3.1));
    col = mix(col, uA, storm * 0.35);
  } else {
    // Planète rocheuse : continents, reliefs et cratères doux
    float f = fbm(n * 2.6 + uSeed);
    float d = fbm(n * 9.0 + uSeed * 2.3);
    col = mix(uC, uB, smoothstep(-0.25, 0.25, f));
    col = mix(col, uA, smoothstep(0.28, 0.55, f + d * 0.25));
    col *= 0.82 + 0.28 * d;
  }

  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(-vWorldPos);              // l'étoile est à l'origine
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndl = dot(N, L);
  float diff = smoothstep(-0.12, 1.0, ndl);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 lit = col * (0.035 + diff * 1.2);
  // Diffusion atmosphérique sur le limbe éclairé
  lit += uAtmo * fres * (0.12 + diff * 0.95) * (0.9 + uGlow);
  // Liseré du terminateur
  lit += uAtmo * smoothstep(0.25, 0.0, abs(ndl)) * 0.06;
  gl_FragColor = vec4(lit, 1.0);
}
`;

export const ATMO_VERT = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const ATMO_FRAG = /* glsl */ `
uniform vec3 uAtmo;
uniform float uGlow;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
void main(){
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(-vWorldPos);
  float rim = pow(clamp(1.0 + dot(N, V), 0.0, 1.0), 3.5);
  float light = smoothstep(-0.35, 0.7, dot(N, L));
  float a = rim * (0.15 + light * 0.85) * (0.85 + uGlow * 0.8);
  gl_FragColor = vec4(uAtmo * a, a);
}
`;

/* ---------------------------------------------------------------- Anneaux */
export const RING_VERT = /* glsl */ `
varying vec3 vLocal;
varying vec3 vWorldPos;
void main(){
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const RING_FRAG = /* glsl */ `
uniform float uInner;
uniform float uOuter;
uniform vec3 uColor;
uniform vec3 uPlanet;
uniform float uPlanetR;
varying vec3 vLocal;
varying vec3 vWorldPos;
float hash(float n){ return fract(sin(n) * 43758.5453); }
void main(){
  float r = (length(vLocal.xy) - uInner) / (uOuter - uInner);
  if (r < 0.0 || r > 1.0) discard;
  float bands = 0.55 + 0.45 * sin(r * 70.0) * sin(r * 23.0 + 1.3);
  float gaps = smoothstep(0.30, 0.33, r) * (1.0 - smoothstep(0.36, 0.39, r)) ;
  float a = bands * smoothstep(0.0, 0.08, r) * (1.0 - smoothstep(0.86, 1.0, r));
  a *= 1.0 - gaps * 0.85;
  // Ombre de la planète sur les anneaux
  vec3 toSun = normalize(-vWorldPos);
  vec3 rel = vWorldPos - uPlanet;
  float proj = dot(rel, toSun);
  float distAxis = length(rel - toSun * proj);
  float shadow = (proj < 0.0) ? smoothstep(uPlanetR * 0.92, uPlanetR * 1.05, distAxis) : 1.0;
  vec3 col = uColor * (0.25 + 0.75 * shadow);
  gl_FragColor = vec4(col, a * 0.55 * (0.35 + 0.65 * shadow));
}
`;

/* ---------------------------------------------------------------- Étoile centrale */
export const SUN_FRAG = /* glsl */ `
uniform float uTime;
varying vec3 vObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
${NOISE}
void main(){
  vec3 n = vObj;
  float g = fbm(n * 4.0 + vec3(0.0, uTime * 0.06, uTime * 0.04));
  float g2 = fbm(n * 11.0 - vec3(uTime * 0.05));
  vec3 hot = vec3(1.0, 1.0, 1.0);
  vec3 mid = vec3(0.62, 0.82, 1.0);
  vec3 cool = vec3(0.32, 0.5, 1.0);
  vec3 col = mix(cool, mid, smoothstep(-0.4, 0.3, g));
  col = mix(col, hot, smoothstep(0.1, 0.6, g + g2 * 0.35));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float limb = pow(max(dot(normalize(vWorldNormal), V), 0.0), 0.45);
  gl_FragColor = vec4(col * (0.75 + 0.6 * limb), 1.0);
}
`;

/* Halo (billboard) : dégradé radial additif */
export const GLOW_VERT = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const GLOW_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uIntensity;
uniform float uPower;
varying vec2 vUv;
void main(){
  float d = length(vUv - 0.5) * 2.0;
  float a = pow(max(1.0 - d, 0.0), uPower) * uIntensity;
  gl_FragColor = vec4(uColor * a, a);
}
`;
