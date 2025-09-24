import React from 'react';

function TopBar({ data }) {
    return (
        <>
            <div className="top-bar">
                {data.text}
                <a className="phone-link"  > {data.number}</a>
            </div>
        </>
    );
}

export default TopBar;
