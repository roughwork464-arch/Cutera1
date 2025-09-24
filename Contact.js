import React from "react";

function Contact({ data }) {
    return (
        <section className="contact-wrapper">
            <div className="contact-section">
                <div className="contact-left">
                    <div className="talk-box">
                        <img src={data.img} alt="Talk Icon" />
                        <span className="talk-text">{data.talkText}</span>
                    </div>
                    <div className="contact-text">
                        <div className="left-text">
                            <span className="free">{data.freeText}</span>
                            <span className="text1">{data.subText}</span>
                        </div>
                        <div className="whatsapp">
                            <img src={data.icon} alt="WhatsApp Icon" />
                            <span> {data.number} </span>
                        </div>
                    </div>
                </div>
                <div className="contact-action">
                    <a href={data.actionLink}>{data.actionText}</a>
                </div>
            </div>
        </section>
    );
}

export default Contact;
