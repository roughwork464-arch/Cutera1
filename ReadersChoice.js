import React from 'react'
import { Link } from 'react-router-dom'

function ReadersChoice({ data }) {
    return (
        <>
            <section className="choice-section">
                <h2 className="text3">{data.heading}</h2>
                <div className="choice-container">
                    {data.articles.map((item, index) => (
                        <article key={index}>
                            <img src={item.image} />
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <a href="#">{item.link || '#'} <img src={item.arrow} alt="blog.link" /></a>
                        </article>))}
                </div>
            </section>





        </>
    )
}

export default ReadersChoice
