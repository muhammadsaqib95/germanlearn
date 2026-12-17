window.COURSE = window.COURSE || {};
COURSE.A2 = {
  id: 'A2',
  name: 'Elementary',
  color: '#2f8fd6',
  desc: 'Hobbies, travel, health and city life. Talk about the past and give reasons.',
  cando: [
    'Describe your hobbies, abilities and obligations',
    'Talk about past events such as holidays and weekends',
    'Explain health problems and give reasons with „weil“',
    'Describe your flat and ask for directions in town',
  ],
  units: [
    {
      id: 'a2-1', icon: '🎸', title: 'Freizeit & Hobbys', topic: 'Free time, abilities & plans',
      vocab: [
        { de: 'die Freizeit', en: 'free time', ex: 'In meiner Freizeit lese ich gern.' },
        { de: 'das Hobby', en: 'the hobby', ex: 'Was sind deine Hobbys?' },
        { de: 'schwimmen', en: 'to swim', ex: 'Im Sommer schwimme ich im See.' },
        { de: 'wandern', en: 'to hike', ex: 'Wir wandern in den Alpen.' },
        { de: 'Rad fahren', en: 'to cycle', ex: 'Ich fahre jeden Tag Rad.' },
        { de: 'malen', en: 'to paint', ex: 'Meine Schwester malt sehr schön.' },
        { de: 'das Instrument', en: 'the instrument', ex: 'Spielst du ein Instrument?' },
        { de: 'der Verein', en: 'the club', ex: 'Er ist im Fußballverein.' },
        { de: 'sich treffen', en: 'to meet up', ex: 'Wir treffen uns am Freitag.' },
        { de: 'Lust haben', en: 'to feel like (doing)', ex: 'Hast du Lust auf Kino?' },
        { de: 'können', en: 'can, to be able to', ex: 'Ich kann gut kochen.' },
        { de: 'müssen', en: 'must, to have to', ex: 'Ich muss heute arbeiten.' },
        { de: 'wollen', en: 'to want to', ex: 'Wir wollen Gitarre lernen.' },
        { de: 'dürfen', en: 'may, to be allowed to', ex: 'Hier darf man nicht rauchen.' },
      ],
      grammar: {
        title: 'Modal verbs',
        html: `<p>Modal verbs express ability, wish, obligation or permission. The modal verb is conjugated in position 2; the main verb goes to the <b>end in the infinitive</b>.</p>
        <p class="ex">Ich kann sehr gut schwimmen.</p><p class="ex">Am Wochenende muss ich lernen.</p>
        <div class="tablewrap"><table><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th><th>möchten</th></tr>
        <tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
        <tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td><td>möchtest</td></tr>
        <tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td><td>möchte</td></tr>
        <tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr>
        <tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td><td>möchtet</td></tr>
        <tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td><td>möchten</td></tr></table></div>
        <div class="tip">ich- and er-forms are identical and have <b>no ending</b>: ich kann, er kann.</div>
        <p>„nicht müssen“ = not have to (≠ must not!). „nicht dürfen“ = must not.</p>`,
      },
      exercises: [
        { type: 'mc', q: '___ du Klavier spielen?', options: ['Kann', 'Kannst', 'Können', 'Könnt'], answer: 1 },
        { type: 'mc', q: 'Im Museum ___ man nicht fotografieren.', options: ['darf', 'darfst', 'dürfen', 'muss'], answer: 0 },
        { type: 'fill', q: 'Wir ___ morgen früh aufstehen. (müssen)', answer: 'müssen' },
        { type: 'fill', q: 'Er ___ im Sommer nach Spanien fahren. (wollen)', answer: 'will' },
        { type: 'mc', q: '„Du musst nicht kommen“ means…', options: ['You must not come.', 'You don’t have to come.', 'You can’t come.', 'You want to come.'], answer: 1 },
        { type: 'order', answer: 'Ich kann leider nicht mitkommen.' },
        { type: 'order', answer: 'Am Samstag wollen wir wandern.' },
        { type: 'fill', q: 'Hast du ___ auf Kino? – Ja, gern!', answer: 'Lust' },
        { type: 'match', pairs: [['können', 'can'], ['müssen', 'must'], ['dürfen', 'may'], ['wollen', 'want to']] },
        { type: 'listen', say: 'Hast du am Wochenende Zeit?' },
        { type: 'translate', q: 'Translate: I can’t swim.', answer: ['Ich kann nicht schwimmen.'] },
      ],
      reading: {
        title: 'Neu in der Stadt',
        text: `Hallo zusammen! Ich heiße Daniel und wohne seit zwei Monaten in Freiburg. Ich kenne hier noch nicht viele Leute.

In meiner Freizeit spiele ich gern Volleyball und ich fahre viel Rad. Ich möchte gern einen Volleyballverein finden. Ich kann leider nur am Wochenende spielen, denn unter der Woche muss ich lange arbeiten.

Wer hat Lust, mit mir eine Radtour im Schwarzwald zu machen? Schreibt mir!`,
        questions: [
          { q: 'How long has Daniel lived in Freiburg?', options: ['Two weeks', 'Two months', 'Two years'], answer: 1 },
          { q: 'Why can he only play at weekends?', options: ['He studies', 'He works long hours', 'He has no car'], answer: 1 },
          { q: 'What is he looking for?', options: ['A flat', 'A job', 'A volleyball club and people to cycle with'], answer: 2 },
        ],
      },
    },
    {
      id: 'a2-2', icon: '✈️', title: 'Reisen & Urlaub', topic: 'Travel and talking about the past',
      vocab: [
        { de: 'der Urlaub', en: 'the holiday / vacation', ex: 'Wir machen Urlaub am Meer.' },
        { de: 'die Reise', en: 'the trip', ex: 'Die Reise war lang.' },
        { de: 'der Bahnhof', en: 'the train station', ex: 'Wir treffen uns am Bahnhof.' },
        { de: 'der Flughafen', en: 'the airport', ex: 'Der Flughafen ist weit weg.' },
        { de: 'die Fahrkarte', en: 'the ticket', ex: 'Ich kaufe eine Fahrkarte.' },
        { de: 'das Hotel', en: 'the hotel', ex: 'Das Hotel war sehr schön.' },
        { de: 'der Koffer', en: 'the suitcase', ex: 'Mein Koffer ist schwer.' },
        { de: 'packen', en: 'to pack', ex: 'Hast du schon gepackt?' },
        { de: 'fliegen', en: 'to fly', ex: 'Wir sind nach Rom geflogen.' },
        { de: 'besichtigen', en: 'to visit (sights)', ex: 'Wir haben den Dom besichtigt.' },
        { de: 'das Wetter', en: 'the weather', ex: 'Das Wetter war super.' },
        { de: 'der Strand', en: 'the beach', ex: 'Wir lagen jeden Tag am Strand.' },
        { de: 'die Sehenswürdigkeit', en: 'the sight / attraction', ex: 'Berlin hat viele Sehenswürdigkeiten.' },
        { de: 'ankommen', en: 'to arrive', ex: 'Der Zug ist pünktlich angekommen.' },
      ],
      grammar: {
        title: 'The perfect tense (Perfekt)',
        html: `<p>In spoken German, the past is usually expressed with the <b>Perfekt</b>: <b>haben</b> or <b>sein</b> (position 2) + <b>past participle</b> (end).</p>
        <p class="ex">Ich habe einen Koffer gepackt.</p><p class="ex">Wir sind nach Wien gefahren.</p>
        <h3>Forming the participle</h3>
        <div class="tablewrap"><table><tr><th>Type</th><th>Pattern</th><th>Example</th></tr>
        <tr><td>regular</td><td>ge- … -t</td><td>machen → gemacht, kaufen → gekauft</td></tr>
        <tr><td>irregular</td><td>ge- … -en (often vowel change)</td><td>fahren → gefahren, trinken → getrunken</td></tr>
        <tr><td>separable</td><td>prefix + ge + …</td><td>einkaufen → eingekauft, ankommen → angekommen</td></tr>
        <tr><td>-ieren / be-, ver-, er-</td><td>no ge-</td><td>telefonieren → telefoniert, besuchen → besucht</td></tr></table></div>
        <div class="tip"><b>sein</b> is used with verbs of movement from A to B (fahren, fliegen, gehen, kommen) and change of state (aufstehen, einschlafen) – plus <i>sein</i> and <i>bleiben</i> themselves.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Wir ___ nach Italien gefahren.', options: ['haben', 'sind', 'hat', 'ist'], answer: 1 },
        { type: 'mc', q: 'Ich ___ viele Fotos gemacht.', options: ['bin', 'habe', 'hat', 'sind'], answer: 1 },
        { type: 'fill', q: 'Habt ihr den Dom ___? (besichtigen)', answer: 'besichtigt' },
        { type: 'fill', q: 'Der Zug ist um 8 Uhr ___. (ankommen)', answer: 'angekommen' },
        { type: 'fill', q: 'Was hast du im Urlaub ___? (essen)', answer: 'gegessen' },
        { type: 'mc', q: 'Participle of „telefonieren“:', options: ['getelefoniert', 'telefoniert', 'telefonieret', 'getelefonieren'], answer: 1 },
        { type: 'order', answer: 'Letztes Jahr sind wir nach Spanien geflogen.' },
        { type: 'order', answer: 'Hast du schon deinen Koffer gepackt?' },
        { type: 'match', pairs: [['fahren', 'gefahren'], ['kaufen', 'gekauft'], ['trinken', 'getrunken'], ['bleiben', 'geblieben']] },
        { type: 'listen', say: 'Wir sind am Montag angekommen.' },
        { type: 'translate', q: 'Translate: I have visited Berlin.', answer: ['Ich habe Berlin besucht.', 'Ich habe Berlin besichtigt.'] },
      ],
      reading: {
        title: 'Postkarte aus Hamburg',
        text: `Liebe Oma,

viele Grüße aus Hamburg! Wir sind am Freitag mit dem Zug angekommen. Die Fahrt hat nur vier Stunden gedauert.

Am Samstag haben wir eine Hafenrundfahrt gemacht. Das war toll! Danach haben wir Fischbrötchen gegessen. Gestern hat es leider den ganzen Tag geregnet, deshalb sind wir ins Museum gegangen.

Morgen fahren wir wieder nach Hause. Bis bald!
Deine Emma`,
        questions: [
          { q: 'How did Emma travel to Hamburg?', options: ['By plane', 'By train', 'By car'], answer: 1 },
          { q: 'What did they do on Saturday?', options: ['A harbour tour', 'Went to a museum', 'Went shopping'], answer: 0 },
          { q: 'Why did they go to the museum?', options: ['It was free', 'It rained', 'Grandma recommended it'], answer: 1 },
        ],
      },
    },
    {
      id: 'a2-3', icon: '🩺', title: 'Körper & Gesundheit', topic: 'Health, the doctor & giving reasons',
      vocab: [
        { de: 'der Kopf', en: 'the head', ex: 'Mein Kopf tut weh.' },
        { de: 'der Bauch', en: 'the stomach / belly', ex: 'Ich habe Bauchschmerzen.' },
        { de: 'der Rücken', en: 'the back', ex: 'Er hat Rückenschmerzen.' },
        { de: 'der Hals', en: 'the throat / neck', ex: 'Mein Hals tut weh.' },
        { de: 'krank', en: 'ill, sick', ex: 'Ich bin seit Montag krank.' },
        { de: 'gesund', en: 'healthy', ex: 'Obst ist gesund.' },
        { de: 'das Fieber', en: 'the fever', ex: 'Das Kind hat Fieber.' },
        { de: 'die Erkältung', en: 'the cold', ex: 'Ich habe eine Erkältung.' },
        { de: 'der Termin', en: 'the appointment', ex: 'Ich brauche einen Termin.' },
        { de: 'die Apotheke', en: 'the pharmacy', ex: 'Die Apotheke ist um die Ecke.' },
        { de: 'das Medikament', en: 'the medicine', ex: 'Nehmen Sie das Medikament dreimal täglich.' },
        { de: 'wehtun', en: 'to hurt', ex: 'Tut es hier weh?' },
        { de: 'sich ausruhen', en: 'to rest', ex: 'Ruh dich aus!' },
        { de: 'die Krankmeldung', en: 'the sick note', ex: 'Ich brauche eine Krankmeldung.' },
      ],
      grammar: {
        title: 'Subordinate clauses with „weil“ and „dass“ + the imperative',
        html: `<p>„weil“ (because) and „dass“ (that) start a <b>subordinate clause</b>. In it, the conjugated verb goes to the <b>very end</b>.</p>
        <p class="ex">Ich komme nicht, weil ich krank bin.</p><p class="ex">Der Arzt sagt, dass ich viel trinken soll.</p>
        <div class="tablewrap"><table><tr><th>Main clause</th><th>,</th><th>Conjunction</th><th>…</th><th>Verb (end)</th></tr>
        <tr><td>Ich bleibe zu Hause</td><td>,</td><td>weil</td><td>ich Fieber</td><td>habe.</td></tr>
        <tr><td>Ich glaube</td><td>,</td><td>dass</td><td>du recht</td><td>hast.</td></tr></table></div>
        <div class="tip">Compare: „denn“ also means <i>because</i>, but keeps normal word order: <i>…, denn ich bin krank.</i></div>
        <h3>The imperative</h3>
        <div class="tablewrap"><table><tr><th>du</th><th>ihr</th><th>Sie</th></tr>
        <tr><td>Trink viel Tee!</td><td>Trinkt viel Tee!</td><td>Trinken Sie viel Tee!</td></tr>
        <tr><td>Ruh dich aus!</td><td>Ruht euch aus!</td><td>Ruhen Sie sich aus!</td></tr></table></div>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich gehe zum Arzt, weil ich Fieber ___.', options: ['habe', 'hat', 'haben', 'habe ich'], answer: 0 },
        { type: 'order', answer: 'Ich komme nicht, weil ich krank bin.' },
        { type: 'order', answer: 'Der Arzt sagt, dass ich viel schlafen soll.' },
        { type: 'mc', q: 'Which is correct?', options: ['…, weil ich habe Kopfschmerzen.', '…, weil ich Kopfschmerzen habe.', '…, weil habe ich Kopfschmerzen.', '…, denn ich Kopfschmerzen habe.'], answer: 1 },
        { type: 'fill', q: '___ viel Wasser, Max! (trinken, du-imperative)', answer: 'Trink' },
        { type: 'fill', q: 'Nehmen ___ die Tabletten nach dem Essen. (formal)', answer: 'Sie' },
        { type: 'fill', q: 'Mein Kopf ___ weh.', answer: 'tut' },
        { type: 'mc', q: 'Where do you buy medicine?', options: ['in der Bäckerei', 'in der Apotheke', 'im Bahnhof', 'in der Bank'], answer: 1 },
        { type: 'match', pairs: [['der Kopf', 'head'], ['der Rücken', 'back'], ['der Hals', 'throat'], ['der Bauch', 'stomach']] },
        { type: 'listen', say: 'Ich brauche einen Termin beim Arzt.' },
      ],
      reading: {
        title: 'Beim Hausarzt',
        text: `Ärztin: Guten Morgen, Herr Yilmaz. Was fehlt Ihnen denn?

Herr Yilmaz: Ich habe seit drei Tagen Halsschmerzen und Husten. Gestern hatte ich auch Fieber.

Ärztin: Ich sehe mal nach … Sie haben eine starke Erkältung. Bleiben Sie bitte drei Tage zu Hause und ruhen Sie sich aus. Trinken Sie viel Tee mit Honig.

Herr Yilmaz: Brauche ich ein Medikament?

Ärztin: Ich schreibe Ihnen einen Hustensaft auf. Den bekommen Sie in der Apotheke. Und hier ist Ihre Krankmeldung für den Arbeitgeber.`,
        questions: [
          { q: 'How long has Herr Yilmaz had a sore throat?', options: ['Since yesterday', 'For three days', 'For a week'], answer: 1 },
          { q: 'What does the doctor recommend?', options: ['Going to work', 'Rest and tea with honey', 'Sport'], answer: 1 },
          { q: 'What does he get for his employer?', options: ['A sick note', 'A prescription', 'An appointment'], answer: 0 },
        ],
      },
    },
    {
      id: 'a2-4', icon: '🏠', title: 'Wohnen in der Stadt', topic: 'Home, furniture & directions',
      vocab: [
        { de: 'die Wohnung', en: 'the flat / apartment', ex: 'Die Wohnung hat drei Zimmer.' },
        { de: 'das Zimmer', en: 'the room', ex: 'Mein Zimmer ist klein.' },
        { de: 'die Küche', en: 'the kitchen', ex: 'Die Küche ist neu.' },
        { de: 'das Bad', en: 'the bathroom', ex: 'Das Bad hat eine Dusche.' },
        { de: 'die Miete', en: 'the rent', ex: 'Die Miete ist 800 Euro.' },
        { de: 'der Schrank', en: 'the wardrobe / cupboard', ex: 'Die Jacke hängt im Schrank.' },
        { de: 'das Regal', en: 'the shelf', ex: 'Die Bücher stehen im Regal.' },
        { de: 'der Tisch', en: 'the table', ex: 'Das Handy liegt auf dem Tisch.' },
        { de: 'legen / liegen', en: 'to lay / to lie', ex: 'Ich lege das Buch auf den Tisch.' },
        { de: 'stellen / stehen', en: 'to put (upright) / to stand', ex: 'Stell die Flasche in den Kühlschrank.' },
        { de: 'die Ampel', en: 'the traffic light', ex: 'Gehen Sie bis zur Ampel.' },
        { de: 'geradeaus', en: 'straight ahead', ex: 'Gehen Sie geradeaus.' },
        { de: 'links / rechts', en: 'left / right', ex: 'Dann biegen Sie links ab.' },
        { de: 'die Haltestelle', en: 'the (bus/tram) stop', ex: 'Die Haltestelle ist gegenüber.' },
      ],
      grammar: {
        title: 'Dative and two-way prepositions (Wechselpräpositionen)',
        html: `<p>The dative articles: <b>dem</b> (m.), <b>der</b> (f.), <b>dem</b> (n.), <b>den …n</b> (pl.).</p>
        <p>Prepositions <i>in, an, auf, über, unter, vor, hinter, neben, zwischen</i> take:</p>
        <div class="tablewrap"><table><tr><th>Question</th><th>Case</th><th>Verbs</th><th>Example</th></tr>
        <tr><td><b>Wo?</b> (location)</td><td>Dative</td><td>liegen, stehen, hängen, sein</td><td>Das Buch liegt auf <b>dem</b> Tisch.</td></tr>
        <tr><td><b>Wohin?</b> (direction)</td><td>Accusative</td><td>legen, stellen, hängen, gehen</td><td>Ich lege das Buch auf <b>den</b> Tisch.</td></tr></table></div>
        <p class="ex">Die Lampe hängt über dem Sofa.</p><p class="ex">Wir gehen in den Park.</p>
        <div class="tip">Contractions: in dem → <b>im</b>, an dem → <b>am</b>, in das → <b>ins</b>.<br>
        Always dative: <i>aus, bei, mit, nach, seit, von, zu</i> (zu dem → zum, zu der → zur).</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Das Handy liegt auf ___ Tisch.', options: ['den', 'dem', 'der', 'das'], answer: 1, explain: 'Wo? → dative; der Tisch → dem Tisch.' },
        { type: 'mc', q: 'Ich stelle die Vase auf ___ Tisch.', options: ['den', 'dem', 'der', 'die'], answer: 0, explain: 'Wohin? → accusative; den Tisch.' },
        { type: 'fill', q: 'Die Milch steht ___ Kühlschrank. (in + dem)', answer: 'im' },
        { type: 'fill', q: 'Heute Abend gehen wir ___ Kino. (in + das)', answer: 'ins' },
        { type: 'mc', q: 'Ich fahre mit ___ Bus.', options: ['den', 'die', 'dem', 'das'], answer: 2 },
        { type: 'fill', q: 'Gehen Sie bis ___ Ampel. (zu + der)', answer: 'zur' },
        { type: 'mc', q: 'Wo ___ das Bild? – An der Wand.', options: ['hängt', 'hängst', 'legt', 'stellt'], answer: 0 },
        { type: 'order', answer: 'Die Bücher stehen im Regal.' },
        { type: 'match', pairs: [['geradeaus', 'straight ahead'], ['die Ampel', 'traffic light'], ['die Miete', 'rent'], ['die Haltestelle', 'stop']] },
        { type: 'listen', say: 'Gehen Sie geradeaus und dann links.' },
      ],
      reading: {
        title: 'Wohnungsanzeige',
        text: `Schöne 2-Zimmer-Wohnung in Köln-Ehrenfeld, 58 m², 3. Stock, mit Balkon.

Die Wohnung hat eine moderne Küche und ein helles Bad mit Badewanne. Das Wohnzimmer liegt nach Süden. Die Haltestelle der Straßenbahn ist nur zwei Minuten entfernt, ein Supermarkt ist direkt neben dem Haus.

Miete: 790 Euro plus 150 Euro Nebenkosten. Keine Haustiere. Frei ab 1. März. Besichtigung am Samstag um 11 Uhr.`,
        questions: [
          { q: 'How many rooms does the flat have?', options: ['One', 'Two', 'Three'], answer: 1 },
          { q: 'What is next to the building?', options: ['A tram stop', 'A park', 'A supermarket'], answer: 2 },
          { q: 'Which is NOT allowed?', options: ['Pets', 'Using the balcony', 'Viewing on Saturday'], answer: 0 },
        ],
      },
    },
    {
      id: 'a2-5', icon: '🎉', title: 'Feste & Feiern', topic: 'Celebrations, gifts & the dative',
      vocab: [
        { de: 'das Fest', en: 'the celebration / festival', ex: 'Das Fest war wunderschön.' },
        { de: 'der Geburtstag', en: 'the birthday', ex: 'Wann hast du Geburtstag?' },
        { de: 'das Geschenk', en: 'the present', ex: 'Das Geschenk ist für dich.' },
        { de: 'schenken', en: 'to give (as a present)', ex: 'Ich schenke meiner Mutter Blumen.' },
        { de: 'einladen', en: 'to invite', ex: 'Ich lade dich zu meiner Party ein.' },
        { de: 'die Einladung', en: 'the invitation', ex: 'Danke für die Einladung!' },
        { de: 'feiern', en: 'to celebrate', ex: 'Wir feiern am Samstag.' },
        { de: 'gratulieren', en: 'to congratulate', ex: 'Ich gratuliere dir zum Geburtstag!' },
        { de: 'gefallen', en: 'to please / to like', ex: 'Das Kleid gefällt mir.' },
        { de: 'Weihnachten', en: 'Christmas', ex: 'Weihnachten feiern wir mit der Familie.' },
        { de: 'Ostern', en: 'Easter', ex: 'An Ostern suchen die Kinder Eier.' },
        { de: 'Silvester', en: 'New Year’s Eve', ex: 'Silvester gibt es ein Feuerwerk.' },
        { de: 'Herzlichen Glückwunsch!', en: 'Congratulations!', ex: 'Herzlichen Glückwunsch zum Geburtstag!' },
        { de: 'der erste / der dritte', en: 'the first / the third', ex: 'Heute ist der dritte Mai.' },
      ],
      grammar: {
        title: 'Dative objects, dative pronouns & dates',
        html: `<p>Many verbs have a <b>person in the dative</b> (who receives something) and a <b>thing in the accusative</b>:</p>
        <p class="ex">Ich schenke meinem Bruder ein Buch.</p><p class="ex">Sie gibt ihm das Geschenk.</p>
        <div class="tablewrap"><table><tr><th>Nominative</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie/Sie</th></tr>
        <tr><td>Dative</td><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen/Ihnen</td></tr></table></div>
        <p>Some verbs <b>always</b> take the dative: <i>helfen, danken, gefallen, gehören, gratulieren, schmecken, passen</i>.</p>
        <p class="ex">Das Essen schmeckt mir.</p>
        <div class="tip">Word order: dative noun before accusative noun – but an accusative <b>pronoun</b> comes first: <i>Ich gebe <b>es</b> ihm.</i></div>
        <h3>Dates</h3><p>Ordinal numbers: 1. erste, 2. zweite, 3. <b>dritte</b>, 7. <b>siebte</b>, 4.–19. + <b>-te</b>, from 20 + <b>-ste</b> (zwanzigste).<br>
        „Am …“ uses <b>-en</b>: <i>Ich habe am ersten Mai Geburtstag.</i></p>`,
      },
      exercises: [
        { type: 'mc', q: 'Das Kleid gefällt ___. (me)', options: ['mich', 'mir', 'ich', 'mein'], answer: 1 },
        { type: 'mc', q: 'Ich schenke ___ Vater eine Uhr.', options: ['mein', 'meinen', 'meinem', 'meiner'], answer: 2 },
        { type: 'fill', q: 'Kannst du ___ helfen? (us)', answer: 'uns' },
        { type: 'fill', q: 'Wir gratulieren ___ zum Geburtstag. (her)', answer: 'ihr' },
        { type: 'fill', q: 'Ich habe am ___ Juni Geburtstag. (3.)', answer: 'dritten' },
        { type: 'mc', q: 'Gibst du mir das Buch? – Ja, ich gebe ___.', options: ['ihm es dir', 'es dir', 'dir es', 'dich es'], answer: 1 },
        { type: 'order', answer: 'Ich lade dich zu meiner Party ein.' },
        { type: 'order', answer: 'Herzlichen Glückwunsch zum Geburtstag!' },
        { type: 'match', pairs: [['Weihnachten', 'Christmas'], ['Silvester', 'New Year’s Eve'], ['das Geschenk', 'present'], ['einladen', 'to invite']] },
        { type: 'listen', say: 'Vielen Dank für die Einladung!' },
        { type: 'translate', q: 'Translate: The cake tastes good to me. (use schmecken)', answer: ['Der Kuchen schmeckt mir.', 'Der Kuchen schmeckt mir gut.'] },
      ],
      reading: {
        title: 'Eine Einladung',
        text: `Liebe Freunde,

am Samstag, dem zwölften Oktober, werde ich dreißig! Das möchte ich mit euch feiern. Die Party beginnt um 19 Uhr in meinem Garten. Für Essen und Getränke ist gesorgt – bringt einfach gute Laune mit!

Bitte schenkt mir nichts. Wenn ihr mir trotzdem eine Freude machen wollt: Ich sammle für ein Tierheim. Sagt mir bitte bis Mittwoch Bescheid, ob ihr kommt.

Liebe Grüße
Jana`,
        questions: [
          { q: 'Why is Jana having a party?', options: ['Her 30th birthday', 'Her wedding', 'A new job'], answer: 0 },
          { q: 'What should the guests bring?', options: ['Food', 'Drinks', 'Good mood'], answer: 2 },
          { q: 'What does Jana ask instead of gifts?', options: ['Money for an animal shelter', 'Flowers', 'Nothing at all'], answer: 0 },
        ],
      },
    },
    {
      id: 'a2-6', icon: '🏙️', title: 'Stadt oder Land?', topic: 'Comparing places & lifestyles',
      vocab: [
        { de: 'die Stadt', en: 'the city / town', ex: 'Die Stadt ist laut.' },
        { de: 'das Land', en: 'the countryside / country', ex: 'Auf dem Land ist es ruhig.' },
        { de: 'das Dorf', en: 'the village', ex: 'Mein Dorf hat 500 Einwohner.' },
        { de: 'laut / ruhig', en: 'loud / quiet', ex: 'Hier ist es viel ruhiger.' },
        { de: 'die Luft', en: 'the air', ex: 'Die Luft ist auf dem Land besser.' },
        { de: 'der Einwohner', en: 'the inhabitant', ex: 'Berlin hat fast vier Millionen Einwohner.' },
        { de: 'das Angebot', en: 'the range / offer', ex: 'Das kulturelle Angebot ist groß.' },
        { de: 'die Verbindung', en: 'the connection', ex: 'Die Busverbindung ist schlecht.' },
        { de: 'günstig', en: 'inexpensive / favourable', ex: 'Die Mieten sind günstiger.' },
        { de: 'die Natur', en: 'nature', ex: 'Ich liebe die Natur.' },
        { de: 'langweilig', en: 'boring', ex: 'Das Dorf ist mir zu langweilig.' },
        { de: 'lieber', en: 'rather / preferably', ex: 'Ich wohne lieber in der Stadt.' },
        { de: 'am liebsten', en: 'most of all', ex: 'Am liebsten wohne ich am Meer.' },
        { de: 'vermissen', en: 'to miss', ex: 'Ich vermisse meine Heimat.' },
      ],
      grammar: {
        title: 'Comparative and superlative',
        html: `<div class="tablewrap"><table><tr><th>Base</th><th>Comparative (+er)</th><th>Superlative (am …sten)</th></tr>
        <tr><td>klein</td><td>kleiner</td><td>am kleinsten</td></tr>
        <tr><td>ruhig</td><td>ruhiger</td><td>am ruhigsten</td></tr>
        <tr><td>alt</td><td>ä<b>lter</b></td><td>am ä<b>ltesten</b></td></tr>
        <tr><td>groß</td><td>größer</td><td>am größten</td></tr>
        <tr><td><b>gut</b></td><td><b>besser</b></td><td><b>am besten</b></td></tr>
        <tr><td><b>gern</b></td><td><b>lieber</b></td><td><b>am liebsten</b></td></tr>
        <tr><td><b>viel</b></td><td><b>mehr</b></td><td><b>am meisten</b></td></tr></table></div>
        <p>Comparing: <b>als</b> for differences, <b>so … wie</b> for equality.</p>
        <p class="ex">Die Stadt ist lauter als das Dorf.</p>
        <p class="ex">Hamburg ist nicht so groß wie Berlin.</p>
        <div class="tip">Short adjectives with a, o, u often add an umlaut: alt → älter, jung → jünger, warm → wärmer.<br>Adjectives ending in -d, -t, -s, -ß, -z add <b>-esten</b>: am kältesten, am heißesten.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Auf dem Land ist es ___ als in der Stadt.', options: ['ruhig', 'ruhiger', 'am ruhigsten', 'ruhigste'], answer: 1 },
        { type: 'mc', q: 'Mein Bruder ist so alt ___ ich.', options: ['als', 'wie', 'wenn', 'dann'], answer: 1 },
        { type: 'fill', q: 'Kaffee ist gut, aber Tee finde ich ___.', answer: 'besser' },
        { type: 'fill', q: 'Im Winter ist es ___ als im Herbst. (kalt)', answer: 'kälter' },
        { type: 'fill', q: 'Ich wohne gern hier, aber am ___ wohne ich am Meer.', answer: 'liebsten' },
        { type: 'mc', q: 'Superlative of „viel“:', options: ['am vielsten', 'am meisten', 'am mehrsten', 'am mehr'], answer: 1 },
        { type: 'order', answer: 'Die Mieten sind auf dem Land günstiger als in der Stadt.' },
        { type: 'order', answer: 'Hamburg ist nicht so groß wie Berlin.' },
        { type: 'match', pairs: [['gut', 'besser'], ['gern', 'lieber'], ['viel', 'mehr'], ['groß', 'größer']] },
        { type: 'listen', say: 'In der Stadt ist das Leben teurer als auf dem Land.' },
      ],
      reading: {
        title: 'Zurück aufs Land',
        text: `Viele junge Leute ziehen in die großen Städte. Paula und Ben haben es umgekehrt gemacht: Nach zehn Jahren in München wohnen sie jetzt in einem kleinen Dorf im Allgäu.

„In München war alles teurer und lauter“, sagt Paula. „Unsere Wohnung war kleiner als unser Garten heute!“ Ben arbeitet jetzt meistens im Homeoffice. Das Internet ist zum Glück schnell genug.

Natürlich gibt es auch Nachteile. Die Busverbindung ist schlecht, und das kulturelle Angebot ist nicht so groß wie in der Stadt. „Am meisten vermisse ich die Cafés“, sagt Paula und lacht.`,
        questions: [
          { q: 'Where did Paula and Ben live before?', options: ['In a village', 'In Munich', 'In Berlin'], answer: 1 },
          { q: 'How does Ben work now?', options: ['Mostly from home', 'In Munich every day', 'On a farm'], answer: 0 },
          { q: 'What does Paula miss most?', options: ['Her flat', 'The cafés', 'Her job'], answer: 1 },
        ],
      },
    },
  ],
};
