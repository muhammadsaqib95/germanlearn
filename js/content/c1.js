window.COURSE = window.COURSE || {};
COURSE.C1 = {
  id: 'C1',
  name: 'Advanced',
  color: '#d6456a',
  desc: 'Academic and professional German: indirect speech, nominal style and nuance.',
  cando: [
    'Understand demanding, longer texts and recognise implicit meaning',
    'Express yourself fluently without obviously searching for words',
    'Use German flexibly for social, academic and professional purposes',
    'Produce clear, well-structured, detailed texts on complex subjects',
  ],
  units: [
    {
      id: 'c1-1', icon: '🗣️', title: 'Sprache & Kultur', topic: 'Language, identity & reported speech',
      vocab: [
        { de: 'die Mehrsprachigkeit', en: 'multilingualism', ex: 'Mehrsprachigkeit gilt als Vorteil.' },
        { de: 'der Dialekt', en: 'the dialect', ex: 'In Bayern spricht man oft Dialekt.' },
        { de: 'die Muttersprache', en: 'the mother tongue', ex: 'Ihre Muttersprache ist Türkisch.' },
        { de: 'die Identität', en: 'identity', ex: 'Sprache prägt die Identität.' },
        { de: 'prägen', en: 'to shape / characterise', ex: 'Die Kindheit prägt uns.' },
        { de: 'behaupten', en: 'to claim', ex: 'Er behauptet, er habe nichts gewusst.' },
        { de: 'betonen', en: 'to emphasise', ex: 'Die Forscherin betont die Bedeutung des Kontexts.' },
        { de: 'der Sprachwandel', en: 'language change', ex: 'Anglizismen sind Teil des Sprachwandels.' },
        { de: 'der Anglizismus', en: 'anglicism', ex: '„Meeting“ ist ein Anglizismus.' },
        { de: 'vermitteln', en: 'to convey / impart', ex: 'Die Schule soll Werte vermitteln.' },
        { de: 'das Vorurteil', en: 'the prejudice', ex: 'Man sollte Vorurteile abbauen.' },
        { de: 'zurückführen auf', en: 'to attribute to', ex: 'Das lässt sich auf die Geschichte zurückführen.' },
        { de: 'zugehörig', en: 'belonging', ex: 'Sie fühlt sich beiden Kulturen zugehörig.' },
        { de: 'die Auffassung', en: 'the view / opinion', ex: 'Ich bin der Auffassung, dass …' },
      ],
      grammar: {
        title: 'Konjunktiv I – indirect (reported) speech',
        html: `<p>In news, reports and academic texts, statements by others are reported in <b>Konjunktiv I</b>. It signals: “this is what someone said – not necessarily my view”.</p>
        <div class="tablewrap"><table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>kommen</th></tr>
        <tr><td>ich</td><td>sei</td><td>(hätte)*</td><td>könne</td><td>(käme)*</td></tr>
        <tr><td>du</td><td>sei(e)st</td><td>habest</td><td>könnest</td><td>kommest</td></tr>
        <tr><td>er/sie/es</td><td><b>sei</b></td><td><b>habe</b></td><td><b>könne</b></td><td><b>komme</b></td></tr>
        <tr><td>wir</td><td>seien</td><td>(hätten)*</td><td>(könnten)*</td><td>(kämen)*</td></tr>
        <tr><td>sie/Sie</td><td>seien</td><td>(hätten)*</td><td>(könnten)*</td><td>(kämen)*</td></tr></table></div>
        <p>* If Konjunktiv I looks like the indicative, use <b>Konjunktiv II</b> instead.</p>
        <p class="ex">Der Minister sagte, die Lage sei unter Kontrolle.</p>
        <p class="ex">Sie erklärte, sie habe den Bericht nicht gelesen.</p>
        <div class="tip">Past: <b>sei / habe + participle</b> → <i>Er sagte, er sei gestern angekommen.</i><br>
        Future: <b>werde + infinitive</b> → <i>Sie betonte, sie werde zurücktreten.</i></div>`,
      },
      exercises: [
        { type: 'mc', q: 'Er sagt: „Ich bin müde.“ → Er sagt, er ___ müde.', options: ['ist', 'sei', 'wäre', 'würde'], answer: 1 },
        { type: 'mc', q: 'Sie sagt: „Ich habe keine Zeit.“ → Sie sagt, sie ___ keine Zeit.', options: ['hat', 'habe', 'hatte', 'haben'], answer: 1 },
        { type: 'fill', q: 'Der Sprecher erklärte, das Unternehmen ___ keine Fehler gemacht. (haben)', answer: 'habe' },
        { type: 'fill', q: 'Die Zeugin gab an, sie ___ den Täter gesehen. (haben)', answer: 'habe' },
        { type: 'fill', q: 'Die Politiker behaupten, sie ___ das Problem lösen. (können, Konj. II needed)', answer: 'könnten' },
        { type: 'mc', q: 'Er sagte: „Ich werde kommen.“ →', options: ['Er sagte, er werde kommen.', 'Er sagte, er wird kommen.', 'Er sagte, er kommt.', 'Er sagte, er würde gekommen.'], answer: 0 },
        { type: 'order', answer: 'Die Ministerin sagte, sie sei nicht informiert worden.' },
        { type: 'mc', q: 'Why use Konjunktiv I in news reports?', options: ['To sound polite', 'To show distance – reporting someone else’s statement', 'To express a wish', 'It is the future tense'], answer: 1 },
        { type: 'match', pairs: [['behaupten', 'to claim'], ['prägen', 'to shape'], ['das Vorurteil', 'prejudice'], ['vermitteln', 'to convey']] },
        { type: 'listen', say: 'Der Experte betonte, Mehrsprachigkeit sei ein großer Vorteil.' },
      ],
      reading: {
        title: 'Denglisch – Bereicherung oder Bedrohung?',
        text: `„Wir haben ein Meeting zum Brainstorming, danach gibt’s Lunch.“ Sätze wie dieser sind in deutschen Büros längst Alltag. Sprachpuristen sehen darin eine Gefahr: Die deutsche Sprache werde verwässert, viele Menschen verstünden die Anglizismen nicht und würden dadurch ausgegrenzt.

Sprachwissenschaftler bewerten die Entwicklung hingegen meist gelassener. Sprachen hätten sich schon immer gegenseitig beeinflusst, erklärt eine Linguistin aus Mannheim. Im 18. Jahrhundert seien es französische Wörter gewesen, die als modisch galten – heute sage kaum jemand mehr „Trottoir“ statt „Bürgersteig“.

Entscheidend sei nicht die Herkunft eines Wortes, sondern ob es verstanden werde. Wer in einer Behörde ausschließlich mit Fachjargon und Anglizismen kommuniziere, verfehle seine Aufgabe.`,
        questions: [
          { q: 'What do language purists fear?', options: ['That German becomes diluted and people are excluded', 'That English disappears', 'That French returns'], answer: 0 },
          { q: 'What historical comparison does the linguist make?', options: ['Latin in the Middle Ages', 'French words in the 18th century', 'Russian after 1945'], answer: 1 },
          { q: 'According to her, what matters most?', options: ['Where a word comes from', 'Whether it is understood', 'How modern it sounds'], answer: 1 },
        ],
      },
    },
    {
      id: 'c1-2', icon: '🏢', title: 'Arbeitswelt im Wandel', topic: 'The changing workplace & nominal style',
      vocab: [
        { de: 'die Digitalisierung', en: 'digitalisation', ex: 'Die Digitalisierung verändert alle Branchen.' },
        { de: 'die Fachkraft', en: 'the skilled worker', ex: 'Es fehlen Fachkräfte.' },
        { de: 'der Fachkräftemangel', en: 'skills shortage', ex: 'Der Fachkräftemangel bremst das Wachstum.' },
        { de: 'die Vereinbarkeit', en: 'compatibility (work-life)', ex: 'Die Vereinbarkeit von Familie und Beruf.' },
        { de: 'die Arbeitszeitverkürzung', en: 'reduction of working hours', ex: 'Die Gewerkschaft fordert eine Arbeitszeitverkürzung.' },
        { de: 'flexibel', en: 'flexible', ex: 'Flexible Arbeitszeiten sind beliebt.' },
        { de: 'die Führungskraft', en: 'the manager / executive', ex: 'Führungskräfte müssen Vorbild sein.' },
        { de: 'die Leistung', en: 'performance / achievement', ex: 'Die Leistung wird regelmäßig bewertet.' },
        { de: 'die Umstellung', en: 'the changeover', ex: 'Die Umstellung auf Homeoffice verlief reibungslos.' },
        { de: 'beitragen zu', en: 'to contribute to', ex: 'Jeder kann zum Erfolg beitragen.' },
        { de: 'die Erschöpfung', en: 'exhaustion', ex: 'Ständige Erreichbarkeit führt zu Erschöpfung.' },
        { de: 'die Wertschätzung', en: 'appreciation', ex: 'Mitarbeiter wünschen sich Wertschätzung.' },
        { de: 'die Einführung', en: 'the introduction', ex: 'Die Einführung der Vier-Tage-Woche wird diskutiert.' },
        { de: 'die Durchsetzung', en: 'enforcement / implementation', ex: 'Die Durchsetzung der Regeln ist schwierig.' },
      ],
      grammar: {
        title: 'Nominal style (Nominalisierung)',
        html: `<p>Formal and academic German often turns verbs and clauses into <b>nouns</b>. This makes texts denser and more impersonal.</p>
        <div class="tablewrap"><table><tr><th>Verbal style</th><th>Nominal style</th></tr>
        <tr><td>Wenn man die Arbeitszeit verkürzt, …</td><td><b>Bei einer Verkürzung</b> der Arbeitszeit …</td></tr>
        <tr><td>Weil es zu wenig Fachkräfte gibt, …</td><td><b>Wegen des Mangels</b> an Fachkräften …</td></tr>
        <tr><td>Nachdem das Gesetz eingeführt worden war, …</td><td><b>Nach der Einführung</b> des Gesetzes …</td></tr>
        <tr><td>Obwohl die Kosten hoch sind, …</td><td><b>Trotz der hohen Kosten</b> …</td></tr>
        <tr><td>Damit die Ziele erreicht werden, …</td><td><b>Zur Erreichung</b> der Ziele …</td></tr></table></div>
        <div class="tip">Common noun endings: <b>-ung</b> (einführen → die Einführung), <b>-e</b> (suchen → die Suche), infinitive as noun (das Lernen), stem only (beginnen → der Beginn).<br>
        The verb’s object becomes a <b>genitive</b>: die Regeln durchsetzen → die Durchsetzung <b>der Regeln</b>.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Wenn man Prozesse digitalisiert, … → ___ von Prozessen …', options: ['Bei der Digitalisierung', 'Wegen Digitalisierung', 'Trotz der Digitalisierung', 'Zur Digitalisieren'], answer: 0 },
        { type: 'mc', q: 'Obwohl es Kritik gab, … →', options: ['Wegen der Kritik', 'Trotz der Kritik', 'Bei der Kritik', 'Nach der Kritik'], answer: 1 },
        { type: 'fill', q: 'einführen → die ___', answer: 'Einführung' },
        { type: 'fill', q: 'Weil die Nachfrage steigt, … → Wegen der steigenden ___ …', answer: 'Nachfrage' },
        { type: 'fill', q: 'Nachdem das Projekt beendet war, … → Nach ___ Beendigung des Projekts …', answer: 'der' },
        { type: 'mc', q: 'Nominalise: „die Mitarbeiter motivieren“', options: ['die Motivierung die Mitarbeiter', 'die Motivation der Mitarbeiter', 'das Motivieren den Mitarbeitern', 'die Motivation von die Mitarbeiter'], answer: 1 },
        { type: 'order', answer: 'Trotz der hohen Kosten wurde das Projekt fortgesetzt.' },
        { type: 'order', answer: 'Zur Verbesserung der Vereinbarkeit werden neue Modelle getestet.' },
        { type: 'match', pairs: [['die Fachkraft', 'skilled worker'], ['die Wertschätzung', 'appreciation'], ['die Erschöpfung', 'exhaustion'], ['beitragen zu', 'to contribute to']] },
        { type: 'listen', say: 'Der Fachkräftemangel stellt viele Unternehmen vor große Herausforderungen.' },
      ],
      reading: {
        title: 'Die Vier-Tage-Woche',
        text: `Seit einigen Jahren testen Unternehmen in mehreren europäischen Ländern die Vier-Tage-Woche bei vollem Lohnausgleich. Die Ergebnisse der Pilotprojekte fallen überwiegend positiv aus: Die Beschäftigten berichten von weniger Stress und einer besseren Vereinbarkeit von Beruf und Privatleben, während die Produktivität vielfach stabil bleibt.

Befürworter sehen in dem Modell ein wirksames Mittel gegen den Fachkräftemangel, da Arbeitgeber mit attraktiven Arbeitszeitmodellen leichter Personal gewinnen könnten. Kritiker hingegen geben zu bedenken, dass eine Übertragung auf Branchen wie Pflege oder Einzelhandel kaum möglich sei, ohne zusätzliches Personal einzustellen – genau jenes Personal, das bereits jetzt fehlt.

Ob sich die Vier-Tage-Woche flächendeckend durchsetzen wird, bleibt daher fraglich.`,
        questions: [
          { q: 'What did the pilot projects show?', options: ['Productivity dropped sharply', 'Less stress, productivity often stable', 'Employees disliked it'], answer: 1 },
          { q: 'Why do supporters see it as a tool against the skills shortage?', options: ['It attracts staff', 'It lowers wages', 'It replaces workers with machines'], answer: 0 },
          { q: 'What is the critics’ point about care and retail?', options: ['They already work four days', 'They would need extra staff, which is lacking', 'They are not interested'], answer: 1 },
        ],
      },
    },
    {
      id: 'c1-3', icon: '🧠', title: 'Psyche & Wohlbefinden', topic: 'Psychology & subjective modal verbs',
      vocab: [
        { de: 'das Wohlbefinden', en: 'well-being', ex: 'Bewegung fördert das Wohlbefinden.' },
        { de: 'die Achtsamkeit', en: 'mindfulness', ex: 'Achtsamkeit hilft gegen Stress.' },
        { de: 'die Belastung', en: 'the strain / burden', ex: 'Die psychische Belastung ist hoch.' },
        { de: 'bewältigen', en: 'to cope with / master', ex: 'Wie bewältigst du den Stress?' },
        { de: 'die Gewohnheit', en: 'the habit', ex: 'Alte Gewohnheiten sind schwer abzulegen.' },
        { de: 'die Wahrnehmung', en: 'perception', ex: 'Unsere Wahrnehmung ist subjektiv.' },
        { de: 'das Selbstwertgefühl', en: 'self-esteem', ex: 'Lob stärkt das Selbstwertgefühl.' },
        { de: 'unterbewusst', en: 'subconscious', ex: 'Viele Entscheidungen fallen unterbewusst.' },
        { de: 'neigen zu', en: 'to tend to', ex: 'Er neigt zu Übertreibungen.' },
        { de: 'die Resilienz', en: 'resilience', ex: 'Resilienz kann man trainieren.' },
        { de: 'sich auswirken auf', en: 'to have an effect on', ex: 'Schlafmangel wirkt sich auf die Konzentration aus.' },
        { de: 'vermutlich', en: 'presumably', ex: 'Er ist vermutlich krank.' },
        { de: 'angeblich', en: 'allegedly', ex: 'Angeblich hat sie gekündigt.' },
        { de: 'zweifellos', en: 'undoubtedly', ex: 'Das ist zweifellos richtig.' },
      ],
      grammar: {
        title: 'Subjective use of modal verbs',
        html: `<p>Modal verbs can express the <b>speaker’s assessment</b> of how likely something is, or report what others claim.</p>
        <div class="tablewrap"><table><tr><th>Modal</th><th>Meaning</th><th>Example</th></tr>
        <tr><td>müssen</td><td>almost certain (≈ 90%)</td><td>Er muss krank sein. (I’m sure he’s ill.)</td></tr>
        <tr><td>dürfte (Konj. II)</td><td>probable (≈ 75%)</td><td>Das dürfte schwierig werden.</td></tr>
        <tr><td>können / könnte</td><td>possible (≈ 50%)</td><td>Sie könnte im Stau stehen.</td></tr>
        <tr><td>sollen</td><td>reported by others</td><td>Er soll sehr reich sein. (They say he’s rich.)</td></tr>
        <tr><td>wollen</td><td>subject’s own claim (doubtful)</td><td>Sie will nichts gewusst haben. (She claims…)</td></tr></table></div>
        <h3>Past reference</h3>
        <p>Modal + <b>past infinitive</b> (participle + haben/sein):</p>
        <p class="ex">Er muss den Termin vergessen haben.</p>
        <p class="ex">Sie soll schon abgereist sein.</p>
        <div class="tip">Objective: <i>Er musste arbeiten.</i> (he had to) ≠ Subjective: <i>Er muss gearbeitet haben.</i> (he must have worked)</div>`,
      },
      exercises: [
        { type: 'mc', q: 'I’m almost sure he forgot it: Er ___ es vergessen haben.', options: ['muss', 'soll', 'will', 'darf'], answer: 0 },
        { type: 'mc', q: '“People say she is a brilliant scientist.” – Sie ___ eine brillante Wissenschaftlerin sein.', options: ['will', 'soll', 'muss', 'kann'], answer: 1 },
        { type: 'mc', q: 'He claims he was at home: Er ___ zu Hause gewesen sein.', options: ['soll', 'muss', 'will', 'dürfte'], answer: 2 },
        { type: 'fill', q: 'Das ___ wohl das Ende der Diskussion sein. (probable → dürfen)', answer: 'dürfte' },
        { type: 'fill', q: 'Sie muss den Zug verpasst ___.', answer: 'haben' },
        { type: 'fill', q: 'Er soll schon nach Hause gegangen ___.', answer: 'sein' },
        { type: 'mc', q: '„Sie will das Problem allein gelöst haben.“ means…', options: ['She wants to solve the problem alone.', 'She claims to have solved the problem alone.', 'She has to solve it alone.', 'She is said to have solved it.'], answer: 1 },
        { type: 'order', answer: 'Er muss die Nachricht übersehen haben.' },
        { type: 'match', pairs: [['angeblich', 'allegedly'], ['vermutlich', 'presumably'], ['bewältigen', 'to cope with'], ['neigen zu', 'to tend to']] },
        { type: 'listen', say: 'Schlafmangel wirkt sich negativ auf die Konzentration aus.' },
      ],
      reading: {
        title: 'Warum gute Vorsätze scheitern',
        text: `Jedes Jahr im Januar nehmen sich Millionen Menschen vor, mehr Sport zu treiben, gesünder zu essen oder weniger Zeit am Handy zu verbringen. Bis Ende Februar dürfte allerdings ein Großteil dieser Vorsätze wieder aufgegeben worden sein.

Psychologen führen das unter anderem darauf zurück, dass die Ziele zu vage formuliert sind. „Ich will gesünder leben“ ist kein Plan, sondern ein Wunsch. Erfolgversprechender sei es, konkrete Situationen mit neuen Handlungen zu verknüpfen: „Wenn ich nach Hause komme, ziehe ich sofort die Laufschuhe an.“

Zudem unterschätzen viele, wie stark Gewohnheiten unterbewusst gesteuert werden. Wer eine Gewohnheit ändern will, muss daher nicht nur Willenskraft aufbringen, sondern auch sein Umfeld so gestalten, dass das gewünschte Verhalten möglichst einfach wird.`,
        questions: [
          { q: 'What is one reason resolutions fail?', options: ['Goals are too vague', 'People are lazy', 'January is too cold'], answer: 0 },
          { q: 'What technique is recommended?', options: ['Writing a diary', 'Linking specific situations to new actions', 'Rewarding yourself with food'], answer: 1 },
          { q: 'Besides willpower, what else helps?', options: ['Shaping your environment', 'Strict diets', 'Ignoring habits'], answer: 0 },
        ],
      },
    },
    {
      id: 'c1-4', icon: '🌐', title: 'Globalisierung', topic: 'Global issues & Funktionsverbgefüge',
      vocab: [
        { de: 'die Globalisierung', en: 'globalisation', ex: 'Die Globalisierung hat Gewinner und Verlierer.' },
        { de: 'der Wohlstand', en: 'prosperity', ex: 'Der Wohlstand ist ungleich verteilt.' },
        { de: 'die Abhängigkeit', en: 'dependence', ex: 'Die Abhängigkeit von Importen ist groß.' },
        { de: 'die Ausbeutung', en: 'exploitation', ex: 'Ausbeutung von Arbeitskräften muss verhindert werden.' },
        { de: 'der Handel', en: 'trade', ex: 'Der internationale Handel wächst.' },
        { de: 'das Abkommen', en: 'the agreement / treaty', ex: 'Ein neues Handelsabkommen wurde unterzeichnet.' },
        { de: 'die Verflechtung', en: 'interconnection', ex: 'Die wirtschaftliche Verflechtung ist eng.' },
        { de: 'zur Verfügung stehen', en: 'to be available', ex: 'Die Mittel stehen ab Januar zur Verfügung.' },
        { de: 'in Frage stellen', en: 'to call into question', ex: 'Experten stellen die Strategie in Frage.' },
        { de: 'zur Sprache bringen', en: 'to raise (a topic)', ex: 'Sie brachte das Thema zur Sprache.' },
        { de: 'Kritik üben an', en: 'to criticise', ex: 'Die Opposition übt Kritik an der Regierung.' },
        { de: 'in Kraft treten', en: 'to come into force', ex: 'Das Gesetz tritt im Mai in Kraft.' },
        { de: 'Maßnahmen ergreifen', en: 'to take measures', ex: 'Die EU ergreift neue Maßnahmen.' },
        { de: 'zum Ausdruck bringen', en: 'to express', ex: 'Er brachte seine Sorge zum Ausdruck.' },
      ],
      grammar: {
        title: 'Funktionsverbgefüge (noun-verb collocations)',
        html: `<p>Formal German often uses a <b>noun + “light” verb</b> instead of a simple verb. The noun carries the meaning; the verb (bringen, stehen, nehmen, treten, stellen…) is almost empty.</p>
        <div class="tablewrap"><table><tr><th>Funktionsverbgefüge</th><th>= simple verb</th></tr>
        <tr><td>eine Entscheidung treffen</td><td>entscheiden</td></tr>
        <tr><td>in Frage stellen</td><td>bezweifeln</td></tr>
        <tr><td>zur Verfügung stellen</td><td>bereitstellen</td></tr>
        <tr><td>in Kraft treten</td><td>gültig werden</td></tr>
        <tr><td>Kritik üben an</td><td>kritisieren</td></tr>
        <tr><td>zum Ausdruck bringen</td><td>ausdrücken</td></tr>
        <tr><td>in Anspruch nehmen</td><td>nutzen / beanspruchen</td></tr>
        <tr><td>Rücksicht nehmen auf</td><td>berücksichtigen</td></tr>
        <tr><td>zur Diskussion stehen</td><td>diskutiert werden</td></tr></table></div>
        <p class="ex">Die Regierung hat eine Entscheidung getroffen.</p>
        <div class="tip">These collocations are fixed – you can’t swap the verb: it is <b>eine Entscheidung treffen</b>, never „machen“.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Die Regierung hat eine Entscheidung ___.', options: ['gemacht', 'getroffen', 'genommen', 'gestellt'], answer: 1 },
        { type: 'mc', q: 'Das neue Gesetz ___ am 1. Januar in Kraft.', options: ['kommt', 'tritt', 'steht', 'geht'], answer: 1 },
        { type: 'fill', q: 'Die Firma stellt den Mitarbeitern Laptops zur ___.', answer: 'Verfügung' },
        { type: 'fill', q: 'Viele Wissenschaftler stellen diese These in ___.', answer: 'Frage' },
        { type: 'fill', q: 'Die Opposition ___ scharfe Kritik an dem Abkommen.', answer: 'übt' },
        { type: 'mc', q: '„etwas zum Ausdruck bringen“ =', options: ['etwas ausdrücken', 'etwas drucken', 'etwas bringen', 'etwas ausprobieren'], answer: 0 },
        { type: 'fill', q: 'Wir sollten mehr Rücksicht ___ ältere Menschen nehmen.', answer: 'auf' },
        { type: 'order', answer: 'Die EU hat neue Maßnahmen ergriffen.' },
        { type: 'match', pairs: [['in Anspruch nehmen', 'to make use of'], ['in Kraft treten', 'to come into force'], ['zur Sprache bringen', 'to raise a topic'], ['Kritik üben', 'to criticise']] },
        { type: 'listen', say: 'Das Abkommen tritt im nächsten Jahr in Kraft.' },
      ],
      reading: {
        title: 'Lieferketten unter Druck',
        text: `Die Pandemie und geopolitische Konflikte haben die Verwundbarkeit globaler Lieferketten deutlich zum Vorschein gebracht. Als Containerschiffe wochenlang vor überlasteten Häfen lagen, standen in Europa ganze Fabriken still, weil einzelne Bauteile nicht zur Verfügung standen.

Seitdem wird das Prinzip der „Just-in-time“-Produktion zunehmend in Frage gestellt. Viele Unternehmen ergreifen Maßnahmen, um ihre Abhängigkeit von einzelnen Lieferanten zu verringern: Sie bauen Lagerbestände auf, diversifizieren ihre Bezugsquellen oder verlagern Teile der Produktion zurück nach Europa.

Ökonomen geben jedoch zu bedenken, dass eine vollständige Abkehr von der Globalisierung den Wohlstand erheblich gefährden würde. Gefragt sei vielmehr eine kluge Balance zwischen Effizienz und Widerstandsfähigkeit.`,
        questions: [
          { q: 'Why did factories in Europe stop?', options: ['Strikes', 'Individual components were unavailable', 'Energy prices'], answer: 1 },
          { q: 'Which measure is NOT mentioned?', options: ['Building up stock', 'Diversifying suppliers', 'Raising wages'], answer: 2 },
          { q: 'What do economists recommend?', options: ['Ending globalisation', 'A balance between efficiency and resilience', 'Only just-in-time production'], answer: 1 },
        ],
      },
    },
    {
      id: 'c1-5', icon: '📰', title: 'Medien & Meinungsbildung', topic: 'Public opinion & precise connectors',
      vocab: [
        { de: 'die Meinungsbildung', en: 'opinion-forming', ex: 'Medien prägen die Meinungsbildung.' },
        { de: 'die Berichterstattung', en: 'reporting / coverage', ex: 'Die Berichterstattung war einseitig.' },
        { de: 'ausgewogen', en: 'balanced', ex: 'Ein ausgewogener Artikel nennt beide Seiten.' },
        { de: 'die Glaubwürdigkeit', en: 'credibility', ex: 'Die Glaubwürdigkeit der Presse leidet.' },
        { de: 'die Desinformation', en: 'disinformation', ex: 'Desinformation verbreitet sich schnell.' },
        { de: 'die Filterblase', en: 'the filter bubble', ex: 'Algorithmen erzeugen Filterblasen.' },
        { de: 'überprüfen', en: 'to verify', ex: 'Quellen sollten überprüft werden.' },
        { de: 'die Quelle', en: 'the source', ex: 'Nennen Sie bitte Ihre Quelle.' },
        { de: 'verzerren', en: 'to distort', ex: 'Die Statistik wurde verzerrt dargestellt.' },
        { de: 'die Pressefreiheit', en: 'freedom of the press', ex: 'Pressefreiheit ist ein Grundpfeiler der Demokratie.' },
        { de: 'beeinflussen', en: 'to influence', ex: 'Werbung beeinflusst unser Verhalten.' },
        { de: 'der Leitartikel', en: 'the editorial', ex: 'Im Leitartikel kritisiert die Zeitung die Regierung.' },
        { de: 'zumal', en: 'especially since', ex: 'Ich bleibe zu Hause, zumal es regnet.' },
        { de: 'wenngleich', en: 'although (formal)', ex: 'Wenngleich das Thema wichtig ist, fehlt es an Daten.' },
      ],
      grammar: {
        title: 'Advanced connectors: concession, condition, consequence',
        html: `<div class="tablewrap"><table><tr><th>Connector</th><th>Type / meaning</th><th>Example</th></tr>
        <tr><td>obgleich, wenngleich</td><td>concessive (formal “although”) – verb at end</td><td>Wenngleich die Quelle seriös ist, bleiben Zweifel.</td></tr>
        <tr><td>zumal</td><td>additional reason (“especially as”)</td><td>Das ist riskant, zumal die Daten fehlen.</td></tr>
        <tr><td>indem</td><td>means (“by …ing”)</td><td>Man bekämpft Desinformation, indem man Quellen prüft.</td></tr>
        <tr><td>sodass / so …, dass</td><td>consequence</td><td>Der Artikel war so einseitig, dass viele protestierten.</td></tr>
        <tr><td>insofern … als</td><td>restriction (“insofar as”)</td><td>Er hat insofern recht, als die Zahlen stimmen.</td></tr>
        <tr><td>sofern, falls</td><td>condition (“provided that”)</td><td>Sofern keine Einwände bestehen, beginnen wir.</td></tr>
        <tr><td>hingegen, dagegen</td><td>contrast (adverb, position 1 or middle)</td><td>Print verliert Leser, Online-Medien hingegen wachsen.</td></tr>
        <tr><td>allerdings, jedoch</td><td>restriction (adverb)</td><td>Das klingt gut, ist jedoch teuer.</td></tr></table></div>
        <div class="tip">Conjunctions (obgleich, zumal, indem, sofern…) send the verb to the <b>end</b>. Adverbs (hingegen, jedoch, allerdings) count as a sentence element: if in position 1, the verb follows directly.</div>
        <p class="ex">Man schützt sich vor Falschmeldungen, indem man mehrere Quellen vergleicht.</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Man lernt Vokabeln am besten, ___ man sie regelmäßig wiederholt.', options: ['indem', 'zumal', 'sodass', 'obgleich'], answer: 0 },
        { type: 'mc', q: 'Ich kaufe die Zeitung nicht mehr, ___ alles auch online steht.', options: ['indem', 'zumal', 'sofern', 'hingegen'], answer: 1 },
        { type: 'mc', q: 'Der Bericht war so ungenau, ___ er korrigiert werden musste.', options: ['zumal', 'dass', 'indem', 'als'], answer: 1 },
        { type: 'fill', q: '___ die Studie umstritten ist, wird sie häufig zitiert. (formal although, starts with W)', answer: 'Wenngleich' },
        { type: 'fill', q: 'Sie hat insofern recht, ___ die Zahlen korrekt sind.', answer: 'als' },
        { type: 'fill', q: 'Zeitungen verlieren Leser, Podcasts ___ gewinnen Hörer. (contrast, starts with h)', answer: 'hingegen' },
        { type: 'order', answer: 'Man erkennt Falschmeldungen, indem man die Quellen überprüft.' },
        { type: 'order', answer: 'Sofern keine Einwände bestehen, wird der Artikel veröffentlicht.' },
        { type: 'match', pairs: [['ausgewogen', 'balanced'], ['verzerren', 'to distort'], ['die Quelle', 'source'], ['die Glaubwürdigkeit', 'credibility']] },
        { type: 'listen', say: 'Algorithmen verstärken Filterblasen, indem sie uns Ähnliches zeigen.' },
      ],
      reading: {
        title: 'Gefangen in der Blase?',
        text: `Der Begriff „Filterblase“ beschreibt die Annahme, dass Algorithmen sozialer Netzwerke Nutzern vorwiegend Inhalte anzeigen, die ihre bestehenden Ansichten bestätigen. Auf diese Weise, so die These, verliere man den Kontakt zu abweichenden Meinungen, sodass sich gesellschaftliche Gräben vertiefen.

Neuere Untersuchungen relativieren dieses Bild allerdings. Viele Menschen kommen online durchaus mit gegensätzlichen Positionen in Berührung – häufig jedoch in Form zugespitzter oder spöttischer Beiträge, was die Ablehnung eher verstärkt als abbaut.

Medienpädagogen plädieren daher für mehr Nachrichtenkompetenz: Wer weiß, wie Inhalte ausgewählt und präsentiert werden, kann ihnen kritischer begegnen – zumal sich Desinformation oft schneller verbreitet als ihre Richtigstellung.`,
        questions: [
          { q: 'What does the filter-bubble thesis claim?', options: ['Algorithms show mostly confirming content', 'People read only newspapers', 'Social networks are neutral'], answer: 0 },
          { q: 'What do newer studies suggest?', options: ['People never see other opinions', 'People do see opposing views, often in polarising form', 'Filter bubbles are growing fast'], answer: 1 },
          { q: 'What do media educators recommend?', options: ['Banning social media', 'More news literacy', 'Fewer newspapers'], answer: 1 },
        ],
      },
    },
    {
      id: 'c1-6', icon: '🏥', title: 'Medizin & Forschung', topic: 'Medicine, ethics & expressing assumptions',
      vocab: [
        { de: 'die Diagnose', en: 'the diagnosis', ex: 'Die Diagnose kam überraschend.' },
        { de: 'die Behandlung', en: 'the treatment', ex: 'Die Behandlung schlug gut an.' },
        { de: 'die Nebenwirkung', en: 'the side effect', ex: 'Das Medikament hat kaum Nebenwirkungen.' },
        { de: 'die Wirksamkeit', en: 'effectiveness', ex: 'Die Wirksamkeit ist wissenschaftlich belegt.' },
        { de: 'die Vorsorge', en: 'prevention / check-ups', ex: 'Vorsorge ist besser als Nachsorge.' },
        { de: 'die Genschere', en: 'gene editing tool (CRISPR)', ex: 'Die Genschere eröffnet neue Möglichkeiten.' },
        { de: 'die klinische Studie', en: 'the clinical trial', ex: 'Die klinische Studie dauert drei Jahre.' },
        { de: 'der Durchbruch', en: 'the breakthrough', ex: 'Das war ein medizinischer Durchbruch.' },
        { de: 'heilen', en: 'to cure / heal', ex: 'Die Krankheit ist noch nicht heilbar.' },
        { de: 'vorbeugen', en: 'to prevent (+ dat.)', ex: 'Bewegung beugt vielen Krankheiten vor.' },
        { de: 'die Pflege', en: 'care / nursing', ex: 'In der Pflege fehlt Personal.' },
        { de: 'ethisch vertretbar', en: 'ethically justifiable', ex: 'Ist das ethisch vertretbar?' },
        { de: 'belegen', en: 'to prove / substantiate', ex: 'Die Daten belegen den Zusammenhang.' },
        { de: 'der Zusammenhang', en: 'the correlation / connection', ex: 'Es gibt einen Zusammenhang zwischen Schlaf und Gesundheit.' },
      ],
      grammar: {
        title: 'Futur I & II for assumptions + irreal comparisons (als ob)',
        html: `<h3>Assumptions with werden</h3>
        <p>Besides the future, <b>werden</b> + infinitive expresses a <b>guess about the present</b>; <b>Futur II</b> (werden + participle + haben/sein) a guess about the <b>past</b> – often with <i>wohl, sicher, vermutlich</i>.</p>
        <div class="tablewrap"><table><tr><th>Form</th><th>Example</th><th>Meaning</th></tr>
        <tr><td>Futur I</td><td>Er wird wohl im Labor sein.</td><td>He’s probably in the lab (now).</td></tr>
        <tr><td>Futur II</td><td>Sie wird den Befund schon gelesen haben.</td><td>She has probably read the results.</td></tr>
        <tr><td>Futur II</td><td>Er wird wohl schon gegangen sein.</td><td>He has probably left.</td></tr>
        <tr><td>Futur II (future)</td><td>Bis 2030 wird man die Krankheit besiegt haben.</td><td>By 2030 they will have defeated the disease.</td></tr></table></div>
        <h3>Irreal comparisons</h3>
        <p><b>als ob / als wenn</b> + verb at the end, or <b>als</b> + verb directly after, with Konjunktiv II:</p>
        <p class="ex">Er tut so, als ob er alles wüsste.</p>
        <p class="ex">Sie sieht aus, als hätte sie seit Tagen nicht geschlafen.</p>
        <div class="tip">„als“ alone → verb comes <b>immediately after</b> it: <i>…, als <b>wäre</b> nichts passiert.</i></div>`,
      },
      exercises: [
        { type: 'mc', q: 'Guess about the past: Sie ___ das Ergebnis schon erfahren haben.', options: ['wird', 'würde', 'hat', 'wäre'], answer: 0 },
        { type: 'mc', q: 'Er tut so, als ob er krank ___.', options: ['ist', 'wäre', 'sei gewesen', 'wird'], answer: 1 },
        { type: 'fill', q: 'Er wird wohl schon nach Hause gegangen ___.', answer: 'sein' },
        { type: 'fill', q: 'Die Ärztin wird den Befund inzwischen gelesen ___.', answer: 'haben' },
        { type: 'fill', q: 'Sie sieht aus, als ___ sie die ganze Nacht gearbeitet. (haben)', answer: 'hätte' },
        { type: 'mc', q: '„Er wird wohl im Büro sein“ means…', options: ['He will be in the office tomorrow.', 'He is probably in the office.', 'He was in the office.', 'He wants to be in the office.'], answer: 1 },
        { type: 'mc', q: 'Bewegung beugt vielen Krankheiten ___.', options: ['an', 'vor', 'zu', 'auf'], answer: 1 },
        { type: 'order', answer: 'Er tut so, als wäre nichts passiert.' },
        { type: 'match', pairs: [['die Nebenwirkung', 'side effect'], ['der Durchbruch', 'breakthrough'], ['vorbeugen', 'to prevent'], ['belegen', 'to substantiate']] },
        { type: 'listen', say: 'Bis zum Jahr zweitausenddreißig wird man diese Krankheit besiegt haben.' },
      ],
      reading: {
        title: 'Die Genschere – Hoffnung und Verantwortung',
        text: `Kaum eine Entdeckung der letzten Jahrzehnte hat die Medizin so verändert wie die Genschere CRISPR. Mit ihr lassen sich gezielt Abschnitte des Erbguts entfernen oder ersetzen. Erste Therapien gegen erbliche Blutkrankheiten sind bereits zugelassen, und zahlreiche klinische Studien laufen.

Doch die Technik wirft grundlegende ethische Fragen auf. Während Eingriffe in Körperzellen eines einzelnen Patienten weitgehend akzeptiert sind, gelten Veränderungen der Keimbahn – die an künftige Generationen weitergegeben würden – als hochumstritten. Kritiker warnen, man tue so, als ob man die langfristigen Folgen bereits überblicken könnte.

Viele Forscher plädieren daher für international verbindliche Regeln. Bis diese verabschiedet sein werden, dürften allerdings noch Jahre vergehen.`,
        questions: [
          { q: 'What can CRISPR do?', options: ['Specifically remove or replace parts of DNA', 'Replace organs', 'Diagnose infections'], answer: 0 },
          { q: 'Which interventions are highly controversial?', options: ['Treating single patients’ body cells', 'Germline changes passed to future generations', 'Blood tests'], answer: 1 },
          { q: 'What do many researchers call for?', options: ['A total ban', 'Binding international rules', 'Faster approvals'], answer: 1 },
        ],
      },
    },
  ],
};
