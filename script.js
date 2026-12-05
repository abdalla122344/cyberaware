const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

/* ---------- Learn ---------- */
const lessons={
Phishing:{d:"Phishing is a fake message that pretends to be a bank, a company, or a person you trust, to make you give up passwords or money.",s:["Check the sender’s real address, not just the display name.","Hover over links to see where they really go.","Be suspicious of urgency: “act now or lose your account”.","Real companies never ask for your password by email."],a:"Don’t click. Open the official site or app yourself and report the message."},
Malware:{d:"Malware is malicious software such as viruses, ransomware, spyware, and trojans. It usually arrives through attachments, cracked software, or fake downloads.",s:["Download apps only from official stores and websites.","Don’t open unexpected attachments, especially .exe, .zip, or Office files asking to “enable macros”.","Keep your system and antivirus updated.","Back up important files offline or in the cloud."],a:"Disconnect from the internet, run a full scan, and change your passwords from a clean device."},
"Password Security":{d:"Your password is the key to your account. Weak or reused passwords are the easiest way in for attackers.",s:["Use 14+ characters, or a passphrase of 4 random words.","Never reuse a password across sites.","Store them in a password manager.","Turn on two-factor authentication everywhere you can."],a:"If a site is breached, change that password and any other site where you reused it."},
"Social Engineering":{d:"Social engineering tricks people instead of computers: a fake IT agent on the phone, a stranger following you into a building, or a “friend” asking for a code.",s:["Verify who is asking through a second channel.","Never share one-time codes with anyone.","Slow down when someone creates pressure or fear.","Share less personal information publicly."],a:"End the conversation and contact the person or company using details you already trust."},
"Wi-Fi Security":{d:"Public Wi-Fi can be watched or imitated by attackers. A fake hotspot with a familiar name can capture what you send.",s:["Avoid logging in to banking on public Wi-Fi.","Confirm the exact network name with staff.","Use a VPN or your mobile data when in doubt.","At home, use WPA2/WPA3 and change the router’s default admin password."],a:"Forget the network, turn off auto-connect, and change passwords you used while connected."}};
const tabs=$("#tabs");
Object.keys(lessons).forEach((k,i)=>{const b=document.createElement("button");b.textContent=k;b.setAttribute("role","tab");b.onclick=()=>show(k);tabs.append(b)});
function show(k){[...tabs.children].forEach(b=>b.setAttribute("aria-selected",b.textContent===k));const l=lessons[k];
$("#lesson").innerHTML=`<h3>${k}</h3><p>${l.d}</p><b>How to protect yourself</b><ul class="clean">${l.s.map(x=>`<li>${x}</li>`).join("")}</ul><p style="margin-top:12px"><b>If it happens:</b> ${l.a}</p>`}
show("Phishing");

/* ---------- Phishing simulator ---------- */
const mails=[
{from:"Security Team <alerts@nbe-secure-verify.co>",sub:"URGENT: Your account will be suspended in 24 hours",body:"Dear customer,\nWe detected unusual activity. Your account will be suspended unless you confirm your details today.\n",link:"http://nbe-secure-login.co/verify",phish:1,why:"Urgent threat, a look-alike domain (nbe-secure-login.co), and a request for your details. Banks never ask you to confirm credentials through an email link."},
{from:"Registrar Office <registrar@zu.edu.eg>",sub:"Final exam schedule published",body:"Hello,\nThe final exam schedule is now available on the student portal. Log in the way you normally do to view it.\nRegistrar’s Office",phish:0,why:"It comes from the official university domain, asks for no personal data, and tells you to use the portal you already know."},
{from:"EgyPost Delivery <no-reply@egypost-track.info>",sub:"Package on hold: pay 15 EGP fee",body:"We couldn’t deliver your parcel. Pay the small fee to release it:\n",link:"http://bit.ly/3xPackage",phish:1,why:"Unexpected parcel, a small payment demand, a shortened link that hides the real destination, and a suspicious “.info” sender domain."},
{from:"IT Helpdesk <it-helpdesk@company-support.net>",sub:"Your password expires today",body:"Your email password expires in 2 hours. Click below to keep your current password.\n",link:"https://company-support.net/reset",phish:1,why:"Fake deadline and an external domain pretending to be internal IT. Real IT teams won’t ask you to sign in through an email link."},
{from:"University Library <library@zu.edu.eg>",sub:"Reminder: book due on Sunday",body:"Hello,\nThis is a reminder that “Database Systems” is due this Sunday. You can renew it at the library desk or from your account in the portal.\nUniversity Library",phish:0,why:"Expected content, official domain, no link or data request, and the instructions point you to channels you already use."},
{from:"Lucky Draw <winner@prize-center.top>",sub:"Congratulations! You won a new iPhone",body:"You were selected as today’s winner! Claim your prize in the next 10 minutes:\n",link:"http://prize-center.top/claim",phish:1,why:"You can’t win a contest you never entered. It also uses a tiny time limit and a “.top” domain, which are common in scams."}];
let pi=0,ps=0,pdone=false;
function renderMail(){
if(pi>=mails.length){$("#pBox").innerHTML=`<div class="card"><h3>Finished: ${ps} / ${mails.length} correct</h3><p>${ps>=5?"Great eye. You’re hard to fool.":ps>=3?"Good start. Review the explanations and try again.":"Phishing is designed to fool people. Read the Phishing lesson, then try again."}</p><button class="btn" id="again">Play again</button></div>`;$("#again").onclick=()=>{pi=0;ps=0;renderMail()};return}
const m=mails[pi];pdone=false;
$("#pBox").innerHTML=`<p style="color:var(--mute)">Email ${pi+1} of ${mails.length}</p><div class="mail"><header>From: ${esc(m.from)}<strong>${esc(m.sub)}</strong></header><div class="body">${esc(m.body)}${m.link?`<span class="lnk">${esc(m.link)}</span>`:""}</div></div>
<div class="row" id="pBtns"><button class="btn" data-a="1">Phishing</button><button class="btn ghost" data-a="0">Safe</button></div><div id="pFb"></div>`;
$("#pBtns").onclick=e=>{const a=e.target.dataset.a;if(a===undefined||pdone)return;pdone=true;const ok=(+a===m.phish);if(ok)ps++;
$("#pFb").innerHTML=`<div class="fb ${ok?"good":"bad"}"><b>${ok?"Correct.":"Not quite."} This email is ${m.phish?"Phishing":"Safe"}.</b><br>${m.why}</div><div class="row"><button class="btn" id="nx">${pi<mails.length-1?"Next email":"See my score"}</button></div>`;
$("#nx").onclick=()=>{pi++;renderMail()}}}
renderMail();

