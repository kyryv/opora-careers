// Czech copy, translated from the English master. Formal "vy".
// Same structure and same TODO fields as en.mjs.
import { site } from './site.mjs';

const faq = {
  who: ['Kdo je Diana Harnyk?', 'Bc. Diana Harnyk je konzultantka pro hledání práce v Česku. Uchazečům pomáhá s analýzou trhu, úpravou životopisu, výběrem vhodných pozic, rychlým odesíláním žádostí a komunikací s HR.'],
  cost: ['Kolik to stojí?', 'Jeden balíček stojí 12 300 Kč. To je konečná cena. Žádné další balíčky ani poplatky navíc nejsou.'],
  included: ['Co je v ceně?', 'Čtyři kroky: 1. analýza trhu a uchazeče, 2. úprava životopisu, 3. výběr vhodných pozic, 4. rychlé odesílání žádostí a komunikace s HR odděleními.'],
  tryFirst: ['Můžu si to nejdřív vyzkoušet?', 'Ano. Zeptejte se mě na LinkedInu na dvoutýdenní zkušební období.'],
  noInterview: ['Co když během zkušebního období nedostanu pozvánku na pohovor?', 'Pak můžete skončit. Nemusíte pokračovat celým balíčkem.'],
  guarantee: ['Zaručujete, že práci najdu?', 'Ne. Práci neslibuji. Díky mně budou vaše žádosti silnější a viditelnější.'],
  alone: ['Pracujete sama?', 'Ano. Každý krok vašeho balíčku dělám sama.'],
  duration: ['Jak dlouho to trvá?', 'Záleží na vaší situaci. Služba je nová, takže obvyklou dobu zatím nelze určit. Nejrychlejší případ zatím trval 2 měsíce. Není to slib.'],
  languages: ['V jakých jazycích pracujete?', 'Pracuji v češtině, angličtině a ukrajinštině.'],
  industries: ['Pro jaké obory a pozice?', 'Pomáhám ve všech oborech a se všemi typy pozic.'],
  cannotContinue: ['Co když nebudete moct v práci pokračovat?', 'Napište mi. Můžeme se domluvit na vrácení peněz.'],
  start: ['Jak začít?', `Napište mi na LinkedInu nebo na e-mail ${site.email}.`],
  data: ['Co se děje s mými osobními údaji?', 'Vaše údaje používám jen k hledání práce pro vás. Třetím stranám je nepředávám. Více najdete v [informacích o ochraně osobních údajů](privacy).'],
  finalPrice: ['Je 12 300 Kč konečná cena?', 'Ano. 12 300 Kč je konečná cena. Žádné poplatky navíc nejsou.'],
  parts: ['Můžu platit na splátky?', 'Ne. Balíček se platí jednou platbou.'],
};

