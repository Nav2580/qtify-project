import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero'; // <-- import Hero
import Section from './components/Section/Section';
import SongsSection from "./components/SongsSection/SongsSection";
import './App.css';
import './index.css';

function App() {
  const searchData = [];

  return (
    <div className="App">
      <Navbar searchData={searchData} />
      <Hero />
      <Section title="Top Albums" type="top" />
      <Section title="New Albums" type="new" />
      <SongsSection />
      {/* Future sections can go here */}
    </div>
  );
}

export default App;