/* ---------- Quiz ---------- */
const qs=[
["What is phishing?",["A type of fishing game","A fake message that tries to steal your information","A Wi-Fi speed test","A browser extension"],1,"Phishing impersonates trusted senders to trick you into sharing data."],
["Which password is the strongest?",["password123","Ahmed2005","blue-train-coffee-lantern-47","qwerty!"],2,"Long passphrases of random words are hard to guess and easy to remember."],
["What does two-factor authentication add?",["A second proof of identity besides your password","A faster login","A second password to remember","Free antivirus"],0,"Even if your password leaks, the attacker still needs the second factor."],
["You get an SMS saying your parcel is held and asks you to pay via a link. What should you do?",["Pay quickly","Forward it to friends","Ignore the link and check with the courier’s official app or site","Reply with your card number"],2,"Always go to the official channel yourself."],
["What is ransomware?",["Software that locks your files and demands payment","A free VPN","A password manager","A firewall"],0,"Offline backups are the best defense against it."],
["Is it safe to do online banking on open public Wi-Fi?",["Yes, always","Only if the network has a nice name","Better avoid it; use mobile data or a VPN","Yes, if you use incognito mode"],2,"Public networks can be monitored or imitated."],
["A caller says they’re from IT and asks for the code you just received by SMS. This is…",["Normal","Social engineering","A system update","A bank requirement"],1,"One-time codes should never be shared with anyone."],
["Which is a warning sign in a link?",["It starts with https","The domain is paypal.com","The domain is paypal-login-secure.net","It’s short"],2,"Read the domain before the first “/”. Look-alike names are a classic trick."],
["Why shouldn’t you reuse passwords?",["It’s slower","One breach exposes all your accounts","Websites forbid it","It uses more memory"],1,"Attackers try leaked passwords on other sites automatically."],
["What’s the best first step after clicking a suspicious link?",["Do nothing","Change your passwords and scan your device","Delete your browser","Restart the router only"],1,"Act fast: change passwords from a clean device and enable 2FA."]];
let qi=0,qsc=0,ans=[];
function renderQ(){
const box=$("#qBox");
if(qi>=qs.length){box.innerHTML=`<h3>Your score: ${qsc} / ${qs.length}</h3><div class="bar"><i style="width:${qsc*10}%;background:var(--safe)"></i></div><p>${qsc>=8?"Excellent awareness.":qsc>=5?"Decent, but review the lessons.":"Start with the Learn section and try again."}</p>
${qs.map((q,i)=>`<div class="fb ${ans[i]===q[2]?"good":"bad"}"><b>${i+1}. ${q[0]}</b><br>Your answer: ${q[1][ans[i]]}<br>${ans[i]===q[2]?"":`Correct answer: ${q[1][q[2]]}<br>`}<span style="color:var(--mute)">${q[3]}</span></div>`).join("")}
<div class="row"><button class="btn" id="qr">Retake quiz</button></div>`;$("#qr").onclick=()=>{qi=0;qsc=0;ans=[];renderQ()};return}
const q=qs[qi];
box.innerHTML=`<p style="color:var(--mute)">Question ${qi+1} of ${qs.length}</p><div class="bar"><i style="width:${qi*10}%;background:var(--accent)"></i></div><h3>${q[0]}</h3>${q[1].map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")}`;
box.onclick=e=>{const b=e.target.closest(".opt");if(!b||b.disabled)return;const i=+b.dataset.i;ans[qi]=i;if(i===q[2])qsc++;
box.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.i===q[2])x.classList.add("right")});if(i!==q[2])b.classList.add("wrong");
box.insertAdjacentHTML("beforeend",`<div class="fb ${i===q[2]?"good":"bad"}">${q[3]}</div><div class="row"><button class="btn" id="qn">${qi<qs.length-1?"Next question":"See results"}</button></div>`);
$("#qn").onclick=()=>{qi++;renderQ()}}}
renderQ();

