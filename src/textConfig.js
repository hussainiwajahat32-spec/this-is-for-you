// // This file reads the text configuration and provides it to the app

// export const textConfig = {
//   greeting: {
//     name: "Heyy, My Nashmalai!",
//     message: "Click Yaha"
//   },

//   letter: {
//     title: "Read My Letter",
//     subtitle: "Click to see my farmaan",
//     recipient: "Dear Nashita",
    
//     paragraphs: [
//    "I want to offer my sincerest apologies for the ways I have let you down...",
//    "Please forgive me for my mistakes."
//] 

//     signature: "Yours sincerely,\nWajahat"
//    },

//   gallery: {
//     title: "Some Special Moments",
//     subtitle: "Swipe to see more ✨",
//     photos: [
//       { src: "./images/pic1.gif", caption: "Our sweet moment together 💕" },
//       { src: "./images/pic2.gif", caption: "Always making me smile 😊" },
//       { src: "./images/pic3.jpg", caption: "Perfect day with you ✨" }
//     ],
//     scrollIndicators: 3, // number of dots
//     dividerIcon: "📷"
//   },

//   game: {
//     title: "Play a Game!",
//     subtitle: "Catch some hearts to unlock a special message",
//     completionMessage: "You've completed the game! ✨ But you can play again if you want!",
//     winMessage: ""Thank you for playing! I hope this little game shows how much I care. My heart is yours to catch, always. I promise to do better every day.""
//   },

//   ui: {
//     envelopeHint: "Click to open",
//     envelopePreview: "💌 A letter for you..."
//   },
// };


// src/textConfig.ts
export const textConfig = {
  greeting: {
    name: "Heyy, My Nashmalai!",
    message: "Click Yaha"
  },

  letter: {
    title: "Read My Letter",
    subtitle: "Click to see my farmaan",
    recipient: "Dear Nashita",

    paragraphs: [
      "I want to offer my sincerest apologies for the ways I have let you down...",
      "Please forgive me for my mistakes."
    ],

    signature: "Yours sincerely,\nWajahat"
  },

  gallery: {
    title: "Cutiepatooti",
    subtitle: "Swipe to see more ✨",
    photos: [
      { src: "./images/pic1.jpg", caption: "I regret my careless mistakes and the pain they caused." },
      { src: "./images/pic2.gif", caption: "I hope you can forgive me" },
      { src: "./images/pic3.jpg", caption: "This is us btw" }
    ],
    scrollIndicators: 3,
    dividerIcon: "📷"
  },

  playlist: {
    title: "Playlist For You",
    subtitle: "Dedicated to you 💖",
    songs: [
      {
        title: "Dil Cheeze Tujhe Dedi ",
        info: "🤌",
        src: "./music/music1.mp3",
        cover: "./musiccover/music1.jpg"
      },
      {
        title: "If The World Was Ending",
        info: "😁",
        src: "./music/music2.mp3",
        cover: "./musiccover/music2.jpg"
      },
      {
        title: "Dil Ka Jo Haal Hai",
        info: "🙂",
        src: "./music/music3.mp3",
        cover: "./musiccover/music3.jpg"
      }
    ],
    dividerIcon: "🎧"
  },

  game: {
    title: "Play a Game!",
    subtitle: "Catch some hearts to unlock a special message",
  },

  ui: {
    envelopeHint: "Click to open",
    envelopePreview: "💌 A letter for you..."
  }
};
