import React from 'react';
import data from './ControlTower';
import TopBar from './TopBar';
import NavBar from './NavBar';
import Banner from './Banner';
import IntroSection from './IntroSection';
import WantedTreatments from './WantedTreatments';
import Contact from './Contact';
import Vedio from './Vedio';
import Doctor from './Doctor';
import ReadersChoice from './ReadersChoice';

import ClinicLocation from './ClinicLocation';

import Footer from './Footer';

export default function Home() {
    return (
        <>
            <TopBar data={data.TopBar} />
            <NavBar data={data.NavBar} />
            <Banner data={data.Banner} />
            <IntroSection data={data.IntroSection} />
            <WantedTreatments data={data.WantedTreatments} />
            <Contact data={data.Contact} />
            <Vedio data={data.Vedio} />
            <Doctor data={data.Doctor} />
            <ReadersChoice data={data.ReadersChoice} />
            <ClinicLocation data={data.ClinicLocation} />
            <Footer data={data.Footer} />
        </>
    );
}
