---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98f2a96025d23804b291913eda102a1f644ef4a49efc443ee8a92e269bac2f2e
title: Skapa anpassade måttrelationer i din Tableau-databerättelse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/server/sv-se/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a82845fbd62d81138daaf7af1c749d4039d14f6698383a9f70f68ba77c836f4a
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa anpassade måttrelationer i din Tableau-databerättelse

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Du kan skapa en relationsberättelse i din Tableau-databerättelse för att se hur data kan jämföras med en annan uppsättning data. För att skapa en relationsberättelse måste du ha minst två mätvärden och en dimension. Data som du vill jämföra grupperas ofta i en kolumn med data som heter något som ”År” eller ”Månad”, med värden som ”2022” eller ”Mars”.

Du kan [skapa ett enkelt beräknat fält](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_formulas.htm) för att skilja ”2022” från ”2021” (eller mars från februari), så att du kan jämföra de två perioderna i en relationsberättelse.  
  

1. Börja i bladet som du vill använda i din databerättelse.
2. Klicka på Analys och välj Skapa ett beräknat fält.
3. Skapa ett beräknat fält som ”Aktuell period”.  
      
    ![Ett beräknat fält som lyder: If DATETRUNC ('year', \[År\])= {MAX(DATETRUNC('year', \[År\]))} THEN \[Antal poster\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **Tips:** Följ strukturen för det beräknade fältet som visas här, men ersätt den orangefärgade texten med dina egna namn på dimensioner eller mätvärden.  

1. Skapa ett beräknat fält som ”Föregående period”.  
      
    ![Ett beräknat fält som lyder: If DATETRUNC ('year', \[År\])= DATEADD('year', -1, {MAX(DATETRUNC('year', \[År\]))}) THEN \[Antal poster\] END](Img/data_stories_calcfield_previous.png)

1. Dra de nya mätvärdena till markeringen Detalj.
2. Från instrumentpanelen klickar du på berättelsen och lägger till de två nya mätvärdena i din databerättelse.  
      
    ![Dialogrutan Databerättelse öppen till fliken Fält med tillgängliga dimensioner och mätvärden.](/tableau/current/sv-se/server/sv-se/Img/data_stories_calcfield_addnew.png)

1. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
2. Klicka på fliken Relationer i dialogrutan Databerättelse.
3. Skapa en relationsberättelse med de två anpassade mätvärdena.  
      
    ![Dialogrutan Inställningar för databerättelse öppen till fliken Relationer. Rutan Nuvarande/senaste kontra föregående period är markerad. De relaterade mätvärdena är SUM(Föregående period) och SUM(Nuvarande period).](/tableau/current/sv-se/server/sv-se/Img/data_stories_set_relationship.png)

1. Klicka på Spara.

Din berättelse skriver nu meningar som jämför de anpassade mätvärdena.