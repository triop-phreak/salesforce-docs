---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e35c0c99390e02bed8e6b9bb6a1e9408972e13022f8dbd3512d822d691ec7b
title: Felsöka timeout-fel i webbgränssnittet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-troubleshoot-web-interface-timeout.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-troubleshoot-web-interface-timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38418107a0164940728857c9215dcca2aba18db5cb74f7a9e2b5255537c85f4f
description: Troubleshoot web interface timeouts in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka timeout-fel i webbgränssnittet

Följande fel visas när du försöker navigera till webbgränssnittet för Tableau Resource Monitoring Tool:

![Ett felmeddelande som visar att något har gått fel.](/tableau/current/sv-se/server-linux/sv-se/Img/rmt-web-interface-timeout.png)

Det här felet kan inträffa om inläsningen tar längre tid än standardtröskelvärdet på 30 sekunder. Inläsningstiden kan påverkas av följande:

- Storleken på den underliggande PostgreSQL-databasen.
- Om RMT är anslutet till Tableau Server-miljöer som pressar gränserna för vad RMT klarar för tillfället, så kan även detta påverka inläsningstiderna.
- Portkonflikt. Se till att den port som Resource Monitoring Tool använder inte är i konflikt med de portar som Tableau Server använder.

För att lösa det här problemet kan du antingen ändra kvarhållningsperioden för data eller ändra tröskelvärdet till ett större värde än 30 sekunder.

**Följ dessa steg om du vill ändra kvarhållningsperioden för data:**

1. Gå till användargränssnittet för konfigurationsinställningar genom att följa anvisningarna i [det här avsnittet](https://help.tableau.com/current/server-linux/sv-se/rmt-config-configGui.htm).
2. Gå till fliken Data.
    
    Det finns två typer av datakonfigurationer:
    
    - Datakvarhållning som har en standardperiod på 2 veckor. Den här konfigurationen innefattar detaljerade aktivitetsdata och de data som visas i diagrammen.
    - Rapporteringsdata som har en standardperiod på 10 år. Den här konfigurationen inbegriper aggregerade historiska data och data som används för återbetalningsrapporter.
3. Tableau rekommenderar att du ändrar kvarhållningsperioden för data till 1 vecka.

Följ dessa steg om du vill ändra tröskelvärdet för timeout:

1. Logga in på den dator där RMT Server är installerat.
2. Leta upp ”master”-konfigurationsfilen. Filen installeras som standard på följande plats:
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. Lägg till eller ändra nyckeln: **db:timeoutSeconds**

Om du behöver minska storleken på PostgreSQL-databasen direkt tar du bort data med hjälp av kommandoradsverktyget rmtadmin. Läs mer i [Kommandoradsverktyget rmtadmin](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-cmdline.htm##heading--delete-env-data).

## Vem kan göra detta?

Du måste vara både administratör på datorn och Resource Monitoring Tool\-administratör för att göra konfigurations- och databasändringar.