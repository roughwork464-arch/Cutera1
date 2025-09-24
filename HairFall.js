import React from "react";
import NavBar from "./NavBar";
import data from "./ControlTower";
import Footer from "./Footer";
import TopBar from "./TopBar";
import Vedio from "./Vedio";
import ClinicLocation from "./ClinicLocation";
import "./cutera.css";

function HairFall() {
    return (
        <>
            <TopBar data={data.TopBar} />

            <NavBar data={data.NavBar} />

            <section className="blog-section">
                <div className="blog-container">
                    <div className="blog-image">
                        <img src={data.HairFall.image} alt="hair-treatments" />
                    </div>

                    <div className="blog-content">
                        <h1>{data.HairFall.heading}</h1>

                        {data.HairFall.text.map((item, index) => (
                            <p key={index} dangerouslySetInnerHTML={{ __html: item.text }} />
                        ))}

                    </div>
                </div>
            </section>

            <section className="treatments-section">
                <h2 className="text2">Treatments</h2>
                <div className="treatments-grid">
                    {data.HairFall.treatments.map((item, index) => (
                        <div className="treatment-item" key={index}>
                            <a href="#">
                                <img src={item.src} alt={item.alt} />
                                <p>{item.label}</p>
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

export default HairFall;