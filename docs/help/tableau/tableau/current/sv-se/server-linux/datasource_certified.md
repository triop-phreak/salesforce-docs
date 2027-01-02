---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6be078efda8f06824077aba9d76d0924664ceefb1a11cf0b98868606cb0a074d
title: Använda certifiering för att hjälpa användarna att hitta betrodda data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/datasource_certified.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/datasource_certified.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84047469ebb7c310fb9e0fbf90677e088726215f8309fcaa6412fa948acd6092
description: Certify data sources to help users find trusted, recommended data on Tableau Server or Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda certifiering för att hjälpa användarna att hitta betrodda data

I en självbetjäningsmiljö med flera utgivare är det vanligt att ett projekt i Tableau Server innehåller olika innehåll som namnges på liknande sätt, eller som baseras på samma eller liknande underliggande data, eller som publiceras utan någon beskrivande information. När så är fallet kan analytiker sakna förtroende för de data som de ska använda.

För att hjälpa dina användare att hitta data som är betrodd och som rekommenderas för deras typ av analys kan du _certifiera_ de data som uppfyller organisationens datastandarder.

Certifieringen kompletterar funktioner [Schema för rekommendationsinlärning](https://help.tableau.com/current/server-linux/sv-se/maintenance_set.htm#Recommendations_admin) genom att erbjuda ett sätt att marknadsföra data genom kuratering.

Förutom att certifiera publicerade datakällor, om du har en Data Management\-licens för Tableau Server eller Tableau Cloud kan du:

- Du kan certifiera databaser och tabeller som är associerade med ditt Tableau-innehåll om du har aktiverat Tableau Catalog. (Mer information om Tableau Catalog finns i "Om Tableau Catalog" i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).)
- Från och med Tableau 2022.1 kan du certifiera virtuella anslutningar och virtuella anslutningstabeller.

## Hur certifiering hjälper användarna att hitta betrodda data

När du certifierar en resurs ser användarna ett grönt märke eller en grön bockmarkering beroende på var resursen visas.

![Certifierat märke i databasen](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_cert_badge_1.png)

![Certifierat märke i datakälla som det visas i webbredigering eller Desktop](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_cert_badge_2.png)

![Certifierat märke i datakälla som det visas i listvyn Server](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_cert_badge_3.png)

Certifierade datakällor rankas högre i sökresultat och läggs till i rekommenderade datakällor.

Du kan dessutom tillhandahålla anteckningar om certifieringsstatus som visas när användare klickar på märket, eller i ett verktygstips när de för muspekaren över ikonen för datakälla i webbredigering eller Tableau Desktop. Informationen visar även vem som certifierade datakällan.

![](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_cert_badge_tooltip.png)

## Skapa riktlinjer för att välja data som ska certifieras

Som med de flesta Tableau-funktioner är certifieringen flexibel. Du kan definiera vilka villkor som används i organisationen för att avgöra när en resurs ska certifieras. När du gör detta ska du dokumentera och dela med dig av dina riktlinjer. Riktlinjerna kan hjälpa dig och andra administratörer eller projektledare att vara konsekventa med certifieringsvalen. De kan också hjälpa användare att förstå vad certifieringen innebär.

Oavsett om du använder samma certifieringskriterier för alla projekt eller om du definierar unika kriterier för varje projekt är det viktigt att du är tydlig med vad certifiering innebär i din miljö.

## Vem kan certifiera data

För att certifiera en datakälla måste du

- vara server- eller platsadministratör _eller_
- ha platsrollen Explorer (kan publicera) eller Creator _och_ vara projektägaren eller ha rollen som projektledare för projektet som innehåller de data som du vill certifiera.

För att certifiera virtuella anslutningar och virtuella anslutningstabeller måste du ha en Data Management\-licens i miljön och du måste

- vara server- eller platsadministratör _eller_
- ha platsrollen Explorer (kan publicera) eller Creator _och_ vara projektägaren eller ha rollen som projektledare för projektet som innehåller de data som du vill certifiera.

För att certifiera databaser eller tabeller måste du ha Tableau Catalog aktiverat i din miljö och du måste

- vara server- eller platsadministratör _eller_
- ha funktionen Ange behörigheter i databasen för att certifiera den databasen eller några tabeller i den databasen.

## Hur du certifierar data

Vilka data du kan certifiera beror på vilka behörigheter du har och om du har en Data Management\-licens och Tableau Catalog aktiverat i miljön.

- Alla användare med rätt behörigheter kan certifiera datakällor.
- Om du har en Data Management\-licens kan användare med rätt behörighet även certifiera virtuella anslutningar och tabeller i virtuella anslutningar.
- Om du har en Data Management\-licens och Tableau Catalog är aktiverat kan användare med rätt behörighet även certifiera databaser, tabeller och filer.

Så här certifierar du en resurs:

Obs! Från och med Tableau Cloud från februari 2024 och Tableau Server 2024.2 lägger du till och tar bort certifieringar med hjälp av den sammanslagna dialogrutan Dataetiketter i stället för olika dialogrutor för olika etiketter. Mer information om dialogrutan Dataetiketter finns i [Dialogrutan Dataetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels.htm#data-labels-dialog).

1. Sök efter eller navigera till resursen. Stegen varierar beroende på vilken typ av resurs du vill certifiera:
    - Datakälla eller virtuell anslutning – på sidan Utforska väljer du Alla datakällor eller Alla virtuella anslutningar.
    - Virtuell anslutningstabell – på sidan Utforska väljer du Alla virtuella anslutningar och väljer den virtuella anslutning som innehåller den virtuella anslutningstabellen du vill certifiera. Välj sedan den virtuella anslutningstabellen.
    - Databas eller tabell – navigera till databasen eller tabellen på sidan Utforska. Du kan också gå till sidan Externa resurser och välja Databaser och filer eller Tabeller och objekt.
2. På sidan väljer du menyn Fler åtgärder (...) bredvid det resursnamn du vill certifiera.
3. Välj Dataetiketter > Certifiering (eller Redigera certifiering i Tableau Server 2023.1 och tidigare).
4. Markera kryssrutan Certifierad. (I tidigare versioner av Tableau Server använder du reglaget.)
5. Lägg till ett meddelande om så önskas. I meddelandet kan du ange certifieringsstatusens sammanhang, den avsedda dataanvändningen och annan användbar information. Information som du lägger till i avsnittet Meddelande visas i certifieringsmärket eller i verktygstipset som nämndes tidigare i [Hur certifiering hjälper användarna att hitta betrodda data](#certify-how-it-helps). Det går att formatera texten i ett meddelande med fetstil, understrykning och kursiv stil samt inkludera en länk eller en bild. Om du vill visa textformateringstips klickar du på informationsikonen (i) ovanför knappen Spara. (Från och med Tableau Cloud från februari 2024 är meddelandet valfritt. I tidigare versioner av Tableau Cloud och Tableau Server var det obligatoriskt.)
    
    ![](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_cert_certify_checkbox.png)
6. Välj Spara.

## Anpassa certifieringen

Från och med Tableau Cloud från juni 2023 och Tableau Server 2023.3 kan en administratör, med hjälp av etiketthanteraren på sidan Dataetiketter eller REST API, ändra den certifieringsbeskrivning som användare ser i certifieringsdialogrutan. Mer information finns i [Hantera dataetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels_manage.htm).