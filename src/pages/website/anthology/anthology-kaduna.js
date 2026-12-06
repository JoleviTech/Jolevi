import { useCallback, useEffect, useState } from "react";
import { NewNavbar } from "../../../components/website/navbar";
import { Footer } from "../../../components/website/footer";
import { PreOrderBtn } from "../../../components/website/buttons";
import cover from "../../../assets/website/images/books/WMEDSK.jpeg";
import "./anthology-kaduna.css";

const contributors = [
  { name: "Contributor One", photo: null, bio: "Short bio goes here." },
  { name: "Contributor Two", photo: null, bio: "Short bio goes here." },
  { name: "Contributor Three", photo: null, bio: "Short bio goes here." },
];

const initials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

const Portrait = ({ person }) =>
  person.photo ? (
    <img src={person.photo} alt={person.name} className="kc-photo" />
  ) : (
    <span className="kc-photo kc-initials">{initials(person.name)}</span>
  );

const BioModal = ({ person, close }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [close]);

  return (
    <div className="kc-backdrop" onClick={close}>
      <div
        className="kc-modal"
        role="dialog"
        aria-modal="true"
        aria-label={person.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="kc-close" onClick={close} aria-label="Close">
          &times;
        </button>
        <Portrait person={person} />
        <h4>{person.name}</h4>
        <p>{person.bio}</p>
      </div>
    </div>
  );
};

const AnthologyKaduna = () => {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <NewNavbar />

      <section className="kc-hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7 order-2 order-lg-1">
              <h1>Wetin My Eyes Don See For Kaduna</h1>
              <p className="kc-tagline">
                {contributors.length} voices. One city. Their Kaduna.
              </p>
              <p className="kc-lead">
                Kaduna, told by the people who live it. From the noise of the
                markets to the quiet of the evenings, these stories show the
                city as its own people see it.
              </p>
              <PreOrderBtn />
            </div>
            <div className="col-lg-5 order-1 order-lg-2 text-center">
              <img
                src={cover}
                alt="Wetin My Eyes Don See For Kaduna"
                className="kc-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="kc-head">
            <h3>Meet the contributors</h3>
            <p>{contributors.length} writers sharing their Kaduna</p>
          </div>

          <div className="kc-grid">
            {contributors.map((person) => (
              <button
                type="button"
                key={person.name}
                className="kc-card"
                onClick={() => setActive(person)}
              >
                <Portrait person={person} />
                <span className="kc-name">{person.name}</span>
                <span className="kc-more">Read bio</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="kc-cta">
        <div className="container text-center">
          <h3>Pre-orders are open</h3>
          <p>
            Reserve your copy of Wetin My Eyes Don See For Kaduna before it
            launches in January 2027.
          </p>
          <PreOrderBtn />
        </div>
      </section>

      <Footer />

      {active && <BioModal person={active} close={close} />}
    </>
  );
};

export default AnthologyKaduna;