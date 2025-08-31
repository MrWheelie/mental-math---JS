
/**
 * Settings - Hanterar användarinställningar i gränssnittet
 * Laddar, sparar och validerar användarinställningar via formulär
 */
(function(){
    'use strict';
    window.App = window.App || {};
    const { setSettings, State, DEFAULTS } = App.State;
  
    /**
     * Applicerar aktuella inställningar till formuläret
     * Uppdaterar alla formulärfält med sparade värden
     */
    function applyToForm(){
      const f = document.getElementById('settingsForm');
      // Ops
      f.querySelectorAll('input[name="ops"]').forEach(cb => cb.checked = State.settings.ops.includes(cb.value));
      f.querySelector(`input[name="difficulty"][value="${State.settings.difficulty}"]`).checked = true;
      f.elements.min.value = State.settings.min;
      f.elements.max.value = State.settings.max;
      f.querySelector('#customRange').hidden = State.settings.difficulty !== 'custom';
      // Percent kinds
      f.querySelectorAll('input[name="pctKinds"]').forEach(cb => cb.checked = State.settings.pctKinds.includes(cb.value));
      // Session etc
      f.elements.roundSize.value = State.settings.roundSize;
      f.elements.timeLimit.value = State.settings.timeLimit;
      f.elements.sounds.checked = State.settings.sounds;
      f.elements.bigText.checked = State.settings.bigText;
      f.elements.colorBlind.checked = State.settings.colorBlind;
      f.elements.theme.value = State.settings.theme;
    }
  
    /**
     * Läser och validerar inställningar från formuläret
     * @returns {Object} Validerade inställningar
     */
    function readForm(){
      const f = document.getElementById('settingsForm');
      const ops = Array.from(f.querySelectorAll('input[name="ops"]:checked')).map(x=>x.value);
      const difficulty = f.querySelector('input[name="difficulty"]:checked').value;
      const min = Number(f.elements.min.value);
      const max = Number(f.elements.max.value);
      const pctKinds = Array.from(f.querySelectorAll('input[name="pctKinds"]:checked')).map(x=>x.value);
      const roundSize = Math.max(5, Math.min(50, Number(f.elements.roundSize.value)));
      const timeLimit = Math.max(0, Math.min(120, Number(f.elements.timeLimit.value)));
      const sounds = f.elements.sounds.checked;
      const bigText = f.elements.bigText.checked;
      const colorBlind = f.elements.colorBlind.checked;
      const theme = f.elements.theme.value;
  
      return { ops: ops.length?ops:['+'], difficulty, min, max, pctKinds: pctKinds.length?pctKinds:['of'], roundSize, timeLimit, sounds, bigText, colorBlind, theme };
    }
  
    /**
     * Hanterar formulärsubmit - sparar inställningar
     * @param {Event} e - Submit-event
     */
    function onSubmit(e){ e.preventDefault(); setSettings(readForm()); alert('Inställningar sparade!'); }
  
    /**
     * Hanterar ändring av svårighetsgrad - visar/döljer custom range
     */
    function onDifficultyChange(){
      const f = document.getElementById('settingsForm');
      const diff = f.querySelector('input[name="difficulty"]:checked').value;
      f.querySelector('#customRange').hidden = diff !== 'custom';
    }
  
    /**
     * Återställer inställningar till standardvärden
     */
    function reset(){ setSettings({...DEFAULTS}); applyToForm(); }
  
    /**
     * Kopplar event listeners till formuläret
     */
    function wire(){
      const f = document.getElementById('settingsForm');
      f.addEventListener('submit', onSubmit);
      f.addEventListener('change', (e)=>{ if(e.target.name==='difficulty') onDifficultyChange(); });
      document.getElementById('resetDefaults').addEventListener('click', reset);
      applyToForm();
    }
  
    document.addEventListener('DOMContentLoaded', wire);
  })();