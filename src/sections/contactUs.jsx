import "../css/contactUs.css";

function ContactUs() {
  return (
    
    <>

    
    <section className="contact-us" id="contact-us">
      <div className="container">

        <div className="contact-wrapper">

          {/* LEFT - FORM */}
          <div className="contact-form-box">

            <form id="contact">

              <h2>Let's get in touch</h2>

              <div className="form-grid">

                <input type="text" name="name" placeholder="YOUR NAME..." required />

                <input type="email" name="email" placeholder="YOUR EMAIL..." required />

                <input type="text" name="subject" placeholder="SUBJECT..." required />

                <textarea name="message" placeholder="YOUR MESSAGE..." required />

                <button type="submit">SEND MESSAGE NOW</button>

              </div>

            </form>

          </div>

          {/* RIGHT - INFO */}
          <div className="contact-info">

            <ul>
              <li>
                <h6>Phone Number</h6>
                <span>70587868</span>
              </li>

              <li>
                <h6>Email Address</h6>
                <span>robocrafterslb@gmail.com</span>
              </li>

              <li>
                <h6>Street Address</h6>
                <span>Hadat</span>
              </li>

              <li>
                <h6>Website URL</h6>
                <span>www.robocrafterlb.com</span>
              </li>
            </ul>

          </div>

        </div>

      </div>
    </section>
    
    </>
  );
}

export default ContactUs;