export default {
  lang: 'cs',
  code: 'CS',
  languageName: 'Čeština',
  quotes: ['„', '“'],
  jobTitle: 'Konzultantka pro hledání práce',
  tagline: 'Konzultantka pro hledání práce v Česku.',

  ui: {
    skip: 'Přejít na obsah',
    home: 'úvodní stránka',
    mainNav: 'Hlavní navigace',
    footerNav: 'Navigace v patičce',
    menu: 'Menu',
    openMenu: 'Otevřít menu',
    closeMenu: 'Zavřít menu',
    language: 'Jazyk',
    pages: 'Stránky',
    contact: 'Kontakt',
    message: 'Napište mi na LinkedInu',
    email: 'Napište mi e-mail',
    askTest: 'Zeptat se na zkušební období',
    openLinkedIn: 'Otevřít můj profil na LinkedInu',
    portrait: 'Portrét: Diana Harnyk',
    source: 'Zdroj',
    legal: 'Právní informace',
    privacy: 'Ochrana osobních údajů',
    reviewsEmpty: 'Recenze mých klientů se tu brzy objeví.',
    notFound: 'Stránka *nenalezena*',
    notFoundTitle: 'Stránka nenalezena',
    goHome: 'Přejít na úvodní stránku',
  },

  nav: { whatIDo: 'Co dělám', pricing: 'Ceník', about: 'O mně', reviews: 'Recenze', faq: 'Časté dotazy', contact: 'Kontakt' },

  home: {
    title: 'Diana Harnyk – konzultantka pro hledání práce v Česku',
    description: 'Hledáním práce vás provedu – od analýzy trhu až po rozhovor s HR.',
    lead: 'Hledáním práce vás provedu – od analýzy trhu až po rozhovor s HR.',
    statement: 'Easy Apply pošle váš životopis do prázdna. *Já ho posílám lidem.*',
    stepsHeading: 'Co *dělám*',
    steps: [
      ['Analýza trhu a uchazeče', 'Než se pustím do životopisu, prostuduji trh a váš profil.'],
      ['Úprava životopisu', 'Upravím váš životopis tak, aby zaměstnavatelé během pár sekund viděli vaši hodnotu.'],
      ['Výběr vhodných pozic', 'Hledám pozice, které odpovídají vašemu profilu i trhu.'],
      ['Rychlé žádosti a kontakt s HR', 'Žádosti odesílám rychle a jsem v kontaktu s HR odděleními.'],
    ],
    stepsLink: 'Co dělám podrobně',
    packageHeading: 'Jeden balíček: *12 300 Kč*, konečná cena.',
    package: ['Analýza trhu a uchazeče', 'Úprava životopisu', 'Výběr vhodných pozic', 'Rychlé žádosti a kontakt s HR'],
    packageNote: 'Ještě váháte? Zeptejte se mě na dvoutýdenní zkušební období.',
    packageLink: 'Podrobnosti o ceně',
    reviewsHeading: 'Co říkají *moji klienti*',
    reviewsLink: 'Všechny recenze',
    aboutHeading: 'O *mně*',
    about: 'Jsem Bc. Diana Harnyk, kariérní konzultantka a HR specialistka. Pomáhám lidem najít další práci bez vyčerpání z dlouhého hledání. Převezmu to nejnáročnější – od průzkumu trhu a životopisu až po první kontakt s náboráři – abyste se mohli připravovat na pohovory a rozvíjet své dovednosti. S každým klientem pracuji osobně.',
    aboutLink: 'Více o mně',
    faqHeading: 'Dotazy',
    faq: [faq.cost, faq.guarantee, faq.tryFirst, faq.start],
    faqLink: 'Všechny dotazy',
    cta: 'Napište mi. *Řekněte mi, jakou práci chcete.*',
  },

  whatIDo: {
    title: 'Co dělám – Diana Harnyk',
    description: 'Čtyři kroky: analýza trhu, úprava životopisu, výběr vhodných pozic, rychlé žádosti a kontakt s HR. Každý dělám sama.',
    heading: 'Co *dělám*',
    lead: 'Čtyři kroky. Každý dělám sama.',
    labels: { do: 'Co dělám', give: 'Co mi dodáte', get: 'Co dostanete' },
    steps: [
      {
        title: 'Analýza trhu a uchazeče',
        do: 'Prostuduji český trh práce ve vašem oboru. Váš profil čtu očima zaměstnavatele.',
        give: 'Svůj současný životopis a pozici, kterou chcete.',
        get: 'Průběžný chat se mnou a podle potřeby i schůzky. Není to jednorázová služba.',
      },
      {
        title: 'Úprava životopisu',
        do: 'Upravím váš životopis tak, aby zaměstnavatelé během pár sekund viděli vaši hodnotu. Každou změnu vám vysvětlím.',
        give: 'Svůj životopis a fakta, která za ním stojí.',
        get: 'Upravený životopis v češtině, angličtině nebo ukrajinštině podle potřeby. Úpravy profilu na LinkedInu jsou v ceně.',
      },
      {
        title: 'Výběr vhodných pozic',
        do: 'Hledám pozice, které odpovídají vašemu profilu i trhu.',
        give: 'Své cíle, město a omezení.',
        get: 'Vhodné pozice, které spolu projdeme.',
      },
      {
        title: 'Rychlé žádosti a kontakt s HR',
        do: 'Žádosti odesílám rychle a jsem v kontaktu s HR odděleními.',
        give: '', // TODO: approval process
        get: 'Aktuální informace: celou dobu jsme v kontaktu v chatu.',
      },
    ],
    quote: 'Méně žádostí. *Zato lepších.*',
    timelineHeading: 'Co se *kdy* děje',
    timeline: [
      ['Začátek', 'První schůzka', 'Vaše cíle a jak služba funguje.'],
      ['Volitelné', 'Zkušební období', '2 týdny. Pokud v této době nedostanete pozvánku na pohovor, můžete skončit.'],
      ['Krok 1', 'Analýza', 'Záleží na vaší situaci.'],
      ['Kroky 2–3', 'Životopis a výběr pozic', 'Záleží na vaší situaci.'],
      ['Krok 4', 'Žádosti a kontakt s HR', 'Záleží na vaší situaci.'],
    ],
    cta: 'Máte dotaz ke své situaci? *Napište mi.*',
  },

  pricing: {
    title: 'Ceník – Diana Harnyk',
    description: 'Jeden balíček pro hledání práce. Jedna cena: 12 300 Kč, konečná. Zeptejte se na dvoutýdenní zkušební období.',
    heading: 'Jeden balíček. *Jedna cena.*',
    packageName: 'Balíček pro hledání práce',
    price: '12 300 Kč',
    finalPrice: 'Konečná cena.',
    includes: ['Analýza trhu a uchazeče', 'Úprava životopisu', 'Výběr vhodných pozic', 'Rychlé odesílání žádostí', 'Pravidelná komunikace s HR odděleními'],
    noOther: 'Žádné další balíčky.',
    whenYouPay: '', // TODO: when you pay
    testHeading: 'Chcete to *nejdřív zkusit?*',
    test: 'Můžete požádat o dvoutýdenní zkušební období. Pokud v této době nedostanete pozvánku na pohovor, můžete skončit. Pokud chcete pokračovat, přejdeme na celý balíček. Když budete pokračovat, poplatek za zkušební období se započítá do ceny 12 300 Kč.',
    startHeading: 'Jak *začít*',
    start: [
      ['Napíšete mi', 'Na LinkedInu nebo e-mailem.'],
      ['První schůzka', 'Určíme vaše cíle a já vám vysvětlím, jak služba funguje.'],
      ['Začnu pracovat', 'Začínám analýzou trhu a uchazeče.'],
    ],
    faqHeading: 'Dotazy *k ceně*',
    faq: [faq.finalPrice, faq.guarantee, faq.parts],
    cta: 'Chcete začít? *Napište mi.*',
  },

  about: {
    title: 'O mně – Diana Harnyk',
    description: 'Bc. Diana Harnyk, kariérní konzultantka a HR specialistka v Česku. Pracuji v češtině, angličtině a ukrajinštině.',
    role: 'Kariérní konzultantka a HR specialistka.',
    lead: 'Optimalizace životopisu a profilu na LinkedInu, příprava na pohovory. Z chaosu při hledání práce dělám jasnou strategii.',
    storyHeading: 'Můj *příběh*',
    // TODO: education and work experience, from Diana's LinkedIn profile
    story: [
      'Jsem kariérní konzultantka a HR specialistka. Pomáhám lidem najít další práci bez vyčerpání z dlouhého hledání.',
      'Než jsem začala pracovat pod vlastním jménem, spoluzaložila jsem projekt kariérního poradenství. Za klienty jsme přebírali nejnáročnější část hledání práce: průzkum trhu, kontrolu životopisu a první kontakt s náboráři.',
      'Tento přístup mi zůstal. Rozdíl je v tom, že teď spolupracujete přímo se mnou. Já se postarám o hledání a vy se můžete soustředit na pohovory a vlastní rozvoj.',
    ],
    helpHeading: 'S čím *pomáhám*',
    help: [
      ['Hledání práce převezmu já', 'Hledám pozice, odesílám žádosti a zajišťuji první kontakt s HR. Vy šetříte čas, energii i nervy.'],
      ['Silnější profil', 'Upravím váš životopis, motivační dopis a profil na LinkedInu pro ATS filtry i pro náboráře, který je čte.'],
      ['Pozice, které sedí', 'Vybírám volné pozice podle vašich dovedností a podle toho, co trh práce právě potřebuje.'],
      ['Příprava na pohovor', 'Na výběrové řízení se připravíme společně, včetně cvičných pohovorů a jasné zpětné vazby.'],
      ['Doporučení pro další rozvoj', 'Poradím, co rozvíjet, na základě skutečných reakcí z HR.'],
      ['Znalost trhu', 'Sleduji trendy v HR a změny na trhu práce.'],
    ],
    principlesHeading: 'Moje *zásady*',
    principles: [
      'Nejdřív prostuduji trh, až potom váš životopis.',
      'Váš životopis neposílám do prázdna. Posílám ho lidem.',
      'Jeden balíček. Každý krok dělám sama.',
    ],
    factsHeading: 'Fakta',
    facts: [
      ['Jméno', site.fullName],
      ['Profese', 'Kariérní konzultantka a HR specialistka'],
      ['IČO', site.ico],
      ['Adresa', site.address],
      ['Jazyky', 'Čeština, angličtina, ukrajinština'],
    ],
    followHeading: 'Sledujte moje příspěvky na *LinkedInu.*',
    cta: 'Podívejme se na *vaši situaci.*',
  },

  reviews: {
    title: 'Recenze – Diana Harnyk',
    description: 'Co říkají klienti o spolupráci s konzultantkou pro hledání práce v Česku.',
    heading: 'Co říkají *moji klienti*',
    cta: 'Chcete probrat svou situaci? *Napište mi.*',
  },

  faq: {
    title: 'Časté dotazy – Diana Harnyk',
    description: 'Cena, zkušební období, jazyky, délka a vrácení peněz: odpovědi o spolupráci při hledání práce.',
    heading: 'Dotazy a *odpovědi*',
    lead: 'Odpověď najdete vždy hned v první větě.',
    items: [
      faq.who, faq.cost, faq.included, faq.tryFirst, faq.noInterview, faq.guarantee, faq.alone,
      faq.duration, faq.languages, faq.industries, faq.cannotContinue, faq.start, faq.data,
    ],
    cta: 'Máte další dotaz? *Napište mi.*',
  },

  contact: {
    title: 'Kontakt – Diana Harnyk',
    description: 'Napište mi na LinkedInu nebo e-mailem. Uveďte svou současnou pozici, pozici, kterou chcete, a město.',
    heading: '*Napište mi.*',
    lead: 'Nejrychlejší je LinkedIn.',
    sendHeading: 'Co napsat',
    send: 'Uveďte svou současnou pozici, pozici, kterou chcete, a město.',
    businessHeading: 'Údaje o podnikání',
  },

  legal: {
    title: 'Právní informace – Diana Harnyk',
    description: 'Právní informace o provozovateli tohoto webu.',
    heading: 'Právní informace',
    rows: [
      ['Provozovatel', 'Bc. Diana Harnyk (podnikající fyzická osoba)'],
      ['IČO', site.ico],
      ['Adresa', `${site.address}, Česká republika`],
      ['Registrace', ''], // TODO: trade register entry, issuing office
      ['Kontakt', site.email],
      ['Obchodní podmínky', ''], // TODO: must describe the test-period condition and the 14-day withdrawal right
      ['Vrácení peněz', 'Pokud v práci nelze pokračovat, klient může požádat o vrácení peněz. Napište mi e-mail.'],
      ['Ochrana osobních údajů', '[Informace o ochraně osobních údajů](privacy)'],
      ['Řešení spotřebitelských sporů', ''], // TODO: open legal check L7
    ],
  },

  privacy: {
    title: 'Ochrana osobních údajů – Diana Harnyk',
    description: 'Jak Diana Harnyk používá vaše osobní údaje.',
    heading: 'Ochrana osobních údajů',
    lead: 'Vaše údaje používám jen k hledání práce pro vás.',
    rows: [
      ['Kdo vaše údaje zpracovává', `${site.fullName}, IČO ${site.ico}, ${site.address}.`],
      ['Jaké údaje a proč', 'Shromažďuji vaše kontaktní údaje, váš životopis a naše zprávy. Používám je jen k hledání práce pro vás. Třetím stranám je nepředávám.'],
      ['Cookies a analytika', ''], // TODO: analytics tool and cookie consent
      ['Vaše práva', ''], // TODO: privacy text
      ['Kontakt', site.email],
    ],
  },
};
