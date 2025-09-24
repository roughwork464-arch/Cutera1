import React from 'react'

function IntroSection({ data }) {
    return (
        <div>
            <section className="intro-section">
                <div className="container2">
                    <div className="text-container">
                        <h2>{data.heading1}</h2>
                        <p>{data.paragraph1}</p>
                    </div>
                    <div className="cards-wrapper">
                        {data.service.map((item, index) => (
                            <article key={index} className='card'>
                                <img src={item.image} />
                                <div className='card-overlay'>
                                    <h5>{item.title}</h5>
                                    <p>{item.description}</p>
                                    <div className='overlay-link'>
                                        <a href={item.link || "#"}> {item.text} <img className='arrow-icon' src={item.arrow} alt="" /></a>
                                    </div>
                                </div>
                            </article>))}
                    </div>
                </div >
            </section >
        </div >

    )
}

export default IntroSection


