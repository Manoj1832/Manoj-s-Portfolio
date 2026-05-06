import { useEffect, useRef, RefObject } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

interface CircleBtnProps {
  children: React.ReactNode;
  href: string;
  label: string;
}

const socialLinks = [
  {
    name: "Phone",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    url: "tel:+919578591832",
  },
  {
    name: "LinkedIn",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    url: "https://www.linkedin.com/in/manoj-s-254951371",
  },
  {
    name: "GitHub",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    url: "https://github.com/Prahalya05",
  },
  {
    name: "Gmail",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    url: "mailto:manoj12k6l@gmail.com",
  },
];

function useNodeNetwork(canvasRef: RefObject<HTMLCanvasElement | null>, sectionRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const W = () => section.offsetWidth;
    const H = () => section.offsetHeight;
    const camera = new THREE.PerspectiveCamera(60, W() / H(), 0.1, 1000);
    camera.position.z = 80;

    const resize = () => {
      renderer.setSize(W(), H());
      camera.aspect = W() / H();
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const NODE_COUNT = 55, SPREAD = 70, CONNECT_DIST = 22;

    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * SPREAD * 2,
        (Math.random() - 0.5) * SPREAD,
        (Math.random() - 0.5) * 30
      ),
      vel: new THREE.Vector3(
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.01
      ),
    }));

    const dotGeo = new THREE.BufferGeometry();
    const dotPos = new Float32Array(NODE_COUNT * 3);
    const dotCol = new Float32Array(NODE_COUNT * 3);
    nodes.forEach((n, i) => {
      dotPos[i*3]=n.pos.x; dotPos[i*3+1]=n.pos.y; dotPos[i*3+2]=n.pos.z;
      const c = new THREE.Color(Math.random() > 0.5 ? 0xa855f7 : 0xffffff);
      dotCol[i*3]=c.r; dotCol[i*3+1]=c.g; dotCol[i*3+2]=c.b;
    });
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPos, 3));
    dotGeo.setAttribute("color",    new THREE.BufferAttribute(dotCol, 3));
    const dotMat = new THREE.PointsMaterial({ size: 1.4, vertexColors: true, transparent: true, opacity: 0.85, sizeAttenuation: true });
    scene.add(new THREE.Points(dotGeo, dotMat));

    const MAX_LINES = NODE_COUNT * NODE_COUNT;
    const linePos = new Float32Array(MAX_LINES * 6);
    const lineCol = new Float32Array(MAX_LINES * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
    lineGeo.setAttribute("color",    new THREE.BufferAttribute(lineCol, 3));
    const lineMesh = new THREE.LineSegments(lineGeo,
      new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35 })
    );
    scene.add(lineMesh);

    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouse.x =  ((e.clientX - rect.left) / rect.width  - 0.5) * SPREAD * 2;
      mouse.y = -((e.clientY - rect.top)  / rect.height - 0.5) * SPREAD;
    };
    section.addEventListener("mousemove", onMouseMove);

    const tmp = new THREE.Vector3();
    const purple = new THREE.Color(0xa855f7);
    const white  = new THREE.Color(0xffffff);
    let raf: number;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      nodes.forEach((n) => {
        n.pos.add(n.vel);
        if (Math.abs(n.pos.x) > SPREAD)     n.vel.x *= -1;
        if (Math.abs(n.pos.y) > SPREAD / 2) n.vel.y *= -1;
        if (Math.abs(n.pos.z) > 15)         n.vel.z *= -1;
        tmp.set(mouse.x, mouse.y, n.pos.z);
        const d = tmp.distanceTo(n.pos);
        if (d < 18) {
          const force = (18 - d) / 18 * 0.08;
          n.vel.x += (n.pos.x - mouse.x) * force;
          n.vel.y += (n.pos.y - mouse.y) * force;
        }
        n.vel.multiplyScalar(0.995);
      });
      nodes.forEach((n, i) => {
        dotPos[i*3]=n.pos.x; dotPos[i*3+1]=n.pos.y; dotPos[i*3+2]=n.pos.z;
      });
      dotGeo.attributes.position.needsUpdate = true;

      let li = 0;
      for (let a = 0; a < NODE_COUNT; a++) {
        for (let b = a + 1; b < NODE_COUNT; b++) {
          const dist = nodes[a].pos.distanceTo(nodes[b].pos);
          if (dist < CONNECT_DIST) {
            const alpha = 1 - dist / CONNECT_DIST;
            const col = purple.clone().lerp(white, 0.3).multiplyScalar(alpha * 0.6);
            linePos[li*6]=nodes[a].pos.x; linePos[li*6+1]=nodes[a].pos.y; linePos[li*6+2]=nodes[a].pos.z;
            linePos[li*6+3]=nodes[b].pos.x; linePos[li*6+4]=nodes[b].pos.y; linePos[li*6+5]=nodes[b].pos.z;
            lineCol[li*6]=col.r; lineCol[li*6+1]=col.g; lineCol[li*6+2]=col.b;
            lineCol[li*6+3]=col.r; lineCol[li*6+4]=col.g; lineCol[li*6+5]=col.b;
            li++;
          }
        }
      }
      lineGeo.setDrawRange(0, li * 2);
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate    = true;

      camera.position.x = Math.sin(Date.now() * 0.0003) * 4;
      camera.position.y = Math.cos(Date.now() * 0.0002) * 2;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      section.removeEventListener("mousemove", onMouseMove);
      renderer.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      lineGeo.dispose();
    };
  }, [canvasRef, sectionRef]);
}

function CircleBtn({ children, href, label }: CircleBtnProps) {
  return (
    <a 
      href={href} 
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-[#12122a] border border-[#2a2a4a] hover:border-[#a855f7] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300"
    >
      <span className="text-gray-400 group-hover:text-[#a855f7] transition-colors duration-300">
        {children}
      </span>
    </a>
  );
}

const Feedbacks = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  useNodeNetwork(canvasRef, sectionRef);

  return (
    <div ref={sectionRef} className="bg-black-100 mt-12 rounded-[20px] relative overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />
      <div className="relative z-10 bg-tertiary min-h-[200px] rounded-2xl px-6 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-white text-[40px] font-bold text-center"
        >
          Connect.
        </motion.h2>
        
        <div className="flex justify-center items-center gap-8 mt-10">
          {socialLinks.map((social, index) => (
            <motion.div
              key={social.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              <CircleBtn href={social.url} label={social.name}>
                {social.icon}
              </CircleBtn>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feedbacks;