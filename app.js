// LXPHERE NEXUS — private, on-device AI. No company inference API.
let localModel = null;
let modelLoading = null;
let modelReady = false;
const authButton = document.querySelector("#authButton");
const authOverlay = document.querySelector("#authOverlay");
if (authButton) authButton.style.display = "none";
if (authOverlay) authOverlay.remove();
const modePill = document.querySelector("#modePill");
if (modePill) { modePill.innerHTML = "<i></i> ON-DEVICE AI"; modePill.classList.add("live"); }
const modelChip = document.querySelector(".model-chip");
if (modelChip) modelChip.innerHTML = '<span class="spark">✳</span> NEXUS LOCAL CORE <span class="chip-divider"></span> Runs on your device';

async function loadLocalModel() {
  if (localModel) return localModel;
  if (modelLoading) return modelLoading;
  modelLoading = (async () => {
    const status = document.querySelector("#modelStatus");
    if (status) status.textContent = "Downloading NEXUS model…";
    const { pipeline, env } = await import("https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2");
    env.allowLocalModels = false;
    env.useBrowserCache = true;
    const generator = await pipeline(
      "text-generation",
      "Xenova/SmolLM2-360M-Instruct",
      { quantized: true }
    );
    localModel = generator;
    modelReady = true;
    if (status) status.textContent = "Model ready · runs locally";
    if (modePill) modePill.innerHTML = "<i></i> LOCAL MODEL READY";
    return generator;
  })().catch(error => {
    modelLoading = null;
    if (modePill) modePill.innerHTML = "<i></i> MODEL DOWNLOAD FAILED";
    throw new Error("NEXUS could not load its on-device model. Check your internet connection and device memory, then try again. " + (error.message || ""));
  });
  return modelLoading;
}

async function answerLocally(prompt, history) {
  const model = await loadLocalModel();
  const transcript = history.slice(-6).map(m =>
    (m.role === "user" ? "User: " : "NEXUS: ") + m.content
  ).join("\n");
  const messages = [
    { role: "system", content: "You are NEXUS, the helpful AI assistant built by LXPHERE Technology. Be accurate, clear, friendly and concise. If unsure, say so. Do not claim to access the internet or private files." },
    ...(transcript ? [{ role: "user", content: "Previous conversation:\n" + transcript }] : []),
    { role: "user", content: prompt }
  ];
  const result = await model(messages, {
    max_new_tokens: 220,
    temperature: 0.7,
    do_sample: true,
    repetition_penalty: 1.08
  });
  const generated = result?.[0]?.generated_text;
  let answer = "";
  if (Array.isArray(generated)) {
    const last = generated.filter(m => m.role === "assistant").at(-1);
    answer = last?.content || "";
  } else if (typeof generated === "string") {
    answer = generated.split("assistant").pop().trim();
  }
  if (!answer) throw new Error("The local model returned an empty answer. Please try a shorter message.");
  return answer.trim();
}

