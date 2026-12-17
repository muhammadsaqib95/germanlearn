/* A1 grammar reference: complete topic pages with tables, rules, examples and a short quiz.
   Markup in cells/points/intro: <ma>masculine</ma> <fe>feminine</fe> <ne>neuter</ne> <pl>plural</pl>, <b>ending</b>. */
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.A1 = [
  {
    id: 'personal-pronouns', icon: '👤', title: 'Personal pronouns (ich, du, er, sie, es…)',
    intro: 'Personal pronouns replace a person or thing. German has <b>three</b> words for “you”: <b>du</b> (one person, informal), <b>ihr</b> (several people, informal) and <b>Sie</b> (formal, one or many — always with a capital S).',
    tables: [
      { cap: 'Subject pronouns (nominative)', head: ['Person', 'German', 'English', 'Use'], rows: [
        ['1st singular', '<b>ich</b>', 'I', 'only capitalised at the start of a sentence'],
        ['2nd singular', '<b>du</b>', 'you', 'friends, family, children, animals'],
        ['3rd singular', '<ma>er</ma> / <fe>sie</fe> / <ne>es</ne>', 'he / she / it', 'follows the grammatical gender of the noun'],
        ['1st plural', '<b>wir</b>', 'we', ''],
        ['2nd plural', '<b>ihr</b>', 'you (all)', 'a group of friends'],
        ['3rd plural', '<pl>sie</pl>', 'they', 'small s'],
        ['formal', '<b>Sie</b>', 'you (polite)', 'strangers, at work, officials — singular and plural'],
      ] },
    ],
    points: [
      '<b>er / sie / es</b> follow the noun’s grammatical gender, not biology: <ma>der Tisch</ma> → <b>er</b> (it), <fe>die Lampe</fe> → <b>sie</b> (it), <ne>das Mädchen</ne> → <b>es</b> (she).',
      '<b>sie</b> has three meanings: she (verb ending -t), they (-en) and formal <b>Sie</b> (-en, capital S). The verb ending and capital letter tell you which one.',
      'Start with <b>Sie</b> with adults you don’t know. Switching to <b>du</b> is offered by the older or more senior person (“Wollen wir uns duzen?”).',
      '<b>man</b> = “one / people / you in general” and takes the er/sie/es verb form: <i>Man spricht hier Deutsch.</i>',
    ],
    examples: [
      ['Ich heiße Anna. Und wie heißt du?', 'My name is Anna. And what’s your name?'],
      ['Wie heißen Sie, bitte?', 'What is your name, please? (formal)'],
      ['Der Tisch ist neu. Er ist sehr schön.', 'The table is new. It is very nice.'],
      ['Das Mädchen ist neun. Es spielt Gitarre.', 'The girl is nine. She plays guitar.'],
      ['Wir wohnen in Köln. Wo wohnt ihr?', 'We live in Cologne. Where do you (all) live?'],
    ],
    quiz: [
      { type: 'mc', q: 'You meet your new boss. How do you say “Where do you live?”', options: ['Wo wohnst du?', 'Wo wohnt ihr?', 'Wo wohnen Sie?', 'Wo wohnen sie?'], answer: 2, explain: 'Formal “you” is Sie with a capital S and the -en verb ending.' },
      { type: 'mc', q: 'Die Lampe ist kaputt. ___ ist alt.', options: ['Er', 'Sie', 'Es'], answer: 1, explain: 'Lampe is feminine (die), so the pronoun is sie — even though in English it is “it”.' },
      { type: 'fill', q: 'Das Kind ist müde. ___ schläft.', answer: 'Es', explain: 'das Kind is neuter, so the pronoun is es.' },
      { type: 'mc', q: '„Sie kommen aus Spanien.“ (small s in the middle of a story about two friends) means…', options: ['She comes from Spain.', 'They come from Spain.'], answer: 1, explain: 'The -en verb ending (kommen) with sie = they. “She” would be “sie kommt”.' },
    ],
  },
  {
    id: 'noun-gender', icon: '⚥', title: 'Noun gender: der, die, das',
    intro: 'Every German noun has a grammatical gender: <ma>masculine (der)</ma>, <fe>feminine (die)</fe> or <ne>neuter (das)</ne>. All nouns are written with a <b>capital letter</b>. Always learn a noun together with its article — but these endings let you guess correctly most of the time.',
    tables: [
      { cap: 'Endings and groups that tell you the gender', head: ['<ma>Masculine – der</ma>', '<fe>Feminine – die</fe>', '<ne>Neuter – das</ne>'], rows: [
        ['male people & jobs: der Mann, der Vater, der Lehrer', 'female people: die Frau, die Mutter, die Lehrer<b>in</b>', 'young beings: das Kind, das Baby, das Kalb'],
        ['days, months, seasons: der Montag, der Mai, der Winter', '<b>-ung</b>: die Wohnung, die Zeitung', '<b>-chen, -lein</b>: das Mädchen, das Brötchen, das Fräulein'],
        ['directions & weather: der Norden, der Regen, der Wind', '<b>-heit, -keit</b>: die Freiheit, die Möglichkeit', '<b>-ment</b>: das Dokument, das Instrument'],
        ['<b>-er</b> (people/tools from verbs): der Fahrer, der Computer', '<b>-schaft</b>: die Freundschaft', '<b>-um</b>: das Museum, das Zentrum'],
        ['<b>-ling</b>: der Frühling, der Schmetterling', '<b>-ion, -tät</b>: die Nation, die Universität', 'verbs used as nouns: das Essen, das Schwimmen'],
        ['<b>-ismus</b>: der Tourismus', '<b>-ie, -ei, -ik, -ur</b>: die Familie, die Bäckerei, die Musik, die Natur', '<b>Ge-</b> words: das Gemüse, das Getränk, das Gebäude'],
        ['<b>-or</b>: der Motor, der Doktor', 'most nouns in <b>-e</b>: die Lampe, die Straße, die Tasche', 'metals, colours, hotels: das Gold, das Blau, das Hotel'],
      ] },
    ],
    points: [
      'Natural gender wins for most people (der Mann, die Frau) — but <b>-chen/-lein</b> always makes a noun neuter: <ne>das Mädchen</ne> (the girl).',
      'Female forms of jobs and nationalities add <b>-in</b>: der Arzt → <fe>die Ärztin</fe>, der Student → <fe>die Studentin</fe>, der Spanier → <fe>die Spanierin</fe>.',
      'In compound nouns the <b>last</b> word decides the gender: <ne>das Haus</ne> + <fe>die Tür</fe> → <fe>die Haustür</fe>; <fe>die Kartoffel</fe> + <ma>der Salat</ma> → <ma>der Kartoffelsalat</ma>.',
      'Watch out for exceptions to -e: <ma>der Name, der Käse, der Junge, der Kollege</ma>, <ne>das Auge, das Ende</ne>.',
      'In the <pl>plural</pl> every noun takes <b>die</b>: die Männer, die Frauen, die Kinder.',
      'Learning tip: write nouns in colours — blue for der, red for die, green for das — just like in this app.',
    ],
    examples: [
      ['der Tisch, die Lampe, das Sofa', 'the table, the lamp, the sofa'],
      ['die Zeitung, die Freiheit, die Universität', 'the newspaper, the freedom, the university'],
      ['das Mädchen, das Brötchen, das Essen', 'the girl, the bread roll, the food'],
      ['der Lehrer und die Lehrerin', 'the (male) teacher and the (female) teacher'],
      ['der Bahnhof, die Bahnhofsuhr', 'the station, the station clock'],
    ],
    quiz: [
      { type: 'mc', q: 'Which article? ___ Wohnung', options: ['der', 'die', 'das'], answer: 1, explain: 'Nouns ending in -ung are always feminine: die Wohnung.' },
      { type: 'mc', q: 'Which article? ___ Brötchen', options: ['der', 'die', 'das'], answer: 2, explain: '-chen always makes a noun neuter: das Brötchen.' },
      { type: 'mc', q: 'Which article? ___ Montag', options: ['der', 'die', 'das'], answer: 0, explain: 'Days, months and seasons are masculine: der Montag.' },
      { type: 'mc', q: 'Which article? ___ Kinderzimmer (das Kind + das Zimmer)', options: ['der', 'die', 'das'], answer: 2, explain: 'The last part, das Zimmer, decides: das Kinderzimmer.' },
      { type: 'fill', q: 'der Lehrer → die ___ (female teacher)', answer: 'Lehrerin', explain: 'Add -in for the female form: die Lehrerin.' },
    ],
  },
  {
    id: 'articles-nom-acc', icon: '🔤', title: 'Articles: der/ein/kein in nominative and accusative',
    intro: 'The article changes with the noun’s gender <b>and</b> its role in the sentence (its <b>case</b>). The <b>nominative</b> is the subject (who/what does something). The <b>accusative</b> is the direct object (who/what is affected). Good news: only the <ma>masculine</ma> changes in the accusative!',
    tables: [
      { cap: 'Definite article – “the”', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'de<b>r</b> Mann', 'di<b>e</b> Frau', 'da<b>s</b> Kind', 'di<b>e</b> Kinder'],
        ['Accusative', 'de<b>n</b> Mann', 'di<b>e</b> Frau', 'da<b>s</b> Kind', 'di<b>e</b> Kinder'],
      ] },
      { cap: 'Indefinite article – “a / an” and negative article – “no / not a”', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'ein / kein Mann', 'ein<b>e</b> / kein<b>e</b> Frau', 'ein / kein Kind', '— / kein<b>e</b> Kinder'],
        ['Accusative', 'ein<b>en</b> / kein<b>en</b> Mann', 'ein<b>e</b> / kein<b>e</b> Frau', 'ein / kein Kind', '— / kein<b>e</b> Kinder'],
      ] },
    ],
    points: [
      'Ask “Wer/Was …?” for the subject (nominative) and “Wen/Was …?” for the direct object (accusative).',
      'Only masculine changes: <b>der → den</b>, <b>ein → einen</b>, <b>kein → keinen</b>.',
      '“A/an” has no plural: <i>Ich habe Kinder.</i> But <b>kein</b> does: <i>Ich habe keine Kinder.</i>',
      'Verbs like <b>haben, brauchen, kaufen, möchten, sehen, suchen, essen, trinken</b> and <b>es gibt</b> take the accusative.',
      '<b>sein</b> and <b>heißen</b> never take the accusative: <i>Das ist ein Hund.</i> (nominative on both sides).',
    ],
    examples: [
      ['Der Mann kauft den Tisch.', 'The man buys the table.'],
      ['Ich habe einen Bruder und eine Schwester.', 'I have a brother and a sister.'],
      ['Wir brauchen keinen Fernseher.', 'We don’t need a TV.'],
      ['Es gibt hier einen Park.', 'There is a park here.'],
      ['Das ist ein Hund. Ich sehe den Hund.', 'That is a dog. I see the dog.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich kaufe ___ Computer. (der Computer, “a”)', answer: 'einen', explain: 'kaufen takes the accusative; masculine ein → einen.' },
      { type: 'mc', q: 'Siehst du ___ Frau dort?', options: ['der', 'die', 'den'], answer: 1, explain: 'Feminine does not change in the accusative: die Frau.' },
      { type: 'fill', q: 'Ich habe ___ Hunger. (no, masculine: der Hunger)', answer: 'keinen', explain: 'haben + accusative; kein → keinen for masculine nouns.' },
      { type: 'mc', q: 'Das ist ___ Tisch.', options: ['einen', 'ein'], answer: 1, explain: 'sein connects two nominatives — no accusative after “ist”.' },
      { type: 'mc', q: '___ Hund spielt im Garten.', options: ['Den', 'Der'], answer: 1, explain: 'The dog is the subject (who plays?), so nominative: der Hund.' },
    ],
  },
  {
    id: 'plural', icon: '👥', title: 'Plural of nouns',
    intro: 'German has five main plural patterns. The article in the plural is always <pl>die</pl>. Learn the plural with each new noun (dictionaries write: <i>der Tisch, -e</i>).',
    tables: [
      { cap: 'The five plural patterns', head: ['Pattern', 'Typical for', 'Singular → Plural'], rows: [
        ['<b>-e</b> (often + umlaut)', 'many masculine nouns, one-syllable nouns', 'der Tisch → die Tisch<b>e</b>; der Stuhl → die St<b>ü</b>hl<b>e</b>'],
        ['<b>-(e)n</b>', 'almost all feminine nouns; -in → -innen', 'die Lampe → die Lampe<b>n</b>; die Frau → die Frau<b>en</b>; die Lehrerin → die Lehrerin<b>nen</b>'],
        ['<b>-er</b> (+ umlaut if possible)', 'many short neuter nouns', 'das Kind → die Kind<b>er</b>; das Buch → die B<b>ü</b>ch<b>er</b>'],
        ['<b>– / umlaut</b> (no ending)', 'masc./neut. in -er, -el, -en, -chen, -lein', 'der Lehrer → die Lehrer; das Mädchen → die Mädchen; der Vater → die V<b>ä</b>ter'],
        ['<b>-s</b>', 'foreign words, abbreviations, words ending in a vowel', 'das Auto → die Auto<b>s</b>; das Handy → die Handy<b>s</b>; der Opa → die Opa<b>s</b>'],
      ] },
    ],
    points: [
      'Feminine nouns are the easiest: about 90% take <b>-(e)n</b>, and never an umlaut in this group.',
      'Nouns in <b>-chen</b> and <b>-lein</b> never change: das Brötchen → die Brötchen.',
      'Numbers above one need the plural: <i>ein Apfel, zwei Äpfel</i>.',
      'Some nouns have no plural (die Milch, das Obst) or no singular (die Eltern, die Leute).',
    ],
    examples: [
      ['Ich habe zwei Brüder und drei Schwestern.', 'I have two brothers and three sisters.'],
      ['Die Kinder spielen mit den Autos.', 'The children play with the cars.'],
      ['Wie viele Zimmer hat die Wohnung?', 'How many rooms does the flat have?'],
      ['Die Lehrerinnen sind sehr nett.', 'The (female) teachers are very nice.'],
    ],
    quiz: [
      { type: 'fill', q: 'eine Tasche → zwei ___', answer: 'Taschen', explain: 'Feminine nouns ending in -e add -n.' },
      { type: 'fill', q: 'ein Buch → drei ___', answer: 'Bücher', explain: 'Short neuter noun: -er + umlaut → Bücher.' },
      { type: 'mc', q: 'Plural of das Zimmer?', options: ['die Zimmern', 'die Zimmers', 'die Zimmer'], answer: 2, explain: 'Neuter nouns ending in -er add nothing: die Zimmer.' },
      { type: 'mc', q: 'Plural of das Hotel?', options: ['die Hotels', 'die Hotele', 'die Hoteler'], answer: 0, explain: 'Foreign words usually take -s: die Hotels.' },
    ],
  },
  {
    id: 'present-tense', icon: '⚙️', title: 'Verbs in the present tense',
    intro: 'German verbs change their ending for every person. Take the infinitive (<i>wohnen</i>), remove <b>-en</b> to get the stem (<i>wohn-</i>) and add the endings below. The present tense also expresses the future: <i>Morgen fahre ich nach Berlin.</i>',
    tables: [
      { cap: 'Regular verbs', head: ['Person', 'wohnen (live)', 'arbeiten (work)*', 'heißen (be called)**', 'Ending'], rows: [
        ['ich', 'wohn<b>e</b>', 'arbeit<b>e</b>', 'heiß<b>e</b>', '-e'],
        ['du', 'wohn<b>st</b>', 'arbeit<b>est</b>', 'heiß<b>t</b>', '-st'],
        ['er / sie / es', 'wohn<b>t</b>', 'arbeit<b>et</b>', 'heiß<b>t</b>', '-t'],
        ['wir', 'wohn<b>en</b>', 'arbeit<b>en</b>', 'heiß<b>en</b>', '-en'],
        ['ihr', 'wohn<b>t</b>', 'arbeit<b>et</b>', 'heiß<b>t</b>', '-t'],
        ['sie / Sie', 'wohn<b>en</b>', 'arbeit<b>en</b>', 'heiß<b>en</b>', '-en'],
      ] },
      { cap: 'The two most important irregular verbs', head: ['Person', 'sein (to be)', 'haben (to have)', 'werden (to become)'], rows: [
        ['ich', 'bin', 'habe', 'werde'], ['du', 'bist', 'ha<b>st</b>', 'wir<b>st</b>'], ['er / sie / es', 'ist', 'ha<b>t</b>', 'wir<b>d</b>'],
        ['wir', 'sind', 'haben', 'werden'], ['ihr', 'seid', 'habt', 'werdet'], ['sie / Sie', 'sind', 'haben', 'werden'],
      ] },
      { cap: 'Stem-changing verbs (change only in du and er/sie/es)', head: ['Change', 'Infinitive', 'du', 'er / sie / es'], rows: [
        ['a → ä', 'fahren, schlafen, tragen, waschen', 'f<b>ä</b>hrst, schl<b>ä</b>fst', 'f<b>ä</b>hrt, schl<b>ä</b>ft'],
        ['e → i', 'essen, sprechen, helfen, geben, nehmen', '<b>i</b>sst, spr<b>i</b>chst, n<b>imm</b>st', '<b>i</b>sst, spr<b>i</b>cht, n<b>imm</b>t'],
        ['e → ie', 'sehen, lesen, empfehlen', 's<b>ie</b>hst, l<b>ie</b>st', 's<b>ie</b>ht, l<b>ie</b>st'],
        ['au → äu', 'laufen', 'l<b>äu</b>fst', 'l<b>äu</b>ft'],
      ] },
    ],
    points: [
      '* Stems ending in <b>-t, -d</b> or consonant + m/n (arbeiten, finden, öffnen, rechnen) add an <b>e</b> before -st and -t: du arbeit<b>e</b>st, er find<b>e</b>t.',
      '** Stems ending in <b>-s, -ß, -z, -x</b> only add <b>-t</b> for du: du heißt, du tanzt, du reist.',
      'wir and sie/Sie always look like the infinitive (except sein: wir sind).',
      'Stem changes never happen in ich, wir, ihr or sie/Sie: <i>ich fahre</i> but <i>du fährst</i>.',
      'German has only one present tense: <i>ich lerne</i> = I learn / I am learning / I do learn.',
    ],
    examples: [
      ['Ich wohne in Berlin und arbeite bei Siemens.', 'I live in Berlin and work at Siemens.'],
      ['Du sprichst sehr gut Deutsch!', 'You speak German very well!'],
      ['Er fährt jeden Tag mit dem Fahrrad.', 'He cycles every day.'],
      ['Wir sind müde und haben Hunger.', 'We are tired and hungry.'],
      ['Was isst du gern?', 'What do you like to eat?'],
    ],
    quiz: [
      { type: 'fill', q: 'Er ___ aus Italien. (kommen)', answer: 'kommt', explain: 'er/sie/es → stem + -t: kommt.' },
      { type: 'fill', q: 'Du ___ ein Buch. (lesen)', answer: 'liest', explain: 'lesen changes e → ie, and the stem ends in -s, so only -t: du liest.' },
      { type: 'fill', q: 'Sie (she) ___ als Ärztin. (arbeiten)', answer: 'arbeitet', explain: 'Stem ending in -t needs an extra e: arbeitet.' },
      { type: 'mc', q: 'Ihr ___ sehr nett.', options: ['sind', 'seid', 'seit'], answer: 1, explain: 'sein with ihr → ihr seid. (seit = since)' },
      { type: 'mc', q: 'Wir ___ nach Hamburg.', options: ['fährt', 'fahren', 'fährst'], answer: 1, explain: 'No stem change with wir: wir fahren.' },
    ],
  },
  {
    id: 'possessives', icon: '🏷️', title: 'Possessive articles (mein, dein, sein, ihr…)',
    intro: 'Possessive articles say who something belongs to. Their <b>stem</b> depends on the owner, their <b>ending</b> depends on the noun that follows — exactly like <b>ein / kein</b>.',
    tables: [
      { cap: 'Which stem? (owner)', head: ['Owner', 'Possessive', 'Owner', 'Possessive'], rows: [
        ['ich', '<b>mein</b> (my)', 'wir', '<b>unser</b> (our)'],
        ['du', '<b>dein</b> (your)', 'ihr', '<b>euer</b> (your)'],
        ['er / es', '<b>sein</b> (his / its)', 'sie (they)', '<b>ihr</b> (their)'],
        ['sie (she)', '<b>ihr</b> (her)', 'Sie (formal)', '<b>Ihr</b> (your)'],
      ] },
      { cap: 'Endings (example: mein)', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'mein Vater', 'mein<b>e</b> Mutter', 'mein Kind', 'mein<b>e</b> Eltern'],
        ['Accusative', 'mein<b>en</b> Vater', 'mein<b>e</b> Mutter', 'mein Kind', 'mein<b>e</b> Eltern'],
      ] },
    ],
    points: [
      '<b>sein</b> = his (and its), <b>ihr</b> = her or their, <b>Ihr</b> = your (formal). Look at the owner: <i>Peter und seine Frau</i>, <i>Anna und ihr Mann</i>.',
      'The ending matches the thing owned, not the owner: <i>Anna und ihr<b>e</b> Bruder</i> ✗ → <i>Anna und ihr Bruder</i> ✓ (der Bruder).',
      '<b>euer</b> loses its second e when it gets an ending: eu<b>re</b> Wohnung, eu<b>ren</b> Hund.',
    ],
    examples: [
      ['Das ist mein Bruder und das ist meine Schwester.', 'This is my brother and this is my sister.'],
      ['Wo ist dein Handy?', 'Where is your phone?'],
      ['Thomas besucht seine Eltern.', 'Thomas visits his parents.'],
      ['Maria liebt ihren Hund.', 'Maria loves her dog.'],
      ['Ist das Ihr Koffer, Frau Weber?', 'Is that your suitcase, Mrs Weber?'],
    ],
    quiz: [
      { type: 'fill', q: 'Lisa sucht ___ Schlüssel. (her; der Schlüssel)', answer: 'ihren', explain: 'Owner Lisa → ihr-; masculine accusative → ihren.' },
      { type: 'mc', q: 'Herr Klein, ist das ___ Auto?', options: ['dein', 'Ihr', 'sein'], answer: 1, explain: 'Formal address → Ihr with a capital I.' },
      { type: 'mc', q: 'Paul und ___ Freundin gehen ins Kino.', options: ['ihre', 'seine', 'sein'], answer: 1, explain: 'Owner Paul → sein-; die Freundin is feminine → seine.' },
      { type: 'fill', q: 'Wir besuchen ___ Oma. (our)', answer: 'unsere', explain: 'unser + -e for feminine: unsere Oma.' },
    ],
  },
  {
    id: 'pronouns-acc', icon: '🎯', title: 'Accusative pronouns (mich, dich, ihn…)',
    intro: 'When a pronoun is the direct object, it takes its accusative form. Only <b>ich, du, er, wir, ihr</b> really change — <b>sie, es, Sie</b> stay the same.',
    tables: [
      { cap: 'Nominative → Accusative', head: ['Nominative', 'Accusative', 'English'], rows: [
        ['ich', '<b>mich</b>', 'me'], ['du', '<b>dich</b>', 'you'], ['<ma>er</ma>', '<b>ihn</b>', 'him / it'], ['<fe>sie</fe>', 'sie', 'her / it'], ['<ne>es</ne>', 'es', 'it'],
        ['wir', '<b>uns</b>', 'us'], ['ihr', '<b>euch</b>', 'you (all)'], ['<pl>sie</pl>', 'sie', 'them'], ['Sie', 'Sie', 'you (formal)'],
      ] },
    ],
    points: [
      'er → <b>ihn</b> works like der → <b>den</b>: <i>Der Film? Ich finde ihn super.</i>',
      'Prepositions <b>für, ohne, gegen, durch, um</b> are always followed by the accusative: <i>für dich, ohne mich</i>.',
      'Use the pronoun that matches the noun’s gender: <i>Wo ist der Schlüssel? – Ich habe ihn.</i>',
    ],
    examples: [
      ['Ich liebe dich.', 'I love you.'],
      ['Kennst du ihn?', 'Do you know him?'],
      ['Das Geschenk ist für euch.', 'The present is for you (all).'],
      ['Der Kaffee? Ich trinke ihn ohne Zucker.', 'The coffee? I drink it without sugar.'],
      ['Ich besuche euch am Sonntag.', 'I’ll visit you (all) on Sunday.'],
    ],
    quiz: [
      { type: 'fill', q: 'Wo ist mein Pullover? – Ich sehe ___ nicht. (der Pullover)', answer: 'ihn', explain: 'Masculine object → ihn.' },
      { type: 'mc', q: 'Ich rufe ___ morgen an. (you, informal)', options: ['du', 'dich', 'dir'], answer: 1, explain: 'anrufen takes the accusative: dich.' },
      { type: 'fill', q: 'Das ist für ___. (us)', answer: 'uns', explain: 'für + accusative: uns.' },
      { type: 'mc', q: 'Die Tasche ist schön. Ich kaufe ___.', options: ['ihn', 'sie', 'es'], answer: 1, explain: 'die Tasche → sie (also in the accusative).' },
    ],
  },
  {
    id: 'word-order', icon: '🧩', title: 'Word order: verb second, questions, separable verbs',
    intro: 'The most important rule in German: in a statement the conjugated verb is always in <b>position 2</b>. Position 1 can be the subject, a time, a place or an object.',
    tables: [
      { cap: 'Statements and questions', head: ['Position 1', 'Position 2 (verb)', 'Rest', 'End'], rows: [
        ['Ich', '<b>lerne</b>', 'heute Deutsch.', ''],
        ['Heute', '<b>lerne</b>', 'ich Deutsch.', ''],
        ['Wann', '<b>lernst</b>', 'du Deutsch?', '(W-question)'],
        ['—', '<b>Lernst</b>', 'du heute Deutsch?', '(yes/no: verb first)'],
        ['Ich', '<b>stehe</b>', 'um 7 Uhr', '<b>auf</b>. (separable)'],
        ['Ich', '<b>möchte</b>', 'heute Deutsch', '<b>lernen</b>. (modal)'],
      ] },
      { cap: 'Common separable prefixes', head: ['Prefix', 'Verb', 'Sentence'], rows: [
        ['an-', 'anrufen (call)', 'Ich <b>rufe</b> dich morgen <b>an</b>.'],
        ['auf-', 'aufstehen (get up)', 'Er <b>steht</b> früh <b>auf</b>.'],
        ['ein-', 'einkaufen (shop)', 'Wir <b>kaufen</b> im Supermarkt <b>ein</b>.'],
        ['mit-', 'mitkommen (come along)', '<b>Kommst</b> du <b>mit</b>?'],
        ['fern-', 'fernsehen (watch TV)', 'Sie <b>sieht</b> abends <b>fern</b>.'],
        ['aus-, zu-, ab-, zurück-', 'ausgehen, zumachen, abholen, zurückkommen', 'Ich <b>hole</b> dich <b>ab</b>.'],
      ] },
    ],
    points: [
      'If something other than the subject comes first, the subject moves <b>behind</b> the verb: <i>Morgen <b>fahre ich</b> nach Wien.</i>',
      'W-words: <b>wer</b> (who), <b>was</b> (what), <b>wo</b> (where), <b>woher</b> (where from), <b>wohin</b> (where to), <b>wann</b> (when), <b>wie</b> (how), <b>warum</b> (why), <b>wie viel</b> (how much).',
      'Separable verbs: the prefix (stressed) goes to the <b>end</b> of the clause. Inseparable prefixes <b>be-, ver-, er-, ent-, emp-, ge-, zer-, miss-</b> never separate: <i>Ich verstehe dich.</i>',
      '<b>Satzklammer</b> (sentence bracket): verb part 1 in position 2, verb part 2 at the end — with separable verbs, modal verbs and later the Perfekt.',
      '<b>und, aber, oder, denn, sondern</b> stand at “position 0” and do not change the word order: <i>Ich bin müde, <b>aber</b> ich arbeite.</i>',
    ],
    examples: [
      ['Am Wochenende besuche ich meine Oma.', 'At the weekend I visit my grandma.'],
      ['Woher kommen Sie?', 'Where are you from?'],
      ['Sprichst du Englisch?', 'Do you speak English?'],
      ['Der Zug fährt um 8 Uhr ab.', 'The train leaves at 8 o’clock.'],
      ['Ich kaufe heute ein, denn morgen ist Sonntag.', 'I’m doing the shopping today, because tomorrow is Sunday.'],
    ],
    quiz: [
      { type: 'order', answer: 'Morgen fahre ich nach Berlin', explain: 'Time in position 1 → verb in position 2 → then the subject.' },
      { type: 'order', answer: 'Ich rufe dich heute Abend an', explain: 'anrufen is separable: rufe in position 2, an at the end.' },
      { type: 'mc', q: 'Which is a correct yes/no question?', options: ['Du hast Zeit?', 'Hast du Zeit?', 'Zeit du hast?'], answer: 1, explain: 'Yes/no questions start with the verb.' },
      { type: 'mc', q: 'Which sentence is correct?', options: ['Ich stehe den Text nicht ver.', 'Ich verstehe den Text nicht.'], answer: 1, explain: 'ver- is an inseparable prefix: verstehen never splits.' },
    ],
  },
  {
    id: 'modal-verbs', icon: '🔧', title: 'Modal verbs (können, müssen, wollen…)',
    intro: 'Modal verbs express ability, obligation, wish or permission. The modal verb is conjugated in position 2, the main verb goes to the <b>end</b> in the infinitive.',
    tables: [
      { cap: 'Conjugation — note: ich and er/sie/es have no ending and are identical', head: ['', 'können (can)', 'müssen (must)', 'wollen (want)', 'dürfen (may)', 'sollen (should)', 'möchten (would like)'], rows: [
        ['ich', 'k<b>a</b>nn', 'm<b>u</b>ss', 'w<b>i</b>ll', 'd<b>a</b>rf', 'soll', 'möchte'],
        ['du', 'k<b>a</b>nnst', 'm<b>u</b>sst', 'w<b>i</b>llst', 'd<b>a</b>rfst', 'sollst', 'möchtest'],
        ['er / sie / es', 'k<b>a</b>nn', 'm<b>u</b>ss', 'w<b>i</b>ll', 'd<b>a</b>rf', 'soll', 'möchte'],
        ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
        ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt', 'möchtet'],
        ['sie / Sie', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
      ] },
    ],
    points: [
      '<b>können</b> ability/possibility · <b>müssen</b> necessity · <b>wollen</b> strong wish/plan · <b>möchten</b> polite wish · <b>dürfen</b> permission · <b>sollen</b> someone else’s advice or order.',
      '<b>nicht müssen</b> = don’t have to; <b>nicht dürfen</b> = mustn’t: <i>Du musst nicht kommen</i> (not necessary) vs <i>Du darfst nicht rauchen</i> (forbidden).',
      'With a separable verb at the end, it stays together: <i>Ich muss um 6 Uhr <b>aufstehen</b>.</i>',
      '<b>mögen</b> (ich mag, du magst, er mag) is used with nouns: <i>Ich mag Kaffee.</i> <b>möchten</b> is its polite form.',
    ],
    examples: [
      ['Kannst du mir helfen?', 'Can you help me?'],
      ['Ich muss heute lange arbeiten.', 'I have to work late today.'],
      ['Hier darf man nicht parken.', 'You aren’t allowed to park here.'],
      ['Ich möchte einen Kaffee, bitte.', 'I’d like a coffee, please.'],
      ['Der Arzt sagt, ich soll mehr schlafen.', 'The doctor says I should sleep more.'],
    ],
    quiz: [
      { type: 'fill', q: 'Er ___ sehr gut schwimmen. (können)', answer: 'kann', explain: 'Modal verbs have no ending for er/sie/es: er kann.' },
      { type: 'order', answer: 'Ich muss morgen früh aufstehen', explain: 'Modal in position 2, infinitive (aufstehen, together) at the end.' },
      { type: 'mc', q: 'The doctor’s advice: “Sie ___ nicht rauchen.” (you mustn’t)', options: ['müssen', 'dürfen'], answer: 1, explain: 'nicht dürfen = mustn’t (forbidden). nicht müssen = don’t have to.' },
      { type: 'fill', q: 'Du ___ heute nicht kommen, es ist kein Unterricht. (don’t have to)', answer: 'musst', explain: 'nicht müssen = not necessary: du musst nicht.' },
    ],
  },
  {
    id: 'negation', icon: '🚫', title: 'Negation: nicht or kein?',
    intro: 'German has two words for “not”: <b>kein</b> negates nouns that would have <i>ein</i> or no article; <b>nicht</b> negates everything else (verbs, adjectives, adverbs, nouns with der/die/das or a possessive, names).',
    tables: [
      { cap: 'kein vs nicht', head: ['Positive', 'Negative', 'Why'], rows: [
        ['Ich habe <b>ein</b> Auto.', 'Ich habe <b>kein</b> Auto.', 'ein + noun → kein'],
        ['Ich trinke Kaffee.', 'Ich trinke <b>keinen</b> Kaffee.', 'noun without article → kein'],
        ['Ich kaufe <b>das</b> Auto.', 'Ich kaufe das Auto <b>nicht</b>.', 'definite article → nicht'],
        ['Das ist <b>mein</b> Handy.', 'Das ist <b>nicht</b> mein Handy.', 'possessive → nicht'],
        ['Er ist müde.', 'Er ist <b>nicht</b> müde.', 'adjective → nicht'],
        ['Ich schlafe.', 'Ich schlafe <b>nicht</b>.', 'verb → nicht at the end'],
      ] },
    ],
    points: [
      '<b>nicht</b> usually goes at the end of the clause, but <b>before</b> adjectives, places, infinitives and separable prefixes: <i>Ich komme heute <b>nicht</b> mit.</i> <i>Er wohnt <b>nicht</b> in Berlin.</i>',
      'To negate one specific part, put <b>nicht</b> directly before it — often with <b>sondern</b>: <i>Nicht ich, sondern mein Bruder.</i>',
      'Answer a negative question with <b>doch</b> to contradict it: <i>Hast du keine Zeit? – <b>Doch</b>, ich habe Zeit!</i>',
      'Other negative words: <b>nie</b> (never), <b>nichts</b> (nothing), <b>niemand</b> (nobody), <b>nirgends</b> (nowhere).',
    ],
    examples: [
      ['Ich habe keine Zeit.', 'I have no time.'],
      ['Das ist nicht mein Problem.', 'That’s not my problem.'],
      ['Wir fahren heute nicht.', 'We are not driving today.'],
      ['Kommst du nicht mit? – Doch!', 'Aren’t you coming? – Yes, I am!'],
    ],
    quiz: [
      { type: 'mc', q: 'Ich habe ___ Geschwister.', options: ['nicht', 'keine'], answer: 1, explain: 'Noun without an article → kein; plural → keine.' },
      { type: 'mc', q: 'Das Wetter ist ___ gut.', options: ['nicht', 'kein'], answer: 0, explain: 'Adjective → nicht.' },
      { type: 'mc', q: 'Bist du nicht müde? – ___, ich bin sehr müde!', options: ['Ja', 'Doch', 'Nein'], answer: 1, explain: 'Doch contradicts a negative question.' },
      { type: 'fill', q: 'Ich trinke ___ Alkohol. (der Alkohol)', answer: 'keinen', explain: 'kein + masculine accusative → keinen.' },
    ],
  },
  {
    id: 'imperative', icon: '📢', title: 'The imperative (commands and requests)',
    intro: 'There are three forms, one for each “you”. Add <b>bitte</b> to make it polite.',
    tables: [
      { cap: 'Forming the imperative', head: ['Form', 'How', 'kommen', 'nehmen', 'aufstehen', 'sein'], rows: [
        ['du', 'du-form without -st and without du', 'Komm!', 'N<b>imm</b>!', 'Steh auf!', 'S<b>ei</b>!'],
        ['ihr', 'ihr-form without ihr', 'Kommt!', 'Nehmt!', 'Steht auf!', 'Seid!'],
        ['Sie', 'Sie-form, verb first', 'Kommen Sie!', 'Nehmen Sie!', 'Stehen Sie auf!', 'Seien Sie!'],
      ] },
    ],
    points: [
      'e → i/ie stem changes stay in the du-form (<i>Lies! Iss! Hilf!</i>), but a → ä does <b>not</b>: <i>Fahr! Schlaf!</i>',
      'Stems in -t/-d add -e: <i>Arbeite! Warte!</i>',
      'Soften with <b>bitte, mal, doch</b>: <i>Komm doch mal vorbei!</i>',
    ],
    examples: [
      ['Komm bitte her!', 'Come here, please!'],
      ['Nehmen Sie Platz!', 'Take a seat!'],
      ['Seid leise, das Baby schläft!', 'Be quiet, the baby is sleeping!'],
      ['Ruf mich morgen an!', 'Call me tomorrow!'],
    ],
    quiz: [
      { type: 'fill', q: '(du, lesen) ___ den Text!', answer: 'Lies', explain: 'du liest → Lies! (e → ie stays).' },
      { type: 'fill', q: '(du, fahren) ___ langsam!', answer: 'Fahr', explain: 'a → ä disappears in the imperative: Fahr! (also: Fahre!)' },
      { type: 'mc', q: 'Formal: “Please wait.”', options: ['Warte bitte!', 'Warten Sie bitte!', 'Wartet bitte!'], answer: 1, explain: 'Sie-form: verb + Sie.' },
    ],
  },
  {
    id: 'time-prepositions', icon: '🕒', title: 'Time: am, um, im — and numbers',
    intro: 'Three little words cover most time expressions: <b>am</b> for days and parts of the day, <b>um</b> for clock times, <b>im</b> for months and seasons.',
    tables: [
      { cap: 'Prepositions of time', head: ['Preposition', 'Used with', 'Example'], rows: [
        ['<b>am</b>', 'days, dates, parts of the day', 'am Montag, am 3. Mai, am Abend, am Wochenende'],
        ['<b>um</b>', 'clock times', 'um 8 Uhr, um halb neun'],
        ['<b>im</b>', 'months, seasons', 'im Juli, im Sommer'],
        ['—', 'years (no preposition!)', '2024 / im Jahr 2024'],
        ['<b>von … bis</b>', 'from … until', 'von 9 bis 17 Uhr'],
        ['<b>in der Nacht</b>', 'exception', 'in der Nacht'],
      ] },
      { cap: 'Telling the time (informal)', head: ['Time', 'German'], rows: [
        ['8:15', 'Viertel nach acht'], ['8:30', '<b>halb neun</b> (half towards nine!)'], ['8:45', 'Viertel vor neun'], ['8:20', 'zwanzig nach acht'], ['8:35', 'fünf nach halb neun'],
      ] },
    ],
    points: [
      'Careful: <b>halb neun</b> = 8:30, not 9:30.',
      'Numbers 21–99 are said “backwards”: 21 = <b>einundzwanzig</b> (one-and-twenty), 47 = siebenundvierzig.',
      'Official time uses 24 hours: <i>Der Zug fährt um 17:45 Uhr (siebzehn Uhr fünfundvierzig).</i>',
    ],
    examples: [
      ['Am Samstag stehe ich um zehn Uhr auf.', 'On Saturday I get up at ten.'],
      ['Im Winter fahren wir Ski.', 'In winter we go skiing.'],
      ['Der Kurs ist von neun bis zwölf.', 'The course is from nine until twelve.'],
      ['Es ist halb acht.', 'It’s half past seven.'],
    ],
    quiz: [
      { type: 'mc', q: 'Wir treffen uns ___ Freitag.', options: ['um', 'am', 'im'], answer: 1, explain: 'Days → am.' },
      { type: 'mc', q: '„halb sieben“ is…', options: ['7:30', '6:30', '6:00'], answer: 1, explain: 'halb sieben = half towards seven = 6:30.' },
      { type: 'fill', q: 'Ich habe ___ August Urlaub.', answer: 'im', explain: 'Months → im.' },
      { type: 'fill', q: 'Write 34 in words: ___', answer: 'vierunddreißig', explain: 'Units first, then tens: vier-und-dreißig.' },
    ],
  },
];
