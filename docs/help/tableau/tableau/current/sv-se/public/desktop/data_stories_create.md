---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f58beddf779d345dc05b08314b0a842c5b08f57d31789bdc488a1c8d7a116ab9
title: Lägg till en Tableau-databerättelse till en instrumentpanel
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 932760bb43f763f0d690d10c2323b68590f361cc6411efe22c389f7e05ef7e8f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till en Tableau-databerättelse till en instrumentpanel

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

När du har [skapat en instrumentpanel](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_create.htm) kan du lägga till Databerättelse\-objektet till instrumentpanelen för att visa insikter om visualiseringen som är skrivna på ett naturligt språk. För tillfället skrivs Tableaus databerättelser bara på engelska och de finns i Tableau Cloud, Tableau Server (version 2023.1 och senare) och Tableau Desktop. Det finns ingen datastorleksbegränsning när du skapar databerättelser. Men berättelsegenereringen avbryts efter 45 sekunder om den försöker analysera mycket data. Vi rekommenderar att du använder databerättelser med visualiseringar som har högst 1 000 datapunkter.

**Obs!** Tableau-databerättelser öppnas i ett popup-fönster, så se till att tillåta popup-fönster. Om du använder helskärmsläge kan databerättelser öppnas på en ny flik.

1. Dra Databerättelse\-objektet till din Tableau-instrumentpanel. Om du inte redan har gjort det lägger du till ett blad på instrumentpanelen för att använda Tableau-databerättelser.  
    ![Databerättelseobjekt med öppen bok-ikon i redigeringsfönstret för instrumentpanelen](/tableau/current/sv-se/public/desktop/sv-se/Img/data_story_object.png)
2. I dialogrutan Databerättelse konfigurerar du din berättelse genom att först välja arbetsbladet som ska skrivas om. När du klickar på **Nästa** skickas alla associerade arbetsboksdata till den Tableau Cloud- eller Tableau Server-instans som du är inloggad på.  
    ![Rutan Konfigurera med alternativ för att välja vilket blad du vill skriva om](/tableau/current/sv-se/public/desktop/sv-se/Img/data_story_configure_view.png)
3. Välj dimensioner och mätvärden som ska inkluderas i berättelsen.  
    ![Rutan Konfigurera med alternativet att dra och släppa dimensioner och mätvärden som du vill inkludera i berättelsen](/tableau/current/sv-se/public/desktop/sv-se/Img/data_story_configure_field.png)
4. Välj den typ av berättelse som bäst beskriver dina data:  
    ![Rutan Konfigurera med alternativ för att välja den typ av berättelse som bäst passar dina data: Diskret, Kontinuerlig, Procent av helheten eller Punktdiagram](/tableau/current/sv-se/public/desktop/sv-se/Img/data_story_configure_story.png)  
    Diskret är bäst för kvalitativa värden som namn eller datum, till exempel i stapel- eller kolumndiagram.  
    Kontinuerlig är bäst för kvantitativa värden över tid, till exempel ett linjediagram.  
    Procent av helheten är bäst för proportioner av en helhet, till exempel ett cirkeldiagram.  
    Punktdiagram är bäst för relationer mellan numeriska värden, till exempel ett punktdiagram.
5. Klicka på Klart.

För att filtrera databerättelsen genom att klicka på olika avsnitt i visualiseringen öppnar du menyn på visualiseringen och klickar sedan på Använd som filter.

När berättelsen har skapats klickar du på Inställningar överst i Databerättelse\-objektet för en guidad upplevelse som hjälper dig att anpassa och kontextualisera berättelsen. Mer information finns i [Konfigurera inställningar för en Tableau-databerättelse](https://help.tableau.com/current/public/desktop/sv-se/data_stories_configure_edit.htm).  

**Obs!** Om du upplever avvikelser i din Tableau-databerättelse (till exempel om siffrorna i berättelsen skiljer sig från de i visualiseringen), kan det bero på hur visualiseringen är inställd. Försök att skapa en ny visualisering på ett annat blad och lägg sedan till en ny databerättelse med tekniken [Använda ett dolt blad](https://help.tableau.com/current/public/desktop/sv-se/data_stories_more_data.htm#Use) för att avslöja det underliggande problemet.