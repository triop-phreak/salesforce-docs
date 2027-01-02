---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f34ed5184e6f371eb0e061df324b7ce5909993d2746c44d7a1eb97819695d2a9
title: Använda projekt för att hantera åtkomst till innehåll
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/projects.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37d3431ea05b12910733caff79f2002413bb1c6867362780867d7ceef656de9e
description: Use projects to organize content and manage permissions on Tableau Cloud and Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda projekt för att hantera åtkomst till innehåll

När Tableau Desktop\-användare publicerar innehåll till en plats på Tableau Server kan de välja ett _projekt_ att publicera det till.

Projekt kan användas för navigering, organisation och åtkomsthantering för resurser såsom arbetsböcker, datakällor, linser och kapslade projekt. Från och med Tableau Cloud oktober 2022/Server 2022.3 kan ett projekt även innehålla externa resurser som databaser om Data Management är licensierat och Catalog är aktiverat.

Följande bild visar innehåll i projektet på toppnivå i webbredigeringsmiljön. Projektet innehåller några kapslade projekt (framhävda) och publicerade arbetsböcker. Ett projekt kan även innehålla andra typer av resurser.

![](/tableau/current/sv-se/server-linux/sv-se/Img/project_and_content.png)

## Varför använda projekt

Projekt hjälper till att skapa en skalbar process för att hantera åtkomst till innehållet som publiceras till Tableau Server. Fördelarna som inkluderade:

- De möjliggör administratörer att delegera innehållshantering till projektledare som arbetar med mer detaljerat med innehållet, utan att behöva ge administratörsåtkomst till plats- eller serverinställningar.
    - Projektledare kan skapa kapslade projekt under sitt projekt på toppnivå. Detta låter dem behålla sitt teams innehåll inom en enda hierarki.
    - **Obs!** Projektägare kan ta bort projekt på toppnivå som de själva äger. Projektledare kan inte ta bort projekt på toppnivå.
- De kan göra platsen lättare att navigera för användare med självbetjäning.
    - De segmenterar Tableau Server\-platsen i områden som ger användare åtkomst baserat på hur de använder data som har publicerats till dessa områden, eller på Tableau-användargruppen de arbetar med.
    - Du kan dölja projekt från grupper som inte behöver använda dem, skapa ett tydligt namnschema för projekt och nyttja projektbeskrivningar för att förtydliga hur projekt ska användas.
- De låter dig spåra behörigheter effektivt.
    - Du kan skapa grupper baserat på den nivå på innehållsåtkomst som användare i gruppen behöver samt ställa in standardbehörigheter för projekt. Detta låter dig veta exakt vilka kapaciteter nya användare får som standard. Men även vilka kapaciteter alla användare får när ett nytt projekt skapas.

### När projekthierarkier ska skapar (exempel)

Många organisationer har flera eller mer distinkta grupper med Tableau-användare där var och en har sina egna prioriteter och ledare. Dessa grupper kan dela en del av innehållet över hela organisationen (eller till och med hämta från en organisationsomfattande pool med datakällor). De använder dock i första hand data och rapporter som är specifika för deras team. I detta eller liknande scenarier kan ett exempel på hur projekthierarkier används, se ut som följer:

1. Du, som plats- eller serveradministratör, kan skapa projekt på toppnivå för vart och ett av dina unika Tableau-team.
2. För varje projekt på toppnivå kan du tilldela projektledarstatus till teamledare och ändrar projektets ägare. Projektledare är faktiskt innehållsadministratörer. Det är därför viktigt att de förstår hur behörigheter fungerar i Tableau, tillsammans med bästa praxis för innehållshantering i Tableau.
3. Varje projektledare kan hantera sitt projekt och skapa den struktur inom det som fungerar för sitt team. Det innebär att de kan skapa de underordnade projekt de behöver, baserat på hur deras teammedlemmar samarbetar samt delar data och rapporter.

Fördelen för dig som platsadministratör är att det låter dig fokusera på systemets status. Fördelen för dina Tableau-användare är att personer som känner till de bästa praxis med att arbeta i Tableau och med data kan hantera detta åt sina team, utan att behöva skicka in IT-ärenden för att ändra behörigheter eller lägga till projekt.

### Använd projektträdet för att navigera bland projekt

Som standard visar rutan Utforska ett projektträd som hjälper dig att navigera bland projekten på ett smidigt sätt. Du kan använda projektträdet för att hitta underprojekt i en projektmapp. Du kan även använda projektträdet för att söka efter projekt.  

![Projektträdet i rutan Utforska i Tableau Cloud.](/tableau/current/sv-se/server-linux/sv-se/Img/Cloud_ProjectTree.png)  

Du kan dölja och visa projektträdet genom att klicka på projektträdsikonen i rutan Utforska.  
  
![Ikonen för projektträd i rutan Utforska i Tableau Cloud.](/tableau/current/sv-se/server-linux/sv-se/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Obs!**: För att säkerställa att projektträdet är synligt på sidan Utforska bör du visa sidan i ett webbläsarfönster med en bredd på minst 1441 pixlar. I smalare fönster (1440 pixlar eller mindre) eller på skärmar med lägre upplösning kommer projektträdet att döljas.  

### Varför inte använda platser?

Platser fungerar bra när innehåll kan hållas separat under alla faser och det finns liten eller ingen överlappning av användare. Ett bra (och vanligt) exempel på att använda flera platser är att skapa en plats för var och en av flera externa kunder vars publicerade innehåll du hanterar som konsult eller leverantör.

Projekt ger den flexibilitet som behövs för att hantera delade data, rapporter och användare som kanske tillhör flera olika grupper. Projekt fungerar bättre än platser för att ta innehåll från utveckling till iscensättning till produktion.

## Administration på projektnivå

Mer information om att administrera projekt finns i [Hantera behörigheter med projekt](https://help.tableau.com/current/server-linux/sv-se/permissions_projects.htm).

## Andra artiklar i det här avsnittet