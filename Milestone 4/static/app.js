"use strict";
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function h(tag,attrs,...kids){const e=document.createElement(tag);for(const k in(attrs||{})){const v=attrs[k];if(v==null||v===false)continue;if(k==="class")e.className=v;else if(k==="html")e.innerHTML=v;else if(k.startsWith("on"))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?"":v)}for(const c of kids.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e}
const TONE={Critical:"#cd2b31",High:"#cd2b31",Fail:"#cd2b31",rejected:"#cd2b31","On Hold":"#cd2b31",overdue:"#cd2b31",Warning:"#ab6400",Medium:"#ab6400","Pending Approval":"#ab6400",proposed:"#793aaf",Info:"#3451b2",open:"#3451b2",Low:"#0b7a6c",Pass:"#0b7a6c",Approved:"#0b7a6c",approved:"#0b7a6c",resolved:"#0b7a6c","auto-closed":"#6b7080",live:"#0b7a6c",Healthy:"#0b7a6c",Watch:"#ab6400",Rejected:"#6b7080"};
const tone=v=>TONE[v]||(/crit|high|fail|bad|reject|hold/i.test(v)?"#cd2b31":/warn|med|pend/i.test(v)?"#ab6400":/ok|pass|low|good|appr|done|clear|live/i.test(v)?"#0b7a6c":"#6b7080");
const ICON={bot:"M12 8V4H8M4 12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM2 14h2M20 14h2M9 15v1M15 15v1",users:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",store:"M3 9l1-5h16l1 5M3 9v11h18V9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6",boxes:"M21 8l-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8",megaphone:"M3 11v2a1 1 0 0 0 1 1h3l8 5V5L7 10H4a1 1 0 0 0-1 1zM19 8a5 5 0 0 1 0 8",messages:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",clipboard:"M9 4h6v3H9zM8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 13l2 2 4-4",bell:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",network:"M12 2v6M12 16v6M5 6l5 4M19 6l-5 4M5 18l5-4M19 18l-5-4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",flask:"M10 2v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-11V2M8 2h8M7 15h10",upload:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",radar:"M12 12l7-7M12 2a10 10 0 1 0 10 10M12 6a6 6 0 1 0 6 6M12 10a2 2 0 1 0 2 2",route:"M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M9 16h6a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h3",dollar:"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",truck:"M1 3h15v13H1zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",cloud:"M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 1 0 5 15a4 4 0 0 0 1 4z",trend:"M3 17l6-6 4 4 8-8M15 7h6v6",chart:"M3 3v18h18M7 15l4-4 3 3 5-6",check:"M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4L12 14l-3-3",user:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h6"};
const icon=n=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",ICON[n]||ICON.file);s.append(p);return s};
const S={me:null,page:null,tab:null,params:{},lang:localStorage.getItem("lang")||"English",pulse:null,tree:null,timer:null,seq:0,boot:null};
const LANGS_CODE={};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const initials=n=>(n||"?").replace(/[^A-Za-z0-9 ]/g," ").trim().split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase()||"?";
const parseIST=s=>new Date(String(s).replace(" ","T")+(/[zZ]|[+-]\d\d:?\d\d$/.test(String(s))?"":"+05:30"));
const agoText=s=>{if(!s)return "never";const d=parseIST(s),m=Math.round((Date.now()-d)/60000);if(isNaN(m))return s;if(m<1)return "just now";if(m<60)return m+" min ago";if(m<1440)return Math.round(m/60)+" h ago";return Math.round(m/1440)+" days ago"};
function genPw(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ",a="abcdefghijkmnpqrstuvwxyz",n="23456789",s="@#$%!",rnd=m=>crypto.getRandomValues(new Uint32Array(1))[0]%m,pick=t=>t[rnd(t.length)],all=A+a+n+s,p=[pick(A),pick(a),pick(n),pick(s)];
 while(p.length<12)p.push(pick(all));for(let i=p.length-1;i>0;i--){const k=rnd(i+1);[p[i],p[k]]=[p[k],p[i]]}return p.join("")}
function confirmModal(title,text,okLabel,tone){return new Promise(res=>{const done=v=>{ov.remove();res(v)};const ov=h("div",{class:"modal",onclick:e=>{if(e.target===ov)done(false)}},h("div",null,h("h3",null,title),h("p",null,text),h("div",{class:"mb"},h("button",{class:"btn",onclick:()=>done(false)},"Cancel"),h("button",{class:"btn "+(tone||"danger"),onclick:()=>done(true)},okLabel||"Confirm"))));document.body.append(ov)})}
function promptModal(title,text,val){return new Promise(res=>{const inp=h("input",{class:"in",value:val||"",placeholder:"CUST-001"});const done=v=>{ov.remove();res(v)};const ov=h("div",{class:"modal",onclick:e=>{if(e.target===ov)done(null)}},h("div",null,h("h3",null,title),h("p",null,text),inp,h("div",{class:"mb",style:"margin-top:14px"},h("button",{class:"btn",onclick:()=>done(null)},"Cancel"),h("button",{class:"btn primary",onclick:()=>done(inp.value)},"Save"))));document.body.append(ov);inp.focus()})}
const feat=(i,t)=>h("div",{class:"feat"},h("i",null,i),t);
async function api(path,opt={}){const o={credentials:"same-origin",...opt};const hd={...(opt.headers||{})};const tk=TOKEN.get();if(tk)hd.Authorization="Bearer "+tk;
 if(opt.json!==undefined){o.method=o.method||"POST";hd["Content-Type"]="application/json";o.body=JSON.stringify(opt.json)}o.headers=hd;
 let r;try{r=await fetch(path,o)}catch(e){return{ok:false,status:0,msg:"Cannot reach the server. Check your connection and try again."}}
 let d=null;try{d=await r.json()}catch(e){}
 if(r.status===401&&!path.startsWith("/api/auth/")&&!path.includes("/api/login")){if(S.me){const m=(d&&(d.detail||d.msg))||"Please sign in again.";S.me=null;TOKEN.clear();S.authMsg=m;if(S.es){S.es.close();S.es=null}render()}return{ok:false,status:401,msg:(d&&(d.detail||d.msg))||"Please sign in."}}
 if(!d)d={msg:"Error "+r.status};if(!r.ok){d.ok=false;if(!d.msg)d.msg=(typeof d.detail==="string"?d.detail:"Error "+r.status)}d.status=r.status;return d}
function toast(msg,bad){const t=h("div",{class:bad?"bad":""},msg);$("#toast").append(t);setTimeout(()=>t.remove(),bad?7000:4500)}
const fmt={num:v=>v==null?"–":(typeof v==="number"?(Math.abs(v)>=1000?v.toLocaleString(undefined,{maximumFractionDigits:1}):+v.toFixed(2)):v),int:v=>v==null?"–":Math.round(v).toLocaleString(),money:v=>v==null?"–":"$"+Math.round(v).toLocaleString()};
function md(t){let s=esc(t||"");s=s.replace(/```([\s\S]*?)```/g,(_,c)=>"<pre>"+c.trim()+"</pre>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\[(\d{1,2})\]/g,'<sup style="font-weight:600;color:#2b6cb0">[$1]</sup>');const L=s.split("\n");let o="",inl=false,tb=null;const row=l=>l.trim().replace(/^\||\|$/g,"").split("|").map(x=>x.trim());const endT=()=>{if(tb){o+='<div class="tbl" style="margin:8px 0"><table><thead><tr>'+row(tb[0]).map(x=>"<th>"+x+"</th>").join("")+"</tr></thead><tbody>"+tb.slice(2).map(r=>"<tr>"+row(r).map(x=>"<td>"+x+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>";tb=null}};for(let i=0;i<L.length;i++){const l=L[i];if(/^\s*\|.*\|\s*$/.test(l)){if(inl){o+="</ul>";inl=false}(tb=tb||[]).push(l);continue}endT();const m=l.match(/^\s*[-*•]\s+(.*)/),nm=l.match(/^\s*(\d{1,2})\.\s+(.*)/);if(nm){if(inl){o+="</ul>";inl=false}o+='<div style="margin:2px 0 2px 4px"><b>'+nm[1]+".</b> "+nm[2]+"</div>"}else if(m){if(!inl){o+="<ul>";inl=true}o+="<li>"+m[1]+"</li>"}else{if(inl){o+="</ul>";inl=false}const hd=l.match(/^(#{1,3})\s+(.*)/);o+=hd?`<h${hd[1].length}>${hd[2]}</h${hd[1].length}>`:(l.trim()?l+"<br>":"")}}endT();if(inl)o+="</ul>";return o}

// ---------------------------------------------------------------- block renderers (each returns {el, update(b)})
function mount(b,key){const f=R[b.t];if(!f){return{el:h("div",{class:"card"},"Unsupported block: "+b.t),update(){}}}const m=f(b,key);m.t=b.t;m.k=b.key||b.id||"";return m}
function mountList(parent,blocks,key){const hs=blocks.map((b,i)=>mount(b,key+"/"+i));hs.forEach(x=>parent.append(x.el));return hs}
function updList(parent,hs,blocks,key){if(hs.length!==blocks.length||hs.some((x,i)=>x.t!==blocks[i].t||x.k!==(blocks[i].key||blocks[i].id||""))){parent.replaceChildren();return mountList(parent,blocks,key)}hs.forEach((x,i)=>x.update(blocks[i]));return hs}
const R={};


const TOKEN={get:()=>localStorage.getItem("fq_token")||"",set:t=>localStorage.setItem("fq_token",t),clear:()=>localStorage.removeItem("fq_token")};
const AVATARS=[["🧑‍✈️","#54668E","#26304D"],["🚢","#2a7fb8","#16476b"],["⚓","#3e63dd","#1f2f7a"],["🧭","#12a594","#0b5e55"],["📦","#d9822b","#8a4a0b"],["🚀","#8e4ec6","#4b2373"],["🦊","#e5733a","#a13d0f"],["🐼","#6b7080","#2c303b"],["🦁","#d6a21f","#8a6208"],["🌊","#1aa3c8","#0c5670"],["🛡️","#30a46c","#176340"],["🌟","#d6409f","#7d1d5c"]];
function avEl(u,cls){const a=(u&&u.avatar)||"",e=h("div",{class:"av "+(cls||"")});
 if(a.startsWith("data:image/")){e.append(h("img",{src:a,alt:""}));return e}
 const p=a.startsWith("preset:")?AVATARS[+a.slice(7)]:null;
 if(p){e.style.background="linear-gradient(135deg,"+p[1]+","+p[2]+")";e.classList.add("emo");e.textContent=p[0];return e}
 e.textContent=initials(u&&u.username);return e}
function resizeImage(file,sz){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=sz;const x=c.getContext("2d"),s=Math.min(img.width,img.height);x.fillStyle="#fff";x.fillRect(0,0,sz,sz);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,sz,sz);URL.revokeObjectURL(url);res(c.toDataURL("image/jpeg",.85))};
 img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error("bad image"))};img.src=url})}

const when=s=>{if(!s)return "–";const d=parseIST(s);return isNaN(d)?s:d.toLocaleString([],{dateStyle:"medium",timeStyle:"short"})};

