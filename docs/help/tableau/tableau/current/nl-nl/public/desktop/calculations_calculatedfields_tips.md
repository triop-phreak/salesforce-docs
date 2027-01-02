---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 317a1169a41159e7dfe300f38cef76d6e86a44fe67a53a7fce3bdb1d553d9ac5
title: Tips voor werken met berekende velden in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c93d55240d0230fdd6bfe836a3109ef96f4c9373b2671fc4d655d95ed632723
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tips voor werken met berekende velden in Tableau

Dit artikel bevat enkele tips voor het werken in de editor berekeningen om u te helpen efficiënter berekende velden te maken en bewerken in Tableau.

**Opmerking**: de gif's in dit onderwerp verwijzen naar een oudere versie van de gebruikersinterface. In het deelvenster **Data** worden Dimensies en Maateenheden niet meer weergegeven.

## Velden naar de editor berekeningen slepen en daar neerzetten

Wanneer u velden maakt in de editor berekeningen, kunt u op elk gewenst moment bestaande velden uit het deelvenster Data naar de editor slepen.

![Een berekend veld maken in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips1.gif)

## Formules van de editor berekeningen naar het deelvenster Data slepen en daar neerzetten

Wanneer u een berekening in de editor berekeningen typt, kunt u de formule geheel of gedeeltelijk highlighten en naar het deelvenster Data slepen om een nieuw berekend veld te maken. Vervolgens kunt u de naam van het veld wijzigen door een naam te typen. Zie [Ad-hocberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_adhoc.htm) voor meer informatie.

![Een berekend veld maken in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips2.gif)

## De functiewijzer gebruiken in de editor berekeningen

Wanneer u een berekening in de editor berekeningen typt, kunt u de functiewijzer gebruiken om door alle functies te bladeren die beschikbaar zijn in Tableau.

**De functiewijzer openen:**

Klik in de editor berekeningen op het driehoekje aan de rechterkant van de editor.

![Maak een berekend veld met operatoren in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips7.gif)

Een functie uit de functiewijzer toevoegen aan een formule:

Dubbelklik op een functie in de functiewijzer.

![Maak een berekend veld met operatoren in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips3.gif)

## Automatisch aanvullen van formules benutten

Terwijl u een formule in de editor berekeningen typt, stelt Tableau opties voor om de items in uw formule aan te vullen. Tableau stelt functies, velden in uw databron, parameters, sets en bins voor die beginnen met de tekenreeks die u typt of deze tekenreeks bevatten. De lijst met suggesties wordt bijgewerkt terwijl u typt.

Een item door middel van automatisch aanvullen toevoegen aan een formule:

Druk op Enter op uw toetsenbord om de suggestie met de highlight te selecteren. Met de pijl-omhoog en -omlaag op uw toetsenbord kunt u door items in de lijst met automatische aanvullingen bladeren.

![Maak een berekend veld met operatoren in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips4.gif)

## Tabelberekeningen naar de editor berekeningen slepen om ze te bewerken

Wanneer u een tabelberekening maakt, kunt u deze naar de editor berekeningen slepen om de formule te controleren of er wijzigingen in aan te brengen.

**Een tabelberekening bewerken in de editor berekeningen:**

1. Selecteer in het menu **Analyse** de optie **Berekend veld maken...**
2. Sleep de tabelberekening vanuit het werkblad naar de editor berekeningen.
3. Klik op OK als u klaar bent.

![Een berekend veld maken in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips5.gif)

## Het formaat van tekst wijzigen in de editor berekeningen

U kunt de grootte van de tekst in de editor berekeningen aanpassen terwijl u berekeningen maakt of bewerkt.

**Tekst groter maken in de editor berekeningen**

Druk op `CTRL` en `+` op uw toetsenbord (`Command +` op een Mac)

**Tekst kleiner maken in de editor berekeningen**

Druk op `CTRL` en `-` op uw toetsenbord (`Command -` op een Mac)

**Opmerking**: de tekstgrootte blijft gehandhaafd totdat u de editor sluit. De volgende keer dat u de editor opent, heeft de tekst de standaardgrootte.

## Zien in welke bladen een berekend veld wordt gebruikt

Terwijl u een berekend veld bewerkt, kunt u op **Getroffen bladen** klikken om te zien in welke andere bladen het veld wordt gebruikt. Deze bladen worden ook bijgewerkt wanneer u uw wijzigingen vastlegt.

![De winstberekening wordt weergegeven met een waarschuwing dat wijzigingen in de berekening gevolgen kunnen hebben voor blad 2 en 4.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calcs_tips6.png)

## Nummers en datums opmaken

> [!TIP]
> 
> soms hoeft u geen berekening uit te voeren en wilt u gewoon de opmaak aanpassen.

Het kan voorkomen dat een getal- of datumwaarde correct is, maar de opmaak niet aan uw wensen voldoet. Denk bijvoorbeeld aan een datum die wordt weergegeven als 2027/02/02 in plaats van als 27 februari. Er is geen datumberekening nodig om dat te corrigeren. [Maak de datum gewoon op](https://help.tableau.com/current/pro/desktop/nl-nl/dates_custom_date_formats.htm) tot deze aan uw wensen voldoet.  

Ook de resultaten van de functie `ROUND()` worden soms vreemd weergegeven vanwege details van de databron. [Stel de nummeropmaak in](https://help.tableau.com/current/pro/desktop/nl-nl/formatting_specific_numbers.htm) om het aantal decimalen op te geven en zo te bepalen hoe de resultaten worden weergegeven.