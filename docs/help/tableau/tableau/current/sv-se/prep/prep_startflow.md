---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c417d80bcb6f97eb43e9089127965276f28f15d68288209ce2eaa7f24aa062e
title: Anslut Tableau Prep till dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_startflow.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_startflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59ac0ca7a9f33855a12666bcc4339f33c5ec0d07c895bad99d0b15f915332774
description: Start a new flow or open an existing flow in Tableau Prep.
---
[Hoppa till huvudinnehåll](#main-content)

# Starta eller öppna ett dataflöde

För att börja förbereda dina data med Tableau Prep Builder kan du:

- [Starta ett nytt flöde](#NewFlow)
- [Öppna ett befintligt flöde](#Open)

**Obs!** Från och med version 2020.4.1 kan du även skapa och redigera flöden i Tableau Server och Tableau Cloud. Informationen i det här avsnittet gäller alla plattformar, såvida inte annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

Du kan öppna flera Tableau Prep Builder\-arbetsytor så du kan arbeta med flera flöden samtidigt. I Tableau Prep Builder version 2019.3.1 och tidigare ersätter Tableau Prep Builder det aktuella öppna flödet med det nya flöde du väljer om du går till Arkiv > Öppna.

## Starta ett nytt flöde

Starta ett nytt flöde genom att ansluta till dina data, precis som i Tableau Desktop.

**Obs!** Om ett flöde öppnas i en version där anslutningen inte stöds kan flödet eventuellt öppnas men innehålla fel, eller så kan det inte köras om inte dataanslutningarna tas bort.  
Vissa anslutningar kan kräva att du hämtar och installerar en drivrutin innan du kan ansluta till dina data. Gå till sidan [Nedladdning av drivrutiner](https://www.tableau.com/sv-se/support/drivers) på Tableaus webbplats för att få länkar för nedladdning av drivrutiner och installationsinstruktioner.

1. Öppna Tableau Prep Builder och klicka på knappen Lägg till anslutning ![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png).
    
    Klicka på Skapa > Flöde på sidan Start vid webbredigering, eller klicka på Nytt > Flöde på sidan Utforska. Klicka sedan på Anslut till data.
    
    Från och med version 2021.4 kan du, om du har Data Management med Catalog aktiverat, även klicka på Nytt > Flöde på sidan Externa resurser på webben för att skapa ett flöde med en anslutning som stöds av Catalog. Mer information finns i **Tableau Catalog** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).
2. Välj den filtyp eller server som är värd för dina data i listan med kopplingar. Ange den information som behövs för att logga in och få åtkomst till dina data om du uppmanas till detta.
    
    **Obs!** Vid webbredigering kan listan över kopplingar se annorlunda ut.
    
    ![Rutan Tableau Prep Connect med en lista över tillgängliga datakällor från filer till servrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_connect_2020.2.2.png)
3. Gör något av följande i rutan Anslutningar:
    
    - Om du är ansluten till en fil dubbelklickar eller drar en tabell till rutan Flöde för att starta flödet. För enskilda tabeller skapar Tableau Prep automatiskt ett Inmatningssteg åt dig i rutan Flöde när du lägger till data till flödet.
        
        **Obs!**Vid webbredigering kan du bara ladda ner filerna en i taget för filanslutningar. Direktanslutningar till en filnätverksresurs stöds för närvarande inte.
    - Om du är ansluten till en databas väljer du en databas eller ett schema och dubbelklickar eller drar sedan en tabell till rutan Flöde för att starta flödet.
        
        ![Listrutan Databas i ett flöde som visar en lista med databaser att välja.](/tableau/current/sv-se/prep/sv-se/Img/prep_connect3.png)
        
        **Obs!** I Tableau Prep Builderkan du förena flera filer eller databastabeller från en enda datakälla i inmatningssteget med hjälp av en jokerteckensökning. Vid webbredigering kan du inte skapa eller redigera inmatningsföreningar, men de stöds i flöden som publiceras från Tableau Prep Builder. Mer information finns i [Förena filer och databastabeller i inmatningssteget](https://help.tableau.com/current/prep/sv-se/prep_add_input_data.htm#Union).

## Öppna ett befintligt flöde

I Tableau Prep Builder kan du se och komma åt dina senaste flöden direkt på startsidan så att det är enkelt att hitta ditt pågående arbete. När du arbetar med flöden på webben listas alla dina flöden så du enkelt har tillgång till dem på sidan Utforska under menyn Alla flöden.

### Öppna ett flöde i Tableau Prep Builder

På startsidan gör du något av följande:

- Välj ett flöde under Senaste flöden.
- Klicka på Öppna ett flöde för att navigera till flödesfilen och öppna den.

När du har anslutit till dina data använder du de olika alternativen i inmatningssteget för att identifiera de data som du vill arbeta med i flödet. Sedan kan du lägga till ett rensningsssteg eller annan typ av steg för att undersöka, rensa och forma dina data.

När dina flöden inkluderar flera kopplingar till datakällor hjälper Tableau Prep dig att enkelt se vilka kopplingar och tabeller som hör till dina inmatningssteg. När du klickar på inmatningssteget markeras tillhörande koppling och datatabell i rutan Anslutningar. Detta alternativ lades till i Tableau Prep Builder version 2020.1.1 och stöds även vid redigering av flöden på webben.

![Ett Tableau Prep-flöde med en databasanslutning till vänster och steg för dataomvandling till höger.](/tableau/current/sv-se/prep/sv-se/Img/prep_highlight_connection.png)

### Öppna ett flöde i Tableau Prep på webben

1. Om du vill öppna och redigera ett befintligt flöde väljer du Alla flöden i den övre listrutemenyn på sidan Utforska och väljer flödet i listan.
    
    ![En listrutemeny med alternativet att visa alla flöden.](/tableau/current/sv-se/prep/sv-se/Img/prep_pwa_open_flow.png)
2. På sidan Flödesöversikt klickar du på Redigera för att redigera flödet.
    
    ![Flödesöversiktssidan på webben med knappen Redigera flöde.](/tableau/current/sv-se/prep/sv-se/Img/prep_pwa_edit_flow.png)

Ditt flöde öppnas i en ny flik. Så snart du börjar göra ändringar sparar Tableau automatiskt dina ändringar med några sekunders mellanrum och sparar ditt modifierade flöde som utkast. Utkast är endast synliga för dig och din administratör.

När du är klar kan du stänga flödet och fortsätta göra ändringar senare eller publicera flödet för att tillämpa dina ändringar och skapa en ny version av flödet.

I likhet med andra verktyg använder flödespublicering först in-metoden. Om en annan användare ändrar och publicerar flödet på nytt före dig genomförs dennes ändringar först. Det går dock att spåra och återgå till en tidigare version med hjälp av sidan Revisionshistorik. Mer information finns i [Arbeta med innehållsrevisioner](https://help.tableau.com/current/pro/desktop/sv-se/qs_revision_history.htm) i hjälpen för Tableau Desktop.