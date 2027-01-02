---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43847faf9b7104ade78eb4b5d924fc090a2c6c7422adb8d334795f8132970608
title: Statistik för utrymmesanvändning
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73c4dc2f8fd9b10f53575a6fe5adcf29638b342225c090d4f6f555221503a05a
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Hoppa till huvudinnehåll](#main-content)

# Statistik för utrymmesanvändning

Vyn Statistik för utrymmesanvändning kan hjälpa dig att identifiera vilket innehåll på Tableau som använder mest diskutrymme på servern. Diskutrymmesanvändningen visas per användare, per projekt och efter storleken på innehållet i Tableau (arbetsbok, datakälla, flödesutdata eller virtuell anslutning) och avrundas nedåt till närmaste siffra.

Observera att virtuella anslutningar kräver Data Management. Mer information finns i [Om Data Management](https://help.tableau.com/v0.0/server/sv-se/dm_overview.htm).

Öppna vyn genom att klicka på Platsstatus i vänster navigeringsfält och sedan klicka på Statistik för utrymmesanvändning under Instrumentpanel.

![Ett stapeldiagram i administratörsvyn som visar en plats utrymmesanvändning, kategoriserat efter användare, projekt, arbetsbok och datakälla.](/tableau/next/sv-se/server/sv-se/Img/adminview_space.png)

Använd filtret Minsta storlek för att kontrollera vilket Tableau-innehåll som visas, baserat på hur mycket utrymme det använder.

I tre stapeldiagram finns information om utrymmesanvändning på Tableau Server:

- Vilka användare använder mest utrymme? – Detta visar de användare som äger de datakällor och arbetsböcker som använder mest utrymme. Klicka på ett användarnamn om du vill filtrera nästa två grafer för den användaren. Klicka på datakällans fält eller arbetsboksfältet för att filtrera nästa två diagram för den typen av objekt för användaren. Klicka på den valda användaren eller fältet för att avmarkera valet.
- Vilka projekt använder mest utrymme? – Detta visar projekten med de datakällor och arbetsböcker som använder mest utrymme. Om du väljer en användar- eller objekttyp i diagrammet Vilka användare använder mest utrymme visas information som är specifik för valet.
- Vilka arbetsböcker, datakällor, flöden och virtuella anslutningar använder mest utrymme Detta visar vilket Tableau-innehåll som använder mest utrymme. Staplarna är färgkodade baserat på tiden sedan den senaste uppdateringen.

Flytta muspekaren över valfri stapel för att visa användningsinformation:

![Användare organiserade efter plats, med deras respektive utrymmesanvändning avbildad i ett stapeldiagram i administratörsvyn.](/tableau/next/sv-se/server/sv-se/Img/adminview_space_usage02.png)

Klicka på en stapel för att välja den och uppdatera de övriga områdena i vyn baserat på det valet.