
/**
 * UI - Användargränssnitt för huvudräkningsspelet
 * Hanterar alla visuella element, användarinteraktioner och feedback
 */
(function(){
    'use strict';
    window.App = window.App || {};
    const { h, sound, buzz, formatDecimal } = App.Utils;
    const { State, setSettings } = App.State;
    const { nextQuestion, checkAnswer, scoreUpdate } = App.Engine;
    const { tipFor } = App.Tips;
  
    /**
     * Hjälpfunktion för att hitta DOM-element
     * @param {string} sel - CSS-selektor
     * @returns {Element|null} DOM-element eller null
     */
    const el = sel => document.querySelector(sel);
  
    /**
     * Uppdaterar informationschips som visar aktuell uppgift
     * @param {Object} q - Aktuell uppgift
     */
    function setChips(q){
      const wrap = el('#chips'); wrap.innerHTML = '';
      const base = [ ['Op', q.op], ['Nr', `${State.session.index+1}/${State.session.total}`] ];
      if(q.op === '%') base.push(['Typ', q.meta.kind]);
      base.forEach(([k,v]) => wrap.appendChild(h('span',{class:'chip'}, `${k}: ${v}`)));
    }
  
    /**
     * Visar en ny uppgift i gränssnittet
     * @param {Object} q - Uppgiften att visa
     */
    function showQuestion(q){
      el('#question').textContent = q.question;
      setChips(q);
      
      // Återställ feedback
      const feedback = el('#feedback');
      feedback.textContent = '';
      feedback.style.color = '';
      
      // Återställ input
      const answerInput = el('#answer');
      answerInput.value = '';
      answerInput.disabled = false;
      answerInput.focus();
      
      // Återställ submit-knapp
      el('#answerForm').querySelector('button[type="submit"]').disabled = false;
      
      // Dölj tips
      el('#tipCard').hidden = true;
    }
  
    /**
     * Uppdaterar heads-up display med poäng, streak och nivå
     */
    function updateHUD(){
      el('#score').textContent = State.session.score;
      el('#streak').textContent = `${State.session.streak}🔥`;
      el('#level').textContent = State.session.level;
      const pct = ((State.session.index)/State.session.total)*100;
      el('#progressBar').style.width = pct + '%';
    }
  
    /**
     * Startar nedräkningstimer för aktuell uppgift
     */
    function startTimer(){
      const t = State.settings.timeLimit;
      const wrap = el('#timerWrap');
      if(!t){ wrap.hidden = true; return; }
      wrap.hidden = false;
      State.session.timeLeft = t;
      el('#timer').textContent = t.toString();
      if(State.session.timerId) clearInterval(State.session.timerId);
      State.session.timerId = setInterval(() => {
        State.session.timeLeft--;
        el('#timer').textContent = State.session.timeLeft.toString();
        if(State.session.timeLeft <= 0){
          clearInterval(State.session.timerId);
          onSkip();
        }
      }, 1000);
    }
  
    /**
     * Avslutar spelsessionen och visar sammanfattning
     */
    function endRound(){
      State.session.active = false;
      if(State.session.timerId) clearInterval(State.session.timerId);
      el('#sessionSummary').hidden = false;
      const list = el('#summaryList'); list.innerHTML = '';
      State.session.history.slice(-State.session.total).forEach(item => {
        const li = h('li',{}, `${item.q.question} → Rätt svar: ${formatDecimal(item.correct)} ${item.ok? '✅' : `❌ Ditt: ${item.user}`}`);
        list.appendChild(li);
      });
    }
  
    /**
     * Går till nästa uppgift eller avslutar sessionen
     */
    function next(){
      if(State.session.index >= State.session.total){ endRound(); return; }
      const q = nextQuestion();
      State.session.current = q;
      showQuestion(q); updateHUD(); startTimer();
    }
  
    /**
     * Hanterar svar från användaren
     * @param {Event} e - Submit-event
     */
    function onSubmit(e){ 
      e.preventDefault(); 
      if(!State.session.active) return; 
      
      const input = el('#answer').value.trim();
      if(!input) return; // Kräv att användaren skriver något
      
      const res = checkAnswer(State.session.current, input);
      scoreUpdate(res.ok);
      State.session.history.push({ q:State.session.current, ...res });
      
      // Visa feedback
      const feedback = el('#feedback');
      if(res.ok){ 
        feedback.textContent = 'Rätt! 🎉'; 
        feedback.style.color = 'var(--ok)';
        if(State.settings.sounds) {
          sound(880,'triangle',0.08); 
          sound(1200,'triangle',0.08);
        }
      } else { 
        feedback.textContent = `Inte riktigt. Rätt svar: ${formatDecimal(res.correct)}`; 
        feedback.style.color = 'var(--danger)';
        if(State.settings.sounds) {
          buzz(100); 
          sound(220,'sawtooth',0.08);
        }
      }
      
      State.session.index++;
      updateHUD();
      
      // Inaktivera input under feedback-perioden
      el('#answer').disabled = true;
      el('#answerForm').querySelector('button[type="submit"]').disabled = true;
      
      // Gå till nästa fråga efter en kort paus
      setTimeout(() => {
        el('#answer').disabled = false;
        el('#answerForm').querySelector('button[type="submit"]').disabled = false;
        next();
      }, 1500);
    }
  
    function onHint(){
      if(!State.session.current) return;
      const tip = tipFor(State.session.current);
      el('#tipContent').textContent = tip; el('#tipCard').hidden = false;
      sound(740,'sine',0.06);
    }
  
    function onSkip(){
      if(!State.session.active) return;
      State.session.history.push({ q:State.session.current, ok:false, correct:State.session.current.answer, user:'(hoppad)' });
      State.session.index++;
      sound(300,'square',0.05); updateHUD(); next();
    }
  
    function start(){
      App.State.resetSession();
      el('#sessionSummary').hidden = true;
      el('#tipCard').hidden = true;
      
      // Säkerställ att alla element är i rätt tillstånd
      el('#answer').disabled = false;
      el('#answerForm').querySelector('button[type="submit"]').disabled = false;
      el('#feedback').textContent = '';
      el('#feedback').style.color = '';
      
      next();
    }
  
    function wire(){
      el('#answerForm').addEventListener('submit', onSubmit);
      el('#btnHint').addEventListener('click', onHint);
      el('#btnSkip').addEventListener('click', onSkip);
      el('#btnStart').addEventListener('click', start);
      el('#btnPlayAgain').addEventListener('click', start);

  
      // Tabs
      document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', e => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.querySelectorAll('.tab-panel').forEach(p => p.hidden = true);
        const id = btn.dataset.tab; const panel = document.querySelector(`#tab-${id}`);
        panel.hidden = false; panel.focus();
      }));
  
      // Shortcuts
      document.addEventListener('keydown', (e) => {
        if(e.key.toLowerCase()==='h') onHint();
        if(e.key.toLowerCase()==='k') onSkip();
        if(e.key.toLowerCase()==='s') start();
      });
    }
  
    document.addEventListener('DOMContentLoaded', wire);
  
    window.App.UI = { start };
  })();