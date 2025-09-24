import React from "react";
import TopBar from "./TopBar";
import NavBar from "./NavBar";
import Footer from "./Footer";
import data from "./ControlTower";
import Vedio from "./Vedio";
import ClinicLocation from "./ClinicLocation";
import "./cutera.css";

function LaserHairRemoval() {

  return (
    <>

      <TopBar data={data.TopBar} />

      <NavBar data={data.NavBar} />


      <section className="blog-section">
        <div className="blog-container">
          <div className="blog-image">
            <img src={data.LaserHairRemoval.img} alt="hair-treatments" />
          </div>
          <div className="blog-content">
            <h1>{data.LaserHairRemoval.heading}</h1>

            {data.LaserHairRemoval.text.map((item, index) => (
              <p key={index} dangerouslySetInnerHTML={{ __html: item.text }} />
            ))}
          </div>
        </div>
      </section>

      <section className="treatments-section">
        <h2 className="text2">Treatments</h2>
        <div className="treatments-grid">
          {data.LaserHairRemoval.treatment.map((item, index) => (
            <div className="treatment-item" key={index}>
              <a href="#">
                <img src={item.img} alt={item.text} />
                <p>{item.text}</p>
              </a>
            </div>
          ))}
        </div>
      </section>

      <Vedio data={data.Vedio} />

      <ClinicLocation data={data.ClinicLocation} />

      <Footer data={data.Footer} />

    </>
  );
}

export default LaserHairRemoval;
