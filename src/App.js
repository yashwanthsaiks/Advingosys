import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import BusinessOperation from "./Pages/Services/ServiceComponents/BusinessOperations/BusinessOperation";
import DataAnalytics from "./Pages/Services/ServiceComponents/DataAnalytics/DataAnalytics";
import CloudInfrastructure from "./Pages/Services/ServiceComponents/Cloud/CloudInfrastructure";
import EngineeringServices from "./Pages/Services/ServiceComponents/EnggServices/EngineeringServices";
import ITConsulting from "./Pages/Services/ServiceComponents/ITconsulting/ITConsulting";
import ITEnterpriseApplication from "./Pages/Services/ServiceComponents/ITEnterprise/ITEnterpriseApplication";
import MedicalBilling from "./Pages/Services/ServiceComponents/MedicalBilling/MedicalBilling";
import TestingQA from "./Pages/Services/ServiceComponents/QA/TestingQA";




import ContactForm from './components/ContactForm/ContactForm'
import CareerForm from './components/CareerForm/CareerForm'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Service/BusinessOperation" element={<BusinessOperation />} />
        <Route path="/Service/CloudInfrastructure" element={<CloudInfrastructure />} />
        <Route path="/Service/DataAnalytics" element={<DataAnalytics />} />
        <Route path="/Service/EngineeringServices" element={<EngineeringServices />} />
        <Route path="/Service/ITConsulting" element={<ITConsulting />} />
        <Route path="/Service/ITEnterpriseApplication" element={  <ITEnterpriseApplication />} />
        <Route path="/Service/MedicalBilling" element={<MedicalBilling />} />
        <Route path="/Service/TestingQA" element={<TestingQA />} />
        <Route path="/Contact" element={<ContactForm />} />
        <Route path="/LateralHiring" element={<CareerForm />} />

      </Routes>
    </Router>
  );
};

export default App;
 