R.profile=b=>{const el=h("div",{class:"prof"}),left=h("div",{class:"card id"}),right=h("div",{class:"pcols"});el.append(left,right);
 const load=async()=>{const r=await api("/api/profile");if(!r.user){el.replaceChildren(h("div",{class:"callout error"},r.msg||"Could not load your profile."));return}const u=r.user;S.me.user=u;
  left.replaceChildren(h("div",{class:"avwrap"},avEl(u,"bigav"),h("button",{class:"avedit",type:"button",title:"Change profile picture",onclick:()=>avatarModal(u,load)},"📷")),h("h2",null,u.username),h("div",{class:"em"},u.email),h("span",{class:"rolebadge "+u.role.split(" ")[0]},u.role),h("p",{class:"sub",style:"margin-top:8px"},r.blurb),
   h("div",{class:"irow"},h("span",null,"Username"),h("b",null,u.username)),h("div",{class:"irow"},h("span",null,"Email"),h("b",null,u.email)),h("div",{class:"irow"},h("span",null,"Role"),h("b",null,u.role)),h("div",{class:"irow"},h("span",null,"Joined"),h("b",null,when(u.created_at))),
   h("div",{class:"irow"},h("span",null,"Last login"),h("b",null,u.prev_login?when(u.prev_login):"This is your first sign-in")),u.customer_id?h("div",{class:"irow"},h("span",null,"Customer account"),h("b",null,u.customer_id)):null,
   h("div",{class:"irow",style:"display:block"},h("span",null,"Pages you can open"),h("div",{class:"caps"},r.pages.map(p=>h("span",{class:"chip"},p)))));
  const un=h("input",{type:"text",value:u.username,maxlength:30}),ub=h("button",{class:"btn primary",type:"submit"},"Save username"),um=msgBox();
  const cur=passField("Current password","cp1"),np=passField("New password","np1"),cf=passField("Confirm new password","cf1"),pb=h("button",{class:"btn primary",type:"submit"},"Change password"),pm=msgBox();
  right.replaceChildren(h("div",{class:"card"},h("h3",null,"Change username"),h("div",{class:"sub"},"3-30 characters: letters, numbers or underscore."),um,h("form",{onsubmit:async e=>{e.preventDefault();um.hide();await busy(ub,"Saving…",async()=>{const r=await api("/api/profile/username",{json:{username:un.value.trim()}});if(r.ok){S.me.user=r.user;toast(r.msg);renderShellUser();load()}else um.show(r.msg)})}},h("div",{class:"afld"},h("label",null,"Username"),un),ub)),
   h("div",{class:"card"},h("h3",null,"Change password"),h("div",{class:"sub"},"Enter your current password first. The new one must follow the same rules as sign-up. Other devices are signed out."),pm,
    h("form",{onsubmit:async e=>{e.preventDefault();pm.hide();if(!cur.inp.value||!np.inp.value||!cf.inp.value)return pm.show("All fields are mandatory.");const bad=PW_RULES.find(r=>!r[1](np.inp.value));if(bad)return pm.show("Password rule missing: "+bad[0]+".");if(np.inp.value!==cf.inp.value)return pm.show("Password and Confirm Password do not match.");
     await busy(pb,"Updating…",async()=>{const r=await api("/api/profile/password",{json:{current:cur.inp.value,password:np.inp.value,confirm:cf.inp.value}});if(r.ok){if(r.token)TOKEN.set(r.token);toast(r.msg);cur.inp.value=np.inp.value=cf.inp.value="";np.inp.dispatchEvent(new Event("input"))}else pm.show(r.msg)})}},cur.el,np.el,pwMeter(np.inp),h("div",{style:"height:12px"}),cf.el,pb)))};
 el.append(h("div",{class:"skel",style:"height:260px"}));load().then(()=>{el.querySelectorAll(".skel").forEach(x=>x.remove())});return{el,update(){}}};

// ---------------------------------------------------------------- Profile picture dialog

function avatarModal(u,done){let pick=u.avatar||"";const prev=h("div",{class:"avprev"}),grid=h("div",{class:"avgrid"}),msg=msgBox();
 const file=h("input",{type:"file",accept:"image/png,image/jpeg,image/webp",style:"display:none",onchange:async()=>{const f=file.files[0];file.value="";if(!f)return;if(f.size>8e6)return msg.show("Choose a picture under 8 MB.");try{pick=await resizeImage(f,160);msg.hide();paint()}catch(e){msg.show("That picture could not be read.")}}});
 const paint=()=>{prev.replaceChildren(avEl({username:u.username,avatar:pick},"bigav"));grid.replaceChildren(...AVATARS.map((p,i)=>h("button",{type:"button",class:"avopt"+(pick==="preset:"+i?" on":""),style:"background:linear-gradient(135deg,"+p[1]+","+p[2]+")",title:"Avatar "+(i+1),onclick:()=>{pick="preset:"+i;paint()}},p[0])))};
 const close=()=>ov.remove(),save=h("button",{class:"btn primary",type:"button",onclick:async e=>{await busy(e.target,"Saving…",async()=>{const r=await api("/api/profile/avatar",{json:{avatar:pick}});if(r.ok){S.me.user=r.user;renderShellUser();toast(r.msg);close();done&&done()}else msg.show(r.msg)})}},"Save");
 const ov=h("div",{class:"modal avmodal",onclick:e=>{if(e.target===ov)close()}},h("div",null,h("h3",null,"Profile picture"),h("p",{style:"margin-bottom:6px"},"Pick an avatar or upload your own photo."),msg,prev,grid,
  h("div",{class:"avtools"},h("button",{class:"btn sm",type:"button",onclick:()=>file.click()},"⬆ Upload photo"),h("button",{class:"btn sm",type:"button",onclick:()=>{pick="";paint()}},"Use my initials"),file),
  h("div",{class:"mb"},h("button",{class:"btn",type:"button",onclick:close},"Cancel"),save)));
 paint();document.body.append(ov)}


R.admin=b=>{const el=h("div",{class:"col"});let data=null,flt="all",addCard=null;
 const act=async(p,opt,okmsg)=>{const r=await api(p,opt);toast(r.msg||okmsg||"Done",!r.ok);load();return r};
 const tagFor=a=>/denied|blocked|failed|locked|deleted/.test(a)?"bad":/added|login$|unlocked|signup|created|password_set/.test(a)?"good":"";
 const PTYPES=[["temporary","Temporary: the user must set a new password at first sign-in"],["permanent","Permanent: the user keeps it, and can change it later on their Profile page"]];
 const pwHint=k=>k==="permanent"?"Permanent password: no forced change. The user can still change it themselves from My profile whenever they like.":"Temporary password: the user can sign in only once, then is asked to choose their own password.";
 function passwordModal(u){return new Promise(res=>{const pw=h("input",{class:"in",type:"text",placeholder:"new password",autocomplete:"off"}),kind=h("select",{class:"in"},PTYPES.map(([v,t])=>h("option",{value:v},t))),hint=h("div",{class:"fhint"},pwHint("temporary")),msg=msgBox();kind.onchange=()=>hint.textContent=pwHint(kind.value);
  const done=v=>{ov.remove();res(v)},ok=h("button",{class:"btn primary",type:"button",onclick:async e=>{msg.hide();const bad=PW_RULES.find(r=>!r[1](pw.value));if(bad)return msg.show("Password rule missing: "+bad[0]+".");await busy(e.target,"Saving…",async()=>{const r=await api(`/api/admin/users/${u.id}/password`,{json:{password:pw.value,kind:kind.value}});if(r.ok){toast(r.msg);done(true);load()}else msg.show(r.msg)})}},"Set password");
  const ov=h("div",{class:"modal",onclick:e=>{if(e.target===ov)done(false)}},h("div",null,h("h3",null,"Set password for "+u.username),h("p",{style:"margin-bottom:10px"},"The user is signed out everywhere. Share the password through a safe channel."),msg,h("div",{class:"pwrow",style:"margin-bottom:10px"},pw,h("button",{class:"btn sm",type:"button",onclick:()=>pw.value=genPw()},"Generate")),kind,hint,h("div",{class:"mb",style:"margin-top:14px"},h("button",{class:"btn",type:"button",onclick:()=>done(false)},"Cancel"),ok)));document.body.append(ov);pw.focus()})}
 function buildAdd(d){const f={email:h("input",{class:"in",type:"email",placeholder:"name@company.com"}),user:h("input",{class:"in",placeholder:"username",maxlength:30}),pw:h("input",{class:"in",type:"text",placeholder:"password for the user",autocomplete:"off"}),ptype:h("select",{class:"in"},PTYPES.map(([v,t])=>h("option",{value:v},v==="temporary"?"Temporary password":"Permanent password"))),role:h("select",{class:"in"},d.roles.filter(r=>r!=="Admin").concat(["Admin"]).map(r=>h("option",{value:r},r))),cust:h("input",{class:"in",placeholder:"CUST-001 (Customer only)"})};
  const addb=h("button",{class:"btn primary",type:"submit"},"Add user"),am=msgBox(),hint=h("div",{class:"fhint",style:"grid-column:1/-1;margin:0"},pwHint("temporary"));f.role.value="Customer";f.ptype.onchange=()=>hint.textContent=pwHint(f.ptype.value);
  return h("div",{class:"card"},h("h3",null,"Add user / customer"),h("div",{class:"sub"},"Choose the role (pick Customer to add a customer), set their password and decide whether it is temporary or permanent. Same validation as sign-up."),am,
   h("form",{class:"addgrid",onsubmit:async e=>{e.preventDefault();am.hide();if(!validEmail(f.email.value.trim()))return am.show("Enter a valid email (at least 2 letters before @, between @ and the dot, and after the dot).");const bad=PW_RULES.find(r=>!r[1](f.pw.value));if(bad)return am.show("Password rule missing: "+bad[0]+".");
    await busy(addb,"Adding…",async()=>{const r=await api("/api/admin/users",{json:{email:f.email.value.trim(),username:f.user.value.trim(),password:f.pw.value,password_type:f.ptype.value,role:f.role.value,customer_id:f.cust.value.trim()}});if(r.ok){toast(r.msg);f.email.value=f.user.value=f.pw.value=f.cust.value="";load()}else am.show(r.msg)})}},
    h("div",{class:"fld"},h("label",null,"Email"),f.email),h("div",{class:"fld"},h("label",null,"Username"),f.user),h("div",{class:"fld"},h("label",null,"Password"),h("div",{class:"pwrow"},f.pw,h("button",{class:"btn sm",type:"button",onclick:()=>f.pw.value=genPw()},"Generate"))),h("div",{class:"fld"},h("label",null,"Password type"),f.ptype),h("div",{class:"fld"},h("label",null,"Role"),f.role),h("div",{class:"fld"},h("label",null,"Customer id"),f.cust),addb,hint))}
 const paint=()=>{const d=data,k=d.kpis,me=S.me.user;if(!addCard)addCard=buildAdd(d);
  const kp=h("div",{class:"kpis"},h("div",{class:"kpi"},h("div",{class:"l"},"Total users"),h("div",{class:"v"},k.total),h("div",{class:"s"},k.active+" active · "+k.inactive+" inactive")),h("div",{class:"kpi Low"},h("div",{class:"l"},"Active now"),h("div",{class:"v"},k.active),h("div",{class:"s"},"signed in and in use")),h("div",{class:"kpi Info"},h("div",{class:"l"},"Inactive"),h("div",{class:"v"},k.inactive),h("div",{class:"s"},"signed out or idle")),h("div",{class:"kpi "+(k.locked?"Warning":"")},h("div",{class:"l"},"Locked users"),h("div",{class:"v"},k.locked),h("div",{class:"s"},"cannot sign in")),
   ...d.roles.map(r=>h("div",{class:"kpi Info"},h("div",{class:"l"},r),h("div",{class:"v"},k.per_role[r]||0),h("div",{class:"s"},(d.matrix.find(m=>m.role===r)||{}).who||""))));
  const FL=[["all","All",d.users.length],["active","Active",k.active],["inactive","Inactive",k.inactive],["locked","Locked",k.locked]];
  const chips=h("div",{class:"fchips"},FL.map(([id,t,n])=>h("span",{class:"chip"+(flt===id?" on":""),onclick:()=>{flt=id;paint()}},t+" · "+n)));
  const shown=d.users.filter(u=>flt==="all"||(flt==="active"&&u.presence==="Active")||(flt==="inactive"&&u.presence==="Inactive")||(flt==="locked"&&u.locked));
  const rows=shown.map(u=>{const self=u.id===me.id;const sel=h("select",{disabled:self,title:self?"You cannot change your own role":"",onchange:async()=>{if(await confirmModal("Change role",`Change ${u.username} from ${u.role} to ${sel.value}?`,"Change role","primary"))act(`/api/admin/users/${u.id}/role`,{json:{role:sel.value}});else sel.value=u.role}},d.roles.map(r=>h("option",{value:r,selected:r===u.role},r)));
   const on=u.presence==="Active";
   return h("tr",null,h("td",null,h("div",{class:"ucell"},avEl(u,"sm"),h("div",null,h("b",null,u.username),self?h("span",{class:"me-tag"},"you"):null,h("div",{class:"sub",style:"margin:0"},u.email)))),
    h("td",null,sel,u.role==="Customer"?h("div",{class:"sub",style:"margin:3px 0 0"},(u.customer_id||"no account")+" · ",h("a",{href:"#",onclick:async e=>{e.preventDefault();const v=await promptModal("Customer account","Link this user to a customer id (e.g. CUST-001). Leave empty to create a new one.",u.customer_id);if(v!==null)act(`/api/admin/users/${u.id}/customer`,{json:{customer_id:v}})}},"change")):null),
    h("td",null,h("span",{class:"pres "+(on?"on":"off")},h("i"),u.presence),h("div",{class:"sub",style:"margin:3px 0 0"},on?"online now":(u.last_seen_at?"last seen "+agoText(u.last_seen_at):"never seen"))),
    h("td",null,h("span",{class:"st-pill "+u.status},u.status)),
    h("td",null,h("span",{class:"pwk "+u.pw_kind},u.pw_kind==="temporary"?(u.must_change?"Temporary · not changed yet":"Temporary"):"Permanent")),
    h("td",null,when(u.created_at)),h("td",null,u.last_login?when(u.last_login):"never"),
    h("td",null,h("div",{class:"acts"},h("button",{class:"btn sm",disabled:self,title:self?"Change your own password on the Profile page":"Set a new temporary or permanent password",onclick:()=>passwordModal(u)},"Password"),h("button",{class:"btn sm "+(u.locked?"ok":""),disabled:self,onclick:async()=>{if(u.locked||await confirmModal("Lock user",`${u.username} will be signed out immediately and cannot sign in until unlocked.`,"Lock","danger"))act(`/api/admin/users/${u.id}/lock`,{json:{locked:!u.locked}})}},u.locked?"Unlock":"Lock"),
     h("button",{class:"btn sm danger",disabled:self,onclick:async()=>{if(await confirmModal("Delete user",`Permanently delete ${u.username} (${u.email})? This cannot be undone.`,"Delete user","danger"))act(`/api/admin/users/${u.id}?confirm=yes`,{method:"DELETE"})}},"Delete"))))});
  if(!rows.length)rows.push(h("tr",null,h("td",{colspan:8,style:"text-align:center;color:var(--mut);padding:18px"},"No users in this view.")));
  const mxcols=["Copilot","Route","Quotes","Carriers","Weather","Margin","Customs","Run agents","Users"];
  const mx=h("div",{class:"card"},h("h3",null,"Role permissions"),h("div",{class:"sub"},"Enforced on the server for every page and action."),h("div",{style:"overflow:auto"},h("table",{class:"mx"},h("thead",null,h("tr",null,h("th",null,"Role"),mxcols.map(c=>h("th",null,c)))),h("tbody",null,d.matrix.map(r=>h("tr",null,h("td",null,h("b",null,r.role),h("div",{class:"sub",style:"margin:0"},r.who)),mxcols.map(c=>h("td",{class:r[c]?"y":"n"},r[c]?"✓":"✗"))))))));
  const lg=h("div",{class:"card"},h("h3",null,"Activity log"),h("div",{class:"sub"},"Latest 50 events: who, what, when."),h("div",{class:"logl"},h("table",null,h("thead",null,h("tr",null,["When","Who","Action","Target","Detail"].map(x=>h("th",null,x)))),h("tbody",null,d.log.map(l=>h("tr",null,h("td",null,when(l.ts)),h("td",null,l.actor),h("td",null,h("span",{class:"act-tag "+tagFor(l.action)},l.action.replace(/_/g," "))),h("td",null,l.target),h("td",{class:"dt"},l.detail)))))));
  el.replaceChildren(kp,h("div",{class:"card"},h("h3",null,"Users"),h("div",{class:"sub"},"Active = signed in and using the app in the last 3 minutes. Inactive = signed out or idle. The list refreshes by itself. You cannot lock, delete or change yourself, and the last Admin is protected."),chips,h("div",{style:"overflow:auto"},h("table",{class:"utbl"},h("thead",null,h("tr",null,["User","Role","Presence","Account","Password","Created","Last login","Actions"].map(x=>h("th",null,x)))),h("tbody",null,rows)))),addCard,h("div",{class:"two"},mx,lg))};
 async function load(){const r=await api("/api/admin/overview");if(!r.users){el.replaceChildren(h("div",{class:"callout error"},r.msg||"Could not load the dashboard."));return}data=r;paint()}
 el.append(h("div",{class:"kpis"},[1,2,3,4].map(()=>h("div",{class:"skel",style:"height:84px"}))),h("div",{class:"skel",style:"height:300px"}));
 load().then(()=>{const t=setInterval(()=>{if(!el.isConnected){clearInterval(t);return}if(document.hidden)return;const f=document.activeElement;if(f&&el.contains(f)&&/SELECT|INPUT/.test(f.tagName))return;load()},20000)});return{el,update(){}}};

