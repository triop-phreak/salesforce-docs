---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03f4ca3f0f81c668a0302dc3f8cf028087cb2b82919af33aa22f47bfa714db8c
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10e469b828fde1fc03fe6276ddce84df63d8b77951c62ceecacadba8f8f74eda
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Salesforce Marketing Cloud

I den här artikeln beskrivs hur du ansluter Tableau till Salesforce Marketing Cloud-kopplingen. Till att börja med måste du installera kopplingen och konfigurera instansen för att acceptera API-kopplingar (Application Programming Interface). Marketing Cloud-kopplingen behöver en plugin (.taco-fil) och en drivrutin.

**Obs!** Flerfaktorsautentisering (MFA) stöds inte.

## Drivrutin krävs

Kontrollera att drivrutinen är installerad på din dator. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan för drivrutinen](https://www.tableau.com/sv-se/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172), där du hittar länkar till drivrutiner och installationsinstruktioner.

## Kringgå flerfaktorsautentisering

Om du har problem med att använda flerfaktorsautentisering med Salesforce Marketing Cloud. Du måste först aktivera flerfaktorsautentisering vid webbgränssnittets inloggning. Följ sedan stegen på Tableau Exchange. För att få instruktionerna, se:

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### Installera kopplingen

Utför följande steg för att installera kopplingen i Tableau.

1. Leta upp delen **Till en server** på panelen **Anslut** i Tableau.
2. Välj Mer och välj sedan **Salesforce Marketing Cloud** i anslutningslistan. Om det behövs låter du Tableau installera kopplingen och starta om.
3. I dialogrutan som visas anger du följande information:
    1. I Användare anger du namnet på Marketing Cloud API-användaren.
    2. I Lösenord anger du det lösenord som är kopplat till API-användarkontot i Marketing Cloud.
    3. I Underdomän anger du den underdomän som listas som en del av SOAP bas-URI i Marketing Clouds konfigurationssammanfattning (till exempel `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Klicka på Logga in för att slutföra anslutningen.

## Konfigurera Marketing Cloud-instansen

Marketing Cloud-kopplingen behöver en API-integration för att konfigureras och ges lämpliga behörigheter. När den har konfigurerats har din instans ett underdomänvärde som kan anges i kopplingens dialogruta i Tableau.

Använd Salesforce Marketing Cloud-[dokumentationen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "En länk till dokumentationen för Salesforce Marketing Cloud-underdomäner") för att identifiera din underdomän.

**Obs!** Endast Marketing Cloud-administratörer kan konfigurera en underdomän.

## Uppdatera data

Tableau stöder endast dataextraktanslutningar för Marketing Cloud-kopplingen. Du kan uppdatera data genom att uppdatera dataextraktet. Mer information finns under [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm). Mer information om uppdateringsscheman finns i [Schemalägg extraktuppdateringar när du publicerar en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_schedules.htm).

#### Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.
- Salesforce-hjälpen: [Set Up Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (Konfigurera Tableau i Kunddataplattform)
- Salesforce-hjälpen: [Enable Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US) (Aktivera Kunddataplattform i Tableau)
- Salesforce-hjälpen: [Using Customer Data Platform Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (Använda data från Kunddataplattform i Tableau)