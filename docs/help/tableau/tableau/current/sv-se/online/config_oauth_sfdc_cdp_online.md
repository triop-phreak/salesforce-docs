---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6052ef4936f9f20a1cde49f335b2227fae4863c57b0264bd58a3caf529cb645a
title: Ansluta Tableau Cloud-webbredigering till Salesforce Data Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/sv-se/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcd5522ff6238c61055e6bb7cba6c32532b02689d93ca79351dee8309cfc0ffb
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Ansluta Tableau Cloud-webbredigering till Salesforce Data Cloud

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Salesforce Data Cloud-kopplingen släpptes i Tableau Cloud i oktober 2023. Denna koppling kopplar Tableau till Data Cloud på ett smidigt sätt och finns för Tableau Desktop, Tableau Cloud, Tableau Server och Tableau Prep. Jämfört med den äldre CDP-kopplingen är Salesforce Data Cloud-kopplingen lättare att ansluta med, visar objektetiketter i stället för API-namn och drivs av accelererade frågor.

**Obs!** Data Cloud hette tidigare Customer Data Platform (CDP). Customer Data Platform-kopplingen fasades ut i oktober 2023, gjordes otillgänglig för nya anslutningar i Tableau Cloud från juni 2024 och har tagits bort helt från Tableau Cloud från oktober 2024 och senare. Befintliga resurser som använder CDP-kopplingen måste återskapas med Salesforce Data Cloud-kopplingen.

Slutför följande steg för att ansluta Tableau Cloud-webbredigering till Customer Data Platform.

1. Från en Utforska\-sida väljer du Ny och sedan Arbetsbok. Eller så väljer du menyn Data och sedan Ny datakälla.
2. I fönstret Anslut till data väljer du fliken Kontakter.
3. Välj Salesforce Data Cloud.
4. Logga in och tillåt åtkomst när du uppmanas göra det.
5. Välj Datautrymme. Datautrymmen representerar en logisk separation av data i Data Cloud. Datautrymmen fanns inte före Salesforce-versionen från juni 2023.
6. Använd Objekt för att filtrera efter typ av Data Cloud-objekt, eller välj Alla objekt.