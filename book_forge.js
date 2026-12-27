var FORGE_URL='https://atelier-books.'+'mrtvhtn.workers.dev';
function initBookForge(vlt){
  if(!vlt||document.getElementById('forgeBox'))return;
  var box=el('div','','','margin-top:14px;padding-top:14px;border-top:1px solid rgba(197,155,72,.35);text-align:center');box.id='forgeBox';
  box.appendChild(el('div','crest','✨ Конструктор Живых Книг • Генератор нового кодекса'));
  var fm=el('form','','','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px');
  var tIn=el('input');tIn.id='fgTitle';tIn.placeholder='Название книги (напр. Дюймовочка)...';tIn.style.cssText='padding:8px 12px;border-radius:12px;border:1px solid #c59b48;background:#090e17;color:#f7d78b;font-family:Georgia,serif;font-size:13px';
  var mIn=el('input');mIn.id='fgMentor';mIn.placeholder='Наставник (напр. Г.Х. Андерсен)...';mIn.style.cssText='padding:8px 12px;border-radius:12px;border:1px solid #c59b48;background:#090e17;color:#f7d78b;font-family:Georgia,serif;font-size:13px';
  var lSel=document.createElement('select');lSel.id='fgLang';lSel.style.cssText='padding:8px 10px;border-radius:12px;border:1px solid #c59b48;background:#090e17;color:#f7d78b;font-family:Georgia,serif;font-size:13px';
  [['en-GB','Оригинал: Английский'],['fr-FR','Оригинал: Французский'],['it-IT','Оригинал: Итальянский'],['de-DE','Оригинал: Немецкий'],['he-IL','Оригинал: Иврит']].forEach(function(x){var o=document.createElement('option');o.value=x[0];o.textContent=x[1];lSel.appendChild(o);});
  var iIn=el('input');iIn.id='fgIdea';iIn.placeholder='Главная мысль и сюжет книги...';iIn.style.cssText='width:100%;max-width:520px;padding:8px 12px;border-radius:12px;border:1px solid #c59b48;background:#090e17;color:#f7d78b;font-family:Georgia,serif;font-size:13px';
  var btn=el('button','btn','✨ Сгенерировать файл книги','padding:8px 16px;font-size:13px');btn.type='submit';
  var st=el('div','','','width:100%;font-size:12.5px;color:#a8e6cf;margin-top:6px');st.id='fgStat';
  fm.onsubmit=function(e){
    e.preventDefault();
    var title=tIn.value.trim()||'Новая Живая Книга',mentor=mIn.value.trim()||'Мудрый Наставник',lang=lSel.value,idea=iIn.value.trim()||title;
    st.textContent='⏳ Мастерская пишет главы и настраивает голос наставника (10 сек)...';
    var prompt='Верни ТОЛЬКО чистый JSON без слов вокруг. Книга: '+title+'. Идея: '+idea+'. Наставник: '+mentor+'. Язык оригинала: '+lang+'. Формат: {"sub":"подзаголовок","go":"приветствие на языке оригинала","gr":"приветствие на русском","ch":[{"n":"I","t":"название","o":"2 предложения на языке оригинала","r":"перевод на русский","m":"смысл главы"},{"n":"II","t":"название","o":"2 предложения на языке оригинала","r":"перевод на русский","m":"смысл главы"},{"n":"III","t":"название","o":"2 предложения на языке оригинала","r":"перевод на русский","m":"смысл главы"}],"w":[{"o":"фраза оригинала","tr":"[транскрипция]","n":"смысл"},{"o":"фраза 2","tr":"[транскрипция]","n":"смысл"}]}';
    fetch(FORGE_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:prompt})}).then(function(r){return r.json();}).then(function(d){
      var raw=(d.reply||'').replace(/```json|```/g,'').trim();
      var j0=raw.indexOf('{'),j1=raw.lastIndexOf('}');
      if(j0===-1||j1===-1)throw new Error('no json');
      var data=JSON.parse(raw.slice(j0,j1+1));
      var html=buildLivingBookHTML(title,mentor,lang,idea,data);
      var blob=new Blob([html],{type:'text/html;charset=utf-8'});
      var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='index.html';a.click();
      st.textContent='✅ Готово! Файл index.html для книги «'+title+'» скачан на устройство!';
    }).catch(function(){st.textContent='⚠️ Сервер задумался — нажми кнопку ещё раз.';});
  };
  fm.appendChild(tIn);fm.appendChild(mIn);fm.appendChild(lSel);fm.appendChild(iIn);fm.appendChild(btn);fm.appendChild(st);
  box.appendChild(fm);vlt.appendChild(box);
}
function buildLivingBookHTML(title,mentor,lang,idea,data){
  var cfg=JSON.stringify({title:title,mentor:mentor,lang:lang,idea:idea,data:data}).replace(/<\//g,'<\\/');
  var u=FORGE_URL;
