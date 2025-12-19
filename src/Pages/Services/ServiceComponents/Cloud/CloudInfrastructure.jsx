import main1 from "./CLD-3.jpg";
import main2 from "./CLD-2.jpg";
import main3 from "./CLD-4.jpg";
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from "../bulletin.svg";
const CloudInfrastructure = () => {
  const slides = [
    {
      image: main1,
      alt: "Technology Transformation",
      title: "Packaged ERP on Cloud : ",
      description:
        "We offer cloud compliance for cloud transformation and formulate ERP cloud roadmap and advisory, UX and cloud integration, ERP cloud migration service, and extending solutions on cloud platform services (PaaS), empowering you to maximize the business benefits.",
    },
    {
      image: main2,
      alt: "Generative AI for Enterprises",
      title: "AdvinGosys blaze Your Path to Cloud :",
      description:
        "We provides comprehensive set of services, solutions and frameworks that help our customers accelerate their cloud journey and become future ready",
    },
    {
      image: main3,
      alt: "AI Platform",
      title: "Harnessing the power of the Cloud :",
      description:
        " We offer cloud compliance for cloud transformation and formulate ERP cloud roadmap and advisory, UX and cloud integration, ERP cloud migration service, and extending solutions on cloud platform services (PaaS), empowering you to maximize the business benefits.",
    },
  ];

  const genAICards = [
    {
      icon: FaShieldAlt,
      text: " Ensure Cloud Security & Compliance",
      description:
        "Protect your cloud environment with robust security frameworks and meet all regulatory standards confidently.",
    },
    {
      icon: FaHandshake,
      text: "Build Trust in Cloud Performance",
      description:
        "Deliver consistent uptime, reliability, and transparency in cloud operations and services.",
    },
    {
      icon: FaGlobe,
      text: "Access Cloud Experts Globally",
      description:
        "Collaborate with certified cloud architects and engineers skilled in AWS, Azure, GCP, and hybrid solutions.",
    },
    {
      icon: FaFlask,
      text: "Optimize, Experiment & Scale",
      description:
        "Test cloud-native solutions, optimize workloads, and scale your infrastructure with agility and precision.",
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
          <h2 style={{ marginBottom: "20px" }}>Cloud & Infrastructure Services</h2>
          <p>
            Welcome to Advingosys Cloud & Infrastructure, your trusted partner
            in building agile, secure, and future-ready IT environments. We help
            organizations modernize their infrastructure, optimize cloud
            adoption, and drive operational resilience through scalable,
            cloud-first strategies.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With deep technical expertise across public, private, and hybrid
            clouds, we deliver end-to-end infrastructure services—ranging from
            cloud migration and virtualization to infrastructure automation,
            monitoring, and support. Our solutions are designed to reduce costs,
            enhance security, and align IT operations with business needs.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>
            <b>Differentiate</b>
          </h2>
          <ul>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Certified professionals across AWS, Azure, GCP, and hybrid cloud
              platforms
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Infrastructure-as-Code (IaC), DevOps, and automation-driven
              delivery
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              24/7 infrastructure monitoring, optimization, and support services
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Secure, compliant, and cost-optimized cloud architecture
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Scalable, resilient solutions tailored to evolving
              business demands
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
          Cloud Infrastructure
        </h1>
        <p style={{ color: "black", fontSize: "1.2rem", marginTop: "50px" }}>
          As cloud computing moves to a more optimized state, companies will
          continue to leverage a number of public, private, hybrid, and edge
          computing solutions to diversify their products and services and to
          bring flexible and secure solutions closer to their customers.
          AdvinGosys’s enterprise transformation and cloud modernization
          offerings help companies achieve a strong cloud return on investment
          (ROI) and transformative business-based results. Our cloud
          capabilities, which are built on a set of robust offerings, services,
          solutions, and domain expertise, work to drive and realize the value
          proposition of the cloud for our clients.
        </p>
        <br />
        <h1 style={{ color: "black", fontSize: "2rem", marginTop: "40px" }}>
          <b>
            Ensuring business agility and leveraging digital technologies to
            drive revenue growth and improved customer experience are the
            driving forces behind the ongoing adoption and optimization of cloud
            transformation capabilities.
          </b>
        </h1>
        <ul
          style={{
            color: "black",
            fontSize: "1.2rem",
            margin: "50px 40px",
            padding: "0 60px",
            listStyle: "none",
            paddingLeft: "20px",
          }}
        >
          <li
            style={{ margin: "10px 0", display: "flex", alignItems: "center" }}
          >
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Strategic advisory solutions for ever-evolving, unique, and
            multi-cloud strategies
          </li>
          <li
            style={{ margin: "10px 0", display: "flex", alignItems: "center" }}
          >
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            The use of accelerators, automation, and artificial intelligence
            (AI) to improve the security, efficiency, and velocity of cloud
            migration and modernization
          </li>
          <li
            style={{ margin: "10px 0", display: "flex", alignItems: "center" }}
          >
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            The implementation of comprehensive cloud strategies that address
            governance, sovereignty, compliance, and cost management
          </li>
          <li
            style={{ margin: "10px 0", display: "flex", alignItems: "center" }}
          >
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            End-to-end, at-scale cloud modernization services that leverage
            global talent and current hyperscaler solutions
          </li>
        </ul>
        <h2 style={{ marginTop: "40px", fontSize: "2rem", color: "black" }}>
          AdvinGosys's cloud transformation engagements enable both continued
          cloud adoption and application modernization within the cloud.
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "90px",
          }}
        ></div>
      </div>
      <GenAISection
        title={
          "We Solve Cloud Infrastructure Challenges with Scalable, Secure Solutions"
        }
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default CloudInfrastructure;
