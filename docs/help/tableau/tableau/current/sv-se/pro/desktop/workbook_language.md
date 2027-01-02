---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b18b02fc19ddf35a788018e43e3ea8c189c02354a04da98c7a7928de2924f94e
title: Språk och språkzon
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 995223cafa36b31dcf18356745620bfd3254f36561ec96b6cdfbe04e39235c09
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Språk och språkzon

Tableau Desktop lokaliseras till flera språk.

När du först kör Tableau känner programmet igen din dators språkzon och använder motsvarande språk om det stöds.Om du använder ett språk som inte stöds används engelska som standard.

## Ställa in ett språk

Du kan konfigurera Tableau att visa användargränssnittet (menyer, meddelanden osv.) genom att välja Hjälp > Välj språk i den övre menyn.När du har ändrat den här inställningen måste du starta om programmet för att ändringarna ska börja gälla.Du behöver inte ändra den här inställningen för varje arbetsbok.

![Hjälpmenyn för att välja språkinställning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/desktop_help_language_menu.png)

## Ställa in en språkzon

Konfigurera datum- och nummerformat genom att klicka på Arkiv > Arbetsbokens språkzon.Som standard är språkzonen inställd på Automatisk, vilket innebär att språkzonen matchas mot arbetsbokens språkzon när den öppnas.Det kan vara praktiskt om du jobbar med en arbetsbok som kommer att visas på flera olika språk och du vill att datum och nummer ska uppdateras därefter.När du väljer en specifik språkzon ändras arbetsboken inte oavsett vem som öppnar den.

Tableau kontrollerar följande för att fastställa språkzon för arbetsboken:

1. Arbetsbokens språkzon (explicit inställning)
2. Windows språkzon eller Mac-språk
3. Tableau-språk

Om inget av ovanstående anges använder arbetsboken som standard engelska som språkzon.

## Sortering efter veckodag

Du bör ställa in arbetsbokens språkzon så att Tableau kan sortera veckodagarna i korrekt kronologisk ordning.Annars sorteras namnen på dagarna i bokstavsordning.I vissa fall kan du också sortera veckodagarna manuellt.Se [Sortera data i en visualisering](https://help.tableau.com/current/pro/desktop/sv-se/sortgroup_sorting_computed_howto.htm).