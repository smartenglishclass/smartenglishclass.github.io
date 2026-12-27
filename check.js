// Plain old JavaScript on purpose: it explains the problem on a phone whose browser is too old to run the app.
setTimeout(function () {
  var a = document.getElementById('app');
  if (a && !a.firstChild) a.innerHTML = '<main class="stack"><h1>Update needed</h1><p>The browser on this phone is too old for this app. Open the Play Store, update “Android System WebView” and “Chrome”, then open the app again.</p></main>';
}, 10000);
