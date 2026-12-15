import{$ as r,a as t,t as o,c as s}from"./common-Dy4xa_5V.js";import{createEditor as u}from"./editor-NAnGzuhr.js";import{b}from"./exports-DRYTQD2a.js";import"./preload-helper-PPVm8Dsz.js";const p=`<div class="rich-editor">
  <div class="editor-tools" role="group" aria-label="본문 서식">
    <select aria-label="문단 스타일" id="heading">
      <option value="">본문</option><option value="2">제목 1</option><option value="3">제목 2</option>
    </select>
    <div>
      <button type="button" data-cmd="undo" title="실행 취소" aria-label="실행 취소"><i data-lucide="undo-2"></i></button>
      <button type="button" data-cmd="redo" title="다시 실행" aria-label="다시 실행"><i data-lucide="redo-2"></i></button>
    </div>
    <div>
      <button type="button" data-cmd="bold" title="굵게" aria-label="굵게"><i data-lucide="bold"></i></button>
      <button type="button" data-cmd="italic" title="기울임" aria-label="기울임"><i data-lucide="italic"></i></button>
      <button type="button" data-cmd="underline" title="밑줄" aria-label="밑줄"><i data-lucide="underline"></i></button>
      <button type="button" data-cmd="strike" title="취소선" aria-label="취소선"><i data-lucide="strikethrough"></i></button>
    </div>
    <div>
      <button type="button" data-cmd="left" title="왼쪽 정렬" aria-label="왼쪽 정렬"><i data-lucide="align-left"></i></button>
      <button type="button" data-cmd="center" title="가운데 정렬" aria-label="가운데 정렬"><i data-lucide="align-center"></i></button>
      <button type="button" data-cmd="right" title="오른쪽 정렬" aria-label="오른쪽 정렬"><i data-lucide="align-right"></i></button>
    </div>
    <div>
      <button type="button" data-cmd="ordered" title="번호 목록" aria-label="번호 목록"><i data-lucide="list-ordered"></i></button>
      <button type="button" data-cmd="bullet" title="글머리 기호" aria-label="글머리 기호"><i data-lucide="list"></i></button>
      <button type="button" data-cmd="blockquote" title="인용문" aria-label="인용문"><i data-lucide="quote"></i></button>
    </div>
    <div>
      <button type="button" data-cmd="link" title="링크" aria-label="링크"><i data-lucide="link-2"></i></button>
      <button type="button" data-cmd="clean" title="서식 지우기" aria-label="서식 지우기"><i data-lucide="remove-formatting"></i></button>
    </div>
  </div>
  <div id="link-fields" hidden>
    <input class="krds-input small" id="url" aria-label="링크 주소" placeholder="https://">
    <button type="button" class="krds-btn small secondary" id="set-link">적용</button>
    <button type="button" class="krds-btn small tertiary" id="remove-link">링크 해제</button>
    <button type="button" class="icon-btn" aria-label="링크 입력 닫기" id="close-link"><i data-lucide="x"></i></button>
  </div>
  <div id="rich-body" class="rich-content"></div>
</div>
`,m=`<div class="downloads">
  <button type="button" class="krds-btn small tertiary" id="excel"><i data-lucide="file-spreadsheet"></i>엑셀 다운로드</button>
  <button type="button" class="krds-btn small tertiary" id="export" aria-label="CSV 다운로드"><i data-lucide="download"></i>CSV</button>
</div>
`,l=r(".sample");for(const i of l){const n=t(".preview",i),e=n.id==="sample-editor"?`<span id="body-label">내용</span><span id="length"></span>
`+p+`
<p hidden id="input-error"></p>`:n.id==="sample-download"?m:n.innerHTML.trim().replace(/\n {10}/g,`
`),a=t("pre",i);t("code",a).textContent=e;const d=t(".show-code",i);d.onclick=()=>{a.hidden=!a.hidden,d.setAttribute("aria-expanded",String(!a.hidden)),d.textContent=a.hidden?"HTML 보기":"HTML 닫기"},t(".copy-code",i).onclick=async()=>{try{await navigator.clipboard.writeText(e),o("HTML을 복사했습니다.")}catch{a.hidden&&d.click(),window.getSelection().selectAllChildren(a),o("선택한 코드를 복사해 주세요.")}}}function c(){const i=t(".filters [aria-pressed=true]").textContent,n=t("#find").value.trim().toLowerCase();l.forEach(e=>{const a=t("h2",e).textContent+" "+t("code",e).textContent;e.hidden=i!=="전체"&&e.dataset.group!==i||!a.toLowerCase().includes(n)}),t("#no-match").hidden=l.some(e=>!e.hidden)}t("#find").oninput=c;r(".filters button").forEach(i=>i.onclick=()=>{t(".filters [aria-pressed=true]").setAttribute("aria-pressed","false"),i.setAttribute("aria-pressed","true"),c()});t(".btn-accordion").onclick=i=>{const n=i.currentTarget,e=n.classList.toggle("active");n.setAttribute("aria-expanded",String(e)),t(".accordion-item").classList.toggle("active",e),t("#sample-panel").hidden=!e};r(".page-link").forEach(i=>i.onclick=()=>{t(".page-link.active").removeAttribute("aria-current"),t(".page-link.active").classList.remove("active"),i.classList.add("active"),i.setAttribute("aria-current","page"),o(i.textContent+"페이지를 선택했습니다.")});t("#dialog-example").onclick=async()=>{await s("변경 사항을 저장하시겠습니까?","저장")&&o("저장되었습니다.")};t("#toast-example").onclick=()=>o("저장되었습니다.");u(null,"직접 입력하고 서식을 적용해 보세요.");b("공지사항 예시",()=>[["번호","구분","제목","작성자"],[2,"중요","시스템 정기 점검 안내","김관리"],[1,"일반","서비스 이용 안내","이서연"]]);
