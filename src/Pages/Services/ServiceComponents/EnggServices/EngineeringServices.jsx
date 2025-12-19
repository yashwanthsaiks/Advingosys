import main1 from "./ES-1.jpg";
import main2 from "./ES-2.jpg";
import main3 from "./ES-3.jpg";
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from "../bulletin.svg";
const slides = [
  {
    image: main1,
    alt: "Technology Transformation",
    title: "AdvinGosys Integrated Engineering Solutions",
    description:
      "Our Integrated Engineering Solutions (IES) delivers solutions enabling “Digital Engineering Enterprise” across automotive, industrial, telecom, and healthcare",
  },
  {
    image: main2,
    alt: "Generative AI for Enterprises",
    title: "AdvinGosys Engineering Services",
    description:
      "We believe in engineering tomorrow with sustainable solutions at the center and exceptional experiences at the forefront.",
  },
  {
    image: main3,
    alt: "AI Platform",
    title: "Accelerating Engineering Future",
    description:
      "Our approach of accelerating outcomes, inventing better products and transforming businesses into digital as - Engineer.",
  },
];

const genAICards = [
  {
    icon: FaShieldAlt,
    text: " Ensure Compliance & Engineering Standards",
    description:
      "Meet industry regulations and quality benchmarks with precision-engineered solutions.",
  },
  {
    icon: FaHandshake,
    text: "Build Trust in Product & System Reliability",
    description:
      "Deliver high-performance designs and systems that stand up to real-world demands.",
  },
  {
    icon: FaGlobe,
    text: "Access World-Class Engineering Talent",
    description:
      "Partner with experienced mechanical, electrical, civil, and software engineers across global markets.",
  },
  {
    icon: FaFlask,
    text: "Design, Test & Scale Efficiently",
    description:
      "Accelerate development cycles, validate performance, and scale engineered solutions with confidence.",
  },
];

const EngineeringServices = () => {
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
          <h2 style={{ marginBottom: "20px" }}>Engineering Services</h2>
          <p>
            Welcome to Advingosys Engineering Services, your trusted partner in
            delivering innovative, high-quality engineering solutions. We
            support organizations across industries in turning complex ideas
            into scalable, real-world systems through precision, expertise, and
            a commitment to excellence.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With cross-disciplinary expertise, we offer comprehensive
            engineering services—from product design and development to system
            integration and lifecycle support. Our consultative approach
            identifies gaps, improves efficiency, and drives innovation across
            mechanical, electrical, embedded, and software engineering domains.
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
              Multi-domain engineering expertise under one roof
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
              End-to-end product and system engineering lifecycle support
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
              Simulation, prototyping, and design validation capabilities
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
              Agile and iterative development for faster innovation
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
              Quality-focused, standards-compliant delivery (ISO,
              ASME, IEEE, etc.)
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
          Engineering Services
        </h1>
        <p style={{ color: "black", fontSize: "1.2rem", marginTop: "50px" }}>
          The pandemic has accelerated digital transformation, and businesses
          are embracing emerging technologies like artificial intelligence (AI)
          to enhance the customer experience and stay closer to their customers.
          The technological shift and trends have propelled digital
          transformation and engineering of the next-generation applications to
          fuel growth, optimize costs and stay relevant and competitive.
          <br /> Enterprises face challenges in identifying the appropriate
          partners who can help them end-to-end in their transformation journey
          to innovate and develop new business models. <br />
          The challenges include:
        </p>
        <br />
        <ul style={{ padding: "10px 40px",listStyle: "none", paddingLeft: "20px" }}>
          <li
            style={{ color: "black", fontSize: "1.2rem", marginBottom: "10px", }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            The absence of a one-size-fits-all solution for moving monolithic
            systems to microservices-based and(remove and) resilient systems
          </li>
          <li
            style={{ color: "black", fontSize: "1.2rem", marginBottom: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            User experience is often looked at as a second step in digital
            transformation projects
          </li>
          <li
            style={{ color: "black", fontSize: "1.2rem", marginBottom: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Customers unwilling to bet on new technologies
          </li>
        </ul>
        <h1
          style={{ color: "black", fontSize: "3rem", margin: "50px 0 30px 0" }}
        >
          AdvinGosys’s Application Engineering practice enables customers to
          define enterprise architecture and resiliency.
        </h1>
        <p
          style={{ color: "black", fontSize: "1.2rem", paddingBottom: "40px" }}
        >
          The service leverages an experience-first approach and deep digital
          capabilities backed by strong engineering DNA. It includes Cloud
          Native development and deployment in application modernization and
          development scenarios. Application engineering involves creating,
          capturing, and integrating data into digital tools to support the
          design, development, deployment, and sustenance of products and
          solutions. It includes agile frameworks, modeling and simulation,
          artificial intelligence and machine learning, 3D printing, connected
          technologies, and augmented/virtual reality.
        </p>
      </div>
      <GenAISection
        title={
          "We Solve Engineering Challenges with Innovative, Scalable Solutions"
        }
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default EngineeringServices;
