import './styles.css'
import heroImage from './assets/loimos-hero-sunset.png'
import saunaImage from './assets/loimos-sauna-interior.png'
import privateSaunaImage from './assets/loimos-sauna-private.png'
import campingImage from './assets/loimos-camp-night.png'
import celebrationImage from './assets/loimos-whole-celebration.png'
import pizzaImage from './assets/loimos-pizza-beer.png'
import waffleImage from './assets/loimos-snowmobile-waffle.png'
import musicImage from './assets/loimos-music-sand.png'
import galleryImage01 from './assets/loimos-gallery-01.png'
import galleryImage02 from './assets/loimos-gallery-02.png'
import galleryImage03 from './assets/loimos-gallery-03.png'
import galleryImage04 from './assets/loimos-gallery-04.png'
import galleryImage05 from './assets/loimos-gallery-05.png'
import galleryImage06 from './assets/loimos-gallery-06.png'
import galleryImage07 from './assets/loimos-gallery-07.png'
import logoImage from './assets/loimos-logo-vector.svg'

function logoLockup(cls = '', alt = '') {
  return `<span class="logo-lockup ${cls}"><img src="${logoImage}" alt="${alt}"></span>`
}
import siteMap from './assets/loimos-illustrated-map.png'
import yogaImage from './assets/loimos-yoga-sunset.png'
import sweetToothImage from './assets/loimos-sweet-tooth.png'

const app = document.querySelector('#app')

if (!app) throw new Error('The Loimos app mount is missing.')

const requestedLanguage = new URLSearchParams(location.search).get('lang')
const state = {
  language: requestedLanguage === 'en' ? 'en' : 'sv',
  welcomeSlide: 0,
  sauna: { date: '2027-02-14', calendarMonth: '2027-02-01', time: '10:00–12:00', type: 'shared', guests: 1, privateGuests: 1 },
  camping: { date: '2027-06-11', nights: 2, guests: 2, vehicle: '' },
  packageBooking: { dateOption: 0, packageId: 'reset' },
  privateInquiry: { name: '', email: '', phone: '', desiredDate: '', details: '' },
  wholeInquiry: { name: '', email: '', phone: '', desiredDate: '', details: '' },
  contact: { name: '', firstName: '', lastName: '', email: '', phone: '', message: '' },
  inquirySent: false,
  inquiryTopic: null,
  admin: { search: '', status: 'all' },
}

const welcomePhotos = [
  { src: galleryImage01, sv: 'Besökare på en terrass vid ett rött kafé nära havet', en: 'Visitors on a terrace beside a red seaside café' },
  { src: galleryImage02, sv: 'Människor samlade runt bord i en paviljong', en: 'People gathered around tables in a pavilion' },
  { src: galleryImage03, sv: 'Grönskande område med en liten bro och parkering', en: 'A green area with a small bridge and parking' },
  { src: galleryImage04, sv: 'Uteservering med bord intill en röd byggnad', en: 'Outdoor tables beside a red building' },
  { src: galleryImage05, sv: 'En liten vagn med servering vid en landsväg', en: 'A small refreshments cart beside a country road' },
  { src: galleryImage06, sv: 'Solnedgång över havet och en klippig strand', en: 'Sunset over the sea and a rocky shore' },
  { src: galleryImage07, sv: 'Ett mörkt fyrtorn vid havet', en: 'A dark lighthouse by the sea' },
]

const SAUNA_TIMES = ['10:00–12:00', '13:00–15:00', '16:00–18:00']
const SAUNA_DEMO_AVAILABILITY = {
  '2027-02-14': { '10:00–12:00': 3, '13:00–15:00': 1, '16:00–18:00': 0 },
  '2027-02-21': { '10:00–12:00': 0, '13:00–15:00': 0, '16:00–18:00': 0 },
  '2027-02-28': { '10:00–12:00': 0, '13:00–15:00': 2, '16:00–18:00': 4 },
}
const CAMPING_DEMO_AVAILABILITY = {
  '2027-06-11': 3,
  '2027-06-18': 0,
  '2027-06-25': 1,
}
const PACKAGE_DEMO_AVAILABILITY = {
  0: { reset: 3, 'sweet-tooth': 2, 'romantic-getaway': 1, 'party-at-noon': 1 },
  1: { reset: 0, 'sweet-tooth': 0, 'romantic-getaway': 0, 'party-at-noon': 0 },
  2: { reset: 0, 'sweet-tooth': 1, 'romantic-getaway': 2, 'party-at-noon': 4 },
}

