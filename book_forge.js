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
  [['game','5. Интерактив: 🧩 Игра с выбором ответа и сундуком'],['draw','5. Интерактив: 🎨 Ателье Рисунка (холст JPG)'],['music','5. Интерактив: 🎹 Живой музыкальный инструмент / Кольцо'],['essay','5. Интерактив: 🏛 Философский трактат']].forEach(function(x){var o=document.createElement('option');o.value=x[0];o.textContent=x[1];modSel.appendChild(o);});
  var iIn=el('textarea');iIn.rows=3;iIn.placeholder='6. Главная философская мысль, сюжет, герои и чему книга должна научить...';iIn.style.cssText=stInp+';grid-column:1/-1;resize:vertical';
  var gIn=el('textarea');gIn.rows=2;gIn.placeholder='7. Пожелания к игре, вариантам ответа, рисунку или музыке...';gIn.style.cssText=stInp+';grid-column:1/-1;resize:vertical';
  var btn=el('button','btn','✨ Сгенерировать book_data.js и index.html','padding:10px 18px;font-size:13.5px;grid-column:1/-1');btn.type='submit';
  var st=el('div','','','grid-column:1/-1;font-size:12.5px;color:#a8e6cf;margin-top:4px');
  var dlRow=el('div','','','grid-column:1/-1;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:4px');
  function buildLocalData(title,mentor,reader,lang,idea,extra){
    var gMap={'en-GB':'Welcome to the Living Book, '+reader+'!','fr-FR':'Bienvenue dans ce Livre Vivant, '+reader+' !','it-IT':'Benvenuti nel Libro Vivente, '+reader+'!','de-DE':'Willkommen im Lebendigen Buch, '+reader+'!','he-IL':'ברוכים הבאים לספר החי, '+reader+'!'};
    var oMap={'en-GB':'True light and inner kindness always overcome the shadow of fear and pride.','fr-FR':'La vraie lumière et la bonté intérieure triomphent toujours de l’ombre.','it-IT':'La vera luce e la bontà interiore vincono sempre l’ombra.','de-DE':'Wahres Licht und innere Güte besiegen immer den Schatten.','he-IL':'האור האמיתי והטוב הפנימי תמיד מנצחים את הצל.'};
    return {
      go:gMap[lang]||gMap['en-GB'],
      gr:'Добро пожаловать в живую книгу «'+title+'», '+reader+'! Я '+mentor+'. Главная мысль нашего путешествия: '+idea,
      ch:[
        {n:'Глава I',t:'Исток пути и зов света',o:oMap[lang]||oMap['en-GB'],r:'В начале каждого великого странствия стоит выбор сердца. '+idea,m:'Истинная сила рождается не из власти над другими, а из чистоты намерений и верности свету.'},
        {n:'Глава II',t:'Испытание в пути',o:'Every shadow tests the courage of a gentle heart, yet kindness remains unbroken.',r:'Каждая тень испытывает отвагу чуткого сердца, но внутренняя доброта остаётся несломленной. '+(extra||idea),m:'Даже когда вокруг сгущается мрак, верность добру становится тем самым ключом, который открывает путь.'},
        {n:'Глава III',t:'Победа света и гармония',o:'In the end, harmony and love illuminate the entire world.',r:'В финале внутренняя чистота, смелость и любовь преображают весь мир вокруг героя.',m:'Добро побеждает не грубой силой, а тем, что не позволяет сердцу ожесточиться.'}
      ],
      w:[
        {o:'Inner light',tr:'[И́ннер лайт]',n:'«Внутренний свет» — главная опора души в любом испытании.'},
        {o:'Courage of the heart',tr:'[Ка́ридж оф зе харт]',n:'«Отвага сердца» — смелость оставаться верным добру и чести.'}
      ],
      quiz:[
        {q:'В чём главная сила героя книги «'+title+'»?',opts:['В стремлении подчинить других','В чистоте намерений, милосердии и внутренней доброте','В отказе от любых испытаний'],ok:1,win:'Верно! Именно внутренняя доброта и верность свету побеждают любое зло.'},
        {q:'Как сохранить свет в душе, когда вокруг сложные правила и сомнения?',opts:['Поверить страху','Слушать совесть, беречь красоту и не предавать сердце','Ждать чужой подсказки'],ok:1,win:'Заветный ларец открыт! Вы нашли главный ключ книги «'+title+'».'}
      ],
      essay:idea+' — '+(extra||'Пусть эта книга станет живым напоминанием о том, что свет и доброта всегда сильнее тени.')
    };
  }
  function finishForge(title,mentor,reader,lang,mod,idea,extra,data){
    var dataJs='var BOOK_CFG='+JSON.stringify({title:title,mentor:mentor,reader:reader,lang:lang,mod:mod,idea:idea,extra:extra,data:data,api:FORGE_URL})+';';
    var idxHtml=buildForgeIndex(title,mod);
    var b1=el('button','btn','📥 1. Скачать book_data.js','font-size:12.5px');b1.onclick=function(){dlBlob(dataJs,'book_data.js','application/javascript');};
    var b2=el('button','btn','📥 2. Скачать index.html','font-size:12.5px');b2.onclick=function(){dlBlob(idxHtml,'index.html','text/html');};
    dlRow.appendChild(b1);dlRow.appendChild(b2);
    st.textContent='✅ Готово! Нажми обе кнопки ниже, чтобы скачать book_data.js и index.html.';
  }
  fm.onsubmit=function(e){
    e.preventDefault();dlRow.textContent='';
    var title=tIn.value.trim()||'Новая Книга',mentor=mIn.value.trim()||'Наставник',reader=rIn.value.trim()||'читателей',lang=lSel.value,mod=modSel.value,idea=iIn.value.trim()||title,extra=gIn.value.trim();
    st.textContent='⏳ Мастерская собирает книгу...';
    var pr='Output ONLY valid JSON. Book: '+title+'. Mentor: '+mentor+'. Reader: '+reader+'. Lang: '+lang+'. Theme: '+idea+'. Extra: '+extra+'. Format: {"go":"greeting in '+lang+'","gr":"приветствие на русском","ch":[{"n":"I","t":"глава","o":"2 sentences in '+lang+'","r":"перевод","m":"смысл"},{"n":"II","t":"глава 2","o":"2 sentences in '+lang+'","r":"перевод","m":"смысл"}],"w":[{"o":"phrase","tr":"[транскрипция]","n":"смысл"}],"quiz":[{"q":"вопрос","opts":["А","Б","В"],"ok":1,"win":"итог"}],"essay":"вывод"}';
    fetch(FORGE_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:pr})}).then(function(r){return r.json();}).then(function(d){
      var raw=(d.reply||'').replace(/```json|```/g,'').trim(),j0=raw.indexOf('{'),j1=raw.lastIndexOf('}');
      if(j0<0||j1<0)throw new Error();
      finishForge(title,mentor,reader,lang,mod,idea,extra,JSON.parse(raw.slice(j0,j1+1)));
    }).catch(function(){
      finishForge(title,mentor,reader,lang,mod,idea,extra,buildLocalData(title,mentor,reader,lang,idea,extra));
    });
  };
  [tIn,mIn,rIn,lSel,modSel,iIn,gIn,btn,st,dlRow].forEach(function(x){fm.appendChild(x);});
  box.appendChild(fm);vlt.appendChild(box);
}
function dlBlob(txt,name,mime){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:mime+';charset=utf-8'}));a.download=name;a.click();}
