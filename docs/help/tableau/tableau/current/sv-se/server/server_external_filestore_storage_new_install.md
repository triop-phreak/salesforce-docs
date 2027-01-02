---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aaa7409c467eaf2401c87a96b2616b94c8bd925ab4fcc77601f11bc4b3a95da
title: Installera Tableau Server med extern fillagring
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_external_filestore_storage_new_install.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_external_filestore_storage_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9373f7590908743d2480dd0b7fae239c3332c1de1fa425bcbddb2216fc832709
description: Install Tableau Server with External File Store on a network share.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server med extern fillagring

Detta avsnitt leder dig genom processen att konfigurera nätverksresurs som din Tableau Server-fillagring för en ny installation. Om du försöker göra detta på en befintlig installation av Tableau Server som har fillagring som körs lokalt, se [Konfigurera om fillager](https://help.tableau.com/current/server/sv-se/server_external_filestore_storage_reconfigure.htm).

## Förutsättningar

- Du måste använda Tableau Server 2020.1 eller senare.
- Du måste ha nätverksresurs som du kan använda som lagringsalternativ. För rekommendationer om lagringslösningen, se [Prestandaöverväganden för extern fillagring](https://help.tableau.com/current/server/sv-se/server_external_filestore_performance.htm).
    
    Använd **SMB-delning för** Windows-installationer.
    
    Beräkna lagringsutrymme: Du måste ta hänsyn till mängden lagringsutrymme som krävs för att publicera och uppdatera extrakt. Dessutom måste du ta hänsyn till storleken på lagringsplatsens säkerhetskopia, om du inte uttryckligen väljer att köra säkerhetskopieringen separat enligt beskrivningen i avsnittet [Alternativ 2: Säkerhetskopiera lagringsplatsen separat](https://help.tableau.com/current/server/sv-se/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extrakt:
        - Tänk på antalet extrakt som kommer att publiceras till Tableau Server och storleken på varje extrakt. Testa behovet genom att publicera flera extrakt till Tableau Server och sedan kontrollera hur mycket diskutrymme som används. Du kan använda denna mängd diskutrymme för att enklare räkna ut hur många extrakt som kommer att publiceras till Tableau Server med tiden samt hur varje befintligt extrakt kommer att öka i storlek.
        - Tänk på utrymmet som krävs av temp-mappen när extrakten uppdateras. Temp-mappen, där ett extrakt lagras under uppdatering, kan kräva upp till tre gånger mer utrymme än extraktets slutliga storlek.
    - Lagringsplatsens säkerhetskopia:
        - För att få en uppskattning av datastorleken på lagringsplatsen kan du kontrollera storleken på katalogen `<data directory>/pgsql/data/base`.
        - Om du vill veta den exakta storleken på lagringsplatsens data öppnar du säkerhetskopian och använder storleken på filen `workgroup.pg_dump`.
- Du måste ha Advanced Management\-funktioner aktiverade på din server. Ta reda på mer om Advanced Management, genom att läsa [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server/sv-se/itm_intro.htm).

## Installera Tableau Server med extern fillagring

Du kan installera Tableau Server med fillagring med hjälp av en nätverksresurs för att lagra Tableau Server-data. Denna lösning ersätter behovet av att köra fillagringsprocessen lokalt. För mer information om denna lösning och dess fördelar, se [Extern fillagring på Tableau Server](https://help.tableau.com/current/server/sv-se/server_external_filestore_storage.htm).

Använd följande steg för att installera din Tableau Server med extern fillagring under installationen:

### Steg 1: Konfigurera en nätverksresurs

På din filserver:

1. Skapa och dela en katalog att använda som den externa fillagringen för Tableau Server.
2. Se till att nätverksresursen är tillgänglig som en katalog på samma plats på alla Tableau Server-noder.
3. Skapa Tableau-katalogen i din **nätverksresurs och ge full åtkomst till nätverkstjänsten** och domänanvändarkontot som du planerar att använda som **Kör som** användare.
    
    Vi rekommenderar att du kallar mappen ”**tableau**”.
    
    `\\hostname\<network share>\tableau\`
    
    **Obs!**  
    \- Nätverkstjänstkontot kan användas för att komma åt resurser på fjärrdatorer inom samma Active Directory-domän, men vi rekommenderar att du konfigurerar ett domänkonto för **Kör som tjänst-**kontot som ska användas i det här scenariot. Läs mer i [Kör som tjänst-konto](https://help.tableau.com/current/server/sv-se/runas.htm).  
    \- Tjänster som körs som nätverkstjänstkonto kommer åt resurser genom att använda inloggningsuppgifterna för datorkontot i formatet _<domain\_name>\\<computer\_name>$_.  
    Om du använder Active Directory för att hantera behörigheter och åtkomst för användare rekommenderas följande sätt att hantera behörigheterna för din nätverksresurs:  
    \- Skapa en Active Directory-säkerhetsgrupp.  
    \- Lägg till datorkontona för Tableau-klustret tillsammans med **Kör som-användaren** i den här gruppen.  
    \- Ge åtkomst till säkerhetsgruppen på nätverksresursen. På detta sätt kan du göra en ändring i säkerhetsgruppen om du behöver lägga till eller ta bort en dator från klustret.
4. **Validera att nätverksresursen är korrekt konfigurerad**: Kör ett kommando från Tableau Server för att skriva till en nätverksresurs och bekräfta att du kan skriva till den.

### Steg 2: Hämta och installera TSM

1. Ladda ner installationsprogrammet för Tableau Server.
2. Öppna en kommandotolk som en användare med administratörsåtkomst till den dator där du vill installera Tableau Server.
3. Kör installationsprogrammet från kommandoraden med alternativen /SILENT och /ACCEPTEULA:
    
    `tableau-setup-tsm-<branch>.<build>-x64.exe/SILENT/ACCEPTEULA`
    
    **Obs!** Det finns ett antal olika installationsalternativ som du kan ange under CLI-installationen, till exempel för att ändra installations- och loggningsvägar, eller för att ange TSM-styrenhetens port. För en fullständig lista över brytare som du kan ange under CLI-installation, se [Installera växlar och egenskaper för Tableau Server](https://help.tableau.com/current/server/sv-se/silent_installer_flags.htm).

### Steg 3: Aktivera och registrera Tableau Server

Ange Tableau Server-nyckeln och Advanced Management\-nyckeln i aktiveringssteget. Du måste köra följande kommando två gånger, först med Tableau Servers produktnyckel och sedan med Advanced Management\-produktnyckeln:

`tsm licenses activate -k <product key>`

### Steg 4. Aktivera extern fillagring

Konfiguration av Tableau Server med extern databas kan endast utföras med TSM CLI.

1. Aktivera nätverkslagringsfunktionen med följande tsm-kommandon:
    
    `tsm topology external-services storage enable --network-share \\hostname\<network share>\tableau\`
    
    Installationsprogrammet skapar automatiskt följande katalogstruktur på resursen:
    
    **PostgreSQL-säkerhetskopiering av data:**
    
    _tableau\_data\\tabsvc\\repository\_backup_
    
    **Obs!** Den här katalogen skapas första gången du skapar en säkerhetskopia.
    
    **Granskning av extrakt och arbetsböcker:**
    
    _tableau\_data tabsvc\\dataengine\\extracts_
    
    tableau\_data\\tabsvc\\dataengine\\revisions

### Steg 5: Konfigurera de ursprungliga nodinställningarna

Följ instruktionerna i avsnittet [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server/sv-se/config_general.htm).

### Steg 6: Slutför installationen

Du måste skapa det första administratörskontot för Tableau Server.

- Om du har konfigurerat ett lokalt identitetsarkiv under installationen ska du ange ett namn och lösenord som du vill använda.
- Om du konfigurerade ett LDAP- eller Active Directory-identitetsarkiv under installationen måste du ange ett användarkonto som är medlem i katalogen.

Skapa den första användaren genom att köra följande tabcmd-kommando:

`tabcmd initialuser --server localhost:80 --username '<new-admin-username>'`

När du har kört kommandot uppmanas du att ange ett administratörslösenord.

### Steg 7: uppgifter efter installation

När du har skapat administratörskontot för Tableau Server fortsätter du distributionen genom att gå igenom konfigurationsstegen som beskrivs i avsnittet [Efter installationer](https://help.tableau.com/current/server/sv-se/config_post_install.htm).

## Vem kan göra detta?

Tableau Server-administratörer kan installera och konfigurera Tableau Server och extern fillagring. Du måste dessutom ha behörigheter och åtkomst för att konfigurera nätverksresursen som du ska använda med Tableau Server.

## Nästa

[Säkerhetskopiera och återställa med extern fillagring](https://help.tableau.com/current/server/sv-se/server_external_filestore_storage_backup_restore.htm)