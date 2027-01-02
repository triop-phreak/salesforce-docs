---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e22f0950919487e84a2dd9c60ac7ebbda5e3ea6f959314481ed8b22a09b6086e
title: Kopiera blad och datakällor mellan arbetsböcker
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/copy_b_wkbks.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/copy_b_wkbks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 405bcde072f42cc6585d35febeeba2d1d199a3919a6206de57cfab7cec00ea7e
description: Copy and paste or import sheets and data sources between workbooks in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Kopiera information mellan arbetsböcker

Enskilda blad, instrumentpaneler och berättelser kan kopieras och klistras in mellan arbetsböcker i Tableau Desktop (men inte i webbredigering). Med den här funktionen kan du enkelt kopiera en analys eller överföra en datakälla till en annan arbetsbok. Det är också möjligt att importera en hel arbetsbok till din aktuella arbetsbok.

## Detta kopieras eller sparas med utvalda blad

När du kopierar, sparar eller exporterar utvalda blad kopieras även den datakälla eller de datakällor som används på det bladet. Detta inbegriper alla eventuella beräkningar, parametrar, uppsättningar o.s.v. Även anpassade former och färger inkluderas. Om bladet som kopieras är en instrumentpanel eller berättelse kopieras även alla de blad som används på den instrumentpanelen, oavsett om de är dolda eller inte.

Anpassade färger och former är tillgängliga i det kopierade eller importerade bladet, men läggs inte till i Tableau-lagringsplatsen. Om du vill att dessa bevaras för andra arbetsböcker ska du läsa [Skapa anpassade färgpaletter](https://help.tableau.com/current/pro/desktop/sv-se/formatting_create_custom_colors.htm) och [Använd anpassade former](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_markproperties.htm#use-custom-shapes).

Om du försöker kopiera formatering mellan blad ska du läsa [Kopiera och klistra in arbetsbladsformatering](https://help.tableau.com/current/pro/desktop/sv-se/formatting_worksheet.htm#copy-and-paste-worksheet-formatting).

## Så hanterar Tableau dubblettobjekt

När du klistrar in eller importerar blad från en annan arbetsbok kan det hända att vissa objekt redan finns i målarbetsboken, eller att vissa objekt har samma namn på båda platser. Ett objekt klistras inte in och importeras inte till målarbetsboken om Tableau stöter på en exakt dubblett i rutan Data, till exempel en beräkning. Men om ett objekt i rutan Data har samma namn men har definierats på ett annat sätt, så importerar Tableau det och byter namn på det.

Tableau klistrar också in eller importerar blad och datakällor med dubblettnamn (om endast namnen är identiska eller om namnen och innehållet är identiskt) och byter namn på den nyare kopian.

## Kopiera och klistra in blad mellan arbetsböcker

Att kopiera och klistra in blad är ett snabbt sätt att kombinera information från olika arbetsböcker eller skapa en ny arbetsbok. Det är också en smidig lösning för att [ersätta en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_replace.htm) för ett enskilt blad i stället för alla blad som använder datakällan. Du kan kopiera eller flera blad från flikvyn, filmremsevyn eller bladsorterarvyn. Använd Skift + klicka eller Ctrl + klicka för att välja flera blad.

Gör följande för att kopiera och klistra in ett arbetsblad med filmremsevyn:

1. Öppna en arbetsbok och klicka på knappen Filmremsa i statusfältet.
    
    ![Ikonen för filmremsa i statusfältet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/copy_b_wkbks_paste2_10.0.png)
2. Välj miniatyrbilderna för de blad du vill kopiera och högerklicka (kontroll-klicka på Mac) och välj Kopiera.
    
    ![Snabbmenyn för en miniatyrbild av ett blad som visar alternativet Kopiera.](/tableau/current/sv-se/pro/desktop/sv-se/Img/copy_b_wkbks_paste1_10.0.png)
    
    Tableau kopierar informationen i samma filformat som arbetsboken (.twb eller .twbx).
3. Öppna målarbetsboken eller skapa en ny arbetsbok. Högerklicka (kontroll-klicka på Mac) på fliken för något blad och välj Klistra in.
    
    Inklistrade blad placeras efter befintliga arbetsblad, instrumentpaneler och berättelser.  
      
    
    **Obs!** Alternativet Klistra in är inte tillgängligt när det aktiva bladet är en berättelse.
4. Spara ändringarna.

## Exportera och importera blad mellan arbetsböcker

Om du vill extrahera en delmängd information från en större arbetsbok för att spara den som en fristående fil kan du exportera eller spara utvalda blad till en ny arbetsbok. Sedan kan du importera den arbetsboken till en befintlig för att inkludera dess blad och andra objekt i den befintliga arbetsboken.

**Obs!** I de här stegen beskrivs hur man delar sitt arbete mellan Tableau-arbetsböcker. Du kan även exportera vyer för att använda dem utanför Tableau. Mer information finns i [Exportera vyer från Tableau Desktop till annat program](https://help.tableau.com/current/pro/desktop/sv-se/save_export_image.htm).

1. Öppna arbetsboken som innehåller de blad du vill exportera till en ny fil.
2. Med ett arbetsblad med flikar, filmremsevyn eller bladsorterarvyn högerklickar (kontroll-klicka på Mac) du på bladfliken eller miniatyrbildsvyn och väljer sedan Exportera för att exportera ett enskilt blad. Använd Skift + klicka eller Ctrl + klicka för att välja flera blad.
3. I dialogrutan Spara som anger du filformatet du vill spara i (.twb eller .twbx), väljer plats för den nya arbetsboken, ger den ett namn och klickar sedan på Spara.

![Snabbmenyn för ett arbetsblad som visar alternativet Exportera.](/tableau/current/sv-se/pro/desktop/sv-se/Img/copy_b_wkbks_export1_10.0.png)

## Importera en hel Tableau-arbetsbok

När du har sparat eller exporterat utvalda blad till en ny arbetsbok (.twb) kan du importera informationen till en annan arbetsbok.

1. Med den befintliga arbetsboken öppen väljer du Fil > Importera arbetsbok.
2. Välj arbetsboken som innehåller de blad du sparade från en annan arbetsbok och klicka på Öppna.

På följande bild visas resultatet från importen av en arbetsbok som innehåller ett blad med samma namn som ett blad i den befintliga arbetsboken. Tableau lägger till ett nummer efter namnet på det importerade bladet.

![Ett bladnamn med ett nummer efter namnet anger att en arbetsbok som innehåller ett blad med samma namn som ett blad i den befintliga arbetsboken har importerats.](/tableau/current/sv-se/pro/desktop/sv-se/Img/copy_b_wkbks_import1_10.0.png)