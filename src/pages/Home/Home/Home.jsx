import React from 'react';
import Banner from '../Banner/Banner';
import ClientLogosMarquee from '../clientLogosMarqee/ClientLogosMarqee';
import Benefits from '../benifits/Benefits';
import BeMerchant from '../BeMarchant/BeMarchant';
import Services from '../Services/Services';


const Home = () => {
    return (
        <div>
            <Banner />
            <Services></Services>
            <ClientLogosMarquee></ClientLogosMarquee>
            <Benefits></Benefits>
            <BeMerchant></BeMerchant>
        </div>
    );
};

export default Home;