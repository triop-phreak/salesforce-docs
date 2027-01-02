---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c50727ba23d22f3a06ad8594d8ba3023fdffaea08b2629e3604292a45a06b1b9
title: Salesforce CRM
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79e9d8247b598e36e93d3a22a4f6f4cb6806c83d79ba0fd75b5f49c60c4f7da3
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Salesforce CRM

I den här artikeln beskriver vi hur du ansluter Tableau till Salesforce.com-data och konfigurerar en datakälla.

**Obs!**  
– Med Tableau Desktop används OAuth för alla inloggningar.Att logga in med användarnamn och lösenord är inte ett tillgängligt alternativ.  
– Tableau Prep Builder har stöd för anslutning till Salesforce.com-data.Alla anslutningsalternativ som beskrivs i den här artikeln stöds dock inte.Mer information om vad som stöds av Tableau Prep Builder finns i [Ansluta till Salesforce-data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm#salesforce_data) i Tableau Prep Builder-hjälpen.  
– Tableau Desktop, Tableau Server och Tableau Cloud är begränsade till extrakt när du använder Salesforce CRM-kopplingen.  

## Innan du ansluter

Innan du börjar ska du samla in följande anslutningsinformation:

- Inloggningsuppgifter för Salesforce-domänen (antingen Salesforce.com eller en anpassad domän) med OAuth

## Rekommendation

### Konfigurera en anpassad OAuth-klient till att använda företagets IT-policyer

Med en anpassad OAuth-klient går det att helt styra OAuth-konfigurationen enligt företagets egna IT-policyer.Alternativet att använda en egen OAuth-klient gör att du inte behöver vara bunden till Tableaus utgivningscykler och Tableaus rotationsschema för OAuth-klienten.Mer information om hur du konfigurerar en egen OAuth-klient finns i [Konfigurera anpassad OAuth för en plats](https://help.tableau.com/current/server/sv-se/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site).

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau, välj Anslut \> Till en server, klicka på Mer ... och välj Salesforce.Gör sedan följande:
    
    1. Kontrollera att instansens URL är korrekt.Standard är login.salesforce.com.
    2. Klicka på Logga in.Du kommer automatiskt att omdirigeras till den URL som anges ovan.
    3. Ange dina inloggningsuppgifter för Salesforce.com.
    4. Välj Logga in.
    5. Välj Tillåt i dialogrutan Tillåt åtkomst.
        
        Om anslutningen misslyckas bör du kontrollera att autentiseringsinformationen är korrekt.Om anslutningen fortsätter att misslyckas har din dator problem med att hitta servern, eller så har du kanske inte åtkomstbehörighet för dessa data.Kontakta nätverksadministratören eller Salesforce-administratören.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en standardanslutning eller skapa en egen anpassad anslutning.
        
        Under Standardanslutning kan du välja från en lista över fördefinierade sökningar, som innehåller objekt som används ofta, och dra valet till arbetsytan.I annat fall kan du välja en enskild tabell som innehåller alla anpassade objekt som ditt företag har skapat under Tabell, och dra den till arbetsytan.
    3. Välj bladflik för att starta analysen.

### Ansluta till en sandlåda eller anpassad domän

Du kan även välja att ansluta till en annan domän, till exempel en sandlåda för att testa nya funktioner eller en anpassad installation som inte finns på Salesforces huvuddomän.

1. Klicka på Logga in i enlighet med instruktionen ovan för att gå till sidan login.salesforce.com.
2. Klicka på Använd anpassad domän.
3. Ange din nya sandlåda eller anpassade domän i formatet `[domain]--[sandbox name].sandbox`.Exempel: `mycustomdomain4--qa.sandbox`.

### Arbeta med en delmängd av kolumner

Från och med Tableau Desktop version 2020.1 kan du arbeta med en delmängd av kolumner.

Om du vill välja en delmängd av kolumner att arbeta med dubbelklickar du på Ny anpassad SQL och använder följande syntax:

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

Om du till exempel vill arbeta med tre kolumner från Org table – Account Rep, Department och Cost Code — kan du skriva:

`SELECT AccountRep, Department, CostCode from Org`

Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

### Uppdatera Salesforce-data

När du har klickat på bladfliken importerar Tableau data genom att skapa ett extrakt.

**Obs!** Det första extraktet kan ta lite tid, beroende på mängden data som inkluderas.

Efter det första extraktet kan du göra en fullständig eller inkrementell uppdatering av extraktet.Inkrementella uppdateringar för Salesforce-data inkluderar alla Salesforce-objekt som har lagts till eller ändrats sedan den senaste inkrementella uppdateringen.Resultaten är begränsade till de föregående 30 dagarna.

För att uppdatera väljer du Data\> \[datakällans namn\] > Extrakt > Uppdatering (inkrementell) | Uppdatering (fullständig).

**Obs!** Alternativet för inkrementell uppdatering har inte stöd för anpassad SQL.

## Använda acceleratorer

Du kan använda en accelerator för att snabbt ta fram informativa instrumentpaneler som utformats särskilt för viktiga företagsmätvärden i Tableau Desktop och Tableau Cloud. Mer information finns i [Använd acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/pro/desktop/sv-se/accelerators.htm).

## Använda kopplingar i Salesforce

När du konfigurerar datakällan på sidan Datakälla och drar en tabell till arbetsytan, filtreras listan över tabeller som du kan välja att koppla.Du kan skapa kopplingar på alla strängfält och på fält som är begränsade referenser mellan tabeller.(Endast vänster och inre kopplingar stöds.)Du kan också lägga till kopplingar senare.Mer information finns i [Koppla dina data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm).

Observera att Salesforce-anslutningar inte stöder icke-ekvivalenta kopplingar och måste använda jämlikhetsoperatören (=).

### Begränsningar för korsdatabaskopplingar med Salesforce

Salesforce gör det också möjligt att kombinera tabeller från olika databaser med hjälp av en korsdatabaskoppling.Mer information finns i avsnittet ”Kombinera tabeller från olika databaser” i [Koppla dina data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm).

När en Salesforce-anslutning ingår i en datakälla med flera anslutningar stödjer inte datakällan följande funktioner:

- Liveanslutningar
- Extraktfilter
- Inkrementella extraktuppdateringar
- Visning av dina data i datarutnätet

## Felsöka Salesforce-anslutningar

Tableau utnyttjar de olika force.com API:erna för att ansluta till Salesforce.com-, Force.com- och Database.com-data.Dessa tjänster har vissa begränsningar vad gäller vilken typ av data och mängden data du kan komma åt vid en viss tidpunkt.Om du har problem med att ansluta kan följande lista över vanliga begränsningar hjälpa dig att hitta en lösning.

### Konfiguration av företagskonto och användarprofil

För att Tableau ska kunna ansluta till Salesforce-data måste följande alternativ vara aktiverade för både ditt företagskonto och din användarprofil:

- OAuth för att logga in
- REST API för att hämta metadata
- BULK API för att ladda ner objekt
- REST API för att ladda ner objekt som BULK API inte stöder
- SOAP API:er för replikering, för att hämta dataändringar

Salesforce.com balanserar belastningen genom att begränsa antalet samtidiga API-begäranden samt begränsa det totala antalet API-begäranden, för att optimera prestandan och säkerställa att API:erna är tillgängliga för alla sina kunder.Ett fel uppstår om dessa gränser nås när du ansluter med Tableau.Se utvecklardokumentationen på Salesforce.com för att lära dig mer om dessa gränser.

Obs! Vissa utgåvor av Salesforce kanske inte tillåter API-åtkomst alls.Kontakta Salesforce-administratören för att verifiera att ditt konto har åtkomst till ovanstående lista över API:er.

### Fel under extrahering

När du ansluter till Salesforce med Tableau extraheras data automatiskt till en Tableau-dataextraktfil.I vissa fall kan en del fält inte extraheras på grund av teckengränser.Textfält som är större än 4 096 tecken och beräknade fält inkluderas alltså inte i extraktet.Om du har beräknade fält i dina data måste du återskapa dem i Tableau efter att du har skapat extraktet.

Dessutom begränsar Force.com API:n sökningar till totalt 10 000 tecken.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Fem sätt för att maximera dina Salesforce-data](https://www.tableau.com/learn/whitepapers/5-ways-maximize-your-salesforce-data) – Läs Tableaus whitepaper (registrering eller inloggning krävs).