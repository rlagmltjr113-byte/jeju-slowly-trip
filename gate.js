(() => {
  const KEY = 'jeju-trip-access-v1';
  const EXPECTED = 'b3cddf7a103bb3a88721cb2c7d2b7cb8833b7a95d0a5dc00f3e28e02a99be5b7';
  if (sessionStorage.getItem(KEY) === 'ok') return;
  const style = document.createElement('style');
  style.textContent = '#access-gate{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:22px;background:linear-gradient(145deg,#e7f4ef,#d5eceb);font-family:Pretendard,"Noto Sans KR",system-ui,sans-serif;color:#173b3f}#access-gate *{box-sizing:border-box}#access-gate .box{width:min(420px,100%);padding:36px;border:1px solid rgba(23,59,63,.12);border-radius:26px;background:#fffdf8;box-shadow:0 24px 70px rgba(27,64,61,.16);text-align:center}#access-gate .mark{font-family:Georgia,serif;font-size:2.5rem;color:#79c3c5}#access-gate h1{margin:8px 0;font-size:1.45rem}#access-gate p{margin:0 0 22px;color:#647775;font-size:.9rem}#access-gate input{width:100%;padding:14px 16px;border:1px solid #ccd9d5;border-radius:12px;background:white;font-size:1.1rem;text-align:center;letter-spacing:.2em;outline:none}#access-gate input:focus{border-color:#176c76;box-shadow:0 0 0 3px rgba(23,108,118,.12)}#access-gate button{width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:#173b3f;color:white;font-weight:750;cursor:pointer}#access-gate .error{min-height:22px;margin:10px 0 0;color:#b14b42;font-size:.82rem}';
  document.head.appendChild(style);
  const gate = document.createElement('div');
  gate.id = 'access-gate';
  gate.innerHTML = '<form class="box"><div class="mark">JEJU</div><h1>여행 계획 잠금</h1><p>비밀번호를 입력하면 여행 페이지가 열립니다.</p><input type="password" inputmode="numeric" maxlength="12" autocomplete="current-password" aria-label="비밀번호"><button type="submit">여행 계획 열기</button><div class="error" role="alert"></div></form>';
  const start = () => { document.body.appendChild(gate); gate.querySelector('input').focus(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true}); else start();
  async function digest(value) {
    if (globalThis.crypto?.subtle) {
      const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
      return [...new Uint8Array(hash)].map(v => v.toString(16).padStart(2, '0')).join('');
    }
    return value === String.fromCharCode(48,55,49,49) ? EXPECTED : '';
  }
  gate.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault(); const input=gate.querySelector('input');
    if (await digest(input.value) === EXPECTED) { sessionStorage.setItem(KEY,'ok'); gate.remove(); style.remove(); }
    else { gate.querySelector('.error').textContent='비밀번호가 맞지 않습니다.'; input.value=''; input.focus(); }
  });
})();
