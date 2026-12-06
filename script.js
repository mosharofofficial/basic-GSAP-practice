
  // gsap code here!

  const $ = (selector)=>document.querySelector(selector);

  const setStatus = (status)=>$("#statusText").textContent = status;

  const setProgress = (progress)=>$("#progressText").textContent = `${progress}%`;

  


$("#playBtn").addEventListener("click", ()=>tl1.play());
$("#pauseBtn").addEventListener("click", ()=>tl1.pause());
$("#resumeBtn").addEventListener("click", ()=>tl1.resume());
$("#reverseBtn").addEventListener("click", ()=>tl1.reverse());
$("#restartBtn").addEventListener("click", ()=>tl1.restart());
$("#syncBtn").addEventListener("click", ()=>tl1.seek("sync"));
  
const speedButtons = Array.from($(".secondary-controls").children);

speedButtons[1].addEventListener("click", ()=>tl1.timeScale(.5));
speedButtons[2].addEventListener("click", ()=>tl1.timeScale(1));
speedButtons[3].addEventListener("click", ()=>tl1.timeScale(2));




  
  const tl1 = gsap.timeline({
    paused: true,
    onStart: ()=>setStatus("STANDBY"),
    onReverseComplete: ()=>setStatus("STANDBY"),
    onUpdate: ()=>{
      let currentProgress = tl1.progress()
      $("#progressSlider").value = currentProgress;
      // console.log(tl1.progress())
      setProgress(Math.floor(currentProgress * 100))
    }, 
  });



      
    

  

  tl1.addLabel("sync", 2.5);
  
  tl1.addLabel("progressStart", 5.5);
  
  tl1
    .from(".core",{
     duration: 1,
     scale: 0,
     ease: "back.out(2)"
   })
  .from(".core-inner",{opacity: 0}, ">-=100%")
  .from(".orbit", {
    scale: 0,
    duration: 1.5,
    opacity: 0
  }, 1)
  .to(".orbit-inner", {
    rotate: -360,
    
  }, ">-=100%")
  .from(".node",{
    opacity: 0,
    duration: 1.5,
    scale: 0,
    ease: "back.out(4)",
    stagger: {
      amount: .6,
    
    }
  }, "sync")
  .to(".node-one", {
    y: 22.5,
    duration:.5,
  }, "4-=100%")
  .to(".node-two", {
    duration:.5,
    y: -40,
    x: 105
  }, "4-=100%")
  .to(".node-three", {
    duration:.5,
    y: -40,
    x: -90
  }, "4-=100%")
  .to(".core", {
    scale: 1.5,
    repeat: 3,
    yoyo: true,
    duration: .25
  }, "4-=100%")
  .to(".core", {
    boxShadow: "0 0 100px #3479bd",
    duration: 1.5
  }, 4)
  .from(".headline", {
    y: 100,
    opacity: 0
  }, "<")
  .from(".description", {
    opacity: 0
  }, "<+=50%")
  .to(".status-dot", {
    
    backgroundColor: "#42f5a4",
    onStart: ()=>setStatus("ONLINE")
  })


  const slider = $("#progressSlider");
  slider.addEventListener("input", ()=>{
    tl1.pause();
    tl1.progress(slider.value);
  });
  
  




