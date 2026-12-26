/* Inline word studies. Notes are explanations, not Bible translations. */
(function(){
'use strict';
const extras=[
 ['G1537','ἐκ / ἐξ','ek / ex','From, out of','Ex is the form of ek normally used before a vowel. In 1 Corinthians 8:6, ex hou (ἐξ οὗ) identifies the Father as the source from whom all things come; dia with the genitive identifies the Lord Yeshua as the one through whom they come.','The prepositions distinguish the roles expressed in this sentence. They do not, by themselves, settle every question about the Son’s nature or origin.',['1 Corinthians 8:6','Romans 11:36'],['ek','ex','ἐκ','ἐξ','ex hou']],
 ['G1223','διά','dia','Through, by means of','With a genitive object, dia can express means, agency or mediation; with an accusative object, it can express cause. In 1 Corinthians 8:6, di’ hou (δι’ οὗ) describes the Lord Yeshua as the one through whom all things exist.','Mediation in a sentence does not alone establish whether the agent is created or uncreated. Compare the whole passages and the Father–Son relationship.',['1 Corinthians 8:6','John 1:3','Hebrews 1:2'],['dia','di’ hou',"di' hou"]],
 ['G3439','μονογενής','monogenēs','Only, unique, one of a kind','The term describes a unique or only child in many contexts. John uses it of the Son in his special relationship to the Father. Hebrews uses it of Isaac in relation to the promise.','The word itself does not specify how or when someone came into existence. Distinguish the meaning of this adjective from conclusions drawn from the wider biblical testimony.',['John 1:14','John 3:16','Hebrews 11:17'],['monogenes','monogenēs']],
 ['G4416','πρωτότοκος','prōtotokos','Firstborn','Firstborn may refer to birth order, inheritance, or a position of priority and honor. Psalm 89:27 uses firstborn in connection with royal rank; Colossians 1:15–18 connects the Son with creation, resurrection and preeminence.','The word alone does not decide the disputed interpretation of Colossians 1:15. Read the surrounding clauses about creation and the Son’s place in it.',['Colossians 1:15–18','Psalm 89:27','Romans 8:29'],['prototokos','prōtotokos']],
 ['G746','ἀρχή','archē','Beginning, origin, rule or authority','The term can point to a beginning, origin or ruling power, depending on context. Revelation 3:14 describes Yeshua in relation to God’s creation. John 1:1 and Colossians 1:18 provide useful comparisons.','The expression in Revelation 3:14 has competing interpretations. The range of the noun is not sufficient to settle which one is correct.',['Revelation 3:14','John 1:1','Colossians 1:18'],['arche','archē']],
 ['G3000','λατρεύω','latreuō','Serve, render religious service','Often denotes service offered to God, including worship or sacred service. Matthew 4:10 and Luke 4:8 use it in Yeshua’s response to temptation.','Sacred service is a helpful description, but the verb need not always specify a priestly office or ritual. Examine who serves whom in each passage.',['Matthew 4:10','Luke 4:8','Hebrews 9:14','Revelation 22:3'],['latreuo','latreuō']],
 ['G4352','προσκυνέω','proskyneō','Bow down, pay homage, worship','A gesture of reverence or submission. Its recipient and circumstances help determine whether it expresses worship of God or homage to someone else. Compare the king in Matthew 18 with the worship in Revelation 22.','The word by itself does not tell us the recipient’s nature or whether every act is identical in meaning.',['Matthew 18:26','Hebrews 1:6','Revelation 22:8–9'],['proskyneo','proskyneō']],
 ['G5091','τιμάω','timaō','Honor, value','This verb concerns treating someone with honor or recognizing their worth. John 5:23 connects honoring the Son with honoring the Father who sent him.','Honor does not automatically mean an identical kind of worship in every passage. The object and context matter.',['John 5:23','Matthew 15:4'],['timao','timaō']],
 ['G4151','πνεῦμα','pneuma','Spirit, wind, breath','A Greek noun with several related senses, including spirit, breath and wind. John 3:8 uses wind imagery; 1 Corinthians 2:10–11 discusses God’s Spirit and knowledge.','A dictionary meaning alone cannot settle whether the Holy Spirit is a distinct person. Read the actions, relationships, pronouns and context.',['John 3:5–8','1 Corinthians 2:10–11','Luke 1:35'],['pneuma']],
 ['H7307','רוּחַ','rûaḥ','Wind, breath, spirit','This Hebrew noun can refer to wind, life breath, a human disposition, or God’s Spirit. Genesis 1:2 and Ezekiel 37 illustrate its contextual range.','Do not replace every occurrence with the same English word. The grammatical setting and subject help determine the sense.',['Genesis 1:2','Ezekiel 37:1–14'],['ruach','ruah','rûaḥ','rūaḥ']],
 ['H5650','עֶבֶד','ʿeved','Servant, slave','The term describes someone serving another, from household labor to a royal or commissioned servant. Isaiah 42:1 presents Yahweh’s chosen servant and his mission.','The title describes a relationship and role. It does not, on its own, establish the servant’s entire nature.',['Isaiah 42:1–4','Isaiah 52:13','Genesis 24:2'],['ebed','eved','ʿeved','ʿebed']],
 ['G5083','τηρέω','tēreō','Keep, guard, observe','The verb may refer to keeping a command, guarding someone, or maintaining something. Revelation 3:10 uses the verb twice, first of keeping Yeshua’s word and then of his promise to keep the faithful.','The verb alone does not identify the location or timing of protection. Read the full construction, including the preposition.',['Revelation 3:10','John 17:15'],['tereo','tēreō']],
 ['phrase-tereso-ek','τηρήσω … ἐκ','tērēsō … ek','I will keep … from','In Revelation 3:10, tērēsō is a future active form of tēreō, and ek is a preposition expressing source or separation. Together they describe the Lord’s promised protection from the hour of trial. Compare the related wording in John 17:15.','The Standard understands this as preservation rather than an earlier rapture. The phrase itself does not specify the physical mechanism or location; interpreters differ over its implications.',['Revelation 3:10','John 17:15','1 Thessalonians 4:15–17'],['tereso ek','tērēsō ek','τηρήσω ἐκ','τηρήσω … ἐκ']],
 ['G3709','ὀργή','orgē','Anger, wrath','In contexts of judgment, orgē can refer to divine wrath. Revelation 6:16–17 portrays the arrival of the day of wrath; 1 Thessalonians 5:9 contrasts wrath with salvation.','The word does not establish a complete prophetic timeline by itself. Compare the narrative sequence and the context of each passage.',['Revelation 6:16–17','1 Thessalonians 5:9','Romans 2:5'],['orge','orgē']],
 ['G2347','θλῖψις','thlipsis','Affliction, distress, tribulation','The noun describes trouble, suffering or persecution. Matthew 24 and John 16 use it in contexts of tribulation and distress.','Tribulation and wrath are distinct words, but the distinction alone does not determine how all end-times events relate chronologically.',['Matthew 24:29','John 16:33','Revelation 7:14'],['thlipsis']],
 ['G4412','πρῶτον','prōton','First, before something else','In 1 Thessalonians 4:16, prōton functions adverbially: the dead in Messiah rise first. The following verse describes the gathering of the living together with them.','This establishes the order Paul describes here. Identifying that event with other prophetic scenes requires comparing those passages.',['1 Thessalonians 4:15–17','1 Corinthians 15:51–52'],['proton','prōton']],
 ['G726','ἁρπάζω','harpazō','Seize, snatch, carry away','The verb describes being seized or taken away. Acts 8:39 describes Philip being taken away; 1 Thessalonians 4:17 uses a passive form for believers being caught up.','The verb alone does not specify a heavenly destination, a duration, or a timetable. Those details must come from context.',['Acts 8:39–40','1 Thessalonians 4:17','2 Corinthians 12:2–4'],['harpazo','harpazō']],
 ['form-harpagesometha','ἁρπαγησόμεθα','harpagēsometha','We will be caught up','This is the first-person plural, future passive indicative form of harpazō (G726). Paul describes the living being caught up together with the resurrected believers to meet the Lord.','The exact form describes what will happen to the group, not every detail of the wider prophetic timeline.',['1 Thessalonians 4:15–17'],['harpagesometha','harpagēsometha']],
 ['phrase-umeet','וּמֵעֵת','ûmēʿēt','And from the time','In Daniel 12:11 this expression joins a conjunction and a preposition to ʿēt, meaning time (H6256). It introduces the starting event for the stated count of days.','The expression identifies a starting point; it does not explicitly synchronize that count with the Two Witnesses’ 1,260 days. That connection is a deduction.',['Daniel 12:11–12','Revelation 11:3'],["ume'et","ume’et",'ûmēʿēt','umeet']],
 ['form-elthen','ἦλθεν','ēlthen','Came, arrived','A third-person singular aorist active indicative form of erchomai (G2064), meaning to come or go. In Revelation 6:17, it describes the arrival of the great day of wrath.','The form expresses the arrival in the narrative; the verb tense alone does not locate every other event on a timeline.',['Revelation 6:12–17'],['elthen','ēlthen']],
 ['G3485','ναός','naos','Temple, sanctuary','The noun commonly refers to the sanctuary rather than the broader temple precinct (often hieron). Revelation 15:8 describes the sanctuary filled with smoke and access prohibited until the plagues are completed.','The verse speaks of entering the sanctuary. A conclusion about the end of intercession is an inference, not the lexical meaning of naos.',['Revelation 15:8','John 2:19–21','1 Corinthians 3:16'],['naos']],
 ['phrase-two-others','שְׁנַיִם אֲחֵרִים','shenayim acherim','Two others','Daniel 12:5 describes two other figures standing on opposite banks of a river. The phrase contains the numeral two and a plural word meaning others.','The Hebrew does not identify the figures as the Two Witnesses. The proposed relation to Revelation 11 is a thematic deduction.',['Daniel 12:5–7','Revelation 11:3'],['shenayim acherim','shenayim aḥerim']]
];
const entries=new Map(),aliases=new Map();
const short=new Set(['ex','ek','dia','pas','on','en','pros','kai','proton','charis','berit','arche','naos','orge','timao','logos','eved','ebed','shuv','shalom','faith']);
const norm=x=>String(x).normalize('NFD').replace(/\p{M}/gu,'').replace(/[’ʼʿ]/g,"'").toLowerCase();
const key=x=>norm(x).trim();
const escRE=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const isScript=x=>/[\u0370-\u03ff\u0590-\u05ff\u1f00-\u1fff]/u.test(x);
function addAlias(a,id){a=String(a).trim();if(!a)return;const k=key(a);if(k&&!aliases.has(k))aliases.set(k,id)}
function register(base){
 entries.clear();aliases.clear();
 for(const [id,script,trans,gloss,note,limit,refs,variants] of extras){
  entries.set(id,{id,script,trans,gloss,note,limit,refs,language:id.startsWith('H')||id==='phrase-umeet'||id==='phrase-two-others'?'Hebrew':'Greek'});
  [id,script,trans,...variants].forEach(a=>addAlias(a,id));
 }
 for(const [id,script,trans,gloss,note,refs] of base){
  if(!entries.has(id))entries.set(id,{id,script,trans,gloss,note,limit:'Read the complete passage. A word’s range of meanings does not decide its sense in every context.',refs,language:id.startsWith('H')?'Hebrew':'Greek'});
  addAlias(id,id);addAlias(script,id);
  if(!/\(|\//.test(trans)&&!/^(Yahweh|YHWH)$/i.test(trans)){addAlias(trans,id);addAlias(norm(trans),id)}
 }
 // Forms without accents or with customary transliteration are recognized, but
 // common English tokens only link in a clear word-study context.
 for(const [k,id] of [...aliases])if(k.includes("'"))addAlias(k.replace(/'/g,''),id);
}
let matcher=null;
function prepare(base){
 register(base);
 const pattern=[...new Set([...aliases.keys(),...extras.flatMap(x=>[x[1],x[2],...x[7]]),...base.flatMap(w=>[w[0],w[1],w[2]])])].filter(x=>x&&!/\(|\/ /.test(x)).sort((a,b)=>b.length-a.length).map(escRE).join('|');
 // Match sequences of Latin, Greek and Hebrew text without matching inside words.
 matcher=new RegExp('(?<![\\p{L}\\p{N}\\p{M}])(?:'+pattern+')(?![\\p{L}\\p{N}\\p{M}])','giu');
}
function parts(text,faith=false){
 if(!matcher)return [];
 const matches=[];
 for(const m of String(text).matchAll(matcher)){
  const value=m[0],k=key(value),id=aliases.get(k);if(!id)continue;
  if(!faith&&short.has(k)&&!isScript(value)){
   const left=text.slice(Math.max(0,m.index-36),m.index),right=text.slice(m.index+value.length,m.index+value.length+20);
   if(!(/(?:\(|[“"‘']|Greek\s*[:–—-]?\s*|Hebrew\s*[:–—-]?\s*|preposition\s+|verb\s+|noun\s+|word\s+)$/i.test(left)&&/^[\s)“”"’',;:.–—/-]/.test(right+' ')))continue;
  }
  matches.push({index:m.index,length:value.length,value,id});
 }
 return matches;
}
const selector='.reading,.snippet,.question-box,.v42-reading p,.v43-depth p';
function enhance(root){
 if(!root)return;
 for(const el of root.querySelectorAll(selector)){
  if(el.closest('.scripture,.word-dialog,button,a,textarea,summary,[contenteditable=true]'))continue;
  const faith=!!el.closest('.faith-reader');
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const n of nodes){
   if(!n.parentElement||n.parentElement.closest('button,a,textarea,script,style,code,summary,.scripture,.translation,.word-dialog'))continue;
   const t=n.nodeValue,ms=parts(t,faith);if(!ms.length)continue;
   const frag=document.createDocumentFragment();let p=0;
   for(const m of ms){frag.append(document.createTextNode(t.slice(p,m.index)));const b=document.createElement('button');b.type='button';b.className='word-study-link';b.dataset.word=m.id;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Explain '+m.value);b.textContent=m.value;frag.append(b);p=m.index+m.length}
   frag.append(document.createTextNode(t.slice(p)));n.replaceWith(frag);
  }
 }
}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const esv=ref=>'https://www.esv.org/'+encodeURIComponent(ref.replace(/–/g,'-'))+'/';
const specialSources={'phrase-tereso-ek':'https://biblehub.com/interlinear/revelation/3-10.htm','form-harpagesometha':'https://biblehub.com/interlinear/1_thessalonians/4-17.htm','phrase-umeet':'https://biblehub.com/interlinear/daniel/12-11.htm','form-elthen':'https://biblehub.com/interlinear/revelation/6-17.htm','phrase-two-others':'https://biblehub.com/interlinear/daniel/12-5.htm'};
function panel(id){
 const e=entries.get(id);if(!e)return '';
 const source=specialSources[id]||('https://biblehub.com/'+(e.language==='Hebrew'?'hebrew':'greek')+'/'+id.slice(1)+'.htm');
 return '<div class="word-dialog-heading"><div><p class="word-overline">'+e.language+(/^[GH]\d+$/.test(id)?' · Strong’s '+esc(id):' · phrase or word form')+'</p><h2 id="wordDialogTitle" lang="'+(e.language==='Hebrew'?'he':'grc')+'">'+esc(e.script)+'</h2><p class="word-trans">'+esc(e.trans)+'</p></div><button type="button" class="word-close" data-word-close aria-label="Close word explanation" autofocus>×</button></div><div class="word-definition"><span>Meaning</span><strong>'+esc(e.gloss)+'</strong></div><h3>How it is used</h3><p>'+esc(e.note)+'</p><h3>What the word alone does not establish</h3><p>'+esc(e.limit)+'</p><h3>Read Scripture in context</h3><div class="word-ref-list">'+e.refs.map(ref=>'<a href="'+esc(esv(ref))+'" target="_blank" rel="noopener noreferrer">'+esc(ref)+' <span aria-hidden="true">↗</span></a>').join('')+'</div><a class="word-source" href="'+esc(source)+'" target="_blank" rel="noopener noreferrer">View lexicon or interlinear ↗</a><button type="button" class="word-return" data-word-close>Return to my study</button>';
}
let ready=false,trigger=null;
function init(base){
 prepare(base);
 if(ready)return;ready=true;
 const dialog=document.getElementById('wordDialog');
 if(!dialog||typeof dialog.showModal!=='function')return;
 const roots=[document.getElementById('app'),document.getElementById('modal')].filter(Boolean);
 for(const root of roots){enhance(root);new MutationObserver(()=>enhance(root)).observe(root,{childList:true,subtree:true,characterData:true})}
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('button[data-word]');
  if(b&&entries.has(b.dataset.word)){e.preventDefault();e.stopImmediatePropagation();trigger=b;dialog.innerHTML=panel(b.dataset.word);dialog.showModal();dialog.scrollTop=0;return}
  if(dialog.open&&e.target.closest?.('[data-word-close]')){e.preventDefault();e.stopImmediatePropagation();dialog.close()}
 },true);
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
 dialog.addEventListener('close',()=>{const b=trigger;trigger=null;if(b?.isConnected)b.focus({preventScroll:true})});
}
window.BSBWords={init,prepare,parts,panel,extras};
})();
