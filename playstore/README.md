# Strong Ninja: alles voor de Play Store

App-link (website): https://trackpixel.github.io/strong-ninja-app/
Privacybeleid: https://trackpixel.github.io/strong-ninja-app/privacy.html
Contact: rgibvba@gmail.com

## 1. Winkelvermelding (NL)

**App-naam (max. 30 tekens)**
Strong Ninja: Train & Groei

**Korte beschrijving (max. 80 tekens)**
Word elke dag sterker: kracht, sixpack, 300+ sporten, gordels en vrienden.

**Volledige beschrijving**
Strong Ninja is de trainingsapp voor tieners die sterker, fitter en gezonder willen worden, op een leuke en veilige manier.

💪 TRAINEN OP MAAT
- Programma's voor kracht, sixpack, kaaklijn, groei en Alles-in-1
- Start alles in één keer, gemixt: ronde 1 van alles, dan ronde 2
- Een bewegend poppetje doet elke oefening voor
- Grote timer op het volledige scherm, met rust en een stem die je leidt
- Camera-coach die je herhalingen telt (het beeld blijft op je gsm)

🏅 MEER DAN 300 SPORTEN
- Van voetbal, basket en volleybal tot judo, skateboarden en schaken
- Elke dag andere oefeningen per sport
- Train voor jouw positie: keeper, spits, smasher, opgever en meer
- Zet sporten in je trainingsschema; op die dagen verschijnen ze vanzelf in je training
- Sport niet gevonden? Vraag hem aan en hij komt in de collectie

✅ GEZONDE GEWOONTES
- Dagtaken voor slaap, water, eiwit en stretchen
- XP, streaks en gordels: van wit tot zwart
- Zie je groei, je records en je verwachte lengte

👫 SAMEN
- Vrienden, uitdagingen en wedstrijden
- Ninja Coach voor tips over trainen, slapen en motivatie

⌚ TOESTELLEN
- Verbind je hartslagband, fiets of roeitoestel via Bluetooth
- Wakkerstand: je scherm blijft aan tijdens het trainen

🌍 IN JOUW TAAL
Meer dan 25 talen, alles vertaald.

Veilig voor tieners: geen reclame, geen dieet- of calorieadvies, en je gegevens worden nooit verkocht.

## 2. Store listing (EN)

**App name:** Strong Ninja: Train & Grow
**Short description:** Get stronger every day: strength, abs, 300+ sports, belts and friends.
**Full description:**
Strong Ninja is the training app for teens who want to get stronger, fitter and healthier, in a fun and safe way.
- Programmes for strength, abs, jawline, growth and All-in-1
- Start everything at once, mixed: round 1 of everything, then round 2
- An animated figure shows every exercise
- Big full-screen timer with rest and a voice that guides you
- Camera coach that counts your reps (video stays on your phone)
- More than 300 sports with new drills every day, train for your position, add sports to your schedule
- Healthy habits: sleep, water, protein and stretching; XP, streaks and belts from white to black
- Friends, challenges and Ninja Coach
- Connect your heart rate strap, bike or rower via Bluetooth; Stay awake keeps your screen on
- More than 25 languages
Safe for teens: no ads, no diet or calorie advice, and your data is never sold.

## 3. Afbeeldingen (in het zip-bestand strong-ninja-playstore.zip)
- Icoon 512 x 512: `icon-512.png`
- Feature graphic 1024 x 500: `feature-graphic-1024x500.png`
- 8 gsm-screenshots 1080 x 1920: map `screenshots/` in het zip-bestand (in deze volgorde uploaden)

## 4. Categorie en doelgroep
- Categorie: Gezondheid en fitness
- Tags: training, fitness, sport
- Doelgroep (leeftijd): 13 tot 15, 16 tot 17, 18+. NIET "jonger dan 13" aanvinken: anders valt de app onder het Families-programma met extra strenge regels.
- Advertenties: Nee
- Inhoudsclassificatie (IARC-vragenlijst): geen geweld, geen grof taalgebruik. Wel "gebruikers kunnen met elkaar communiceren" (vrienden en uitdagingen) en "deelt locatie: nee". Verwacht resultaat: PEGI 3 of 12.

## 5. Gegevensveiligheid (Data safety)
- Verzamelt of deelt de app gegevens? Ja, verzamelen. Niet delen met derden voor hun eigen gebruik.
- Versleuteld onderweg: Ja (https).
- Kan de gebruiker verwijderen vragen? Ja: in de app (Profiel, Account verwijderen) en via mail.
- Verzamelde gegevens:
  - Persoonlijke info: e-mailadres (account), naam (ninjanaam). Doel: app-functionaliteit, accountbeheer.
  - Foto's: profielfoto (optioneel). Doel: app-functionaliteit.
  - Gezondheid en fitness: trainingen, records, lengte. Doel: app-functionaliteit.
  - App-activiteit: interacties in de app, online status. Doel: app-functionaliteit, fraudepreventie.
  - Berichten: berichten aan de coach (als de AI-coach aan staat, worden ze door Google Gemini verwerkt). Doel: app-functionaliteit.
- Camera: niet verzameld (alleen verwerkt op het toestel, niets wordt verstuurd).
- Locatie: niet verzameld. (Android vraagt locatie alleen omdat Bluetooth-scannen dat vereist.)

## 6. Stappenplan voor papa (nog NIET publiceren)
1. Google Play Console-account maken op play.google.com/console met je eigen account (eenmalig 25 dollar, identiteitscontrole). Dit moet een volwassene doen.
2. Op www.pwabuilder.com de link https://trackpixel.github.io/strong-ninja-app/ invullen en "Package for stores", dan "Android" kiezen.
   - Package ID: be.rgi.strongninja (of een andere naam, dit kan later niet meer veranderen)
   - App name: Strong Ninja, Launcher name: Strong Ninja
   - Start URL: /strong-ninja-app/?src=twa (zo weet de app dat ze de Play-versie is en verbergt ze de winkel)
   - Laat PWABuilder een nieuwe signing key maken en BEWAAR het zip-bestand en het wachtwoord heel goed (zonder die sleutel kan je de app nooit meer bijwerken).
3. In Play Console een nieuwe app maken, de .aab uit de zip uploaden bij "Interne test" en de teksten en afbeeldingen hierboven invullen.
4. In Play Console bij App-integriteit de SHA-256-vingerafdruk van "App signing key" kopiëren.
5. Het bestand `assetlinks.json` uit de PWABuilder-zip aanvullen met die vingerafdruk en online zetten op https://trackpixel.github.io/.well-known/assetlinks.json. Daarvoor is een aparte GitHub-repo nodig met de naam `TrackPixel/trackpixel.github.io` en daarin de map `.well-known`. Zonder dit bestand toont de app een adresbalk bovenaan.
6. Eerst testen bij "Interne test" (op je eigen gsm), daarna pas "Productie".

## 7. Let op voor de Play Store
- De winkel (skins, thema's, supporter) is verborgen in de Play-versie. Digitale aankopen mogen in de Play Store alleen via Google Play Billing. Wil je ze ook in de Play-app verkopen, dan moet dat via Google Play Billing (Digital Goods API).
- Accounts voor -13: de app vraagt toestemming van een ouder. Hou de doelgroep op 13+ in Play Console.
- De AI-coach werkt pas als "Firebase AI Logic" aan staat in het Firebase-project (Gemini Developer API, gratis niveau).
