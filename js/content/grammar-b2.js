/* B2 grammar reference. */
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.B2 = [
  {
    id: 'passive-advanced', icon: '🏗️', title: 'Passive: state passive and alternatives',
    intro: 'Besides the action passive (<b>werden</b>), German has a <b>state passive</b> (<b>sein</b> + participle) that describes the <i>result</i> of an action. There are also several active structures with a passive meaning.',
    tables: [
      { cap: 'Action vs state', head: ['Vorgangspassiv (process)', 'Zustandspassiv (result)'], rows: [
        ['Die Tür <b>wird</b> geschlossen. (someone is closing it)', 'Die Tür <b>ist</b> geschlossen. (it is closed)'],
        ['Das Geschäft <b>wurde</b> um 8 geöffnet.', 'Das Geschäft <b>war</b> bis 20 Uhr geöffnet.'],
        ['Der Tisch <b>wird</b> gedeckt.', 'Der Tisch <b>ist</b> gedeckt.'],
      ] },
      { cap: 'Passive alternatives (Passiversatzformen)', head: ['Structure', 'Meaning', 'Example', '= Passive'], rows: [
        ['<b>man</b> + active', 'general', '<b>Man</b> repariert das Auto.', 'Das Auto wird repariert.'],
        ['<b>sein + zu</b> + inf.', 'can / must be done', 'Das Problem <b>ist</b> leicht <b>zu lösen</b>.', '… kann gelöst werden.'],
        ['<b>sich lassen</b> + inf.', 'can be done', 'Das Problem <b>lässt sich</b> lösen.', '… kann gelöst werden.'],
        ['adjective in <b>-bar / -lich</b>', 'can be done', 'Das Problem ist <b>lösbar</b>.', '… kann gelöst werden.'],
        ['<b>bekommen / kriegen</b> + participle', 'receive something', 'Ich <b>bekomme</b> das Paket <b>geschickt</b>.', 'Mir wird das Paket geschickt.'],
        ['<b>gehören</b> + participle (colloq.)', 'should be done', 'Das <b>gehört</b> verboten!', 'Das muss verboten werden.'],
      ] },
      { cap: 'Passive with modal verbs in every tense', head: ['Tense', 'Main clause', 'Subordinate clause'], rows: [
        ['Present', 'Das Auto <b>muss</b> repariert <b>werden</b>.', '…, weil das Auto repariert werden <b>muss</b>.'],
        ['Präteritum', 'Das Auto <b>musste</b> repariert <b>werden</b>.', '…, weil das Auto repariert werden <b>musste</b>.'],
        ['Perfekt', 'Das Auto <b>hat</b> repariert werden <b>müssen</b>.', '…, weil das Auto <b>hat</b> repariert werden müssen.'],
      ] },
    ],
    points: [
      '<b>sein + zu</b> can mean possibility <i>or</i> necessity — context decides: <i>Die Gebühr ist bis Montag zu zahlen</i> (must).',
      'In the Perfekt with a modal, the modal appears as an infinitive (double infinitive) and in subordinate clauses <b>hat</b> moves in front of the infinitives.',
      'Zustandspassiv in the past: <b>war</b> + participle; Perfekt: <i>ist … gewesen</i> (rare).',
    ],
    examples: [
      ['Das Museum ist montags geschlossen.', 'The museum is closed on Mondays.'],
      ['Diese Frage lässt sich nicht so einfach beantworten.', 'This question can’t be answered so easily.'],
      ['Der Antrag ist bis zum 30. Juni einzureichen.', 'The application must be submitted by 30 June.'],
      ['Das Wasser ist nicht trinkbar.', 'The water is not drinkable.'],
      ['Er hat das Buch geschenkt bekommen.', 'He was given the book as a present.'],
    ],
    quiz: [
      { type: 'mc', q: 'Wir können nicht rein — das Restaurant ___ schon geschlossen.', options: ['wird', 'ist', 'wurde'], answer: 1, explain: 'A state (it is closed) → Zustandspassiv with sein.' },
      { type: 'fill', q: 'Der Text lässt ___ leicht übersetzen.', answer: 'sich', explain: 'sich lassen + infinitive = can be done.' },
      { type: 'mc', q: '„Die Aufgabe ist nicht zu lösen.“ means…', options: ['The task must not be solved.', 'The task can’t be solved.', 'The task isn’t solved.'], answer: 1, explain: 'sein + zu + negation = cannot be done.' },
      { type: 'fill', q: 'Man kann das Gerät leicht bedienen. → Das Gerät ist leicht ___. (-bar)', answer: 'bedienbar', explain: 'Verb stem + -bar = can be done: bedienbar.' },
    ],
  },
  {
    id: 'konjunktiv-2-past', icon: '🔙', title: 'Konjunktiv II in the past; double infinitive',
    intro: 'To talk about unreal situations in the past (regret, missed chances, criticism), use <b>hätte / wäre + past participle</b>.',
    tables: [
      { cap: 'Forms', head: ['Use', 'Form', 'Example'], rows: [
        ['unreal past', 'hätte / wäre + participle', 'Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich <b>gekommen</b>.'],
        ['with a modal', 'hätte + infinitive + modal infinitive', 'Ich <b>hätte</b> früher <b>anrufen sollen</b>.'],
        ['passive', 'wäre + participle + worden', 'Das Haus <b>wäre</b> fast <b>verkauft worden</b>.'],
        ['subordinate clause + modal', 'hätte before the two infinitives', '…, dass du das <b>hättest</b> sagen <b>können</b>.'],
      ] },
      { cap: 'Typical uses', head: ['Use', 'Example'], rows: [
        ['Regret', 'Hätte ich doch mehr gelernt!'],
        ['Criticism / reproach', 'Du hättest mir Bescheid sagen müssen!'],
        ['Missed chance', 'Wir hätten fast den Zug verpasst.'],
        ['Unreal comparison', 'Er tut so, als ob er nichts gehört hätte.'],
      ] },
    ],
    points: [
      'Choose hätte or wäre by the same rule as in the Perfekt: <i>gegangen → wäre gegangen</i>, <i>gemacht → hätte gemacht</i>.',
      '<b>Double infinitive</b>: with a modal, the participle is replaced by the modal infinitive: <i>Ich hätte kommen <b>können</b></i> (not gekonnt).',
      'In subordinate clauses with a double infinitive, the auxiliary does not go to the very end but <b>before</b> both infinitives: <i>…, weil ich hätte arbeiten müssen.</i>',
      '<b>fast / beinahe</b> + Konjunktiv II past = almost happened (but didn’t): <i>Ich wäre beinahe gefallen.</i>',
    ],
    examples: [
      ['Wenn du mich gefragt hättest, hätte ich dir geholfen.', 'If you had asked me, I would have helped you.'],
      ['Ich hätte nicht so viel essen sollen.', 'I shouldn’t have eaten so much.'],
      ['Ohne deine Hilfe wäre ich verloren gewesen.', 'Without your help I would have been lost.'],
      ['Sie sagt, dass sie das nicht hätte machen dürfen.', 'She says that she shouldn’t have been allowed to do that.'],
    ],
    quiz: [
      { type: 'fill', q: 'Wenn der Wecker geklingelt hätte, ___ ich pünktlich gewesen.', answer: 'wäre', explain: 'sein uses wäre + gewesen.' },
      { type: 'mc', q: 'Du ___ früher losfahren sollen.', options: ['hast', 'hättest', 'wärst'], answer: 1, explain: 'Criticism in the past: hättest + infinitive + sollen.' },
      { type: 'mc', q: 'Ich bin sicher, dass er es ___.', options: ['hätte schaffen können', 'schaffen können hätte', 'hätte geschafft gekonnt'], answer: 0, explain: 'Double infinitive in a subordinate clause: hätte comes before both infinitives.' },
      { type: 'fill', q: 'Wir ___ beinahe den Flug verpasst. (haben)', answer: 'hätten', explain: 'beinahe + Konjunktiv II past: hätten verpasst.' },
    ],
  },
  {
    id: 'konjunktiv-1-intro', icon: '🗞️', title: 'Konjunktiv I: indirect speech (basics)',
    intro: 'In the news and formal reports, other people’s words are reported in <b>Konjunktiv I</b>. It shows: “this is what someone said — not necessarily a fact”. It is used mainly in the <b>3rd person singular</b>.',
    tables: [
      { cap: 'Konjunktiv I – 3rd person singular (stem + e)', head: ['Infinitive', 'Indicative', 'Konjunktiv I'], rows: [
        ['sein', 'er ist', 'er <b>sei</b>'], ['haben', 'er hat', 'er <b>habe</b>'], ['werden', 'er wird', 'er <b>werde</b>'], ['können', 'er kann', 'er <b>könne</b>'], ['müssen', 'er muss', 'er <b>müsse</b>'], ['kommen', 'er kommt', 'er <b>komme</b>'], ['wissen', 'er weiß', 'er <b>wisse</b>'],
      ] },
      { cap: 'Tenses in indirect speech', head: ['Direct speech', 'Indirect speech'], rows: [
        ['„Ich <b>bin</b> krank.“', 'Er sagt, er <b>sei</b> krank.'],
        ['„Ich <b>habe</b> keine Zeit gehabt.“ (past)', 'Er sagt, er <b>habe</b> keine Zeit <b>gehabt</b>.'],
        ['„Ich <b>bin</b> nach Rom gefahren.“ (past)', 'Er sagt, er <b>sei</b> nach Rom <b>gefahren</b>.'],
        ['„Ich <b>werde</b> kommen.“ (future)', 'Er sagt, er <b>werde</b> kommen.'],
        ['„<b>Komm</b> bitte!“ (command)', 'Er sagt, ich <b>solle</b> kommen.'],
        ['„<b>Hast</b> du Zeit?“ (question)', 'Er fragt, <b>ob</b> ich Zeit <b>habe</b>.'],
      ] },
    ],
    points: [
      'Formation: verb stem + <b>-e</b> (er komm<b>e</b>, er geb<b>e</b>). No stem changes: er <b>fahre</b> (not fähre).',
      'All past tenses become one form: habe/sei + participle.',
      'Pronouns and time words change perspective: „<b>Ich</b> komme <b>morgen</b>.“ → Sie sagte, <b>sie</b> komme <b>am nächsten Tag</b>.',
      'dass is optional: <i>Er sagt, <b>dass</b> er krank <b>sei</b>.</i> = <i>Er sagt, er <b>sei</b> krank.</i>',
      'In everyday speech, people use the indicative or Konjunktiv II instead (more at C1).',
    ],
    examples: [
      ['Der Minister sagte, die Lage sei unter Kontrolle.', 'The minister said the situation was under control.'],
      ['Sie behauptet, sie habe den Brief nie bekommen.', 'She claims she never received the letter.'],
      ['Laut Polizei sei der Fahrer zu schnell gefahren.', 'According to the police, the driver was going too fast.'],
      ['Er fragte, wann der Zug ankomme.', 'He asked when the train would arrive.'],
    ],
    quiz: [
      { type: 'fill', q: '„Ich bin müde.“ → Sie sagt, sie ___ müde.', answer: 'sei', explain: 'sein → Konjunktiv I: sie sei.' },
      { type: 'fill', q: '„Ich habe das Auto verkauft.“ → Er sagt, er ___ das Auto verkauft.', answer: 'habe', explain: 'Past → habe + participle.' },
      { type: 'mc', q: '„Wir müssen sparen.“ → Der Chef sagte, die Firma ___ sparen.', options: ['muss', 'müsse', 'musste'], answer: 1, explain: 'Konjunktiv I of müssen: müsse.' },
      { type: 'mc', q: '„Ruf mich an!“ → Sie sagte, ich ___ sie anrufen.', options: ['solle', 'soll', 'sollte gerne'], answer: 0, explain: 'Commands in indirect speech: sollen in Konjunktiv I → solle.' },
    ],
  },
  {
    id: 'two-part-conjunctions', icon: '⚖️', title: 'Two-part conjunctions',
    intro: 'Two-part (correlative) conjunctions connect parallel ideas elegantly. Note the word order and verb agreement for each pair.',
    tables: [
      { cap: 'Pairs', head: ['Conjunction', 'Meaning', 'Example'], rows: [
        ['<b>sowohl … als auch</b>', 'both … and', 'Sie spricht <b>sowohl</b> Spanisch <b>als auch</b> Italienisch.'],
        ['<b>nicht nur … sondern auch</b>', 'not only … but also', 'Er ist <b>nicht nur</b> klug, <b>sondern auch</b> lustig.'],
        ['<b>weder … noch</b>', 'neither … nor', 'Ich habe <b>weder</b> Zeit <b>noch</b> Geld.'],
        ['<b>entweder … oder</b>', 'either … or', '<b>Entweder</b> du kommst mit, <b>oder</b> du bleibst hier.'],
        ['<b>zwar … aber</b>', 'admittedly … but', 'Die Wohnung ist <b>zwar</b> klein, <b>aber</b> günstig.'],
        ['<b>je … desto / umso</b>', 'the … the', '<b>Je</b> mehr ich übe, <b>desto</b> besser spreche ich.'],
        ['<b>einerseits … andererseits</b>', 'on the one hand … on the other', '<b>Einerseits</b> ist es teuer, <b>andererseits</b> ist es praktisch.'],
        ['<b>bald … bald</b>', 'now … now', '<b>Bald</b> regnet es, <b>bald</b> scheint die Sonne.'],
      ] },
    ],
    points: [
      '<b>je + comparative</b> starts a subordinate clause (verb at the end); <b>desto/umso + comparative</b> is followed by the verb: <i>Je älter er <b>wird</b>, desto ruhiger <b>ist</b> er.</i>',
      '<b>weder … noch</b> already contains the negation — never add nicht or kein.',
      'In <b>entweder … oder</b>, entweder can take position 0 or 1: <i>Entweder <b>du kommst</b> / Entweder <b>kommst du</b> …</i>; after <b>oder</b> normal order.',
      'zwar, einerseits, andererseits occupy position 1 or the middle field (verb second applies).',
    ],
    examples: [
      ['Je früher wir losfahren, desto weniger Stau gibt es.', 'The earlier we leave, the less traffic there is.'],
      ['Weder mein Bruder noch meine Schwester wohnt hier.', 'Neither my brother nor my sister lives here.'],
      ['Das Hotel war zwar teuer, aber es hat sich gelohnt.', 'The hotel was expensive, but it was worth it.'],
      ['Sowohl die Schüler als auch die Lehrer waren begeistert.', 'Both the pupils and the teachers were thrilled.'],
    ],
    quiz: [
      { type: 'fill', q: 'Je länger ich warte, ___ nervöser werde ich.', answer: ['desto', 'umso'], explain: 'je … desto/umso + comparative.' },
      { type: 'mc', q: 'Ich trinke ___ Kaffee noch Tee.', options: ['entweder', 'weder', 'sowohl'], answer: 1, explain: 'weder … noch = neither … nor.' },
      { type: 'mc', q: 'Das Auto ist ___ alt, aber es fährt gut.', options: ['zwar', 'sowohl', 'je'], answer: 0, explain: 'zwar … aber = admittedly … but.' },
      { type: 'order', answer: 'Je mehr ich lese desto mehr lerne ich', q: 'Build: “The more I read, the more I learn.” (ignore the comma)', explain: 'je-clause: verb at the end; desto-part: verb directly after desto mehr.' },
    ],
  },
  {
    id: 'participles-adjectives', icon: '🌀', title: 'Participles as adjectives (Partizip I & II)',
    intro: 'Both participles can be used <b>like adjectives</b> before a noun, with normal adjective endings. They replace a relative clause and make language more compact.',
    tables: [
      { cap: 'Partizip I vs Partizip II', head: ['', 'Partizip I', 'Partizip II'], rows: [
        ['Form', 'infinitive + <b>d</b>: lachen<b>d</b>, schlafen<b>d</b>', 'past participle: gekocht, geschrieben'],
        ['Meaning', '<b>active</b> + happening at the same time', '<b>passive</b> (transitive verbs) or <b>completed</b>'],
        ['Example', 'das schlafen<b>de</b> Kind = das Kind, das schläft', 'das gekocht<b>e</b> Ei = das Ei, das gekocht wurde'],
        ['Example', 'die steigen<b>den</b> Preise = Preise, die steigen', 'die gestiegen<b>en</b> Preise = Preise, die gestiegen sind'],
      ] },
      { cap: 'Extended participle phrases (preview of C1)', head: ['Relative clause', 'Participle construction'], rows: [
        ['der Zug, der gerade ankommt', 'der gerade <b>ankommende</b> Zug'],
        ['das Buch, das 2020 veröffentlicht wurde', 'das 2020 <b>veröffentlichte</b> Buch'],
        ['die Kinder, die im Garten spielen', 'die im Garten <b>spielenden</b> Kinder'],
      ] },
    ],
    points: [
      'Participle adjectives take regular adjective endings: <i>ein weinend<b>es</b> Kind, mit gekocht<b>en</b> Kartoffeln</i>.',
      'Partizip I is also used as an adverb: <i>Er kam <b>lachend</b> ins Zimmer.</i>',
      'Many participles have become normal adjectives: <i>spannend, dringend, entspannt, verheiratet, geschlossen</i>.',
      'Participles can be nouns too: <i>der/die Reisende</i> (traveller), <i>der/die Angestellte</i> (employee), <i>die Studierenden</i> (students, gender-neutral).',
    ],
    examples: [
      ['Vorsicht vor dem bellenden Hund!', 'Beware of the barking dog!'],
      ['Wir haben ein frisch gestrichenes Zimmer.', 'We have a freshly painted room.'],
      ['Die steigenden Mieten sind ein großes Problem.', 'Rising rents are a big problem.'],
      ['Alle Reisenden müssen aussteigen.', 'All passengers must get off.'],
    ],
    quiz: [
      { type: 'fill', q: 'Das Kind, das weint → das ___ Kind', answer: 'weinende', explain: 'Active, simultaneous → Partizip I + -e: weinende.' },
      { type: 'fill', q: 'Das Auto, das repariert wurde → das ___ Auto', answer: 'reparierte', explain: 'Passive, completed → Partizip II + -e: reparierte.' },
      { type: 'mc', q: '„die gestiegenen Preise“ means…', options: ['prices that are rising', 'prices that have risen'], answer: 1, explain: 'Partizip II of an intransitive verb = completed: have risen.' },
    ],
  },
  {
    id: 'adjectival-nouns', icon: '🧑‍🤝‍🧑', title: 'Nouns from adjectives and participles',
    intro: 'Adjectives and participles can become nouns (capitalised). They <b>keep adjective endings</b> — so the form changes with the article, gender and case. This is also how German forms many gender-neutral words.',
    tables: [
      { cap: 'der/die Deutsche, der/die Angestellte', head: ['Case', 'with der/die', 'with ein/eine', 'Plural with die', 'Plural no article'], rows: [
        ['Nominative', 'der Deutsch<b>e</b> / die Deutsch<b>e</b>', 'ein Deutsch<b>er</b> / eine Deutsch<b>e</b>', 'die Deutsch<b>en</b>', 'Deutsch<b>e</b>'],
        ['Accusative', 'den Deutsch<b>en</b> / die Deutsch<b>e</b>', 'einen Deutsch<b>en</b> / eine Deutsch<b>e</b>', 'die Deutsch<b>en</b>', 'Deutsch<b>e</b>'],
        ['Dative', 'dem / der Deutsch<b>en</b>', 'einem / einer Deutsch<b>en</b>', 'den Deutsch<b>en</b>', 'Deutsch<b>en</b>'],
        ['Genitive', 'des / der Deutsch<b>en</b>', 'eines / einer Deutsch<b>en</b>', 'der Deutsch<b>en</b>', 'Deutsch<b>er</b>'],
      ] },
      { cap: 'Common examples', head: ['Masculine', 'Feminine', 'Plural', 'Meaning'], rows: [
        ['der Erwachsene', 'die Erwachsene', 'die Erwachsenen', 'adult'], ['der Bekannte', 'die Bekannte', 'die Bekannten', 'acquaintance'], ['der Verwandte', 'die Verwandte', 'die Verwandten', 'relative'],
        ['der Arbeitslose', 'die Arbeitslose', 'die Arbeitslosen', 'unemployed person'], ['der Vorsitzende', 'die Vorsitzende', 'die Vorsitzenden', 'chair(person)'], ['der Studierende', 'die Studierende', 'die Studierenden', 'student (neutral)'],
        ['das Gute, das Neue, das Wichtigste', '', '', 'abstract neuter: the good thing, what’s new, the most important thing'],
      ] },
    ],
    points: [
      'Same rules as adjective endings: <i>der Angestellt<b>e</b></i> but <i>ein Angestellt<b>er</b></i>. Exception: <b>der Beamte</b> (fem. die Beamtin is a normal noun).',
      'After <b>etwas, nichts, viel, wenig</b>: neuter strong ending → <i>etwas Schön<b>es</b>, nichts Besonder<b>es</b>, viel Neu<b>es</b></i>. After <b>alles</b>: weak → <i>alles Gut<b>e</b></i>.',
      'Plural participle nouns (<i>die Studierenden, die Lehrenden, die Mitarbeitenden</i>) are a common way to avoid male-only forms.',
    ],
    examples: [
      ['Mein Mann ist Deutscher, ich bin Österreicherin.', 'My husband is German, I am Austrian.'],
      ['Wir haben viele Verwandte in Polen.', 'We have lots of relatives in Poland.'],
      ['Gibt es etwas Neues?', 'Is there anything new?'],
      ['Das Wichtigste ist die Gesundheit.', 'The most important thing is health.'],
    ],
    quiz: [
      { type: 'fill', q: 'Er ist ein Bekannt___ von mir.', answer: 'er', explain: 'ein + masculine nominative → strong -er: ein Bekannter.' },
      { type: 'fill', q: 'Ich habe nichts Besonder___ gemacht.', answer: 'es', explain: 'nichts + neuter strong → Besonderes.' },
      { type: 'mc', q: 'Die Firma hat 200 ___.', options: ['Angestellte', 'Angestellten', 'Angestellter'], answer: 0, explain: 'Plural without article → strong -e: 200 Angestellte.' },
    ],
  },
  {
    id: 'word-order-middle', icon: '🧱', title: 'Word order in the middle field (TeKaMoLo, nicht, objects)',
    intro: 'Between the verb in position 2 and the end of the sentence is the <b>middle field</b>. Its order follows clear tendencies.',
    tables: [
      { cap: 'Objects', head: ['Rule', 'Example'], rows: [
        ['two nouns: dative before accusative', 'Ich gebe <b>dem Kind</b> <b>den Ball</b>.'],
        ['two pronouns: accusative before dative', 'Ich gebe <b>ihn</b> <b>ihm</b>.'],
        ['pronoun before noun (whatever the case)', 'Ich gebe <b>ihn</b> dem Kind. / Ich gebe <b>ihm</b> den Ball.'],
        ['pronouns right after the verb (or subject)', 'Gestern hat <b>ihn</b> der Lehrer gelobt.'],
      ] },
      { cap: 'Adverbials: TeKaMoLo', head: ['Te(mporal)', 'Ka(usal)', 'Mo(dal)', 'Lo(kal)'], rows: [
        ['wann?', 'warum?', 'wie?', 'wo/wohin?'],
        ['heute', 'wegen des Staus', 'mit dem Fahrrad', 'zur Arbeit'],
        ['→ Ich fahre <b>heute</b> <b>wegen des Staus</b> <b>mit dem Fahrrad</b> <b>zur Arbeit</b>.', '', '', ''],
      ] },
      { cap: 'Position of nicht', head: ['Negating…', 'nicht goes…', 'Example'], rows: [
        ['the whole sentence', 'as late as possible, but before the 2nd verb part', 'Ich habe ihn gestern <b>nicht</b> gesehen.'],
        ['verbs with a fixed complement', 'before the complement', 'Ich spiele <b>nicht</b> Klavier. Er fährt <b>nicht</b> Auto.'],
        ['adjective, place, prepositional object', 'directly before it', 'Er wohnt <b>nicht</b> in Berlin. Ich warte <b>nicht</b> auf dich.'],
        ['one specific word (contrast)', 'directly before it', 'Ich habe <b>nicht</b> ihn gesehen, sondern sie.'],
      ] },
    ],
    points: [
      'TeKaMoLo is a tendency, not a law: new or important information tends to move to the end.',
      'Any element can go to position 1 for emphasis: <i><b>Den Film</b> habe ich schon gesehen.</i>',
      'Definite noun objects usually come before nicht; indefinite ones are negated with kein.',
    ],
    examples: [
      ['Ich habe meiner Schwester gestern ein Buch geschenkt.', 'I gave my sister a book yesterday.'],
      ['Er ist am Montag wegen einer Erkältung nicht zur Arbeit gegangen.', 'On Monday he didn’t go to work because of a cold.'],
      ['Kannst du es mir morgen zeigen?', 'Can you show it to me tomorrow?'],
    ],
    quiz: [
      { type: 'mc', q: 'Which is the most natural order?', options: ['Ich zeige das Foto meiner Mutter.', 'Ich zeige meiner Mutter das Foto.'], answer: 1, explain: 'Two nouns: dative (meiner Mutter) before accusative (das Foto).' },
      { type: 'mc', q: 'Which is correct?', options: ['Ich gebe ihm es.', 'Ich gebe es ihm.'], answer: 1, explain: 'Two pronouns: accusative before dative.' },
      { type: 'order', answer: 'Ich fahre morgen mit dem Zug nach Wien', explain: 'TeKaMoLo: time (morgen) – manner (mit dem Zug) – place (nach Wien).' },
      { type: 'mc', q: 'Where does nicht go? „Ich habe das Buch ___ gelesen ___.“', options: ['before gelesen', 'after gelesen'], answer: 0, explain: 'nicht goes before the second verb part: Ich habe das Buch nicht gelesen.' },
    ],
  },
  {
    id: 'advanced-conjunctions', icon: '🧠', title: 'Subordinating conjunctions: obwohl, falls, sodass, indem, als ob…',
    intro: 'These conjunctions express concession, condition, consequence, means and comparison. All send the verb to the end.',
    tables: [
      { cap: 'Meaning and use', head: ['Conjunction', 'Meaning', 'Example'], rows: [
        ['<b>obwohl / obgleich</b>', 'although', 'Ich gehe raus, obwohl es regnet.'],
        ['<b>falls / sofern</b>', 'in case / provided that', 'Falls du Hilfe brauchst, ruf mich an.'],
        ['<b>sodass / so …, dass</b>', 'so that (result)', 'Es regnete stark, sodass das Spiel ausfiel.'],
        ['<b>indem</b>', 'by (doing)', 'Man lernt eine Sprache, indem man viel spricht.'],
        ['<b>dadurch, dass</b>', 'by the fact that', 'Dadurch, dass er viel übt, wird er besser.'],
        ['<b>als ob / als wenn</b> + Konj. II', 'as if', 'Er tut so, als ob er krank wäre.'],
        ['<b>(an)statt dass</b>', 'instead of', 'Anstatt dass er hilft, schaut er zu.'],
        ['<b>ohne dass</b>', 'without', 'Sie ging, ohne dass jemand es merkte.'],
        ['<b>je nachdem, ob/wie</b>', 'depending on', 'Je nachdem, wie das Wetter ist, gehen wir wandern.'],
        ['<b>wohingegen / während</b>', 'whereas', 'Er ist ruhig, während seine Frau sehr lebhaft ist.'],
      ] },
      { cap: 'Same meaning, different structure', head: ['Subordinating (verb end)', 'Adverb (verb 2nd)', 'Preposition (noun)'], rows: [
        ['weil es regnet', 'es regnet, <b>deshalb</b> …', '<b>wegen</b> des Regens'], ['obwohl es regnet', 'es regnet, <b>trotzdem</b> …', '<b>trotz</b> des Regens'], ['wenn es regnet', '—', '<b>bei</b> Regen'], ['damit er lernt', '—', '<b>zum</b> Lernen / <b>für</b> das Lernen'],
      ] },
    ],
    points: [
      'Adverbs like <b>deshalb, deswegen, daher, trotzdem, sonst, dann, außerdem</b> occupy position 1 and the verb follows immediately: <i>Es regnet, <b>trotzdem gehe</b> ich raus.</i>',
      '<b>als ob</b> takes Konjunktiv II. Short form without ob: verb directly after als — <i>Er tut so, <b>als wäre</b> er krank.</i>',
      '<b>indem</b> answers “how?” (by doing): <i>Wie spart man Geld? – Indem man weniger ausgibt.</i>',
    ],
    examples: [
      ['Obwohl er wenig Zeit hatte, half er mir.', 'Although he had little time, he helped me.'],
      ['Sie sah aus, als hätte sie nicht geschlafen.', 'She looked as if she hadn’t slept.'],
      ['Er sprach so leise, dass niemand ihn verstand.', 'He spoke so quietly that nobody understood him.'],
      ['Ich habe abgenommen, indem ich jeden Tag Rad gefahren bin.', 'I lost weight by cycling every day.'],
    ],
    quiz: [
      { type: 'mc', q: 'Es ist kalt, ___ gehe ich spazieren.', options: ['obwohl', 'trotzdem', 'trotz'], answer: 1, explain: 'Verb right after → adverb trotzdem (position 1).' },
      { type: 'mc', q: 'Er tut so, als ___ er alles wüsste.', options: ['ob', 'wenn', 'dass'], answer: 0, explain: 'als ob + Konjunktiv II.' },
      { type: 'fill', q: 'Man verbessert sein Deutsch, ___ man viel liest. (by)', answer: 'indem', explain: 'indem = by (doing).' },
      { type: 'mc', q: '___ es morgen regnet, fällt das Picknick aus. (in case)', options: ['Falls', 'Obwohl', 'Indem'], answer: 0, explain: 'falls = in case.' },
    ],
  },
  {
    id: 'modal-particles', icon: '💬', title: 'Modal particles: doch, ja, mal, eben, halt, wohl',
    intro: 'Modal particles are small words that do not change the facts but add <b>tone and attitude</b>. They are typical of spoken German and stand in the middle field, usually right after pronouns.',
    tables: [
      { cap: 'Most frequent particles', head: ['Particle', 'Effect', 'Example'], rows: [
        ['<b>doch</b>', 'softens a request; reminds of shared knowledge; expresses surprise', 'Komm <b>doch</b> mit! Das weißt du <b>doch</b>!'],
        ['<b>mal</b>', 'makes a request casual', 'Kannst du <b>mal</b> kommen?'],
        ['<b>ja</b>', 'known fact; surprise', 'Du weißt <b>ja</b>, wie er ist. Das ist <b>ja</b> toll!'],
        ['<b>eben / halt</b>', 'that’s how it is (resignation)', 'Das ist <b>eben</b> so. Dann gehen wir <b>halt</b> zu Fuß.'],
        ['<b>wohl</b>', 'assumption', 'Er ist <b>wohl</b> krank.'],
        ['<b>denn</b>', 'friendly/curious in questions', 'Was machst du <b>denn</b> hier?'],
        ['<b>schon</b>', 'reassurance; concession', 'Das wird <b>schon</b> klappen. Das ist <b>schon</b> gut, aber…'],
        ['<b>eigentlich</b>', 'by the way, actually (in questions)', 'Wie alt bist du <b>eigentlich</b>?'],
      ] },
    ],
    points: [
      'Particles are unstressed. Stressed, many of them have another meaning (<i>DOCH</i> = yes, contradicting a negative).',
      'They can be combined: <i>Komm doch mal vorbei!</i> (doch mal is a very common, warm invitation).',
      'Never use them in position 1.',
    ],
    examples: [
      ['Setz dich doch!', 'Do sit down!'],
      ['Wo warst du denn so lange?', 'Where on earth were you for so long?'],
      ['Ich kann es halt nicht ändern.', 'Well, I just can’t change it.'],
      ['Das habe ich dir ja gesagt.', 'I told you so (as you know).'],
    ],
    quiz: [
      { type: 'mc', q: 'Friendly invitation: „Komm ___ mal vorbei!“', options: ['doch', 'denn', 'wohl'], answer: 0, explain: 'doch mal makes an invitation warm and encouraging.' },
      { type: 'mc', q: 'Curious question: „Was ist ___ los?“', options: ['halt', 'denn', 'eben'], answer: 1, explain: 'denn in questions = interested, friendly.' },
      { type: 'mc', q: '„Der Bus ist weg. Dann laufen wir ___.“', options: ['halt', 'ja', 'denn'], answer: 0, explain: 'halt/eben = resignation: well, then we’ll just walk.' },
    ],
  },
  {
    id: 'futur-2', icon: '🔮', title: 'Futur II and assumptions about the past',
    intro: '<b>Futur II</b> (wird + participle + haben/sein) is rarely used for the future. Its main job is an <b>assumption about something completed</b>.',
    tables: [
      { cap: 'Forms', head: ['Use', 'Form', 'Example'], rows: [
        ['completed by a future time', 'werden + participle + haben/sein', 'Bis Freitag <b>werde</b> ich das Buch <b>gelesen haben</b>.'],
        ['assumption about the past', 'werden + participle + haben/sein (+ wohl)', 'Er <b>wird</b> den Zug wohl <b>verpasst haben</b>.'],
        ['assumption about the present (Futur I)', 'werden + infinitive (+ wohl)', 'Er <b>wird</b> wohl im Stau <b>stehen</b>.'],
      ] },
    ],
    points: [
      'Often with <b>wohl, sicher, bestimmt, wahrscheinlich</b>.',
      'In speech, the Perfekt + adverb is usually enough: <i>Er hat den Zug wohl verpasst.</i>',
      'Subjective modal verbs can also express assumption (see C1): <i>Er <b>dürfte</b> den Zug verpasst haben.</i>',
    ],
    examples: [
      ['Sie wird die Nachricht schon bekommen haben.', 'She will have got the message by now.'],
      ['In zehn Jahren werden wir das Haus abbezahlt haben.', 'In ten years we will have paid off the house.'],
      ['Wo ist Tom? – Er wird wohl verschlafen haben.', 'Where’s Tom? – He’s probably overslept.'],
    ],
    quiz: [
      { type: 'mc', q: 'Assumption: “He has probably forgotten it.”', options: ['Er wird es wohl vergessen.', 'Er wird es wohl vergessen haben.'], answer: 1, explain: 'Completed action → Futur II: vergessen haben.' },
      { type: 'fill', q: 'Bis morgen werde ich den Bericht geschrieben ___.', answer: 'haben', explain: 'Futur II: werde + geschrieben + haben.' },
      { type: 'fill', q: 'Sie wird wohl schon nach Hause gegangen ___.', answer: 'sein', explain: 'gehen takes sein → gegangen sein.' },
    ],
  },
  {
    id: 'prefix-verbs', icon: '🔀', title: 'Separable, inseparable and two-way prefixes',
    intro: 'Some prefixes can be separable or inseparable — with <b>different meanings</b>. The stress tells you: stressed prefix = separable.',
    tables: [
      { cap: 'Prefix types', head: ['Type', 'Prefixes', 'Perfekt'], rows: [
        ['always separable (stressed)', 'ab-, an-, auf-, aus-, bei-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, los-, fest-', 'ab<b>ge</b>holt, an<b>ge</b>rufen'],
        ['never separable (unstressed)', 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer-', 'bekommen, verstanden (no ge-)'],
        ['both (meaning changes)', 'durch-, über-, um-, unter-, wieder-, wider-', 'see below'],
      ] },
      { cap: 'Same verb, two meanings', head: ['Separable (literal)', 'Inseparable (figurative)'], rows: [
        ['<b>ÜBER</b>setzen: Der Fährmann setzt uns über. (ferry across)', 'über<b>SET</b>zen: Ich übersetze den Text. (translate)'],
        ['<b>UM</b>fahren: Er fährt das Schild um. (knock down)', 'um<b>FAH</b>ren: Wir umfahren den Stau. (drive around)'],
        ['<b>WIE</b>derholen: Ich hole das Buch wieder. (fetch back)', 'wieder<b>HO</b>len: Bitte wiederholen Sie! (repeat)'],
        ['<b>UN</b>terstellen: Wir stellen uns unter. (take shelter)', 'unter<b>STEL</b>len: Er unterstellt mir Lügen. (insinuate)'],
        ['<b>DURCH</b>schauen: Ich schaue durch das Fenster durch. (look through)', 'durch<b>SCHAU</b>en: Ich durchschaue dich! (see through you)'],
      ] },
    ],
    points: [
      'Inseparable form: participle without ge- (übersetzt, umfahren, wiederholt); zu-infinitive: zu übersetzen.',
      'Separable form: participle with ge- inside (übergesetzt, umgefahren); zu-infinitive: umzufahren.',
      'Rule of thumb: separable = concrete/spatial meaning; inseparable = abstract meaning.',
    ],
    examples: [
      ['Kannst du mir diesen Brief übersetzen?', 'Can you translate this letter for me?'],
      ['Der LKW hat den Baum umgefahren.', 'The lorry knocked down the tree.'],
      ['Wir haben die Stadt umfahren.', 'We drove around the city.'],
    ],
    quiz: [
      { type: 'mc', q: 'Perfekt of übersetzen (translate)?', options: ['übergesetzt', 'übersetzt'], answer: 1, explain: 'translate = inseparable → übersetzt (no ge-).' },
      { type: 'mc', q: 'Bitte ___ Sie den Satz!', options: ['holen … wieder', 'wiederholen'], answer: 1, explain: 'repeat = inseparable wiederholen.' },
      { type: 'fill', q: 'Ich habe vergessen, den Termin ___. (absagen)', answer: 'abzusagen', explain: 'ab- is separable → abzusagen.' },
    ],
  },
  {
    id: 'genitive-prepositions', icon: '📑', title: 'More prepositions with the genitive',
    intro: 'Formal and written German uses many genitive prepositions. Most come from nouns or adjectives and are typical of reports, letters and official texts.',
    tables: [
      { cap: 'Genitive prepositions (B2)', head: ['Preposition', 'Meaning', 'Example'], rows: [
        ['<b>aufgrund</b>', 'due to', 'aufgrund des Wetters'], ['<b>infolge</b>', 'as a result of', 'infolge eines Unfalls'], ['<b>mithilfe</b>', 'with the help of', 'mithilfe eines Wörterbuchs'],
        ['<b>anstelle</b>', 'instead of', 'anstelle des Chefs'], ['<b>innerhalb / außerhalb</b>', 'within / outside', 'innerhalb eines Monats, außerhalb der Stadt'], ['<b>oberhalb / unterhalb</b>', 'above / below', 'oberhalb des Dorfes'],
        ['<b>bezüglich</b>', 'regarding', 'bezüglich Ihrer Anfrage'], ['<b>angesichts</b>', 'in view of', 'angesichts der Lage'], ['<b>zugunsten</b>', 'in favour of', 'zugunsten der Kinder'],
        ['<b>diesseits / jenseits</b>', 'this side / beyond', 'jenseits der Grenze'], ['<b>laut</b> (also + Dat.)', 'according to', 'laut des Berichts / laut Bericht'], ['<b>dank</b> (also + Dat.)', 'thanks to', 'dank seiner Hilfe'],
      ] },
    ],
    points: [
      'If no article or adjective shows the genitive in the plural, use <b>von</b>: <i>innerhalb <b>von</b> drei Tagen</i>.',
      'In speech, <b>wegen, trotz, statt, dank, laut</b> are often used with the dative — accepted in everyday language but not in formal writing.',
      'Some follow the noun: <i>der Umwelt <b>zuliebe</b></i> (dative), <i>des Geldes <b>wegen</b></i> (elevated).',
    ],
    examples: [
      ['Aufgrund technischer Probleme fällt der Zug aus.', 'Due to technical problems the train is cancelled.'],
      ['Bezüglich Ihrer E-Mail möchte ich Folgendes sagen.', 'Regarding your email, I would like to say the following.'],
      ['Innerhalb von zwei Wochen erhalten Sie eine Antwort.', 'You will receive an answer within two weeks.'],
    ],
    quiz: [
      { type: 'fill', q: '___ des Streiks fahren keine Busse. (due to)', answer: 'Aufgrund', explain: 'aufgrund + genitive = due to.' },
      { type: 'mc', q: 'Wir antworten innerhalb ___ drei Tagen.', options: ['von', 'der', 'des'], answer: 0, explain: 'Plural without an article → innerhalb von + dative.' },
      { type: 'mc', q: 'Mithilfe ___ App lernt er Vokabeln.', options: ['die', 'der', 'den'], answer: 1, explain: 'Genitive feminine → der App.' },
    ],
  },
];