const copy = {
  sv: {
    navSauna: 'Bastun',
    navExplore: 'Utforska',
    navPackages: 'Paket',
    navEvents: 'Event',
    navContact: 'Kontakt',
    language: 'EN',
    languageLabel: 'Switch to English',
    heroEyebrow: 'LOIMOS · HOLMÖN',
    heroTitle: 'En plats att mötas på Holmön',
    heroText: 'Bastu, natur, mat och upplevelser. En plats för gemenskap, återhämtning och nya minnen vid havet.',
    heroBookSauna: 'Boka bastu',
    bookSauna: 'Boka bastu',
    discover: 'Upptäck Loimos',
    welcomeEyebrow: 'VÄLKOMMEN TILL LOIMOS',
    welcomeTitle: 'Mer än bara en plats.',
    welcomeFirst: 'På Holmön, mitt i Kvarkens skärgård utanför Umeå, växer Loimos Bastuträdgård fram – en mötesplats där människor, natur och upplevelser får ta plats. Här kan du samla vänner, umgås med familjen eller ta med kollegorna för dagar fyllda av gemenskap, god mat och nya upplevelser.',
    welcomeSecond: 'Från vedeldad bastu och uppfriskande dopp till matlagning över öppen eld och upptäcktsfärder i naturen. På Loimos finns utrymme att både varva ner, umgås och upptäcka något nytt.',
    welcomeGalleryLabel: 'Bilder från Loimos',
    welcomeGalleryPrevious: 'Föregående bild',
    welcomeGalleryNext: 'Nästa bild',
    welcomeGalleryPosition: 'Bild',
    welcomeGalleryOf: 'av',
    saunaTitle: 'Boka bastun',
    saunaIntro: 'Oavsett om du vill dela bastuupplevelsen med andra eller njuta av en stund helt för dig själv finns det möjlighet att boka bastun på Loimos.',
    saunaSharedTitle: 'Boka en plats',
    saunaSharedDescription: 'Basta tillsammans med andra och njut av en stund av värme, avkoppling och gemenskap.',
    saunaPrivateTitle: 'Boka hela bastun',
    saunaPrivateDescription: 'Njut av bastun helt privat tillsammans med familj, vänner eller ditt eget sällskap.',
    saunaPrivateAction: 'Boka privat',
    saunaText: 'Välj gemensam plats eller boka hela bastun för ditt sällskap.',
    sharedPlace: 'Gemensam plats',
    privateSauna: 'Hela bastun privat',
    sharedSaunaLine: 'Gemensam plats',
    privateSaunaLine: 'Hela bastun privat · pris på förfrågan',
    chooseTime: 'Välj datum & tid',
    exploreTitle: 'UTFORSKA LOIMOS',
    exploreText: 'Upptäck platser och upplevelser på Loimos.',
    placeSauna: 'Bastun',
    placeBeach: 'Stranden / havet',
    placeKitchen: 'Utekök',
    placeDance: 'Paviljongen',
    placeYoga: 'Yogastudion',
    placeLodge: 'Logen',
    placeHouse: 'Gårdshuset',
    placeCamp: 'Campingplatsen',
    mapAlt: 'Illustrerad karta över Loimos med camping, bastu, loge, paviljong, trädgård och parkering.',
    packagesTitle: 'UPPLEVELSEPAKET',
    packagesText: 'Se detaljer och välj ett exempeldatum. Tillgänglighet bekräftas separat.',
    reset: 'Reset',
    resetText: 'Ett dygn av natur, focusing somatics, bastu och vegetarisk middag.',
    resetPrice: '2400:-',
    sweetTooth: 'Söt Tand',
    sweetText: 'En heldag med fyra smakstopp, picknick, cykel och middag vid Loimos.',
    sweetPrice: '580:-',
    viewPackage: 'Läs om paketet',
    openPackage: 'Se',
    packageOfferOne: 'Romantisk getaway',
    packageOfferTwo: 'Kalaset mitt på dan',
    campingTitle: 'CAMPING',
    campingText: 'En egen bokningsbar del av Loimos nära havet och naturen.',
    campingInfo: 'Välj exempeldatum. Praktiska villkor och platstillgång bekräftas separat.',
    campingPrice: 'Pris: varierar',
    chooseDate: 'Välj datum',
    eventsTitle: 'EVENT',
    eventsText: 'Exempel på evenemang · datum enligt kalender',
    eventPizza: 'Pizza & bärs',
    eventWaffle: 'Skotervåffel café',
    eventPizzaImageAlt: 'Illustration av en vedeldad pizzaugn, pizza och två öl',
    eventWaffleImageAlt: 'Illustration av en snöskoter, våfflor och en varm dryck',
    eventMusic: 'Musik på sanden',
    eventMusicImageAlt: 'Illustration av en gitarr, filt, tamburin och lykta på stranden',
    eventDetails: 'Eventinformation och pris publiceras inför valt datum',
    eventMusicDetails: 'Program och pris publiceras inför valt datum',
    eventDateLabel: 'DATUM ENLIGT KALENDER',
    eventSeeDates: 'Se datum',
    allEvents: 'Visa eventkalender',
    wholeTitle: 'HELA LOIMOS',
    wholeText: 'För bröllop, jubileum, företag och retreat vid havet.',
    wholeBookingHeading: 'Boka hela Loimos',
    wholeBookingText: 'Planerar du bröllop, fest, retreat eller företagsevent? Kontakta oss för att boka hela Loimos och berätta om era önskemål.',
    wholeBookingImageAlt: 'Festdukning i en skogsglänta med ljusslingor och en skylt om att boka hela Loimos.',
    wholeInquiryText: 'Skicka intresseanmälan med önskat datum, gruppstorlek och önskemål.',
    wholeInquiry: 'Intresseanmälan',
    wholeBookingCta: 'Skicka intresseanmälan',
    mapHeading: 'Karta över Loimos',
    privateCaption: 'BILD · Privata vistelser',
    wholeOfferOne: 'Företagsdag · Så Mycket Bättre',
    wholeOfferTwo: 'Aktiviteter & boende',
    venuesTitle: 'Lokaler och boende',
    venuesNote: 'Priser enligt Loimos uppgifter. Tillgänglighet och slutligt pris bekräftas av Jennie – ingen live-bokning är ansluten.',
    venues: [
      { name: 'Yoga- och dansstudio', detail: 'Upp till 25 personer · braskamin och havsfönster', prices: ['350 kr/timme', '1 200 kr/heldag'], note: 'Ved och uppvärmning tillkommer.' },
      { name: 'Logen', detail: 'Bar, scen och projektor · cirka 40 personer', prices: ['450 kr/timme', '1 500 kr/heldag', '2 500 kr/dygn'], note: 'Dygnspriset inkluderar övervåning med sovplatser.' },
      { name: 'Restaurangkök', detail: 'Kök med terrass för cirka 50 personer', prices: ['450 kr/timme', '1 500 kr/dygn'], note: 'Inklusive el. Terrassen ingår tillsammans med studio eller kök.' },
      { name: 'Lägenhet', detail: 'Två sovrum · sex sängar · dusch, toalett och kokvrå', prices: ['2 250 kr hela lägenheten', '750 kr/rum med två bäddar'], note: '' },
      { name: 'Tältplats', detail: 'Nära stranden och servicehuset', prices: ['150 kr/person/dygn'], note: '' },
    ],
    sendInquiry: 'Skicka en förfrågan',
    contactEyebrow: 'KONTAKT',
    contactTitle: 'Vi hör gärna från dig',
    contactText: 'Fråga om bastun, camping eller en vistelse på hela Loimos.',
    name: 'Namn',
    firstName: 'Förnamn',
    lastName: 'Efternamn',
    email: 'E-postadress',
    phone: 'Telefonnummer',
    message: 'Meddelande eller önskemål',
    messageOptional: 'Valfritt',
    sendMessage: 'Skicka meddelande',
    localOnly: 'Formuläret sparas inte och skickar ingen förfrågan.',
    inquiryDone: 'Din förfrågan har inte skickats eller sparats.',
    footerLine: 'Kontakt · Hitta hit · Praktisk information',
    footerAdmin: 'Logga in för admin',
    footerLocation: 'Jennie · Holmön · Sverige',
    groupSize: 'Välj storlek på sällskapet',
    booking: 'Bokning',
    step: 'Steg',
    of: 'av',
    dateAndTime: 'Välj datum och tid',
    dateAndTimeHelp: 'Välj dag, tid, bokningstyp och antal gäster.',
    privateSaunaExclusive: 'Hela bastun exklusivt för ditt sällskap',
    privateSaunaHelp: 'Du bokar hela bastun exklusivt för ditt sällskap. Välj ett exempeldatum, tid och antal gäster.',
    privateSaunaAvailabilityNotice: 'Datumen och tiderna är exempel. Tillgänglighet för privat bokning är inte kontrollerad.',
    privateSampleDate: 'Valbart exempeldatum',
    privateSampleTime: 'Valbar exempeltid',
    privateSampleUnavailable: 'Ej valbart i exemplet',
    privateGuestOne: '1 gäst',
    privateGuestMany: '{count} gäster',
    selectDate: 'VÄLJ DATUM',
    selectTime: 'VÄLJ TID',
    availabilityPrototypeNotice: 'Exempeltillgänglighet – inga datum eller platser är live.',
    onePlaceLeft: '1 plats kvar',
    placesLeft: '{count} platser kvar',
    fullyBooked: 'Fullbokat',
    noSampleAvailability: 'Ingen exempeltillgänglighet',
    noAvailabilityForDate: 'Välj ett datum med exempeltillgänglighet för att fortsätta.',
    bookingType: 'BOKNINGSTYP',
    guests: 'ANTAL GÄSTER',
    perPerson: '250 kr per person',
    priceOnRequest: 'Pris på förfrågan',
    continue: 'Fortsätt till uppgifter',
    yourDetails: 'Dina uppgifter',
    detailsHelp: 'Ange kontaktuppgifter för bokningen.',
    yourBooking: 'DIN BOKNING',
    reviewBooking: 'Granska bokningen',
    reviewHelp: 'Kontrollera uppgifterna innan du bekräftar.',
    total: 'Totalt',
    payOnSite: 'Betalning sker på plats. Ingen betalning tas emot här.',
    confirmBooking: 'Bekräfta bokning',
    changeDetails: 'Ändra uppgifter',
    back: 'Tillbaka',
    backToHome: 'Till startsidan',
    bookingDone: 'Dina val visas här',
    bookingDoneHelp: 'Ingen bokning eller betalning har skickats.',
    sauna: 'Bastu',
    camping: 'Camping',
    nights: 'Nätter',
    inquiry: 'Förfrågan',
    chooseNights: 'Välj antal nätter',
    chooseGuests: 'Antal gäster',
    sendBookingRequest: 'Skicka bokningsförfrågan',
    campingDone: 'Dina val visas här',
    campingDoneHelp: 'Ingen förfrågan har skickats. Ingen kalender eller bokningstjänst är ansluten.',
    arrivalDate: 'Ankomstdag',
    departureDate: 'Avresedag',
    campingBookingTitle: 'Boka camping',
    campingBookingHelp: 'Välj ankomst, avresa och antal personer.',
    people: 'Antal personer',
    vehicleType: 'Tält / husbil / övrigt',
    campingSummary: 'DIN CAMPINGBOKNING',
    priceEstimate: 'Pris bekräftas separat',
    availability: 'Tillgänglighet',
    oneCampingPlaceLeft: '1 campingplats kvar',
    campingPlacesLeft: '{count} campingplatser kvar',
    packageDateTitle: 'Välj paketdatum',
    packageDateHelp: 'Välj ett exempeldatum. Alternativen visar inte verklig tillgänglighet och är inte kopplade till någon kalender.',
    packageDateContinue: 'Fortsätt till paketval',
    choosePackageDate: 'Välj paketdatum',
    packageFlow: 'Paket',
    privateFlow: 'Hela Loimos',
    packageSelectTitle: 'Välj ett paket',
    packageSelectHelp: 'Välj ett erbjudande att gå vidare med för det valda datumet.',
    packageContinue: 'Fortsätt till förfrågan',
    packageDateHome: 'Till startsidan',
    packageChosen: 'Valt paket',
    packageOption: 'Datum enligt kalender',
    onePackageOfferAvailable: '1 paketerbjudande med platser kvar',
    packageOffersAvailable: '{count} paketerbjudanden med platser kvar',
    packageContactTopic: 'Paketförfrågan',
    romanticGetaway: 'Romantisk getaway',
    romanticText: 'Privat bastu, övernattning, picknick, cyklar, bubbel och middag.',
    romanticPrice: '4250:- för två',
    partyAtNoon: 'Kalaset mitt på dan',
    partyText: 'Bastubad, guidad tur, pizza, ölprovning och DJ.',
    partyPrice: '420:-/person utan provning · 820:-/person med provning',
    privateInquiryTitle: 'Skicka en intresseanmälan',
    privateInquiryHelp: 'Formuläret skickar ingen förfrågan och gör ingen bokning.',
    preferredDate: 'Önskat datum och flexibilitet',
    peopleAndRequests: 'Antal gäster och önskemål',
    privateBookingTitle: 'Boka hela Loimos',
    privateBookingInfo: 'Ange önskat datum, antal gäster och önskemål för att se en sammanfattning.',
    privateRequestDone: 'Din sammanfattning',
    privateRequestDoneHelp: 'Uppgifterna visas endast här och har inte skickats.',
    requestReceived: 'Sammanfattning',
    requestSummarySent: 'Ingen e-post eller förfrågan har skickats.',
    submitPrivateInquiry: 'Skicka intresseanmälan',
    notSpecified: 'Ej angivet',
    prototypeDateLabel: 'Datumalternativ',
    packageDetails: 'Upplevelsepaket',
    packageNotFound: 'Paketet kunde inte hittas.',
    bookPackage: 'Fråga om paketet',
    eventsPageTitle: 'Event på Loimos',
    eventsPageHelp: 'Exempel på evenemang. Datum och platstillgång bekräftas separat.',
    adminTitle: 'Bokningsöversikt',
    adminHelp: 'Exempeldata för att prova arrangörsvyn.',
    bookingList: 'Bokningar',
    details: 'Visa bokning',
    bookingNumber: 'Bokning',
    seats: 'Platser',
    noEmail: 'Ingen e-postadress',
    demoData: 'Demodata · ingen riktig bokning',
  },
  en: {
    navSauna: 'Sauna',
    navExplore: 'Explore',
    navPackages: 'Packages',
    navEvents: 'Events',
    navContact: 'Contact',
    language: 'SV',
    languageLabel: 'Byt till svenska',
    heroEyebrow: 'LOIMOS · HOLMÖN',
    heroTitle: 'A place to come together on Holmön',
    heroText: 'Sauna, nature, food and experiences. A place for connection, restoration and new memories by the sea.',
    heroBookSauna: 'Book a sauna',
    bookSauna: 'Book the sauna',
    discover: 'Discover Loimos',
    welcomeEyebrow: 'WELCOME TO LOIMOS',
    welcomeTitle: 'More than just a place.',
    welcomeFirst: 'On Holmön, in the heart of the Kvarken archipelago off Umeå, Loimos Sauna Garden is taking shape – a meeting place where people, nature and experiences can thrive. Gather your friends, spend time with family or bring your colleagues for days filled with togetherness, good food and new experiences.',
    welcomeSecond: 'From wood-fired sauna sessions and refreshing dips to cooking over an open fire and exploring nature, Loimos offers space to unwind, spend time together and discover something new.',
    welcomeGalleryLabel: 'Photos of Loimos',
    welcomeGalleryPrevious: 'Previous photo',
    welcomeGalleryNext: 'Next photo',
    welcomeGalleryPosition: 'Photo',
    welcomeGalleryOf: 'of',
    saunaTitle: 'Book the sauna',
    saunaIntro: 'Whether you want to share the sauna experience with others or enjoy a moment to yourself, you can book the sauna at Loimos.',
    saunaSharedTitle: 'Book a place',
    saunaSharedDescription: 'Enjoy the sauna with others and share a moment of warmth, relaxation and togetherness.',
    saunaPrivateTitle: 'Book the whole sauna',
    saunaPrivateDescription: 'Enjoy the sauna in private with family, friends or your own group.',
    saunaPrivateAction: 'Book privately',
    saunaText: 'Choose a shared session or book the whole sauna for your group.',
    sharedPlace: 'Shared spot',
    privateSauna: 'Private sauna',
    sharedSaunaLine: 'Shared session',
    privateSaunaLine: 'Private sauna · price on request',
    chooseTime: 'Choose a date & time',
    exploreTitle: 'EXPLORE LOIMOS',
    exploreText: 'Discover places and experiences at Loimos.',
    placeSauna: 'The sauna',
    placeBeach: 'Beach / sea',
    placeKitchen: 'Outdoor kitchen',
    placeDance: 'Pavilion',
    placeYoga: 'Yoga studio',
    placeLodge: 'The Lodge',
    placeHouse: 'Farmhouse',
    placeCamp: 'Camping',
    mapAlt: 'Illustrated map of Loimos showing camping, sauna, lodge, pavilion, garden and parking.',
    packagesTitle: 'EXPERIENCE PACKAGES',
    packagesText: 'See details and choose a sample date. Availability is confirmed separately.',
    reset: 'Reset',
    resetText: 'A day of nature, focusing somatics, sauna and vegetarian dinner.',
    resetPrice: '2400:-',
    sweetTooth: 'Sweet Tooth',
    sweetText: 'A full day of four tasting stops, a picnic, bicycle and dinner at Loimos.',
    sweetPrice: '580:-',
    viewPackage: 'Explore the package',
    openPackage: 'View',
    packageOfferOne: 'Romantic getaway',
    packageOfferTwo: 'Party in the middle of the day',
    campingTitle: 'CAMPING',
    campingText: 'A separate, bookable Loimos stay close to sea and nature.',
    campingInfo: 'Select sample dates. Practical details and availability are confirmed separately.',
    campingPrice: 'Price: varies',
    chooseDate: 'Choose dates',
    eventsTitle: 'EVENTS',
    eventsText: 'Example events · dates according to calendar',
    eventPizza: 'Pizza & beer',
    eventWaffle: 'Skoter waffle café',
    eventPizzaImageAlt: 'Illustration of a wood-fired pizza oven, pizza and two beers',
    eventWaffleImageAlt: 'Illustration of a snowmobile, waffles and a hot drink',
    eventMusic: 'Music on the sand',
    eventMusicImageAlt: 'Illustration of a guitar, blanket, tambourine and lantern on the beach',
    eventDetails: 'Event information and price published for each date',
    eventMusicDetails: 'Programme and price published for each date',
    eventDateLabel: 'DATE PER CALENDAR',
    eventSeeDates: 'See dates',
    allEvents: 'View event calendar',
    wholeTitle: 'ALL OF LOIMOS',
    wholeText: 'For weddings, jubilees, company events and retreats by the sea.',
    wholeBookingHeading: 'Book all of Loimos',
    wholeBookingText: 'Planning a wedding, celebration, retreat or company event? Contact us to enquire about booking all of Loimos and tell us what you have in mind.',
    wholeBookingImageAlt: 'A celebration table in a woodland clearing with string lights and a Swedish sign about booking all of Loimos.',
    wholeInquiryText: 'Send an enquiry with preferred date, group size and requirements.',
    wholeInquiry: 'Send an enquiry',
    wholeBookingCta: 'Send an enquiry',
    mapHeading: 'Map of Loimos',
    privateCaption: 'IMAGE · Private events',
    wholeOfferOne: 'Company day · So Much Better',
    wholeOfferTwo: 'Activities & stay',
    venuesTitle: 'Venues and accommodation',
    venuesNote: 'Prices as provided by Loimos. Availability and final price are confirmed by Jennie – live booking is not connected.',
    venues: [
      { name: 'Yoga and dance studio', detail: 'Up to 25 people · wood stove and sea-view windows', prices: ['SEK 350/hour', 'SEK 1,200/full day'], note: 'Firewood and heating are charged separately.' },
      { name: 'The Lodge', detail: 'Bar, stage and projector · about 40 people', prices: ['SEK 450/hour', 'SEK 1,500/full day', 'SEK 2,500/24 hours'], note: 'The 24-hour price includes the upper floor with sleeping places.' },
      { name: 'Restaurant kitchen', detail: 'Kitchen with a terrace for about 50 people', prices: ['SEK 450/hour', 'SEK 1,500/24 hours'], note: 'Electricity included. The terrace is included with the studio or kitchen.' },
      { name: 'Apartment', detail: 'Two bedrooms · six beds · shower, toilet and kitchenette', prices: ['SEK 2,250 whole apartment', 'SEK 750/room with two beds'], note: '' },
      { name: 'Tent pitch', detail: 'Close to the beach and service building', prices: ['SEK 150/person/night'], note: '' },
    ],
    sendInquiry: 'Send an enquiry',
    contactEyebrow: 'CONTACT',
    contactTitle: 'We would love to hear from you',
    contactText: 'Ask us about the sauna, camping or a stay at all of Loimos.',
    name: 'Name',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email address',
    phone: 'Phone number',
    message: 'Message or request',
    messageOptional: 'Optional',
    sendMessage: 'Send message',
    localOnly: 'This form is not stored or sent.',
    inquiryDone: 'Your enquiry has not been sent or saved.',
    footerLine: 'Contact · Directions · Practical information',
    footerAdmin: 'Admin login',
    footerLocation: 'Jennie · Holmön · Sweden',
    groupSize: 'Choose your group size',
    booking: 'Booking',
    step: 'Step',
    of: 'of',
    dateAndTime: 'Choose a date and time',
    dateAndTimeHelp: 'Choose a day, time, booking type and number of guests.',
    privateSaunaExclusive: 'The whole sauna exclusively for your group',
    privateSaunaHelp: 'You are booking the entire sauna exclusively for your group. Choose a sample date, time and number of guests.',
    privateSaunaAvailabilityNotice: 'Dates and times are examples. Availability for private bookings has not been checked.',
    privateSampleDate: 'Selectable sample date',
    privateSampleTime: 'Selectable sample time',
    privateSampleUnavailable: 'Not selectable in this example',
    privateGuestOne: '1 guest',
    privateGuestMany: '{count} guests',
    selectDate: 'CHOOSE A DATE',
    selectTime: 'CHOOSE A TIME',
    availabilityPrototypeNotice: 'Sample availability only — no dates or places are live.',
    onePlaceLeft: '1 place left',
    placesLeft: '{count} places left',
    fullyBooked: 'Fully booked',
    noSampleAvailability: 'No sample availability',
    noAvailabilityForDate: 'Choose a date with sample availability to continue.',
    bookingType: 'BOOKING TYPE',
    guests: 'NUMBER OF GUESTS',
    perPerson: 'SEK 250 per person',
    priceOnRequest: 'Price on request',
    continue: 'Continue to your details',
    yourDetails: 'Your details',
    detailsHelp: 'Add contact details for the booking.',
    yourBooking: 'YOUR BOOKING',
    reviewBooking: 'Review your booking',
    reviewHelp: 'Check the details before confirming.',
    total: 'Total',
    payOnSite: 'Payment is made on site. No payment is taken here.',
    confirmBooking: 'Confirm booking',
    changeDetails: 'Edit details',
    back: 'Back',
    backToHome: 'Back to the home page',
    bookingDone: 'Your selections are shown here',
    bookingDoneHelp: 'No booking or payment has been sent.',
    sauna: 'Sauna',
    camping: 'Camping',
    nights: 'Nights',
    inquiry: 'Enquiry',
    chooseNights: 'Choose number of nights',
    chooseGuests: 'Number of guests',
    sendBookingRequest: 'Send booking enquiry',
    campingDone: 'Your selections are shown here',
    campingDoneHelp: 'No enquiry has been sent. No calendar or booking service is connected.',
    arrivalDate: 'Arrival date',
    departureDate: 'Departure date',
    campingBookingTitle: 'Book camping',
    campingBookingHelp: 'Choose your arrival, departure and number of people.',
    people: 'Number of people',
    vehicleType: 'Tent / campervan / other',
    campingSummary: 'YOUR CAMPING BOOKING',
    priceEstimate: 'Price confirmed separately',
    availability: 'Availability',
    oneCampingPlaceLeft: '1 camping pitch left',
    campingPlacesLeft: '{count} camping pitches left',
    packageDateTitle: 'Choose a package date',
    packageDateHelp: 'Choose a sample date. These options do not show real availability and are not connected to a calendar.',
    packageDateContinue: 'Continue to package list',
    choosePackageDate: 'Choose a package date',
    packageFlow: 'Package',
    privateFlow: 'All of Loimos',
    packageSelectTitle: 'Choose a package',
    packageSelectHelp: 'Choose an offer to continue with for your selected date.',
    packageContinue: 'Continue to enquiry',
    packageDateHome: 'Back to home',
    packageChosen: 'Selected package',
    packageOption: 'Date per calendar',
    onePackageOfferAvailable: '1 package offer with places left',
    packageOffersAvailable: '{count} package offers with places left',
    packageContactTopic: 'Package enquiry',
    romanticGetaway: 'Romantic getaway',
    romanticText: 'Private sauna, overnight stay, picnic, bicycles, sparkling wine and dinner.',
    romanticPrice: 'SEK 4,250 for two',
    partyAtNoon: 'Party in the middle of the day',
    partyText: 'Sauna, guided tour, pizza, beer tasting and DJ.',
    partyPrice: 'SEK 420/person without tasting · SEK 820/person with tasting',
    privateInquiryTitle: 'Send an enquiry',
    privateInquiryHelp: 'This form does not send an enquiry or make a booking.',
    preferredDate: 'Preferred date and flexibility',
    peopleAndRequests: 'Number of guests and requests',
    privateBookingTitle: 'Book all of Loimos',
    privateBookingInfo: 'Enter a preferred date, group size and requirements to see a summary.',
    privateRequestDone: 'Your summary',
    privateRequestDoneHelp: 'Your details are only shown here and have not been sent.',
    requestReceived: 'Summary',
    requestSummarySent: 'No email or enquiry has been sent.',
    submitPrivateInquiry: 'Send enquiry',
    notSpecified: 'Not specified',
    prototypeDateLabel: 'Date option',
    packageDetails: 'Experience package',
    packageNotFound: 'That package could not be found.',
    bookPackage: 'Ask about this package',
    eventsPageTitle: 'Events at Loimos',
    eventsPageHelp: 'Example events. Dates and availability are confirmed separately.',
    adminTitle: 'Booking overview',
    adminHelp: 'Example data to explore the host view.',
    bookingList: 'Bookings',
    details: 'View booking',
    bookingNumber: 'Booking',
    seats: 'Places',
    noEmail: 'No email address',
    demoData: 'Demo data · no real booking',
  },
}

