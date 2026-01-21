
(function(){
  // --- helper: minimal open/close if not present ---
  if(typeof window.openModal !== 'function'){
    window.openModal = function(id){
      const el = document.getElementById(id);
      if(!el) return;
      el.setAttribute('aria-hidden','false');
      // lock scroll while a modal is open
      document.body.classList.add('modal-open');
      // bring into view/focus
      setTimeout(()=> el.querySelector('input, button')?.focus(), 120);
    };
  }
  if(typeof window.closeModal !== 'function'){
    window.closeModal = function(id){
      const el = document.getElementById(id);
      if(!el) return;
      el.setAttribute('aria-hidden','true');
      // unlock scroll if no modals are open
      const anyOpen = document.querySelector('.modal-overlay[aria-hidden="false"]');
      if(!anyOpen) document.body.classList.remove('modal-open');
    };
  }

  // --- wire close buttons and overlay click / ESC ---
  document.querySelectorAll('.modal-close, .btn-ghost[data-close]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const target = btn.dataset.close || btn.closest('.modal-overlay')?.id;
      if(target) closeModal(target);
      else {
        // if button nested in overlay, close the closest overlay
        const overlay = btn.closest('.modal-overlay');
        if(overlay) closeModal(overlay.id);
      }
    });
  });

  // clicking overlay outside content closes
  document.querySelectorAll('.modal-overlay').forEach(overlay=>{
    overlay.addEventListener('click', (e)=>{
      if(e.target === overlay){
        overlay.setAttribute('aria-hidden','true');
      }
    });
  });

  // ESC closes any open modal
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape'){
      document.querySelectorAll('.modal-overlay[aria-hidden="false"]').forEach(o => o.setAttribute('aria-hidden','true'));
    }
  });

  // --- swap links between modals ---
  const openSignupLink = document.getElementById('openSignupLink');
  const openSigninLink = document.getElementById('openSigninLink');
  if(openSignupLink){
    openSignupLink.addEventListener('click', (ev)=>{
      ev.preventDefault();
      closeModal('signinModal');
      openModal('signupModal');
    });
  }
  if(openSigninLink){
    openSigninLink.addEventListener('click', (ev)=>{
      ev.preventDefault();
      closeModal('signupModal');
      openModal('signinModal');
    });
  }

  // --- utility: users store ---
  function loadUsers(){ try { return JSON.parse(localStorage.getItem('wc_users')||'[]'); } catch(e){ return []; } }
  function saveUsers(arr){ localStorage.setItem('wc_users', JSON.stringify(arr)); }

  // --- Sign Up logic ---
  const signupBtn = document.getElementById('signupBtn');
  if(signupBtn){
    signupBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const u = document.getElementById('signupUsername').value?.trim();
      const p = document.getElementById('signupPassword').value || '';
      const c = document.getElementById('signupConfirm').value || '';
      const errEl = document.getElementById('signupError');

      errEl.style.display = 'none';
      if(!u || !p || !c) {
        errEl.textContent = 'Please fill in all fields.';
        errEl.style.display = 'block';
        return;
      }
      if(p.length < 4){
        errEl.textContent = 'Password must be at least 4 characters (demo).';
        errEl.style.display = 'block';
        return;
      }
      if(p !== c){
        errEl.textContent = 'Passwords do not match.';
        errEl.style.display = 'block';
        return;
      }

      const users = loadUsers();
      if(users.find(x=>x.username.toLowerCase() === u.toLowerCase())){
        errEl.textContent = 'That username is already taken.';
        errEl.style.display = 'block';
        return;
      }

      users.push({ username: u, password: p });
      saveUsers(users);

      // set loggedInUser and redirect to profile page (profile first)
      localStorage.setItem('loggedInUser', u);
      // small success animation/close then redirect
      closeModal('signupModal');
      setTimeout(()=> { location.href = 'profile.html'; }, 220);
    });
  }

  // --- Sign In logic ---
  const signinBtn = document.getElementById('signinBtn');
  if(signinBtn){
    signinBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const u = document.getElementById('signinUsername').value?.trim();
      const p = document.getElementById('signinPassword').value || '';
      const errEl = document.getElementById('signinError');
      errEl.style.display = 'none';

      if(!u || !p){
        errEl.textContent = 'Please enter username and password.';
        errEl.style.display = 'block';
        return;
      }

      const users = loadUsers();
      const found = users.find(x => x.username.toLowerCase() === u.toLowerCase() && x.password === p);
      if(!found){
        errEl.textContent = 'Invalid username or password.';
        errEl.style.display = 'block';
        return;
      }

      // success
      localStorage.setItem('loggedInUser', found.username);
      closeModal('signinModal');
      setTimeout(()=> { location.href = 'profile.html'; }, 180);
    });
  }

  // Optional: prefill username field on modal open if user typed before
  document.querySelectorAll('.modal-overlay').forEach(overlay=>{
    overlay.addEventListener('animationend', ()=>{ /* noop */ });
  });

  // Show modal: attach helpers to existing trigger buttons with data attributes
  // Example: <button data-open="signupModal">Sign up</button>
  document.querySelectorAll('[data-open]').forEach(btn=>{
    btn.addEventListener('click', (e)=> {
      const id = btn.dataset.open;
      if(id) openModal(id);
    });
  });

})();


(function rewireOnReady(){
  function wireModalTriggers(){
    // Close buttons
    document.querySelectorAll('.modal-close, .btn-ghost[data-close]').forEach(btn=>{
      if(!btn.__wired){
        btn.__wired = true;
        btn.addEventListener('click', ()=>{
          const target = btn.dataset.close || btn.closest('.modal-overlay')?.id;
          if(target) closeModal(target);
          else {
            const overlay = btn.closest('.modal-overlay');
            if(overlay) closeModal(overlay.id);
          }
        });
      }
    });

    // Open buttons
    document.querySelectorAll('[data-open]').forEach(btn=>{
      if(!btn.__wiredOpen){
        btn.__wiredOpen = true;
        btn.addEventListener('click', ()=>{
          const id = btn.dataset.open;
          if(id) openModal(id);
        });
      }
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', wireModalTriggers);
  } else {
    wireModalTriggers();
  }
})();
