import React from "react";
import "./Programmes.css";

const programmes = [
  {
    image: "/play group.png",
    icon: "/playgroup1.png",
    title: "PlayGroup",
    description:
      "Children in this age group as identified as Toddlers. Children are born curious. They begin to explore the...",
    age: "2 - 3 Years",
    duration: "3 Hours/Day",
  },
  {
    image: "/nursery.png",
    icon: "/nursery1.png",
    title: "Nursery",
    description:
      "The child is now identified as a Pre-schooler. (Mandatory level 1 of Foundational Stage as per NEP)...",
    age: "3 - 4 Years",
    duration: "3 Hours/Day",
  },
  {
    image: "/junior kg.png",
    icon: "/junior kg1.png",
    title: "Junior KG. / Senior KG.",
    description:
      "This is level 2 and 3 of Foundational Stage 1 – Mandatory as per NEP...",
    age: "4 - 5 Years",
    duration: "4 Hours/Day",
  },
  {
    image: "/teacher.png",
    icon: "/teacher (1).png",
    title: "Teacher Training Programme",
    description:
      "Zee Learn Preschool Teacher Training Programme has set unrivalled standards in the CDE space...",
    age: "",
    duration: "",
  },
];

const Programmes = () => {
  return (
    <section className="programmes-section">

      <div className="programmes-container">

        <h2 className="programmes-title">Programmes</h2>

        <div className="programmes-cards">

          {programmes.map((item, index) => (
            <div className="programme-card" key={index}>

              <div className="card-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="card-body">

                <div className="card-icon">
                  <img src={item.icon} alt="" />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <a href="/">Read More</a>

                {item.age && (
                  <div className="card-footer">

                    <div>
                      <span>Admission Age Group</span>
                      <p>{item.age}</p>
                    </div>

                    <div>
                      <span>Duration</span>
                      <p>{item.duration}</p>
                    </div>

                  </div>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Programmes;