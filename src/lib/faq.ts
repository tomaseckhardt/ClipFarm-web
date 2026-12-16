// Otázky a odpovědi pro Nápovědu (a výběr na úvodní stránce). Fakta jen z README.md a CHANGELOG.md ClipFarmu.
// `a` je HTML (píšu ho sám, žádný vstup od uživatele). `home: true` = ukázat i na úvodní stránce.

export type Faq = { id: string; q: string; a: string; home?: boolean };
export type FaqGroup = { id: string; title: string; items: Faq[] };

export const FAQ: FaqGroup[] = [
  {
    id: 'zaciname',
    title: 'Začínáme',
    items: [
      {
        id: 'co-je-clipfarm',
        q: 'Co přesně ClipFarm dělá?',
        a: `<p>Vložíš odkaz na YouTube video nebo živý stream z Kicku. ClipFarm ho stáhne (nebo nahrává), podle reakcí
          chatu a hlasitosti najde nejlepší momenty a nastříhá z nich klipy – na šířku 16:9, nebo na výšku 9:16 pro
          Shorts, TikTok a Reels. Ovládá se z jednoho okna, hotové klipy najdeš v galerii.</p>`,
      },
      {
        id: 'zdarma',
        q: 'Je ClipFarm zdarma?',
        home: true,
        a: `<p><strong>Prvních 14 dní ano.</strong> Nový účet dostane celý ClipFarm na zkoušku: žádné ořezané funkce,
          žádný vodoznak, žádná kreditka. Nahoře v okně svítí „Zkušební verze · zbývá N dní“, ať tě konec nepřekvapí.</p>
          <p>Potom přístup povoluje správce ClipFarmu: okno nabídne <strong>Mám zájem o přístup</strong>, správce to uvidí
          a přístup ti povolí – natrvalo, nebo na dobu určitou (třeba po měsících); podmínky ti řekne on. Sám od sebe
          ClipFarm nic nestrhává, kartu jsi nikam nezadával. Klipy ze zkušební doby ti zůstanou v každém případě.</p>`,
      },
      {
        id: 'system',
        q: 'Na jakém systému ClipFarm běží?',
        home: true,
        a: `<ul>
          <li><strong>Windows:</strong> jako normální program (ClipFarm.exe) s instalačkou.</li>
          <li><strong>Linux</strong> (Fedora 41+, Ubuntu 24.04+, Debian 13+, Arch): z gitu přes <code>instalace-linux.sh</code>.</li>
          <li><strong>macOS</strong> podporovaný není.</li></ul>
          <p>Autor ho zkouší na Linuxu (Fedora) a na Windows (ClipFarm.exe, zatím na dvou počítačích). Kdyby u tebe
          něco nešlo, <strong>Nastavení → Uložit diagnostiku</strong> pomůže chybu rychle najít.</p>`,
      },
      {
        id: 'smartscreen',
        q: 'Windows při instalaci varuje. Je to v pořádku?',
        home: true,
        a: `<p>Ano. Instalačka není podepsaná, proto Windows SmartScreen napoprvé varuje. Klikni na
          <strong>Další informace → Přesto spustit</strong>. Instaluje se jen pro tebe, bez administrátorských práv.</p>`,
      },
      {
        id: 'discord',
        q: 'Proč se přihlašuju přes Discord?',
        a: `<p>ClipFarm.exe při prvním spuštění chce přihlášení přes Discord – žádné další heslo do sbírky. Přihlašuješ
          se přímo na stránce Discordu, heslo ClipFarm nevidí. Správce pak v přehledu přístupů vidí tvůj e-mail a jméno
          z Discordu, aby věděl, komu přístup povoluje. Přístup ověří při každém spuštění a pak každých 6 hodin.</p>
          <p>Bez internetu funguje normálně ještě 3 dny od posledního ověření, potom jen galerie, střih a přestříhání
          (stahování a nahrávání zase po připojení). Gitová verze na Linuxu přihlášení nemá.</p>`,
      },
      {
        id: 'doinstalovat',
        q: 'Musím něco doinstalovat?',
        a: `<p><strong>Windows:</strong> nic. yt-dlp, ffmpeg i Node.js má ClipFarm.exe přibalené.</p>
          <p><strong>Linux:</strong> potřebuje Python 3.12+, yt-dlp, ffmpeg a Node.js 22+. <code>instalace-linux.sh</code>
          doinstaluje jen to, co chybí (yt-dlp do <code>~/.local/bin</code>; když chybí Node.js 22+, stáhne oficiální
          z nodejs.org).</p>`,
      },
      {
        id: 'kde-bezi',
        q: 'Běží ClipFarm u mě, nebo v cloudu?',
        a: `<p>U tebe. Stahování, nahrávání i stříhání běží na tvém počítači a klipy zůstávají na disku. Okno se otevře
          jako aplikace v prohlížeči na adrese <code>clipfarm.localhost:8765</code> – prohlížeč ji sám pošle na tenhle
          počítač, takže nic nenastavuješ a zvenku na ni nikdo nedosáhne. Přes internet se ověřuje jen přihlášení.</p>`,
      },
      {
        id: 'kde-klipy',
        q: 'Kde najdu hotové klipy?',
        a: `<p>V okně v kartě <strong>Klipy</strong>: karty s náhledem, ★ skóre a délkou, filtr podle streamera, řazení
          Nejlepší / Nejnovější. Víc klipů naráz stáhneš jako jeden ZIP a soubory se jmenují podle streamera a data,
          ne <code>01.mp4</code>.</p>
          <p>Na disku: ClipFarm.exe je má v <code>Dokumenty\\ClipFarm\\klipy</code>, gitová verze ve složce
          <code>klipy/</code> vedle <code>Klipy.py</code>.</p>`,
      },
      {
        id: 'co-dostanu',
        q: 'Co přesně dostanu?',
        a: `<p>Klipy jako běžná videa MP4 (01.mp4, 02.mp4…) a ke každému náhled ze snímku ve vrcholu reakce. Klipy mají
          stejné rozlišení jako zdroj, na výšku 9:16 vždy 1080×1920. Ve složce streamu zůstane i zdrojové video a chat,
          takže jde kdykoli přestříhat s jiným limitem nebo formátem.</p>
          <p>Nahrát klip na TikTok nebo YouTube už je na tobě – v okně ho stáhneš jedním klikem, víc klipů jako ZIP.</p>`,
      },
      {
        id: 'vic-kanalu',
        q: 'Můžu hlídat víc kanálů naráz?',
        a: `<p>Ano. Každý kanál je samostatná úloha v kartě <strong>Běží</strong> s vlastním logem a vlastním Stop – třeba
          dvě hlídání Kicku přes noc. Stejný kanál dvakrát naráz spustit nejde.</p>
          <p>Pozor: živák se nahrává od chvíle, kdy ho spustíš, ne od začátku streamu (chat taky). Proto se hodí zapnout
          <strong>Spustit, až bude živě</strong> dopředu – ClipFarm počká na začátek sám.</p>`,
      },
      {
        id: 'misto',
        q: 'Kolik místa na disku stream zabere?',
        home: true,
        a: `<p>Za hodinu streamu zhruba <strong>1,5 GB v 720p</strong>, <strong>3,5 GB v 1080p</strong> (výchozí)
          a <strong>6,5 GB v 1440p</strong>. Klipy mají stejné rozlišení jako zdroj, na výšku 9:16 vždy 1080×1920.</p>
          <p>Zdrojová videa starší než 30 dní okno nabídne ke smazání (bez potvrzení nesmaže nic). Klipy, náhledy
          a chat zůstanou, jen stream už nepůjde přestříhat.</p>`,
      },
      {
        id: 'aktualizace',
        q: 'Jak se ClipFarm aktualizuje?',
        a: `<p>Okno po spuštění zkontroluje novou verzi ClipFarmu i yt-dlp. ClipFarm.exe pak nabídne
          <strong>⬆ Aktualizovat teď</strong>: stáhne instalačku, ověří její kontrolní součet (SHA256), potichu ji
          nainstaluje a znovu se otevře – i s přehledem novinek. Klipy v Dokumentech zůstanou. Když zrovna něco
          nahrává nebo stříhá, aktualizace počká.</p>
          <p>Gitová verze na Linuxu se aktualizuje stejným tlačítkem přes <code>git pull</code>.</p>`,
      },
    ],
  },
  {
    id: 'momenty',
    title: 'Jak vybírá momenty',
    items: [
      {
        id: 'jak-pozna',
        q: 'Jak ClipFarm pozná dobrý moment?',
        home: true,
        a: `<p>Pro každou sekundu streamu spočítá <strong>skóre</strong>: o kolik směrodatných odchylek je moment
          výraznější než běžný stav streamu.</p>
          <ul>
            <li><strong>Chat:</strong> zprávy během 10 s po momentu (diváci reagují se zpožděním). Každý člověk se
            počítá nejvýš jednou za 10 s – ať paní Peterková spamuje, jak chce, nic nezmění. Bonus za <code>KEKW</code>,
            <code>xddd</code>, <code>LUL</code>, <code>???</code>, 😂… jen když je během ~10 s napíšou aspoň
            <strong>3 různí lidé</strong>.</li>
            <li><strong>Zvuk:</strong> hlasitost (smích, křik) kolem momentu.</li>
            <li>Obojí se porovnává s okolím <strong>60 s před a 60 s po</strong>. Krátký výkyv tak vyjde vysoko,
            trvalá změna (přepnutí scény, konec pauzy) ne. Druhé měřítko hledá delší vzrušené pasáže
            (30 s oproti 2 min okolí).</li>
          </ul>
          <p>Klip vznikne z každého momentu nad <strong>limitem skóre</strong>, aspoň 2 minuty od sebe. Počet klipů
          omezený není.</p>`,
      },
      {
        id: 'hranice',
        q: 'Kde klip začíná a kde končí?',
        a: `<p>Začátek je na poslední změně scény 8–30 s před momentem (jinak 22 s před ním). Konec přijde, až reakce
          opadne (8–40 s po momentu), na střihu scény nebo v pauze mezi slovy. Klipy mají typicky 20–60 s.</p>
          <p>Ticho delší než 1,5 s (černá obrazovka, pauza streamu) uvnitř klipu nikdy není a pomalou prolínačku mezi
          scénami ClipFarm taky pozná – klip nezačne ani neskončí rozmazanou směsí dvou scén.</p>`,
      },
      {
        id: 'kolik-klipu',
        q: 'Kolik klipů z jednoho streamu vznikne?',
        a: `<p>Tolik, kolik je momentů nad <strong>limitem skóre</strong> (výchozí 2,5; víc = méně a lepších klipů).
          V kartě Streamy je u každého streamu tabulka, <strong>kolik klipů by dal který limit</strong>. Málo nebo
          moc klipů? Nastav limit podle tabulky a dej <strong>✂ Přestříhat</strong> – bez nového stahování.</p>`,
      },
      {
        id: 'doladit',
        q: 'Klip začíná moc brzo nebo končí uprostřed věty. Co s tím?',
        a: `<p>Otevři klip a dej <strong>Doladit střih</strong>. Je to malé studio: přehled 5 minut před klipem
          a 5 minut po něm, časová osa se snímky, hlasitostí (zeleně), chatem po sekundách (oranžově) a značkou
          vrcholu reakce. Úchyty začátku a konce se při puštění přichytí k nejbližší pauze ve zvuku, takže klip
          neusekne větu. Pak <strong>Uložit a přestříhat</strong> – přestříhá se jen tenhle klip.</p>
          <p>Klávesy jako ve střižně: mezerník přehrát / zastavit, <kbd>I</kbd> / <kbd>O</kbd> začátek / konec,
          <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd>, šipky po 1 s (Shift 0,1 s).</p>`,
      },
      {
        id: 'na-vysku',
        q: 'Umí to klipy na výšku pro TikTok?',
        a: `<p>Ano. V Nastavení zaškrtni <strong>Klipy na výšku 9:16</strong>: celý obraz na rozmazaném pozadí,
          vždy 1080×1920. V detailu klipu jde i <strong>9:16 kamera nahoře</strong> – nahoře obličej streamera přes
          celou šířku, dole celá hra (stačí jednou natáhnout obdélník přes kameru, ClipFarm si ho pamatuje pro celý
          kanál).</p>`,
      },
      {
        id: 'po-streamu',
        q: 'Musím po každém streamu procházet všechny klipy?',
        a: `<p>Nemusíš, ale jde to rychle. Když se nový stream nastříhá, ClipFarm ukáže jeho klipy jeden po druhém:
          video se samo přehraje a ty dáš <strong>→ Nechat</strong>, <strong>← Smazat</strong> nebo
          <strong>↓ Nevím</strong> (i potažením karty). Smaže se až na konci po potvrzení.</p>`,
      },
    ],
  },
  {
    id: 'nejde',
    title: 'Když něco nejde',
    items: [
      {
        id: 'chyba',
        q: 'V okně je „✖ Skončilo chybou“.',
        a: `<p>Podrobnosti jsou v logu – v kartě <strong>Běží</strong> (průběžně, i během nahrávání), nebo
          v <code>klipy/_logy/</code>. Nejjednodušší je <strong>Nastavení → Uložit diagnostiku</strong> a ZIP poslat:
          jsou v něm logy a popis systému, bez videí a bez přihlašovacích údajů.</p>`,
      },
      {
        id: 'chybi-ytdlp',
        q: 'Po spuštění vyskočí „Chybí yt-dlp / ffmpeg“.',
        a: `<p>Spusť znovu instalačku pro svůj systém, chybějící nástroje doinstaluje.</p>`,
      },
      {
        id: 'youtube',
        q: 'YouTube nestahuje („Sign in to confirm…“, chyby JS).',
        a: `<p>Aktualizuj yt-dlp (ClipFarm na novou verzi upozorní sám po spuštění, nebo <code>yt-dlp -U</code>)
          a zkontroluj <code>node --version</code> – YouTube potřebuje Node.js 22+. YouTube i Kick občas mění web
          a starý yt-dlp pak přestane stahovat.</p>`,
      },
      {
        id: 'ikona',
        q: 'Na Linuxu ikona ClipFarmu nic neotevře.',
        a: `<p>Na Linuxu spusť v terminálu <code>python3 ClipFarm.py</code> a uvidíš chybu.</p>`,
      },
      {
        id: 'localhost',
        q: 'Prohlížeč hlásí, že clipfarm.localhost nenašel.',
        a: `<p>Otevři <code>http://127.0.0.1:8765/app/</code> – je to stejné okno.</p>`,
      },
      {
        id: 'nedokoncene',
        q: 'Nahrávání spadlo nebo se vypnul počítač.',
        a: `<p>Nedokončené nahrávky okno po spuštění samo nabídne <strong>Zachránit</strong>: převede je na normální
          video a spočítá k nim skóre. Pak jdou v kartě Streamy nastříhat i smazat.</p>`,
      },
    ],
  },
  {
    id: 'omezeni',
    title: 'Omezení',
    items: [
      {
        id: 'bez-chatu',
        q: 'Funguje to i u videí bez chatu?',
        a: `<p>Ano, ale slaběji. Bez chatu (YouTube reuploady, nahraná videa) rozhoduje jen zvuk, takže limit skóre
          sniž (třeba na 1,5) – správnou hodnotu ukáže tabulka limitů v kartě Streamy. U YouTube videí s
          „nejpřehrávanějšími“ úseky (do zhruba 50 min) pomůže i heatmapa YouTube.</p>`,
      },
      {
        id: 'twitch',
        q: 'Funguje to s Twitchem?',
        home: true,
        a: `<p>Twitch mezi podporovanými zdroji není. ClipFarm umí <strong>YouTube</strong> (videa i záznamy streamů)
          a <strong>Kick</strong> (živé streamy, hlídání kanálu a některé záznamy). Vlastní video zpracuje taky – viz
          otázka o záznamu z OBS.</p>`,
      },
      {
        id: 'obs',
        q: 'Můžu použít vlastní záznam streamu (třeba z OBS)?',
        a: `<p>Ano. Dej video do složky streamu jako <code>stream.mp4</code>
          (<code>klipy/&lt;kanál&gt;/&lt;datum – název&gt;/</code>, u ClipFarm.exe v <code>Dokumenty\\ClipFarm</code>)
          a v okně dej <strong>✂ Přestříhat</strong>. Bez chatu ale rozhoduje jen zvuk, takže limit skóre sniž
          (třeba na 1,5).</p>`,
      },
      {
        id: 'kick-vod',
        q: 'Jde stáhnout i starý záznam (VOD) z Kicku?',
        a: `<p>Některé ano (ověřeno až 1080p60), jiné Kick odmítne (chyba 403 – jen pro předplatitele nebo ochrana
          proti robotům); ClipFarm pak poradí nahrávat živě. U VODu není chat, momenty se vybírají jen podle zvuku.</p>
          <p>Živý stream ClipFarm nahrává od chvíle spuštění, ne od začátku streamu – stejně tak chat. Proto se hodí
          <strong>Spustit, až bude živě</strong>: počká na začátek streamu sám.</p>`,
      },
      {
        id: 'prava',
        q: 'Smím zveřejnit klipy z cizího kanálu?',
        a: `<p>To už je na tobě, ne na ClipFarmu. Stahuje jen veřejná videa a nahrává veřejné živé streamy, stejně jako by
          je sis pustil v prohlížeči. Co s klipy uděláš dál, se řídí pravidly streamera a platformy, kam je nahráváš –
          když si nejsi jistý, zeptej se streamera.</p>`,
      },
      {
        id: 'brb',
        q: 'Může ClipFarm vybrat i nesmysl?',
        a: `<p>Občas. Prolínačka mezi scénami bez ztišení se pozná jen podle obrazu, ne vždy. A výpadek streamu
          (BRB obrazovka) s „???“ v chatu může vypadat jako reakce – moment uprostřed ticha ale ClipFarm přeskočí.
          A po streamu ti nové klipy ukáže k rychlému ohodnocení: → Nechat, ← Smazat.</p>`,
      },
      {
        id: 'viko',
        q: 'Nahrává, i když zaklapnu notebook?',
        a: `<p>ClipFarm počítač neuspí, dokud něco běží (na Linuxu ani po zaklapnutí víka). Na Windows zaklapnutí
          víka řídí Nastavení napájení: „Při zavření víka: Nic nedělat“. Nahrávání běží dál i po zavření okna.</p>`,
      },
      {
        id: 'macos',
        q: 'Bude ClipFarm pro macOS?',
        a: `<p>Teď ne – macOS podporovaný není (v1.10.01 jeho instalaci odebrala).</p>`,
      },
    ],
  },
];


