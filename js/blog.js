// ── BLOG POSTS ──
// To add a new post: add an object to this array.
// To remove a post: delete its object from the array.
// To delete the whole blog: delete blog.html, css/blog.css, js/blog.js

const posts = [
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