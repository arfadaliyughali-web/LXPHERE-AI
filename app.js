/* NEXUS FOOTBALL — LXPHERE Technology */
const $ = s => document.querySelector(s);
const API_BASE = "https://yqvldfjrdcrlihzstjer.supabase.co/functions/v1/nexus-football-api";
async function nexusGet(path){const r=await fetch(API_BASE+path);if(!r.ok)throw new Error("NEXUS API request failed: "+r.status);return r.json()}
const leagues = [
 {name:"Premier League",country:"ENGLAND",short:"PL",symbol:"🏴",clubs:20,desc:"The English top flight"},
 {name:"La Liga",country:"SPAIN",short:"LL",symbol:"🇪🇸",clubs:20,desc:"Spanish first division"},
 {name:"UEFA Champions League",country:"EUROPE",short:"UCL",symbol:"⭐",clubs:36,desc:"Europe's elite competition"},
 {name:"Serie A",country:"ITALY",short:"SA",symbol:"🇮🇹",clubs:20,desc:"Italian top flight"},
 {name:"Bundesliga",country:"GERMANY",short:"BL",symbol:"🇩🇪",clubs:18,desc:"German top flight"},
 {name:"Ligue 1",country:"FRANCE",short:"L1",symbol:"🇫🇷",clubs:18,desc:"French top flight"},
 {name:"CAF Champions League",country:"AFRICA",short:"CAF",symbol:"🌍",clubs:24,desc:"Africa's continental clubs"},
 {name:"NPFL",country:"NIGERIA",short:"NPFL",symbol:"🇳🇬",clubs:20,desc:"Nigeria Premier Football League"}
];
const matches = [
 {league:"Premier League",time:"15:00",home:"Arsenal",away:"Chelsea",hs:"ARS",as:"CHE",status:"upcoming",date:"Today"},
 {league:"La Liga",time:"17:30",home:"Real Madrid",away:"Sevilla",hs:"RMA",as:"SEV",status:"upcoming",date:"Today"},
 {league:"Serie A",time:"18:00",home:"Inter",away:"Napoli",hs:"INT",as:"NAP",status:"upcoming",date:"Today"},
 {league:"Bundesliga",time:"20:00",home:"Bayern Munich",away:"Dortmund",hs:"BAY",as:"BVB",status:"upcoming",date:"Today"},
 {league:"Ligue 1",time:"FT",home:"PSG",away:"Marseille",hs:"PSG",as:"OM",status:"finished",score:"2 — 1",date:"Yesterday"},
 {league:"Premier League",time:"FT",home:"Liverpool",away:"Man City",hs:"LIV",as:"MCI",status:"finished",score:"1 — 1",date:"Yesterday"}
];
const standings = {
 "Premier League":[["Arsenal",16,12,3,1,22,39],["Liverpool",16,11,4,1,19,37],["Man City",16,11,3,2,21,36],["Aston Villa",16,10,2,4,14,32],["Tottenham",16,9,3,4,10,30],["Newcastle",16,9,2,5,16,29]],
 "La Liga":[["Real Madrid",16,12,3,1,24,39],["Barcelona",16,10,4,2,17,34],["Girona",16,10,3,3,12,33],["Atletico Madrid",16,10,1,5,16,31]],
 "Serie A":[["Inter",16,13,2,1,29,41],["Juventus",16,11,4,1,15,37],["AC Milan",16,10,3,3,14,33],["Roma",16,8,4,4,10,28]],
 "Bundesliga":[["Bayern Munich",15,12,2,1,34,38],["Leverkusen",15,11,3,1,25,36],["Stuttgart",15,10,1,4,17,31],["Dortmund",15,8,5,2,8,29]],
 "Ligue 1":[["PSG",16,11,4,1,25,37],["Nice",16,9,5,2,10,32],["Monaco",16,9,3,4,12,30],["Lille",16,8,5,3,10,29]]
};
const stories = [
 {category:"TACTICS",title:"The modern game: how pressing changed football",summary:"A closer look at the tactical ideas shaping elite football, from coordinated pressing to building under pressure.",tag:"ANALYSIS",tone:"green",icon:"⌁"},
 {category:"GLOBAL GAME",title:"African football's next generation is ready",summary:"Young talent, ambitious clubs and stronger pathways continue to shape the future of the game across the continent.",tag:"FEATURE",tone:"gold",icon:"✳"},
 {category:"MATCHDAY",title:"What makes a great football rivalry?",summary:"History, identity, unforgettable moments and the supporters who make a fixture matter beyond the 90 minutes.",tag:"CULTURE",tone:"blue",icon:"◉"}
];
const transfers = [
 {player:"Victor Osimhen",from:"Napoli",to:"Transfer watch",type:"RUMOUR",note:"Illustrative transfer desk entry — verify before publication."},
 {player:"Kylian Mbappé",from:"Paris",to:"Transfer watch",type:"UPDATE",note:"Illustrative transfer desk entry — verify before publication."},
 {player:"Jude Bellingham",from:"Madrid",to:"Transfer watch",type:"PROFILE",note:"Player watchlist entry, not a reported deal."}
];
const players = [
 {name:"Lionel Messi",role:"FORWARD",country:"ARGENTINA",number:"10",initials:"LM",color:"violet"},
 {name:"Cristiano Ronaldo",role:"FORWARD",country:"PORTUGAL",number:"7",initials:"CR",color:"orange"},
 {name:"Kylian Mbappé",role:"FORWARD",country:"FRANCE",number:"9",initials:"KM",color:"blue"},
 {name:"Victor Osimhen",role:"FORWARD",country:"NIGERIA",number:"9",initials:"VO",color:"green"}
];
function renderMatches(filter="all"){
 const list=matches.filter(m=>filter==="all"||m.status===filter);
 $("#matchGrid").innerHTML=list.map(m=>`<article class="match-card"><div class="match-meta"><span>${m.league.toUpperCase()}</span><span>${m.status==="live"?"● LIVE":m.date.toUpperCase()}</span></div><div class="match-teams"><div class="team"><span class="club-badge">${m.hs.slice(0,3)}</span><b>${m.home}</b></div><div class="match-score ${m.status}">${m.score||m.time}</div><div class="team away"><span class="club-badge">${m.as.slice(0,3)}</span><b>${m.away}</b></div></div><div class="match-bottom"><span>${m.status==="finished"?"FULL TIME":m.status==="live"?"IN PLAY":"KICK-OFF"}</span><button class="follow-match" data-follow="${m.hs+m.as}">☆ FOLLOW</button></div></article>`).join("")||'<div class="empty-results">No matches in this filter.</div>';
 document.querySelectorAll("[data-follow]").forEach(b=>b.onclick=()=>{b.classList.toggle("following");b.textContent=b.classList.contains("following")?"★ FOLLOWING":"☆ FOLLOW"});
}
function renderLeagues(){ $("#leagueGrid").innerHTML=leagues.map((l,i)=>`<a class="league-card" href="#standings" data-league="${l.name}"><span class="league-symbol">${l.symbol}</span><span class="league-number">0${i+1}</span><b>${l.name}</b><small>${l.country} · ${l.clubs} CLUBS</small><span class="league-arrow">↗</span></a>`).join("");document.querySelectorAll("[data-league]").forEach(card=>card.onclick=()=>{const map={"UEFA Champions League":"Premier League","CAF Champions League":"Premier League","NPFL":"Premier League"};$("#tableLeague").value=map[card.dataset.league]||card.dataset.league;renderTable()})}
function renderTable(){const name=$("#tableLeague").value;const rows=standings[name]||standings["Premier League"];$("#tableBody").innerHTML=rows.map((r,i)=>{const played=r[1],wins=r[2],draws=r[3],losses=played-wins-draws;return `<tr><td class="rank">${String(i+1).padStart(2,"0")}</td><td class="club-name">${r[0]}</td><td>${played}</td><td>${wins}</td><td>${draws}</td><td>${losses}</td><td class="gd">+${r[4]}</td><td class="points">${r[5]}</td></tr>`}).join("")}
function renderStories(){const custom=JSON.parse(localStorage.getItem("nexus_custom_stories")||"[]");$("#newsGrid").innerHTML=[...custom,...stories].map((s,i)=>`<article class="news-card"><div class="news-art ${s.tone||"green"}"><span>${s.icon||"✳"}</span><small>NX / ${String(i+1).padStart(2,"0")}</small><b>${(s.category||"FOOTBALL").toUpperCase()}</b></div><div class="news-copy"><small>${s.tag||"NEWS"} · NEXUS DESK</small><h3>${s.title}</h3><p>${s.summary}</p><a href="#news">READ STORY <span>↗</span></a></div></article>`).join("")}
function renderTransfers(){$("#transferList").innerHTML=transfers.map((t,i)=>`<article class="transfer-row"><span class="transfer-no">0${i+1}</span><div class="transfer-person"><b>${t.player}</b><small>${t.note}</small></div><div class="transfer-route"><span>${t.from}</span><i>→</i><span>${t.to}</span></div><span class="transfer-tag">${t.type}</span></article>`).join("")}
function renderPlayers(){$("#playerGrid").innerHTML=players.map(p=>`<article class="player-card"><div class="player-art ${p.color}"><span>${p.initials}</span><b>${p.number}</b></div><div class="player-info"><small>${p.country} · ${p.role}</small><b>${p.name}</b><span>PLAYER PROFILE ↗</span></div></article>`).join("")}
function runSearch(q){const terms=[...leagues.map(x=>({name:x.name,type:"LEAGUE",href:"#leagues"})),...players.map(x=>({name:x.name,type:"PLAYER",href:"#players"})),...matches.flatMap(x=>[{name:x.home,type:"CLUB",href:"#scores"},{name:x.away,type:"CLUB",href:"#scores"}]),...stories.map(x=>({name:x.title,type:"STORY",href:"#news"}))];const found=terms.filter(x=>x.name.toLowerCase().includes(q.toLowerCase())).slice(0,8);$("#searchResults").innerHTML=q?found.map(x=>`<a href="${x.href}"><span>${x.type}</span><b>${x.name}</b> ↗</a>`).join("")||"<p>No matching results in this preview.</p>":"<p>Search clubs, players, leagues and stories.</p>";$("#searchResults").querySelectorAll("a").forEach(a=>a.onclick=()=>$("#searchPanel").classList.remove("open"))}
$("#matchFilters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;document.querySelectorAll("#matchFilters button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");renderMatches(b.dataset.filter)});
$("#tableLeague").addEventListener("change",renderTable);
$("#searchOpen").onclick=()=>{$("#searchPanel").classList.add("open");$("#searchInput").focus()};$("#searchClose").onclick=()=>$("#searchPanel").classList.remove("open");$("#searchInput").oninput=e=>runSearch(e.target.value);
$("#menuBtn").onclick=()=>$("#mainNav").classList.toggle("open");document.querySelectorAll(".nav-link").forEach(a=>a.onclick=()=>{document.querySelectorAll(".nav-link").forEach(x=>x.classList.remove("active"));a.classList.add("active");$("#mainNav").classList.remove("open")});
$("#newsletterForm").onsubmit=e=>{e.preventDefault();$("#newsletterMsg").textContent="Thanks — newsletter signup will be enabled when a mailing service is connected.";};
const modal=$("#adminModal");if(modal){$("#adminClose").onclick=()=>modal.hidden=true;modal.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true});}$("#adminOpen").onclick=e=>{e.preventDefault();location.href="admin.html"};
document.querySelectorAll("[data-admin-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-admin-tab]").forEach(x=>x.classList.toggle("selected",x===b));document.querySelectorAll(".admin-pane").forEach(x=>x.hidden=x.id!==(b.dataset.adminTab==="content"?"adminContent":"adminProvider"))});
$("#publishStory").onclick=()=>{const title=$("#adminHeadline").value.trim(),summary=$("#adminSummary").value.trim();if(!title||!summary){$("#adminFeedback").textContent="Add both a headline and summary.";return}const data=JSON.parse(localStorage.getItem("nexus_custom_stories")||"[]");data.unshift({title,summary,category:"EDITORIAL",tag:"NEW STORY",tone:"green",icon:"✳"});localStorage.setItem("nexus_custom_stories",JSON.stringify(data));$("#adminHeadline").value="";$("#adminSummary").value="";$("#adminFeedback").textContent="Story published in this browser preview.";renderStories()};
$("#saveProvider").onclick=()=>{localStorage.setItem("nexus_provider_status",$("#providerStatus").value);$("#providerFeedback").textContent="Preview setting saved. A backend connection is still required for real data."};
$("#providerStatus").value=localStorage.getItem("nexus_provider_status")||"demo";

