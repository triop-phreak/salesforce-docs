---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1de5e98a15ebd2df68a30fc45f965b6115d7419d905babd1600f5f7c6dbe82c7
title: Uppdateringsbar prenumerationslicensiering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2457feed3a21d60cd2a4b025e2f0529d60f135fd93916d43f0445a9ac0c6dc4a
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdateringsbar prenumerationslicensiering (USL)

Uppdateringsbar prenumerationslicensiering (USL) förenklar licenshanteringskraven för Tableau Server genom att eliminera behovet av att hantera flera separata produktnycklar för olika produkttyper, kapaciteter eller prenumerationsperioder.

## Förstå grunderna i USL

Med USL tillhandahålls alla licensierade funktioner och attribut för din Tableau-driftsättning (dess ”licensberättigande”) som en och samma enhetliga produktnyckel.

Dessutom konsoliderar USL leveransen av efterföljande licensförnyelser, tillägg och berättigandeändringar till uppdateringar som görs av den enskilda uppdateringsbara produktnyckeln över tid, så att den alltid återspeglar det fullständiga licensberättigandet för dess angivna driftsättning.

Du kan se det som att varje uppdatering lägger till ett lager med nya attribut till din befintliga produktnyckel – var och en av de här lageruppdateringarna har ett unikt, motsvarande aktiverings-ID. När du synkroniserar din serverinstallation med Tableaus licensieringstjänst (genom att aktivera eller uppdatera din produktnyckel) hämtas det senaste aktiverings-ID:t till din lokala Server-installation för att återspegla driftsättningens uppdaterade licensberättigande.

Vilken process som krävs för att hämta din produktnyckels senaste aktiverings-ID varierar beroende på din driftsättnings internetanslutning.

## Aktivera USL i onlinemiljöer eller anslutna miljöer

I onlinemiljöer eller anslutna miljöer förblir USL-produktnyckeln som används för att aktivera och låsa upp licensberättigandet för din driftsättning konstant över tid.

- Om du aktiverar eller uppdaterar den ursprungliga USL-produktnyckeln (visas som ”nyckelnamnet” i Tableau-kundportalen) kommer en ansluten miljö automatiskt att hämta det senaste aktuella aktiverings-ID:t som är tillgängligt för ditt licensberättigande, vilket underlättas av livekommunikationen med Tableaus värdbaserade licensieringstjänster.
- För serverinstallationer som är konfigurerade för Tableaus ATR-licensieringstjänst (authorization-to-run) laddas dessa uppdateringar ner i bakgrunden under återkommande serveravstämningar med ATR-tjänsten.

## Aktivera USL i offlinemiljöer eller frånkopplade miljöer

I offlinemiljöer eller frånkopplade miljöer sker ingen direktkommunikation mellan Server och Tableaus värdbaserade licensieringstjänster, vilket innebär att USL-produktnyckeln inte kan användas för automatisk hämtning av nya uppdateringar av aktiverings-ID.

- I stället måste administratörer aktivera det senaste aktiverings-ID:t med hjälp av Tableaus offlineaktiveringsprocess, i enlighet med uppdateringar som skett i driftsättningens licensberättigande.
- När ett nytt aktiverings-ID har lagts till i ditt licensberättigande kan inga tidigare aktiverings-ID:n användas för aktivering – de blir funktionellt inaktuella.
- Därför visas alltid det senaste aktuella aktiverings-ID:t i Tableau-kundportalen som ”ID för offlineaktivering”, och tas med i vyn med licensinformation för din USL-produktnyckel.
- Eftersom nya aktiverings-ID:n genereras för alla uppdateringar av ditt licensberättigande kommer ID:t för offlineaktivering att ändras upprepade gånger över tid.

> [!IMPORTANT]
> 
> **Viktigt:** Offlineaktivering av Tableau kräver att kunderna använder det senaste aktuella ID:t för offlineaktivering för att aktivera nya installationer av programvaran.

### Hantera uppdateringar av licensberättiganden i offlinemiljöer

Med tanke på kravet att använda det mest aktuella ID:t för offlineaktivering när du aktiverar din USL-produktnyckel i frånkopplade miljöer är det viktigt att du hämtar ditt aktuella ID för offlineaktivering från Tableau-kundportalen innan du försöker aktivera en ny eller befintlig installation av Tableau Server. Det kanske inte matchar det ID som du använde senast.

Salesforce:s provisioneringssystem synkroniseras regelbundet för att säkerställa fullständigt och korrekt slutförande, och i samband med det kan ett nytt ID skapas för offlineaktivering för ditt licensberättigande, utan koppling till något specifikt köp eller någon specifik prenumerationsförnyelse. Var noga med att kontrollera kundportalen _innan_ du ändrar den aktiva licensieringen i din driftsättning, samt innan du driftsätter nya installationer av serverprogramvara. Du behöver bekräfta det aktuella ID:t för offlineaktivering och säkerställa att aktiveringen fungerar som den ska.