/* ---------- Password checker (runs locally) ---------- */
const common=["password","123456","qwerty","admin","letmein","welcome","iloveyou","abc123","111111","12345678","pass","login"];
const pw=$("#pw");
$("#eye").onclick=()=>{const h=pw.type==="password";pw.type=h?"text":"password";$("#eye").textContent=h?"Hide":"Show"};
function fmt(s){if(s<1)return"instantly";const u=[[31536000*1e3,"centuries"],[31536000,"years"],[86400,"days"],[3600,"hours"],[60,"minutes"],[1,"seconds"]];
for(const[n,l]of u)if(s>=n)return l==="centuries"?"centuries+":Math.round(s/n)+" "+l;return"instantly"}
function check(){
const v=pw.value;const c={"12+ characters":v.length>=12,"Lowercase letters":/[a-z]/.test(v),"Uppercase letters":/[A-Z]/.test(v),"Numbers":/\d/.test(v),"Symbols":/[^A-Za-z0-9]/.test(v)};
$("#pchk").innerHTML=Object.entries(c).map(([k,o])=>`<li class="${o?"on":""}">${k}</li>`).join("");
if(!v){$("#pbar").style.width="0";$("#plabel").textContent="Waiting for input";$("#ptime").textContent="";$("#padv").textContent="";return}
let pool=(c["Lowercase letters"]?26:0)+(c["Uppercase letters"]?26:0)+(c["Numbers"]?10:0)+(c["Symbols"]?33:0)||10;
let bits=v.length*Math.log2(pool);const low=v.toLowerCase();const issues=[];
if(common.some(w=>low.includes(w))){bits=Math.min(bits,20);issues.push("It contains a very common word or pattern.")}
if(/(.)\1{2,}/.test(v)){bits-=8;issues.push("Avoid repeating the same character.")}
if(/(0123|1234|2345|3456|abcd|bcde|qwer|asdf)/i.test(v)){bits-=8;issues.push("Avoid keyboard or number sequences.")}
if(v.length<12)issues.push("Make it at least 12 characters.");
if(!c["Symbols"]&&v.length<16)issues.push("Add symbols, or make it longer.");
bits=Math.max(bits,1);const sec=Math.pow(2,bits)/1e10;
const lv=bits<30?["Very weak",15,"var(--bad)"]:bits<50?["Weak",38,"var(--bad)"]:bits<70?["Fair",62,"var(--accent)"]:bits<90?["Strong",82,"var(--safe)"]:["Very strong",100,"var(--safe)"];
$("#pbar").style.width=lv[1]+"%";$("#pbar").style.background=lv[2];$("#plabel").textContent=lv[0];
$("#ptime").textContent="· estimated time to crack offline: "+fmt(sec);
$("#padv").textContent=issues.length?issues.join(" "):"Nice. Still, use a unique one per site and keep it in a password manager."}
pw.addEventListener("input",check);check();

/* ---------- Tips ---------- */
const tips=[["Don’t open unknown links","Type the site address yourself or use the official app."],["Turn on two-factor authentication","Start with email, banking, and social media."],["Use a password manager","It creates and remembers unique passwords for you."],["Never reuse passwords","One leak shouldn’t open every account."],["Update your devices","Updates fix security holes attackers already know."],["Back up your files","Keep a copy offline in case of ransomware."],["Think before sharing codes","No real company asks for your SMS or login code."],["Lock your phone and laptop","Use a PIN or biometrics and auto-lock."]];
const g=$("#tGrid");
tips.forEach((t,i)=>g.insertAdjacentHTML("beforeend",`<label class="card tip"><input type="checkbox" data-i="${i}"><span><h3>${t[0]}</h3>${t[1]}</span></label>`));
g.onchange=()=>{const n=g.querySelectorAll("input:checked").length;$("#tbar").style.width=n/tips.length*100+"%";$("#tcount").textContent=`${n} of ${tips.length} habits in place`};
g.onchange();