const t = (key) => copy[state.language][key]
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character])

function localizedPath(path) {
  const url = new URL(path, location.origin)
  url.searchParams.set('lang', state.language)
  return `${url.pathname}${url.search}${url.hash}`
}

function navigate(path) {
  const url = new URL(path, location.origin)
  const language = url.searchParams.get('lang')
  if (language === 'sv' || language === 'en') state.language = language
  else url.searchParams.set('lang', state.language)
  history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
  render()
  if (url.hash) {
    requestAnimationFrame(() => document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' }))
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
}

function link(label, path, className = '') {
  return `<a class="${className}" href="${localizedPath(path)}" data-route>${label}</a>`
}

function header(home = false) {
  const onHome = location.pathname === '/' || location.pathname === ''
  const sectionLink = (id, label) => {
    const href = onHome ? `#${id}` : localizedPath(`/#${id}`)
    const handler = onHome ? '' : ' data-route'
    return `<a href="${href}"${handler}>${label}</a>`
  }

  return `<a class="skip-link" href="#main">${state.language === 'sv' ? 'Hoppa till innehåll' : 'Skip to content'}</a>
    <header class="site-header${home ? ' home-site-header' : ''}">
      ${home ? '<div class="header-inner">' : ''}
      <a class="wordmark" href="${localizedPath('/')}" data-route aria-label="Loimos, ${state.language === 'sv' ? 'startsida' : 'home'}">${logoLockup()}</a>
      <nav class="main-nav" aria-label="${state.language === 'sv' ? 'Huvudmeny' : 'Main navigation'}">
        ${sectionLink('sauna', t('navSauna'))}
        <a href="${localizedPath('/experiences')}" data-route>${state.language === 'sv' ? 'Upplevelser' : 'Experiences'}</a>
        ${sectionLink('packages', t('navPackages'))}
        ${sectionLink('events', t('navEvents'))}
        ${sectionLink('contact', t('navContact'))}
      </nav>
      <button class="language-toggle" type="button" data-action="toggle-language" aria-label="${t('languageLabel')}">${t('language')}</button>
      ${home ? '</div>' : ''}
    </header>`
}

function footer(home = false) {
  if (home) {
    return `<footer id="contact" class="site-footer home-footer">
      ${logoLockup('footer-logo', 'Loimos')}
      <p class="footer-line">${t('footerLine')}</p>
      <p class="footer-location">${t('footerLocation')}</p>
      ${link(t('footerAdmin'), '/admin/login', 'footer-admin')}
    </footer>`
  }

  return `<footer class="site-footer">
    <div><a class="wordmark footer-wordmark" href="${localizedPath('/')}" data-route>loimos</a><p>${t('footerLine')}</p></div>
    <div class="footer-links">
      ${link(t('navContact'), '/#contact')}
    </div>
    <span class="footer-location">${t('footerLocation')}</span>
  </footer>`
}

function mapHotspot(label, destination, position) {
  return `<a class="map-hotspot ${position}" href="${localizedPath(destination)}" data-route aria-label="${escapeHTML(label)}"></a>`
}

function englishMapLabels() {
  const labels = [
    [454, 212, 130, 41, 'Tent pitch'], [314, 375, 120, 40, 'Fire pit'],
    [1112, 286, 145, 42, 'Garden'], [878, 375, 160, 42, 'Pavilion'],
    [966, 483, 170, 39, 'Farm shop'], [1145, 496, 98, 40, 'Sauna'],
    [1058, 719, 162, 44, 'Parking'],
  ]
  return `<svg class="map-translations" viewBox="0 0 1509 1006" aria-hidden="true" focusable="false">${labels.map(([x, y, width, height, text]) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="20"/><text x="${x + width / 2}" y="${y + height / 2}" text-anchor="middle" dominant-baseline="central">${text}</text>`
  ).join('')}</svg>`
}

function renderHome() {
  const mapPlaces = [
    [t('placeCamp'), '/booking/camping?step=1'],
    [t('placeSauna'), '/booking/sauna?step=1'],
    [t('placeLodge'), '/#events'],
    [t('placeDance'), '/contact?topic=whole-loimos'],
    [state.language === 'sv' ? 'Trädgård' : 'Garden', '/#explore'],
    [state.language === 'sv' ? 'Parkering' : 'Parking', '/#contact'],
    [t('placeBeach'), '/#explore'],
    [t('placeKitchen'), '/#events'],
    [t('placeYoga'), '/#explore'],
    [t('placeHouse'), '/#contact'],
  ]
  app.innerHTML = `<div class="home-page">${header(true)}
    <main id="main">
      <section class="hero" aria-labelledby="hero-title">
        <img class="hero-photo" src="${heroImage}" alt="">
        <div class="hero-shade"></div>
        <div class="hero-content">
          <h1 id="hero-title">${t('heroTitle')}</h1>
          <svg class="hero-sun" viewBox="0 0 220 80" fill="none" aria-hidden="true" focusable="false">
            <g stroke="#F5F0E6" stroke-width="1.5" stroke-linecap="round">
              <path d="M93.75 40.75C93.75 19.75 125.75 19.75 125.75 40.75" />
              <path d="M109.75 13.75V18.75M89.75 19.75L92.75 23.75M129.75 19.75L126.75 23.75M79.75 32.75L84.75 34.75M139.75 32.75L134.75 34.75" />
              <path d="M54.75 45.25C64.75 39.25 74.75 39.25 84.75 45.25C94.75 51.25 104.75 51.25 114.75 45.25C124.75 39.25 134.75 39.25 144.75 45.25C154.75 51.25 158.75 49.25 164.75 45.25" />
              <path d="M62.75 58.25C72.75 52.25 82.75 52.25 92.75 58.25C102.75 64.25 112.75 64.25 122.75 58.25C132.75 52.25 142.75 52.25 156.75 58.25" />
            </g>
          </svg>
          <p class="hero-description">${t('heroText')}</p>
          <div class="hero-actions">
            ${link(t('heroBookSauna'), '/booking/sauna?step=1', 'button hero-cta')}
            ${link(state.language === 'sv' ? 'Se upplevelser &amp; paket' : 'Explore experiences &amp; packages', '/experiences', 'button hero-cta')}
          </div>
        </div>
        <div class="hero-birds" aria-hidden="true">${[1, 2, 3].map((n) => `<svg class="hero-bird hero-bird--${n}" viewBox="0 0 40 20" focusable="false"><path d="M2 12 Q10 2 20 12 Q30 2 38 12" /></svg>`).join('')}</div>
      </section>

      <div class="home-shell">
        <div class="hero-discover-row"><a href="#welcome"><span aria-hidden="true">↓</span>${t('discover')}</a></div>

        <section class="section welcome-section" id="welcome">
          <div class="welcome-copy">
            <p class="eyebrow">${t('welcomeEyebrow')}</p>
            <h2>${t('welcomeTitle')}</h2>
            <p>${t('welcomeFirst')}</p>
            <p>${t('welcomeSecond')}</p>
          </div>
          <div class="welcome-gallery" role="region" aria-label="${t('welcomeGalleryLabel')}">
            <img class="welcome-gallery-image" src="${welcomePhotos[state.welcomeSlide].src}" alt="${escapeHTML(welcomePhotos[state.welcomeSlide][state.language])}" loading="lazy" decoding="async">
            <div class="welcome-gallery-controls">
              <button type="button" data-gallery-step="-1" aria-label="${t('welcomeGalleryPrevious')}"><span aria-hidden="true">←</span></button>
              <span class="welcome-gallery-position" aria-live="polite" aria-atomic="true">${t('welcomeGalleryPosition')} ${state.welcomeSlide + 1} ${t('welcomeGalleryOf')} ${welcomePhotos.length}</span>
              <button type="button" data-gallery-step="1" aria-label="${t('welcomeGalleryNext')}"><span aria-hidden="true">→</span></button>
            </div>
          </div>
        </section>

        <section class="section sauna-section" id="sauna">
          <h2>${t('saunaTitle')}</h2>
          <p class="sauna-intro">${t('saunaIntro')}</p>
          <div class="sauna-card-grid">
            <article class="sauna-card">
              <img src="${saunaImage}" alt="${state.language === 'sv' ? 'Vedeldad bastu med handduk från Loimos på laven' : 'Wood-fired sauna with a Loimos towel draped over the bench'}">
              <div class="sauna-card-copy">
                <h3>${t('saunaSharedTitle')}</h3>
                <p>${t('saunaSharedDescription')}</p>
                <p class="sauna-card-price">${t('perPerson')}</p>
                ${link(t('saunaSharedTitle'), '/booking/sauna?step=1&type=shared', 'button button-dark')}
              </div>
            </article>
            <article class="sauna-card">
              <img src="${privateSaunaImage}" alt="${state.language === 'sv' ? 'Röd bastu med öppen dörr och upplyst interiör' : 'Red sauna with an open door and a warmly lit interior'}">
              <div class="sauna-card-copy">
                <h3>${t('saunaPrivateTitle')}</h3>
                <p>${t('saunaPrivateDescription')}</p>
                <p class="sauna-card-price">${t('priceOnRequest')}</p>
                ${link(t('saunaPrivateAction'), '/booking/sauna?step=1&type=private', 'button button-dark')}
              </div>
            </article>
          </div>
        </section>

        <section class="section explore-section" id="explore">
          <div class="section-heading">
            <h2>${t('exploreTitle')}</h2>
            <p class="lead">${t('exploreText')}</p>
          </div>
          ${link(state.language === 'sv' ? 'Se upplevelser' : 'View experiences', '/experiences', 'button button-dark')}
        </section>

        <section class="section packages-section" id="packages">
          <div class="section-heading">
            <h2>${t('packagesTitle')}</h2>
            <p class="lead">${t('packagesText')}</p>
          </div>
          <div class="package-grid">
            ${packageCard('reset', t('reset'), t('resetText'), t('resetPrice'))}
            ${packageCard('sweet-tooth', t('sweetTooth'), t('sweetText'), t('sweetPrice'))}
          </div>
          <div class="package-offers">
            ${link(t('packageOfferOne'), '/packages/reset', 'package-offer')}
            ${link(t('packageOfferTwo'), '/packages/sweet-tooth', 'package-offer')}
          </div>
        </section>

        <section class="section camping-section" id="camping">
          <div class="section-heading">
            <h2>${t('campingTitle')}</h2>
            <p class="lead">${t('campingText')}</p>
          </div>
          <div class="camping-media"><img src="${campingImage}" alt="${state.language === 'sv' ? 'Tält med varmt ljus under träd på en campingplats' : 'Tents glowing beneath trees at a woodland campsite'}"></div>
          <div class="camping-copy">
            <p>${t('campingInfo')}</p>
            <strong>${t('campingPrice')}</strong>
            ${link(t('chooseDate'), '/booking/camping?step=1', 'button button-dark')}
          </div>
        </section>

        <section class="section events-section" id="events">
          <div class="section-heading">
            <h2>${t('eventsTitle')}</h2>
            <p class="lead">${t('eventsText')}</p>
          </div>
          <div class="event-list">
            ${homeEventCard(t('eventPizza'), t('eventDetails'), pizzaImage, t('eventPizzaImageAlt'))}
            ${homeEventCard(t('eventWaffle'), t('eventDetails'), waffleImage, t('eventWaffleImageAlt'))}
            ${homeEventCard(t('eventMusic'), t('eventMusicDetails'), musicImage, t('eventMusicImageAlt'))}
          </div>
          ${link(t('allEvents'), '/events', 'button button-dark')}
        </section>

        <section class="section whole-section">
          <div class="section-heading">
            <h2>${t('wholeTitle')}</h2>
            <p class="lead">${t('wholeText')}</p>
          </div>
          <section id="boka-hela-loimos" class="whole-booking" aria-labelledby="whole-booking-title">
            <img src="${celebrationImage}" alt="${t('wholeBookingImageAlt')}" loading="lazy">
            <div class="whole-booking-copy">
              <h3 id="whole-booking-title">${t('wholeBookingHeading')}</h3>
              <p>${t('wholeBookingText')}</p>
              <p>${t('wholeInquiryText')}</p>
              ${link(t('wholeBookingCta'), '/contact?topic=whole-loimos&view=enquiry', 'button button-dark')}
            </div>
          </section>
          <section class="whole-map-section" aria-labelledby="whole-map-title">
            <h3 id="whole-map-title">${t('mapHeading')}</h3>
            <div id="site-map" class="site-map">
              <img src="${siteMap}" alt="${t('mapAlt')}">
              ${state.language === 'en' ? englishMapLabels() : ''}
              ${mapHotspot(t('placeBeach'), '/#explore', 'map-hotspot--beach')}
              ${mapHotspot(t('placeLodge'), '/#events', 'map-hotspot--lodge')}
              ${mapHotspot(t('placeDance'), '/contact?topic=whole-loimos', 'map-hotspot--pavilion')}
              ${mapHotspot(state.language === 'sv' ? 'Trädgård' : 'Garden', '/#explore', 'map-hotspot--garden')}
              ${mapHotspot(state.language === 'sv' ? 'Parkering' : 'Parking', '/#contact', 'map-hotspot--parking')}
              ${mapHotspot(t('placeSauna'), '/booking/sauna?step=1', 'map-hotspot--sauna')}
              ${mapHotspot(t('placeCamp'), '/booking/camping?step=1', 'map-hotspot--camp')}
              ${mapHotspot(t('placeCamp'), '/booking/camping?step=1', 'map-hotspot--tent')}
            </div>
            <nav class="map-place-links" aria-label="${state.language === 'sv' ? 'Platser på Loimos' : 'Places at Loimos'}">
              ${mapPlaces.map(([label, destination]) => link(escapeHTML(label), destination)).join('')}
            </nav>
          </section>
          ${venueCards()}
          <div class="whole-actions">
            ${link(t('wholeInquiry'), '/contact?topic=whole-loimos', 'button button-dark')}
            ${link(t('wholeOfferOne'), '/contact?topic=company-day', 'whole-offer')}
            ${link(t('wholeOfferTwo'), '/contact?topic=activities-stay', 'whole-offer')}
          </div>
        </section>
      </div>
    </main>
    ${footer(true)}</div>`
  watchHeroBirds()
}

let heroBirdObserver = null

function watchHeroBirds() {
  heroBirdObserver?.disconnect()
  heroBirdObserver = null
  const hero = document.querySelector('.home-page .hero')
  if (!hero || !('IntersectionObserver' in window)) return
  heroBirdObserver = new IntersectionObserver(([entry]) => {
    hero.classList.toggle('birds-flying', entry.isIntersecting && entry.intersectionRatio > 0.25)
  }, { threshold: [0, 0.25, 0.5] })
  heroBirdObserver.observe(hero)
}

function venueCards() {
  return `<section class="venue-section" aria-labelledby="venue-title">
    <h3 id="venue-title">${t('venuesTitle')}</h3>
    <div class="venue-grid">${t('venues').map((venue) => `<article class="venue-card">
      <h4>${venue.name}</h4>
      <p class="venue-detail">${venue.detail}</p>
      <ul>${venue.prices.map((price) => `<li>${price}</li>`).join('')}</ul>
      ${venue.note ? `<p class="venue-note">${venue.note}</p>` : ''}
    </article>`).join('')}</div>
    <p class="venue-footnote">${t('venuesNote')}</p>
  </section>`
}

function packageCard(id, title, description, price) {
  const to = `/packages/${id}`
  const image = id === 'reset' ? yogaImage : id === 'sweet-tooth' ? sweetToothImage : null
  const imageAlt = id === 'reset'
    ? (state.language === 'sv' ? 'Yoga i solnedgången bredvid en vedeldad bastu' : 'Yoga at sunset beside a wood-fired sauna')
    : (state.language === 'sv' ? 'Picknick med bakverk och cykel vid vattnet' : 'A picnic with pastries and a bicycle by the water')
  return `<article class="package-card package-${id}">
    ${image
      ? `<div class="package-placeholder package-photo"><img src="${image}" alt="${imageAlt}"></div>`
      : `<div class="package-placeholder">${state.language === 'sv' ? 'PAKETBILD' : 'PACKAGE IMAGE'}</div>`}
    <div class="package-copy"><h3>${title}</h3><p>${description}</p>
      <div class="package-card-footer"><strong>${price}</strong>${link(`${t('openPackage')} ${title}`, to, 'button button-dark')}</div>
    </div>
  </article>`
}

function eventIllustration(image, alt) {
  return `<img class="event-illustration" src="${image}" alt="${escapeHTML(alt)}" loading="lazy">`
}

function homeEventCard(title, details, image = null, alt = '') {
  return `<article class="home-event-card${image ? ' home-event-card--illustrated' : ''}">
    ${image ? eventIllustration(image, alt) : `<div class="event-date">${t('eventDateLabel')}</div>`}
    <div><h3>${title}</h3><p>${details}</p>${image ? link(t('eventSeeDates'), '/events#event-dates', 'button button-dark event-date-link') : ''}</div>
  </article>`
}

function eventCard(number, title, image = null, alt = '') {
  return `<article class="event-card${image ? ' event-card--illustrated' : ''}">${image ? eventIllustration(image, alt) : `<span class="event-number">${number}</span>`}<div><h3>${title}</h3><p>${t('eventDetails')}</p>${image ? link(t('eventSeeDates'), '/events#event-dates', 'button button-dark event-date-link') : ''}</div>${image ? '' : '<span class="event-symbol" aria-hidden="true">↗</span>'}</article>`
}

function formatDate(date) {
  const locale = state.language === 'sv' ? 'sv-SE' : 'en-GB'
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(`${date}T12:00:00`))
}

function formatPrice(amount) {
  return new Intl.NumberFormat(state.language === 'sv' ? 'sv-SE' : 'en-GB').format(amount)
}

function formatCurrency(amount) {
  return state.language === 'sv' ? `${formatPrice(amount)} kr` : `SEK ${formatPrice(amount)}`
}

function monthHeading(date) {
  const locale = state.language === 'sv' ? 'sv-SE' : 'en-GB'
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' })
    .format(new Date(`${date}T12:00:00`))
    .toLocaleUpperCase(locale)
}

function dateToISO(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function addDays(date, days) {
  const result = new Date(`${date}T12:00:00`)
  result.setDate(result.getDate() + days)
  return dateToISO(result)
}

function saunaSlotAvailability(date, time) {
  return SAUNA_DEMO_AVAILABILITY[date]?.[time] ?? null
}

function saunaDateAvailability(date) {
  const slots = SAUNA_DEMO_AVAILABILITY[date]
  return slots ? Object.values(slots).reduce((total, places) => total + places, 0) : null
}

function campingAvailability(date) {
  return Object.prototype.hasOwnProperty.call(CAMPING_DEMO_AVAILABILITY, date)
    ? CAMPING_DEMO_AVAILABILITY[date]
    : null
}

function packageAvailability(dateOption, packageId) {
  return PACKAGE_DEMO_AVAILABILITY[dateOption]?.[packageId] ?? null
}

function packageOfferAvailabilityCount(dateOption) {
  return Object.values(PACKAGE_DEMO_AVAILABILITY[dateOption] || {}).filter((places) => places > 0).length
}

function availabilityLabel(count, oneKey, manyKey) {
  if (count === null) return t('noSampleAvailability')
  if (count === 0) return t('fullyBooked')
  return count === 1 ? t(oneKey) : t(manyKey).replace('{count}', String(count))
}

function packageAvailabilityLabel(count) {
  if (count === null) return t('noSampleAvailability')
  if (count === 0) return t('fullyBooked')
  return count === 1
    ? t('onePackageOfferAvailable')
    : t('packageOffersAvailable').replace('{count}', String(count))
}

function selectedSaunaSlotAvailability() {
  return saunaSlotAvailability(state.sauna.date, state.sauna.time)
}

function isCampingDateAvailable() {
  return campingAvailability(state.camping.date) > 0
}

function isSelectedPackageAvailable() {
  return packageAvailability(state.packageBooking.dateOption, state.packageBooking.packageId) > 0
}

function campingDeparture() {
  return addDays(state.camping.date, state.camping.nights)
}

function calendarMarkup(selectedDate) {
  const month = state.sauna.calendarMonth || `${selectedDate.slice(0, 7)}-01`
  const [year, monthNumber] = month.split('-').map(Number)
  const firstDay = new Date(year, monthNumber - 1, 1)
  const dayCount = new Date(year, monthNumber, 0).getDate()
  const mondayFirstOffset = (firstDay.getDay() + 6) % 7
  const locale = state.language === 'sv' ? 'sv-SE' : 'en-GB'
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const weekday = new Date(2027, 1, 1 + index)
    return `<span class="calendar-weekday">${new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(weekday).replace('.', '')}</span>`
  }).join('')
  const blanks = Array.from({ length: mondayFirstOffset }, () => '<span class="calendar-empty" aria-hidden="true"></span>').join('')
  const days = Array.from({ length: dayCount }, (_, index) => {
    const day = index + 1
    const date = `${year}-${String(monthNumber).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const selected = date === selectedDate
    const remaining = saunaDateAvailability(date)
    const statusClass = remaining === null ? 'no-sample' : remaining === 0 ? 'fully-booked' : 'available'
    const disabled = remaining === null || remaining === 0
    const status = state.sauna.type === 'private'
      ? t(disabled ? 'privateSampleUnavailable' : 'privateSampleDate')
      : availabilityLabel(remaining, 'onePlaceLeft', 'placesLeft')
    return `<button class="calendar-day calendar-day--${statusClass} ${selected ? 'selected' : ''}" type="button" data-date="${date}" aria-label="${formatDate(date)} · ${status}" aria-pressed="${selected}" ${disabled ? 'disabled' : ''}><span>${day}</span></button>`
  }).join('')
  return `<div class="calendar">
    <div class="calendar-heading">
      <button type="button" data-calendar-shift="-1" aria-label="${state.language === 'sv' ? 'Föregående månad' : 'Previous month'}">‹</button>
      <strong>${monthHeading(month)}</strong>
      <button type="button" data-calendar-shift="1" aria-label="${state.language === 'sv' ? 'Nästa månad' : 'Next month'}">›</button>
    </div>
    <div class="calendar-grid calendar-weekdays">${weekdays}</div>
    <div class="calendar-grid">${blanks}${days}</div>
  </div>`
}

