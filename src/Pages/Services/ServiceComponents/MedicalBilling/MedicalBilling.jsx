// import img1 from "./MedicalBilling/MD-1.jpg";
// import img2 from "./MedicalBilling/MD-2.jpg";

// import img4 from "./MedicalBilling/MD-4.jpg";
import img1 from "./MD-1.jpg";
import img2 from "./MD-2.jpg";
import img4 from "./MD-4.jpg";
import {
  MdSettingsSuggest,
  MdManageAccounts,
  MdDashboardCustomize,
} from "react-icons/md";
import React from "react";
import {
  FaUserShield,
  FaFileMedical,
  FaMoneyCheckAlt,
  FaFileInvoiceDollar,
  FaSyncAlt,
  FaCreditCard,
  FaExclamationTriangle,
  FaEnvelopeOpenText,
  FaUserCheck,
  FaUsers,
  FaUndoAlt,
  FaBriefcaseMedical,
  FaFileSignature,
  FaChartLine,
  FaPhoneSquareAlt,
} from "react-icons/fa";

import { TbDeviceDesktopAnalytics } from "react-icons/tb";
import { FaFileContract } from "react-icons/fa6";
import { GiRuleBook } from "react-icons/gi";
import { GoPasskeyFill } from "react-icons/go";
import { Ri24HoursFill } from "react-icons/ri";
import { GrUserExpert } from "react-icons/gr";
import { SiSoundcharts } from "react-icons/si";
import bulletIcon from "../bulletin.svg";
import Carousel from "../../../../components/Carousel/Carousel";
import Contact from "../../../Contact/Contact";
import GenAISection from "../../../../components/GenAI/GenAISection";
import Sponsor from "../../../../components/Sponsor/Sponsor";

import Sponsor1 from "../../../../components/Sponsor/MedicalBillingLogos/AdvancedMD.jpeg";
import Sponsor2 from "../../../../components/Sponsor/MedicalBillingLogos/Allscripts.png";
import Sponsor3 from "../../../../components/Sponsor/MedicalBillingLogos/Apixio.png";
import Sponsor4 from "../../../../components/Sponsor/MedicalBillingLogos/athenahealth.png";
import Sponsor5 from "../../../../components/Sponsor/MedicalBillingLogos/Centericity.png";

const genAICards = [
  {
    icon: MdSettingsSuggest,
    text: "Implement best practice, track and report progress",
  },
  {
    icon: TbDeviceDesktopAnalytics,
    text: "Optimize ERA & EFT",
  },
  {
    icon: FaFileContract,
    text: "Payer Contract Revision & low paid appeal",
  },
  {
    icon: MdManageAccounts,
    text: "Dedicated Account Manager",
  },
  {
    icon: GiRuleBook,
    text: "Practice Specific Rule",
  },
  {
    icon: GoPasskeyFill,
    text: "Credential Services",
  },
  {
    icon: Ri24HoursFill,
    text: "Submit claims within 24-48 hours",
  },
  {
    icon: MdDashboardCustomize,
    text: "Dashboards with pain areas for improvement",
  },
  {
    icon: GrUserExpert,
    text: "Industry Expertise",
  },
  {
    icon: SiSoundcharts,
    text: "Customized Reports",
  },
];

const sponsorLogos = [
  { src: Sponsor1, alt: "Anaplan Logo" },
  { src: Sponsor2, alt: "Microsoft Dynamics Logo" },
  { src: Sponsor3, alt: "Oracle Logo" },
  { src: Sponsor4, alt: "Salesforce Logo" },
  { src: Sponsor5, alt: "SAP Logo" },
];

const slides = [
  {
    image: img1,
    alt: "Maximize Reimbursements. Minimize Hassle.",
    title: "Maximize Reimbursements. Minimize Hassle.",
    description:
      "We Handle the Billing, You Focus on Healing, Your Trusted Partner in Medical Revenue Cycle Management",
  },
  {
    image: img2,
    alt: "From Claim to Payment—We’ve Got You Covered",
    title: "From Claim to Payment—We’ve Got You Covered",
    description:
      "Reliable, accurate medical billing services tailored to your practice. Reduce denials, accelerate reimbursements, and simplify your revenue cycle.",
  },
  {
    image: img4,
    alt: "Effortless Claims. Efficient Results.",
    title: "Effortless Claims. Efficient Results.",
    description:
      "End-to-end medical billing solutions that boost revenue and reduce administrative stress.Focus on patient care while we handle coding, claims, and collections with precision",
  },
];

