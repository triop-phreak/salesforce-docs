---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58c5c83b06297f68a9a5d35b0b8445faa261a4858b2e24684afab22892fd9645
title: Tabelberekeningen aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_tablecalculations_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f5e14a8b8222d7ae825b8f73be4c0dead112e55491550f12551c2495c4fbb3c
description: Customize table calculations with the Compute Using dropdown and build nested table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tabelberekeningen aanpassen

U kunt een tabelberekening altijd aanpassen door deze te bewerken in het dialoogvenster Tabelberekeningen, maar er zijn andere, meer gespecialiseerde manieren om een tabelberekening aan te passen.

## Een tabelberekening aanpassen met behulp van het contextmenu

Klik op een willekeurig veld in de weergave om een contextmenu weer te geven met manieren om het veld aan te passen. Voor een veld in de weergave dat een tabelberekening bevat, kunt u de optie Berekenen met wijzigen. Dat wil zeggen, de optie die de richting en scope van de berekening bepaalt in relatie tot de visuele structuur van de weergave. Doe dit door op het veld te klikken en vervolgens een optie te kiezen van de lijst Berekenen met.

Voor de tabelberekeningen Verschil van, Procentueel verschil van en Percentage van kunt u ook een ander veld opgeven waarvoor het verschil moet worden berekend. Doe dit door op het veld te klikken en vervolgens een optie te kiezen van de lijst In relatie tot. De opties zijn Vorige, Volgende, Eerste en Laatste.

## Een tabelberekening aanpassen met de editor berekeningen

U kunt een tabelberekening aanpassen door deze naar de editor berekeningen te slepen:

![De berekeningseditor die de onderliggende berekening voor een tabelberekening weergeeft](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations_customize1.png)

Wanneer u een tabelberekening bewerkt in de editor berekeningen, kunt u klikken op Standaard tabelberekening in de rechterbenedenhoek van de editor om de berekening te openen in het dialoogvenster Tabelberekening. Hierdoor kunt u een nieuw benoemd berekend veld maken dat dezelfde tabelberekening gebruikt als die waarop u de berekening baseert.

## Geneste tabelberekeningen

Een geneste tabelberekening kan één van de volgende twee soorten berekende velden zijn:

- een berekend veld dat meer dan één berekend veld bevat met een tabelberekening (zoals in het onderstaande voorbeeld), of
- een berekend veld dat zelf een tabelberekening heeft en minimaal één berekend veld met een tabelberekening bevat.

Met geneste tabelberekeningen kunt u Berekenen met\-configuraties onafhankelijk instellen voor individuele berekeningen.

Hier is een scenario dat u kunt proberen met behulp van de databron Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd, wat resulteert in een geneste tabelberekening.

1. Sleep Subcategorie naar Kolommen en Regio naar Rijen.
2. Maak een berekend veld, _1-nest_, met de definitie `TOTAL(SUM([Sales]))`.
    
    TOTAL is een tabelberekeningsfunctie, dus dit berekende veld heeft automatisch een tabelberekening. Als u het in de weergave gebruikt, heeft het veld de tabelverklikkerdriehoek, die een tabelberekening aangeeft:
    
    ![Een meetwaardepil met het driehoekpictogram dat een tabelberekening aangeeft](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations_indicator.png)
    
    Zie [Tabelberekeningsfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_tablecalculation.htm) voor informatie over tabelberekeningsfuncties.
3. Maak een tweede berekend veld, _2-nest_, met de definitie `TOTAL(SUM([Profit]))`.
4. Maak een derde berekend veld, _3-nest_, met de definitie `[1-nest] + [2-nest]`.
5. Sleep _3-nest_ naar de rechterkant van `Sub-Category` in Kolommen.
6. Klik op _3-nest_ in Kolommen en kies Tabelberekening bewerken.
    
    In het dialoogvenster Tabelberekeningen kunt u nu de onderliggende tabelberekeningen afzonderlijk configureren:
    
    ![Het menu met tabelberekeningsopties met de vervolgkeuzelijst met geneste berekeningen](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations_nest.png)