function contactFields() {
  const value = state.contact
  return `<div class="form-grid">
    <label class="field"><span>${t('firstName')}</span><input name="firstName" autocomplete="given-name" required value="${escapeHTML(value.firstName)}"></label>
    <label class="field"><span>${t('lastName')}</span><input name="lastName" autocomplete="family-name" required value="${escapeHTML(value.lastName)}"></label>
    <label class="field"><span>${t('email')}</span><input name="email" type="email" autocomplete="email" required value="${escapeHTML(value.email)}"></label>
    <label class="field"><span>${t('phone')}</span><input name="phone" type="tel" autocomplete="tel" required value="${escapeHTML(value.phone)}"></label>
    <label class="field field-wide"><span>${t('message')} <small>${t('messageOptional')}</small></span><textarea name="message" rows="3">${escapeHTML(value.message)}</textarea></label>
  </div>`
}

function bookingContactFields() {
  const value = state.contact
  const name = contactName()
  return `<div class="form-grid booking-contact-fields">
    <label class="field"><span>${t('name')}</span><input name="name" autocomplete="name" required value="${escapeHTML(name)}"></label>
    <label class="field"><span>${t('email')}</span><input name="email" type="email" autocomplete="email" required value="${escapeHTML(value.email)}"></label>
    <label class="field"><span>${t('phone')}</span><input name="phone" type="tel" autocomplete="tel" required value="${escapeHTML(value.phone)}"></label>
    <label class="field"><span>${t('message')} <small>${t('messageOptional')}</small></span><textarea name="message" rows="3">${escapeHTML(value.message)}</textarea></label>
  </div>`
}

