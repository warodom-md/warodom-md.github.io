// Opens the app inside MED Library, with the library's top bar, when someone opens the app's own address.
// Each app carries its own copy (put in by library-install.js). It does nothing inside the library, in a file saved on a
// computer, or offline. A place in the app after the # goes along, so links to one drug or page still open there.
// The setting is on the script tag: data-path, the app's address in the library
(function () {
  'use strict';
  var path = document.currentScript.dataset.path;
  if (window.top !== window || location.hostname !== 'warodom-md.github.io' || !navigator.onLine) return;
  location.replace(location.hash.length > 1 ? '/#/' + path + '?at=' + encodeURIComponent(location.hash.slice(1)) : '/' + path);
})();
