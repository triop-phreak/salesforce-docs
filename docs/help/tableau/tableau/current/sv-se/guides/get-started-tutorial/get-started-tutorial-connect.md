---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8c1d250f4a344f2c281486ed250fcd9c01198290d11ce6528e5488239b6d3c4
title: "Steg 1: Anslut till en exempeldatakälla"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/get-started-tutorial/get-started-tutorial-connect.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60d9d5107efe49c4917738cd022f005904be330ad9a0bb377a5b48e88ad8d1ad
description: "Tutorial step 1: connect to a sample data source in Tableau Desktop."
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 1: Anslut till dina data

Chefen har bett dig att se över den övergripande försäljningen och lönsamheten för företaget och identifiera nyckelområden för förbättring.Du har en hel drös med data men är inte säker på var du ska börja.Du bestämmer dig för att börja genom att ladda ner Tableau Desktop Free Edition.

Relaterade resurser och videor finns i [Ansluta till data med Tableau Desktop](https://www.tableau.com/sv-se/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089).

## Öppna Tableau Desktop och börja

Det första du ser när du öppnar Tableau Desktop är [startsidan](https://help.tableau.com/current/pro/desktop/sv-se/environment_startpage.htm).Här väljer du den koppling som Tableau behöver för att komma åt dina data.

![Startsidan i Tableau](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Connect1.png)

På Startsidan finns flera alternativ att välja bland:

**1.****Tableau-ikonen**.Klicka på ![En ikon över Tableau-logotypen](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Connect2.png) i det övre vänstra hörnet på valfri sida för att växla mellan startsidan och arbetsytan för redigering.

**2.****Rutan Anslut**.

- Anslut till data som är lagrade i en fil, exempelvis Microsoft Excel, PDF, spatialfiler med mera.
- Anslut till data som ligger på en serverbaserad plattform som Google Drive, Amazon Redshift, Oracle eller på en publicerad datakälla i Tableau Cloud eller Tableau Server.
- Anslut till en datakälla som du har anslutit till tidigare.

Tableau har stöd för möjligheten att ansluta till en mängd olika data som lagras på en mängd olika platser.Rutan Anslut listar de vanligaste platserna som du kanske vill ansluta till. Alternativt kan du klicka på länkarna Fler för att se fler alternativ.Se [Utbildningsbiblioteket](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-next.htm) för en handledning om hur du ansluter till datakällor.

**3.**Snabbstart med **acceleratorer**: färdiga mallar som du kan ansluta till dina egna data.

**4.**Snabbstart med **exempelarbetsböcker**: exempelarbetsböcker som medföljer Tableau Desktop.

**5.****Öppna**: nyligen öppnade arbetsböcker.

**6.****Upptäck**: ytterligare resurser.

I rutan Anslut, under Sparade datakällor, kan du klicka på **Urval - Superstore** för att ansluta till exempeldatauppsättningen.Den innehåller information om produkter, kunder och försäljning som kan användas för att identifiera viktiga förbättringsområden inom detta fiktiva företag.

Vid behov kan du ladda ner Superstore-datauppsättningen från [sidan med exempeldata för Tableau Public](https://public.tableau.com/app/learn/sample-data) och sedan använda Microsoft Excel-kopplingen.

![Urval - Superstore finns listad under ”Sparade datakällor”](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Connect_Superstore.png)

När du har valt **Urval - Superstore** ser skärmen ut ungefär så här:

![Ett tomt arbetsblad](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Connect4.png)

Läs mer: Vad gör Tableau med dina data?

När du har anslutit till dina data gör Tableau följande:

- Öppnar ett nytt arbetsblad.Det här är ett tomt blad där du kan skapa din första vy.
- Visar datakällan du är ansluten till.Om du använder flera olika datakällor kan du se dem alla listade här.
- Lägger till kolumner från datakällan till rutan **Data** på vänster sida.Kolumner läggs till som fält.
- Tilldelar automatiskt datatyper (såsom datum, nummer, sträng osv.) och roller (dimension eller mätvärden) till dina data.(Vi förklarar dessa termer senare.)

Välj sidan **Datakälla** i det nedre vänstra hörnet för att se mer information om dina data.Här kan du se de första 1000 raderna med dina data och vissa analytiker blir helt till sig: Sortera eller dölj fält, dela upp fält i flera kolumner och byt namn på kolumnrubriker, allt utan att modifiera originaldata.Det som händer i Tableau stannar i Tableau; dina data är säkra.

Om du har öppnat sidan **Datakälla** för att se detaljerna kan du klicka på fliken för **Blad 1** för att komma tillbaka dit du började.

Se [Utbildningsbiblioteket](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-next.htm) för mer information om sidan Datakälla.

Läs mer: Förbered dina egna data

När du ansluter till dina egna data kan du behöva göra lite förberedande arbete innan de kan anslutas till i Tableau.Detta beror på att Tableau gör antaganden om dina data så att de kan visas på rätt sätt och arbetas med.

Se [Utbildningsbiblioteket](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-next.htm) för mer information om hur du förbereder dina data.

Fortsätt att [Steg 2: Ta en första titt genom att dra och släppa](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-drag.htm).