---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2dad9165ee300198e9c9799de55ee64975195df82feaf4d12995d2a40b42a7f
title: Använda Tableau Agent för Tableau Studio
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0558400234f4105db555a609a14b7a6adcae8631b03f54ac7feefd1ece522802
description: Tableau Agent är en AI-driven utvecklingsassistent som finns inbyggd i Tableau Studio och du kan använda för att skapa och förfina visualiseringar genom naturliga konversationer
---
[Hoppa till huvudinnehåll](#main-content)

# Använda Tableau Agent för Tableau Studio

Tableau Agent är en AI-driven utvecklingsassistent som finns inbyggd i Tableau Studio och du kan använda för att skapa och förfina visualiseringar genom naturliga konversationer.I stället för att manuellt konfigurera diagram, beräknade fält och arbetsblad från grunden beskriver du helt enkelt det du vill ha, så tar Tableau Agent hand om resten och föreslår, bygger och tillämpar ändringar direkt i Tableau Studio utifrån din anslutna datakälla.

## Allmänna krav

Se till att följande krav har uppfyllts:

1. Ladda ner och installera Tableau Desktop version 2026.3.1 och säkerställ att din produktnyckel är provisionerad för Tableau Studio.
2. Kontrollera att du har minst platsbehörigheten Creator.
3. Aktivera Tableau Agent för din plats.
4. Logga in på en Tableau-webbplats som har en giltig licens:
    
    **Tableau Cloud**: Kräver Tableau Cloud+, Tableau+ eller en plats med en provversion av Tableau Cloud.Mer information finns i [Aktivera AI för Tableau på din Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (version 2026.3 och senare): Kräver Tableau Server+.Om du använder en anpassad gateway med OAuth-autentisering är Tableau Agent på instrumentpaneler inte tillgängligt.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

**Obs!** Om du inte har Tableau+, Tableau Cloud+ eller Tableau Server+ kan du använda en ny Tableau Cloud-plats med provversion för att utforska Tableau Studio.Provversionen skapar en ny Tableau Cloud-plats som är skild från alla befintliga platser.Börja med att [registrera dig för en provversion](https://www.tableau.com/sv-se/products/trial).Logga sedan in på provversionsplatsen som platsadministratör och aktivera Tableau Agent.Mer information finns i [Aktivera AI i Tableau med en Tableau Cloud-provversion för en ny plats.](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
Om du använder Tableau+, Tableau Cloud+ eller Tableau Server+ behöver du ingen provversion.Ladda ner den senaste versionen av Tableau Desktop och logga in med dina inloggningsuppgifter.Platsadministratörer måste aktivera platsinställningen för Tableau Agent för alla användare.

## Konfigurera Tableau Agent

Första gången du startar Tableau Agent måste du godkänna Anthropics slutanvändaravtal och välja en projektkatalog där du ska lagra dina projektfiler.

### Anropa Tableau Agent

Du kan anropa agenten på två sätt:

- Menyn Tillägg: Visa menyn Tillägg och välj Tableau Agent.
- Tableau Agent-ikonen: Välj Agent-ikonen som finns till höger i verktygsfältet i Tableau Studio.

### Godkänn Anthropics slutanvändaravtal

Innan använder Tableau Agent i Tableau Studio måste du godkänna Anthropics slutanvändaravtal när du uppmanas att göra det.

1. Starta Tableau Studio.
2. Anropa Tableau Agent.
3. Granska och godkänn Anthropics slutanvändaravtal för att gå vidare.
4. Om din organisation hanterar policyer centralt ska du kontrollera om ytterligare godkännanden från administratörer krävs.

### Så skyddar Tableau Agent dina data

Tableau Agent skyddar dina data och dina interaktioner på olika sätt beroende på om Tableau-platsen du är ansluten till ligger på Tableau Cloud eller Tableau Server:

- **Tableau Cloud:** Tableau Agent drivs av Einstein Förtroendelager.När du interagerar med agenten lagras varken dina data eller konversationer av LLM-tjänsten, och kunddata används aldrig för att träna globala modeller.
- **Tableau Server**: Tableau Agent ansluter direkt till din organisations utsedda LLM-leverantör.Eftersom sådana förfrågningar kringgår Einstein Förtroendelager regleras skydd för personligt identifierbar information, datalagring och säkerhet strikt av organisationens företagsavtal med LLM-leverantören.

Om du använder standardkonfigurationen för Tableau Agent utan att ansluta till en anpassad Salesforce-organisation ansluts du automatiskt till en delad och säker Salesforce-organisation.I standardkonfigurationen är Einstein Förtroendelager och generativ AI föraktiverade, vilket säkerställer att dataskydd finns på plats direkt från start.

Om du är ansluten till en konfigurerad Salesforce-organisation använder Einstein Förtroendelager mönsterbaserad datamaskering för att skydda personligt identifierbar information (PII) innan några promptar skickas till LLM-tjänsten.

Einstein Förtroendelager är en säker AI-arkitektur, som ingår i Salesforce-plattformen.Det består av avtal, säkerhetsteknik samt data- och integritetskontroller som används för att skydda företaget när ni utforskar lösningar med generativ AI.

För att ge ett extra säkerhetslager ser Einstein Förtroendelager till att LLM-tjänsten glömmer både prompten och svaret så snart bearbetningen slutförts.

Läs mer i [AI i Tableau och förtroende.](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm)

## Använda Tableau Agent som stöd för visualisering av dina data

Med inbyggda diagrammallar, Tableau-färdigheter och nära integrering med Tableaus utvecklingsplattform är Tableau Agent utformat för att hjälpa dig komma snabbare från rådata till meningsfulla insikter.

När du har Tableau Agent-fönstret öppet kan du använda naturligt språk för att skapa visualiseringar, felsöka beräkningar eller brainstorma fram det bästa sättet att presentera din berättelse.

Fråga efter det diagram du vill ha, till exempel ett stapeldiagram, linjediagram, vattenfallsdiagram eller låddiagram.Agenten väljer en matchande mall (”Matchar mall” visas i chatten) och binder om den till din datakälla och dina fält.Det finns inget mallgalleri att bläddra i eftersom det bara är agenten som kan använda mallarna.Studio kan även använda bokmärken (.tbm-filer) från din mapp Bokmärken som mallar.

Tableau-färdigheter är skriftliga instruktioner för en viss typ av uppgift.Du kan hitta dem i Skill library (Färdighetsbiblioteket).Agenten använder en färdighet när den passar uppgiften, eller så kan du anropa en färdighet själv med /skill-name.

### Få åtkomst till din chatthistorik

Använd chatthistoriken för att fortsätta från en tidigare punkt i arbetet i stället för att börja om från början i varje ny session.

1. Öppna Chatthistorik i det övre högra hörnet i Agent-fönstret.
2. Sök i dina tidigare chattar efter ämne.
3. Starta en ny chatt när du vill utgå från ett rent sammanhang.
4. För att undvika dubbelarbete kan du när det är lämpligt återanvända tidigare utdata och resurser.

Tableau Agent kan minnas detaljer mellan chattar, till exempel dina preferenser och information om ditt arbete, och använda de uppgifterna för att anpassa sina svar.Det finns inget sätt att visa eller hantera minnen i Tableau Agent-fönstret.Agenten skriver dem till en mapp under Min Tableau-lagringsplats: Min Tableau-lagringsplats/Tableau Agent/.memories.

### Använda agentlägen

Tableau Studio har stöd för olika arbetssätt beroende på hur komplicerad eller tidskrävande uppgiften är.

#### Planeringsläge

Använd planeringsläget för längre, tankekrävande eller tokenintensiva uppgifter.

- Det är bäst lämpat för flerstegsanalyser och förfrågningar där det finns fler tvetydigheter.
- I det här läget uppmuntras agenten till medvetet resonerande innan åtgärder vidtas.
- Det är användbart när du väntar dig iterativ planering och förfining.

#### Läge för automatisk körning

Använd läget för automatisk körning

- Agenten körs med färre avbrott för rutinflöden.
- Det här läget är perfekt när du vill ha snabbare körning från början till slut.
- Det fungerar bäst i kombination med en betrodd projektkonfiguration och tydliga promptar.

### Använda färdigheter

Tableau Studio-färdigheter är utvalda funktioner och återanvändbara analysarbetsflöden som hjälper Tableau Agent utföra specialiserade uppgifter i Tableau Studio.I stället för att utföra repetitiva eller invecklade processer manuellt – exempelvis kontrollera datakvaliteten, felsöka trasiga beräkningar, granska arbetsböcker eller rensa dubbletter av arbetsblad – kan du beskriva vad du vill uppnå på vanligt språk.Tableau Agent identifierar och tillämpar sedan rätt färdighet automatiskt, direkt i ditt utvecklingsarbetsflöde.

Det finns två grundläggande kategorier av färdigheter: inbyggda färdigheter och anpassade färdigheter.

#### Inbyggda färdigheter

Tableau Studio installeras med många färdigheter som skapats av Tableau för att hjälpa dig att komma igång.Vi lägger ofta till nya inbyggda färdigheter.

#### Anpassade färdigheter

Du kan utöka Tableau Agent utöver standardfunktionerna genom att skapa en egen färdighet eller hitta färdigbyggda färdigheter på Tableau Exchange som passar för din arbetsuppgift.

### Redigera ett tidigare meddelande

Redigera ett tidigare meddelande för att gå tillbaka till en tidigare punkt i chatten och välja en annan riktning.Använd funktionen när konversationen för en prompt spårar ur eller om du vill jämföra alternativa riktningar.

Om du redigerar ett meddelande är det bara konversationen som ändras.Ändringar som agenten gjort i din arbetsbok ångras inte, vilket betyder att alla blad, beräkningar och formateringar som den har skapat förblir som de är.Du kan återställa ändringar i arbetsboken med Ångra i Tableau.

1. Hovra över meddelandet som du vill ändra i Tableau Agent-fönstret.
2. Välj redigeringsikonen (pennan).
3. Redigera meddelandet och välj sedan Skicka.Du kan ångra dina ändringar genom att välja Avbryt.

**Obs!** Du kan inte redigera det första meddelandet i en chatt.Om du skulle behöva rulla tillbaka en chatt så långt startar du istället en ny chatt.