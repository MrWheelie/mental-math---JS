
/**
 * Tips - Genererar hjälpsamma tips för matematikuppgifter
 * Innehåller strategier för olika räknesätt och uppgiftstyper
 */
(function(){
    'use strict';
    window.App = window.App || {};
    const { round } = App.Utils;
  
    /**
     * Genererar ett hjälpsamt tip för en specifik uppgift
     * @param {Object} q - Uppgiftsobjekt med operander, operator och metadata
     * @returns {string} Hjälpsamt tip för uppgiften
     */
    function tipFor(q){
      const { a, b, op, meta } = q;
      switch(op){
        case '+': return `Komplettera: ${a} + ${b} → (${a} + ${10 - (a%10||10)}) + ${b - (10 - (a%10||10))} om det hjälper.`;
        case '-': return `Flytta båda lika: ${a} − ${b} → (${a}−${b+1}) + 1 när subtrahenden är knepig.`;
        case '×': return `Distribuera: ${a}×${b} = ${a}×${Math.floor(b/10)*10} + ${a}×${b%10}. Eller halvera/dubbla om någon är jämn.`;
        case '÷': return `Skala båda: ${a} ÷ ${b} → ${(a/10)} ÷ ${(b/10)} om delbart, eller dela upp täljaren: ${a} = ${b*Math.floor(a/b)} + ${a%b}.`;
        case '%':
          if(meta.kind==='of') return `Använd 10%, 5%, 1%: 10% = ÷10, 5% = ÷20, 1% = ÷100. Kombinera för ${meta.p}% av ${a}.`;
          if(meta.kind==='change') return `${meta.direction==='up'?'Ökning':'Minskning'}: multiplicera med ${round(1 + (meta.p/100)*(meta.direction==='up'?1:-1),2)}.`;
          if(meta.kind==='reverse') return `Baklänges: ${a} är ${meta.p}% av Y ⇒ Y = ${a} ÷ ${meta.p/100}.`;
          return 'Bryt ned procenten i 10%, 5% och 1% och kombinera.';
        default: return 'Bryt ned problemet till enklare delar.';
      }
    }
  
    window.App.Tips = { tipFor };
  })();