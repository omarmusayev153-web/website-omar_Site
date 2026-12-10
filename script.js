
document.addEventListener("DOMContentLoaded", () => {
  const path = location.pathname.split("/").pop() || "index.html";
  document.getElementById("header").innerHTML = `
    <header class="site-header"><div class="section-shell nav-wrap">
      <a class="brand" href="index.html">Omar Musayev <i>· Portfolio</i></a>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="index.html" ${path==="index.html"?"class=\"active\"":""}>Home</a>
        <a href="about.html" ${path==="about.html"?"class=\"active\"":""}>About</a>
        <a href="projects.html" ${path==="projects.html"?"class=\"active\"":""}>Projects</a>
        <a href="contact.html" ${path==="contact.html"?"class=\"active\"":""}>Contact</a>
      </nav>
    </div></header>`;
  document.getElementById("footer").innerHTML = `
    <footer class="site-footer"><div class="section-shell footer-wrap">
      <span>© ${new Date().getFullYear()} Omar Musayev</span>
      <div class="footer-links" aria-label="External profiles">
        <a href="https://github.com/omarmusayev153-web/website-omar_Site" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7A12 12 0 0 0 8.2 24c.6.1.8-.3.8-.6v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6A4.7 4.7 0 0 1 5.5 9c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.8.1 3.1a4.7 4.7 0 0 1 1.3 3.3c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .7Z"/></svg></a>
        <a href="https://www.linkedin.com/in/omar-musayev-37683339b" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1a3.8 3.8 0 0 1 3.4-1.9c3.6 0 4.3 2.4 4.3 5.5v6.2h-.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13H3.5V9h3.6v11.4ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7c0-1-.8-1.7-1.8-1.7Z"/></svg></a>
      </div>
    </div></footer>`;

  const facts=[
    {place:"Lesotho",fact:"Every part of Lesotho sits above 1,000 metres, making it the only country entirely above that elevation."},
    {place:"Ethiopia",fact:"The Ethiopian calendar has 13 months: twelve months of 30 days, plus a short final month."},
    {place:"Kiribati",fact:"Kiribati crosses both the Equator and the 180th meridian, so its islands lie in all four hemispheres."},
    {place:"Antarctica",fact:"Antarctica is a desert: deserts are defined by very low precipitation, not by heat or sand."},
    {place:"China",fact:"China uses one official time zone across a country wide enough to span several geographic time zones."},
    {place:"Papua New Guinea",fact:"More than 800 languages are spoken in Papua New Guinea, making it one of the world's most linguistically diverse countries."},
    {place:"Lake Baikal · Russia",fact:"Lake Baikal holds about one-fifth of the world's unfrozen surface freshwater."},
    {place:"Africa",fact:"Africa is the only continent crossed by both the Equator and the Prime Meridian, placing it in all four hemispheres."},
    {place:"France",fact:"Count its overseas territories and France spans more time zones than any other country."},
    {place:"Nepal",fact:"Nepal's national flag is the only national flag that is not rectangular or square."},
    {place:"Mongolia",fact:"Mongolia is the least densely populated sovereign country in the world."},
    {place:"Indonesia",fact:"Indonesia spans three official time zones, from UTC+7 in the west to UTC+9 in the east."},
    {place:"Sundarbans · Bangladesh & India",fact:"The Sundarbans is the world's largest mangrove forest, shared by Bangladesh and India."},
    {place:"Kazakhstan",fact:"Kazakhstan is the world's largest landlocked country by area."},
    {place:"Bhutan",fact:"Bhutan uses Gross National Happiness as a guiding idea in national planning, alongside economic measures."},
    {place:"Borneo",fact:"The island of Borneo is shared by three countries: Brunei, Indonesia, and Malaysia."}
  ];
  let factIndex=new Date().getDate()%facts.length;
  const factBox=document.getElementById("factBox");
  if(factBox){
    const showFact=()=>{
      const item=facts[factIndex];
      factBox.innerHTML=`<span class="fact-place">${item.place}</span><strong>${item.fact}</strong>`;
    };
    showFact();
    document.getElementById("nextFact").addEventListener("click",()=>{
      const nextIndex=Math.floor(Math.random()*(facts.length-1));
      factIndex=nextIndex>=factIndex?nextIndex+1:nextIndex;
      showFact();
    });
  }

  const movieForm=document.getElementById("movieForm");
  if(movieForm){
    const movies=[
      {stickers:["🦁","👑"],title:"The Lion King",answers:["lion king"],hint:"A young lion finds his place in the circle of life."},
      {stickers:["🐠","🔎","🌊"],title:"Finding Nemo",answers:["finding nemo","nemo"],hint:"A little clownfish gets lost in the ocean."},
      {stickers:["🧊","👭","❄️"],title:"Frozen",answers:["frozen"],hint:"Two royal sisters and a kingdom covered in ice."},
      {stickers:["🚢","🧊","❤️"],title:"Titanic",answers:["titanic"],hint:"A famous ship's maiden voyage becomes a love story."},
      {stickers:["🧸","🤠","🚀"],title:"Toy Story",answers:["toy story"],hint:"A cowboy and a space ranger are toys."},
      {stickers:["⚡","🧙","🦉"],title:"Harry Potter",answers:["harry potter","harry potter and the philosopher's stone","harry potter and the sorcerer's stone"],hint:"A young wizard discovers a magical school."},
      {stickers:["🕷️","🧑","🏙️"],title:"Spider-Man",answers:["spider-man","spiderman","spider man"],hint:"A superhero swings between city buildings."},
      {stickers:["🦖","🏝️","🚙"],title:"Jurassic Park",answers:["jurassic park"],hint:"A theme park brings prehistoric creatures back."},
      {stickers:["🐀","👨‍🍳","🍲"],title:"Ratatouille",answers:["ratatouille"],hint:"A small Parisian chef has an unusual cooking partner."},
      {stickers:["🎈","🏠","👴"],title:"Up",answers:["up"],hint:"A house travels by balloon on an unforgettable adventure."},
      {stickers:["🌊","🛶","🌺"],title:"Moana",answers:["moana"],hint:"A brave island navigator sails to save her people."},
      {stickers:["🐼","🥋","🏆"],title:"Kung Fu Panda",answers:["kung fu panda"],hint:"An unlikely hero trains in martial arts."},
      {stickers:["🧜‍♀️","🦀","🫧"],title:"The Little Mermaid",answers:["the little mermaid","little mermaid"],hint:"A mermaid dreams of life beyond the sea."},
      {stickers:["🧞","🕌","🪔"],title:"Aladdin",answers:["aladdin"],hint:"A magic lamp changes a young man's life."},
      {stickers:["👽","🚲","🌕"],title:"E.T. the Extra-Terrestrial",answers:["e.t.","et","e.t. the extra-terrestrial","et the extra terrestrial"],hint:"A lonely boy helps an alien find its way home."},
      {stickers:["🦈","🌊","🚤"],title:"Jaws",answers:["jaws"],hint:"A seaside town faces a frightening shark."},
      {stickers:["🧠","😊","😢"],title:"Inside Out",answers:["inside out"],hint:"Emotions run a young girl's mind."},
      {stickers:["🕶️","💊","💻"],title:"The Matrix",answers:["the matrix","matrix"],hint:"A computer hacker learns reality is not what it seems."},
      {stickers:["🏹","🔥","🐦"],title:"The Hunger Games",answers:["the hunger games","hunger games"],hint:"A teen competes in a televised fight for survival."},
      {stickers:["🚗","⚡","🏁"],title:"Cars",answers:["cars"],hint:"A racing car gets stranded in a small town."},
      {stickers:["🐉","👦","🛡️"],title:"How to Train Your Dragon",answers:["how to train your dragon"],hint:"A young Viking befriends a dragon."},
      {stickers:["👦","🏠","🎄"],title:"Home Alone",answers:["home alone"],hint:"A kid must protect his home during the holidays."},
      {stickers:["🧑‍🚀","🌱","🔴"],title:"The Martian",answers:["the martian","martian"],hint:"An astronaut tries to survive alone on Mars."},
      {stickers:["🧑‍🚀","🌌","🪐"],title:"Interstellar",answers:["interstellar"],hint:"A space mission searches for a future for humanity."},
      {stickers:["👨‍👦","🎸","💀"],title:"Coco",answers:["coco"],hint:"A young musician visits the Land of the Dead."},
      {stickers:["🦸","🦇","🌃"],title:"The Dark Knight",answers:["the dark knight","dark knight"],hint:"Gotham's masked hero faces the Joker."}
    ];
    const stickers=document.getElementById("movieStickers");
    const answer=document.getElementById("movieAnswer");
    const feedback=document.getElementById("movieFeedback");
    const hintButton=document.getElementById("movieHint");
    const nextButton=document.getElementById("nextMovie");
    const scoreNode=document.getElementById("movieScore");
    let deck=[],currentMovie=null,lastTitle="",solved=0;
    const shuffleMovies=()=>{
      const shuffled=movies.slice();
      for(let index=shuffled.length-1;index>0;index--){
        const other=Math.floor(Math.random()*(index+1));
        [shuffled[index],shuffled[other]]=[shuffled[other],shuffled[index]];
      }
      return shuffled;
    };
    const drawMovie=()=>{
      if(!deck.length)deck=shuffleMovies();
      let chosen=deck.pop();
      if(chosen.title===lastTitle&&deck.length){deck.unshift(chosen);chosen=deck.pop()}
      currentMovie=chosen;lastTitle=chosen.title;
      stickers.replaceChildren(...chosen.stickers.map(sticker=>{
        const tile=document.createElement("span");tile.className="sticker-tile";tile.textContent=sticker;return tile;
      }));
      answer.value="";answer.disabled=false;
      movieForm.querySelector('button[type="submit"]').disabled=false;
      feedback.textContent="What movie do these stickers describe?";
      hintButton.disabled=false;nextButton.hidden=true;
    };
    const normalize=value=>value.toLowerCase().replace(/[^a-z0-9]/g,"");
    movieForm.addEventListener("submit",event=>{
      event.preventDefault();
      if(!currentMovie||answer.disabled)return;
      const guess=normalize(answer.value);
      const accepted=currentMovie.answers.some(title=>normalize(title)===guess);
      if(accepted){
        solved++;scoreNode.textContent=`${solved} solved`;
        feedback.textContent=`That's right — ${currentMovie.title}! Nice guess.`;
        answer.disabled=true;movieForm.querySelector('button[type="submit"]').disabled=true;
        hintButton.disabled=true;nextButton.hidden=false;nextButton.focus();
      }else feedback.textContent="Not quite — take another guess, or ask for a hint.";
    });
    hintButton.addEventListener("click",()=>{feedback.textContent=`Hint: ${currentMovie.hint}`;});
    nextButton.addEventListener("click",drawMovie);
    document.getElementById("skipMovie").addEventListener("click",drawMovie);
    drawMovie();
  }

  document.querySelectorAll(".quest button").forEach(button=>{
    button.addEventListener("click",()=>{
      const quest=button.closest(".quest");
      if(!quest.classList.contains("done")){quest.classList.add("done","open");button.setAttribute("aria-expanded","true");button.querySelector(".status").textContent="Complete";
        let xp=[...document.querySelectorAll(".quest.done")].reduce((sum,q)=>sum+Number(q.dataset.xp),0);
        document.getElementById("questXp").textContent=xp;
        document.getElementById("level").textContent=Math.floor(xp/20)+1;
        document.getElementById("levelFill").style.width=`${xp/60*100}%`;
      }else{quest.classList.toggle("open");button.setAttribute("aria-expanded",String(quest.classList.contains("open")))}
    });
  });

  const inputs={a:false,b:false};
  let selectedGate="AND";
  if(document.getElementById("gateOutput")){
    document.querySelectorAll(".toggle").forEach(toggle=>toggle.addEventListener("click",()=>{
      const key=toggle.dataset.input;inputs[key]=!inputs[key];toggle.textContent=inputs[key]? "1":"0";toggle.classList.toggle("on",inputs[key]);calculateGate();
    }));
    document.querySelectorAll("[data-mission]").forEach(button=>button.addEventListener("click",()=>{
      document.querySelectorAll("[data-mission]").forEach(item=>item.classList.remove("active"));
      button.classList.add("active");
      selectedGate=button.dataset.mission;
      if(button.dataset.mission==="AND"){inputs.a=true;inputs.b=true}
      if(button.dataset.mission==="OR"){inputs.a=true;inputs.b=false}
      if(button.dataset.mission==="NOT"){inputs.a=true;inputs.b=false}
      if(button.dataset.mission==="XOR"){inputs.a=true;inputs.b=false}
      document.querySelectorAll(".toggle").forEach(toggle=>{const on=inputs[toggle.dataset.input];toggle.textContent=on?"1":"0";toggle.classList.toggle("on",on)});
      calculateGate();
    }));
    calculateGate();
  }
  function calculateGate(){
    if(!document.getElementById("gateOutput"))return;
    const gate=selectedGate;let result;
    if(gate==="AND")result=inputs.a&&inputs.b;
    if(gate==="OR")result=inputs.a||inputs.b;
    if(gate==="NOT")result=!inputs.a;
    if(gate==="XOR")result=inputs.a!==inputs.b;
    const marks={AND:"∧",OR:"∨",NOT:"¬",XOR:"⊕"};
    document.getElementById("gateName").textContent=gate;
    document.getElementById("gateMark").textContent=marks[gate];
    document.getElementById("signalB").hidden=gate==="NOT";
    document.getElementById("inputBControl").hidden=gate==="NOT";
    document.getElementById("visualA").classList.toggle("on",inputs.a);
    document.getElementById("visualB").classList.toggle("on",inputs.b);
    document.getElementById("visualOutput").textContent=result?"1":"0";
    document.getElementById("gateOutput").textContent=result?"1":"0";
    document.getElementById("bulb").classList.toggle("on",Boolean(result));
  }

  const pathCanvas=document.getElementById("pathCanvas");
  if(pathCanvas){
    const ctx=pathCanvas.getContext("2d");
    const robot=document.getElementById("boardRobot");
    const status=document.getElementById("robotStatus");
    let drawing=false,points=[];
    const draw=()=>{
      ctx.clearRect(0,0,pathCanvas.width,pathCanvas.height);
      ctx.lineWidth=7;ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#7f86b4";
      ctx.beginPath();
      points.forEach((point,index)=>index?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));
      ctx.stroke();
    };
    const canvasPoint=e=>{
      const rect=pathCanvas.getBoundingClientRect();
      return {x:(e.clientX-rect.left)*(pathCanvas.width/rect.width),y:(e.clientY-rect.top)*(pathCanvas.height/rect.height)};
    };
    pathCanvas.addEventListener("pointerdown",e=>{drawing=true;points=[canvasPoint(e)];pathCanvas.setPointerCapture(e.pointerId);status.textContent="Route in progress";draw()});
    pathCanvas.addEventListener("pointermove",e=>{if(!drawing)return;points.push(canvasPoint(e));draw()});
    pathCanvas.addEventListener("pointerup",()=>{drawing=false;if(points.length<3)status.textContent="Draw a longer route";});
    document.getElementById("clearPath").addEventListener("click",()=>{
      points=[];ctx.clearRect(0,0,pathCanvas.width,pathCanvas.height);robot.style.left="18px";robot.style.bottom="18px";status.textContent="Mission: draw a route";
    });
    document.getElementById("runPath").addEventListener("click",async()=>{
      if(points.length<3){status.textContent="Draw a route first";return}
      status.textContent="Robot is following...";
      robot.style.transition="left .12s linear,bottom .12s linear";
      for(const point of points){
        robot.style.left=`${Math.max(8,Math.min(268,point.x-12))}px`;
        robot.style.bottom=`${Math.max(8,Math.min(268,300-point.y-12))}px`;
        await new Promise(resolve=>setTimeout(resolve,12));
      }
      const last=points[points.length-1];
      status.textContent=Math.hypot(last.x-282,last.y-18)<65?"Mission complete! +20 XP":"Line drawn — continue toward the goal";
    });
  }

  const contactForm=document.getElementById("contactForm");
  if(contactForm)contactForm.addEventListener("submit",e=>{
    e.preventDefault();const data=new FormData(contactForm);
    const subject=encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body=encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
    document.getElementById("formStatus").textContent="Your email application is opening…";
    location.href=`mailto:omusayev27834@ada.edu.az?subject=${subject}&body=${body}`;
  });
});
