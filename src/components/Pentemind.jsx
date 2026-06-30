import "./Pentemind.css";
const minds = [
  {
    icon: "/emp.png",
    title: "Empathetic Mind",
    subtitle: "Emotional Balance propogates real learning.",
    description:
      "Balancing self-awareness with consideration for others, the empathetic mind promotes both inward reflection and outward compassion, nurturing a sense of empathy and interconnectedness.",
  },
  {
    icon: "/con-mind.png",
    title: "Conscientious Mind",
    subtitle: "Knowledge Acquisition.",
    description:
      "Grounded in informed decision-making, the conscientious mind prioritises cognitive precision, equipping children with the discernment and responsibility to make thoughtful choices.",
  },
  {
    icon: "/foc-mind.png",
    title: "Focused Mind",
    subtitle: "Knowledge Retention.",
    description:
      "This is the mind that approaches tasks logically and persistently strives for mastery through dedicated practice and effort, emphasising both willpower and skill development.",
  },
  {
    icon: "/ana-mind.png",
    title: "Analytical Mind",
    subtitle: "Knowledge Application.",
    description:
      "The analytical mind is adept at making decisions based on logic, employing a process of observation, analysis, synthesis, and evaluation to tackle challenges and solve problems effectively.",
  },
  {
    icon: "/inv-mind.png",
    title: "Inventive Mind",
    subtitle: "Knowledge Development.",
    description:
      "Encouraging creative thinking beyond conventional boundaries, the inventive mind fosters imagination and innovation, inspiring children to explore new ideas and possibilities. By cultivating these five minds in tandem, Péntemind aims to empower children with the essential skills, values, and perspectives necessary to thrive in an ever-evolving world. Join us on this transformative journey of learning and growth, where the potential of every child is nurtured and celebrated.",
  },
];

const Pentemind = () => {
  return (
    <>
      {/* Hero Section */}

      <section className="pentemind-hero">

        <div className="hero-overlay">

          <div className="hero-left">

            <h1>Péntemind</h1>

          </div>

          <div className="hero-right">

            <img
              src="/pantemind.png"
              alt="Pentemind"
            />

          </div>

        </div>

      </section>
      <section className="pentemind-minds-section">
      <div className="pentemind-container">
       
        <h2 className="mind-heading">
          Péntemind is a set of 5 minds which are:
        </h2>

        {minds.map((mind, index) => (
          <div className="mind-item" key={index}>
            <div className="mind-icon">
              <img src={mind.icon} alt={mind.title} />
            </div>

            <div className="mind-content">
              <h3>
                {mind.title} :
                <span> {mind.subtitle}</span>
              </h3>

              <p>{mind.description}</p>
            </div>
          </div>
        ))}

      </div>
    </section>
    <section className="learning-section">
      <div className="learning-container">

        <div className="learning-image">
          <img
            src="/pantamind_new_img.svg"
            alt="Péntemind The Learning Minds"
          />
        </div>

        <div className="learning-content">

          <p className="intro-text">
            To foster the development of the 5 minds, we have taken the
            approach of Metacognition which emphasise on
            <strong> Learn–Unlearn–Relearn.</strong>
          </p>

          <p className="sub-heading">
            Péntemind's Unique Offerings as an Integrated Curriculum
          </p>

          <div className="offering-list">

            <p>
              <strong>Artsy</strong> – A path breaking art program that will
              teach children not only art but also appreciation of art
            </p>

            <p>
              <strong>Mental Might</strong> – A program that will help children
              understand diversity, inclusion, and make them aware of the
              interconnectedness
            </p>

            <p>
              <strong>Showstopper</strong> – A program that will teach children
              drama from planning to execution
            </p>

            <p>
              <strong>Tell-a-Tale</strong> – A program that provides opportunity
              to listen to stories that challenge gender stereotypes,
              understand right from wrong, scribble their own magical world
            </p>

            <p>
              <strong>Whirl & Twirl</strong> – A program that focus on the 5
              elements (Body, Action, Time, Space, and Energy) of dance
            </p>

            <p>
              <strong>Personality Development</strong> – A program that will
              help children enhance children's self-esteem and
              self-confidence
            </p>

            <p>
              <strong>Critical Thinking</strong> – A program that will help
              children develop systematic ways of thinking and reasoning
            </p>

            <p>
              <strong>Eco-Conscious</strong> – A program that teaches children
              to lead sustainable lives and make eco-friendly choices
            </p>

          </div>

        </div>

      </div>
    </section>
    </>
  );
};

export default Pentemind;