import { useState, useEffect } from 'react'
import cardartPlaceholder from './assets/react.svg'
import cardartHikaru from './assets/48048590.jpg'
import './App.css'

function App() {

  const [cardArt, setCardArt] = useState(cardartPlaceholder);

  useEffect(() => {
    let cardArts = [
      cardartPlaceholder,
      cardartHikaru
    ];
    console.log(Math.floor(Math.random() * (cardArts.length)));
    setCardArt(cardArts[Math.floor(Math.random() * (cardArts.length))]);
  }, [])

  return (
    <>
      <div className='card-art flex flex-col sm:flex-row-reverse w-full min-h-full border-red-600'>
        <div className='grow sm:grow-4 overflow-scroll'>
          {/* Blank */}
        </div>
        <div className='panel-text grow sm:grow-6'>
          {[...Array(50)].map((_, index) =>
            <p id={index}>Text <br/></p>
          )}
        </div>
      </div>
      <div className='card-panel hidden sm:block fixed left-6/10 right-0/10 top-1/10 bottom-1/10 border-amber-400'>
          <img className='card-art-rotation absolute left-0 right-0 mx-auto h-full object-scale-down' src={cardArt}></img>
          <img className='card-art-popup absolute left-0 right-0 mx-auto h-full object-scale-down' src={cardArt}></img>
      </div> 
    </>
  )
}

export default App
