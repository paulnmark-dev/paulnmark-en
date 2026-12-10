/* Fun mode retired on the live site: always normal mode. */
(function(){try{localStorage.removeItem('pnm-mode')}catch(e){}document.body.classList.remove('pnm-b');Array.prototype.forEach.call(document.querySelectorAll('.mode-t'),function(b){b.remove();});})();
