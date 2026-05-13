/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValue, useInView } from 'motion/react';
import { useRef, useState, useEffect, FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';

// Custom Cursor Component
const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);

  // Main cursor spring
  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 400 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 400 });

  // Tight trail segments for a shorter, more accurate path
  const s1X = useSpring(mouseX, { damping: 30, stiffness: 350 });
  const s1Y = useSpring(mouseY, { damping: 30, stiffness: 350 });
  const s2X = useSpring(mouseX, { damping: 35, stiffness: 250 });
  const s2Y = useSpring(mouseY, { damping: 35, stiffness: 250 });
  const s3X = useSpring(mouseX, { damping: 40, stiffness: 180 });
  const s3Y = useSpring(mouseY, { damping: 40, stiffness: 180 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('.cursor-pointer') ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  const trail = [
    { x: cursorX, y: cursorY, size: 24, opacity: 1 },
    { x: s1X, y: s1Y, size: 18, opacity: 0.6 },
    { x: s2X, y: s2Y, size: 12, opacity: 0.4 },
    { x: s3X, y: s3Y, size: 8, opacity: 0.2 },
  ];

  return (
    <>
      {[...trail].reverse().map((point, i) => (
        <motion.div
          key={i}
          className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] transition-colors duration-300 ${
            isHovering ? 'bg-white mix-blend-difference' : 'bg-pink-300'
          }`}
          style={{
            x: point.x,
            y: point.y,
            width: point.size,
            height: point.size,
            opacity: point.opacity,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      ))}
    </>
  );
};

// Flat project structure including all individual works
const projects = [
  {
    id: 'branding-4',
    category: 'branding',
    title: 'La Corbata',
    date: 'Enero 2026',
    description: 'La Corbata | Branding.\n\nLos clientes buscaban construir una identidad que fuera fácilmente reconocible. Querían una imagen con un carácter formal pero accesible y expresivo, que pudiera funcionar tanto en entornos serios como más dinámicos.\n\nTenían una preferencia clara por el blanco y negro. Querían que la marca pudiera aplicarse en diferentes soportes como redes sociales, cartelería, web y merchandising, buscando así una marca versátil y adaptable a distintos formatos.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Free_Business_Card_Mockup_2_ykjsv3',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Free_Business_Card_Mockup_2_ykjsv3',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Poster_Mockup_3_fnivir',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/v1778517117/Free_iOS_26_App_icon_Mockup_M02_by_MockupsVault_muzqq2.jpg'
    ]
  },
  {
    id: 'branding-1',
    category: 'branding',
    title: 'Corpus La Garriga',
    date: 'Mayo 2025',
    description: 'Corpus | Diseño Editorial.\n\nLa idea detrás de este diseño era capturar la esencia de la fiesta. He buscado un lenguaje visual sencillo pero con fuerza, que refleje ese ambiente floral y artesanal.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Corpus_Mena_Olga_nkgemi',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Corpus_Mena_Olga_nkgemi',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/mockup_prod-poster-04_bc782w'
    ]
  },
  {
    id: 'branding-3',
    category: 'branding',
    title: 'Secrettoys',
    date: 'Mayo 2025',
    description: 'Secrettoys | Identidad de marca.\n\nEl reto de este proyecto era romper con los códigos visuales convencionales del sector del bienestar sexual femenino.\n\nLa propuesta utiliza el contraste cromático para comunicar seguridad y modernidad, posicionando la marca como una opción premium y actual para la mujer de hoy. Redefiniendo la estética de los juguetes sexuales y productos de cuidado femenino. Un diseño para ser visto, para destacar y para conectar con un público que busca productos que reflejen su estilo de vida: moderno, directo y sin complejos.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Free_Box_Mockup_1_qpkrba',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Free_Box_Mockup_1_qpkrba',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Business_Cards_Box_Mockup_2_hnmmyt',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Quad_Brochure_Mockup_3_bxd4wt',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/Free_Box_Mockup_3_jrv1lv',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/v1778518640/Subway_Billboard_Mockup_1_awhvfr.jpg'
    ]
  },
  {
    id: 'editorial-1',
    category: 'branding',
    title: 'Diseño editorial',
    date: 'Abril 2025',
    description: 'Portadas de revistas | Adaptabilidad y Target | Editorial\n\nEste proyecto consistió en el diseño de tres portadas de revista con identidades visuales totalmente contrapuestas.\n\nEl proyecto demuestra la capacidad de transformar una misma superficie (la portada) en tres productos únicos mediante el uso estratégico de la tipografía, la composición y el tratamiento de la imagen.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778606625/Plastic-Wrap-US-Magazines-Mockup_c7si4g.jpg',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778606625/Plastic-Wrap-US-Magazines-Mockup_c7si4g.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778607557/Free_Two_Magazine_Cover_PSD_Mockups_qzsg5j.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778607557/Free_Magazine_on_Marble_Table_Mockup_appob3.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778607557/Magazine_on_Table_Mockup_n9pgmt.jpg'
    ]
  },
  {
    id: 'juego-comunidad',
    category: 'branding',
    title: 'Juego de mesa',
    date: 'Marzo 2025',
    description: 'La Comunidad | Branding.\n\nLa Comunidad es un juego de mesa de estrategia e intriga inspirado en la mecánica clásica de "El Lobo".\n\nEl proyecto consistió en crear todo el universo visual del juego: desde el diseño de los personajes hasta el packaging y las reglas. La estética huye de lo medieval para situarse en un entorno urbano y contemporáneo, donde el peligro no está en el bosque, sino en tu propio bloque de vecinos.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778588427/Sliding_Drawer_Box_Mockup_1_jjlzen.jpg',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778588427/Sliding_Drawer_Box_Mockup_1_jjlzen.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778587682/BUSINESS_CARD_MOCKUP_3_nhqyf0.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778587682/Free_Trifold_Flyer_Mockup_1_chaenl.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778587682/Free_Trifold_Flyer_Mockup_2_xq0t2l.jpg'
    ]
  },
  {
    id: 'app-dino',
    category: 'interactiva',
    title: 'Dinosaurios de la Patagonia',
    date: 'Junio 2024',
    description: 'CosmoCaixa: Dinosaurios de la Patagonia | UX/UI\n\nEste proyecto nace de una necesidad detectada durante la exposición temporal en el CosmoCaixa. Al observar que la información física en la sala era limitada, diseñé una aplicación móvil interactiva para enriquecer la visita.\n\nEl objetivo principal es guiar al usuario, ofreciendo datos detallados de cada pieza y mejorando la inmersión a través de la realidad aumentada, permitiendo que los dinosaurios "cobren vida" en la pantalla del teléfono. La app también centraliza la gestión de entradas y la reserva de actividades relacionadas, unificando toda la experiencia en un solo lugar.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778590194/Sin_t%C3%ADtulo-2_tcsvbs.jpg',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778590194/Sin_t%C3%ADtulo-2_tcsvbs.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778591100/Scene_6_ccivzo.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778591100/Scene_9_cnl6ik.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778591100/Scene_8_r39n59.jpg',
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778582058/2_gyxhf8.jpg'
    ]
  },

  {
    id: 'animation-1',
    category: 'animación',
    title: 'Animación de personaje',
    date: 'Marzo 2024',
    description: 'Animación de personaje | Motion Design\n\nEste proyecto es una pequeña exploración sobre cómo el movimiento puede definir a un personaje. A través de una animación tipo "loop", busqué transmitir energía y personalidad en pocos segundos. Es un ejemplo de cómo el motion graphics puede transformar un diseño plano en algo vibrante y lleno de vida.',
    image: 'https://res.cloudinary.com/dhmm9sv4y/image/upload/q_auto/f_auto/v1778595683/ChatGPT_Image_12_may_2026_16_21_08_pqqb8m.png',
    images: [
      'https://res.cloudinary.com/dhmm9sv4y/image/upload/v1778514914/Comp_1_pp6xht.gif'
    ]
  },
];

const Logo = ({ small = false, onClick }: { small?: boolean; onClick?: () => void }) => (
  <div 
    className={`relative z-10 flex flex-col items-center select-none ${onClick ? 'cursor-pointer' : ''}`}
    onClick={onClick}
  >
    <h1 className={`${small ? 'text-xl md:text-2xl gap-2 tracking-tighter' : 'text-4xl md:text-7xl gap-4 md:gap-6 tracking-[-0.1em]'} font-bold font-sans lowercase flex items-center leading-none`}>
      <span className="text-pink-300">meniz</span>
      <span className={`bg-pink-300 text-black ${small ? 'px-2 py-0.5' : 'px-4 py-1'} leading-none`}>studio</span>
    </h1>
  </div>
);


const ImageCarousel = ({ images, phrase }: { images: string[], phrase: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  const isVideo = (url: string) => {
    return url.includes('/video/upload/') || url.match(/\.(mp4|webm|ogg|mov)$/i);
  };

  return (
    <div className="relative group/carousel h-full w-full">
      <AnimatePresence mode="wait">
        {isVideo(images[currentIndex]) ? (
          <motion.video
            key={images[currentIndex]}
            src={images[currentIndex]}
            controls
            autoPlay
            muted
            loop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full object-cover shadow-sm bg-black"
          />
        ) : (
          <motion.img
            key={images[currentIndex]}
            src={images[currentIndex]}
            alt={`${phrase} view ${currentIndex + 1}`}
            initial={{ opacity: 0, scale: currentIndex === 1 ? 1.1 : 1 }}
            animate={{ opacity: 1, scale: currentIndex === 1 ? 1.1 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover shadow-sm"
          />
        )}
      </AnimatePresence>
      
      {images.length > 1 && (
        <>
          <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2 z-20">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-black w-4' : 'bg-black/20'
                }`}
              />
            ))}
          </div>
          
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/carousel:opacity-100 transition-all bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 hover:bg-pink-300 hover:border-pink-300 text-white"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              
              <button 
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/carousel:opacity-100 transition-all bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 hover:bg-pink-300 hover:border-pink-300 text-white"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
        </>
      )}
    </div>
  );
};

