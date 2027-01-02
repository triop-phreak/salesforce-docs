---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20bf899384b0b32bcc5876afb321d930cf575f61b151b707b4c3ce06fdccddc7
title: Språk och språkzon
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 326c2c7a0da51e5d42eff26ae2cf6c1a34dc53c60d650e608212ba994d1dc7f1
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

![Hjälpmenyn för att välja språkinställning.](/tableau/next/sv-se/pro/desktop/sv-se/Img/desktop_help_language_menu.png)

## Ställa in en språkzon

Konfigurera datum- och nummerformat genom att klicka på Arkiv > Arbetsbokens språkzon.Som standard är språkzonen inställd på Automatisk, vilket innebär att språkzonen matchas mot arbetsbokens språkzon när den öppnas.Det kan vara praktiskt om du jobbar med en arbetsbok som kommer att visas på flera olika språk och du vill att datum och nummer ska uppdateras därefter.När du väljer en specifik språkzon ändras arbetsboken inte oavsett vem som öppnar den.

Tableau kontrollerar följande för att fastställa språkzon för arbetsboken:

1. Arbetsbokens språkzon (explicit inställning)
2. Windows språkzon eller Mac-språk
3. Tableau-språk

Om inget av ovanstående anges använder arbetsboken som standard engelska som språkzon.

## Sortering efter veckodag

Du bör ställa in arbetsbokens språkzon så att Tableau kan sortera veckodagarna i korrekt kronologisk ordning.Annars sorteras namnen på dagarna i bokstavsordning.I vissa fall kan du också sortera veckodagarna manuellt.Se [Sortera data i en visualisering](https://help.tableau.com/v0.0/pro/desktop/sv-se/sortgroup_sorting_computed_howto.htm).