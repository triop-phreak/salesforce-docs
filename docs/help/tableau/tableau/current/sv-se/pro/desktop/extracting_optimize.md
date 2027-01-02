---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3086bf7f5b49ee8f9d8a28daf7a90e1cd7e3ab6d2537d5bf9bdcecf0f939e211
title: Materialisera beräkningar i dina extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/extracting_optimize.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/extracting_optimize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2913eb41382e2ac9f238bf21a8df967c3b9f19a65d2bf9194181ccf9f7a8aa68
description: Materialize calculations in an extract to speed up future queries.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Materialisera beräkningar i dina extrakt

Du kan använda alternativet Bearbeta beräkningar nu för att materialisera beräkningar i dina extrakt. När beräkningar materialisera bearbetas vissa beräkningar i förväg och dess värden lagras i extraktet. Beroende på komplexiteten i beräkningarna som används i extraktet kan detta potentiellt accelerera framtida frågor genom att låta Tableau bearbeta vissa beräkningar i förväg. Tableau kan sedan använda det redan bearbetade värdet istället för att bearbeta det varje gång en fråga görs mot en beräkning.

Om formeln för en beräkning, som Tableau redan har materialiserat, ändras eller om den tas bort från datakällan, tas även den materialiserade beräkningen bort från extraktet till du använder alternativet Bearbeta beräkningar nu igen.

## När ska beräkningar materialiseras?

Du bör inte använda alternativet Bearbeta beräkningar nu för alla dina extrakt. Använd istället det här alternativet när frågeprestanda för ditt extrakt är långsam som ett resultat av komplexa beräkningar såsom strängmanipulationer och reguljära uttryck.

## Materialisera beräkningar

Gör följande för att materialisera beräkningar i ditt extrakt:

1. Välj extraktdatakällan på menyn Data i Tableau Desktop.
2. Välj Extrakt > Bearbeta beräkningar nu.

### Materialisera beräkningar i extrakt som redan publicerats på Tableau Cloud eller Tableau Server

Om du i efterhand behöver materialisera beräkningar i extrakt som redan är publicerade på Tableau Cloud eller Tableau Server har du följande alternativ:

- Du kan ladda ned extraktet, öppna extraktet i Tableau Desktop, använda alternativet Bearbeta beräkningar nu (såsom beskrivs ovan) och sedan publicera extraktet igen.
- Som platsadministratör eller ägare till datakällan kan du använda tabcmd för att uppdatera det publicerade extraktet med alternativet `--addcalculations` för att materialisera beräkningarna. Se [refreshextracts](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32) i Tableau Cloud-hjälpen eller [refreshextracts](https://help.tableau.com/current/server/sv-se/tabcmd_cmd.htm#refreshextracts_workbook-name_or_datasource-name) i Tableau Server-hjälpen för mer information om kommandoalternativet tabcmd.
    
    **Obs!** Att materialiserade beräkningar kan öka storleken på extraktet.

## Beräkningar som inte kan materialiseras

Följande beräkningar kan inte materialiseras:

- Beräkningar som använder instabila funktioner såsom NOW() och TODAY()
- Beräkningar som använder externa funktioner såsom RAWSQL och R
- Tabellberäkningar
- LOD-beräkningar (detaljnivå)
- Beräkningar som använder kolumngrupper, till den beroende kolumngruppen materialiseras med en extraktuppdatering