---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd4327f69f246c57817febe2c8815dbab631604afbb9a9984dddaa28a0acdc4d
title: Språk och språkzon
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4389dbb5f2fc2facf056990ee92892d45f88aa74e161a9ab1abaeb2e5ad12ba7
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Språk och språkzon

Konfigurera datum- och nummerformat genom att klicka på Arkiv > Arbetsbokens språkzon.Som standard är språkzonen inställd på Automatisk, vilket innebär att språkzonen matchas mot arbetsbokens språkzon när den öppnas.Det kan vara praktiskt om du jobbar med en arbetsbok som kommer att visas på flera olika språk och du vill att datum och nummer ska uppdateras därefter.När du väljer en specifik språkzon ändras arbetsboken inte oavsett vem som öppnar den.

Tableau kontrollerar följande för att fastställa språkzon för arbetsboken:

1. Arbetsbokens språkzon (explicit inställning)
2. Windows språkzon eller Mac-språk
3. Tableau-språk

Om inget av ovanstående anges använder arbetsboken som standard engelska som språkzon.

## Sortering efter veckodag

Du bör ställa in arbetsbokens språkzon så att Tableau kan sortera veckodagarna i korrekt kronologisk ordning.Annars sorteras namnen på dagarna i bokstavsordning.I vissa fall kan du också sortera veckodagarna manuellt.Se [Sortera data i en visualisering](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_sorting_computed_howto.htm).