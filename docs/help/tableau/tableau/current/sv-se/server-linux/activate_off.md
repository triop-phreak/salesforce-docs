---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5155f1c75ec5b9607f228014c539580d1a92089f61f50e9669823a207fc0127
title: Aktivera Tableau Server offline
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/activate_off.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/activate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f6e5489b81cf6096d6ed40f4bdd3cc1960bc6948e85f5cec39debc9a061194d
description: Activate Tableau Server on an offline computer by generating and uploading a product key request file.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Tableau Server offline

När du installerar Tableau Server måste minst en produktnyckel aktiveras men vi rekommenderar att alla Tableau Server\-licenser som finns i Tableau-kundportalen aktiveras. Att göra detta aktiverar servern och specificerar antalet licensnivåer som du kan tilldela användarna. För offlineaktivering i Tableau Server med ATR kan du använda antingen ID:t för offlineaktivering eller produktnyckelnamnet som visas i fältet ID för offlineaktivering i Tableau-kundportalen. Mer information om hur du hittar rätt nyckel finns i kunskapsartikeln [Find the Correct Key to Activate on Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1) (på engelska).

Det finns också tillfällen då du kan behöva aktivera licenser efter att Tableau Server har installerats, till exempel om du lägger till kapacitet på servern eller får en ny produktnyckel. Om du inte har produktnyckeln kan du erhålla den från [Tableaus kundportal](http://myaccount.tableau.com/).

**Obs!** Om du aktiverar en produktnyckel efter att Tableau Server har startats måste Tableau Server startas om för att ändringarna ska träda i kraft.

I de flesta fall kan du aktivera nyckeln direkt i Tableau Server, antingen under installationen eller vid ett senare tillfälle på licenssidan i Tableau Services Manager (TSM). Det finns dock vissa omständigheter då du inte kan göra detta. Om datorn till exempel inte är ansluten till internet eller har en brandvägg som begränsar åtkomst utanför ditt intranät. I dessa fall måste du göra en offlineaktivering.

Tableau Server i en behållare stöder endast licensaktivering med hjälp av Server ATR. Offlineaktivering stöds inte.

### Offlineaktivering och inloggningsbaserad licenshantering (LBLM)

Från och med version 2023.1.0 av Tableau Server stöds offlineaktivering för inloggningsbaserad licenshantering när servern har konfigurerats för att använda tjänsten Auktorisera för körning (ATR). Du kan bara konfigurera Tableau Server för att använda tjänsten Auktorisera för körning under en ny installation. Kunder som uppgraderar befintliga serverinstallationer måste installera en ny instans av Tableau Server version 2023.1.0 eller senare och återställa en säkerhetskopia av den befintliga installationen till den nya instansen.

Mer information om den här processen finns i [Använder en blå/grön metodik för att uppgradera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-blue-green.htm).

Mer information om ATR-tjänsten finns i [Aktivera Tableau Server med tjänsten Auktorisera för körning (ATR)](https://help.tableau.com/current/server-linux/sv-se/atr_service.htm).

### Offlineaktivering och uppdateringsbara prenumerationslicenser (USL)

Offlineaktivering av uppdateringsbara prenumerationslicenser kräver särskilda steg. Mer information finns i [Aktivera USL i offlinemiljöer eller frånkopplade miljöer](https://help.tableau.com/current/server-linux/sv-se/license_usl.htm#USLActivatingOffline).

Det finns två scenarier där du kan behöva genomföra en offlineaktivering:

- Offlineaktivering under installation: för att slutföra en offlineaktivering vid installation av Tableau Server.
- Offlineaktivering av licenser efter installation: för att slutföra en offlineaktivering efter att servern har installerats och är igång.

## Översikt över offlineaktivering

Offlineaktivering av Tableau Server beror på din aktiveringsmetod (med eller utan ATR, Authorization-to-Run).

**Obs!** När du använder ATR och aktiverar en USL-licens för Tableau Server kan du använda antingen **produktnyckelnamnet** eller **ID:t för offlineaktivering**. Vi rekommenderar att du använder nyckelnamnet eftersom du inte behöver fastställa ID:t för offlineaktivering.

Offlineaktivering _utan_ ATR omfattar följande steg:

1. Generera en fil för begäran om offlineaktivering.
2. Kopiera filen för begäran om offlineaktivering till en dator med internetuppkoppling.
3. Ladda upp filen för begäran om offlineaktivering till [Tableaus aktiveringswebbplats](https://www.tableau.com/sv-se/support/activation).
4. Ladda ner den resulterande offlineaktiveringsfilen från webbplatsen. Du använder den här filen för att aktivera Tableau Server

### Ändringar av namn på offlineaktiveringsfiler

Från och med Tableau Server version 2023.1 har Tableaus licenssystem stöd för två underliggande licenstekniker. Ur administrationsperspektiv är den enda konfigurationsskillnaden mellan de två systemen de filtyper som genereras och används för offlineaktivering. Licensieringstekniken fastställs under den första installationen av Tableau Server och kan inte ändras efter installationen.  
  
Den äldre typen av licensieringsteknik (som fortfarande stöds) kallas FlexNet. Den senaste versionen av den här tekniken kallas ATR. Se [Aktivera Tableau Server med tjänsten Auktorisera för körning (ATR)](https://help.tableau.com/current/server-linux/sv-se/atr_service.htm) för mer information. Följande tabell beskriver namngivningsnomenklaturen för de olika teknikerna. Tabellen innehåller även den allmänna referensen.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>Allmänt filnamn</th><th>Filnamn i Server ATR</th><th>FlexNet-filnamn</th></tr><tr><td>OfflineActivationRequest</td><td>OfflineActivationRequestFile_ååååMMdd.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineActivationResponse</td><td>OfflineActivationLicensingAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**Obs!** Eftersom den här dokumentationen gäller flera versioner av Tableau Server används den allmänna filnamnsreferensen (OfflineActivationRequest och OfflineActivationResponse) i resten av det här avsnittet. Du kan identifiera den licensieringsteknik som Tableau Server\-installationen använder med hjälp av den filtyp som genereras i följande steg.

Om du försöker aktivera din produktnyckel från sidan TSM-licenser och får upp en dialogruta som säger att onlineaktivering inte är tillgängligt så kan du aktivera nyckeln offline. Offlineaktiveringen måste slutföras en gång för varje produktnyckel.

1. Klicka på Aktivera licens offline.
    
    ![En dialogruta som anger att onlineaktivering inte är tillgängligt och erbjuder felsökningsmetoder.](/tableau/current/sv-se/server-linux/sv-se/Img/server_setup_offline_activate02.png)
2. Skapa en fil för begäran om offlineaktivering (OfflineActivationRequest) för produktnyckeln.
    
    Skapa en OfflineActivationRequest-fil som ska laddas upp till Tableaus aktiveringswebbplats. Om din produktnyckel inte är ifylld i förväg anger du nyckeln och klickar på Skapa offlinefil för att generera en OfflineActivationRequest-fil på den lokala datorn.
    
    ![Hur man skapar, laddar upp och skickar en offlinefil.](/tableau/current/sv-se/server-linux/sv-se/Img/server_setup_offline_activate04.png)
    
    Kopiera filen OfflineActivationRequest till en dator med internetuppkoppling. Du måste ladda upp den här filen till Tableaus aktiveringswebbplats för att generera en aktiveringssvarsfil.
3. Ladda upp och skicka in OfflineActivationRequest-filen.
    
    Du kommer att ladda upp och skicka in OfflineActivationRequest-filen till Tableaus aktiveringswebbplats. Detta genererar automatiskt en aktiveringssvarsfil (OfflineActivationResponse), som du kan ladda ner och kopiera tillbaka till Tableau Server\-datorn.
    
    1. Öppna en webbläsare på den dator dit du kopierade OfflineActivationRequest-filen och gå till [http://www.tableau.com/sv-se/support/activation](http://www.tableau.com/sv-se/support/activation) för att öppna Tableaus supportsida för aktivering.
    2. På sidan Offlineaktivering klickar du på Välj fil för att välja OfflineActivationRequest-filen.
    3. Klicka på Ladda upp aktiveringsfil för att skicka filen till Tableaus aktiveringswebbplats.
    4. Klicka på länken `here` för att hämta OfflineActivationResponse-filen till datorn.
        
        ![Ett meddelande om framgångsrik offlineaktivering.](/tableau/current/sv-se/server-linux/sv-se/Img/server_setup_offline_activate08.png)
    5. Kopiera OfflineActivationResponse-filen till den dator där Tableau Server är installerat.
4. Ladda upp OfflineActivationResponse-filen.
    
    På Tableau Server-datorn klickar du på Ladda upp aktiveringsfil för att ladda upp OfflineActivationResponse-filen till Tableau Server. När du har gjort det utan fel aktiveras knappen Aktivera produktnyckel.
    
    ![Ett formulär som guidar dig vid uppladdning av en aktiveringsfil.](/tableau/current/sv-se/server-linux/sv-se/Img/server_setup_offline_activate09.png)
5. Klicka på Aktivera produktnyckel för att slutföra offlineaktiveringen.
6. (Hoppa över det här steget om du installerar Tableau Server för första gången.) 
    
    Starta om Tableau Server för att licensändringarna ska börja gälla.

### Steg 1. Logga in på Tableau Services Manager

Innan du fortsätter måste du logga in på Tableau Services Manager (TSM). Logga in på TSM genom att köra följande kommando:

`[tsm login](https://help.tableau.com/current/server-linux/sv-se/cli_login.htm) -u <username>`

#### Tänk om jag inte kan logga in?

Det konto du använder för att konfigurera resten av installationen måste vara medlem i gruppen `tsmadmin`, som skapades vid initieringen. Om du vill visa användarkonton i gruppen `tsmadmin` kör du följande kommando:

`grep tsmadmin /etc/group`

Om användarkontot inte ingår i gruppen kör du följande kommando för att lägga till användaren i gruppen `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

När du har lagt till användaren i gruppen `tsmadmin` kör du kommandot `tsm login`.

### Steg 2. Skapa en begäran om offlineaktivering

1. Öppna en terminalsession på den initiala noden.
2. Ange följande kommando för att generera en fil för offlineaktivering: 
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    Du kan hämta din produktnyckel från [Tableau-kundportalen](http://customer.tableau.com). Målkatalogen måste redan finnas. Information om vilken nyckel du ska använda för offlineaktiveringar finns i kunskapsartikeln [Find the Correct Key to Activate on Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1) (på engelska).
    
    **Obs!** När du använder ATR och aktiverar en USL-licens för Tableau Server kan du använda antingen **produktnyckelnamnet** eller **ID:t för offlineaktivering**. Vi rekommenderar att du använder nyckelnamnet eftersom du inte behöver fastställa ID:t för offlineaktivering.
3. Kopiera filen för offlineaktivering (OfflineActivationRequest) från målkatalogen till en dator med internetuppkoppling.

### Steg 3. Ladda upp begäran om offlineaktivering till Tableaus aktiveringswebbplats

1. På datorn med internetuppkoppling går du till sidan [Produktaktivering](http://www.tableau.com/sv-se/support/drivers/activation).
2. Följ anvisningarna för att ladda upp OfflineActivationRequest-filen.
    
    Detta skapar en aktiveringssvarsfil (OfflineActivationResponse).
3. Ladda ner OfflineActivationResponse-filen från Tableaus aktiveringswebbplats.

### Steg 4. Initiera eller aktivera din licens

1. Kopiera OfflineActivationResponse-filen till en plats som du kommer åt från datorn med Tableau Server.
2. Kör följande kommando: 
    
    tsm licenses activate -f <path-and-activation-file> 
    
    **Obs!** När du använder ATR för att aktivera Tableau Server bör `<path-and-activation-file>` peka på den paketerade `.zip`\-filen med OfflineActivationResponse. Packa inte upp OfflineActivationResponse-filen innan du kör det här kommandot.
3. (Hoppa över det här steget om du installerar Tableau Server för första gången.) 
    
    Starta om Tableau Server för att licensändringarna ska börja gälla: 
    
    tsm restart
4. (Valfritt) Kör det här kommandot för att kontrollera att alla licenser har aktiverats:
    
    tsm licenses list
    
    Om du har slutfört stegen ovan bör det visas ett meddelande om att det är klart:
    
    Activation successful.
    
    Tableau Server har aktiverats. Om du behöver mer hjälp kontaktar du [Tableaus tekniska support](http://www.tableau.com/sv-se/support/request).