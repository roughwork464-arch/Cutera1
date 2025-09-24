import React from "react";
import NavBar from "./NavBar";
import data from "./ControlTower";
import TopBar from "./TopBar";
import Vedio from "./Vedio";
import ClinicLocation from "./ClinicLocation";
import "./cutera.css";
import Footer from "./Footer";

function BodyContouring() {


  return (
    <>
      <TopBar data={data.TopBar} />

      <NavBar data={data.NavBar} />

      <section className="blog-section">
        <div className="blog-container">
          <div className="blog-image">
            <img src={data.BodyContouring.image} alt="body-contouring" />
          </div>
          <div className="blog-content">
            <h1>{data.BodyContouring.heading}</h1>
            {data.BodyContouring.text.map((item, index) => (
              <p key={index} >{item.text} </p>
            ))}
          </div>
        </div>
      </section>

      <section className="treatments-section">
        <h2 className="text2">Treatments</h2>
        <div className="treatments-grid">
          {data.BodyContouring.treatments.map((item, index) => (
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

export default BodyContouring;
