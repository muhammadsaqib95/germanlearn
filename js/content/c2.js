window.COURSE = window.COURSE || {};
COURSE.C2 = {
  id: 'C2',
  name: 'Mastery',
  color: '#7b86a8',
  desc: 'Near-native precision: idioms, modal particles, style registers and rhetoric.',
  cando: [
    'Understand virtually everything heard or read with ease',
    'Summarise information from different sources, reconstructing arguments coherently',
    'Express yourself spontaneously, very fluently and precisely',
    'Differentiate finer shades of meaning, register and irony',
  ],
  units: [
    {
      id: 'c2-1', icon: '📚', title: 'Redewendungen & Idiomatik', topic: 'Idioms and figurative language',
      vocab: [
        { de: 'Tomaten auf den Augen haben', en: 'to be oblivious to something obvious', ex: 'Hast du Tomaten auf den Augen? Das Schild ist doch riesig!' },
        { de: 'jemandem einen Bären aufbinden', en: 'to pull someone’s leg', ex: 'Du willst mir wohl einen Bären aufbinden.' },
        { de: 'ins Fettnäpfchen treten', en: 'to put one’s foot in it', ex: 'Mit dieser Bemerkung ist er ins Fettnäpfchen getreten.' },
        { de: 'auf dem Holzweg sein', en: 'to be on the wrong track', ex: 'Mit dieser Theorie bist du auf dem Holzweg.' },
        { de: 'die Katze im Sack kaufen', en: 'to buy a pig in a poke', ex: 'Ohne Probefahrt kaufe ich nicht die Katze im Sack.' },
        { de: 'den Nagel auf den Kopf treffen', en: 'to hit the nail on the head', ex: 'Mit deiner Analyse hast du den Nagel auf den Kopf getroffen.' },
        { de: 'Schwein haben', en: 'to be lucky', ex: 'Da hast du aber Schwein gehabt!' },
        { de: 'um den heißen Brei herumreden', en: 'to beat around the bush', ex: 'Red nicht um den heißen Brei herum!' },
        { de: 'etwas auf die lange Bank schieben', en: 'to put something off', ex: 'Die Reform wurde auf die lange Bank geschoben.' },
        { de: 'jemandem reinen Wein einschenken', en: 'to tell someone the plain truth', ex: 'Ich muss dir reinen Wein einschenken.' },
        { de: 'ein Brett vor dem Kopf haben', en: 'to be slow on the uptake', ex: 'Heute habe ich ein Brett vor dem Kopf.' },
        { de: 'das ist nicht mein Bier', en: 'that’s not my business', ex: 'Wie er sein Geld ausgibt, ist nicht mein Bier.' },
        { de: 'unter vier Augen', en: 'in private', ex: 'Können wir das unter vier Augen besprechen?' },
        { de: 'jemandem die Daumen drücken', en: 'to keep one’s fingers crossed for someone', ex: 'Ich drücke dir für die Prüfung die Daumen!' },
      ],
      grammar: {
        title: 'Using idioms correctly: structure & register',
        html: `<p>Idioms are fixed expressions – but they still follow German grammar. The verb is conjugated and moves according to normal word-order rules.</p>
        <p class="ex">Er schiebt die Entscheidung immer auf die lange Bank.</p>
        <p class="ex">Ich glaube, dass er uns einen Bären aufgebunden hat.</p>
        <div class="tablewrap"><table><tr><th>Register</th><th>Typical idioms</th><th>Use</th></tr>
        <tr><td>colloquial</td><td>Schwein haben, nicht mein Bier, ein Brett vor dem Kopf haben</td><td>friends, informal conversation</td></tr>
        <tr><td>neutral</td><td>den Nagel auf den Kopf treffen, unter vier Augen</td><td>almost anywhere</td></tr>
        <tr><td>elevated / written</td><td>etwas ad acta legen, einer Sache Rechnung tragen, ins Gewicht fallen</td><td>press, formal speeches</td></tr></table></div>
        <div class="tip">Many idioms look like English ones but differ slightly: English “to have a frog in one’s throat” = German <b>einen Frosch im Hals haben</b> ✓, but “it’s raining cats and dogs” = <b>es regnet in Strömen / es schüttet</b>.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Your friend won the lottery by chance. You say: „Da hast du aber ___ gehabt!“', options: ['Schwein', 'Hund', 'Pech', 'Bier'], answer: 0 },
        { type: 'mc', q: '„Er ist ins Fettnäpfchen getreten“ means…', options: ['He slipped in the kitchen', 'He said something embarrassing / tactless', 'He got rich', 'He started a diet'], answer: 1 },
        { type: 'fill', q: 'Hör auf, um den heißen ___ herumzureden!', answer: 'Brei' },
        { type: 'fill', q: 'Mit deiner Bemerkung hast du den Nagel auf den ___ getroffen.', answer: 'Kopf' },
        { type: 'fill', q: 'Ich drücke dir die ___ für dein Vorstellungsgespräch.', answer: 'Daumen' },
        { type: 'mc', q: 'Which idiom means “to procrastinate / put off”?', options: ['reinen Wein einschenken', 'auf die lange Bank schieben', 'Tomaten auf den Augen haben', 'die Katze im Sack kaufen'], answer: 1 },
        { type: 'order', answer: 'Ich glaube, du bist auf dem Holzweg.' },
        { type: 'match', pairs: [['unter vier Augen', 'in private'], ['einen Bären aufbinden', 'to pull someone’s leg'], ['reinen Wein einschenken', 'to tell the plain truth'], ['ein Brett vor dem Kopf haben', 'to be slow on the uptake']] },
        { type: 'listen', say: 'Das ist nicht mein Bier, misch dich da lieber nicht ein.' },
        { type: 'translate', q: 'Translate (idiomatically): I have to tell you the plain truth.', answer: ['Ich muss dir reinen Wein einschenken.', 'Ich muss Ihnen reinen Wein einschenken.'] },
      ],
      reading: {
        title: 'Glosse: Der Meister des Aufschiebens',
        text: `Mein Kollege Bernd ist ein wahrer Virtuose. Nicht etwa am Klavier – nein, Bernds Instrument ist die lange Bank, und er spielt sie mit beeindruckender Hingabe. Die Steuererklärung? Hat Zeit bis nächste Woche. Der Bericht für den Chef? „Gut Ding will Weile haben“, sagt Bernd und lächelt.

Neulich wollte ich ihm reinen Wein einschenken und bat ihn um ein Gespräch unter vier Augen. Er hörte aufmerksam zu, nickte bedächtig und versprach Besserung. Ab Montag, versteht sich.

Ich gebe zu: Manchmal beneide ich ihn. Während wir anderen uns die Haare raufen, bleibt Bernd die Ruhe selbst. Und wer weiß – vielleicht hat er ja Schwein und die Deadline verschiebt sich von allein.`,
        questions: [
          { q: 'What is Bernd’s “instrument”?', options: ['The piano', 'Procrastination', 'The violin'], answer: 1 },
          { q: 'What happened in the private conversation?', options: ['Bernd got angry', 'Bernd promised to improve – starting Monday', 'Bernd resigned'], answer: 1 },
          { q: 'What is the tone of the text?', options: ['Ironic and humorous', 'Sad and serious', 'Neutral and scientific'], answer: 0 },
        ],
      },
    },
    {
      id: 'c2-2', icon: '💬', title: 'Modalpartikeln', topic: 'Philosophy, conversation & the small words that change everything',
      vocab: [
        { de: 'doch', en: 'contradiction / insistence / reminder', ex: 'Komm doch mit!' },
        { de: 'ja', en: 'as we both know / surprise', ex: 'Das ist ja unglaublich!' },
        { de: 'mal', en: 'softens requests', ex: 'Hör mal zu.' },
        { de: 'halt / eben', en: 'that’s just how it is', ex: 'Das ist halt so.' },
        { de: 'wohl', en: 'probably / presumably', ex: 'Er ist wohl schon gegangen.' },
        { de: 'denn', en: 'interest / softening in questions', ex: 'Was ist denn los?' },
        { de: 'schon', en: 'reassurance / concession', ex: 'Das wird schon klappen.' },
        { de: 'eigentlich', en: 'actually / by the way', ex: 'Wie spät ist es eigentlich?' },
        { de: 'die Ethik', en: 'ethics', ex: 'Fragen der Ethik sind selten einfach.' },
        { de: 'die Verantwortung', en: 'responsibility', ex: 'Wir tragen Verantwortung für die Zukunft.' },
        { de: 'das Gewissen', en: 'conscience', ex: 'Er hat ein schlechtes Gewissen.' },
        { de: 'abwägen', en: 'to weigh up', ex: 'Man muss die Argumente sorgfältig abwägen.' },
        { de: 'der Widerspruch', en: 'contradiction', ex: 'Darin liegt ein Widerspruch.' },
        { de: 'die Willensfreiheit', en: 'free will', ex: 'Gibt es Willensfreiheit?' },
      ],
      grammar: {
        title: 'Modal particles (Abtönungspartikeln)',
        html: `<p>Modal particles have no direct translation. They express the speaker’s <b>attitude</b> – surprise, impatience, friendliness, resignation. Native speakers use them constantly; without them German sounds stiff.</p>
        <div class="tablewrap"><table><tr><th>Particle</th><th>Function</th><th>Example</th></tr>
        <tr><td>doch</td><td>urging, reminding, contradicting</td><td>Setz dich doch! · Das weißt du doch!</td></tr>
        <tr><td>ja</td><td>shared knowledge; surprise</td><td>Du bist ja ganz nass!</td></tr>
        <tr><td>mal</td><td>makes requests casual</td><td>Kannst du mal kurz helfen?</td></tr>
        <tr><td>denn</td><td>interest, mild reproach in questions</td><td>Wo warst du denn?</td></tr>
        <tr><td>halt / eben</td><td>resignation, it can’t be changed</td><td>Dann müssen wir eben warten.</td></tr>
        <tr><td>wohl</td><td>assumption</td><td>Sie hat es wohl vergessen.</td></tr>
        <tr><td>schon</td><td>reassurance; concession</td><td>Keine Sorge, das schaffst du schon.</td></tr></table></div>
        <div class="tip">Particles stand in the <b>middle field</b>, usually after the verb and pronouns, never in position 1. They are unstressed. Combinations are common: <i>Komm doch mal vorbei!</i></div>
        <p class="ex">Das ist ja interessant!</p><p class="ex">Komm doch mal vorbei!</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Surprise: Du bist ___ schon da! (I didn’t expect you yet)', options: ['ja', 'mal', 'halt', 'denn'], answer: 0 },
        { type: 'mc', q: 'Friendly invitation: Komm ___ rein!', options: ['denn', 'doch', 'wohl', 'eben'], answer: 1 },
        { type: 'mc', q: 'Interested question: Was machst du ___ hier?', options: ['halt', 'mal', 'denn', 'ja'], answer: 2 },
        { type: 'fill', q: 'Resignation: Das ist ___ so, da kann man nichts machen.', answer: ['halt', 'eben', 'nun mal'] },
        { type: 'fill', q: 'Casual request: Gib mir ___ das Salz, bitte.', answer: 'mal' },
        { type: 'fill', q: 'Assumption: Der Zug hat ___ Verspätung. (probably)', answer: 'wohl' },
        { type: 'mc', q: '„Das schaffst du schon!“ expresses…', options: ['Doubt', 'Reassurance', 'Anger', 'Surprise'], answer: 1 },
        { type: 'order', answer: 'Kannst du mir mal kurz helfen?' },
        { type: 'match', pairs: [['das Gewissen', 'conscience'], ['abwägen', 'to weigh up'], ['der Widerspruch', 'contradiction'], ['die Willensfreiheit', 'free will']] },
        { type: 'listen', say: 'Das weißt du doch, wir haben das ja schon besprochen.' },
      ],
      reading: {
        title: 'Gespräch nach dem Philosophieseminar',
        text: `Jana: Sag mal, glaubst du eigentlich an den freien Willen?

Malte: Puh, schwierige Frage. Die Hirnforschung zeigt ja, dass viele Entscheidungen fallen, bevor wir sie bewusst wahrnehmen.

Jana: Schon, aber daraus folgt doch nicht, dass wir für nichts verantwortlich sind! Sonst könnte man ja niemanden mehr für irgendetwas bestrafen.

Malte: Eben – das ist ja genau der Widerspruch. Unser Rechtssystem setzt Willensfreiheit voraus, auch wenn wir sie wissenschaftlich vielleicht gar nicht beweisen können.

Jana: Dann ist sie wohl eher eine notwendige Annahme als eine Tatsache.

Malte: So kann man das sehen. Na ja, wir müssen halt mit dieser Unsicherheit leben. Gehen wir noch einen Kaffee trinken?`,
        questions: [
          { q: 'What does brain research suggest, according to Malte?', options: ['We have full free will', 'Many decisions occur before conscious awareness', 'Decisions are random'], answer: 1 },
          { q: 'What is Jana’s objection?', options: ['Then nobody could be held responsible', 'Brain research is wrong', 'Philosophy is useless'], answer: 0 },
          { q: 'What conclusion do they reach?', options: ['Free will is a proven fact', 'Free will is perhaps a necessary assumption', 'The legal system must change'], answer: 1 },
        ],
      },
    },
    {
      id: 'c2-3', icon: '⚖️', title: 'Recht & Verwaltung', topic: 'Law, bureaucracy & official German',
      vocab: [
        { de: 'der Antrag', en: 'the application (form)', ex: 'Der Antrag ist fristgerecht einzureichen.' },
        { de: 'die Frist', en: 'the deadline', ex: 'Die Frist endet am 30. Juni.' },
        { de: 'der Bescheid', en: 'the official notice / decision', ex: 'Sie haben einen Bescheid vom Finanzamt erhalten.' },
        { de: 'der Widerspruch', en: 'the (formal) objection / appeal', ex: 'Gegen den Bescheid kann Widerspruch eingelegt werden.' },
        { de: 'die Behörde', en: 'the authority / agency', ex: 'Wenden Sie sich an die zuständige Behörde.' },
        { de: 'zuständig', en: 'responsible / competent', ex: 'Wer ist hierfür zuständig?' },
        { de: 'gemäß', en: 'in accordance with', ex: 'Gemäß § 5 ist dies unzulässig.' },
        { de: 'unverzüglich', en: 'without delay', ex: 'Änderungen sind unverzüglich mitzuteilen.' },
        { de: 'die Vorschrift', en: 'the regulation', ex: 'Die Vorschriften sind streng.' },
        { de: 'verpflichtet sein', en: 'to be obliged', ex: 'Sie sind verpflichtet, den Wohnsitz anzumelden.' },
        { de: 'der Vertrag', en: 'the contract', ex: 'Der Vertrag ist rechtsverbindlich.' },
        { de: 'die Klage', en: 'the lawsuit', ex: 'Er hat Klage erhoben.' },
        { de: 'das Urteil', en: 'the verdict / judgement', ex: 'Das Urteil ist rechtskräftig.' },
        { de: 'unzulässig', en: 'inadmissible', ex: 'Die Klage wurde als unzulässig abgewiesen.' },
      ],
      grammar: {
        title: 'Official German: sein + zu, modal passive & nominal chains',
        html: `<p>Administrative texts (Amtsdeutsch) favour impersonal, compact structures.</p>
        <div class="tablewrap"><table><tr><th>Structure</th><th>Meaning</th><th>Example</th></tr>
        <tr><td><b>sein + zu + Inf.</b></td><td>must / can be done (passive)</td><td>Der Antrag ist bis 30.6. einzureichen. (= muss eingereicht werden)</td></tr>
        <tr><td><b>haben + zu + Inf.</b></td><td>must do (active)</td><td>Sie haben den Ausweis mitzubringen. (= müssen mitbringen)</td></tr>
        <tr><td><b>Partizip I + zu</b> (Gerundiv)</td><td>which must be done</td><td>die einzureichenden Unterlagen (= die Unterlagen, die eingereicht werden müssen)</td></tr>
        <tr><td><b>Genitive chains</b></td><td>compact noun phrases</td><td>zur Vermeidung einer Verlängerung der Bearbeitungszeit</td></tr></table></div>
        <p class="ex">Der Antrag ist vollständig auszufüllen.</p>
        <div class="tip">With separable verbs, „zu“ goes between prefix and stem: einreichen → ein<b>zu</b>reichen, mitbringen → mit<b>zu</b>bringen.<br>
        Typical prepositions with genitive: <i>gemäß (also dative), aufgrund, hinsichtlich, bezüglich, zwecks, infolge, unbeschadet</i>.</div>`,
      },
      exercises: [
        { type: 'mc', q: '„Der Antrag ist bis Freitag einzureichen“ means…', options: ['The application may be submitted.', 'The application must be submitted by Friday.', 'The application was submitted.', 'The application is not necessary.'], answer: 1 },
        { type: 'fill', q: 'Die Unterlagen sind vollständig ___. (ausfüllen, sein + zu)', answer: 'auszufüllen' },
        { type: 'fill', q: 'Sie haben Ihren Pass ___. (mitbringen, haben + zu)', answer: 'mitzubringen' },
        { type: 'mc', q: 'die Formulare, die ausgefüllt werden müssen →', options: ['die ausgefüllten Formulare', 'die auszufüllenden Formulare', 'die ausfüllenden Formulare', 'die zu ausgefüllten Formulare'], answer: 1 },
        { type: 'mc', q: 'Gegen den Bescheid kann innerhalb eines Monats ___ eingelegt werden.', options: ['Widerspruch', 'Vertrag', 'Antrag', 'Urteil'], answer: 0 },
        { type: 'fill', q: 'Änderungen der Adresse sind ___ mitzuteilen. (without delay)', answer: 'unverzüglich' },
        { type: 'order', answer: 'Der Antrag ist fristgerecht bei der zuständigen Behörde einzureichen.' },
        { type: 'mc', q: 'Plain German for „Zwecks Bearbeitung Ihres Antrags benötigen wir …“', options: ['Damit wir Ihren Antrag bearbeiten können, brauchen wir …', 'Obwohl wir Ihren Antrag bearbeiten, …', 'Nachdem Ihr Antrag bearbeitet wurde, …', 'Wir lehnen Ihren Antrag ab.'], answer: 0 },
        { type: 'match', pairs: [['die Frist', 'deadline'], ['zuständig', 'responsible'], ['der Bescheid', 'official notice'], ['die Klage', 'lawsuit']] },
        { type: 'listen', say: 'Gegen diesen Bescheid kann innerhalb eines Monats Widerspruch eingelegt werden.' },
      ],
      reading: {
        title: 'Aus einem Behördenschreiben',
        text: `Sehr geehrte Frau Petrović,

bezüglich Ihres Antrags auf Erteilung einer Aufenthaltserlaubnis vom 14. März teilen wir Ihnen mit, dass die eingereichten Unterlagen unvollständig sind. Zwecks abschließender Bearbeitung sind folgende Nachweise bis spätestens 30. April nachzureichen: eine aktuelle Meldebescheinigung sowie ein Nachweis über ausreichenden Krankenversicherungsschutz.

Sollten die Unterlagen nicht fristgerecht eingehen, ist eine Entscheidung nach Aktenlage zu treffen. Hiergegen kann innerhalb eines Monats nach Bekanntgabe Widerspruch eingelegt werden.

Mit freundlichen Grüßen
Ihre Ausländerbehörde`,
        questions: [
          { q: 'What is the problem with the application?', options: ['It was rejected', 'Documents are incomplete', 'It arrived too late'], answer: 1 },
          { q: 'Which document is requested?', options: ['A birth certificate', 'Proof of health insurance', 'A driving licence'], answer: 1 },
          { q: 'What happens if documents arrive late?', options: ['A decision is made based on the existing file', 'The application is automatically approved', 'She must pay a fine'], answer: 0 },
        ],
      },
    },
    {
      id: 'c2-4', icon: '🎙️', title: 'Rhetorik & Stil', topic: 'Media, rhetoric & information structure',
      vocab: [
        { de: 'die Rhetorik', en: 'rhetoric', ex: 'Seine Rhetorik ist brillant.' },
        { de: 'die Ironie', en: 'irony', ex: 'Die Ironie entging den meisten Zuhörern.' },
        { de: 'die Metapher', en: 'the metaphor', ex: 'Der Redner benutzt starke Metaphern.' },
        { de: 'die Pointe', en: 'the punchline', ex: 'Die Pointe kam am Schluss.' },
        { de: 'überzeugen', en: 'to convince', ex: 'Ihre Argumente haben mich überzeugt.' },
        { de: 'polemisch', en: 'polemical', ex: 'Der Kommentar war sehr polemisch.' },
        { de: 'sachlich', en: 'objective / factual', ex: 'Bleiben wir bitte sachlich.' },
        { de: 'der Wortlaut', en: 'the exact wording', ex: 'Der genaue Wortlaut ist entscheidend.' },
        { de: 'unterstellen', en: 'to insinuate / impute', ex: 'Unterstellen Sie mir nichts!' },
        { de: 'die Anspielung', en: 'the allusion', ex: 'Das war eine Anspielung auf den Skandal.' },
        { de: 'hervorheben', en: 'to highlight', ex: 'Ich möchte einen Punkt hervorheben.' },
        { de: 'relativieren', en: 'to put into perspective / qualify', ex: 'Er relativierte seine Aussage später.' },
        { de: 'die Wortwahl', en: 'choice of words', ex: 'Seine Wortwahl war unglücklich.' },
        { de: 'eindringlich', en: 'urgent / insistent', ex: 'Sie warnte eindringlich vor den Folgen.' },
      ],
      grammar: {
        title: 'Information structure: the Vorfeld and emphasis',
        html: `<p>German word order is flexible: what you place in <b>position 1 (the Vorfeld)</b> sets the topic or creates emphasis. The verb stays in position 2.</p>
        <div class="tablewrap"><table><tr><th>Vorfeld</th><th>Effect</th></tr>
        <tr><td><b>Der Minister</b> hat gestern die Reform verteidigt.</td><td>neutral – subject as topic</td></tr>
        <tr><td><b>Gestern</b> hat der Minister die Reform verteidigt.</td><td>time as frame</td></tr>
        <tr><td><b>Die Reform</b> hat der Minister gestern verteidigt.</td><td>contrast: the reform (not something else)</td></tr>
        <tr><td><b>Verteidigt</b> hat er die Reform schon – überzeugt hat er niemanden.</td><td>strong contrast on the action</td></tr></table></div>
        <h3>Other rhetorical devices</h3>
        <ul><li><b>Ausklammerung</b> – moving elements after the final verb for emphasis or clarity: <i>Er hat lange gesprochen über die Zukunft Europas.</i> (spoken)</li>
        <li><b>Rhetorical questions</b> with particles: <i>Ist das etwa gerecht?</i></li>
        <li><b>Spaltsatz</b> (cleft): <i>Es war die Opposition, die das Gesetz verhinderte.</i></li></ul>
        <div class="tip">Rule of thumb: known information comes earlier, new and important information later – right before the verb bracket closes. That is where the stress falls.</div>`,
      },
      exercises: [
        { type: 'mc', q: 'Which sentence emphasises a contrast on “the book” (not the film)?', options: ['Ich habe das Buch gestern gelesen.', 'Das Buch habe ich gelesen, den Film nicht.', 'Gestern habe ich das Buch gelesen.', 'Ich habe gestern das Buch gelesen.'], answer: 1 },
        { type: 'mc', q: 'Cleft sentence: „___ war die Kanzlerin, die zuerst reagierte.“', options: ['Das', 'Es', 'Sie', 'Die'], answer: 1 },
        { type: 'fill', q: 'Rhetorical question: Ist das ___ fair? (particle expressing doubt: “really”)', answer: ['etwa', 'wirklich'] },
        { type: 'order', answer: 'Überzeugt hat seine Rede niemanden.' },
        { type: 'order', answer: 'Es war die Opposition, die das Gesetz verhinderte.' },
        { type: 'mc', q: 'A commentary that attacks aggressively and one-sidedly is…', options: ['sachlich', 'polemisch', 'eindringlich', 'ausgewogen'], answer: 1 },
        { type: 'fill', q: 'Nach der Kritik ___ der Politiker seine Aussage. (put into perspective, Präteritum)', answer: 'relativierte' },
        { type: 'mc', q: 'Where does the main stress / new information typically go in German?', options: ['At the very beginning', 'Towards the end of the middle field', 'Always on the subject', 'On the article'], answer: 1 },
        { type: 'match', pairs: [['die Anspielung', 'allusion'], ['unterstellen', 'to insinuate'], ['die Pointe', 'punchline'], ['sachlich', 'objective']] },
        { type: 'listen', say: 'Verteidigt hat er die Reform zwar, überzeugt hat er aber niemanden.' },
      ],
      reading: {
        title: 'Die Kunst der Rede',
        text: `Was macht eine Rede unvergesslich? Gewiss nicht die Fülle an Zahlen und Fakten, mit denen manche Redner ihr Publikum überschütten. Im Gedächtnis bleibt vielmehr, was Bilder erzeugt, Gefühle weckt und einen klaren Rhythmus hat.

Bereits die antiken Rhetoriker wussten: Ein Argument überzeugt nicht allein durch seine Logik (Logos), sondern ebenso durch die Glaubwürdigkeit des Sprechers (Ethos) und die emotionale Wirkung auf die Zuhörer (Pathos). Wer nur auf Pathos setzt, gerät freilich schnell in den Verdacht der Manipulation.

Bemerkenswert ist, wie sehr das Deutsche mit seiner flexiblen Wortstellung rhetorische Zuspitzung erlaubt. „Gewollt hat das niemand“ – fünf Wörter, und doch liegt in der Voranstellung des Partizips eine ganze Anklage. Gerade solche Nuancen zu beherrschen, ist das Kennzeichen wahrer Sprachmeisterschaft.`,
        questions: [
          { q: 'What makes a speech memorable, according to the text?', options: ['Lots of figures and facts', 'Images, emotions and rhythm', 'Its length'], answer: 1 },
          { q: 'What risk does relying only on pathos carry?', options: ['Being seen as manipulative', 'Being boring', 'Being too logical'], answer: 0 },
          { q: 'What does the example „Gewollt hat das niemand“ illustrate?', options: ['A grammatical error', 'Emphasis through word order', 'Use of Konjunktiv I'], answer: 1 },
        ],
      },
    },
    {
      id: 'c2-5', icon: '🖋️', title: 'Literatur & gehobene Sprache', topic: 'Literary style & rare subjunctive forms',
      vocab: [
        { de: 'der Erzähler', en: 'the narrator', ex: 'Der Erzähler bleibt unzuverlässig.' },
        { de: 'die Erzählperspektive', en: 'narrative perspective', ex: 'Die Erzählperspektive wechselt ständig.' },
        { de: 'die Novelle', en: 'the novella', ex: 'Kleists Novellen sind sprachlich dicht.' },
        { de: 'das Leitmotiv', en: 'the leitmotif', ex: 'Das Wasser ist ein Leitmotiv des Romans.' },
        { de: 'schildern', en: 'to depict / describe', ex: 'Der Autor schildert die Szene eindrucksvoll.' },
        { de: 'die Schwermut', en: 'melancholy', ex: 'Eine tiefe Schwermut durchzieht das Gedicht.' },
        { de: 'gleichwohl', en: 'nevertheless (elevated)', ex: 'Gleichwohl blieb er seinem Vorsatz treu.' },
        { de: 'mithin', en: 'consequently (elevated)', ex: 'Er schwieg, mithin stimmte er zu.' },
        { de: 'ehedem', en: 'formerly (archaic)', ex: 'Ehedem stand hier eine Mühle.' },
        { de: 'anmuten', en: 'to seem / strike as', ex: 'Die Szene mutet surreal an.' },
        { de: 'verklärt', en: 'idealised / transfigured', ex: 'Er erinnert sich verklärt an seine Jugend.' },
        { de: 'die Wehmut', en: 'wistfulness', ex: 'Mit Wehmut blickt sie zurück.' },
        { de: 'jäh', en: 'abrupt / sudden', ex: 'Das Glück fand ein jähes Ende.' },
        { de: 'sich entsinnen', en: 'to recall (+ gen.)', ex: 'Ich entsinne mich dieses Abends genau.' },
      ],
      grammar: {
        title: 'Rare Konjunktiv forms & Konjunktiv I in commands and wishes',
        html: `<p>Literary and elevated German still uses the <b>original Konjunktiv II</b> of strong verbs, where everyday German prefers „würde“.</p>
        <div class="tablewrap"><table><tr><th>Infinitive</th><th>Konjunktiv II</th><th>Everyday</th></tr>
        <tr><td>stehen</td><td>stünde (stände)</td><td>würde stehen</td></tr>
        <tr><td>helfen</td><td>hülfe</td><td>würde helfen</td></tr>
        <tr><td>beginnen</td><td>begönne / begänne</td><td>würde beginnen</td></tr>
        <tr><td>gewinnen</td><td>gewönne / gewänne</td><td>würde gewinnen</td></tr>
        <tr><td>verstehen</td><td>verstünde</td><td>würde verstehen</td></tr>
        <tr><td>wissen</td><td>wüsste</td><td>(common!)</td></tr>
        <tr><td>finden / gehen / kommen</td><td>fände / ginge / käme</td><td>(still common)</td></tr></table></div>
        <h3>Konjunktiv I outside reported speech</h3>
        <ul><li><b>Wishes / formulas:</b> <i>Es lebe die Freiheit! · Gott sei Dank! · Er ruhe in Frieden.</i></li>
        <li><b>Instructions (recipes, maths):</b> <i>Man nehme drei Eier. · Gegeben sei ein Dreieck ABC.</i></li></ul>
        <p class="ex">Man nehme zweihundert Gramm Mehl.</p>
        <p class="ex">Wenn er doch nur käme!</p>
        <div class="tip">Conditional clauses without „wenn“ start with the verb: <i><b>Hätte</b> ich das gewusst, wäre ich geblieben.</i> · <i><b>Sollte</b> es regnen, fällt das Fest aus.</i></div>`,
      },
      exercises: [
        { type: 'mc', q: 'Elevated form of „würde stehen“:', options: ['stand', 'stünde', 'stehe', 'gestanden'], answer: 1 },
        { type: 'mc', q: 'Recipe style: „Man ___ drei Eier und verrühre sie.“', options: ['nimmt', 'nehme', 'nähme', 'nehmt'], answer: 1 },
        { type: 'fill', q: 'Es ___ die Freiheit! (leben, Konj. I)', answer: 'lebe' },
        { type: 'fill', q: 'Wenn er doch nur ___! (kommen, Konj. II)', answer: 'käme' },
        { type: 'fill', q: '___ ich das gewusst, hätte ich geschwiegen. (without „wenn“)', answer: 'Hätte' },
        { type: 'mc', q: '„Sollte es regnen, fällt das Fest aus.“ means…', options: ['It should rain.', 'If it rains, the party is cancelled.', 'It rained, so the party was cancelled.', 'The party must take place in the rain.'], answer: 1 },
        { type: 'mc', q: '„mithin“ is closest to…', options: ['folglich', 'trotzdem', 'früher', 'plötzlich'], answer: 0 },
        { type: 'order', answer: 'Gegeben sei ein rechtwinkliges Dreieck.' },
        { type: 'match', pairs: [['ehedem', 'formerly'], ['jäh', 'abrupt'], ['die Wehmut', 'wistfulness'], ['gleichwohl', 'nevertheless']] },
        { type: 'listen', say: 'Hätte ich es geahnt, so wäre ich gewiss geblieben.' },
        { type: 'translate', q: 'Rewrite elevated: Ich würde ihm helfen, wenn ich könnte. → Ich ___ ihm, wenn ich könnte.', answer: ['hülfe', 'Ich hülfe ihm, wenn ich könnte.'] },
      ],
      reading: {
        title: 'Am Fluss (Erzählung)',
        text: `Ehedem, so erzählte man im Dorf, habe am Ufer eine Mühle gestanden, deren Rad sich Tag und Nacht drehte. Nun aber lag dort nur noch ein Haufen bemooster Steine, und wer abends vorbeiging, beschleunigte unwillkürlich den Schritt.

Der alte Lehrer jedoch kam jeden Abend. Er setzte sich auf den größten Stein und blickte auf das Wasser, als erwarte er etwas, das längst vergangen war. Fragte man ihn, was er dort suche, so lächelte er nur. „Wüsste ich es“, sagte er einmal, „ginge ich wohl nicht mehr hin.“

Als man ihn im Frühjahr nicht mehr sah, fand ein Kind auf dem Stein einen Zettel. Darauf stand, in seiner sorgfältigen Schrift, ein einziger Satz: „Es lebe, was vergeht.“`,
        questions: [
          { q: 'What used to stand by the river?', options: ['A school', 'A mill', 'A church'], answer: 1 },
          { q: 'What does the teacher’s answer „Wüsste ich es, ginge ich wohl nicht mehr hin“ suggest?', options: ['He is searching for something he can’t name', 'He has lost his keys', 'He is waiting for a friend'], answer: 0 },
          { q: 'What is the dominant mood of the text?', options: ['Humorous', 'Melancholic and reflective', 'Aggressive'], answer: 1 },
        ],
      },
    },
    {
      id: 'c2-6', icon: '🧩', title: 'Wortbildung & Nuancen', topic: 'Innovation, word formation & verb prefixes',
      vocab: [
        { de: 'die Innovation', en: 'innovation', ex: 'Innovation braucht Freiraum.' },
        { de: 'umgehen (insep.)', en: 'to circumvent', ex: 'Er umgeht die Vorschriften geschickt.' },
        { de: 'umgehen mit (sep.)', en: 'to deal with / handle', ex: 'Sie geht souverän mit Kritik um.' },
        { de: 'übersetzen (insep.)', en: 'to translate', ex: 'Sie übersetzt den Roman ins Englische.' },
        { de: 'übersetzen (sep.)', en: 'to ferry across', ex: 'Der Fährmann setzt uns über.' },
        { de: 'unterhalten (insep.)', en: 'to entertain / maintain', ex: 'Er unterhält das Publikum.' },
        { de: 'durchschauen (insep.)', en: 'to see through (someone)', ex: 'Ich habe seinen Plan durchschaut.' },
        { de: 'wiederholen (insep.)', en: 'to repeat', ex: 'Bitte wiederholen Sie die Frage.' },
        { de: 'wiederholen (sep.)', en: 'to fetch back', ex: 'Er holt das Buch wieder.' },
        { de: 'bahnbrechend', en: 'groundbreaking', ex: 'Eine bahnbrechende Erfindung.' },
        { de: 'zukunftsweisend', en: 'pioneering', ex: 'Das Konzept ist zukunftsweisend.' },
        { de: 'die Machbarkeit', en: 'feasibility', ex: 'Die Machbarkeit wird geprüft.' },
        { de: 'unabdingbar', en: 'indispensable', ex: 'Vertrauen ist unabdingbar.' },
        { de: 'tüfteln', en: 'to tinker / fiddle', ex: 'Er tüftelt seit Jahren an der Idee.' },
      ],
      grammar: {
        title: 'Separable vs. inseparable two-way prefixes & word formation',
        html: `<p>The prefixes <b>durch-, über-, um-, unter-, wieder-, wider-</b> can be separable (stressed, literal meaning) or inseparable (unstressed, often figurative).</p>
        <div class="tablewrap"><table><tr><th>Verb</th><th>Separable (stress on prefix)</th><th>Inseparable (stress on stem)</th></tr>
        <tr><td>umfahren</td><td>Er fährt das Schild <b>um</b>. (knocks over) – hat umgefahren</td><td>Er umfährt den Stau. (drives around) – hat umfahren</td></tr>
        <tr><td>übersetzen</td><td>Die Fähre setzt uns über. – hat übergesetzt</td><td>Sie übersetzt den Text. – hat übersetzt</td></tr>
        <tr><td>durchschauen</td><td>Er schaut durch das Fenster durch.</td><td>Ich durchschaue dich! – hat durchschaut</td></tr>
        <tr><td>unterstellen</td><td>Wir stellen uns unter. (take shelter)</td><td>Er unterstellt mir Absicht. (insinuates)</td></tr></table></div>
        <div class="tip">Inseparable → <b>no ge-</b> in the participle and „zu“ comes before the verb: <i>zu übersetzen</i> vs. separable <i>überzusetzen</i>.</div>
        <h3>Productive suffixes</h3>
        <p><b>-bar</b> (possible: machbar), <b>-los</b> (without: ergebnislos), <b>-weise</b> (manner: schrittweise), <b>-mäßig</b> (regarding: leistungsmäßig, colloquial), <b>-haft</b> (like: fehlerhaft), <b>un-…-bar</b> (unabdingbar, unvermeidbar).</p>
        <p class="ex">Die Lösung ist zwar machbar, aber schrittweise umzusetzen.</p>`,
      },
      exercises: [
        { type: 'mc', q: 'Perfekt: Sie hat den Roman ins Deutsche ___.', options: ['übergesetzt', 'übersetzt', 'geübersetzt', 'übersetzen'], answer: 1 },
        { type: 'mc', q: 'He knocked over the sign: Er hat das Schild ___.', options: ['umfahren', 'umgefahren', 'geumfahren', 'umfuhr'], answer: 1 },
        { type: 'mc', q: '„Sie geht souverän mit Kritik um“ means…', options: ['She avoids criticism.', 'She handles criticism confidently.', 'She criticises others.', 'She walks around criticism.'], answer: 1 },
        { type: 'fill', q: 'Ich habe seine Absichten sofort ___. (durchschauen, Perfekt)', answer: 'durchschaut' },
        { type: 'fill', q: 'Was man machen kann, ist ___. (adjective with -bar)', answer: 'machbar' },
        { type: 'fill', q: 'Die Reform wird Schritt für Schritt, also ___, eingeführt.', answer: 'schrittweise' },
        { type: 'mc', q: 'Which is inseparable here? „Bitte ___ Sie die Frage.“', options: ['holen wieder', 'wiederholen', 'wieder holen Sie', 'holen Sie wieder'], answer: 1 },
        { type: 'order', answer: 'Er umgeht die Regeln, statt mit ihnen umzugehen.' },
        { type: 'match', pairs: [['bahnbrechend', 'groundbreaking'], ['unabdingbar', 'indispensable'], ['die Machbarkeit', 'feasibility'], ['tüfteln', 'to tinker']] },
        { type: 'listen', say: 'Diese bahnbrechende Idee ist durchaus machbar.' },
      ],
      reading: {
        title: 'Die Kunst des Tüftelns',
        text: `Deutschland gilt als Land der Tüftler – jener beharrlichen Erfinder, die oft jahrelang in Garagen und Werkstätten an einer einzigen Idee feilen. Vom Dübel bis zum MP3-Format verdankt die Welt solchen Menschen manche bahnbrechende Erfindung.

Doch die Tugend hat ihre Kehrseite. Wer ein Produkt erst dann auf den Markt bringen will, wenn es fehlerlos ist, wird mitunter von flinkeren Konkurrenten überholt. Gerade in der Digitalwirtschaft, so heißt es, sei schrittweises Verbessern im laufenden Betrieb unabdingbar geworden.

Gleichwohl wäre es verfehlt, die Gründlichkeit als überholt abzutun. In Bereichen wie Medizintechnik oder Luftfahrt bleibt Fehlerfreiheit eine Frage von Leben und Tod – und dort ist das Tüfteln nicht Schwäche, sondern Pflicht.`,
        questions: [
          { q: 'What is a „Tüftler“?', options: ['A persistent inventor', 'A salesman', 'A politician'], answer: 0 },
          { q: 'What is the downside of perfectionism mentioned?', options: ['It is too expensive', 'Faster competitors may overtake you', 'It is illegal'], answer: 1 },
          { q: 'Where is thoroughness still essential?', options: ['In fashion', 'In medical technology and aviation', 'In advertising'], answer: 1 },
        ],
      },
    },
  ],
};
