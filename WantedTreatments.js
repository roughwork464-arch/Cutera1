import React from 'react'

function WantedTreatments({ data }) {
    return (
        <>
            <section className="treatments-section">
                <h2 className="text2">{data.heading}</h2>
                <div className="treatments-grid">
                    {data.treatments.map((item, index) => (
                        <div key={index} className="treatment-item">
                            <img src={item.image} alt={item.title} />
                            <p>{item.title}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default WantedTreatments








