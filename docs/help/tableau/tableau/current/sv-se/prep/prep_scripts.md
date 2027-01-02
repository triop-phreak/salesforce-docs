---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a37e67f22ac6192a768f7e54b8d9f75c81c432c07798d50eb99355398737bf51
title: Använda R- och Python-skript i ditt flöde
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_scripts.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0af3fca9c593ea6f86c3f9b57b2185bb0a5f1e49af6995c93d13135f1fa83e06
description: Overview about using R and Python scripts in a Tableau Prep flow for advanced operations.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda R- och Python-skript i ditt flöde

Från och med version 2019.3.1 kan du använda R- och Python-skript för att utföra mer komplexa rensningsåtgärder eller bygga in prediktiva modelldata i flödet. Data skickas från flödet som indata genom R- eller Python-skriptsteg och returneras sedan som utdata som du kan fortsätta att rensa med hjälp av funktionerna i Tableau Prep Builder.

**Obs**! Det finns ännu inte något stöd för att ansluta till skript som inmatningssteg för flödet. Skriptsteg stöds inte heller för flöden som skapats eller publicerats i Tableau Cloud.

![Tableau Prep-steget för att lägga till ett skript.](/tableau/current/sv-se/prep/sv-se/Img/prep_script_step2.png)

Konfigurera Rsering- eller Tableau Python-servern (TabPy) och lägg till ett skriptsteg i flödet. Tableau Prep skickar data till Rserve för R eller en Tableau Python-server (TabPy) för Python och returnerar resultatdata till flödet i form av en tabell. Du kan fortsätta att tillämpa rensningsåtgärder på resultaten och generera utdata för analys.

När du skapar skriptet måste du inkludera en funktion som anger en dataram som ett argument för funktionen. Om du vill returnera andra fält än vad du anger i indata måste du inkludera en getOutputSchema-funktion i skriptet som definierar utdata och datatyper. I annat fall kommer utdata att använda fälten från indata.

Om du skapar eller redigerar flöden i Tableau Server (version 2020.4.1 och senare) som innehåller skriptsteg måste Tableau Server också ha en anslutning till en Rserve- eller TabPy-server för att köra skriptsteg. Information om hur du konfigurerar R eller Python för dina flöden och hur du skapar skript finns i [Använd R-skript (Rserve) i ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_scripts._R.htm) eller [Använda Python-skript i ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_scripts_TabPy.htm).

Behöver du hjälp med att felsöka ett flöde? Prova med att aktivera Aktivera frågeloggning på menyn Hjälp > Inställningar och prestanda. Du hittar mer information i [Aktivera frågeloggning](https://help.tableau.com/current/prep/sv-se/prep_troubleshoot.htm#enable-query-logging).

## Andra artiklar i det här avsnittet