// ---------------------------------------------------------------- shell
var UI = window.UI || {};
UI.openEntity=async id=>{if(!id)return;$("#dt").textContent=id;$("#db").replaceChildren(h("div",{class:"boot"},h("div",{class:"spin"}),"Loading…"));$("#drawer").classList.add("on");const d=await api("/api/detail/"+encodeURIComponent(id));if(d.title===undefined){$("#db").replaceChildren(h("div",{class:"errbox "+(d.status===403?"e403":"")},h("div",{class:"big"},d.status||"!"),h("h3",null,d.status===403?"Access denied":"Not available"),h("p",null,d.msg||"Not available")));return}$("#dt").textContent=d.title||id;$("#db").replaceChildren();mountList($("#db"),d.blocks||[],"d")};
UI.closeDrawer=()=>$("#drawer").classList.remove("on");
UI.go=(id,tab,params)=>{S.page=id;S.tab=tab||null;S.params=params||{};history.replaceState(null,"","#"+id+(S.tab?":"+S.tab:""));loadPage(false);renderNav()};




R.kpis=b=>{const el=h("div",{class:"kpis"});const up=b=>{el.replaceChildren(...b.items.map(i=>h("div",{class:"kpi "+(i.tone||"")},h("div",{class:"l"},i.label),h("div",{class:"v"},typeof i.value==="number"?fmt.num(i.value):i.value),i.sub?h("div",{class:"s"},i.sub):null)))};up(b);return{el,update:up}};
R.callout=b=>{const el=h("div");const up=b=>{el.className="callout "+(b.tone||"info");el.replaceChildren(h("div",null,b.title?h("b",null,b.title+" "):null,h("span",{html:md(b.text)})))};up(b);return{el,update:up}};
R.md=b=>{const el=h("div",{class:"md"});const up=b=>el.innerHTML=md(b.text);up(b);return{el,update:up}};
R.row=(b,k)=>{const el=h("div",{class:"row"});const sty=r=>el.style.gridTemplateColumns=(r||b.cols.map(()=>1)).map(x=>x+"fr").join(" ");sty(b.ratio);let hs=[];const wrap=[];const up=nb=>{sty(nb.ratio);if(hs.length!==nb.cols.length||hs.some((x,i)=>x.t!==nb.cols[i].t)){el.replaceChildren();hs=nb.cols.map((c,i)=>{const m=mount(c,k+"/"+i);el.append(m.el);return m})}else hs.forEach((x,i)=>x.update(nb.cols[i]))};up(b);return{el,update:up}};
R.col=(b,k)=>{const el=h("div",{class:"col"});let hs=mountList(el,b.blocks,k);return{el,update:nb=>{hs=updList(el,hs,nb.blocks,k)}}};
R.card=(b,k)=>{const el=h("div",{class:"card"});const hd=h("h3"),sub=h("div",{class:"sub"}),body=h("div");el.append(hd,sub,body);let hs=[];const up=(nb,first)=>{hd.textContent=nb.title||"";hd.style.display=nb.title?"":"none";sub.textContent=nb.sub||"";sub.style.display=nb.sub?"":"none";hs=first?mountList(body,nb.blocks,k):updList(body,hs,nb.blocks,k)};up(b,true);return{el,update:nb=>up(nb)}};
R.hero=b=>{const el=h("div",{class:"hero"});const up=b=>{const c=b.risk?tone(b.risk):"#8b8d98";el.replaceChildren(h("div",{class:"sc",style:"color:"+c},b.score==null?"–":Math.round(b.score)),h("div",{style:"flex:1"},h("h2",null,b.title," ",b.risk?h("span",{class:"pill",style:`color:${c};border-color:${c}`},b.risk):null),h("p",null,b.blurb),h("p",{style:"color:#454a58"},b.summary||"No run yet."),h("p",null,b.ts?`last run ${b.ts.slice(11,19)} · ${b.ms} ms`:"")),b.can_run?h("button",{class:"btn primary",onclick:async e=>{e.target.disabled=true;const r=await api("/api/run_agent",{json:{agent:b.agent}});toast(r.msg,!r.ok);e.target.disabled=false;reloadPage()}},"Run now"):null)};up(b);return{el,update:up}};
R.brief=b=>{const el=h("div",{class:"card"});const out=h("div",{class:"md"});const up=b=>{out.dataset.def=b.text;if(!out.dataset.ai)out.innerHTML=md(b.text)};el.append(h("h3",null,"Executive briefing"),out,b.can_brief?h("button",{class:"btn sm",style:"margin-top:8px",onclick:async e=>{e.target.disabled=true;out.dataset.ai="1";out.textContent="";let acc="";await sse("/api/brief",{lang:S.lang},ev=>{if(ev.ev==="tok"){acc+=ev.text;out.innerHTML=md(acc)}if(ev.ev==="final")out.innerHTML=md(ev.text)});e.target.disabled=false}},"Write with the GPU model"):null);up(b);return{el,update:up}};
R.button=b=>{const el=h("button",{class:"btn "+(b.tone||"primary"),onclick:async()=>{if(b.payload&&b.payload.download){window.open(b.url,"_blank");return}if(b.confirm&&!confirm(b.confirm))return;el.disabled=true;const r=await api(b.url,{json:b.payload||{}});toast(r.msg||"Done",!r.ok);el.disabled=false;if(r.refresh)reloadPage()}},b.label);return{el,update(){}}};
R.table=b=>{const el=h("div"),title=h("h3",{style:"margin:0 0 6px;font-size:13.5px"}),sub=h("div",{class:"sub"}),srch=h("input",{class:"srch",placeholder:"Search…",oninput:()=>{st.q=srch.value.toLowerCase();draw()}}),box=h("div",{class:"tbl"}),st={sort:null,dir:1,q:""};let cur=b;el.append(title,sub,srch,box);
 const draw=()=>{const b=cur;title.textContent=b.title||"";title.style.display=b.title?"":"none";sub.textContent=b.sub||"";sub.style.display=b.sub?"":"none";srch.style.display=b.search?"":"none";if(b.h)box.style.maxHeight=b.h+"px";
  let rows=b.rows;if(st.q)rows=rows.filter(r=>Object.values(r).some(v=>String(v).toLowerCase().includes(st.q)));if(st.sort)rows=[...rows].sort((x,y)=>{const a=x[st.sort],c=y[st.sort];return(a==null)-(c==null)||(a>c?1:a<c?-1:0)*st.dir});
  const mx={};b.cols.forEach(c=>{if(c.type==="pct"){mx[c.k]=Math.max(...b.rows.map(r=>Math.abs(r[c.k]||0)))<=1.0001?100:1}});
  const th=h("tr",null,...b.cols.map(c=>h("th",{onclick:()=>{st.dir=st.sort===c.k?-st.dir:1;st.sort=c.k;draw()}},c.label+(st.sort===c.k?(st.dir>0?" ▲":" ▼"):""))));
  const tb=rows.slice(0,400).map(r=>{const tr=h("tr",{class:b.open?"cl":""},...b.cols.map(c=>{const v=r[c.k];const t=c.type||"text";let n;
    if(t==="pill"&&v!=null&&v!=="")n=h("span",{class:"pill",style:`color:${tone(v)};border-color:${tone(v)}55;background:${tone(v)}18`},v);
    else if(t==="bar"){const m=c.max||100,p=Math.max(0,Math.min(100,(v||0)/m*100)),col=c.k.match(/risk|prob|congest|ci|index/i)?(p>66?"#e5484d":p>40?"#f5a524":"#12a594"):(p<60?"#e5484d":p<80?"#f5a524":"#12a594");n=h("div",{class:"bar"},h("span",null,v==null?"–":fmt.num(v)),h("i",null,h("b",{style:`width:${p}%;background:${col}`})))}
    else if(t==="pct")n=document.createTextNode(v==null?"–":(+(v*mx[c.k]).toFixed(1))+"%");else if(t==="money")n=document.createTextNode(fmt.money(v));else if(t==="int")n=document.createTextNode(fmt.int(v));else if(t==="num")n=document.createTextNode(fmt.num(v));else n=document.createTextNode(v==null?"":v);
    return h("td",{title:typeof v==="string"&&v.length>40?v:null},n)}));if(b.open)tr.onclick=()=>UI.openEntity(r[b.open.col]);return tr});
  const sc=box.scrollTop;box.replaceChildren(h("table",null,h("thead",null,th),h("tbody",null,...tb)));box.scrollTop=sc;if(!rows.length)box.append(h("div",{class:"sub",style:"padding:12px"},"No rows."))};
 draw();return{el,update:nb=>{cur=nb;draw()}}};
