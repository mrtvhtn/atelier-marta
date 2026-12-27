var FORGE_URL='https://atelier-books.'+'mrtvhtn.workers.dev';
function initBookForge(vlt){
  if(!vlt||document.getElementById('forgeBox'))return;
  var box=el('div','','','margin-top:16px;padding-top:16px;border-top:1px solid rgba(197,155,72,.35);text-align:center');box.id='forgeBox';
  box.appendChild(el('div','crest','✨ Расширенная Мастерская Живых Книг (7 параметров → 2 файла)'));
  var fm=el('form','','','display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:620px;margin:12px auto 0');
  var stInp='padding:9px 12px;border-radius:12px;border:1px solid #c59b48;background:#090e17;color:#f7d78b;font-family:Georgia,serif;font-size:13px;width:100%';
  var tIn=el('input');tIn.placeholder='1. Название книги...';tIn.style.cssText=stInp;
  var mIn=el('input');mIn.placeholder='2. Имя Наставника / Автора...';mIn.style.cssText=stInp;
  var rIn=el('input');rIn.placeholder='3. Для кого книга (имя читателя)...';rIn.style.cssText=stInp;
  var lSel=document.createElement('select');lSel.style.cssText=stInp;
  [['en-GB','4. Язык оригинала: Английский'],['fr-FR','4. Язык оригинала: Французский'],['it-IT','4. Язык оригинала: Итальянский'],['de-DE','4. Язык оригинала: Немецкий'],['he-IL','4. Язык оригинала: Иврит']].forEach(function(x){var o=document.createElement('option');o.value=x[0];o.textContent=x[1];lSel.appendChild(o);});
  var modSel=document.createElement('select');modSel.style.cssText=stInp+';grid-column:1/-1';
  [['game','5. Интерактив: 🧩 Игра / Философская головоломка'],['draw','5. Интерактив: 🎨 Ателье Рисунка (холст JPG)'],['music','5. Интерактив: 🎹 Живой музыкальный инструмент'],['essay','5. Интерактив: 🏛 Философский трактат / Галерея']].forEach(function(x){var o=document.createElement('option');o.value=x[0];o.textContent=x[1];modSel.appendChild(o);});
  var iIn=document.createElement('textarea');iIn.rows=3;iIn.placeholder='6. Главная философская мысль, сюжет, герои и чему книга должна научить...';iIn.style.cssText=stInp+';grid-column:1/-1;resize:vertical';
  var gIn=document.createElement('textarea');gIn.rows=2;gIn.placeholder='7. Пожелания к игре, головоломке, рисунку или ссылки на вашу музыку...';gIn.style.cssText=stInp+';grid-column:1/-1;resize:vertical';
  var btn=el('button','btn','✨ Сгенерировать book_data.js и index.html','padding:10px 18px;font-size:13.5px;grid-column:1/-1');btn.type='submit';
  var st=el('div','','','grid-column:1/-1;font-size:12.5px;color:#a8e6cf;margin-top:4px');
  var dlRow=el('div','','','grid-column:1/-1;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:4px');
  fm.onsubmit=function(e){
    e.preventDefault();dlRow.textContent='';
    var title=tIn.value.trim()||'Новая Книга',mentor=mIn.value.trim()||'Наставник',reader=rIn.value.trim()||'дорогой читатель',lang=lSel.value,mod=modSel.value,idea=iIn.value.trim()||title,extra=gIn.value.trim();
    st.textContent='⏳ Мастерская анализирует все 7 параметров и собирает файлы (10–15 сек)...';
    var pr='Верни ТОЛЬКО чистый JSON без слов вокруг. Создай глубокую живую книгу для салона Atelier de Marta. Название: '+title+'. Наставник: '+mentor+'. Адресат (читатель): '+reader+'. Язык оригинала: '+lang+'. Главная мысль и сюжет: '+idea+'. Особые пожелания к интерактиву/игре/музыке: '+extra+'. Верни JSON: {"sub":"подзаголовок","go":"приветствие наставника для '+reader+' на языке оригинала","gr":"приветствие для '+reader+' на русском","ch":[{"n":"I","t":"заголовок","o":"3 предложения оригинала","r":"перевод на русский","m":"философский смысл"},{"n":"II","t":"заголовок","o":"3 предложения оригинала","r":"перевод на русский","m":"смысл"},{"n":"III","t":"заголовок","o":"3 предложения оригинала","r":"перевод на русский","m":"смысл"},{"n":"IV","t":"заголовок","o":"3 предложения оригинала","r":"перевод на русский","m":"смысл"}],"w":[{"o":"ключевая фраза оригинала","tr":"[транскрипция]","n":"смысл"},{"o":"фраза 2","tr":"[транскрипция]","n":"смысл"},{"o":"фраза 3","tr":"[транскрипция]","n":"смысл"}],"game":[{"q":"загадка или символ из книги","a":"разгадка и глубокий смысл"},{"q":"загадка 2","a":"разгадка 2"},{"q":"загадка 3","a":"разгадка 3"},{"q":"загадка 4","a":"разгадка 4"}],"essay":"подробный философский вывод и напутствие для '+reader+' (4-5 предложений)"}';
    fetch(FORGE_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:pr})}).then(function(r){return r.json();}).then(function(d){
      var raw=(d.reply||'').replace(/```json|```/g,'').trim(),j0=raw.indexOf('{'),j1=raw.lastIndexOf('}');
      if(j0<0||j1<0)throw new Error();
      var data=JSON.parse(raw.slice(j0,j1+1));
      var dataJs='var BOOK_CFG='+JSON.stringify({title:title,mentor:mentor,reader:reader,lang:lang,mod:mod,idea:idea,extra:extra,data:data,api:FORGE_URL})+';';
      var idxHtml=buildForgeIndex(title,mod);
      var b1=el('button','btn','📥 1. Скачать book_data.js','font-size:12.5px');b1.onclick=function(){dlBlob(dataJs,'book_data.js','application/javascript');};
      var b2=el('button','btn','📥 2. Скачать index.html','font-size:12.5px');b2.onclick=function(){dlBlob(idxHtml,'index.html','text/html');};
      dlRow.appendChild(b1);dlRow.appendChild(b2);
      st.textContent='✅ Книга «'+title+'» собрана по всем 7 параметрам! Скачай оба файла.';
    }).catch(function(){st.textContent='⚠️ Сервер задумался — нажми кнопку ещё раз.';});
  };
  [tIn,mIn,rIn,lSel,modSel,iIn,gIn,btn,st,dlRow].forEach(function(x){fm.appendChild(x);});
  box.appendChild(fm);vlt.appendChild(box);
}
function dlBlob(txt,name,mime){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:mime+';charset=utf-8'}));a.download=name;a.click();}
