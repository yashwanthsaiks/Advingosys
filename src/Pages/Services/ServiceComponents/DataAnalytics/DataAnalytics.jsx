import { TiCloudStorage } from "react-icons/ti";
import { IoIosAnalytics } from "react-icons/io";
import { IoMdAnalytics } from "react-icons/io";
// import main1 from "./DataAnalytics/DA-1.jpg";
// import main2 from "./DataAnalytics/DA-2.jpg";
// import main3 from "./DataAnalytics/DA-3.jpg";
import main1 from "./DA-1.jpg";
import main2 from "./DA-2.jpg";
import main3 from "./DA-3.jpg";
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import bulletIcon from "../bulletin.svg";
const DataAnalytics = () => {
  const slides = [
    {
      image: main1,
      alt: "Technology Transformation",
      title: "Unlock The Power Of Your Enterprise Data",
      description:
        "AdvinGosys help clients navigate challenges in the data era with effective frameworks, capabilities, and solutions covering the entire spectrum of data management and analytics services.",
    },
    {
      image: main2,
      alt: "Generative AI for Enterprises",
      title: "Empowering Business with Data : Next-Gen Analytics Solutions",
      description:
        "AdvinGosys offer a robust Data and Analytics service that empowers businesses worldwide to make smart decisions, innovate, and grow.",
    },
    {
      image: main3,
      alt: "AI Platform",
      title: "Unlocking Insights with Vertical-Specific Analytics Solutions",
      description:
        "We provide a comprehensive suite of capabilities across the entire data value chain leveraging the latest, cutting-edge trends and innovative solutions.",
    },
  ];

  const genAICards = [
    {
      icon: FaShieldAlt,
      text: "Ensure Data Governance & Compliance",
      description:
        "Secure your data, maintain privacy, and adhere to industry regulations with robust governance practices.",
    },
    {
      icon: FaHandshake,
      text: "Build Trust in Data-Driven Decisions",
      description:
        "Deliver accurate, transparent, and actionable insights that drive smarter business strategies.",
    },
    {
      icon: FaGlobe,
      text: "Access Top Data & Analytics Experts",
      description:
        "Collaborate with skilled data scientists, analysts, and BI professionals across various domains.",
    },
    {
      icon: FaFlask,
      text: "Analyze, Visualize & Scale Insights",
      description:
        "Unlock the power of your data with advanced analytics, intuitive dashboards, and scalable solutions.",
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
          <h2 style={{ marginBottom: "20px" }}>Data & Analytics Services</h2>
          <p>
            Welcome to Advingosys Data & Analytics, your trusted partner in
            transforming data into actionable insights. We empower businesses to
            make smarter decisions, optimize performance, and unlock new growth
            opportunities through data-driven strategies.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With deep expertise in data engineering, analytics, and BI, we offer
            end-to-end solutions—from data integration and warehousing to
            advanced analytics, dashboards, and AI-powered insights. Our
            approach helps identify trends, close gaps, and create a scalable
            data ecosystem aligned with your business goals.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>
            <b>Differentiate</b>
          </h2>
          <ul
            style={{ listStyle: "none", paddingRight: "30px" }}
          >
            <li style={{ display: "flex", alignItems: "center" }}>
              {" "}
              <img
                src={bulletIcon}
                width="12"
                height="12"
                alt="bullet"
                style={{ marginRight: "10px" }}
              />
              Full-spectrum data services: ingestion, modeling, visualization,
              and AI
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
              Expertise in modern data platforms (Snowflake, Azure, Power BI,
              Tableau, etc.)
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
              Real-time analytics and predictive modeling capabilities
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
              Governance-first approach with strong data quality and compliance
              focus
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
              Insight-driven strategies that enable faster,
              smarter decision-making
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
          Data Analytics
        </h1>
        <h2>
          It’s time to speed up your data management with AdvinGosys’s Data
          Engineering that provides a fit-for-purpose architecture
        </h2>
        <br />
        <p style={{ color: "black", fontSize: "1.2rem" }}>
          The surge in the data generated and captured by organizations is
          overwhelming. As a result, the ability to harness, manage, and analyze
          data has become imperative. Moreover, with the availability of a
          plethora of technology options and differing architectures to choose
          from, these organizations require expertise to decide on what is the
          best suitable for them. Other challenges like technology sprawl, a
          high-tech debt, non-optimal utilization of scarce resources, and
          multiple processes and frameworks bog organizations down as they
          strive to build a data-driven decision-making culture.
          <br /> AdvinGosys’s data engineering accelerators help these
          businesses to speed up their data management using industry-leading
          toolkits that follow a tech-agnostic approach and outcome-driven data
          pipelines.
        </p>
        <br />
        <div>
          <h1 style={{ color: "black", fontSize: "2.5rem", marginTop: "40px" }}>
            Make winning real-time decisions with modern data architecture
          </h1>
          <p style={{ color: "black", fontSize: "1.2rem", margin: "30px 0" }}>
            AdvinGosys’s consulting offerings help organizations rationalize
            data assets to develop a data modernization roadmap. Our proven
            delivery methodology, technology expertise, and a certified pool of
            global consultants enable businesses to drive seamless data
            orchestration by:
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "20px",
              paddingBottom: "40px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <div>
                {" "}
                <TiCloudStorage size={50} color="black" />
              </div>

              <h2>Analyzing data landscape</h2>
            </div>
            <div style={{ borderLeft: "2px solid black" }}></div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <div>
                {" "}
                <IoIosAnalytics size={50} color="black" />
              </div>

              <h2>Determining the right cloud solution</h2>
            </div>
            <div style={{ borderLeft: "2px solid black" }}></div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <div>
                <IoMdAnalytics size={50} color="black" />
              </div>

              <h2>Enabling data systems and analytics</h2>
            </div>
          </div>
        </div>
      </div>
      <GenAISection
        title={
          "We Solve Data & Analytics Challenges with Insight-Driven Solutions"
        }
        cards={genAICards}
      />
      <Contact />
    </div>
  );
};

export default DataAnalytics;