R.tickets=b=>{const el=h("div"),st={f:"all",open:new Set()};let cur=b;const body=h("div"),fl=h("div",{class:"filters"});el.append(h("h3",{style:"margin:0 0 6px;font-size:13.5px"},b.title||"Tickets"),h("div",{class:"sub"},b.sub||""),fl,body);
 const act=async(id,a,json)=>{const r=await api(`/api/ticket/${id}/${a}`,{json:json||{}});toast(r.msg,!r.ok);if(document.activeElement)document.activeElement.blur();st.sig=null;reloadPage(true)};
 const draw=()=>{const items=cur.items;st.sig=JSON.stringify(items)+st.f+[...st.open];const cnt=k=>k==="all"?items.length:k==="proposed"?items.filter(i=>i.status==="proposed").length:k==="overdue"?items.filter(i=>i.overdue).length:items.filter(i=>i.sev===k).length;
  fl.replaceChildren(...["all","proposed","Critical","Warning","Info","overdue"].map(k=>h("span",{class:"chip"+(st.f===k?" on":""),onclick:()=>{st.f=k;draw()}},(k==="proposed"?"awaiting approval":k)+" · "+cnt(k))));
  const list=items.filter(i=>st.f==="all"||(st.f==="proposed"?i.status==="proposed":st.f==="overdue"?i.overdue:i.sev===st.f));
  body.replaceChildren(...list.slice(0,80).map(i=>{const c=tone(i.sev);const t=h("div",{class:"tk "+i.sev+" "+i.status},
   h("div",{class:"h"},h("b",null,"#"+i.id+" "+i.type.replace(/_/g," ")),h("span",{class:"pill",style:`color:${c};border-color:${c}66`},i.sev),i.status==="proposed"?h("span",{class:"pill",style:"color:#8e4ec6;border-color:#8e4ec666"},"awaiting approval"):null,i.overdue?h("span",{class:"pill",style:"color:#e5484d;border-color:#e5484d66"},"overdue"):null,h("a",{href:"#",onclick:e=>{e.preventDefault();UI.openEntity(i.target)}},i.target)),
   h("div",{class:"d"},i.detail),h("div",{class:"m"},h("span",null,"agent: "+i.agent),h("span",null,"owner: "+(i.owner||"–")),h("span",null,"assignee: "+(i.assignee||"unassigned")),h("span",null,"due "+(i.due||"–")),h("span",null,i.ts)),
   i.chain&&i.chain.length?h("div",{class:"m"},h("span",null,"approval chain: "),...i.chain.map(s=>h("span",{class:"pill",style:`color:${s.status==="approved"?"#1a9e6e":s.status==="rejected"?"#e5484d":"#8e4ec6"};border-color:currentColor`},"L"+s.step+" "+s.role+(s.status==="approved"?" ✓ "+s.by:s.status==="rejected"?" ✗":" …")))):null,
   i.status==="proposed"&&i.turn&&!i.can_approve?h("div",{class:"m"},"Waiting for a "+i.turn+" to decide"):null,
   i.note?h("div",{class:"m"},"note: "+i.note):null,
   h("div",{class:"a"},i.status==="proposed"&&i.can_approve?[h("button",{class:"btn ok sm",onclick:()=>act(i.id,"approve")},"Approve & execute"),h("button",{class:"btn danger sm",onclick:()=>act(i.id,"reject")},"Reject")]:null,
    i.quote&&i.can_approve&&i.status!=="proposed"?[h("button",{class:"btn ok sm",onclick:()=>act(i.id,"approve")},"Approve quote"),h("button",{class:"btn danger sm",onclick:()=>act(i.id,"reject")},"Reject")]:null,
    i.can_resolve?[h("button",{class:"btn sm",onclick:()=>act(i.id,"resolve")},"Resolve"),(()=>{const a=h("input",{class:"in",style:"width:170px",placeholder:"assign to email",value:i.assignee||""});return h("span",{style:"display:flex;gap:4px"},a,h("button",{class:"btn sm",onclick:()=>a.value&&act(i.id,"assign",{assignee:a.value})},"Assign"))})()]:null,
    h("button",{class:"btn sm",onclick:()=>{st.open.has(i.id)?st.open.delete(i.id):st.open.add(i.id);draw()}},"Comments ("+i.comments.length+")")),
   st.open.has(i.id)?h("div",{class:"cm"},...i.comments.map(c=>h("div",null,h("b",null,c.by),` ${c.ts}: ${c.body}`)),(()=>{const t=h("input",{class:"in",placeholder:"Write a comment and press Enter",onkeydown:e=>{if(e.key==="Enter"&&t.value.trim())act(i.id,"comment",{body:t.value})}});return t})()):null);return t}));if(!list.length)body.append(h("div",{class:"sub"},"Nothing here."))};
 draw();return{el,update:nb=>{if(el.contains(document.activeElement)&&document.activeElement.tagName==="INPUT"){cur=nb;return}if(JSON.stringify(nb.items)+st.f+[...st.open]===st.sig)return;cur=nb;draw()}}};
// ---- charts
const FN={size3:v=>Math.max(8,Math.min(34,Math.sqrt(Math.abs(v[3]||10))*1.6)),scatterTip:p=>`<b>${esc(p.value[2]||"")}</b><br>${esc(p.seriesName||"")}<br>${p.value[0]}, ${p.value[1]}`,nodeTip:p=>p.dataType==="node"?`<b>${esc(p.name)}</b><br>${esc(p.data.tip||"")}`:"",nodeLabel:p=>p.data.showLabel?p.name:""};
function revive(o){if(Array.isArray(o))return o.map(revive);if(o&&typeof o==="object"){if(o.__fn)return FN[o.__fn];const r={};for(const k in o)r[k]=revive(o[k]);return r}return o}
const THEME={get:()=>localStorage.getItem("fq_theme")||(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),
 apply(){const th=THEME.get();document.documentElement.dataset.theme=th;if(window.echarts&&typeof window.echarts.registerTheme==="function"){try{window.echarts.registerTheme("lt",mkTheme(false));window.echarts.registerTheme("dk",mkTheme(true));}catch(e){}}
  if(window.CH){CH.forEach(c=>{try{c.dispose()}catch(e){}});CH.length=0}if(window.MAP_DRAW){try{window.MAP_DRAW()}catch(e){}}},
 toggle(){localStorage.setItem("fq_theme",THEME.get()==="dark"?"light":"dark");THEME.apply();
  const tb=document.querySelectorAll(".theme-btn, .theme-sw span");tb.forEach(b=>{if(b.tagName==="BUTTON")b.textContent=THEME.get()==="dark"?"☀ Light":"☾ Dark";else b.textContent=THEME.get()==="dark"?"Dark":"Light"});
  if(S.me&&S.page){loadPage(false)}}};
function mkTheme(d){const tx=d?"#C3CCE6":"#4A5578",ln=d?"#2B3558":"#E3D2C2",mu=d?"#93A0C6":"#667090";
 return{color:d?["#8FA3D6","#35c3b0","#f0b24a","#c394ee","#ff7a7f","#52cc93","#e670b8","#8aa0ff","#93A0C6"]:["#54668E","#0f9d8c","#E39A1B","#8e4ec6","#D9484D","#2f9e69","#d6409f","#4A63C9","#8b8d98"],
  backgroundColor:"transparent",textStyle:{fontFamily:"Inter, system-ui, sans-serif",color:tx},legend:{textStyle:{color:tx}},
  categoryAxis:{axisLine:{lineStyle:{color:ln}},axisTick:{show:false},axisLabel:{color:mu},splitLine:{lineStyle:{color:ln}}},
  valueAxis:{axisLine:{show:false},axisTick:{show:false},axisLabel:{color:mu},splitLine:{lineStyle:{color:ln}}},
  tooltip:{backgroundColor:d?"#1A2140":"#FFFDFA",borderColor:ln,textStyle:{color:d?"#E8ECF8":"#26304D"},extraCssText:"box-shadow:0 8px 24px rgba(0,0,0,.2);border-radius:10px"}}};
THEME.apply();
var CH=[];function lazy(box,fn){let d=0;const t=()=>{if(d)return;if(box.isConnected&&box.clientWidth>0){d=1;fn()}else setTimeout(t,60)};t()}
R.chart=b=>{const el=h("div"),box=h("div",{style:`height:${b.h||290}px`});el.append(h("h3",{style:"margin:0 0 4px;font-size:13.5px;display:"+(b.title?"block":"none")},b.title||""),box);let ch=null,cur=b;
 const init=()=>{const isDk=document.documentElement.dataset.theme==="dark";ch=echarts.init(box,isDk?"dk":"lt",{renderer:"canvas"});CH.push(ch);ch.setOption(revive(cur.opt),true);
  ch.on("click",p=>{const o=cur.open;if(!o)return;let id=null;if(o.bar)id=p.name;else if(o.scatter)id=p.value&&p.value[2];else if(o.graph)id=p.data&&p.data.open;else if(p.data&&p.data.open)id=p.data.open;if(id)UI.openEntity(id)});
  if(cur.open)box.style.cursor="pointer"};
 lazy(box,init);
 return{el,update:nb=>{cur=nb;if(ch){const r=JSON.stringify(nb.opt);if(box._h!==r){box._h=r;ch.setOption(revive(nb.opt),{replaceMerge:["series","xAxis","yAxis"]})}}},};};
