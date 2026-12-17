/* C2 grammar reference. */
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.C2 = [
  {
    id: 'konjunktiv-nuances', icon: '🎼', title: 'Konjunktiv nuances: optative, instructions, concession',
    intro: 'At C2 the Konjunktiv appears in fixed and elevated uses that go beyond indirect speech and hypotheses.',
    tables: [
      { cap: 'Konjunktiv I outside indirect speech', head: ['Use', 'Example', 'Meaning'], rows: [
        ['wish / toast (optative)', '<b>Es lebe</b> die Freiheit! <b>Gott sei Dank!</b> <b>Lang lebe</b> der König!', 'Long live … / Thank God'],
        ['instructions (recipes, maths)', '<b>Man nehme</b> 200 g Mehl. <b>Gegeben sei</b> ein Dreieck ABC.', 'Take … / Let there be …'],
        ['concession (fixed)', '<b>Wie dem auch sei</b>, … <b>Es sei denn</b>, …', 'Be that as it may / unless'],
        ['“let us” (formal)', '<b>Seien</b> wir ehrlich.', 'Let’s be honest.'],
      ] },
      { cap: 'Konjunktiv II in elevated or fixed use', head: ['Use', 'Example', 'Meaning'], rows: [
        ['irrealis comparison', 'Er sprach, <b>als wäre</b> nichts geschehen.', 'as if nothing had happened'],
        ['almost happened', 'Fast <b>wäre</b> es zu einem Unfall <b>gekommen</b>.', 'there was nearly an accident'],
        ['conclusion / summary', 'Damit <b>wären</b> wir am Ende. Das <b>hätten</b> wir!', 'That brings us to the end. There we go!'],
        ['cautious statement', 'Ich <b>würde</b> sagen, … <b>Wäre</b> das alles?', 'I’d say … Will that be all?'],
        ['irrealis consecutive', 'Er ist zu müde, <b>als dass</b> er arbeiten <b>könnte</b>.', 'too tired to work'],
        ['old strong forms (written)', 'ich <b>stünde, hülfe, begönne, gewönne, empföhle</b>', 'stehen, helfen, beginnen, gewinnen, empfehlen'],
      ] },
    ],
    points: [
      '<b>es sei denn</b> (unless) is followed by main-clause word order or a dass-clause: <i>Ich komme, es sei denn, es regnet.</i>',
      '<b>zu … als dass</b> + Konjunktiv II expresses an unreal consequence: <i>Die Zeit ist zu knapp, als dass wir alles schaffen könnten.</i>',
      'Old Konjunktiv II forms like <i>stünde, hülfe</i> are found in literature and journalism; in speech würde + infinitive is normal.',
    ],
    examples: [
      ['Man nehme drei Eier und schlage sie schaumig.', 'Take three eggs and beat them until fluffy.'],
      ['Wie dem auch sei, wir müssen eine Lösung finden.', 'Be that as it may, we have to find a solution.'],
      ['Ich bin morgen im Büro, es sei denn, ich werde krank.', 'I’ll be at the office tomorrow, unless I get ill.'],
      ['Das Problem ist zu komplex, als dass man es schnell lösen könnte.', 'The problem is too complex to be solved quickly.'],
    ],
    quiz: [
      { type: 'fill', q: 'Man ___ 500 ml Milch und erhitze sie langsam. (nehmen)', answer: 'nehme', explain: 'Instruction: Konjunktiv I man nehme.' },
      { type: 'mc', q: 'Wir fahren morgen, es sei ___, das Wetter ist schlecht.', options: ['denn', 'dann', 'dass'], answer: 0, explain: 'es sei denn = unless.' },
      { type: 'mc', q: 'Er ist zu stolz, als dass er um Hilfe ___.', options: ['bittet', 'bäte', 'gebeten hat'], answer: 1, explain: 'zu … als dass + Konjunktiv II (bäte, or: bitten würde).' },
    ],
  },
  {
    id: 'information-structure', icon: '🎯', title: 'Information structure: Vorfeld, Nachfeld, emphasis',
    intro: 'German word order is flexible beyond the verb positions. Native-like German uses the <b>Vorfeld</b> (position 1) and the <b>Nachfeld</b> (after the final verb) to control focus, contrast and cohesion.',
    tables: [
      { cap: 'The topological model', head: ['Vorfeld', 'Left bracket', 'Mittelfeld', 'Right bracket', 'Nachfeld'], rows: [
        ['Gestern', 'hat', 'mir der Chef das Projekt', 'erklärt', '—'],
        ['Den Bericht', 'habe', 'ich noch nicht', 'gelesen', '— (contrast topic)'],
        ['Ich', 'habe', 'mich', 'gefreut', '<b>über deinen Besuch</b>. (Ausklammerung)'],
        ['—', 'Hast', 'du ihn', 'gesehen', ', <b>den neuen Kollegen</b>? (right dislocation)'],
      ] },
      { cap: 'Devices for emphasis', head: ['Device', 'Example', 'Effect'], rows: [
        ['Topicalisation', '<b>Geld</b> hat er genug, <b>Zeit</b> nicht.', 'contrast'],
        ['Split topicalisation', '<b>Bücher</b> hat er keine gelesen.', 'focus on the noun'],
        ['Ausklammerung', 'Er hat lange gewartet <b>auf eine Antwort</b>.', 'lighter middle field, end focus'],
        ['Cleft-like structure', '<b>Was</b> mich stört, <b>ist</b> der Lärm.', 'highlights “the noise”'],
        ['Left dislocation (spoken)', '<b>Der Peter</b>, <b>der</b> kommt heute nicht.', 'topic first, pronoun resumes'],
        ['Verb-first statements (narrative)', '<b>Kommt</b> ein Mann in eine Bar …', 'jokes, lively narration'],
      ] },
    ],
    points: [
      'The Vorfeld connects to the previous sentence (known information); the end of the Mittelfeld carries <b>new</b> information.',
      'Comparisons with <b>als/wie</b> and long prepositional phrases are usually moved into the Nachfeld: <i>Er ist schneller gelaufen <b>als ich</b>.</i>',
      'Relative clauses and infinitive clauses are typically placed after the right bracket: <i>Ich habe den Mann gesehen, <b>der …</b></i>',
      'Only <b>one</b> constituent fits into the Vorfeld (rare exceptions in speech).',
    ],
    examples: [
      ['Gelesen habe ich das Buch, verstanden habe ich es nicht.', 'I did read the book — understand it, I did not.'],
      ['Was wir brauchen, ist mehr Zeit.', 'What we need is more time.'],
      ['Ich habe nie etwas anderes gemacht als Musik.', 'I’ve never done anything other than music.'],
    ],
    quiz: [
      { type: 'mc', q: 'Which sentence puts contrastive focus on “Kaffee”?', options: ['Ich trinke keinen Kaffee, aber Tee.', 'Kaffee trinke ich nicht, Tee schon.'], answer: 1, explain: 'Topicalisation of Kaffee to the Vorfeld creates contrast.' },
      { type: 'order', answer: 'Was mich wirklich stört ist der Lärm', q: 'Build: “What really bothers me is the noise.” (ignore the comma)', explain: 'Pseudo-cleft: Was-clause in the Vorfeld, then ist + focus.' },
      { type: 'mc', q: 'Most natural with Ausklammerung:', options: ['Er ist schneller als ich gelaufen.', 'Er ist schneller gelaufen als ich.'], answer: 1, explain: 'Comparative phrases with als are normally placed in the Nachfeld.' },
    ],
  },
  {
    id: 'genitive-objects', icon: '🏺', title: 'Genitive objects, dative -e and other elevated forms',
    intro: 'Some verbs and adjectives take a <b>genitive object</b> — a hallmark of formal and literary style. Old case endings also survive in fixed phrases.',
    tables: [
      { cap: 'Verbs with a genitive object', head: ['Verb', 'Example', 'Meaning'], rows: [
        ['<b>gedenken</b>', 'Wir gedenken <b>der Opfer</b>.', 'commemorate'],
        ['<b>bedürfen</b>', 'Das bedarf <b>einer Erklärung</b>.', 'require'],
        ['<b>sich erinnern</b> (elevated)', 'Ich erinnere mich <b>dessen</b> nicht.', 'remember (normally: an + Acc.)'],
        ['<b>sich enthalten</b>', 'Er enthielt sich <b>der Stimme</b>.', 'abstain'],
        ['<b>sich bedienen</b>', 'Sie bediente sich <b>eines Tricks</b>.', 'make use of'],
        ['<b>sich rühmen</b>', 'Er rühmt sich <b>seines Erfolgs</b>.', 'boast of'],
        ['<b>jemanden anklagen / beschuldigen</b>', 'Man beschuldigte ihn <b>des Diebstahls</b>.', 'accuse of'],
        ['<b>sich vergewissern</b>', 'Vergewissern Sie sich <b>der Richtigkeit</b>.', 'make sure of'],
      ] },
      { cap: 'Adjectives with the genitive', head: ['Adjective', 'Example'], rows: [
        ['bewusst', 'Ich bin mir <b>des Risikos</b> bewusst.'], ['sicher', 'Sie ist sich <b>ihrer Sache</b> sicher.'], ['würdig', 'Das ist <b>seiner</b> nicht würdig.'], ['schuldig', 'Er ist <b>des Mordes</b> schuldig.'], ['müde / satt (elevated)', 'Ich bin <b>des Wartens</b> müde.'],
      ] },
      { cap: 'Fossilised case endings', head: ['Form', 'Example'], rows: [
        ['dative -e', 'zu Haus<b>e</b>, im Grund<b>e</b>, im Sinn<b>e</b>, auf dem Land<b>e</b>, zu Tag<b>e</b>'],
        ['adverbial genitive', 'eines Tag<b>es</b>, letzten Endes, meines Erachtens, guten Mutes, unverrichteter Dinge'],
        ['genitive before the noun', 'des Rätsels Lösung, Goethes Faust, der Liebe Leid'],
      ] },
    ],
    points: [
      'In modern use, many genitive objects are replaced by prepositions: <i>sich erinnern <b>an</b>, anklagen <b>wegen</b></i>.',
      'The genitive pronoun forms are: <b>meiner, deiner, seiner, ihrer, unser, euer, ihrer</b> — <i>Gedenkt <b>meiner</b>!</i>',
      'Use these forms in formal writing and speeches; in conversation they sound literary.',
    ],
    examples: [
      ['Die Stadt gedachte der Opfer des Krieges.', 'The city commemorated the victims of the war.'],
      ['Dieser Vorschlag bedarf einer gründlichen Prüfung.', 'This proposal requires thorough examination.'],
      ['Meines Erachtens ist das ein Fehler.', 'In my opinion, that is a mistake.'],
    ],
    quiz: [
      { type: 'fill', q: 'Das bedarf ___ weiteren Diskussion. (die Diskussion)', answer: 'einer', explain: 'bedürfen + genitive; feminine → einer.' },
      { type: 'mc', q: 'Er wurde ___ Betrugs angeklagt.', options: ['des', 'dem', 'den'], answer: 0, explain: 'anklagen + genitive of the charge: des Betrugs.' },
      { type: 'mc', q: 'Ich bin mir ___ Verantwortung bewusst.', options: ['meine', 'meiner', 'meinem'], answer: 1, explain: 'bewusst + genitive: meiner Verantwortung.' },
    ],
  },
  {
    id: 'verb-variants', icon: '🔁', title: 'Verbs with two conjugations and meanings',
    intro: 'Some verbs have a <b>strong</b> (irregular) and a <b>weak</b> (regular) form — usually intransitive vs transitive, or with different meanings.',
    tables: [
      { cap: 'Strong vs weak', head: ['Verb', 'Strong (meaning)', 'Weak (meaning)'], rows: [
        ['hängen', 'hing – gehangen: be hanging (Wo?)', 'hängte – gehängt: hang something (Wohin?)'],
        ['erschrecken', 'erschrak – ist erschrocken: be frightened', 'erschreckte – hat erschreckt: frighten someone'],
        ['schaffen', 'schuf – geschaffen: create', 'schaffte – geschafft: manage, achieve'],
        ['bewegen', 'bewog – bewogen: induce, persuade', 'bewegte – bewegt: move'],
        ['senden', 'sandte – gesandt: send (letter, person; elevated)', 'sendete – gesendet: broadcast; send (technical)'],
        ['wenden', 'wandte – gewandt: turn (to someone), sich wenden an', 'wendete – gewendet: turn over, U-turn'],
        ['schleifen', 'schliff – geschliffen: sharpen, grind', 'schleifte – geschleift: drag'],
        ['wiegen', 'wog – gewogen: weigh', 'wiegte – gewiegt: rock (a baby)'],
        ['löschen / erlöschen', 'erlosch – ist erloschen: go out (fire)', 'löschte – gelöscht: put out, delete'],
        ['stecken', 'stak – gesteckt (rare): be stuck', 'steckte – gesteckt: put/insert; be (in)'],
      ] },
    ],
    points: [
      'Pattern: intransitive (no object) → often strong; transitive/causative → weak: <i>Das Bild <b>hing</b> an der Wand.</i> vs <i>Ich <b>hängte</b> das Bild an die Wand.</i>',
      'Similar causative pairs with different verbs: <b>liegen/legen, sitzen/setzen, stehen/stellen, sinken/senken, fallen/fällen, trinken/tränken</b>.',
      'Modern usage often prefers the weak form of senden/wenden; both are correct.',
    ],
    examples: [
      ['Michelangelo schuf die Statue des David.', 'Michelangelo created the statue of David.'],
      ['Wir haben es gerade noch geschafft.', 'We only just made it.'],
      ['Ich bin furchtbar erschrocken.', 'I got a terrible fright.'],
      ['Er wandte sich an den Direktor.', 'He turned to the director.'],
    ],
    quiz: [
      { type: 'mc', q: 'Der Mantel ___ an der Garderobe.', options: ['hing', 'hängte'], answer: 0, explain: 'Location, intransitive → strong: hing.' },
      { type: 'mc', q: 'Das Gewitter hat das Kind ___.', options: ['erschrocken', 'erschreckt'], answer: 1, explain: 'Transitive (frighten someone) → weak: hat erschreckt.' },
      { type: 'fill', q: 'Gott ___ die Welt in sieben Tagen. (schaffen, create, Präteritum)', answer: 'schuf', explain: 'schaffen = create → strong: schuf.' },
    ],
  },
  {
    id: 'plural-traps', icon: '🪤', title: 'Plural traps and foreign plurals',
    intro: 'Some nouns have <b>two plurals with different meanings</b>, and many foreign words keep Latin, Greek or Italian plurals.',
    tables: [
      { cap: 'Two plurals, two meanings', head: ['Singular', 'Plural 1', 'Plural 2'], rows: [
        ['die Bank', 'die B<b>ä</b>nke (benches)', 'die Bank<b>en</b> (banks)'],
        ['das Wort', 'die W<b>ö</b>rter (single words)', 'die Wort<b>e</b> (connected words, speech)'],
        ['die Mutter', 'die M<b>ü</b>tter (mothers)', 'die Mutter<b>n</b> (nuts – for bolts)'],
        ['der Strauß', 'die Str<b>äu</b>ße (bouquets)', 'die Strauß<b>e</b> (ostriches)'],
        ['das Band', 'die B<b>ä</b>nder (ribbons)', 'die Band<b>e</b> (bonds, ties)'],
        ['der Rat', 'die R<b>ä</b>te (councils, councillors)', 'die Ratschläge (pieces of advice)'],
        ['der Druck', 'die Druck<b>e</b> (prints)', 'die Dr<b>ü</b>cke (pressures, technical)'],
      ] },
      { cap: 'Foreign plurals', head: ['Ending', 'Singular → Plural', 'Singular → Plural'], rows: [
        ['-um → -en / -a', 'das Museum → die Muse<b>en</b>', 'das Praktikum → die Praktik<b>a</b>'],
        ['-a → -en', 'das Thema → die Them<b>en</b>', 'die Firma → die Firm<b>en</b>'],
        ['-us → -en / -i', 'der Rhythmus → die Rhythm<b>en</b>', 'der Kaktus → die Kakte<b>en</b>; der Modus → die Modi'],
        ['-um → -a', 'das Visum → die Vis<b>a</b> (or Visen)', 'das Datum → die Dat<b>en</b> (data/dates)'],
        ['-o → -i / -s', 'das Konto → die Kont<b>en</b> (Kontos)', 'das Tempo → die Temp<b>i</b> (music)'],
        ['-as / -is → -anten / -en', 'der Atlas → die Atl<b>anten</b>', 'die Basis → die Bas<b>en</b>'],
      ] },
    ],
    points: [
      '<b>Wörter</b> = individual words (a dictionary has many Wörter); <b>Worte</b> = meaningful words/speech (<i>Er fand keine Worte.</i>).',
      'Some nouns only exist in the plural (<i>die Ferien, die Kosten, die Leute, die Lebensmittel</i>), others only in the singular (<i>das Obst, das Gepäck, die Polizei</i>).',
      'Plural of abbreviations: <i>die PKWs, die CDs</i> (usually with -s).',
    ],
    examples: [
      ['Die Banken sind am Sonntag geschlossen.', 'The banks are closed on Sunday.'],
      ['Im Park stehen neue Bänke.', 'There are new benches in the park.'],
      ['Mit diesen Worten beendete er seine Rede.', 'With these words he ended his speech.'],
      ['Wir haben drei Praktika angeboten.', 'We offered three internships.'],
    ],
    quiz: [
      { type: 'mc', q: 'Er hat mir zum Abschied ein paar nette ___ gesagt.', options: ['Wörter', 'Worte'], answer: 1, explain: 'Meaningful words/speech → Worte.' },
      { type: 'fill', q: 'das Museum → die ___', answer: 'Museen', explain: '-um → -en: Museen.' },
      { type: 'mc', q: 'Ich habe Konten bei zwei verschiedenen ___.', options: ['Bänken', 'Banken'], answer: 1, explain: 'Financial institutions → Banken.' },
      { type: 'fill', q: 'das Thema → die ___', answer: 'Themen', explain: '-a → -en: Themen.' },
    ],
  },
  {
    id: 'register', icon: '🎩', title: 'Register: from bureaucratic to colloquial',
    intro: 'C2 means choosing the right <b>register</b>. The same content can be expressed in official, neutral or colloquial German — with different grammar.',
    tables: [
      { cap: 'One message, three registers', head: ['Official / written', 'Neutral', 'Colloquial (spoken)'], rows: [
        ['Eine Rückerstattung des Betrags ist nicht möglich.', 'Wir können den Betrag nicht zurückzahlen.', 'Das Geld kriegen Sie nicht zurück.'],
        ['Bei Nichtbeachtung erfolgt eine Anzeige.', 'Wenn Sie das nicht beachten, zeigen wir Sie an.', 'Wenn Sie sich nicht dran halten, gibt’s ’ne Anzeige.'],
        ['Die Antragstellung hat persönlich zu erfolgen.', 'Sie müssen den Antrag persönlich stellen.', 'Den Antrag musst du selber abgeben.'],
      ] },
      { cap: 'Typical features', head: ['Official', 'Colloquial'], rows: [
        ['nominal style, Funktionsverbgefüge, passive, Konjunktiv I', 'Perfekt for all past, Konjunktiv II with würde, modal particles'],
        ['genitive (wegen des …), long extended attributes', 'dative instead of genitive (wegen dem …), von + dative'],
        ['erfolgen, erhalten, beziehungsweise, sofern, seitens', 'kriegen, machen, halt, eben, ’ne, gibt’s, drauf, dran'],
        ['“Sie”, impersonal constructions (es wird gebeten)', 'du, man, contractions, ellipsis (Kommst du? – Klar.)'],
      ] },
    ],
    points: [
      'Spoken southern varieties use the Perfekt with <b>sein</b> for stehen/sitzen/liegen and the article before names (<i>der Peter</i>).',
      'Colloquial <b>weil</b> + verb second (<i>weil – ich hab keine Zeit</i>) is common in speech but not accepted in writing.',
      'The <b>tun</b>-periphrasis (<i>Ich tu grad kochen</i>) and the progressive <b>am + infinitive + sein</b> (<i>Ich bin am Kochen</i>) are colloquial.',
    ],
    examples: [
      ['Seitens der Verwaltung wurde keine Stellungnahme abgegeben.', 'The administration made no statement.'],
      ['Ich bin gerade am Arbeiten, ich ruf dich später an.', 'I’m working right now, I’ll call you later.'],
      ['Das kriegen wir schon hin.', 'We’ll manage it.'],
    ],
    quiz: [
      { type: 'mc', q: 'Most formal version:', options: ['Sie müssen das Formular ausfüllen.', 'Das Formular ist auszufüllen.', 'Füll das Formular aus!'], answer: 1, explain: 'sein + zu + infinitive is typical of official texts.' },
      { type: 'mc', q: '„Ich bin am Kochen.“ is…', options: ['standard written German', 'colloquial progressive'], answer: 1, explain: 'am + infinitive + sein is the colloquial progressive.' },
      { type: 'mc', q: 'Neutral equivalent of „Das kriegen Sie nicht zurück.“', options: ['Das bekommen Sie nicht zurück.', 'Eine Rückerstattung erfolgt nicht.'], answer: 0, explain: 'kriegen (colloquial) → bekommen (neutral); the other version is official.' },
    ],
  },
  {
    id: 'punctuation', icon: '✒️', title: 'Comma rules (Kommasetzung)',
    intro: 'German comma rules are grammatical, not about pauses. At C2 you are expected to use them correctly in writing.',
    tables: [
      { cap: 'Comma required', head: ['Rule', 'Example'], rows: [
        ['between main and subordinate clause', 'Ich weiß, <b>dass</b> du recht hast.'],
        ['around relative clauses', 'Der Mann, <b>der</b> dort steht, ist mein Chef.'],
        ['infinitive with um, ohne, statt, außer, als', 'Er kam, <b>um</b> zu helfen.'],
        ['infinitive depending on a noun or a correlate (es, daran…)', 'Ich habe <b>die Absicht</b>, zu kündigen. Ich denke <b>daran</b>, zu kündigen.'],
        ['between main clauses without und/oder', 'Es regnet, wir bleiben zu Hause.'],
        ['before contrasting conjunctions aber, sondern, doch, jedoch', 'Er ist klein, <b>aber</b> stark.'],
        ['with appositions and insertions', 'Herr Klein, <b>unser Chef</b>, ist heute nicht da.'],
        ['after interjections, addresses', '<b>Ja</b>, das stimmt. <b>Anna</b>, kommst du?'],
      ] },
      { cap: 'No comma', head: ['Rule', 'Example'], rows: [
        ['before und/oder joining main clauses (optional)', 'Ich lese und er schläft.'],
        ['simple infinitive without trigger (optional)', 'Er versprach(,) zu kommen.'],
        ['in comparisons with als/wie without a verb', 'Er ist größer als ich.'],
        ['before sowie, sowohl … als auch, weder … noch', 'Weder Peter noch Anna kam.'],
      ] },
    ],
    points: [
      'If in doubt with an infinitive clause, a comma is almost always allowed and helps readability.',
      'Two subordinate clauses joined by und: no comma between them — <i>…, weil ich müde bin und (weil) ich Hunger habe.</i>',
      'Direct speech: <i>„Ich komme“, sagte sie.</i> — the comma goes outside the quotation marks.',
    ],
    examples: [
      ['Ich hoffe, dass du kommst und dass du deine Schwester mitbringst.', 'I hope you’ll come and bring your sister.'],
      ['Sie ging, ohne sich zu verabschieden.', 'She left without saying goodbye.'],
      ['„Das ist mir egal“, sagte er.', '“I don’t care,” he said.'],
    ],
    quiz: [
      { type: 'mc', q: 'Which is correct?', options: ['Er ging ohne ein Wort zu sagen.', 'Er ging, ohne ein Wort zu sagen.'], answer: 1, explain: 'Infinitive clauses with ohne always need a comma.' },
      { type: 'mc', q: 'Which is correct?', options: ['Sie ist älter, als ihr Bruder.', 'Sie ist älter als ihr Bruder.'], answer: 1, explain: 'No comma in a comparison without a verb.' },
      { type: 'mc', q: 'Which is correct?', options: ['Das Haus, das wir gekauft haben, ist alt.', 'Das Haus das wir gekauft haben ist alt.'], answer: 0, explain: 'Relative clauses are enclosed in commas.' },
    ],
  },
  {
    id: 'participle-clauses', icon: '✂️', title: 'Participle clauses and absolute constructions',
    intro: 'Elevated written German uses <b>shortened clauses</b> built around a participle — similar to English “Having finished the work, he left.”',
    tables: [
      { cap: 'Participle clauses', head: ['Full clause', 'Participle clause'], rows: [
        ['Nachdem er die Arbeit beendet hatte, ging er.', '<b>Die Arbeit beendet</b>, ging er.'],
        ['Weil sie durch den Lärm geweckt worden war, stand sie auf.', '<b>Durch den Lärm geweckt</b>, stand sie auf.'],
        ['Während er laut lachte, verließ er den Raum.', '<b>Laut lachend</b> verließ er den Raum.'],
        ['Wenn man es genau nimmt, …', '<b>Genau genommen</b>, …'],
      ] },
      { cap: 'Fixed participle phrases', head: ['Phrase', 'Meaning'], rows: [
        ['kurz gesagt', 'in short'], ['streng genommen', 'strictly speaking'], ['abgesehen von', 'apart from'], ['ehrlich gesagt', 'to be honest'],
        ['offen gestanden', 'frankly'], ['vorausgesetzt, dass', 'provided that'], ['angenommen, dass', 'assuming that'], ['verglichen mit', 'compared with'],
        ['im Grunde genommen', 'basically'], ['so gesehen', 'seen that way'],
      ] },
    ],
    points: [
      'The implied subject of the participle clause must be the subject of the main clause.',
      'Partizip II with transitive verbs has a passive meaning (<i>geweckt</i> = having been woken); with intransitive verbs a completed active meaning (<i>in Berlin angekommen</i> = having arrived).',
      'Commas around participle clauses are optional in many cases, but common in fixed phrases at the start.',
    ],
    examples: [
      ['Ehrlich gesagt habe ich keine Lust.', 'To be honest, I don’t feel like it.'],
      ['In Berlin angekommen, rief sie sofort ihre Mutter an.', 'Having arrived in Berlin, she immediately called her mother.'],
      ['Abgesehen vom Wetter war der Urlaub perfekt.', 'Apart from the weather, the holiday was perfect.'],
    ],
    quiz: [
      { type: 'fill', q: '___ gesagt, das Projekt ist gescheitert. (in short)', answer: 'Kurz', explain: 'kurz gesagt = in short.' },
      { type: 'mc', q: '„Vom Erfolg überrascht, …“ means…', options: ['Surprising the success, …', 'Surprised by the success, …'], answer: 1, explain: 'Partizip II of a transitive verb = passive meaning.' },
      { type: 'fill', q: '___ genommen ist das nicht erlaubt. (strictly)', answer: 'Streng', explain: 'streng genommen = strictly speaking.' },
    ],
  },
  {
    id: 'particles-advanced', icon: '🎚️', title: 'Fine shades: particles and focus words',
    intro: 'Mastery shows in small words: modal particles in questions and commands, and focus particles that change what a sentence presupposes.',
    tables: [
      { cap: 'Modal particles (advanced uses)', head: ['Particle', 'Use', 'Example'], rows: [
        ['<b>etwa</b>', 'question expecting “no” (surprise, disbelief)', 'Hast du <b>etwa</b> mein Handy genommen?'],
        ['<b>bloß / nur</b>', 'warning; desperate question; wish', 'Mach <b>bloß</b> keinen Fehler! Wo ist er <b>nur</b>? Wenn ich <b>nur</b> wüsste …'],
        ['<b>ruhig</b>', 'encouragement / permission', 'Frag <b>ruhig</b>!'],
        ['<b>schon</b> (in questions)', 'rhetorical question', 'Wer will das <b>schon</b>?'],
        ['<b>auch</b>', 'reproach in questions; confirmation', 'Hast du <b>auch</b> abgeschlossen?'],
        ['<b>eh / sowieso</b>', 'anyway', 'Das ist <b>eh</b> egal.'],
        ['<b>vielleicht</b> (exclamation)', 'strong emotion', 'Das war <b>vielleicht</b> ein Chaos!'],
      ] },
      { cap: 'Focus particles change meaning', head: ['Sentence', 'Meaning'], rows: [
        ['<b>Nur</b> Anna hat das Buch gelesen.', 'nobody else'], ['Anna hat <b>nur</b> das Buch gelesen.', 'nothing else'], ['<b>Sogar</b> Anna hat das Buch gelesen.', 'even Anna (unexpected)'],
        ['Anna hat das Buch <b>erst</b> gestern gelesen.', 'only yesterday (later than expected)'], ['Anna hat das Buch <b>schon</b> gestern gelesen.', 'already yesterday (earlier than expected)'],
      ] },
    ],
    points: [
      '<b>erst</b> vs <b>nur</b>: erst is about time/sequence (later than expected), nur is about quantity: <i>Er ist <b>erst</b> fünf.</i> (and will get older) vs <i>Ich habe <b>nur</b> fünf Euro.</i>',
      'Particle order tends to be: ja – denn – doch – eben/halt – auch – mal: <i>Das ist ja doch mal eine gute Idee!</i>',
    ],
    examples: [
      ['Du willst doch nicht etwa schon gehen?', 'You’re not leaving already, are you?'],
      ['Komm ruhig rein!', 'Come on in!'],
      ['Wenn ich das nur früher gewusst hätte!', 'If only I had known that earlier!'],
    ],
    quiz: [
      { type: 'mc', q: '„Bist du ___ schon fertig?“ (surprised, expecting “no”)', options: ['etwa', 'ruhig', 'halt'], answer: 0, explain: 'etwa in yes/no questions = surprise/disbelief.' },
      { type: 'mc', q: 'Mein Sohn ist ___ drei Jahre alt. (he’s still young)', options: ['nur', 'erst'], answer: 1, explain: 'erst = only (so far, time).' },
      { type: 'mc', q: '„Setzen Sie sich ___!“ (please feel free)', options: ['ruhig', 'bloß', 'etwa'], answer: 0, explain: 'ruhig = encouragement/permission.' },
    ],
  },
];
