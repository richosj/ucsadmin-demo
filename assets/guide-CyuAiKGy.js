import{$ as u,a as t,t as d,c as b}from"./common-DmnBBHrE.js";import{createEditor as p}from"./editor-CzWjNrPW.js";import{b as m}from"./exports-DD-ZZ1TF.js";import"./preload-helper-PPVm8Dsz.js";const h=`<div class="rich-editor">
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
`,v=`<div id="krds-masthead" role="region" aria-label="공식 누리집 안내 예시">
  <div class="toggle-wrap">
    <div class="toggle-head">
      <div class="inner">
        <span class="masthead-example">예시</span>
        <span class="nuri-txt">이 누리집은 대한민국 공식 전자정부 누리집입니다.</span>
        <button type="button" class="krds-btn xsmall text toggle-btn" data-action="masthead" aria-expanded="false" aria-controls="masthead-body">
          <span class="masthead-prefix">공식 누리집</span> 확인방법
          <span class="sr-only">열림</span>
        </button>
      </div>
    </div>
    <div class="toggle-body" id="masthead-body" hidden>
      <div class="inner">
        <ul class="krds-info-list decimal masthead-help" role="list">
          <li role="listitem">웹 브라우저 주소창의 주소가 <strong>go.kr</strong> 또는 <strong>or.kr</strong>로 끝나는지 확인합니다.</li>
          <li role="listitem">주소창의 자물쇠를 눌러 보안 연결이 적용됐는지 확인합니다.</li>
          <li role="listitem">누리집 안내에서 운영 주체와 개인정보 처리 안내가 있는지 확인합니다.</li>
        </ul>
      </div>
    </div>
  </div>
</div>
`,f=`<div class="scrim" hidden></div>
<div class="sidebar" id="sidebar">
  <nav aria-label="주 메뉴">
    <ul class="nav-tree">
      <li><a href="./index.html" data-nav data-home><i data-lucide="layout-dashboard"></i>대시보드</a></li>
      <li>
        <button type="button" aria-controls="nav-members" aria-expanded="true"><i data-lucide="users"></i>회원 관리</button>
        <div class="nav-panel" id="nav-members">
          <h2>회원 관리</h2>
          <ul>
            <li><a href="./members.html" data-nav>회원 목록</a></li>
            <li data-edit><a href="./member-write.html" data-nav>회원 등록</a></li>
            <li>
              <button type="button" aria-controls="nav-status" aria-expanded="false">상태별 조회</button>
              <ul id="nav-status" hidden>
                <li><a href="./members.html?status=정상" data-nav>정상 회원</a></li>
                <li><a href="./members.html?status=휴면" data-nav>휴면 회원</a></li>
                <li><a href="./members.html?status=이용정지" data-nav>이용정지 회원</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </li>
      <li>
        <button type="button" aria-controls="nav-service" aria-expanded="true"><i data-lucide="folder-open"></i>콘텐츠 관리</button>
        <div class="nav-panel" id="nav-service">
          <h2>콘텐츠 관리</h2>
          <ul>
            <li><a href="./notices.html" data-nav>공지사항</a></li>
            <li data-edit><a href="./notice-write.html" data-nav>공지 등록</a></li>
            <li><a href="./popups.html" data-nav>메인 팝업 관리</a></li>
            <li><a href="./inquiries.html" data-nav>문의 관리<span class="badge-count" data-waiting></span></a></li>
            <li>
              <button type="button" aria-controls="nav-inquiries" aria-expanded="false">답변 상태별 조회</button>
              <ul id="nav-inquiries" hidden>
                <li><a href="./inquiries.html?status=답변대기" data-nav>답변 대기</a></li>
                <li><a href="./inquiries.html?status=답변완료" data-nav>답변 완료</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </li>
      <li><a href="./statistics.html" data-nav><i data-lucide="chart-no-axes-combined"></i>통계 분석</a></li>
      <li>
        <button type="button" aria-controls="nav-system" aria-expanded="false"><i data-lucide="settings"></i>시스템 관리</button>
        <div class="nav-panel" id="nav-system" hidden>
          <h2>시스템 관리</h2>
          <ul>
            <li data-super><a href="./admins.html" data-nav>관리자 및 권한</a></li>
            <li data-super><a href="./admin-write.html" data-nav>관리자 등록</a></li>
            <li>
              <button type="button" aria-controls="nav-history" aria-expanded="false">활동 이력</button>
              <ul id="nav-history" hidden>
                <li><a href="./logs.html" data-nav>전체 이력</a></li>
                <li>
                  <button type="button" aria-controls="nav-access" aria-expanded="false">접속 이력</button>
                  <ul id="nav-access" hidden>
                    <li><a href="./logs.html?status=로그인" data-nav>로그인 이력</a></li>
                    <li><a href="./logs.html?status=로그아웃" data-nav>로그아웃 이력</a></li>
                  </ul>
                </li>
              </ul>
            </li>
            <li data-super><a href="./menus.html" data-nav>포털 메뉴 관리</a></li>
            <li data-super><a href="./settings.html" data-nav>시스템 설정</a></li>
            <li><a href="./profile.html" data-nav>내 정보 수정</a></li>
          </ul>
        </div>
      </li>
      <li><a href="./guide.html" data-nav><i data-lucide="book-open"></i>컴포넌트 가이드</a></li>
    </ul>
  </nav>
  <button type="button" class="logout" data-logout><i data-lucide="log-out"></i>로그아웃</button>
</div>
`,g=`<div class="downloads">
  <button type="button" class="krds-btn small tertiary" id="excel"><i data-lucide="file-spreadsheet"></i>엑셀 다운로드</button>
  <button type="button" class="krds-btn small tertiary" id="export" aria-label="CSV 다운로드"><i data-lucide="download"></i>CSV</button>
</div>
`,o=u(".sample"),y={"sample-editor":`<span id="body-label">내용</span><span id="length"></span>
`+h+`
<p hidden id="input-error"></p>`,"sample-masthead":v,"sample-navigation":f,"sample-download":g};for(const a of o){const l=t(".preview",a),n=y[l.id]??l.innerHTML.trim().replace(/\n {10}/g,`
`),i=t("pre",a);t("code",i).textContent=n;const e=t(".show-code",a),s=t("h2",a).textContent.trim(),r=t(".copy-code",a);i.id="code-"+o.indexOf(a),e.setAttribute("aria-controls",i.id),e.setAttribute("aria-label",e.textContent+" · "+s),r.setAttribute("aria-label",r.textContent.trim()+" · "+s),e.onclick=()=>{i.hidden=!i.hidden,e.setAttribute("aria-expanded",String(!i.hidden)),e.textContent=i.hidden?"HTML 보기":"HTML 닫기",e.setAttribute("aria-label",e.textContent+" · "+s)},r.onclick=async()=>{try{await navigator.clipboard.writeText(n),d("HTML을 복사했습니다.")}catch{i.hidden&&e.click(),window.getSelection().selectAllChildren(i),d("선택한 코드를 복사해 주세요.")}}}function c(){const a=t(".filters [aria-pressed=true]").textContent,l=t("#find").value.trim().toLowerCase();o.forEach(n=>{const i=t("h2",n).textContent+" "+t("code",n).textContent;n.hidden=a!=="전체"&&n.dataset.group!==a||!i.toLowerCase().includes(l)}),t("#no-match").hidden=o.some(n=>!n.hidden)}t("#find").oninput=c;u(".filters button").forEach(a=>a.onclick=()=>{t(".filters [aria-pressed=true]").setAttribute("aria-pressed","false"),a.setAttribute("aria-pressed","true"),c()});t("#sample-masthead button").onclick=()=>{const a=t('[data-action="masthead"]');t("#masthead-body").hidden&&a.click(),a.focus()};t(".btn-accordion").onclick=a=>{const l=a.currentTarget,n=l.classList.toggle("active");l.setAttribute("aria-expanded",String(n)),t(".accordion-item").classList.toggle("active",n),t("#sample-panel").hidden=!n};u(".page-link").forEach(a=>a.onclick=()=>{t(".page-link.active").removeAttribute("aria-current"),t(".page-link.active").classList.remove("active"),a.classList.add("active"),a.setAttribute("aria-current","page"),d(a.textContent+"페이지를 선택했습니다.")});t("#dialog-example").onclick=async()=>{await b("변경 사항을 저장하시겠습니까?","저장")&&d("저장되었습니다.")};t("#toast-example").onclick=()=>d("저장되었습니다.");p(null,"직접 입력하고 서식을 적용해 보세요.");m("공지사항 예시",()=>[["번호","구분","제목","작성자"],[2,"중요","시스템 정기 점검 안내","김관리"],[1,"일반","서비스 이용 안내","이서연"]]);
