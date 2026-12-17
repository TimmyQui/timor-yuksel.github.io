// ── BLOG POSTS ──
// To add a new post: add an object to this array.
// To remove a post: delete its object from the array.
// To delete the whole blog: delete blog.html, css/blog.css, js/blog.js

const posts = [
  {
    id: 4,
    date: '2026-12-16',
    title: 'Dark Tech #4: DevLog Sprint 4',
    excerpt: 'De laatste sprint: de constructie stond al, dus mijn werk zat in de software. De film werd korter, dus heb ik de deepfake sneller gemaakt.',
    tag: 'FUNCTION CREEP',
    body: `

      <p><strong>In het kort:</strong> dit was de laatste sprint, en er was minder te doen aan het project zelf. De constructie van de deepfake cinema was al af en hoeft alleen nog naar school vervoerd te worden. De laatste taken voor het optimaliseren van de software hebben we over het hele team verdeeld. Mijn deel was de deepfake sneller maken, omdat de film van 7 naar 3 minuten ging. Daarnaast heb ik de user stories voor de sprint en het adviesrapport gemaakt, en hebben we als groep nog gebruikerstests gedaan.</p>

      <h2>Wat heb ik gedaan in Sprint 4?</h2>

      <h3>1. User stories</h3>
      <p><strong>Wat moest ik doen:</strong> zorgen dat het team aan het begin van de sprint wist wat er gedaan moest worden.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> ik heb de user stories voor deze sprint aangemaakt op het sprint board.</p>
      <!-- TODO: nog iets over hoe het ging of wat het opleverde? -->

      <h3>2. User stories voor het adviesrapport</h3>
      <p><strong>Wat moest ik doen:</strong> de taken voor het adviesrapport op het sprint board zetten.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> ik heb user stories gemaakt voor de onderdelen van het adviesrapport, zodat ze op het sprint board stonden. Ze gaan over de laatste dingen die het rapport nog nodig had: bronverwijzingen bij de theorie, duidelijk maken voor welk type school het advies is, bijlagen toevoegen, de tekst controleren op taalfouten, en elkaars hoofdstukken nakijken zodat het rapport als één geheel leest.</p>
      <img src="images/UserAdvies.png" alt="User stories voor het adviesrapport op het sprint board in GitLab" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 1: De user stories voor het adviesrapport in GitLab.</em></p>

      <h3>3. De deepfake sneller maken</h3>
      <p><strong>Wat moest ik doen:</strong> de deepfake-software sneller maken. Eerst duurde de video 7 minuten, en dat gaf de software genoeg tijd om het gezicht van de bezoeker in de film te zetten. Nu duurt de video 3 minuten, dus moest alles een stuk sneller.</p>
      <p><strong>Resultaat:</strong> ik heb de software sneller gemaakt, zodat het gezicht van de bezoeker ook in de kortere video op tijd in beeld komt.</p>

      <h3>4. Gebruikerstests</h3>
      <p>Als groep hebben we nog gebruikerstests uitgevoerd met de installatie, binnen ons eigen groepje. Daaruit bleek dat de belichting in de deepfake cinema nog beter moet.</p>

      <h2>Wat ging goed en wat ging minder goed?</h2>
      <h3>Goed:</h3>
      <ul>
        <li>In sprint 3 schreef ik dat ik deze sprint aan de software wilde werken, en dat is ook gelukt.</li>
        <li>De deepfake is snel genoeg voor de kortere video van 3 minuten.</li>
      </ul>
      <h3>Minder goed:</h3>
      <ul>
        <li>Uit de gebruikerstests bleek dat de belichting in de cinema nog niet goed genoeg is. Dat hadden we eerder kunnen testen.</li>
        <li>Van de gebruikerstests heb ik geen foto's gemaakt, dus ik kan ze hier niet goed laten zien. Volgende keer leg ik zoiets beter vast.</li>
      </ul>
    `
  },
  {
    id: 3,
    date: '2026-11-24',
    title: 'Dark Tech #3: DevLog Sprint 3',
    excerpt: 'Deze sprint heb ik het sprint board opgezet, een AI-ontwerp van de installatie gemaakt, het script voor de film en de introductie van het adviesrapport geschreven, en het frame van de deepfake cinema gebouwd.',
    tag: 'FUNCTION CREEP',
    body: `

      <p><strong>In het kort:</strong> deze sprint heb ik het sprint board en de user stories opgezet, een AI-ontwerp van de installatie gemaakt, het script voor de rustgevende film en de introductie van ons adviesrapport geschreven, en het frame van de installatie gebouwd. Hieronder leg ik per taak uit wat ik moest doen, hoe ik het heb aangepakt, waar ik tegenaan liep, hoe ik dat heb opgelost en wat het resultaat is.</p>

      <h2>Wat heb ik gedaan in Sprint 3?</h2>

      <h3>1. Sprint board en user stories</h3>
      <p><strong>Wat moest ik doen:</strong> zorgen dat het team aan het begin van de sprint wist wat er gedaan moest worden en wie wat oppakte.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> ik heb een sprint board opgezet in Gitlab en daar de user stories voor deze sprint in gezet. Iedereen mocht zelf kiezen welke taken hij oppakte.</p>
      <p><strong>Resultaat:</strong> omdat de taken voor het project duidelijk waren, ging het aanmaken van de user stories soepel. Er was de hele sprint geen onduidelijkheid over wie wat deed.</p>

      <h3>2. AI-ontwerp van de installatie</h3>
      <p><strong>Wat moest ik doen:</strong> vooraf laten zien hoe de installatie eruit komt te zien, zodat het team op één lijn zit.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> ik heb met één prompt een ontwerp van de deepfake cinema gemaakt in ChatGPT. Dit ontwerp gebruikten we als uitgangspunt voor het bouwen.</p>
      <p><strong>Waar liep ik tegenaan:</strong> in het ontwerp werd het frame gemaakt van kapstokken. Toen we materialen gingen zoeken, bleken kapstokken van die hoogte te duur en moeilijk te vinden.</p>
      <p><strong>Hoe heb ik dat opgelost:</strong> We hebben in de bouwmarkt naar een alternatief gezocht. Dat werden metalen buizen (zie onderdeel 5).</p>
      <p><strong>Resultaat:</strong> het ontwerp gaf ons een duidelijk beeld van de installatie. Het frame hebben we aangepast aan wat haalbaar en betaalbaar was.</p>
      <img src="images/aiontwerp.png" alt="AI-ontwerp van de deepfake cinema installatie" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 1: Mijn AI-ontwerp van de deepfake cinema.</em></p>

      <h3>3. Script voor het filmpje</h3>
      <p><strong>Wat moest ik doen:</strong> het script schrijven voor de rustgevende film die de bezoeker in de deepfake cinema te zien krijgt.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> ik heb eerst online voorbeelden van scripts opgezocht en rustgevende filmpjes op YouTube bekeken. Zo zag ik hoe zulke video's zijn opgebouwd.</p>
      <p><strong>Waar liep ik tegenaan:</strong> het moest echt rustgevend zijn. De bezoeker moet ontspannen in de cinema zitten, zodat het moment waarop zijn eigen gezicht verschijnt harder binnenkomt.</p>
      <p><strong>Hoe heb ik dat opgelost:</strong> ik heb korte zinnen gebruikt en gezorgd voor een rustig tempo.</p>
      <p><strong>Resultaat:</strong> het script is af en heeft de rustige toon die we wilden. Het team vond het er goed uitzien.</p>

      <h3>4. Introductie adviesrapport</h3>
      <p><strong>Wat moest ik doen:</strong> de introductie van ons adviesrapport schrijven.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> in de introductie leg ik uit wat ons project is, wat function creep betekent en voor wie het rapport bedoeld is.</p>
      <p><strong>Waar liep ik tegenaan:</strong> ik had verkeerd gekeken naar de deadline van het adviesrapport. Daardoor heb ik de groep er slecht over geïnformeerd, en zij wisten het dus ook niet. Hierdoor moesten we er op het laatst gehaast aan werken.</p>
      <p><strong>Hoe heb ik dat opgelost:</strong> toen we het doorhadden, hebben we alle taken verdeeld zodat iedereen tegelijk aan zijn deel kon werken.</p>
      <p><strong>Resultaat:</strong> de introductie is af en het rapport is op tijd ingeleverd.</p>

      <h3>5. Installatie bouwen</h3>
      <p><strong>Wat moest ik doen:</strong> samen met het team de deepfake cinema fysiek bouwen.</p>
      <p><strong>Mijn aandeel:</strong> ik heb het materiaal uitgezocht en in de bouwmarkt getest hoe stevig het was. Daarna heb ik de metalen buizen in elkaar gezet tot het frame. Ook heb ik een camera in de hoek geplaatst, ter afleiding.</p>
      <p><strong>Hoe heb ik het aangepakt:</strong> we hebben samen één dag op één locatie afgesproken om alles in één keer te bouwen. Dat was ook mijn verbeterpunt uit sprint 2: ruim van tevoren en op locatie testen.</p>
      <p><strong>Waar liep ik tegenaan:</strong> de problemen zaten vooral in de bouwmarkt. Binnen het budget blijven was lastig, en PVC-buizen bleken bij het testen niet stabiel genoeg.</p>
      <p><strong>Hoe heb ik dat opgelost:</strong> ik heb gezocht naar goedkopere opties die wel stevig genoeg waren, en heb daarom voor metalen buizen gekozen in plaats van PVC.</p>
      <p><strong>Resultaat:</strong> de installatie staat met een stabiel frame. Doordat ik het materiaal vooraf had getest, liepen we tijdens het bouwen nergens tegenaan.</p>

      <img src="images/materiaalhalen.jpg" alt="Lopen met materialen voor de installatie" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 2: Materialen halen voor de installatie.</em></p>

      <img src="images/cinemaframe1.jpg" alt="Frame van de installatie in elkaar zetten" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 3: De metalen buizen in elkaar zetten.</em></p>

      <img src="images/cinemaframe2.jpg" alt="Opgezet frame van de installatie" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 4: Frame opgezet.</em></p>

      <img src="images/cinemaframe3.jpg" alt="Gordijnen rond het frame van de installatie" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 5: Gordijnen eromheen geplaatst.</em></p>

      <h2>Wat ging goed en wat ging minder goed?</h2>
      <h3>Goed:</h3>
      <ul>
        <li>Ik heb het script afgemaakt met de rustige toon die we wilden.</li>
        <li>Door het sprint board in GitHub dat ik heb opgezet, wist iedereen wie wat deed.</li>
        <li>Ik heb het materiaal vooraf in de bouwmarkt getest, waardoor het bouwen zelf zonder problemen ging.</li>
        <li>Ik heb mijn verbeterpunt uit sprint 2 toegepast: we hebben ruim van tevoren een dag gepland om de installatie op één locatie te bouwen en te testen.</li>
      </ul>
      <h3>Minder goed:</h3>
      <ul>
        <li>Ik had de deadline van het adviesrapport verkeerd gelezen en de groep niet goed geïnformeerd. Volgende keer zet ik deadlines meteen op het sprint board, zodat iedereen ze ziet.</li>
        <li>Mijn AI-ontwerp ging uit van materialen (kapstokken) die te duur en moeilijk te vinden waren. Volgende keer check ik eerst of een ontwerp haalbaar is binnen het budget.</li>
        <li>Ik heb deze sprint nog weinig geprogrammeerd.</li>
      </ul>

      <h2>Volgende sprint</h2>
      <p>In sprint 4 ga ik vooral aan de software werken die we voor de deepfake cinema gebruiken.</p>
    `
  },
  {
    id: 2,
    date: '2026-11-04',
    title: 'Dark Tech #2: DevLog Sprint 2',
    excerpt: 'Na de herfstvakantie zijn we vol gas gegaan. De photobooth is eruit, de deepfake cinema is erin — en ik heb uitgezocht hoe we het technisch gaan realiseren.',
    tag: 'FUNCTION CREEP',
    body: `
      <h2>Gebruikerstesten</h2>
      <p>Voor en na de herfstvakantie hebben we de resultaten van onze gebruikerstesten geëvalueerd. Daaruit bleek duidelijk dat de deepfake cinema het sterkste concept is. Het schokeffect is groter, de ervaring voelt authentieker, en het thema van function creep komt veel directer over: je denkt dat je naar een film kijkt, maar halverwege zie je je eigen gezicht op het scherm verschijnen.</p>
      <p>De photobooth viel daarmee af — leuk concept, maar minder impactvol als ervaring.</p>

      <h2>Wat heb ik gedaan in Sprint 2?</h2>
      <h3>Technisch onderzoek: hoe realiseren we dit?</h3>
      <p>Zodra de keuze voor de deepfake cinema vaststond, ben ik zelf gaan uitzoeken hoe we dit technisch kunnen bouwen. Ik ben daarvoor op een opensource tool gekomen: <a href="https://github.com/hacksider/Deep-Live-Cam" target="_blank">Deep-Live-Cam</a> op GitHub. Die heb ik getest op mijn eigen laptop.</p>

      <h3>Technisch plan van aanpak</h3>
      <p>Op basis van mijn onderzoek heb ik een technisch plan geschreven. Die ziet er zo uit:</p>
      <ul>
        <li>Een camera bij de ingang detecteert het gezicht van de student bij binnenkomst → <code>student.jpg</code> wordt opgeslagen</li>
        <li>De educatieve film (<code>intro.mp4</code>) begint te spelen</li>
        <li>Op de achtergrond swapt Deep-Live-Cam het gezicht van de student in het twist-fragment van de film</li>
        <li>Halverwege de film wisselt de player naar <code>twist_swapped.mp4</code> — de student ziet zichzelf</li>
        <li>Na afloop wordt alles verwijderd en wacht het systeem op de volgende bezoeker</li>
      </ul>

      <h3>User stories Sprint 2</h3>
      <p>Na het technisch plan heb ik user stories opgesteld voor de komende sprint, zodat we als groep weten wie wat bouwt en waar iedereen mee bezig is.</p>

      <h3>De educatieve film</h3>
      <p>Ik heb ook de video in elkaar gezet die we gebruiken als het educatieve filmpje — het stuk dat de student te zien krijgt voordat zijn eigen gezicht verschijnt. Dit heb ik met behulp van Clipchamp samengesteld.</p>

      <img src="images/filmen1.jpg" alt="Filmset: acteurs achter laptops, telefoon op beker als camera" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 1: Setup voor de opnames: telefoon op een beker als vaste camera.</em></p>

      <img src="images/filmen2.jpg" alt="Regisseur tijdens de opnames" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 2: Regisseur tijdens de opnames.</em></p>

      <img src="images/filmen3.jpg" alt="Achter de schermen tijdens de filmopnames" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 3: Achter de schermen tijdens de filmopnames.</em></p>

      <img src="images/filmEdit1.png" alt="Screenshot van Clipchamp tijdens het monteren van de educatieve film" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 4: De montage in Clipchamp — hier komt alles samen: scènes knippen, timing aanpassen, en de film klaar maken om te installeren.</em></p>

      <h2>Expo op Society 5.0</h2>
      <p>Op de dag van de expo had ik meerdere taken: de kunstinstallatie helpen opzetten, de reacties van bezoekers vastleggen als feedback, en mensen een korte uitleg geven als ze bij onze tafel langskwamen en vragen hadden.</p>
      <p>Het opzetten kostte meer tijd dan verwacht — op locatie merk je pas wat er mis kan gaan. De belichting, het werkend krijgen van de monitor. Als groep liepen we tegen een aantal technische problemen aan, maar de installatie stond uiteindelijk en de eerste bezoekers konden er gebruik van maken.</p>
      <p>Het vastleggen van reacties was het interessantste deel van de dag. Mensen kwamen langs zonder te weten wat ze konden verwachten, en het moment waarop hun eigen gezicht op het scherm verscheen zorgde elke keer voor een echte reactie — vaak lachen, soms even schrikken. Dat bevestigde namelijk dat het concept werkt.</p>

      <img src="images/society1.jpg" alt="Gebruiker in de deepfake cinema installatie bij Society 5.0" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 5: Gebruiker die onze deepfake cinema gebruikt.</em></p>

      <img src="images/society2.jpg" alt="Setup op de expo bij Society 5.0" style="max-width:100%;margin:16px 0;">
      <p><em>Figuur 6: Setup op de expo: 2 laptops nodig door technische problemen :(</em></p>

      <h2>Wat werkte goed en wat niet?</h2>
      <h3>Goed:</h3>
      <ul>
        <li>Door de gebruikerstesten staat de keuze voor de deepfake cinema vast.</li>
        <li>Het technisch plan heeft geholpen — iedereen wist wat hij moest doen</li>
        <li>Educatieve video is af</li>
        <li>De observaties en feedback van testers/gebruikers zijn uitgewerkt. Zo werd duidelijk welke problemen bij meerdere mensen terugkwamen.</li>
      </ul>
      <h3>Minder goed:</h3>
      <ul>
        <li>Op de expo kwamen we als groep nog dingen tegen die we thuis niet hadden getest. Eerder op locatie testen had echt geholpen</li>
      </ul>
    `
  },
  {
    id: 1,
    date: '2026-10-07',
    title: 'Dark Tech #1: DevLog Sprint 1',
    excerpt: 'Voor het vak Studio Dark Tech werk ik samen met een groep aan een fysieke kunstinstallatie voor HvA-studenten. <br> Het thema is function creep: een technologie begint met één doel, maar krijgt ongemerkt een ander doel',
    tag: 'PRIVACY',
    body: `
      <p>Voor de studio Dark Tech werk ik samen in een groepje aan een fysieke kunstinstallatie voor HvA-studenten. Het thema is function creep: een technologie begint met 1 doel, maar krijgt ongemerkt een ander doel. Denk aan een camera die eerst voor veiligheid is, maar later ook wordt gebruikt om gedrag te analyseren. Of een studentenpas die wordt gebruikt voor toegang, maar ook je looproutes bijhoudt. <br>Ons doel is niet om function creep uit te leggen — maar om het de studenten te laten voelen.</p>

      <h2>Wat heb ik gedaan in Sprint 1?</h2>
      <h3>Individueel:</h3>
      <ul>
        <li>Ethische analyse afgemaakt over de dark value: verspilling en milieuschade<br></li>
        <li>Concepten bedacht en besproken<br></li>
        <li>prototypes gebouwd<br></li>
      </ul>
      <h2>Prototypes</h2>
      <h3>1. Photobooth:</h3>
      Een student maakt een foto — lijkt leuk en onschuldig. Maar daarna wordt die foto opgeslagen, geanalyseerd of gebruikt voor profiling zonder dat de student het doorheeft. Ook heeft de student niet door dat hij/zij op een weegschaal staat.<br>

      <h3>2. RFID + studentenpas:</h3>
      De student scant zijn kaart bij het kunstwerk. Het lijkt onschuldig, maar ondertussen wordt er data verzameld over de student.<br>

      <h3>3. Filminstallatie:</h3>
      Een student loopt een donkere ruimte in en gaat voor een film zitten. De film lijkt normaal, maar ondertussen worden er gegevens verzameld. Ook word je eigen gezicht uiteindelijk vertoond op tv.<br>

      <h2>Wat werkte goed en wat niet?</h2>

      <h3>Goed:</h3>
      <ul>
        <li>Het bouwen van de prototypes ging soepel en snel<br></li>
        <li>Fysiek bouwen van prototypes hielp echt om na te denken over ruimte en beleving<br></li>
      </ul>
      <br><br>
      <h2>Prototype 1</h2>
      <img src="images/photobooth1.jpg" alt="Kartonnen model van de photobooth installatie" style="max-width:50%;margin:16px 0;">
      <img src="images/photobooth2.jpg" alt="Zijaanzicht photobooth prototype" style="max-width:50%;margin:16px 0;">
      <img src="images/photobooth3.jpg" alt="Detail van de photobooth constructie" style="max-width:50%;margin:16px 0;">
      <img src="images/photobooth4.jpg" alt="Overzicht photobooth prototype met weegschaal" style="max-width:50%;margin:16px 0;">
      <p>De photobooth: een student maakt een leuke foto, maar staat ongemerkt op een weegschaal en de foto wordt opgeslagen en geanalyseerd.</p>
      <h2>Prototype 2</h2>
      <img src="images/rfid1.jpg" alt="Kartonnen model van de RFID-scanner installatie" style="max-width:50%;margin:16px 0;">
      <p>De RFID-scanner: de student scant zijn studentenpas bij het kunstwerk, terwijl er ondertussen data over hem wordt verzameld.</p>
      <h2>Prototype 3</h2>
      <img src="images/cinema1.jpg" alt="Kartonnen model van de filminstallatie — donkere ruimte met stoel en scherm" style="max-width:50%;margin:16px 0;">
      <img src="images/cinema2.jpg" alt="Zijaanzicht filminstallatie prototype" style="max-width:50%;margin:16px 0;">
      <p>De filminstallatie: een donkere ruimte met een film die normaal lijkt, totdat je eigen gezicht op het scherm verschijnt.</p>
    `
  }
];

