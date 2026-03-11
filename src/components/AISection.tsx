import { useEffect, useRef } from 'react';
import LiquidEther from './LiquidEther';
import './styles/AISection.css'; // We will create this

const AISection = () => {
    const imageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        // 3D Tilt effect mirroring the requested "img-animation" pattern
        const handleMouseMove = (e: MouseEvent) => {
            if (!imageRef.current) return;

            // Calculate normalized mouse coordinates
            const x = (e.clientX / window.innerWidth) - 0.5;
            const y = (e.clientY / window.innerHeight) - 0.5;

            // Calculate tilt angles based on mouse position
            const rotateX = y * -20;
            const rotateY = x * -20;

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
    }, []);

    return (
        <div className="ai-section section-container" id="ai-section" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            {/* LiquidEther Background directly utilizing the user's provided configuration */}
            <LiquidEther
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
                colors={['#5227FF', '#FF9FFC', '#B19EEF']}
                mouseForce={20}
                cursorSize={100}
                isViscous
                viscous={30}
                iterationsViscous={32}
                iterationsPoisson={32}
                resolution={0.5}
                isBounce={false}
                autoDemo
                autoSpeed={0.5}
                autoIntensity={2.2}
                takeoverDuration={0.25}
                autoResumeDelay={3000}
                autoRampDuration={0.6}
            />

            <div className="ai-container" style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: '0 5%' }}>
                <div className="ai-text-content" style={{ color: 'white', maxWidth: '50%' }}>
                    <h2 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1.1 }}>
                        Focus on <br />
                        <span style={{ color: '#FF9FFC' }}>Artificial Intelligence</span>
                    </h2>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, opacity: 0.9 }}>
                        Trained YOLO models on diverse datasets, boosting accuracy by 18%.
                        Passionate about exploring the evolving world of AI, building scalable ML systems,
                        and engineering solutions where innovation actually matters.
                    </p>
                </div>

                <div className="ai-model-container">
                    <div className="ai-model-wrapper" style={{ position: 'relative', width: '380px', height: '480px' }}>
                        {/* The 3D-like animated user image acting as the requested "robotic face" placeholder */}
                        <img
                            ref={imageRef}
                            src="/images/aditya-face.png"
                            alt="AI Focus"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: '30px',
                                boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 40px rgba(82, 39, 255, 0.4)',
                                transition: 'transform 0.1s ease-out',
                                transformStyle: 'preserve-3d',
                                border: '2px solid rgba(255, 255, 255, 0.2)'
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AISection;
