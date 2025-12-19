import "./Careers.css";
import { useNavigate } from "react-router-dom";
const Careers=()=>{
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/LateralHiring"); // Redirects to the form component
  }
    return(
        <div className="container-two">
        <h1>Careers : We hire</h1>
        <div className="container-two-a">
          <h1>Entry Level & Internships</h1>
          <p>Start your career journey with exciting opportunities.</p>
          <button onClick={handleExploreClick}>Explore</button>
        </div>
        <div class="vertical-line"></div>

        <div className="container-two-b">
          <h1>Lateral Hiring</h1>
          <p>Explore challenging and exciting opportunities across India.</p>
          <button onClick={handleExploreClick}>Apply</button> 
        </div>
      </div>
    )
}
export default Careers;