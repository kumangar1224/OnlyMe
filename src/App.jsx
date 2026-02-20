import Cover, { Footer, Navigation, Sub, Payment }  from "./Cover.jsx";
import "./index.css";


import {
   FaInstagram, 
   FaFacebook, 
   FaTwitter, 
   FaTelegram, 
   FaLinkedin 
  } from "react-icons/fa";

function App() {
  return (
    <>
     <Navigation />
     <Cover />
      <Sub />
      <Payment/>
     <Footer />
    </>
  );
}
export default App;