const iconMap = [
  { text: "Insurance Eligibility", icon: <FaUserShield /> },
  { text: "ICD10 Coding", icon: <FaFileMedical /> },
  { text: "Charge Entry", icon: <FaMoneyCheckAlt /> },
  { text: "Claims Submission", icon: <FaFileInvoiceDollar /> },
  { text: "Clearing House Fixes", icon: <FaSyncAlt /> },
  { text: "Payment Posting", icon: <FaCreditCard /> },
  { text: "Denial Management", icon: <FaExclamationTriangle /> },
  { text: "Appeals Submission", icon: <FaEnvelopeOpenText /> },
  { text: "Insurance AR Follow-ups", icon: <FaUserCheck /> },
  { text: "Patient AR Follow-ups", icon: <FaUsers /> },
  { text: "Refunds & Balances", icon: <FaUndoAlt /> },
  { text: "Workers’ Compensation", icon: <FaBriefcaseMedical /> },
  { text: "Sending Statements", icon: <FaFileSignature /> },
  { text: "Monthly Reporting", icon: <FaChartLine /> },
  { text: "Telehealth Support", icon: <FaPhoneSquareAlt /> },
];



const MedicalBilling = () => {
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
          <h2 style={{ marginBottom: "20px" }}>
            Medical Billing & Revenue Cycle Management
          </h2>
          <p>
            Welcome to Advingosys Medical Billing Services, your trusted partner
            in managing healthcare revenue with precision and compliance. We
            help healthcare providers maximize reimbursements and streamline the
            billing process while maintaining full regulatory compliance and
            patient data security.
          </p>
        </div>
        <div style={{ width: "50%" }}>
          <h2 style={{ marginBottom: "20px" }}>Our Offerings</h2>
          <p>
            With deep domain expertise, we deliver tailored medical billing
            solutions aligned with your specialty and practice needs. Our
            end-to-end approach covers claims submission, coding, denial
            management, payment posting, and AR follow-ups—ensuring faster
            reimbursements and reduced revenue leakage.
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
              Certified coders and billing professionals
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
              HIPAA-compliant processes and secure data handling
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
              Specialty-focused billing expertise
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
              Real-time reporting and revenue insights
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
              Outcome-driven, transparent billing lifecycle
            </li>
          </ul>
        </div>
      </div>
      <div
        className="Primary-container"
        style={{
          margin: "25px 0",
          fontFamily: "Modern Sans, sans-serif",
          padding: "20px",
          backgroundColor: "#85d4d5",
          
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
          AdvinGosys Medical Billing and Health Care RCM
        </h1>
        <p style={{ color: "black", fontSize: "1.2rem", marginTop: "20px" }}>
          AdvinGosys Health Care RCM is a technology-driven Revenue Cycle
          Management company that offers comprehensive medical billing, coding,
          and analytics advisory services to top U.S. healthcare providers and
          hospitals. Our client-centric, results-oriented approach is supported
          by specialized teams of certified medical billers and coders who
          possess in-depth expertise in their respective fields. Our mission is
          to reduce your administrative burden by efficiently managing your
          billing processes.
        </p>
        <h1 style={{ margin: "20px 0" }}>Our Services</h1>
        <h3 style={{ margin: "20px" }}>
          {" "}
          Revenue Cycle Management is the process of managing your Office’s
          claims processing, payment and revenue generation.
        </h3>
        <p style={{margin:"20px 20px"}}><b>The service includes the following processes:</b></p>
          
        
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)", // 5 columns
            gap: "20px",
            padding: "20px 50px",
            listStyle: "none",
            margin: "20px 80px",

            
          }}
        >
          {iconMap.map((item, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "18px",
              }}
            >
              <span style={{ marginRight: "10px", color: "black" }}>
                {item.icon}
              </span>
              {item.text}
            </li>
          ))}
        </ul>
        <h1>Coding Services</h1>

        <ul style={{ listStyle: "none" ,padding:"20px 50px"}}>
          <li style={{ margin: "10px 0"}}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Chart review by Highly skilled and trained CPC Certified coders
          </li>
          <li style={{ margin: "10px 0"}}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Risk Adjustment Coding and Policy Review
          </li>
          <li style={{ margin: "10px 0"}}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Part C (HCC) Coding (Commercial and Federal)
          </li>
          <li style={{ margin: "10px 0"}}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Coding Audits: Focused yearly capture or encounter-based
          </li>
          <li style={{ margin: "10px 0"}}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />{" "}
            Medical Condition Clinical Analysis
          </li>
          <li style={{ margin: "10px 0"}}>
            {" "}
            <img
              src={bulletIcon}
              width="12"
              height="12"
              alt="bullet"
              style={{ marginRight: "10px" }}
            />
            Document indexing / EHR / EMR management
          </li>
        </ul>
        <br />
        <h2> Why AdvinGosys Medical Billing & Health Care RCM? </h2>

        <p style={{ margin: "15px 0",padding:"0px 20px 40px 20px"}}>
          Convert your expenses into your profit, and think of AdvinGosys
          Medical Billing & Health Care RCM as an extension of your own staff.
          Our goal is to provide the highest return on your claims and
          minimize your expenses.
        </p>
      </div>
      <GenAISection
        title="AdvinGosys Medical Billing & Health Care RCM"
        cards={genAICards}
      />
      <Sponsor
        logos={sponsorLogos}
        title="With Notable Systems Across"
        subtitle="We specialize in Practice Management Systems (PMR) and Electronic Health Records (EHR)"
      />
      <Contact />
    </div>
  );
};

export default MedicalBilling;
