const intros = [
  'FDE는 고객 곁에서 일하는 소프트웨어 엔지니어예요. 어떤 결정이 어려운지 현장에서 알아내고, 그 결정을 돕는 도구를 직접 만들어 함께 시험해요.',
  '오늘은 여러분이 공항에 온 FDE예요. 운영팀이 “지연 현황판을 만들어 주세요”라고 요청했어요. 담당자가 그 화면을 보고 무슨 일을 해야 하는지부터 물어볼까요?',
  '팔란티어의 온톨로지는 회사의 일을 소프트웨어 안에 옮겨 놓은 모델이에요. 데이터에 담긴 대상이 무엇이고, 서로 어떻게 연결되며, 누가 무엇을 바꿀 수 있는지 정해요.',
  '운항팀은 비행 시간을 기록하고, 시설팀은 탑승구를 배정해요. 두 표를 연결하면 ‘같은 시간에 같은 탑승구를 쓰는 비행기가 있나?’라는 질문에 답할 수 있어요.',
  'FG101편이 늦게 떠나면서 A12에는 15시부터 30분 동안 두 편이 겹쳐요. 15시에 도착할 FG201편의 탑승구를 바꿔 보세요. 변경할 때는 권한과 시간표를 함께 확인해야 해요.',
  '공항에서 배운 내용을 도서관에 적용해 볼까요? 다섯 문제를 풀면 첫 시도 점수와 다시 살펴볼 개념을 알려드려요.'
]
const takeaway = [
  'FDE는 Forward Deployed Engineer의 줄임말이에요. 팔란티어는 Forward Deployed Software Engineer(FDSE)라는 직무명과 ‘델타’라는 별칭도 써요. 제품 엔지니어가 여러 고객에게 필요한 공통 기능에 집중한다면, FDE는 한 고객의 업무에 여러 기능을 조합하고 필요한 코드를 작성해요. 현장에서 발견한 개선점은 제품팀에도 전달해요.',
  '“현황판을 만들어 주세요”라는 요청이 “배정 담당자가 지연 소식을 들으면 다른 비행기와 겹치지 않는 탑승구를 찾아 바꾼다”라는 구체적인 업무로 바뀌었어요. 적용 전후에 재배정 시간과 중복 배정 건수를 비교하면 실제로 나아졌는지 알 수 있어요.',
  'FDE는 현장 사람들과 어떤 대상과 규칙이 필요한지 정해요. 온톨로지는 이 약속을 데이터와 연결해서 여러 앱이 같은 의미와 규칙을 쓰게 해 줘요. 화면에 그린 선은 그중 관계를 보여 주는 한 가지 방법이에요.',
  '표에서 같은 항공편을 찾으려면 식별자(ID)가 필요해요. 이 예시는 하루치라 편명으로 연결했어요. 날짜가 다른 FG201편까지 다룬다면 운항일과 편명을 함께 쓰는 등 각 운항을 구별해야 해요. 그래야 엉뚱한 날의 탑승구를 바꾸지 않아요.',
  '탑승구 변경이 액션 유형이라면, 오늘 FG201편을 C07로 옮기는 것은 그 유형을 한 번 실행한 거예요. 온톨로지를 읽는 앱은 바뀐 관계를 볼 수 있어요. 외부 전광판이나 문자 시스템까지 갱신하려면 별도의 연동을 설정해야 해요.',
  'FDE는 사람과 함께 일하며 문제를 풀어 내는 엔지니어예요. 온톨로지는 그 일을 소프트웨어로 표현하는 방법이에요. 다른 현장에서도 “누가 어떤 대상을 보고, 어떤 규칙에 따라 무엇을 바꾸나?”라고 물어보세요.'
]
const day = [
  ['09:00','업무 관찰','담당자가 지연 전화를 받자 운항표와 탑승구 배정표를 번갈아 열어요. FDE가 옆에서 보니 빈 탑승구를 찾는 동안 전화가 계속 쌓여요.','어떤 결정에 시간이 가장 많이 드는지 적어 둬요.'],
  ['11:00','데이터 연결','운항팀은 ‘편명’, 시설팀은 ‘항공편 번호’라고 불러요. 같은 항공편인지 두 팀에 확인한 뒤 소프트웨어에서 두 표를 연결해요.','같은 탑승구에서 시간이 겹치는 항공편을 찾아요.'],
  ['14:00','첫 버전 개발','팔란티어의 데이터 플랫폼인 파운드리(Foundry)로 겹치는 시간을 보여 주는 화면을 만들어요. 빈 탑승구를 찾는 계산을 구현하고 담당자에게 시연해요.','실제 사용자가 직접 눌러 볼 수 있는 도구가 생겨요.'],
  ['16:00','현장 테스트','담당자가 “지금 비어 있어도 20분 뒤에 예약이 있으면 못 써요”라고 말해요. FDE는 사용 시간 전체를 확인하도록 수정하고 옛 운항 기록으로 다시 시험해요.','새 규칙을 코드에 담고, 배포한 뒤에도 결과를 확인해요.']
]
const interview = [
  ['지연을 알게 되면 무엇부터 확인하세요?', '앞 비행기가 언제 떠나는지 봐요. 오늘은 FG101편이 14시 40분에 떠날 예정이었는데, 15시 30분까지 A12를 써야 해요.'],
  ['어느 항공편이 영향을 받나요?', '15시에 도착하는 FG201편도 A12로 와요. 짐을 내리고 정리하는 데 40분이 걸려서 15시 40분까지 자리가 필요해요.'],
  ['누가 배정을 바꿀 수 있나요?', '안내 직원은 조회만 해요. 배정 담당자가 40분 내내 비는 탑승구를 찾아서 변경을 확정해요.']
]
const concepts = [
  ['객체','Object','오늘 도착하는 FG201편과 탑승구 A12는 각각 하나의 객체예요. 항공편이라는 공통 틀을 ‘객체 유형’이라고 해요. 오늘의 FG101편과 FG201편은 같은 유형에 속하는 서로 다른 객체예요.'],
  ['속성','Property','항공편을 설명하는 정보예요. ‘도착 예정 시각’이 속성이라면 ‘15:00’은 그 값이에요. 시간이 바뀌어도 같은 항공편을 계속 추적할 수 있어요.'],
  ['관계','Link','FG201편이 A12를 사용한다는 연결이에요. ‘항공편이 탑승구를 사용한다’라는 관계 유형을 정의해 두면 반대로 A12를 사용할 항공편도 찾을 수 있어요.'],
  ['액션','Action','배정 담당자가 탑승구를 바꾸면 기존 연결을 끊고 새로운 연결을 만들어요. 이 두 변경을 한 번에 처리하는 규칙을 정의할 수 있어요. 아래에서 바뀐 결과를 미리 볼 수 있어요.']
]
const quiz = [
  ['사서가 “연체 현황판이 필요해요”라고 해요. FDE가 업무를 이해하는 데 가장 도움이 될 질문은?', ['표에 어떤 색을 쓸까요?', '연체 목록을 본 다음 어떤 일을 하세요?', '그래프를 몇 개 넣을까요?'],1,'사서가 연체 도서를 확인한 뒤 반납 안내를 보낸다면, 그 과정에서 시간이 걸리는 부분을 찾아야 해요.',2],
  ['도서관에 같은 책이 세 권 있어요. 그중 객체 하나에 해당하는 것은?', ['도서라는 공통 유형','대출 상태라는 항목','등록 번호 B-17이 붙은 한 권'],2,'등록 번호가 있는 한 권이 개별 객체예요. 같은 제목의 책도 각각 다른 객체로 다룰 수 있어요.',3],
  ['B-17의 ‘반납 예정일’이 9월 10일이에요. 속성의 이름은 무엇일까요?', ['반납 예정일','9월 10일','도서 B-17'],0,'반납 예정일은 속성이고 9월 10일은 속성값이에요.',3],
  ['회원과 도서 사이의 관계를 표현한 문장은?', ['회원의 이름은 민지예요.','민지가 B-17을 빌렸어요.','B-17의 쪽수는 200쪽이에요.'],1,'누가 어떤 책을 빌렸는지 나타내는 연결은 관계예요. 이름과 쪽수는 각각의 속성이에요.',4],
  ['예약자가 없을 때만 대출을 연장할 수 있어요. 어떤 설계가 이 규칙을 지킬까요?', ['예약 여부를 검사한 뒤 반납 예정일을 바꾸는 액션을 만들어요.','연체 중인 책 목록만 보여 줘요.','예약 여부와 관계없이 반납 예정일을 입력하게 해요.'],0,'실행 조건에서 예약 여부를 확인하고, 통과한 경우에만 날짜를 변경해요. 공항에서 탑승구 사용 시간을 확인한 것과 같은 원리예요.',5]
]
function tabs(key,labels,value){
  return '<div class="switch">'+labels.map((label,i)=>`<button aria-pressed="${i===value}" data-do="${key}:${i}" class="${i===value?'selected':''}">${label}</button>`).join('')+'</div>'
}
function feedback(ok,body,title=ok?'맞았어요!':'다시 생각해 보세요'){
  return `<div role="status" class="result ${ok?'good':''}"><strong>${title}</strong><p>${body}</p></div>`
}
function options(task,labels,value,locked=false){
  return labels.map((label,i)=>`<button class="option ${value===i?'selected':''}" data-do="${task}:${i}" aria-pressed="${value===i}" ${locked?'disabled':''}><span>${String.fromCharCode(65+i)}</span>${label}${value===i?icon('check'):''}</button>`).join('')
}
function check(title,labels,correct,replies){
  return `<h3>${title}</h3>`+options('answer',labels,state[current]?.answer)+(state[current]?.answer!=null?feedback(state[current].answer===correct,replies[state[current].answer]):'')
}
function dayLab(s){
  const idx=s.time||0
  const [time,title,text,result]=day[idx]
  return `<h2>공항에 온 FDE의 하루</h2><p>시간을 눌러 어떤 일이 일어나는지 따라가 보세요.</p>
    ${tabs('time',day.map(d=>d[0]),idx)}
    <div class="panel"><h3>${time} &nbsp; ${title}</h3><p>${text}</p><p><b>이 단계에서</b> &nbsp;${result}</p></div>
    ${check('담당자가 “추천된 탑승구를 쓸 수 없다”고 해요. 어떻게 할까요?', ['추천 목록에 탑승구를 더 많이 표시해요.','담당자와 실제 사례를 재현하고 빠진 규칙을 찾아 수정해요.','오류 내용을 전달하고 다음 프로젝트로 넘어가요.'],1,[
      '후보를 늘려도 잘못된 추천이 반복될 수 있어요. 왜 쓸 수 없는지부터 확인해 보세요.',
      'FDE는 현장에 돌아가 결과를 확인하고, 업무 규칙을 코드에 반영해 다시 시험해요.',
      '오류를 공유하는 일도 필요하지만, 사용자가 실제로 문제를 해결할 수 있는지 확인하는 과정이 남았어요.'
    ])}`
}
function interviewLab(s){
  const seen=s.asked||[]
  return `<h2>배정 담당자에게 질문하기</h2>
    <div class="message"><b>공항 운영팀 · 이지우</b><p>“한 편만 늦어져도 다른 비행기를 어디로 보낼지 찾느라 정신이 없어요.”</p></div>
    <div class="row"><b>무엇을 물어볼까요?</b><small>질문 ${seen.length} / 3</small></div>
    ${interview.map(([question,reply],i)=>btn('ask:'+i,question+(seen.includes(i)?icon('check'):''),'option '+(s.ask===i?'selected':''))+(s.ask===i?`<div class="message" role="status"><b>이지우</b><p>“${reply}”</p></div>`:'')).join('')}
    ${seen.length<3?'<p class="note">세 가지 질문을 모두 해 보고 해결할 문제를 골라보세요.</p>':
    check('운영팀이 가장 먼저 풀어야 할 문제는?', ['어제 하루 동안 지연된 비행기 수 집계하기','FG101편이 지연된 원인 예측하기','FG201편이 40분 내내 쓸 수 있는 탑승구를 찾아 재배정하기'],2,[
      '지연 건수로 규모를 알 수 있지만 오늘 15시에 생길 충돌은 그대로예요.',
      '원인 분석도 의미가 있지만 지금 담당자는 곧 도착할 비행기를 어디로 보낼지 결정해야 해요.',
      '누가, 언제, 무엇을 결정해야 하는지 분명해졌어요. 이제 항공편과 탑승구를 소프트웨어에 담아 볼게요.'
    ])}`
}
function ontologyLab(s){
  const idx=s.concept||0
  const [title,term,explain]=concepts[idx]
  const moved=idx===3&&s.preview
  return `<h2>한 장면을 네 가지 개념으로 보기</h2><p>개념이나 그림 속 대상을 눌러 뜻을 확인하세요.</p>
    ${tabs('concept',concepts.map(c=>c[0]),idx)}
    <div class="diagram">
      ${btn('concept:1',art(5)+'<b>FG201</b><small>도착 예정 15:00</small>','node '+(idx===0||idx===1?'selected':''))}
      ${btn('concept:2',moved?'변경됨':'배정됨','edge')}
      ${btn('concept:0',art(4)+'<b>'+(moved?'C07':'A12')+'</b><small>탑승구</small>','node '+(idx===0||moved?'selected':''))}
    </div>
    <div class="panel"><h3>${title} · ${term}</h3><p>${explain}</p>
    ${idx===3?btn('preview',moved?'원래 배정으로 돌아가기':'A12 → C07 변경 미리 보기','primary'):''}</div>
    ${check('“오늘 FG201편은 A12에 배정되어 있다”에서 ‘배정되어 있다’는 무엇인가요?', ['객체','관계','액션'],1,[
      'FG201편과 A12가 각각 객체예요. 두 대상을 이어 주는 부분을 찾아보세요.',
      '두 객체 사이의 현재 연결은 관계예요. 이 연결을 바꾸는 작업이 액션이에요.',
      '‘배정되어 있다’는 현재의 연결을 설명해요. ‘다른 탑승구로 변경하기’가 액션이에요.'
    ])}`
}
function table(head,rows,active=-1,col=-1){
  return `<div class="tablebox"><table><thead><tr>${head.map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead>
    <tbody>${rows.map((row,i)=>`<tr class="${active===i?'highlight':''}">${row.map((value,j)=>`<td class="${j===col?'highlight':''}">${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function dataLab(s){
  const joined=s.key===1
  const selected=s.flight||0
  const cases=[
    ['FG101','14:00','15:30','A12'],
    ['FG201','15:00','15:40','A12'],
    ['FG305','15:20','16:00','B03']
  ]
  const [flight,from,to,gate]=cases[selected]
  return `<h2>두 표에서 같은 항공편 찾기</h2>
    <p>오늘 하루의 기록이에요. 각 표에서 줄의 순서가 다르네요.</p>
    <h3>운항팀 · 탑승구 사용 시간</h3>
    ${table(['편명','시작','종료'],cases.map(r=>r.slice(0,3)),joined?selected:-1,joined?0:-1)}
    <h3>시설팀 · 탑승구 배정</h3>
    ${table(['항공편 번호','탑승구'],[2,0,1].map(i=>[cases[i][0],cases[i][3]]),joined?[1,2,0][selected]:-1,joined?0:-1)}
    <h3>어떤 기준으로 두 표를 연결할까요?</h3>
    ${tabs('key',['줄 순서','편명 ↔ 항공편 번호','종료 시각'],s.key)}
    ${joined?`<div class="panel"><strong>연결 성공! 항공편을 눌러 살펴보세요.</strong>
    ${tabs('flight',cases.map(row=>row[0]),selected)}
    <p><b>${flight} → ${gate}</b> &nbsp; ${from} ~ ${to}</p>
    <p>${selected===2?'이 표에서 B03을 쓰는 항공편은 FG305편 하나예요.':'A12를 쓰는 다른 편도 있어요. 두 편이 동시에 자리를 필요로 하는 시간을 찾아보세요.'}</p></div>
    ${check('A12에서 FG101편과 FG201편이 겹치는 시간은?', ['14:00 ~ 15:00','15:00 ~ 15:40','15:00 ~ 15:30'],2,[
      'FG201편의 사용은 15시에 시작해요. 두 편이 모두 있는 시간을 찾아보세요.',
      'FG101편은 15시 30분에 자리를 떠나요. 마지막 10분은 FG201편만 쓰게 돼요.',
      '두 항공편을 A12라는 객체로 연결하니 30분 동안 겹친다는 사실이 드러났어요.'
    ])}`:s.key!=null?feedback(false,s.key===0?'첫 줄끼리 연결하면 FG101편이 FG305편의 B03에 배정돼요. 줄 순서는 바뀔 수 있어요.':'시설팀의 표에는 종료 시각이 없어요. 두 표에 공통으로 들어 있는 값을 찾아보세요.') : ''}`
}
const gates = [
  ['A12','FG101',0,50,'14:00 ~ 15:30'],
  ['B03','FG305',40,40,'15:20 ~ 16:00'],
  ['C07','FG410',0,20,'14:10 ~ 15:00']
]
function gateAvailable(index){
  // Minutes from 14:40. FG201 needs [15:00, 15:40).
  const [, ,start,duration]=gates[index]
  return start+duration<=20 || start>=60
}
function gateLab(s){
  const role=s.role||0, target=s.gate??1
  const available=gateAvailable(target)
  const eligible=available&&role===1
  if(s.applied){
    return `<h2>탑승구 배정이 변경됐어요</h2>
      ${feedback(true,'기존의 FG201 → A12 연결을 끊고 FG201 → C07을 새로 연결했어요. FG101편은 원래 자리에서 출발할 수 있어요.','액션 실행 완료')}
      ${schedule(true)}
      <h3>같은 관계를 읽는 두 화면</h3>
      ${table(['화면','변경 전','변경 후'],[['운영팀 배정표','FG201 · A12','FG201 · C07'],['안내팀 조회','FG201 · A12','FG201 · C07']],-1,2)}
      <p class="note">브라우저 안의 모의 실습입니다. 실제 공항 시스템에 연결되지 않습니다.</p>
      ${btn('redo','다른 조건으로 다시 실습하기','jump')}`
  }
  const reason = target===0?'A12는 기존 배정이에요. FG101편과 30분이 겹쳐요.':target===1?'B03은 15시 20분부터 FG305편이 사용해요. 마지막 20분이 겹쳐요.':'C07은 15시부터 비어 있어 40분 내내 쓸 수 있어요.'
  return `<h2>FG201편의 탑승구 변경하기</h2>
    <p>15:00 ~ 15:40 사이에 빈 탑승구를 찾으세요. 이 실습에서는 앞 항공편이 떠나면 바로 사용할 수 있어요.</p>
    ${schedule(false)}
    <h3>1. 내 역할 선택</h3>
    ${tabs('role',['안내 직원','배정 담당자'],role)}
    <h3>2. 변경할 탑승구 선택</h3>
    ${tabs('gate',gates.map(r=>r[0]),target)}
    <div class="panel">
      <strong>실행 조건 확인</strong>
      <p>${role?'✓ 변경 권한이 있어요.':'× 안내 직원은 배정을 조회할 수만 있어요.'}</p>
      <p>${available?'✓':'×'} ${reason}</p>
    </div>
    ${btn('apply','배정 변경 실행 '+icon('arrow'),'primary')}
    ${s.tried&&!eligible?feedback(false,[role?'':'배정 담당자로 역할을 바꿔 보세요.',available?'':'겹치는 시간이 없는 다른 탑승구를 골라보세요.'].join(' '),'실행 거절 · 기존 배정을 유지했어요'):''}`
}
function schedule(applied){
  return `<div class="schedule" aria-label="탑승구 시간표">
    <div class="timeline axis"><div>14:40</div><div>15:00</div><div>15:20</div><div>15:40</div><div>16:00</div></div>
    ${gates.map(([name,flight,start,duration,time])=>`<div class="timeline"><b>${name}</b><div>
    <span title="${time}" style="left:${start*1.25}%;width:${duration*1.25}%">${flight}</span>
    ${applied&&name==='C07'?'<span class="target" style="left:25%;width:50%">FG201</span>':''}</div></div>`).join('')}
    ${applied?'':'<div class="timeline"><b>필요</b><div><span class="target" style="left:25%;width:50%">FG201</span></div></div>'}
    </div>`
}
function quizLab(s){
  const i=s.index||0
  const answers=s.answers||[]
  if(i>=quiz.length){
    const missed=quiz.filter((q,j)=>answers[j]!==q[2])
    return `<div class="final">${art(6)}<h2>첫 시도 정답 ${quiz.length-missed.length} / ${quiz.length}</h2>
      <p>${missed.length?'아래에서 놓친 개념을 확인하고 다시 도전해 보세요.':'모두 맞혔어요! 도서관의 일도 객체와 관계, 액션으로 설명할 수 있겠네요.'}</p></div>
      ${missed.map(([question,choices,correct,explain,ch])=>`<article><h3>${question}</h3><b>정답 · ${choices[correct]}</b><p>${explain}</p>${link(ch,'챕터 '+num(ch)+' 복습하기 '+icon('arrow'),'jump')}</article>`).join('')}
      <div class="actions" style="justify-content:center;margin-top:20px">${btn('redo','퀴즈 다시 풀기','secondary')}</div>`
  }
  const [question,choices,correct,explain]=quiz[i],answered=answers[i]!=null
  const ok=answers[i]===correct
  return `<div class="quizhead"><span class="mono">QUIZ ${num(i+1)} / 05</span><progress aria-label="푼 문제 수" value="${answers.length}" max="5"></progress></div>
    <h2>${question}</h2><br>
    ${options('quiz',choices,answers[i],answered)}
    ${answered?feedback(ok,explain,ok?'정답이에요!':'정답은 '+String.fromCharCode(65+correct)+'예요.')+btn('advance',(i===4?'결과 보기':'다음 문제')+icon('arrow'),'primary'):''}`
}
const labs=[dayLab,interviewLab,ontologyLab,dataLab,gateLab,quizLab]
const solved=[
  s=>s.answer===1,
  s=>s.asked?.length===3&&s.answer===2,
  s=>s.answer===1,
  s=>s.key===1&&s.answer===2,
  s=>s.applied,
  s=>s.index===quiz.length
]
function lesson(){
  const [title,,time,sources]=chapters[current-1]
  main.innerHTML=`<section class="wrap lesson">
    <div class="crumb">${link(0,icon('back')+'처음으로')}<div class="progress"><span>챕터 ${current} / 6</span><progress max="6" value="${current}" aria-label="현재 챕터"></progress></div></div>
    <div class="layout">
      <aside class="stepnav" aria-label="챕터 목록"></aside>
      <div>
        <div class="lessonhead"><div><div class="number">CHAPTER ${num(current)} &nbsp; / &nbsp; ${time}분</div><h1>${title}</h1></div>${art(current)}</div>
        <p class="lead">${intros[current-1]}</p>
        <div class="lab" tabindex="-1"></div>
        <div class="review"><h2>기억할 한 가지</h2><p>${takeaway[current-1]}</p></div>
        <div class="endnav"></div>
        <details><summary>이 챕터의 공식 출처 (${sources.length})</summary>${sources.map(source).join('')}</details>
        <p class="note">이 가이드의 공항과 도서관 이야기는 개념을 설명하기 위한 가상의 예시입니다.</p>
      </div>
    </div></section>`
  renderLab()
}
function renderLab(){
  const s=state[current]||{}
  const ready=solved[current-1](s)
  if(ready) completed.add(current)
  $('.lab').innerHTML=labs[current-1](s)
  $('.stepnav').innerHTML=chapters.map(([t],i)=>link(i+1,`<span>${num(i+1)}</span>${t}${completed.has(i+1)?icon('check'):''}`,current===i+1?'active':'')).join('')
  $('.endnav').innerHTML=link(current-1,icon('back')+(current===1?'처음으로':'이전 챕터'),'secondary')+
    (ready?link(current===6?0:current+1,(current===6?'학습 목차로':'다음 챕터')+icon('arrow'),'primary'):
    btn('hint',current===6?'퀴즈 이어 풀기':'실습 마치기','primary'))
  save()
}
function lessonAction(task,arg){
  if(!current)return
  const s=state[current]??={}
  const value=Number(arg)
  const previous=document.activeElement?.dataset.do
  let scroll=false
  switch(task){
    case 'ask':s.asked=[...new Set([...(s.asked||[]),value])];s.ask=value;break
    case 'time':case 'concept':case 'flight':case 'answer':s[task]=value;break
    case 'role':case 'gate':s[task]=value;s.tried=false;break
    case 'key':s.key=value;delete s.answer;break
    case 'preview':s.preview=!s.preview;break
    case 'apply':s.applied=s.role===1&&gateAvailable(s.gate??1);s.tried=true;scroll=s.applied;break
    case 'quiz':(s.answers??=[])[s.index||0]=value;break
    case 'advance':s.index=(s.index||0)+1;scroll=true;break
    case 'redo':delete state[current];scroll=true;break
    case 'hint':{
      const target=$('.lab .result')||$('.lab .option:not([disabled])')||$('.lab .switch')||$('.lab')
      target.scrollIntoView({block:'center',behavior:'smooth'})
      target.focus({preventScroll:true})
      if(current<6){
        let help=$('#helper')
        if(!help){
          help=document.createElement('p');help.id='helper';help.className='result';help.role='status'
          target.before(help)
        }
        help.textContent=current===5?'배정 담당자가 되어 40분 동안 비어 있는 탑승구로 변경해 보세요.':current===4&&s.key!==1?'두 표에서 같은 항공편을 연결해 보세요.':current===2&&s.asked?.length!==3?'세 가지 질문을 모두 눌러 답을 들어 보세요.':'선택지에서 알맞은 답을 찾아보세요.'
      }
      return
    }
    default:return
  }
  renderLab()
  if(scroll){
    $('.lab').focus({preventScroll:true})
    $('.lab').scrollIntoView({block:'start'})
  } else {
    if(previous) document.querySelector(`[data-do="${previous}"]`)?.focus({preventScroll:true})
    const output=$('.lab .result')||$('.lab .message[role="status"]')
    if(output&&['answer','apply','quiz','ask'].includes(task)){
      const target=task==='quiz'?$('.lab .primary'):output
      if(target.getBoundingClientRect().bottom>innerHeight-25) target.scrollIntoView({block:'nearest',behavior:'smooth'})
    }
  }
}
