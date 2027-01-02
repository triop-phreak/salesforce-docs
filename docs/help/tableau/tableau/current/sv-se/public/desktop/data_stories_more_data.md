---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f93e98e15609f9238ec77164e03a5faecb4aab8319d77b8929691706173a70f3
title: Lägga till mer data till din Tableau-databerättelse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efca240a98497e3c7761de3ae05ea45b742f4d6f075a456bcf7bdddf59476111
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till mer data till din Tableau-databerättelse

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Databerättelser stöder för närvarande berättelser med två dimensioner och ett mätvärde, alternativt en dimension och upp till 10 mätvärden. Om du vill skriva om data som du inte behöver visa på din instrumentpanel, använder du ett dolt blad för att förenkla din instrumentpanel. Om du vill lägga till mer än två dimensioner till din berättelse, kan du sammanfoga dimensionerna eller skapa flera databerättelser och stapla dem.  
  

## Använda ett dolt blad

Om du har data som du vill inkludera i en Tableau-databerättelse men inte behöver visa all data som ligger bakom insikten, kan du använda ett dolt blad för att ta med ytterligare mätvärden och dimensioner i din berättelse utan att belamra instrumentpanelen.  
  

1. Dra databerättelseobjektet till din instrumentpanel för att se vilka arbetsblad du kan skriva om i dialogrutan Databerättelse. I det här exemplet finns det två arbetsblad att skriva om.  
      
    ![Dialogrutan Databerättelse som visar två tillgängliga blad: Turism efter land/region och Turism över tid.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_story_configure_view.png)

1. Ta in en annan datakälla, till exempel ”Befolkning”, genom att navigera till menyn till vänster, välja Flytande och dra det bladet till din instrumentpanel.  
      
    ![Dialogrutan Databerättelse som visar tre tillgängliga blad: Befolkning, Turism efter land/region och Turism över tid.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_hidden_3.png)

Dialogrutan Databerättelse uppdateras med den nya tillgängliga datakällan.  

1. Klicka på Layout och justera storleken till 1 x 1 för att dölja bladet men behålla den underliggande informationen i din berättelse.  
      
    ![Rutan Instrumentpanel med Flytande vald.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_hidden_1.1.png)

Du kan nu konfigurera dina berättelser med detta dolda blad.  

**Obs!** Du kan behöva rensa ytterligare förklaringselement för att hålla bladet dolt.  

## Sammanfoga dimensioner

Om din data innehåller tre dimensioner och ett mätvärde och är en diskret berättelse, kan du sammanfoga (länka samman) två av dessa dimensioner genom att skapa ett beräknat fält.  
  

1. Från arbetsbladet du vill använda i din berättelse klickar du på Analys och väljer sedan Skapa beräknat fält.
2. Namnge det beräknade fältet. Använd sedan följande formel för att skapa din beräkning (använd plustecknet för att sammanfoga dimensionerna).  
    \[Dimension 1\] + \[Dimension 2\]  
      
    ![En beräkningsruta med texten ”\[Population 0-14\]+\[Population 15-64\]”](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **Tips:** Dra dina dimensioner till rutan Beräknat fält och placera dem i formeln.  

1. Klicka på OK.
2. Dra ditt nya beräknade fält till rutan Detalj för att göra det tillgängligt i din databerättelse.

## Stapla flera databerättelser

Skriv om fler mätvärden och dimensioner genom att skapa flera Databerättelser och stapla dem vertikalt eller horisontellt på din instrumentpanel.  

Om du till exempel vill skapa en berättelse om faktiska intäkter kontra riktmärkesintäkter, kan du skapa två olika berättelser – en med den faktiska intäkten och det första riktmärket och en annan med den faktiska intäkten och det andra riktmärket – och sedan jämföra dem.