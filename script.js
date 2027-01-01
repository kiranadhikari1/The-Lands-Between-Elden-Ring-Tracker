const bosses = {
  "Limgrave": [
    { name: "Soldier of Godrick (Tutorial)", location: "Stranded Graveyard, East Limgrave", main: false },
    { name: "Beastman of Farum Azula", location: "Groveside Cave, East Limgrave", main: false },
    { name: "Tree Sentinel", location: "Near The First Step Site of Grace, East Limgrave", main: false },
    { name: "Flying Dragon Agheel", location: "Dragon-Burnt Ruins, East Limgrave", main: false },
    { name: "Bloodhound Knight Darriwil", location: "Darkroot Basin, Northwest Limgrave", main: false },
    { name: "Mad Pumpkin Head", location: "Mistwood, East Limgrave", main: false },
    { name: "Black Knife Assassin", location: "Stormhill, South Limgrave", main: false },
    { name: "Crucible Knight", location: "Stormhill, South Limgrave", main: false },
    { name: "Ulcerated Tree Spirit", location: "Mistwood, East Limgrave", main: false },
    { name: "Grave Warden Duelist", location: "Abandoned Cave, South Limgrave", main: false },
    { name: "Bell Bearing Hunter", location: "Hidden Path to the Erdtree, South Limgrave", main: false },
    { name: "Demi-Human Chief", location: "Murkwater Cave, South Limgrave", main: false },
    { name: "Erdtree Burial Watchdog", location: "Mistwood, East Limgrave", main: false },
    { name: "Guardian Golem", location: "Gatefront Ruins, Central Limgrave", main: false },
    { name: "Stone Digger Troll", location: "Limgrave Tunnels, Central Limgrave", main: false },
    { name: "Tibia Mariner", location: "Limgrave Coast, West Limgrave", main: false },
    { name: "Margit, the Fell Omen", location: "Stormhill Gate, South Limgrave", main: true },
    { name: "Godrick the Grafted", location: "Stormhill Castle, South Limgrave", main: true }
  ],
  "Weeping Peninsula": [
    { name: "Erdtree Avatar", location: "Weeping Peninsula, West of Weeping Peninsula Site of Grace", main: false },
    { name: "Leonine Misbegotten", location: "Mistwood, Weeping Peninsula", main: false },
    { name: "Ancient Hero of Zamor", location: "Sewers below Weeping Peninsula", main: false },
    { name: "Cemetery Shade", location: "Mistwood Catacombs, Weeping Peninsula", main: false },
    { name: "Deathbird", location: "Weeping Peninsula, West Coast near Castle Morne", main: false },
    { name: "Erdtree Burial Watchdog", location: "Weeping Peninsula, South Coast", main: false },
    { name: "Scaly Misbegotten", location: "Murkwater Catacombs, Weeping Peninsula", main: false },
    { name: "Miranda the Blighted Bloom", location: "Blighted Village, Weeping Peninsula", main: false },
    { name: "Tibia Mariner", location: "Weeping Peninsula Coast, near Mistwood", main: false },
    { name: "Night’s Cavalry", location: "Weeping Peninsula roads, appears at night", main: false }
  ],
  "Liurnia of the Lakes": [
    { name: "Glintstone Dragon Smarag", location: "Northern Liurnia, Abandoned Cave", main: false },
    { name: "Cleanrot Knight", location: "Raya Lucaria Grand Library, Liurnia", main: false },
    { name: "Bloodhound Knight", location: "Siofra River Bank, Liurnia", main: false },
    { name: "Royal Knight Loretta", location: "Caria Manor, Liurnia", main: false },
    { name: "Spirit-Caller Snail", location: "Liurnia, near Ranni’s Rise", main: false },
    { name: "Adula, Glintstone Dragon", location: "Lakeside Crystal Cave, Liurnia", main: false },
    { name: "Night’s Cavalry (North)", location: "Northern roads, Liurnia, appears at night", main: false },
    { name: "Night’s Cavalry (South)", location: "Southern roads, Liurnia, appears at night", main: false },
    { name: "Bell Bearing Hunter", location: "Near Caria Manor, Liurnia", main: false },
    { name: "Black Knife Assassin", location: "Caria Manor Grounds, Liurnia", main: false },
    { name: "Bols, Carian Knight", location: "Caria Manor, Liurnia", main: false },
    { name: "Cemetery Shade", location: "Cemetery of Ash, Liurnia", main: false },
    { name: "Deathbird", location: "Southwest Liurnia swamp", main: false },
    { name: "Death Rite Bird", location: "Southwest Liurnia swamp", main: false },
    { name: "Erdtree Avatar (Northeast)", location: "Northeast Liurnia near Erdtree", main: false },
    { name: "Erdtree Avatar (Southwest)", location: "Southwest Liurnia near swamp", main: false },
    { name: "Erdtree Burial Watchdog", location: "Near Lake of Rot, Liurnia", main: false },
    { name: "Grafted Scion (Four Belfries)", location: "Four Belfries, Liurnia", main: false },
    { name: "Magma Wyrm Makar", location: "Ranni’s Rise Cavern, Liurnia", main: false },
    { name: "Omenslayer", location: "Near swamp, Liurnia", main: false },
    { name: "Red Wolf of Radagon", location: "Ranni’s Rise, Liurnia", main: true },
    { name: "Rennala, Queen of the Full Moon", location: "Ranni’s Rise, Grand Library, Liurnia", main: true }
  ],
  "Siofra / Nokron / Deeproot Depths": [
    { name: "Ancestor Spirit", location: "Siofra River Bank", main: false },
    { name: "Regal Ancestor Spirit", location: "Siofra River Bank", main: false },
    { name: "Mimic Tear", location: "Ranni’s Rise", main: false },
    { name: "Valiant Gargoyles", location: "Nokron, Night’s Sacred Ground", main: false },
    { name: "Fia’s Champions", location: "Deeproot Depths, Fia’s area", main: false },
    { name: "Lichdragon Fortissax", location: "Deeproot Depths, Frozen Cavern", main: false }
  ],
  "Caelid": [
    { name: "Decaying Ekzykes", location: "Near Caelid Waypoint", main: false },
    { name: "Commander O’Neil", location: "Redmane Castle Grounds", main: false },
    { name: "Putrid Crystalians", location: "Smoldering Wall", main: false },
    { name: "Cleanrot Knights", location: "Smoldering Wall", main: false },
    { name: "Putrid Avatar", location: "Smoldering Wall", main: false },
    { name: "Deathbird", location: "Southern Swamp", main: false },
    { name: "Night’s Cavalry", location: "Roads in Caelid (night)", main: false },
    { name: "Fallingstar Beast", location: "Near Caelid Waypoint", main: false },
    { name: "Battlemage Hugues", location: "Near Smoldering Wall", main: false },
    { name: "Frenzied Duelist", location: "Smoldering Wall", main: false },
    { name: "Magma Wyrm", location: "Near Smoldering Wall", main: false },
    { name: "Putrid Crystalian Trio", location: "Smoldering Wall", main: false },
    { name: "Nox Swordstress & Nox Priest", location: "Near Smoldering Wall", main: false },
    { name: "Erdtree Burial Watchdog (Duo)", location: "Smoldering Wall", main: false },
    { name: "Mad Pumpkin Heads", location: "Smoldering Wall", main: false },
    { name: "Starscourge Radahn", location: "Redmane Castle", main: true }
  ],
  "Dragonbarrow": [
    { name: "Beast of Farum Azula", location: "Farum Azula Ruins", main: false },
    { name: "Bell Bearing Hunter", location: "Near Bestial Sanctum", main: false },
    { name: "Black Blade Kindred (Bestial Sanctum)", location: "Bestial Sanctum", main: false },
    { name: "Flying Dragon Greyll", location: "Near Bestial Sanctum", main: false },
    { name: "Godskin Apostle", location: "Near Bestial Sanctum", main: false },
    { name: "Night’s Cavalry", location: "Roads at night", main: false },
    { name: "Putrid Avatar", location: "Near Bestial Sanctum", main: false },
    { name: "Putrid Tree Spirit", location: "Near Bestial Sanctum", main: false }
  ],
  "Mt. Gelmir": [
    { name: "Abductor Virgins (Duo)", location: "Near Abandoned Cave", main: false },
    { name: "Demi-Human Queen Margot", location: "Margot’s Cave", main: false },
    { name: "Demi-Human Queen Maggie", location: "Margot’s Cave", main: false },
    { name: "Full-Grown Fallingstar Beast", location: "Near Abandoned Cave", main: false },
    { name: "God-Devouring Serpent / Rykard", location: "Volcano Manor", main: false },
    { name: "Kindred of Rot (Duo)", location: "Volcano Manor", main: false },
    { name: "Magma Wyrm", location: "Volcano Manor", main: false },
    { name: "Red Wolf of the Champion", location: "Near Volcano Manor", main: false },
    { name: "Ulcerated Tree Spirit", location: "Near Volcano Manor", main: false }
  ],
  "Altus Plateau": [
    { name: "Wormface", location: "Near Cliffside Cavern", main: false },
    { name: "Ancient Dragon Lansseax", location: "Near Cliffside Cavern", main: false },
    { name: "Tree Sentinel Duo", location: "Near Erdtree", main: false },
    { name: "Demi-Human Queen Gilika", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Godskin Apostle", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Death Rite Bird", location: "Near Erdtree", main: false },
    { name: "Night’s Cavalry", location: "Roads at night", main: false },
    { name: "Elemer of the Briar", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Godfrey the Grafted", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Necromancer Garris", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Onyx Lord", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Perfumer Tricia / Misbegotten Warrior", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Omenskiller / Miranda", location: "Near Ruin-Strewn Precipice", main: false },
    { name: "Draconic Tree Sentinel", location: "Near Erdtree", main: true }
  ],
  "Leyndell, Royal Capital": [
    { name: "Godfrey (Golden Shade)", location: "Main Plaza", main: true },
    { name: "Morgott, the Omen King", location: "Main Plaza", main: true },
    { name: "Bell Bearing Hunter", location: "Sewers below Royal Capital", main: false },
    { name: "Crucible Knight Ordovis / Crucible Knight", location: "Castle Grounds", main: false },
    { name: "Deathbird", location: "Castle Grounds", main: false },
    { name: "Esgar, Priest of Blood", location: "Sewers below Royal Capital", main: false }
  ],
  "Mountaintops of the Giants": [
    { name: "Borealis the Freezing Fog", location: "Near Forge of the Giants", main: false },
    { name: "Ancient Hero of Zamor", location: "Near Forge of the Giants", main: false },
    { name: "Commander Niall", location: "Near Forge of the Giants", main: false },
    { name: "Death Rite Bird", location: "Near Erdtree", main: false },
    { name: "Erdtree Avatar", location: "Near Erdtree", main: false },
    { name: "Godskin (Summoner Snail)", location: "Near Erdtree", main: false },
    { name: "Vyke, Knight of the Roundtable", location: "Near Forge of the Giants", main: false },
    { name: "Ulcerated Tree Spirit", location: "Near Forge of the Giants", main: false },
    { name: "Fire Giant", location: "Forge of the Giants", main: true }
  ],
  "Consecrated Snowfield / Mohgwyn": [
    { name: "Sanguine Noble", location: "Albinauric Rise", main: false },
    { name: "Putrid Avatar", location: "Mohgwyn Palace", main: false },
    { name: "Death Rite Bird", location: "Mohgwyn Palace", main: false },
    { name: "Night’s Cavalry", location: "Roads at night", main: false },
    { name: "Mohg, Lord of Blood", location: "Mohgwyn Palace Throne", main: true },
    { name: "Astel, Stars of Darkness", location: "Astel’s Arena", main: false },
    { name: "Great Wyrm Theodorix", location: "Albinauric Rise", main: false },
    { name: "Misbegotten Crusader", location: "Albinauric Rise", main: false },
    { name: "Putrid Grave Warden Duelist", location: "Albinauric Rise", main: false },
    { name: "Night’s Cavalry (Duo)", location: "Roads at night", main: false }
  ],
  "Forbidden Lands": [
    { name: "Black Blade Kindred", location: "Crucible Knights Arena", main: false },
    { name: "Stray Mimic Tear", location: "Crucible Knights Arena", main: false },
    { name: "Night’s Cavalry", location: "Roads at night", main: false }
  ],
  "Ainsel River / Lake of Rot": [
    { name: "Baleful Shadow", location: "Near Baleful Shadow’s Arena", main: false },
    { name: "Dragonkin Soldier of Nokstella", location: "Nokstella Ruins", main: false },
    { name: "Dragonkin Soldier (Lake of Rot)", location: "Lake of Rot", main: false },
    { name: "Astel, Naturalborn of the Void", location: "Deep Ainsel Well", main: false }
  ],
  "Miquella's Haligtree": [
    { name: "Loretta, Knight of the Haligtree", location: "Tower of the Haligtree", main: false },
    { name: "Putrid Avatar", location: "Haligtree Town", main: false },
    { name: "Putrid Tree Spirit", location: "Haligtree Town", main: false },
    { name: "Malenia, Blade of Miquella", location: "Elphael, Brace of the Haligtree", main: true }
  ],
  "Crumbling Farum Azula": [
    { name: "Godskin Duo", location: "Godskin Duo Arena", main: true },
    { name: "Maliketh, the Black Blade", location: "Keep of the Black Blade", main: true },
    { name: "Dragonlord Placidusax", location: "Dragonlord’s Arena", main: false }
  ],
  "Leyndell, Ashen Capital (Endgame)": [
    { name: "Sir Gideon Ofnir", location: "Grand Library", main: true },
    { name: "Godfrey / Hoarah Loux", location: "Main Plaza", main: true },
    { name: "Radagon of the Golden Order", location: "Erdtree Throne", main: true },
    { name: "Elden Beast", location: "Erdtree Throne", main: true }
  ]
};
const totalMainBosses = Object.values(bosses).flat().filter(b => b.main).length;
const validClasses = ["Vagabond","Warrior","Hero","Bandit","Astrologer","Prophet","Samurai","Prisoner","Confessor","Wretch"];
const entries = Object.entries(bosses).flatMap(([region,list]) => list.map((boss,index) => ({...boss,region,index,id:region+"-"+index})));
const bossIds = new Set(entries.map(b => b.id));
let playerLevel = Math.max(1,Math.min(713,Number.parseInt(saved("playerLevel"),10)||1));
let playerClass = validClasses.includes(saved("playerClass")) ? saved("playerClass") : "Vagabond";
let filter = "all", query = "";

function saved(key) { try { return localStorage.getItem(key); } catch { return null; } }
function put(key,value) {
  try { localStorage.setItem(key,String(value)); document.getElementById("saveStatus").textContent="Saved in this browser"; }
  catch { document.getElementById("saveStatus").textContent="Browser storage is unavailable"; }
}
function forget(key) { try { localStorage.removeItem(key); } catch {} }
function clampLevel(value) { return Math.max(1,Math.min(713,Number.parseInt(value,10)||1)); }
function initPlayer() {
  document.getElementById("levelDisplay").value=String(playerLevel);
  document.getElementById("levelDown").disabled=playerLevel<=1;
  document.getElementById("levelUp").disabled=playerLevel>=713;
  document.getElementById("classSelect").value=playerClass;
}
function renderDefeatLevel(id,box,bossName) {
  box.replaceChildren();
  if (saved(id)!=="true") return;
  const label=document.createElement("label");
  label.className="defeat-level-container";
  label.append("Level");
  const input=document.createElement("input");
  input.className="defeat-level-input"; input.type="number"; input.min="1"; input.max="713";
  input.value=String(clampLevel(saved(id+"-defeatLevel")||playerLevel));
  input.setAttribute("aria-label","Level defeated at for "+bossName);
  input.addEventListener("change",()=>{ input.value=String(clampLevel(input.value)); put(id+"-defeatLevel",input.value); });
  label.append(input); box.append(label);
}
function render() {
  const root=document.getElementById("checklist"); root.replaceChildren();
  Object.entries(bosses).forEach(([region,list],regionIndex)=>{
    const details=document.createElement("details");
    details.className="region"; details.dataset.region=region;
    details.open=regionIndex===0||list.some((b,i)=>saved(region+"-"+i)==="true");
    const summary=document.createElement("summary"); summary.className="region-summary";
    const arrow=document.createElement("span"); arrow.className="region-chevron"; arrow.setAttribute("aria-hidden","true"); arrow.textContent="›";
    const title=document.createElement("span"); title.className="region-title"; title.textContent=region;
    const count=document.createElement("span"); count.className="region-count";
    summary.append(arrow,title,count);
    const body=document.createElement("div"); body.className="region-body";
    const listElement=document.createElement("div"); listElement.className="boss-list";
    list.forEach((boss,index)=>{
      const id=region+"-"+index;
      const row=document.createElement("article"); row.className="boss-row"; row.dataset.main=String(Boolean(boss.main));
      const line=document.createElement("div"); line.className="boss-main-row";
      const label=document.createElement("label"); label.className="boss-label";
      const check=document.createElement("input"); check.type="checkbox"; check.className="boss-checkbox";
      check.id="boss-"+regionIndex+"-"+index; check.checked=saved(id)==="true";
      check.setAttribute("aria-label","Mark "+boss.name+" defeated");
      const name=document.createElement("span");
      name.className="boss-name"+(boss.main?" main-boss":"")+(boss.name==="Malenia, Blade of Miquella"?" boss-highest":"");
      name.textContent=boss.name; label.append(check,name);
      const place=document.createElement("p"); place.className="boss-location"; place.textContent=boss.location;
      line.append(label,place);
      const meta=document.createElement("div"); meta.className="boss-meta";
      const attempts=document.createElement("div"); attempts.className="death-container";
      const text=document.createElement("span"); text.className="death-label"; text.textContent="Attempts";
      const minus=document.createElement("button"); minus.type="button"; minus.className="death-button"; minus.textContent="−";
      minus.title="Remove an attempt"; minus.setAttribute("aria-label","Remove an attempt for "+boss.name);
      const countText=document.createElement("span"); countText.className="death-count";
      let deathCount=Math.max(0,Number.parseInt(saved(id+"-deaths")||"0",10)||0);
      countText.textContent=String(deathCount); minus.disabled=deathCount===0;
      const plus=document.createElement("button"); plus.type="button"; plus.className="death-button"; plus.textContent="+";
      plus.title="Add an attempt"; plus.setAttribute("aria-label","Add an attempt for "+boss.name);
      attempts.append(text,minus,countText,plus);
      const levelBox=document.createElement("div"); levelBox.className="defeat-level-container";
      meta.append(attempts,levelBox); row.append(line,meta); listElement.append(row);
      row.classList.toggle("is-defeated",check.checked); renderDefeatLevel(id,levelBox,boss.name);
      check.addEventListener("change",()=>{
        put(id,check.checked);
        if(check.checked) { if(!saved(id+"-defeatLevel")) put(id+"-defeatLevel",playerLevel); }
        else forget(id+"-defeatLevel");
        row.classList.toggle("is-defeated",check.checked); renderDefeatLevel(id,levelBox,boss.name);
        updateProgress(); applyFilters();
      });
      const changeDeath=delta=>{
        deathCount=Math.max(0,deathCount+delta); put(id+"-deaths",deathCount);
        countText.textContent=String(deathCount); minus.disabled=deathCount===0; updateProgress();
      };
      minus.addEventListener("click",()=>changeDeath(-1)); plus.addEventListener("click",()=>changeDeath(1));
    });
    body.append(listElement); details.append(summary,body); root.append(details);
  });
  updateProgress(); applyFilters();
}
function updateProgress() {
  const checks=Array.from(document.querySelectorAll(".boss-checkbox"));
  const main=checks.filter(c=>c.closest(".boss-row").dataset.main==="true");
  const beaten=checks.filter(c=>c.checked).length, mainBeaten=main.filter(c=>c.checked).length;
  const percent=checks.length?100*beaten/checks.length:0, mainPercent=main.length?100*mainBeaten/main.length:0;
  document.getElementById("progressCounter").textContent=beaten+" / "+checks.length+" defeated";
  document.getElementById("storyProgressCounter").textContent=mainBeaten+" / "+main.length+" defeated";
  document.getElementById("progressPercent").textContent=(Math.round(percent*10)/10)+"% complete";
  document.getElementById("storyProgressPercent").textContent=(Math.round(mainPercent*10)/10)+"% complete";
  document.getElementById("progressBar").style.width=percent+"%";
  document.getElementById("storyProgressBar").style.width=mainPercent+"%";
  document.getElementById("progressBarWrapper").setAttribute("aria-valuenow",String(Math.round(percent)));
  document.getElementById("storyProgressBarWrapper").setAttribute("aria-valuenow",String(Math.round(mainPercent)));
  const totalDeaths=Array.from(bossIds).reduce((sum,id)=>sum+(Number.parseInt(saved(id+"-deaths")||"0",10)||0),0);
  document.getElementById("totalDeathsCounter").textContent=totalDeaths+" "+(totalDeaths===1?"attempt":"attempts")+" recorded";
  document.querySelectorAll(".region").forEach(region=>{
    const rows=Array.from(region.querySelectorAll(".boss-checkbox"));
    region.querySelector(".region-count").textContent=rows.filter(c=>c.checked).length+" / "+rows.length;
  });
}
function applyFilters() {
  let visibleRegions=0;
  const term=query.trim().toLocaleLowerCase();
  document.querySelectorAll(".region").forEach(region=>{
    let visible=0;
    region.querySelectorAll(".boss-row").forEach(row=>{
      const check=row.querySelector(".boss-checkbox");
      const matchesTerm=!term||row.querySelector(".boss-name").textContent.toLocaleLowerCase().includes(term)||row.querySelector(".boss-location").textContent.toLocaleLowerCase().includes(term);
      const matches=filter==="all"||(filter==="remaining"&&!check.checked)||(filter==="defeated"&&check.checked)||(filter==="story"&&row.dataset.main==="true");
      row.hidden=!(matchesTerm&&matches); if(matchesTerm&&matches) visible++;
    });
    region.hidden=visible===0; if(visible>0) visibleRegions++; if(term&&visible) region.open=true;
  });
  document.getElementById("emptyState").hidden=visibleRegions>0;
  document.querySelectorAll(".filter-button").forEach(button=>{
    const active=button.dataset.filter===filter; button.classList.toggle("is-active",active); button.setAttribute("aria-pressed",String(active));
  });
}
function clearJourney() {
  forget("playerLevel"); forget("playerClass");
  bossIds.forEach(id=>{forget(id);forget(id+"-deaths");forget(id+"-defeatLevel");});
}
function textSummary() {
  const checked=entries.filter(b=>saved(b.id)==="true").length;
  const story=entries.filter(b=>b.main&&saved(b.id)==="true").length;
  const lines=["ELDEN RING — TARNISHED FIELD GUIDE","Rune level: "+playerLevel,"Starting class: "+playerClass,
    "All bosses: "+checked+" / "+entries.length,"Main story: "+story+" / "+totalMainBosses,""];
  entries.forEach(b=>lines.push((saved(b.id)==="true"?"[x] ":"[ ] ")+b.name+(b.main?" (Main story)":"")+" — "+b.region+
    " | Attempts: "+(saved(b.id+"-deaths")||"0")+" | Defeated at level: "+(saved(b.id)==="true"?(saved(b.id+"-defeatLevel")||"—"):"—")));
  const link=document.createElement("a"),url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
  link.href=url;link.download="elden-ring-boss-checklist.txt";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function downloadBackup() {
  const progress={};
  entries.forEach(b=>{
    const defeated=saved(b.id)==="true",deaths=saved(b.id+"-deaths"),level=saved(b.id+"-defeatLevel");
    if(defeated||deaths||level) progress[b.id]={defeated,deaths:Number.parseInt(deaths||"0",10)||0,defeatLevel:Number.parseInt(level||"0",10)||null};
  });
  const data={format:"elden-ring-boss-checklist",version:1,playerLevel,playerClass,progress};
  const link=document.createElement("a"),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
  link.href=url;link.download="elden-ring-boss-checklist-backup.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function restoreBackup(file) {
  if(!file)return;
  const reader=new FileReader();
  reader.addEventListener("load",()=>{
    try {
      const data=JSON.parse(String(reader.result));
      if(data?.format!=="elden-ring-boss-checklist"||data?.version!==1||!data.progress||typeof data.progress!=="object") throw new Error("This is not a supported checklist backup.");
      if(!confirm("Restore this backup? It will replace this device's current journey."))return;
      clearJourney();playerLevel=clampLevel(data.playerLevel);playerClass=validClasses.includes(data.playerClass)?data.playerClass:"Vagabond";
      put("playerLevel",playerLevel);put("playerClass",playerClass);
      Object.entries(data.progress).forEach(([id,state])=>{
        if(!bossIds.has(id)||!state||typeof state!=="object")return;
        const deaths=Math.max(0,Number.parseInt(state.deaths,10)||0);
        if(state.defeated===true)put(id,true);if(deaths)put(id+"-deaths",deaths);
        if(state.defeated===true&&state.defeatLevel)put(id+"-defeatLevel",clampLevel(state.defeatLevel));
      });
      initPlayer();render();document.getElementById("saveStatus").textContent="Backup restored";
    } catch(error) { alert(error instanceof Error?error.message:"Could not read this backup."); }
  });
  reader.readAsText(file);
}

document.getElementById("levelDown").addEventListener("click",()=>{playerLevel=clampLevel(playerLevel-1);put("playerLevel",playerLevel);initPlayer();});
document.getElementById("levelUp").addEventListener("click",()=>{playerLevel=clampLevel(playerLevel+1);put("playerLevel",playerLevel);initPlayer();});
document.getElementById("classSelect").addEventListener("change",event=>{playerClass=event.currentTarget.value;put("playerClass",playerClass);});
document.getElementById("bossSearch").addEventListener("input",event=>{query=event.currentTarget.value;applyFilters();});
document.getElementById("bossSearch").addEventListener("keydown",event=>{if(event.key==="Escape"){event.currentTarget.value="";query="";applyFilters();}});
document.addEventListener("keydown",event=>{
  if(event.key==="/"&&!event.ctrlKey&&!event.metaKey&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)){
    event.preventDefault();document.getElementById("bossSearch").focus();
  }
});
document.querySelectorAll(".filter-button").forEach(button=>button.addEventListener("click",()=>{filter=button.dataset.filter;applyFilters();}));
document.getElementById("expandRegions").addEventListener("click",()=>document.querySelectorAll(".region:not([hidden])").forEach(r=>r.open=true));
document.getElementById("collapseRegions").addEventListener("click",()=>document.querySelectorAll(".region:not([hidden])").forEach(r=>r.open=false));
document.getElementById("exportText").addEventListener("click",textSummary);
document.getElementById("exportBackup").addEventListener("click",downloadBackup);
document.getElementById("resetChecklist").addEventListener("click",()=>{
  if(!confirm("Reset this journey? Boss progress, attempts, rune level, and class will be cleared from this browser."))return;
  clearJourney();playerLevel=1;playerClass="Vagabond";initPlayer();render();
});
document.getElementById("importBackupButton").addEventListener("click",()=>document.getElementById("importBackup").click());
document.getElementById("importBackup").addEventListener("change",event=>{restoreBackup(event.currentTarget.files?.[0]);event.currentTarget.value="";});
initPlayer();render();