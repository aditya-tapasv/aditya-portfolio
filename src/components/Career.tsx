import { useRef } from "react";
import "./styles/Career.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Career = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current || !dotRef.current) return;

    gsap.to(dotRef.current, {
      y: "100%", // Animates down the timeline
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });
  }, { scope: containerRef });

  return (
    <div className="career-section section-container" ref={containerRef}>
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot" ref={dotRef}></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science & Engineering</h4>
                <h5>Puducherry Technological University</h5>
              </div>
              <h3>2022–26</h3>
            </div>
            <p>
              CGPA: 7.30 (Last Sem GPA: 8.02). Relevant coursework: DSA, OOPs, Algorithms. <br />
              Projects: Real-time Object Detection & Distance Estimation (YOLO + TensorFlow).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Computer Vision Intern</h4>
                <h5>Egnaro Software Solutions Pvt. Ltd.</h5>
              </div>
              <h3>Dec 2024–May 2025</h3>
            </div>
            <p>
              Collaborated in a team of five to train YOLO models across multiple 50-epoch cycles. Annotated bounding boxes and built a dataset from scratch to improve detection performance. Engineered pipelines to increase accuracy from 56% to 84%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Leadership & Extra-Curricular</h4>
                <h5>PTU & RFC India</h5>
              </div>
              <h3>2022–26</h3>
            </div>
            <p>
              Class Representative (120+ students) coordinating academics and events. Joint Secretary of Literary Club, leading debate society. Marshalling Team for RFC India 2025 (international off-road motorsports event).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
