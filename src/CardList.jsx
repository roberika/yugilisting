import cardArtBack from './assets/Back-AE.png';
import cardArtPlaceholder from './assets/Back-AE.png';
import cardArtHikaru from './assets/48048590.jpg';
import cardArtTierra from './assets/91588074.jpg';
import cardArtMartha from './assets/37343995.jpg';
import cardArtKarmael from './assets/77675029.jpg';
import cardArtElis from './assets/16474916.jpg';
import cardArtMikailis from './assets/42741437.jpg';
import cardArtStella from './assets/43863925.jpg';
import cardArtKaspitell from './assets/78135071.jpg';
import cardArtSophia from './assets/5352328.jpg';
import cardArtAsophiel from './assets/41524885.jpg';
import cardArtIrene from './assets/79858629.jpg';
import cardArtGibrine from './assets/5530780.jpg';

function CardList() {
    return [
        { front: cardArtPlaceholder, back: cardArtBack, hover: cardArtBack, focus: cardArtPlaceholder, weight: 1 },

        { front: cardArtHikaru, back: cardArtBack, hover: cardArtHikaru, focus: cardArtTierra, weight: 3 },
        { front: cardArtTierra, back: cardArtBack, hover: cardArtHikaru, focus: cardArtTierra, weight: 3 },

        { front: cardArtMartha, back: cardArtBack, hover: cardArtMartha, focus: cardArtKarmael, weight: 3 },
        { front: cardArtElis, back: cardArtBack, hover: cardArtElis, focus: cardArtMikailis, weight: 3 },
        { front: cardArtStella, back: cardArtBack, hover: cardArtStella, focus: cardArtKaspitell, weight: 3 },
        { front: cardArtSophia, back: cardArtBack, hover: cardArtSophia, focus: cardArtAsophiel, weight: 3 },
        { front: cardArtIrene, back: cardArtBack, hover: cardArtIrene, focus: cardArtGibrine, weight: 3 }
    ];
}
export default CardList