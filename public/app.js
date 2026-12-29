// Вставь только Project URL и публичный Publishable key из Supabase.
const SUPABASE_URL = "https://xjxvwkmhkzszvxjjlqrf.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_Hf6jpHftMqQC_sN5BCbsng_6Zvu4qzn";
// Gemini и Tavily продолжают работать через существующий сервер.
const API_URL = "/api/chat";

const $ = id => document.getElementById(id);
const ui = Object.fromEntries(["sidebar","overlay","menuToggle","newChat","chatList","accountInfo","authOpen","logout","ru","kk","messages","status","form","question","send","authDialog","authTitle","authForm","authClose","emailLabel","email","passwordLabel","password","authNote","authSubmit","authSwitch","forgot","authStatus"].map(id=>[id,$(id)]));

const strings = {
 ru: {
  college:"Индерский колледж",newChat:"Новый чат",history:"История чатов",login:"Войти / Регистрация",logout:"Выйти",
  assistant:"ИИ-ассистент",subtitle:"Помощник по учёбе и другим вопросам",placeholder:"Напишите сообщение...",send:"Отправить сообщение",menu:"Меню",close:"Закрыть",
  disclaimer:"ИИ может ошибаться. Не отправляйте личные данные, ИИН и пароли. Запросы обрабатываются Gemini и, при поиске, Tavily. После входа чаты сохраняются в аккаунте.",
  welcome:"Привет! 👋 Я — COLLEGE AI, цифровой помощник Индерского колледжа. Задай любой вопрос.",
  guest:"Вы не вошли в аккаунт",guestHistory:"Войдите, чтобы сохранять историю чатов.",noChats:"Пока нет сохранённых чатов.",loading:"Загрузка…",thinking:"Готовлю ответ…",
  email:"Электронная почта",password:"Пароль",forgot:"Забыли пароль?",signIn:"Войти",signUp:"Регистрация",create:"Создать аккаунт",backLogin:"Вернуться ко входу",
  reset:"Восстановление пароля",sendReset:"Отправить ссылку",newPassword:"Новый пароль",savePassword:"Сохранить пароль",
  loginNote:"Войдите, чтобы открыть свои чаты.",registerNote:"После регистрации подтвердите почту. Ваши диалоги будут сохраняться в аккаунте. Не вводите конфиденциальные данные в чат.",resetNote:"Введите адрес электронной почты.",recoveryNote:"Придумайте новый пароль не короче 8 символов.",
  confirmEmail:"Проверьте почту и подтвердите регистрацию.",resetSent:"Если аккаунт существует, на почту будет отправлена ссылка.",passwordSaved:"Пароль обновлён.",
  notConfigured:"Аккаунты ещё не настроены. Проверьте настройки Supabase.",error:"Ошибка",noAnswer:"Нет ответа",chatError:"Не удалось связаться с ИИ",saveError:"Не удалось сохранить чат. История пока осталась на экране.",historyError:"Не удалось загрузить историю.",deleteChat:"Удалить чат?",deleteLabel:"Удалить чат",loginToSave:"Войдите, чтобы сохранить следующие чаты.",loginFailed:"Не удалось выполнить действие",network:"Сервер не ответил корректно.",lang:"Язык интерфейса"
 },
 kk: {
  college:"Индер колледжі",newChat:"Жаңа чат",history:"Чаттар тарихы",login:"Кіру / Тіркелу",logout:"Шығу",
  assistant:"ЖИ көмекшісі",subtitle:"Оқу және басқа сұрақтар бойынша көмекші",placeholder:"Хабарлама жазыңыз...",send:"Хабарлама жіберу",menu:"Мәзір",close:"Жабу",
  disclaimer:"ЖИ қателесуі мүмкін. Жеке деректерді, ЖСН мен құпиясөздерді жібермеңіз. Сұрауларды Gemini, ал іздеу кезінде Tavily өңдейді. Аккаунтқа кіргеннен кейін чаттар сақталады.",
  welcome:"Сәлем! 👋 Мен — COLLEGE AI, Индер колледжінің цифрлық көмекшісімін. Кез келген сұрақ қой.",
  guest:"Аккаунтқа кірмедіңіз",guestHistory:"Чаттар тарихын сақтау үшін кіріңіз.",noChats:"Сақталған чаттар жоқ.",loading:"Жүктелуде…",thinking:"Жауап дайындаудамын…",
  email:"Электрондық пошта",password:"Құпиясөз",forgot:"Құпиясөзді ұмыттыңыз ба?",signIn:"Кіру",signUp:"Тіркелу",create:"Аккаунт ашу",backLogin:"Кіру бетіне оралу",
  reset:"Құпиясөзді қалпына келтіру",sendReset:"Сілтеме жіберу",newPassword:"Жаңа құпиясөз",savePassword:"Құпиясөзді сақтау",
  loginNote:"Өз чаттарыңызды ашу үшін кіріңіз.",registerNote:"Тіркелгеннен кейін поштаңызды растаңыз. Диалогтар аккаунтта сақталады. Чатқа құпия деректерді енгізбеңіз.",resetNote:"Электрондық пошта мекенжайын енгізіңіз.",recoveryNote:"Кемінде 8 таңбадан тұратын жаңа құпиясөзді енгізіңіз.",
  confirmEmail:"Поштаңызды тексеріп, тіркелуді растаңыз.",resetSent:"Аккаунт бар болса, поштаға сілтеме жіберіледі.",passwordSaved:"Құпиясөз жаңартылды.",
  notConfigured:"Аккаунттар әлі бапталмаған. Supabase параметрлерін тексеріңіз.",error:"Қате",noAnswer:"Жауап жоқ",chatError:"ЖИ-мен байланысу мүмкін болмады",saveError:"Чатты сақтау мүмкін болмады. Тарих әзірге экранда қалды.",historyError:"Тарихты жүктеу мүмкін болмады.",deleteChat:"Чатты жою керек пе?",deleteLabel:"Чатты жою",loginToSave:"Келесі чаттарды сақтау үшін кіріңіз.",loginFailed:"Әрекет орындалмады",network:"Сервер дұрыс жауап бермеді.",lang:"Интерфейс тілі"
 }
};
let lang = "ru";
try { if (localStorage.getItem("college-ai-language") === "kk") lang="kk"; } catch {}
const t = key => strings[lang][key] || key;
let db = null;
try {
 if (SUPABASE_URL.startsWith("https://") && /^(sb_publishable_|eyJ)/.test(SUPABASE_PUBLIC_KEY) && window.supabase) {
   db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);
 }
} catch (error) { console.warn("Supabase configuration error", error.message); }

