
/**
 * Utils - Hjälpfunktioner för applikationen
 * Innehåller grundläggande verktyg för DOM-manipulation, lagring, ljud och felhantering
 */
(function(){
    'use strict';
    window.App = window.App || {};
  
    /**
     * Central felhanterare för applikationen
     * @param {Error} error - Felobjektet
     * @param {string} context - Kontext där felet uppstod
     * @param {*} fallback - Fallback-värde att returnera vid fel
     * @returns {*} Fallback-värdet eller null
     */
    function handleError(error, context, fallback = null) {
      console.error(`Fel i ${context}:`, error);
      
      // Visa användarvänligt felmeddelande om det är ett kritiskt fel
      if (context.includes('DOM') || context.includes('Audio') || context.includes('Storage')) {
        try {
          const errorDiv = document.getElementById('error-message') || createErrorElement();
          errorDiv.textContent = `Ett fel uppstod: ${error.message || 'Okänt fel'}`;
          errorDiv.style.display = 'block';
          
          // Dölj felmeddelandet efter 5 sekunder
          setTimeout(() => {
            errorDiv.style.display = 'none';
          }, 5000);
        } catch (displayError) {
          console.error('Kunde inte visa felmeddelande:', displayError);
        }
      }
      
      return fallback;
    }
    
    /**
     * Skapar ett felmeddelande-element som visas för användaren
     * @returns {HTMLElement|null} Felmeddelande-elementet eller null vid fel
     */
    function createErrorElement() {
      try {
        const errorDiv = document.createElement('div');
        errorDiv.id = 'error-message';
        errorDiv.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: #ff4444;
          color: white;
          padding: 15px;
          border-radius: 8px;
          z-index: 10000;
          max-width: 300px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          display: none;
          font-family: inherit;
          font-size: 14px;
          line-height: 1.4;
        `;
        document.body.appendChild(errorDiv);
        return errorDiv;
      } catch (error) {
        console.error('Kunde inte skapa felmeddelande-element:', error);
        return null;
      }
    }
    
    /**
     * Formaterar decimaler med komma istället för punkt för svensk notation
     * @param {number} number - Talet att formatera
     * @returns {string} Formaterat tal med komma som decimalseparator
     */
    function formatDecimal(number) {
      try {
        if (typeof number !== 'number' || !isFinite(number)) {
          return String(number);
        }
        
        // Konvertera till sträng och ersätt punkt med komma
        return String(number).replace('.', ',');
      } catch (error) {
        handleError(error, 'formatDecimal', String(number));
        return String(number);
      }
    }
  
    /**
     * Begränsar ett tal till ett intervall
     * @param {number} n - Talet att begränsa
     * @param {number} min - Minsta tillåtna värde
     * @param {number} max - Största tillåtna värde
     * @returns {number} Talet begränsat till intervallet
     */
    const clamp = (n, min, max) => {
      try {
        const num = Number(n);
        const minNum = Number(min);
        const maxNum = Number(max);
        
        if (!isFinite(num) || !isFinite(minNum) || !isFinite(maxNum)) {
          throw new Error('Ogiltiga tal för clamp-funktion');
        }
        
        return Math.min(Math.max(num, minNum), maxNum);
      } catch (error) {
        return handleError(error, 'clamp', min);
      }
    };
    
    /**
     * Genererar ett slumpmässigt heltal inom ett intervall
     * @param {number} min - Minsta värdet (inklusive)
     * @param {number} max - Största värdet (inklusive)
     * @returns {number} Slumpmässigt heltal
     */
    const randInt = (min, max) => {
      try {
        const minNum = Math.floor(Number(min));
        const maxNum = Math.floor(Number(max));
        
        if (!isFinite(minNum) || !isFinite(maxNum) || minNum > maxNum) {
          throw new Error('Ogiltiga parametrar för randInt');
        }
        
        return Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
      } catch (error) {
        return handleError(error, 'randInt', 1);
      }
    };
    
    /**
     * Väljer ett slumpmässigt element från en array
     * @param {Array} arr - Arrayen att välja från
     * @returns {*} Slumpmässigt valt element eller null vid fel
     */
    const choice = arr => {
      try {
        if (!Array.isArray(arr) || arr.length === 0) {
          throw new Error('Ogiltig array för choice-funktion');
        }
        return arr[Math.floor(Math.random() * arr.length)];
      } catch (error) {
        return handleError(error, 'choice', null);
      }
    };
    
    /**
     * Avrundar ett tal till ett visst antal decimaler
     * @param {number} n - Talet att avrunda
     * @param {number} dp - Antal decimaler (standard: 2)
     * @returns {number} Avrundat tal
     */
    const round = (n, dp = 2) => {
      try {
        const num = Number(n);
        const decimals = Math.floor(Number(dp));
        
        if (!isFinite(num) || !isFinite(decimals) || decimals < 0) {
          throw new Error('Ogiltiga parametrar för round-funktion');
        }
        
        return Number(Math.round((num + Number.EPSILON) * 10**decimals) / 10**decimals);
      } catch (error) {
        return handleError(error, 'round', 0);
      }
    };
  
    /**
     * Skapar HTML-element med attribut och children (hyperscript-liknande)
     * @param {string} tag - HTML-taggen att skapa
     * @param {Object} attrs - Attribut för elementet
     * @param {...*} children - Barn-element eller text
     * @returns {HTMLElement} Skapat HTML-element
     */
    function h(tag, attrs={}, ...children){
      try {
        if (typeof tag !== 'string' || !tag.trim()) {
          throw new Error('Ogiltig tag för h-funktion');
        }
        
        const el = document.createElement(tag);
        
        // Hantera attribut säkert
        if (attrs && typeof attrs === 'object') {
          Object.entries(attrs).forEach(([k,v]) => {
            try {
              if(k === 'class') {
                el.className = String(v || '');
              } else if(k.startsWith('on') && typeof v === 'function') {
                el.addEventListener(k.slice(2), v);
              } else if(v === true) {
                el.setAttribute(k, k);
              } else if(v !== false && v != null) {
                el.setAttribute(k, String(v));
              }
            } catch (attrError) {
              console.warn(`Kunde inte sätta attribut ${k}:`, attrError);
            }
          });
        }
        
        // Hantera children säkert
        children.flat().forEach(c => {
          try {
            if(c == null) return;
            el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
          } catch (childError) {
            console.warn('Kunde inte lägga till child:', childError);
          }
        });
        
        return el;
      } catch (error) {
        return handleError(error, 'h-funktion', document.createElement('div'));
      }
    }
  
    /**
     * Sparar data i cookies med förkonfigurerade säkerhetsinställningar
     * @param {string} key - Nyckeln för datan
     * @param {*} value - Värdet att spara (serialiseras till JSON)
     * @param {Object} options - Cookie-options (expires, path, secure, sameSite)
     */
    function save(key, value, options = {}) {
      try {
        if (typeof key !== 'string' || !key.trim()) {
          throw new Error('Ogiltig nyckel för save-funktion');
        }
        
        const serialized = JSON.stringify(value);
        const cookieName = `mm_${key}`;
        
        // Standard cookie-options
        const defaultOptions = {
          expires: 365, // 365 dagar som standard
          path: '/',
          secure: window.location.protocol === 'https:',
          sameSite: 'Lax'
        };
        
        const cookieOptions = { ...defaultOptions, ...options };
        
        // Bygg cookie-sträng
        let cookieString = `${cookieName}=${encodeURIComponent(serialized)}`;
        
        if (cookieOptions.expires) {
          const date = new Date();
          date.setTime(date.getTime() + (cookieOptions.expires * 24 * 60 * 60 * 1000));
          cookieString += `; expires=${date.toUTCString()}`;
        }
        
        if (cookieOptions.path) {
          cookieString += `; path=${cookieOptions.path}`;
        }
        
        if (cookieOptions.secure) {
          cookieString += '; secure';
        }
        
        if (cookieOptions.sameSite) {
          cookieString += `; samesite=${cookieOptions.sameSite}`;
        }
        
        document.cookie = cookieString;
        
      } catch (error) {
        handleError(error, 'save-funktion');
      }
    }
    
    /**
     * Läser data från cookies
     * @param {string} key - Nyckeln för datan
     * @param {*} fallback - Fallback-värde om data inte finns
     * @returns {*} Sparat värde eller fallback
     */
    function load(key, fallback) {
      try {
        if (typeof key !== 'string' || !key.trim()) {
          throw new Error('Ogiltig nyckel för load-funktion');
        }
        
        const cookieName = `mm_${key}`;
        const cookies = document.cookie.split(';');
        
        for (const cookie of cookies) {
          const [name, value] = cookie.trim().split('=');
          if (name === cookieName) {
            const decoded = decodeURIComponent(value);
            const parsed = JSON.parse(decoded);
            return parsed == null ? fallback : parsed;
          }
        }
        
        return fallback;
        
      } catch (error) {
        return handleError(error, 'load-funktion', fallback);
      }
    }


  
    /**
     * Skapar vibration på mobila enheter
     * @param {number} ms - Vibrationstid i millisekunder (standard: 90ms)
     */
    function buzz(ms=90){
      try {
        if (typeof ms !== 'number' || ms < 0 || ms > 1000) {
          throw new Error('Ogiltig tid för buzz-funktion');
        }
        
        if (navigator.vibrate && typeof navigator.vibrate === 'function') {
          navigator.vibrate(ms);
        }
      } catch (error) {
        handleError(error, 'buzz-funktion');
      }
    }
  

    

    
    /**
     * Spelar ljud med Web Audio API
     * @param {number} freq - Frekvens i Hz (standard: 660Hz)
     * @param {string} type - Ljudtyp: 'sine', 'square', 'sawtooth', 'triangle' (standard: 'sine')
     * @param {number} dur - Varaktighet i sekunder (standard: 0.08s)
     */
    function sound(freq=660, type='sine', dur=0.08){
      try {
        // Validera parametrar
        if (typeof freq !== 'number' || freq < 20 || freq > 20000) {
          throw new Error('Ogiltig frekvens för sound-funktion');
        }
        if (!['sine', 'square', 'sawtooth', 'triangle'].includes(type)) {
          throw new Error('Ogiltig ljudtyp för sound-funktion');
        }
        if (typeof dur !== 'number' || dur < 0.01 || dur > 10) {
          throw new Error('Ogiltig varaktighet för sound-funktion');
        }
        
        // Skapa eller återanvänd AudioContext
        let ctx = sound._ctx;
        if (!ctx) {
          ctx = new (window.AudioContext || window.webkitAudioContext)();
          sound._ctx = ctx;
        }
        
        // Återuppta AudioContext om den är suspendad
        if (ctx.state === 'suspended') {
          ctx.resume().catch(error => {
            console.warn('Kunde inte återuppta AudioContext:', error);
            return;
          });
        }
        
        // Skapa oscillator och gain node
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        
        // Konfigurera ljud
        o.type = type;
        o.frequency.value = freq;
        o.connect(g);
        g.connect(ctx.destination);
        
        // Spela ljud
        const now = ctx.currentTime;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.2, now + 0.01);
        o.start(now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        o.stop(now + dur);
        
      } catch (error) {
        handleError(error, 'sound-funktion');
      }
    }
  
    window.App.Utils = { 
      clamp, randInt, choice, round, h, save, load, buzz, sound,
      handleError, formatDecimal
    };
  })();