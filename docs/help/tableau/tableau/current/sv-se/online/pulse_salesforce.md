---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a75136c3ed189b40205b66e5a8a0d68ab4d2aeadc8a9e1c45ef5a0390002230
title: Konfigurera Pulse-appen för Salesforce
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_salesforce.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d23713078d011bfe56cbaf99a76de23bb3fad2dd8e6398ce2e4a2776dcdeb447
description: Set up the Pulse for Salesforce app to surface metrics in Salesforce.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Pulse-appen för Salesforce

> [!IMPORTANT]
> 
> **Viktigt:** Från och med den 1 augusti 2025 är Pulse for Salesforce inte längre tillgängligt för nyförsäljning. Pulse for Salesforce-funktionerna är bara tillgängliga om du redan har köpt programmet. Med [Tableau Next](https://www.tableau.com/sv-se/products/tableau-next) får organisationen tillgång till agentisk analys som är helt integrerad med Salesforce-plattformen, bland annat många av kärnfunktionerna i Pulse for Salesforce, som mätvärdessammanfattningar.

Pulse for Salesforce-programmet integrerar Tableau Pulse med dina Salesforce-data. Med programmet kan dina användare utforska statistik om sina data och få insikter direkt i Salesforce. Mer information om Tableau Pulse finns i [Om Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_about.htm).

Programmet automatiserar processen att koppla Tableau till Salesforce. Du måste slutföra stegen i både din Salesforce-organisation och på din Tableau-plats för att konfigurera programmet. När en anslutning mellan Salesforce och Tableau har upprättats förbereder programmet dina data och skapar sedan mätvärden för försäljning, möjligheter och mycket mer. Användare som har tilldelats rätt behörighetsuppsättning kan komma åt dessa mätvärden inbäddade i Salesforce.

## Förutsättningar för Tableau Cloud

### Konfigurera din Tableau Cloud-plats

1. Följ anvisningarna i Tableau Cloud-aktiveringsmejlet för att skapa en plats.
2. Kopiera Platsnamn och URL för din plats och klistra in uppgifterna på ett säkert ställe. Du behöver den här informationen för att konfigurera Pulse for Salesforce-programmet.

### Ställ in autentiseringstyp för Salesforce

1. Välj Inställningar i navigeringsrutan på din Tableau-plats.
2. Välj fliken Autentiseringstyp.
3. Välj Aktivera ytterligare en autentiseringsmetod under Autentiseringstyper.
4. Välj Salesforce för Autentisering.
5. Välj Salesforce under Standardautentiseringstyp för inbäddade vyer.

Du kan använda Salesforce Authenticator-programmet för flerfaktorsautentisering. Läs mer i [Flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_security_mfa.htm).

### Aktivera Tableau Pulse och AI i Tableau

Kontrollera att platsinställningarna för Tableau Pulse och AI i Tableau är aktiverade för din Tableau-plats.

1. Aktivera Tableau Pulse. Se [Driftsätta Tableau Pulse för en plats](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#site-setting).
2. Aktivera AI i Tableau. Läs mer i [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai).

### Skapa en personlig åtkomsttoken

1. Aktivera inställningen för personlig åtkomsttoken för din Tableau-plats genom att gå till platsinställningarna och följa anvisningarna under [Platsinställningar för personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm#Site).
2. Skapa en token genom att gå till dina kontoinställningar och följa anvisningarna under [Skapa en personlig åtkomsttoken](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm#Create).
3. Kopiera Tokennamn och Hemlighet och klistra in uppgifterna på ett säkert ställe. Du behöver den här informationen för att konfigurera Pulse for Salesforce-programmet.

### Skapa ett anslutet program

Ett anslutet program möjliggör sömlös inbäddning av Tableau Pulse-mätvärden i Salesforce. Mer information om anslutna program finns i [Konfigurera anslutna program med direkt förtroende (direkt betrodd)](https://help.tableau.com/current/online/sv-se/connected_apps_direct.htm).

1. Välj Inställningar i navigeringsrutan.
2. Välj fliken Anslutna program.
3. Välj Nytt anslutet program > Direkt förtroende.
4. Ange ett beskrivande namn för Namn på anslutet program.
5. Välj Alla projekt för Åtkomstnivå.
6. Välj Alla domäner för Domängodkännandelista.
7. Välj Skapa.
8. Välj Generera ny hemlighet.
9. Kopiera Hemligt ID, Hemligt värde (välj ögonikonen för att visa värdet) och Klient-ID och klistra in uppgifterna på ett säkert ställe. Du behöver den här informationen för att konfigurera Pulse for Salesforce-programmet.

## Installera programpaketet i Salesforce

Pulse for Salesforce-programmet är ett hanterat paket som du installerar i din Salesforce-organisation.

1. Logga in i din Salesforce-organisation som Salesforce-administratör och öppna Pulse for Salesforce-paketet. Länken till det här paketet skickades till dig när du köpte Pulse for Salesforce-programmet.
2. Välj Installera endast för administratörer.
3. Välj Installera.
4. Välj Ja, ge åtkomst till dessa tredjepartsplatser i dialogrutan Godkänn tredjepartsåtkomst.
5. Välj Fortsätt. Pulse-installationsguiden installeras i din organisation.

> [!IMPORTANT]
> 
> **Viktigt:** Om språkinställningen för ditt Salesforce-administratörskonto är inställd på ett annat språk än engelska måste du tillfälligt ändra din personliga språkinställning till engelska för att installera appen. Mer information om hur du gör finns i [Change Language in Salesforce](https://help.salesforce.com/s/articleView?id=000385317&type=1) (på engelska). När du har konfigurerat appen kan du ändra tillbaka språkinställningen till ditt föredragna språk.

## Förutsättningar för Salesforce

### Tilldela användare till behörighetsuppsättningen

**Tips:** Överväg att begränsa behörighetsuppsättningen till ett litet antal användare när du konfigurerar programmet. När du är klar med att anpassa programmet kan du ge åtkomst till resten av dina användare och därefter synkronisera om programmet. Mer information finns i [Synkronisera åtkomst till Tableau Pulse-programmet](#sync-access).

Om du behöver implementera säkerhet på radnivå för att skydda dina data ska du endast lägga till administratörer i behörighetsuppsättningen under konfigurationen. Salesforces åtkomstkontroll överförs inte till Tableau Cloud, så användarna som du lägger till har åtkomst till alla data i mätvärdena tills du implementerar ytterligare säkerhetsåtgärder.

Pulse-programmet skapar en behörighetsuppsättning med namnet ”Pulse for Sales Cloud” i Salesforce. Tilldela behörighetsuppsättningen till de användare som ska ha åtkomst till programmet. Mer information finns i [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=sf.perm_sets_manage_assignments.htm&type=5) (på engelska).

Användarna som du lägger till i den här behörighetsuppsättningen har åtkomst till Tableau Pulse-programmet när du synkroniserar programmet. Lägg åtminstone till dig själv i behörighetsuppsättningen.

### Lägga till Tableau som en fjärrplats-URL

1. Gå till din Tableau-plats för att identifiera rätt URL. Din URL ska se ut så här: `https://us-west-2a.online.tableau.com/#/site/my-site/home`. Lägg till den del av URL:en som börjar med ”https” och slutar med ”.com”, till exempel `https://us-west-2a.online.tableau.com`.
2. Gå till Salesforce-konfigurationssidan.
3. Ange `Remote Site Settings` i rutan Snabbsökning och välj sedan Fjärrplatsinställningar. Mer information finns i [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=sf.configuring_remoteproxy.htm&type=5) (på engelska).
4. Ange ett beskrivande namn för Fjärrplatsnamn.
5. Ange den URL som du identifierade i steg 1 för Fjärrplats-URL.
6. Markera inte kryssrutan för Inaktivera protokollsäkerhet.
7. Låt kryssrutan Aktiv vara markerad.
8. Välj Spara.

### Lägga till Tableau som en betrodd URL för omdirigeringar

1. Gå till Salesforce-konfigurationssidan.
2. Ange `Trusted URLs for Redirects` i rutan Snabbsökning och välj sedan Betrodda URL:er för omdirigeringar. Mer information finns i [Manage Redirections to External URLs](https://help.salesforce.com/s/articleView?id=sf.security_external_redirects.htm&type=5) (på engelska).
3. Välj Ny.
4. Ange samma URL som du lade till som en fjärrplats.
5. Välj Spara.

## Konfigurera Pulse for Salesforce-programmet

Innan du konfigurerar programmet måste du installera det hanterade paketet för programmet i din Salesforce-organisation. Om du inte har installerat paketet än ska du läsa [Installera programpaketet i Salesforce](#install).

**Obs!** Pulse-installationsguiden är tillgänglig på de språk som Tableau har stöd för. En aktuell lista över språk finns i [Tekniska specifikationer](https://www.tableau.com/sv-se/products/techspecs). Om du har valt ett språk som stöds av Salesforce men som inte stöds av Tableau kommer guiden att vara på engelska.

1. Sök efter Pulse-installationsguiden i Salesforce-programstartaren och öppna den.
2. Välj Kom igång.
3. Ange information om din Tableau-plats. Om du inte har den här informationen ska du läsa [Förutsättningar för Tableau Cloud](#tableau-prereq).
    1. Ange namnet som visas efter ”/site/” i din Tableau Cloud-URL för Tableau-platsnamn. Om din URL till exempel är `https://us-west-2a.online.tableau.com/#/site/my-site/home` anger du `my-site`.
    2. Ange den del av URL:en som börjar med ”https” och slutar med ”.com” för Tableau-platsens URL, till exempel `https://us-west-2a.online.tableau.com`
    3. Ange namnet på token som du sparade när du skapade den personliga åtkomsttoken för Namn på personlig åtkomsttoken. Se [Skapa en personlig åtkomsttoken](#PAT).
    4. Ange hemligheten som du sparade när du skapade den personliga åtkomsttoken för Hemlighet för personlig åtkomsttoken.
    5. Välj vilken tid som din data ska uppdateras i Tableau Cloud varje dag för Uppdateringstid för datakälla. Den här tidsinställningen använder den tidszon som är inställd på din Tableau-plats.
    6. Välj molnet som Pulse-programmet ansluter till för mätvärdesdata för Välj moln.
4. Välj Testa anslutning. Pulse-programmet validerar platsinformationen som du har lagt till.
5. Bekräfta meddelandet om synkronisering av användare och välj sedan Synkronisera användare. Användarna i behörighetsuppsättningen ”Pulse for Sales Cloud” läggs till på din Tableau-plats.
6. Välj Publicera för Skapa Pulse-mätvärden. Pulse for Salesforce-programmet skapar datakällor, flöden och mätvärden baserat på dina data.
7. Ange Klient-ID, Hemligt ID och Hemligt värde som du noterade när du skapade det anslutna programmet i Tableau för Bädda in dina Pulse-mätvärden. Se [Skapa ett anslutet program](#connected-app).
8. Följ anvisningarna under [Bädda in inloggningsuppgifter för dina data i Tableau](#embed-credentials) för Uppdatera Tableau Cloud-inloggningsuppgifter. Välj sedan Nästa.
9. Välj Avsluta.

## Aktivera anslutna program i Tableau

Pulse for Salesforce-programmet skapar ett anslutet program, utöver det anslutna program som du skapade under steget [Skapa ett anslutet program](#connected-app). Aktivera de här programmen så att Tableau Pulse kan bäddas in i Salesforce.

1. Välj Inställningar från Tableau Cloud-navigeringspanelen.
2. Välj fliken Anslutna program.
3. Välj Aktivera i menyn Åtgärder (...) för programmet som du skapade.
    
    ![Aktivering av anslutna program](/tableau/current/sv-se/online/sv-se/Img/pulse_connected_app.png)
4. Aktivera även det anslutna program som heter ”TableauPulseForSalesCloud”. Det är programmet som Pulse for Salesforce-programmet skapade.

## Bädda in inloggningsuppgifter för dina data i Tableau

Programmet skapar automatiskt Tableau-datakällor och ett flöde för att göra dina data redo för Tableau Pulse. Bädda in dina inloggningsuppgifter så att Tableau kan ansluta till dina data.

### Bädda in inloggningsuppgifter för flödet

1. Välj Utforska i Tableau Cloud-navigeringspanelen.
2. Välj Alla flöden i menyn för innehållstyper.
    
    ![Meny för innehållstyper](/tableau/current/sv-se/online/sv-se/Img/pulse_explore_flows.png)
3. Välj Redigera flöde i menyn Åtgärder (...) för flödet som heter ”Open Pipe”.
    
    ![Redigera flödesåtgärd](/tableau/current/sv-se/online/sv-se/Img/pulse_edit_flow.png)
4. Välj Salesforce-anslutningen under Anslutningar.
5. Ange inloggningsuppgifterna för anslutningen och godkänn sedan prompten om att tillåta åtkomst.
6. Vänta medan Tableau ansluter till din organisation och löser eventuella fel i ditt flöde. Det bör ta mindre än en minut.

### Redigera och kör flödet

Redigera det sista steget i flödet så att utdata går till rätt plats för Pulse for Salesforce-programmet. Mer information om att arbeta med flöden finns i [Skapa och organisera ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_build_flow.htm).

1. Högerklicka på Utdata-steget för flödet och välj sedan Ta bort.
    
    ![Steg för att ta bort flöde](/tableau/current/sv-se/online/sv-se/Img/pulse_remove_flow_step.png)
2. Välj + efter det sista steget och sedan Utdata.
    
    ![Steg för att lägga till flöde](/tableau/current/sv-se/online/sv-se/Img/pluse_add_flow_step.png)
3. För Utdata-steget:
    1. Välj Pulse for SalesCloud för Projekt.
    2. Ange Open Pipe Datasource för Namn. Utadatanamnet måste vara exakt det, annars får inte mätvärdena de data som de behöver.
    3. Välj Lägg till i tabell under Fullständig uppdatering.
4. Välj Publicera högst upp till höger på skärmen.
5. Markera kryssrutan Bädda in inloggningsuppgifter när du blir tillfrågad om du vill bädda in inloggningsuppgifter för varje anslutning.
6. Välj Visa flöde i aviseringsmeddelandet.
7. Välj Kör alla på flödessidan.
    
    ![Kör flödesknappen](/tableau/current/sv-se/online/sv-se/Img/pulse_run_flow.png)

### Bädda in inloggningsuppgifterna för datakällan

1. Välj Utforska i Tableau Cloud-navigeringspanelen.
2. Välj Alla datakällor i menyn för innehållstyper.
3. Välj Redigera anslutning i menyn Åtgärder (...) för datakällan som heter ”Sales Cloud Metrics Datasource”.
4. Välj Bädda in Salesforce-inloggningsuppgifter i anslutningen och välj sedan ditt Salesforce-konto.
5. Välj Spara.

### Uppdatera datakällsextraktet

1. Välj Uppdatera extrakt nu i menyn Åtgärder (...) för datakällan som heter ”Sales Cloud Metrics Datasource”.
2. Välj Fullständig uppdatering.

## Kontrollera programmet i Salesforce

Pulse for Salesforce-programmet skapar automatiskt en uppsättning mätvärden baserat på dina Salesforce-data.

| Mätvärde | Beskrivning |
| --- | --- |
| Genomsnittligt antal dagar till stängning – vunna möjligheter | Genomsnittlig tid det tar att vinna en möjlighet |
| Stängda möjligheter (löpande totalsumma) | Antal stängda möjligheter |
| Konverteringsgrad | Antal vunna möjligheter i förhållande till antal stängda möjligheter (angett i procent) |
| Skapade möjligheter (löpande totalsumma) | Totalt antal möjligheter |
| Open Pipe (dagligen) | Totalt antal öppna möjligheter för idag |
| Open Pipe (veckovis) | Totalt antal öppna möjligheter för den här veckan |
| Pipe Gen (löpande totalsumma) | Totalt antal öppna möjligheter (IsClosed = falskt) efter tidsdimensionen Skapandedatum |
| Total försäljning | Totalt antal vunna möjligheter efter tidsdimensionen Stängningsdatum |
| Vinnandefrekvens | Antal vunna möjligheter i förhållande till antal stängda möjligheter (angett i procent) |

1. Sök efter Pulse i Salesforce-programstartaren för att kontrollera att programmet fungerar som förväntat. Användare som har tilldelats till Pulse for Salesforce-behörighetsuppsättningen kan se det här programmet i Salesforce.
2. Öppna Pulse-programmet.
3. Välj ett mätvärde för att öppna dess sida för insiktsutforskande.
4. Kontrollera att dina data visas som förväntat. Diagrammet kan vara tomt om det är den första dagen i tidsperioden som visas.
5. Om du begränsade vilka användare som kan komma åt Pulse-programmet från början kan du lägga till ytterligare användare i behörighetsuppsättningen efter att du har kontrollerat statistiken och sedan synkronisera om programmet. Mer information finns i [Kontrollera åtkomst](#control-access).

## Anpassa mätvärdena

Du kan anpassa mätvärdena som Pulse for Salesforce-programmet skapar genom att redigera mätvärdesdefinitionerna som de är baserade på och skapa ytterligare mätvärden genom att justera filtren. Redigeringar måste göras på din Tableau Cloud-plats. Du kan inte redigera mätvärdesdefinitioner via Pulse for Salesforce-programmet.

**Tips:** Om du vill skapa mätvärden från grunden med hjälp av olika data kan du läsa [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).

### Komma åt mätvärden med Tableau Pulse

1. Välj Tableau Pulse i Tableau Cloud-navigeringspanelen.
2. Välj Bläddra bland mätvärden för att visa alla mätvärdesdefinitioner.
3. Välj en definition för att visa mätvärden baserade på den definitionen.

Mätvärdesdefinitioner innehåller kärnmetadata för mätvärden. Ändringar av en mätvärdesdefinition påverkar alla mätvärden som är baserade på den definitionen. Mer information om förhållandet mellan mätvärdesdefinitioner och mätvärden finns i [Mätvärdesdefinitioner och mätvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Metric).

### Ändra mätvärdet, tidsdimensionen eller definitionsfilter

Mätvärdet och tidsdimensionen är nyckelkomponenter i en mätvärdesdefinitions värde och definitionsfilter är valfria gränser för det värdet. Redigera mätvärdesdefinitionen för att ändra de här fälten. Mer information om nyckelkomponenterna i en mätvärdesdefinition finns i [Definiera mätvärdet](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Define).

Observera att du kan filtrera ett befintligt mätvärde om du vill justera tidsdimensionen för ett mätvärde utan att ändra fältet som används som tidsdimension. Mer information finns i [Skapa ytterligare mätvärden](#additional-metrics).

1. Öppna det mätvärde som du vill ändra i Tableau Pulse.
2. Välj Redigera definition i menyn Åtgärder (...).
    
    ![Knappen Redigera definition](/tableau/current/sv-se/online/sv-se/Img/pulse_edit_definition.png)
3. Välj ett annat fält från datakällan för Mätvärde, Tidsdimension eller Definitionsfilter. Om du inte ser fältet som du vill lägga till kan du läsa [Inkludera fler fält från dina Salesforce-data](#more-fields).
    
    ![Tidsdimensionsväljare](/tableau/current/sv-se/online/sv-se/Img/pulse_time_dimension.png)
4. Välj Spara definition.

**Tips:** Om du behöver kombinera data från flera olika fält kan du läsa [Skapa en avancerad definition](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#advanced). Den avancerade redigeraren gör det möjlig att skapa beräknade fält. Mer information om beräknade fält finns i [Komma igång med beräkningar i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_create.htm).

### Ändra mätvärdesnamn

Namnet som visas på ett mätvärde är namnet på dess definition. Du kan ändra det namnet genom att redigera definitionen.

1. Öppna det mätvärde som du vill byta namn på i Tableau Pulse.
2. Välj Redigera definition i menyn Åtgärder (...).
    
    ![Knappen Redigera definition](/tableau/current/sv-se/online/sv-se/Img/pulse_edit_definition.png)
3. Ange ett nytt namn för Namn.
4. Välj Spara definition.

### Ändra insiktsdimensioner

Insiktsdimensioner är de fält som Tableau Pulse använder för att generera insikter om dina data. Pulse for Salesforce-programmet lägger automatiskt till en uppsättning insiktsdimensioner till dina mätvärden och du kan lägga till fler för att titta på andra dimensioner i dina data. Utöver att de används i insikter är de här dimensionerna även tillgängliga som filter och i fråge- och svarsupplevelsen på ett mätvärdes sida för insiktsutforskande.

1. Öppna det mätvärde som du vill ändra i Tableau Pulse.
2. Välj Redigera definition i menyn Åtgärder (...).
    
    ![Knappen Redigera definition](/tableau/current/sv-se/online/sv-se/Img/pulse_edit_definition.png)
3. Välj Lägg till filteralternativ under Justerbara mätvärdesfilter. De justerbara mätvärdesfiltren används som insiktsdimensioner.
4. Välj de fält som du vill lägga till.
5. Välj Spara definition.

### Ändra valutaformat

Mätvärden visar valuta i amerikanska dollar som standard. Ändra valutainställningen för att ändra nummerformatet och valutasymbolen.

1. Öppna det mätvärde som du vill ändra i Tableau Pulse.
2. Välj Redigera definition i menyn Åtgärder (...).
    
    ![Knappen Redigera definition](/tableau/current/sv-se/online/sv-se/Img/pulse_edit_definition.png)
3. Kontrollera att Valuta är valt under Nummerformat.
4. Välj en valutakod under Valuta.

### Inkludera fler fält från dina Salesforce-data

Varje mätvärdesdefinition är kopplad till en datakälla, som är länken mellan dina data och Tableau. Pulse for Salesforce-programmet skapar automatiskt datakällor baserat på dina Salesforce-data och använder dessa när du skapar mätvärdesdefinitioner. Om fältet som du vill lägga till som mätvärde eller dimension inte är tillgängligt när du är i redigeringsläget för en mätvärdesdefinition kan du redigera datakällan eller flödet för att lägga till det. När du har redigerat datakällan eller flödet kan du redigera relevanta mätvärdesdefinitioner och ersätta de redan existerande fälten med de nytillagda fälten.

Datakällan som heter ”Sales Cloud Metrics Datasource” tillhandahåller data för följande mätvärden:

- Genomsnittligt antal dagar till stängning – vunna möjligheter
- Stängda möjligheter (löpande totalsumma)
- Konverteringsgrad
- Skapade möjligheter (löpande totalsumma)
- Pipe Gen (löpande totalsumma)
- Total försäljning
- Vinnandefrekvens

Flödet som heter ”Open Pipe” och datakällan som heter ”Open Pipe Data source” tillhandahåller data för följande mätvärden:

- Open Pipe (dagligen)
- Open Pipe (veckovis)

Pulse for Salesforce-programmet hämtar data från Salesforce-objekten ”User”, ”Account” och ”Opportunity”. Om du behöver data från olika objekt ska du kontrollera att de inkluderar ekvivalenter för fälten i följande tabell.

| Salesforce-objekt | Fält |
| --- | --- |
| User | Id, Name |
| Konto | Id, Name, BillingState, BillingCountry, Industry |
| Opportunity | Id, AccountId, Amount, OwnerId, CreatedById |

**Tips:** Om du behöver helt andra data än de som ingår i den förbyggda datakällan kan du använda Salesforce-kopplingen för att skapa en ny publicerad datakälla. Mer information om att ansluta till Salesforce-data finns i [Salesforce CRM](https://help.tableau.com/current/pro/desktop/sv-se/examples_salesforce.htm).

Om din organisation använder en plattform som Snowflake för att lagra dina data ansluter du direkt till den dataplattformen. Mer information finns i [Använd kontakter som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm). Skapa sedan nya mätvärdesdefinitioner och mätvärden med hjälp av dessa data istället.

#### Redigera Tableau-datakällan för att lägga till ett nytt Salesforce-dataobjekt

Om de data som du vill lägga till finns i ett objekt som inte har lagts till i datakällan än lägger du till det på dataarbetsytan.

1. Välj Utforska i Tableau Cloud-navigeringspanelen.
2. Välj Alla datakällor i menyn för innehållstyper.
3. Öppna datakällan som heter ”Sales Cloud Metrics Datasource”.
4. Välj Redigera datakälla. Mer information om att redigera en datakälla finns i [Redigera en publicerad datakälla](https://help.tableau.com/current/online/sv-se/edit_datasources.htm).
5. Dra de data som du vill lägga till på arbetsytan.
6. Relatera eller koppla det nya objektet till befintliga data. Se [Relatera data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm#create-and-define-relationships) och [Koppla dina data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm).
7. Välj Publicera.

Om du redigerar mätvärdesdefinitionen nu visas den tillagda informationen när du väljer ett fält.

#### Redigera flödet för att ändra filtrerad data

Mätvärden kräver en tidsdimension. För tidpunktsdata är det nödvändigt att använda ett flöde för att få en ögonblicksbild av datan och skapa tidsserien. Om du redigerar flödet till att använda andra fält tas ögonblicksbilden av dessa data när du kör det uppdaterade flödet för första gången. Mer information om flöden finns i [Skapa och organisera ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_build_flow.htm).

1. Välj Utforska i navigeringspanelen.
2. Välj Alla flöden i menyn för innehållstyper.
3. Öppna flödet som heter ”Open Pipe”.
4. Justera fälten som filtreras av flödet. Mer information finns i [Filtrera data](https://help.tableau.com/current/prep/sv-se/prep_filter.htm).
5. Välj Publicera.
6. Välj Visa flöde i aviseringsmeddelandet.
7. Välj Kör alla på flödessidan.

## Skapa ytterligare mätvärden

Från en enda mätvärdesdefinition kan du skapa så många mätvärden som det finns kombinationer av filteralternativ för den definitionen. Överväg att skapa mätvärden som är specifika för en viss roll och endast lägga till relevanta användare eller grupper som följare. Läs mer om hur du gör i [Skapa mätvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#create-metrics).

Du kan bara skapa mätvärden från fält som ingår i mätvärdesdefinitionen. Om du vill använda andra fält kan du antingen redigera mätvärdesdefinitionen eller skapa en ny definition.

## Lägga till följare

Du kan lägga till enskilda användare eller användargrupper som följare av mätvärden. Mer information om hur du lägger till följare i Tableau Cloud finns i [Hantera följare](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Manage). Du kan också lägga till följare med REST API genom att följa anvisningarna i metoden för att [Skapa prenumerationer i batch](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_pulse.htm#PulseSubscriptionService_BatchCreateSubscriptions).

Följarna får en e-postsammanfattning som visar hur det går för deras mätvärden. Om de följer två eller fler mätvärden får de även en insiktssammanfattning över anmärkningsvärda förändringar av datan.

Användare som följer mätvärden som en del av en grupp kan inte själva välja att sluta följa mätvärdena. De här användarna kan dock välja att inte få en sammanfattning av de mätvärden som de följer. Mer information finns i [Hjälpa användare att hantera sammanfattningar](#digests).

## Hantera användargrupper

Pulse for Salesforce-programmet skapar en Tableau-användargrupp som heter ”Pulse for Sales Cloud”. Den här gruppen omfattar alla användare som ingick i Salesforce-behörighetsuppsättningen som du synkroniserade vid konfigurationen av programmet.

Du kan skapa en ny grupp och lägga till specifika användare i den. Mer information finns i [Skapa en grupp och lägga till användare i den](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm). Du kan även ändra användarna i en befintlig grupp. Mer information finns i [Lägg till användare i en grupp (sidan Grupper)](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm#Add). Grupper är användbara för att lägga till användare med samma jobbroll som följare av mätvärden. Grupper kan även användas för att begränsa åtkomsten till data i mätvärden. Mer information finns i [Kontrollera åtkomst](#control-access).

## Hjälpa användare att hantera sammanfattningar

Som Tableau-administratör kan du inte ändra sammanfattningsinställningarna för användare. Användare kan däremot själva välja att inte ta emot sammanfattningar för de mätvärden som de följer.

1. Öppna Pulse-programmet i Salesforce.
2. Välj avatarikonen högst upp till höger på en mätvärdessida och välj sedan Inställningar.
    
    ![Alternativ för Pulse-inställningar](/tableau/current/sv-se/online/sv-se/Img/pulse_preferences.png)
3. Välj om du vill ta emot sammanfattningar.
4. Välj hur ofta du vill ta emot sammanfattningar.
5. Välj Spara.

## Kontrollera åtkomst

Åtkomstkontroller för data som har konfigurerats i Salesforce överförs inte till Tableau Cloud. Observera att data i Pulse for Salesforce-programmet är tillgängliga för alla användare om du inte begränsar åtkomsten till data i Tableau Cloud.

### Synkronisera åtkomst till Tableau Pulse-programmet

Användarna som du lägger till i Pulse for Salesforce-behörighetsuppsättningen kan komma åt programmet i Salesforce. Lägg till eller ta bort användare från den här behörighetsuppsättningen för att begränsa åtkomsten till programmet. Mer information finns i [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?language=en_US&id=sf.perm_sets_manage_assignments.htm&type=5) (på engelska).

När du har uppdaterat behörighetsuppsättningen öppnar du guiden för att synkronisera om användarna med Tableau.

1. Sök efter Pulse-installationsguiden i Salesforce-programstartaren och öppna den.
2. Välj fliken Synkronisera nya användare.
3. Ange samma platsinformation som du angav när du konfigurerade programmet. Se [Konfigurera Pulse for Salesforce-programmet](#set-up-app).
4. Välj Testa anslutning.
5. Bekräfta meddelandet om synkronisering av användare och välj sedan Synkronisera användare. Användarna i behörighetsuppsättningen för ”Pulse for Sales Cloud” synkroniseras med användargruppen ”Pulse for Sales Cloud” i Tableau.

### Begränsa åtkomsten till enskilda mätvärden

Du kan redigera en mätvärdesdefinition för att begränsa åtkomsten till data till en specifik Tableau-grupp. Skapa användargruppen som du planerar att använda för att begränsa åtkomsten innan du redigerar definitionen. Mer information finns i [Skapa en grupp och lägga till användare i den](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm#Create).

1. Välj det mätvärde som du vill begränsa åtkomsten till i Tableau Pulse.
2. Välj Redigera definition i menyn Åtgärder (...). Notera mätvärdet, aggregeringen, tidsdimensionen och eventuella definitionsfilter.
3. Välj Skapa avancerad definition.
4. Dra fälten som du noterade i steg 2 till hyllorna Mätvärde, Tidsdimension och Filter.
5. Välj pilen på mätvärdesnamnet och sedan aggregeringstyp.
    
    ![Aggregeringsalternativ](/tableau/current/sv-se/online/sv-se/Img/pulse_advance_aggregation.png)
6. Välj pilen bredvid sökrutan och sedan Skapa beräknat fält.
    
    ![Alternativ för beräknat fält](/tableau/current/sv-se/online/sv-se/Img/pulse_calculated_field.png)
7. Ange beräkningen som inkluderar gruppen som du vill begränsa åtkomsten till i beräkningsredigeraren, vilket ersätter `GroupName` med din grupps namn.
    
    `ISMEMBEROF('GroupName')`
8. Dra det beräknade fältet till hyllan Filter.
9. Välj Lista över anpassade värden under Lista för filtret.
10. Ange Sant och välj Lägg till.
11. Avmarkera Inkludera alla värden när de är tomma.
12. Välj OK för att tillämpa filtret.
13. Välj Tillämpa i redigeraren för avancerad analys.
14. Välj Spara definition.

### Implementera säkerhet på radnivå

Om du vill att dina användare ska kunna se data som är specifika för dem, till exempel baserat på vilken organisation de tillhör eller region de säljer i, måste du implementera säkerhet på radnivå för deras data. Det finns ett antal sätt att implementera säkerhet på radnivå för Tableau Cloud, beroende på dina mål och data. Mer information finns i [Översikt över säkerhetsalternativ på radnivå i Tableau](https://help.tableau.com/current/online/sv-se/rls_options_overview.htm) och [Best Practices for Row Level Security with Entitlements Tables](https://www.tableau.com/sv-se/learn/whitepapers/row-level-security-entitlements-tables) (på engelska).