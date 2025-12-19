// import main1 from "./ITconsulting/IT-1.jpg";
// import main2 from "./ITconsulting/IT-2.jpg";
// import main3 from "./ITconsulting/IT-3.jpg";
import main1 from './IT-1.jpg';
import main2 from './IT-2.jpg';
import main3 from './IT-3.jpg';
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from '../bulletin.svg';

const slides = [
  {
    image: main1,
    alt: "Consulting Services",
    title: "Consulting Serivces",
    description:
      "Advingosys Accelerating ,Transformation at the intersection of business, technology, and experience",
  },
  {
    image: main2,
    alt: "Generative AI for Enterprises",
    title: "Consulting in Data and AI",
    description:
      "AdvinGosys leverage technology, data, AI, and automation to drive large-scale digital transformation",
  },
  {
    image: main3,
    alt: "AI Platform",
    title: "Future forward Solutions",
    description:
      "Our consulting services and future-forward solutions create human-centric experiences that elevate customer experience and improve business growth",
  },
];

const genAICards = [
  {
    icon: FaShieldAlt,
    text: "Navigate Security & Compliance",
    description:
      "Ensure your IT infrastructure meets regulatory requirements and follows cybersecurity best practices.",
  },
  {
    icon: FaHandshake,
    text: " Build Trust in IT Systems",
    description:
      "Implement reliable, scalable, and transparent IT solutions that drive confidence and business continuity.",
  },
  {
    icon: FaGlobe,
    text: "Access Cloud Experts Globally",
    description:
      "Collaborate with certified cloud architects and engineers skilled in AWS, Azure, GCP, and hybrid solutions.",
  },
  {
    icon: FaFlask,
    text: "Test, Iterate & Scale Fast",
    description:
      "Quickly run test cycles, gather insights, and scale quality assurance across projects with precision.",
  },
];

const ITConsulting = () => {
  return (
    <div>
      <div style={{ height: "500px", width: "100%" }}>
        <Carousel
          slides={slides}
          loop={true}
          autoplay={true}
          autoplayDelay={3000}
        />
      </div>
      <div
        style={{
          margin: "25px 0",
          fontFamily: "Modern Sans, sans-serif",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "20px",
          gap: "35px",
        }}
      >
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Technology & Data Consulting</h2>
          <p>
            Welcome to Advingosys IT Consulting, your trusted partner in
            navigating the evolving digital landscape. We empower businesses by
            leveraging technology and data to drive innovation, efficiency, and
            sustainable growth.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With deep technical expertise, we provide tailored consulting
            services designed to align with your unique business objectives. Our
            transformative approach evaluates your current technology landscape,
            identifies gaps, and develops a strategic roadmap for digital
            transformation.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>
            <b>Differentiate</b>
          </h2>
          <ul style={{ listStyle: "none", paddingLeft: "20px" }}>
            <li>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Intelligent tool-led discovery.
            </li>
            <li>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Holistic approach with engineering empathy.
            </li>
            <li>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Rapid planning for a de-risked journey to the cloud (MVC)
            </li>
            <li>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Assurance-focused and outcome-driven.
            </li>
            <li>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Strategic thinking and thought leadership
            </li>
          </ul>
        </div>
      </div>
      <div
        className="Primary-container"
        style={{
          backgroundColor: "#85d4d5",
          padding: "40px",
          "--mask": `
          radial-gradient(241.87px at 50% 330px,#000 99%,#0000 101%) calc(50% - 240px) 0/480px 100%,
          radial-gradient(241.87px at 50% -210px,#0000 99%,#000 101%) 50% 120px/480px 100% repeat-x
        `,
          WebkitMask: "var(--mask)",
          mask: "var(--mask)",
          paddingTop: "160px",
          padding: "0 45px",
        }}
      >
        <h1 style={{ color: "black", fontSize: "3rem", marginBottom: "50px" }}>
          AdvinGosys IT Consulting
        </h1>
        <p style={{ color: "black" }}>
          Growing a business takes more than just ideas—it requires actionable
          solutions. Advingosys recognizes the vital link between cutting-edge
          technology and tangible business success. Solving real-world
          challenges goes beyond offering advice; it demands committed
          consultants who guide you in bridging the gap between disruptive
          innovations and measurable outcomes.
          <br />
          <br /> From AI and digital consulting to experience design and
          sustainability services, we leverage real-world data to transform
          ideas into competitive advantages.
          <br />
          <br /> At Advingosys, we believe the best consultants think like
          engineers. While anyone can generate ideas, bringing them to life
          requires a scientific, results-driven approach. That’s why we take an
          Engineering First approach to consulting. Our consultants work closely
          with engineers, fully immersed in solving your most complex
          challenges. From ideation to execution, we’re with you every step of
          the way, ensuring your vision becomes reality. At Advingosys, we don’t
          just propose solutions—we engineer them.
        </p>
        <br />
      </div>
      <GenAISection
        title={"We Solve IT Challenges with Strategic Consulting Solutions"}
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default ITConsulting;
