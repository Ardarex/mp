const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const config = window.KREO_CONFIG || {};
let supabase = null;
if (window.supabase?.createClient && config.SUPABASE_URL && config.SUPABASE_ANON_KEY &&
    !config.SUPABASE_URL.includes("YOUR-") && !config.SUPABASE_ANON_KEY.includes("YOUR_")) {
  supabase = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
}
$("#year").textContent = new Date().getFullYear();
$("#mobileMenu").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$('#mainNav a').forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));

const translations = {
 sk:{navCreators:"Tvorcovia",navOrganizers:"Organizátori",navEvents:"Podujatia",navPricing:"Cenník",login:"Prihlásiť sa",join:"Pridať sa",eyebrow:"JEDNA PLATFORMA. NEKONEČNÉ MOŽNOSTI.",heroTitle:"Šikovné ruky.<br><em>Veľké príležitosti.</em>",heroLead:"Miesto, kde sa stretávajú tvorcovia, organizátori, food trucky a ľudia, ktorí hľadajú niečo výnimočné.",heroCta:"Začať s KREO",howItWorks:"Ako to funguje",heroProof:"Tvorcovia. Organizátori. Gastro. Na jednom mieste.",ecosystemTitle:"Tvoje miesto.<br><em>Tvoje príležitosti.</em>",ecosystemText:"Či tvoríš, organizuješ, predávaš alebo hľadáš zážitky, KREO ti pomôže spojiť sa s tými správnymi ľuďmi.",creatorsTitle:"Tvorcovia",creatorsText:"Pre remeselníkov, handmade značky, umelcov a kreatívnych profesionálov.",organizersTitle:"Organizátori",organizersText:"Nájdi dodávateľov, vystavovateľov a partnerov pre svoje podujatia.",eventsTitle:"Podujatia",eventsText:"Objavuj trhy, festivaly, pop-upy a lokálne zážitky.",marketTitle:"Dobré veci si<br><em>nájdu svojich ľudí.</em>",marketText:"Priestor na prezentáciu tvorby, ponúk, služieb a spoluprác. Vytvor si profil a ukáž, čo robíš.",pricingTitle:"Rásť môže<br><em>každý.</em>",pricingText:"Vyber si plán podľa toho, kde sa práve nachádzaš. Ceny sú mesačné."},
 cs:{navCreators:"Tvůrci",navOrganizers:"Organizátoři",navEvents:"Akce",navPricing:"Ceník",login:"Přihlásit se",join:"Přidat se",eyebrow:"JEDNA PLATFORMA. NEKONEČNÉ MOŽNOSTI.",heroTitle:"Šikovné ruce.<br><em>Velké příležitosti.</em>",heroLead:"Místo, kde se potkávají tvůrci, organizátoři, food trucky a lidé, kteří hledají něco výjimečného.",heroCta:"Začít s KREO",howItWorks:"Jak to funguje",heroProof:"Tvůrci. Organizátoři. Gastro. Na jednom místě.",ecosystemTitle:"Tvoje místo.<br><em>Tvoje příležitosti.</em>",ecosystemText:"Ať tvoříš, organizuješ, prodáváš nebo hledáš zážitky, KREO ti pomůže spojit se se správnými lidmi.",creatorsTitle:"Tvůrci",creatorsText:"Pro řemeslníky, handmade značky, umělce a kreativní profesionály.",organizersTitle:"Organizátoři",organizersText:"Najdi dodavatele, vystavovatele a partnery pro své akce.",eventsTitle:"Akce",eventsText:"Objevuj trhy, festivaly, pop-upy a lokální zážitky.",marketTitle:"Dobré věci si<br><em>najdou své lidi.</em>",marketText:"Prostor pro prezentaci tvorby, nabídek, služeb a spolupráce. Vytvoř si profil a ukaž, co děláš.",pricingTitle:"Růst může<br><em>každý.</em>",pricingText:"Vyber si plán podle toho, kde se právě nacházíš. Ceny jsou měsíční."},
 en:{navCreators:"Creators",navOrganizers:"Organizers",navEvents:"Events",navPricing:"Pricing",login:"Log in",join:"Join",eyebrow:"ONE PLATFORM. ENDLESS POSSIBILITIES.",heroTitle:"Skilled hands.<br><em>Big opportunities.</em>",heroLead:"A place where creators, organizers, food trucks and people looking for something special come together.",heroCta:"Get started with KREO",howItWorks:"How it works",heroProof:"Creators. Organizers. Food. All in one place.",ecosystemTitle:"Your place.<br><em>Your opportunities.</em>",ecosystemText:"Whether you create, organize, sell or seek experiences, KREO helps you connect with the right people.",creatorsTitle:"Creators",creatorsText:"For makers, handmade brands, artists and creative professionals.",organizersTitle:"Organizers",organizersText:"Find suppliers, exhibitors and partners for your events.",eventsTitle:"Events",eventsText:"Discover markets, festivals, pop-ups and local experiences.",marketTitle:"Good things<br><em>find their people.</em>",marketText:"A space to showcase creations, offers, services and collaborations. Create a profile and show what you do.",pricingTitle:"Everyone can<br><em>grow.</em>",pricingText:"Choose a plan that fits where you are today. Prices are monthly."}
};
function setLanguage(lang){
  document.documentElement.lang=lang;
  localStorage.setItem("kreo-language",lang);
  $$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang]?.[key])el.innerHTML=translations[lang][key];});
  $("#language").value=lang;
}
$("#language").addEventListener("change",e=>setLanguage(e.target.value));
setLanguage(localStorage.getItem("kreo-language")||"sk");

