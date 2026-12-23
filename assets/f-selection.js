'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const data={
  join:{label:'가입',summary:'새로 인터넷을 이용할 상황을 확인합니다.',field:'이용 상황',options:['처음 인터넷 가입','새 집으로 이사','기존 회선 추가 가입','상담 후 결정']},
  change:{label:'변경',summary:'기존 인터넷 이용 조건을 바꾸고 싶을 때 선택하세요.',field:'변경 상황',options:['다른 통신사로 변경','현재 상품 조건 변경','약정이 끝났거나 종료 예정','상담 후 결정']},
  check:{label:'점검',summary:'가입을 결정하기 전, 현재 이용 조건부터 확인합니다.',field:'궁금한 내용',options:['현재 이용 요금','인터넷 속도와 이용 환경','약정 기간 및 결합 조건','우선 전반적으로 점검']}
 };
 const p=new URLSearchParams(location.search),select=document.getElementById('situation'),speed=document.getElementById('speed'),carrier=document.getElementById('carrier');
 const buttons=[...document.querySelectorAll('[data-intent]')];
 function setIntent(key){if(!Object.hasOwn(data,key))key='join';const item=data[key];document.getElementById('intent-title').textContent=item.label+' 상담 안내';document.getElementById('intent-summary').textContent=item.summary;document.getElementById('situation-label').textContent=item.field;select.replaceChildren(new Option('선택해 주세요',''),...item.options.map(x=>new Option(x,x)));buttons.forEach(b=>{const on=b.dataset.intent===key;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}
 buttons.forEach(b=>b.addEventListener('click',()=>setIntent(b.dataset.intent)));setIntent(p.get('intent'));
 if(['100M','500M','1G'].includes(p.get('speed')))speed.value=p.get('speed');
 const carriers={sk:'SK브로드밴드',kt:'KT',lg:'LG U+'};
 if(Object.hasOwn(carriers,p.get('carrier')))carrier.value=carriers[p.get('carrier')];
 const situations={move:'새 집으로 이사',contract:'약정이 끝났거나 종료 예정',bill:'현재 이용 요금',slow:'인터넷 속도와 이용 환경'};
 const selected=Object.hasOwn(situations,p.get('situation'))?situations[p.get('situation')]:null;
 if(selected&&[...select.options].some(x=>x.value===selected))select.value=selected;
});