const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];const store={get(k,f=[]){try{return JSON.parse(localStorage.getItem('nexus_'+k))??f}catch{return f}},set(k,v){localStorage.setItem('nexus_'+k,JSON.stringify(v))}};let tasks=store.get('tasks'),memories=store.get('memories');
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function showView(name){$$('.view').forEach(v=>v.classList.remove('active'));$('#'+name+'View').classList.add('active');$$('.side-link').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('#crumbName').textContent=({chat:'Intelligence',tasks:'Task planner',memory:'My memory'})[name];$('#sidebar').classList.remove('open');if(name==='tasks')renderTasks();if(name==='memory')renderMemories()}
$$('.side-link').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));$('#mobileMenu').onclick=()=>$('#sidebar').classList.toggle('open');$('#newChat').onclick=()=>{showView('chat');$('#messages').innerHTML='';addMessage('assistant','New conversation started. What would you like to work on?');$('#prompt').focus()};
function addMessage(who,text){const row=document.createElement('div');row.className=who==='user'?'user-message':'assistant-message';row.innerHTML=(who==='assistant'?'<div class="message-avatar">✳</div>':'')+'<div>'+(who==='assistant'?'<div class="message-name">NEXUS <span>• DEMO</span></div>':'')+'<div class="bubble">'+escapeHTML(text).replace(/\n/g,'<br>')+'</div></div>'+(who==='user'?'<div class="message-avatar">LX</div>':'');$('#messages').append(row);row.scrollIntoView({behavior:'smooth',block:'end'})}
function makePlan(prompt){const p=prompt.toLowerCase();let title='A practical starting plan';let steps=['Define the exact outcome you want.','Break the outcome into small, measurable milestones.','Choose the first action you can complete today.','Review progress and adjust the next step.'];if(/startup|business|company|app/.test(p)){title='Your startup launch plan';steps=['Write a one-sentence description of the problem you solve.','Identify the first 10 people who experience that problem.','Create a small prototype that demonstrates the core value.','Test it with real users and record their feedback.','Improve the product before investing heavily in growth.']}else if(/learn|study|coding|program/.test(p)){title='Your learning plan';steps=['Choose one clear skill and define your target level.','Study the core concepts for 30–45 minutes daily.','Build a tiny practical project using what you learned.','Explain the concept in your own words.','Review mistakes weekly and increase project difficulty.']}else if(/explain|artificial intelligence|ai/.test(p)){title='A simple explanation';steps=['Artificial intelligence is software designed to perform tasks that normally need human-like abilities.','It can recognise patterns, understand language, generate content and help make predictions.','AI systems learn patterns from data or follow rules and tools created by people.','AI can be useful, but it can also make mistakes, so important results need checking.']}return title+'\n\n'+steps.map((s,i)=>(i+1)+'. '+s).join('\n')+'\n\nThis is a local demonstration response. Connect a secure AI backend to enable real model reasoning.'}
$('#chatForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const v=$('#prompt').value.trim();
  if(!v)return;
  $('#suggestions').style.display='none';
  addMessage('user',v);
  $('#prompt').value='';
  const send=$('.send-button');send.disabled=true;send.textContent='…';
  const waiting=document.createElement('div');
  waiting.className='assistant-message';
  waiting.innerHTML='<div class="message-avatar">✳</div><div><div class="message-name">NEXUS <span>• RUNNING LOCALLY</span></div><div class="bubble">Loading the on-device model and thinking…</div></div>';
  $('#messages').append(waiting);
  try{
    const answer=await answerLocally(v,chatHistory);
    waiting.remove();
    addMessage('assistant',answer);
    chatHistory.push({role:'user',content:v},{role:'assistant',content:answer});
    chatHistory=chatHistory.slice(-10);
  }catch(error){
    waiting.remove();
    addMessage('assistant',error.message||'NEXUS could not respond. Please try again.');
  }finally{send.disabled=false;send.textContent='↑';}
});
$$('[data-prompt]').forEach(b=>b.onclick=()=>{$('#prompt').value=b.dataset.prompt;$('#chatForm').requestSubmit()});$('#prompt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#chatForm').requestSubmit()}});
function renderTasks(){const el=$('#taskList');$('#taskCount').textContent=tasks.filter(t=>!t.done).length;el.innerHTML=tasks.length?tasks.map(t=>'<div class="task-item '+(t.done?'done':'')+'"><input type="checkbox" data-toggle="'+t.id+'" '+(t.done?'checked':'')+' aria-label="Complete task"><span>'+escapeHTML(t.text)+'</span><button class="delete" data-delete="'+t.id+'" aria-label="Delete task">×</button></div>').join(''):'<div class="empty-state">No tasks yet. Add one small step to get started.</div>';el.querySelectorAll('[data-toggle]').forEach(x=>x.onchange=()=>{tasks=tasks.map(t=>t.id==x.dataset.toggle?{...t,done:x.checked}:t);store.set('tasks',tasks);renderTasks()});el.querySelectorAll('[data-delete]').forEach(x=>x.onclick=()=>{tasks=tasks.filter(t=>t.id!=x.dataset.delete);store.set('tasks',tasks);renderTasks()})}
$('#taskForm').onsubmit=e=>{e.preventDefault();const v=$('#taskInput').value.trim();if(!v)return;tasks.unshift({id:Date.now(),text:v,done:false});store.set('tasks',tasks);$('#taskInput').value='';renderTasks()};
function renderMemories(){const el=$('#memoryList');el.innerHTML=memories.length?memories.map(m=>'<div class="memory-item"><span>⌘</span><span>'+escapeHTML(m.text)+'</span><button class="delete" data-memory-delete="'+m.id+'" aria-label="Delete memory">×</button></div>').join(''):'<div class="empty-state">Your local memory is empty. Save a useful note above.</div>';el.querySelectorAll('[data-memory-delete]').forEach(x=>x.onclick=()=>{memories=memories.filter(m=>m.id!=x.dataset.memoryDelete);store.set('memories',memories);renderMemories()})}
$('#memoryForm').onsubmit=e=>{e.preventDefault();const v=$('#memoryInput').value.trim();if(!v)return;memories.unshift({id:Date.now(),text:v});store.set('memories',memories);$('#memoryInput').value='';renderMemories()};
$('#year').textContent=new Date().getFullYear();renderTasks();