const cookieKey="kreo-cookie-preferences";
const cookieBanner=$("#cookieBanner"), cookieDialog=$("#cookieDialog");
function readCookies(){try{return JSON.parse(localStorage.getItem(cookieKey)||"null")}catch{return null}}
function showCookieBanner(){if(!readCookies())cookieBanner.hidden=false}
function saveCookies(value){localStorage.setItem(cookieKey,JSON.stringify({...value,updatedAt:new Date().toISOString()}));cookieBanner.hidden=true;cookieDialog.close();toast("Nastavenia cookies boli uložené.");}
function openCookieSettings(){const c=readCookies()||{};$("#analyticsCookies").checked=!!c.analytics;$("#marketingCookies").checked=!!c.marketing;cookieDialog.showModal();}
$("#cookieAccept").onclick=()=>saveCookies({necessary:true,analytics:true,marketing:true});
$("#cookieReject").onclick=()=>saveCookies({necessary:true,analytics:false,marketing:false});
$("#cookieSettings").onclick=openCookieSettings;
$("#openCookieSettings").onclick=openCookieSettings;
$("#saveCookieSettings").onclick=()=>saveCookies({necessary:true,analytics:$("#analyticsCookies").checked,marketing:$("#marketingCookies").checked});
showCookieBanner();

function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),3200)}
function ageAtLeast18(dateString){
  const dob=new Date(dateString+"T00:00:00");if(!dateString||Number.isNaN(dob.getTime()))return false;
  const today=new Date();let age=today.getFullYear()-dob.getFullYear();const m=today.getMonth()-dob.getMonth();if(m<0||(m===0&&today.getDate()<dob.getDate()))age--;return age>=18;
}
function validPhone(phone){return /^\+[1-9]\d{7,14}$/.test(phone.replace(/[\s()-]/g,""));}
function setMessage(id,msg,ok=false){const el=$(id);el.textContent=msg;el.style.color=ok?"#7ce0bb":"#ff9b9b";}

$("#registerForm").addEventListener("submit",async e=>{
  e.preventDefault();const f=e.currentTarget, d=Object.fromEntries(new FormData(f).entries());
  const email=String(d.email||"").trim().toLowerCase(), phone=String(d.phone||"").replace(/[\s()-]/g,"");
  if(!f.reportValidity())return;
  if(!ageAtLeast18(d.birthdate)){setMessage("#registerMessage","Registrácia je dostupná osobám od 18 rokov.");return;}
  if(!validPhone(phone)){setMessage("#registerMessage","Zadaj telefón v medzinárodnom formáte, napr. +421900000000.");return;}
  if(!d.terms||!d.age){setMessage("#registerMessage","Potvrď vek a súhlas s podmienkami.");return;}
  if(!supabase){setMessage("#registerMessage","Formulár je pripravený, ale registrácia ešte nie je pripojená. Doplň údaje Supabase do config.js.");return;}
  setMessage("#registerMessage","Vytváram účet…",true);
  try{
    const {data,error}=await supabase.auth.signUp({email,password:d.password,options:{data:{full_name:d.name,phone,role:d.role,birthdate:d.birthdate,marketing_consent:!!d.marketing},emailRedirectTo:location.origin+location.pathname+"#login"}});
    if(error)throw error;
    setMessage("#registerMessage",data.user?.identities?.length===0?"Účet s týmto e-mailom už môže existovať.":"Účet bol vytvorený. Skontroluj e-mail a potvrď registráciu. SMS overenie telefónu treba aktivovať a dopojiť v Supabase.",true);
    f.reset();
  }catch(err){setMessage("#registerMessage",err.message||"Registrácia sa nepodarila.");}
});
$("#loginForm").addEventListener("submit",async e=>{
  e.preventDefault();const f=e.currentTarget,d=Object.fromEntries(new FormData(f).entries());
  if(!f.reportValidity())return;
  if(!supabase){setMessage("#loginMessage","Prihlásenie ešte nie je pripojené. Doplň údaje Supabase do config.js.");return;}
  try{const {error}=await supabase.auth.signInWithPassword({email:d.email,password:d.password});if(error)throw error;setMessage("#loginMessage","Prihlásenie prebehlo úspešne.",true);toast("Si prihlásený/á.");}
  catch(err){setMessage("#loginMessage",err.message||"Prihlásenie sa nepodarilo.");}
});
$("#resetPassword").addEventListener("click",async()=>{
  const email=$("#loginForm [name=email]").value.trim();
  if(!email){setMessage("#loginMessage","Najprv zadaj svoj e-mail.");return;}
  if(!supabase){setMessage("#loginMessage","Obnova hesla bude dostupná po pripojení Supabase.");return;}
  const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname+"#login"});
  setMessage("#loginMessage",error?error.message:"Ak účet existuje, poslali sme odkaz na obnovu hesla.",!error);
});
window.addEventListener("hashchange",()=>{if(location.hash==="#cookies")openCookieSettings();});
