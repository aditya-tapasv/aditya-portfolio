import { useEffect, useRef } from "react";
import { useLoading } from "../../context/LoadingProvider";

const Scene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    // Fulfill the loading state so the app reveals
    setLoading(100);

    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;

      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;

      const rotateX = y * -25;
      const rotateY = x * 25;

      imageRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    };

    const handleMouseLeave = () => {
      if (imageRef.current) {
        imageRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [setLoading]);

  return (
    <div className="character-container" ref={containerRef} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', perspective: '1000px' }}>
      <div className="character-model" style={{ position: 'relative', width: '350px', height: '450px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <img
          ref={imageRef}
          src="/images/aditya-face.png"
          alt="Aditya Pandey"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            transition: 'transform 0.1s ease-out',
            transformStyle: 'preserve-3d',
            zIndex: 10
          }}
        />
        <div className="character-rim" style={{ position: 'absolute', inset: '-10px', borderRadius: '34px', background: 'linear-gradient(45deg, rgba(255,255,255,0.1), transparent)', zIndex: 5, pointerEvents: 'none' }}></div>
      </div>
    </div>
  );
};

export default Scene;
