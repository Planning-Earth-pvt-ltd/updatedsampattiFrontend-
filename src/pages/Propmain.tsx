import React from 'react';
import { Navbar } from '../Innerpart/Navbar';
import { InvestSec } from '../Innerpart/InvestSec';
import { Footer } from '../components/Footer';
import { FiltersProp } from '../Innerpart/FiltersProp';

const Propmain = () => {
  return (
    <>
    <Navbar/>
    <FiltersProp/>
    <InvestSec/>
    <Footer/>
    </>
  )
}

export default Propmain;
