---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fd3586eb5d82e0201b26de342bfaecc63fbd6b5367bc0b3601518af701e2f9e
title: Ändra varumärke på en instrumentpanel
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2155f8eedc5c0f74c5459eaf5e0e797c833ac8b9ac20b56d2025ca3f3e2fbf6e
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra varumärke på en instrumentpanel

Tableau Desktop har inbyggda och beprövade metoder för visualiseringar i standardinställningarna för formatering, så att visualiseringarna ser bra ut från början.Du kanske dock vill ändra formatinställningarna för en instrumentpanel – för att till exempel anpassa dem till din organisations varumärke.

Den här artikeln visar en förändring av instrumentpanelens varumärke för en fiktiv organisation vid namn Företag AB.Varumärket inkluderar turkos, orange och grått som färger och Century Gothic som typsnitt.Den övergripande designen är enkel och stilren, och naturligtvis, handlar det om cyklar!

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Före</th><th style="text-align: left;">Efter</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/formatting_rebrand_before.png" alt="Kartor, stapeldiagram och linjediagram som visar beteendet hos kunderna till ett cykelföretag i Chicago."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/formatting_rebrand_after.png" alt="En dialogruta för att redigera stora och små skalstreck."></td></tr></tbody></table>

## Ändra teckensnitt och teckensnittsfärg på dina titlar

Teckensnitt och färger är vanligtvis en viktig del av en organisations varumärke.Det bästa sättet att göra en snabb och storskalig förändring av alla titlar på instrumentpanelen är att ändra dem på arbetsboksnivå.En arbetsbok är den största möjliga omgivningen för formatinställningar.

1. Klicka på Format > Arbetsbok.
2. Gör ändringarna under Teckensnitt, i rutan Formatera arbetsbok.
    
    Här har vi ändrat teckensnittet till Century Gothic och teckensnittsfärgen till turkos.Vi har valt att ändra alla titlar i arbetsboken. Men du kan även ändra utseendet på enskilda titlar.
    
    ![Omformaterade kartor, stapeldiagram och linjediagram som visar beteendet hos kunderna till ett cykelföretag i Chicago.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand1.png)
    
    Om teckensnittet du vill använda inte finns som standard i Tableau, kan du lägga till det.Se [Använda anpassade teckensnitt](https://help.tableau.com/current/public/desktop/sv-se/formatting_create_custom_fonts.htm) för mer information.

## Ändra markeringsfärger

Markeringar representerar data i en vy.I den här förändringen av varumärket visar markeringarna platser för cykeldelning.Att ändra markeringsfärger är ett annat sätt att kommunicera organisationens varumärke till målgruppen.För vissa typer av markeringar kan du även lägga till och formatera halos, som är en färgad ring runt en markering.

1. Gå till en vy på instrumentpanelen och klicka på Gå till blad från vyns snabbmeny.
2. Klicka på Färg på kortet Markeringar, i vyn.
3. Gör ditt nya färgval.
    
    Nu har vi ändrat markeringarna på kartan Chicago Ride Share för att använda grått med en turkos halo:
    
    ![Omformaterade kartor, stapeldiagram och linjediagram som visar beteendet hos kunderna till ett cykelföretag i Chicago.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand2.png)
4. Upprepa stegen ovan för varje vy på instrumentpanelen.

Om färgen du vill använda inte är tillgänglig kan du skapa din egen anpassade palett.Se [Skapa anpassade färgpaletter](https://help.tableau.com/current/public/desktop/sv-se/formatting_create_custom_colors.htm) för mer information.Till exempel har vi här ändrat färgerna i stapeldiagrammet genom att skapa en anpassad palett.

![Omformaterade kartor, stapeldiagram och linjediagram som visar beteendet hos kunderna till ett cykelföretag i Chicago med en dialogruta med divergerande färger.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand3.png)

Nu kan du med endast några få ändringar i teckensnitten och färgerna, skapar ett varumärke på instrumentpanelen.

![Omformaterade kartor, stapeldiagram och linjediagram som visar beteendet hos kunderna till ett cykelföretag i Chicago.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand4.png)

## Anpassa verktygstipsen

Verktygstips visas när man hovrar med muspekaren över en markering.Verktygstips visas som standard för de flesta vyer.De finns ett utmärkt sätt att stärka ditt varumärke och berätta en bättre berättelse.

Så här ser kartans verktygstips ut som standard:

![En omformaterad karta och ett verktygstips med ett annat färgschema.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand6.png)

1. Gå till vyns arbetsblad och klicka på Arbetsblad > Verktygstips.
2. Bekräfta att verktygstipset har den information du vill visa.Du kan ändra teckensnitt, ordning, formulering, justering och färg.
    
    För den här varumärkesförändringen reducerade vi antalet objekt som visas i verktygstipset, vilket gör det enklare för användare att snabbt se vad som är mest intressant. Vi omformulerade även några objekt och la till färgen orange som en kontrast och varumärkesanpassad färg:
    
    ![Två dialogrutor för Redigera verktygstips formaterade på olika sätt.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand5.png)
    
    Så här ser kartans verktygstips ut nu:
    
    ![En omformaterad karta och ett verktygstips med ett annat färgschema.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand7.png)

## Lägg till en bild eller logotyp

Att lägga till egna bilder kan även vara ett sätt att placera organisationens varumärke i en arbetsbok.Du kan till exempel importera en logotyp och använda den överst på instrumentpanelen istället för att visa instrumentpanelens standardtitel.

Så tar du bort titeln och lägger till en bild:

1. Sluta visa instrumentpanelens titel, i rutan Instrumentpanel, genom att avmarkera kryssrutan Visa instrumentpanelens titel i det nedre vänstra hörnet.
    
    ![Rutan Objekt med alternativet Visa instrumentpanelens titel avmarkerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand10.png)
2. Dra bildobjektet till området där du vill visa logotypen.Du kan även behöva justera eller ta bort andra objekt på instrumentpanelen.
    
    ![Dra en bild till en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand13.gif)  
    Klicka på bilden för att spela upp igen.
    
    Här är vår slutgiltiga och transformerade arbetsbok:
    
    ![Omformaterade kartor, stapeldiagram och linjediagram som visar beteendet hos kunderna till ett cykelföretag i Chicago.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_rebrand14.png)