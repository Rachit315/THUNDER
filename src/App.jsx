import React from 'react'
import Lightning from './components/light'
import GooeyNav from './components/nav';
import GradientButton from './components/nurui/gradient-button'
import TextPressure from './components/hero';
import { AiOutlineThunderbolt } from "react-icons/ai";
import ElectricCursor from './components/nurui/electric-cursor'
import MagicBento from './components/carddata';
import CurvedLoop from './components/txt';



const items = [
  { label: "Home", href: "#" },
  { label: "About", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Contact", href: "#" },
];
const App = () => {
  const handleClick = () => {
    window.location.reload(); 
  };


  return (
    <>

    <ElectricCursor/>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '300%', zIndex: 1 }}>
        <Lightning
          hue={230}
          xOffset={0}
          speed={1}
          intensity={0.5}
          size={1}
        />
      </div>
      {/* Logo */}
      <div 
        style={{ 
          position: 'absolute', 
          top: '30px', 
          left: '30px', 
          zIndex: 2,
          fontSize: '3rem',
          color: '#ffffff'
        }}
        onClick={handleClick}

        
      >
        <AiOutlineThunderbolt />
      </div>
      
      <div
        className='nav flex justify-center items-center gap-[20px]'
        style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}
      >
        <GooeyNav
          items={items}
          particleCount={15}
          particleDistances={[90, 10]}
          particleR={100}
          initialActiveIndex={0}
          animationTime={600}
          timeVariance={300}
          colors={[1, 2, 3, 1, 2, 3, 1, 4]}
        />
        
        
      </div>
      
      
      <div className='hover:cursor-pointer cursor-pointer hover:scale-[1.0625]'
        style={{ position: 'absolute', top: '8%', left: '95%', transform: 'translate(-50%, -50%)', zIndex: 2 }}
      >
        <GradientButton className='hover:cursor-pointer cursor-pointer hover:scale-[1.0625]' />
      </div>
      <div 
        style={{ 
          position: 'absolute', 
          top: '40%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          zIndex: 2 ,
          
        }}
      >
        <TextPressure
          text=" THUNDER "
          flex={true}
          alpha={false}
          stroke={false}
          width={false}
          weight={true}
          italic={true}
          textColor="#ffffff"
          strokeColor="#ff0000"
          minFontSize={200}
        />
         <div
        style={{ position: 'absolute', top: '135%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 2 }}
      >
        <GradientButton duration = {8000} className='hover:cursor-pointer cursor-pointer hover:scale-[1.0625]' text='Get Neutralise ⚡'/>
        
      </div>
        
      </div>
      <div className="card "
        style={{ 
          position: 'absolute', 
          left: '45%', 
          top:'90vh',
          transform: 'translateX(-50%)', 
          zIndex: 2,
          width: '150%',
          maxWidth: '1200px',
          
        }}
        >
        <MagicBento />
      
        </div>
        
        
       
        <div 
        style={{
          position: 'absolute', 
          top: '250%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          zIndex: 2,
          width: '100%',
          height: '100vh'
        }}
      >
        <CurvedLoop 
          marqueeText="STRIKE ✦ CHARGED ✦ BOLTS ✦ UNLEASH ✦ "
          speed={2}
          curveAmount={-400}
          direction="left"
          interactive={true}
          className="custom-text-style text-[5rem] font-extrabold"
        />
        
      </div>
        
      
      
   
   
    </>
  )
}

export default App
