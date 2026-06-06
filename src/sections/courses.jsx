import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import arduinoIcon from "../assets/images/arduino-icon.png";
import wedoIcon from "../assets/images/wedo-icon.png";
import scratchIcon from "../assets/images/scratch-icon.png";
import pythonIcon from "../assets/images/python-icon.png";
import mbot2Icon from "../assets/images/mbot2-icon.png";
import '../css/courses.css'

const courses = [
  {
    title: "Arduino",
    image: arduinoIcon,
    description:
      "Arduino is an open-source electronic platform used to build interactive projects and connect code with real-world hardware.",
  },
  {
    title: "Wedo",
    image: wedoIcon,
    description:
      "An educational robotics system that helps children build simple machines and bring them to life using coding.",
  },
  {
    title: "Scratch",
    image: scratchIcon,
    description:
      "A visual programming language where students code by snapping blocks together instead of typing complex code.",
  },
  {
    title: "Python",
    image: pythonIcon,
    description:
      "Learn how to write real code and build practical programs using one of the most popular programming languages in the world.",
  },
  {
    title: "mBot2",
    image: mbot2Icon,
    description:
      "Explore advanced robotics using the mBot2 platform, combining coding, sensors, and real-world problem solving.",
  },
];

function Courses() {
  return (
    <section
      className="section courses"
      id="courses"
      data-section="courses"
    >
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={25}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            576: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
            1200: {
              slidesPerView: 4,
            },
          }}
        >
          {courses.map((course, index) => (
            <SwiperSlide key={index}>
              <div className="item">
                <div className="icon">
                  <img src={course.image} alt={course.title} />
                </div>

                <div className="down-content">
                  <h4>{course.title}</h4>

                  <p>{course.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Courses;