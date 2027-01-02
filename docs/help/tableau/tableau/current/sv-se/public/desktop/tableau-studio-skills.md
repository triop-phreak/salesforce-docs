---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54a35036470a520ad6ed481b09e99c4a1147f817d2ac919f8450040ee9483ee8
title: Lägga till Tableau Studio-färdigheter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4c467c6c94a437d7e0907af3556c14c16890aa77dba836ca3b1b910da8bc7e0
description: Tableau Studio-färdigheter är utvalda funktioner och återanvändbara analysarbetsflöden som ger Tableau Agent möjlighet att utföra specialiserade uppgifter i Tableau Studio
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till Tableau Studio-färdigheter

Tableau Studio-färdigheter är utvalda funktioner och återanvändbara analysarbetsflöden som ger Tableau Agent möjlighet att utföra specialiserade uppgifter i Tableau Studio.

Varje färdighet ger Tableau Agent verktyg för att mer effektivt utföra en viss uppgift – oavsett om det handlar om att granska en arbetsbok, felsöka en felaktig beräkning, kontrollera datakvalitet eller rensa duplicerade arbetsblad.Du beskriver helt enkelt det du vill uppnå på vanligt språk, så identifierar Tableau Agent automatiskt en lämplig färdighet att anropa, direkt i ditt utvecklingsarbetsflöde.

Tableau Studio installeras med ett litet antal inbyggda färdigheter.Du kan hitta och installera fler färdigheter på Tableau Exchange eller skapa egna anpassade färdigheter.

## Så fungerar färdigheter

Varje färdighet har en kort lista med aktiveringsfraser.När du ställer en fråga till Tableau Agent som matchar någon av de fraserna hämtar agenten motsvarande färdighet automatiskt.Du behöver inte öppna eller köra färdigheten själv.Varje färdighet har dessutom ett eget snedstreckskommando för direkt åtkomst.

Om agenten saknar en färdighet besvarar den din förfrågan med hjälp av allmän kunskap.Om agenten har rätt färdighet installerad följer den steg för steg ett beprövat arbetsflöde för den specifika uppgiften, kontrollerar sitt arbete och berättar tydligt för dig vad den kunde eller inte kunde göra.

## Vilka typer av färdigheter finns tillgängliga?

Färdigheter har grupperats i sju olika kategorier för att du enkelt ska kunna hitta rätt färdighet för uppgiften:

| Kategori | Vad de hjälper till med |
| --- | --- |
| Analysstöd | Bredare analysuppgifter: orientera sig i en ärvd arbetsbok, skapa konsekvensanalyser, skriva genomgångar för presentatörer och förklara instrumentpaneler för icke-tekniska intressenter. |
| Utveckling och design | Planera eller utvärdera instrumentpaneler: layout, färg, verktygstips, kommentarer, visualiseringskritik och telefonlayouter. |
| Beräkningar | Läsa, skriva, refaktorera, översätta (till exempel från SQL eller DAX), dokumentera, förklara, felsöka och optimera beräknade fält. |
| Innehållskvalitet | Hygienkontroller: stavning, lokaliseringsberedskap, diagramtypanpassning, enhetlig formatering, bildtexter och omskrivningar av verktygstips. |
| Data och modell | Datakällor, kopplingar, relationer, scheman, extrakt och geografiska roller. |
| Publicering och driftsättning | Förbereda en arbetsbok för överlämning: förhandskontroller, publiceringsberedskap, prestanda, rensning och identifiering av duplicerade blad. |
| Meta (endast för Tableau-administratörer) | Färdigheter som rör själva Studio: komma igång, lära dig grunderna i Tableau, prompttips samt att skapa eller betygsätta dina egna färdigheter. |

## Var du hittar färdigheter

Färdigheter delas in i två huvudtyper: inbyggda färdigheter och anpassade färdigheter.

### Inbyggda färdigheter

Tableau Studio installeras med många färdigheter som skapats av Tableau för att hjälpa dig att komma igång.Vi lägger ofta till nya inbyggda färdigheter.