function contactName() {
  return state.contact.name || `${state.contact.firstName} ${state.contact.lastName}`.trim()
}

function bookingHeader(kind, step, totalSteps) {
  const kindLabel = {
    sauna: state.sauna.type === 'private' ? t('privateSaunaExclusive') : t('booking'),
    camping: t('camping'),
    private: t('privateFlow'),
    packages: t('packageFlow'),
  }[kind]
  const steps = Array.from({ length: totalSteps }, (_, index) => {
    const current = index + 1
    const className = current <= step ? 'complete' : ''
    return `<span class="progress-bar ${className}"></span>`
  }).join('')
  return `<div class="booking-topline">
    ${link(logoLockup('', 'Loimos'), '/', 'booking-wordmark')}
    <span>${kindLabel} · ${t('step')} ${step} ${t('of')} ${totalSteps}</span>
    <button class="language-toggle" type="button" data-action="toggle-language" aria-label="${t('languageLabel')}">${t('language')}</button>
  </div>
  <div class="booking-progress" role="progressbar" aria-label="${kindLabel}" aria-valuenow="${step}" aria-valuemin="1" aria-valuemax="${totalSteps}">${steps}</div>`
}

function bookingShell(kind, step, totalSteps, content) {
  const visual = {
    sauna: { image: state.sauna.type === 'private' ? privateSaunaImage : saunaImage, label: state.sauna.type === 'private' ? t('privateSaunaExclusive') : t('saunaText') },
    camping: { image: campingImage, label: t('campingText') },
    private: { image: heroImage, label: t('wholeText') },
    packages: { image: heroImage, label: t('packagesText') },
  }[kind]
  if (kind === 'sauna') {
    return `<div class="booking-stage">
      <main id="main" class="booking-page sauna-booking-page">
        <div class="booking-visual-band booking-visual-band--sauna">
          <img src="${visual.image}" alt="">
          <div class="sauna-hero-shade"></div>
          <div class="sauna-hero-controls">
            ${link(logoLockup('', 'Loimos'), '/', 'booking-wordmark')}
            <button class="language-toggle" type="button" data-action="toggle-language" aria-label="${t('languageLabel')}">${t('language')}</button>
          </div>
        </div>
        <div class="booking-content">${content}</div>
      </main>
    </div>`
  }
  return `<div class="booking-stage">
    <main id="main" class="booking-page">
      ${bookingHeader(kind, step, totalSteps)}
      <div class="booking-visual-band booking-visual-band--${kind}">
        <img src="${visual.image}" alt="">
        <div class="booking-visual-shade"></div>
        <div class="booking-visual-caption"><span>${t('heroEyebrow')}</span><strong>${visual.label}</strong></div>
      </div>
      <div class="booking-content">${content}</div>
    </main>
  </div>`
}

function saunaProgress(step) {
  const label = `${t('step')} ${step} ${t('of')} 4`
  const bars = Array.from({ length: 4 }, (_, index) =>
    `<span class="progress-bar ${index < step ? 'complete' : ''}"></span>`).join('')
  return `<div class="sauna-progress">
    <span>${label}</span>
    <div class="sauna-progress-bars" role="progressbar" aria-label="${t('booking')}" aria-valuenow="${step}" aria-valuemin="1" aria-valuemax="4" aria-valuetext="${label}">${bars}</div>
  </div>`
}

function saunaBooking(step) {
  const booking = state.sauna
  const isPrivate = booking.type === 'private'
  const guests = isPrivate ? booking.privateGuests : booking.guests
  const bookingLabel = isPrivate ? t('privateSaunaExclusive') : t('sharedPlace')
  const guestSummary = isPrivate ? t(guests === 1 ? 'privateGuestOne' : 'privateGuestMany').replace('{count}', String(guests)) : String(guests)
  const total = isPrivate ? null : guests * 250
  const times = SAUNA_TIMES
  const selectedSlotPlaces = selectedSaunaSlotAvailability() ?? 0
  let content = ''

  if (step === 1) {
    content = `<div class="booking-heading"><p class="eyebrow">${isPrivate ? t('privateSaunaExclusive') : t('booking')}</p><h1>${t('dateAndTime')}</h1>${saunaProgress(step)}<p>${isPrivate ? t('privateSaunaHelp') : t('dateAndTimeHelp')}</p></div>
      <section class="booking-panel booking-date-panel">
        <div class="booking-calendar-column">
          <div class="field-title">${t('selectDate')}</div>
          ${calendarMarkup(booking.date)}
          <p class="availability-note">${isPrivate ? t('privateSaunaAvailabilityNotice') : t('availabilityPrototypeNotice')}</p>
        </div>
        <div class="booking-time-column">
          <div class="field-title">${t('selectTime')}</div>
          <div class="choice-grid time-choices">${times.map((time) => {
            const remaining = saunaSlotAvailability(booking.date, time)
            const disabled = remaining === null || remaining === 0
            return `<button class="time-choice ${time === booking.time ? 'selected' : ''}" type="button" data-time="${time}" aria-pressed="${time === booking.time}" ${disabled ? 'disabled' : ''}>
              <span>${time}</span><small>${isPrivate ? t(disabled ? 'privateSampleUnavailable' : 'privateSampleTime') : availabilityLabel(remaining, 'onePlaceLeft', 'placesLeft')}</small>
            </button>`
          }).join('')}</div>
          <div class="field-title spaced">${t('bookingType')}</div>
          <div class="choice-grid type-choices">
            <button class="type-choice ${booking.type === 'shared' ? 'selected' : ''}" type="button" data-booking-type="shared" aria-pressed="${booking.type === 'shared'}"><strong>${t('sharedPlace')}</strong>${isPrivate ? '' : `<small>${t('perPerson')}</small>`}</button>
            <button class="type-choice ${booking.type === 'private' ? 'selected' : ''}" type="button" data-booking-type="private" aria-pressed="${booking.type === 'private'}"><strong>${t('privateSauna')}</strong><small>${t('priceOnRequest')}</small></button>
          </div>
          <div class="guest-row"><div><strong>${t('guests')}</strong><small>${t('groupSize')}</small></div>
            <div class="stepper"><button type="button" data-action="guest-minus" aria-label="−">−</button><output>${guests}</output><button type="button" data-action="guest-plus" aria-label="+" ${guests >= (isPrivate ? 10 : Math.min(10, selectedSlotPlaces)) ? 'disabled' : ''}>+</button></div>
          </div>
          <div class="booking-total">${booking.type === 'shared' ? `${t('total')}: ${formatCurrency(total)}` : t('priceOnRequest')}</div>
        </div>
      </section>
      <div class="booking-actions">${link(t('backToHome'), '/', 'text-link')}${button(t('continue'), 'continue', 'button button-dark', selectedSlotPlaces === 0)}</div>`
  } else if (step === 2) {
    content = `<div class="booking-heading"><p class="eyebrow">${t('booking')}</p><h1>${t('yourDetails')}</h1>${saunaProgress(step)}<p>${t('detailsHelp')}</p></div>
      <form class="booking-panel" id="sauna-contact-form">
        ${bookingContactFields()}
        <div class="booking-summary"><span>${formatDate(booking.date)} · ${booking.time}</span><strong>${bookingLabel} · ${guestSummary}</strong></div>
        <div class="booking-actions">${button(t('back'), 'previous-step', 'button button-outline')}${button(t('reviewBooking'), 'submit', 'button button-dark')}</div>
      </form>`
  } else if (step === 3) {
    content = `<div class="booking-heading"><p class="eyebrow">${t('booking')}</p><h1>${t('reviewBooking')}</h1>${saunaProgress(step)}<p>${t('reviewHelp')}</p></div>
      <section class="booking-panel review-panel">
        <p class="eyebrow">${t('yourBooking')}</p>
        ${reviewRow(t('dateAndTime'), `${formatDate(booking.date)} · ${booking.time}`)}
        ${reviewRow(t('bookingType'), bookingLabel)}
        ${reviewRow(t('guests'), String(guests))}
        ${reviewRow(t('name'), contactName())}
        ${reviewRow(t('email'), state.contact.email)}
        ${reviewRow(t('phone'), state.contact.phone)}
        <div class="review-total"><span>${t('total')}</span><strong>${total === null ? t('priceOnRequest') : formatCurrency(total)}</strong></div>
        <p class="payment-note">${t('payOnSite')}</p>
      </section>
      <div class="booking-actions">${button(t('changeDetails'), 'previous-step', 'button button-outline')}${button(t('confirmBooking'), 'confirm-sauna')}</div>`
  } else {
    content = `<section class="booking-success"><span class="success-mark" aria-hidden="true">✓</span><p class="eyebrow">${t('booking')} · ${t('sauna')}</p><h1>${t('bookingDone')}</h1>${saunaProgress(step)}<p>${t('bookingDoneHelp')}</p>
      <div class="booking-summary success-summary"><strong>${formatDate(booking.date)} · ${booking.time}</strong><span>${isPrivate ? `${bookingLabel} · ${guestSummary}` : `${guests} · ${bookingLabel}`}</span></div>
      ${link(t('backToHome'), '/', 'button button-dark')}
    </section>`
  }

  return bookingShell('sauna', step, 4, content)
}

function campingBooking(step) {
  const booking = state.camping
  const departure = campingDeparture()
  let content = ''

  if (step === 1) {
    content = `<div class="booking-heading"><p class="eyebrow">${t('booking')} · ${t('camping')}</p><h1>${t('campingBookingTitle')}</h1><p>${t('campingBookingHelp')}</p></div>
      <section class="booking-panel camping-panel">
        <div class="camping-date-grid">
          <label class="field"><span>${t('arrivalDate')}</span><input type="date" data-camp-arrival value="${booking.date}" required></label>
          <label class="field"><span>${t('departureDate')}</span><input type="date" data-camp-departure min="${addDays(booking.date, 1)}" value="${departure}" required></label>
        </div>
        <p class="availability-status ${campingAvailability(booking.date) === 0 ? 'is-full' : isCampingDateAvailable() ? 'is-available' : 'is-unknown'}" role="status">${availabilityLabel(campingAvailability(booking.date), 'oneCampingPlaceLeft', 'campingPlacesLeft')}</p>
        <p class="availability-note">${t('availabilityPrototypeNotice')}</p>
        <div class="guest-row camping-guest-row">
          <div><strong>${t('people')}</strong><small>${t('campingText').split('.')[0]}</small></div>
          <div class="stepper"><button type="button" data-action="camp-guest-minus" aria-label="−">−</button><output>${booking.guests}</output><button type="button" data-action="camp-guest-plus" aria-label="+">+</button></div>
        </div>
        <label class="field camping-vehicle-field"><span>${t('vehicleType')}</span><input name="campingVehicle" data-camp-vehicle value="${escapeHTML(booking.vehicle)}"></label>
      </section>
      <section class="booking-panel camping-summary-panel">
        <p class="eyebrow">${t('campingSummary')}</p>
        ${reviewRow(t('arrivalDate'), formatDate(booking.date))}
        ${reviewRow(t('departureDate'), formatDate(departure))}
        ${reviewRow(t('availability'), availabilityLabel(campingAvailability(booking.date), 'oneCampingPlaceLeft', 'campingPlacesLeft'))}
        ${reviewRow(t('people'), String(booking.guests))}
        ${reviewRow(t('total'), t('priceEstimate'))}
      </section>
      <div class="booking-actions">${link(t('backToHome'), '/', 'text-link')}${button(t('continue'), 'continue', 'button button-dark', !isCampingDateAvailable())}</div>`
  } else if (step === 2) {
    content = `<div class="booking-heading"><p class="eyebrow">${t('booking')} · ${t('step')} 2 ${t('of')} 3</p><h1>${t('yourDetails')}</h1><p>${t('detailsHelp')}</p></div>
      <form class="booking-panel" id="camping-contact-form">
        ${bookingContactFields()}
        <div class="booking-summary camping-booking-summary">
          ${reviewRow(t('arrivalDate'), formatDate(booking.date))}
          ${reviewRow(t('departureDate'), formatDate(departure))}
          ${reviewRow(t('availability'), availabilityLabel(campingAvailability(booking.date), 'oneCampingPlaceLeft', 'campingPlacesLeft'))}
          ${reviewRow(t('people'), String(booking.guests))}
          ${reviewRow(t('total'), t('priceEstimate'))}
        </div>
        <div class="booking-actions">${button(t('back'), 'previous-step', 'button button-outline')}${button(t('sendBookingRequest'), 'submit', 'button button-dark')}</div>
      </form>`
  } else {
    content = `<section class="booking-success"><span class="success-mark" aria-hidden="true">✓</span><p class="eyebrow">${t('booking')} · ${t('camping')}</p><h1>${t('campingDone')}</h1><p>${t('campingDoneHelp')}</p>
      <div class="booking-summary success-summary"><strong>${formatDate(booking.date)} – ${formatDate(departure)}</strong><span>${booking.guests} · ${t('people').toLowerCase()}</span></div>
      ${link(t('backToHome'), '/', 'button button-dark')}
    </section>`
  }

  return bookingShell('camping', step, 3, content)
}

function packageOffers() {
  return [
    { id: 'reset', title: t('reset'), price: t('resetPrice'), description: t('resetText') },
    { id: 'sweet-tooth', title: t('sweetTooth'), price: t('sweetPrice'), description: t('sweetText') },
    { id: 'romantic-getaway', title: t('romanticGetaway'), price: t('romanticPrice'), description: t('romanticText') },
    { id: 'party-at-noon', title: t('partyAtNoon'), price: t('partyPrice'), description: t('partyText') },
  ]
}