let user=null, activeId=null, history=[], savedChats=[], busy=false, authBusy=false, authMode="login", epoch=0, historyLoading=false, historyError=false;

function setStatus(text=""){ui.status.textContent=text;}
function showMenu(open){
 ui.sidebar.classList.toggle("open",open);
 ui.overlay.hidden=!open;
 ui.overlay.classList.toggle("open",open);
 ui.menuToggle.setAttribute("aria-expanded",String(open));
}

// Всегда вставляем текст безопасно: HTML от ИИ не исполняется.
function linkText(container,text){
 const source=String(text);
 const pattern=/https?:\/\/[^\s<>"']+/gi;
 let last=0;
 for(const match of source.matchAll(pattern)){
  container.append(document.createTextNode(source.slice(last,match.index)));
  const url=match[0].replace(/[.,;!?\])}]+$/,"");
  try {
   const parsed=new URL(url);
   if(!["http:","https:"].includes(parsed.protocol)) throw Error();
   const a=document.createElement("a");
   a.href=parsed.href;a.target="_blank";a.rel="noopener noreferrer";a.textContent=url;
   container.append(a,document.createTextNode(match[0].slice(url.length)));
  } catch {container.append(document.createTextNode(match[0]));}
  last=match.index+match[0].length;
 }
 container.append(document.createTextNode(source.slice(last)));
}
function add(text,role,extra=""){
 const el=document.createElement("div");
 el.className="msg "+(role==="user"?"user":"bot")+(extra?" "+extra:"");
 linkText(el,text);ui.messages.append(el);ui.messages.scrollTop=ui.messages.scrollHeight;return el;
}
function renderMessages(){
 ui.messages.replaceChildren();
 if(!history.length)add(t("welcome"),"assistant");
 else history.forEach(m=>add(m.text,m.role));
}
function updateControls(){
 ui.send.disabled=busy;
 ui.send.textContent=busy?"…":"➤";
 ui.newChat.disabled=busy;
 ui.logout.disabled=busy||authBusy;
 ui.authOpen.disabled=busy||authBusy;
 ui.chatList.querySelectorAll("button").forEach(b=>b.disabled=busy);
 ui.authSubmit.disabled=authBusy;
 ui.authSwitch.disabled=authBusy;
 ui.forgot.disabled=authBusy;
}
function renderChats(){
 ui.chatList.replaceChildren();
 const note=text=>{const el=document.createElement("div");el.className="history-empty";el.textContent=text;ui.chatList.append(el);};
 if(!user){note(t("guestHistory"));return;}
 if(historyLoading){note(t("loading"));return;}
 if(historyError){note(t("historyError"));return;}
 if(!savedChats.length){note(t("noChats"));return;}
 for(const chat of savedChats){
  const row=document.createElement("div");row.className="history-row"+(chat.id===activeId?" active":"");
  const open=document.createElement("button");open.type="button";open.className="history-open";open.textContent=chat.title;open.title=chat.title;open.disabled=busy;
  if(chat.id===activeId)open.setAttribute("aria-current","true");
  open.addEventListener("click",()=>{if(busy)return;activeId=chat.id;history=Array.isArray(chat.messages)?chat.messages.filter(m=>m&&["user","assistant"].includes(m.role)&&typeof m.text==="string").map(m=>({role:m.role,text:m.text})):[];setStatus();renderMessages();renderChats();showMenu(false);});
  const del=document.createElement("button");del.type="button";del.className="history-delete";del.textContent="×";del.title=t("deleteLabel");del.setAttribute("aria-label",t("deleteLabel")+": "+chat.title);del.disabled=busy;del.addEventListener("click",()=>deleteChat(chat.id));
  row.append(open,del);ui.chatList.append(row);
 }
}
function refreshUI(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
 ui.question.placeholder=t("placeholder");ui.question.setAttribute("aria-label",t("placeholder"));
 ui.send.setAttribute("aria-label",t("send"));ui.menuToggle.setAttribute("aria-label",t("menu"));ui.overlay.setAttribute("aria-label",t("close"));ui.authClose.setAttribute("aria-label",t("close"));
 [ui.ru,ui.kk].forEach(b=>{const selected=(b===ui.kk?lang==="kk":lang==="ru");b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});
 ui.accountInfo.textContent=user?(user.email||"COLLEGE AI"):t("guest");
 ui.authOpen.hidden=!!user;ui.logout.hidden=!user;
 renderChats();if(!history.length&&!busy)renderMessages();refreshAuth();updateControls();
}
function newChat(){
 if(busy)return;
 activeId=null;history=[];ui.question.value="";setStatus();renderMessages();renderChats();showMenu(false);ui.question.focus();
}
async function loadChats(){
 if(!db||!user)return;
 const version=epoch;historyLoading=true;historyError=false;renderChats();
 try{
  const {data,error}=await db.from("chats").select("id,title,messages,updated_at").eq("user_id",user.id).order("updated_at",{ascending:false}).limit(100);
  if(version!==epoch)return;
  if(error)throw error;
  savedChats=data||[];
 }catch(error){
  if(version!==epoch)return;
  historyError=true;
  console.warn("History load",error.message);
 }finally{if(version===epoch){historyLoading=false;renderChats();}}
}
async function saveChat(version){
 if(!db||!user||version!==epoch||!history.length)return;
 const userId=user.id;
 const title=history.find(m=>m.role==="user")?.text.trim().slice(0,65)||t("newChat");
 // Ограничиваем объём одной записи, сохраняя последние 100 сообщений.
 const payload={id:activeId||crypto.randomUUID(),user_id:userId,title,messages:history.slice(-100),updated_at:new Date().toISOString()};
 // Запоминаем UUID даже при временной сетевой ошибке, чтобы повтор не создал дубль.
 activeId=payload.id;
 try{
  const {error}=await db.from("chats").upsert(payload,{onConflict:"id"});
  if(version!==epoch)return;
  if(error)throw error;
  savedChats=[payload,...savedChats.filter(c=>c.id!==payload.id)];
  historyError=false;renderChats();
 }catch(error){if(version===epoch)setStatus(t("saveError"));console.warn("Chat save",error.message);}
}
async function deleteChat(id){
 if(!db||!user||busy||!confirm(t("deleteChat")))return;
 const version=epoch;
 busy=true;updateControls();
 try{
  const {error}=await db.from("chats").delete().eq("id",id).eq("user_id",user.id);
  if(version!==epoch)return;if(error)throw error;
  savedChats=savedChats.filter(c=>c.id!==id);
  if(activeId===id){activeId=null;history=[];renderMessages();}
  renderChats();
 }catch(error){if(version===epoch)setStatus(t("error")+": "+error.message);}
 finally{if(version===epoch){busy=false;updateControls();}}
}
async function ask(question){
 const q=question.trim();if(!q||busy)return;
 const version=epoch;
 const prior=history.slice(-8);
 history.push({role:"user",text:q});add(q,"user");ui.question.value="";setStatus();
 busy=true;updateControls();
 const wait=add(t("thinking"),"assistant");
 try{
  const response=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q,history:prior}),signal:AbortSignal.timeout(65000)});
  if(!response.headers.get("content-type")?.includes("application/json"))throw Error(t("network"));
  const data=await response.json();
  if(!response.ok)throw Error(data.error||t("network"));
  if(version!==epoch)return;
  const reply=String(data.reply||t("noAnswer"));
  wait.replaceChildren();linkText(wait,reply);history.push({role:"assistant",text:reply});
 }catch(error){if(version!==epoch)return;wait.textContent=t("chatError")+": "+error.message;wait.classList.add("error");}
 finally{
  if(version===epoch){
   await saveChat(version);
   if(version===epoch){busy=false;updateControls();ui.messages.scrollTop=ui.messages.scrollHeight;}
  }
 }
}

