import React from "react";

function Banner({ data }) {
    return (
        <>
            <section className="banner-section">
                <img src={data.image} alt="Cutera Aesthetics Banner" />
            </section>
        </>
    );
}

export default Banner;