function packageBooking(step) {
  const booking = state.packageBooking
  const options = [0, 1, 2]
  let content = ''

  if (step === 1) {
    content = `<div class="booking-heading"><p class="eyebrow">${t('packageFlow')}</p><h1>${t('packageDateTitle')}</h1><p>${t('packageDateHelp')}</p></div>
      <section class="booking-panel package-date-panel">
        <div class="package-date-options">${options.map((option) => {
          const offerCount = packageOfferAvailabilityCount(option)
          return `<button class="package-date-choice ${option === booking.dateOption ? 'selected' : ''}" type="button" data-package-date="${option}" aria-pressed="${option === booking.dateOption}" ${offerCount === 0 ? 'disabled' : ''}>
          <span>${t('packageOption')}</span><strong>${String(option + 1).padStart(2, '0')}</strong><small>${packageAvailabilityLabel(offerCount)}</small>
        </button>`}).join('')}</div>
        <p class="availability-note">${t('availabilityPrototypeNotice')}</p>
        <div class="booking-actions">
          ${link(t('packageDateHome'), '/', 'text-link')}
          ${button(t('packageDateContinue'), 'continue', 'button button-dark', packageOfferAvailabilityCount(booking.dateOption) === 0)}
        </div>
      </section>`
  } else {
    const offers = packageOffers()
    content = `<div class="booking-heading"><p class="eyebrow">${t('packageFlow')}</p><h1>${t('packageSelectTitle')}</h1><p>${t('packageSelectHelp')}</p></div>
      <section class="package-booking-list">
        ${offers.map((offer) => {
          const remaining = packageAvailability(booking.dateOption, offer.id)
          const soldOut = remaining === null || remaining === 0
          return `<article class="package-booking-card ${offer.id === booking.packageId ? 'selected' : ''} ${soldOut ? 'is-full' : ''}">
          <button type="button" class="package-select-option" data-package-id="${offer.id}" aria-pressed="${offer.id === booking.packageId}" ${soldOut ? 'disabled' : ''}>
            <span class="package-select-indicator" aria-hidden="true">${offer.id === booking.packageId ? '✓' : ''}</span>
            <span class="package-select-copy"><strong>${offer.title} · ${offer.price}</strong><small>${offer.description}</small><small class="package-availability">${availabilityLabel(remaining, 'onePlaceLeft', 'placesLeft')}</small></span>
          </button>
          ${link(t('viewPackage'), `/packages/${offer.id}`, 'text-link')}
        </article>`
        }).join('')}
      </section>
      <section class="booking-panel package-booking-summary">
        <p class="eyebrow">${t('packageChosen')}</p>
        ${reviewRow(t('packageOption'), `${t('prototypeDateLabel')} ${booking.dateOption + 1}`)}
        ${reviewRow(t('packageFlow'), offers.find((offer) => offer.id === booking.packageId)?.title || '')}
        ${reviewRow(t('availability'), availabilityLabel(packageAvailability(booking.dateOption, booking.packageId), 'onePlaceLeft', 'placesLeft'))}
      </section>
      <div class="booking-actions">${button(t('back'), 'previous-step', 'button button-outline')}${button(t('packageContinue'), 'package-enquiry', 'button button-dark', !isSelectedPackageAvailable())}</div>`
  }

  return bookingShell('packages', step, 2, content)
}

function privateInquiryFields(inquiry) {
  return `<div class="form-grid booking-contact-fields private-fields">
    <label class="field"><span>${t('name')}</span><input name="name" autocomplete="name" required value="${escapeHTML(inquiry.name)}"></label>
    <label class="field"><span>${t('email')}</span><input name="email" type="email" autocomplete="email" required value="${escapeHTML(inquiry.email)}"></label>
    <label class="field"><span>${t('phone')}</span><input name="phone" type="tel" autocomplete="tel" required value="${escapeHTML(inquiry.phone)}"></label>
    <label class="field"><span>${t('preferredDate')}</span><input name="desiredDate" value="${escapeHTML(inquiry.desiredDate)}"></label>
    <label class="field"><span>${t('peopleAndRequests')}</span><textarea name="details" rows="3" required>${escapeHTML(inquiry.details)}</textarea></label>
  </div>`
}

function privateBooking(step) {
  const inquiry = state.privateInquiry
  const content = step === 1
    ? `<div class="booking-heading"><p class="eyebrow">${t('wholeTitle')}</p><h1>${t('privateInquiryTitle')}</h1><p>${t('privateInquiryHelp')}</p></div>
      <section class="booking-panel private-venues">${venueCards()}</section>
      <form class="booking-panel private-form" id="private-inquiry-form">
        ${privateInquiryFields(inquiry)}
        <section class="private-info-card">
          <p class="eyebrow">${t('inquiry')}</p><h2>${t('privateBookingTitle')}</h2><p>${t('privateBookingInfo')}</p>
        </section>
        <p class="payment-note">${t('localOnly')}</p>
        <div class="booking-actions">${link(t('backToHome'), '/', 'text-link')}${button(t('submitPrivateInquiry'), 'submit')}</div>
      </form>`
    : `<div class="booking-heading"><p class="eyebrow">${t('wholeTitle')}</p><h1>${t('privateRequestDone')}</h1><p>${t('privateRequestDoneHelp')}</p></div>
      <section class="booking-success private-success">
        <span class="success-mark" aria-hidden="true">✓</span><h2>${t('requestReceived')}</h2><p>${t('requestSummarySent')}</p>
        <div class="booking-summary success-summary">
          <strong>${escapeHTML(inquiry.name)}</strong>
          <span>${escapeHTML(inquiry.email)} · ${escapeHTML(inquiry.phone)}</span>
          <span>${escapeHTML(inquiry.desiredDate || t('notSpecified'))}</span>
        </div>
        ${link(t('backToHome'), '/', 'button button-dark')}
      </section>`
  return bookingShell('private', step, 2, content)
}

function button(label, action, className = 'button button-dark', disabled = false) {
  return `<button class="${className}" type="${action === 'submit' ? 'submit' : 'button'}" data-action="${action}" ${disabled ? 'disabled' : ''}>${label}</button>`
}

function reviewRow(label, value) {
  return `<div class="review-row"><span>${label}</span><strong>${escapeHTML(value || '—')}</strong></div>`
}

function renderPackage() {
  const id = location.pathname.split('/').pop()
  const packageData = id === 'reset'
    ? { title: t('reset'), description: t('resetText'), price: t('resetPrice') }
    : id === 'sweet-tooth'
      ? { title: t('sweetTooth'), description: t('sweetText'), price: t('sweetPrice') }
      : id === 'romantic-getaway'
        ? { title: t('romanticGetaway'), description: t('romanticText'), price: t('romanticPrice') }
        : id === 'party-at-noon'
          ? { title: t('partyAtNoon'), description: t('partyText'), price: t('partyPrice') }
          : null

  if (!packageData) {
    app.innerHTML = `${header()}<main id="main" class="simple-page"><p class="eyebrow">${t('packageDetails')}</p><h1>${t('packageNotFound')}</h1>${link(t('backToHome'), '/', 'button button-dark')}</main>${footer()}`
    return
  }

  app.innerHTML = `${header()}<main id="main" class="simple-page package-page">
    ${link(`← ${t('navPackages')}`, '/#packages', 'text-link')}
    ${id === 'reset'
      ? `<div class="package-detail-art package-detail-photo"><img src="${yogaImage}" alt="${state.language === 'sv' ? 'Yoga i solnedgången bredvid en vedeldad bastu' : 'Yoga at sunset beside a wood-fired sauna'}"></div>`
      : `<div class="package-detail-art" aria-hidden="true"><div class="package-circle"></div></div>`}
    <p class="eyebrow">${t('packageDetails')}</p><h1>${packageData.title}</h1><p class="lead">${packageData.description}</p>
    <p class="package-detail-price">${packageData.price}</p>
    <p>${t('eventDetails')}</p>
    <div class="package-detail-actions">
      ${link(t('bookPackage'), `/contact?topic=${id}`, 'button button-dark')}
      ${link(t('choosePackageDate'), `/booking/packages?step=1&package=${id}`, 'button button-outline')}
    </div>
  </main>${footer()}`
}

function renderExperiences() {
  const sv = state.language === 'sv'
  const items = [
    { img: saunaImage, title: sv ? 'Bastu' : 'Sauna', text: sv ? 'Vedeldad bastu vid havet, delad eller privat.' : 'Wood-fired sauna by the sea, shared or private.', to: '/booking/sauna?step=1', cta: sv ? 'Boka bastu' : 'Book sauna' },
    { img: campingImage, title: 'Camping', text: sv ? 'Tältplats nära stranden och servicehuset, 150 kr/person/natt.' : 'Tent pitch near the beach and service building, SEK 150/person/night.', to: '/booking/camping?step=1', cta: sv ? 'Välj datum' : 'Choose date' },
    { img: yogaImage, title: sv ? 'Yoga- och dansstudio' : 'Yoga and dance studio', text: sv ? 'Upp till 25 personer, braskamin och havsfönster. Från 350 kr/timme.' : 'Up to 25 people, wood stove and sea windows. From SEK 350/hour.', to: '/contact?topic=whole-loimos', cta: sv ? 'Förfrågan' : 'Enquire' },
    { img: heroImage, title: sv ? 'Logen' : 'The Lodge', text: sv ? 'Bar, scen och projektor, cirka 40 personer. Från 450 kr/timme.' : 'Bar, stage and projector, about 40 people. From SEK 450/hour.', to: '/contact?topic=whole-loimos', cta: sv ? 'Förfrågan' : 'Enquire' },
    { img: heroImage, title: sv ? 'Restaurangkök och terrass' : 'Restaurant kitchen and terrace', text: sv ? 'Kök från 450 kr/timme inkl. el. Terrass för cirka 50 ingår.' : 'Kitchen from SEK 450/hour incl. electricity. Terrace for about 50 included.', to: '/contact?topic=whole-loimos', cta: sv ? 'Förfrågan' : 'Enquire' },
    { img: heroImage, title: sv ? 'Lägenhet och tältplats' : 'Apartment and tent pitch', text: sv ? 'Två sovrum, sex bäddar, 2250 kr hel eller 750 kr per rum.' : 'Two bedrooms, six beds, SEK 2,250 whole or SEK 750 per room.', to: '/contact?topic=whole-loimos', cta: sv ? 'Förfrågan' : 'Enquire' },
    { img: heroImage, title: sv ? 'Paket' : 'Packages', text: sv ? 'Färdiga upplevelser som kombinerar bastu, mat och tid vid havet.' : 'Ready-made experiences combining sauna, food and time by the sea.', to: '/booking/packages?step=1', cta: sv ? 'Se paket' : 'See packages' },
    { img: heroImage, title: sv ? 'Evenemang och aktiviteter' : 'Events and activities', text: sv ? 'Pizzakvällar, våffelcafé och musik på gården.' : 'Pizza nights, waffle café and music at the farm.', to: '/events', cta: sv ? 'Se evenemang' : 'See events' },
    { img: heroImage, title: sv ? 'Hela Loimos' : 'All of Loimos', text: sv ? 'Bröllop, jubileer, företagsdagar och retreats vid havet.' : 'Weddings, jubilees, company days and retreats by the sea.', to: '/contact?topic=whole-loimos', cta: sv ? 'Skicka förfrågan' : 'Send enquiry' },
  ]
  app.innerHTML = `${header()}<main id="main" class="simple-page experiences-page">
    <p class="eyebrow">${t('navExplore')}</p><h1>${sv ? 'Upplevelser' : 'Experiences'}</h1>
    <p class="lead">${sv ? 'Allt du kan boka eller fråga om på Loimos.' : 'Everything you can book or enquire about at Loimos.'}</p>
    <div class="experience-grid">${items.map((item) => `<a class="experience-card" href="${localizedPath(item.to)}" data-route>
      <img src="${item.img}" alt="" loading="lazy"><div><h2>${item.title}</h2><p>${item.text}</p><span>${item.cta} →</span></div></a>`).join('')}</div>
  </main>${footer()}`
}

function renderEvents() {
  app.innerHTML = `${header()}<main id="main" class="simple-page events-page">
    <h1>${t('eventsPageTitle')}</h1><p id="event-dates" class="lead">${t('eventsPageHelp')}</p>
    <div class="event-list event-list-page">${eventCard('01', t('eventPizza'), pizzaImage, t('eventPizzaImageAlt'))}${eventCard('02', t('eventWaffle'), waffleImage, t('eventWaffleImageAlt'))}${eventCard('03', t('eventMusic'), musicImage, t('eventMusicImageAlt'))}</div>
    ${link(t('sendInquiry'), '/contact?topic=events', 'button button-dark')}
  </main>${footer()}`
}

