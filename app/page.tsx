'use client';

import { useEffect, useRef, useState, type PointerEvent as RPE } from 'react';
import * as THREE from 'three';
import { Space_Grotesk, Inter } from 'next/font/google';

const display = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--fg' });
const body = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--fb' });

/* ---------------- Data ---------------- */
const stack = ['WordPress', 'React', 'Next.js', 'TypeScript', 'PHP', 'Tailwind', 'Figma', 'WooCommerce', 'GraphQL', 'NetSuite', 'Core Web Vitals', 'Docker'];

const groups = [
  { n: 'Frontend', t: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Bootstrap', 'Tailwind CSS'] },
  { n: 'WordPress', t: ['Custom Themes', 'Gutenberg', 'Plugins', 'WooCommerce', 'REST API'] },
  { n: 'Backend', t: ['PHP', 'MySQL', 'GraphQL', 'Boomi', 'NetSuite ERP'] },
  { n: 'Design', t: ['Figma', 'Photoshop', 'Canva', 'Wireframing', 'Prototyping', 'Brand Identity'] },
  { n: 'SEO & Perf', t: ['Technical SEO', 'Schema', 'Core Web Vitals', 'PageSpeed', 'CDN'] },
  { n: 'DevOps', t: ['Git', 'GitHub', 'XAMPP', 'Laragon', 'Docker'] },
];

const jobs = [
  {
    d: 'Feb 2021 — Feb 2026', r: 'Senior Web Developer', c: 'Hathority LLC · Hyderabad',
    p: 'Created the brand identity and corporate website, led UI/UX on client projects, built custom WordPress themes, wired PHP/Boomi-to-NetSuite form integrations and owned technical SEO.',
    k: ['Brand identity', 'UI/UX lead', 'Custom themes', 'Boomi → NetSuite', 'Technical SEO'],
  },
  {
    d: 'Jan 2016 — Sep 2020', r: 'Web Designer', c: 'Y-Axis Solutions · Hyderabad',
    p: 'Designed landing pages and custom WordPress sites for immigration, education and finance clients, implemented SEO and produced marketing creatives.',
    k: ['Landing pages', 'WordPress', 'SEO', 'Marketing creatives'],
  },
];

const flow: [string, string][] = [
  ['Discovery', 'Requirement gathering, goals and audience.'],
  ['Design', 'Wireframes, prototypes and UI in Figma.'],
  ['Build', 'Custom themes, blocks and integrations.'],
  ['Launch', 'QA, staging and production release.'],
  ['Growth', 'SEO, Core Web Vitals and iteration.'],
];

const projects: [string, string, string, string][] = [
  ['Trivas Neuron', 'Healthcare', 'Responsive clinic site for rehab and therapy services', 'https://trivasneuron.in/'],
  ['Global Future Immigration', 'Immigration', 'Consultancy site with U.S. visa service pages', 'https://globalfutureimmigration.com/'],
  ['Alpha Minds EQ', 'Education', 'Conversion-focused webinar signup with countdown timer', 'https://alphamindseq.com/free-webinar/'],
  ['JVL Papers', 'Manufacturing', 'Custom WordPress theme, no Elementor, with product pages', 'https://jvlpapers.com/'],
  ['Northfield Schools', 'Education', 'School site with custom CMS for content and admissions', 'https://northfieldschools.in/'],
  ['Northfield Admissions', 'Education', 'Admissions landing page with enquiry forms and grade selection', 'https://northfieldschools.adliftdigital.com/lp/nfis/'],
  ['VR Cybernauts', 'Education', 'Full UI/UX and WordPress build with courses and batches', 'https://vrcybernauts.com/'],
  ['Hathority', 'Enterprise & IT', 'Brand identity and corporate WordPress site, 90+ PageSpeed', 'https://hathority.com/'],
  ['Dhruvanth Forex', 'Finance', 'Lead-gen platform for NRI and forex clients', 'https://dhruvanthforex.com/'],
  ['Xadelit', 'Enterprise & IT', 'IT services website with conversion-focused design', 'https://xadelit.com/'],
  ['Access Networks', 'Enterprise & IT', 'Network solutions site with multi-device layout', 'https://accessnetworks.com/'],
  ['Naroda Bank', 'Finance', 'Banking portal with accessible, WCAG-compliant design', 'https://naroda.bank.in/'],
  ['Fly High Logistics', 'Logistics', 'Freight platform with cargo tracking and delivery management', 'https://flyhighlogistics.com/'],
  ['Creekside International', 'Education', 'International school site with enrollment and bilingual UI', 'https://creekside.edu.in/'],
  ['Shiksha Tarang', 'Education', 'Multilingual EdTech platform with courses and dashboards', 'https://shikshatarang.com/'],
  ['Anisan Ads', 'Marketing', 'Performance agency site with animated hero sections', 'https://anisanads.com/'],
  ['Adlift Digital', 'Marketing', 'Digital growth agency site with campaigns and case studies', 'https://adliftdigital.com/'],
  ['MS Life', 'Manufacturing', 'Steel products site for TMT bars and plant technology', 'https://mslife.com/'],
  ['AS Enterprises', 'Enterprise & IT', 'Business solutions site with service-focused content', 'https://the-as-enterprises.in/'],
  ['Little Tortos', 'Lifestyle', 'Platform for kids’ sports, activities and skill development', 'https://littletortos.com/'],
  ['SRD Infotek', 'Enterprise & IT', 'IT services site with structured service pages', 'https://www.srdinfotek.com/'],
  ['Modulyn Interiors', 'Lifestyle', 'Interior design studio site with a curated portfolio', 'https://modulyninteriors.com/'],
];

const hue: Record<string, number> = {
  Healthcare: 168, Immigration: 215, Education: 262, Manufacturing: 28, 'Enterprise & IT': 200,
  Finance: 145, Logistics: 12, Marketing: 330, Lifestyle: 45,
};

const certs: [string, string, string][] = [
  ['Google Analytics 4', 'Google', '2024'],
  ['Yoast SEO Specialist', 'Yoast', '2023'],
  ['Content Marketing', 'HubSpot Academy', '2023'],
  ['JavaScript Algorithms', 'freeCodeCamp', '2023'],
  ['Responsive Web Design', 'freeCodeCamp', '2022'],
  ['WordPress Developer', 'LinkedIn Learning', '2022'],
];

const quotes: [string, string][] = [
  ['Karthik delivered our full corporate identity and a custom WordPress theme our non-technical team manages with ease — and it scores above 90 on PageSpeed.', 'Hathority LLC'],
  ['A conversion-focused WordPress platform plus technical SEO that lifted our local search rankings.', 'Dhruvanth Forex'],
  ['A custom-built site and four years of ongoing maintenance and SEO support.', 'Xadelit'],
];

const cats = ['All', ...Array.from(new Set(projects.map((p) => p[1])))];
const tags = groups.flatMap((g, gi) => g.t.map((t) => ({ t, gi })));
const initials = (n: string) => n.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join('');

/* ---------------- GLSL ---------------- */
const noise = `vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 m289(vec4 x){return x-floor(x*(1./289.))*289.;}vec4 perm(vec4 x){return m289(((x*34.)+1.)*x);}vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=m289(i);
vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

const blobVert = noise + `uniform float uT,uAmp,uPulse;uniform vec2 uMouse;varying vec3 vN;varying vec3 vV;varying float vD;
void main(){vec3 p=position;float n=sn(p*1.1+uT*.25)+.5*sn(p*2.4-uT*.35);float m=dot(normalize(p.xy+.0001),uMouse)*.25;
float d=n*(uAmp+uPulse*.5)+m*length(uMouse);vD=d;p+=normal*d;vec4 mv=modelViewMatrix*vec4(p,1.);vV=-mv.xyz;vN=normalize(normalMatrix*(normal+vec3(n*.6)));gl_Position=projectionMatrix*mv;}`;

const blobFrag = `uniform float uT,uDark,uHue;varying vec3 vN;varying vec3 vV;varying float vD;
vec3 pal(float t){return .5+.5*cos(6.28318*(vec3(1.,1.,1.)*t+vec3(0.,.33,.67)+uHue));}
void main(){vec3 n=normalize(vN);vec3 v=normalize(vV);float f=pow(1.-max(dot(n,v),0.),2.2);
vec3 iri=pal(f*.9+vD*.8+uT*.04);vec3 base=mix(vec3(1.,.30,.18),vec3(.07,.07,.1),.55+.45*n.y);
vec3 c=mix(base,iri,f*1.1);c+=pow(max(dot(reflect(-v,n),normalize(vec3(.5,.8,.6))),0.),24.)*.9;
c=mix(c,c*1.15+.05,1.-uDark);gl_FragColor=vec4(c,1.);}`;

const partVert = `attribute float s;uniform float uT,uPR;varying float a;void main(){vec3 p=position;p.y+=sin(uT*.5+s*20.)*.15;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(1.+s*2.5)*uPR*(8./-mv.z);a=.3+.7*abs(sin(uT*.8+s*30.));gl_Position=projectionMatrix*mv;}`;
const partFrag = `uniform vec3 uC;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(uC,a*(1.-d*2.));}`;

/* ---------------- Small components ---------------- */
function Counter({ n }: { n: number }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const s = performance.now();
      const f = (now: number) => {
        const k = Math.min(1, (now - s) / 1600);
        setV(Math.round(n * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [n]);
  return <b ref={ref}>{v}</b>;
}

function tilt(e: RPE<HTMLAnchorElement>) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = e.currentTarget;
  const r = c.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-6px)`;
  c.style.setProperty('--mx', `${x * 100}%`);
  c.style.setProperty('--my', `${y * 100}%`);
}

