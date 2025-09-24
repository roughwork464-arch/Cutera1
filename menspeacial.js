import React from "react";
import NavBar from "./NavBar";
import data from "./ControlTower";
import "./cutera.css";
import Footer from "./Footer";
import TopBar from "./TopBar";
import ClinicLocation from "./ClinicLocation";
import Vedio from "./Vedio";

function MenSpecial() {

    return (
        <>
            <TopBar data={data.TopBar} />

            <NavBar data={data.NavBar} />

            <section className="blog-section">
                <div className="blog-container">

                    <div className="blog-image">
                        <img src={data.MenSpecial.image} alt="hair-treatments" />
                    </div>

                    <div className="blog-content">
                        <h1>{data.MenSpecial.heading}</h1>

                        {data.MenSpecial.text.map((item, index) => (
                            <p key={index} dangerouslySetInnerHTML={{ __html: item.text }} />
                        ))}

                    </div>
                </div>
            </section>

            <section className="treatments-section">
                <h2 className="text2">Treatments</h2>
                <div className="treatments-grid">

                    {data.MenSpecial.treatment.map((item, index) => (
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

export default MenSpecial;