function renderContact() {
  const params = new URLSearchParams(location.search)
  const topic = params.get('topic')
  if (topic === 'whole-loimos') {
    if (params.get('view') === 'enquiry') {
      app.innerHTML = `${header()}<main id="main" class="simple-page contact-page">
        <div class="booking-visual-band whole-enquiry-visual">
          <img src="${celebrationImage}" alt="">
          <div class="booking-visual-shade"></div>
          <div class="booking-visual-caption"><span>${t('heroEyebrow')}</span><strong>${t('wholeText')}</strong></div>
        </div>
        <p class="eyebrow">${t('wholeTitle')}</p><h1>${t('wholeBookingHeading')}</h1><p class="lead">${t('privateInquiryHelp')}</p>
        <form class="booking-panel contact-form" id="whole-inquiry-form">
          ${privateInquiryFields(state.wholeInquiry)}
          <p class="payment-note">${t('localOnly')}</p>
          ${button(t('submitPrivateInquiry'), 'submit')}
          <p role="status" hidden>${t('inquiryDone')}</p>
        </form>
      </main>${footer()}`
      return
    }
    const step = Math.min(2, Math.max(1, Number(params.get('step')) || 1))
    app.innerHTML = privateBooking(step)
    return
  }

  const selectedOffer = packageOffers().find((offer) => offer.id === params.get('package'))
  const dateOption = Number(params.get('date-option'))
  const inquiryTopic = selectedOffer ? `package:${selectedOffer.id}:${dateOption}` : topic || ''
  if (state.inquiryTopic !== inquiryTopic) {
    state.inquiryTopic = inquiryTopic
    state.inquirySent = false
  }
  const initialMessage = selectedOffer
    ? `${t('packageContactTopic')}: ${selectedOffer.title} · ${t('prototypeDateLabel')} ${Number.isInteger(dateOption) && dateOption >= 0 && dateOption < 3 ? dateOption + 1 : 1}`
    : topic ? `${t('inquiry')}: ${topic}` : state.contact.message
  const fields = contactFields().replace(
    `<textarea name="message" rows="3">${escapeHTML(state.contact.message)}</textarea>`,
    `<textarea name="message" rows="3">${escapeHTML(initialMessage)}</textarea>`,
  )

  app.innerHTML = `${header()}<main id="main" class="simple-page contact-page">
    <p class="eyebrow">${t('contactEyebrow')}</p><h1>${t('contactTitle')}</h1><p class="lead">${t('contactText')}</p>
    ${state.inquirySent
      ? `<div class="notice-success" role="status">${t('inquiryDone')}</div>`
      : `<form class="booking-panel contact-form" id="inquiry-form">${fields}<p class="payment-note">${t('localOnly')}</p>${button(t('sendMessage'), 'submit')}</form>`}
  </main>${footer()}`
}

const demoBookings = [
  { id: 1, date: '2027-02-14', name: 'Anna Nord', email: 'anna@example.com', seats: 2, service: 'sauna', status: 'new' },
  { id: 2, date: '2027-06-11', name: 'Sam Lee', email: 'sam@example.com', seats: 1, service: 'camping', status: 'confirmed' },
  { id: 3, date: '2027-06-21', name: 'Maja Lind', email: 'maja@example.com', seats: 4, service: 'private', status: 'cancelled' },
  { id: 4, date: '2027-07-04', name: 'Alex Berg', email: 'alex@example.com', seats: 2, service: 'package', status: 'confirmed' },
]

function renderAdminLogin() {
  const labels = state.language === 'sv' ? {
    host: 'Värdvy',
    heading: 'Logga in för admin',
    intro: 'Gå vidare till bokningsöversikten.',
    notice: 'Det här är en demonstration utan riktig inloggning. Lämna fälten tomma och ange inga riktiga inloggningsuppgifter.',
    username: 'E-post eller användarnamn',
    password: 'Lösenord',
    submit: 'Logga in',
    home: 'Till webbplatsen',
  } : {
    host: 'Host view',
    heading: 'Admin login',
    intro: 'Continue to the booking overview.',
    notice: 'This is a demonstration without a real login. Leave the fields empty and do not enter real credentials.',
    username: 'Email or username',
    password: 'Password',
    submit: 'Log in',
    home: 'Back to website',
  }
  app.innerHTML = `<div class="admin-shell"><header class="admin-header">
    ${link(logoLockup('', 'Loimos'), '/', 'admin-brand')}<span>${labels.host}</span>
    <button class="language-toggle" type="button" data-action="toggle-language" aria-label="${t('languageLabel')}">${t('language')}</button>
  </header><main id="main" class="admin-content admin-login-content">
    <p class="admin-eyebrow">${labels.host} · Loimos</p>
    <h1>${labels.heading}</h1>
    <p class="admin-intro">${labels.intro}</p>
    <p class="admin-demo" id="admin-login-notice">${labels.notice}</p>
    <form class="admin-login-form" id="admin-login-form" autocomplete="off" aria-describedby="admin-login-notice">
      <label>${labels.username}<input type="text" autocomplete="off"></label>
      <label>${labels.password}<input type="password" autocomplete="off"></label>
      <button class="button button-dark" type="submit">${labels.submit}</button>
    </form>
    ${link(`← ${labels.home}`, '/', 'admin-home')}
  </main></div>`
}

function adminLabels() {
  return state.language === 'sv' ? {
    heading: 'Bokningsöversikt', host: 'Värdvy', intro: 'En samlad överblick över bokningar på Loimos.',
    demo: 'Demoläge – alla bokningar är exempel. Ingen inloggning eller riktig bokningsdata finns här.',
    search: 'Sök bokningar', placeholder: 'Sök namn, e-post eller tjänst',
    status: 'Status', all: 'Alla statusar', new: 'Ny', confirmed: 'Bekräftad', cancelled: 'Avbokad',
    service: 'Upplevelse', sauna: 'Bastu', camping: 'Camping', private: 'Hela Loimos', package: 'Paket',
    date: 'Datum', guest: 'Gäst', guests: 'Personer', result: 'bokningar', empty: 'Inga bokningar matchar din sökning.',
    detail: 'Bokningsdetaljer', back: 'Tillbaka till bokningar', reference: 'Bokningsnummer',
    email: 'E-post', open: 'Visa detaljer', home: 'Till webbplatsen',
  } : {
    heading: 'Booking overview', host: 'Host view', intro: 'An overview of bookings at Loimos.',
    demo: 'Demo mode – all bookings are examples. There is no login or real booking data here.',
    search: 'Search bookings', placeholder: 'Search name, email or service',
    status: 'Status', all: 'All statuses', new: 'New', confirmed: 'Confirmed', cancelled: 'Cancelled',
    service: 'Experience', sauna: 'Sauna', camping: 'Camping', private: 'All of Loimos', package: 'Package',
    date: 'Date', guest: 'Guest', guests: 'Guests', result: 'bookings', empty: 'No bookings match your search.',
    detail: 'Booking details', back: 'Back to bookings', reference: 'Booking number',
    email: 'Email', open: 'View details', home: 'Back to website',
  }
}

function renderAdminResults() {
  const results = document.querySelector('#admin-results')
  if (!results) return
  const labels = adminLabels()
  const search = state.admin.search.trim().toLocaleLowerCase(state.language)
  const bookings = demoBookings.filter((booking) => {
    const text = `${booking.name} ${booking.email} ${labels[booking.service]} ${booking.date} ${booking.id}`.toLocaleLowerCase(state.language)
    return (state.admin.status === 'all' || booking.status === state.admin.status) && text.includes(search)
  })
  results.innerHTML = `<p class="admin-count" role="status">${bookings.length} ${labels.result}</p>
    ${bookings.length ? `<div class="admin-cards">${bookings.map((booking) => `<article class="admin-card">
      <div class="admin-card-top"><span class="admin-reference">#${booking.id.toString().padStart(3, '0')}</span><span class="admin-status admin-status--${booking.status}">${labels[booking.status]}</span></div>
      <h3>${escapeHTML(booking.name)}</h3>
      <dl class="admin-card-data">
        <div><dt>${labels.date}</dt><dd>${formatDate(booking.date)}</dd></div>
        <div><dt>${labels.service}</dt><dd>${labels[booking.service]}</dd></div>
        <div><dt>${labels.guests}</dt><dd>${booking.seats}</dd></div>
      </dl>
      ${link(`${labels.open} →`, `/admin?view=detail&booking=${booking.id}`, 'admin-card-link')}
    </article>`).join('')}</div>` : `<p class="admin-empty">${labels.empty}</p>`}`
}

function renderAdmin() {
  const params = new URLSearchParams(location.search)
  const id = Number(params.get('booking'))
  const selected = demoBookings.find((booking) => booking.id === id)
  const detail = params.get('view') === 'detail' && selected
  const labels = adminLabels()
  app.innerHTML = `<div class="admin-shell"><header class="admin-header">
    ${link(logoLockup('', 'Loimos'), '/', 'admin-brand')}<span>${labels.host}</span>
    <button class="language-toggle" type="button" data-action="toggle-language" aria-label="${t('languageLabel')}">${t('language')}</button>
  </header><main id="main" class="admin-content">
    <p class="admin-eyebrow">${labels.host} · Loimos</p>
    <h1>${detail ? labels.detail : labels.heading}</h1>
    <p class="admin-intro">${labels.intro}</p>
    <p class="admin-demo">${labels.demo}</p>
    ${detail ? `<section class="admin-detail-card">
        ${link(`← ${labels.back}`, '/admin', 'admin-back')}
        <div class="admin-detail-heading"><h2>${escapeHTML(selected.name)}</h2><span class="admin-status admin-status--${selected.status}">${labels[selected.status]}</span></div>
        <dl class="admin-detail-data">
          <div><dt>${labels.reference}</dt><dd>#${selected.id.toString().padStart(3, '0')}</dd></div>
          <div><dt>${labels.date}</dt><dd>${formatDate(selected.date)}</dd></div>
          <div><dt>${labels.service}</dt><dd>${labels[selected.service]}</dd></div>
          <div><dt>${labels.guests}</dt><dd>${selected.seats}</dd></div>
          <div><dt>${labels.guest}</dt><dd>${escapeHTML(selected.name)}</dd></div>
          <div><dt>${labels.email}</dt><dd>${escapeHTML(selected.email)}</dd></div>
        </dl>
      </section>` : `<section aria-label="${labels.heading}">
        <div class="admin-filters">
          <label>${labels.search}<input type="search" data-admin-search value="${escapeHTML(state.admin.search)}" placeholder="${labels.placeholder}"></label>
          <label>${labels.status}<select data-admin-status>${['all', 'new', 'confirmed', 'cancelled'].map((status) => `<option value="${status}"${state.admin.status === status ? ' selected' : ''}>${labels[status]}</option>`).join('')}</select></label>
        </div><div id="admin-results"></div>
      </section>`}
    ${link(`← ${labels.home}`, '/', 'admin-home')}
  </main></div>`
  renderAdminResults()
}

function render() {
  const url = new URL(location.href)
  const language = url.searchParams.get('lang')
  if (language === 'sv' || language === 'en') state.language = language
  document.documentElement.lang = state.language
  document.title = state.language === 'sv' ? 'Loimos · Bastuträdgård på Holmön' : 'Loimos · Sauna garden on Holmön'

  const path = location.pathname.replace(/\/+$/, '') || '/'
  document.body.classList.toggle('is-home', path === '/')
  if (path === '/booking/sauna') {
    const type = url.searchParams.get('type')
    if (type === 'shared' || type === 'private') {
      state.sauna.type = type
    }
    const step = Math.min(4, Math.max(1, Number(url.searchParams.get('step')) || 1))
    app.innerHTML = saunaBooking(step)
  } else if (path === '/booking/camping') {
    const step = Math.min(3, Math.max(1, Number(url.searchParams.get('step')) || 1))
    app.innerHTML = campingBooking(step)
  } else if (path === '/booking/packages') {
    const step = Math.min(2, Math.max(1, Number(url.searchParams.get('step')) || 1))
    const packageId = url.searchParams.get('package')
    if (step === 1 && packageOffers().some((offer) => offer.id === packageId)) state.packageBooking.packageId = packageId
    app.innerHTML = packageBooking(step)
  } else if (path.startsWith('/packages/')) {
    renderPackage()
  } else if (path === '/experiences') {
    renderExperiences()
  } else if (path === '/events') {
    renderEvents()
  } else if (path === '/contact') {
    renderContact()
  } else if (path === '/admin/login') {
    renderAdminLogin()
  } else if (path === '/admin') {
    renderAdmin()
  } else {
    renderHome()
  }
}

function updateStep(step) {
  const path = location.pathname
  const params = new URLSearchParams(location.search)
  params.set('step', String(step))
  navigate(`${path}?${params}`)
}

