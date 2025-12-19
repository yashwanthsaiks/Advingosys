import { FaMagnifyingGlass } from "react-icons/fa6";
import { MdDesignServices } from "react-icons/md";
import { FaHandshakeSimple } from "react-icons/fa6";
import main1 from "./QA-1.jpg";
import main2 from "./QA-2.jpg";
import main3 from "./QA-3.jpg";
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from "../bulletin.svg";

const slides = [
  {
    image: main1,
    alt: "Technology Transformation",
    title: "AdvinGosys Testing Services : ",
    description:
      "Offering a wide range of solutions to drive digital initiatives, including AI-driven test automation, ML-based predictive analytics, chip-to-cloud, devSecOps, bot-assisted test support, and a performance guarantee, ensuring the highest standards are consistently met throughout the testing lifecycle.",
  },
  {
    image: main2,
    alt: "Generative AI for Enterprises",
    title: "AI for Quality Engineering :",
    description:
      "We’ve harnessed the advances in machine learning, the availability of algorithms using popular scripting languages such as Python, and faster and cheaper computing power to accelerate testing significantly.",
  },
  {
    image: main3,
    alt: "AI Platform",
    title:
      "Leveraging AI/ML to Accelerate and Enhance Test Data Management efficiency :",
    description:
      "Our TDM solution provides data automation through data sub-setting, masking, and synthetic data generation. It allows testers to store, share, and reuse data sets to enhance testing efficiency and produce accurate test data quickly.",
  },
];

const genAICards = [
  {
    icon: FaShieldAlt,
    text: "Ensure Quality & Compliance",
    description:
      "Validate applications against industry standards and regulatory requirements with rigorous QA processes.",
  },
  {
    icon: FaHandshake,
    text: "Build Confidence in Software Releases",
    description:
      "Deliver bug-free, high-performing software through automated and manual testing you can trust.",
  },
  {
    icon: FaGlobe,
    text: "Access Expert QA Engineers",
    description:
      "Leverage global QA talent skilled in functional, performance, security, and usability testing.",
  },
  {
    icon: FaFlask,
    text: " Test, Iterate & Scale Fast",
    description:
      "Quickly run test cycles, gather insights, and scale quality assurance across projects with precision.",
  },
];

