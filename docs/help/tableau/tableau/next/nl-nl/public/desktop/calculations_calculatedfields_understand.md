---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d190cbcb711f9d435fe11bef91a089fb2b216ccab732963de742c69c782a0c1
title: De basisprincipes van berekeningen in Tableau
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9c74545f07f92e7dcfef68294c720097cd1e1f1751078ff97ce69435fc260e2
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De basisprincipes van berekeningen in Tableau

Deze serie introduceert de basisprincipes van berekeningen in Tableau. In dit onderwerp leert u waarom en wanneer u berekeningen moet gebruiken.

## Waarom zou u berekeningen gebruiken?

Met berekeningen kunt u nieuwe data creëren op basis van data die al in uw databron voorkomen en kunt u berekeningen op uw data uitvoeren. Zo kunt u zelf complexe analyses uitvoeren en velden aan uw databron toevoegen wanneer u wilt.

## Wanneer moet u berekeningen gebruiken?

De eerste hindernis bij het leren werken met berekeningen in Tableau is herkennen wanneer u daadwerkelijk een berekening moet gebruiken. Er zijn vele, vele redenen om berekeningen te gebruiken. Enkele voorbeelden:

- U wilt data segmenteren
- U wilt het datatype van een veld converteren, bijvoorbeeld een tekenreeks omzetten in een datum.
- U wilt data aggregeren
- U wilt resultaten filteren
- U wilt verhoudingen berekenen

Enkele veelvoorkomende scenario's:

- De data die u nodig hebt voor uw analyse ontbreken in uw databron.
    
    Als u bijvoorbeeld een veld Verkoop en een veld Winst in uw databron hebt, maar de kosten wilt berekenen, kunt u een veld Kosten _creëren_ met behulp van een formule die er ongeveer als volgt uitziet:
    
    `[Sales] - [Profit]`
    
    ![Maak een kostenveld met behulp van een formule.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/calcs_understand_when2.gif)
- U wilt waarden in uw visualisatie transformeren.
    
    U wilt bijvoorbeeld het verschil in winst tussen verschillende jaren berekenen. U kunt een snelle tabelberekening gebruiken om het verschil in de winst in de visualisatie weer te geven.
    
    ![Maak een tabelberekening.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/calcs_understand_when3.gif)
- U wilt data snel categoriseren.
    
    U wilt de data in uw visualisatie bijvoorbeeld snel inkleuren als winstgevend of niet-winstgevend. U kunt een berekend veld maken met behulp van een berekening die er ongeveer als volgt uitziet en dit vervolgens toevoegen aan Kleur op de kaart Markeringen.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Een berekend veld maken in Tableau.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/calcs_understand_when1.gif)

  

## Andere artikelen in deze sectie