// Anglická verze: stejná id (kotvy v odkazech fungují v obou jazycích). Aplikace je česky, proto u ovládacích prvků
// v závorce i český popisek, ať ho člověk v okně najde.
export const FAQ_EN: FaqGroup[] = [
  {
    id: 'zaciname',
    title: 'Getting started',
    items: [
      {
        id: 'co-je-clipfarm',
        q: 'What exactly does ClipFarm do?',
        a: `<p>You paste a link to a YouTube video or a live stream on Kick. ClipFarm downloads (or records) it, finds the
          best moments from chat reactions and loudness, and cuts them into clips – landscape 16:9, or vertical 9:16 for
          Shorts, TikTok and Reels. Everything runs from one window and finished clips land in a gallery.</p>
          <p>Note: the app itself is in Czech for now. This FAQ gives the Czech label next to each button so you can find it.</p>`,
      },
      {
        id: 'zdarma',
        q: 'Is ClipFarm free?',
        home: true,
        a: `<p><strong>For the first 14 days, yes.</strong> A new account gets the full ClipFarm on trial: no cut-down
          features, no watermark, no credit card. The top of the window shows how many trial days are left, so the end
          won't surprise you.</p>
          <p>After that, access is granted by the ClipFarm admin: the window offers <strong>I'm interested in access</strong>
          (<i lang="cs">Mám zájem o přístup</i>), the admin sees it and grants access – permanently or for a set time (e.g. monthly);
          they'll tell you the terms. ClipFarm never charges anything by itself, you never entered a card. Clips from the
          trial are yours to keep either way.</p>`,
      },
      {
        id: 'system',
        q: 'Which operating systems does ClipFarm run on?',
        home: true,
        a: `<ul>
          <li><strong>Windows:</strong> as a normal program (ClipFarm.exe) with an installer.</li>
          <li><strong>Linux</strong> (Fedora 41+, Ubuntu 24.04+, Debian 13+, Arch): from git via <code>instalace-linux.sh</code>.</li>
          <li><strong>macOS</strong> isn't supported.</li></ul>
          <p>The author tests it on Linux (Fedora) and on Windows (ClipFarm.exe, so far on two PCs). If something doesn't
          work for you, <strong>Settings → Save diagnostics</strong> (<i lang="cs">Nastavení → Uložit diagnostiku</i>) helps track it down fast.</p>`,
      },
      {
        id: 'smartscreen',
        q: 'Windows shows a warning during install. Is that OK?',
        home: true,
        a: `<p>Yes. The installer isn't code-signed, so Windows SmartScreen warns the first time. Click
          <strong>More info → Run anyway</strong>. It installs just for you, without admin rights.</p>`,
      },
      {
        id: 'discord',
        q: 'Why do I sign in with Discord?',
        a: `<p>On first launch, ClipFarm.exe asks you to sign in with Discord – no extra password to remember. You sign in
          directly on Discord's page; ClipFarm never sees your password. The admin can then see your e-mail and Discord name
          in the access overview, so they know who they're granting access to. Access is checked at every launch and then
          every 6 hours.</p>
          <p>Without internet it keeps working normally for 3 days since the last check; after that only the gallery,
          editing and re-cutting work (downloading and recording resume once you're online). The Linux git version has no sign-in.</p>`,
      },
      {
        id: 'doinstalovat',
        q: 'Do I need to install anything else?',
        a: `<p><strong>Windows:</strong> nothing. ClipFarm.exe bundles yt-dlp, ffmpeg and Node.js.</p>
          <p><strong>Linux:</strong> needs Python 3.12+, yt-dlp, ffmpeg and Node.js 22+. <code>instalace-linux.sh</code>
          installs only what's missing (yt-dlp into <code>~/.local/bin</code>; if Node.js 22+ is missing, it downloads the
          official build from nodejs.org).</p>`,
      },
      {
        id: 'kde-bezi',
        q: 'Does ClipFarm run on my computer or in the cloud?',
        a: `<p>On your computer. Downloading, recording and cutting all happen locally and clips stay on your disk. The
          window opens as an app in your browser at <code>clipfarm.localhost:8765</code> – the browser routes that address
          to this computer itself, so there's nothing to set up and nobody can reach it from outside. Only the sign-in is
          checked over the internet.</p>`,
      },
      {
        id: 'kde-klipy',
        q: 'Where do I find the finished clips?',
        a: `<p>In the window, on the <strong>Clips</strong> tab (<i lang="cs">Klipy</i>): cards with a thumbnail, ★ score and
          length, a filter by streamer, sorting Best / Newest. Download several at once as one ZIP, with files named after
          the streamer and date rather than <code>01.mp4</code>.</p>
          <p>On disk: ClipFarm.exe keeps them in <code>Documents\\ClipFarm\\klipy</code>, the git version in the
          <code>klipy/</code> folder next to <code>Klipy.py</code>.</p>`,
      },
      {
        id: 'co-dostanu',
        q: 'What exactly do I get?',
        a: `<p>Clips as regular MP4 videos (01.mp4, 02.mp4…), each with a thumbnail taken at the peak of the reaction. Clips
          keep the source resolution; vertical 9:16 is always 1080×1920. The stream folder also keeps the source video and
          chat, so you can re-cut any time with a different threshold or format.</p>
          <p>Uploading to TikTok or YouTube is up to you – one click downloads a clip, several come as a ZIP.</p>`,
      },
      {
        id: 'vic-kanalu',
        q: 'Can I watch several channels at once?',
        a: `<p>Yes. Each channel is a separate job on the <strong>Running</strong> tab (<i lang="cs">Běží</i>) with its own
          log and its own Stop – say, two Kick channels watched overnight. The same channel can't run twice at once.</p>
          <p>Heads-up: a live stream is recorded from the moment you start it, not from the beginning of the stream (same
          for chat). That's why it's worth turning on <strong>Start when live</strong> (<i lang="cs">Spustit, až bude živě</i>)
          ahead of time – ClipFarm waits for the stream to begin by itself.</p>`,
      },
      {
        id: 'misto',
        q: 'How much disk space does a stream take?',
        home: true,
        a: `<p>Roughly <strong>1.5 GB per hour at 720p</strong>, <strong>3.5 GB at 1080p</strong> (default)
          and <strong>6.5 GB at 1440p</strong>. Clips keep the source resolution; vertical 9:16 is always 1080×1920.</p>
          <p>The window offers to delete source videos older than 30 days (nothing is deleted without confirmation). Clips,
          thumbnails and chat stay; you just can't re-cut that stream any more.</p>`,
      },
      {
        id: 'aktualizace',
        q: 'How does ClipFarm update?',
        a: `<p>After launch, the window checks for a new version of ClipFarm and yt-dlp. ClipFarm.exe then offers
          <strong>⬆ Update now</strong> (<i lang="cs">Aktualizovat teď</i>): it downloads the installer, verifies its
          checksum (SHA256), installs it silently and reopens – with a summary of what's new. Clips in Documents stay. If
          something is recording or cutting, the update waits.</p>
          <p>The Linux git version updates with the same button via <code>git pull</code>.</p>`,
      },
    ],
  },
  {
    id: 'momenty',
    title: 'How it picks moments',
    items: [
      {
        id: 'jak-pozna',
        q: 'How does ClipFarm recognise a good moment?',
        home: true,
        a: `<p>For every second of the stream it computes a <strong>score</strong>: how many standard deviations the moment
          stands out from the stream's usual level.</p>
          <ul>
            <li><strong>Chat:</strong> messages within 10 s after the moment (viewers react with a delay). Each person counts
            at most once per 10 s – however much Mrs Peterková spams, it changes nothing. A bonus for <code>KEKW</code>,
            <code>xddd</code>, <code>LUL</code>, <code>???</code>, 😂… only when at least <strong>3 different people</strong>
            post them within ~10 s.</li>
            <li><strong>Audio:</strong> loudness (laughing, shouting) around the moment.</li>
            <li>Both are compared with the surroundings <strong>60 s before and 60 s after</strong>. A short spike scores
            high, a lasting change (scene switch, end of a break) doesn't. A second measure looks for longer exciting
            stretches (30 s against 2 min of surroundings).</li>
          </ul>
          <p>Every moment above the <strong>score threshold</strong> becomes a clip, at least 2 minutes apart. There's no
          cap on the number of clips.</p>`,
      },
      {
        id: 'hranice',
        q: 'Where does a clip start and end?',
        a: `<p>It starts at the last scene change 8–30 s before the moment (otherwise 22 s before it). It ends once the
          reaction dies down (8–40 s after the moment), on a scene cut or in a pause between words. Clips are typically 20–60 s.</p>
          <p>Silence longer than 1.5 s (black screen, stream break) never ends up inside a clip, and ClipFarm also spots slow
          crossfades between scenes – a clip won't start or end on a blurry mix of two scenes.</p>`,
      },
      {
        id: 'kolik-klipu',
        q: 'How many clips does one stream produce?',
        a: `<p>As many as there are moments above the <strong>score threshold</strong> (default 2.5; higher = fewer, better
          clips). On the Streams tab (<i lang="cs">Streamy</i>) each stream has a table of <strong>how many clips each
          threshold would give</strong>. Too few or too many? Set the threshold from the table and hit
          <strong>✂ Re-cut</strong> (<i lang="cs">Přestříhat</i>) – no new download needed.</p>`,
      },
      {
        id: 'doladit',
        q: 'A clip starts too early or ends mid-sentence. What can I do?',
        a: `<p>Open the clip and choose <strong>Fine-tune cut</strong> (<i lang="cs">Doladit střih</i>). It's a little
          studio: 5 minutes before and after the clip, a timeline with frames, loudness (green), chat per second (orange)
          and a marker at the reaction peak. Start and end handles snap to the nearest pause in the audio when you let go,
          so the clip won't cut off a sentence. Then <strong>Save and re-cut</strong> – only this clip is re-cut.</p>
          <p>Keys like in a video editor: Space play / pause, <kbd>I</kbd> / <kbd>O</kbd> start / end,
          <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd>, arrows by 1 s (Shift 0.1 s).</p>`,
      },
      {
        id: 'na-vysku',
        q: 'Can it make vertical clips for TikTok?',
        a: `<p>Yes. In Settings tick <strong>Vertical 9:16 clips</strong> (<i lang="cs">Klipy na výšku 9:16</i>): the whole
          frame on a blurred background, always 1080×1920. In the clip detail there's also <strong>9:16 camera on top</strong>
          – the streamer's face across the full width at the top, the whole game below (just drag a rectangle over the
          webcam once and ClipFarm remembers it for the whole channel).</p>`,
      },
      {
        id: 'po-streamu',
        q: 'Do I have to go through every clip after each stream?',
        a: `<p>You don't, but it's quick. When a new stream has been cut, ClipFarm shows its clips one by one: the video
          plays by itself and you pick <strong>→ Keep</strong>, <strong>← Delete</strong> or <strong>↓ Not sure</strong>
          (or swipe the card). Deletion only happens at the end, after you confirm.</p>`,
      },
    ],
  },
  {
    id: 'nejde',
    title: 'When something doesn’t work',
    items: [
      {
        id: 'chyba',
        q: 'The window says “✖ Ended with an error” (Skončilo chybou).',
        a: `<p>Details are in the log – on the <strong>Running</strong> tab (live, even while recording) or in
          <code>klipy/_logy/</code>. Easiest is <strong>Settings → Save diagnostics</strong> and sending the ZIP: it holds
          logs and a system description, no videos and no login details.</p>`,
      },
      {
        id: 'chybi-ytdlp',
        q: 'On launch it says yt-dlp / ffmpeg is missing (Chybí yt-dlp / ffmpeg).',
        a: `<p>Run the installer for your system again; it installs the missing tools.</p>`,
      },
      {
        id: 'youtube',
        q: 'YouTube won’t download (“Sign in to confirm…”, JS errors).',
        a: `<p>Update yt-dlp (ClipFarm tells you about a new version after launch, or run <code>yt-dlp -U</code>) and check
          <code>node --version</code> – YouTube needs Node.js 22+. YouTube and Kick change their sites now and then, and an
          old yt-dlp stops working.</p>`,
      },
      {
        id: 'ikona',
        q: 'On Linux the ClipFarm icon doesn’t open anything.',
        a: `<p>Run <code>python3 ClipFarm.py</code> in a terminal and you'll see the error.</p>`,
      },
      {
        id: 'localhost',
        q: 'The browser says it can’t find clipfarm.localhost.',
        a: `<p>Open <code>http://127.0.0.1:8765/app/</code> – it's the same window.</p>`,
      },
      {
        id: 'nedokoncene',
        q: 'Recording crashed or the computer shut down.',
        a: `<p>After launch, the window offers to <strong>Rescue</strong> (<i lang="cs">Zachránit</i>) unfinished recordings:
          it turns them into a normal video and scores them. Then you can cut or delete them on the Streams tab.</p>`,
      },
    ],
  },
  {
    id: 'omezeni',
    title: 'Limitations',
    items: [
      {
        id: 'bez-chatu',
        q: 'Does it work for videos without chat?',
        a: `<p>Yes, but less well. Without chat (YouTube re-uploads, recorded videos) only the audio decides, so lower the
          score threshold (say to 1.5) – the threshold table on the Streams tab shows the right value. For YouTube videos with
          “most replayed” sections (up to about 50 min), YouTube's heatmap helps too.</p>`,
      },
      {
        id: 'twitch',
        q: 'Does it work with Twitch?',
        home: true,
        a: `<p>Twitch isn't a supported source. ClipFarm handles <strong>YouTube</strong> (videos and stream recordings) and
          <strong>Kick</strong> (live streams, channel watching and some recordings). It can process your own video too –
          see the question about OBS recordings.</p>`,
      },
      {
        id: 'obs',
        q: 'Can I use my own stream recording (e.g. from OBS)?',
        a: `<p>Yes. Put the video into the stream folder as <code>stream.mp4</code>
          (<code>klipy/&lt;channel&gt;/&lt;date – title&gt;/</code>, for ClipFarm.exe in <code>Documents\\ClipFarm</code>)
          and hit <strong>✂ Re-cut</strong> in the window. Without chat only the audio decides, so lower the score threshold
          (say to 1.5).</p>`,
      },
      {
        id: 'kick-vod',
        q: 'Can it download old recordings (VODs) from Kick?',
        a: `<p>Some, yes (verified up to 1080p60); others Kick refuses (error 403 – subscribers only or bot protection), and
          ClipFarm then suggests recording live. VODs have no chat, so moments are picked from audio only.</p>
          <p>ClipFarm records a live stream from the moment you start it, not from the start of the stream – chat too. That's
          why <strong>Start when live</strong> is handy: it waits for the stream to begin by itself.</p>`,
      },
      {
        id: 'prava',
        q: 'Am I allowed to publish clips from someone else’s channel?',
        a: `<p>That's up to you, not ClipFarm. It only downloads public videos and records public live streams, just as you'd
          watch them in a browser. What you do with the clips afterwards is governed by the streamer's rules and those of the
          platform you upload to – if you're not sure, ask the streamer.</p>`,
      },
      {
        id: 'brb',
        q: 'Can ClipFarm pick nonsense?',
        a: `<p>Sometimes. A crossfade between scenes without a dip in sound can only be detected from the picture, not always.
          And a stream outage (BRB screen) with “???” in chat can look like a reaction – though ClipFarm skips moments in the
          middle of silence. After the stream it shows you the new clips for quick rating anyway: → Keep, ← Delete.</p>`,
      },
      {
        id: 'viko',
        q: 'Does it keep recording if I close my laptop lid?',
        a: `<p>ClipFarm keeps the computer awake while something is running (on Linux even with the lid closed). On Windows the
          lid is governed by Power settings: “When I close the lid: Do nothing”. Recording continues even after you close the window.</p>`,
      },
      {
        id: 'macos',
        q: 'Will there be a macOS version?',
        a: `<p>Not now – macOS isn't supported (v1.10.01 removed its installer).</p>`,
      },
    ],
  },
];

export const faqFor = (lang: 'cs' | 'en') => (lang === 'en' ? FAQ_EN : FAQ);
export const homeFaq = (lang: 'cs' | 'en') => faqFor(lang).flatMap((g) => g.items.filter((i) => i.home));
