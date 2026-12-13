//JoinTheTeamBtn
//GetStartedBtn
//SubmitBtn

export const CreativesLink = () => {
  return (
    <>
      <a
        href="https://forms.gle/dVBbG4bWPPTNzfhc6"
        className="text-decoration-underline CreativesLink"
        target="_blank"
        rel="noreferrer"
        type="button"
      >
        Creatives <i className="bi bi-arrow-right"></i>
      </a>
    </>
  );
};
export const AuthorsLink = () => {
  return (
    <>
      <a
        href="https://docs.google.com/forms/d/1y3jtbbVYLJ9V9dldLTf5fQrywNclBzeUJ-lgwheMsGg/edit?usp=sharing_eip_se_dm&ts=6496c410"
        className="text-decoration-underline AuthorsLink"
        target="_blank"
        rel="noreferrer"
      >
        Authors <i className="bi bi-arrow-right"></i>
      </a>
    </>
  );
};


const FormBtn = ({ href, anchorClass = "", btnClass, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`text-decoration-none ${anchorClass}`}
  >
    <button type="button" className={`${btnClass} mx-1 mt-2`}>
      <b>{children}</b>
    </button>
  </a>
);

const WORK_WITH_US = "https://forms.gle/mWnkHhN5qmJ1DVJK6";

export const WorkWithUsBtn = () => (
  <FormBtn href={WORK_WITH_US} btnClass="WorkWithUsBtn btnText">Work With Us</FormBtn>
);

export const WorkWithUsBtnn = () => (
  <FormBtn href={WORK_WITH_US} btnClass="WorkWithUsBtnn btnText">Work With Us</FormBtn>
);

export const GetStartedBtn = () => (
  <FormBtn href={WORK_WITH_US} btnClass="WorkWithUsBtn btnText">Get Started</FormBtn>
);

export const ChallengeBtn = () => (
  <FormBtn
    href="https://chat.whatsapp.com/CsOm0fmgaQFD38b98i8qid"
    anchorClass="btnText linkColor"
    btnClass="JoinOurComunityBtn"
  >
    Join our Community
  </FormBtn>
);

export const PublishNowPayLaterBtn = () => (
  <FormBtn
    href="https://forms.gle/wuqyN4WWXq8MBYvK8"
    anchorClass="btnText linkColor"
    btnClass="PublishNowPayLaterBtn"
  >
    Publish now, Pay later
  </FormBtn>
);

export const GetaQuoteBtn = () => (
  <FormBtn href="https://forms.gle/xivFgq8rtsU4d5MeA" btnClass="WorkWithUsBtnn btnText">
    Get a quote
  </FormBtn>
);

export const JoinTheTeamBtn = () => (
  <FormBtn href="https://forms.gle/fQ6yZGwUNvco27H9A" btnClass="WorkWithUsBtnn btnText">
    Join the team
  </FormBtn>
);

const DEFAULT_PREORDER_HREF =
  "https://docs.google.com/forms/d/e/1FAIpQLSddijfqcoguOfqv5-QiE-jH4-g3LUnRrAA_qkp6Lo5NhK17iQ/viewform?usp=sharing&ouid=112731816547039664331";

export const PreOrderBtn = ({ text = "Buy Book", href = DEFAULT_PREORDER_HREF }) => (
  <FormBtn href={href} btnClass="WorkWithUsBtnn btnText">
    {text}
  </FormBtn>
);

// export const WorkWithUsBtn = () => {
//   return (
//     <>
//       <a
//         href="https://forms.gle/mWnkHhN5qmJ1DVJK6"
//         target="_blank"
//         rel="noreferrer"
//         className="text-decoration-none"
//       >
//         <button class="WorkWithUsBtn btnText mx-1 mt-2">
//           {" "}
//           <b>Work With Us </b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const WorkWithUsBtnn = () => {
//   return (
//     <>
//       <a
//         href="https://forms.gle/mWnkHhN5qmJ1DVJK6"
//         target="_blank"
//         rel="noreferrer"
//         className="text-decoration-none"
//       >
//         <button class="WorkWithUsBtnn btnText mx-1 mt-2">
//           {" "}
//           <b>Work With Us </b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const ChallengeBtn = () => {
//   return (
//     <>
//       <a
//         href="https://chat.whatsapp.com/CsOm0fmgaQFD38b98i8qid"
//         // href="https://forms.gle/M2fw9iM6re1wgP1SA"
//         // previous link
//         // href="https://forms.gle/dRdRsVyWfQa4Cks38"
//         target="_blank"
//         rel="noreferrer"
//         className="text-decoration-none btnText linkColor"
//       >
//         <button class="JoinOurComunityBtn mx-1 mt-2">
//           {/* <button class="ChallengeBtn mx-1 mt-2"> */}{" "}
//           <b> Join our Community </b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const PublishNowPayLaterBtn = () => {
//   return (
//     <>
//       <a
//         href="https://forms.gle/wuqyN4WWXq8MBYvK8"
//         target="_blank"
//         rel="noreferrer"
//         className="text-decoration-none btnText linkColor"
//       >
//         <button class="PublishNowPayLaterBtn mx-1 mt-2">
//           {" "}
//           <b> Publish now, Pay later </b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const GetStartedBtn = () => {
//   return (
//     <>
//       <a
//         href="https://forms.gle/mWnkHhN5qmJ1DVJK6"
//         target="_blank"
//         rel="noreferrer"
//         className="text-decoration-none"
//       >
//         <button class="WorkWithUsBtn btnText mx-1 mt-2">
//           {" "}
//           <b>Get Started </b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const GetaQuoteBtn = () => {
//   return (
//     <>
//       <a
//         href="https://forms.gle/xivFgq8rtsU4d5MeA"
//         target="_blank"
//         rel="noreferrer"

//         className="text-decoration-none"
//       >
//         <button class="WorkWithUsBtnn btnText mx-1 mt-2">
//           {" "}
//           <b>Get a quote</b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const JoinTheTeamBtn = () => {
//   return (
//     <>
//       <a
//         href="https://forms.gle/fQ6yZGwUNvco27H9A"
//         target="_blank"
//         rel="noreferrer"
//         className="text-decoration-none"
//       >
//         <button class="WorkWithUsBtnn btnText mx-1 mt-2">
//           {" "}
//           <b>Join the team</b>
//         </button>
//       </a>
//     </>
//   );
// };
// export const PreOrderBtn = () => {
//   return (
//     <>
//       <a href="https://docs.google.com/forms/d/e/1FAIpQLSddijfqcoguOfqv5-QiE-jH4-g3LUnRrAA_qkp6Lo5NhK17iQ/viewform?usp=sharing&ouid=112731816547039664331" target="_blank" rel="noreferrer" className="text-decoration-none">
//         <button class="WorkWithUsBtnn btnText mx-1 mt-2">
//           {" "}
//           <b>Buy Book</b>
//         </button>
//       </a>
//     </>
//   );
// };
