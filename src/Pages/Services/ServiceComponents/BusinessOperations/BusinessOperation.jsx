import BO1 from "./BO-4.jpg";
import BO2 from "./BO-2.jpg";
import BO3 from "./BO-3.jpg";
import Carousel from "../../../../components/Carousel/Carousel";
import GenAISection from "../../../../components/GenAI/GenAISection";
import Contact from "../../../Contact/Contact";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from "../bulletin.svg";
const BusinessOperation = () => {
  const slides = [
    {
      image: BO1,
      alt: "Technology Transformation",
      title:
        "AdvinGosys leading the charge with AI-led Intelligent Platform Operations Services",
    },
    {
      image: BO2,
      alt: "Generative AI for Enterprises",
      title:
        "Business Processes Specialized consulting services to optimize operations, enhance efficiency and achieve goals.",
    },
    {
      image: BO3,
      alt: "AI Platform",
      title:
        "Business Operations with AdvinGsys Digitally-enabled ecosystem services to develop self-service operations and transform human agents into smart advisors.",
    },
  ];
  const genAICards = [
    {
      icon: FaShieldAlt,
      text: "Ensure Operational Compliance & Efficiency",
      description:
        "Align processes with regulatory standards and best practices to reduce risk and improve productivity.",
    },
    {
      icon: FaHandshake,
      text: "Build Trust in Operational Workflows",
      description:
        "Enhance transparency, accuracy, and accountability across your business operations.",
    },
    {
      icon: FaGlobe,
      text: "Access Cross-functional Ops Experts",
      description:
        "Partner with seasoned professionals in finance, HR, logistics, and supply chain to drive operational excellence.",
    },
    {
      icon: FaFlask,
      text: "Optimize, Automate & Scale Operations",
      description:
        "Refine workflows, implement automation tools, and scale efficiently as your business grows.",
    },
  ];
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
          <h2 style={{ marginBottom: "20px" }}>IT Business Operations Consulting</h2>
          <p>
            Welcome to Advingosys IT Business Operations, your trusted partner
            in streamlining, optimizing, and transforming operational workflows.
            We empower organizations to enhance productivity, reduce
            inefficiencies, and drive operational excellence across departments
            using technology and strategy.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With strong operational and technical expertise, we provide
            customized consulting services that align with your business goals.
            Our approach involves analyzing current workflows, identifying
            bottlenecks, and designing scalable solutions—covering everything
            from process automation to cross-functional collaboration and
            performance monitoring.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>
            <b >Differentiate</b>
          </h2>
          <ul style={{ listStyle: "none", paddingLeft: "20px" }}>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Process-driven, efficiency-first approach
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Proven expertise in enterprise operations and digital tools
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Agile methodologies for fast deployment and iteration
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Data-backed decisions and performance metrics
            </li>
            <li>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Focus on scalability, sustainability, and long-term growth
            </li>
          </ul>
        </div>
      </div>
      <div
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
        <h1 style={{ color: "black", fontSize: "3rem", marginBottom: "20px" }}>
          Business Operation
        </h1>
        <h3 style={{ color: "black", fontSize: "1.7rem" }}>
          Most modern organizations face challenges in overcoming traditional
          knowledge process outsourcing (KPO) and business process outsourcing
          (BPO) barriers.
        </h3>
        <br />
        <p style={{ color: "black", fontSize: "1.2rem" }}>
          Manual processes combined with people-centric transactional ownership
          cause additional burdens for businesses. That’s why digital
          transformation tools are essential to effectively lower costs, reduce
          time to market, and enhance insights into the market and customers.
          Companies must implement digital operations' strategies to have a
          significant business impact on the top line to overcome internal
          restrictions on implementing cost-effective digital operations'
          services.
        </p>
        <br />
        <p style={{ color: "black", fontSize: "1.2rem" }}>
          AdvinGosys’s digital operations includes digital automation, complete
          business ownership, cognitive intelligence use, and data-centric
          business automation implementation for holistic business scalability
          and resilience. Our digital engineering tools and optimization
          techniques can grow your operations quickly and improve your internal
          teams’ quality, productivity, and retention. We have helped our
          clients to achieve:
        </p>
        <ul
          style={{ color: "black", fontSize: "1.2rem", padding: "40px 60px" }}
        >
          <li style={{ margin: "20px" }}>20% to 30% cost reduction</li>
          <li style={{ margin: "20px" }}>25% to 30% productivity gain</li>
        </ul>
        <div
          style={{
            display: "flex",
            height: "250px",
          }}
        >
          <h1
            style={{
              color: "black",
              fontSize: "2rem",
              padding: "0 25px",
            }}
          >
            AdvinGosys's digital operations services
          </h1>
          <div style={{ borderLeft: "2px solid black", height: "200px" }}></div>
          <p
            style={{
              color: "black",
              fontSize: "1.2rem",
              padding: "30px 55px",
              marginTop: "10px",
            }}
          >
            AdvinGosys advocates an execute–engage–energize (E3) methodology,
            which focuses on building relationships and collaborations to
            deliver excellent outcomes. The E3 methodology provides actionable
            insights into core process gaps, internal processes, and service
            design to improve time to market significantly. AdvinGosys’s
            operational rigor provides a digitally-engineered, first-time-right
            result using a portfolio of business transformation services to
            deliver a superior customer experience with intelligent insights.
          </p>
        </div>
      </div>
      <GenAISection
        title="We Solve Business Operations Challenges with Streamlined, Scalable Solutions"
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default BusinessOperation;
