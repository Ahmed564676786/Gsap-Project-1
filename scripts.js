'use strict'

// gsap.to(".box", {
//     x: 300,
//     duration: 5
//   });




// rotate and move elements with a class of "box"
// ("x" is a shortcut for a translateX() transform) over the course of 1 second.
// gsap.to(".box", { rotation: 360, x: 100, duration: 3 });


// gsap.from(".box", {
//   x: -200,
//   opacity: 0,
//   duration: 1
// });


// gsap.fromTo(".box",
//   { x: -200 },
//   { x: 200, duration: 2 }
// );


const tl = gsap.timeline({repeat:-1});


tl.to(".box", { x: 300, duration: 1 })
  .to(".box", { y: 200, duration: 1 })
  .to(".box", { rotate: 360, duration: 2 })
  .to(".box", { x: 0, duration: 1 })
  .to(".box", { y: 0, duration: 1 });

