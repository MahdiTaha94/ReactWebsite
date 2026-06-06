import '../css/banner.css'
import bannerImg from "../assets/images/banner-img.png";
function Banner() {
  return (
    <section className="section main-banner" id="top" data-section="top">
<img src={bannerImg} alt="Banner" />
      <div className="container">
        <div className="row">
          <div className="col-6">
            <div className="caption">
              <h3>
                Innovation Begins When <br />
                <span>Knowledge<br /></span>
                Meets Technology
              </h3>

              <h4>
                Explore with us the next generation of
                <br />
                robotics and smart technology.
              </h4>

              <div className="main-button-blue">
                <div className="scroll-to-section">
                  <a href="#contact">Join Us</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;