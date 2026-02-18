import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [name, setName] = useState("");

  return (
    <div className="contact-container">
      <h1>Contact Me</h1>
      <div className="contact-accent" />
        <h2> If you have any questions or want to get in touch, fell free to reach out to me </h2> 
        <p> You can contact me via email at <a href="mailto:bhargavnvreddy01@gmail.com">bhargavnvreddy01@gmail.com</a></p>
        <p>or you can contact me via LinkedIn: <a href="www.linkedin.com/in/bhargavnvreddy">LinkedIn Profile</a></p>
    </div>
  );
}

export default Contact;