Här följer några viktiga punkter kring livscykeln för ID:n för offlineaktivering:

- För lyckad aktivering _krävs alltid följande:_
    
    1. Att det tidigare ID:t för offlineaktivering har inaktiverats.
    2. Att det aktuella ID:t för offlineaktivering har aktiverats.
    
    För serverinstallationer som har konfigurerats för ATR (offline) sker inaktiveringen av det tidigare ID:t för offlineaktivering automatiskt.
- Utfärdandet av ett nytt ID för offlineaktivering _förhindrar nya_ aktiveringar med tidigare ID:n för offlineaktivering.
    
    Se därför till att konsultera kundportalen innan någon licensieringsuppdatering görs i din driftsättning.
- Utfärdandet av ett nytt ID för offlineaktivering _påverkar inte_ servermiljöer där du tidigare aktiverat din USL-produktnyckel.
    
    - De här installationerna kommer inte att återspegla ditt uppdaterade licensberättigande förrän det nya ID:t för offlineaktivering tillämpas på dem direkt.

### Anvisningar för offlineaktivering av USL

**Obs!** När du använder ATR och aktiverar en USL-licens för Tableau Server kan du använda antingen **produktnyckelnamnet** eller **ID:t för offlineaktivering**. Vi rekommenderar att du använder nyckelnamnet eftersom du inte behöver fastställa ID:t för offlineaktivering.

Så här aktiverar du USL i en offlinemiljö eller frånkopplad miljö:

1. Identifiera den aktuella produktnyckeln eller det aktuella ID:t för offlineaktivering för din Tableau Server-driftsättning.
    
    Du kan hitta ID:t för offlineaktivering genom att visa rutan Licenser i Tableau-kundportalen och klicka på din USL-produktnyckel. Då visas vyn Licensinformation. Den 20-siffriga strängen är märkt ”ID för offlineaktivering”. Mer information finns i kunskapsbasartikeln [Find the Correct Key to Offline Activate on Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=sv-se)
2. Aktivera produktnyckeln eller ID:t för offlineaktivering i Tableau Server, beroende på vald aktiveringsmetod.
    
    Följ proceduren för att aktivera Tableau Server offline (gäller både för USL-produktnycklar och produktnycklar som är äldre än USL) i avsnittet [Aktivera Tableau Server offline](https://help.tableau.com/current/server-linux/sv-se/activate_off.htm).

### Offlineuppdateringar av USL-licensberättigande

Vilka steg som krävs för att ändra ditt licensberättigande i en offlinemiljö varierar beroende på din aktiveringsmetod (ATR eller äldre FNO) och Tableau Server-version.

- ATR _och_ version 2023.1.0 eller senare:
    
    Det finns inget stöd för offlineaktivering för licensändringar med ATR. Licenserna måste tas bort lokalt från Tableau Server-installationen och supporten måste inaktivera licensen manuellt. Mer information finns i kunskapsartikeln [Tableau Server 2023.1+: Offlinelicensinaktivering med ATR ej tillgänglig](https://help.salesforce.com/s/articleView?id=001534333&type=1) (på engelska).
- Äldre FNO-aktivering _eller_ valfri version före 2023.1.0:
    
    1. Hämta aktuellt ID för offlineaktivering från kundportalen
    2. Stoppa Tableau Server:
        
        tsm stop
    3. Initiera en offlineavaktivering av den befintliga, aktiverade nyckeln på servern. Det här ID:t för offlineaktivering är inaktuellt i din miljö. Offlineavaktiveringen skapar en fil för returbegäran. Spara filen. Du kommer att behöva den i ett kommande steg.
    4. Initiera en offlineaktiveringsbegäran för det nya ID:t för offlineaktivering. Det genererar en aktiveringsbegäran. Spara den här filen för nästa steg.
    5. Överför både filen för returbegäran och filen för aktiveringsbegäran till en dator med internetåtkomst.
    6. Gå till sidan [Aktivering offline](https://www.tableau.com/sv-se/support/activation) och initiera två begäranden i följande ordning:
        
        1. Ladda upp filen för returbegäran och ladda ner svarsfilen, spara och fortsätt.
        2. Ladda upp filen för aktiveringsbegäran och ladda ner svarsfilen, spara och fortsätt.
    7. Överför både retursvarsfilen och aktiveringssvarsfilen till den frånkopplade Tableau Server-datorn.
    8. Tillämpa retursvarsfilen.
    9. Tillämpa aktiveringssvarsfilen.
    10. Starta Tableau Server:
        
        tsm start