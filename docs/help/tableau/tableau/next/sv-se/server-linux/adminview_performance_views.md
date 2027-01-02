---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf5dac6b71dec6b57729b01de09aa8e9114314b8845e6de9dabdb10ca1ec8d57
title: Prestanda för vyer
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc583e59fe5eea0c42c1074c67d83f0e40573bbe682185edc446ffd884d8bb67
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Hoppa till huvudinnehåll](#main-content)

# Prestanda för vyer

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/v0.0/server-linux/sv-se/adminview.htm) .

Den administrativa vyn Performance of Views visar hur lång tid det tar för vyer att laddas och hur många sessioner som körs samtidigt på servern.

**Viktigt:** Om du uppgraderar från en äldre version av Tableau Server till version 2025.1.x eller senare bör du vara medveten om att det sätt på vilket vyvisningen beräknas medför att det ser ut som att inläsningstiderna ökar avsevärt. Detta motsvarar inte någon faktisk förändring i visningsprestanda. Det beror på en förändring i hur grafen visas.

![Ett tidsseriediagram som visar inläsningstider för vyer under den senaste veckan, ett stapeldiagram som visar antalet sessioner och ett vågrätt stapeldiagram som avgränsar individuella vyer.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_performance_of_views.png)

Du kan jämföra toppar i antalet sessioner med toppar i långsamma laddningstider för att identifiera tidpunkter på dygnet då hög användartrafik för servern att sakta ner. Du kan också sortera de enskilda vyerna efter laddningstid för att se vilka vyer som tar längst tid att ladda.

Vissa vyer kan ta lång tid att ladda oavsett när de visas. Du kan identifiera vilka arbetsböcker som behöver optimeras med administratörsvyn Statistik för inläsningstider. Några enkla sätt att optimera arbetsböcker kan vara:

- Visa mindre information i varje vy.
- Bryt upp vyer.
- Minska antalet filter.
- Använd dataextrakt