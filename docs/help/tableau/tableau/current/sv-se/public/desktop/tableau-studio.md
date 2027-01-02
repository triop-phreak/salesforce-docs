---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1340345316d70dc2550e28e1e921fdc9b12e3535f8a651b6ca24b2676240a3d
title: Komma igång med Tableau Studio
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b603b8e7f24fdd12299b065e68e10d84cfc4a660fc70d75a51e02fbdb171866
description: Tableau Studio tar med sig kraften hos Tableau Agent in i den Tableau Desktop-upplevelse du redan känner till och älskar
---
[Hoppa till huvudinnehåll](#main-content)

# Komma igång med Tableau Studio

Tableau Studio tar med sig kraften hos Tableau Agent in i den Tableau Desktop-upplevelse du redan känner till och älskar.Den här guiden är utformad för att hjälpa dig effektivisera ditt utvecklingsarbete och presenterar viktiga funktioner från hela plattformen: navigering på den omdesignade startsidan, sömlös anslutning till dina datakällor och användning av AI-stöd med Tableau Agent.Du får också lära dig att optimera din visuella arbetsyta med läget Arbetsyta och utöka funktionaliteten med anpassade tillägg för arbetsytor och paket.

## Allmänna krav

Se till att följande krav har uppfyllts:

1. Ladda ner och installera Tableau Desktop version 2026.3.1 och säkerställ att din produktnyckel är provisionerad för Tableau Studio.
2. Kontrollera att du har minst platsbehörigheten Creator.
3. Aktivera Tableau Agent för din plats.
4. Logga in på en Tableau-webbplats som har en giltig licens:
    
    - **Tableau Cloud**: Kräver Tableau Cloud+, Tableau+ eller en provversion av en ny plats i Tableau Cloud.Mer information finns i [Aktivera AI för Tableau på din Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).
    - **Tableau Server** (version 2026.3 och senare): Kräver Tableau Server+.Om du använder en anpassad gateway med OAuth-autentisering är Tableau Agent på instrumentpaneler inte tillgängligt.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

**Obs!** Om du inte har Tableau+, Tableau Cloud+ eller Tableau Server+ kan du använda en ny Tableau Cloud-plats med provversion för att utforska Tableau Studio.Provversionen skapar en ny Tableau Cloud-plats som är skild från alla befintliga platser.Börja med att [registrera dig för en provversion](https://www.tableau.com/sv-se/products/trial).Logga sedan in på provversionsplatsen som platsadministratör och aktivera Tableau Agent.Mer information finns i [Aktivera AI i Tableau med en Tableau Cloud-provversion för en ny plats.](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
Om du använder Tableau+, Tableau Cloud+ eller Tableau Server+ behöver du ingen provversion.Ladda ner den senaste versionen av Tableau Desktop och logga in med dina inloggningsuppgifter.Platsadministratörer måste aktivera platsinställningen för Tableau Agent för alla användare.

## Startsida

När du öppnar Tableau Studio är det första du ser den nya startsidan.Den har fått en ny, visuellt uppdaterad design som gör det enklare för dig att komma igång och som är uppbyggd kring Tableau Agent-fältet.

Startsidan återspeglar Tableaus chattbaserade utvecklingsmetod.Målet är att erbjuda en ny utvecklingsupplevelse som inte utelämnar några funktioner och som låter erfarna användare gå vidare direkt till i det fullständiga Tableau-gränssnittet de redan känner till.

Därifrån kan du använda naturligt språk för att arbeta med dina data via Tableau Agent.Agenten använder den anslutna datakällan för att föreslå, bygga och använda ändringar direkt i Tableau Studio.

### Ansluta till data

När du väljer Anslut i Tableau Studio visas den nya menyn Anslut, som fått en ny och förenklad design som gör det smidigare för dig att komma åt dina data.I stället för en lång lista med filtyper och servrar får du fyra tydliga alternativ att välja mellan: Publicerade datakällor, Filer, Kopplingar och Sparade datakällor.Varje alternativ har en ikon och en kort beskrivning, så att du kan se vad det gör innan du väljer det.

Menyn Anslut är utformad med samma syfte som resten av den nya upplevelsen: att ge dig ett nytt sätt att börja där alla funktioner finns kvar.Filtyperna och databaserna som du tidigare kunde hitta i rutan Anslut är fortfarande tillgängliga.Nu kan du nå dem via Filer och kopplingar, där du kan söka i den fullständiga listan över källor.

Därifrån kan du ansluta till data som publicerats på din server, öppna en fil på din dator, ansluta till en server eller molndatabas eller återansluta till en datakälla du har sparat.Så snart anslutningen har upprättats kan Tableau Agent börja arbeta med din datakälla.

## Tableau Agent

Tableau Agent är en AI-driven utvecklingsassistent som finns inbyggd i Tableau Studio och du kan använda för att skapa och förfina visualiseringar genom naturliga konversationer.I stället för att manuellt konfigurera diagram, beräknade fält och arbetsblad från grunden beskriver du helt enkelt det du vill ha, så tar Tableau Agent hand om resten och föreslår, bygger och tillämpar ändringar direkt i Tableau Studio utifrån din anslutna datakälla.

### Använda Studio-färdigheter

Tableau Studio-färdigheter är utvalda funktioner och återanvändbara analysarbetsflöden som utökar funktionaliteten hos Tableau Agent och samtidigt bevarar centrala utvecklingskontroller, inklusive huvudarbetsytan, chattgränssnittet och snedstreckskommandon.De ger stegvisa instruktioner för specialiserade uppgifter – som att granska datakvalitet, felsöka beräkningar eller granska arbetsböcker – utan att du behöver öppna eller köra dem manuellt.

Även om Tableau-färdigheter har likheter med allmänt agentstöd, så skiljer de sig åt på följande sätt:

- **Tillförlitlig körning:** allmänt stöd bygger på bred modellkapacitet och öppna formuleringar, medan installerade färdigheter följer beprövade, stegvisa arbetsflöden som är skräddarsydda för specifika uppgifter.
- **Utlösningsmekanism**: allmänna promptar kräver beskrivande förklaringar, medan färdigheter aktiveras automatiskt via korta utlösningsfraser eller snedstreckskommandon.
- **Ursprung**: inbyggda färdigheter är förinstallerade i Tableau Studio, medan anpassade färdigheter för specialiserade arbetsflöden kan skapas eller laddas ner från Tableau Exchange.

Mer information om färdigheter finns i [Lägga till Tableau Studio-färdigheter](https://help.tableau.com/current/pro/desktop/sv-se/tableau-studio-skills.htm).

### Vibe-kodade tillägg

Med vibe-kodning behöver du inte längre ha utvecklarexpertis för att kunna bygga ett Tableau-tillägg.Du kan enkelt skapa tillägg bara genom att beskriva dina behov på vanligt språk.

Tableau Agent skapar kodstrukturen, läser, patchar, validerar och publicerar tillägg – även till personliga utrymmen.Utvecklingsfunktionerna väljer en lämplig yta och ett lämpligt värdläge automatiskt, och stödjer tillägg för visualiseringar, paneler och arbetsytor.

## Arbetsyteläge

Läget Arbetsyta utökar din visuella arbetsyta samtidigt som du behåller grundläggande utvecklingskontroller, inklusive huvudverktygsfältet (ångra/gör om, presentation, fokus, Visa mig och kontroller för Tableau Agent), fliken Datakälla och statusfältet längst ned.Det döljer fliken Data, rad- och kolumnhyllorna samt korten för markeringar, filter och sidor.

Även om det liknar presentationsläget skiljer sig läget Arbetsyta på följande sätt:

- **Tillståndsbeständighet:** inställningarna för presentationsläget sparas i .twb-filen och återställs när den öppnas igen.Tillståndet för läget Arbetsyta sparas inte, så det återställs när arbetsboken öppnas igen.
- Synligt huvudverktygsfält: huvudverktygsfältet förblir synligt i läget Arbetsyta, men döljs i presentationsläget.

- **Fliken Datakälla och statusfältet:** i arbetsyteläget är båda tillgängliga, medan presentationsläget döljer dem.

## Tillägg för arbetsytor

Tillägg för arbetsytor är en typ av Tableau-tillägg som körs på arbetsytenivå och därför inte är kopplade till enskilda arbetsböcker.De lägger till anpassade program i sidopanelen i Tableau Studio.Programmen läses in lokalt från mappen Min Tableau-lagringsplats.

1. Om du vill lägga till ett tillägg för arbetsyta laddar du ner tilläggets .trex-fil och placerar den i din Tableau-lagringsplats.
2. I Tableau Studio väljer du Tillägg och sedan Lägg till tillägg för arbetsyta.
3. I dialogrutan som visas navigerar du till din Tableau-lagringsplats och väljer tillägget du vill läsa in.

Obs! Tillägg för arbetsytor kan inte paketeras i .twbx-filer.Om ett tillägg kommer till dig i ett importerat paket använder du Importera paket.

Mer information om tillägg för arbetsytor finns i [Använda tillägg för arbetsytor](https://help.tableau.com/current/pro/desktop/sv-se/tableau-studio-workspace-extensions.htm).

## Paket

I paket kan du samla webbinnehåll tillsammans med tillägg – såsom tillägg för arbetsytor, visualiseringar och instrumentpaneler – direkt i en .twbx-fil för att förenkla delning.

Du kan anpassa paket genom att redigera dem med Tableau Agent eller packa upp källfilerna och ändra dem i en IDE.

Åtkomst och distribution hanteras via behörigheter: vanliga arbetsboksbehörigheter reglerar användning, publicering kräver publiceringsbehörigheter och platsadministratörer kontrollerar övergripande tillgänglighet, popup-beteende och källor för nedladdning.

Administratörer kan aktivera paket på en plats genom att navigera till Inställningar och välja Paket.

## Andra artiklar i det här avsnittet