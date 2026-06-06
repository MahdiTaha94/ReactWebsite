import "../css/testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">

        <div className="section-title">
          <h2>What Parents Say</h2>
          <p>Feedback from our students and families</p>
        </div>

        <div className="testimonials-grid">

          <div className="testimonial-card">
            <p>
              "My son has become much more interested in technology and problem-solving since joining Robocrafters Academy."
            </p>
            <h4>Sarah M.</h4>
            <p>Parent</p>
          </div>

          <div className="testimonial-card">
            <p>
              "The robotics and coding classes are engaging and fun. The instructors are excellent with children."
            </p>
            <h4>Ahmad K.</h4>
            <p>Parent</p>
          </div>

          <div className="testimonial-card">
            <p>
              "My daughter loves attending every week. She has learned teamwork, creativity, and coding skills."
            </p>
            <h4>Rana T.</h4>
            <p>Parent</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;