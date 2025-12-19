import "./Industries.css";
import PDF_QA from "../../Data/AdvinGosys Quality Engineering.pdf";
import PDF_NLP from "../../Data/Customizing NLP Summarization with MLOps .pdf"
import PDF_DEVops from "../../Data/IT Modernaization and DevOps Automation.pdf"
import PDF_SUPP from "../../Data/Transformation and Support for Data and Analytics Applications for a  Leading Retailer .pdf"
import PDF_AI from "../../Data/Whitepaper - Levarage AI & Cloud to Enable globalization and Optimization.pdf";
import img1 from './INDST-1.jpg';
import img2 from './INDST-2.jpg';
import img3 from './INDST-3.jpg';
import img4 from './INDST-4.jpg';
import img5 from './INDST-5.jpg';
import img6 from './INDST-6.jpg';
import React from "react";
import ExplorationCard from "../../components/ExplorationCard/ExplorationCard";




// import HoverCard from "../../components/HoverCard/HoverCard";

const cards = [
  {
    id: "Spotlight1",
    title: "AI Consulting",
    description: "Helping businesses integrate AI into their workflows.",
    pdfLink: PDF_QA,
    imgScr: img1,
    
  },
  {
    id: "Spotlight2",
    title: "Cloud Solutions",
    description: "Modernizing IT with cloud-based solutions and automation.",
    pdfLink: PDF_NLP,
    imgScr: img2,
  },
  {
    id: "Spotlight3",
    title: "DevOps Automation",
    description: "Modernizing IT with cloud-based solutions and automation.",
    pdfLink: PDF_DEVops,
    imgScr: img3,
  },
  {
    id: "Spotlight4",
    title: "Data & Analytics",
    description: "Modernizing IT with cloud-based solutions and automation.",
    pdfLink: PDF_SUPP,
    imgScr: img6,
  },
  {
    id: "Spotlight5",
    title: "AI Leveraging",
    description: "Modernizing IT with cloud-based solutions and automation.",
    pdfLink: PDF_AI,
    imgScr: img5,
  },
];

const Industries = () => {
  return (
  <>
  <h1 style={{marginLeft:"50px"}}>Case Studies</h1>
    <div className="industry-services">
    {/* {services.map((service) => (
      <HoverCard
        key={service.id}
        title={service.title}
        description={service.description}
        imgSrc={service.imgScr}
        pdfLink={service.pdfLink}
      />
    ))} */}
    {/* <div className="Scroller"></div> */}
 
    <ExplorationCard cards={cards} />
  </div>
  </>
  );
};
export default Industries;