window.addEventListener("resize",()=>CH.forEach(c=>{try{c.resize()}catch(e){}}));
// ---- map
function shiftGeo(g,sh){const mv=c=>typeof c[0]==="number"?[c[0]+sh,c[1]]:c.map(mv);return{type:"FeatureCollection",features:g.features.map(f=>({type:"Feature",properties:f.properties,geometry:{type:f.geometry.type,coordinates:mv(f.geometry.coordinates)}}))}}
let WORLD=null;async function world(){if(WORLD)return WORLD;try{const t=await(await fetch("/static/vendor/world.topo.json")).json();WORLD=topojson.feature(t,t.objects.countries)}catch(e){WORLD={type:"FeatureCollection",features:[]}}return WORLD}
R.map=b=>{const el=h("div"),box=h("div",{class:"map",style:`height:${b.h||470}px`}),lg=h("div",{class:"lg"});el.append(box,lg);let M=null,grp=null,cur=b,landLayer=null;
 const draw=()=>{if(!M||!grp)return;grp.clearLayers();const isDk=document.documentElement.dataset.theme==="dark";const SH=[-360,0,360];cur.layers.forEach(L=>{if(L.type==="lines")L.lines.forEach(l=>{if(l.pts.length<2)return;SH.forEach(sh=>{const p=L2.polyline(l.pts.map(q=>[q[0],q[1]+sh]),{color:l.color||(isDk?"#8FA3D6":"#54668E"),weight:l.w||2,dashArray:l.dash||null,opacity:.9,lineJoin:"round",renderer:M._r});if(l.tip)p.bindTooltip(l.tip,{sticky:true});grp.addLayer(p)})});
   else if(L.type==="circles")L.items.forEach(c=>SH.forEach(sh=>{const k=L2.circle([c.lat,c.lon+sh],{radius:c.r_m,color:c.color||(isDk?"#ff7a7f":"#D9484D"),weight:1,fillOpacity:.18,renderer:M._r});if(c.tip)k.bindTooltip(c.tip);grp.addLayer(k)}));
   else if(L.type==="points")[...L.pts].sort((a,c)=>(a.z||0)-(c.z||0)).forEach(p=>SH.forEach(sh=>{const m=L2.circleMarker([p.lat,p.lon+sh],{radius:p.r||5,color:isDk?"#1A2140":"#ffffff",weight:1.2,fillColor:p.color||(isDk?"#8FA3D6":"#54668E"),fillOpacity:.95,renderer:M._r});if(p.tip)m.bindTooltip(p.tip,{sticky:true});const o=p.open||(cur.open?p.id:null)||p.id;if(o)m.on("click",()=>UI.openEntity(o));grp.addLayer(m)}))});
  lg.replaceChildren(...(cur.legend||[]).map(([t,c])=>h("span",null,h("i",{style:"background:"+c}),t)))};
 window.MAP_DRAW=()=>{if(M&&landLayer){M.removeLayer(landLayer);const isDk=document.documentElement.dataset.theme==="dark";world().then(w=>{landLayer=L2.layerGroup();[-360,0,360].forEach(sh=>L2.geoJSON(sh?shiftGeo(w,sh):w,{renderer:M._r,style:{color:isDk?"#3a4a78":"#b9b2a0",weight:.8,fillColor:isDk?"#27345a":"#f3efe6",fillOpacity:1},interactive:false}).addTo(landLayer));landLayer.addTo(M);if(grp)grp.bringToFront();draw()})}else{draw()}};
 const L2=L;const go=async()=>{M=L2.map(box,{zoomControl:true,worldCopyJump:true,attributionControl:false,minZoom:1,preferCanvas:true});M._r=L2.canvas({padding:.5});const isDk=document.documentElement.dataset.theme==="dark";const w=await world();
  landLayer=L2.layerGroup();[-360,0,360].forEach(sh=>L2.geoJSON(sh?shiftGeo(w,sh):w,{renderer:M._r,style:{color:isDk?"#3a4a78":"#b9b2a0",weight:.8,fillColor:isDk?"#27345a":"#f3efe6",fillOpacity:1},interactive:false}).addTo(landLayer));landLayer.addTo(M);grp=L2.layerGroup().addTo(M);
  const v=cur.view||{};if(v.bounds)M.fitBounds(v.bounds);else M.setView(v.center||[20,0],v.zoom||2);draw();setTimeout(()=>M.invalidateSize(),50)};
 lazy(box,go);
 return{el,update:nb=>{cur=nb;if(M&&grp)draw()}}};
// ---- forms
R.form=b=>{const el=h("div",{class:b.title||b.inline?"":""});const res=h("div",{class:"res"});const f=h("form",{class:"f"+(b.inline?" inline":"")});let ins={};
 b.fields.forEach(fl=>{const w=h("div",{class:"fld"+(fl.type==="textarea"||fl.type==="checks"||fl.type==="multi"?" wide":"")});if(fl.type!=="hidden")w.append(h("label",null,fl.label||fl.name));let i;
  if(fl.type==="select")i=h("select",{name:fl.name},...fl.options.map(o=>h("option",{value:o,selected:String(o)===String(fl.value)},o)));
  else if(fl.type==="multi"){i=h("select",{name:fl.name,multiple:true,size:5},...fl.options.map(o=>h("option",{value:o,selected:(fl.value||[]).includes(o)},o)))}
  else if(fl.type==="checks"){i=h("div",{class:"chk"},...fl.options.map(o=>h("label",null,h("input",{type:"checkbox",value:o,checked:(fl.value||[]).includes(o)}),o)));i.get=()=>[...i.querySelectorAll("input:checked")].map(x=>x.value)}
  else if(fl.type==="textarea")i=h("textarea",{name:fl.name,placeholder:fl.placeholder||""},fl.value||"");
  else if(fl.type==="range"){const v=h("span",{style:"color:#12a594"},fl.value);i=h("input",{type:"range",name:fl.name,min:fl.min,max:fl.max,step:fl.step||1,value:fl.value,oninput:e=>v.textContent=e.target.value});w.firstChild.append(" ",v)}
  else if(fl.type==="file")i=h("input",{type:"file",name:fl.name,accept:fl.accept||null});
  else if(fl.type==="hidden"){i=h("input",{type:"hidden",name:fl.name,value:fl.value});w.style.display="none"}
  else i=h("input",{type:fl.type==="number"?"number":fl.type==="date"?"date":fl.type==="password"?"password":"text",name:fl.name,value:fl.value==null?"":fl.value,min:fl.min,max:fl.max,step:fl.step||(fl.type==="number"?"any":null),placeholder:fl.placeholder||""});
  i.fl=fl;ins[fl.name]=i;w.append(i);f.append(w)});
 const btn=h("button",{class:"btn "+(b.tone||"primary"),type:"submit"},b.submit||"Submit");f.append(h("div",{class:"fld"},btn));
 f.addEventListener("submit",async e=>{e.preventDefault();const v={};let fd=null;for(const n in ins){const i=ins[n],fl=i.fl;if(fl.type==="file"){if(i.files[0]){fd=fd||new FormData();fd.append(n,i.files[0])}}else if(fl.type==="checks")v[n]=i.get();else if(fl.type==="multi")v[n]=[...i.selectedOptions].map(o=>o.value);else if(fl.type==="number"||fl.type==="range")v[n]=i.value===""?null:+i.value;else v[n]=i.value}
  if(b.url.startsWith("get:")){const q=new URLSearchParams();for(const n in v)if(v[n]!==""&&v[n]!=null)q.set(n,v[n]);window.open(b.url.slice(4)+"?"+q,"_blank");return}
  if(b.url.startsWith("page:")){const[,id,tab]=b.url.split(":");UI.go(id,tab||S.tab,v);return}
  btn.disabled=true;const t0=btn.textContent;btn.textContent="Working…";let r;
  if(fd){for(const n in v)fd.append(n,Array.isArray(v[n])?v[n].join(","):v[n]);r=await api(b.url,{method:"POST",body:fd})}else r=await api(b.url,{json:v});
  btn.disabled=false;btn.textContent=t0;toast(r.msg||(r.ok?"Done":"Failed"),!r.ok);res.replaceChildren();if(r.blocks){const hs=mountList(res,r.blocks,"res");}if(r.refresh)reloadPage(true)});
 if(b.title||b.sub){const c=h("div",{class:"card"},b.title?h("h3",null,b.title):null,b.sub?h("div",{class:"sub"},b.sub):null,f,res);el.append(c)}else el.append(f,res);return{el,update(){}}};
