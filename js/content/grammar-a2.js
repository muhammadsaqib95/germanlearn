/* A2 grammar reference. */
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.A2 = [
  {
    id: 'dative-case', icon: '🎁', title: 'The dative case',
    intro: 'The <b>dative</b> is the indirect object — the person who receives something or for whom something is done (ask <b>Wem?</b> “to/for whom?”). It is also used after certain prepositions and verbs. In the dative <b>every</b> gender changes, and plural nouns add <b>-n</b>.',
    tables: [
      { cap: 'Articles in the dative', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'der / ein Mann', 'die / eine Frau', 'das / ein Kind', 'die / – Kinder'],
        ['Accusative', 'de<b>n</b> / ein<b>en</b> Mann', 'die / eine Frau', 'das / ein Kind', 'die / – Kinder'],
        ['<b>Dative</b>', 'de<b>m</b> / ein<b>em</b> Mann', 'de<b>r</b> / ein<b>er</b> Frau', 'de<b>m</b> / ein<b>em</b> Kind', 'de<b>n</b> / – Kinder<b>n</b>'],
      ] },
      { cap: 'Common verbs with a dative object', head: ['Verb', 'Example'], rows: [
        ['helfen (help)', 'Ich helfe <b>dem</b> Mann.'],
        ['danken (thank)', 'Wir danken <b>Ihnen</b>.'],
        ['gefallen (please / like)', 'Das Kleid gefällt <b>mir</b>.'],
        ['gehören (belong to)', 'Das Buch gehört <b>der</b> Lehrerin.'],
        ['schmecken (taste good to)', 'Schmeckt <b>dir</b> die Suppe?'],
        ['passen (fit / suit)', 'Die Hose passt <b>ihm</b> nicht.'],
        ['gratulieren, antworten, glauben, wehtun', 'Mein Kopf tut <b>mir</b> weh.'],
      ] },
    ],
    points: [
      'Dative endings follow the pattern <b>-m, -r, -m, -n</b> (masc., fem., neut., plural). Possessives and kein take the same endings: mein<b>em</b>, mein<b>er</b>, kein<b>en</b> Kindern.',
      'Plural nouns get an extra <b>-n</b> in the dative (mit den Kinder<b>n</b>) — unless the plural already ends in -n or -s (mit den Frauen, mit den Autos).',
      'Verbs of giving/telling often have two objects: person in the <b>dative</b>, thing in the <b>accusative</b>: <i>Ich gebe <b>dem Kind</b> (D) <b>einen Apfel</b> (A).</i> Similarly: schenken, schicken, zeigen, erklären, bringen, sagen.',
      'Word order with two nouns: dative before accusative. With a pronoun: pronoun first — <i>Ich gebe <b>ihn</b> dem Kind.</i>',
    ],
    examples: [
      ['Ich schenke meiner Mutter Blumen.', 'I’m giving my mother flowers.'],
      ['Kannst du dem Kind helfen?', 'Can you help the child?'],
      ['Der Film hat mir gut gefallen.', 'I really liked the film.'],
      ['Wem gehört der Schlüssel?', 'Whose key is this? (To whom does the key belong?)'],
      ['Wir spielen mit den Kindern.', 'We’re playing with the children.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich helfe ___ Frau. (die Frau)', answer: 'der', explain: 'helfen + dative; feminine dative: der.' },
      { type: 'fill', q: 'Er gibt ___ Hund einen Knochen. (der Hund)', answer: 'dem', explain: 'The receiver is dative; masculine dative: dem.' },
      { type: 'mc', q: 'Ich schreibe ___ Freunden eine E-Mail.', options: ['den', 'dem', 'die'], answer: 0, explain: 'Dative plural: den (+ -n on the noun: Freunden).' },
      { type: 'mc', q: 'Das Auto gehört ___ Vater.', options: ['meinen', 'meinem', 'meiner'], answer: 1, explain: 'gehören + dative; masculine → meinem.' },
    ],
  },
  {
    id: 'pronouns-all-cases', icon: '👥', title: 'Personal pronouns in all cases',
    intro: 'Here is the complete table of personal pronouns: nominative (subject), accusative (direct object) and dative (indirect object). Learn it row by row.',
    tables: [
      { cap: 'Personal pronouns', head: ['Nominative', 'Accusative', 'Dative', 'English'], rows: [
        ['ich', 'mich', '<b>mir</b>', 'I / me / to me'],
        ['du', 'dich', '<b>dir</b>', 'you'],
        ['<ma>er</ma>', 'ihn', '<b>ihm</b>', 'he / him'],
        ['<fe>sie</fe>', 'sie', '<b>ihr</b>', 'she / her'],
        ['<ne>es</ne>', 'es', '<b>ihm</b>', 'it'],
        ['wir', 'uns', '<b>uns</b>', 'we / us'],
        ['ihr', 'euch', '<b>euch</b>', 'you (all)'],
        ['<pl>sie</pl>', 'sie', '<b>ihnen</b>', 'they / them'],
        ['Sie', 'Sie', '<b>Ihnen</b>', 'you (formal)'],
      ] },
    ],
    points: [
      'Watch out for <b>ihr</b>: it can be “you all” (nominative), “to her” (dative) or “her/their” (possessive).',
      'er and es share the dative <b>ihm</b>; masculine and neuter look the same in the dative, just like dem.',
      'After a dative preposition, use the dative pronoun: <i>mit <b>mir</b>, bei <b>dir</b>, zu <b>ihm</b>, von <b>ihnen</b></i>.',
      'Two pronouns: accusative before dative — <i>Ich gebe <b>es ihm</b>.</i> (it to him)',
      'Typical dative phrases: <i>Wie geht es <b>dir/Ihnen</b>? Mir ist kalt. Mir ist schlecht. Es tut mir leid.</i>',
    ],
    examples: [
      ['Wie geht es Ihnen? – Mir geht es gut, danke.', 'How are you? – I’m fine, thanks.'],
      ['Ich rufe ihn an und erzähle ihm alles.', 'I’ll call him and tell him everything.'],
      ['Kommst du mit uns?', 'Are you coming with us?'],
      ['Gib es mir, bitte!', 'Give it to me, please!'],
      ['Die Schuhe gefallen ihr.', 'She likes the shoes.'],
    ],
    quiz: [
      { type: 'fill', q: 'Kannst du ___ helfen? (me)', answer: 'mir', explain: 'helfen + dative: mir.' },
      { type: 'fill', q: 'Ich danke ___ für die Hilfe. (you, formal)', answer: 'Ihnen', explain: 'danken + dative; formal: Ihnen.' },
      { type: 'mc', q: 'Ich gehe heute mit ___ ins Kino. (him)', options: ['ihn', 'ihm', 'er'], answer: 1, explain: 'mit + dative: ihm.' },
      { type: 'mc', q: 'Meine Eltern? Ich schreibe ___ jede Woche.', options: ['sie', 'ihnen', 'ihren'], answer: 1, explain: 'schreiben + person in the dative plural: ihnen.' },
      { type: 'mc', q: 'Das Buch? Ich gebe ___.', options: ['ihm es', 'es ihm'], answer: 1, explain: 'Two pronouns: accusative before dative.' },
    ],
  },
  {
    id: 'prepositions-cases', icon: '📍', title: 'Prepositions: accusative, dative and two-way',
    intro: 'Every preposition requires a specific case. Learn them in three groups — the two-way prepositions depend on whether there is <b>movement towards a place</b> (Wohin? → accusative) or a <b>location</b> (Wo? → dative).',
    tables: [
      { cap: 'Prepositions by case', head: ['Always accusative', 'Always dative', 'Two-way (Wo? Dat. / Wohin? Acc.)'], rows: [
        ['<b>durch</b> (through)', '<b>aus</b> (out of, from)', '<b>an</b> (at, on – vertical)'],
        ['<b>für</b> (for)', '<b>bei</b> (at, near, with)', '<b>auf</b> (on – horizontal)'],
        ['<b>gegen</b> (against)', '<b>mit</b> (with, by)', '<b>hinter</b> (behind)'],
        ['<b>ohne</b> (without)', '<b>nach</b> (after, to – places)', '<b>in</b> (in, into)'],
        ['<b>um</b> (around, at – time)', '<b>seit</b> (since, for – time)', '<b>neben</b> (next to)'],
        ['<b>bis</b> (until)', '<b>von</b> (from, of)', '<b>über</b> (above, over)'],
        ['', '<b>zu</b> (to)', '<b>unter</b> (under)'],
        ['', '<b>gegenüber</b> (opposite)', '<b>vor</b> (in front of, before)'],
        ['', '', '<b>zwischen</b> (between)'],
      ] },
      { cap: 'Contractions', head: ['Full form', 'Short', 'Full form', 'Short'], rows: [
        ['an dem', '<b>am</b>', 'zu dem', '<b>zum</b>'], ['in dem', '<b>im</b>', 'zu der', '<b>zur</b>'], ['an das', '<b>ans</b>', 'von dem', '<b>vom</b>'], ['in das', '<b>ins</b>', 'bei dem', '<b>beim</b>'],
      ] },
      { cap: 'Two-way prepositions in action', head: ['Wo? (location → dative)', 'Wohin? (direction → accusative)'], rows: [
        ['Das Buch liegt auf <b>dem</b> Tisch.', 'Ich lege das Buch auf <b>den</b> Tisch.'],
        ['Ich bin in <b>der</b> Küche.', 'Ich gehe in <b>die</b> Küche.'],
        ['Das Bild hängt an <b>der</b> Wand.', 'Ich hänge das Bild an <b>die</b> Wand.'],
        ['Die Katze sitzt unter <b>dem</b> Sofa.', 'Die Katze läuft unter <b>das</b> Sofa.'],
      ] },
    ],
    points: [
      'Memory trick for dative prepositions: sing them — <i>aus, bei, mit, nach, seit, von, zu</i>.',
      'Verb pairs for location/direction: <b>liegen / legen, stehen / stellen, sitzen / setzen, hängen / hängen</b>. The first ones (Wo?) → dative, the second ones (Wohin?) → accusative.',
      'Going places: <b>nach</b> + cities/countries without an article (nach Berlin), <b>in</b> + countries with an article (in die Schweiz), <b>zu</b> + people/shops (zum Arzt), <b>nach Hause</b> (home) vs <b>zu Hause</b> (at home).',
      '<b>seit</b> + present tense = “for/since”: <i>Ich wohne <b>seit</b> drei Jahren hier.</i> (I have been living here for three years.)',
    ],
    examples: [
      ['Ich fahre mit dem Bus zur Arbeit.', 'I take the bus to work.'],
      ['Nach dem Essen gehen wir ins Kino.', 'After the meal we’re going to the cinema.'],
      ['Das Geschenk ist für dich.', 'The present is for you.'],
      ['Stell die Flasche in den Kühlschrank!', 'Put the bottle in the fridge!'],
      ['Die Flasche steht im Kühlschrank.', 'The bottle is in the fridge.'],
    ],
    quiz: [
      { type: 'mc', q: 'Ich gehe heute ___ Arzt.', options: ['zum', 'zur', 'nach'], answer: 0, explain: 'zu + dem Arzt (masc.) → zum Arzt.' },
      { type: 'fill', q: 'Wir wohnen seit zwei ___ in München. (das Jahr, plural)', answer: 'Jahren', explain: 'seit + dative; dative plural adds -n: Jahren.' },
      { type: 'mc', q: 'Ich hänge die Lampe über ___ Tisch. (der Tisch)', options: ['dem', 'den'], answer: 1, explain: 'Movement (Wohin?) → accusative: den Tisch.' },
      { type: 'mc', q: 'Die Lampe hängt über ___ Tisch.', options: ['dem', 'den'], answer: 0, explain: 'Location (Wo?) → dative: dem Tisch.' },
      { type: 'fill', q: 'Das Geschenk ist für ___ Bruder. (mein; der Bruder)', answer: 'meinen', explain: 'für always takes the accusative; masculine → meinen.' },
    ],
  },
  {
    id: 'perfekt', icon: '⏪', title: 'The Perfekt (spoken past)',
    intro: 'In spoken German the past is usually expressed with the <b>Perfekt</b>: <b>haben</b> or <b>sein</b> (conjugated, position 2) + the <b>past participle</b> (at the end).',
    tables: [
      { cap: 'Forming the past participle', head: ['Verb type', 'Rule', 'Examples'], rows: [
        ['regular', '<b>ge-</b> stem <b>-t</b>', 'machen → <b>ge</b>mach<b>t</b>, kaufen → gekauft, arbeiten → gearbeit<b>et</b>'],
        ['irregular (strong)', '<b>ge-</b> (changed) stem <b>-en</b>', 'sehen → gesehen, trinken → getrunken, schreiben → geschrieben'],
        ['mixed', '<b>ge-</b> changed stem <b>-t</b>', 'bringen → gebracht, denken → gedacht, wissen → gewusst, kennen → gekannt'],
        ['separable', 'prefix + <b>ge</b> + stem', 'einkaufen → ein<b>ge</b>kauft, aufstehen → auf<b>ge</b>standen'],
        ['inseparable (be-, ver-, er-, ent-, emp-, ge-, zer-, miss-)', '<b>no ge-</b>', 'besuchen → besucht, verstehen → verstanden, erzählen → erzählt'],
        ['verbs in -ieren', '<b>no ge-</b>, ending -t', 'studieren → studiert, telefonieren → telefoniert'],
      ] },
      { cap: 'haben or sein?', head: ['sein', 'haben'], rows: [
        ['movement from A to B: gehen, fahren, fliegen, kommen, laufen', 'most verbs: machen, essen, lesen, arbeiten'],
        ['change of state: aufstehen, einschlafen, aufwachen, werden, sterben, wachsen', 'all verbs with an accusative object'],
        ['sein, bleiben, passieren, geschehen', 'reflexive verbs: sich waschen → ich habe mich gewaschen'],
      ] },
    ],
    points: [
      'Sentence bracket: <i>Ich <b>habe</b> gestern einen Film <b>gesehen</b>.</i> — auxiliary in position 2, participle at the end.',
      'Learn irregular participles in lists: gehen – ist gegangen, essen – hat gegessen, trinken – hat getrunken, schlafen – hat geschlafen, nehmen – hat genommen, finden – hat gefunden.',
      '<b>sein</b>, <b>haben</b> and modal verbs are normally used in the Präteritum instead (ich war, ich hatte, ich musste).',
      'In southern Germany, Austria and Switzerland, <b>stehen, sitzen, liegen</b> also take sein: <i>Ich bin gesessen.</i>',
    ],
    examples: [
      ['Ich habe gestern Pizza gegessen.', 'I ate pizza yesterday.'],
      ['Wir sind nach Spanien geflogen.', 'We flew to Spain.'],
      ['Hast du die E-Mail schon gelesen?', 'Have you read the email yet?'],
      ['Sie ist um sechs Uhr aufgestanden.', 'She got up at six.'],
      ['Er hat Medizin studiert.', 'He studied medicine.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich ___ gestern nach Hause gegangen.', answer: 'bin', explain: 'gehen is movement → sein.' },
      { type: 'fill', q: 'Wir haben am Samstag ___. (einkaufen)', answer: 'eingekauft', explain: 'Separable: ge goes between prefix and stem → eingekauft.' },
      { type: 'mc', q: 'Past participle of verstehen?', options: ['geverstanden', 'verstanden', 'verstehen'], answer: 1, explain: 'Inseparable prefix ver- → no ge-.' },
      { type: 'mc', q: 'Er ___ seinen Freund besucht.', options: ['ist', 'hat'], answer: 1, explain: 'besuchen has an accusative object → haben.' },
      { type: 'order', answer: 'Ich habe am Wochenende viel geschlafen', explain: 'habe in position 2, participle geschlafen at the end.' },
    ],
  },
  {
    id: 'praeteritum-basic', icon: '📜', title: 'Präteritum of sein, haben and modal verbs',
    intro: 'Even in spoken German, <b>sein</b>, <b>haben</b> and the <b>modal verbs</b> are used in the Präteritum (simple past) rather than the Perfekt.',
    tables: [
      { cap: 'Präteritum', head: ['', 'sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen'], rows: [
        ['ich', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte'],
        ['du', 'warst', 'hattest', 'konntest', 'musstest', 'wolltest', 'durftest'],
        ['er / sie / es', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte'],
        ['wir', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften'],
        ['ihr', 'wart', 'hattet', 'konntet', 'musstet', 'wolltet', 'durftet'],
        ['sie / Sie', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften'],
      ] },
    ],
    points: [
      'Like modal verbs in the present, ich and er/sie/es are identical in the Präteritum.',
      'Modal verbs lose their umlaut: können → <b>konnte</b>, müssen → <b>musste</b>, dürfen → <b>durfte</b>. sollen → sollte; mögen → mochte.',
      '<i>möchten</i> has no past of its own — use <b>wollte</b>: <i>Ich wollte einen Kaffee.</i>',
    ],
    examples: [
      ['Wo warst du gestern?', 'Where were you yesterday?'],
      ['Ich hatte keine Zeit.', 'I had no time.'],
      ['Wir mussten lange warten.', 'We had to wait a long time.'],
      ['Als Kind konnte ich nicht schwimmen.', 'As a child I couldn’t swim.'],
    ],
    quiz: [
      { type: 'fill', q: 'Gestern ___ ich krank. (sein)', answer: 'war', explain: 'sein → ich war.' },
      { type: 'fill', q: 'Wir ___ keinen Hunger. (haben)', answer: 'hatten', explain: 'haben → wir hatten.' },
      { type: 'mc', q: 'Er ___ nicht kommen. (können, past)', options: ['konnte', 'könnte', 'kann'], answer: 0, explain: 'Präteritum of können: konnte (no umlaut). könnte is Konjunktiv II.' },
    ],
  },
  {
    id: 'reflexive', icon: '🪞', title: 'Reflexive verbs and reflexive pronouns',
    intro: 'Reflexive verbs use a pronoun that refers back to the subject (like “myself”). Many German verbs are reflexive where English verbs are not: <i>sich freuen</i> (be happy), <i>sich beeilen</i> (hurry).',
    tables: [
      { cap: 'Reflexive pronouns', head: ['Subject', 'Accusative', 'Dative'], rows: [
        ['ich', '<b>mich</b>', '<b>mir</b>'], ['du', '<b>dich</b>', '<b>dir</b>'], ['er / sie / es / man', '<b>sich</b>', '<b>sich</b>'],
        ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', '<b>sich</b>', '<b>sich</b>'],
      ] },
      { cap: 'Accusative or dative?', head: ['Accusative (no other object)', 'Dative (there is another accusative object)'], rows: [
        ['Ich wasche <b>mich</b>.', 'Ich wasche <b>mir</b> die Hände.'],
        ['Du ziehst <b>dich</b> an.', 'Du ziehst <b>dir</b> eine Jacke an.'],
        ['Ich kämme <b>mich</b>.', 'Ich putze <b>mir</b> die Zähne.'],
      ] },
    ],
    points: [
      'Only <b>ich</b> and <b>du</b> have different accusative and dative forms. All 3rd persons and Sie use <b>sich</b> (small s, even for Sie).',
      'Common reflexive verbs: sich freuen, sich beeilen, sich setzen, sich interessieren für, sich ärgern über, sich erinnern an, sich fühlen, sich treffen, sich entschuldigen, sich vorstellen.',
      'Always-dative reflexives: <i>sich etwas wünschen, sich etwas vorstellen (imagine), sich etwas ansehen, sich etwas merken</i>.',
      'Position: right after the verb in main clauses; in inversions after the subject pronoun: <i>Heute <b>freue ich mich</b>.</i>',
    ],
    examples: [
      ['Ich freue mich auf das Wochenende.', 'I’m looking forward to the weekend.'],
      ['Beeil dich, der Zug kommt!', 'Hurry up, the train is coming!'],
      ['Wir treffen uns um acht.', 'We’re meeting at eight.'],
      ['Ich wünsche mir ein Fahrrad.', 'I’d like a bike (as a gift).'],
      ['Setzen Sie sich, bitte.', 'Please sit down.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ich interessiere ___ für Musik.', answer: 'mich', explain: 'No other object → accusative: mich.' },
      { type: 'fill', q: 'Ich putze ___ die Zähne.', answer: 'mir', explain: 'die Zähne is the accusative object → reflexive in the dative: mir.' },
      { type: 'mc', q: 'Freuen Sie ___ auf den Urlaub?', options: ['Sie', 'sich', 'Ihnen'], answer: 1, explain: 'The formal reflexive is always sich (small s).' },
      { type: 'fill', q: 'Wir sehen ___ morgen. (each other)', answer: 'uns', explain: 'wir → uns.' },
    ],
  },
  {
    id: 'comparison', icon: '📈', title: 'Comparison of adjectives',
    intro: 'Comparative: adjective + <b>-er</b> + <b>als</b>. Superlative: <b>am</b> + adjective + <b>-sten</b>. Many short adjectives also take an umlaut.',
    tables: [
      { cap: 'Regular forms', head: ['Base', 'Comparative', 'Superlative', 'Note'], rows: [
        ['klein', 'klein<b>er</b>', 'am klein<b>sten</b>', ''],
        ['schnell', 'schnell<b>er</b>', 'am schnell<b>sten</b>', ''],
        ['alt', '<b>ä</b>lter', 'am <b>ä</b>lte<b>sten</b>', 'umlaut; -t → -esten'],
        ['jung', 'j<b>ü</b>nger', 'am j<b>ü</b>ngsten', 'umlaut'],
        ['groß', 'gr<b>ö</b>ßer', 'am gr<b>ö</b>ß<b>t</b>en', 'only -ten after ß'],
        ['teuer', 'teu<b>rer</b>', 'am teuersten', '-er / -el lose the e'],
        ['kurz, warm, kalt, lang, stark', 'kürzer, wärmer, kälter, länger, stärker', 'am kürzesten, wärmsten…', 'umlaut'],
      ] },
      { cap: 'Irregular forms', head: ['Base', 'Comparative', 'Superlative'], rows: [
        ['gut', '<b>besser</b>', 'am <b>besten</b>'], ['viel', '<b>mehr</b>', 'am <b>meisten</b>'], ['gern', '<b>lieber</b>', 'am <b>liebsten</b>'],
        ['hoch', '<b>höher</b>', 'am <b>höchsten</b>'], ['nah', '<b>näher</b>', 'am <b>nächsten</b>'], ['bald', '<b>eher</b>', 'am ehesten'],
      ] },
    ],
    points: [
      'Equal: <b>so … wie</b> — <i>Tom ist so groß wie Paul.</i> Unequal: <b>-er als</b> — <i>Tom ist größer als Anna.</i>',
      '<b>gern / lieber / am liebsten</b> express preference: <i>Ich trinke gern Tee, lieber Kaffee und am liebsten Kakao.</i>',
      'Before a noun the comparative and superlative take normal adjective endings: <i>das schnell<b>ere</b> Auto, der höch<b>ste</b> Berg</i>.',
      '<b>mehr</b> and <b>weniger</b> never take an ending: <i>Ich brauche mehr Zeit.</i>',
    ],
    examples: [
      ['Berlin ist größer als München.', 'Berlin is bigger than Munich.'],
      ['Im Sommer ist es wärmer als im Winter.', 'It’s warmer in summer than in winter.'],
      ['Ich esse am liebsten Pizza.', 'I like eating pizza most of all.'],
      ['Die Zugspitze ist der höchste Berg Deutschlands.', 'The Zugspitze is the highest mountain in Germany.'],
      ['Mein Bruder ist so alt wie ich.', 'My brother is as old as me.'],
    ],
    quiz: [
      { type: 'fill', q: 'Ein Auto ist ___ als ein Fahrrad. (schnell)', answer: 'schneller', explain: 'Comparative: schnell + er.' },
      { type: 'mc', q: 'Gut – besser – …', options: ['am gutesten', 'am besten', 'am bessersten'], answer: 1, explain: 'gut is irregular: gut, besser, am besten.' },
      { type: 'mc', q: 'Anna ist genauso alt ___ ich.', options: ['als', 'wie', 'dann'], answer: 1, explain: 'Equality: so/genauso … wie.' },
      { type: 'fill', q: 'Ich trinke ___ Tee als Kaffee. (gern, comparative)', answer: 'lieber', explain: 'gern → lieber → am liebsten.' },
    ],
  },
  {
    id: 'conjunctions', icon: '🔗', title: 'Conjunctions: und/aber vs weil/dass/wenn',
    intro: 'There are two kinds of conjunctions. <b>Coordinating</b> conjunctions join two main clauses and don’t change word order. <b>Subordinating</b> conjunctions start a subordinate clause and send the conjugated verb to the <b>end</b>.',
    tables: [
      { cap: 'Two types', head: ['Type', 'Conjunctions', 'Word order', 'Example'], rows: [
        ['Coordinating (position 0)', 'und, aber, oder, denn, sondern', 'normal (verb 2nd)', 'Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.'],
        ['Subordinating', 'weil, dass, wenn, ob, als, obwohl, bevor, nachdem, während, damit', 'verb at the <b>end</b>', 'Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.'],
      ] },
      { cap: 'Meanings', head: ['Conjunction', 'Meaning', 'Example'], rows: [
        ['<b>weil</b>', 'because', '…, weil es regnet.'],
        ['<b>dass</b>', 'that', 'Ich glaube, dass er recht hat.'],
        ['<b>wenn</b>', 'if / whenever', 'Wenn ich Zeit habe, komme ich.'],
        ['<b>ob</b>', 'whether / if (yes-no)', 'Ich weiß nicht, ob er kommt.'],
        ['<b>als</b>', 'when (once, in the past)', 'Als ich klein war, …'],
        ['<b>obwohl</b>', 'although', '…, obwohl es teuer ist.'],
      ] },
    ],
    points: [
      'Always use a comma before a subordinate clause.',
      'If the subordinate clause comes first, it takes position 1 and the main clause starts with the verb: <i>Weil ich krank bin, <b>bleibe</b> ich zu Hause.</i> → “verb, verb”.',
      'Separable verbs join back together at the end: <i>…, weil ich früh <b>aufstehe</b>.</i> With modals the modal goes last: <i>…, weil ich arbeiten <b>muss</b>.</i> In the Perfekt the auxiliary goes last: <i>…, weil ich lange gearbeitet <b>habe</b>.</i>',
      'Indirect questions use the W-word or <b>ob</b> as a conjunction: <i>Weißt du, wann der Zug kommt?</i>',
    ],
    examples: [
      ['Ich lerne Deutsch, weil ich in Wien arbeiten möchte.', 'I’m learning German because I’d like to work in Vienna.'],
      ['Ich hoffe, dass du bald gesund wirst.', 'I hope that you get well soon.'],
      ['Wenn es regnet, bleiben wir zu Hause.', 'If it rains, we’ll stay at home.'],
      ['Können Sie mir sagen, wo der Bahnhof ist?', 'Can you tell me where the station is?'],
    ],
    quiz: [
      { type: 'order', answer: 'Ich komme nicht weil ich krank bin', q: 'Build: “I’m not coming because I’m ill.” (ignore the comma)', explain: 'weil sends the verb bin to the end.' },
      { type: 'mc', q: 'Ich bleibe zu Hause, ___ ich bin müde.', options: ['weil', 'denn'], answer: 1, explain: 'The verb is in position 2 (ich bin müde) → coordinating denn.' },
      { type: 'order', answer: 'Wenn ich Zeit habe besuche ich dich', q: 'Build: “When I have time, I’ll visit you.” (ignore the comma)', explain: 'Subordinate clause first → main clause starts with the verb: verb, verb.' },
      { type: 'mc', q: 'Ich weiß nicht, ___ er heute kommt. (whether)', options: ['wenn', 'ob', 'dass'], answer: 1, explain: 'Yes/no indirect question → ob.' },
    ],
  },
  {
    id: 'adjective-endings-intro', icon: '🎨', title: 'Adjective endings after der and ein',
    intro: 'An adjective <b>before</b> a noun needs an ending. (After sein it has none: <i>Der Tisch ist neu.</i>) At A2 you need the two most common patterns: after <b>der/die/das</b> and after <b>ein/kein/mein</b>.',
    tables: [
      { cap: 'After der / die / das (definite article)', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'der neu<b>e</b> Tisch', 'die neu<b>e</b> Lampe', 'das neu<b>e</b> Bett', 'die neu<b>en</b> Stühle'],
        ['Accusative', 'den neu<b>en</b> Tisch', 'die neu<b>e</b> Lampe', 'das neu<b>e</b> Bett', 'die neu<b>en</b> Stühle'],
        ['Dative', 'dem neu<b>en</b> Tisch', 'der neu<b>en</b> Lampe', 'dem neu<b>en</b> Bett', 'den neu<b>en</b> Stühlen'],
      ] },
      { cap: 'After ein / kein / mein (indefinite & possessive)', head: ['Case', '<ma>Masculine</ma>', '<fe>Feminine</fe>', '<ne>Neuter</ne>', '<pl>Plural (kein/mein)</pl>'], rows: [
        ['Nominative', 'ein neu<b>er</b> Tisch', 'eine neu<b>e</b> Lampe', 'ein neu<b>es</b> Bett', 'keine neu<b>en</b> Stühle'],
        ['Accusative', 'einen neu<b>en</b> Tisch', 'eine neu<b>e</b> Lampe', 'ein neu<b>es</b> Bett', 'keine neu<b>en</b> Stühle'],
        ['Dative', 'einem neu<b>en</b> Tisch', 'einer neu<b>en</b> Lampe', 'einem neu<b>en</b> Bett', 'keinen neu<b>en</b> Stühlen'],
      ] },
    ],
    points: [
      'After der/die/das there are only two endings: <b>-e</b> (five places: nominative singular + feminine/neuter accusative) and <b>-en</b> (everywhere else).',
      'After ein the adjective “shows” the gender when ein can’t: ein neu<b>er</b> Tisch (der), ein neu<b>es</b> Bett (das).',
      'Everything in the dative and in the plural (after an article) ends in <b>-en</b>.',
      'Several adjectives take the same ending: <i>ein großer, alter Baum</i>. Adjectives in -el/-er lose an e: dunkel → ein dunk<b>les</b> Zimmer, teuer → ein teu<b>res</b> Auto.',
    ],
    examples: [
      ['Ich suche eine große Wohnung mit einem kleinen Garten.', 'I’m looking for a big flat with a small garden.'],
      ['Der rote Pullover gefällt mir.', 'I like the red jumper.'],
      ['Das ist ein schönes Geschenk!', 'That’s a lovely present!'],
      ['Wir wohnen in einem alten Haus.', 'We live in an old house.'],
    ],
    quiz: [
      { type: 'fill', q: 'Das ist ein schön___ Auto. (das Auto)', answer: 'es', explain: 'ein + neuter nominative → -es: ein schönes Auto.' },
      { type: 'fill', q: 'Ich kaufe den blau___ Rock. (der Rock)', answer: 'en', explain: 'Masculine accusative after den → -en.' },
      { type: 'mc', q: 'Er hat einen ___ Hund.', options: ['kleine', 'kleiner', 'kleinen'], answer: 2, explain: 'Masculine accusative → -en: einen kleinen Hund.' },
      { type: 'mc', q: 'Die ___ Frau ist meine Lehrerin.', options: ['nette', 'netten', 'netter'], answer: 0, explain: 'Nominative singular after die → -e.' },
    ],
  },
  {
    id: 'questions-words', icon: '❓', title: 'Question words with cases: wer, wen, wem, welcher',
    intro: 'The question word for persons changes with the case — just like der → den → dem. <b>welcher</b> (which) and <b>was für ein</b> (what kind of) take article endings.',
    tables: [
      { cap: '“Who” in each case', head: ['Case', 'Person', 'Thing', 'Example'], rows: [
        ['Nominative', '<b>wer</b>', 'was', '<b>Wer</b> kommt mit?'], ['Accusative', '<b>wen</b>', 'was', '<b>Wen</b> besuchst du?'], ['Dative', '<b>wem</b>', '—', '<b>Wem</b> hilfst du?'], ['Genitive (B1)', '<b>wessen</b>', '—', '<b>Wessen</b> Tasche ist das?'],
      ] },
      { cap: 'welch- (like der/die/das)', head: ['Case', '<ma>Masc.</ma>', '<fe>Fem.</fe>', '<ne>Neut.</ne>', '<pl>Plural</pl>'], rows: [
        ['Nominative', 'welch<b>er</b>', 'welch<b>e</b>', 'welch<b>es</b>', 'welch<b>e</b>'], ['Accusative', 'welch<b>en</b>', 'welch<b>e</b>', 'welch<b>es</b>', 'welch<b>e</b>'], ['Dative', 'welch<b>em</b>', 'welch<b>er</b>', 'welch<b>em</b>', 'welch<b>en</b>'],
      ] },
    ],
    points: [
      '<b>welch-</b> asks for a choice from a known group: <i>Welchen Pullover nimmst du – den roten oder den blauen?</i>',
      '<b>was für ein</b> asks for the kind: <i>Was für ein Auto hast du? – Ein Elektroauto.</i> ein takes the case of the noun.',
      'With prepositions, people: preposition + wen/wem (<i>Mit wem?</i>); things: wo(r) + preposition (<i>Womit? Worauf?</i> — see B1).',
    ],
    examples: [
      ['Wen hast du gestern getroffen?', 'Who did you meet yesterday?'],
      ['Mit wem fährst du in den Urlaub?', 'Who are you going on holiday with?'],
      ['Welche Farbe magst du?', 'Which colour do you like?'],
      ['In welchem Stock wohnst du?', 'Which floor do you live on?'],
    ],
    quiz: [
      { type: 'mc', q: '___ rufst du an? (the person you call)', options: ['Wer', 'Wen', 'Wem'], answer: 1, explain: 'anrufen + accusative → wen.' },
      { type: 'mc', q: '___ gehört das Handy?', options: ['Wer', 'Wen', 'Wem'], answer: 2, explain: 'gehören + dative → wem.' },
      { type: 'fill', q: 'In ___ Stadt wohnst du? (die Stadt, dative)', answer: 'welcher', explain: 'in + dative (Wo?), feminine → welcher.' },
    ],
  },
];