1. För att visa listan över inbyggda färdigheter navigerar du till Tableau Agent.
2. Använd snedstreckskommandot i chattrutan om du vill visa de färdigheter som redan finns inbyggda, tillsammans med en kort beskrivning av vad de gör.
3. Du kan hitta specifika färdigheter genom att bläddra i listan över färdigheter eller skriv en sökfråga i sökrutan.

### Anpassade färdigheter

Du kan utöka Tableau Agent utöver standardfunktionerna genom att skapa en egen färdighet eller hitta färdigbyggda färdigheter på Tableau Exchange som passar för din arbetsuppgift.

På Tableau Exchange kan du göra följande:

- Söka efter nyckelord
- Bläddra per kategori
- Filtrera per tagg

Varför inte installera allting?Varje färdighet som installeras tävlar om agentens uppmärksamhet när den bestämmer hur den ska svara.Genom att bara installera de färdigheter du behöver bibehåller du agentens fokus, vilket ökar sannolikheten för att rätt färdighet används.

### Så här kommer du åt och använder färdigheter

#### Använda en inbyggd färdighet

Skriv en begäran där du förklarar vad du vill göra på naturligt språk i Studio-agenten. Till exempel:

”Jag är ny här” eller ”Var börjar jag?” startar Onboarding Concierge (onboarding-guiden).”Lär mig Tableau” eller ”Vad är kortet Markeringar?” startar Studio Primer (Introduktion till Studio).”Varför gjorde inte agenten detta?” eller ”Vilken färdighet ska jag använda för …?” startar Prompt Coach (Prompt-coachen).

#### Installera en färdighet från Tableau Exchange

1. Gå till Fler åtgärder i det övre högra verktygsfältet i chattrutan i Tableau Agent och välj Färdigheter.
2. välj \+ Lägg till färdighet
    
    Dialogrutan Skills Exchange öppnas i ett nytt fönster.
    
    \[infoga skärmbild\]
3. Sök efter det du behöver eller bläddra per kategori.
4. Välj en färdighet för att läsa mer om vad den gör och exempel på fraser som utlöser den.
5. Välj Ladda ner.

Färdigheten laddas ner till din instans av Tableau Agent och visas längst ner i listan över färdigheter när den är redo att användas.

#### Skapa en anpassad färdighet

1. Skicka en prompt till Tableau Agent med en begäran om att ”skapa en färdighet” eller välj /skill-creator.
2. Följ de stegvisa instruktionerna som visas i Skill Creator (Färdighetsutvecklaren).
3. När det är klart kan du be Tableau Agent att granska det med färdigheten Skill Grader (Färdighetsbedömaren, /skill-grader-studio).

### Köra en färdighet

Det finns två sätt att starta en färdighet när den väl har installerats:

- **Beskriv det du vill ha gjort**.Till exempel ”kontrollera den här datakällans datakvalitet”.Tableau Agent matchar din begäran med rätt färdighet.
- **Använd ett snedstreckskommando**.Vissa färdigheter kan även startas med ett snedstreckskommando, till exempel /datareview.\[TBD: bekräfta vilka färdigheter som stödjer snedstreckskommandon och var användarna kan hitta listan\]

## Tips för att få rätt färdighet

- Beskriv uppgiften specifikt: ”granska den här arbetsboken innan du publicerar” fungerar bättre än ”kontrollera det här”.
- Öppna arbetsboken du vill arbeta med innan du frågar, så att Tableau Agent kan läsa den.
- Om fel eller ingen färdighet körs, så gör du en begäran till Prompt Coach (Prompt-coachen): ”Hjälp mig att formulera det här.”Då får du en rad som du kan klistra in, där färdighetens utlösare anges exakt.
- Färdigheter talar om för dig när de inte kan utföra en del av en uppgift och vad de gjorde i stället.Läs sammanfattningen i slutet av varje svar.

### Se även

Utvecklarguide för Tableau Studio \[kommande: länk\]

Färdigheter på Tableau Exchange \[kommande: länk\]