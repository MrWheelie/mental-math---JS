# 🧮 Huvudräkning – Träna & Levla

Ett roligt, interaktivt spel för att bli snabb på huvudräkning med fyra räknesätt, procent, nivåer, tips och anpassningsbara inställningar.

## 📋 Innehåll

- [Översikt](#översikt)
- [Snabbstart](#snabbstart)
- [Funktioner](#funktioner)
- [Användning](#användning)
- [Inställningar](#inställningar)
- [Tips och strategier](#tips-och-strategier)
- [Tangentbordskommandon](#tangentbordskommandon)
- [Felsökning](#felsökning)
- [Teknisk information](#teknisk-information)

## 🎯 Översikt

Huvudräkning – Träna & Levla är en webbapplikation designad för att hjälpa dig förbättra dina huvudräkningsfärdigheter på ett roligt och engagerande sätt. Applikationen stöder alla fyra grundläggande räknesätt plus procentberäkningar, med anpassningsbar svårighetsgrad och omfattande tips för varje typ av uppgift.

### Huvudfunktioner

- ✅ **Fyra räknesätt**: Addition, subtraktion, multiplikation, division
- ✅ **Procentberäkningar**: X% av Y, procentuell förändring, baklänges procent
- ✅ **Anpassningsbar svårighet**: Lätt, medel, svår eller eget intervall
- ✅ **Interaktiva tips**: Kontextbaserade tips för varje uppgift
- ✅ **Poängsystem**: Spårar poäng, streak och nivå
- ✅ **Ljudfeedback**: Valfri ljudfeedback för rätt/fel svar
- ✅ **Tidsbegränsning**: Valfri tidsbegränsning per uppgift
- ✅ **Svensk decimalformatering**: Använder komma som decimaltecken
- ✅ **Smart lagring**: Cookies med automatisk synkronisering mellan flikar

## 🚀 Snabbstart

### Installation

1. **Ladda ner projektet**
   ```bash
   git clone [repository-url]
   cd mental-math-js
   ```

2. **Öppna applikationen**
   - Öppna `src/index.html` i din webbläsare
   - Eller starta en lokal server:
   ```bash
   # Med Python
   python -m http.server 8000
   
   # Med Node.js
   npx serve src
   ```

3. **Börja spela**
   - Klicka på "Start ▶" för att börja
   - Svara på uppgifterna i input-fältet
   - Använd Enter för att svara

## 🎮 Funktioner

### Spelmod

- **Poängsystem**: Få poäng för varje rätt svar
- **Streak-system**: Bygg upp en serie av rätt svar för bonuspoäng
- **Nivåsystem**: Lås upp högre nivåer genom att spela
- **Progressbar**: Se din framsteg genom sessionen
- **Sammanfattning**: Granska alla svar efter varje session

### Räknesätt

#### ➕ Addition
- Enkla additioner med små och stora tal
- Tips för att använda "vänner" (komplettera till 10)
- Strategier för att runda till hundra

#### ➖ Subtraktion
- Subtraktion med olika storlekar på tal
- Tips för att "flytta" tal för enklare beräkning
- Användning av komplement till 10

#### ✖️ Multiplikation
- Multiplikationstabeller och stora tal
- Distributiva lagen för att dela upp svåra tal
- Halvera och dubbla-trick för jämna tal

#### ➗ Division
- Division med olika storlekar på tal
- Skalningstekniker för att förenkla division
- Uppskattning och kontroll med multiplikation

#### 💯 Procent
- X% av Y-beräkningar
- Procentuell förändring (ökning/minskning)
- Baklänges procent (vad är ursprungsvärdet?)

### Tips och hjälp

- **Kontextbaserade tips**: Få specifika tips för varje uppgift
- **Strategiguide**: Omfattande guide med exempel för varje räknesätt
- **Praktiska övningar**: Förslag på hur du kan öva utanför applikationen

## 🎛️ Användning

### Grundläggande spel

1. **Starta en session**
   - Klicka på "Start ▶" knappen
   - Välj antal uppgifter i inställningarna (standard: 10)

2. **Svara på uppgifter**
   - Läs uppgiften som visas
   - Skriv ditt svar i input-fältet
   - Tryck Enter eller klicka "Svara"

3. **Få feedback**
   - Grön feedback för rätt svar: "Rätt! 🎉"
   - Röd feedback för fel svar med rätt svar visat
   - Ljudfeedback (om aktiverat)

4. **Använd hjälpmedel**
   - Klicka "Visa tips 💡" för hjälp med aktuell uppgift
   - Klicka "Hoppa över ↷" för att skippa svåra uppgifter

5. **Avsluta sessionen**
   - När alla uppgifter är besvarade visas en sammanfattning
   - Granska dina svar och se din totala poäng
   - Klicka "Spela igen 🔁" för en ny session

### Inställningar och lagring

- **Automatisk synkronisering**: Inställningar sparas automatiskt och synkroniseras mellan flikar
- **Persistent lagring**: Inställningar kvarstår i 365 dagar även efter att webbläsaren stängs
- **Säker hantering**: Cookies använder moderna säkerhetsstandarder
- **Migrering**: Gamla localStorage-inställningar migreras automatiskt till cookies

### Decimaler och procent

- **Decimaler**: Använd komma som decimaltecken (t.ex. "2,5")
- **Procent**: Svara med decimaler (t.ex. "0,25" för 25%)
- **Negativa tal**: Använd minustecken (t.ex. "-5")

## ⚙️ Inställningar

### Räknesätt
Välj vilka räknesätt du vill öva:
- ✅ Addition (+)
- ✅ Subtraktion (-)
- ✅ Multiplikation (×)
- ✅ Division (÷)
- ✅ Procent (%)

### Svårighetsgrad

#### Lätt
- Tal mellan 1-20
- Enkla räknesätt
- Perfekt för nybörjare

#### Medel
- Tal mellan 1-100
- Blandade räknesätt
- Standardinställning

#### Svår
- Tal mellan 1-1000
- Komplexa uppgifter
- För avancerade användare

#### Eget intervall
- Ange egna min- och maxvärden
- Anpassa svårigheten efter dina behov

### Procentuppgifter
Välj vilka typer av procentuppgifter du vill öva:
- **X% av Y**: Beräkna procent av ett tal
- **Procentuell förändring**: Beräkna ökning/minskning
- **Baklänges procent**: Hitta ursprungsvärdet

### Session
- **Antal uppgifter**: 5-50 uppgifter per session
- **Tidsbegränsning**: 0-120 sekunder per uppgift (0 = av)
- **Ljudfeedback**: Aktivera/inaktivera ljud
- **Större text**: För bättre läsbarhet
- **Färgblindläge**: Anpassad för färgblinda användare

### Tema
- **Ljust**: Ljust tema för dagtid
- **Mörkt**: Mörkt tema för kväll/natt
- **Auto**: Automatisk anpassning efter system

## 💡 Tips och strategier

### Allmänna strategier

#### För addition och subtraktion
- **Använd "vänner"**: Lär dig par som ger 10 (1+9, 2+8, etc.)
- **Runda till hundra**: Använd trevliga tal som 60, 70, 80, 90, 100
- **Flytta tal**: För subtraktion, tänk på att "flytta" talen

#### För multiplikation
- **Dela upp stora tal**: Använd distributiva lagen
- **Halvera och dubbla**: För jämna tal
- **Lär dig favorittal**: 2, 5, 9, 10, 11-tabellerna

#### För division
- **Skala båda talen**: Dela båda med samma tal
- **Dela upp i bitar**: Bryt ned stora tal
- **Använd multiplikation**: Division är baklänges multiplikation

#### För procent
- **Lär dig procent-vänner**: 10%, 25%, 50%
- **Kombinera procent**: Bygg större procent av mindre bitar
- **Tänk på pengar**: Procent är perfekt för att förstå pengar

### Praktiska övningstips

- **Öva regelbundet**: 5-10 minuter varje dag
- **Säg högt**: Säg vad du tänker - det hjälper hjärnan
- **Använd verkliga saker**: Pengar, lego, godis
- **Rita**: Rita talen på papper eller använd fingrar
- **Fira framsteg**: Belöna dig själv för rätt svar

## ⌨️ Tangentbordskommandon

| Tangent | Funktion |
|---------|----------|
| `Enter` | Svara på uppgift |
| `H` | Visa tips |
| `K` | Hoppa över uppgift |
| `S` | Starta ny session |

## 🔧 Felsökning

### Vanliga problem

#### Applikationen laddar inte
- Kontrollera att alla filer är nedladdade
- Öppna utvecklarverktyg (F12) och kolla efter fel
- Prova att rensa webbläsarens cache

#### Ljud fungerar inte
- Kontrollera att ljud är aktiverat i inställningarna
- Kontrollera webbläsarens ljudinställningar
- Vissa webbläsare kräver användarinteraktion för ljud

#### Decimaler visas fel
- Använd komma som decimaltecken (2,5 inte 2.5)
- Kontrollera att input-fältet accepterar komma

#### Tips visas inte
- Kontrollera att tips-funktionen är aktiverad
- Prova att klicka på "Visa tips 💡" knappen
- Kontrollera att du har valt räknesätt i inställningarna

### Prestanda

#### Långsamma svar
- Stäng andra flikar och program
- Kontrollera att webbläsaren är uppdaterad
- Prova en annan webbläsare

#### Minnesproblem
- Starta om webbläsaren
- Rensa webbläsarens cache och cookies
- Kontrollera att du har tillräckligt med RAM

#### Cookie-relaterade problem
- Kontrollera att cookies är aktiverade i webbläsaren
- Rensa cookies för denna webbplats om inställningar inte sparas
- Vissa webbläsare kan blockera cookies i inkognito-läge
- Om inställningar försvinner, kontrollera att cookies inte är blockerade

#### Hantera cookies
- **Visa cookies**: Öppna utvecklarverktyg → Application → Cookies
- **Rensa cookies**: Rensa `mm_settings` för att återställa till standardinställningar
- **Exportera inställningar**: Kopiera värdet från `mm_settings` cookie
- **Importera inställningar**: Klistra in värdet i `mm_settings` cookie

## 🛠️ Teknisk information

### Systemkrav

- **Webbläsare**: Modern webbläsare med ES6-stöd
- **JavaScript**: Aktiverat
- **Cookies**: Aktiverat (för att spara inställningar)
- **Ljud**: Valfritt (för ljudfeedback)
- **Vibration**: Valfritt (för haptisk feedback)

### Stödda webbläsare

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### Teknisk arkitektur

- **Språk**: Vanilla JavaScript (ES6+)
- **Arkitektur**: Modulär IIFE-struktur
- **Lagring**: Cookies för inställningar (365 dagars expiration)
- **Ljud**: Web Audio API
- **Vibration**: Vibration API (mobil)

### Cookie-hantering

Applikationen använder cookies för att spara användarinställningar med följande fördelar:

- **Automatisk synkronisering**: Inställningar synkroniseras mellan flikar och fönster
- **Expiration**: Cookies utgår automatiskt efter 365 dagar
- **Säkerhet**: Cookies använder `SameSite=Lax` och `Secure` flaggan på HTTPS
- **Migrering**: Automatisk migrering från localStorage till cookies
- **Prefix**: Alla cookies använder `mm_` prefix för att undvika konflikter

#### Cookie-struktur
```
mm_settings: JSON-sträng med användarinställningar
Expires: 365 dagar från skapandedatum
Path: /
Secure: true (på HTTPS)
SameSite: Lax
```

### Filstruktur

```
src/
├── index.html          # Huvudfil
├── css/
│   └── styles.css      # Stilar
├── js/
│   ├── utils.js        # Hjälpfunktioner
│   ├── state.js        # Tillståndshantering
│   ├── engine.js       # Spellogik
│   ├── tips.js         # Tips och strategier
│   ├── ui.js           # Användargränssnitt
│   ├── settings.js     # Inställningar
│   └── main.js         # Huvudlogik
└── assets/
    └── favicon.svg     # Ikon
```

### Datastruktur

#### Session
```javascript
{
  active: boolean,
  index: number,
  total: number,
  score: number,
  streak: number,
  level: number,
  current: Question,
  history: Array<Answer>,
  timeLeft: number,
  timerId: number
}
```

#### Inställningar
```javascript
{
  ops: Array<string>,
  difficulty: string,
  min: number,
  max: number,
  pctKinds: Array<string>,
  roundSize: number,
  timeLimit: number,
  sounds: boolean,
  bigText: boolean,
  colorBlind: boolean,
  theme: string
}
```

## 📞 Support

Om du stöter på problem eller har förslag på förbättringar:

1. **Kontrollera denna dokumentation** först
2. **Testa felsökningstipsen** ovan
3. **Kontrollera utvecklarverktyg** (F12) för felmeddelanden
4. **Skapa en issue** i projektets repository

## 📄 Licens

Detta projekt är licensierat under MIT-licensen. Se LICENSE-filen för mer information.

## 🤝 Bidrag

Bidrag är välkomna! Om du vill bidra:

1. Forka projektet
2. Skapa en feature branch
3. Gör dina ändringar
4. Testa grundligt
5. Skicka en pull request

## 📈 Framtida funktioner

- [ ] Flerspelarläge
- [ ] Statistik och grafer
- [ ] Anpassningsbara teman
- [ ] Export av resultat
- [ ] Offline-stöd
- [ ] Progressive Web App (PWA)

---

**Glad huvudräkning! 🧮✨**
