import { useState, useEffect } from 'react'

import cardArtBack from './assets/Back-AE.png'
import cardArtPlaceholder from './assets/Back-AE.png'

import cardArtHikaru from './assets/48048590.jpg'
import cardArtTierra from './assets/91588074.jpg'

import cardArtMartha from './assets/37343995.jpg'
import cardArtKarmael from './assets/77675029.jpg'
import cardArtElis from './assets/16474916.jpg'
import cardArtMikailis from './assets/42741437.jpg'
import cardArtStella from './assets/43863925.jpg'
import cardArtKaspitell from './assets/78135071.jpg'
import cardArtSophia from './assets/5352328.jpg'
import cardArtAsophiel from './assets/41524885.jpg'
import cardArtIrene from './assets/79858629.jpg'
import cardArtGibrine from './assets/5530780.jpg'

import './App.css'

function App() {

  const cardArts = [
    {front: cardArtPlaceholder, back: cardArtBack, hover: cardArtBack, focus: cardArtPlaceholder, weight: 1},

    {front: cardArtHikaru, back: cardArtBack, hover: cardArtHikaru, focus: cardArtTierra, weight: 3},
    {front: cardArtTierra, back: cardArtBack, hover: cardArtHikaru, focus: cardArtTierra, weight: 3},

    {front: cardArtMartha, back: cardArtBack, hover: cardArtMartha, focus: cardArtKarmael, weight: 3},
    {front: cardArtElis, back: cardArtBack, hover: cardArtElis, focus: cardArtMikailis, weight: 3},
    {front: cardArtStella, back: cardArtBack, hover: cardArtStella, focus: cardArtKaspitell, weight: 3},
    {front: cardArtSophia, back: cardArtBack, hover: cardArtSophia, focus: cardArtAsophiel, weight: 3},
    {front: cardArtIrene, back: cardArtBack, hover: cardArtIrene, focus: cardArtGibrine, weight: 3}
  ];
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
  const [cardDirectionReset, setCardDirectionReset] = useState(0);

  const changeCardDirection = (e) => {
    let newCardDirection = (cardDirection == 0 ? 1 : 0);

    // if(newCardDirection % 4 == 1) {
    //   // e.target.style = e.target.offsetWidth;
    //   e.target.style.animationDirection = "";
    // } else if(newCardDirection % 4 == 3) {
    //   // e.target.style = e.target.offsetWidth;
    //   e.target.style.animationDirection = "reverse";
    // }

    setCardDirection(newCardDirection);

    console.log(NaN, newCardDirection);
  }

  useEffect(() => {
    setCardDirection(cardDirectionReset);

    console.log(cardDirectionReset, cardDirectionReset);
  }, [cardDirectionReset])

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
        onClick={(e) => changeCardDirection(e)}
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
