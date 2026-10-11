import { useState, useEffect } from 'react'
import CardList from './CardList.jsx'
import './App.css'

function App() {

  const cardArts = CardList();
  const [cardArt, setCardArt] = useState(cardArts[0]);

  const randomCardArt = () => {
    let totalWeight = cardArts.reduce((totalWeight, cardArt) => totalWeight += cardArt.weight, 0)
    let chosenWeight = Math.floor(Math.random() * totalWeight);
    let currWeight = 0, currIndex = 0;
    console.log([totalWeight, chosenWeight, currWeight, currIndex]);
    while (currWeight < chosenWeight) {
      currWeight += cardArts[currIndex].weight;
      currIndex++;
    }
    // console.log([totalWeight, chosenWeight, currWeight, currIndex]);
    setCardArt(cardArts[currIndex]);
  }

  useEffect(() => {
    randomCardArt();
  }, []);
  
  const [cardDirection, setCardDirection] = useState(0);

  const [cardArtAnimationSpeed, setCardArtAnimationSpeed] = useState(0);

  return (
    <>
      <div className='card-art flex flex-col sm:flex-row-reverse w-full min-h-full border-red-600'>
        <div className='grow sm:grow-4 overflow-scroll'>
          {/* Blank */}
        </div>
        <div className='panel-text grow sm:grow-6'>
          <div className='bg-amber-500' 
            onClick={() => setCardArtAnimationSpeed((cardArtAnimationSpeed + 1) % 2)}
            >Animation Speed</div>
          {[...Array(50)].map((_, index) =>
            <p id={index}>Text <br/></p>
          )}
        </div>
      </div>
      <div className='card-panel hidden sm:block fixed left-6/10 right-0/10 top-1/10 bottom-1/10'
        onClick={(e) => setCardDirection(cardDirection == 0 ? 1 : 0)}
        // onMouseEnter={() => setCardDirection(0)}
        >
          <div className={'card-art-rotation ' + (cardArtAnimationSpeed == 0 ? 'card-art-rotation-cinematic' : 'card-art-rotation-instant')}>
            <img className='card-art-back' src={cardArt.back}></img>
            <img className={'card-art-front ' + (cardDirection == 1 ? 'card-art-fade-in' : 'card-art-fade-out')} src={cardArt.focus}></img>
            <img className={'card-art-front ' + (cardDirection == 0 ? 'card-art-fade-in' : 'card-art-fade-out')} src={cardArt.hover}></img>
            {/* <img className='card-art-front' src={cardArt.front}></img> */}
          </div>
          <div className={'card-art-focus'}>
            <img className={'card-art-back ' + (cardDirection == 1 ? 'card-art-fade-in' : 'card-art-fade-out')} src={cardArt.back}></img>
            <img className={'card-art-front ' + (cardDirection == 1 ? 'card-art-fade-in' : 'card-art-fade-out')} src={cardArt.focus}></img>
          </div>
          <div className={'card-art-hover'}>
            <img className={'card-art-back ' + (cardDirection == 0 ? 'card-art-fade-in' : 'card-art-fade-out')} src={cardArt.back}></img>
            <img className={'card-art-front ' + (cardDirection == 0 ? 'card-art-fade-in' : 'card-art-fade-out')} src={cardArt.hover}></img>
          </div>
      </div> 
    </>
  )
}

export default App
