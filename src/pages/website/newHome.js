import { useEffect, useState } from "react";
import { NewNavbar } from "../../components/website/navbar";
import { LandingPageHero } from "../../components/website/hero";
import { WhatWeDoCard } from "../../components/website/cards/homeCards";
import { Footer } from "../../components/website/footer";
import { SectionHead } from "../../components/website/sectionHead";

import { PreOrderBtn } from "../../components/website/buttons";

//images
// import bookone from "../../assets/website/images/books/bookone.png";
// import booktwo from "../../assets/website/images/books/booktwo.png";
import toam from "../../assets/website/images/books/TOAM.jpeg";
import wmedsfl from "../../assets/website/images/books/WMEDSL.jpeg";
import wmedsfk from "../../assets/website/images/books/WMEDSK.jpeg";
import oisurvived from "../../assets/website/images/books/OHISURVIVED.jpeg";

import google_logo from "../../assets/website/images/books/google-logo.png"
import { BecomeAuthorCTA } from "./authors";

import "./newHome.css";

const LandingPage = () => {
  return (
    <>
      <NewNavbar />
      <LandingPageHero />
      <WhatWeDoCard />
      <OurProcesses />
      <BooksSection/>
      <BecomeAuthorCTA />
      <GoogleReviewSection/>
      <Footer />
    </>
  );
};


const steps = [
  {
    title: "Initiate Contact",
    text: "Reach us by call, online form or email. We're here to help you get where you want to go.",
    color: "#5eb251",
  },
  {
    title: "Exploratory Meeting",
    text: "We set up a physical or virtual meeting to understand your project and your creative vision.",
    color: "#0087cb",
  },
  {
    title: "Agree on Terms",
    text: "Once we agree, we put the terms in writing and get the project started.",
    color: "#f15a24",
  },
  {
    title: "Project Closure",
    text: "We wrap up with a final meeting where every deliverable is handed over.",
    color: "#fbb03b",
  },
];

const OurProcesses = () => (
  <section className="py-5 section-soft">
    <div className="container">
      <SectionHead eyebrow="How it works" title="Our processes" />

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
        {steps.map((step, i) => (
          <div className="col" key={step.title}>
            <div className="step" style={{ "--c": step.color }}>
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h5>{step.title}</h5>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);


// const OurProcesses = () => {
//   return (
//     <div
//       className="container-fluid py-5"
//       // style={{ backgroundColor: "#fbb03b" }}
//     >
//       {" "}
//       <h3 className="text-center">
//         <b>OUR PROCESSES</b>
//       </h3>
//       {/* <h4 className="ms-5">Our Processes</h4> */}
//       <div className="row justify-content-evenly mt-5 mx-5">
//         <div className="col-lg-6 col-md-6 col-sm-10 d-flex align-items-stretch">
//           <div className="d-lg-flex align-items-center">
//             <div className="mx-3">
//               <h1 className="processesNumber">01.</h1>
//             </div>
//             <div className="card-body mx-3">
//               <h4 className="card-title">
//                 <b> Initiate Contact</b>
//               </h4>
//               <p className="card-text">
//                 Feel free to contact us through call, online forms, or email. We
//                 are here to assist you in achieving your objectives.
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="col-lg-6 col-md-6 col-sm-10 d-flex align-items-stretch mt-5">
//           <div className="d-lg-flex align-items-center">
//             <div className="mx-3">
//               <h1 className="processesNumber">02.</h1>
//             </div>
//             <div className="card-body mx-3">
//               <h4 className="card-title">
//                 <b> Exploratory Meeting</b>
//               </h4>
//               <p className="card-text">
//                 We arrange a physical or virtual meeting to comprehensively
//                 comprehend your project's scope and appreciate your creative
//                 vision.
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="col-lg-6 col-md-6 col-sm-10 d-flex align-items-stretch mt-5">
//           <div className="d-lg-flex align-items-center">
//             <div className="mx-3">
//               <h1 className="processesNumber">03.</h1>
//             </div>
//             <div className="card-body mx-2">
//               <h4 className="card-title">
//                 <b>Agree on Terms</b>
//               </h4>
//               <p className="card-text">
//                 Once we've reached a consensus, the agreed-upon terms are
//                 formalized, setting the stage for project commencement.
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="col-lg-6 col-md-6 col-sm-10 d-flex align-items-stretch mt-5">
//           <div className="d-lg-flex align-items-center">
//             <div className="mx-3">
//               <h1 className="processesNumber">04.</h1>
//             </div>
//             <div className="card-body mx-3">
//               <h4 className="card-title">
//                 <b>Project Closure</b>
//               </h4>
//               <p className="card-text">
//                 Our final meeting is a project closure, during which all
//                 deliverables are officially transferred and concluded.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

const books = [
  {
    title: "Threads of a Mind",
    brief: "An intimate collection of reflections that invites readers into the author’s inner world.",
    cover: toam,
  },
  {
    title: "Wetin My Eyes Don See For Lagos",
    brief:  "Authentic Lagos stories, capturing the vibrant spirit, struggles, and triumphs of life in Nigeria's most dynamic city.",
    cover: wmedsfl,
  },
  {
    title: "Wetin My Eyes Don See For Kaduna",
    brief: "Different voices rise in tribute, painting with language the history, pride, resilience, and spirit that make Kaduna truly timeless.",
    cover: wmedsfk,
    full: true,
  },
  {
    title: "Oh! I Survived",
    brief: "Oh! I Survived follows overlapping lives and quiet battles, showing that survival isn't always loud and that we're defined not by what breaks us but by what we rise from.",
    cover: oisurvived,
    cta: { text: "Pre-order", href: "https://forms.gle/S4Jt3XjSsP9PUW5t7" },
    full: true,
  },
];

// const BooksSection = () => {
//   return (
//     <section className="py-5">
//       <div className="container">
//         <div className="text-center mb-5">
//           <span className="text-warning fw-bold text-uppercase small d-block mb-2" style={{ letterSpacing: '2px' }}>The Library</span>
//           <h3 className="fw-bold mt-0">CURATED THOUGHTS & STORIES</h3>
//         </div>

//         {/* First Book: Image LEFT, Text RIGHT (Desktop) */}
//         <div className="row align-items-center justify-content-center my-5 gx-md-5">
//           <div className="col-lg-5 col-md-5 text-center mb-4 mb-md-0">
//             <img src={toam} alt="Threads of a Mind" className="img-fluid book-img-responsive" />
//           </div>
//           <div className="col-lg-5 col-md-6 text-md-start text-start px-4 px-md-0">
//             <h3 className="fw-bold mb-3">Threads of a Mind</h3>
//             <div className="yellow-border-box mb-4">
//               <p className="text-muted mb-0">
//               Thread of a Mind by Titilayo Ekundayo is an intimate collection of reflections that invites readers into the author’s inner world. Through honest thoughts and quiet observations, the book explores the beliefs, fears, questions, and moments that shape how we see ourselves and the world around us.
//               </p>
//             </div>
//             <PreOrderBtn />
//           </div>
//         </div>

//         {/* Second Book: Text LEFT, Image RIGHT (Desktop) */}
//         {/* On mobile, this will stack as: Text then Image */}
//         <div className="row align-items-center justify-content-center my-5 gx-md-5">
//           <div className="col-lg-5 col-md-6 text-md-start text-start px-4 px-md-0 order-2 order-md-1">
//             <h3 className="fw-bold mb-3">Wetin My Eyes Don See For Lagos</h3>
//             <div className="yellow-border-box mb-4">
//               <p className="text-muted mb-0">
//                 An anthology of authentic Lagos stories, capturing the vibrant spirit, struggles, and triumphs of life in Nigeria's most dynamic city.
//               </p>
//             </div>
//             <PreOrderBtn />
//           </div>
//           <div className="col-lg-5 col-md-5 text-center mb-4 mb-md-0 order-1 order-md-2">
//             <img src={wmedsfl} alt="Lagos Stories" className="img-fluid book-img-responsive" />
//           </div>
//         </div>
//       </div>

      
//     </section>
//   );
// };



const useCoverColor = (src) => {
  const [color, setColor] = useState("#fbb03b");

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const size = 40;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, size, size);
      const { data } = ctx.getImageData(0, 0, size, size);

      let r = 0, g = 0, b = 0, total = 0;
      for (let i = 0; i < data.length; i += 4) {
        const max = Math.max(data[i], data[i + 1], data[i + 2]);
        const min = Math.min(data[i], data[i + 1], data[i + 2]);
        if (min > 220 || max < 40) continue;
        const weight = ((max - min) / max) ** 2;
        r += data[i] * weight;
        g += data[i + 1] * weight;
        b += data[i + 2] * weight;
        total += weight;
      }
      if (total > 0) {
        setColor(`rgb(${Math.round(r / total)}, ${Math.round(g / total)}, ${Math.round(b / total)})`);
      }
    };
  }, [src]);

  return color;
};

