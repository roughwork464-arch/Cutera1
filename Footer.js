import React from 'react'
import data from './ControlTower'

function Footer({ data }) {
    return (
        <>
            <footer>
                <div className="footer-logo">
                    <img src={data.logo} alt="Cutera Footer Logo" />
                    <p>© Copyright <strong>{data.brand}</strong>. All Rights Reserved.</p>
                    <ul>
                        {data.menu.map((item, index) => (
                            <li key={index}><a href="#">{item.text}</a></li>
                        ))}
                    </ul>
                    <div className="social-icons">
                        {data.socialicons.map((item, index) => (
                            <a key={index} href="#"><img src={item.icon} alt={item.alt} /></a>
                        ))}
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
