/* B1 grammar reference. */
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.B1 = [
  {
    id: 'four-cases', icon: '🗂️', title: 'All four cases: the master table',
    intro: 'German has four cases. Each one answers a different question and has its own article forms. This is the table to know by heart.',
    tables: [
      { cap: 'What each case does', head: ['Case', 'Question', 'Main use', 'Example'], rows: [
        ['Nominative', 'Wer? Was?', 'subject; after sein, werden, bleiben', '<b>Der Mann</b> schläft.'],
        ['Accusative', 'Wen? Was?', 'direct object; durch, für, gegen, ohne, um; Wohin?', 'Ich sehe <b>den Mann</b>.'],
        ['Dative', 'Wem?', 'indirect object; aus, bei, mit, nach, seit, von, zu; Wo?', 'Ich helfe <b>dem Mann</b>.'],
        ['Genitive', 'Wessen?', 'possession; wegen, trotz, während, statt', 'Das Auto <b>des Mannes</b>.'],
      ] },
      { cap: 'Definite article', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'der', 'die', 'das', 'die'], ['Accusative', '<b>den</b>', 'die', 'das', 'die'], ['Dative', '<b>dem</b>', '<b>der</b>', '<b>dem</b>', '<b>den</b> (+n)'], ['Genitive', '<b>des</b> (+s)', '<b>der</b>', '<b>des</b> (+s)', '<b>der</b>'],
      ] },
      { cap: 'ein / kein / mein / dein / sein / ihr / unser / euer', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural (kein)</pl>'], rows: [
        ['Nominative', 'ein', 'ein<b>e</b>', 'ein', 'kein<b>e</b>'], ['Accusative', 'ein<b>en</b>', 'ein<b>e</b>', 'ein', 'kein<b>e</b>'], ['Dative', 'ein<b>em</b>', 'ein<b>er</b>', 'ein<b>em</b>', 'kein<b>en</b> (+n)'], ['Genitive', 'ein<b>es</b> (+s)', 'ein<b>er</b>', 'ein<b>es</b> (+s)', 'kein<b>er</b>'],
      ] },
      { cap: 'Demonstratives that work like der: dieser, jeder, welcher, mancher, solcher', head: ['Case', '<ma>Masc.</ma>', '<fe>Fem.</fe>', '<ne>Neut.</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'dies<b>er</b>', 'dies<b>e</b>', 'dies<b>es</b>', 'dies<b>e</b>'], ['Accusative', 'dies<b>en</b>', 'dies<b>e</b>', 'dies<b>es</b>', 'dies<b>e</b>'], ['Dative', 'dies<b>em</b>', 'dies<b>er</b>', 'dies<b>em</b>', 'dies<b>en</b>'], ['Genitive', 'dies<b>es</b>', 'dies<b>er</b>', 'dies<b>es</b>', 'dies<b>er</b>'],
      ] },
    ],
    points: [
      'Feminine and plural are the same in nominative and accusative; masculine is the only gender that changes in the accusative.',
      'Masculine and neuter are identical in the dative and genitive.',
      '<b>der</b> appears four times: masc. nominative, fem. dative, fem. genitive, plural genitive. Context decides.',
      '<b>jeder</b> has no plural (use <i>alle</i>).',
    ],
    examples: [
      ['Der Lehrer gibt dem Schüler das Buch des Kollegen.', 'The teacher gives the pupil the colleague’s book.'],
      ['Diese Jacke gehört meiner Schwester.', 'This jacket belongs to my sister.'],
      ['Wegen des Regens bleiben wir hier.', 'Because of the rain we’re staying here.'],
      ['Jedes Kind bekommt ein Eis.', 'Every child gets an ice cream.'],
    ],
    quiz: [
      { type: 'mc', q: 'Ich gebe ___ Frau ___ Schlüssel. (die Frau, der Schlüssel)', options: ['die … den', 'der … den', 'der … dem'], answer: 1, explain: 'Receiver in the dative (der Frau), thing in the accusative (den Schlüssel).' },
      { type: 'fill', q: 'Das ist das Haus ___ Eltern. (meine)', answer: 'meiner', explain: 'Genitive plural → meiner.' },
      { type: 'fill', q: 'Ich nehme ___ Pullover. (dieser; der Pullover)', answer: 'diesen', explain: 'Accusative masculine → diesen.' },
      { type: 'mc', q: 'Mit ___ Bus fährst du? (welcher)', options: ['welchen', 'welchem', 'welcher'], answer: 1, explain: 'mit + dative masculine → welchem.' },
    ],
  },
  {
    id: 'genitive', icon: '🔑', title: 'The genitive case',
    intro: 'The <b>genitive</b> shows possession (“of / ’s”) and follows some prepositions. In everyday speech it is often replaced by <b>von + dative</b>, but in writing it is essential.',
    tables: [
      { cap: 'Genitive forms', head: ['', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['definite', 'de<b>s</b> Vater<b>s</b>', 'de<b>r</b> Mutter', 'de<b>s</b> Kind<b>es</b>', 'de<b>r</b> Kinder'],
        ['indefinite', 'ein<b>es</b> Mann<b>es</b>', 'ein<b>er</b> Frau', 'ein<b>es</b> Auto<b>s</b>', '(von Kindern)'],
        ['+ adjective', 'des alt<b>en</b> Mannes', 'der jung<b>en</b> Frau', 'eines klein<b>en</b> Kindes', 'neu<b>er</b> Bücher'],
      ] },
      { cap: 'Prepositions with the genitive', head: ['Preposition', 'Meaning', 'Example'], rows: [
        ['<b>wegen</b>', 'because of', 'wegen des Wetters'], ['<b>trotz</b>', 'despite', 'trotz des Regens'], ['<b>während</b>', 'during', 'während der Ferien'],
        ['<b>statt / anstatt</b>', 'instead of', 'statt eines Briefes'], ['<b>innerhalb / außerhalb</b>', 'inside / outside of', 'innerhalb einer Woche'], ['<b>aufgrund</b>', 'due to', 'aufgrund der Krankheit'],
      ] },
    ],
    points: [
      'Masculine and neuter nouns add <b>-s</b> (polysyllabic: des Vaters, des Autos) or <b>-es</b> (one syllable or ending in -s, -ß, -z, -sch: des Mannes, des Hauses).',
      'Feminine and plural nouns never add an ending.',
      'Names add <b>-s</b> without an apostrophe: <i>Annas Auto, Peters Bruder</i>. Names ending in -s/-z take an apostrophe: <i>Hans’ Buch</i>.',
      'Spoken alternative: <i>das Auto <b>von meinem</b> Vater</i>; and colloquially <i>wegen <b>dem</b> Regen</i> — fine in speech, avoid in exams.',
      'The genitive follows the noun it describes (das Auto des Vaters), except with names (Vaters Auto is old-fashioned; Peters Auto is normal).',
    ],
    examples: [
      ['Das ist das Büro meines Chefs.', 'That is my boss’s office.'],
      ['Trotz des schlechten Wetters sind wir gewandert.', 'Despite the bad weather we went hiking.'],
      ['Während des Studiums habe ich in einem Café gearbeitet.', 'During my studies I worked in a café.'],
      ['Die Farbe des Autos gefällt mir nicht.', 'I don’t like the colour of the car.'],
    ],
    quiz: [
      { type: 'fill', q: 'Das ist die Tasche ___ Lehrerin. (die)', answer: 'der', explain: 'Feminine genitive → der.' },
      { type: 'fill', q: 'Wir bleiben wegen ___ Sturms zu Hause. (der Sturm)', answer: 'des', explain: 'wegen + genitive; masculine → des (+ s on the noun).' },
      { type: 'mc', q: 'Das Fahrrad meines ___ ist neu.', options: ['Bruder', 'Bruders', 'Brudern'], answer: 1, explain: 'Masculine genitive: the noun adds -s → Bruders.' },
      { type: 'mc', q: '___ des Urlaubs habe ich viel gelesen.', options: ['Trotz', 'Während', 'Statt'], answer: 1, explain: 'während = during.' },
    ],
  },
  {
    id: 'adjective-endings-complete', icon: '🎨', title: 'Adjective endings: the complete system',
    intro: 'There are three sets of endings. Which one you use depends on what comes <b>before</b> the adjective. The basic idea: if the article already shows the gender and case clearly, the adjective takes a “weak” ending (-e/-en). If not, the adjective must show it.',
    tables: [
      { cap: '1) Weak endings – after der, dieser, jeder, welcher, alle', head: ['Case', '<ma>Masc.</ma>', '<fe>Fem.</fe>', '<ne>Neut.</ne>', '<pl>Plural</pl>'], rows: [
        ['Nom.', 'der gut<b>e</b> Wein', 'die gut<b>e</b> Suppe', 'das gut<b>e</b> Brot', 'die gut<b>en</b> Weine'],
        ['Acc.', 'den gut<b>en</b> Wein', 'die gut<b>e</b> Suppe', 'das gut<b>e</b> Brot', 'die gut<b>en</b> Weine'],
        ['Dat.', 'dem gut<b>en</b> Wein', 'der gut<b>en</b> Suppe', 'dem gut<b>en</b> Brot', 'den gut<b>en</b> Weinen'],
        ['Gen.', 'des gut<b>en</b> Weines', 'der gut<b>en</b> Suppe', 'des gut<b>en</b> Brotes', 'der gut<b>en</b> Weine'],
      ] },
      { cap: '2) Mixed endings – after ein, kein, mein, dein, sein, ihr, unser, euer', head: ['Case', '<ma>Masc.</ma>', '<fe>Fem.</fe>', '<ne>Neut.</ne>', '<pl>Plural</pl>'], rows: [
        ['Nom.', 'ein gut<b>er</b> Wein', 'eine gut<b>e</b> Suppe', 'ein gut<b>es</b> Brot', 'keine gut<b>en</b> Weine'],
        ['Acc.', 'einen gut<b>en</b> Wein', 'eine gut<b>e</b> Suppe', 'ein gut<b>es</b> Brot', 'keine gut<b>en</b> Weine'],
        ['Dat.', 'einem gut<b>en</b> Wein', 'einer gut<b>en</b> Suppe', 'einem gut<b>en</b> Brot', 'keinen gut<b>en</b> Weinen'],
        ['Gen.', 'eines gut<b>en</b> Weines', 'einer gut<b>en</b> Suppe', 'eines gut<b>en</b> Brotes', 'keiner gut<b>en</b> Weine'],
      ] },
      { cap: '3) Strong endings – no article (also after numbers, viele, einige, mehrere, etwas, mehr)', head: ['Case', '<ma>Masc.</ma>', '<fe>Fem.</fe>', '<ne>Neut.</ne>', '<pl>Plural</pl>'], rows: [
        ['Nom.', 'gut<b>er</b> Wein', 'gut<b>e</b> Suppe', 'gut<b>es</b> Brot', 'gut<b>e</b> Weine'],
        ['Acc.', 'gut<b>en</b> Wein', 'gut<b>e</b> Suppe', 'gut<b>es</b> Brot', 'gut<b>e</b> Weine'],
        ['Dat.', 'gut<b>em</b> Wein', 'gut<b>er</b> Suppe', 'gut<b>em</b> Brot', 'gut<b>en</b> Weinen'],
        ['Gen.', 'gut<b>en</b> Weines', 'gut<b>er</b> Suppe', 'gut<b>en</b> Brotes', 'gut<b>er</b> Weine'],
      ] },
    ],
    points: [
      'Strong endings are the same as the endings of der/die/das (de<b>r</b> → gut<b>er</b>, de<b>m</b> → gut<b>em</b>) — except the masculine/neuter genitive, which is <b>-en</b>.',
      'Mixed = strong where ein has no ending (masc. nom., neut. nom./acc.), weak everywhere else.',
      'Shortcut: after any article, dative, genitive and plural are always <b>-en</b>.',
      'Undeclined adjectives: <i>lila, rosa, prima, super</i> and city adjectives in <b>-er</b> never change: <i>die Berliner Mauer, im Kölner Dom</i>.',
      'Adjectives used as nouns keep adjective endings: <i>der Deutsch<b>e</b>, ein Deutsch<b>er</b>, die Deutsch<b>en</b></i>; <i>etwas Gut<b>es</b>, nichts Neu<b>es</b></i>.',
    ],
    examples: [
      ['Ich trinke gern kalte Milch.', 'I like drinking cold milk.'],
      ['Mit freundlichen Grüßen', 'Kind regards (letter ending)'],
      ['Wir haben einen langen Spaziergang gemacht.', 'We went for a long walk.'],
      ['Die Preise der neuen Wohnungen sind hoch.', 'The prices of the new flats are high.'],
      ['Ich wünsche dir alles Gute!', 'I wish you all the best!'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich trinke gern heiß___ Tee. (der Tee, no article)', answer: 'en', explain: 'No article, masculine accusative → strong -en.' },
      { type: 'fill', q: 'Mit freundlich___ Grüßen', answer: 'en', explain: 'No article, dative plural → -en.' },
      { type: 'fill', q: 'Das ist ein spannend___ Buch. (das Buch)', answer: 'es', explain: 'ein + neuter nominative → mixed -es.' },
      { type: 'mc', q: 'Wir suchen eine Wohnung mit einem ___ Balkon.', options: ['großer', 'großem', 'großen'], answer: 2, explain: 'After an article in the dative the ending is always -en. (Without an article it would be: mit großem Balkon.)' },
      { type: 'mc', q: 'Ich esse gern frisch___ Obst. (das Obst, no article)', options: ['-e', '-es', '-en'], answer: 1, explain: 'No article, neuter accusative → strong -es: frisches Obst.' },
    ],
  },
  {
    id: 'relative-clauses', icon: '🪢', title: 'Relative clauses and relative pronouns',
    intro: 'A relative clause gives more information about a noun (“the man <i>who</i>…”, “the book <i>that</i>…”). The relative pronoun takes its <b>gender and number</b> from the noun, and its <b>case</b> from its role inside the relative clause. The verb goes to the end.',
    tables: [
      { cap: 'Relative pronouns', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'der', 'die', 'das', 'die'],
        ['Accusative', 'den', 'die', 'das', 'die'],
        ['Dative', 'dem', 'der', 'dem', '<b>denen</b>'],
        ['Genitive', '<b>dessen</b>', '<b>deren</b>', '<b>dessen</b>', '<b>deren</b>'],
      ] },
      { cap: 'Finding the case', head: ['Sentence', 'Role in relative clause', 'Pronoun'], rows: [
        ['Der Mann, <b>der</b> dort steht, ist mein Chef.', 'subject (er steht)', 'nominative'],
        ['Der Mann, <b>den</b> ich kenne, ist nett.', 'object (ich kenne ihn)', 'accusative'],
        ['Der Mann, <b>dem</b> ich helfe, ist alt.', 'dative object (ich helfe ihm)', 'dative'],
        ['Der Mann, <b>mit dem</b> ich arbeite, …', 'after mit (+ Dat.)', 'preposition + dative'],
        ['Der Mann, <b>dessen</b> Auto kaputt ist, …', 'possessive (sein Auto)', 'genitive'],
        ['Die Kinder, <b>denen</b> ich helfe, …', 'dative plural (ich helfe ihnen)', 'denen'],
      ] },
    ],
    points: [
      'Relative pronouns look like the definite article except in five forms: <b>dessen, deren, denen</b> (and deren twice).',
      'The preposition stands <b>before</b> the relative pronoun: <i>die Stadt, <b>in der</b> ich wohne</i>. Never at the end like in English.',
      'Relative clauses are always separated by commas, and the conjugated verb is at the end.',
      'After <b>alles, etwas, nichts, das</b> (and superlatives) use <b>was</b>: <i>Das ist alles, was ich weiß.</i> After places you can use <b>wo</b>: <i>die Stadt, wo ich wohne</i>.',
      'Try it: split it into two sentences. <i>Das ist die Frau. Ich habe <b>ihr</b> geholfen.</i> → <i>Das ist die Frau, <b>der</b> ich geholfen habe.</i>',
    ],
    examples: [
      ['Das ist der Film, den ich dir empfohlen habe.', 'That’s the film (that) I recommended to you.'],
      ['Die Kollegin, mit der ich arbeite, kommt aus Polen.', 'The colleague I work with is from Poland.'],
      ['Wo ist das Buch, das auf dem Tisch lag?', 'Where’s the book that was lying on the table?'],
      ['Ich habe eine Freundin, deren Bruder in Kanada lebt.', 'I have a friend whose brother lives in Canada.'],
      ['Das Beste, was du tun kannst, ist schlafen.', 'The best thing you can do is sleep.'],
    ],
    quiz: [
      { type: 'fill', q: 'Der Kuchen, ___ ich gebacken habe, ist lecker. (der Kuchen)', answer: 'den', explain: 'ich habe ihn gebacken → accusative masculine: den.' },
      { type: 'fill', q: 'Die Leute, ___ ich geholfen habe, waren dankbar.', answer: 'denen', explain: 'helfen + dative; dative plural relative pronoun = denen.' },
      { type: 'mc', q: 'Das ist die Frau, ___ Sohn mit mir studiert.', options: ['deren', 'dessen', 'die'], answer: 0, explain: 'Possession, feminine antecedent → deren.' },
      { type: 'mc', q: 'Das ist die Firma, ___ ich arbeite.', options: ['bei die', 'bei der', 'der bei'], answer: 1, explain: 'Preposition first, then dative: bei der.' },
      { type: 'mc', q: 'Es gibt nichts, ___ ich lieber mache.', options: ['das', 'was', 'wo'], answer: 1, explain: 'After nichts/alles/etwas → was.' },
    ],
  },
  {
    id: 'praeteritum', icon: '📖', title: 'The Präteritum (written past)',
    intro: 'The <b>Präteritum</b> is the past tense of stories, novels, news and reports. Regular verbs add <b>-te-</b>; irregular verbs change their stem and have no ending in ich and er/sie/es.',
    tables: [
      { cap: 'Regular vs irregular', head: ['Person', 'machen (regular)', 'arbeiten', 'gehen (irregular)', 'fahren', 'denken (mixed)'], rows: [
        ['ich', 'mach<b>te</b>', 'arbeit<b>ete</b>', 'ging', 'fuhr', 'dach<b>te</b>'],
        ['du', 'mach<b>test</b>', 'arbeit<b>etest</b>', 'ging<b>st</b>', 'fuhr<b>st</b>', 'dach<b>test</b>'],
        ['er / sie / es', 'mach<b>te</b>', 'arbeit<b>ete</b>', 'ging', 'fuhr', 'dach<b>te</b>'],
        ['wir', 'mach<b>ten</b>', 'arbeit<b>eten</b>', 'ging<b>en</b>', 'fuhr<b>en</b>', 'dach<b>ten</b>'],
        ['ihr', 'mach<b>tet</b>', 'arbeit<b>etet</b>', 'ging<b>t</b>', 'fuhr<b>t</b>', 'dach<b>tet</b>'],
        ['sie / Sie', 'mach<b>ten</b>', 'arbeit<b>eten</b>', 'ging<b>en</b>', 'fuhr<b>en</b>', 'dach<b>ten</b>'],
      ] },
      { cap: 'Important irregular verbs: infinitive – Präteritum – Perfekt', head: ['Infinitive', 'Präteritum', 'Perfekt', 'Infinitive', 'Präteritum', 'Perfekt'], rows: [
        ['gehen', 'ging', 'ist gegangen', 'kommen', 'kam', 'ist gekommen'],
        ['sehen', 'sah', 'hat gesehen', 'geben', 'gab', 'hat gegeben'],
        ['nehmen', 'nahm', 'hat genommen', 'sprechen', 'sprach', 'hat gesprochen'],
        ['finden', 'fand', 'hat gefunden', 'trinken', 'trank', 'hat getrunken'],
        ['schreiben', 'schrieb', 'hat geschrieben', 'bleiben', 'blieb', 'ist geblieben'],
        ['fahren', 'fuhr', 'ist gefahren', 'laufen', 'lief', 'ist gelaufen'],
        ['wissen', 'wusste', 'hat gewusst', 'bringen', 'brachte', 'hat gebracht'],
        ['werden', 'wurde', 'ist geworden', 'stehen', 'stand', 'hat gestanden'],
      ] },
    ],
    points: [
      'Speech → mostly Perfekt; writing (stories, reports) → mostly Präteritum. sein, haben, modals, werden, es gibt (es gab) are Präteritum in both.',
      'Irregular stems often share a vowel pattern: <i>schreiben – schrieb – geschrieben</i>, <i>bleiben – blieb – geblieben</i> (ei – ie – ie); <i>trinken – trank – getrunken</i> (i – a – u).',
      'Separable verbs separate in the Präteritum too: <i>Ich <b>stand</b> um sechs <b>auf</b>.</i>',
    ],
    examples: [
      ['Es war einmal ein König, der drei Töchter hatte.', 'Once upon a time there was a king who had three daughters.'],
      ['Gestern regnete es den ganzen Tag.', 'Yesterday it rained all day.'],
      ['Sie nahm den Brief und las ihn.', 'She took the letter and read it.'],
      ['Wir kamen spät nach Hause.', 'We came home late.'],
    ],
    quiz: [
      { type: 'fill', q: 'Er ___ einen Brief. (schreiben, Präteritum)', answer: 'schrieb', explain: 'schreiben – schrieb – geschrieben.' },
      { type: 'fill', q: 'Wir ___ zwei Stunden. (warten, Präteritum)', answer: 'warteten', explain: 'Regular, stem ends in -t → wart-ete-n.' },
      { type: 'mc', q: 'Präteritum of “ich gehe”?', options: ['ich gehte', 'ich ging', 'ich gang'], answer: 1, explain: 'gehen – ging – gegangen.' },
      { type: 'mc', q: 'Plötzlich ___ das Telefon.', options: ['klingelte', 'klang', 'klingelt hat'], answer: 0, explain: 'klingeln is regular: klingelte.' },
    ],
  },
  {
    id: 'plusquamperfekt-futur', icon: '⏳', title: 'Plusquamperfekt and Futur I',
    intro: 'The <b>Plusquamperfekt</b> (past perfect) describes something that happened <i>before</i> another past event. The <b>Futur I</b> (werden + infinitive) describes plans, predictions and assumptions.',
    tables: [
      { cap: 'Plusquamperfekt = hatte / war + past participle', head: ['Person', 'machen', 'fahren'], rows: [
        ['ich', '<b>hatte</b> gemacht', '<b>war</b> gefahren'], ['du', 'hattest gemacht', 'warst gefahren'], ['er / sie / es', 'hatte gemacht', 'war gefahren'], ['wir', 'hatten gemacht', 'waren gefahren'], ['ihr', 'hattet gemacht', 'wart gefahren'], ['sie / Sie', 'hatten gemacht', 'waren gefahren'],
      ] },
      { cap: 'Futur I = werden + infinitive', head: ['Person', 'werden', 'Example'], rows: [
        ['ich', 'werde', 'Ich <b>werde</b> dich <b>anrufen</b>.'], ['du', 'wirst', 'Du <b>wirst</b> es <b>schaffen</b>.'], ['er / sie / es', 'wird', 'Es <b>wird</b> morgen <b>regnen</b>.'], ['wir', 'werden', 'Wir <b>werden</b> sehen.'], ['ihr', 'werdet', ''], ['sie / Sie', 'werden', 'Sie <b>wird</b> wohl krank <b>sein</b>. (assumption)'],
      ] },
      { cap: 'Three jobs of werden', head: ['Use', 'Form', 'Example'], rows: [
        ['main verb: become', 'werden alone', 'Er <b>wird</b> Arzt.'], ['future / assumption', 'werden + infinitive', 'Er <b>wird</b> kommen.'], ['passive', 'werden + past participle', 'Er <b>wird</b> gefragt.'],
      ] },
    ],
    points: [
      'Plusquamperfekt often appears with <b>nachdem</b>: <i>Nachdem ich gegessen <b>hatte</b>, ging ich spazieren.</i>',
      'Choose hatte or war by the same rule as in the Perfekt (movement/change of state → sein).',
      'For the future, Germans usually use the <b>present tense + time word</b>: <i>Morgen fahre ich nach Hamburg.</i> Futur I sounds more like a promise, prediction or assumption.',
      'Futur I + <b>wohl / sicher / wahrscheinlich</b> = assumption about the present: <i>Er wird wohl im Büro sein.</i> (He’s probably in the office.)',
    ],
    examples: [
      ['Als ich am Bahnhof ankam, war der Zug schon abgefahren.', 'When I arrived at the station, the train had already left.'],
      ['Nachdem sie die Prüfung bestanden hatte, feierte sie.', 'After she had passed the exam, she celebrated.'],
      ['Ich werde nächstes Jahr in Berlin studieren.', 'I will study in Berlin next year.'],
      ['Das wird schon klappen!', 'It’ll work out!'],
    ],
    quiz: [
      { type: 'mc', q: 'Bevor ich losfuhr, ___ ich getankt.', options: ['habe', 'hatte', 'war'], answer: 1, explain: 'Action before another past action → Plusquamperfekt: hatte getankt.' },
      { type: 'fill', q: 'Ich ___ dir morgen helfen. (Futur I)', answer: 'werde', explain: 'Futur I: werden (ich werde) + infinitive.' },
      { type: 'mc', q: 'Er ist nicht da. Er ___ wohl krank sein.', options: ['wird', 'würde', 'wurde'], answer: 0, explain: 'wird + wohl + infinitive = assumption about now.' },
      { type: 'mc', q: 'Nachdem wir angekommen ___, gingen wir essen.', options: ['hatten', 'waren', 'sind'], answer: 1, explain: 'ankommen → sein; past perfect → waren angekommen.' },
    ],
  },
  {
    id: 'konjunktiv-2', icon: '💭', title: 'Konjunktiv II: wishes, polite requests, “if…”',
    intro: 'Konjunktiv II expresses what is <b>unreal, hypothetical or polite</b>. Most verbs use <b>würde + infinitive</b>; sein, haben, werden and the modal verbs have their own forms.',
    tables: [
      { cap: 'Forms', head: ['Person', 'würde + inf.', 'sein', 'haben', 'können', 'müssen', 'dürfen / sollen / wollen'], rows: [
        ['ich', 'würde gehen', 'wäre', 'hätte', 'könnte', 'müsste', 'dürfte / sollte / wollte'],
        ['du', 'würdest gehen', 'wärst', 'hättest', 'könntest', 'müsstest', 'dürftest / solltest'],
        ['er / sie / es', 'würde gehen', 'wäre', 'hätte', 'könnte', 'müsste', 'dürfte / sollte'],
        ['wir', 'würden gehen', 'wären', 'hätten', 'könnten', 'müssten', 'dürften / sollten'],
        ['ihr', 'würdet gehen', 'wärt', 'hättet', 'könntet', 'müsstet', 'dürftet / solltet'],
        ['sie / Sie', 'würden gehen', 'wären', 'hätten', 'könnten', 'müssten', 'dürften / sollten'],
      ] },
      { cap: 'Uses', head: ['Use', 'Example'], rows: [
        ['Polite request', '<b>Könnten</b> Sie mir bitte helfen? <b>Würden</b> Sie das Fenster öffnen?'],
        ['Wish', 'Ich <b>hätte</b> gern mehr Zeit. <b>Wenn</b> ich doch reich <b>wäre</b>!'],
        ['Unreal condition', '<b>Wenn</b> ich Zeit <b>hätte</b>, <b>würde</b> ich mitkommen.'],
        ['Advice', 'Du <b>solltest</b> mehr schlafen. An deiner Stelle <b>würde</b> ich …'],
      ] },
    ],
    points: [
      'The Konjunktiv II of sein/haben/modals comes from the Präteritum + umlaut: war → w<b>ä</b>re, hatte → h<b>ä</b>tte, konnte → k<b>ö</b>nnte. But <b>sollte</b> and <b>wollte</b> have no umlaut (identical to the Präteritum).',
      'A few other common verbs also have their own forms: gehen → ginge, kommen → käme, wissen → wüsste, geben → es gäbe, finden → fände. Use würde + infinitive if unsure.',
      'In a wenn-clause, both sides usually take Konjunktiv II. You can also drop wenn and start with the verb: <i><b>Hätte</b> ich Zeit, würde ich kommen.</i>',
      'Don’t confuse: <b>würde</b> (Konj. II) – <b>wurde</b> (Präteritum of werden) – <b>wird</b> (present).',
    ],
    examples: [
      ['Ich hätte gern ein Stück Kuchen.', 'I’d like a piece of cake.'],
      ['Wenn ich du wäre, würde ich den Job nehmen.', 'If I were you, I’d take the job.'],
      ['Könntest du mir kurz helfen?', 'Could you help me for a moment?'],
      ['Es wäre schön, wenn du kommen könntest.', 'It would be nice if you could come.'],
      ['Wenn ich mehr Geld hätte, würde ich um die Welt reisen.', 'If I had more money, I’d travel around the world.'],
    ],
    quiz: [
      { type: 'fill', q: 'Wenn ich Zeit ___, würde ich dir helfen. (haben)', answer: 'hätte', explain: 'haben → Konjunktiv II hätte.' },
      { type: 'fill', q: '___ Sie mir bitte den Weg zeigen? (können, polite)', answer: 'Könnten', explain: 'Polite request: könnten.' },
      { type: 'mc', q: 'Wenn das Wetter schön ___, gingen wir an den See.', options: ['ist', 'wäre', 'war'], answer: 1, explain: 'Unreal condition → wäre.' },
      { type: 'mc', q: 'Du ___ zum Arzt gehen. (advice)', options: ['solltest', 'sollst', 'würdest sollen'], answer: 0, explain: 'Advice: solltest (Konjunktiv II of sollen).' },
    ],
  },
  {
    id: 'passive', icon: '🏭', title: 'The passive voice (werden + participle)',
    intro: 'The passive focuses on the <b>action</b>, not on who does it: <i>Das Haus <b>wird gebaut</b>.</i> It is formed with <b>werden</b> + past participle. The doer, if mentioned, follows <b>von</b> + dative.',
    tables: [
      { cap: 'Passive in all common tenses', head: ['Tense', 'Form', 'Example'], rows: [
        ['Present', 'werden + participle', 'Das Auto <b>wird repariert</b>.'],
        ['Präteritum', 'wurde + participle', 'Das Auto <b>wurde repariert</b>.'],
        ['Perfekt', 'ist + participle + <b>worden</b>', 'Das Auto <b>ist repariert worden</b>.'],
        ['Plusquamperfekt', 'war + participle + worden', 'Das Auto <b>war repariert worden</b>.'],
        ['with a modal', 'modal + participle + werden', 'Das Auto <b>muss repariert werden</b>.'],
      ] },
      { cap: 'Active → passive', head: ['Active', 'Passive'], rows: [
        ['Der Mechaniker repariert <b>das Auto</b>.', '<b>Das Auto</b> wird (vom Mechaniker) repariert.'],
        ['Man spricht hier Deutsch.', 'Hier wird Deutsch gesprochen.'],
        ['Man hilft <b>dem Kind</b>. (dative)', '<b>Dem Kind</b> wird geholfen. (no subject!)'],
      ] },
    ],
    points: [
      'The accusative object of the active sentence becomes the subject (nominative) of the passive sentence.',
      'In the Perfekt passive the participle of werden is <b>worden</b> (not geworden) and the auxiliary is always <b>sein</b>.',
      'Dative objects stay dative — the sentence then has no subject: <i>Mir wurde gesagt, …</i> (I was told…).',
      '<b>von</b> + dative for people/agents, <b>durch</b> + accusative for means or causes: <i>Die Stadt wurde durch ein Erdbeben zerstört.</i>',
      'Impersonal passive for activities: <i>Hier wird nicht geraucht. Am Samstag wird gefeiert!</i>',
    ],
    examples: [
      ['In Österreich wird Deutsch gesprochen.', 'German is spoken in Austria.'],
      ['Das Rathaus wurde 1890 gebaut.', 'The town hall was built in 1890.'],
      ['Der Brief ist gestern abgeschickt worden.', 'The letter was sent yesterday.'],
      ['Die Rechnung muss bis Freitag bezahlt werden.', 'The bill must be paid by Friday.'],
      ['Mir wurde nichts gesagt.', 'I wasn’t told anything.'],
    ],
    quiz: [
      { type: 'fill', q: 'Die Fenster ___ jeden Monat geputzt. (passive, present)', answer: 'werden', explain: 'Plural subject (die Fenster) → werden + participle.' },
      { type: 'fill', q: 'Das Haus ist 1900 gebaut ___.', answer: 'worden', explain: 'Perfekt passive: ist … gebaut worden.' },
      { type: 'mc', q: 'Das Paket ___ gestern geliefert.', options: ['wird', 'wurde', 'würde'], answer: 1, explain: 'gestern → Präteritum passive: wurde geliefert.' },
      { type: 'mc', q: 'Das Formular muss ausgefüllt ___.', options: ['werden', 'worden', 'wird'], answer: 0, explain: 'Modal + participle + werden (infinitive).' },
    ],
  },
  {
    id: 'infinitive-zu', icon: '➡️', title: 'Infinitive with zu; um…zu, damit, ohne…zu',
    intro: 'Many verbs, nouns and adjectives are followed by an <b>infinitive clause with zu</b>. The infinitive goes to the end. With separable verbs, <b>zu</b> goes between the prefix and the verb (aufzustehen).',
    tables: [
      { cap: 'Infinitive with zu', head: ['Trigger', 'Example'], rows: [
        ['verbs: versuchen, anfangen, vergessen, hoffen, vorhaben, aufhören, beschließen', 'Ich versuche, mehr Sport <b>zu machen</b>.'],
        ['Es ist + adjective', 'Es ist schwer, Deutsch <b>zu lernen</b>.'],
        ['haben + noun: Lust, Zeit, Angst, die Absicht', 'Hast du Lust, ins Kino <b>zu gehen</b>?'],
        ['separable verb', 'Ich habe vergessen, dich <b>anzurufen</b>.'],
      ] },
      { cap: 'Purpose and manner', head: ['Construction', 'Use', 'Example'], rows: [
        ['<b>um … zu</b> + infinitive', 'purpose, same subject', 'Ich lerne Deutsch, <b>um</b> in Wien <b>zu arbeiten</b>.'],
        ['<b>damit</b> + clause', 'purpose, different subject (or same)', 'Ich spreche langsam, <b>damit</b> du mich verstehst.'],
        ['<b>ohne … zu</b>', 'without doing', 'Er ging, <b>ohne</b> Tschüss <b>zu sagen</b>.'],
        ['<b>(an)statt … zu</b>', 'instead of doing', '<b>Statt</b> zu lernen, sieht er fern.'],
      ] },
    ],
    points: [
      '<b>No zu</b> after modal verbs, <b>werden</b>, and after <i>lassen, sehen, hören, gehen, bleiben, lernen</i> + infinitive: <i>Ich lasse das Auto reparieren. Wir gehen schwimmen.</i>',
      '<b>um … zu</b> only works if both parts have the same subject. Otherwise use <b>damit</b>.',
      '<b>brauchen</b> + nicht/nur + zu = don’t need to / only need to: <i>Du brauchst nicht zu kommen.</i>',
    ],
    examples: [
      ['Ich habe keine Zeit, dir zu helfen.', 'I don’t have time to help you.'],
      ['Es macht Spaß, neue Leute kennenzulernen.', 'It’s fun to meet new people.'],
      ['Sie spart, um ein Auto zu kaufen.', 'She’s saving in order to buy a car.'],
      ['Ich erkläre es dir noch einmal, damit du es verstehst.', 'I’ll explain it again so that you understand it.'],
    ],
    quiz: [
      { type: 'fill', q: 'Vergiss nicht, die Tür ___. (abschließen)', answer: 'abzuschließen', explain: 'Separable verb: zu between prefix and stem → abzuschließen.' },
      { type: 'mc', q: 'Ich fahre nach Berlin, ___ meine Freundin zu besuchen.', options: ['damit', 'um', 'für'], answer: 1, explain: 'Same subject + zu-infinitive → um … zu.' },
      { type: 'mc', q: 'Ich gebe dir Geld, ___ du dir ein Ticket kaufen kannst.', options: ['um', 'damit', 'ohne'], answer: 1, explain: 'Different subjects (ich / du) → damit.' },
      { type: 'mc', q: 'Wir können morgen ___.', options: ['zu kommen', 'kommen'], answer: 1, explain: 'No zu after modal verbs.' },
    ],
  },
  {
    id: 'verbs-prepositions', icon: '🧷', title: 'Verbs with prepositions; da- and wo- words',
    intro: 'Many verbs are tied to a fixed preposition with a fixed case. Learn them as a unit: <b>warten auf</b> + Acc. To refer to a <b>thing</b> use <b>da(r)- + preposition</b>; to ask about it use <b>wo(r)- + preposition</b>.',
    tables: [
      { cap: 'Common verbs with prepositions', head: ['+ Accusative', '+ Dative'], rows: [
        ['warten <b>auf</b> (wait for)', 'Angst haben <b>vor</b> (be afraid of)'],
        ['sich freuen <b>auf</b> (look forward to)', 'sich freuen <b>über</b> (be happy about) ← Acc!'],
        ['denken <b>an</b> (think of)', 'teilnehmen <b>an</b> (take part in)'],
        ['sich interessieren <b>für</b> (be interested in)', 'träumen <b>von</b> (dream of)'],
        ['sich ärgern <b>über</b> (be annoyed about)', 'sprechen <b>mit</b> (talk to)'],
        ['sich erinnern <b>an</b> (remember)', 'sich bedanken <b>bei</b> (thank someone)'],
        ['sprechen / reden <b>über</b> (talk about)', 'fragen <b>nach</b> (ask about)'],
        ['sich kümmern <b>um</b> (take care of)', 'gehören <b>zu</b> (be part of)'],
        ['bitten <b>um</b> (ask for)', 'sich beschweren <b>bei</b> (complain to)'],
      ] },
      { cap: 'Thing vs person', head: ['', 'Thing', 'Person'], rows: [
        ['Question', '<b>Worauf</b> wartest du?', '<b>Auf wen</b> wartest du?'],
        ['Answer', 'Ich warte <b>darauf</b>.', 'Ich warte <b>auf ihn</b>.'],
        ['Question', '<b>Woran</b> denkst du?', '<b>An wen</b> denkst du?'],
        ['Answer', 'Ich denke <b>daran</b>.', 'Ich denke <b>an sie</b>.'],
      ] },
    ],
    points: [
      'Add <b>-r-</b> if the preposition starts with a vowel: da<b>r</b>auf, wo<b>r</b>an, da<b>r</b>über, wo<b>r</b>um.',
      'da-words can point forward to a dass-clause or infinitive: <i>Ich freue mich <b>darauf</b>, dass du kommst.</i>',
      'The same verb can change meaning with another preposition: <i>sich freuen <b>auf</b></i> (future) vs <i>sich freuen <b>über</b></i> (present/past).',
    ],
    examples: [
      ['Ich interessiere mich für Geschichte.', 'I’m interested in history.'],
      ['Worüber habt ihr gesprochen? – Über den Urlaub.', 'What did you talk about? – About the holiday.'],
      ['Ich habe nicht daran gedacht.', 'I didn’t think of it.'],
      ['Sie kümmert sich um ihre kranke Mutter.', 'She looks after her sick mother.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich warte ___ den Bus.', answer: 'auf', explain: 'warten auf + accusative.' },
      { type: 'fill', q: '___ denkst du? – An meinen Urlaub. (thing)', answer: 'Woran', explain: 'Thing + an → wo-r-an.' },
      { type: 'mc', q: 'Hast du Angst ___ Hunden?', options: ['vor', 'für', 'über'], answer: 0, explain: 'Angst haben vor + dative.' },
      { type: 'mc', q: 'Freust du dich auf die Party? – Ja, ich freue mich sehr ___.', options: ['auf sie', 'darauf', 'worauf'], answer: 1, explain: 'die Party is a thing → da-r-auf.' },
    ],
  },
  {
    id: 'n-declension', icon: '🧑‍🎓', title: 'N-declension (weak masculine nouns)',
    intro: 'A group of <b>masculine</b> nouns add <b>-(e)n</b> in every case except the nominative singular. They are mostly male people and animals.',
    tables: [
      { cap: 'Example: der Student, der Junge', head: ['Case', 'Singular', 'Singular', 'Plural'], rows: [
        ['Nominative', 'der Student', 'der Junge', 'die Studente<b>n</b>'],
        ['Accusative', 'den Student<b>en</b>', 'den Junge<b>n</b>', 'die Studente<b>n</b>'],
        ['Dative', 'dem Student<b>en</b>', 'dem Junge<b>n</b>', 'den Studente<b>n</b>'],
        ['Genitive', 'des Student<b>en</b>', 'des Junge<b>n</b>', 'der Studente<b>n</b>'],
      ] },
      { cap: 'Who belongs to the n-declension?', head: ['Group', 'Examples'], rows: [
        ['masculine nouns ending in <b>-e</b> (people, animals, nationalities)', 'der Junge, der Kollege, der Kunde, der Neffe, der Löwe, der Affe, der Franzose, der Türke'],
        ['foreign masculine nouns in <b>-ent, -ant, -ist, -at, -oge, -af</b>', 'der Student, der Präsident, der Praktikant, der Polizist, der Journalist, der Soldat, der Biologe, der Fotograf'],
        ['some others', 'der Mensch, der Herr (dem Herr<b>n</b>, die Herr<b>en</b>), der Nachbar, der Bauer, der Held, der Prinz, der Bär'],
        ['special: -ns in the genitive', 'der Name → des Name<b>ns</b>; der Gedanke, der Glaube, der Buchstabe; das Herz → des Herz<b>ens</b>'],
      ] },
    ],
    points: [
      'Only masculine nouns (plus das Herz). Feminine nouns ending in -e are not affected.',
      'In letters: <i>Sehr geehrter Herr Müller</i> but <i>an Herr<b>n</b> Müller</i> (dative).',
      'Very common mistake: <i>Ich frage meinen Kolleg<b>en</b>.</i> — don’t forget the -n.',
    ],
    examples: [
      ['Kennst du den neuen Kollegen?', 'Do you know the new colleague?'],
      ['Ich habe mit dem Nachbarn gesprochen.', 'I spoke to the neighbour.'],
      ['Die Mutter des Jungen ist Ärztin.', 'The boy’s mother is a doctor.'],
      ['Wie ist Ihr Name? – Ich schreibe Ihren Namen auf.', 'What is your name? – I’ll write your name down.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich helfe dem ___. (der Kunde)', answer: 'Kunden', explain: 'n-declension: dative singular → Kunden.' },
      { type: 'mc', q: 'Wir haben einen ___ gefragt.', options: ['Polizist', 'Polizisten'], answer: 1, explain: '-ist nouns are weak: einen Polizisten.' },
      { type: 'mc', q: 'Der Brief ist an ___ Schmidt.', options: ['Herr', 'Herrn', 'Herren'], answer: 1, explain: 'an + accusative singular → Herrn.' },
    ],
  },
  {
    id: 'temporal-conjunctions', icon: '⌛', title: 'Time conjunctions: als, wenn, wann, bevor, nachdem, während, seit, bis',
    intro: 'All of these introduce a subordinate clause (verb at the end). The hardest pair for learners is <b>als</b> vs <b>wenn</b>.',
    tables: [
      { cap: 'als, wenn or wann?', head: ['Word', 'Use', 'Example'], rows: [
        ['<b>als</b>', 'one single event or period in the past', '<b>Als</b> ich 10 war, zogen wir um.'],
        ['<b>wenn</b>', 'repeated events (whenever), present/future, conditions', '<b>Wenn</b> ich Zeit hatte, besuchte ich sie. (every time)'],
        ['<b>wann</b>', 'question word (direct or indirect)', 'Weißt du, <b>wann</b> der Film beginnt?'],
      ] },
      { cap: 'Other time conjunctions', head: ['Conjunction', 'Meaning', 'Example'], rows: [
        ['<b>bevor</b>', 'before', 'Ich dusche, bevor ich frühstücke.'],
        ['<b>nachdem</b>', 'after (tense shift!)', 'Nachdem ich gegessen habe, gehe ich.'],
        ['<b>während</b>', 'while', 'Während er kocht, deckt sie den Tisch.'],
        ['<b>seit / seitdem</b>', 'since', 'Seit ich hier wohne, bin ich glücklich.'],
        ['<b>bis</b>', 'until', 'Warte, bis ich komme!'],
        ['<b>sobald</b>', 'as soon as', 'Ich rufe an, sobald ich da bin.'],
        ['<b>solange</b>', 'as long as', 'Solange es regnet, bleiben wir drin.'],
      ] },
    ],
    points: [
      '<b>nachdem</b> needs a tense one step further back: main clause present → nachdem-clause Perfekt; main clause Präteritum/Perfekt → nachdem-clause Plusquamperfekt.',
      'Prepositions vs conjunctions: <b>vor</b> dem Essen = <b>bevor</b> wir essen; <b>nach</b> dem Essen = <b>nachdem</b> wir gegessen haben; <b>während</b> works as both.',
    ],
    examples: [
      ['Als ich in Berlin ankam, regnete es.', 'When I arrived in Berlin, it was raining.'],
      ['Immer wenn ich Musik höre, bin ich glücklich.', 'Whenever I listen to music, I’m happy.'],
      ['Nachdem er den Film gesehen hatte, ging er schlafen.', 'After he had watched the film, he went to bed.'],
      ['Ich warte hier, bis du fertig bist.', 'I’ll wait here until you’re ready.'],
    ],
    quiz: [
      { type: 'mc', q: '___ ich ein Kind war, wohnte ich in Graz.', options: ['Wenn', 'Als', 'Wann'], answer: 1, explain: 'One period in the past → als.' },
      { type: 'mc', q: '___ ich nach Hause komme, koche ich.', options: ['Als', 'Wenn', 'Wann'], answer: 1, explain: 'Present/repeated → wenn.' },
      { type: 'mc', q: 'Nachdem ich die Arbeit beendet ___, ging ich nach Hause.', options: ['habe', 'hatte'], answer: 1, explain: 'Main clause in the past → nachdem + Plusquamperfekt.' },
      { type: 'fill', q: 'Ich putze mir die Zähne, ___ ich ins Bett gehe. (before)', answer: 'bevor', explain: 'bevor = before (conjunction).' },
    ],
  },
  {
    id: 'indefinite-pronouns', icon: '❔', title: 'Indefinite pronouns: man, jemand, niemand, einer, keiner',
    intro: 'Indefinite pronouns refer to unknown or general persons and things. Some of them decline like articles.',
    tables: [
      { cap: 'Persons', head: ['Nominative', 'Accusative', 'Dative', 'Meaning'], rows: [
        ['man', '<b>einen</b>', '<b>einem</b>', 'one / you (general)'],
        ['jemand', 'jemand(en)', 'jemand(em)', 'somebody'],
        ['niemand', 'niemand(en)', 'niemand(em)', 'nobody'],
        ['jeder', 'jeden', 'jedem', 'everybody'],
        ['alle', 'alle', 'allen', 'all, everyone (plural)'],
      ] },
      { cap: 'einer / keiner / meiner (pronoun use)', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'ein<b>er</b>', 'ein<b>e</b>', 'ein<b>s</b>', 'welch<b>e</b>'],
        ['Accusative', 'ein<b>en</b>', 'ein<b>e</b>', 'ein<b>s</b>', 'welch<b>e</b>'],
        ['Dative', 'ein<b>em</b>', 'ein<b>er</b>', 'ein<b>em</b>', 'welch<b>en</b>'],
      ] },
    ],
    points: [
      'When ein/kein/mein stand <b>alone</b> (without a noun) they need the full ending: <i>Hast du einen Stift? – Ja, ich habe <b>einen</b>. / Nein, ich habe <b>keinen</b>.</i> <i>Wessen Buch ist das? – Das ist <b>meins</b>.</i>',
      'The plural of einer is <b>welche</b>: <i>Hast du Äpfel? – Ja, ich habe <b>welche</b>.</i>',
      'Things: <b>etwas</b> (something), <b>nichts</b> (nothing), <b>alles</b> (everything), <b>viel</b>, <b>wenig</b>.',
      '<b>man</b> is always singular (verb in er-form) and cannot be replaced by er: <i>Wenn <b>man</b> müde ist, sollte <b>man</b> schlafen.</i>',
    ],
    examples: [
      ['Hat jemand meinen Schlüssel gesehen?', 'Has anybody seen my key?'],
      ['Ich habe niemanden getroffen.', 'I didn’t meet anybody.'],
      ['Brauchst du einen Regenschirm? – Nein, ich habe schon einen.', 'Do you need an umbrella? – No, I already have one.'],
      ['Ist das dein Handy? – Nein, meins ist schwarz.', 'Is that your phone? – No, mine is black.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich brauche einen Stift. Hast du ___? (one)', answer: 'einen', explain: 'Masculine accusative pronoun → einen.' },
      { type: 'mc', q: 'Ich brauche Eier. Hast du ___?', options: ['einige', 'welche', 'eins'], answer: 1, explain: 'Plural “some” as a pronoun → welche.' },
      { type: 'fill', q: 'Ist das dein Auto? – Nein, ___ ist rot. (mine, das Auto)', answer: 'meins', explain: 'Neuter pronoun → meins (meines).' },
    ],
  },
];
