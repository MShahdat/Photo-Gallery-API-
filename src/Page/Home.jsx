import React from 'react';
import Nav from '../Component/Nav';
import Gallery from '../Component/Gallery';
import Footer from '../Component/Footer';
import Abc from '../Component/Abc';
const Home = () => {
    return (
        <div>
            <Nav></Nav>
            <Gallery></Gallery>
            {/* <Abc/> */}
            <Footer></Footer>
        </div>
    );
};

export default Home;