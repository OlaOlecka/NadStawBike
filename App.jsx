export default function NadStawamiBikes() {
  const HERO_IMG = "https://i.ibb.co/SX8PWJSS/IMG-9452.jpg";
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const NavLink = ({ to, children }) => (
    <button onClick={() => scrollTo(to)} className="px-3 py-2 text-sm font-medium hover:text-teal-600">
      {children}
    </button>
  );

  const Section = ({ id, kicker, title, children, muted }) => (
    <section id={id} className={`${muted ? 'bg-slate-50' : 'bg-white'} py-16 md:py-24`}>
      <div className="max-w-6xl mx-auto px-4">
        {kicker && <p className="uppercase tracking-widest text-xs text-teal-600 font-semibold">{kicker}</p>}
        {title && <h2 className="text-2xl md:text-4xl font-bold mt-2 mb-6">{title}</h2>}
        {children}
      </div>
    </section>
  );

  const Card = ({ title, desc, icon, cta, to }) => (
    <div className="rounded-2xl shadow-md p-6 bg-white flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        {icon && <div className="w-10 h-10 rounded-xl bg-teal-50 grid place-items-center text-2xl">{icon}</div>}
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      {desc && <p className="text-slate-600 flex-1">{desc}</p>}
      {cta && (
        <div className="mt-6">
          <button onClick={() => scrollTo(to)} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-teal-200 hover:border-teal-400 hover:bg-teal-50">
            {cta} <span aria-hidden>→</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="font-sans text-slate-800">
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/75 border-b">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-600 grid place-items-center text-white font-bold">NS</div>
            <div className="leading-tight">
              <div className="font-bold">Nad Stawami Bikes</div>
              <div className="text-xs text-slate-500">elektryczne rowery & wycieczki</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center text-slate-700">
            <NavLink to="oferta">Oferta</NavLink>
            <NavLink to="vip">Wycieczki VIP</NavLink>
            <NavLink to="wypozyczalnia">Wypożyczalnia</NavLink>
            <NavLink to="obozy">Obozy</NavLink>
            <NavLink to="cennik">Cennik</NavLink>
            <NavLink to="flota">Flota</NavLink>
            <NavLink to="faq">FAQ</NavLink>
            <NavLink to="kontakt">Kontakt</NavLink>
          </nav>
          <a href="tel:+48572188230" className="hidden md:inline-flex rounded-xl bg-teal-600 text-white px-4 py-2 font-medium hover:bg-teal-700">Zadzwoń</a>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">Poznaj <span className="text-teal-700">Nad Stawami Bikes</span> – wypożyczalnię e‑bike’ów, wycieczki VIP i obozy rowerowe</h1>
            <p className="mt-4 text-lg text-slate-600">Jeździmy tam, gdzie woda styka się z lasem. Rezerwuj nowoczesny rower elektryczny, wybierz prywatną wycieczkę z przewodnikiem albo zapisz dziecko na wakacyjny camp.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:+48572188230" className="rounded-xl bg-teal-600 text-white px-5 py-3 font-semibold hover:bg-teal-700">Zadzwoń teraz</a>
              <button onClick={() => scrollTo('oferta')} className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:border-slate-400">Zobacz ofertę</button>
            </div>
            <div className="mt-6 text-sm text-slate-500 flex flex-col space-y-1">
              <div>Kletno 6F</div>
              <div>57-550 Stronie Śląskie</div>
              <div>+48 572 188 230</div>
              <div>Pon-Nd 9:00-19:00</div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md relative">
              <img src={HERO_IMG} alt="Nad Stawami Bikes – rowery elektryczne" className="absolute inset-0 w-full h-full object-cover object-center" />
            </div>
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <Section id="oferta" kicker="Oferta" title="Wypożyczalnia e‑bike’ów, wycieczki VIP i obozy rowerowe">
        <div className="grid md:grid-cols-3 gap-6">
          <Card icon="⚡" title="Wypożyczalnia e‑bike" desc="Nowe, regularnie serwisowane rowery elektryczne z zasięgiem do 60 km. Wypożyczenie na godziny, dni lub weekendy. Kask i zapięcie w cenie." cta="Sprawdź flotę" to="flota" />
          <Card icon="⭐" title="Wycieczki VIP z przewodnikiem" desc="Prywatne trasy przez najpiękniejsze miejsca i rezerwaty. Małe grupy, tempo pod Was. Foto‑przystanki i lokalne smaki." cta="Zobacz trasy" to="vip" />
          <Card icon="🎒" title="Velo Camp – obozy rowerowe" desc="Bezpieczne, aktywne wakacje dla dzieci i młodzieży: jazda po górskich ścieżkach na elektryku, serwis, zabawy nad wodą i ognisko." cta="Program i terminy" to="obozy" />
        </div>
      </Section>

      {/* WYCIECZKI VIP */}
      <Section id="vip" kicker="Wycieczki VIP" title="Prywatne wycieczki z przewodnikiem – tylko dla Was">
        <div className="grid md:grid-cols-3 gap-6">
          {/* 1: Szlak Górskich Potoków i Rezerwatów (twoje zdjęcie) */}
          <div className="rounded-2xl overflow-hidden shadow-md bg-white">
            <div className="h-40 overflow-hidden">
              <img
                src="https://i.ibb.co/wZSk4pPc/IMG-8716.jpg"
                alt="IMG-8716"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-lg">Szlak Górskich Potoków i Rezerwatów</h3>
              <p className="text-slate-600 text-sm">3 godz. • 25–35 km • przystanki widokowe</p>
              <ul className="mt-3 text-sm list-disc list-inside text-slate-600">
                <li>prywatny przewodnik</li>
                <li>kawa/herbata na postoju</li>
                <li>zdjęcia i filmik z trasy w cenie</li>
              </ul>
            </div>
          </div>

          {/* 2: Zachód słońca */}
          <div className="rounded-2xl overflow-hidden shadow-md bg-white">
            <div className="h-40 bg-[url('https://i.ibb.co/v6fMTT9n/IMG-2716.jpg')] bg-cover bg-center" />
            <div className="p-6">
              <h3 className="font-semibold text-lg">Zachód słońca w Górach</h3>
              <p className="text-slate-600 text-sm">2 godz. • 15–20 km • złota godzina i ciepłe koce</p>
              <ul className="mt-3 text-sm list-disc list-inside text-slate-600">
                <li>idealne na rocznice i randki</li>
                <li>prosecco/bezalkoholowe napoje i ciasta</li>
                <li>zdjęcia i filmik z wycieczki w cenie</li>
              </ul>
            </div>
          </div>

          {/* 3: Gastro Tour */}
          <div className="rounded-2xl overflow-hidden shadow-md bg-white">
            <div className="h-40 bg-[url('https://i.ibb.co/v6b4NhjS/IMG-2641.jpg')] bg-cover bg-center" />
            <div className="p-6">
              <h3 className="font-semibold text-lg">Gastro Tour – lokalne smaki</h3>
              <p className="text-slate-600 text-sm">4 godz. • 30–45 km • przystanki w gospodarstwach i bistrach</p>
              <ul className="mt-3 text-sm list-disc list-inside text-slate-600">
                <li>degustacje regionalne</li>
                <li>transport zakupów</li>
                <li>zdjęcia i filmik z touru w cenie</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-6 text-sm text-slate-600">Dopasujemy tempo i trasę do poziomu grupy.</div>
      </Section>

      {/* WYPOŻYCZALNIA */}
      <Section id="wypozyczalnia" kicker="Wypożyczalnia" title="Nowoczesne e‑bike’i – łatwe w prowadzeniu i zawsze naładowane">
        <div className="grid md:grid-cols-3 gap-6">
          <Card icon="🔋" title="Zasięg do 60 km" desc="Wydajne baterie i oszczędne tryby wspomagania – bez stresu o powrót." />
          <Card icon="🛡️" title="Bezpieczeństwo w cenie" desc="Kaski, lampki, zapięcia i lokalna pomoc techniczna – spokój na trasie." />
          <Card icon="🧭" title="Gotowe ślady GPX" desc="Dajemy sprawdzone ścieżki na telefon/komputer – jedziesz jak po sznurku." />
        </div>
      </Section>

      {/* CENNIK */}
      <Section id="cennik" kicker="Cennik" title="Prosto i przejrzyście – płacisz tylko za to, czego potrzebujesz" muted>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl p-6 bg-white shadow">
            <h3 className="font-semibold text-lg">Wypożyczalnia e‑bike</h3>
            <ul className="mt-3 text-sm text-slate-700 space-y-2">
              <li>1 godz. — <span className="font-semibold">69 PLN</span></li>
              <li>3 godz. — <span className="font-semibold">149 PLN</span></li>
              <li>1 dzień (9:00–19:00) — <span className="font-semibold">199 PLN</span></li>
              <li>Weekend (2 dni) — <span className="font-semibold">359 PLN</span></li>
              <li>Fotelik/przyczepka — <span className="font-semibold">29 PLN / dzień</span></li>
            </ul>
            <p className="mt-4 text-sm text-slate-500">Kaucja zwrotna: 300 PLN. Zniżki dla grup 4+.</p>
          </div>
          <div className="rounded-2xl p-6 bg-white shadow">
            <h3 className="font-semibold text-lg">Wycieczki VIP</h3>
            <ul className="mt-3 text-sm text-slate-700 space-y-2">
              <li>2–3 godz. prywatnie — <span className="font-semibold">od 349 PLN / os.</span></li>
              <li>Gastro Tour 4 godz. — <span className="font-semibold">od 449 PLN / os.</span></li>
              <li>Sesja foto premium — <span className="font-semibold">+199 PLN / grupa</span></li>
            </ul>
            <p className="mt-4 text-sm text-slate-500">Min. 2 osoby. W cenie: e‑bike, przewodnik, napoje, kask.</p>
          </div>
          <div className="rounded-2xl p-6 bg-white shadow">
            <h3 className="font-semibold text-lg">Velo Camp (obozy)</h3>
            <ul className="mt-3 text-sm text-slate-700 space-y-2">
              <li>Turnus 6 dni — <span className="font-semibold">2 490 PLN</span></li>
              <li>Drugie dziecko — <span className="font-semibold">‑10%</span></li>
              <li>Wypożyczenie e‑bike na czas turnusu — <span className="font-semibold">w cenie</span></li>
            </ul>
            <p className="mt-4 text-sm text-slate-500">Cena obejmuje nocleg (domki), pełne wyżywienie, opiekę i ubezpieczenie NNW.</p>
          </div>
        </div>
      </Section>

      {/* FLOTA */}
      <Section id="flota" kicker="Flota" title="Sprawdzone modele – rozmiary dla dorosłych i młodzieży">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Kellys Tygon", img: "https://i.ibb.co/HDgy9xYT/IMG-9457.jpg", spec: "komfortowa geometria • battery 504Wh • 10‑biegów • hamulce tarczowe • koła 29 albo 27.5 • do 60 km • do miasta i lasu" },
          ].map((b) => (
            <div key={b.name} className="rounded-2xl overflow-hidden shadow bg-white">
              <div className="h-72 bg-cover bg-center" style={{ backgroundImage: `url(${b.img})` }} />
              <div className="p-6">
                <div className="font-semibold">{b.name}</div>
                <div className="text-sm text-slate-600">{b.spec}</div>
                <div className="mt-3 text-sm">Rozmiary:  M • L • XL</div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">W zestawie: kask, zapięcie, pompka, podstawowy zestaw naprawczy. Akcesoria: fotelik, przyczepka, sakwy.</p>
      </Section>

      {/* OBOZY */}
      <Section id="obozy" kicker="Velo Camp" title="Aktywne obozy nad stawami – bezpieczeństwo, technika, frajda" muted>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl overflow-hidden shadow bg-white">
            <div className="h-72 bg-[url('https://i.ibb.co/B2LKTzv3/IMG-2722.jpg')] bg-cover bg-bottom" />
            <div className="p-6">
              <h3 className="font-semibold">Program</h3>
              <ul className="mt-3 text-sm list-disc list-inside text-slate-700 space-y-1">
                <li>Technika jazdy i bezpieczeństwo na drogach</li>
                <li>Serwis roweru: łatki, łańcuch, hamulce</li>
                <li>Wycieczki terenowe i gry zespołowe</li>
                <li>Ognisko i nocny patrol z czołówkami</li>
              </ul>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow bg-white p-6">
            <h3 className="font-semibold">Terminy (lato)</h3>
            <ul className="mt-3 text-sm text-slate-700 space-y-1">
              <li>Turnus A: 29.06 – 04.07</li>
              <li>Turnus B: 06.07 – 11.07</li>
              <li>Turnus C: 20.07 – 25.07</li>
              <li>Turnus D: 03.08 – 08.08</li>
            </ul>
            <p className="mt-3 text-sm text-slate-600">Wiek: 10–16 lat • Grupy 8‑osobowe • Kadra z uprawnieniami • Nocleg w domkach nad stawami</p>
          </div>
        </div>
      </Section>

      {/* REZERWACJA */}
      <Section id="rezerwacja" kicker="Rezerwacja" title="Zarezerwuj termin online – oddzwonimy z potwierdzeniem">
        <form onSubmit={(e)=>{
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const imie = form.get('imie');
          const tel = form.get('tel');
          const email = form.get('email');
          const usluga = form.get('usluga');
          const data = form.get('data');
          const godzina = form.get('godzina');
          const osoby = form.get('osoby');
          const uwagi = form.get('uwagi');
          const subject = encodeURIComponent(`Rezerwacja – ${usluga} – ${imie}`);
          const body = encodeURIComponent(
            `Imię i nazwisko: ${imie}\nTelefon: ${tel}\nE‑mail: ${email}\nUsługa: ${usluga}\nData: ${data} ${godzina}\nLiczba osób: ${osoby}\nUwagi: ${uwagi}`
          );
          window.location.href = `mailto:nadstawamibike@gmail.pl?subject=${subject}&body=${body}`;
        }} className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium">Imię i nazwisko</label>
              <input name="imie" required className="mt-1 w-full rounded-xl border p-3" placeholder="Jan Kowalski" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Telefon</label>
                <input name="tel" required className="mt-1 w-full rounded-xl border p-3" placeholder="+48 572 188 230" />
              </div>
              <div>
                <label className="block text-sm font-medium">E‑mail</label>
                <input name="email" type="email" className="mt-1 w-full rounded-xl border p-3" placeholder="twoj@mail.pl" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium">Usługa</label>
              <select name="usluga" className="mt-1 w-full rounded-xl border p-3">
                <option>Wypożyczalnia e‑bike</option>
                <option>Wycieczka VIP – Szlak Stawów</option>
                <option>Wycieczka VIP – Zachód słońca</option>
                <option>Wycieczka VIP – Gastro Tour</option>
                <option>Velo Camp – obóz</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Data</label>
                <input name="data" type="date" required className="mt-1 w-full rounded-xl border p-3" />
              </div>
              <div>
                <label className="block text-sm font-medium">Godzina</label>
                <input name="godzina" type="time" required className="mt-1 w-full rounded-xl border p-3" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium">Liczba osób</label>
              <input name="osoby" type="number" min="1" defaultValue={2} className="mt-1 w-full rounded-xl border p-3" />
            </div>
            <div>
              <label className="block text-sm font-medium">Uwagi</label>
              <textarea name="uwagi" rows={3} className="mt-1 w-full rounded-xl border p-3" placeholder="np. fotelik dla dziecka, rozmiar ramy" />
            </div>
          </div>
          <div className="md:col-span-2 flex items-start gap-3">
            <input id="rodo" type="checkbox" required className="mt-1" />
            <label htmlFor="rodo" className="text-sm text-slate-600">Wyrażam zgodę на kontakt w sprawie rezerwacji oraz przetwarzanie danych zgodnie z Polityką prywatności.</label>
          </div>
          <div className="md:col-span-2">
            <button className="rounded-xl bg-teal-600 text-white px-6 py-3 font-semibold hover:bg-teal-700">Wyślij zgłoszenie</button>
          </div>
        </form>
      </Section>

      {/* FAQ */}
      <Section id="faq" kicker="FAQ" title="Najczęstsze pytania" muted>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            ["Czy potrzebuję doświadczenia?", "Nie. E‑bike’i są intuicyjne, a przed startem robimy krótkie szkolenie i dobieramy wspomaganie."],
            ["Czy wycieczki odbywają się przy deszczu?", "Lekkie opady – tak, mocna ulewa/burza – przekładamy bez kosztów."],
            ["Jaki jest minimalny wiek?", "Na wycieczki VIP zapraszamy od 12 lat (z opiekunem). Na obozy: 10–16 lat."],
            ["Co zabrać?", "Wodę, lekką kurtkę, buty sportowe. Resztę zapewniamy (kask, oświetlenie, mapy)."],
            ["Czy dowozicie rowery?", "Tak, w promieniu 15 km – 3 PLN/km (min. 30 PLN)."],
            ["Faktura VAT?", "Jasne, prosimy zaznaczyć w uwagach – wystawimy po zakończeniu usługi."],
          ].map(([q, a]) => (
            <div key={q} className="rounded-2xl bg-white shadow p-5">
              <div className="font-semibold">{q}</div>
              <div className="text-slate-600 text-sm mt-2">{a}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* KONTAKT */}
      <Section id="kontakt" kicker="Kontakt" title="Jesteśmy nad stawami – wpadnij albo zadzwoń">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white shadow p-6">
            <div className="font-semibold">Adres</div>
            <div className="text-sm text-slate-600 mt-1">Kletno 6F<br/>57‑550 Stronie Śląskie</div>
            <div className="font-semibold mt-4">Godziny</div>
            <div className="text-sm text-slate-600 mt-1">Pon–Nd: 9:00–19:00</div>
            <div className="font-semibold mt-4">Kontakt</div>
            <div className="text-sm text-slate-600 mt-1">tel. +48 572 188 230<br/>mail: kontakt@nadstawamibikes.pl</div>
          </div>
          <div className="md:col-span-2 rounded-2xl overflow-hidden shadow">
            <iframe
              title="Mapa (OpenStreetMap)"
              width="100%"
              height="400"
              loading="lazy"
              className="rounded-2xl border-0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=16.854142%2C50.297557%2C16.874142%2C50.309557&layer=mapnik&marker=50.303557%2C16.864142"
            ></iframe>
            <div className="mt-2 text-sm">
              Jeśli chcesz otworzyć trasę w Google Maps:{" "}
              <a
                href="https://share.google/inYwk9FkBqBfoIXRV"
                target="_blank"
                rel="noreferrer"
                className="text-teal-700 underline"
              >
                Otwórz w Google Maps
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <div className="font-bold">Nad Stawami Bikes</div>
            <div className="text-sm text-slate-400 mt-2">E‑bike’i, wycieczki VIP i obozy rowerowe nad stawami.</div>
          </div>
          <div>
            <div className="font-semibold">Szybkie linki</div>
            <ul className="text-sm mt-2 space-y-1">
              <li><button onClick={() => scrollTo('oferta')} className="hover:underline">Oferta</button></li>
              <li><button onClick={() => scrollTo('cennik')} className="hover:underline">Cennik</button></li>
              <li><button onClick={() => scrollTo('rezerwacja')} className="hover:underline">Rezerwacja</button></li>
              <li><button onClick={() => scrollTo('kontakt')} className="hover:underline">Kontakt</button></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Dokumenty</div>
            <ul className="text-sm mt-2 space-y-1">
              <li>Regulamin wypożyczalni (PDF)</li>
              <li>Polityka prywatności (RODO)</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">Social</div>
            <ul className="text-sm mt-2 space-y-2">
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-teal-400"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 2 .2 2.7.5.7.3 1.3.7 1.8 1.2.5.5.9 1.1 1.2 1.8.3.7.4 1.5.5 2.7.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 2-.5 2.7-.3.7-1.3 1.3-1.8 1.8-.5.5-1.1.9-1.8 1.2-.7.3-1.5.4-2.7.5-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-2-.2-2.7-.5-.7-.3-1.3-.7-1.8-1.2-.5-.5-.9-1.1-1.2-1.8-.3-.7-.4-1.5-.5-2.7C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-2 .5-2.7.3-.7.7-1.3 1.2-1.8.5-.5 1.1-.9 1.8-1.2.7-.3 1.5-.4 2.7-.5C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7.1.1 5.9.2 5 .3 4.1.6 3.2.9 2.4 1.3 1.7 2 .9 2.8.5 3.6.2 4.5 0 5.4-.1 6.3-.2 7.5-.3 8.7-.3 9.1-.3 12s0 3.3.1 4.5c.1 1.2.2 2.1.5 3 .3.9.7 1.7 1.5 2.5.8.8 1.6 1.2 2.5 1.5.9.3 1.8.4 3 .5 1.2.1 1.6.1 4.5.1s3.3 0 4.5-.1c1.2-.1 2.1-.2 3-.5.9-.3 1.7-.7 2.5-1.5.8-.8 1.2-1.6 1.5-2.5.3-.9.4-1.8.5-3 .1-1.2.1-1.6.1-4.5s0-3.3-.1-4.5c-.1-1.2-.2-2.1-.5-3-.3-.9-.7-1.7-1.5-2.5-.8-.8-1.6-1.2-2.5-1.5-.9-.3-1.8-.4-3-.5C15.3 0 14.9 0 12 0z"/><path d="M12 5.8a6.2 6.2 0 100 12.4A6.2 6.2 0 0012 5.8zm0 10.2a4 4 0 110-8 4 4 0 010 8zM18.4 4.6a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>
                <a href="https://www.instagram.com/nad_stawami_bikes?igsh=NzR6Z2U2N3hxenNh" target="_blank" rel="noreferrer" className="hover:underline text-teal-400">Instagram</a>
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-teal-400"><path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.8 9.1 8.7 9.9v-7H8.1v-2.9h2.6v-2.1c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6v1.7h2.9l-.5 2.9h-2.4v7C18.2 21.1 22 17 22 12c0-5.5-4.5-10-10-10z"/></svg>
                <a href="https://www.tiktok.com/@nadstawamibike?_t=ZN-90hZ1d7dPVO&_r=1" target="_blank" rel="noreferrer" className="hover:underline text-teal-400">TikTok</a>
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-teal-400"><path d="M22.7 0H1.3C.6 0 0 .6 0 1.3v21.3C0 23.4.6 24 1.3 24H12v-9.3H9.3v-3.6H12V8.5c0-2.7 1.6-4.3 4.1-4.3 1.2 0 2.4.1 2.7.1v3.2h-1.9c-1.5 0-1.9.9-1.9 1.8v2.1h3.4l-.5 3.6h-2.9V24h5.6c.7 0 1.3-.6 1.3-1.3V1.3C24 .6 23.4 0 22.7 0z"/></svg>
                <span>Facebook</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-slate-500 flex justify-between">
            <div>© {year} Nad Stawami Bikes</div>
            <div>Projekt i treść: nadstawamibikes.pl</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
