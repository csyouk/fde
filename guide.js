const $ = s => document.querySelector(s)
const main = $('#main')
const dialog = $('dialog')
const paths = {
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  files:'M6 3h12a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM4 18q0-1 2-1h14M8 7h8M8 11h5',
  moon:'M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  arrow:'M3 12h17m-7-7 7 7-7 7', back:'M21 12H4m7 7-7-7 7-7',
  up:'M6 18 18 6M6 6h12v12', close:'m6 6 12 12M6 18 18 6',
  check:'m4 12 5 5L20 6',plus:'M4 12h16M12 4v16',
  layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.5'
}
const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML=icon(el.dataset.icon))
const chapters = [
  ['FDE는 어떤 일을 할까?', '고객 곁에서 일하는 엔지니어의 하루',2,[0,1]],
  ['현장에서 문제 찾기','공항 직원과 대화하며 문제 정의하기',2,[0,1]],
  ['온톨로지란 무엇일까?', '객체, 속성, 관계, 액션 살펴보기',3,[2,3]],
  ['흩어진 데이터 연결하기','운항표와 배정표에서 충돌 찾기',3,[3]],
  ['탑승구 변경 실습','실행 조건을 확인하고 액션 적용하기',3,[4,5]],
  ['마무리 퀴즈','새로운 상황에 배운 개념 적용하기',2,[0,2,3,4,5]]
]
const docs = 'https://www.palantir.com/docs/foundry/'
const refs = [
  ['Palantir Blog','A Day in the Life of a Palantir Forward Deployed Software Engineer','FDE의 일과, 개발 과정과 현장 피드백','https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1'],
  ['Palantir Blog','Dev versus Delta','제품 개발 엔지니어와 현장 엔지니어의 초점','https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87'],
  ['Foundry Docs','Ontology overview','조직의 데이터와 업무를 연결하는 온톨로지',docs+'ontology/overview/'],
  ['Foundry Docs','Core concepts','표와 객체의 대응 관계, 타입과 개별 사례의 차이',docs+'ontology/core-concepts/'],
  ['Foundry Docs','Action types','여러 변경을 하나로 묶는 액션과 후속 처리',docs+'action-types/overview/'],
  ['Foundry Docs','Submission criteria','사용자와 대상의 상태에 따른 실행 조건',docs+'action-types/submission-criteria/']
]
const terms = [
  ['FDE · 현장 엔지니어','Forward Deployed Engineer. 고객과 함께 문제를 찾고 현장에서 쓸 소프트웨어를 구현하는 엔지니어예요. 팔란티어의 공식 직무명으로는 FDSE(Forward Deployed Software Engineer)도 쓰여요.',1],
  ['Foundry · 파운드리','팔란티어가 만든 소프트웨어 플랫폼이에요. 여러 곳에 있는 데이터를 모아 연결하고, 이를 활용하는 업무 앱을 만들 수 있어요.',3],
  ['Ontology · 온톨로지','조직에서 다루는 대상과 그 관계, 무엇을 어떻게 바꿀 수 있는지를 데이터와 연결해 놓은 업무 모델이에요.',3],
  ['Object type · 객체 유형','서로 비슷한 대상의 공통 틀이에요. 예를 들어 항공편에는 편명과 도착 예정 시각이 있어요.',3],
  ['Object · 객체','그 틀에 들어가는 특정 대상 하나예요. 예를 들어 오늘 도착하는 FG201편이 하나의 객체예요.',3],
  ['Property · 속성','대상의 특징을 적는 항목이에요. 도착 예정 시각은 속성이고 15시라는 구체적인 값은 속성값이에요.',3],
  ['Link · 관계','두 객체 사이의 구체적인 연결이에요. ‘항공편이 탑승구를 사용한다’가 관계 유형이라면 ‘오늘 FG201편이 A12를 사용한다’는 관계 하나예요.',4],
  ['ID · 식별자','같은 대상을 다른 대상과 구별하는 고유한 값이에요. 매일 같은 편명이 쓰일 수 있어 운항 날짜까지 포함해 정할 수 있어요.',4],
  ['Action · 액션','미리 정의한 규칙대로 객체나 관계를 한 번에 변경하는 작업이에요. ‘탑승구 변경’이라는 액션 유형을 정해 두고 오늘 FG201편에 실행하는 식이에요.',5],
  ['Submission criteria · 실행 조건','누가 어떤 상황에서 액션을 실행할 수 있을지 정한 규칙이에요. 예를 들어 배정 담당자만 빈 탑승구로 바꿀 수 있게 정해요.',5],
  ['Function · 함수','입력값을 받아 결과를 계산하는 코드예요. 여러 항공편의 시간표를 받아 서로 겹치는 시간을 구하는 데 쓸 수 있어요.',5]
]
const num = n => String(n).padStart(2,'0')
const art = n => `<span aria-hidden="true" class="art" style="background-position:${(n-1)%3*50}% ${n>3?100:0}%"></span>`
const link = (n,text,cls='') => `<a href="#${n?'chapter-'+n:'home'}" class="${cls}">${text}</a>`
const btn = (action,text,cls='') => `<button class="${cls}" data-do="${action}">${text}</button>`
const source = id => {
  const [tag,title,description,url] = refs[id]
  return `<a class="source" href="${url}" target="_blank" rel="noopener noreferrer"><div><small>${num(id+1)} / ${tag}</small><b lang="en">${title}</b>${description}</div>${icon('up')}</a>`
}
const storeKey='field-guide-progress-v1'
let saved = {}, dark = false
try {
  saved = JSON.parse(localStorage.getItem(storeKey)) || {}
  dark = localStorage.getItem('field-guide-dark')==='true'
} catch {}
let completed = new Set(saved.done || [])
let current = 0, state = saved.state || {}
let last = saved.last || 1
function save(){
  try {
    localStorage.setItem(storeKey,JSON.stringify({done:[...completed],last,state}))
    localStorage.setItem('field-guide-dark',String(dark))
  } catch {}
}
function setTheme(){
  document.body.classList.toggle('dark', dark)
  $('.theme').innerHTML = icon(dark?'sun':'moon')
  $('.theme').ariaLabel = dark?'밝은 화면으로 전환':'어두운 화면으로 전환'
}
setTheme()
function resume(){
  return completed.has(last) ? chapters.findIndex((_,i)=>!completed.has(i+1))+1 || 1 : last
}
const places = [
  ['관제탑','공항에서 일하는 사람','관제탑에서는 항공기 이동을 조율해요. 이번 이야기에서 우리가 만날 사람은 공항 운영팀의 탑승구 배정 담당자예요. 이 사람이 지연 소식을 듣고 어떤 결정을 하는지 알아보세요.',2],
  ['항공편 FG201','객체와 속성','오늘 도착하는 FG201편은 온톨로지에서 하나의 객체예요. ‘도착 예정 시각’은 이 항공편을 설명하는 속성이고, 그 값은 15시예요.',3],
  ['탑승구 A12','관계와 액션','FG201편은 A12에 배정돼 있어요. 그런데 앞 비행기가 늦게 떠난다면 어떻게 할까요? 다른 탑승구로 배정을 바꾸는 액션을 실행해 보세요.',5]
]
function home(){
  const count=completed.size
  const start=count===6?'처음부터 복습하기':count||last>1||Object.keys(state).length?'이어서 학습하기':'학습 시작하기'
  main.innerHTML = `<section class="hero"><div class="wrap hero-inner">
    <div class="intro">
      <div class="kicker"><span class="stripes"></span>PALANTIR 101</div>
      <h1>팔란티어의 FDE와<br>온톨로지 이해하기<span>.</span></h1>
      <p>공항의 항공편 지연 문제를 직접 해결하며<br>FDE의 역할과 온톨로지의 원리를 배워보세요.</p>
      <div class="start">${link(resume(),start+icon('arrow'),'primary')}<span>${icon('clock')} 약 15분 <em>·</em> 6개 챕터</span></div>
    </div>
    <div class="scene">
      <img src="assets/airport.webp" width="1536" height="1024" alt="관제탑과 터미널, 탑승구 옆에 주기한 여객기">
      ${places.map(([place],i)=>`<button data-do="spot:${i}" class="spot p${i}" aria-label="${place} 알아보기">${icon('plus')}<span>${place}</span></button>`).join('')}
    </div>
  </div></section>
  <section class="wrap syllabus" id="contents">
    <div class="sectionhead"><h2>학습 목차</h2><div class="progress"><span><b>${count}</b> / 6 완료</span><progress aria-label="완료한 챕터 수" max="6" value="${count}"></progress></div></div>
    <div class="cards">${chapters.map(([title,desc,time],i)=>link(i+1,`
      <div class="number">CHAPTER ${num(i+1)} ${completed.has(i+1)?'<span class="done">'+icon('check')+'완료</span>':''}</div>
      <h3>${title}</h3>
      <p>${desc}</p>
      <div class="cardfoot">${icon('clock')}${time}분 <span>${icon('arrow')}</span></div>${art(i+1)}`,'card')).join('')}</div>
  </section>`
}
function modal(title,html){
  $('#modal-title').textContent=title
  $('#modal').innerHTML=html
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
}
function filterTerms(){
  const text=$('#search').value.toLowerCase().trim()
  $('#entries').innerHTML=terms.filter(([title,desc])=>(title+desc).toLowerCase().includes(text)).map(([title,desc,ch])=>`<article><h3>${title}</h3><p>${desc}</p>${link(ch,'챕터 '+num(ch)+'에서 보기 '+icon('arrow'),'jump')}</article>`).join('') || '<p>일치하는 용어가 없어요. 다른 단어로 검색해 보세요.</p>'
}
function act(action){
  const [task,arg]=action.split(':')
  switch(task){
    case 'theme': dark=!dark; setTheme(); save(); break
    case 'contents': if(current) location.hash='contents'; else $('#contents').scrollIntoView({behavior:'smooth'});break
    case 'close':dialog.close(); break
    case 'sources':modal('참고 자료','<p>팔란티어가 공개한 영어 원문입니다. 실습 속 공항, 운항 정보와 업무 규칙은 학습을 위해 만든 예시입니다.</p>'+refs.map((_,id)=>source(id)).join(''));break
    case 'terms':modal('용어 사전','<input id="search" type="search" aria-label="용어 검색" placeholder="한글 또는 영어로 검색"><div id="entries"></div>');$('#search').oninput=filterTerms;filterTerms();$('#search').focus();break
    case 'spot':{
      const [place,title,p,ch]=places[arg]
      modal(place,`<article><h3>${title}</h3><p>${p}</p></article>`+link(ch,'관련 실습으로 이동 '+icon('arrow'),'primary'))
      break
    }
    case 'reset':modal('학습 기록 초기화',`<p>이 브라우저에 저장된 실습 답변과 완료 기록을 모두 지울까요?</p><div class="actions">${btn('close','취소','secondary')}${btn('clear','기록 지우기','primary')}</div>`);break
    case 'clear':state={}; completed.clear(); last=1; save(); dialog.close(); location.hash='home'; route();break
    default: lessonAction(task,arg)
  }
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-do]')
  if(button) act(button.dataset.do)
  if(e.target.closest('dialog a[href^="#"]')) dialog.close()
  if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left || e.clientX>dialog.getBoundingClientRect().right || e.clientY<dialog.getBoundingClientRect().top || e.clientY>dialog.getBoundingClientRect().bottom)) dialog.close()
})
function route(){
  const hash=location.hash
  current=Number(hash.match(/^#chapter-([1-6])$/)?.[1]||0)
  document.title=(current?chapters[current-1][0]:'팔란티어의 FDE와 온톨로지 이해하기')+' · Field Guide'
  if(current) { last=current; save(); lesson() } else home()
  main.focus({preventScroll:true})
  if(hash==='#contents') $('#contents').scrollIntoView()
  else window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
window.addEventListener('DOMContentLoaded',route)