// ── RENDER ──
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function renderGrid() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  if (posts.length === 0) {
    grid.innerHTML = `
      <div class="blog-empty" style="grid-column:1/-1">
        <span class="blog-empty-icon">📭</span>
        <p>NO POSTS YET — CHECK BACK SOON</p>
      </div>`;
    return;
  }

  grid.innerHTML = posts.map(p => `
    <a class="blog-card reveal" href="blog.html?post=${p.id}">
      <div class="blog-card-date">${formatDate(p.date)}</div>
      <div class="blog-card-title">${p.title}</div>
      <div class="blog-card-excerpt">${p.excerpt}</div>
      <div><span class="blog-card-tag">${p.tag}</span></div>
      <div class="blog-card-read">▶ READ MORE</div>
    </a>
  `).join('');

  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  reveals.forEach(el => io.observe(el));
}

function renderPost() {
  const postWrap = document.getElementById('post-content');
  if (!postWrap) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('post'));
  const post = posts.find(p => p.id === id);

  if (!post) {
    postWrap.innerHTML = `
      <div class="blog-empty">
        <span class="blog-empty-icon">🔍</span>
        <p>POST NOT FOUND</p>
      </div>
      <a class="post-back" href="blog.html">◀ BACK TO BLOG</a>`;
    return;
  }

  postWrap.innerHTML = `
    <a class="post-back" href="blog.html">◀ BACK TO BLOG</a>
    <div class="post-date">${formatDate(post.date)} · ${post.tag}</div>
    <h1 class="post-title">${post.title}</h1>
    <div class="post-body">${post.body}</div>
  `;
}

// run on load
renderGrid();
renderPost();