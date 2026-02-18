import React from "react"
import "./Projects.css"

function Projects() {
  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <ul>
        <li><b>Easenest Emporium</b>
            <h4>Project Description:</h4>
            <p>A role-based e-commerce web application built using Java, Spring Boot, MySQL, and Thymeleaf. Features secure authentication, product and order management, Razorpay payment integration, and Cloudinary-based image storage. Designed with scalable JPA models and transaction-safe order processing.</p>
        </li>
        <li><b>Employee Management System</b>  Java Spring MVC CRUD Web Application
            <h4>Project Description:</h4>
            <p>A web-based Employee Management System developed using HTML, CSS, Thymeleaf, Java, Spring MVC, and MySQL. The application supports full CRUD operations to add, update, delete, and view employee records through a clean MVC architecture. Implemented form validations, proper error handling, and well-structured Controller–Service–Repository layers to ensure scalability and maintainability.</p>
        </li>
      </ul>
    </div>
  );
}

export default Projects
