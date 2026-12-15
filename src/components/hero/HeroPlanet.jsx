import "./HeroPlanet.css";
import Planet from "./Planet";
import Orbit  from "./Orbit";

/* No icons — clean text labels only */
const ORBITS = [
  { size: 240, duration: 12, reverse: false, label: "Selenium"     },
  { size: 300, duration: 17, reverse: true,  label: "REST Assured" },
  { size: 360, duration: 22, reverse: false, label: "Java"         },
  { size: 420, duration: 28, reverse: true,  label: "Python"       },
  { size: 480, duration: 35, reverse: false, label: "TestNG"       },
  { size: 540, duration: 42, reverse: true,  label: "Appium"       },
  { size: 600, duration: 50, reverse: false, label: "Postman"      },
  { size: 660, duration: 58, reverse: true,  label: "Jenkins"      },
  { size: 720, duration: 67, reverse: false, label: "Docker"       },
  { size: 780, duration: 76, reverse: true,  label: "Spring Boot"  },
];


const HeroPlanet = () => (
  <div className="planet-scene">
    <Planet />
    {ORBITS.map((o, i) => (
      <Orbit
        key={i}
        size={o.size}
        duration={o.duration}
        reverse={o.reverse}
        index={i}
      >
        {o.label}
      </Orbit>
    ))}
  </div>
);

export default HeroPlanet;
