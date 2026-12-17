window.COURSE = window.COURSE || {};
COURSE.B1 = {
  id: 'B1',
  name: 'Intermediate',
  color: '#7a5af5',
  desc: 'Work, media, the environment and relationships. Tell stories and express wishes.',
  cando: [
    'Handle most situations at work and when travelling',
    'Write simple connected texts on familiar topics',
    'Describe experiences, events, hopes and ambitions',
    'Give brief reasons and explanations for opinions and plans',
  ],
  units: [
    {
      id: 'b1-1', icon: '💼', title: 'Arbeit & Beruf', topic: 'Jobs, applications & the simple past',
      vocab: [
        { de: 'der Beruf', en: 'the profession', ex: 'Was sind Sie von Beruf?' },
        { de: 'die Stelle', en: 'the position / job', ex: 'Ich suche eine neue Stelle.' },
        { de: 'die Bewerbung', en: 'the application', ex: 'Ich habe meine Bewerbung abgeschickt.' },
        { de: 'der Lebenslauf', en: 'the CV / résumé', ex: 'Bitte schicken Sie uns Ihren Lebenslauf.' },
        { de: 'das Vorstellungsgespräch', en: 'the job interview', ex: 'Morgen habe ich ein Vorstellungsgespräch.' },
        { de: 'der Arbeitgeber', en: 'the employer', ex: 'Mein Arbeitgeber ist sehr flexibel.' },
        { de: 'der Kollege / die Kollegin', en: 'the colleague', ex: 'Meine Kollegen sind hilfsbereit.' },
        { de: 'das Gehalt', en: 'the salary', ex: 'Das Gehalt ist gut.' },
        { de: 'die Erfahrung', en: 'the experience', ex: 'Ich habe fünf Jahre Erfahrung.' },
        { de: 'kündigen', en: 'to resign / give notice', ex: 'Sie hat ihre Stelle gekündigt.' },
        { de: 'sich bewerben um', en: 'to apply for', ex: 'Ich bewerbe mich um die Stelle.' },
        { de: 'verantwortlich für', en: 'responsible for', ex: 'Er ist für den Einkauf verantwortlich.' },
        { de: 'die Überstunde', en: 'overtime hour', ex: 'Letzte Woche machte ich viele Überstunden.' },
        { de: 'selbstständig', en: 'self-employed', ex: 'Sie arbeitet seit 2020 selbstständig.' },
      ],
      grammar: {
        title: 'The simple past (Präteritum)',
        html: `<p>In written German (reports, stories, CVs) the past is mostly expressed with the <b>Präteritum</b>. With <i>sein, haben</i> and modal verbs it is also normal in speech.</p>
        <div class="tablewrap"><table><tr><th></th><th>regular: arbeiten</th><th>irregular: gehen</th><th>sein</th><th>haben</th><th>können</th></tr>
        <tr><td>ich</td><td>arbeitete</td><td>ging</td><td>war</td><td>hatte</td><td>konnte</td></tr>
        <tr><td>du</td><td>arbeitetest</td><td>gingst</td><td>warst</td><td>hattest</td><td>konntest</td></tr>
        <tr><td>er/sie/es</td><td>arbeitete</td><td>ging</td><td>war</td><td>hatte</td><td>konnte</td></tr>
        <tr><td>wir</td><td>arbeiteten</td><td>gingen</td><td>waren</td><td>hatten</td><td>konnten</td></tr>
        <tr><td>ihr</td><td>arbeitetet</td><td>gingt</td><td>wart</td><td>hattet</td><td>konntet</td></tr>
        <tr><td>sie/Sie</td><td>arbeiteten</td><td>gingen</td><td>waren</td><td>hatten</td><td>konnten</td></tr></table></div>
        <p class="ex">Nach dem Studium arbeitete ich zwei Jahre in Berlin.</p>
        <div class="tip">Important irregular forms: kommen → kam, fahren → fuhr, sehen → sah, finden → fand, schreiben → schrieb, nehmen → nahm, wissen → wusste, denken → dachte.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Gestern ___ ich keine Zeit.', options: ['habe', 'hatte', 'hatten', 'hattet'], answer: 1 },
        { type: 'mc', q: 'Wir ___ letztes Jahr in Prag.', options: ['war', 'waren', 'wart', 'sind'], answer: 1 },
        { type: 'fill', q: 'Sie ___ eine Bewerbung an die Firma. (schreiben)', answer: 'schrieb' },
        { type: 'fill', q: 'Der Chef ___ um 9 Uhr ins Büro. (kommen)', answer: 'kam' },
        { type: 'fill', q: 'Ich ___ den Job leider nicht annehmen. (können)', answer: 'konnte' },
        { type: 'mc', q: 'Präteritum of „denken“ (er):', options: ['denkte', 'dachte', 'dank', 'gedacht'], answer: 1 },
        { type: 'order', answer: 'Nach dem Studium arbeitete sie bei einer Bank.' },
        { type: 'fill', q: 'Ich bewerbe mich ___ die Stelle als Grafikdesigner.', answer: 'um' },
        { type: 'match', pairs: [['fahren', 'fuhr'], ['nehmen', 'nahm'], ['finden', 'fand'], ['wissen', 'wusste']] },
        { type: 'listen', say: 'Ich habe fünf Jahre Berufserfahrung.' },
        { type: 'translate', q: 'Translate: We had a meeting yesterday.', answer: ['Wir hatten gestern ein Meeting.', 'Gestern hatten wir ein Meeting.', 'Wir hatten gestern eine Besprechung.', 'Gestern hatten wir eine Besprechung.'] },
      ],
      reading: {
        title: 'Mein Weg in die Selbstständigkeit',
        text: `Nach meiner Ausbildung als Tischlerin arbeitete ich acht Jahre in einem großen Möbelunternehmen. Die Arbeit war interessant, aber ich hatte wenig Freiheit und machte oft Überstunden.

Vor drei Jahren entschied ich mich, meine Stelle zu kündigen und eine eigene Werkstatt zu eröffnen. Am Anfang war das nicht leicht: Ich hatte kaum Kunden und musste viel Geld investieren.

Heute habe ich zwei Mitarbeiter und baue Möbel nach den Wünschen meiner Kunden. Ich verdiene nicht mehr als früher, aber ich bin viel zufriedener.`,
        questions: [
          { q: 'What was the problem with her old job?', options: ['Low salary', 'Little freedom and lots of overtime', 'Boring colleagues'], answer: 1 },
          { q: 'What was difficult at the beginning?', options: ['Finding a workshop', 'Few customers and high investment', 'Learning the craft'], answer: 1 },
          { q: 'How does she feel today?', options: ['Richer and stressed', 'Much more satisfied', 'She wants to go back'], answer: 1 },
        ],
      },
    },
    {
      id: 'b1-2', icon: '📱', title: 'Medien & Kommunikation', topic: 'Media, internet & describing things',
      vocab: [
        { de: 'die Nachricht', en: 'the message / news item', ex: 'Ich habe deine Nachricht gelesen.' },
        { de: 'die Zeitung', en: 'the newspaper', ex: 'Liest du noch Zeitung?' },
        { de: 'die Sendung', en: 'the (TV) programme', ex: 'Die Sendung beginnt um acht.' },
        { de: 'das Netz', en: 'the internet / web', ex: 'Das habe ich im Netz gefunden.' },
        { de: 'herunterladen', en: 'to download', ex: 'Ich lade die App herunter.' },
        { de: 'teilen', en: 'to share', ex: 'Sie teilt viele Fotos.' },
        { de: 'die Werbung', en: 'advertising', ex: 'Es gibt zu viel Werbung.' },
        { de: 'der Datenschutz', en: 'data protection', ex: 'Datenschutz ist wichtig.' },
        { de: 'abhängig', en: 'dependent / addicted', ex: 'Viele sind vom Handy abhängig.' },
        { de: 'erreichbar', en: 'reachable', ex: 'Ich bin immer erreichbar.' },
        { de: 'die Meinung', en: 'the opinion', ex: 'Meiner Meinung nach ist das falsch.' },
        { de: 'zustimmen', en: 'to agree', ex: 'Da stimme ich dir zu.' },
        { de: 'der Vorteil / der Nachteil', en: 'advantage / disadvantage', ex: 'Ein Vorteil ist die Geschwindigkeit.' },
        { de: 'sich informieren über', en: 'to inform oneself about', ex: 'Ich informiere mich online über Politik.' },
      ],
      grammar: {
        title: 'Relative clauses',
        html: `<p>A relative clause describes a noun. The relative pronoun agrees in <b>gender and number</b> with the noun, but its <b>case</b> depends on its role in the relative clause. The verb goes to the end.</p>
        <div class="tablewrap"><table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
        <tr><td>Nom.</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
        <tr><td>Akk.</td><td><b>den</b></td><td>die</td><td>das</td><td>die</td></tr>
        <tr><td>Dat.</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>denen</b></td></tr></table></div>
        <p class="ex">Das ist der Film, der gerade im Kino läuft.</p>
        <p class="ex">Das ist die App, die ich jeden Tag benutze.</p>
        <p class="ex">Die Freunde, mit denen ich chatte, wohnen in Kanada.</p>
        <div class="tip">A preposition goes <b>before</b> the relative pronoun and determines the case: <i>der Kollege, <b>mit dem</b> ich arbeite</i>.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Das ist der Podcast, ___ ich jeden Morgen höre.', options: ['der', 'den', 'dem', 'die'], answer: 1, explain: 'der Podcast is the object of „höre“ → accusative masculine: den.' },
        { type: 'mc', q: 'Die Frau, ___ dort steht, ist Journalistin.', options: ['die', 'der', 'den', 'das'], answer: 0 },
        { type: 'mc', q: 'Die Kinder, ___ ich Nachhilfe gebe, sind sehr nett.', options: ['die', 'denen', 'den', 'deren'], answer: 1 },
        { type: 'fill', q: 'Das Handy, ___ ich gekauft habe, war teuer.', answer: 'das' },
        { type: 'fill', q: 'Der Freund, mit ___ ich telefoniert habe, wohnt in Wien.', answer: 'dem' },
        { type: 'fill', q: 'Die Zeitung, ___ am meisten gelesen wird, heißt „Bild“.', answer: 'die' },
        { type: 'order', answer: 'Das ist die App, die ich jeden Tag benutze.' },
        { type: 'mc', q: 'How do you politely agree?', options: ['Da stimme ich dir zu.', 'Das ist Quatsch.', 'Ich sehe das anders.', 'Keine Ahnung.'], answer: 0 },
        { type: 'match', pairs: [['herunterladen', 'to download'], ['teilen', 'to share'], ['die Werbung', 'advertising'], ['erreichbar', 'reachable']] },
        { type: 'listen', say: 'Meiner Meinung nach sind soziale Medien gefährlich.' },
      ],
      reading: {
        title: 'Digital Detox – eine Woche ohne Handy',
        text: `Wie oft schauen Sie täglich auf Ihr Smartphone? Studien zeigen, dass viele Menschen ihr Handy über 80 Mal am Tag in die Hand nehmen.

Der Student Felix hat ein Experiment gemacht: Eine Woche lang lebte er ohne Smartphone. „Die ersten zwei Tage waren schrecklich“, erzählt er. „Ich hatte ständig das Gefühl, dass ich etwas verpasse.“

Doch dann änderte sich etwas. Felix las wieder Bücher, traf Freunde persönlich und schlief besser. „Ich werde das Handy nicht wegwerfen“, sagt er, „aber jetzt habe ich feste Zeiten, in denen ich offline bin.“`,
        questions: [
          { q: 'How did Felix feel at the beginning?', options: ['Relaxed', 'Afraid of missing something', 'Bored by books'], answer: 1 },
          { q: 'What improved during the week?', options: ['His sleep', 'His grades', 'His phone battery'], answer: 0 },
          { q: 'What is Felix’s conclusion?', options: ['He throws his phone away', 'He has fixed offline times now', 'He uses the phone even more'], answer: 1 },
        ],
      },
    },
    {
      id: 'b1-3', icon: '🌍', title: 'Umwelt & Natur', topic: 'Environment & the passive voice',
      vocab: [
        { de: 'die Umwelt', en: 'the environment', ex: 'Wir müssen die Umwelt schützen.' },
        { de: 'der Klimawandel', en: 'climate change', ex: 'Der Klimawandel ist ein großes Problem.' },
        { de: 'der Müll', en: 'rubbish / garbage', ex: 'Der Müll wird getrennt.' },
        { de: 'recyceln', en: 'to recycle', ex: 'Glas kann man gut recyceln.' },
        { de: 'die Energie', en: 'energy', ex: 'Wir sparen Energie.' },
        { de: 'erneuerbar', en: 'renewable', ex: 'Erneuerbare Energien werden wichtiger.' },
        { de: 'verschmutzen', en: 'to pollute', ex: 'Plastik verschmutzt die Meere.' },
        { de: 'schützen', en: 'to protect', ex: 'Die Natur muss geschützt werden.' },
        { de: 'verbrauchen', en: 'to consume', ex: 'Wir verbrauchen zu viel Wasser.' },
        { de: 'die Verpackung', en: 'the packaging', ex: 'Ich kaufe ohne Verpackung ein.' },
        { de: 'nachhaltig', en: 'sustainable', ex: 'Nachhaltiger Konsum ist wichtig.' },
        { de: 'der Verkehr', en: 'traffic / transport', ex: 'Der Verkehr produziert viel CO₂.' },
        { de: 'die Ursache', en: 'the cause', ex: 'Was ist die Ursache?' },
        { de: 'die Folge', en: 'the consequence', ex: 'Die Folgen sind dramatisch.' },
      ],
      grammar: {
        title: 'The passive voice (Passiv)',
        html: `<p>The passive focuses on the <b>action</b>, not on who does it. Form: <b>werden</b> + past participle.</p>
        <div class="tablewrap"><table><tr><th>Tense</th><th>Active</th><th>Passive</th></tr>
        <tr><td>Präsens</td><td>Man trennt den Müll.</td><td>Der Müll <b>wird</b> getrennt.</td></tr>
        <tr><td>Präteritum</td><td>Man baute die Anlage 2010.</td><td>Die Anlage <b>wurde</b> 2010 gebaut.</td></tr>
        <tr><td>Perfekt</td><td>Man hat das Gesetz geändert.</td><td>Das Gesetz <b>ist</b> geändert <b>worden</b>.</td></tr>
        <tr><td>with modal</td><td>Man muss Energie sparen.</td><td>Energie <b>muss</b> gespart <b>werden</b>.</td></tr></table></div>
        <p class="ex">Plastikflaschen werden recycelt.</p>
        <div class="tip">The agent can be added with <b>von + dative</b>: <i>Der Park wurde <b>von</b> der Stadt renoviert.</i> The accusative object of the active sentence becomes the nominative subject.</div>
        <p>werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden · Präteritum: wurde</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Glas ___ in Deutschland recycelt.', options: ['wird', 'werden', 'wurde', 'ist'], answer: 0 },
        { type: 'mc', q: 'Die Windräder ___ letztes Jahr gebaut.', options: ['wird', 'werden', 'wurden', 'wurde'], answer: 2 },
        { type: 'fill', q: 'In unserer Stadt ___ der Müll getrennt. (Präsens)', answer: 'wird' },
        { type: 'fill', q: 'Der Wald muss geschützt ___.', answer: 'werden' },
        { type: 'fill', q: 'Die Straße ist gestern gesperrt ___.', answer: 'worden' },
        { type: 'mc', q: 'Passive of „Die Stadt baut einen Park.“', options: ['Ein Park baut die Stadt.', 'Ein Park wird von der Stadt gebaut.', 'Ein Park wurde die Stadt gebaut.', 'Die Stadt wird einen Park gebaut.'], answer: 1 },
        { type: 'order', answer: 'Plastik wird oft nicht richtig recycelt.' },
        { type: 'order', answer: 'Das Kraftwerk wurde im Jahr 2015 geschlossen.' },
        { type: 'match', pairs: [['nachhaltig', 'sustainable'], ['verschmutzen', 'to pollute'], ['die Ursache', 'cause'], ['erneuerbar', 'renewable']] },
        { type: 'listen', say: 'Erneuerbare Energien werden immer wichtiger.' },
      ],
      reading: {
        title: 'Freiburg – eine grüne Stadt',
        text: `Freiburg im Breisgau gilt als eine der umweltfreundlichsten Städte Deutschlands. Schon in den 1970er-Jahren wurde hier gegen ein geplantes Atomkraftwerk protestiert.

Im Stadtteil Vauban wurden Häuser gebaut, die mehr Energie produzieren, als sie verbrauchen. Autos werden dort kaum benutzt; die meisten Bewohner fahren Fahrrad oder Straßenbahn.

Auch der Müll wird konsequent getrennt, und auf vielen Dächern sind Solaranlagen installiert worden. Kritiker sagen allerdings, dass die Mieten in Vauban inzwischen sehr hoch sind.`,
        questions: [
          { q: 'What happened in the 1970s?', options: ['A nuclear plant was built', 'People protested against a planned nuclear plant', 'Vauban was founded'], answer: 1 },
          { q: 'What is special about the houses in Vauban?', options: ['They are very old', 'They produce more energy than they use', 'They have no windows'], answer: 1 },
          { q: 'What do critics say?', options: ['Rents are very high', 'There are too many cars', 'Recycling doesn’t work'], answer: 0 },
        ],
      },
    },
    {
      id: 'b1-4', icon: '💞', title: 'Beziehungen & Gefühle', topic: 'Relationships, feelings & wishes',
      vocab: [
        { de: 'die Beziehung', en: 'the relationship', ex: 'Sie führen eine Fernbeziehung.' },
        { de: 'sich verlieben in', en: 'to fall in love with', ex: 'Er hat sich in sie verliebt.' },
        { de: 'sich streiten', en: 'to argue', ex: 'Sie streiten sich oft.' },
        { de: 'sich trennen', en: 'to break up / separate', ex: 'Sie haben sich getrennt.' },
        { de: 'das Vertrauen', en: 'trust', ex: 'Vertrauen ist wichtig.' },
        { de: 'eifersüchtig', en: 'jealous', ex: 'Bist du eifersüchtig?' },
        { de: 'sich freuen auf', en: 'to look forward to', ex: 'Ich freue mich auf den Urlaub.' },
        { de: 'sich freuen über', en: 'to be happy about', ex: 'Ich freue mich über das Geschenk.' },
        { de: 'sich ärgern über', en: 'to be annoyed about', ex: 'Er ärgert sich über den Stau.' },
        { de: 'enttäuscht', en: 'disappointed', ex: 'Ich bin enttäuscht von dir.' },
        { de: 'die Hochzeit', en: 'the wedding', ex: 'Die Hochzeit ist im Juni.' },
        { de: 'die Freundschaft', en: 'friendship', ex: 'Unsere Freundschaft ist mir wichtig.' },
        { de: 'sich verstehen', en: 'to get along', ex: 'Wir verstehen uns gut.' },
        { de: 'der Rat', en: 'the advice', ex: 'Kannst du mir einen Rat geben?' },
      ],
      grammar: {
        title: 'Konjunktiv II: wishes, advice & unreal conditions',
        html: `<p>The Konjunktiv II expresses things that are <b>not real</b>: wishes, hypothetical situations and polite requests.</p>
        <div class="tablewrap"><table><tr><th></th><th>sein</th><th>haben</th><th>würde + inf.</th><th>können</th><th>sollen</th></tr>
        <tr><td>ich</td><td>wäre</td><td>hätte</td><td>würde gehen</td><td>könnte</td><td>sollte</td></tr>
        <tr><td>du</td><td>wärst</td><td>hättest</td><td>würdest gehen</td><td>könntest</td><td>solltest</td></tr>
        <tr><td>er/sie/es</td><td>wäre</td><td>hätte</td><td>würde gehen</td><td>könnte</td><td>sollte</td></tr>
        <tr><td>wir</td><td>wären</td><td>hätten</td><td>würden gehen</td><td>könnten</td><td>sollten</td></tr></table></div>
        <p class="ex">Wenn ich mehr Zeit hätte, würde ich öfter reisen.</p>
        <p class="ex">An deiner Stelle würde ich mit ihm reden.</p>
        <p class="ex">Du solltest dich entschuldigen.</p>
        <div class="tip">Wishes: <i>Ich wünschte, ich wäre am Meer!</i> · <i>Wenn ich doch nur Urlaub hätte!</i><br>
        Reflexive verbs with fixed prepositions: sich freuen <b>auf</b> (future) / <b>über</b> (present/past), sich ärgern <b>über</b>, sich verlieben <b>in</b>.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Wenn ich reich ___, würde ich ein Haus kaufen.', options: ['bin', 'wäre', 'war', 'würde'], answer: 1 },
        { type: 'mc', q: 'An deiner Stelle ___ ich mich entschuldigen.', options: ['werde', 'würde', 'wurde', 'wäre'], answer: 1 },
        { type: 'fill', q: 'Wenn ich Zeit ___, käme ich mit. (haben)', answer: 'hätte' },
        { type: 'fill', q: 'Du ___ mehr schlafen. (sollen, advice)', answer: 'solltest' },
        { type: 'fill', q: '___ Sie mir bitte helfen? (können, polite)', answer: 'Könnten' },
        { type: 'mc', q: 'Ich freue mich ___ das Wochenende. (it’s Monday)', options: ['über', 'auf', 'an', 'für'], answer: 1, explain: 'Future event → sich freuen auf.' },
        { type: 'fill', q: 'Er ärgert sich ___ seinen Nachbarn.', answer: 'über' },
        { type: 'order', answer: 'Wenn ich mehr Geld hätte, würde ich reisen.' },
        { type: 'match', pairs: [['eifersüchtig', 'jealous'], ['enttäuscht', 'disappointed'], ['das Vertrauen', 'trust'], ['sich trennen', 'to break up']] },
        { type: 'listen', say: 'Ich wünschte, du wärst hier.' },
        { type: 'translate', q: 'Translate: If I were you, I would call her.', answer: ['An deiner Stelle würde ich sie anrufen.', 'Wenn ich du wäre, würde ich sie anrufen.'] },
      ],
      reading: {
        title: 'Frag Frau Dr. Herz',
        text: `Liebe Frau Dr. Herz,
mein Freund und ich sind seit vier Jahren zusammen. Vor einem halben Jahr hat er einen Job in Zürich bekommen. Seitdem sehen wir uns nur noch alle zwei Wochen. Wir streiten uns oft am Telefon und ich bin manchmal eifersüchtig. Was soll ich tun?
Lena, 29

Liebe Lena,
Fernbeziehungen sind eine große Herausforderung. An Ihrer Stelle würde ich offen mit Ihrem Freund über Ihre Gefühle sprechen. Vielleicht könnten Sie feste Telefonzeiten vereinbaren. Und Sie sollten sich gemeinsam ein Ziel setzen: Wann wollen Sie wieder in derselben Stadt wohnen? Ein gemeinsamer Plan schafft Vertrauen.`,
        questions: [
          { q: 'Why do Lena and her boyfriend rarely see each other?', options: ['He works in Zurich', 'They had a fight', 'She studies abroad'], answer: 0 },
          { q: 'What does Dr. Herz suggest first?', options: ['Breaking up', 'Talking openly about feelings', 'Moving to Zurich immediately'], answer: 1 },
          { q: 'According to her, what creates trust?', options: ['Daily calls', 'A shared plan for the future', 'Expensive gifts'], answer: 1 },
        ],
      },
    },
    {
      id: 'b1-5', icon: '🥗', title: 'Essen & Ernährung', topic: 'Food habits, cooking & adjective endings',
      vocab: [
        { de: 'die Ernährung', en: 'nutrition / diet', ex: 'Eine ausgewogene Ernährung ist wichtig.' },
        { de: 'vegetarisch / vegan', en: 'vegetarian / vegan', ex: 'Sie lebt seit Jahren vegan.' },
        { de: 'das Rezept', en: 'the recipe', ex: 'Kannst du mir das Rezept geben?' },
        { de: 'die Zutat', en: 'the ingredient', ex: 'Alle Zutaten sind frisch.' },
        { de: 'braten', en: 'to fry / roast', ex: 'Das Fleisch wird in der Pfanne gebraten.' },
        { de: 'schneiden', en: 'to cut', ex: 'Schneiden Sie die Zwiebeln klein.' },
        { de: 'würzen', en: 'to season', ex: 'Mit Salz und Pfeffer würzen.' },
        { de: 'das Gericht', en: 'the dish', ex: 'Das ist mein Lieblingsgericht.' },
        { de: 'die Mahlzeit', en: 'the meal', ex: 'Das Frühstück ist die wichtigste Mahlzeit.' },
        { de: 'regional / saisonal', en: 'regional / seasonal', ex: 'Ich kaufe regionales Gemüse.' },
        { de: 'der Geschmack', en: 'the taste', ex: 'Das ist Geschmackssache.' },
        { de: 'satt', en: 'full (after eating)', ex: 'Danke, ich bin satt.' },
        { de: 'verzichten auf', en: 'to do without', ex: 'Ich verzichte auf Zucker.' },
        { de: 'die Unverträglichkeit', en: 'the intolerance', ex: 'Er hat eine Laktoseunverträglichkeit.' },
      ],
      grammar: {
        title: 'Adjective endings (Adjektivdeklination)',
        html: `<p>Adjectives before a noun take endings. They depend on the <b>article</b>, the <b>gender</b> and the <b>case</b>.</p>
        <h3>After der/die/das (definite article)</h3>
        <div class="tablewrap"><table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
        <tr><td>Nom.</td><td>der frisch<b>e</b> Salat</td><td>die frisch<b>e</b> Suppe</td><td>das frisch<b>e</b> Brot</td><td>die frisch<b>en</b> Äpfel</td></tr>
        <tr><td>Akk.</td><td>den frisch<b>en</b> Salat</td><td>die frisch<b>e</b> Suppe</td><td>das frisch<b>e</b> Brot</td><td>die frisch<b>en</b> Äpfel</td></tr>
        <tr><td>Dat.</td><td>dem frisch<b>en</b> Salat</td><td>der frisch<b>en</b> Suppe</td><td>dem frisch<b>en</b> Brot</td><td>den frisch<b>en</b> Äpfeln</td></tr></table></div>
        <h3>After ein/kein/mein (indefinite article)</h3>
        <p>Same as above, except where the article has no ending – there the adjective shows the gender:</p>
        <p class="ex">ein frischer Salat · ein frisches Brot</p>
        <h3>Without an article</h3>
        <p>The adjective takes the ending of the definite article: <i>frisch<b>er</b> Salat, frisch<b>e</b> Milch, frisch<b>es</b> Brot</i>.</p>
        <div class="tip">Shortcut: in the dative and in all plurals after an article, the ending is almost always <b>-en</b>.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich esse gern den grün___ Salat.', options: ['-e', '-en', '-er', '-es'], answer: 1 },
        { type: 'mc', q: 'Das ist ein lecker___ Gericht.', options: ['-e', '-en', '-er', '-es'], answer: 3 },
        { type: 'fill', q: 'Wir trinken frisch___ Milch. (write the adjective: frisch…)', answer: 'frische' },
        { type: 'fill', q: 'Mit dem neu___ Rezept koche ich heute. (write: neu…)', answer: 'neuen' },
        { type: 'fill', q: 'Ich kaufe einen groß___ Kürbis. (write: groß…)', answer: 'großen' },
        { type: 'mc', q: 'Ich verzichte ___ Fleisch.', options: ['an', 'auf', 'für', 'über'], answer: 1 },
        { type: 'order', answer: 'Ich kaufe am liebsten regionales Gemüse.' },
        { type: 'order', answer: 'Schneiden Sie die roten Zwiebeln klein.' },
        { type: 'match', pairs: [['die Zutat', 'ingredient'], ['würzen', 'to season'], ['satt', 'full'], ['die Mahlzeit', 'meal']] },
        { type: 'listen', say: 'Ein frisches Brot und ein kalter Saft, bitte.' },
        { type: 'translate', q: 'Translate: I like the red apples.', answer: ['Ich mag die roten Äpfel.'] },
      ],
      reading: {
        title: 'Flexitarier – die goldene Mitte?',
        text: `Immer mehr Deutsche bezeichnen sich als „Flexitarier“. Das sind Menschen, die nicht ganz auf Fleisch verzichten, aber bewusst weniger davon essen. Statt jeden Tag eine große Portion Fleisch gibt es dann vielleicht einmal pro Woche einen guten Braten vom Bio-Bauern.

Die Gründe sind unterschiedlich: Einige wollen gesünder leben, andere denken an das Tierwohl oder an die Umwelt. Denn die Produktion von Fleisch verbraucht viel Wasser und Fläche.

Supermärkte haben auf den neuen Trend reagiert. In den Regalen findet man heute zahlreiche vegetarische Alternativen – vom veganen Burger bis zur pflanzlichen Wurst.`,
        questions: [
          { q: 'What is a „Flexitarier“?', options: ['Someone who eats no animal products', 'Someone who eats meat consciously but less', 'A professional cook'], answer: 1 },
          { q: 'Which reason is NOT mentioned?', options: ['Health', 'Animal welfare', 'Saving money'], answer: 2 },
          { q: 'How have supermarkets reacted?', options: ['They sell more vegetarian alternatives', 'They sell less meat', 'They raised prices'], answer: 0 },
        ],
      },
    },
    {
      id: 'b1-6', icon: '🚆', title: 'Mobilität & Verkehr', topic: 'Transport, plans & purpose clauses',
      vocab: [
        { de: 'die Mobilität', en: 'mobility', ex: 'Mobilität ist in ländlichen Regionen ein Problem.' },
        { de: 'öffentliche Verkehrsmittel', en: 'public transport', ex: 'Ich nutze öffentliche Verkehrsmittel.' },
        { de: 'pendeln', en: 'to commute', ex: 'Er pendelt jeden Tag nach Frankfurt.' },
        { de: 'der Stau', en: 'the traffic jam', ex: 'Wir standen eine Stunde im Stau.' },
        { de: 'die Verspätung', en: 'the delay', ex: 'Der Zug hat 20 Minuten Verspätung.' },
        { de: 'umsteigen', en: 'to change (trains etc.)', ex: 'In Köln müssen Sie umsteigen.' },
        { de: 'das Gleis', en: 'the platform / track', ex: 'Der Zug fährt auf Gleis 4 ab.' },
        { de: 'der Anschluss', en: 'the connection', ex: 'Ich habe meinen Anschluss verpasst.' },
        { de: 'das Elektroauto', en: 'the electric car', ex: 'Elektroautos werden beliebter.' },
        { de: 'das Lastenrad', en: 'the cargo bike', ex: 'Mit dem Lastenrad bringe ich die Kinder zur Kita.' },
        { de: 'sich lohnen', en: 'to be worth it', ex: 'Ein Monatsticket lohnt sich.' },
        { de: 'versuchen', en: 'to try', ex: 'Ich versuche, weniger Auto zu fahren.' },
        { de: 'vorhaben', en: 'to plan / intend', ex: 'Was hast du am Wochenende vor?' },
        { de: 'der Fahrplan', en: 'the timetable', ex: 'Schau mal auf den Fahrplan.' },
      ],
      grammar: {
        title: 'Infinitive with „zu“, „um … zu“ and „damit“',
        html: `<p>After many verbs and expressions, a second verb follows as <b>zu + infinitive</b> at the end:</p>
        <p class="ex">Ich versuche, pünktlich zu sein.</p>
        <p class="ex">Es ist schwer, einen Parkplatz zu finden.</p>
        <p>Typical triggers: <i>versuchen, vergessen, vorhaben, anfangen, aufhören, Lust/Zeit haben, es ist wichtig/schwer…</i></p>
        <div class="tip">With separable verbs, „zu“ goes in the middle: um<b>zu</b>steigen, an<b>zu</b>rufen. Modal verbs never take „zu“.</div>
        <h3>Purpose: „um … zu“ and „damit“</h3>
        <div class="tablewrap"><table><tr><th>Same subject</th><th>Different subjects</th></tr>
        <tr><td>Ich fahre Rad, <b>um</b> fit <b>zu</b> bleiben.</td><td>Ich fahre langsam, <b>damit</b> die Kinder folgen können.</td></tr>
        <tr><td>Er spart, <b>um</b> ein Auto <b>zu</b> kaufen.</td><td>Er spart, <b>damit</b> seine Tochter studieren kann.</td></tr></table></div>
        <p>„damit“ is a subordinating conjunction: the verb goes to the end.</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Ich habe vergessen, dich ___.', options: ['anrufen', 'anzurufen', 'zu anrufen', 'angerufen'], answer: 1 },
        { type: 'mc', q: 'Sie fährt mit dem Zug, ___ im Zug arbeiten zu können.', options: ['damit', 'um', 'weil', 'dass'], answer: 1 },
        { type: 'mc', q: 'Ich erkläre es dir noch einmal, ___ du es verstehst.', options: ['um', 'damit', 'zu', 'ob'], answer: 1 },
        { type: 'fill', q: 'Hast du Lust, ins Kino ___ gehen?', answer: 'zu' },
        { type: 'fill', q: 'In Mannheim haben wir keine Zeit, ___. (umsteigen, zu-infinitive)', answer: 'umzusteigen' },
        { type: 'fill', q: 'Wir stehen früh auf, ___ den Stau zu vermeiden.', answer: 'um' },
        { type: 'order', answer: 'Ich versuche, weniger mit dem Auto zu fahren.' },
        { type: 'order', answer: 'Er pendelt mit dem Zug, um Geld zu sparen.' },
        { type: 'match', pairs: [['der Stau', 'traffic jam'], ['pendeln', 'to commute'], ['das Gleis', 'platform'], ['die Verspätung', 'delay']] },
        { type: 'listen', say: 'Der Zug nach Berlin hat leider zwanzig Minuten Verspätung.' },
      ],
      reading: {
        title: 'Ein Jahr ohne Auto',
        text: `Familie Kowalski aus Bremen hat letztes Jahr beschlossen, ihr Auto zu verkaufen. „Wir wollten ausprobieren, ob das mit zwei Kindern überhaupt funktioniert“, erzählt Mutter Agnieszka.

Für den Alltag haben sie ein Lastenrad gekauft, um die Kinder zur Kita zu bringen und große Einkäufe zu transportieren. Für längere Strecken nutzen sie die Bahn, und für den Urlaub leihen sie sich manchmal ein Carsharing-Auto.

Ihr Fazit nach einem Jahr: Es hat sich gelohnt. Die Familie spart über 3.000 Euro im Jahr und ist viel mehr an der frischen Luft. Nur bei starkem Regen vermissen sie das Auto manchmal.`,
        questions: [
          { q: 'Why did they buy a cargo bike?', options: ['For holidays', 'To take the kids to daycare and transport shopping', 'Because it was cheap'], answer: 1 },
          { q: 'What do they use for holidays?', options: ['A car-sharing car', 'Their own car', 'The cargo bike'], answer: 0 },
          { q: 'When do they sometimes miss the car?', options: ['In heavy rain', 'At the weekend', 'Never'], answer: 0 },
        ],
      },
    },
  ],
};