const TestingQA = () => {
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
          <h2 style={{ marginBottom: "20px" }}>Quality Assurance & Testing Services</h2>
          <p>
            Welcome to Advingosys QA & Testing, your trusted partner in
            delivering flawless digital experiences. We help businesses ensure
            their software is reliable, secure, and high-performing by
            implementing rigorous, end-to-end testing strategies across the
            development lifecycle.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With strong technical and domain expertise, we provide comprehensive
            QA solutions including functional, performance, security, and
            automation testing. Our approach identifies bugs early, improves
            release quality, and accelerates time-to-market—while aligning with
            your business goals.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>
            <b>Differentiate</b>
          </h2>
          <ul style={{ listStyle: "none", paddingRight: "40px" }}>
            <li style={{ display: "flex", alignItems: "center", margin:"5px 0"}}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Expertise in manual and automated testing across platforms
            </li>
            <li style={{ display: "flex", alignItems: "center" , margin:"5px 0"}}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Test strategy aligned with Agile, DevOps, and CI/CD practices
            </li>
            <li style={{ display: "flex", alignItems: "center", margin:"5px 0" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Domain-specific QA for web, mobile, enterprise, and cloud
              applications
            </li>
            <li style={{ display: "flex", alignItems: "center" , margin:"5px 0"}}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Robust defect tracking, reporting, and continuous improvement
            </li>
            <li style={{ display: "flex", alignItems: "center" , margin:"5px 0"}}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Quality-first mindset with measurable outcomes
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
        <h1 style={{ color: "black", fontSize: "3rem", marginBottom: "20px" }}>
          Testing & QA
        </h1>
        <p style={{ color: "black", fontSize: "1.2rem", marginTop: "50px" }}>
          A failure to identify inefficiencies in a system impacts the software
          delivery and impedes the digital transformation journey. Therefore, it
          is crucial to establish robust value stream mapping and automation
          strategies enabled by an enterprise’s metrics-driven approach.
          <br />
          As a leader in digital and cloud transformation with deep engineering
          expertise, AdvinGosys is well-positioned to solve challenges by
          offering:
        </p>
        <br />
        <ul style={{ listStyle: "none", paddingLeft: "20px", fontSize: "1.2rem" }}>
          <li
            style={{ display: "flex", alignItems: "center" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Best-of-breed quality engineering practices, platforms, tools, and
            solution accelerators
          </li>
          <li
            style={{ display: "flex", alignItems: "center" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Experience with leading industry COTS and open-source tools
          </li>
          <li
            style={{ display: "flex", alignItems: "center" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Sustainable talent transformation model that enables superior
            end-to-end engineering capabilities{" "}
          </li>
        </ul>
        <h1 style={{ margin: "40px 0 30px 0" }}>
          What differentiates AdvinGosys’s digital assurance services from our
          competitors?
        </h1>
        <p style={{ color: "black", fontSize: "1.2rem" }}>
          Our three-phase digital assurance approach – Discover, Design, and
          Deliver – provides our clients end-to-end quality engineering and
          assurance. First, we discover and create an actionable roadmap based
          on our client’s current context and desired target. Then, we design a
          QE process to implement life cycle automation based on our findings
          from the discovery phase. Finally, we deliver automation leveraging
          our factory model.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
            gap: "80px",
            marginTop: "80px",
            padding: "0 40px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              backgroundColor: "#1a1a1a",
              borderRadius: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                margin: "20px 30px",
              }}
            >
              <FaMagnifyingGlass size={35} color="#2ac4d1" />
              <h2 style={{ color: "#2ac4d1" }}>Discover</h2>
            </div>
            <ul style={{ padding: "10px 40px", listStyle: "none" }}>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#2ac4d1" }}>Assessment: </b>Assess the
                current SDLC Capability Levels by evaluating the value streams
              </li>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#2ac4d1" }}>Baseline Scoring: </b>Arrive at
                a baseline score card for the overall performance index,
                capability, and practice scores
              </li>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#2ac4d1" }}>Actionable Roadmap: </b>Create a
                roadmap that includes tool and process rationalization and the
                business value priority matrix
              </li>
            </ul>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              backgroundColor: "#1a1a1a",
              borderRadius: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                margin: "20px 30px",
              }}
            >
              <MdDesignServices size={35} color="#9945e3" />
              <h2 style={{ color: "#9945e3" }}>Design</h2>
            </div>
            <ul style={{ padding: "10px 40px", listStyle: "none" }}>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#9945e3" }}>QE Blueprint:</b>Setting up
                standardized SOPs, processes, and strategies for E2E QE (Quality
                Engineering) process
              </li>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#9945e3" }}>Prototyping / Piloting: </b>
                Piloting of appropriate test frameworks and accelerators,
                enabling rapid prototyping, and implementation
              </li>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#9945e3" }}>Test Infrastructure: </b>Design
                and create test infrastructure required for the QE process
              </li>
            </ul>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              backgroundColor: "#1a1a1a",
              borderRadius: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                margin: "20px 30px",
              }}
            >
              <FaHandshakeSimple size={35} color="#3b5ee8" />
              <h2 style={{ color: "#3b5ee8" }}>Deliver</h2>
            </div>
            <ul style={{ padding: "10px 40px", listStyle: "none" }}>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#3b5ee8" }}>Automation Coverage: </b>
                Hyperautomation covers release automation, test automation, and
                infrastructure and operations automation
              </li>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#3b5ee8" }}>Test Artifacts: </b> Run test
                execution to provide key deliverables in a timely fashion
              </li>
              <li
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "#3b5ee8" }}>Team Ramp-Up:</b>Factory model
                comprising of a core flex team offers scaled delivery
              </li>
            </ul>
          </div>
        </div>
        <div
          style={{
            marginTop: "50px",
            textAlign: "center",
            padding: "20px 50px",
            marginTop: "50px",
          }}
        >
          <h1 style={{ fontSize: "3rem" }}>
            Help clients navigate through their digital transformation journey
            by leveraging end-to-end engineering capabilities.
          </h1>
        </div>
      </div>
      <GenAISection
        title={
          "We Solve QA Challenges with Reliable, Scalable Testing Solutions"
        }
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default TestingQA;
