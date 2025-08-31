
/**
 * Engine - Spelmotor för huvudräkningsspelet
 * Genererar uppgifter, kontrollerar svar och hanterar poängsystem
 */
(function(){
    'use strict';
    window.App = window.App || {};
    
    /**
     * Säker åtkomst till App.Utils och App.State med felhantering
     * @returns {Object|null} Beroenden eller null vid fel
     */
    const getDependencies = () => {
      try {
        if (!window.App?.Utils) {
          throw new Error('App.Utils inte tillgängligt');
        }
        if (!window.App?.State) {
          throw new Error('App.State inte tillgängligt');
        }
        return {
          utils: window.App.Utils,
          state: window.App.State
        };
      } catch (error) {
        console.error('Kunde inte hitta nödvändiga beroenden:', error);
        return null;
      }
    };
    
    const deps = getDependencies();
    const { randInt, choice, round } = deps?.utils || {};
    const { State } = deps?.state || {};
  
    /**
     * Bestämmer talintervall baserat på svårighetsgrad
     * @param {string} diff - Svårighetsgrad: 'easy', 'medium', 'hard'
     * @returns {Object} Objekt med min och max värden
     */
    function rangeForDifficulty(diff){
      try {
        if (typeof diff !== 'string') {
          throw new Error('Ogiltig svårighetsgrad');
        }
        
        switch(diff){
          case 'easy': return {min:1, max:20};
          case 'hard': return {min:12, max:999};
          case 'medium':
          default: return {min:3, max:120};
        }
      } catch (error) {
        console.error('Fel vid bestämning av svårighetsgrad:', error);
        return {min:3, max:120}; // Säker fallback
      }
    }
  
    /**
     * Genererar två slumpmässiga operander baserat på inställningar
     * @returns {Object} Objekt med operander a och b
     */
    function nextOperands(){
      try {
        if (!State?.settings) {
          throw new Error('State.settings inte tillgängligt');
        }
        
        const s = State.settings;
        const range = s.difficulty === 'custom' ? {min:s.min, max:s.max} : rangeForDifficulty(s.difficulty);
        
        if (!range || typeof range.min !== 'number' || typeof range.max !== 'number' || range.min > range.max) {
          throw new Error('Ogiltigt intervall för operander');
        }
        
        const a = randInt ? randInt(range.min, range.max) : Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        const b = randInt ? randInt(range.min, range.max) : Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        
        return {a, b};
      } catch (error) {
        console.error('Fel vid generering av operander:', error);
        return {a: 5, b: 3}; // Säker fallback
      }
    }
  
    /**
     * Bygger procentuppgifter av olika typer
     * @param {string} kind - Typ av procentuppgift: 'of', 'change', 'reverse'
     * @returns {Object} Uppgiftsobjekt med fråga och svar
     */
    function buildPercent(kind){
      try {
        if (!kind || typeof kind !== 'string') {
          throw new Error('Ogiltig procenttyp');
        }
        
        if (!State?.settings) {
          throw new Error('State.settings inte tillgängligt');
        }
        
        const { min, max } = State.settings.difficulty==='custom' ? 
          {min:State.settings.min, max:State.settings.max} : 
          rangeForDifficulty(State.settings.difficulty);
          
        const base = (randInt ? randInt(min, max) : Math.floor(Math.random() * (max - min + 1)) + min) * 
                    (Math.random() > 0.5 ? 1 : 10);
        const p = choice ? choice([5,10,12.5,15,20,25,30,33,40,50]) : 10;
        
        if(kind==='of'){
          const answer = round ? round(base * p/100, 2) : Math.round(base * p/100 * 100) / 100;
          return { 
            a: base, 
            b: null, 
            op:'%', 
            question:`Vad är ${p}% av ${base}?`, 
            answer: answer, 
            meta:{kind:'of', p} 
          };
        }
        if(kind==='change'){
          const up = Math.random() > 0.5 ? 'up' : 'down';
          const multiplier = up === 'up' ? (1 + p/100) : (1 - p/100);
          const res = round ? round(base * multiplier, 2) : Math.round(base * multiplier * 100) / 100;
          return { 
            a: base, 
            b: null, 
            op:'%', 
            question:`${up==='up'?'Öka':'Minska'} ${base} med ${p}%`, 
            answer: res, 
            meta:{kind:'change', p, direction: up} 
          };
        }
        // reverse
        const total = base; 
        const res = randInt ? randInt(min, max) : Math.floor(Math.random() * (max - min + 1)) + min;
        const answer = round ? round(res/(p/100), 2) : Math.round(res/(p/100) * 100) / 100;
        return { 
          a: res, 
          b: null, 
          op:'%', 
          question:`${res} är ${p}% av vilket tal?`, 
          answer: answer, 
          meta:{kind:'reverse', p} 
        };
      } catch (error) {
        console.error('Fel vid byggande av procentuppgift:', error);
        return { 
          a: 100, 
          b: null, 
          op: '%', 
          question: 'Vad är 10% av 100?', 
          answer: 10, 
          meta: {kind: 'of', p: 10} 
        };
      }
    }
  
    function buildStandard(op){
      try {
        if (!op || typeof op !== 'string') {
          throw new Error('Ogiltig operator');
        }
        
        const {a,b} = nextOperands();
        
        if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) {
          throw new Error('Ogiltiga operander');
        }
        
        switch(op){
          case '+': 
            return { a, b, op, question:`${a} + ${b} = ?`, answer: a+b };
          case '-': 
            return { a, b, op, question:`${a} − ${b} = ?`, answer: a-b };
          case '×': 
            return { a, b, op, question:`${a} × ${b} = ?`, answer: a*b };
          case '÷': {
            // gör divisioner som ofta går jämnt ut
            const divisor = randInt ? randInt(2, 12) : Math.floor(Math.random() * 11) + 2;
            const quotient = randInt ? randInt(2, 50) : Math.floor(Math.random() * 49) + 2;
            const dividend = divisor * quotient;
            return { a:dividend, b:divisor, op, question:`${dividend} ÷ ${divisor} = ?`, answer: quotient };
          }
          default: 
            return buildStandard('+');
        }
      } catch (error) {
        console.error('Fel vid byggande av standarduppgift:', error);
        return { a: 5, b: 3, op: '+', question: '5 + 3 = ?', answer: 8 };
      }
    }
  
    function nextQuestion(){
      try {
        if (!State?.settings?.ops) {
          throw new Error('State.settings.ops inte tillgängligt');
        }
        
        const ops = State.settings.ops.slice();
        if (!Array.isArray(ops) || ops.length === 0) {
          throw new Error('Inga operatorer tillgängliga');
        }
        
        const op = choice ? choice(ops) : ops[Math.floor(Math.random() * ops.length)];
        
        if(op === '%'){
          const kinds = State.settings.pctKinds && State.settings.pctKinds.length ? 
            State.settings.pctKinds : ['of'];
          const kind = choice ? choice(kinds) : kinds[Math.floor(Math.random() * kinds.length)];
          return buildPercent(kind);
        }
        return buildStandard(op);
      } catch (error) {
        console.error('Fel vid generering av nästa fråga:', error);
        return { a: 5, b: 3, op: '+', question: '5 + 3 = ?', answer: 8 };
      }
    }
  
    function checkAnswer(q, userRaw){
      try {
        if (!q || typeof q.answer !== 'number' || !isFinite(q.answer)) {
          throw new Error('Ogiltig fråga för kontroll');
        }
        
        if (userRaw === null || userRaw === undefined) {
          return { ok: false, correct: q.answer, user: userRaw };
        }
        
        const user = Number(String(userRaw).replace(',', '.'));
        if(!isFinite(user)) {
          return { ok: false, correct: q.answer, user: userRaw };
        }
        
        const isFloat = Math.abs(q.answer % 1) > 1e-9;
        const ok = isFloat ? Math.abs(user - q.answer) <= 0.01 : user === q.answer;
        
        return { ok, correct: q.answer, user };
      } catch (error) {
        console.error('Fel vid kontroll av svar:', error);
        return { ok: false, correct: q?.answer || 0, user: userRaw };
      }
    }
  
    function scoreUpdate(ok){
      try {
        if (!App?.State?.State?.session) {
          throw new Error('Session inte tillgänglig');
        }
        
        const s = App.State.State.session;
        
        if (typeof ok !== 'boolean') {
          throw new Error('Ogiltig resultatparameter');
        }
        
        if(ok){ 
          s.streak++; 
          s.score += 10 + Math.min(20, s.streak*2); 
          if(s.streak % 5 === 0) s.level++; 
        } else { 
          s.streak = 0; 
          s.score = Math.max(0, s.score - 3); 
        }
        
        // Säkerställ att värdena är giltiga
        s.score = Math.max(0, s.score);
        s.streak = Math.max(0, s.streak);
        s.level = Math.max(1, s.level);
        
      } catch (error) {
        console.error('Fel vid uppdatering av poäng:', error);
      }
    }
  
    window.App.Engine = { nextQuestion, checkAnswer, scoreUpdate };
  })();