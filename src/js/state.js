
/**
 * State - Tillståndshantering för applikationen
 * Hanterar användarinställningar, sessionsdata och applikationstillstånd
 */
(function(){
    'use strict';
    window.App = window.App || {};
    
    /**
     * Säker åtkomst till App.Utils med felhantering
     * @returns {Object|null} App.Utils eller null vid fel
     */
    const getUtils = () => {
      try {
        if (!window.App?.Utils) {
          throw new Error('App.Utils inte tillgängligt');
        }
        return window.App.Utils;
      } catch (error) {
        console.error('Kunde inte hitta App.Utils:', error);
        return null;
      }
    };
    
    const utils = getUtils();
    const { load, save } = utils || {};
  
    /**
     * Standardinställningar för applikationen
     * Används som fallback när inställningar saknas eller är ogiltiga
     */
    const DEFAULTS = {
      ops: ['+','-','×','÷','%'],
      difficulty: 'medium',
      min: 1,
      max: 100,
      pctKinds: ['of','change','reverse'],
      roundSize: 10,
      timeLimit: 0,
      sounds: true,
      bigText: false,
      colorBlind: false,
      theme: 'auto'
    };
    
    /**
     * Validerar och reparerar användarinställningar
     * @param {Object} settings - Inställningar att validera
     * @returns {Object} Validerade inställningar med standardvärden för ogiltiga fält
     */
    function validateSettings(settings) {
      try {
        if (!settings || typeof settings !== 'object') {
          throw new Error('Ogiltiga inställningar');
        }
        
        // Validera arrays
        if (!Array.isArray(settings.ops) || settings.ops.length === 0) {
          settings.ops = DEFAULTS.ops;
        }
        if (!Array.isArray(settings.pctKinds) || settings.pctKinds.length === 0) {
          settings.pctKinds = DEFAULTS.pctKinds;
        }
        
        // Validera tal
        if (typeof settings.min !== 'number' || settings.min < 0) {
          settings.min = DEFAULTS.min;
        }
        if (typeof settings.max !== 'number' || settings.max <= settings.min) {
          settings.max = DEFAULTS.max;
        }
        if (typeof settings.roundSize !== 'number' || settings.roundSize < 1 || settings.roundSize > 100) {
          settings.roundSize = DEFAULTS.roundSize;
        }
        if (typeof settings.timeLimit !== 'number' || settings.timeLimit < 0 || settings.timeLimit > 300) {
          settings.timeLimit = DEFAULTS.timeLimit;
        }
        
        // Validera boolean
        if (typeof settings.sounds !== 'boolean') {
          settings.sounds = DEFAULTS.sounds;
        }
        if (typeof settings.bigText !== 'boolean') {
          settings.bigText = DEFAULTS.bigText;
        }
        if (typeof settings.colorBlind !== 'boolean') {
          settings.colorBlind = DEFAULTS.colorBlind;
        }
        
        // Validera strängar
        if (!['easy', 'medium', 'hard', 'custom'].includes(settings.difficulty)) {
          settings.difficulty = DEFAULTS.difficulty;
        }
        if (!['light', 'dark', 'auto'].includes(settings.theme)) {
          settings.theme = DEFAULTS.theme;
        }
        
        return settings;
      } catch (error) {
        console.error('Fel vid validering av inställningar:', error);
        return DEFAULTS;
      }
    }
  
    /**
     * Huvudtillståndsobjekt för applikationen
     * Innehåller inställningar och sessionsdata
     */
    const State = {
      settings: validateSettings(load ? load('mm_settings', DEFAULTS) : DEFAULTS),
      session: {
        active: false, 
        index: 0, 
        total: 0,
        score: 0, 
        streak: 0, 
        level: 1,
        correct: 0, 
        wrong: 0,
        startedAt: null, 
        timeLeft: 0, 
        timerId: null,
        current: null, 
        history: []
      }
    };
  
    function resetSession(total){
      try {
        const validatedTotal = Math.max(1, Math.min(100, Number(total) || State.settings.roundSize));
        
        State.session = {
          active: true, 
          index: 0, 
          total: validatedTotal,
          score: 0, 
          streak: 0, 
          level: 1, 
          correct: 0, 
          wrong: 0,
          startedAt: Date.now(), 
          timeLeft: State.settings.timeLimit, 
          timerId: null,
          current: null, 
          history: []
        };
      } catch (error) {
        console.error('Fel vid återställning av session:', error);
        // Återställ till säkra standardvärden
        State.session = {
          active: false,
          index: 0,
          total: 10,
          score: 0,
          streak: 0,
          level: 1,
          correct: 0,
          wrong: 0,
          startedAt: null,
          timeLeft: 0,
          timerId: null,
          current: null,
          history: []
        };
      }
    }
  
    function setSettings(part){
      try {
        if (!part || typeof part !== 'object') {
          throw new Error('Ogiltiga inställningar att spara');
        }
        
        // Validera nya inställningar
        const validatedPart = validateSettings({ ...State.settings, ...part });
        State.settings = validatedPart;
        
        // Spara till localStorage
        if (save) {
          save('mm_settings', State.settings);
        }
        
        // Applicera visuella inställningar
        try {
          if (document.documentElement) {
            document.documentElement.dataset.theme = State.settings.theme;
          }
          if (document.body) {
            document.body.classList.toggle('big-text', !!State.settings.bigText);
            document.body.classList.toggle('color-blind', !!State.settings.colorBlind);
          }
        } catch (domError) {
          console.warn('Kunde inte applicera visuella inställningar:', domError);
        }
        
      } catch (error) {
        console.error('Fel vid sparande av inställningar:', error);
        // Använd App.Utils.handleError om tillgängligt
        if (utils?.handleError) {
          utils.handleError(error, 'setSettings');
        }
      }
    }
  
    // Säker DOMContentLoaded-hantering
    function initializeSettings() {
      try {
        // Migrera från localStorage till cookies om nödvändigt
        migrateFromLocalStorage();
        
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', () => setSettings({}));
        } else {
          setSettings({});
        }
      } catch (error) {
        console.error('Fel vid initialisering av inställningar:', error);
      }
    }

    // Migrera inställningar från localStorage till cookies
    function migrateFromLocalStorage() {
      try {
        // Kontrollera om vi redan har cookies
        const existingSettings = load('mm_settings', null);
        if (existingSettings) {
          return; // Redan migrerat
        }

        // Försök läsa från localStorage
        const oldSettings = localStorage.getItem('mm_settings');
        if (oldSettings) {
          try {
            const parsedSettings = JSON.parse(oldSettings);
            // Spara till cookies
            save('mm_settings', parsedSettings);
            // Rensa localStorage
            localStorage.removeItem('mm_settings');
            console.log('Inställningar migrerade från localStorage till cookies');
          } catch (parseError) {
            console.warn('Kunde inte parsa gamla inställningar:', parseError);
          }
        }
      } catch (error) {
        console.warn('Fel vid migrering från localStorage:', error);
      }
    }
    
    // Starta initialisering
    initializeSettings();
  
    window.App.State = { DEFAULTS, State, resetSession, setSettings };
  })();