const BookTile = ({ book }) => {
  const color = useCoverColor(book.cover);

  return (
    <article className="book-tile tint" style={{ "--c": color }}>
      <div className="book-art">
        <img src={book.cover} alt={book.title} className="book-cover" />
      </div>
   <div className="book-action">
  <PreOrderBtn text={book.cta?.text} href={book.cta?.href} />
</div>
    </article>
  );
};


const BooksSection = () => {
  return (
    <section className="py-5">
      <div className="container">
        {/* <div className="text-center mb-4">
          <span
            className="text-warning fw-bold text-uppercase small d-block mb-2"
            style={{ letterSpacing: "2px" }}
          >
            The Library
          </span>
          <h3 className="fw-bold mt-0">CURATED THOUGHTS & STORIES</h3>
        </div> */}

         <SectionHead eyebrow="The Library" title="Curated thoughts & stories" />

        <div className="books-grid">
          {books.slice(0, 8).map((book) => (
            <BookTile key={book.title} book={book} />
          ))}
        </div>

        <div className="text-center mt-4">
          <a href="/store" className="books-more">Browse all books →</a>
        </div>
      </div>
    </section>
  );
};

const GoogleReviewSection = () => {
  return (
    <section className="py-5 bg-light border-top border-bottom">
      <div className="container tight-review-container">
        <div className="row align-items-center justify-content-center text-center text-md-start">
          <div className="col-md-7 mb-3 mb-md-0">
            <h4 className="fw-bold mb-1">Help Us Shape the Narrative</h4>
            <p className="text-muted mb-0 small">
              Your voice matters. Share your thoughts on Google and help our community grow.
            </p>
          </div>
          <div className="col-md-auto ms-md-4">
            <a 
              href="https://bit.ly/JoleviGoogleReview" 
              className="google-review-pill-styled" 
              target="_blank" 
              rel="noopener noreferrer"
            >
             <img 
                src={google_logo} 
                alt="Google" 
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  marginRight: '12px',
                  flexShrink: 0, // This prevents the shrinking
                  objectFit: 'contain' 
                }} 
              />
              <span>Review us on Google</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
