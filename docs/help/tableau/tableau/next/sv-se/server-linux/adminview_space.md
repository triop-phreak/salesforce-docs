---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e14c55068f49b6394faef0534cf0af98ac2717938bd7f4448c04b04471f2450e
title: Statistik för utrymmesanvändning
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbd0e6d7033a1a4c87116785a48798945339ee297ee46bbc7f1974557edff61e
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Hoppa till huvudinnehåll](#main-content)

# Statistik för utrymmesanvändning

Vyn Statistik för utrymmesanvändning kan hjälpa dig att identifiera vilket innehåll på Tableau som använder mest diskutrymme på servern. Diskutrymmesanvändningen visas per användare, per projekt och efter storleken på innehållet i Tableau (arbetsbok, datakälla, flödesutdata eller virtuell anslutning) och avrundas nedåt till närmaste siffra.

Observera att virtuella anslutningar kräver Data Management. Mer information finns i [Om Data Management](https://help.tableau.com/v0.0/server-linux/sv-se/dm_overview.htm).

Öppna vyn genom att klicka på Platsstatus i vänster navigeringsfält och sedan klicka på Statistik för utrymmesanvändning under Instrumentpanel.

![Ett stapeldiagram i administratörsvyn som visar en plats utrymmesanvändning, kategoriserat efter användare, projekt, arbetsbok och datakälla.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_space.png)

Använd filtret Minsta storlek för att kontrollera vilket Tableau-innehåll som visas, baserat på hur mycket utrymme det använder.

I tre stapeldiagram finns information om utrymmesanvändning på Tableau Server:

- Vilka användare använder mest utrymme? – Detta visar de användare som äger de datakällor och arbetsböcker som använder mest utrymme. Klicka på ett användarnamn om du vill filtrera nästa två grafer för den användaren. Klicka på datakällans fält eller arbetsboksfältet för att filtrera nästa två diagram för den typen av objekt för användaren. Klicka på den valda användaren eller fältet för att avmarkera valet.
- Vilka projekt använder mest utrymme? – Detta visar projekten med de datakällor och arbetsböcker som använder mest utrymme. Om du väljer en användar- eller objekttyp i diagrammet Vilka användare använder mest utrymme visas information som är specifik för valet.
- Vilka arbetsböcker, datakällor, flöden och virtuella anslutningar använder mest utrymme Detta visar vilket Tableau-innehåll som använder mest utrymme. Staplarna är färgkodade baserat på tiden sedan den senaste uppdateringen.

Flytta muspekaren över valfri stapel för att visa användningsinformation:

![Användare organiserade efter plats, med deras respektive utrymmesanvändning avbildad i ett stapeldiagram i administratörsvyn.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_space_usage02.png)

Klicka på en stapel för att välja den och uppdatera de övriga områdena i vyn baserat på det valet.