// NEXUS 1.0 — browser-local conversation history.
// Conversations remain on this device. They are not uploaded or synced.
let conversations = store.get("conversations", []);
let activeConversationId = store.get("activeConversationId", null);
const historyHost = $("#conversationHistory");

function saveConversations() {
  try {
    store.set("conversations", conversations.slice(0, 30));
    store.set("activeConversationId", activeConversationId);
  } catch (error) {
    console.warn("NEXUS could not save local chat history:", error);
  }
}

function activeConversation() {
  return conversations.find(item => item.id === activeConversationId);
}

function makeConversation() {
  const id = globalThis.crypto?.randomUUID?.() || String(Date.now());
  const item = { id, title: "New conversation", updatedAt: Date.now(), messages: [] };
  conversations.unshift(item);
  activeConversationId = id;
  saveConversations();
  renderConversationHistory();
  return item;
}

function renderConversationHistory() {
  if (!historyHost) return;
  const items = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 20);
  historyHost.innerHTML = items.length
    ? items.map(item => `<button class="history-item ${item.id === activeConversationId ? "selected" : ""}" data-conversation="${escapeHTML(item.id)}" title="${escapeHTML(item.title)}"><span>◷</span><span>${escapeHTML(item.title)}</span></button>`).join("")
    : '<div class="history-empty">Your chats will appear here.</div>';
  historyHost.querySelectorAll("[data-conversation]").forEach(button => {
    button.addEventListener("click", () => openConversation(button.dataset.conversation));
  });
}

function openConversation(id) {
  const item = conversations.find(chat => chat.id === id);
  if (!item) return;
  activeConversationId = id;
  chatHistory = item.messages.filter(message => message.role === "user" || message.role === "assistant").slice(-10);
  $("#messages").innerHTML = "";
  item.messages.forEach(message => baseAddMessage(message.role, message.content));
  if (!item.messages.length) {
    baseAddMessage("assistant", "This conversation is ready. What would you like to work on?");
  }
  $("#suggestions").style.display = item.messages.length ? "none" : "flex";
  showView("chat");
  renderConversationHistory();
  saveConversations();
}

const baseAddMessage = addMessage;
addMessage = function(who, text) {
  baseAddMessage(who, text);
  if (who !== "user" && who !== "assistant") return;
  let item = activeConversation();
  if (!item) item = makeConversation();
  item.messages.push({ role: who, content: String(text) });
  item.updatedAt = Date.now();
  if (who === "user" && item.title === "New conversation") {
    item.title = String(text).replace(/\s+/g, " ").slice(0, 42) || "New conversation";
  }
  saveConversations();
  renderConversationHistory();

  if (who === "assistant") {
    const bubble = $("#messages .assistant-message:last-child .bubble");
    if (bubble && !bubble.querySelector(".copy-answer")) {
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "copy-answer";
      copy.textContent = "Copy";
      copy.setAttribute("aria-label", "Copy NEXUS response");
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(String(text));
          copy.textContent = "Copied";
          setTimeout(() => { copy.textContent = "Copy"; }, 1400);
        } catch {
          copy.textContent = "Copy unavailable";
        }
      });
      bubble.append(copy);
    }
  }
};

$("#newChat").onclick = () => {
  const item = makeConversation();
  chatHistory = [];
  $("#messages").innerHTML = "";
  $("#suggestions").style.display = "flex";
  baseAddMessage("assistant", "A fresh NEXUS conversation. What shall we build today?");
  item.messages.push({ role: "assistant", content: "A fresh NEXUS conversation. What shall we build today?" });
  item.updatedAt = Date.now();
  saveConversations();
  showView("chat");
  $("#prompt").focus();
  renderConversationHistory();
};

if (activeConversationId && activeConversation()) {
  openConversation(activeConversationId);
} else {
  makeConversation();
}
renderConversationHistory();