async function connectNexusBackend(){
 const notice=$("#dataNotice");
 try{
  const [health,matchData,compData,newsData,playerData]=await Promise.all([
   nexusGet("/health"),nexusGet("/matches?limit=100"),nexusGet("/competitions?limit=100"),nexusGet("/news?limit=30"),nexusGet("/players?limit=100")
  ]);
  const teamData=await nexusGet("/teams?limit=250");
  const teamMap=new Map(teamData.data.map(t=>[t.id,t]));
  matches.splice(0,matches.length,...matchData.data.map(m=>{
   const home=teamMap.get(m.home_team_id),away=teamMap.get(m.away_team_id);
   const comp=compData.data.find(c=>c.id===m.competition_id);
   const status=m.status==="finished"?"finished":m.status==="live"||m.status==="halftime"?"live":"upcoming";
   return {league:comp?.name||"Football",time:m.status==="finished"?"FT":m.minute!=null?m.minute+"'":new Date(m.kickoff_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),home:home?.name||"Home team",away:away?.name||"Away team",hs:home?.short_name||home?.name?.slice(0,3).toUpperCase()||"HOM",as:away?.short_name||away?.name?.slice(0,3).toUpperCase()||"AWY",status,score:m.status==="scheduled"?null:(m.home_score+" — "+m.away_score),date:new Date(m.kickoff_at).toLocaleDateString(),id:m.id};
  }));
  renderMatches(document.querySelector("#matchFilters .selected")?.dataset.filter||"all");
  leagues.splice(0,leagues.length,...compData.data.map(c=>({name:c.name,country:c.country||"GLOBAL",short:c.name.slice(0,3).toUpperCase(),symbol:"🏆",clubs:teamData.data.length,desc:c.season||"Competition"})));
  renderLeagues();
  const select=$("#tableLeague");
  select.innerHTML=compData.data.map(c=>'<option value="'+c.id+'">'+c.name.replace(/[&<>"']/g,"")+'</option>').join("");
  if(compData.data.length){
   async function loadRealStandings(){
    const sid=select.value;
    const rows=await nexusGet("/standings?competition_id="+encodeURIComponent(sid)+"&limit=100");
    $("#tableBody").innerHTML=rows.data.map((r,i)=>{const team=teamMap.get(r.team_id);return '<tr><td class="rank">'+String(r.position||i+1).padStart(2,"0")+'</td><td class="club-name">'+(team?.name||"Club")+'</td><td>'+r.played+'</td><td>'+r.won+'</td><td>'+r.drawn+'</td><td>'+r.lost+'</td><td class="gd">'+(r.goal_difference>0?"+":"")+r.goal_difference+'</td><td class="points">'+r.points+'</td></tr>'}).join("")||'<tr><td colspan="8">No standings have been published for this competition yet.</td></tr>';
   }
   select.onchange=()=>loadRealStandings().catch(console.error);
   await loadRealStandings();
  }else{$("#tableBody").innerHTML='<tr><td colspan="8">No competitions have been published yet.</td></tr>'}
  const dynamicStories=newsData.data.map(n=>({category:n.category||"NEWS",title:n.title,summary:n.summary||"",tag:"NEXUS NEWS",tone:"green",icon:"✳"}));
  $("#newsGrid").innerHTML=dynamicStories.length?dynamicStories.map((s,i)=>'<article class="news-card"><div class="news-art green"><span>✳</span><small>NX / '+String(i+1).padStart(2,"0")+'</small><b>'+s.category+'</b></div><div class="news-copy"><small>'+s.tag+' · NEXUS DESK</small><h3>'+s.title+'</h3><p>'+s.summary+'</p></div></article>').join(""):'<p class="empty-results">No published NEXUS stories yet. Check back soon.</p>';
  players.splice(0,players.length,...playerData.data.map(p=>({name:p.name,role:(p.position||"PLAYER").toUpperCase(),country:(p.nationality||"").toUpperCase(),number:p.shirt_number||"",initials:p.name.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),color:"green"})));
  renderPlayers();
  $("#transferList").innerHTML='<p class="empty-results">Transfer updates will appear here when verified stories are published by the NEXUS editorial team.</p>';
  if(notice)notice.textContent=health.live_data?"CONNECTED · Live data feed active.":"CONNECTED TO NEXUS API · Scores, clubs and news shown here are administrator-published, not independently verified live results.";
 }catch(error){
  matches.splice(0,matches.length);renderMatches();
  $("#newsGrid").innerHTML='<p class="empty-results">NEXUS API is temporarily unavailable. Please try again later.</p>';
  if(notice)notice.textContent="NEXUS API CONNECTION UNAVAILABLE · No demo scores are being presented as live results.";
  console.error("NEXUS API:",error);
 }
}

$("#year").textContent=new Date().getFullYear();$("#todayLabel").textContent="MATCHDAY · "+new Intl.DateTimeFormat("en",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase();
renderMatches();renderLeagues();renderTable();renderStories();renderTransfers();renderPlayers();connectNexusBackend();
