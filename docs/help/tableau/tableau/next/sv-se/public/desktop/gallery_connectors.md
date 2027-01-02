---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c56fb7ec450a88864bbce6bf5790e4065a38ebec26de8414e0aabeed2f0d65e
title: Använda partnerbyggda kopplingar från Tableau Exchange
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/gallery_connectors.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/gallery_connectors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b050b87dd5170797d6180ac3128e390e023fa6393a456c44d3f673da6a52b18
description: Find, install, and use partner-built connectors from the Tableau Exchange.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda partnerbyggda kopplingar från Tableau Exchange

Tableau Desktop har dussintals partnerbyggda, partnerstödda kopplingar att välja bland i Tableau Exchange.

Information om att skapa din egen koppling och skicka in den till Tableau Exchange finns i [Connectors Built with the Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/sv-se/examples_connector_sdk.htm).

## Välj och installera en partnerbyggd koppling

Kopplingar som utvecklats av våra partner eller andra typer av anpassade kopplingar finns i rutan Anslut.De här kopplingarna finns under Ytterligare anslutningar, och du hittar dem också på sidan med [kopplingar i Tableau Exchange](https://extensiongallery.tableau.com/connectors).

1. Klicka på Anslutningar i den vänstra rutan.
2. Klicka på den koppling som ska användas i sektionen Ytterligare anslutningar på rutan Anslut.
3. Klicka på Installera och starta om Tableau.
    
    När kopplingen är installerad visas den i sektionen **Till en server** i rutan Anslut.

**Obs!** Om det visas en varning om att kopplingarna inte kan läsas in ska den .taco-fil som behövs installeras från sidan [Kopplingar i Tableau Exchange](https://extensiongallery.tableau.com/connectors).Besök [Tableau Exchange](https://extensiongallery.tableau.com/connectors) om du uppmanas att installera drivrutinerna. Där finns anvisningar för nedladdning av drivrutiner och platser.

## Upprätta anslutningen

Så här ansluter du till dina data med hjälp av den koppling som du har installerat från Tableau Exchange:

1. Starta Yableau och välj namnet på den koppling du installerade under Anslut.För en fullständig lista över dataanslutningar väljer du Mer under Till en server.
2. Ange informationen som efterfrågas för att upprätta anslutningen.
    
    Om tabell- eller schemanamnen inte står på listan, klickar du på sökikonen eller anger namnet i textrutan och klickar på sökikonen. Sedan väljer du namnet.

## Arbeta med dina data

När du ansluter till data med en partnerbyggd koppling har den samma funktioner som Tableau-stödda kopplingar.När du är ansluten kan du:

- [Definiera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm)
- [Visualisera dina data](https://help.tableau.com/current/pro/desktop/sv-se/getstarted_buildmanual_ex1basic.htm)
- [Publicera på en server](https://help.tableau.com/current/pro/desktop/sv-se/publish_overview.htm) (när kopplingen är installerad på servern)

**Obs!** Det går för närvarande inte att publicera i Tableau Cloud med partnerbyggda kopplingar.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/v0.0/public/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/v0.0/public/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Kopplingar som byggts med Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/sv-se/examples_connector_sdk.htm) - Skapa din egen koppling och skicka den till Tableau Exchange.

## Andra artiklar i det här avsnittet