const AboutOverlay = ({ onClose }: { onClose: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: containerRef });
  
  const backButtonOpacity = useTransform(scrollY, [0, 80], [1, 0]);
  const backButtonY = useTransform(scrollY, [0, 80], [0, -20]);
  const backButtonPointerEvents = useTransform(scrollY, (v) => v > 60 ? 'none' : 'auto');

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] bg-black text-white overflow-y-auto"
    >
      <motion.div
        style={{ 
          opacity: backButtonOpacity, 
          y: backButtonY,
          pointerEvents: backButtonPointerEvents 
        }}
        className="fixed top-8 left-8 z-[90]"
      >
        <Logo small onClick={onClose} />
      </motion.div>
      <motion.button
        style={{ 
          opacity: backButtonOpacity, 
          y: backButtonY,
          pointerEvents: backButtonPointerEvents 
        }}
        onClick={onClose}
        className="fixed top-8 right-8 z-[90] w-12 h-12 rounded-full border border-white flex items-center justify-center hover:bg-pink-300 hover:border-pink-300 hover:text-black transition-all group shadow-2xl"
        aria-label="Cerrar"
      >
        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
      </motion.button>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-24 flex flex-col min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="aspect-[4/5] md:aspect-square bg-zinc-900 border border-zinc-800 overflow-hidden shadow-2xl max-w-md mx-auto">
              <img
                src="https://res.cloudinary.com/dhmm9sv4y/image/upload/f_auto,q_auto/f5e887f5-95c1-4948-b046-511f63d272b5_hw1g5h"
                alt="Olga"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-8 block">Sobre Mí</span>
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter font-sans mb-12">
              Me llamo <span className="text-pink-300">Olga</span> y...
            </h2>
            <div className="w-16 h-[2px] bg-white mb-12"></div>
            <div className="space-y-6 text-lg md:text-xl font-medium leading-relaxed text-zinc-400 max-w-2xl mb-12">
              <p>
                <span className="text-white font-bold text-xl md:text-2xl">Soy diseñadora gráfica en formación, especializada en gráfica publicitaria e interactiva.</span>
              </p>
              <p>
                Me gusta crear proyectos con identidad propia, desde branding hasta prototipado UI.
              </p>
              <p>
                Disfruto del trabajo colaborativo y me adapto rápido a nuevos retos, aportando siempre una actitud positiva y puntualidad en cada entrega.
              </p>
              <p>
                Encuentro inspiración en artistas contemporáneos, en series, películas e incluso en la estética de los videojuegos.
              </p>
              <p>
                En mi tiempo libre disfruto editando mis propios vídeos, especialmente relacionados con videojuegos, una actividad que me permite experimentar con narrativa visual y ritmo.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-zinc-500 block mb-2">Especialidad</span>
                <span className="text-[11px] font-bold leading-tight">Grafica Publicitaria<br/>e Interactiva</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-zinc-500 block mb-2">Ubicación</span>
                <span className="text-[11px] font-bold leading-tight">Barcelona,<br/>España</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsOverlay = ({ projects, onProjectSelect, onClose }: { projects: any[]; onProjectSelect: (p: any) => void; onClose: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: containerRef });
  
  const backButtonOpacity = useTransform(scrollY, [0, 80], [1, 0]);
  const backButtonY = useTransform(scrollY, [0, 80], [0, -20]);
  const backButtonPointerEvents = useTransform(scrollY, (v) => v > 60 ? 'none' : 'auto');

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] bg-black text-white overflow-y-auto"
    >
      <motion.div
        style={{ 
          opacity: backButtonOpacity, 
          y: backButtonY,
          pointerEvents: backButtonPointerEvents 
        }}
        className="fixed top-8 left-8 z-[90]"
      >
        <Logo small onClick={onClose} />
      </motion.div>
      <motion.button
        style={{ 
          opacity: backButtonOpacity, 
          y: backButtonY,
          pointerEvents: backButtonPointerEvents 
        }}
        onClick={onClose}
        className="fixed top-8 right-8 z-[90] w-12 h-12 rounded-full border border-white flex items-center justify-center hover:bg-pink-300 hover:border-pink-300 hover:text-black transition-all group shadow-2xl"
        aria-label="Cerrar"
      >
        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
      </motion.button>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 border-b border-zinc-800 pb-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold font-sans tracking-tighter"
          >
            Proyectos
          </motion.h2>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mt-4 md:mt-0"
          >
            Portfolio 2026
          </motion.span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 text-center md:text-left">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="group flex flex-col cursor-pointer"
              onClick={() => onProjectSelect(project)}
            >
              <div className="aspect-[3/4] bg-zinc-900 border border-zinc-800 mb-6 overflow-hidden transition-all duration-500 group-hover:border-zinc-500">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-75 hover:brightness-100 hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-bold font-sans tracking-tighter mb-1">
                {project.title.includes('; ') ? (
                  <>
                    {project.title.split('; ')[0]};<br />{project.title.split('; ')[1]}
                  </>
                ) : project.title}
              </h3>
              <p className="text-[10px] text-zinc-500 font-bold tracking-wider opacity-60">
                {project.date}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectDetail = ({ project, onClose }: { project: any; onClose: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: containerRef });
  
  const backButtonOpacity = useTransform(scrollY, [0, 80], [1, 0]);
  const backButtonY = useTransform(scrollY, [0, 80], [0, -20]);
  const backButtonPointerEvents = useTransform(scrollY, (v) => v > 60 ? 'none' : 'auto');

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black text-white overflow-y-auto"
    >
      <motion.div
        style={{ 
          opacity: backButtonOpacity, 
          y: backButtonY,
          pointerEvents: backButtonPointerEvents 
        }}
        className="fixed top-8 left-8 z-[110]"
      >
        <Logo small onClick={onClose} />
      </motion.div>

      <motion.button
        style={{ 
          opacity: backButtonOpacity, 
          y: backButtonY,
          pointerEvents: backButtonPointerEvents 
        }}
        onClick={onClose}
        className="fixed top-8 right-8 z-[110] w-12 h-12 rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center hover:bg-pink-300 hover:border-pink-300 hover:text-black transition-all group shadow-2xl"
        aria-label="Volver"
      >
        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
      </motion.button>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 min-h-screen flex flex-col">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-12"
        >
          <div className="mb-8">
            <h2 className="text-5xl md:text-9xl font-bold tracking-tighter font-sans leading-none">
              {project.title.includes('Corpus') ? (
                <>
                  Corpus<br />La Garriga
                </>
              ) : project.title.includes('; ') ? (
                <>
                  {project.title.split('; ')[0]};<br />{project.title.split('; ')[1]}
                </>
              ) : project.title}
            </h2>
          </div>
        </motion.div>

        <div className={`flex flex-col ${['branding-3', 'branding-4', 'app-dino', 'juego-comunidad', 'catalogo-interactivo'].includes(project.id) ? 'w-full' : 'md:flex-row'} items-start gap-12`}>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`${['branding-3', 'branding-4', 'app-dino', 'juego-comunidad', 'catalogo-interactivo'].includes(project.id) ? 'w-full aspect-video' : project.id === 'animation-1' ? 'aspect-square max-w-md' : 'aspect-[3/4] max-w-md'} bg-zinc-900 border border-zinc-800 overflow-hidden shadow-sm relative`}
          >
            <ImageCarousel images={project.images} phrase={project.title} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className={`max-w-md ${['branding-3', 'branding-4', 'app-dino', 'juego-comunidad', 'catalogo-interactivo'].includes(project.id) ? 'md:max-w-2xl mt-8' : 'md:pt-4'}`}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-4">
              {project.date}
            </p>
            <div className="w-12 h-[2px] bg-white mb-8"></div>
            <div className="text-zinc-400 text-lg md:text-xl font-medium leading-relaxed">
              {project.description.split('\n\n').map((paragraph: string, pIdx: number) => {
                if (pIdx === 0) {
                  const dotIndex = paragraph.indexOf('.');
                  if (dotIndex !== -1) {
                    const firstSentence = paragraph.slice(0, dotIndex + 1);
                    const rest = paragraph.slice(dotIndex + 1);
                    return (
                      <p key={pIdx} className="mb-6">
                        <span className="text-white font-bold text-xl md:text-2xl">{firstSentence}</span>
                        {rest}
                      </p>
                    );
                  } else {
                    return (
                      <p key={pIdx} className="mb-6 text-white font-bold text-xl md:text-2xl">
                        {paragraph}
                      </p>
                    );
                  }
                }
                return <p key={pIdx} className="mb-6">{paragraph}</p>;
              })}
            </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-32 mt-12 border-t border-zinc-800 flex flex-col items-center"
      >
        <button 
          onClick={onClose}
          className="w-16 h-16 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-pink-300 hover:border-pink-300 hover:text-black transition-all group shadow-xl"
          aria-label="Volver al Portfolio"
        >
          <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
        </button>
      </motion.div>
    </div>
  </motion.div>
);
};

