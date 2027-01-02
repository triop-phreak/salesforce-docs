---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ca0b60ead3d1cceb5687c92130cf37ed71b25b446469d7da032ce6b63fcb99c
title: Migrera Rserve-anslutningar från TCP till HTTP
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/sv-se/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03376ec4add4db39bcff617fa6e64ba40c6df1b9ed026ada72d692a4e33ab4e2
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera Rserve-anslutningar från TCP till HTTP

Från och med oktober 2026 kan du ansluta till Rserve över HTTP.Före oktober 2026 kommunicerade Tableau endast med Rserve över TCP.En Rserve-anslutning över HTTP använder [API:et för analystillägg](https://tableau.github.io/analytics-extensions-api/) och har därför samma fördelar som TabPy och andra analystillägg har i Tableau:

- Tillgång till [modellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm#directly-query-external-analytics-models) och [Utforska anpassade funktioner](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Enkla begäranden till tillägget går upp till tio gånger snabbare.
- Nyttolastgränsen ökar från 6 MB till 100 MB.
- Tidsgränsen för begäranden ökar från 30 sekunder till 60 minuter.

**Obs!** Rserve över TCP har inget utfasningsdatum, men så småningom kommer Rserve bara att fungera över HTTP.Om du migrerar nu får du fördelarna med Rserve över HTTP direkt och du behöver inte vidta några åtgärder senare.

Migreringen är en engångsprocess:

1. [Steg 1: Konfigurera en HTTP-slutpunkt för Rserve](#step1RserveHTTP)
2. [Steg 2: Ersätt eller uppdatera Rserve-anslutningen](#step2RserveHTTP) – gör något av följande:
    - **Skapa en ny Rserve HTTP-anslutning**.Med det här tillvägagångssättet kan du lämna den befintliga anslutningen orörd medan du skapar och testar en ny Rserve-anslutning.Du måste redigera arbetsböckerna en i taget för att slutföra migreringen.
    - **Redigera den befintliga Rserve-anslutningen så att den använder HTTP**.Det här tillvägagångssättet är snabbare, men anslutningen uppdateras automatiskt för alla arbetsböcker som använder den.
3. (Valfritt) [Steg 3: Uppdatera arbetsboksanslutningar](#step3RserveHTTP) – Om du väljer att skapa en ny Rserve HTTP-anslutning måste du uppdatera alla arbetsböcker som använder den gamla anslutningen så att de använder den nya anslutningen.

Allmän information om hur du konfigurerar analystillägg finns i .[Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/online/sv-se/config_r_tabpy.htm)..Mer information om hur du använder analystillägg i arbetsböcker finns i [Skicka uttryck till analystillägg](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm) i _hjälpen för Tableau Desktop och webbredigering_.

## Påverkan på användare

När Rserve-anslutningarna väl har migrerats till HTTP bör utvecklare och företagsanvändare påverkas mycket lite eller inte alls.Analysarbetet påverkas inte, förutom att det kan gå snabbare och att användarna får tillgång till Utforska anpassade funktioner.Befintligt innehåll fortsätter att fungera efter att tillhörande anslutning har uppdaterats.

## Steg 1: Konfigurera en HTTP-slutpunkt för Rserve

När du migrerar Rserve från TCP till HTTP ersätter du den befintliga Rserve-anslutningen med en som körs via API:et för analystillägg.Du kan använda vilken metod som helst så länge den implementerar API:et för analystillägg, specifikt slutpunkterna `/info` och `/evaluate`.

Vi rekommenderar [RestRserve](https://restrserve.org/), som är den metod som beskrivs i det här avsnittet.Du kan också använda [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (tidigare RStudio Connect) som R-integrering, men den metoden kräver ändringar i befintliga arbetsböcker.

Det finns ett exempel på hur RestRserve används i [Exempel – RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "RestRserve-exempel hos GitHub") (på engelska) på GitHub-sajten för Tableaus API för analystillägg.

## Steg 2: Ersätt eller uppdatera Rserve-anslutningen

Nya Rserve-anslutningar använder HTTP som standard.Om du vill växla en anslutning mellan HTTP och TCP klickar du på Använd TCP eller Använd HTTP i det övre högra hörnet av dialogrutan för Rserve-anslutning.Alternativet ändras beroende på vilken typ av anslutning som har konfigurerats.För HTTP-standardanslutningar ser dialogrutan ut så här:

![Dialogrutan Ny Rserve HTTP-anslutning med länken Använd TCP i det övre högra hörnet samt fält för anslutningsnamn, värdnamn, port, användarnamn och lösenord.](/tableau/current/sv-se/online/sv-se/Img/rserve-http-connection-dialog.png)

Växla till en HTTP Rserve-anslutning på något av följande två sätt:

- **Skapa en ny anslutning**: Skapa en ny anslutning med Rserve som anslutningstyp (HTTP används som standard) samtidigt som du behåller den befintliga TCP-anslutningen.
    
    Med det här tillvägagångssättet kan du skapa och testa den nya anslutningen med en eller flera arbetsböcker för att försäkra dig om att den fungerar som den ska.Sedan måste du växla varje arbetsbok från den gamla anslutningen till den nya.När alla arbetsböcker har uppdaterats för att använda den nya anslutningen kan du ta bort den gamla anslutningen.
    
    Mer information finns i [Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/online/sv-se/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    eller
- **Redigera anslutningen på plats**: Redigera den befintliga Rserve-anslutningen och ändra den från TCP till HTTP genom att klicka på Använd HTTP.
    
    Med det här tillvägagångssättet kan du snabbt uppdatera alla arbetsböcker genom att redigera den befintliga Rserve-anslutningen.Efter redigeringen kommer alla arbetsböcker som använder den befintliga anslutningen automatiskt att använda den uppdaterade anslutningen med HTTP.
    
    **Viktigt**: Om du redigerar anslutningen på plats växlar alla arbetsböcker som använder anslutningen omedelbart till HTTP.Därför bör du testa den nya HTTP-slutpunkten med en enda arbetsbok innan du redigerar den befintliga anslutningen.

## Steg 3: Uppdatera arbetsboksanslutningar

Om du har skapat en ny anslutning i stället för att redigera den befintliga så uppdaterar du anslutningen i alla arbetsböcker som använder Rserve-analystillägget när du har testat att den nya HTTP-anslutningen fungerar.Du kan antingen göra detta manuellt genom att följa stegen i i hjälpen för Tableau Desktop och webbredigering eller automatisera processen med hjälp av API-metoden [Uppdatera analystillägg för arbetsbok](Https://help.tableau.com/current/api/rest_api/sv-se/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection) (på engelska).