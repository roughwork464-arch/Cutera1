import React from 'react'

function Vedio({ data }) {
    return (
        <>
            <section className="video-gallery">
                <h2 className="video-gallery-title text2">{data.heading}</h2>
                <div className="video-gallery-grid">

                    <div className="video-gallery-grid">
                        {data.review.map((item, index) => (
                            <div key={index}>

                                <img src={item.image1} alt={item.title1} />

                                <div className="shadow-overlay">
                                    <img src={item.shadowimg1} alt="shadow" />
                                </div>

                                <div className="video-overlay">
                                    <p>{item.title1}</p>
                                    <img src={item.btn} alt="shadow" />

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="arrow-container padding">
                    <div className="arrow"><img src={data.arrowl} alt="Left Arrow" /></div>
                    <div className="arrow"><img src={data.arrowr} alt="Right Arrow" /></div>
                </div>
            </section>












        </>
    )
}

export default Vedio