export default function App() {
  const containerRef = useRef(null);
  const projectsSectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [isSmallMobile, setIsSmallMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 390 : false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
      setIsSmallMobile(window.innerWidth < 390);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  
  const { scrollYProgress } = useScroll();
  
  // Transitions for Logo and Navigation
  const logoScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.4]);
  const logoYDesktop = useTransform(scrollYProgress, [0, 0.2], ["0vh", "-42vh"]);
  const logoYMobile = useTransform(scrollYProgress, [0, 0.2], ["-15vh", "-42vh"]);
  const logoY = isMobile ? logoYMobile : logoYDesktop;
  const logoOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 1]);
  
  const navOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 1]);
  const navScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.7]);
  const navGap = useTransform(scrollYProgress, [0, 0.2], [96, 48]); 

  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  const contactRef = useRef(null);
  const isContactInView = useInView(contactRef, { amount: 0.2 });

  // Hide header when in overlays
  const isOverlayOpen = selectedProject || showAbout || showProjects;

  // Prevent scroll when an overlay is open
  useEffect(() => {
    if (selectedProject || showAbout || showProjects) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject, showAbout, showProjects]);

  return (
    <div className="bg-[#fafaf8] min-h-screen font-sans selection:bg-black selection:text-white text-black" ref={containerRef}>
      <CustomCursor />
      {/* Fixed Navigation Header */}
      {!isOverlayOpen && (
        <motion.div 
          style={{ 
            opacity: logoOpacity,
          }}
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-[75]"
        >
          <div className="relative w-full max-w-7xl px-6 h-full flex items-center justify-center">
            {/* Navigation Buttons - Locked to the left margin */}
            <motion.div 
              initial={{ opacity: 1, x: 0, y: 0 }}
              animate={{ 
                opacity: isContactInView ? 0 : 1,
                x: isContactInView ? (isMobile ? 0 : -400) : 0,
                y: isContactInView ? (isMobile ? 450 : 0) : (isMobile ? "12vh" : 0),
                pointerEvents: isContactInView ? 'none' : 'auto'
              }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{ scale: navScale }}
              className="absolute inset-0 md:inset-auto md:left-12 md:top-1/2 md:-translate-y-1/2 flex flex-row md:flex-col items-center justify-center md:justify-start gap-6 md:gap-4 pointer-events-auto"
            >
              <motion.button
                onClick={() => setShowAbout(true)}
                className="w-24 h-24 md:w-28 md:h-28 bg-white text-black rounded-full flex flex-col items-center justify-center shadow-2xl border border-zinc-100 transition-all duration-500 hover:bg-pink-300 hover:text-white hover:border-pink-300 hover:scale-110 active:scale-95 group"
              >
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold leading-tight text-center px-4 transition-transform group-hover:scale-110">Sobre Mí</span>
              </motion.button>
              
              <motion.button
                onClick={() => setShowProjects(true)}
                className="w-24 h-24 md:w-28 md:h-28 bg-white text-black rounded-full flex flex-col items-center justify-center shadow-2xl border border-zinc-100 transition-all duration-500 hover:bg-pink-300 hover:text-white hover:border-pink-300 hover:scale-110 active:scale-95 group"
              >
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold leading-tight text-center px-4 transition-transform group-hover:scale-110">Proyectos</span>
              </motion.button>
            </motion.div>
            
            {/* Center Logo - Moves to top */}
            <motion.div 
              style={{ 
                scale: logoScale,
                y: logoY 
              }} 
              className="pointer-events-auto"
            >
              <Logo />
            </motion.div>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {/* Overlay Sections */}
        {showAbout && <AboutOverlay onClose={() => setShowAbout(false)} />}
        {showProjects && (
          <ProjectsOverlay 
            projects={projects} 
            onProjectSelect={(p) => setSelectedProject(p)} 
            onClose={() => setShowProjects(false)} 
          />
        )}
        {selectedProject && (
          <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="h-screen w-full flex items-center justify-center sticky top-0 overflow-hidden bg-black z-10 border-b border-zinc-100">
        
        {/* Logo and Nav are now in the fixed header above */}

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: scrollIndicatorOpacity }}
          className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${isSmallMobile ? 'bottom-8' : 'bottom-12'}`}
        >
          <span className="text-[9px] uppercase tracking-[0.6em] text-zinc-400 font-medium">Scroll</span>
          <div className="h-10 overflow-hidden relative w-4 flex justify-center">
            <motion.div 
              animate={{ 
                y: [-20, 20],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="text-white"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section 
        id="contacto"
        ref={contactRef}
        className="relative z-[100] bg-black text-white p-6 md:p-12 py-32 border-t border-zinc-800"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-8xl font-bold tracking-tighter font-sans mb-4">Contacto</h2>
            <p className="text-zinc-500 text-sm uppercase tracking-[0.4em] font-bold">Hablemos de tu próximo proyecto</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 w-full max-w-4xl">
            {/* Links and Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center md:items-start"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-8 block">Redes Sociales</span>
              <div className="flex flex-col gap-4 text-2xl font-bold font-sans">
                <a href="https://www.instagram.com/meniz.studio?igsh=eGpxam8yYXN2dm0x&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors">Instagram</a>
                <a href="https://www.linkedin.com/public-profile/settings/?trk=d_flagship3_profile_self_view_public_profile&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BN8wkrKm8QXmyCQk300ufgQ%3D%3D" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors">LinkedIn</a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col items-center md:items-start"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-8 block">Email</span>
              <a href="mailto:hmena@alumnesemad.cat" className="text-2xl font-bold lowercase tracking-tight hover:text-pink-300 transition-colors">
                hmena@alumnesemad.cat
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-6 md:p-12 md:pt-12 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0 bg-black text-white border-t border-zinc-800 relative z-20">
        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold"><span className="text-pink-300">meniz</span> studio — diseño gráfico</div>
      </footer>
    </div>
  );
}
