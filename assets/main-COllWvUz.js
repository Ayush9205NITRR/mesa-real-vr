import{V as J,M as G,a as Z,b as F,G as W}from"./psv-DQatMpSq.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))r(d);new MutationObserver(d=>{for(const i of d)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function l(d){const i={};return d.integrity&&(i.integrity=d.integrity),d.referrerPolicy&&(i.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?i.credentials="include":d.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(d){if(d.ep)return;d.ep=!0;const i=l(d);fetch(d.href,i)}})();const O=[{id:"q1_build",step:1,nodeId:"main_floor",yawDeg:-38,pitchDeg:-4,label:"🛍️ First ₹75L",doneLabel:"✓ Year-1 Build",color:"amber",title:"Year 1 · 8-Week Sprint",prompt:"8 weeks. Real buyers. Zero fake marks. Pick your build:",setsBranch:!0,choices:[{id:"brand",label:"🛍️ Real Brand",stamp:"✓ Brand Shipped!"},{id:"ai",label:"🤖 AI Product",stamp:"✓ AI App Shipped!"}],badgeName:"Year-1 Builder",proofChip:"24 teams sold ₹75L · 32 AI apps in 8 wks"},{id:"q2_glass",step:2,nodeId:"main_floor",yawDeg:44,pitchDeg:-4,label:"🎤 Glass Room",doneLabel:"✓ Founders Met",color:"cyan",title:"Month 5 · Real Wall",promptByBranch:{brand:"JP Nagar shopkeeper said NO before opening your pack.",ai:"Your ₹10L/mo AI bot hit a ceiling. Top engineers want skills."},choices:[{id:"fix",label:"🔥 Fix With Founders",stamp:"✓ Shantanu & Kellogg Unlocked!"}],badgeName:"Operator Mindset",proofChip:"600+ hrs cases · Shantanu, Ghazal, Vidit, Anupam"},{id:"q3_peers",step:3,nodeId:"builders_zone",yawDeg:-34,pitchDeg:-6,label:"🔥 18-Yr-Olds",doneLabel:"✓ Peer Proof",color:"emerald",title:"Tap Any Real 18-Yr-Old",prompt:"Real Mesa UG students in your batch:",isPeerPicker:!0,peers:[{id:"aaradhy",name:"Aaradhy · Saras Che",stat:"₹7L in 8-wk BYOB · 12+ Stores",photo:"./students/aaradhy.webp"},{id:"ashutosh",name:"Ashutosh · fanout.sh",stat:"₹1 Cr (Aug 2026)",photo:"./students/ashutosh.webp"},{id:"devananda",name:"Devananda · Willow",stat:"₹4L+ · ₹0 Ads · ELLE",photo:"./students/willow.webp"},{id:"dyumna",name:"Dyumna · Noklu",stat:"~₹14 Cr (Nikhil Kamath)",photo:"./students/dyumna.webp"}],stampText:"✓ 18-Yr-Old Proof Stamped!",badgeName:"200-Peer Network",proofChip:"Real verified UG cohort builders"},{id:"q4_global",step:4,nodeId:"builders_zone",yawDeg:138,pitchDeg:-4,label:"✈️ Year 3 Global",doneLabel:"✓ Global Trip",color:"purple",title:"Year 3 · Go Global",prompt:"Pick your optional Global Immersion city (extra fee):",isCityPicker:!0,cities:[{id:"sv",label:"🇺🇸 Silicon Valley",note:"UG student Krrish placed Top 6/300+ at AWS SF"},{id:"sg",label:"🇸🇬 Singapore (NUS)",note:"Asia innovation module at NUS"},{id:"mel",label:"🇦🇺 Melbourne",note:"Global business module at MBS"},{id:"lon",label:"🇬🇧 London (LSE)",note:"Global markets exposure at LSE"}],stampText:"✓ Global Pass Stamped!",badgeName:"Global Explorer",proofChip:"Creator Garage + 3 Startup Internships"},{id:"q5_desk",step:5,nodeId:"builders_zone",yawDeg:38,pitchDeg:-8,label:"🪑 YOUR Desk",doneLabel:"✓ Age-21 Ready",color:"amber",title:"Age 21 · Year-4 Launchpad",prompt:"400+ AI hrs & 3 internships done. Pick Year 4:",hasGhostFlash:!0,ghostTitle:"MEANWHILE · REGULAR COLLEGE",ghostLine:"Sem 4 theory exam tomorrow · 0 internships.",setsYear4:!0,choices:[{id:"venture",label:"🦄 Own Startup",stamp:"🏆 5/5 Builder Pass Unlocked!"},{id:"job",label:"💼 Top Startup Role",stamp:"🏆 5/5 Builder Pass Unlocked!"}],badgeName:"Year-4 Launchpad",proofChip:"50+ Startup Lab · ₹60 Cr+ raised · 1 Full Yr Exp"}],q={id:"p_to_builders",targetNodeId:"builders_zone",yawDeg:0,pitchDeg:-2,label:"🚶 Walk Ahead →"},D={id:"p_to_main",targetNodeId:"main_floor",yawDeg:180,pitchDeg:-4,label:"← Main Floor"},E={googleClientId:"",bookingUrl:"https://mesaschool.co/ug-in-business-management-and-entrepreneurship/admissions/",whatsappNumber:"",nextSessionStartIso:"2026-12-13T11:00:00+05:30",nextSessionDurationMins:30,cohortSize:200,campusName:"WeWork Salarpuria Symbiosis",campusAddress:"Bannerghatta Main Rd, Bengaluru 560076",verifiedDate:"7 Dec 2026"},N={wework_building:{id:"wework_building",step:1,tag:"STOP 1 · WEWORK SALARPURIA SYMBIOSIS, BENGALURU",title:"Your Campus Is a Real Startup Building",subtitle:"Instead of an isolated college far outside the city, Mesa sits inside WeWork on Bannerghatta Road in Bengaluru.",sections:[{label:"Share the Building With Real Startups",value:"You take the same elevator and grab chai alongside real startup teams (like Zoapi & SaasBrew) working right in this building."},{label:"Built for Builders",value:"Chai Point & coffee bar on the floor, modern glass discussion rooms, gym, football pitch, and sunlit workspaces open late."},{label:"Ready to Go Up?",value:'Close this card and tap "Take Elevator Up ↑" at the entrance to ride up to Mesa’s floor.'}],nextHint:'Next: Tap "Take Elevator Up ↑" to ride up to Mesa’s Floor →',source:"mesaschool.co · WeWork Salarpuria Symbiosis, Bengaluru"},founders:{id:"founders",step:2,tag:"STOP 2 · MESA’S WEWORK FLOOR",title:"Ankit Agarwal & Varun Limaye",subtitle:"Leaders from Urban Company & Amazon who built Mesa — and sit on the exact same open floor as students.",sections:[{label:"Ankit Agarwal · Co-Founder",value:"Studied at IIT Bombay & Harvard Business School. Previously led large teams as Senior VP at Urban Company and worked at BCG."},{label:"Varun Limaye · Co-Founder",value:"Studied at Kellogg (USA). Previously built products as Senior Product Manager at Amazon and led impact teams at Pratham Education."},{label:"Mesa School (Started in 2023)",value:"550+ students across programs · Backed with ₹110 Crore in funding (Oct 2026)."}],nextHint:"Next: Walk across the floor to meet your peers →",source:"mesaschool.co · Verified 7 Dec 2026"},shantanu:{id:"shantanu",step:4,tag:"STOP 4 · LIVE FOUNDER SESSION",title:"Shantanu Deshpande & Visiting Founders",subtitle:"At the far end of the floor, real Indian startup founders host live sessions, Q&As, and strategy challenges.",sections:[{label:"Shantanu Deshpande · Founder, Bombay Shaving Co.",value:"Visited Mesa’s Bengaluru campus to run a live campaign strategy challenge — giving students direct feedback on real business ideas."},{label:"More Founders Who Teach Here",value:"Ghazal Alagh (Mamaearth), Anupam Mittal (Shaadi.com), Vidit Aatrey (Meesho) & Abhiraj Bhal (Urban Company)."},{label:"World-Class Teachers Every Day",value:"Professors from Kellogg (USA) & ex-IIM Bangalore, plus ex-Amazon leaders — Tim Calkins, Achal Bassamboo, Ramya Ranganathan & Ashank Bhandari."}],nextHint:'Next: Tap "Your 4 Years + Global" or "Be Part of This Cohort →"',source:"mesaschool.co · Verified 7 Dec 2026"},builders:{id:"builders",step:3,tag:"STOP 3 · MEET THE STUDENTS",title:"Real Things Built by 18–19 Year Olds",subtitle:"Tap each student card to unlock what they achieved in Year 1:",isBuilderDeck:!0,students:[{id:"aaradhy",name:"Aaradhy Jani",school:"Shree Ram Vidyalaya · Palanpur, Gujarat",built:"Saras Che (Coin Khakhra Brand)",photo:"./students/aaradhy.webp",revealPrompt:"Tap to see BYOB & retail proof →",resultTag:"₹7 Lakh in 8-wk BYOB · 12+ Bengaluru stores",storyUrl:"https://mesaschool.co/ug/student-stories/saras-che-snacks/"},{id:"devananda",name:"Devananda Sudheesh",school:"L'école Chempaka · Thiruvananthapuram",built:"Willow (Tall Women's Clothing)",photo:"./students/willow.webp",revealPrompt:"Tap to see zero-ad milestone →",resultTag:"₹4 Lakh+ sales · ₹0 paid ads · ELLE India",storyUrl:"https://mesaschool.co/ug/student-stories/devananda-sudheesh-willow/"},{id:"ashutosh",name:"Ashutosh Lath",school:"Delhi Public School, Nacharam · Hyderabad",built:"Job Hunter AI → fanout.sh",photo:"./students/ashutosh.webp",revealPrompt:"Tap to see revenue milestone →",resultTag:"₹10L/mo (Job Hunter AI) → ₹1 Cr in Aug 2026 (fanout.sh)",storyUrl:"https://mesaschool.co/ug/student-stories/ashutosh-lath-fanout-sh/"},{id:"dyumna",name:"Dyumna Madan",school:"Founding UG Cohort · Goa",built:"Noklu (Gen Z Jelly Snack)",photo:"./students/dyumna.webp",revealPrompt:"Tap to see investor backing →",resultTag:"Raised ~₹14 Crore pre-seed (backed by Nikhil Kamath)",storyUrl:"https://msl.mesaschool.co.in/portfolio"}],cohortFact:"In Year 1 alone, 24 student teams sold ₹75 Lakh worth of products in 8 weeks and built 50+ AI apps.",nextHint:"Next: Check out YOUR Desk right beside them →",source:"mesaschool.co/ug/student-work/ · 7 Dec 2026"},your_desk:{id:"your_desk",step:4,tag:"STOP 4 · YOUR DESK (CLASS OF 2030)",title:"Which Path Excites You Most?",subtitle:"Tap any path to see how it works at Mesa:",isTrackPicker:!0,tracks:[{id:"d2c",title:"Start Your Own Brand",desc:"Create a real product (food, fashion, or lifestyle) and sell it to real customers in 8 weeks.",proof:"In Semester 1, 24 student teams launched real brands and sold ₹75 Lakh worth of products in just 8 weeks — like Aaradhy from Palanpur."},{id:"ai",title:"Build an AI App or Tool",desc:"Use modern AI tools to build working apps — even if you have never coded before.",proof:"In Semester 1, 100 students built 32 working AI apps in 8 weeks — and the top 10 pitched their apps directly to real investors."},{id:"founders_office",title:"Intern Directly With Startup Founders",desc:"Work side-by-side with founders at fast-growing Indian startups instead of doing boring paperwork.",proof:"UG students complete 3 Founder’s Office internships (Sems 2, 4 & 6) at hosts like Zomato, Hyperpure, Ultrahuman, Frido, goSTOPS & Donatekart (avg ₹20K/mo, highest ₹70K/mo)."},{id:"global_immersion",title:"Global Immersion Trips",desc:"Travel to Silicon Valley, Singapore (NUS), Melbourne, or London (LSE) to learn from global startups.",proof:"The founding UG batch completed a 6-week Silicon Valley trip — Krrish Goel placed Top 6 of 300+ at an AWS Hackathon in San Francisco. (Optional, extra fee.)"}],nextHint:"Next: See how all 4 years stack up →",source:"mesaschool.co/ug/curriculum/ & /ug/global-immersions/ · 7 Dec 2026"},four_years:{id:"four_years",step:5,tag:"STOP 5 · LEVEL UP YOUR 4 YEARS",title:"What Your 4 Years Look Like",subtitle:"Tap Year 1 → Year 4 to watch your real-world experience grow:",isFourYearTimeline:!0,years:[{year:"Year 1",age:"Age 18",badge:"Start & Build",photo:"./real/day_3pm_build.webp",internships:"1 Internship",aiHours:"100+ AI Hrs",builds:"2 Real Projects",whatYouBuild:"Launch your own real business in 8 weeks (real customers & money) + build your first working AI app.",realWorldProof:"Learn business basics by doing + complete your 1st Startup Internship working directly with a founder.",regularCollege:"Sitting in 80-student lecture halls memorizing textbook definitions, writing theory exams, and 0 real-world projects."},{year:"Year 2",age:"Age 19",badge:"Grow & Sell",photo:"./real/year_peers.webp",internships:"2 Internships",aiHours:"200+ AI Hrs",builds:"4 Real Projects",whatYouBuild:"Build advanced AI products + run a real social-impact project (Changemaker Fellowship).",realWorldProof:"Master digital marketing, sales & how investors think + complete your 2nd Startup Internship.",regularCollege:"Still mostly classroom theory and PowerPoint assignments — most students haven’t done even 1 real internship yet."},{year:"Year 3",age:"Age 20",badge:"Lead Teams",photo:"./real/day_530pm_pitch.webp",internships:"3 Internships",aiHours:"300+ AI Hrs",builds:"5 Real Projects",whatYouBuild:"Build your own content & distribution channel (Creator Garage) + pick 6 subjects you love.",realWorldProof:"Learn negotiation & leading teams + complete your 3rd Startup Internship.",regularCollege:"Starting to worry about campus placements with a mostly blank 1-page resume and generic college club certificates."},{year:"Year 4",age:"Age 21",badge:"Launchpad",photo:"./real/global_stanford.webp",internships:"1 Full Year",aiHours:"400+ AI Hrs",builds:"Startup or Job",whatYouBuild:"Pick your final path: spend the full year building your own startup OR work full-time at a top startup.",realWorldProof:"You graduate at 21 with 1 full year of real work experience and a real portfolio of things you actually built.",regularCollege:"Graduating as a fresher competing with lakhs of identical degrees for entry-level roles."}],globalNote:"Optional Global Trips (extra fee):",globalSpots:[{name:"Silicon Valley, USA",detail:"6-week tech trip near UC Berkeley & San Francisco startups."},{name:"Singapore (NUS)",detail:"Asia business & innovation immersion at NUS."},{name:"Melbourne, Australia",detail:"Global business module with Melbourne Business School."},{name:"London (LSE)",detail:"Global finance & markets exposure at LSE, UK."}],nextHint:"Tap Continue to see how to join the Cohort of 200 →",source:"mesaschool.co/ug/curriculum/ & /ug/global-immersions/ · 7 Dec 2026"}},_={badge:"200-STUDENT COHORT · 5-STEP SELECTION",title:"Be Part of This Cohort",registeredBanner:"Your Info Session seat is your Step 1 unlock. You only receive the MSAT exam link after attending this 30-minute session.",newVisitorBanner:"Only 200 students are selected per batch. Step 1 is attending the free 30-minute Info Session — it unlocks your MSAT exam link.",steps:[{num:"1",title:"Compulsory 30-min Online Info Session",desc:"Unlocks your MSAT link (You are here)",current:!0},{num:"2",title:"MSAT Online Test (66 mins)",desc:"Simple logic, basic maths, a short email, and 2 short video answers"},{num:"3",title:"Application Form",desc:"Share your school life, hobbies, and anything you have tried"},{num:"4",title:"15-min AI Voice Interview",desc:"Solve 2 fun, practical business situations"},{num:"5",title:"In-Person Interview Day",desc:"Group problem-solving + a 1-on-1 chat with Mesa leaders"}],source:"mesaschool.co/ug-in-business-management-and-entrepreneurship/admissions/ · 7 Dec 2026"};function Q(){const e=new Date(E.nextSessionStartIso),n=new Date(e.getTime()+E.nextSessionDurationMins*6e4),l=c=>c.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),r=encodeURIComponent("Mesa UG Compulsory Info Session (Unlocks MSAT)"),d=encodeURIComponent("Step 1 of Mesa School of Business UG admissions (200-student cohort). Attending unlocks your 66-min MSAT exam link."),i=encodeURIComponent("Online (Zoom link sent via Mesa WhatsApp/Email)");return`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${r}&dates=${l(e)}/${l(n)}&details=${d}&location=${i}`}function X(e,n){try{const l=new URL(E.bookingUrl);return e&&e!=="demo-lead"&&l.searchParams.set("lead",e),l.searchParams.set("utm_source","mesa_vr"),n&&l.searchParams.set("track",n),l.toString()}catch{return E.bookingUrl}}function ee({backdropEl:e,sheetEl:n,contentEl:l,closeBtnEl:r,progressEl:d,tracker:i,onOpenChange:c}){const t=new Set,o=new Set;let w=null,k=null,g=0,s=0,m=!1;const L=Object.keys(N).length;function A(){d.textContent=`${t.size}/${L}`}function I(){e.classList.remove("hidden"),n.classList.remove("hidden-sheet"),c?.(!0)}function S(){e.classList.add("hidden"),n.classList.add("hidden-sheet"),w&&(i.track("card_close",{module:w}),w=null),c?.(!1),t.size>=L&&!m&&setTimeout(()=>M(),260)}function C($){return`
      <div class="unlock-bar">
        <span>Student Stories Unlocked</span>
        <strong id="builder-unlock-count">${o.size}/${$.students.length}</strong>
      </div>
      <div class="builder-deck">
        ${$.students.map(v=>{const h=o.has(v.id);return`
              <div class="builder-card ${h?"unlocked":""}" data-student-id="${v.id}">
                <img class="builder-photo" src="${v.photo}" alt="${v.name}" loading="lazy" />
                <div class="builder-info">
                  <div class="builder-headline">${v.name} — <span>${v.built}</span></div>
                  <div class="builder-school">${v.school}</div>
                  ${h?`
                        <div class="builder-tag-row">
                          <span class="builder-result-tag">${v.resultTag}</span>
                          <a class="builder-story-link" href="${v.storyUrl}" target="_blank" rel="noopener noreferrer">Read Story ↗</a>
                        </div>
                      `:`<button class="builder-reveal-btn" type="button">${v.revealPrompt}</button>`}
                </div>
              </div>
            `}).join("")}
      </div>
      <div class="cohort-fact-box">${$.cohortFact}</div>
    `}function P($){const p=$.years[g],v=$.globalSpots[s];return`
      <div class="year-tabs" role="tablist">
        ${$.years.map((h,b)=>`
          <button class="year-tab ${b===g?"active":""}" data-year-idx="${b}" type="button">
            <span>${h.year}</span>
            <small>${h.badge}</small>
          </button>
        `).join("")}
      </div>

      <div class="xp-strip">
        <div class="xp-tile"><div class="xp-val">${p.internships}</div><div class="xp-lbl">Work Exp</div></div>
        <div class="xp-tile"><div class="xp-val">${p.aiHours}</div><div class="xp-lbl">AI Building</div></div>
        <div class="xp-tile"><div class="xp-val">${p.builds}</div><div class="xp-lbl">Portfolio</div></div>
      </div>

      <div class="card-rows">
        <div class="card-row">
          <div class="row-label">What You Build in ${p.year}</div>
          <div class="row-value">${p.whatYouBuild}</div>
        </div>
        <div class="card-row">
          <div class="row-label">What You Learn &amp; Do</div>
          <div class="row-value">${p.realWorldProof}</div>
        </div>
      </div>

      <div class="global-block">
        <div class="global-title">${$.globalNote}</div>
        <div class="global-chips">
          ${$.globalSpots.map((h,b)=>`
            <button class="global-chip ${b===s?"active":""}" data-global-idx="${b}" type="button">✈ ${h.name}</button>
          `).join("")}
        </div>
        <div class="global-detail">${v.detail}</div>
      </div>
    `}function B($){const p=N[$];if(!p)return;w=$,t.add($),A(),i.track("card_open",{module:$});let v="";if(p.isBuilderDeck)v=C(p);else if(p.isFourYearTimeline)v=P(p);else if(p.isTrackPicker){const h=p.tracks.find(b=>b.id===k);v=`
        <div class="track-list">
          ${p.tracks.map(b=>`
            <button class="track-option ${k===b.id?"selected":""}" data-track="${b.id}" type="button">
              <div class="track-title">${b.title}</div>
              <div class="track-desc">${b.desc}</div>
            </button>
          `).join("")}
        </div>
        <div id="track-proof" class="track-confirm ${h?"":"hidden"}">
          ${h?h.proof:""}
        </div>
      `}else v=`
        <div class="card-rows">
          ${p.sections.map(h=>`
            <div class="card-row">
              <div class="row-label">${h.label}</div>
              <div class="row-value">${h.value}</div>
            </div>
          `).join("")}
        </div>
      `;l.innerHTML=`
      <div class="card-tag">${p.tag}</div>
      <h2 class="card-title">${p.title}</h2>
      <p class="card-sub">${p.subtitle}</p>
      ${v}
      <div class="next-hint">${p.nextHint}</div>
      <div class="card-source">${p.source}</div>
    `,p.isBuilderDeck&&l.querySelectorAll(".builder-card").forEach(h=>{h.addEventListener("click",b=>{if(b.target.closest("a"))return;const x=h.dataset.studentId;o.has(x)||(o.add(x),i.track("card_open",{module:`builder_${x}`}),B("builders"))})}),p.isFourYearTimeline&&(l.querySelectorAll(".year-tab").forEach(h=>{h.addEventListener("click",()=>{g=Number(h.dataset.yearIdx),B("four_years")})}),l.querySelectorAll(".global-chip").forEach(h=>{h.addEventListener("click",()=>{s=Number(h.dataset.globalIdx),B("four_years")})})),p.isTrackPicker&&l.querySelectorAll(".track-option").forEach(h=>{h.addEventListener("click",()=>{k=h.dataset.track;const b=p.tracks.find(T=>T.id===k);l.querySelectorAll(".track-option").forEach(T=>T.classList.toggle("selected",T.dataset.track===k));const x=l.querySelector("#track-proof");x.textContent=b?b.proof:"",x.classList.remove("hidden"),i.track("track_select",{module:"your_desk",chosen_track:k})})}),r.textContent=t.size>=L&&!m?"See How to Join the Cohort →":"Back to 360° Campus",I()}function M(){m=!0,w="closing",i.track("complete",{module:"closing",chosen_track:k});const p=new URLSearchParams(window.location.search).get("mode")==="register",v=X(i.leadId,k),h=Q();l.innerHTML=`
      <div class="cohort-badge">${_.badge}</div>
      <h2 class="card-title">${_.title}</h2>
      <div class="compulsory-box">${p?_.newVisitorBanner:_.registeredBanner}</div>

      <div class="steps-ladder">
        ${_.steps.map(x=>`
          <div class="ladder-step ${x.current?"current":""}">
            <div class="step-num">${x.num}</div>
            <div class="step-body">
              <div class="step-title">${x.title}</div>
              <div class="step-desc">${x.desc}</div>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="closing-actions">
        ${`<a id="book-cta" class="btn-primary" href="${v}" target="_blank" rel="noopener noreferrer">${p?"Register for Info Session →":"Open Info Session & MSAT Page →"}</a>`}
        ${p?"":`<a id="cal-cta" class="btn-secondary-link" href="${h}" target="_blank" rel="noopener noreferrer">📅 Add Info Session to Calendar (Reminder)</a>`}
        <button id="copy-link-btn" class="btn-secondary" type="button">
          Share This 360° Tour With a Friend
        </button>
      </div>
      <div class="card-source">${_.source}</div>
    `,l.querySelector("#book-cta")?.addEventListener("click",()=>{i.track("cta_click",{module:"closing_register",chosen_track:k})}),l.querySelector("#wa-confirm-cta")?.addEventListener("click",()=>{i.track("cta_click",{module:"closing_whatsapp",chosen_track:k})}),l.querySelector("#cal-cta")?.addEventListener("click",()=>{i.track("cta_click",{module:"closing_calendar",chosen_track:k})});const b=l.querySelector("#copy-link-btn");b.addEventListener("click",async()=>{const x=new URL(window.location.href);x.searchParams.set("mode","register");try{await navigator.clipboard.writeText(x.toString()),b.textContent="Share Link Copied!"}catch{b.textContent="Copy this page URL to share"}i.track("share",{module:"closing",chosen_track:k})}),r.textContent="Keep Exploring Campus",I()}return e.addEventListener("click",S),r.addEventListener("click",S),A(),{openModule:B,openClosing:M,closeSheet:S,getOpenedCount:()=>t.size}}function te(e=587.33,n=987.77){try{const l=window.AudioContext||window.webkitAudioContext;if(!l)return;const r=new l,d=r.createOscillator(),i=r.createGain();d.type="triangle",d.frequency.setValueAtTime(e,r.currentTime),d.frequency.exponentialRampToValueAtTime(n,r.currentTime+.13),i.gain.setValueAtTime(.055,r.currentTime),i.gain.exponentialRampToValueAtTime(.001,r.currentTime+.2),d.connect(i),i.connect(r.destination),d.start(),d.stop(r.currentTime+.21)}catch{}}function ae(e,n){return(n-e+540)%360-180}function se({mountEl:e,ghostEl:n,onSyncMarkers:l,onFocusTarget:r,onToggleGyro:d,onOpenClosing:i,tracker:c}){const t=new Set;let o="ai",w="venture",k="Silicon Valley",g=null,s=!1,m=null,L=null,A=null,I=!1,S="main_floor",C=-20;function P(){const a=O.find(u=>!t.has(u.id));return a?a.nodeId==="builders_zone"&&S==="main_floor"?{isPortal:!0,nodeId:"main_floor",yawDeg:q.yawDeg,pitchDeg:q.pitchDeg,label:"Walk Ahead →",targetNodeId:"builders_zone"}:a:null}function B(a){if(!a)return"🏆 5/5 Complete!";if(a.nodeId!==S)return`Tap ${a.label}`;const u=ae(C,a.yawDeg);return Math.abs(u)<=22?`Tap ${a.label}`:u>22&&u<140?`Look Right → ${a.label}`:u<-22&&u>-140?`← Look Left · ${a.label}`:`↻ Turn Around · ${a.label}`}function M(a){clearTimeout(L),m=a,T(),L=setTimeout(()=>{m=null,T()},2e3)}function $(a){!n||!a.hasGhostFlash||(clearTimeout(A),n.innerHTML=`
      <div class="ghost-flash-inner">
        <div class="ghost-tag">⚡ ${a.ghostTitle}</div>
        <div class="ghost-line">${a.ghostLine}</div>
      </div>
    `,n.classList.remove("hidden"),A=setTimeout(()=>n.classList.add("hidden"),2e3))}function p(a,u){t.add(a.id),g=null,te(),c.track("card_open",{module:`done_${a.id}`}),l(t,P()),t.size>=O.length?(M(u||"🏆 5/5 Builder Pass Unlocked!"),setTimeout(()=>{s=!0,c.track("complete",{module:"builder_pass",chosen_track:o}),T()},650)):M(u)}function v(a){const u=O.find(f=>f.id===a);u&&(g=a,s=!1,u.hasGhostFlash&&!t.has(u.id)&&$(u),T())}function h(a,u){S=a,C=u*180/Math.PI;const f=e.querySelector("#quest-dir-text");f&&(f.textContent=B(P()))}function b(a){const u=a.promptByBranch?a.promptByBranch[o]:a.prompt;let f="";return a.isPeerPicker?f=`
        <div class="q-peer-grid">
          ${a.peers.map(y=>`
            <button class="q-peer-btn" data-peer-id="${y.id}" type="button">
              <img src="${y.photo}" alt="${y.name}" />
              <div><strong>${y.name}</strong><span>${y.stat}</span></div>
            </button>
          `).join("")}
        </div>
      `:a.isCityPicker?f=`
        <div class="q-city-grid">
          ${a.cities.map(y=>`
            <button class="q-city-btn" data-city-id="${y.id}" type="button">
              <strong>${y.label}</strong>
              <span>${y.note}</span>
            </button>
          `).join("")}
        </div>
      `:a.choices&&(f=`
        <div class="q-choice-row">
          ${a.choices.map(y=>`
            <button class="q-choice-btn" data-q-choice="${y.id}" type="button">${y.label}</button>
          `).join("")}
        </div>
      `),`
      <div class="q-card-wrap">
        <div class="q-micro-card">
          <div class="q-card-head">
            <span class="q-step-tag">CLUE ${a.step}/5 · ${a.title}</span>
            <button class="q-close-x" id="q-close-card" type="button">✕</button>
          </div>
          <p class="q-prompt">${u}</p>
          ${f}
          <div class="q-proof-line">✓ ${a.proofChip}</div>
        </div>
      </div>
    `}function x(){return`
      <div class="q-card-wrap">
        <div class="q-pass-card">
          <div class="q-pass-top">
            <span class="q-pass-kicker">🏆 5/5 STAMPS · CLASS OF 2030</span>
            <button class="q-close-x" id="q-close-pass" type="button">✕</button>
          </div>
          <h2 class="q-pass-title">Your Mesa Builder Pass</h2>
          <div class="q-pass-meta">
            <span>Track: <strong>${o==="brand"?"Real Brand":"AI Builder"}</strong></span>
            <span>Global: <strong>${k}</strong></span>
            <span>Year 4: <strong>${w==="venture"?"Own Startup":"Top Startup"}</strong></span>
          </div>
          <div class="q-stamps-row">
            ${O.map(a=>`<span class="q-stamp-chip">✓ ${a.badgeName}</span>`).join("")}
          </div>
          <div class="q-pass-stats">
            <div><strong>50+</strong><span>Startups</span></div>
            <div><strong>₹60 Cr+</strong><span>Raised</span></div>
            <div><strong>1 Full Yr</strong><span>Work Exp</span></div>
            <div><strong>200</strong><span>Seats</span></div>
          </div>
          <button class="q-pass-cta" id="q-pass-join" type="button">
            Claim Your Seat · Step 1 Info Session →
          </button>
        </div>
      </div>
    `}function T(){const a=P(),u=B(a),f=g?O.find(y=>y.id===g):null;e.innerHTML=`
      <div class="q-topbar">
        <div class="q-mission-pill">
          <span class="q-count-badge">🎯 ${t.size}/5</span>
          <span id="quest-dir-text" class="q-dir-text">${u}</span>
          ${a?'<button class="q-showme-btn" id="q-showme-btn" type="button">Show Me 🧭</button>':'<button class="q-showme-btn gold" id="q-open-pass-btn" type="button">View Pass 🏆</button>'}
        </div>
        <div class="q-top-right">
          <button class="story-gyro-btn ${I?"active":""}" id="q-gyro-btn" type="button">${I?"VR ON":"360°"}</button>
          <button class="story-cta-btn" id="q-top-cta" type="button">BE PART OF THIS COHORT →</button>
        </div>
      </div>

      ${m?`<div class="q-toast">${m}</div>`:""}
      ${s?x():f?b(f):""}
    `,z(a,f)}function z(a,u){e.querySelector("#q-top-cta")?.addEventListener("click",()=>i()),e.querySelector("#q-pass-join")?.addEventListener("click",()=>{s=!1,T(),i()}),e.querySelector("#q-open-pass-btn")?.addEventListener("click",()=>{s=!0,g=null,T()}),e.querySelector("#q-close-pass")?.addEventListener("click",()=>{s=!1,T()}),e.querySelector("#q-close-card")?.addEventListener("click",()=>{g=null,T()}),e.querySelector("#q-gyro-btn")?.addEventListener("click",async()=>{I=await d(),T()}),e.querySelector("#q-showme-btn")?.addEventListener("click",async()=>{a&&(g=null,await r(a),T())}),u&&(e.querySelectorAll("[data-q-choice]").forEach(f=>{f.addEventListener("click",()=>{const y=f.dataset.qChoice,R=u.choices.find(K=>K.id===y);u.setsBranch&&(o=y),u.setsYear4&&(w=y),c.track("track_select",{module:u.id,chosen_track:y}),p(u,R?.stamp||"✓ Unlocked!")})}),e.querySelectorAll("[data-peer-id]").forEach(f=>{f.addEventListener("click",()=>{c.track("track_select",{module:u.id,chosen_track:f.dataset.peerId}),p(u,u.stampText)})}),e.querySelectorAll("[data-city-id]").forEach(f=>{f.addEventListener("click",()=>{const y=u.cities.find(R=>R.id===f.dataset.cityId);y&&(k=y.label.replace(/^[^\s]+\s/,"")),c.track("track_select",{module:u.id,chosen_track:f.dataset.cityId}),p(u,u.stampText)})}))}return l(t,P()),T(),{openClue:v,updateCameraState:h,onNodeChanged:a=>{S=a,l(t,P()),T()}}}function oe(){const e=navigator.userAgent||"";return/android/i.test(e)?"android":/iPad|iPhone|iPod/i.test(e)?"ios":"desktop"}function ie(){return crypto&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,e=>{const n=Math.random()*16|0;return(e==="x"?n:n&3|8).toString(16)})}function re(){const e=new URLSearchParams(window.location.search),n=e.get("lead")||e.get("lead_id")||"demo-lead",l=e.get("utm_source")||null,r=e.get("utm_campaign")||null,d=ie(),i=oe(),c=Date.now();let t=!1;function o(){return Math.max(0,Math.round((Date.now()-c)/1e3))}function w(g){t=!!g}function k(g,s={}){const m={lead_id:n,session_id:d,event:g,module:s.module??null,chosen_track:s.chosen_track??null,grad_year:s.grad_year??null,traits:s.traits??null,seconds_in_scene:o(),device:i,fell_back:t,utm_source:l,utm_campaign:r,timestamp:new Date().toISOString()},L=JSON.stringify(m);if(g==="exit"&&navigator.sendBeacon)try{const A=new Blob([L],{type:"application/json"});navigator.sendBeacon("/api/intent",A);return}catch{}fetch("/api/intent",{method:"POST",headers:{"Content-Type":"application/json"},body:L,keepalive:!0}).catch(()=>{})}return window.addEventListener("pagehide",()=>k("exit")),{leadId:n,sessionId:d,device:i,track:k,setFellBack:w,secondsInScene:o}}function H(e,n){n.setFellBack(!0),n.track("start",{module:"fallback"});const l=["wework_building","founders","builders","shantanu","your_desk","four_years"];let r=null;e.innerHTML=`
    <div class="fb-wrap">
      <header class="fb-header">
        <div class="fb-badge">MESA SCHOOL OF BUSINESS · UG PROGRAMME</div>
        <h1>Step Inside Mesa at WeWork Bengaluru</h1>
        <p>${E.campusName}, ${E.campusAddress}.</p>
      </header>

      ${l.map(c=>{const t=N[c];return t.isBuilderDeck?`
              <section class="fb-card" data-fb-module="${c}">
                <div class="card-tag">${t.tag}</div>
                <h2>${t.title}</h2>
                <div class="builder-deck">
                  ${t.students.map(o=>`
                    <div class="builder-card unlocked">
                      <img class="builder-photo" src="${o.photo}" alt="${o.name}" />
                      <div class="builder-info">
                        <div class="builder-headline">${o.name} — <span>${o.built}</span></div>
                        <div class="builder-school">${o.school}</div>
                        <div class="builder-tag-row">
                          <span class="builder-result-tag">${o.resultTag}</span>
                          <a class="builder-story-link" href="${o.storyUrl}" target="_blank" rel="noopener noreferrer">Read Story ↗</a>
                        </div>
                      </div>
                    </div>
                  `).join("")}
                </div>
                <div class="card-source">${t.source}</div>
              </section>
            `:t.isFourYearTimeline?`
              <section class="fb-card" data-fb-module="${c}">
                <div class="card-tag">${t.tag}</div>
                <h2>${t.title}</h2>
                <div class="card-rows">
                  ${t.years.map(o=>`
                    <div class="card-row">
                      <div class="row-label">${o.year} · ${o.badge} (${o.internships} · ${o.aiHours})</div>
                      <div class="row-value">${o.whatYouBuild} ${o.realWorldProof}</div>
                    </div>
                  `).join("")}
                </div>
                <div class="card-source">${t.source}</div>
              </section>
            `:t.isTrackPicker?`
              <section class="fb-card" data-fb-module="${c}">
                <div class="card-tag">${t.tag}</div>
                <h2>${t.title}</h2>
                <p class="card-sub">${t.subtitle}</p>
                <div class="track-list">
                  ${t.tracks.map(o=>`
                    <button class="track-option" data-fb-track="${o.id}" type="button">
                      <div class="track-title">${o.title}</div>
                      <div class="track-desc">${o.desc}</div>
                    </button>
                  `).join("")}
                </div>
                <div id="fb-track-proof" class="track-confirm hidden"></div>
                <div class="card-source">${t.source}</div>
              </section>
            `:`
            <section class="fb-card" data-fb-module="${c}">
              <div class="card-tag">${t.tag}</div>
              <h2>${t.title}</h2>
              <p class="card-sub">${t.subtitle}</p>
              <div class="card-rows">
                ${t.sections.map(o=>`
                  <div class="card-row">
                    <div class="row-label">${o.label}</div>
                    <div class="row-value">${o.value}</div>
                  </div>
                `).join("")}
              </div>
              <div class="card-source">${t.source}</div>
            </section>
          `}).join("")}

      <section class="fb-card" data-fb-module="closing">
        <div class="cohort-badge">${_.badge}</div>
        <h2>${_.title}</h2>
        <div class="compulsory-box">${_.registeredBanner}</div>
        <div class="steps-ladder">
          ${_.steps.map(c=>`
            <div class="ladder-step ${c.current?"current":""}">
              <div class="step-num">${c.num}</div>
              <div class="step-body">
                <div class="step-title">${c.title}</div>
                <div class="step-desc">${c.desc}</div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="closing-actions">
          <a id="fb-book-cta" class="btn-primary" href="${E.bookingUrl}" target="_blank" rel="noopener noreferrer">
            Be Part of This Cohort →
          </a>
        </div>
        <div class="card-source">${_.source}</div>
      </section>
    </div>
  `,e.classList.remove("hidden");const d=new Set,i=new IntersectionObserver(c=>{for(const t of c){if(!t.isIntersecting)continue;const o=t.target.dataset.fbModule;d.has(o)||(d.add(o),o==="closing"?n.track("complete",{module:"closing",chosen_track:r}):n.track("card_open",{module:o}))}},{threshold:.45});e.querySelectorAll("[data-fb-module]").forEach(c=>i.observe(c)),e.querySelectorAll("[data-fb-track]").forEach(c=>{c.addEventListener("click",()=>{r=c.dataset.fbTrack;const t=N.your_desk.tracks.find(w=>w.id===r);e.querySelectorAll("[data-fb-track]").forEach(w=>w.classList.toggle("selected",w.dataset.fbTrack===r));const o=e.querySelector("#fb-track-proof");o&&t&&(o.textContent=t.proof,o.classList.remove("hidden")),n.track("track_select",{module:"your_desk",chosen_track:r})})}),e.querySelector("#fb-book-cta")?.addEventListener("click",()=>{n.track("cta_click",{module:"closing",chosen_track:r})})}const U=re();U.track("load");const ne=new URLSearchParams(window.location.search),j=document.getElementById("game-shell"),V=document.getElementById("fallback-shell");function le(){try{const e=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(e.getContext("webgl2")||e.getContext("webgl")))}catch{return!1}}ne.get("fallback")==="1"||!le()?(j.classList.add("hidden"),H(V,U)):de();function Y(e,n){return`
    <div class="q-hotspot ${n}">
      <span class="q-hotspot-dot"></span>
      <span class="q-hotspot-label">${e}</span>
    </div>
  `}function de(){const e=document.createElement("span"),n=ee({backdropEl:document.getElementById("sheet-backdrop"),sheetEl:document.getElementById("bottom-sheet"),contentEl:document.getElementById("sheet-content"),closeBtnEl:document.getElementById("sheet-close-btn"),progressEl:e,tracker:U}),l=[{id:"main_floor",panorama:"./panos/pano_main_2k.webp",name:"WeWork Main Floor"},{id:"builders_zone",panorama:"./panos/pano_builders_2k.webp",name:"Builders & Global Zone"}];let r;try{r=new J({container:document.getElementById("vr-viewer"),navbar:!1,defaultYaw:"-20deg",defaultPitch:"-4deg",minFov:60,maxFov:80,defaultZoomLvl:20,mousewheel:!0,touchmoveTwoFingers:!1,rendererParameters:{antialias:!1,powerPreference:"high-performance"},plugins:[G,[Z,{verticalRange:[-Math.PI/7.5,Math.PI/7.5]}],[F,{positionMode:"manual",renderMode:"3d",nodes:l,startNodeId:"main_floor",transitionOptions:{speed:"18rpm",fadeIn:!1,rotation:!1}}],[W,{touchmove:!0,absolutePosition:!1}]]})}catch{j.classList.add("hidden"),H(V,U);return}const d=r.getPlugin(G),i=r.getPlugin(F),c=r.getPlugin(W);let t=!1,o=new Set,w=null;function k(s,m){o=s,w=m;const L=i.getCurrentNode()?.id||"main_floor",A=s.size+1,I=[];for(const S of O){if(S.nodeId!==L)continue;const C=s.has(S.id),P=S.step===A;!C&&!P||I.push({id:S.id,position:{yaw:`${S.yawDeg}deg`,pitch:`${S.pitchDeg}deg`},html:Y(C?S.doneLabel:S.label,C?"done":"active"),data:{clueId:S.id}})}L==="main_floor"&&s.has("q1_build")&&s.has("q2_glass")&&I.push({id:q.id,position:{yaw:`${q.yawDeg}deg`,pitch:`${q.pitchDeg}deg`},html:Y(q.label,m?.isPortal?"portal active":"portal"),data:{goToNode:q.targetNodeId,yaw:"-30deg",pitch:"-6deg"}}),L==="builders_zone"&&I.push({id:D.id,position:{yaw:`${D.yawDeg}deg`,pitch:`${D.pitchDeg}deg`},html:Y(D.label,"portal subtle"),data:{goToNode:D.targetNodeId,yaw:"0deg",pitch:"-4deg"}});try{d.setMarkers(I)}catch{}}const g=se({mountEl:document.getElementById("quest-shell"),ghostEl:document.getElementById("ghost-flash"),onSyncMarkers:(s,m)=>k(s,m),onFocusTarget:async s=>{const m=i.getCurrentNode()?.id||"main_floor";if(s.isPortal&&m==="main_floor"){await i.setCurrentNode("builders_zone"),r.rotate({yaw:"-34deg",pitch:"-6deg"}),g.onNodeChanged("builders_zone");return}s.nodeId!==m?(await i.setCurrentNode(s.nodeId),r.rotate({yaw:`${s.yawDeg}deg`,pitch:`${s.pitchDeg}deg`}),g.onNodeChanged(s.nodeId)):r.animate({yaw:`${s.yawDeg}deg`,pitch:`${s.pitchDeg}deg`,speed:"18rpm"})},onToggleGyro:async()=>{try{t?(c.stop(),t=!1):(await c.start(),t=!0)}catch{t=!1}return t},onOpenClosing:()=>n.openClosing(),tracker:U});r.addEventListener("ready",()=>{try{const s=r.renderer?.renderer;s&&s.setPixelRatio&&s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25))}catch{}k(o,w),setTimeout(()=>{const s=new Image;s.src="./panos/pano_builders_2k.webp",s.decode&&s.decode().catch(()=>{})},600),U.track("start")}),r.addEventListener("position-updated",({position:s})=>{const m=i.getCurrentNode()?.id||"main_floor";g.updateCameraState(m,s.yaw)}),i.addEventListener("node-changed",({node:s})=>{g.onNodeChanged(s.id)}),d.addEventListener("select-marker",async({marker:s})=>{const m=s.data||{};m.clueId?(r.animate({yaw:s.config.position.yaw,pitch:s.config.position.pitch,speed:"16rpm"}),g.openClue(m.clueId)):m.goToNode&&(await i.setCurrentNode(m.goToNode),r.rotate({yaw:m.yaw||"0deg",pitch:m.pitch||"-4deg"}),g.onNodeChanged(m.goToNode))})}
