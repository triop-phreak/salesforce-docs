---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0694c94cf8ba2aae9c2a3bebe248e57b99b93d923ac8de348c23ea17dc4b828
title: Skapa eller öppna arbetsböcker
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33687cad0625f378f545b7dd5e463c1c9a3ec36f8d1781a3af348f2cc14d8cbb
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa eller öppna arbetsböcker

En arbetsbok innehåller ett eller flera blad där vart och ett kan vara ett arbetsblad, instrumentpanel eller berättelse. Du kan använda arbetsböcker för att organisera, spara, dela och publicera resultat.

- [Skapa eller öppna en arbetsbok](#open-workbook-windows)
- [Öppna en arbetsbok som har en dataanslutning som inte stöds på Mac](#open-workbook-mac)
- [Öppna en publicerad arbetsbok från servern](#open-from-server) lokalt

## Skapa eller öppna en arbetsbok

När du öppnar Tableau öppnas en ny och tom arbetsbok automatiskt.

Välj Arkiv \> Ny **för att skapa en ny arbetsbok**

Klicka på miniatyrbilden av arbetsboken på startsidan **för att öppna en befintlig arbetsbok**.

Du kan öppna flera arbetsböcker samtidigt. Varje arbetsbok öppnas i sitt eget fönster.

**Obs!** När du öppnar flera arbetsböcker i Tableau Desktop på Mac skapas flera instanser av programmet, var och ett med sin egen ikon i Dock. Detta skiljer sig från typiskt programbeteende på Mac där en instans av programmet hanterar alla öppna dokument.

## Öppna en arbetsbok som har en dataanslutning som inte stöds på Mac

När du arbetar i Tableau Desktop på Mac kan du behöva öppna en Windowsbaserad arbetsbok som innehåller datakällor som inte stöds i Tableau Desktop på Mac. Följ stegen nedan för att göra detta:

1. Spara arbetsboken som ett extrakt i Tableau Desktop på Windows. Välj en datakälla på menyn Data och välj sedan Extrahera data för att skapa och spara ett extrakt.

![Sökväg för extrahering av data på Mac OS.](/tableau/current/sv-se/pro/desktop/sv-se/Img/extract_data_macQSG.png)

3. Öppna extraktfilen (.hyper) som du sparade i Tableau Desktop på din Mac.

## Öppna en publicerad arbetsbok från servern

Om du har behörigheten Ladda ner/Spara en kopia för en publicerad arbetsbok kan du använda Tableau Desktop för att öppna den från servern. När du öppnar en arbetsbok från servern och gör ändringar kan du spara den på datorn eller, om du har fått behörigheten Redigera, spara ändringarna direkt på servern.

**För att öppna en arbetsbok från servern**

1. Välj Server > Öppna arbetsbok.
    
    ![En listrutemeny med alternativ för att logga ut, öppna en arbetsbok, publicera en arbetsbok, skapa ett användarfilter och öppna Tableau Public.](/tableau/current/sv-se/pro/desktop/sv-se/Img/open1.png)
2. Logga in när du uppmanas att göra det, om du inte redan är inloggad på Tableau Server eller Tableau Cloud.
    
    Se [Logga in på Tableau Server eller Tableau Cloud från Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm) om du inte är säker på hur du loggar in på servern du använder.
3. Välj den arbetsbok du vill öppna och klicka sedan på Öppna i dialogrutan Öppna arbetsbok i Tableau Server.
    
    **Tips:** Du kan använda listrutan Hitta eller sökrutan för att bläddra eller söka efter den arbetsbok du vill ha. Du kan även söka i alla arbetsböcker på platsen eller söka efter taggar, utgivare, projekt eller arbetsböcker som du har publicerat.