
/**
 * Main - Huvudstartpunkt för applikationen
 * Initierar applikationen och applicerar grundläggande inställningar
 */
(function(){
    'use strict';
    // Inga globala moduler – allt ligger i window.App-namespacet.
    // Startlogik kan bli större vid behov.
    document.addEventListener('DOMContentLoaded', () => {
      // Theme från settings appliceras av state.js; säkerställ också initiala klasser
      document.body.classList.toggle('big-text', !!App.State.State.settings.bigText);
      document.body.classList.toggle('color-blind', !!App.State.State.settings.colorBlind);
      

    });
  })();