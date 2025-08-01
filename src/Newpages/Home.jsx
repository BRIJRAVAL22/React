import React, { useState } from "react";
import "./Cssfile/Home.css";
const Home = () => {

  // function Changecol() {
    
    
  // }
  return (
    <div className="Main">
      <h1>
        Let's Simplify <span>Artificial Intellegence</span>
        <br />
        From Vision to Reality!
      </h1>
      <p className="para">
        Reyna is the most dominant organization in developing customized
        software and is flexible to develop all types of software and
        applications.
      </p>
      <button>Tell Us About Project </button>
      <div className="maincon">
        <h1>You bring the idea,we convert it into reality!</h1>
        <p className="para">
          Reyna Solutions is a leading software consulting company that excels
          in digital transformation and operational excellence. We create
          innovative products and services using cutting-edge technologies and
          domain expertise, ensuring we exceed client expectations.
        </p>
        <p className="para">
          Our services include custom software development, enterprise
          solutions, and digital consulting, all aimed at streamlining
          operations, enhancing customer engagement, and achieving strategic
          goals with a team of top industry experts.
        </p>
        <p className="para">
          Our team comprises the best industry experts in different areas, thus
          offering diversity of experience and knowledge for any project.
        </p>
        <div className="icons">
          <div>
            <h1>Start-Up</h1>
            <p className="paragr">
              Accelerate your core software launch and reach the market faster.
            </p>
          </div>
          <div>
            <h1>Mid-Sized</h1>
            <p className="paragr">
              Seamlessly scale your business to meet growing demand.
            </p>
          </div>
          <div>
            <h1>Enterprises</h1>
            <p className="paragr">Advance your software in no time.</p>
          </div>
        </div>
        <div>
          <h1 className="h1w">Our Services</h1>
          <p>
            From simple & ideal software solutions to complex softwares, our
            vision is to convert your needs to the perfect dream software with
            our long-standing industry proven experience.
          </p>
        </div>
        <div className="secoanc">
          <div className="secnav">
            <a href="#" className="navsecond" >
              Software Development
            </a>
            <a href="" className="navsecond">
              Web Application Development
            </a>
            <a href="" className="navsecond">
              Mobile Application Development
            </a>
            <a href="" className="navsecond">
              UI/UX Designing
            </a>
            <a href="" className="navsecond">
              QA Testing
            </a>
            <a href="" className="navsecond">
              Offshore Development
            </a>
            <a href="" className="navsecond">
              Staffing & Recruitment
            </a>
            <a href="" className="navsecond">
              AI & ML
            </a>
          </div>
          <div>
            <h1>Mobile Application Development</h1>
            <p>
              At Reyna Solutions, we develop bespoke mobile apps using the
              latest technologies. Our team ensures innovative design, agile
              development, thorough testing, and ongoing support, delivering
              user-friendly, cost-effective apps that align with your business
              goals and user needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
