---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d04e8802aaef06db35b85b82af5a5a14e6229f513865da2247787cc429265b84
title: Ange webbredigeringsåtkomst för en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/sv-se/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd0a57aa900a0daaf89d986b334e845f047b458c3b81aeb9cb67e72afa5f5b3e
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ange webbredigeringsåtkomst och funktioner för en plats

Tableau Server-administratörer kan ange på platsnivå om de vill tillåta att användare redigerar publicerade vyer i webbmiljön och konfigurera andra webbredigeringsfunktioner.

Som standard är webbredigeringsfunktionen aktiverad för alla platser. Användare med kapaciteten Webbredigering kan skapa och redigera arbetsböcker direkt på servern. Stäng av webbredigering om du vill att användarna ska kunna visa och interagera med publicerade arbetsböcker men inte göra några ändringar i kärninformationen.

I stegen nedan beskrivs hur du ställer in webbredigering och annan tillhörande funktionalitet för en hel plats. Om du vill ha mer detaljerad kontroll över vilka användare som kan använda webbredigering kan du använda projekt, grupper och behörigheter. Se [Ange åtkomst för webbredigering, sparande och nedladdning i innehåll](https://help.tableau.com/current/server/sv-se/web_author_who.htm).

Information om hur du aktiverar redigering för flöden på webben finns i [Skapa och interagera med flöden på webben](https://help.tableau.com/current/server/sv-se/web_author_flows.htm).

## Aktivera eller inaktivera webbredigering för en plats

**OBS!** Den här inställningen finns endast tillgänglig för Tableau Server. Webbredigering är aktiverat för Tableau Cloud och kan inte inaktiveras.

1. I en webbläsare loggar du in på servern som administratör och går till den plats där du vill aktivera webbredigering. På den platsen klickar du på Inställningar.
2. I avsnittet **Webbredigering** väljer du Arbetsböcker. Tillåt att användarna redigerar arbetsböcker i sin webbläsare. för att aktivera funktionen.
    
    Avmarkera kryssrutan för att inaktivera webbredigering för den platsen.
    
    ![Göra vyer på din plats oredigerbara](/tableau/current/sv-se/online/sv-se/Img/web_author_disable4.png)
3. Om din plats redan är i produktion och du vill att ändringen ska träda i kraft omedelbart behöver du starta om servern.
    
    Annars börjar ändringen gälla efter att cachelagringen för serversessionen gått ut eller nästa gång användare loggar in efter att ha loggat ut.

### Anmärkningar

- När du aktiverar webbredigering behöver du se till att behörighetsregeln för en användare eller grupp tillåter kapaciteten **Webbredigering** i lämpliga arbetsböcker eller vyer.
- Om du stänger av webbredigering på en produktionsplats och inte slutför det sista steget för att starta om servern kan användarna fortsätta att ha redigeringsåtkomst tills deras sessionscachar upphör eller de loggar ut.

## Se vilka platser som tillåter webbredigering

För att bekräfta vilka platser som tillåter webbredigering väljer du Hantera alla platser i menyn för val av plats längst upp och går sedan till sidan Platser .

![Sidan Platser med en lista över vilka platser som tillåter webbredigering.](/tableau/current/sv-se/online/sv-se/Img/web_author_disable3.png)

## Om korsdatabaskopplingar

I syfte att förbättra prestandan för korsdatabaskopplingar kommer Tableau nu som standard att bestämma om programmet ska utföra kopplingar inom Tableau med Hyper eller flytta data till den anslutna livedatabasen som en tillfällig tabell och utföra kopplingar där.

Alternativet att konfigurera korsdatabasanslutningar för varje plats är fortfarande synligt i Inställningar, men det kan inte längre ändras från standardinställningen.

![Inställning för korsdatabaskopplingar med alternativ för att alltid utföra kopplingar i databasen eller låta Tableau bestämma var kopplingar ska ske.](/tableau/current/sv-se/online/sv-se/Img/cross_database_join_web_setting.png)

Mer information finns i [Förbättra prestanda för korsdatabaskopplingar](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm#cross_dbase_joins_perf).