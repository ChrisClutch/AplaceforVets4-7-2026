const $=id=>document.getElementById(id),box=document.querySelector('dialog')
$('nav').onclick=()=>{ $('nav').classList.remove('open');document.querySelector('.menu').setAttribute('aria-expanded','false')}
const icons=[
'M3 7h18v13H3zM9 7V4h6v3M3 11q9 5 18 0M12 12v3',
'M12 21S2 14 2 8a5 5 0 0 1 10 0 5 5 0 0 1 10 0q0 6-10 13ZM4 12h5l2-3 2 6 2-3h5',
'M2 5h14v10H8l-5 4v-4H2zM16 9h6v11l-4-3h-6M6 9h6M6 12h3',
'M3 6l15-3v4M3 7h18v13H3zM21 11h-6v5h6M17 13.5h.2',
'M3 10l9-8 9 8v11H3zM9 21v-8h6v8',
'M2 8l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 8v8',
'M4 21v-2a6 6 0 0 1 12 0v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 4 0 7M18 14q4 1 4 7',
'M2 14h5l5 2h4q2 2-1 3h-5M17 17l4-3q3 1 0 4l-6 4-13-3M12 12Q2 5 8 3q2-1 4 2 2-3 4-2 6 2-4 9Z']
const colors=['#e4eef7 #285a81','#e4efe7 #346852','#f8e6dd #ae482d','#fbefd4 #956515']
const links=[
['Look up civilian jobs by military code','www.mynextmove.org/vets/'],['Explore career mentoring with ACP','www.acp-usa.org/'],['Find a VA facility','www.va.gov/find-locations/'],['Hear veterans talk about getting support','www.maketheconnection.net/'],['Watch Rosemarie’s story','www.maketheconnection.net/stories/454/'],['Find an accredited claims representative','www.va.gov/get-help-from-accredited-representative/find-rep/'],['Explore VA benefits','www.va.gov/'],['Contact the VA housing team','department.va.gov/homeless/nationalcallcenter/'],['Explore education and training benefits','www.va.gov/education/'],['Meet Team Red, White & Blue','teamrwb.org/who-we-are/our-community'],['Volunteer with Team Rubicon','teamrubiconusa.org/join/'],['Become a career mentor','www.acp-usa.org/become-a-mentor/'],['Marion County veteran services · Oregon','www.oregon.gov/ODVA/Services/Pages/Counties/Marion.aspx'],['Salem Vet Center · Oregon','www.va.gov/salem-vet-center/'],['Learn about starting a veteran-owned business','www.sba.gov/business-guide/grow-your-business/veteran-owned-businesses']]
const ext=([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="https://'+url+'">'+name+' ↗</a>'
const paths=[
['Career & business','Translate your skills, land a job or start a business.','Pick one civilian role. Read two postings side by side. Which requirement have you already met in uniform?',['Look up my military job code and save two civilian job titles','Write one résumé bullet with a measurable result','Ask someone in that field for a 15-minute conversation'],[0,1,14],0],
['Health & fitness','Build a routine and find support for your mental health.','Choose one activity that works for your body and your schedule. Pair it with something you already do, like morning coffee.',['Pick a five-minute activity and a time to try it','Invite someone to join me once this week','Check in on what helped and what got in the way'],[2,3,9],3],
['Relationships','Talk through conflict and reconnect with family.','Ask “Do you want me to listen or help solve it?” Give them time to answer. Repeat what you heard before offering an idea.',['Draft a calm opening for a tough conversation','Ask for ten uninterrupted minutes together','Agree on one change and a day to check back'],[4,3,13],1],
['Money & benefits','Plan your month and get help with a claim.','Write down what comes in, what goes out and when. For benefits questions, bring a list to an accredited representative.',['Estimate my monthly cash flow','Put my next three bills on a calendar','Write down one benefits question and look up a representative'],[5,6,12],2],
['Housing','Find help today or prepare for a move.','If housing is uncertain, call 877-424-3838 now. You can say “I’m a veteran in [city]. I need a safe place [tonight or by date]. Who can help?”',['Contact the VA housing team about local options','Ask about transportation, accessibility, family or pet needs','Record the next contact and follow-up time somewhere private'],[7,2,12],null],
['Education','Compare training, college and new trades.','Start at the job you want. Ask an employer which credential they actually hire for before committing to a course.',['Find a job description that names a credential','Compare two programs on cost, completion time and schedule','Ask a school certifying official what my benefits may cover'],[8,0,5],3],
['Friendship','Meet other vets and build a circle you can count on.','Make a specific invitation that leaves room for a no. “I’m grabbing coffee Saturday at ten. Want to meet up?”',['Send one low-pressure invitation','Find a local group with a recurring event','Return once or ask someone to meet again'],[9,3],1],
['Give back','Mentor a veteran or join a service project.','Offer a skill you genuinely enjoy. A ride, a mock interview or a few hours organizing supplies can be a useful place to start.',['Choose a skill and the time I can offer','Contact one organization about its current needs','Schedule one shift or a mentoring conversation'],[10,11,9],3]]
const tools=[['Résumé builder','Turn a duty into a civilian accomplishment.',0],['Conversation coach','Practice asking, listening and setting limits.',2],['Monthly budget','See what’s left after expenses.',3],['Weekly routine','Make a habit easier to repeat.',5]]
function tiles(list,cls,fn){return list.map(([name,desc,k],i)=>{let [bg,fg]=colors[i%4].split(' ');return '<button class="'+cls+'" onclick="'+fn+'('+i+')" style="--bg:'+bg+';--fg:'+fg+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[cls==='card'?i:k]+'"/></svg><b>→</b><strong>'+name+'</strong><small>'+desc+'</small></button>'}).join('')}
$('cards').innerHTML=tiles(paths,'card','path');$('kit').innerHTML=tiles(tools,'tool','tool')
function modal(title,html){$('body').innerHTML='<h2 id=title>'+title+'</h2>'+html;if(!box.open)box.showModal();box.scrollTop=0;box.querySelector('.close').focus()}
const button=(name,fn,c='option')=>'<button class="'+c+'" onclick="'+fn+'">'+name+'</button>'
const refs=ids=>ids.map(i=>ext(links[i])).join('')
function helpNow(){modal('Get help now','<p>In immediate danger in the U.S.? <a href="tel:911">Call 911</a></p><h3>988 Suicide & Crisis Lifeline</h3><p>For emotional distress or a suicidal crisis. Specialized support is available for veterans.</p><a href="tel:988?oai_link_source=model_response_hotline">Call 988</a><a href="sms:988?oai_link_source=model_response_hotline">Text 988</a><a target="_blank" rel="noreferrer" href="https://988lifeline.org/chat/?oai_link_source=model_response_hotline">Chat online ↗</a><h3>Need a safe place to stay?</h3><a href="tel:8774243838">Call 877-424-3838 · VA housing help, 24/7</a>'+refs([7,2,13])+button('Local housing and food help','searchFor(\'\',\'Marion\')')+button('All resources','resources()'))}
let plan={},persist=true
try{plan=JSON.parse(localStorage.getItem('apfv1')||'{}')}catch{persist=false}
var bookCount=()=>0;function save(){try{localStorage.setItem('apfv1',JSON.stringify(plan))}catch{persist=false}$('count').textContent=(Object.keys(plan).length+bookCount())||''}save()
function choose(){modal('Pick a focus for this week','<p>Choose a starting point. You can combine paths or remove them later.</p>'+paths.map((p,i)=>button(p[0]+(plan[i]?' ✓':''),'path('+i+')')).join(''))}
function path(i){let [name,,intro,steps,ids,t]=paths[i];modal(name,'<p>'+intro+'</p>'+(i===4?'<a href="tel:8774243838">Call VA housing help</a>':'')+'<ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>'+button(plan[i]?'View my plan':'Add to my plan','add('+i+')','solid')+(t===null?'':button(tools[t][0],'tool('+t+')'))+refs(ids)+button('Find related resources','related('+i+')')+button('Other paths','choose()'))}
function add(i){plan[i]??=[false,false,false];save();showPlan()}
function change(i,j,v){plan[i][j]=v;save();statusPlan()}
function statusPlan(){let a=Object.values(plan).flat(),n=a.filter(Boolean).length;$('progress').value=n;$('status').textContent=n+' of '+a.length+' steps done'+(n===a.length?' · You did it. What will you carry forward?':'')}
function removePath(i){delete plan[i];save();showPlan()}
function showPlan(){let a=Object.keys(plan);modal('My plan','<small>'+(persist?'Saved in this browser only. Anyone using this profile can see saved items. Remove them individually to clear them.':'Storage unavailable. Progress lasts until you leave.')+'</small>'+bookList()+(a.length?'<p id=status aria-live=polite></p><progress id=progress aria-label="Steps completed" max="'+3*a.length+'"></progress>':'<p>Start with one goal and three small actions.</p>')+a.map(i=>'<h3>'+paths[i][0]+'</h3>'+paths[i][3].map((s,j)=>'<label><input type=checkbox '+(plan[i][j]?'checked':'')+' onchange="change('+i+','+j+',this.checked)">'+s+'</label>').join('')+button('Open guide','path('+i+')')+button('Remove path','removePath('+i+')','link')).join('')+button('Choose a path','choose()','solid')+(a.length||saved.length?button('Download checklist','downloadPlan()'):''));if(a.length)statusPlan()}
function downloadPlan(){let el=document.createElement('a');el.href=URL.createObjectURL(new Blob([exportBooks()+Object.keys(plan).map(i=>paths[i][0]+'\n'+paths[i][3].map((s,j)=>(plan[i][j]?'[x] ':'[ ] ')+s).join('\n')).join('\n\n')],{type:'text/plain'}));el.download='My-plan.txt';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3000)}
const fields=[
[['Action in plain language','Coordinated maintenance'],['Scope','for 18 vehicles'],['Result','cutting downtime by 12%']],
[['What happened','we changed plans at the last minute'],['How you felt','overwhelmed'],['A specific request','talk before changing plans next time']],
[['Take-home income','0'],['Housing and utilities','0'],['Food and transport','0'],['Debt payments','0'],['Other costs and savings','0']],
[['An existing routine','breakfast'],['Small action','walk to the end of the block'],['Days','Monday, Wednesday and Friday'],['Backup on a busy day','step outside for a minute']]]
function tool(i){modal(tools[i][0],'<p>'+['Use only facts you can support. Leave out classified details and unit identifiers.','Try this when both of you feel safe and have time to listen.','Enter monthly amounts in U.S. dollars. Blank fields count as zero.','Start with something you can repeat even on a hard week.'][i]+'</p>'+fields[i].map(([n,h],j)=>'<label>'+n+'<input autocomplete=off id=f'+j+' placeholder="'+h+'" '+(i===2?'type=number min=0 step=0.01':'maxlength=160')+' oninput="draft('+i+')"></label>').join('')+'<small>'+(i===2?'Monthly balance':'Preview with examples for empty fields')+'</small><output id=result></output>'+button('Copy result','copyResult(this)','solid')+'<p>These entries disappear when you close the tool.</p>'+button('Open related guide','path('+[0,2,3,1][i]+')'));draft(i)}
box.onclose=()=>{$('body').innerHTML=''}
function draft(i){let v=fields[i].map(([,h],j)=>$('f'+j).value.trim()||h),[a,b,c,d]=v;let money=v.slice(1).reduce((s,n)=>s-Number(n),Number(a));$('result').textContent=[a+' '+b+', '+c+'.','When '+a+', I felt '+b+'. Could we '+c+'? I’d like to hear how it felt for you, too.',v.some(x=>+x<0)?'Enter positive amounts.':Math.abs(money).toLocaleString('en-US',{style:'currency',currency:'USD'})+(money<0?' short this month':' remaining this month'),'On '+c+', after '+a+', I’ll '+b+'. On a busy day, I’ll '+d+'.'][i];box.querySelector('.solid').textContent='Copy result'}
async function copyResult(b){try{await navigator.clipboard.writeText($('result').textContent);b.textContent='Copied'}catch{b.textContent='Select the preview and copy manually'}}
$('profiles').innerHTML=[
['U.S. ARMY','Melissa Stockwell','After losing a leg in Iraq, Stockwell took up competitive swimming and reached the Beijing Paralympics.','Ask a local coach how they would adapt one activity you miss.','Read her Team USA profile','www.teamusa.com/profiles/melissa-stockwell-800533'],
['MARINE FAMILY','Rosemarie & Mike','When their child was hurt, memories of Vietnam resurfaced for Mike. Rosemarie tells how counseling helped them learn to talk about it.','Ask someone close to you what they wish you understood. Give them the floor.','Watch Rosemarie’s story',links[4][1]],
['U.S. MARINE CORPS','Jake Wood & William McNulty','After the Haiti earthquake, two Marines brought veterans, medical staff and first responders together. That first team became Team Rubicon.','Ask a local volunteer coordinator which skill their team is missing.','Read the founding story','teamrubiconusa.org/news-and-stories/the-story-of-go-day/']
].map(([tag,name,story,step,n,url])=>'<article><div class=kicker>'+tag+'</div><h3>'+name+'</h3><p>'+story+'</p><p><strong>Try this</strong> · '+step+'</p>'+ext([n,url])+'</article>').join('')
const feeds=[
['YouTube','Make the Connection','Veterans on asking for help.','www.youtube.com/watch?v=888BZoQY_lo'],
['Instagram','Team Rubicon','A look inside disaster response.','www.instagram.com/teamrubicon/'],
['Facebook','Team RWB','Find other veterans who want to get active.','www.facebook.com/TeamRWB/'],
['TikTok','Team Rubicon','Short field updates from volunteers.','www.tiktok.com/@teamrubicon'],
['LinkedIn','Hiring Our Heroes','Hiring events and career connections.','www.linkedin.com/company/hiringourheroes'],
['Reddit','r/Veterans','Peer discussions about everyday life.','www.reddit.com/r/Veterans/'],
['X','Team Rubicon','Follow relief operations.','x.com/TeamRubicon'],
['Video','Veteran stories','Find experiences like yours.','www.maketheconnection.net/'],
['YouTube','Jocko Podcast','Long conversations about leadership and accountability.','www.youtube.com/channel/UCkqcY4CAuBFNFho6JgygCnA'],
['Instagram','Melissa Stockwell','Follow a Paralympian’s training and family life.','www.instagram.com/mstockwell01/']]
function filter(k){$('filters').innerHTML=['All',...new Set(feeds.map(f=>f[0]))].map(p=>'<button aria-pressed="'+(p===k)+'" onclick="filter(this.textContent)">'+p+'</button>').join('');$('feeds').innerHTML=feeds.filter(f=>k==='All'||f[0]===k).map(([p,n,d,url])=>'<a class=feed target=_blank rel="noopener noreferrer" href="https://'+url+'"><small>'+p+'</small><b>↗</b><strong>'+n+'</strong><small>'+d+'</small></a>').join('')}
filter('All')
const cases=[
['Listen first','Your partner says, “Every time I tell you about work you give me a list of things to fix.”',[
['“I’m just trying to help.”','That explains your intent. They may still wonder whether you heard them. Try naming what they wanted from you.'],
['“I jumped in too fast. Want me to just listen for a bit?”','You acknowledge what happened and let them decide what would help. Put the phone down and give them the next minute.'],
['“Okay, I’ll stay out of it.”','They asked for a different kind of involvement. Try staying present and asking what happened next.']]],
['Give useful feedback','A teammate missed a handoff twice. You covered both times. You have a chance to talk privately.',[
['“When I miss the update I have to redo the counts. What got in the way?”','You name the impact without guessing at intent. After listening, agree on a handoff time and a backup.'],
['“You need to take this more seriously.”','They may start defending their commitment. Name the missed update and how it affected the work.'],
['“I’ll handle the handoffs from now on.”','That may keep things moving today but leaves you with the extra load. Agree on who owns tomorrow’s update.']]],
['Ask for a connection','A former squad leader now works at a company you like. You haven’t spoken in a year.',[
['“Can you get me a job?”','That puts the hiring outcome on them. Ask for one thing they can control, like a short conversation.'],
['“Let’s catch up sometime.”','A friendly start. A specific invitation gives them something to put on the calendar.'],
['“I’m looking at dispatch roles. Could I call Thursday for ten minutes to ask how your team works?”','The topic and time commitment are clear. Offer another time if needed and follow up with a thank-you.']]],
['Support a friend','A buddy says they’ve been avoiding the group because money is tight.',[
['“Want to take a walk on Saturday? I’d like to catch up.”','You removed the cost without making your friend explain their finances. Keep the invitation open if Saturday is tough.'],
['“I’ll tell the group so they can chip in.”','Pause before sharing anything private. Ask your friend what they would be comfortable with.'],
['“You should make a budget.”','Advice may be useful later. First ask whether they want ideas or just company.']]],
['Set a limit','A volunteer coordinator asks for every Saturday. You can reliably do one a month.',[
['“I’ll do my best.”','That leaves the coordinator guessing. Name the dates they can plan around.'],
['“I can cover the first Saturday of each month. Would that help?”','A clear limit and a specific offer make it easier for both of you to keep the commitment.'],
['“I can’t take that on.”','A clear no is valid. If you still want to help, offer the smaller commitment you can sustain.']]]]
function practice(i){let [name,q,answers]=cases[i];modal(name,'<div class=kicker>SCENARIO '+(i+1)+' OF '+cases.length+'</div><p>'+q+'</p>'+answers.map(([s],j)=>button(s,'respond('+i+','+j+',this)')).join('')+'<div id=feedback aria-live=polite></div>'+button(i===cases.length-1?'Finish and choose a goal':'Next scenario',i===cases.length-1?'choose()':'practice('+(i+1)+')','solid')+(i?button('Previous scenario','practice('+(i-1)+')','link'):''))}
function respond(i,j,b){box.querySelectorAll('.option').forEach(el=>el.setAttribute('aria-pressed',el===b));$('feedback').textContent=cases[i][2][j][1];$('feedback').scrollIntoView({block:'nearest'})}