// ---- chat
async function sse(url,json,on){const r=await fetch(url,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(json)});if(!r.ok){on({ev:"final",text:"Error "+r.status});return}const rd=r.body.getReader(),dec=new TextDecoder();let buf="";for(;;){const{value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;while((i=buf.indexOf("\n\n"))>=0){const m=buf.slice(0,i);buf=buf.slice(i+2);if(m.startsWith("data: ")){try{on(JSON.parse(m.slice(6)))}catch(e){}}}}}
R.chat=b=>{let cid=null,hist=[],sid="s"+Math.random().toString(36).slice(2,10),qh=[],qi=-1;const el=h("div",{class:"card chat"}),msgs=h("div",{class:"msgs"});
 const inp=h("input",{placeholder:"Ask anything: the exact SQL engine answers first, then the agents, knowledge base and GPU model for open questions",autocomplete:"off",list:"cpl",onkeydown:e=>{if(e.key==="Enter"){send(inp.value)}else if(e.key==="ArrowUp"&&qh.length){qi=Math.min(qi+1,qh.length-1);inp.value=qh[qh.length-1-qi];e.preventDefault()}else if(e.key==="ArrowDown"){qi=Math.max(qi-1,-1);inp.value=qi<0?"":qh[qh.length-1-qi];e.preventDefault()}},oninput:()=>suggest()});
 const dl=h("datalist",{id:"cpl"});let st=null;
 const suggest=()=>{clearTimeout(st);st=setTimeout(async()=>{const v=inp.value.trim();if(v.length<2){dl.replaceChildren();return}const r=await api("/api/copilot/suggest?q="+encodeURIComponent(v));dl.replaceChildren(...(r.items||[]).map(x=>h("option",{value:x})))},160)};
 const lang=h("select",{class:"in",style:"width:auto",onchange:()=>{S.lang=lang.value;localStorage.setItem("lang",S.lang)}},...b.langs.map(l=>h("option",{value:l,selected:l===S.lang},l)));
 const hsel=h("select",{class:"in",style:"width:auto;max-width:260px",onchange:()=>{if(hsel.value)openChat(hsel.value)}},h("option",{value:""},"Previous chats…"));
 const listChats=async()=>{const r=await api("/api/chats");if(!r.chats)return;hsel.replaceChildren(h("option",{value:""},r.chats.length?`Previous chats (${r.chats.length})`:"No saved chats yet"),...r.chats.map(c=>h("option",{value:c.id,selected:c.id===cid},c.title+" · "+(c.ts||"").replace("T"," ").slice(5,16))));return r.chats};
 const chipRow=items=>h("div",{class:"filters",style:"margin:8px 0 0"},...items.map(e=>h("span",{class:"chip",onclick:()=>send(e)},e)));
 const tools=(m,q)=>{const row=h("div",{class:"st",style:"display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:6px"});
  const cp=h("a",{class:"lnk",style:"cursor:pointer",onclick:()=>{navigator.clipboard&&navigator.clipboard.writeText(m.text);cp.textContent="Copied"}},"Copy");row.append(cp);
  if(m.csv)row.append(h("a",{class:"lnk",href:"/api/copilot/csv?sid="+encodeURIComponent(m.sid||sid),download:"copilot_result.csv"},"Download CSV"));
  const fb=v=>async()=>{await api("/api/copilot/feedback",{json:{q:q||"",helpful:v}});up.remove();dn.remove();row.append(h("span",null,v?"Thanks, noted":"Noted, logged to improve"))};
  const up=h("a",{class:"lnk",style:"cursor:pointer",title:"Helpful",onclick:fb(true)},"👍"),dn=h("a",{class:"lnk",style:"cursor:pointer",title:"Not helpful",onclick:fb(false)},"👎");row.append(up,dn);return row};
 const sqlBox=sql=>sql?h("details",{class:"cites"},h("summary",null,"Show the exact query"),h("pre",{style:"white-space:pre-wrap;font-size:11px"},sql)):null;
 const enToggle=(m,o,host)=>{if(!m.en)return;const tg=h("a",{class:"lnk",style:"cursor:pointer;font-size:12px",onclick:()=>{const on=tg._e=!tg._e;o.innerHTML=md(on?m.en:m.text);tg.textContent=on?"Show "+(m.lang||"translation"):"Show English original"}},"Show English original");host.append(h("div",{class:"st"},"Translated with NLLB-200 ",tg))};
 const showMsg=(m,i)=>{if(m.role==="user"){msgs.append(h("div",{class:"m u"},m.text));return}const o=h("div",{class:"md"});o.innerHTML=md(m.text);const a=h("div",{class:"m a"},o);enToggle(m,o,a);const sb=sqlBox(m.sql);if(sb)a.append(sb);a.append(tools(m,(hist[i-1]||{}).text));msgs.append(a)};
 const welcome=()=>{if(hist.length)return;msgs.append(h("div",{class:"m a"},h("div",{class:"md"},h("b",null,"Hi, I am your operations copilot."),h("div",{class:"st",style:"margin-top:4px"},"Exact answers come from SQL (the query is shown). Open questions use the agents, the knowledge base and the GPU model. I understand typos, follow-ups and 37 languages. Pick one to start:")),chipRow(["Briefing","What can you do?",...b.examples.slice(0,3)])))};
 const openChat=async id=>{const r=await api("/api/chats/"+encodeURIComponent(id));if(!r.msgs)return;cid=id;hist=r.msgs;msgs.replaceChildren();hist.forEach(showMsg);msgs.lastChild&&msgs.lastChild.scrollIntoView({block:"nearest"});listChats()};
 const newChat=()=>{cid=null;hist=[];msgs.replaceChildren();hsel.value="";sid="s"+Math.random().toString(36).slice(2,10);welcome();inp.focus()};
 const delChat=async()=>{if(!cid||!confirm("Delete this chat?"))return;await api("/api/chats/"+encodeURIComponent(cid),{method:"DELETE"});newChat();listChats()};
 const saveChat=async()=>{const r=await api("/api/chats/save",{json:{id:cid,msgs:hist}});if(r.id){cid=r.id;listChats()}};
 listChats().then(cs=>{if(cs&&cs.length&&!hist.length)openChat(cs[0].id);else welcome()});
 const send=async q=>{q=q.trim();if(!q)return;inp.value="";dl.replaceChildren();qh.push(q);qi=-1;hist.push({role:"user",text:q});msgs.append(h("div",{class:"m u"},q));
  const a=h("div",{class:"m a"}),stg=h("div"),tr=h("div"),out=h("div",{class:"md"}),ch=h("div"),foot=h("div");a.append(stg,tr,out,ch,foot);msgs.append(a);let acc="",base="";const sc=()=>{msgs.lastChild.scrollIntoView({block:"nearest"})};
  await sse("/api/copilot",{q,lang:S.lang,sid},ev=>{
   if(ev.ev==="stage"){stg.append(h("div",{class:"st"},ev.text))}
   else if(ev.ev==="note")stg.append(h("div",{class:"st"},"✎ "+ev.text));
   else if(ev.ev==="cites"){const d=h("details",{class:"cites"},h("summary",null,`Sources (${ev.rows.length})`),...ev.rows.map(r=>h("div",{class:"st",title:r.text},h("b",null,`[${r.n}] `),`${r.title} · ${r.source} · ${r.why||r.score}`)));stg.append(d)}
   else if(ev.ev==="trace"){tr.replaceChildren(h("div",{class:"tbl",style:"margin:6px 0"},h("table",null,h("tbody",null,...ev.rows.map(r=>h("tr",null,h("td",null,r.agent),h("td",null,h("span",{class:"pill",style:`color:${tone(r.risk)};border-color:${tone(r.risk)}55`},r.risk)),h("td",{style:"white-space:normal"},r.finding)))))))}
   else if(ev.ev==="partial"){base=ev.text;out.innerHTML=md(base)}
   else if(ev.ev==="draft"){if(!acc&&!base)out.innerHTML=md(ev.text)}
   else if(ev.ev==="tok"){acc+=ev.text;out.innerHTML=md(base?base+"\n\n"+acc:acc)}
   else if(ev.ev==="layers"){const f=(ok,t,tip)=>h("span",{class:"chip",style:"cursor:default;margin-right:4px;"+(ok?"":"opacity:.55"),title:tip||""},(ok?"✓ ":"✗ ")+t);stg.append(h("div",{class:"filters",style:"margin:4px 0"},f(ev.sql,"SQL"),f(ev.agents>0,"Agents"+(ev.agents?" "+ev.agents:""),"Findings of the latest agent cycle"),f(ev.rag>0||ev.kb_hit,"RAG"+(ev.rag?" "+ev.rag:""),ev.drive?"Google Drive knowledge connected":"Google Drive not mounted: only the built-in knowledge pack"),f(ev.llm,"LLM",ev.llm?"":"LLM state: "+ev.llm_state)))}
   else if(ev.ev==="chart"){const c=R.chart(ev.block);ch.append(c.el||c)}
   else if(ev.ev==="final"){out.innerHTML=md(ev.text);const m={role:"assistant",text:ev.text,en:ev.en,lang:ev.lang,sql:ev.sql,csv:ev.csv,sid};hist.push(m);saveChat();enToggle(m,out,stg);const sb=sqlBox(ev.sql);if(sb)foot.append(sb);foot.append(h("div",{class:"st"},`${ev.rows>0?ev.rows+" rows · ":""}done in ${(ev.ms/1000).toFixed(1)}s`+(ev.tok_s?` · ${ev.tok_s} tok/s`:"")),tools(m,q));if(ev.sugg&&ev.sugg.length)foot.append(chipRow(ev.sugg))}
   sc()})};
 el.append(h("div",{style:"display:flex;gap:8px;align-items:center;flex-wrap:wrap"},h("button",{class:"btn sm",onclick:newChat},"+ New chat"),hsel,h("button",{class:"btn sm ghost",onclick:delChat,title:"Delete this chat"},"Delete"),h("b",{style:"margin-left:8px"},"Answer language"),lang,h("span",{class:"sub",style:"margin:0"},"NLLB-200 translates in and out · ↑ recalls your last questions")),msgs,h("div",{class:"cin"},inp,dl,(()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;const VL={Hindi:"hi-IN",Tamil:"ta-IN",Telugu:"te-IN",Kannada:"kn-IN",Malayalam:"ml-IN",Bengali:"bn-IN",Gujarati:"gu-IN",Marathi:"mr-IN",Punjabi:"pa-IN",Urdu:"ur-IN",Arabic:"ar-SA",French:"fr-FR",German:"de-DE",Spanish:"es-ES",Portuguese:"pt-PT",Chinese:"zh-CN",Japanese:"ja-JP",Korean:"ko-KR",Russian:"ru-RU",Indonesian:"id-ID",Turkish:"tr-TR",Italian:"it-IT",Dutch:"nl-NL",Thai:"th-TH",Vietnamese:"vi-VN"};let rec=null;const mic=h("button",{class:"btn",title:"Speak your question (browser speech recognition)",onclick:()=>{if(rec){rec.stop();return}rec=new SR();const k=Object.keys(VL).find(x=>S.lang.startsWith(x));rec.lang=k?VL[k]:"en-IN";rec.interimResults=true;rec.onresult=e=>{inp.value=[...e.results].map(r=>r[0].transcript).join(" ")};rec.onend=()=>{rec=null;mic.textContent="🎤";if(inp.value.trim())send(inp.value)};mic.textContent="⏺";try{rec.start()}catch(e){rec=null;mic.textContent="🎤"}}},"🎤");return mic})(),h("button",{class:"btn primary",onclick:()=>send(inp.value)},"Ask")));return{el,update(){}}};


// ---------------------------------------------------------------- shell
// const UI={};
UI.logout=async()=>{try{await Promise.race([api("/api/logout",{json:{}}),new Promise(r=>setTimeout(r,2500))])}catch(e){}try{localStorage.clear();sessionStorage.clear()}catch(e){}S.me=null;location.replace(location.pathname)};
UI.openEntity=async id=>{if(!id)return;$("#dt").textContent=id;$("#db").replaceChildren(h("div",{class:"boot"},h("div",{class:"spin"}),"Loading…"));$("#drawer").classList.add("on");const d=await api("/api/detail/"+encodeURIComponent(id));if(d.title===undefined){$("#db").replaceChildren(h("div",{class:"callout warn"},d.msg||"Not available"));return}$("#dt").textContent=d.title||id;$("#db").replaceChildren();mountList($("#db"),d.blocks||[],"d");translateUI($("#db"))};
UI.closeDrawer=()=>$("#drawer").classList.remove("on");
UI.go=(id,tab,params)=>{S.page=id;S.tab=tab||null;S.params=params||{};history.replaceState(null,"","#"+id+(S.tab?":"+S.tab:""));loadPage(false);renderNav()};
async function loadPage(silent){const seq=++S.seq;clearTimeout(S.timer);const q=new URLSearchParams();if(S.tab)q.set("tab",S.tab);if(Object.keys(S.params).length)q.set("p",JSON.stringify(S.params));
 if(!silent){S.tree=null;$("#blocks").replaceChildren(h("div",{class:"boot"},h("div",{class:"spin"}),"Loading…"))}
 const t=performance.now();const d=await api(`/api/page/${S.page}?`+q);if(seq!==S.seq)return;
 if(d.blocks===undefined){$("#blocks").replaceChildren(h("div",{class:"callout error"},d.msg||"Could not load"));return}
 S.ms=Math.round(performance.now()-t);$("#ttl").textContent=d.title;$("#sub").textContent=d.sub||"";document.title=d.title+" · "+S.me.name;
 const tabs=$("#tabs");tabs.replaceChildren(...(d.tabs||[]).map(x=>h("b",{class:(S.tab||d.tabs[0].id)===x.id?"on":"",onclick:()=>{S.params={};UI.go(S.page,x.id)}},x.label)));tabs.style.display=d.tabs?"":"none";
 $("#acts").replaceChildren(...(d.actions||[]).map(a=>h("button",{class:"btn "+(a.tone||"primary"),onclick:async e=>{e.target.disabled=true;const r=await api(a.url,{json:{}});toast(r.msg,!r.ok);e.target.disabled=false;reloadPage(true)}},a.label)));
 const box=$("#blocks");const focus=document.activeElement&&box.contains(document.activeElement)&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName);
 if(!S.tree||silent===false||!S.tree.ok){box.replaceChildren();S.tree={hs:mountList(box,d.blocks,"p"),ok:1,id:S.page,tab:S.tab};translateUI(box)}else S.tree.hs=updList(box,S.tree.hs,d.blocks,"p");
 S.live=d.live||0;sched()}
function sched(){clearTimeout(S.timer);if(S.live&&S.lang==="English"||S.live&&true)S.timer=setTimeout(()=>{if(!document.hidden)loadPage(true);else sched()},S.live*1000)}
function reloadPage(soft){loadPage(!!soft)}
async function translateUI(root){if(S.lang==="English")return;const nodes=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=n.nodeValue.trim();if(t.length>2&&/[A-Za-z]{3}/.test(t)&&!n.parentElement.closest("script,style,pre,code,.m.u,.mono,.noTr,input,select,option")&&!n._tr&&!(n.parentElement.closest("td")&&t.split(/\s+/).length<4)&&!/^[A-Z]{2,6}-?[A-Z]?\d+$/.test(t))nodes.push(n)}
 const list=nodes.slice(0,300);if(!list.length)return;const r=await api("/api/translate_batch",{json:{texts:list.map(n=>n.nodeValue.trim()),lang:S.lang}});if(r.out)list.forEach((n,i)=>{if(r.out[i]){n.nodeValue=r.out[i];n._tr=1}})}
const GROUPS=[["Assistant",["copilot","approvals"]],["Agents",["workforce","outlets","inventory","marketing","sentiment","audit","route","quotes","carriers","weather","margin","customs"]],["Insights",["twin","reports","notifications"]],["Platform",["feeds","admin","profile"]]];
function renderNav(){const nav=$("#nav");if(!nav)return;const items=[];const used=new Set();const mk=m=>h("div",{class:"nav"+(m.id===S.page?" on":"")+(m.id==="command"?" cmd":""),"data-id":m.id,onclick:()=>UI.go(m.id)},icon(m.icon),h("span",null,m.label.replace(/^Agent \d+ · /,"")),h("em",{class:"bd",style:"display:none"}));
 GROUPS.forEach(([g,ids])=>{const ms=S.me.menu.filter(m=>ids.includes(m.id));if(!ms.length)return;items.push(h("div",{class:"ngrp"},g));ms.forEach(m=>{used.add(m.id);items.push(mk(m))})});
 S.me.menu.filter(m=>!used.has(m.id)&&m.id!=="command").forEach(m=>items.push(mk(m)));const c=S.me.menu.find(m=>m.id==="command");if(c)items.push(mk(c));
 nav.replaceChildren(...items);updBadges()}
