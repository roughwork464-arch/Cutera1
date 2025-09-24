import React from 'react'

function Doctor({ data }) {
    return (
        <>
            <section className="superstars-section">
                <div className="stars-header">
                    <h2>{data.heading}</h2>
                    <p>{data.paragraph}</p>
                </div>
                <div className="stars-grid">
                    {data.DrIntro.map((item, index) => (
                        <div key={index} className='star-card'>
                            <img src={item.img} alt={item.title1} />
                            <h5>{item.drNmae}</h5>
                            <p>{item.ctg}</p>
                        </div>
                    ))}
                </div>
                <div className="arrow-container padding">
                    <div className="arrow"><img src={data.arrowl} alt="Left Arrow" /></div>
                    <div className="arrow"><img src={data.arrowr} alt="Right Arrow" /></div>
                </div>
            </section >







        </>
    )
}

export default Doctor
