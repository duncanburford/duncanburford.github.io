(() => {
 const root='https://duncanburford.github.io/';
 const base=`Explore Duncan Burford’s interactive career profile at ${root}career-profile.md. Welcome me briefly, follow the profile’s guidance and use the complete file to answer my questions. If access is incomplete, try ${root}career-profile.html or offer the download option.`;
 const attached=`Explore Duncan Burford’s interactive career profile using the file I attach. Welcome me briefly and follow the profile’s guidance. If the file is missing, ask me to attach it before answering.`;
 const prompt=document.getElementById('prompt'), status=document.getElementById('status'), manual=document.getElementById('manual');
 const question=()=>document.querySelector('input[name="question"]:checked')?.value || '';
 const message=(app)=> (['gemini','copilot'].includes(app)?attached:base)+(question()?'\n\n'+question():'');
 function update(){prompt.value=message('chatgpt'); const u=new URL('https://chatgpt.com/');u.searchParams.set('q',prompt.value);document.querySelector('[data-app="chatgpt"]').href=u.href;}
 async function copy(app){prompt.value=message(app);try{await navigator.clipboard.writeText(prompt.value);status.textContent='Message copied. In your AI chat, '+(['gemini','copilot'].includes(app)?'attach the downloaded text file, then ':'')+'paste (⌘ V / Ctrl V) and send. If the message is already entered, just send.';}catch{manual.open=true;prompt.focus();prompt.select();status.textContent='Automatic copying was unavailable. Return here and copy the selected message manually, then paste and send.';}}
 function download(){const a=document.createElement('a');a.href='career-profile.txt';a.download='Duncan_Burford_Career_Profile.txt';document.body.append(a);a.click();a.remove();}
 document.querySelectorAll('[data-app]').forEach(el=>el.addEventListener('click',()=>{const app=el.dataset.app;void copy(app);if(['gemini','copilot'].includes(app))download();}));
 document.querySelectorAll('input[name="question"]').forEach(el=>el.addEventListener('change',update));
 document.getElementById('clear-question').addEventListener('click',()=>{document.querySelectorAll('input[name="question"]').forEach(el=>el.checked=false);update();});
 document.getElementById('copy').addEventListener('click',()=>{const selected=prompt.value; navigator.clipboard.writeText(selected).then(()=>status.textContent='Message copied. Paste it into your AI chat and send.').catch(()=>{manual.open=true;prompt.focus();prompt.select();status.textContent='Copy the selected message manually.';});});update();
})();
