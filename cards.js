const CARDS = [
  // HEARTS - Body/Sensory
  {id: '2H', suit: '♥', num: 2, title: 'Touch Textures', 
   prompt: 'Touch three textures', 
   anchored: 'Within arm\'s reach',
   roaming: 'None you expected when you left'},
  
  {id: '3H', suit: '♥', num: 3, title: 'Make Sounds',
   prompt: 'Make sounds with your body',
   anchored: 'Sounds you normally suppress',
   roaming: 'For a full block'},
  
  {id: '4H', suit: '♥', num: 4, title: 'Move Unusually',
   prompt: 'Move in an unusual way',
   anchored: 'Without leaving your seat',
   roaming: 'For a full block'},
  
  {id: '5H', suit: '♥', num: 5, title: 'Say Yes to Weather',
   prompt: 'Experience the weather fully',
   anchored: 'Open a window, feel it',
   roaming: 'Go into it for 10 minutes'},
  
  {id: '6H', suit: '♥', num: 6, title: 'Non-Dominant Hand',
   prompt: 'Use your non-dominant hand',
   anchored: 'For the next 5 minutes',
   roaming: 'To take a photo'},
  
  {id: '7H', suit: '♥', num: 7, title: 'Walk & Talk',
   prompt: 'Have a conversation while moving',
   anchored: 'Pace while you think out loud',
   roaming: 'Walk with someone, notice how it changes'},
  
  {id: '8H', suit: '♥', num: 8, title: 'Sleep Differently',
   prompt: 'Rest somewhere unexpected',
   anchored: 'Different chair or floor spot',
   roaming: 'Find a bench or grass'},

  {id: '9H', suit: '♥', num: 9, title: 'Texture Hunt',
   prompt: 'Touch different textures deliberately',
   anchored: 'Everything in reach with full attention',
   roaming: 'Bark, fabric, water, stone'},
  
  {id: '10H', suit: '♥', num: 10, title: 'Breathe & Count',
   prompt: 'Count 10 breaths',
   anchored: 'Just breathing, nothing else',
   roaming: 'While walking slowly'},

  // DIAMONDS - Beauty/Aesthetic
  {id: '2D', suit: '♦', num: 2, title: 'Notice Light',
   prompt: 'Notice how light falls',
   anchored: 'On faces or objects here',
   roaming: 'In three different places'},
  
  {id: '3D', suit: '♦', num: 3, title: 'Hidden Beauty',
   prompt: 'Find beauty others are missing',
   anchored: 'In this room, right now',
   roaming: 'Within 2 blocks'},
  
  {id: '4D', suit: '♦', num: 4, title: 'Beautiful Moment',
   prompt: 'Notice a beautiful moment',
   anchored: 'Say "that\'s beautiful" out loud',
   roaming: 'Stop and really see it'},
  
  {id: '5D', suit: '♦', num: 5, title: 'Collect Beauty',
   prompt: 'Find three beautiful things',
   anchored: 'Take mental snapshots',
   roaming: 'Photograph them'},
  
  {id: '6D', suit: '♦', num: 6, title: 'Study Something',
   prompt: 'Study something beautiful closely',
   anchored: 'An object for 2 minutes',
   roaming: 'A building, tree, or face'},
  
  {id: '7D', suit: '♦', num: 7, title: 'Color Hunt',
   prompt: 'Find a color you love',
   anchored: 'In this space',
   roaming: 'Everywhere it appears for 10 minutes'},
  
  {id: '8D', suit: '♦', num: 8, title: 'Beautiful Overlooked',
   prompt: 'Photograph something beautiful others ignore',
   anchored: 'Detail in this room',
   roaming: 'In public space'},

  {id: '9D', suit: '♦', num: 9, title: 'Pattern Notice',
   prompt: 'Find three patterns',
   anchored: 'Repeating shapes here',
   roaming: 'In architecture or nature'},

  // CLUBS - Connection/Witness
  {id: '2C', suit: '♣', num: 2, title: 'Ask What\'s Noticed',
   prompt: 'Ask someone "what are you noticing lately?"',
   anchored: 'Someone at this table',
   roaming: 'A stranger'},
  
  {id: '3C', suit: '♣', num: 3, title: 'Make Up Stories',
   prompt: 'Make up origin stories for three people',
   anchored: 'People in photos or screen',
   roaming: 'Strangers you pass'},
  
  {id: '4C', suit: '♣', num: 4, title: 'Specific Compliment',
   prompt: 'Compliment someone on something specific',
   anchored: 'Not appearance-based',
   roaming: 'To a stranger'},
  
  {id: '5C', suit: '♣', num: 5, title: 'Start Conversation',
   prompt: 'Start a conversation',
   anchored: 'With someone here',
   roaming: 'In a line or public space'},
  
  {id: '6C', suit: '♣', num: 6, title: 'What Brings Joy',
   prompt: 'Ask someone what brings them joy',
   anchored: 'And really listen',
   roaming: 'To someone serving you'},
  
  {id: '7C', suit: '♣', num: 7, title: 'Witness Fully',
   prompt: 'Watch someone for 3 minutes without speaking',
   anchored: 'Just witness',
   roaming: 'Follow a stranger, imagine their story'},
  
  {id: '8C', suit: '♣', num: 8, title: 'Share Noticing',
   prompt: 'Tell someone what you noticed about them',
   anchored: 'Something true and kind',
   roaming: 'To someone you don\'t know well'},

  {id: '9C', suit: '♣', num: 9, title: 'Deep Question',
   prompt: 'Ask someone: "what\'s alive in you right now?"',
   anchored: 'Then just listen',
   roaming: 'To someone unexpected'},

  // SPADES - Mystery/Edge
  {id: '2S', suit: '♠', num: 2, title: 'Get Lost',
   prompt: 'Get slightly lost',
   anchored: 'Close eyes 60 seconds, let go',
   roaming: 'Take 3 turns you wouldn\'t normally'},
  
  {id: '3S', suit: '♠', num: 3, title: 'Try Failing',
   prompt: 'Try something you\'ll probably fail at',
   anchored: 'Right here, right now',
   roaming: 'In public'},
  
  {id: '4S', suit: '♠', num: 4, title: 'Sit With Mystery',
   prompt: 'Ask a question, don\'t answer it',
   anchored: 'Sit with not-knowing for 5 minutes',
   roaming: 'Carry it with you'},
  
  {id: '5S', suit: '♠', num: 5, title: 'Experience Discomfort',
   prompt: 'Do something slightly uncomfortable',
   anchored: 'Say something true you\'ve avoided',
   roaming: 'Go where you feel you don\'t belong'},
  
  {id: '6S', suit: '♠', num: 6, title: 'New Food',
   prompt: 'Try something you\'ve been avoiding',
   anchored: 'A food or drink',
   roaming: 'Find and try it'},
  
  {id: '7S', suit: '♠', num: 7, title: 'Don\'t Know',
   prompt: 'Practice "I don\'t know, but I\'m curious..."',
   anchored: 'About something in this room',
   roaming: 'Ask someone about it'},
  
  {id: '8S', suit: '♠', num: 8, title: 'Social Risk',
   prompt: 'Take a small social risk',
   anchored: 'Share something before it\'s ready',
   roaming: 'Talk to someone intimidating'},

  {id: '9S', suit: '♠', num: 9, title: 'Learn by Failing',
   prompt: 'Learn something you have no aptitude for',
   anchored: 'Try it badly for 10 minutes',
   roaming: 'Ask someone to teach you'},

  {id: '10S', suit: '♠', num: 10, title: 'Edge of Comfort',
   prompt: 'Do something that makes you nervous',
   anchored: 'While staying in place',
   roaming: 'That involves moving'}
];

const SUITS = {
  '♥': 'Hearts - Body & Sensory',
  '♦': 'Diamonds - Beauty & Aesthetic',
  '♣': 'Clubs - Connection & Witness',
  '♠': 'Spades - Mystery & Edge'
};

const shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const draw = n => shuffle(CARDS).slice(0, n);
