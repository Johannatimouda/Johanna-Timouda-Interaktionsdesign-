# Loimos · webbprototyp

En responsiv och klickbar prototyp av Loimos webbplats på Holmön. Startsidan finns på svenska och engelska. Bokningsflödena för bastu, camping, Hela Loimos och paketdatum, samt paketsidor, event, kontaktformulär och en enkel arrangörsvy är lokala prototypinteraktioner – ingen backend, kalenderintegration eller betalning är ansluten.

## Kör lokalt

```sh
npm ci
npm run dev
```

Vite visar den lokala adressen i terminalen. Prova navigeringen från startsidan, byt språk med språkknappen och gå igenom bastu-, camping-, Hela Loimos- eller paketdatumflödet. Även `/events`, `/contact`, `/booking/sauna`, `/booking/camping`, `/booking/packages` och `/admin` går att öppna direkt.

## Teknik

Projektet använder Vite och den befintliga JavaScript/CSS-startpunkten i `src/app.js`. All text i prototypen använder Instrument Serif. Bokningsvyerna använder Loimos-logotypen och situationsanpassade bastu-, camping- och strandbilder.

Startsidan använder den transparenta Loimos-logotypen, hero-, bastu- och campingbilder samt den tillhandahållna illustrerade kartan. Kartans markerade platser och platslänkar är klickbara; engelska kartetiketter visas ovanpå illustrationen. Språkväxling, navigering och lokala bokningsflöden är klickbara; paket-, event-, kontakt- och adminvyerna finns kvar som prototyprutter.

Bokningsflödena visar även tydligt markerad exempeltillgänglighet: bastutider med kvarvarande platser, fullbokade/otillgängliga datum, campingplatser och paketdatum/erbjudanden. Detta är statisk prototypdata och ändrar inte någon kalender eller extern bokningstjänst.

Administrationsvyn på `/admin` visar endast exempelbokningar med sökning, statusfilter och detaljer. Sidfoten länkar till en simulerad inloggning, men vyn saknar verkligt åtkomstskydd och är inte kopplad till bokningsflödena.

För en framtida riktig lösning behövs en databas och ett API för bokningar och tillgänglighet, säker administratörsinloggning med behörighetsroller, hantering av bokningsstatus och samtidiga bokningar samt notifieringar till gäst och värd.
