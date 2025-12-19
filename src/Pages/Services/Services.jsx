// 
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import GenAISection from "../../components/GenAI/GenAISection";
import { FaShieldAlt, FaHandshake, FaGlobe, FaFlask } from "react-icons/fa";
import "./Services.css";

const genAICards = [
  {
    icon: FaShieldAlt,
    text: "Navigate Security & Legal Hurdles",
    
  },
  {
    icon: FaHandshake,
    text: "Build Trust in Gen AI Output",
   
  },
  {
    icon: FaGlobe,
    text: "Access World-class AI Talent Pool",
   
  },
  {
    icon: FaFlask,
    text: "Experiment & Scale",
    
  },
];



const Services = () => {
  return (
    <>
      <div className="container-three">
        <h2>
         <span style={{fontSize:"2.5rem"}}>Our Services & Capabilities :</span> 
        </h2>
        <div style={{marginTop:"20px" }}>
        <ServiceCard />
        </div>
        <hr class="custom-line"></hr>

        <div style={{marginTop:"95px" }}>
        <GenAISection
        title="We Solve Gen AI Adoption Challenges with Cutting-Edge Solutions"
        cards={genAICards}
      />
        </div>
        <hr class="custom-line"></hr>
        
      </div>
    </>
  );
};
export default Services;