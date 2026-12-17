window.COURSE = window.COURSE || {};
COURSE.A1 = {
  id: 'A1',
  name: 'Beginner',
  color: '#2f9e6e',
  desc: 'Your first steps: greetings, numbers, family, food and everyday routines.',
  cando: [
    'Introduce yourself and others and ask simple personal questions',
    'Understand and use everyday expressions and very basic phrases',
    'Talk about family, food, shopping and your daily routine',
    'Count, give prices and tell the time',
  ],
  units: [
    {
      id: 'a1-1', icon: '👋', title: 'Hallo! Ich bin …', topic: 'Greetings & introductions',
      vocab: [
        { de: 'Hallo', en: 'Hello', ex: 'Hallo, ich bin Lena.' },
        { de: 'Guten Morgen', en: 'Good morning', ex: 'Guten Morgen, Herr Weber!' },
        { de: 'Guten Tag', en: 'Good day / Hello (formal)', ex: 'Guten Tag, Frau Schmidt.' },
        { de: 'Guten Abend', en: 'Good evening', ex: 'Guten Abend! Wie geht es Ihnen?' },
        { de: 'Tschüss', en: 'Bye', ex: 'Tschüss, bis morgen!' },
        { de: 'Auf Wiedersehen', en: 'Goodbye (formal)', ex: 'Auf Wiedersehen, Herr Klein.' },
        { de: 'der Name', en: 'the name', ex: 'Mein Name ist Tom.' },
        { de: 'heißen', en: 'to be called', ex: 'Wie heißt du?' },
        { de: 'kommen aus', en: 'to come from', ex: 'Ich komme aus Spanien.' },
        { de: 'wohnen', en: 'to live (reside)', ex: 'Ich wohne in Hamburg.' },
        { de: 'Wie geht’s?', en: 'How are you?', ex: 'Hallo Max, wie geht’s?' },
        { de: 'danke', en: 'thank you', ex: 'Gut, danke!' },
        { de: 'bitte', en: 'please / you’re welcome', ex: 'Ein Wasser, bitte.' },
        { de: 'die Sprache', en: 'the language', ex: 'Ich spreche zwei Sprachen.' },
      ],
      grammar: {
        title: 'The verb „sein“ and personal pronouns',
        html: `<p>„sein“ (to be) is irregular – learn it by heart. German also has two forms of “you”: <b>du</b> (informal, friends & family) and <b>Sie</b> (formal, always capitalised).</p>
        <div class="tablewrap"><table><tr><th>Pronoun</th><th>sein</th><th>heißen</th><th>wohnen</th></tr>
        <tr><td>ich</td><td>bin</td><td>heiße</td><td>wohne</td></tr>
        <tr><td>du</td><td>bist</td><td>heißt</td><td>wohnst</td></tr>
        <tr><td>er / sie / es</td><td>ist</td><td>heißt</td><td>wohnt</td></tr>
        <tr><td>wir</td><td>sind</td><td>heißen</td><td>wohnen</td></tr>
        <tr><td>ihr</td><td>seid</td><td>heißt</td><td>wohnt</td></tr>
        <tr><td>sie / Sie</td><td>sind</td><td>heißen</td><td>wohnen</td></tr></table></div>
        <h3>W-questions</h3>
        <p><b>Wer?</b> who · <b>Was?</b> what · <b>Wo?</b> where · <b>Woher?</b> where from · <b>Wie?</b> how</p>
        <p class="ex">Woher kommst du?</p><p class="ex">Wo wohnen Sie?</p>
        <div class="tip">In a W-question the verb is in <b>position 2</b>: W-word + verb + subject.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich ___ Anna.', options: ['bin', 'bist', 'ist', 'sind'], answer: 0 },
        { type: 'mc', q: 'Wir ___ aus Italien.', options: ['ist', 'seid', 'sind', 'bin'], answer: 2 },
        { type: 'fill', q: 'Du ___ sehr nett. (sein)', answer: 'bist' },
        { type: 'fill', q: 'Wie ___ du? – Ich heiße Paul. (heißen)', answer: 'heißt' },
        { type: 'mc', q: 'You meet your new boss. How do you greet her?', options: ['Hallo, wie geht’s?', 'Guten Tag, Frau Berg!', 'Tschüss!', 'Hi du!'], answer: 1, explain: 'Use formal greetings with people you don’t know well.' },
        { type: 'fill', q: '___ kommst du? – Aus Polen.', answer: 'Woher', hint: 'where from' },
        { type: 'order', answer: 'Ich wohne in Berlin.' },
        { type: 'order', answer: 'Woher kommen Sie?' },
        { type: 'match', pairs: [['Guten Morgen', 'Good morning'], ['Tschüss', 'Bye'], ['danke', 'thank you'], ['Wie geht’s?', 'How are you?']] },
        { type: 'listen', say: 'Ich komme aus Deutschland.' },
        { type: 'translate', q: 'Translate: My name is Sara.', answer: ['Mein Name ist Sara.', 'Ich heiße Sara.', 'Ich bin Sara.'] },
      ],
      reading: {
        title: 'Im Sprachkurs',
        text: `Hallo! Ich heiße Marco. Ich komme aus Italien, aus Rom. Jetzt wohne ich in München. Ich lerne Deutsch.

Das ist Yuki. Sie kommt aus Japan. Sie wohnt auch in München. Yuki spricht Japanisch, Englisch und ein bisschen Deutsch.

Unser Lehrer heißt Herr Braun. Er kommt aus Österreich. Er ist sehr nett.`,
        questions: [
          { q: 'Where does Marco live now?', options: ['In Rom', 'In München', 'In Japan'], answer: 1 },
          { q: 'Which languages does Yuki speak?', options: ['Only Japanese', 'Japanese and Italian', 'Japanese, English and a little German'], answer: 2 },
          { q: 'Where is Herr Braun from?', options: ['Austria', 'Germany', 'Italy'], answer: 0 },
        ],
      },
    },
    {
      id: 'a1-2', icon: '👨‍👩‍👧', title: 'Meine Familie', topic: 'Family & describing people',
      vocab: [
        { de: 'die Familie', en: 'the family', ex: 'Meine Familie ist groß.' },
        { de: 'die Mutter', en: 'the mother', ex: 'Meine Mutter heißt Eva.' },
        { de: 'der Vater', en: 'the father', ex: 'Mein Vater ist Arzt.' },
        { de: 'die Eltern', en: 'the parents', ex: 'Meine Eltern wohnen in Köln.' },
        { de: 'der Bruder', en: 'the brother', ex: 'Ich habe einen Bruder.' },
        { de: 'die Schwester', en: 'the sister', ex: 'Meine Schwester ist zehn.' },
        { de: 'das Kind', en: 'the child', ex: 'Sie haben zwei Kinder.' },
        { de: 'der Sohn', en: 'the son', ex: 'Unser Sohn heißt Leo.' },
        { de: 'die Tochter', en: 'the daughter', ex: 'Ihre Tochter studiert.' },
        { de: 'die Großeltern', en: 'the grandparents', ex: 'Meine Großeltern sind alt.' },
        { de: 'verheiratet', en: 'married', ex: 'Bist du verheiratet?' },
        { de: 'ledig', en: 'single', ex: 'Nein, ich bin ledig.' },
        { de: 'alt', en: 'old', ex: 'Wie alt bist du?' },
        { de: 'haben', en: 'to have', ex: 'Hast du Geschwister?' },
      ],
      grammar: {
        title: '„haben“ and possessive articles',
        html: `<div class="tablewrap"><table><tr><th></th><th>haben</th><th>possessive (my, your…)</th></tr>
        <tr><td>ich</td><td>habe</td><td>mein / meine</td></tr>
        <tr><td>du</td><td>hast</td><td>dein / deine</td></tr>
        <tr><td>er / es</td><td>hat</td><td>sein / seine</td></tr>
        <tr><td>sie</td><td>hat</td><td>ihr / ihre</td></tr>
        <tr><td>wir</td><td>haben</td><td>unser / unsere</td></tr>
        <tr><td>ihr</td><td>habt</td><td>euer / eure</td></tr>
        <tr><td>sie / Sie</td><td>haben</td><td>ihr / Ihr</td></tr></table></div>
        <p>Use the form <b>without -e</b> for masculine and neuter nouns, and <b>with -e</b> for feminine and plural nouns:</p>
        <p class="ex">mein Vater, mein Kind</p><p class="ex">meine Mutter, meine Eltern</p>
        <div class="tip">Age: <b>Ich bin 25 Jahre alt.</b> – German uses „sein“, not „haben“, for age!</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich ___ zwei Brüder.', options: ['habe', 'hast', 'hat', 'haben'], answer: 0 },
        { type: 'fill', q: 'Hast du Geschwister? – Ja, ich ___ eine Schwester.', answer: 'habe' },
        { type: 'mc', q: 'Das ist ___ Mutter.', options: ['mein', 'meine', 'meiner', 'meinen'], answer: 1 },
        { type: 'mc', q: 'Peter und ___ Frau wohnen in Wien.', options: ['sein', 'seine', 'ihre', 'ihr'], answer: 1, explain: '„Frau“ is feminine and belongs to Peter → seine.' },
        { type: 'fill', q: 'Anna liebt ___ Vater. (her)', answer: 'ihren', hint: 'accusative masculine: ihr + en' },
        { type: 'fill', q: 'Er ___ 30 Jahre alt.', answer: 'ist' },
        { type: 'order', answer: 'Meine Eltern wohnen in Köln.' },
        { type: 'match', pairs: [['der Bruder', 'brother'], ['die Tochter', 'daughter'], ['die Eltern', 'parents'], ['der Sohn', 'son']] },
        { type: 'listen', say: 'Ich habe zwei Kinder.' },
        { type: 'translate', q: 'Translate: Our father is a teacher.', answer: ['Unser Vater ist Lehrer.'] },
      ],
      reading: {
        title: 'Familie Neumann',
        text: `Das ist Familie Neumann aus Leipzig. Klaus Neumann ist 45 Jahre alt. Er ist Ingenieur. Seine Frau heißt Petra. Sie ist Lehrerin.

Klaus und Petra haben zwei Kinder: Jonas ist 16 und Mia ist 12. Jonas spielt gern Fußball. Mia liest gern Bücher.

Die Großeltern wohnen auch in Leipzig. Am Sonntag essen alle zusammen.`,
        questions: [
          { q: 'What is Petra’s job?', options: ['Engineer', 'Teacher', 'Doctor'], answer: 1 },
          { q: 'How old is Mia?', options: ['12', '16', '45'], answer: 0 },
          { q: 'What happens on Sunday?', options: ['Jonas plays football', 'Everyone eats together', 'They travel to Leipzig'], answer: 1 },
        ],
      },
    },
    {
      id: 'a1-3', icon: '🥨', title: 'Essen und Trinken', topic: 'Food, drinks & ordering',
      vocab: [
        { de: 'das Brot', en: 'the bread', ex: 'Ich esse Brot mit Käse.' },
        { de: 'das Brötchen', en: 'the bread roll', ex: 'Zwei Brötchen, bitte.' },
        { de: 'der Käse', en: 'the cheese', ex: 'Der Käse ist lecker.' },
        { de: 'der Apfel', en: 'the apple', ex: 'Ich möchte einen Apfel.' },
        { de: 'die Milch', en: 'the milk', ex: 'Trinkst du Milch?' },
        { de: 'der Kaffee', en: 'the coffee', ex: 'Einen Kaffee, bitte.' },
        { de: 'das Wasser', en: 'the water', ex: 'Ich trinke Wasser.' },
        { de: 'das Fleisch', en: 'the meat', ex: 'Ich esse kein Fleisch.' },
        { de: 'das Gemüse', en: 'the vegetables', ex: 'Gemüse ist gesund.' },
        { de: 'essen', en: 'to eat', ex: 'Was isst du gern?' },
        { de: 'trinken', en: 'to drink', ex: 'Wir trinken Tee.' },
        { de: 'möchten', en: 'would like', ex: 'Ich möchte ein Stück Kuchen.' },
        { de: 'lecker', en: 'tasty', ex: 'Die Suppe ist lecker!' },
        { de: 'die Rechnung', en: 'the bill', ex: 'Die Rechnung, bitte!' },
      ],
      grammar: {
        title: 'Articles: der, die, das – ein, kein – and the accusative',
        html: `<p>Every German noun has a gender. Learn each noun <b>with its article</b>.</p>
        <div class="tablewrap"><table><tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th><th>plural</th></tr>
        <tr><td>Nominative (subject)</td><td>der / ein / kein</td><td>die / eine / keine</td><td>das / ein / kein</td><td>die / – / keine</td></tr>
        <tr><td>Accusative (object)</td><td><b>den / einen / keinen</b></td><td>die / eine / keine</td><td>das / ein / kein</td><td>die / – / keine</td></tr></table></div>
        <div class="tip">Only the <b>masculine</b> article changes in the accusative! <br>Der Apfel ist rot. → Ich esse <b>den</b> Apfel.</div>
        <p>Verbs like <i>essen, trinken, möchten, haben, kaufen</i> take the accusative:</p>
        <p class="ex">Ich möchte einen Kaffee.</p><p class="ex">Wir haben keinen Käse.</p>
        <p><b>essen</b> is irregular: ich esse, du <b>isst</b>, er <b>isst</b>.</p>`,
      },
      exercises: [
        { type: 'mc', q: '___ Käse ist aus Frankreich.', options: ['Der', 'Die', 'Das', 'Den'], answer: 0 },
        { type: 'mc', q: 'Ich möchte ___ Kaffee, bitte.', options: ['ein', 'eine', 'einen', 'einer'], answer: 2, explain: 'der Kaffee → accusative masculine: einen.' },
        { type: 'mc', q: 'Wir haben ___ Milch mehr.', options: ['kein', 'keine', 'keinen', 'nicht'], answer: 1 },
        { type: 'fill', q: 'Ich esse ___ Fleisch. Ich bin Vegetarier.', answer: 'kein' },
        { type: 'fill', q: 'Was ___ du gern? (essen)', answer: 'isst' },
        { type: 'fill', q: 'Kaufst du ___ Apfel? (a)', answer: 'einen' },
        { type: 'order', answer: 'Ich möchte ein Wasser.' },
        { type: 'order', answer: 'Die Rechnung, bitte.' },
        { type: 'match', pairs: [['das Brot', 'bread'], ['die Milch', 'milk'], ['das Gemüse', 'vegetables'], ['der Apfel', 'apple']] },
        { type: 'listen', say: 'Einen Kaffee und zwei Brötchen, bitte.' },
        { type: 'translate', q: 'Translate: I drink water.', answer: ['Ich trinke Wasser.'] },
      ],
      reading: {
        title: 'Im Café',
        text: `Kellner: Guten Tag! Was möchten Sie?

Frau Lange: Ich möchte einen Kaffee mit Milch und ein Stück Apfelkuchen, bitte.

Herr Lange: Für mich einen Tee, bitte. Haben Sie auch Brötchen?

Kellner: Ja, mit Käse oder mit Schinken.

Herr Lange: Mit Käse, bitte. Ich esse kein Fleisch.

Kellner: Gern. Das macht zusammen 14 Euro 50.`,
        questions: [
          { q: 'What does Frau Lange order?', options: ['Tea and a roll', 'Coffee with milk and apple cake', 'Water and cheese'], answer: 1 },
          { q: 'Why does Herr Lange choose cheese?', options: ['He doesn’t eat meat', 'Ham is sold out', 'It is cheaper'], answer: 0 },
          { q: 'How much is the total?', options: ['4,50 €', '14,50 €', '40,50 €'], answer: 1 },
        ],
      },
    },
    {
      id: 'a1-4', icon: '⏰', title: 'Mein Alltag', topic: 'Daily routine & telling the time',
      vocab: [
        { de: 'aufstehen', en: 'to get up', ex: 'Ich stehe um sieben Uhr auf.' },
        { de: 'frühstücken', en: 'to have breakfast', ex: 'Wir frühstücken zusammen.' },
        { de: 'arbeiten', en: 'to work', ex: 'Er arbeitet im Büro.' },
        { de: 'einkaufen', en: 'to shop', ex: 'Am Samstag kaufe ich ein.' },
        { de: 'anrufen', en: 'to call (phone)', ex: 'Ich rufe meine Mutter an.' },
        { de: 'fernsehen', en: 'to watch TV', ex: 'Abends sehe ich fern.' },
        { de: 'schlafen', en: 'to sleep', ex: 'Das Baby schläft.' },
        { de: 'die Uhr', en: 'the clock / o’clock', ex: 'Es ist acht Uhr.' },
        { de: 'halb', en: 'half (before the hour)', ex: 'Es ist halb neun. (8:30)' },
        { de: 'Viertel nach', en: 'quarter past', ex: 'Es ist Viertel nach drei.' },
        { de: 'morgens', en: 'in the mornings', ex: 'Morgens trinke ich Kaffee.' },
        { de: 'abends', en: 'in the evenings', ex: 'Abends lese ich.' },
        { de: 'der Montag', en: 'Monday', ex: 'Am Montag habe ich Deutschkurs.' },
        { de: 'das Wochenende', en: 'the weekend', ex: 'Am Wochenende schlafe ich lange.' },
      ],
      grammar: {
        title: 'Separable verbs and verb-second word order',
        html: `<p>In a German main clause the conjugated verb is always in <b>position 2</b>. If something else comes first (time, place), the subject moves behind the verb.</p>
        <p class="ex">Ich arbeite morgen.</p><p class="ex">Morgen arbeite ich.</p>
        <h3>Separable verbs (trennbare Verben)</h3>
        <p>Many verbs have a prefix (<i>auf-, an-, ein-, fern-, mit-</i>…). The prefix goes to the <b>end</b> of the sentence:</p>
        <div class="tablewrap"><table><tr><th>Position 1</th><th>Verb (2)</th><th>…</th><th>End</th></tr>
        <tr><td>Ich</td><td>stehe</td><td>um 7 Uhr</td><td>auf.</td></tr>
        <tr><td>Am Abend</td><td>sieht</td><td>er</td><td>fern.</td></tr>
        <tr><td>Wann</td><td>rufst</td><td>du mich</td><td>an?</td></tr></table></div>
        <h3>Telling the time</h3>
        <p>7:00 sieben Uhr · 7:15 Viertel nach sieben · 7:30 <b>halb acht</b> (!) · 7:45 Viertel vor acht</p>
        <div class="tip">„halb acht“ means half <b>to</b> eight = 7:30, not 8:30!</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich ___ um 6 Uhr ___.', options: ['aufstehe / –', 'stehe / auf', 'auf / stehe', 'stehe / an'], answer: 1 },
        { type: 'mc', q: 'Am Samstag ___ ich ein.', options: ['kaufe', 'kaufen', 'einkaufe', 'kauft'], answer: 0 },
        { type: 'mc', q: 'What time is „halb zehn“?', options: ['10:30', '9:30', '10:15', '9:45'], answer: 1 },
        { type: 'fill', q: 'Abends ___ wir fern. (fernsehen)', answer: 'sehen' },
        { type: 'fill', q: 'Er ruft seine Freundin ___.', answer: 'an' },
        { type: 'order', answer: 'Am Montag arbeite ich bis fünf Uhr.' },
        { type: 'order', answer: 'Wann stehst du morgens auf?' },
        { type: 'mc', q: 'Which sentence is correct?', options: ['Morgen ich arbeite.', 'Morgen arbeite ich.', 'Arbeite morgen ich.', 'Ich morgen arbeite.'], answer: 1 },
        { type: 'match', pairs: [['aufstehen', 'to get up'], ['einkaufen', 'to shop'], ['anrufen', 'to call'], ['fernsehen', 'to watch TV']] },
        { type: 'listen', say: 'Ich stehe um halb sieben auf.' },
      ],
      reading: {
        title: 'Ein Tag von Sofia',
        text: `Sofia ist Krankenschwester. Sie arbeitet im Krankenhaus. Ihr Tag beginnt früh: Sie steht um halb sechs auf und frühstückt schnell.

Um sieben Uhr fängt ihre Arbeit an. Mittags isst sie in der Kantine. Um drei Uhr hat sie Feierabend.

Nachmittags kauft sie ein oder trifft Freunde. Abends kocht sie, ruft ihre Mutter an und sieht ein bisschen fern. Um zehn geht sie ins Bett.`,
        questions: [
          { q: 'When does Sofia get up?', options: ['5:30', '6:30', '7:00'], answer: 0 },
          { q: 'Where does she eat lunch?', options: ['At home', 'In the canteen', 'At a café'], answer: 1 },
          { q: 'What does she NOT do in the evening?', options: ['Cook', 'Call her mother', 'Go to the gym'], answer: 2 },
        ],
      },
    },
    {
      id: 'a1-5', icon: '🛒', title: 'Einkaufen & Zahlen', topic: 'Numbers, prices & plurals',
      vocab: [
        { de: 'eins, zwei, drei', en: 'one, two, three', ex: 'Ich habe drei Katzen.' },
        { de: 'zwanzig', en: 'twenty', ex: 'Das kostet zwanzig Euro.' },
        { de: 'einundzwanzig', en: 'twenty-one', ex: 'Er ist einundzwanzig.' },
        { de: 'hundert', en: 'hundred', ex: 'Hundert Gramm Käse, bitte.' },
        { de: 'kosten', en: 'to cost', ex: 'Was kostet das?' },
        { de: 'teuer', en: 'expensive', ex: 'Die Jacke ist zu teuer.' },
        { de: 'billig', en: 'cheap', ex: 'Die Tomaten sind billig.' },
        { de: 'der Supermarkt', en: 'the supermarket', ex: 'Ich gehe in den Supermarkt.' },
        { de: 'das Kilo', en: 'the kilo', ex: 'Ein Kilo Äpfel, bitte.' },
        { de: 'die Flasche', en: 'the bottle', ex: 'Zwei Flaschen Wasser.' },
        { de: 'brauchen', en: 'to need', ex: 'Wir brauchen Eier.' },
        { de: 'das Ei, die Eier', en: 'the egg, the eggs', ex: 'Ich kaufe sechs Eier.' },
        { de: 'bezahlen', en: 'to pay', ex: 'Kann ich mit Karte bezahlen?' },
        { de: 'der Euro', en: 'the euro', ex: 'Das macht fünf Euro.' },
      ],
      grammar: {
        title: 'Numbers and plural forms',
        html: `<p>From 21 to 99, German says the <b>unit first</b>: 24 = <i>vierundzwanzig</i> (“four-and-twenty”).</p>
        <p>13 dreizehn · 16 sech<b>zehn</b> · 17 sieb<b>zehn</b> · 30 drei<b>ßig</b> · 60 sech<b>zig</b> · 70 sieb<b>zig</b></p>
        <p class="ex">Das kostet siebenundvierzig Euro neunzig.</p>
        <h3>Plurals</h3><p>The plural article is always <b>die</b>, but endings vary. Learn them with the noun:</p>
        <div class="tablewrap"><table><tr><th>Ending</th><th>Example</th></tr>
        <tr><td>-e / ¨-e</td><td>der Tag → die Tage, der Stuhl → die Stühle</td></tr>
        <tr><td>-(e)n</td><td>die Flasche → die Flaschen, die Frau → die Frauen</td></tr>
        <tr><td>-er / ¨-er</td><td>das Kind → die Kinder, das Buch → die Bücher</td></tr>
        <tr><td>-s</td><td>das Auto → die Autos, das Foto → die Fotos</td></tr>
        <tr><td>– / ¨</td><td>der Lehrer → die Lehrer, der Apfel → die Äpfel</td></tr></table></div>
        <div class="tip">Feminine nouns usually take <b>-(e)n</b>. Words from English often take <b>-s</b>.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'How do you say 35?', options: ['dreißigfünf', 'fünfunddreißig', 'fünfdreißig', 'dreiundfünfzig'], answer: 1 },
        { type: 'mc', q: 'Was ist „siebzig“?', options: ['17', '70', '7', '77'], answer: 1 },
        { type: 'fill', q: 'Write 21 in words: ___', answer: 'einundzwanzig' },
        { type: 'mc', q: 'Plural of „das Kind“:', options: ['die Kinds', 'die Kinden', 'die Kinder', 'die Kinde'], answer: 2 },
        { type: 'mc', q: 'Plural of „die Flasche“:', options: ['die Flaschen', 'die Flasches', 'die Fläsche', 'die Flascher'], answer: 0 },
        { type: 'fill', q: 'Ich brauche drei ___. (das Ei)', answer: 'Eier' },
        { type: 'fill', q: 'Was ___ die Äpfel? (kosten)', answer: 'kosten' },
        { type: 'order', answer: 'Kann ich mit Karte bezahlen?' },
        { type: 'match', pairs: [['zwölf', '12'], ['vierzig', '40'], ['sechzehn', '16'], ['hundert', '100']] },
        { type: 'listen', say: 'Das kostet neunzehn Euro fünfzig.' },
      ],
      reading: {
        title: 'Der Einkaufszettel',
        text: `Heute ist Samstag. Tim und Laura machen eine Party. Sie brauchen viele Sachen.

Auf dem Einkaufszettel steht: zwei Kilo Kartoffeln, zehn Eier, drei Flaschen Saft, ein Kilo Tomaten und zwei Brote.

Im Supermarkt sind die Tomaten heute billig: nur 1,99 Euro das Kilo. Aber der Saft ist teuer. Am Ende bezahlen sie 32 Euro. Laura bezahlt mit Karte.`,
        questions: [
          { q: 'Why are they shopping?', options: ['For a party', 'For a trip', 'For breakfast'], answer: 0 },
          { q: 'How many eggs do they need?', options: ['2', '3', '10'], answer: 2 },
          { q: 'What is expensive today?', options: ['Tomatoes', 'Juice', 'Bread'], answer: 1 },
        ],
      },
    },
    {
      id: 'a1-6', icon: '🧥', title: 'Kleidung & Wetter', topic: 'Clothes, colours, weather & negation',
      vocab: [
        { de: 'die Jacke', en: 'the jacket', ex: 'Die Jacke ist warm.' },
        { de: 'die Hose', en: 'the trousers', ex: 'Ich brauche eine neue Hose.' },
        { de: 'das Hemd', en: 'the shirt', ex: 'Das Hemd ist weiß.' },
        { de: 'der Schuh, die Schuhe', en: 'the shoe, the shoes', ex: 'Die Schuhe sind zu klein.' },
        { de: 'der Pullover', en: 'the sweater', ex: 'Der Pullover ist blau.' },
        { de: 'tragen', en: 'to wear / to carry', ex: 'Sie trägt ein rotes Kleid.' },
        { de: 'die Farbe', en: 'the colour', ex: 'Welche Farbe magst du?' },
        { de: 'rot, blau, grün, schwarz', en: 'red, blue, green, black', ex: 'Mein Auto ist schwarz.' },
        { de: 'das Wetter', en: 'the weather', ex: 'Wie ist das Wetter heute?' },
        { de: 'die Sonne scheint', en: 'the sun is shining', ex: 'Heute scheint die Sonne.' },
        { de: 'es regnet', en: 'it is raining', ex: 'Es regnet seit Stunden.' },
        { de: 'es schneit', en: 'it is snowing', ex: 'Im Winter schneit es oft.' },
        { de: 'kalt / warm', en: 'cold / warm', ex: 'Es ist sehr kalt draußen.' },
        { de: 'der Regenschirm', en: 'the umbrella', ex: 'Nimm einen Regenschirm mit!' },
      ],
      grammar: {
        title: 'Negation: „nicht“ or „kein“?',
        html: `<p>German has two words for negation:</p>
        <div class="tablewrap"><table><tr><th>Use</th><th>Example</th></tr>
        <tr><td><b>kein</b> negates nouns with <i>ein</i> or with no article</td><td>Das ist ein Hemd. → Das ist <b>kein</b> Hemd.<br>Ich habe Zeit. → Ich habe <b>keine</b> Zeit.</td></tr>
        <tr><td><b>nicht</b> negates verbs, adjectives, names and nouns with <i>der/die/das</i></td><td>Es regnet <b>nicht</b>.<br>Die Jacke ist <b>nicht</b> teuer.<br>Ich kaufe die Hose <b>nicht</b>.</td></tr></table></div>
        <p>„kein“ takes the same endings as „ein“: kein Schuh, kein<b>e</b> Jacke, kein Hemd, kein<b>e</b> Schuhe.</p>
        <p class="ex">Heute scheint die Sonne nicht.</p><p class="ex">Ich trage keinen Pullover.</p>
        <div class="tip"><b>nicht</b> usually goes at the end of the sentence, but before adjectives, places and separable prefixes: <i>Ich komme heute nicht mit.</i></div>
        <h3>The weather</h3><p>Weather verbs use the subject <b>es</b>: <i>es regnet, es schneit, es ist windig</i>.</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich habe ___ Regenschirm.', options: ['nicht', 'kein', 'keinen', 'keine'], answer: 2, explain: 'der Regenschirm → accusative masculine: keinen.' },
        { type: 'mc', q: 'Die Schuhe sind ___ teuer.', options: ['kein', 'keine', 'nicht', 'nichts'], answer: 2 },
        { type: 'fill', q: 'Das ist ___ Jacke, das ist ein Mantel.', answer: 'keine' },
        { type: 'fill', q: 'Heute regnet es ___.', answer: 'nicht' },
        { type: 'fill', q: 'Sie ___ ein grünes Kleid. (tragen)', answer: 'trägt' },
        { type: 'mc', q: 'Which sentence describes the weather?', options: ['Es schneit.', 'Ich schneie.', 'Er schneit.', 'Das schneit.'], answer: 0 },
        { type: 'order', answer: 'Heute scheint die Sonne nicht.' },
        { type: 'order', answer: 'Ich trage keinen Pullover.' },
        { type: 'match', pairs: [['die Hose', 'trousers'], ['das Hemd', 'shirt'], ['die Jacke', 'jacket'], ['der Regenschirm', 'umbrella']] },
        { type: 'listen', say: 'Es ist kalt, nimm eine Jacke mit.' },
        { type: 'translate', q: 'Translate: It is raining.', answer: ['Es regnet.'] },
      ],
      reading: {
        title: 'Was ziehe ich an?',
        text: `Heute ist Montag. Lisa steht auf und sieht aus dem Fenster. Es regnet und es ist kalt – nur acht Grad!

Sie trägt keinen Rock, sondern eine schwarze Hose und einen dicken Pullover. Ihre Jacke ist nicht warm genug, deshalb nimmt sie den Mantel. Und natürlich den Regenschirm.

Am Nachmittag scheint plötzlich die Sonne. Jetzt ist es warm, und Lisa hat keine Lust mehr auf den Mantel.`,
        questions: [
          { q: 'What is the weather like in the morning?', options: ['Sunny and warm', 'Rainy and cold', 'Snowy'], answer: 1 },
          { q: 'Why does Lisa take her coat?', options: ['Her jacket is not warm enough', 'She has no jacket', 'It is new'], answer: 0 },
          { q: 'What happens in the afternoon?', options: ['It snows', 'The sun shines', 'Lisa buys a jacket'], answer: 1 },
        ],
      },
    },
  ],
};