function saveContactForm(form) {
  const formData = new FormData(form)
  state.contact = {
    name: String(formData.get('name') || '').trim(),
    firstName: String(formData.get('firstName') || '').trim(),
    lastName: String(formData.get('lastName') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    message: String(formData.get('message') || '').trim(),
  }
}

app.addEventListener('click', (event) => {
  const galleryButton = event.target.closest('[data-gallery-step]')
  if (galleryButton) {
    state.welcomeSlide = (state.welcomeSlide + Number(galleryButton.dataset.galleryStep) + welcomePhotos.length) % welcomePhotos.length
    const gallery = galleryButton.closest('.welcome-gallery')
    const photo = welcomePhotos[state.welcomeSlide]
    const image = gallery.querySelector('.welcome-gallery-image')
    image.src = photo.src
    image.alt = photo[state.language]
    gallery.querySelector('.welcome-gallery-position').textContent = `${t('welcomeGalleryPosition')} ${state.welcomeSlide + 1} ${t('welcomeGalleryOf')} ${welcomePhotos.length}`
    return
  }

  const routeLink = event.target.closest('[data-route]')
  if (routeLink) {
    event.preventDefault()
    navigate(routeLink.getAttribute('href'))
    return
  }

  const dateButton = event.target.closest('[data-date]')
  if (dateButton) {
    const date = dateButton.dataset.date
    if (saunaDateAvailability(date) <= 0) return
    state.sauna.date = date
    state.sauna.calendarMonth = `${date.slice(0, 7)}-01`
    if (saunaSlotAvailability(date, state.sauna.time) <= 0) {
      state.sauna.time = SAUNA_TIMES.find((time) => saunaSlotAvailability(date, time) > 0) || ''
    }
    if (state.sauna.type === 'shared') {
      state.sauna.guests = Math.min(state.sauna.guests, saunaSlotAvailability(date, state.sauna.time) || 1)
    }
    render()
    return
  }

  const calendarShiftButton = event.target.closest('[data-calendar-shift]')
  if (calendarShiftButton) {
    const month = new Date(`${state.sauna.calendarMonth}T12:00:00`)
    month.setMonth(month.getMonth() + Number(calendarShiftButton.dataset.calendarShift))
    state.sauna.calendarMonth = `${dateToISO(month).slice(0, 7)}-01`
    render()
    return
  }

  const campDateButton = event.target.closest('[data-camp-date]')
  if (campDateButton) {
    state.camping.date = campDateButton.dataset.campDate
    render()
    return
  }

  const packageDateButton = event.target.closest('[data-package-date]')
  if (packageDateButton) {
    const dateOption = Number(packageDateButton.dataset.packageDate)
    if (packageOfferAvailabilityCount(dateOption) === 0) return
    state.packageBooking.dateOption = dateOption
    if (packageAvailability(dateOption, state.packageBooking.packageId) <= 0) {
      state.packageBooking.packageId = Object.keys(PACKAGE_DEMO_AVAILABILITY[dateOption])
        .find((packageId) => packageAvailability(dateOption, packageId) > 0) || ''
    }
    render()
    return
  }

  const packageButton = event.target.closest('[data-package-id]')
  if (packageButton) {
    if (packageAvailability(state.packageBooking.dateOption, packageButton.dataset.packageId) <= 0) return
    state.packageBooking.packageId = packageButton.dataset.packageId
    render()
    return
  }

  const timeButton = event.target.closest('[data-time]')
  if (timeButton) {
    const remaining = saunaSlotAvailability(state.sauna.date, timeButton.dataset.time)
    if (remaining === null || remaining === 0) return
    state.sauna.time = timeButton.dataset.time
    if (state.sauna.type === 'shared') state.sauna.guests = Math.min(state.sauna.guests, remaining)
    render()
    return
  }

  const typeButton = event.target.closest('[data-booking-type]')
  if (typeButton) {
    state.sauna.type = typeButton.dataset.bookingType
    if (state.sauna.type === 'shared') {
      state.sauna.guests = Math.min(state.sauna.guests, selectedSaunaSlotAvailability() || 1)
    }
    const url = new URL(location.href)
    if (url.searchParams.has('type')) {
      url.searchParams.set('type', state.sauna.type)
      history.replaceState(history.state, '', `${url.pathname}${url.search}${url.hash}`)
    }
    render()
    return
  }

  const actionButton = event.target.closest('[data-action]')
  if (!actionButton) return

  const action = actionButton.dataset.action
  if (action === 'toggle-language') {
    state.language = state.language === 'sv' ? 'en' : 'sv'
    const url = new URL(location.href)
    url.searchParams.set('lang', state.language)
    history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
    render()
  } else if (action === 'continue') {
    const step = Number(new URLSearchParams(location.search).get('step')) || 1
    if (step === 1 && location.pathname === '/booking/sauna' && selectedSaunaSlotAvailability() <= 0) return
    if (step === 1 && location.pathname === '/booking/camping' && !isCampingDateAvailable()) return
    if (step === 1 && location.pathname === '/booking/packages' && packageOfferAvailabilityCount(state.packageBooking.dateOption) === 0) return
    updateStep(step + 1)
  } else if (action === 'previous-step') {
    const step = Number(new URLSearchParams(location.search).get('step')) || 1
    updateStep(Math.max(1, step - 1))
  } else if (action === 'guest-minus' || action === 'guest-plus') {
    const privateBooking = state.sauna.type === 'private'
    const maxGuests = privateBooking ? 10 : Math.max(1, Math.min(10, selectedSaunaSlotAvailability() || 1))
    const guestKey = privateBooking ? 'privateGuests' : 'guests'
    state.sauna[guestKey] = Math.min(maxGuests, Math.max(1, state.sauna[guestKey] + (action === 'guest-plus' ? 1 : -1)))
    render()
  } else if (action === 'night-minus' || action === 'night-plus') {
    state.camping.nights = Math.min(14, Math.max(1, state.camping.nights + (action === 'night-plus' ? 1 : -1)))
    render()
  } else if (action === 'camp-guest-minus' || action === 'camp-guest-plus') {
    state.camping.guests = Math.min(12, Math.max(1, state.camping.guests + (action === 'camp-guest-plus' ? 1 : -1)))
    render()
  } else if (action === 'package-enquiry') {
    if (!isSelectedPackageAvailable()) return
    const params = new URLSearchParams({
      topic: 'package',
      package: state.packageBooking.packageId,
      'date-option': String(state.packageBooking.dateOption),
    })
    navigate(`/contact?${params}`)
  } else if (action === 'confirm-sauna') {
    if (selectedSaunaSlotAvailability() <= 0) return
    updateStep(4)
  }
})

app.addEventListener('change', (event) => {
  const field = event.target
  if (field instanceof HTMLSelectElement && field.hasAttribute('data-admin-status')) {
    state.admin.status = field.value
    renderAdminResults()
    return
  }
  if (!(field instanceof HTMLInputElement)) return

  if (field.hasAttribute('data-camp-arrival')) {
    if (!field.value) {
      render()
      return
    }
    state.camping.date = field.value
    const departureDate = new Date(`${campingDeparture()}T12:00:00`)
    const arrivalDate = new Date(`${state.camping.date}T12:00:00`)
    if (departureDate <= arrivalDate) state.camping.nights = 1
    else state.camping.nights = Math.min(14, Math.max(1, Math.round((departureDate - arrivalDate) / 86400000)))
    render()
  } else if (field.hasAttribute('data-camp-departure')) {
    if (!field.value) {
      render()
      return
    }
    const arrivalDate = new Date(`${state.camping.date}T12:00:00`)
    const departureDate = new Date(`${field.value}T12:00:00`)
    state.camping.nights = Math.min(14, Math.max(1, Math.round((departureDate - arrivalDate) / 86400000)))
    render()
  }
})

app.addEventListener('input', (event) => {
  const field = event.target
  if ((field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) && field.form?.id === 'whole-inquiry-form') {
    const formData = new FormData(field.form)
    for (const key of Object.keys(state.wholeInquiry)) state.wholeInquiry[key] = String(formData.get(key) || '')
    field.form.querySelector('[role="status"]').hidden = true
  }
  if (field instanceof HTMLInputElement && field.hasAttribute('data-admin-search')) {
    state.admin.search = field.value
    renderAdminResults()
  }
  if (field instanceof HTMLInputElement && field.hasAttribute('data-camp-vehicle')) {
    state.camping.vehicle = field.value
  }
})

app.addEventListener('submit', (event) => {
  const form = event.target
  if (!(form instanceof HTMLFormElement)) return

  if (form.id === 'admin-login-form') {
    event.preventDefault()
    form.reset()
    navigate('/admin')
  } else if (form.id === 'whole-inquiry-form') {
    event.preventDefault()
    form.querySelector('[role="status"]').hidden = false
  } else if (form.id === 'sauna-contact-form') {
    event.preventDefault()
    if (selectedSaunaSlotAvailability() <= 0) return
    saveContactForm(form)
    updateStep(3)
  } else if (form.id === 'camping-contact-form') {
    event.preventDefault()
    if (!isCampingDateAvailable()) return
    saveContactForm(form)
    updateStep(3)
  } else if (form.id === 'private-inquiry-form') {
    event.preventDefault()
    const formData = new FormData(form)
    state.privateInquiry = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      desiredDate: String(formData.get('desiredDate') || '').trim(),
      details: String(formData.get('details') || '').trim(),
      sent: true,
    }
    updateStep(2)
  } else if (form.id === 'inquiry-form') {
    event.preventDefault()
    saveContactForm(form)
    state.inquirySent = true
    renderContact()
  }
})

window.addEventListener('popstate', render)

function meadowTuft(seed, flip, extra = '', detailed = false) {
  const blades = []
  for (let i = 0; i < (detailed ? 19 : 14); i += 1) {
    const x = 10 + ((i * 7 + seed * 3) % 80)
    const h = 90 + ((i * 37 + seed * 11) % 100)
    const bend = ((i * 13 + seed) % 30) - 15
    blades.push(`<path class="blade${i >= 14 ? ' meadow-detail' : ''}" style="animation-delay:${-((i * 0.7 + seed) % 7).toFixed(1)}s;animation-duration:${6 + (i % 4)}s" d="M${x} 200 Q${x + bend / 2} ${200 - h / 2} ${x + bend} ${200 - h}" />`)
  }
  const flowers = [[22, 70], [48, 40], [70, 85], [36, 110]].map(([x, y], i) => {
    const px = x + ((seed * 5 + i * 9) % 12)
    const leaves = detailed ? `<path class="meadow-leaf" d="M${px} ${y + 56} q-15 -13 -18 -4 q5 10 18 7 M${px} ${y + 76} q14 -14 18 -5 q-5 10 -18 8" />` : ''
    const bud = detailed ? `<path class="meadow-bud-stem" d="M${px} ${y + 44} q11 -12 12 -23" /><ellipse class="meadow-bud" cx="${px + 12}" cy="${y + 20}" rx="3" ry="5" />` : ''
    const detail = detailed ? `<circle cx="${px - 4}" cy="${y + 3}" r="2.7" /><circle cx="${px + 4}" cy="${y + 3}" r="2.7" /><circle class="meadow-heart" cx="${px}" cy="${y}" r="1.5" />` : ''
    return `<g class="bloom${detailed && i >= 2 ? ' bloom--minor' : ''}" style="animation-delay:${-(i * 1.3 + seed).toFixed(1)}s"><line x1="${px}" y1="200" x2="${px}" y2="${y + 6}" />${leaves}${bud}<circle cx="${px}" cy="${y}" r="5" /><circle cx="${px}" cy="${y - 7}" r="3.5" /><circle cx="${px - 6}" cy="${y - 3}" r="3.5" /><circle cx="${px + 6}" cy="${y - 3}" r="3.5" />${detail}</g>`
  })
  return `<svg class="meadow-tuft${flip ? ' meadow-tuft--right' : ''}${extra}" viewBox="0 0 100 200" preserveAspectRatio="xMidYMax meet" focusable="false">${blades.join('')}${flowers.join('')}</svg>`
}

const bee = (n) => `<svg class="bee bee--${n}" viewBox="0 0 40 30" focusable="false"><ellipse class="bee-wing" cx="15" cy="8" rx="7" ry="4.5"/><ellipse class="bee-wing" cx="24" cy="7" rx="7" ry="4.5"/><ellipse cx="20" cy="18" rx="12" ry="8" fill="#e6b422"/><path d="M15 11v14M21 10.5v15M27 11.5v13" stroke="#3a3028" stroke-width="3"/><circle cx="8" cy="18" r="4" fill="#3a3028"/></svg>`

const meadow = document.querySelector('#meadow')
meadow.innerHTML = `${meadowTuft(1, false)}${meadowTuft(4, true)}${bee(1)}${bee(2)}
  <div class="viewport-meadow">
    <div class="hero-meadow-side hero-meadow-side--left">${meadowTuft(1, false, '', true)}${bee(1)}</div>
    <div class="hero-meadow-side hero-meadow-side--right">${meadowTuft(4, true, '', true)}${bee(2)}</div>
  </div>`

const viewportMeadow = meadow.querySelector('.viewport-meadow')
const supportsMeadowClip = CSS.supports('clip-path', 'path(evenodd, "M0 0H100V100H0Z")')
let meadowClipFrame = null

function updateMeadowClip() {
  meadowClipFrame = null
  if (!document.body.classList.contains('is-home')) return
  if (!supportsMeadowClip) {
    viewportMeadow.classList.add('is-restricted', 'is-ready')
    return
  }

  const bounds = viewportMeadow.getBoundingClientRect()
  const boxes = []
  const addBox = (rect) => {
    const left = Math.max(0, rect.left - bounds.left - 4)
    const top = Math.max(0, rect.top - bounds.top - 4)
    const right = Math.min(bounds.width, rect.right - bounds.left + 4)
    const bottom = Math.min(bounds.height, rect.bottom - bounds.top + 4)
    if (left < right && top < bottom) boxes.push({ left, top, right, bottom })
  }
  app.querySelectorAll('a, button, input, textarea, select').forEach((element) => {
    if (element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden') addBox(element.getBoundingClientRect())
  })

  const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  while (walker.nextNode()) {
    const node = walker.currentNode
    const parent = node.parentElement
    if (!node.textContent.trim() || !parent || parent.closest('a, button, select, [aria-hidden="true"]')) continue
    const parentBounds = parent.getBoundingClientRect()
    if (parentBounds.bottom < bounds.top || parentBounds.top > bounds.bottom || getComputedStyle(parent).visibility === 'hidden') continue
    range.selectNodeContents(node)
    for (const rect of range.getClientRects()) addBox(rect)
  }

  // Merge overlapping exclusions so even-odd clipping cannot reveal their intersections.
  let merged = true
  while (merged) {
    merged = false
    for (let i = 0; i < boxes.length && !merged; i += 1) {
      for (let j = i + 1; j < boxes.length; j += 1) {
        const a = boxes[i]
        const b = boxes[j]
        if (a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top) {
          a.left = Math.min(a.left, b.left)
          a.top = Math.min(a.top, b.top)
          a.right = Math.max(a.right, b.right)
          a.bottom = Math.max(a.bottom, b.bottom)
          boxes.splice(j, 1)
          merged = true
          break
        }
      }
    }
  }
  const holes = boxes.map(({ left, top, right, bottom }) => `M${left} ${top}H${right}V${bottom}H${left}Z`).join(' ')
  viewportMeadow.style.clipPath = `path(evenodd, "M0 0H${bounds.width}V${bounds.height}H0Z ${holes}")`
  viewportMeadow.classList.add('is-ready')
}

function scheduleMeadowClip() {
  if (meadowClipFrame === null) meadowClipFrame = requestAnimationFrame(updateMeadowClip)
}

window.addEventListener('scroll', scheduleMeadowClip, { passive: true })
window.addEventListener('resize', scheduleMeadowClip)
new MutationObserver(scheduleMeadowClip).observe(app, { childList: true, subtree: true, characterData: true })
app.addEventListener('load', scheduleMeadowClip, true)
document.fonts?.ready.then(scheduleMeadowClip)
render()
scheduleMeadowClip()
