---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1011ad0b276cb2a1df1855822b08df879abf5149e9a870e46296c72e83a0dabe
title: Splunk (utfasad)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c43d124c9e14bb0e0c4e14867c4ce534cd66b3ea4bf0a96332325ec854842b3
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Splunk (utfasad)

**Obs!** Splunk-kopplingen har fasats ut.I stället för den här kopplingen rekommenderar vi att du använder [Splunk-kopplingen på Tableau Exchange](https://exchange.tableau.com/products/931 "Länk till information om Splunk-kopplingen på Tableau Exchange").Följ anvisningarna på Exchange-sidan för att ansluta med Splunk-kopplingen.

**Obs!** Splunk ODBC-kopplingen är kompatibel med Splunk Enterprise 6.

Du kan dock, med ett undantag, skapa en korsdatabaskoppling mellan Splunk-data och data från olika databaser (eller filer).När du har lagt till en ny anslutning till Tableau-datakällan måste du dubbelklicka på tabellen i den vänstra rutan om du ska lägga till den på arbetsytan.Det går inte att dra tabellen från den vänstra rutan till arbetsytan som man brukar göra när man skapar en korsdatabaskoppling.Mer information om korsdatabaskopplingar finns i [Koppla dina data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm#integration).

Obs! Det går inte att skapa korsdatabaskopplingar mellan Splunk-tabeller.En korsdatabaskoppling mellan Splunk-tabeller skulle få alla anslutningar i Tableau-datakällan att försvinna, med undantag för den senaste Splunk-anslutningen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.