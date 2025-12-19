import main1 from "./ITE-1.jpg";
import main2 from "./ITE-2.jpg";
import main3 from "./ITE-3.jpg";
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from '../bulletin.svg';

const ITEnterpriseApplication = () => {
  const slides = [
    {
      image: main1,
      alt: "Technology Transformation",
      title: "AdvinGosys Enterprise Application Management (EAM)",
      description:
        "Our Enterprise Application Management (EAM) using intelligent tools, real-time data, and analytics to keep our clients ahead of the curve.",
    },
    {
      image: main2,
      alt: "Generative AI for Enterprises",
      title:
        "AdvinGosys as a one-stop destination for clients seeking cutting-edge solutions across various platforms : ",
      description:
        " It formed through the merger of SAP, Oracle, Salesforce, Microsoft, ServiceNow, digital process solutions, and enterprise digital services units, it stands as a comprehensive solution hub.",
    },
    {
      image: main3,
      alt: "AI Platform",
      title: "AdvinGosys Digital Enterprise Applications practice :",
      description:
        "Our Digital Enterprise Applications practice emerges as a powerhouse, a synergistic amalgamation of diverse expertise.",
    },
  ];

  const genAICards = [
    {
      icon: FaShieldAlt,
      text: "Ensure Security & Compliance Across Systems",
      description:
        "Protect enterprise data and ensure applications align with regulatory and IT governance standards.",
    },
    {
      icon: FaHandshake,
      text: "Build Trust in Enterprise Application Performance",
      description:
        "Deliver reliable, integrated, and user-friendly enterprise systems that support business growth.",
    },
    {
      icon: FaGlobe,
      text: "Access Skilled Enterprise App Experts",
      description:
        "Collaborate with specialists in ERP, CRM, SCM, HRM, and other core enterprise platforms.",
    },
    {
      icon: FaFlask,
      text: "Implement, Integrate & Scale Seamlessly",
      description:
        "Streamline application rollouts, optimize workflows, and scale enterprise solutions across departments.",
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
          <h2 style={{ marginBottom: "20px" }}>Enterprise Application Services</h2>
          <p>
            Welcome to Advingosys Enterprise Application Services, your trusted
            partner in implementing and optimizing mission-critical business
            systems. We empower organizations to drive efficiency,
            collaboration, and innovation through tailored enterprise software
            solutions.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With deep expertise across leading platforms, we deliver end-to-end
            services for ERP, CRM, SCM, and HRM systems—from implementation and
            integration to customization, support, and optimization. Our
            strategic approach ensures seamless alignment with your business
            objectives and operational workflows.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>
            <b>Differentiate</b>
          </h2>
          <ul style={{ listStyle: "none", paddingLeft: "20px" }}>
            <li style={{ display: "flex", alignItems: "center" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Certified experts across SAP, Oracle, Microsoft Dynamics,
              Salesforce & more
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Strong focus on user adoption, change management & training
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Agile delivery frameworks for faster go-live and ROI
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Integration with existing IT ecosystems and third-party tools
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Scalable, future-ready architecture and support models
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
          IT Enterprise & Applications
        </h1>
        <p style={{ color: "black", fontSize: "1.2rem" }}>
          Reimagine your enterprise resource planning (ERP) journey with
          AdvinGosys’s Enterprise Platforms services to address evolving
          customer expectations. At AdvinGosys, we help our clients to deliver
          on the promise of increased return on investment (ROI), faster time to
          market, and better decision-making. As organizations take significant
          strides to become future-ready, the focus is rapidly shifting towards
          increasing operational efficiencies and offering seamless customer
          experience. Legacy infrastructure, incapable of delivering data-driven
          insights, no longer fits the bill. The need of the hour is to become
          an intelligent enterprise. And critical drivers to achieve that are to
          follow continuous innovation and automation.
        </p>
        <br />
        <h1>
          <b>
            AdvinGosys helps enterprises embark on their journey to scale
            business.
          </b>
        </h1>
        <h2 style={{ margin: "15px 0" }}>
          By choosing the right solution and implementing and managing the
          platforms, we drive functional excellence for your business.
        </h2>
        <p style={{ color: "black", fontSize: "1.2rem" }}>
          Various business functions in an organization are the catalysts that
          fuel its performance and returns. It’s imperative to ensure functional
          excellence at the micro-level within every unit. AdvinGosys’s
          Enterprise Platforms services are a powerful and versatile enabler of
          success that helps businesses with its:
        </p>
        <ul style={{ listStyle: "none", paddingLeft: "20px 20px",fontSize: "1.2rem" }}>
          <li
            style={{ display: "flex", alignItems: "center",margin: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Intelligent and robust transformation services through an ERP
            portfolio coupled with the centralized process, methods, and
            accelerators
          </li>
          <li
           style={{ display: "flex", alignItems: "center",margin: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Engineering DNA driving innovation by combining deep industry
            expertise with next-gen technologies
          </li>
          <li
           style={{ display: "flex", alignItems: "center",margin: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Specializes in financial transformation using industry best
            practices to accelerate value delivered to our customers
          </li>
        </ul>
        <h1>Amplify business outcomes with the right platform</h1>
        <p style={{ color: "black", fontSize: "1.2rem", margin: "20px 0" }}>
          Using digital ERP transformation to shape your corporate strategy,
          drive long-term growth, and improve results, AdvinGosys’s Enterprise
          Platforms services can help you enjoy the following:
        </p>
        <ul style={{ listStyle: "none", paddingLeft: "20px 20px",fontSize: "1.2rem",paddingBottom: "20px" }}>
          <li
           style={{ display: "flex", alignItems: "center",margin: "10px" }}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Enhanced productivity
          </li>
          <li
           style={{ display: "flex", alignItems: "center",margin: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Accelerated business processes
          </li>
          <li
           style={{ display: "flex", alignItems: "center",margin: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Rapid response to disruption and new business demands
          </li>
          <li
          style={{ display: "flex", alignItems: "center",margin: "10px" }}
          >
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Tailored roadmap for customer’s digital adoption journey
          </li>
        </ul>
      </div>
      <GenAISection
        title={
          "We Solve Enterprise Application Challenges with Smart, Scalable IT Solutions"
        }
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default ITEnterpriseApplication;
