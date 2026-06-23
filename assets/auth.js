/* Tiny client-side gate. NOT real security — just keeps casual visitors and
   web crawlers out. Single shared username/password for all students; the
   year group is selected from the landing page after login. */
(function () {
  const USERNAME = 'brettell';   // case-insensitive
  const PASSWORD = 'brettell';   // case-sensitive

  window.LearningHubAuth = {
    login(user, pwd) {
      const u = String(user || '').trim().toLowerCase();
      if (u === USERNAME && pwd === PASSWORD) {
        sessionStorage.setItem('lh-auth', '1');
        return 'landing.html';
      }
      return null;
    },
    isAuthed() { return sessionStorage.getItem('lh-auth') === '1'; },
    logout() { sessionStorage.removeItem('lh-auth'); },
    /* Call at the top of any gated page. loginUrl = relative path back to root login. */
    require(loginUrl) {
      if (sessionStorage.getItem('lh-auth') !== '1') {
        window.location.href = loginUrl || 'index.html';
        return false;
      }
      return true;
    }
  };
})();
