window.COURSE = window.COURSE || {};
COURSE.B2 = {
  id: 'B2',
  name: 'Upper Intermediate',
  color: '#e07b24',
  desc: 'Society, science, the economy and education. Argue fluently and in detail.',
  cando: [
    'Understand the main ideas of complex texts, including technical discussions',
    'Interact fluently and spontaneously with native speakers',
    'Write clear, detailed texts and explain a viewpoint with pros and cons',
    'Use complex connectors, participles and passive structures',
  ],
  units: [
    {
      id: 'b2-1', icon: '🏛️', title: 'Gesellschaft & Politik', topic: 'Society, politics & two-part connectors',
      vocab: [
        { de: 'die Gesellschaft', en: 'society', ex: 'Die Gesellschaft wird immer älter.' },
        { de: 'die Wahl', en: 'the election', ex: 'Die Wahlbeteiligung war hoch.' },
        { de: 'die Regierung', en: 'the government', ex: 'Die Regierung plant eine Reform.' },
        { de: 'die Gleichberechtigung', en: 'equal rights', ex: 'Gleichberechtigung ist ein Grundrecht.' },
        { de: 'die Ungleichheit', en: 'inequality', ex: 'Die soziale Ungleichheit wächst.' },
        { de: 'sich engagieren', en: 'to get involved', ex: 'Sie engagiert sich ehrenamtlich.' },
        { de: 'das Ehrenamt', en: 'voluntary work', ex: 'Viele Deutsche üben ein Ehrenamt aus.' },
        { de: 'die Integration', en: 'integration', ex: 'Sprache ist der Schlüssel zur Integration.' },
        { de: 'die Maßnahme', en: 'the measure', ex: 'Welche Maßnahmen sind sinnvoll?' },
        { de: 'fordern', en: 'to demand', ex: 'Die Gewerkschaft fordert mehr Lohn.' },
        { de: 'die Herausforderung', en: 'the challenge', ex: 'Das ist eine große Herausforderung.' },
        { de: 'umstritten', en: 'controversial', ex: 'Das Gesetz ist umstritten.' },
        { de: 'die Bevölkerung', en: 'the population', ex: 'Die Bevölkerung wächst langsam.' },
        { de: 'abstimmen', en: 'to vote', ex: 'Das Parlament stimmt heute ab.' },
      ],
      grammar: {
        title: 'Two-part connectors (zweiteilige Konnektoren)',
        html: `<div class="tablewrap"><table><tr><th>Connector</th><th>Meaning</th><th>Example</th></tr>
        <tr><td>sowohl … als auch</td><td>both … and</td><td>Sowohl Jung als auch Alt waren dabei.</td></tr>
        <tr><td>weder … noch</td><td>neither … nor</td><td>Er hat weder Zeit noch Lust.</td></tr>
        <tr><td>entweder … oder</td><td>either … or</td><td>Entweder wir handeln jetzt oder nie.</td></tr>
        <tr><td>zwar … aber</td><td>admittedly … but</td><td>Die Reform ist zwar teuer, aber notwendig.</td></tr>
        <tr><td>nicht nur … sondern auch</td><td>not only … but also</td><td>Das betrifft nicht nur Städte, sondern auch Dörfer.</td></tr>
        <tr><td>je … desto / umso</td><td>the … the</td><td>Je früher wir beginnen, desto besser ist es.</td></tr></table></div>
        <div class="tip"><b>je … desto</b>: the je-clause has the verb at the end (subordinate clause); after „desto + comparative“ comes the verb, then the subject.<br>
        <i>Je mehr man liest, desto größer wird der Wortschatz.</i></div>
        <p class="ex">Je älter die Gesellschaft wird, desto wichtiger wird die Pflege.</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Er spricht ___ Englisch ___ Französisch. (both)', options: ['weder / noch', 'sowohl / als auch', 'entweder / oder', 'je / desto'], answer: 1 },
        { type: 'mc', q: 'Ich habe ___ Geld ___ Zeit für Urlaub. (neither … nor)', options: ['weder / noch', 'zwar / aber', 'nicht nur / sondern auch', 'sowohl / als auch'], answer: 0 },
        { type: 'fill', q: 'Je mehr man übt, ___ besser spricht man.', answer: ['desto', 'umso'] },
        { type: 'fill', q: 'Das Projekt ist ___ teuer, aber es lohnt sich.', answer: 'zwar' },
        { type: 'fill', q: 'Das betrifft nicht nur Kinder, ___ auch Erwachsene.', answer: 'sondern' },
        { type: 'order', answer: 'Je früher wir handeln, desto besser ist es.' },
        { type: 'mc', q: 'Which word order is correct?', options: ['Je länger ich warte, desto ich werde nervöser.', 'Je länger ich warte, desto nervöser werde ich.', 'Je länger warte ich, desto nervöser ich werde.', 'Je ich länger warte, desto nervöser werde ich.'], answer: 1 },
        { type: 'match', pairs: [['umstritten', 'controversial'], ['die Maßnahme', 'measure'], ['das Ehrenamt', 'voluntary work'], ['fordern', 'to demand']] },
        { type: 'listen', say: 'Die Reform ist zwar teuer, aber dringend notwendig.' },
        { type: 'translate', q: 'Translate: Either you come with us or you stay at home.', answer: ['Entweder du kommst mit oder du bleibst zu Hause.', 'Entweder kommst du mit oder du bleibst zu Hause.', 'Entweder du kommst mit uns oder du bleibst zu Hause.'] },
      ],
      reading: {
        title: 'Ehrenamt in Deutschland',
        text: `Rund 29 Millionen Menschen in Deutschland engagieren sich ehrenamtlich – sei es in Sportvereinen, bei der Freiwilligen Feuerwehr, in der Flüchtlingshilfe oder in Tafeln, die Lebensmittel an Bedürftige verteilen.

Das Ehrenamt ist zwar unbezahlt, aber keineswegs wertlos: Ohne Freiwillige würden viele soziale Angebote zusammenbrechen. Gleichzeitig profitieren die Engagierten selbst. Sie knüpfen Kontakte, erwerben neue Kompetenzen und erleben ihre Arbeit als sinnvoll.

Allerdings warnen Experten: Je mehr der Staat sich auf Freiwillige verlässt, desto größer wird die Gefahr, dass notwendige professionelle Stellen eingespart werden.`,
        questions: [
          { q: 'Which example of voluntary work is mentioned?', options: ['Fire brigade', 'Banking', 'Software development'], answer: 0 },
          { q: 'How do volunteers benefit?', options: ['They get a salary', 'Contacts, new skills and a sense of purpose', 'Tax refunds'], answer: 1 },
          { q: 'What do experts warn about?', options: ['Too few volunteers', 'Professional jobs might be cut', 'Volunteers are badly trained'], answer: 1 },
        ],
      },
    },
    {
      id: 'b2-2', icon: '🔬', title: 'Wissenschaft & Technik', topic: 'Science, technology & advanced passive',
      vocab: [
        { de: 'die Forschung', en: 'research', ex: 'Die Forschung macht große Fortschritte.' },
        { de: 'die Erfindung', en: 'the invention', ex: 'Der Buchdruck war eine geniale Erfindung.' },
        { de: 'entwickeln', en: 'to develop', ex: 'Das Team entwickelt eine neue Software.' },
        { de: 'der Fortschritt', en: 'progress', ex: 'Technischer Fortschritt verändert die Welt.' },
        { de: 'die künstliche Intelligenz', en: 'artificial intelligence', ex: 'Künstliche Intelligenz wird überall eingesetzt.' },
        { de: 'einsetzen', en: 'to use / deploy', ex: 'Roboter werden in der Pflege eingesetzt.' },
        { de: 'die Untersuchung', en: 'the study / examination', ex: 'Die Untersuchung zeigt klare Ergebnisse.' },
        { de: 'das Ergebnis', en: 'the result', ex: 'Die Ergebnisse wurden veröffentlicht.' },
        { de: 'nachweisen', en: 'to prove / detect', ex: 'Der Effekt konnte nachgewiesen werden.' },
        { de: 'der Versuch', en: 'the experiment / attempt', ex: 'Der Versuch ist gescheitert.' },
        { de: 'die Voraussetzung', en: 'the prerequisite', ex: 'Daten sind eine Voraussetzung für KI.' },
        { de: 'zuverlässig', en: 'reliable', ex: 'Das System ist sehr zuverlässig.' },
        { de: 'das Risiko', en: 'the risk', ex: 'Man darf die Risiken nicht unterschätzen.' },
        { de: 'ersetzen', en: 'to replace', ex: 'Maschinen ersetzen viele Arbeitsplätze.' },
      ],
      grammar: {
        title: 'Passive with modal verbs, Zustandspassiv & passive alternatives',
        html: `<h3>Passive with modal verbs</h3>
        <div class="tablewrap"><table><tr><th>Tense</th><th>Example</th></tr>
        <tr><td>Präsens</td><td>Die Daten <b>müssen</b> geschützt <b>werden</b>.</td></tr>
        <tr><td>Präteritum</td><td>Das Problem <b>konnte</b> gelöst <b>werden</b>.</td></tr>
        <tr><td>Subordinate clause</td><td>…, dass die Daten geschützt werden <b>müssen</b>.</td></tr></table></div>
        <h3>Zustandspassiv (state passive): sein + participle</h3>
        <p>Describes the <b>result</b> of an action:</p>
        <p class="ex">Das Labor wird geschlossen.</p> <span class="muted">(process – it is being closed)</span>
        <p class="ex">Das Labor ist geschlossen.</p> <span class="muted">(state – it is closed)</span>
        <h3>Passive alternatives</h3>
        <div class="tablewrap"><table><tr><th>Structure</th><th>Example</th><th>= Passive</th></tr>
        <tr><td>man</td><td>Man kann das Gerät reparieren.</td><td rowspan="4">Das Gerät kann repariert werden.</td></tr>
        <tr><td>sich lassen + inf.</td><td>Das Gerät lässt sich reparieren.</td></tr>
        <tr><td>sein + zu + inf.</td><td>Das Gerät ist zu reparieren.</td></tr>
        <tr><td>-bar adjective</td><td>Das Gerät ist reparierbar.</td></tr></table></div>`,
      },
      exercises: [
        { type: 'mc', q: 'Die Ergebnisse ___ noch überprüft werden.', options: ['muss', 'müssen', 'werden', 'sind'], answer: 1 },
        { type: 'mc', q: 'Das Museum ___ montags geschlossen. (state)', options: ['wird', 'ist', 'wurde', 'werden'], answer: 1 },
        { type: 'fill', q: 'Der Fehler konnte schnell behoben ___.', answer: 'werden' },
        { type: 'fill', q: 'Dieses Problem lässt ___ leicht lösen.', answer: 'sich' },
        { type: 'fill', q: 'Die Aufgabe ist bis Freitag ___ erledigen.', answer: 'zu' },
        { type: 'mc', q: '„Das Material ist recycelbar“ means:', options: ['The material must be recycled.', 'The material can be recycled.', 'The material was recycled.', 'The material is being recycled.'], answer: 1 },
        { type: 'order', answer: 'Die Daten müssen besser geschützt werden.' },
        { type: 'order', answer: 'Ich glaube, dass das Problem gelöst werden kann.' },
        { type: 'match', pairs: [['die Erfindung', 'invention'], ['zuverlässig', 'reliable'], ['ersetzen', 'to replace'], ['nachweisen', 'to prove']] },
        { type: 'listen', say: 'Künstliche Intelligenz wird in vielen Bereichen eingesetzt.' },
      ],
      reading: {
        title: 'Kann KI kreativ sein?',
        text: `Lange Zeit galt Kreativität als typisch menschliche Fähigkeit. Inzwischen werden jedoch Bilder, Musik und sogar Romane von Computerprogrammen erzeugt, die mit riesigen Datenmengen trainiert worden sind.

Befürworter argumentieren, dass solche Systeme den Menschen nicht ersetzen, sondern als Werkzeug unterstützen können. Ein Architekt etwa kann in Minuten hunderte Entwürfe generieren lassen und sich anschließend auf die besten konzentrieren.

Kritiker hingegen bemängeln, dass die Programme lediglich vorhandene Muster neu kombinieren. Außerdem ist bislang ungeklärt, wem die erzeugten Werke rechtlich gehören – eine Frage, die dringend beantwortet werden muss.`,
        questions: [
          { q: 'What do supporters say about AI?', options: ['It will replace artists', 'It can support humans as a tool', 'It should be banned'], answer: 1 },
          { q: 'What is the critics’ main argument?', options: ['AI is too expensive', 'AI only recombines existing patterns', 'AI is too slow'], answer: 1 },
          { q: 'Which question is still unresolved?', options: ['Who legally owns the works', 'How to train the systems', 'Whether AI can draw'], answer: 0 },
        ],
      },
    },
    {
      id: 'b2-3', icon: '💶', title: 'Wirtschaft & Konsum', topic: 'Economy, consumption & participles as adjectives',
      vocab: [
        { de: 'die Wirtschaft', en: 'the economy', ex: 'Die Wirtschaft wächst wieder.' },
        { de: 'der Verbraucher', en: 'the consumer', ex: 'Verbraucher achten auf den Preis.' },
        { de: 'das Angebot', en: 'the offer / supply', ex: 'Angebot und Nachfrage bestimmen den Preis.' },
        { de: 'die Nachfrage', en: 'demand', ex: 'Die Nachfrage ist gestiegen.' },
        { de: 'der Umsatz', en: 'turnover / sales', ex: 'Der Umsatz hat sich verdoppelt.' },
        { de: 'die Inflation', en: 'inflation', ex: 'Die Inflation belastet die Haushalte.' },
        { de: 'steigen / sinken', en: 'to rise / to fall', ex: 'Die Preise steigen.' },
        { de: 'das Unternehmen', en: 'the company', ex: 'Das Unternehmen hat 500 Mitarbeiter.' },
        { de: 'die Lieferkette', en: 'the supply chain', ex: 'Die Lieferketten sind gestört.' },
        { de: 'der Wettbewerb', en: 'competition', ex: 'Der Wettbewerb ist hart.' },
        { de: 'die Ware', en: 'the goods', ex: 'Die Ware wird morgen geliefert.' },
        { de: 'reklamieren', en: 'to complain (about a product)', ex: 'Ich möchte diesen Artikel reklamieren.' },
        { de: 'der Kassenbon', en: 'the receipt', ex: 'Haben Sie den Kassenbon noch?' },
        { de: 'die Verschwendung', en: 'waste', ex: 'Lebensmittelverschwendung ist ein Problem.' },
      ],
      grammar: {
        title: 'Participles as adjectives (Partizipialattribute)',
        html: `<p>Participles can be used like adjectives (with adjective endings) to make text more compact.</p>
        <div class="tablewrap"><table><tr><th>Participle</th><th>Meaning</th><th>Example</th></tr>
        <tr><td>Partizip I (infinitive + d)</td><td>active, happening at the same time</td><td>die <b>steigenden</b> Preise (= die Preise, die steigen)</td></tr>
        <tr><td>Partizip II</td><td>passive or completed</td><td>die <b>gelieferte</b> Ware (= die Ware, die geliefert wurde)</td></tr></table></div>
        <h3>Extended participle phrases</h3>
        <p>Additional information is placed <b>between the article and the participle</b>:</p>
        <p class="ex">die seit Monaten stark steigenden Preise</p>
        <p class="ex">das im letzten Jahr gegründete Unternehmen</p>
        <div class="tip">To understand long phrases, find the article, then jump to the noun, then read the middle part: <i>die <u>von vielen Kunden</u> reklamierte Ware</i> = the goods that were complained about by many customers.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'die Preise, die steigen → die ___ Preise', options: ['gestiegenen', 'steigenden', 'steigende', 'gestiegene'], answer: 1 },
        { type: 'mc', q: 'die Ware, die geliefert wurde → die ___ Ware', options: ['liefernde', 'gelieferte', 'geliefertem', 'liefernden'], answer: 1 },
        { type: 'fill', q: 'das Kind, das schläft → das ___ Kind', answer: 'schlafende' },
        { type: 'fill', q: 'der Vertrag, der unterschrieben wurde → der ___ Vertrag', answer: 'unterschriebene' },
        { type: 'mc', q: '„das 2010 gegründete Unternehmen“ means…', options: ['the company that will be founded in 2010', 'the company that was founded in 2010', 'the company that founded something in 2010', 'the company founding in 2010'], answer: 1 },
        { type: 'order', answer: 'Die stark steigenden Preise belasten viele Familien.' },
        { type: 'fill', q: 'Die Nachfrage ist im letzten Quartal deutlich ___. (steigen, Perfekt)', answer: 'gestiegen' },
        { type: 'match', pairs: [['der Umsatz', 'turnover'], ['die Nachfrage', 'demand'], ['der Wettbewerb', 'competition'], ['reklamieren', 'to complain']] },
        { type: 'listen', say: 'Die Lieferketten sind seit Monaten gestört.' },
        { type: 'translate', q: 'Translate (use a participle): the falling prices', answer: ['die fallenden Preise', 'die sinkenden Preise'] },
      ],
      reading: {
        title: 'Retten statt wegwerfen',
        text: `In Deutschland landen jedes Jahr rund elf Millionen Tonnen Lebensmittel im Müll. Ein großer Teil davon stammt aus privaten Haushalten, wo noch genießbare Produkte oft nur wegen des abgelaufenen Mindesthaltbarkeitsdatums entsorgt werden.

Gegen diese Verschwendung kämpfen zahlreiche Initiativen. Über Apps können Supermärkte und Bäckereien am Abend übrig gebliebene Waren zu stark reduzierten Preisen anbieten. Die von den Kunden gesparten Beträge sind zwar gering, der ökologische Effekt ist jedoch beachtlich.

Experten betonen allerdings, dass das Mindesthaltbarkeitsdatum kein Verfallsdatum ist. Wer sich auf seine Sinne verlässt, kann viele Lebensmittel bedenkenlos länger verwenden.`,
        questions: [
          { q: 'Why do households often throw away food?', options: ['It tastes bad', 'The best-before date has passed', 'Packaging is damaged'], answer: 1 },
          { q: 'What do the apps offer?', options: ['Leftover goods at reduced prices', 'Free recipes', 'Home delivery'], answer: 0 },
          { q: 'What do experts emphasise?', options: ['Best-before is not an expiry date', 'Food should be frozen', 'Apps are useless'], answer: 0 },
        ],
      },
    },
    {
      id: 'b2-4', icon: '🎓', title: 'Bildung & Lernen', topic: 'Education & talking about missed opportunities',
      vocab: [
        { de: 'die Bildung', en: 'education', ex: 'Bildung ist der Schlüssel zum Erfolg.' },
        { de: 'das Studium', en: 'university studies', ex: 'Sie hat ihr Studium abgeschlossen.' },
        { de: 'der Abschluss', en: 'the degree / qualification', ex: 'Welchen Abschluss haben Sie?' },
        { de: 'die Ausbildung', en: 'vocational training', ex: 'Er macht eine Ausbildung zum Mechatroniker.' },
        { de: 'die Prüfung', en: 'the exam', ex: 'Ich habe die Prüfung bestanden.' },
        { de: 'bestehen / durchfallen', en: 'to pass / to fail', ex: 'Leider ist er durchgefallen.' },
        { de: 'die Chancengleichheit', en: 'equal opportunity', ex: 'Chancengleichheit in der Schule ist wichtig.' },
        { de: 'lebenslanges Lernen', en: 'lifelong learning', ex: 'Lebenslanges Lernen wird immer wichtiger.' },
        { de: 'die Weiterbildung', en: 'further training', ex: 'Die Firma bezahlt die Weiterbildung.' },
        { de: 'sich konzentrieren auf', en: 'to concentrate on', ex: 'Ich konzentriere mich auf die Prüfung.' },
        { de: 'auswendig lernen', en: 'to learn by heart', ex: 'Vokabeln lerne ich auswendig.' },
        { de: 'das Stipendium', en: 'the scholarship', ex: 'Sie hat ein Stipendium bekommen.' },
        { de: 'bereuen', en: 'to regret', ex: 'Ich bereue meine Entscheidung nicht.' },
        { de: 'die Fähigkeit', en: 'the ability / skill', ex: 'Kritisches Denken ist eine wichtige Fähigkeit.' },
      ],
      grammar: {
        title: 'Konjunktiv II in the past',
        html: `<p>To talk about unreal situations in the <b>past</b> (regrets, missed chances), use: <b>hätte / wäre + past participle</b>.</p>
        <p class="ex">Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.</p>
        <p class="ex">Wenn wir früher losgefahren wären, wären wir pünktlich gewesen.</p>
        <div class="tablewrap"><table><tr><th>Present (unreal)</th><th>Past (unreal)</th></tr>
        <tr><td>Ich würde kommen.</td><td>Ich <b>wäre</b> gekommen.</td></tr>
        <tr><td>Ich hätte Zeit.</td><td>Ich <b>hätte</b> Zeit <b>gehabt</b>.</td></tr>
        <tr><td>Ich könnte studieren.</td><td>Ich <b>hätte</b> studieren <b>können</b>.</td></tr></table></div>
        <div class="tip">With modal verbs: <b>hätte + infinitive + modal infinitive</b> (double infinitive): <i>Du hättest mich anrufen sollen!</i><br>
        In a subordinate clause, „hätte“ comes <b>before</b> the double infinitive: <i>…, dass ich hätte fragen sollen.</i></div>`,
      },
      exercises: [
        { type: 'mc', q: 'Wenn ich das gewusst ___, wäre ich gekommen.', options: ['hätte', 'wäre', 'würde', 'habe'], answer: 0 },
        { type: 'mc', q: 'Wenn sie den Bus genommen hätte, ___ sie pünktlich gewesen.', options: ['hätte', 'wäre', 'würde', 'war'], answer: 1 },
        { type: 'fill', q: 'Ich ___ gern Medizin studiert. (regret)', answer: 'hätte' },
        { type: 'fill', q: 'Wir ___ früher aufgestanden, wenn der Wecker geklingelt hätte.', answer: 'wären' },
        { type: 'fill', q: 'Du hättest mir Bescheid sagen ___! (should have)', answer: 'sollen' },
        { type: 'order', answer: 'Wenn ich mehr gelernt hätte, hätte ich bestanden.' },
        { type: 'mc', q: 'Which sentence is correct?', options: ['Ich hätte das machen können.', 'Ich hätte das machen gekonnt.', 'Ich wäre das machen können.', 'Ich würde das gemacht können.'], answer: 0 },
        { type: 'match', pairs: [['die Ausbildung', 'vocational training'], ['der Abschluss', 'degree'], ['bestehen', 'to pass'], ['bereuen', 'to regret']] },
        { type: 'listen', say: 'Ich hätte die Prüfung fast nicht bestanden.' },
        { type: 'translate', q: 'Translate: If I had had time, I would have helped you.', answer: ['Wenn ich Zeit gehabt hätte, hätte ich dir geholfen.', 'Hätte ich Zeit gehabt, hätte ich dir geholfen.'] },
      ],
      reading: {
        title: 'Das duale Ausbildungssystem',
        text: `In Deutschland entscheiden sich jedes Jahr Hunderttausende Jugendliche für eine duale Ausbildung statt für ein Studium. Dabei lernen sie gleichzeitig in einem Betrieb und an einer Berufsschule – Praxis und Theorie werden also direkt miteinander verbunden.

Das System gilt international als Erfolgsmodell, denn es sorgt für eine vergleichsweise niedrige Jugendarbeitslosigkeit. Die Auszubildenden verdienen bereits während der Ausbildung Geld und werden häufig nach dem Abschluss übernommen.

Dennoch bleiben viele Ausbildungsplätze unbesetzt. „Hätte man mir in der Schule früher gezeigt, wie vielfältig Handwerksberufe sind, hätte ich mich vielleicht anders entschieden“, sagt eine Studentin, die ihr Studium inzwischen abgebrochen hat.`,
        questions: [
          { q: 'What characterises the dual system?', options: ['Only theory at university', 'Learning at a company and a vocational school', 'Online learning'], answer: 1 },
          { q: 'Why is it considered a success?', options: ['Low youth unemployment', 'It is free', 'It is short'], answer: 0 },
          { q: 'What does the student regret?', options: ['Choosing a trade', 'Not learning earlier how diverse trades are', 'Studying abroad'], answer: 1 },
        ],
      },
    },
    {
      id: 'b2-5', icon: '🎭', title: 'Kunst & Kultur', topic: 'Art, culture & sequencing events',
      vocab: [
        { de: 'die Ausstellung', en: 'the exhibition', ex: 'Die Ausstellung läuft bis März.' },
        { de: 'das Gemälde', en: 'the painting', ex: 'Das Gemälde stammt aus dem 17. Jahrhundert.' },
        { de: 'die Aufführung', en: 'the performance', ex: 'Die Aufführung war ausverkauft.' },
        { de: 'das Publikum', en: 'the audience', ex: 'Das Publikum applaudierte begeistert.' },
        { de: 'die Inszenierung', en: 'the staging / production', ex: 'Die Inszenierung war sehr modern.' },
        { de: 'der Künstler', en: 'the artist', ex: 'Der Künstler lebt in Leipzig.' },
        { de: 'beeindruckend', en: 'impressive', ex: 'Die Musik war beeindruckend.' },
        { de: 'die Kritik', en: 'the review / criticism', ex: 'Das Stück bekam gute Kritiken.' },
        { de: 'darstellen', en: 'to depict / portray', ex: 'Das Bild stellt eine Landschaft dar.' },
        { de: 'das Werk', en: 'the work (of art)', ex: 'Das ist sein bekanntestes Werk.' },
        { de: 'die Bühne', en: 'the stage', ex: 'Sie steht seit 20 Jahren auf der Bühne.' },
        { de: 'zeitgenössisch', en: 'contemporary', ex: 'Ich mag zeitgenössische Kunst.' },
        { de: 'auf etwas aufmerksam machen', en: 'to draw attention to', ex: 'Der Film macht auf Armut aufmerksam.' },
        { de: 'die Förderung', en: 'funding / support', ex: 'Die Kulturförderung wurde gekürzt.' },
      ],
      grammar: {
        title: 'Plusquamperfekt and temporal conjunctions',
        html: `<p>The <b>Plusquamperfekt</b> describes something that happened <b>before</b> another past event: <b>hatte / war + participle</b>.</p>
        <p class="ex">Nachdem wir gegessen hatten, gingen wir ins Theater.</p>
        <div class="tablewrap"><table><tr><th>Conjunction</th><th>Meaning</th><th>Example</th></tr>
        <tr><td>nachdem</td><td>after (Plusquamperfekt → Präteritum)</td><td>Nachdem das Konzert begonnen hatte, kam sie.</td></tr>
        <tr><td>bevor</td><td>before</td><td>Bevor er malte, studierte er Architektur.</td></tr>
        <tr><td>während</td><td>while</td><td>Während das Publikum wartete, …</td></tr>
        <tr><td>als</td><td>when (single event in the past)</td><td>Als ich das Bild sah, war ich begeistert.</td></tr>
        <tr><td>wenn</td><td>when / whenever (present, repeated past)</td><td>Immer wenn ich in Wien war, ging ich in die Oper.</td></tr>
        <tr><td>seitdem</td><td>since</td><td>Seitdem sie in Berlin wohnt, malt sie mehr.</td></tr>
        <tr><td>sobald</td><td>as soon as</td><td>Sobald die Tickets da sind, …</td></tr></table></div>
        <div class="tip"><b>als</b> = one-time event in the past. <b>wenn</b> = repeated events or present/future.</div>`,
      },
      exercises: [
        { type: 'mc', q: '___ ich ein Kind war, wollte ich Malerin werden.', options: ['Wenn', 'Als', 'Nachdem', 'Seitdem'], answer: 1 },
        { type: 'mc', q: 'Immer ___ ich in Paris bin, besuche ich den Louvre.', options: ['als', 'wenn', 'bevor', 'nachdem'], answer: 1 },
        { type: 'fill', q: 'Nachdem der Vorhang gefallen ___, applaudierte das Publikum.', answer: 'war' },
        { type: 'fill', q: 'Nachdem sie das Buch gelesen ___, sah sie den Film.', answer: 'hatte' },
        { type: 'fill', q: '___ die Ausstellung eröffnet wird, gibt es eine Rede. (before)', answer: 'Bevor' },
        { type: 'mc', q: 'Plusquamperfekt of „Er kommt an.“', options: ['Er kam an.', 'Er ist angekommen.', 'Er war angekommen.', 'Er hatte angekommen.'], answer: 2 },
        { type: 'order', answer: 'Als ich das Gemälde sah, war ich sprachlos.' },
        { type: 'order', answer: 'Nachdem wir gegessen hatten, gingen wir ins Theater.' },
        { type: 'match', pairs: [['die Bühne', 'stage'], ['das Gemälde', 'painting'], ['zeitgenössisch', 'contemporary'], ['die Ausstellung', 'exhibition']] },
        { type: 'listen', say: 'Nachdem die Vorstellung begonnen hatte, durfte niemand mehr hinein.' },
        { type: 'translate', q: 'Translate: When I was in Vienna, I went to the opera. (single visit)', answer: ['Als ich in Wien war, ging ich in die Oper.', 'Als ich in Wien war, bin ich in die Oper gegangen.'] },
      ],
      reading: {
        title: 'Kultur für alle?',
        text: `Theater, Opern und Museen werden in Deutschland stark mit öffentlichen Geldern gefördert. Trotzdem besucht nur ein kleiner Teil der Bevölkerung regelmäßig solche Einrichtungen. Nachdem mehrere Studien dieses Ungleichgewicht gezeigt hatten, begannen viele Häuser, neue Wege zu gehen.

Einige Museen verlangen an bestimmten Tagen keinen Eintritt mehr, Theater spielen in Schulen oder auf Marktplätzen, und Orchester laden zu Proben ein, bei denen das Publikum Fragen stellen darf.

Ob diese Maßnahmen langfristig neue Zielgruppen gewinnen, ist umstritten. Als ein Berliner Museum den freien Eintritt einführte, stiegen die Besucherzahlen zwar deutlich – es kamen aber vor allem Menschen, die ohnehin schon kulturinteressiert waren.`,
        questions: [
          { q: 'What problem do studies show?', options: ['Culture is too expensive for the state', 'Only a small part of the population visits regularly', 'There are too few museums'], answer: 1 },
          { q: 'Which measure is mentioned?', options: ['Free entry on certain days', 'Shorter opening hours', 'Online-only exhibitions'], answer: 0 },
          { q: 'What happened when a Berlin museum introduced free entry?', options: ['Nobody came', 'Mainly people already interested in culture came', 'It closed'], answer: 1 },
        ],
      },
    },
    {
      id: 'b2-6', icon: '🧳', title: 'Migration & Heimat', topic: 'Identity, migration & the genitive',
      vocab: [
        { de: 'die Heimat', en: 'home / homeland', ex: 'Wo ist deine Heimat?' },
        { de: 'auswandern', en: 'to emigrate', ex: 'Sie sind nach Kanada ausgewandert.' },
        { de: 'einwandern', en: 'to immigrate', ex: 'Er ist 1990 nach Deutschland eingewandert.' },
        { de: 'die Herkunft', en: 'origin', ex: 'Die Herkunft spielt keine Rolle.' },
        { de: 'das Heimweh', en: 'homesickness', ex: 'Am Anfang hatte ich starkes Heimweh.' },
        { de: 'die Staatsangehörigkeit', en: 'nationality / citizenship', ex: 'Sie hat zwei Staatsangehörigkeiten.' },
        { de: 'sich einleben', en: 'to settle in', ex: 'Hast du dich gut eingelebt?' },
        { de: 'die Behörde', en: 'the authority', ex: 'Der Kontakt mit Behörden ist anstrengend.' },
        { de: 'anerkennen', en: 'to recognise (officially)', ex: 'Mein Abschluss wurde anerkannt.' },
        { de: 'die Vielfalt', en: 'diversity', ex: 'Die Vielfalt der Stadt gefällt mir.' },
        { de: 'fremd', en: 'foreign / strange', ex: 'Am Anfang war alles fremd.' },
        { de: 'die Zugehörigkeit', en: 'sense of belonging', ex: 'Ein Gefühl der Zugehörigkeit ist wichtig.' },
        { de: 'aufgrund', en: 'due to (+ gen.)', ex: 'Aufgrund des Krieges flohen viele.' },
        { de: 'innerhalb', en: 'within (+ gen.)', ex: 'Innerhalb eines Jahres lernte sie Deutsch.' },
      ],
      grammar: {
        title: 'The genitive and genitive prepositions',
        html: `<p>The genitive shows <b>possession or belonging</b>. It is common in written and formal German.</p>
        <div class="tablewrap"><table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
        <tr><td>Genitive</td><td>de<b>s</b> Landes / eine<b>s</b> Mann<b>es</b></td><td>de<b>r</b> Stadt / eine<b>r</b> Frau</td><td>de<b>s</b> Kind<b>es</b> / eine<b>s</b> Jahr<b>es</b></td><td>de<b>r</b> Menschen</td></tr></table></div>
        <p>Masculine and neuter nouns add <b>-s</b> or <b>-es</b> (short nouns). Adjectives in the genitive end in <b>-en</b>: <i>wegen des schlecht<b>en</b> Wetters</i>.</p>
        <h3>Prepositions with the genitive</h3>
        <div class="tablewrap"><table><tr><th>Preposition</th><th>Example</th></tr>
        <tr><td>wegen (because of)</td><td>wegen der hohen Mieten</td></tr>
        <tr><td>trotz (despite)</td><td>trotz des Heimwehs</td></tr>
        <tr><td>während (during)</td><td>während des Studiums</td></tr>
        <tr><td>innerhalb / außerhalb</td><td>innerhalb eines Monats</td></tr>
        <tr><td>aufgrund (due to)</td><td>aufgrund der politischen Lage</td></tr>
        <tr><td>statt (instead of)</td><td>statt eines Briefes</td></tr></table></div>
        <p class="ex">Trotz des Heimwehs blieb sie in Deutschland.</p>
        <div class="tip">In everyday speech, „wegen“ and „trotz“ are often used with the dative (wegen dem Wetter) – in writing, use the genitive.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Trotz ___ Regens gingen wir spazieren.', options: ['der', 'dem', 'des', 'den'], answer: 2 },
        { type: 'mc', q: 'Während ___ Studiums lebte er in Wien.', options: ['des', 'dem', 'der', 'das'], answer: 0 },
        { type: 'fill', q: 'Wegen ___ hohen Mieten ziehen viele aufs Land.', answer: 'der' },
        { type: 'fill', q: 'Das ist das Auto meines ___. (der Vater)', answer: 'Vaters' },
        { type: 'fill', q: 'Innerhalb ___ Woche bekommen Sie eine Antwort. (eine Woche)', answer: 'einer' },
        { type: 'mc', q: 'Which is correct written German?', options: ['wegen dem schlechten Wetter', 'wegen des schlechten Wetters', 'wegen das schlechte Wetter', 'wegen der schlechte Wetter'], answer: 1 },
        { type: 'order', answer: 'Trotz des Heimwehs blieb sie in Deutschland.' },
        { type: 'order', answer: 'Aufgrund der Sprache war der Anfang schwer.' },
        { type: 'match', pairs: [['das Heimweh', 'homesickness'], ['die Herkunft', 'origin'], ['auswandern', 'to emigrate'], ['die Vielfalt', 'diversity']] },
        { type: 'listen', say: 'Innerhalb eines Jahres hatte sie sich gut eingelebt.' },
      ],
      reading: {
        title: 'Zwei Heimaten',
        text: `Als Ayşe Demir vor dreißig Jahren in Duisburg geboren wurde, waren ihre Eltern erst seit wenigen Jahren in Deutschland. Ihr Vater arbeitete im Stahlwerk, ihre Mutter in einer Großküche.

„Während meiner Kindheit habe ich mich oft gefragt, wohin ich eigentlich gehöre“, erzählt sie. „In der Türkei war ich ‚die Deutsche‘, in Deutschland ‚die Türkin‘.“ Heute sieht sie das anders: Trotz aller Schwierigkeiten empfindet sie die doppelte Herkunft als Bereicherung.

Seit diesem Jahr besitzt Ayşe aufgrund einer Gesetzesänderung beide Staatsangehörigkeiten. „Endlich steht auf dem Papier, was ich schon immer gefühlt habe: Ich habe zwei Heimaten.“`,
        questions: [
          { q: 'Where was Ayşe born?', options: ['In Turkey', 'In Duisburg', 'In Berlin'], answer: 1 },
          { q: 'How did she feel as a child?', options: ['Unsure where she belonged', 'Completely German', 'Completely Turkish'], answer: 0 },
          { q: 'What changed this year?', options: ['She moved to Turkey', 'She received dual citizenship', 'She got married'], answer: 1 },
        ],
      },
    },
  ],
};
