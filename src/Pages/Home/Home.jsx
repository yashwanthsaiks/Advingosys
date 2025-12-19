import "./Home.css";
import Product from "../Product&Platforms/Product";
import Services from "../Services/Services";
import Industries from "../Industries/Industries";
import Careers from "../Careers/Careers";
import Contact from "../Contact/Contact";
import Sponsor from "../../components/Sponsor/Sponsor";
import Carousel from "../../components/Carousel/Carousel";
import main1 from "./Main-1.jpg";
import main2 from "./Main-2.jpg";
import main3 from "./Main-3.jpg";
import main4 from "./Main-4.jpg";
import main5 from "./Main-5.jpg";
// import sponsor1 from '../Services/Sponsor/logos/Anaplan.jpeg';
// import sponsor2 from '../Services/Sponsor/logos/google.png';
// import sponsor3 from '../Services/Sponsor/logos/JFROG.png';
// import sponsor4 from '../Services/Sponsor/logos/PgE.png';
// import sponsor5 from '../Services/Sponsor/logos/syscogent.jpeg.jpg';
// import sponsor6 from '../Services/Sponsor/logos/matilda.png';
import sponsor1 from "../../components/Sponsor/logos/Anaplan.jpeg";
import sponsor2 from "../../components/Sponsor/logos/google.png";
import sponsor3 from "../../components/Sponsor/logos/JFROG.png";
import sponsor4 from "../../components/Sponsor/logos/PgE.png";
import sponsor5 from "../../components/Sponsor/logos/syscogent.jpeg.jpg";
import sponsor6 from "../../components/Sponsor/logos/matilda.png";

const slides = [
  {
    image: main1,
    alt: "Technology Transformation",
    title: "Unmatched Core to Experience Transformation",
    description:
      "Advingosys helps businesses transform – from core to experience – to thrive in the future marketplace.",
  },
  {
    image: main2,
    alt: "Generative AI for Enterprises",
    title: "Unleashing Cognitive & Generative AI for IT Enterprises",
    description:
      "Helping enterprises transform at speed, bringing agility, resilience, and efficiency.",
  },
  {
    image: main3,
    alt: "AI Platform",
    title: "Advingosys Artificial Intelligence",
    description:
      "An AI platform enabling organizations to develop and deploy cognitive-powered digital applications at scale.",
  },
  {
    image: main4,
    alt: "Quality Engineering",
    title: "Advingosys Quality Engineering",
    description:
      "Reimagining quality with end-to-end automation for speed, reliability, and predictability.",
  },
  {
    image: main5,
    alt: "Disruptive Technologies",
    title: "Harness Disruptive Tech for Business Growth",
    description:
      "Empowering businesses with Data & AI, Blockchain, Cybersecurity, IoT, and more.",
  },
];

const sponsorLogos = [
  { src: sponsor1, alt: "Anaplan Logo" },
  { src: sponsor2, alt: "google" },
  { src: sponsor3, alt: "JFROG Logo" },
  { src: sponsor4, alt: "PgE Logo" },
  { src: sponsor5, alt: "Syscogent Logo" },
  { src: sponsor6, alt: "Matilda Logo" },
 ,
];
const Home = () => {
  return (
    <div className="home-wrapper">
      <div id="home" className="container-one">
        <Carousel
          slides={slides}
          loop={true}
          autoplay={true}
          autoplayDelay={3000}
        />
      </div>
      <div id="sponsor">
        <Sponsor
          logos={sponsorLogos}
          title="Our Trusted Partners"
          subtitle="Join a network of industry leaders driving innovation."
        />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="products">
        <Product />
      </div>
      <div id="industries">
        <Industries />
      </div>
      <div id="careers">
        <Careers />
      </div>
      <div id="contacts">
        <Contact />
      </div>
    </div>
  );
};
export default Home;