/* ---------------- Page ---------------- */
export default function Page() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const curRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tqRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('All');
  const [activeGroup, setActiveGroup] = useState<number | null>(null);

  const shown = projects.filter((p) => filter === 'All' || p[1] === filter);

  /* Reveal on scroll (re-runs when the project grid changes) */
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  /* Cursor, magnetic buttons, nav state */
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cur = curRef.current!;
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      cur.classList.toggle('big', !!t?.closest('a,button,.grp'));
    };
    const loop = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    const onScroll = () => navRef.current?.classList.toggle('s', scrollY > 40);
    addEventListener('pointermove', move);
    addEventListener('pointerover', over);
    addEventListener('scroll', onScroll, { passive: true });

    const mags = Array.from(document.querySelectorAll<HTMLElement>('.mag'));
    const mm = (e: PointerEvent) => {
      if (reduce) return;
      const m = e.currentTarget as HTMLElement;
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const ml = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ''; };
    mags.forEach((m) => { m.addEventListener('pointermove', mm); m.addEventListener('pointerleave', ml); });

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      removeEventListener('pointerover', over);
      removeEventListener('scroll', onScroll);
      mags.forEach((m) => { m.removeEventListener('pointermove', mm); m.removeEventListener('pointerleave', ml); });
    };
  }, []);

  /* Skill sphere */
  useEffect(() => {
    const sph = sphereRef.current!;
    const els = tagRefs.current.filter(Boolean) as HTMLSpanElement[];
    const N = els.length;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pts = els.map((_, i) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
    let ax = 0.002, ay = 0.004, R = 0, raf = 0;
    let drag: { x: number; y: number } | null = null;
    const resize = () => { R = Math.min(sph.clientWidth, sph.clientHeight) * 0.4; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(sph);
    const down = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY }; sph.setPointerCapture(e.pointerId); };
    const mv = (e: PointerEvent) => {
      if (!drag) return;
      ay = (e.clientX - drag.x) * 0.0004; ax = -(e.clientY - drag.y) * 0.0004;
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => { drag = null; };
    sph.addEventListener('pointerdown', down);
    sph.addEventListener('pointermove', mv);
    sph.addEventListener('pointerup', up);
    const rot = () => {
      const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
      pts.forEach((p, i) => {
        const [x, y, z] = p;
        const y1 = y * ca - z * sa, z1 = y * sa + z * ca;
        const x2 = x * cb + z1 * sb, z2 = -x * sb + z1 * cb;
        p[0] = x2; p[1] = y1; p[2] = z2;
        const s = (z2 + 2) / 3;
        els[i].style.transform = `translate(-50%,-50%) translate3d(${x2 * R}px,${y1 * R}px,0) scale(${s})`;
        els[i].style.opacity = String(0.25 + (0.75 * (z2 + 1)) / 2);
        els[i].style.zIndex = String(Math.round(z2 * 100) + 100);
      });
      if (!drag) { ax += (0.0015 - ax) * 0.02; ay += (0.004 - ay) * 0.02; }
      if (!reduce) raf = requestAnimationFrame(rot);
    };
    rot();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      sph.removeEventListener('pointerdown', down);
      sph.removeEventListener('pointermove', mv);
      sph.removeEventListener('pointerup', up);
    };
  }, []);

  /* Three.js scene */
  useEffect(() => {
    const cv = canvasRef.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    cam.position.z = 6;
    const isDark = () => {
      const t = document.documentElement.dataset.theme;
      return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    };

    const U = {
      uT: { value: 0 }, uAmp: { value: 0.35 }, uMouse: { value: new THREE.Vector2() },
      uPulse: { value: 0 }, uDark: { value: 1 }, uHue: { value: 0 },
    };
    const blobGeo = new THREE.IcosahedronGeometry(1.35, 72);
    const blobMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: blobVert, fragmentShader: blobFrag });
    const blob = new THREE.Mesh(blobGeo, blobMat);
    scene.add(blob);

    const PN = innerWidth < 700 ? 1400 : 2800;
    const pg = new THREE.BufferGeometry();
    const pa = new Float32Array(PN * 3), ps = new Float32Array(PN);
    for (let i = 0; i < PN; i++) {
      const r = 3 + Math.random() * 7, t = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1);
      pa.set([r * Math.sin(ph) * Math.cos(t), r * Math.sin(ph) * Math.sin(t) * 0.6, r * Math.cos(ph) - 2], i * 3);
      ps[i] = Math.random();
    }
    pg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
    pg.setAttribute('s', new THREE.BufferAttribute(ps, 1));
    const PU = { uT: U.uT, uC: { value: new THREE.Color() }, uPR: { value: renderer.getPixelRatio() } };
    const partMat = new THREE.ShaderMaterial({ uniforms: PU, transparent: true, depthWrite: false, vertexShader: partVert, fragmentShader: partFrag });
    const parts = new THREE.Points(pg, partMat);
    scene.add(parts);

    const ringGeo = new THREE.TorusGeometry(2.25, 0.006, 8, 200);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff4d2e, transparent: true, opacity: 0.6 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = 1.2;
    scene.add(ring);
    const ring2Mat = ringMat.clone();
    ring2Mat.opacity = 0.25;
    const ring2 = new THREE.Mesh(ringGeo, ring2Mat);
    ring2.rotation.set(0.4, 0.6, 0);
    scene.add(ring2);

    const size = () => {
      renderer.setSize(innerWidth, innerHeight, false);
      cam.aspect = innerWidth / innerHeight;
      cam.updateProjectionMatrix();
    };
    size();

    const m = new THREE.Vector2(), mt = new THREE.Vector2();
    const pm = (e: PointerEvent) => mt.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
    const pd = (e: PointerEvent) => {
      if (!(e.target as Element)?.closest('a,button,.sphere')) U.uPulse.value = 1;
    };
    const theme = () => {
      const d = isDark();
      U.uDark.value = d ? 1 : 0;
      PU.uC.value.set(d ? 0xf1efe9 : 0x111116);
    };
    theme();
    const mo = new MutationObserver(theme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', theme);
    addEventListener('resize', size);
    addEventListener('pointermove', pm);
    addEventListener('pointerdown', pd);

    const clock = new THREE.Clock();
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let sp = 0, raf = 0;
    const frame = () => {
      const t = clock.getElapsedTime();
      U.uT.value = reduce ? 0 : t;
      m.lerp(mt, 0.06);
      U.uMouse.value.copy(m);
      U.uPulse.value *= 0.94;
      const max = document.documentElement.scrollHeight - innerHeight;
      sp = lerp(sp, max > 0 ? scrollY / max : 0, 0.08);
      const mobile = innerWidth < 800;
      const k = Math.min(1, sp * 6);
      blob.position.x = lerp(mobile ? 0 : 1.7, mobile ? 0 : -2.4, k) + Math.sin(sp * Math.PI * 4) * (mobile ? 0 : 0.6) * (sp > 0.17 ? 1 : 0);
      blob.position.y = lerp(mobile ? 0.6 : 0.15, 0, k) - (sp > 0.85 ? (sp - 0.85) * 6 : 0);
      blob.scale.setScalar(lerp(mobile ? 0.85 : 1.15, mobile ? 0.6 : 0.75, k) * (1 + (sp > 0.85 ? (sp - 0.85) * 3 : 0)));
      U.uHue.value = sp * 1.6;
      U.uAmp.value = 0.32 + Math.sin(sp * Math.PI * 2) * 0.12;
      blob.rotation.y = t * 0.12 + m.x * 0.5;
      blob.rotation.x = m.y * 0.4 + sp * 3;
      ring.position.copy(blob.position);
      ring2.position.copy(blob.position);
      ring.scale.setScalar(blob.scale.x);
      ring2.scale.setScalar(blob.scale.x * 1.25);
      ring.rotation.z = t * 0.2;
      ring2.rotation.z = -t * 0.15;
      parts.rotation.y = t * 0.02 + sp * 1.5;
      parts.rotation.x = m.y * 0.1;
      cam.position.x = lerp(cam.position.x, m.x * 0.4, 0.05);
      cam.position.y = lerp(cam.position.y, m.y * 0.3, 0.05);
      cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      mq.removeEventListener('change', theme);
      removeEventListener('resize', size);
      removeEventListener('pointermove', pm);
      removeEventListener('pointerdown', pd);
      blobGeo.dispose(); blobMat.dispose(); pg.dispose(); partMat.dispose();
      ringGeo.dispose(); ringMat.dispose(); ring2Mat.dispose();
      renderer.dispose();
    };
  }, []);

  const step = (d: number) => {
    const tq = tqRef.current;
    if (!tq?.firstElementChild) return;
    tq.scrollBy({ left: d * ((tq.firstElementChild as HTMLElement).offsetWidth + 20), behavior: 'smooth' });
  };

  return (
    <div className={`${display.variable} ${body.variable} root`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <canvas id="gl" ref={canvasRef} aria-hidden="true" />
      <div id="grain" />
      <div id="cur" ref={curRef} />

      <nav ref={navRef}>
        <div className="wrap">
          <a className="logo" href="#top"><i />Karthik.N</a>
          <ul>
            {[['about', 'About'], ['work', 'Work'], ['skills', 'Skills'], ['experience', 'Experience'], ['certs', 'Certifications'], ['contact', 'Contact']].map(([id, l]) => (
              <li key={id}><a href={`#${id}`}>{l}</a></li>
            ))}
          </ul>
          <a className="btn mag" href="#contact">Let&apos;s talk</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="wrap" style={{ width: '100%' }}>
          <div className="avail"><i />Hyderabad, India · Open to new projects</div>
          <h1><span><b>Senior Web</b></span><span><b>Developer</b></span></h1>
          <div className="hrow">
            <p><strong>Custom WordPress websites &amp; business web applications</strong> — designed in Figma, engineered for speed, built to rank.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="btn mag" href="#work">View work →</a>
              <a className="btn o mag" href="#contact">Contact</a>
            </div>
          </div>
          <div className="hint" style={{ marginTop: 48 }}><i />Move your cursor · scroll to explore</div>
        </div>
      </header>

      <div className="mq" aria-hidden="true">
        <div>{[...stack, ...stack].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>

      <section id="about">
        <div className="wrap">
          <div className="ab">
            <h2 className="rv">I build fast, <em>beautiful</em> websites that businesses can actually run.</h2>
            <div className="rv">
              <p className="lede">I design and develop custom WordPress sites, business web apps and technical SEO foundations — with obsessive attention to performance and responsive frontend craft. Lately I&apos;m pushing deeper into React and Next.js for richer, app-like experiences.</p>
              <p className="lede">From brand identity to Boomi-to-NetSuite form integrations, I own the whole journey: discovery, design, build, launch and growth.</p>
            </div>
          </div>
          <div className="stats rv">
            <div><Counter n={15} /><span>+ years shipping for the web</span></div>
            <div><Counter n={100} /><span>+ websites delivered</span></div>
            <div><Counter n={15} /><span>+ enterprise clients</span></div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="wrap sk">
          <div className="rv">
            <h2>Full-stack toolkit, one obsession: quality.</h2>
            <p className="lede">Drag the sphere. Hover a group to light up its tools.</p>
            <div className="groups">
              {groups.map((g, i) => (
                <div key={g.n} className={`grp${activeGroup === i ? ' on' : ''}`} tabIndex={0}
                  onPointerEnter={() => setActiveGroup(i)} onFocus={() => setActiveGroup(i)} onClick={() => setActiveGroup(i)}>
                  <h3>{g.n}</h3><p>{g.t.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="sphere" className="sphere rv" ref={sphereRef} aria-label="Interactive 3D sphere of skills">
            {tags.map((o, i) => (
              <span key={o.t + i} ref={(el) => { tagRefs.current[i] = el; }} className={activeGroup === o.gi ? 'h' : ''}>{o.t}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <h2 className="rv">A decade of shipping for real businesses.</h2>
          <div className="tl">
            {jobs.map((j) => (
              <article key={j.r} className="job rv">
                <time>{j.d}</time>
                <div>
                  <h3>{j.r}<small>{j.c}</small></h3>
                  <p className="lede" style={{ margin: '16px 0 0' }}>{j.p}</p>
                  <ul>{j.k.map((k) => <li key={k}>{k}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process">
        <div className="wrap">
          <h2 className="rv">From brief to growth, nothing gets lost.</h2>
          <div className="flow rv">
            {flow.map(([h, p]) => <div key={h} className="st"><h3>{h}</h3><p>{p}</p></div>)}
          </div>
          <div className="pipe rv"><span>Development</span><i /><span>Staging</span><i /><span className="live">Production ●</span></div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <div className="wh rv">
            <h2>Selected work<br /><span style={{ color: 'var(--mute)' }}>22 live sites.</span></h2>
            <div className="chips" role="tablist" aria-label="Filter projects">
              {cats.map((c) => (
                <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="grid">
            {shown.map(([name, cat, desc, url]) => {
              const h = hue[cat] ?? 220;
              return (
                <a key={name} className="pc rv" href={url} target="_blank" rel="noopener noreferrer"
                  onPointerMove={tilt} onPointerLeave={(e) => { e.currentTarget.style.transform = ''; }}>
                  <div className="th" style={{ background: `radial-gradient(120% 90% at 20% 10%,hsl(${h} 90% 62%),transparent 60%),radial-gradient(90% 90% at 90% 100%,hsl(${(h + 50) % 360} 85% 50%),transparent 60%),hsl(${h} 50% 14%)` }}>
                    <b>{initials(name)}</b>
                  </div>
                  <span className="go">↗</span>
                  <div className="bd"><small>{cat}</small><h3>{name}</h3><p>{desc}</p></div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="certs">
        <div className="wrap">
          <h2 className="rv">Certified, and still learning.</h2>
          <div className="cg rv">
            {certs.map(([t, o, y]) => <div key={t}><b>{t}</b><span>{o}</span><em>{y}</em></div>)}
          </div>
        </div>
      </section>

      <section id="words">
        <div className="wrap">
          <h2 className="rv">What clients say.</h2>
          <div className="tq rv" ref={tqRef} tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
            {quotes.map(([q, c]) => <blockquote key={c}><p>“{q}”</p><cite>— {c}</cite></blockquote>)}
          </div>
          <div className="tnav">
            <button aria-label="Previous" onClick={() => step(-1)}>←</button>
            <button aria-label="Next" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <p className="lede rv" style={{ margin: '0 auto 28px' }}>Have a website, landing page or web app in mind?</p>
          <h2 className="rv"><a className="mag" href="mailto:karthikneelaram@gmail.com">Let&apos;s build<br />it together.</a></h2>
          <div className="cl rv">
            <a href="mailto:karthikneelaram@gmail.com">✉ <span>karthikneelaram@gmail.com</span></a>
            <a href="tel:+919502905237">☏ <span>+91 95029 05237</span></a>
            <a href="https://wa.me/919494935616" target="_blank" rel="noopener noreferrer">WhatsApp <span>+91 94949 35616</span></a>
            <a href="https://www.linkedin.com/in/karthik-neelarapu-831b3018" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/karthikweb123" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </section>

      <footer><div className="wrap"><span>© 2026 Karthik Neelarapu</span><span>Hyderabad, India · Crafted with Three.js</span></div></footer>
    </div>
  );
}

/* ---------------- Styles (same as the HTML version) ---------------- */
const css = `
:root{color-scheme:light dark;--bg:light-dark(#efede8,#08080c);--ink:light-dark(#111116,#f1efe9);--mute:light-dark(#5b5b66,#9a99a3);--line:light-dark(#11111620,#ffffff1a);--card:light-dark(#ffffffb8,#14141bb8);--acc:#ff4d2e}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:72px}
body{margin:0;background:var(--bg);color:var(--ink);overflow-x:clip;-webkit-font-smoothing:antialiased}
.root{font:16px/1.6 var(--fb),Inter,system-ui,sans-serif}
h1,h2,h3{font-family:var(--fg),sans-serif;line-height:1.05;margin:0;font-weight:600;letter-spacing:-.02em}
h2{font-size:clamp(34px,5.4vw,64px)}
a{color:inherit}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,40px)}
section{position:relative;z-index:2;padding:clamp(80px,12vw,150px) 0}
.lede{color:var(--mute);max-width:60ch;font-size:17px}
.rv{opacity:0;transform:translateY(40px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}.rv.in{opacity:1;transform:none}

#gl{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
#grain{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
#cur{position:fixed;left:0;top:0;width:38px;height:38px;margin:-19px 0 0 -19px;border:1px solid #fff;border-radius:50%;z-index:99;pointer-events:none;transition:width .25s,height .25s,margin .25s,background .25s;mix-blend-mode:difference}
#cur.big{width:84px;height:84px;margin:-42px 0 0 -42px;background:#fff}
@media (hover:none){#cur{display:none}}
nav{position:fixed;top:0;left:0;right:0;z-index:50;transition:background .3s,backdrop-filter .3s}
nav.s{background:color-mix(in srgb,var(--bg) 70%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;align-items:center;justify-content:space-between;height:68px;gap:16px}
.logo{font:700 20px var(--fg);text-decoration:none;display:flex;align-items:center;gap:10px}
.logo i{width:12px;height:12px;border-radius:50%;background:var(--acc);box-shadow:0 0 18px var(--acc)}
nav ul{display:flex;gap:6px;list-style:none;margin:0;padding:0}
nav ul a{text-decoration:none;font-size:14px;padding:10px 14px;border-radius:99px;color:var(--mute);transition:color .2s,background .2s}
nav ul a:hover{color:var(--ink);background:var(--line)}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 24px;border-radius:99px;background:var(--ink);color:var(--bg);font:600 15px var(--fb);text-decoration:none;border:0;cursor:pointer;transition:transform .2s}
.btn.o{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn:focus-visible,a:focus-visible,button:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
@media(max-width:860px){nav ul{display:none}}

#top{min-height:100svh;display:flex;align-items:flex-end;padding:120px 0 56px;position:relative;z-index:2}
.hero h1{font-size:clamp(52px,11vw,168px);font-weight:700;letter-spacing:-.045em;line-height:.9}
.hero h1 span{display:block;overflow:hidden}
.hero h1 b{display:inline-block;font-weight:700;animation:up 1.2s cubic-bezier(.2,.8,.2,1) both}
.hero h1 span:nth-child(2) b{animation-delay:.12s;color:transparent;-webkit-text-stroke:1.5px var(--ink)}
@keyframes up{from{transform:translateY(105%)}}
.hrow{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap;margin-top:40px}
.hrow p{max-width:440px;font-size:18px;margin:0;color:var(--mute)}
.hrow p strong{color:var(--ink);font-weight:500}
.avail{display:inline-flex;align-items:center;gap:10px;font-size:14px;padding:8px 16px;border:1px solid var(--line);border-radius:99px;margin-bottom:28px;background:var(--card);backdrop-filter:blur(8px)}
.avail i{width:8px;height:8px;border-radius:50%;background:#2fd36b;box-shadow:0 0 0 0 #2fd36b88;animation:ping 2s infinite}
@keyframes ping{70%{box-shadow:0 0 0 10px #2fd36b00}}
.hint{font-size:13px;color:var(--mute);display:flex;gap:10px;align-items:center}
.hint i{width:1px;height:40px;background:linear-gradient(var(--ink),transparent);animation:drop 2s infinite}
@keyframes drop{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}

.mq{position:relative;z-index:2;border-block:1px solid var(--line);overflow:hidden;padding:22px 0;background:color-mix(in srgb,var(--bg) 60%,transparent);backdrop-filter:blur(6px)}
.mq div{display:flex;gap:48px;width:max-content;animation:mq 38s linear infinite;font:500 clamp(22px,3vw,34px) var(--fg);white-space:nowrap}
.mq span::after{content:"✦";margin-left:48px;color:var(--acc)}
@keyframes mq{to{transform:translateX(-50%)}}

.ab{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(32px,6vw,90px);align-items:end}
.ab h2 em{font-style:normal;color:var(--acc)}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:24px;overflow:hidden;margin-top:64px}
.stats div{background:var(--card);backdrop-filter:blur(12px);padding:clamp(20px,3vw,36px)}
.stats b{display:block;font:700 clamp(40px,7vw,88px)/1 var(--fg);letter-spacing:-.04em}
.stats span{color:var(--mute);font-size:15px}
@media(max-width:800px){.ab{grid-template-columns:1fr}.stats{grid-template-columns:1fr}}

.sk{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:40px;align-items:center}
#sphere{position:relative;height:min(560px,90vw);perspective:900px;cursor:grab;touch-action:pan-y;user-select:none}
#sphere:active{cursor:grabbing}
#sphere span{position:absolute;left:50%;top:50%;white-space:nowrap;font:500 15px var(--fg);padding:6px 14px;border-radius:99px;border:1px solid var(--line);background:var(--card);will-change:transform,opacity}
#sphere span.h{background:var(--acc);color:#fff;border-color:var(--acc)}
.groups{display:grid;gap:12px;margin-top:32px}
.grp{display:flex;gap:16px;padding:16px 0;border-top:1px solid var(--line);cursor:pointer;transition:padding .3s}
.grp:hover,.grp.on{padding-left:12px}
.grp h3{font-size:18px;width:130px;flex:none}
.grp.on h3{color:var(--acc)}
.grp p{margin:0;color:var(--mute);font-size:15px}
@media(max-width:860px){.sk{grid-template-columns:1fr}}

.tl{margin-top:64px;display:grid;gap:20px}
.job{display:grid;grid-template-columns:200px minmax(0,1fr);gap:32px;padding:clamp(24px,4vw,44px);border:1px solid var(--line);border-radius:28px;background:var(--card);backdrop-filter:blur(14px);transition:border-color .3s,transform .4s,opacity 1s}
.job:hover{border-color:var(--acc)}
.job time{font:500 15px var(--fg);color:var(--mute)}
.job h3{font-size:clamp(24px,3vw,34px)}
.job h3 small{display:block;font:500 16px var(--fb);color:var(--acc);margin-top:8px;letter-spacing:0}
.job ul{margin:18px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px}
.job li{font-size:14px;padding:6px 12px;border-radius:99px;border:1px solid var(--line)}
@media(max-width:700px){.job{grid-template-columns:1fr;gap:12px}}

.flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:56px}
.st{position:relative;padding:28px 22px 26px;border-radius:24px;border:1px solid var(--line);background:var(--card);backdrop-filter:blur(12px);overflow:hidden}
.st::before{content:"";position:absolute;left:0;bottom:0;height:3px;width:0;background:var(--acc);transition:width 1.2s cubic-bezier(.2,.7,.2,1)}
.flow.in .st::before{width:100%}
.flow .st:nth-child(2)::before{transition-delay:.2s}.flow .st:nth-child(3)::before{transition-delay:.4s}.flow .st:nth-child(4)::before{transition-delay:.6s}.flow .st:nth-child(5)::before{transition-delay:.8s}
.st h3{font-size:22px;margin-bottom:8px}
.st p{margin:0;font-size:14px;color:var(--mute)}
.pipe{display:flex;align-items:center;margin-top:40px;flex-wrap:wrap;row-gap:12px}
.pipe span{padding:14px 22px;border-radius:99px;border:1px solid var(--line);font:500 15px var(--fg);background:var(--card)}
.pipe span.live{background:#2fd36b;color:#04140a;border-color:#2fd36b}
.pipe i{flex:1;min-width:30px;height:1px;background:repeating-linear-gradient(90deg,var(--ink) 0 6px,transparent 6px 12px);background-size:24px 1px;animation:dash 1s linear infinite;opacity:.5}
@keyframes dash{to{background-position:24px 0}}
@media(max-width:860px){.flow{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}

.wh{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chips button{min-height:44px;padding:0 18px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:500 14px var(--fb);cursor:pointer;transition:background .2s,color .2s}
.chips button.on{background:var(--ink);color:var(--bg)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:20px;margin-top:48px}
.pc{position:relative;display:block;text-decoration:none;border-radius:28px;border:1px solid var(--line);background:var(--card);backdrop-filter:blur(14px);overflow:hidden;transform-style:preserve-3d;transition:transform .15s,border-color .3s,opacity 1s;will-change:transform}
.pc:hover{border-color:var(--acc)}
.pc .th{position:relative;aspect-ratio:16/10;overflow:hidden;display:grid;place-items:center}
.pc .th::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),#ffffff55,transparent 45%);opacity:0;transition:opacity .3s}
.pc:hover .th::after{opacity:1}
.pc .th b{font:700 clamp(54px,7vw,84px)/1 var(--fg);color:#fff;letter-spacing:-.05em;text-shadow:0 10px 40px #0005}
.pc .bd{padding:22px 24px 24px}
.pc small{color:var(--acc);font-size:13px;font-weight:600}
.pc h3{font-size:22px;margin:6px 0 8px}
.pc p{margin:0;color:var(--mute);font-size:15px}
.pc .go{position:absolute;top:16px;right:16px;width:44px;height:44px;border-radius:50%;background:#fff;color:#000;display:grid;place-items:center;font-size:18px;transform:scale(0) rotate(-45deg);transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.pc:hover .go{transform:scale(1) rotate(0)}

.cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:28px;overflow:hidden;margin-top:56px}
.cg div{background:var(--card);backdrop-filter:blur(14px);padding:28px;display:flex;flex-direction:column;gap:6px;transition:background .3s}
.cg div:hover{background:color-mix(in srgb,var(--acc) 14%,var(--card))}
.cg b{font:600 19px var(--fg)}
.cg span{color:var(--mute);font-size:14px}
.cg em{font-style:normal;font:700 30px var(--fg);color:var(--acc);margin-top:auto;padding-top:14px}

.tq{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;margin-top:48px;padding-bottom:12px;scrollbar-width:none}
.tq::-webkit-scrollbar{display:none}
.tq blockquote{flex:0 0 min(86%,520px);scroll-snap-align:start;margin:0;padding:clamp(28px,4vw,44px);border-radius:28px;border:1px solid var(--line);background:var(--card);backdrop-filter:blur(14px)}
.tq p{font:500 clamp(20px,2.3vw,26px)/1.35 var(--fg);margin:0 0 28px}
.tq cite{font-style:normal;font-weight:600;color:var(--acc)}
.tnav{display:flex;gap:10px;margin-top:20px}
.tnav button{width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:18px;cursor:pointer}

#contact{text-align:center;padding-bottom:60px}
#contact h2{font-size:clamp(56px,13vw,200px);letter-spacing:-.05em;line-height:.88}
#contact h2 a{text-decoration:none;display:inline-block;transition:color .3s}
#contact h2 a:hover{color:var(--acc)}
.cl{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:48px}
.cl a{padding:14px 22px;border-radius:99px;border:1px solid var(--line);background:var(--card);backdrop-filter:blur(10px);text-decoration:none;font-size:15px;min-height:48px;display:inline-flex;align-items:center;gap:8px;transition:border-color .2s}
.cl a:hover{border-color:var(--acc)}
.cl a span{color:var(--mute)}
footer{position:relative;z-index:2;border-top:1px solid var(--line);padding:28px 0;color:var(--mute);font-size:14px}
footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}

@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}
`;