function refreshAuth(){
 const map={
  login:["signIn","signIn","loginNote"],
  register:["signUp","create","registerNote"],
  reset:["reset","sendReset","resetNote"],
  recovery:["newPassword","savePassword","recoveryNote"]
 };
 const [title,submit,note]=map[authMode];ui.authTitle.textContent=t(title);ui.authSubmit.textContent=t(submit);ui.authNote.textContent=t(note);
 ui.emailLabel.hidden=authMode==="recovery";ui.email.required=authMode!=="recovery";
 ui.passwordLabel.hidden=authMode==="reset";ui.password.required=authMode!=="reset";
 ui.password.autocomplete=authMode==="login"?"current-password":"new-password";
 ui.authSwitch.hidden=authMode==="recovery";ui.authSwitch.textContent=t(authMode==="login"?"create":"backLogin");
 ui.forgot.hidden=authMode!=="login";
}
function mode(next){authMode=next;ui.authStatus.textContent="";ui.password.value="";refreshAuth();}
function openAuth(next="login"){
 if(!db){setStatus(t("notConfigured"));return;}
 mode(next);if(!ui.authDialog.open)ui.authDialog.showModal();showMenu(false);
}
async function authAction(event){
 event.preventDefault();if(!db||authBusy)return;
 authBusy=true;updateControls();ui.authStatus.textContent=t("loading");
 const email=ui.email.value.trim(),password=ui.password.value;
 try{
  const redirect=location.origin+"/";
  let result;
  if(authMode==="login")result=await db.auth.signInWithPassword({email,password});
  else if(authMode==="register")result=await db.auth.signUp({email,password,options:{emailRedirectTo:redirect}});
  else if(authMode==="reset")result=await db.auth.resetPasswordForEmail(email,{redirectTo:redirect});
  else result=await db.auth.updateUser({password});
  if(result.error)throw result.error;
  if(authMode==="reset")ui.authStatus.textContent=t("resetSent");
  else if(authMode==="recovery"){ui.authStatus.textContent=t("passwordSaved");ui.authDialog.close();setStatus(t("passwordSaved"));}
  else if(authMode==="register"&&!result.data.session){mode("login");ui.authStatus.textContent=t("confirmEmail");}
  else{ui.authDialog.close();setStatus();}
 }catch(error){ui.authStatus.textContent=t("loginFailed")+": "+error.message;}
 finally{authBusy=false;ui.password.value="";updateControls();}
}
function applySession(session,event){
 const next=session?.user||null;
 if(next?.id!==user?.id){
  epoch++;user=next;activeId=null;history=[];savedChats=[];historyLoading=false;historyError=false;busy=false;setStatus();renderMessages();refreshUI();
  if(user)void loadChats();
 }else{user=next;refreshUI();}
 if(event==="PASSWORD_RECOVERY")openAuth("recovery");
}
ui.form.addEventListener("submit",e=>{e.preventDefault();void ask(ui.question.value);});
ui.newChat.addEventListener("click",newChat);
ui.authOpen.addEventListener("click", async () => {
    if (!db || busy || authBusy) return;

    authBusy = true;
    updateControls();

    try {
        const { error } = await db.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: location.origin + "/"
            }
        });

        if (error) throw error;
    } catch (error) {
        setStatus(t("loginFailed") + ": " + error.message);
    } finally {
        authBusy = false;
        updateControls();
    }
});
ui.authClose.addEventListener("click",()=>ui.authDialog.close());
ui.authDialog.addEventListener("close",()=>{ui.password.value="";ui.authStatus.textContent="";});
ui.authSwitch.addEventListener("click",()=>mode(authMode==="login"?"register":"login"));
ui.forgot.addEventListener("click",()=>mode("reset"));
ui.authForm.addEventListener("submit",authAction);
ui.logout.addEventListener("click",async()=>{
 if(!db||busy||authBusy)return;authBusy=true;updateControls();
 try{const {error}=await db.auth.signOut();if(error)throw error;applySession(null,"SIGNED_OUT");showMenu(false);}
 catch(error){setStatus(t("error")+": "+error.message);}
 finally{authBusy=false;updateControls();}
});
ui.menuToggle.addEventListener("click",()=>showMenu(!ui.sidebar.classList.contains("open")));
ui.overlay.addEventListener("click",()=>showMenu(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")showMenu(false);});
for(const [button,locale] of [[ui.ru,"ru"],[ui.kk,"kk"]])button.addEventListener("click",()=>{lang=locale;try{localStorage.setItem("college-ai-language",lang);}catch{}refreshUI();});
refreshUI();renderMessages();
if(db){
 // Callback не выполняет запросы Supabase синхронно, чтобы не блокировать Auth.
 db.auth.onAuthStateChange((event,session)=>{setTimeout(()=>applySession(session,event),0);});
}
