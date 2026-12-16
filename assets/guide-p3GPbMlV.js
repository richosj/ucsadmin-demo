import{$ as s,a as t,t as d,c as b}from"./common-DLbvPyoT.js";import{createEditor as p}from"./editor-DsHjV-Hs.js";import{b as m}from"./exports-URpH1ogq.js";import"./preload-helper-PPVm8Dsz.js";const v=`<div class="rich-editor">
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
`,h=`<div class="downloads">
  <button type="button" class="krds-btn small tertiary" id="excel"><i data-lucide="file-spreadsheet"></i>엑셀 다운로드</button>
  <button type="button" class="krds-btn small tertiary" id="export" aria-label="CSV 다운로드"><i data-lucide="download"></i>CSV</button>
</div>
`,l=s(".sample");for(const e of l){const o=t(".preview",e),i=o.id==="sample-editor"?`<span id="body-label">내용</span><span id="length"></span>
`+v+`
<p hidden id="input-error"></p>`:o.id==="sample-download"?h:o.innerHTML.trim().replace(/\n {10}/g,`
`),a=t("pre",e);t("code",a).textContent=i;const n=t(".show-code",e),r=t("h2",e).textContent.trim(),c=t(".copy-code",e);a.id="code-"+l.indexOf(e),n.setAttribute("aria-controls",a.id),n.setAttribute("aria-label",n.textContent+" · "+r),c.setAttribute("aria-label",c.textContent.trim()+" · "+r),n.onclick=()=>{a.hidden=!a.hidden,n.setAttribute("aria-expanded",String(!a.hidden)),n.textContent=a.hidden?"HTML 보기":"HTML 닫기",n.setAttribute("aria-label",n.textContent+" · "+r)},c.onclick=async()=>{try{await navigator.clipboard.writeText(i),d("HTML을 복사했습니다.")}catch{a.hidden&&n.click(),window.getSelection().selectAllChildren(a),d("선택한 코드를 복사해 주세요.")}}}function u(){const e=t(".filters [aria-pressed=true]").textContent,o=t("#find").value.trim().toLowerCase();l.forEach(i=>{const a=t("h2",i).textContent+" "+t("code",i).textContent;i.hidden=e!=="전체"&&i.dataset.group!==e||!a.toLowerCase().includes(o)}),t("#no-match").hidden=l.some(i=>!i.hidden)}t("#find").oninput=u;s(".filters button").forEach(e=>e.onclick=()=>{t(".filters [aria-pressed=true]").setAttribute("aria-pressed","false"),e.setAttribute("aria-pressed","true"),u()});t(".btn-accordion").onclick=e=>{const o=e.currentTarget,i=o.classList.toggle("active");o.setAttribute("aria-expanded",String(i)),t(".accordion-item").classList.toggle("active",i),t("#sample-panel").hidden=!i};s(".page-link").forEach(e=>e.onclick=()=>{t(".page-link.active").removeAttribute("aria-current"),t(".page-link.active").classList.remove("active"),e.classList.add("active"),e.setAttribute("aria-current","page"),d(e.textContent+"페이지를 선택했습니다.")});t("#dialog-example").onclick=async()=>{await b("변경 사항을 저장하시겠습니까?","저장")&&d("저장되었습니다.")};t("#toast-example").onclick=()=>d("저장되었습니다.");p(null,"직접 입력하고 서식을 적용해 보세요.");m("공지사항 예시",()=>[["번호","구분","제목","작성자"],[2,"중요","시스템 정기 점검 안내","김관리"],[1,"일반","서비스 이용 안내","이서연"]]);
