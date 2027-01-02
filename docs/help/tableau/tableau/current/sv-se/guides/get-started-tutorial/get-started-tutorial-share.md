---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4ce5993ceb5d43847f490bdba3482f8fa37098ebe5f9bd15320b3375e3745a3
title: "Steg 8: Dela dina resultat med andra"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7726c85a4ff716053100638f76bac8c91bbeeb89c9cf341cc486e179e77619a
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 8: Dela dina resultat

Du har arbetat hårt och kommit fram till att Burlington, North Carolina, behöver finjusteras lite. Dela den här informationen med dina team-kamrater.

Välj ett alternativ nedan **innan du går vidare**:

- Om du eller företaget inte använder Tableau Cloud eller Server, eller om du vill lära dig mer om ett kostnadsfritt delningsalternativ, går du till [Använda Tableau Public](#Use_Tableau_Public).
    
    **Obs!** Om du använder Tableau Desktop Free Edition och ditt företag inte tillåter publicering av innehåll till Tableau Public måste du aktivera en betald licens för Tableau Desktop innan du kan dela eller publicera ditt arbete.
- Om du eller företaget använder Tableau Cloud eller Server, och du vet vilka behörigheter du har, går du till [Använda Tableau Cloud eller Tableau Server](#Use_Tableau_Server).

## Använda Tableau Public

Din berättelse var en succé. Du ska publicera den i Tableau Public så att teamet kan se den online.

**Obs!** När du publicerar i Tableau Public är dessa vyer, som namnet antyder, allmänt tillgängliga. Detta innebär att du delar vyer samt underliggande data med alla som har tillgång till internet. När du delar konfidentiell information bör du överväga att använda [Tableau Server](http://www.tableau.com/sv-se/products/server) eller [Tableau Cloud](http://www.tableau.com/sv-se/products/cloud-bi).

1. Välj **Server** > **Tableau Public** > **Spara till Tableau Public**
2. Ange dina inloggningsuppgifter till Tableau Public i dialogrutan.
    
    ![Skärmen för inloggning till Tableau Public](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Share7.png)
    
    Om du inte har en Tableau Public-profil klickar du på **Skapa en nu utan kostnad** och följ anvisningarna.
3. Om du ser den här dialogrutan öppnar du sidan Datakälla. Uppe till höger ändrar du därefter **Anslutning** från **Live** till **Extrakt**.
    
    ![I dialogrutan Dataextrakt krävs visas meddelandet ”Ett fel uppstod vid försök att spara arbetsboken”](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Share10.png)
    
    Läs mer: Varför var du tvungen att skapa ett extrakt? Och vad är egentligen ett extrakt?
    
    Tableau Public har inte stöd för live-dataanslutningar, vilket är anledningen till att du måste skapa ett dataextrakt innan du publicerar.
    
    Dataextrakt är sparade delmängder av en datakälla som du kan använda till att dela en ögonblicksbild av data i arbetsboken, förbättra prestanda eller utnyttja Tableau-funktioner som inte är tillgängliga i underliggande data.
    
    **Mer information om arbete med extrakt** finns i utbildningsbiblioteket (i menyn högst upp).
4. För andra (och sista) gången väljer du **Server** > **Tableau Public** > **Spara till Tableau Public**.
5. När webbläsaren öppnas granskar du den inbäddade berättelsen. Det ser ut så här:
    
    ![En visualisering av underpresterande varor i region Syd som laddas upp till Tableau Public](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Share8.png)
6. Klicka på **Redigera detaljer** för att uppdatera titeln på visualiseringen, lägga till en beskrivning med mera.
7. Klicka på **Spara**.
    
    Berättelsen är nu live på webben.
8. Du delar den med dina kollegor genom att klicka på **Dela** längst ner i visualiseringen.  
    ![Dialogrutan Dela i Tableau Public](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Share9.png)
9. Hur vill du dela din berättelse?
    1. Bädda in på webbplatsen: Kopiera **inbäddningskoden** och klistra in den i webbsidans HTML.
    2. Skicka en länk: Kopiera **länken** och skicka den till dina kollegor.
    3. Skicka ett e-postmeddelande via din vanliga e-postklient genom att klicka på e-postikonen.
    4. Dela på Twitter eller Facebook genom att klicka på respektive ikon.

När du har genomför ovanstående steg [klickar du här](#Congrats,_you_did_it!) för att gå till den sista delen av handledningen.

## Använda Tableau Cloud eller Tableau Server

Din berättelse var en succé. Du ska publicera den i Tableau Server så att teamet kan se den online.

### Publicera till Tableau Cloud eller Tableau Server

1. Välj **Server** > **Publicera arbetsbok** eller klicka på Dela ![Ikonen Dela](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/Share_Icon.png) i verktygsfältet.
2. Klicka på **Tableau Cloud** under **Snabbanslutning** för att ansluta till Tableau Cloud, eller ange namnet på den Tableau Server (eller IP-adress) som du vill ansluta till i dialogrutan och klicka sedan på Anslut.
    
    ![Dialogrutan Dela via Tableau Server eller Tableau Cloud](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_share1.png)
3. I fältet Namn anger du **Förbättra vinsten i region Syd**.
4. Om du vill kan du ange en beskrivning som referens, till exempel ”Förslag för att förbättra vinsten i region Syd”.
5. Under **Blad** klickar du på **Redigera** och rensar sedan alla blad utom **Förbättra vinsten i region Syd**.
    
    Läs mer: Dela mer än bara en berättelse.
    
    Om du vill kan du dela alla blad i arbetsboken med kollegor i Tableau Server. Det kan dock vara en bra idé att fundera på vilka blad du vill göra tillgängliga för vilka kollegor.
    
    **Obs!** Dina behörigheter kan variera beroende på administratören.
    
    **Mer information Tableau Server-behörigheter** finns i utbildningsbiblioteket (i menyn högst upp).
6. Klicka på **Publicera**.
    
    Tableau Server öppnas i webbläsaren. Ange dina inloggningsuppgifter till servern vid uppmaning.
    
    Dialogrutan Publiceringen är klar anger att berättelsen är redo att visas.
    
    ![Dialogrutan Publiceringen är klar](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_share3.png)

Bra jobbat! Du har publicerat berättelsen med Tableau Server.

### Skicka en länk till arbetet

Dela arbetet med dina team-kamrater så att de kan interagera med berättelsen online.

1. I Tableau Server går du till berättelsen Förbättra vinsten i region Syd som du publicerade. Du ser en skärm som ser ut så här:
    
    ![Berättelsen Förbättra vinsten i region Syd som har laddats upp till Tableau Server](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Share5.png)
    
    _Om du hade publicerat ytterligare blad från arbetsboken skulle de ha visats bredvid Förbättra vinsten i region Syd._
2. Klicka på **Förbättra vinsten i region Syd**.
3. På menyn väljer du **Dela**.
    
    ![Dialogrutan Dela](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Share4.png)
4. Hur vill du dela din berättelse?
    1. Bädda in på webbplatsen genom att kopiera **inbäddningskoden** och klistra in den i webbsidans HTML.
    2. Skicka en länk genom att kopiera **länken** och skicka den till dina kollegor.
    3. Skicka ett e-postmeddelande via din vanliga e-postklient: Klicka på e-postikonen.

## Grattis, du klarade det!

Du använde Tableau Desktop till att skapa en vy över dina produktdata, kartlägga produktförsäljningen och lönsamheten efter region, skapa en instrumentpanel med resultaten, skapa en berättelse för att presenta och dela resultaten på webben så att andra teammedlemmar kan ta en titt på dem.

**Du är en datarockstjärna.**

Bra jobbat! Du har använt dig av Tableaus metod ”Dataidentifiering”:

- Ställ en fråga

- Samla in data

- Strukturera data

- Utforska data

- Dela insikter

Det är det grundläggande arbetsflödet du följer när du arbetar i Tableau, även om du ofta kommer att göra fler revisioner i varje steg än vad du gjorde här. Till exempel kan det ta ett par revisioner att finjustera den första frågan, från något allmänt (hur står det till med försäljningen?) till något mer specifikt (vilken ort i region Syd bär ansvaret för förlusten?).

Om dessa revisioner kan ta dig i oväntade riktningar. Det är bra, och det är vad vi hoppas händer. Vi hoppas att du identifierar möjligheter som du inte visste fanns när du började titta på dina data.

Om du känner dig redo att sätta igång och börja arbeta med dina data går du vidare och utforskar dina data i Tableau. Men om du vill ha mer information fört går du till utbildningsbiblioteket.

Gå vidare till [Utbildningsbibliotek](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-next.htm).