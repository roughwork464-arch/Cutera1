import React from 'react'
import { Link } from 'react-router-dom'

function ClinicLocation({ data }) {
    return (
        <>
            <div className="clinic-container"> <a href="#"> <span>{data.text}</span> <img src={data.icon} alt="" /> </a> </div>
            <div className="brands-image"> <img src={data.partner} alt="Partner Brands" /> </div>
        </>
    )
}

export default ClinicLocation;