// ---- command palette (Ctrl/Cmd+K): pages, entities, ask the copilot
UI.palette=()=>{if($(".kpal"))return;let sel=0,rows=[];const inp=h("input",{placeholder:"Jump to a page, open an entity (e.g. OUT-007, QTE-0012, SHP-…), or ask the Copilot…"}),lst=h("div",{class:"lst"}),ov=h("div",{class:"kpal",onclick:e=>{if(e.target===ov)close()}},h("div",null,inp,lst));
 const close=()=>{ov.remove();document.removeEventListener("keydown",kd,true)};
 const build=()=>{const q=inp.value.trim(),ql=q.toLowerCase();rows=[];S.me.menu.filter(m=>!ql||m.label.toLowerCase().includes(ql)||m.id.includes(ql)).forEach(m=>rows.push({g:"Pages",t:m.label.replace(/^Agent \d+ · /,""),s:"go to",f:()=>UI.go(m.id)}));
  if(/^[A-Za-z]{2,5}-?[A-Za-z]?\d+$/.test(q))rows.unshift({g:"Open",t:q.toUpperCase(),s:"entity",f:()=>UI.openEntity(q.toUpperCase())});
  if(q.length>2)rows.push({g:"Ask",t:"Ask the Copilot: "+q,s:"agents + RAG",f:()=>{UI.go("copilot");setTimeout(()=>{const i=document.querySelector(".cin input");if(i){i.value=q;i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"}))}},700)}});
  rows.push({g:"Account",t:"Sign out",s:"",f:()=>UI.logout()});if(sel>=rows.length)sel=rows.length-1;
  let last="";lst.replaceChildren(...rows.flatMap((r,i)=>{const e=[];if(r.g!==last){last=r.g;e.push(h("div",{class:"gl"},r.g))}e.push(h("div",{class:"it"+(i===sel?" on":""),onclick:()=>{close();r.f()}},r.t,h("small",null,r.s)));return e}))};
 const kd=e=>{if(e.key==="Escape"){close()}else if(e.key==="ArrowDown"){sel=Math.min(rows.length-1,sel+1);build();e.preventDefault()}else if(e.key==="ArrowUp"){sel=Math.max(0,sel-1);build();e.preventDefault()}else if(e.key==="Enter"&&document.activeElement===inp){const r=rows[sel];if(r){close();r.f()}}};
 document.addEventListener("keydown",kd,true);inp.addEventListener("input",()=>{sel=0;build()});document.body.append(ov);build();inp.focus()};
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&S.me){e.preventDefault();UI.palette()}});
function updBadges(){const p=S.pulse;if(!p)return;const cc=$('.nav[data-id="command"] .bd');if(cc){const n=p.critical;cc.style.display=n?"":"none";cc.textContent=n;cc.className="bd"}const ap=$('.nav[data-id="approvals"] .bd');if(ap){const n=p.proposed;ap.style.display=n?"":"none";ap.textContent=n;ap.className="bd a"}
 const g=p.gpu||{};const gE=$("#gpu"),hE=$("#hl"),wE=$("#warn");if(gE)gE.innerHTML=`<span class="dot ${g.cuda?"g":"r"}"></span>${g.cuda?esc(g.name||"GPU")+" · "+g.used+"/"+g.total+" GB":"NO GPU"} · LLM ${g.llm==="downloading"?"downloading "+(g.llm_done||0)+"/"+(g.llm_total||"?")+" GB":g.llm} · NLLB ${g.nllb}${g.tok_s?" · "+g.tok_s+" tok/s":""}`;
 if(hE)hE.innerHTML=`<span class="dot g live"></span>live · health ${p.health==null?"–":Math.round(p.health)} · open ${p.open} · crit ${p.critical} · cycle ${p.cycles}`;if(wE)wE.style.display=g.cuda?"none":"";if(hE&&!p.worker_alive)hE.innerHTML+=' · <b style="color:#e5484d">worker down</b>'}
function openStream(){if(S.es)S.es.close();const es=new EventSource("/api/stream");S.es=es;es.onmessage=e=>{const p=JSON.parse(e.data);if(p.error)return;const old=S.pulse;S.pulse=p;updBadges();if(old&&p.dec!==old.dec&&S.live)loadPage(true)};es.onerror=()=>{}}

// ---------------------------------------------------------------- IST clock (#ist in the header bar, ticks every second)
const IST_FMT=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
function tickIST(){const e=document.getElementById("ist");if(e)e.textContent=IST_FMT.format(new Date())+" IST"}
setInterval(tickIST,1000);




// ---------------------------------------------------------------- Milestone 2 Auth Views

// ---------------------------------------------------------------- password rules & auth helpers
const PW_RULES=[["8+ characters",p=>p.length>=8],["Uppercase",p=>/[A-Z]/.test(p)],["Lowercase",p=>/[a-z]/.test(p)],["Number",p=>/\d/.test(p)],["Special",p=>/[^A-Za-z0-9]/.test(p)]];
const pwScore=p=>PW_RULES.filter(r=>r[1](p||"")).length;
function pwMeter(inputEl){const bars=[0,1,2,3].map(()=>h("i")),box=h("div",{class:"meter"},bars),chips=PW_RULES.map(r=>h("span",null,r[0])),rules=h("div",{class:"rules"},chips);
 const up=()=>{const p=inputEl.value,s=pwScore(p),lvl=s<=2?1:s===3?2:s===4?3:4;bars.forEach((b,i)=>{b.className=p&&i<lvl?"on"+lvl:""});chips.forEach((c,i)=>{c.className=PW_RULES[i][1](p)?"ok":""})};inputEl.addEventListener("input",up);up();return h("div",null,box,rules)}
const validEmail=e=>{if(!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(e))return false;const[l,d]=e.split("@"),i=d.lastIndexOf("."),host=d.slice(0,i),tld=d.slice(i+1),n=s=>(s.match(/[A-Za-z]/g)||[]).length;return n(l)>=2&&n(host)>=2&&tld.length>=2};
function field(label,input,hint){const w=h("div",{class:"afld"},h("label",null,label),input.nodeType&&input.classList.contains("iw")?input:h("div",{class:"iw"},input));if(hint)w.append(h("div",{class:"hint"},hint));return w}
function passField(label,id,ph){const inp=h("input",{type:"password",id,placeholder:ph||"",autocomplete:"off"}),eye=h("button",{type:"button",class:"eye",onclick:()=>{const s=inp.type==="password";inp.type=s?"text":"password";eye.textContent=s?"Hide":"Show"}},"Show");return{inp,el:h("div",{class:"afld"},h("label",null,label),h("div",{class:"iw"},inp,eye))}}
const msgBox=()=>{const b=h("div",{style:"display:none"});b.show=(t,k)=>{b.className="amsg "+(k||"err");b.textContent=t;b.style.display=""};b.hide=()=>{b.style.display="none"};return b};
async function busy(btn,label,fn){const old=btn.textContent;btn.disabled=true;btn.textContent=label;try{return await fn()}finally{btn.disabled=false;btn.textContent=old}}

function renderAuth(mode,note){const app=$("#app");mode=mode||"login";const pub=S.pub||{};let card;
 const seg=()=>h("div",{class:"seg"},h("b",{class:mode==="login"?"on":"",onclick:()=>renderAuth("login")},"Sign in"),h("b",{class:mode==="signup"?"on":"",onclick:()=>renderAuth("signup")},"Sign up"));
 const msg=msgBox();if(note)msg.show(note.t,note.k);else if(S.authMsg){msg.show(S.authMsg,"info");S.authMsg=null}
 if(mode==="login"){
  const id=h("input",{type:"text",placeholder:"Username or email",autocomplete:"username"});
  const pw=passField("Password","lp","Your password");
  const btn=h("button",{class:"abtn",type:"submit"},"Sign in");
  const go=async e=>{
   e&&e.preventDefault();msg.hide();
   if(!id.value.trim()||!pw.inp.value)return msg.show("Please fill in all fields.");
   await busy(btn,"Signing in…",async()=>{
    const r=await api("/api/auth/login",{json:{identifier:id.value.trim(),password:pw.inp.value}});
    if(r.token){TOKEN.set(r.token);S.me=null;render()}
    else{msg.show(r.msg||"Sign in failed.","err")}
   });
  };
  card=h("form",{onsubmit:go},seg(),h("h1",null,"Welcome back"),
   h("p",{class:"lead"},"Sign in with your account credentials. Your assigned access is loaded automatically."),
   msg,field("Username or email",id),pw.el,
   h("div",{class:"arow"},h("span",{class:"hint"},"Accounts lock after 5 wrong passwords."),
    h("button",{type:"button",class:"alink",onclick:()=>renderAuth("forgot")},"Forgot password?")),btn);
  if(S.prefill){id.value=S.prefill;S.prefill=null}
  setTimeout(()=>(id.value?pw.inp:id).focus(),50)}
 else if(mode==="signup"){const un=h("input",{type:"text",placeholder:"letters, numbers, underscore",autocomplete:"username",maxlength:30}),em=h("input",{type:"email",placeholder:"name@company.com",autocomplete:"email"}),pw=passField("Password","sp","Create a strong password"),cp=passField("Confirm password","sc","Repeat the password"),
   q=h("select",null,(pub.questions||[]).map(x=>h("option",{value:x},x))),an=h("input",{type:"text",placeholder:"Your answer (used to reset your password)",autocomplete:"off"}),btn=h("button",{class:"abtn",type:"submit"},"Create account");
  const go=async e=>{e.preventDefault();msg.hide();const u=un.value.trim(),m=em.value.trim().toLowerCase();
   if(!u||!m||!pw.inp.value||!cp.inp.value||!an.value.trim())return msg.show("All fields are mandatory.");if(!/^[A-Za-z0-9_]{3,30}$/.test(u))return msg.show("Username must be 3-30 characters: letters, numbers or underscore only.");
   if(!validEmail(m))return msg.show("Enter a valid email (at least 2 letters before @, between @ and the dot, and after the dot).");const bad=PW_RULES.find(r=>!r[1](pw.inp.value));if(bad)return msg.show("Password rule missing: "+bad[0]+".");if(pw.inp.value!==cp.inp.value)return msg.show("Password and Confirm Password do not match.");
   await busy(btn,"Creating account…",async()=>{const r=await api("/api/auth/signup",{json:{username:u,email:m,password:pw.inp.value,confirm:cp.inp.value,question:q.value,answer:an.value.trim()}});if(r.ok){localStorage.setItem("fq_role","Customer");S.prefill=u;renderAuth("login",{t:r.msg+" Customer is selected for you: enter your password.",k:"ok"})}else msg.show(r.msg||"Sign up failed.")})};
  card=h("form",{onsubmit:go},seg(),h("h1",null,"Create your account"),h("p",{class:"lead"},"Self-registered accounts are Customers. An administrator can give you another role later."),msg,field("Username",un),field("Email",em),pw.el,pwMeter(pw.inp),h("div",{style:"height:12px"}),cp.el,field("Security question",q),field("Security answer",an),btn)}
 else{let method="otp",step=1,email="",uname="",question="";const draw=()=>{const m2=msgBox(),box=h("div");
   const tabs=h("div",{class:"seg"},h("b",{class:method==="otp"?"on":"",onclick:()=>{method="otp";step=1;draw()}},"Email code"),h("b",{class:method==="question"?"on":"",onclick:()=>{method="question";step=1;draw()}},"Security question"));
   const back=h("div",{style:"margin-top:14px;text-align:center"},h("button",{type:"button",class:"alink",onclick:()=>renderAuth("login")},"← Back to sign in"));
   const head=[tabs,h("h1",null,"Reset your password"),h("p",{class:"lead"},step===1?(method==="otp"?"We will e-mail you a 6-digit code.":"Answer your security question to continue."):"Choose a new password."),m2];
   const np=passField("New password","np","New password"),nc=passField("Confirm new password","nc","Repeat the new password");
   if(method==="otp"&&step===1){const em=h("input",{type:"email",placeholder:"name@company.com"}),btn=h("button",{class:"abtn",type:"submit"},"Send code");if(pub.email_enabled===false)m2.show("E-mail sending is not configured on this server. Use the security question instead.","info");
    box.append(h("form",{onsubmit:async e=>{e.preventDefault();m2.hide();if(!validEmail(em.value.trim()))return m2.show("Enter a valid email address.");email=em.value.trim().toLowerCase();await busy(btn,"Sending…",async()=>{const r=await api("/api/auth/forgot",{json:{email}});if(r.ok){step=2;draw();setTimeout(()=>{const x=$(".auth-card .amsg");},0)}else m2.show(r.msg)})}},...head,field("Registered email",em),btn,back));}
   else if(method==="otp"){const code=h("input",{type:"text",inputmode:"numeric",maxlength:6,placeholder:"6-digit code",style:"letter-spacing:6px;font-weight:700;text-align:center"}),btn=h("button",{class:"abtn",type:"submit"},"Reset password");m2.show("If this email is registered, a 6-digit code was sent. It is valid for 5 minutes.","info");
    box.append(h("form",{onsubmit:async e=>{e.preventDefault();m2.hide();if(!/^\d{6}$/.test(code.value.trim()))return m2.show("Please enter the 6-digit code.");const bad=PW_RULES.find(r=>!r[1](np.inp.value));if(bad)return m2.show("Password rule missing: "+bad[0]+".");if(np.inp.value!==nc.inp.value)return m2.show("Password and Confirm Password do not match.");
     await busy(btn,"Resetting…",async()=>{const r=await api("/api/auth/reset",{json:{method:"otp",email,code:code.value.trim(),password:np.inp.value,confirm:nc.inp.value}});if(r.ok)renderAuth("login",{t:r.msg,k:"ok"});else m2.show(r.msg)})}},...head,field("Verification code",code),np.el,pwMeter(np.inp),h("div",{style:"height:12px"}),nc.el,btn,back))}
   else if(step===1){const un=h("input",{type:"text",placeholder:"Your username"}),btn=h("button",{class:"abtn",type:"submit"},"Continue");
    box.append(h("form",{onsubmit:async e=>{e.preventDefault();m2.hide();if(!un.value.trim())return m2.show("Please enter your username.");uname=un.value.trim();await busy(btn,"Checking…",async()=>{const r=await api("/api/auth/question",{json:{username:uname}});if(r.ok){question=r.question;step=2;draw()}else m2.show(r.msg)})}},...head,field("Username",un),btn,back))}
   else{const an=h("input",{type:"text",placeholder:"Your answer",autocomplete:"off"}),btn=h("button",{class:"abtn",type:"submit"},"Reset password");
    box.append(h("form",{onsubmit:async e=>{e.preventDefault();m2.hide();if(!an.value.trim())return m2.show("Please enter your answer.");const bad=PW_RULES.find(r=>!r[1](np.inp.value));if(bad)return m2.show("Password rule missing: "+bad[0]+".");if(np.inp.value!==nc.inp.value)return m2.show("Password and Confirm Password do not match.");
     await busy(btn,"Resetting…",async()=>{const r=await api("/api/auth/reset",{json:{method:"question",username:uname,answer:an.value.trim(),password:np.inp.value,confirm:nc.inp.value}});if(r.ok)renderAuth("login",{t:r.msg,k:"ok"});else m2.show(r.msg)})}},...head,h("div",{class:"amsg info"},question),field("Your answer",an),np.el,pwMeter(np.inp),h("div",{style:"height:12px"}),nc.el,btn,back))}
   card.replaceChildren(box)};card=h("div");draw()}
 const feat=(i,t)=>h("div",{class:"feat"},h("i",null,i),t);
 app.replaceChildren(h("div",{class:"auth-shell"},h("div",{class:"orb o1"}),h("div",{class:"orb o2"}),h("div",{class:"orb o3"}),
  h("div",{class:"auth-top"},h("div",{class:"brand"},h("i",null,icon("radar")),h("div",null,"FreightQuote AI",h("small",null,"Infosys Springboard Internship 7.0 · Batch 4"))),h("label",{class:"theme-sw",onclick:()=>{THEME.toggle();renderAuth(mode)}},h("span",null,THEME.get()==="dark"?"Dark":"Light"),h("i"))),
  h("div",{class:"auth-grid"},
   h("div",{class:"hero-l"},h("span",{class:"tag"},"MILESTONE 2 · MULTI-USER PLATFORM"),h("h2",null,"Freight quotes, routes and risk. One secure workspace for every role."),h("p",null,"Six AI agents price spot quotes, rank carriers, watch the weather and clear customs. Sign in to see exactly what your role is allowed to do."),
    h("div",{class:"promo"},h("img",{src:"/static/promo.webp",alt:"Infosys Springboard",onerror:e=>e.target.parentElement.style.display="none"})),
    h("div",{class:"feats"},feat("🔐","JWT sessions · bcrypt hashing"),feat("🛡️","Role-based access control"),feat("🤖","SQL-exact AI Copilot"),feat("⛈️","Live weather and customs checks"))),
   h("div",{class:"auth-card"},card)),
  h("div",{class:"auth-foot"},"Secrets live in Colab Secrets · passwords are never stored in plain text")))}



function renderForceChange(){const app=$("#app"),u=S.me.user,msg=msgBox(),cur=passField("Temporary password","fc0","The password your administrator gave you"),np=passField("New password","fc1","Create a strong password"),cf=passField("Confirm new password","fc2","Repeat the new password"),btn=h("button",{class:"abtn",type:"submit"},"Save and continue");
 const go=async e=>{e.preventDefault();msg.hide();if(!cur.inp.value||!np.inp.value||!cf.inp.value)return msg.show("All fields are mandatory.");const bad=PW_RULES.find(r=>!r[1](np.inp.value));if(bad)return msg.show("Password rule missing: "+bad[0]+".");if(np.inp.value!==cf.inp.value)return msg.show("Password and Confirm Password do not match.");
  await busy(btn,"Saving…",async()=>{const r=await api("/api/profile/password",{json:{current:cur.inp.value,password:np.inp.value,confirm:cf.inp.value}});if(r.ok){if(r.token)TOKEN.set(r.token);S.me=null;toast("Password updated. Welcome!");render()}else msg.show(r.msg)})};
 app.replaceChildren(h("div",{class:"auth-shell"},h("div",{class:"auth-grid"},h("div",{class:"hero-l"},h("span",{class:"tag"},"ONE QUICK STEP"),h("h2",null,"Choose your own password"),h("p",null,"Your administrator gave you a temporary password. Set a new one that only you know. You will then reach your workspace."),h("div",{class:"feats"},feat("🔐","Stored as a bcrypt hash"),feat("🛡️","Same rules as sign-up"))),
  h("div",{class:"auth-card"},h("form",{onsubmit:go},h("h1",null,"Welcome, "+u.username),h("p",{class:"lead"},"Set a new password to continue."),msg,cur.el,np.el,pwMeter(np.inp),h("div",{style:"height:12px"}),cf.el,btn,h("div",{style:"margin-top:14px;text-align:center"},h("button",{type:"button",class:"alink",onclick:signOut},"Sign out")))))))}


const PAGE_IDS = ["dashboard", "copilot", "route", "quotes", "carriers", "weather", "margin", "customs", "runagents", "twin", "approvals", "tickets", "feeds", "reports", "profile", "admin"];

function renderShellUser(){const b=$("#sbuser");if(!b||!S.me)return;const u=S.me.user;
 b.replaceChildren(avEl(u,"av"),h("div",null,h("b",null,u.username),h("span",null,u.role)));}

async function signOut(){if(S.es){S.es.close();S.es=null}clearTimeout(S.timer);clearInterval(S.hb);
 try{await api("/api/auth/logout",{json:{}})}catch(e){}
 TOKEN.clear();S.me=null;S.pulse=null;history.replaceState(null,"",location.pathname);render();}

async function render(){const app=$("#app");if(S.es){S.es.close();S.es=null}THEME.apply();clearInterval(S.hb);
 let pub=await api("/api/public");
 if(pub.status&&pub.status>=500||pub.ok===false&&!pub.questions){
  app.replaceChildren(h("div",{class:"auth-shell"},h("div",{class:"auth-card",style:"margin-top:15vh;max-width:460px;text-align:center"},h("div",{class:"spin"}),h("h3",null,"The server is starting"),h("p",{class:"sub"},"This takes a few seconds. Retrying automatically…"))));
  await sleep(2500);return render();
 }
 S.pub=pub;
 const tk=TOKEN.get();
 if(tk&&!S.me){const m=await api("/api/me");if(m.user)S.me=m;else{TOKEN.clear();if(m.msg&&m.status===401&&!S.authMsg)S.authMsg=m.msg}}
 if(!S.me){renderAuth("login");return}
 if(S.me.user.must_change){renderForceChange();return}
 S.hb=setInterval(()=>{if(!document.hidden&&TOKEN.get()&&S.me)api("/api/ping")},60000);
 const u=S.me.user;
 app.replaceChildren(h("div",{class:"side"},h("div",{class:"brand"},h("i",null,icon("radar")),h("div",null,S.me.name,h("small",null,u.role+" · "+u.username))),
   h("div",{class:"ksearch",onclick:()=>UI.palette()},"Search or ask…",h("kbd",null,"Ctrl K")),h("div",{id:"nav"}),h("div",{class:"sp"}),
   h("div",{class:"sbfoot"},h("div",{class:"sbuser",id:"sbuser",onclick:()=>UI.go("profile")}),h("div",{class:"sbtools"},h("button",{class:"btn sm",onclick:()=>THEME.toggle()},THEME.get()==="dark"?"☀ Light":"☾ Dark"),h("button",{class:"btn sm",onclick:signOut},"Sign out")))),
  h("div",{class:"main"},h("div",{id:"warn",class:"warnbar",style:"display:none"},"No CUDA GPU detected: models run on CPU and will be slow. In Colab choose Runtime → Change runtime type → T4 GPU, then restart."),
   h("div",{class:"top"},h("div",null,h("h1",{id:"ttl"}),h("div",{class:"sub",id:"sub"})),h("div",{class:"sp"}),h("div",{id:"acts",style:"display:flex;gap:8px"}),h("span",{class:"chip",id:"hl"},"connecting…"),h("span",{class:"chip hide-m",id:"gpu"}),h("span",{class:"chip hide-m",id:"ist",title:"India Standard Time"},"IST …"),
    h("span",{class:"chip hide-m"},h("span",{class:"rolebadge "+u.role.split(" ")[0],style:"padding:0 8px"},u.role)),h("button",{class:"btn sm hamb",onclick:()=>THEME.toggle()},"◐"),h("button",{class:"btn sm hamb",onclick:signOut},"Sign out")),
   h("div",{class:"content"},h("div",{class:"tabs",id:"tabs"}),h("div",{id:"pg"},h("div",{class:"blocks",id:"blocks"})))));
 renderShellUser();renderNav();tickIST();
 const hs=(location.hash||"").slice(1).split(":");
 const inMenu=S.me.menu.find(m=>m.id===hs[0]);
 S.page=inMenu?hs[0]:(PAGE_IDS.includes(hs[0])?hs[0]:S.me.menu[0].id);S.tab=hs[1]||null;S.params={};
 loadPage(false);openStream();api("/api/pulse").then(p=>{if(!p.error){S.pulse=p;updBadges()}});}

window.UI=UI;
window.addEventListener("hashchange",()=>{if(S.me){const id=(location.hash||"").slice(1).split(":")[0];if(id&&id!==S.page&&PAGE_IDS.includes(id)){S.page=id;S.tab=null;S.params={};loadPage(false);renderNav()}}});

window.render = render;
if(typeof document !== "undefined" && document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",()=>{ render().catch(e=>console.error("render error:",e)); });
} else {
  render().catch(e=>console.error("render error:",e));
}
