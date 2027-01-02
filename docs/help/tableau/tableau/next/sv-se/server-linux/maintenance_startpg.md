---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cac9e25c6ef5d710f10ce6f9937231ccf087d7cd04dbb97808adc8ae0e12e0f
title: Ange standardstartsida för alla användare
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8281a3dd1c1f72eccd4b54b9601ca9c6682fc5fbc8adb04e035a3b3505371dd4
description: Set the default start page for all users on a Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Ange standardstartsida för alla användare

När användarna loggar in till Tableau Server\-webbredigeringsmiljön i en ny driftsättning tas de till startskärmen som visar en rollbaserad välkomstbanderoll. Startsidan visar även nyligen visade vyer, favoriter och platsens mest visade innehåll. Som serveradministratör kan du ändra användarnas standardlandningssida på såväl server- som platsnivå. Du kan till exempel visa alla arbetsböcker, och när användaren loggar in ser hen de arbetsböcker som hen har åtkomst till.

### Ange standardstartsida för alla användare

1. Visa den sida eller filtrerade vy som du vill ska vara den standardsida som användarna ser när de loggar in på platsen.
2. Välj din profilikon i sidans övre högra hörn.
3. Så här ställer du in startsidan för:
    
    - Alla användare på en plats: Klicka på Ställ in som startsida och För användare av den här platsen.
    - Alla användare på servern: Klicka på Ställ in som startsida och För alla serveranvändare.
    
    ![En meny för att ställa in startsidan för alla serveranvändare.](/tableau/next/sv-se/server-linux/sv-se/Img/maintenance_set_defaultpg.png)

## Startsidor och hierarki som ställts in av användare

Användarna kan ställa in sina egna startsidor från sina respektive profilikoner, och de kan återställa sina startsidor från sina kontoinställningar (se [Få åtkomst till din profil och dina kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#useracct.htm)).

Om en användare ställer in sin egen startsida åsidosätts alla startsidor som angetts av en serveradministratör. Nästa gång användaren loggar in öppnas den nya startsidan. Om en serveradministratör ställt in startsidor för både server och plats hamnar användarna i första hand på den startsida de själva ställt in (om en sådan finns), i andra hand på startsidan för platsen och i sista hand på startsidan för servern. Om varken någon användare eller någon administratör har angett en startsida hamnar användarna automatiskt på startsidan.