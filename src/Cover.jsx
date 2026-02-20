
import React, {useState} from "react";
import { FaInstagram, FaFacebook, FaTwitter,FaTelegram, FaLinkedin } from "react-icons/fa";
import{motion} from "framer-motion";
import { div } from "framer-motion/client";


function Navigation() {
    return (
        <nav>
            <div className="nav-cover">
                <a href="#about">Our Story</a>
                <a href="#updates">What's New</a>
                <a href="#farm">Our Harvest</a>
                <a href="#services">Services</a>
                <a href="#contacts">Contacts</a>
            </div>
            <hr />
        </nav>
        
    );        
}

function Cover() {
    return (
        <>
            <div className="header-cover">
                <h1>THE FARM YOU CAN SHOP 🌾🛒🛍️ </h1>
                <p>Farm it, Buy it, Sell it.</p>
            </div>

            <div className="buttons-cover"> 
                <div>New user?</div>
                <button>Create Account</button>
                <div> Already have an account?</div>
                <button>Login</button>
            </div>

            <div className="input-cover">
                <input type="text" placeholder="Full Name" />
                <input type="email" placeholder="myname@gmail.com" />
                <input type="tel" placeholder="+234 *** **** ***"/>
                <input placeholder="Where should we deliver your fresh food?" />
            </div>

            <div className="farm">Enter the farm</div>


                <div className="image-cover">
                    <motion.div className="f1"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{opacity:1, y: 0}}
                    whileHover={{ scale: 1.05 }}
                    viewport={{once:true}}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                    <h3>Eat Fresh, Live Better</h3>
                    </motion.div>
                    
                    <motion.div className="f2"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{opacity:1, y: 0}}
                    whileHover={{ scale: 1.05 }}
                    animate={{ scale: 1, opacity: 1 }}
                    viewport={{once:true}}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                    <h3>Clean Food, Clear Source</h3>
                    </motion.div>
                    
                    <motion.div className="f3"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{opacity:1, y: 0}}
                    whileHover={{ scale: 1.05 }}
                    animate={{ scale: 1, opacity: 1 }}
                    viewport={{once:true}}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                    <h3>Know Your Farmer, Know Your Food</h3>
                    </motion.div>

            <motion.div className="farmers"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{opacity:1, y: 0}}
                whileHover={{ scale: 1.05 }}
                animate={{ scale: 1, opacity: 1 }}
                viewport={{once:true}}
                transition={{ duration: 0.5, ease: "easeInOut" }}
            >
                <h2>Meet The Farmers Behind Your Food</h2>
                <p>Discover the passionate individuals dedicated to sustainable farming and delivering fresh produce to your table.</p>
                <button>meet the farmer</button>
            </motion.div>    
            </div>
        </>
    );
}


function Sub(){
    return (
        <>
            <motion.div className="sub-cover"
                style={{
                    backgroundColor: "rgb(34, 139, 34)",
                    color: "white",
                    padding: "20px",
                    borderRadius: "8px",
                    textAlign: "center",
                    marginBottom: "20px",
                }}
            >

                <h2>Join Our Community</h2>
                <p>Sign up for our weekly updates on farm produce, services, and special offers.</p>
                <input type="email" placeholder="Enter your email" />
                <button>Subscribe</button>
            </motion.div>

            <motion.div className="about-cover"
                style={{
                    backgroundColor: "rgba(34, 139, 34, 0.1)",
                    color: "black",
                    padding: "20px",
                    borderRadius: "8px",
                    textAlign: "center",
                    marginBottom: "20px",
                }}
            >
                <h2>The Farm You Can Shop</h2>
                <p>Bringing fresh produce directly from the farm to your table. Supporting local agriculture, Community growth and reducing food miles.</p>
            </motion.div>

            <motion.div className="contact-cover"
                style={{
                    backgroundColor: "rgba(34, 139, 34, 0.1)",
                    color: "black",
                    padding: "20px",
                    borderRadius: "8px",
                    textAlign: "center",
                    marginBottom: "20px",
                }}
            >
                <h3>contact</h3>
                📍 location: Ajah, lekki phase 2, Lagos Nigeria<br/>
                📞 phone: +234 813 308 8546, +234 816 536 7712<br/>
                📧  email: pjkumangar@gmail.com
            </motion.div>

            <div className="hours-cover">
                <h3>Farm Hours</h3>
                Mon - Fri: 7:00 AM - 10:00 PM<br/>
                Sat: 8:00 AM - 9:00 PM<br/>
                Sun: 2:00 PM - 8:00 PM
            </div>
        </>
    );
}




function Payment(){
    const [payment, setPayment] = useState("");
    
    function handlePaymentChange(event) {
        setPayment(event.target.value)
    }


    return(
        <div className="payment-portal">
            <ul value={payment} onChange={handlePaymentChange}>
                <li value="Visa">Visa</li>
                <li value="Master Card">Master Card</li>
                <li value="Paypal">Paypal</li>
                <li value="Gift Card">Gift Card</li>
            </ul>
        </div>
    )
}






function Footer() {
    return (
        <footer>  

            <motion.div className="connect-cover"
                style={{
                    padding: "20px",
                    borderRadius: "8px",
                    textAlign: "center",
                    marginBottom: "20px",
                    backgroundColor: "rgba(34, 139, 34, 0.1)",
                }}
            >
                <h2>Stay Connected</h2>
            </motion.div>

            <div className="social-cover"> follow us:
                <a href="https://instagram.com"target="_blank" rel="noopener noreferrer"><FaInstagram/></a>
                <a href="https://facebook.com"target="_blank" rel="noopener noreferrer"><FaFacebook/></a>
                <a href="https://twitter.com"target="_blank" rel="noopener noreferrer"><FaTwitter/></a>    
                <a href="https://telegram.com"target="_blank" rel="noopener noreferrer"><FaTelegram/></a>
                <a href="https://linkedin.com"target="_blank" rel="noopener noreferrer"><FaLinkedin/></a>
            </div>         
            <p>&copy; 2025 Farm Shop. All rights reserved.</p>
        </footer>
    );
}
export { Navigation, Footer, Sub, Payment };
export default Cover;
