---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67d79d446e353ca6099ddcf33a67ec2d4ddcd255a7ab37695634a098c6b751cf
title: Taal en landinstelling
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfcc256df344033e33cfa3965a8b45da6a96c9807f8238007da2f1cac3bd87fb
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Taal en landinstelling

Tableau Desktop is gelokaliseerd in meerdere talen.

Wanneer u Tableau voor het eerst uitvoert, wordt de landinstelling van uw computer herkend en wordt de juiste taal gebruikt (als deze wordt ondersteund).Als u een niet-ondersteunde taal gebruikt, wordt de toepassing standaard ingesteld op Engels.

## Een taal instellen

U kunt Tableau configureren om de gebruikersinterface (menu's, berichten, enz.) weer te geven door Help > Taal kiezen te kiezen in het hoofdmenu.Nadat u deze instelling hebt gewijzigd, moet u de toepassing opnieuw opstarten om de wijzigingen door te voeren.U hoeft deze instelling niet voor elke werkmap te wijzigen.

![Help-menu om de taalinstelling te kiezen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/desktop_help_language_menu.png)

## Een landinstelling instellen

Om de datum- en getalnotatie te configureren, kiest u Bestand > Landinstelling werkboek.Standaard is de landinstelling ingesteld op Automatisch. Dit betekent dat de landinstellingen overeenkomen met de landinstellingen op het moment dat de werkmap wordt geopend.Dit kan handig zijn als u een werkmap maakt die in veel verschillende talen wordt bekeken en u wilt dat de datums en getallen overeenkomstig worden bijgewerkt.Wanneer u een specifieke landinstelling selecteert, verandert de werkmap niet, ongeacht wie deze opent.

Tableau controleert het volgende, in volgorde, om de landinstellingen van de werkmap te bepalen:

1. Landinstelling werkmap (expliciete instelling)
2. Windows-landinstelling of Mac-taal
3. Tableau-taal

Als geen van de bovenstaande opties is ingesteld, wordt de landinstelling van de werkmap standaard ingesteld op Engels.

## Sorteren op dag van de week

U moet de landinstellingen van uw werkmap zodanig instellen dat Tableau de dagen van de week in de juiste chronologische volgorde kan sorteren.Anders sorteert Tableau de namen van de dagen alfabetisch.Als de landinstellingen passend zijn, kunt u de dagen van de week handmatig sorteren.Zie [Data sorteren in een visualisatie](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_sorting_computed_howto.htm).