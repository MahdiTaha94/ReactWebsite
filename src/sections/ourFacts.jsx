import facts1 from "../assets/images/facts1.jpg";
import facts2 from "../assets/images/facts2.jpg";
import facts3 from "../assets/images/facts3.jpg";
import facts4 from "../assets/images/facts4.jpg";

import "../css/ourFacts.css";

function OurFacts() {
  return (
    <section className="our-facts" id="about">
      <div className="facts-container">

        {/* LEFT SIDE */}
        <div className="facts-left">
          <h4>
            At Robocrafters Academy, we are dedicated to inspiring young minds
            through learning, creativity, and innovation. Our programs combine
            education with hands-on activities, helping children develop academic
            skills, critical thinking, and self-confidence in a supportive environment.
            From robotics, coding, and STEM programs we provide engaging experiences
            that encourage every child to explore their talents and reach their full potential.
            Our mission is to create a safe, welcoming space where learning becomes
            an exciting journey of discovery and growth.
          </h4>
        </div>

        {/* RIGHT SIDE */}
        <div className="facts-right">
          <div className="image-grid">

            <img src={facts1} alt="facts1" />
            <img src={facts2} alt="facts2" />
            <img src={facts3} alt="facts3" />
            <img src={facts4} alt="facts4" />

          </div>
        </div>

      </div>
    </section>
  );
}

export default OurFacts;