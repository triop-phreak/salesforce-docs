---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 696c319e89db89d348c911a3119ed53a43056115f18802b5f6e7509c4422f196
title: Självdistribuera en enskild Tableau Server på Google Cloud-plattformen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db465d800443f1855d1d81d321c011a377a2e4a8ec9b141046e5be317617b09f
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdistribuera en enskild Tableau Server på Google Cloud-plattformen

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan installera och köra Tableau Server på en virtuell dator (VM) från Google Compute Engine (GCE). Utför följande uppgifter för att installera och konfigurera Tableau Server på en virtuell Google Compute Engine-maskin.

## Steg 1: Konfigurera en virtuell Google Compute Engine-maskin

Skapa en Google Compute Engine Virtual Machine (VM) där du installerar Tableau Server.

1. Logga in på [Google Cloud-plattformskonsolen](https://console.cloud.google.com/) (https://console.cloud.google.com/).
2. Om du inte redan gjort det kan du skapa ett nytt projekt och konfigurera fakturering. För mer information, se [Skapa och hantera projekt](https://cloud.google.com/resource-manager/docs/creating-managing-projects) på Google-webbplatsen.
3. På Google Cloud-plattformens instrumentpanel i navigeringsrutan under **Compute** klickar du på **Compute-motor**.
4. I dialogrutan **Compute-motor VM-instanser** klickar du på **Skapa**.
5. På sidan **Skapa en instans** anger du följande instansegenskaper:
    
    1. **Namn:** Ange ett namn för din virtuella dator (VM).
    2. **Zon:** För att hjälpa dig minska svarstider väljer du den zon som är närmast din datakälla och dina användare.
    3. **Datortyp:** Välj en virtuell dator som uppfyller [systemkraven](https://help.tableau.com/current/server/sv-se/ts_gcp_virtual_machine_selection.htm) för Tableau Server. Välj till exempel datortypen **n1-standard-16**, klicka på **Anpassa** och öka därefter minnet till **64 Gb**.
    4. **Container:** Om det valts avmarkerar du kryssrutan **Distribuera en container-avbildning till den här VM-instansen** (standardvärdet).
    5. **Bootdisk:** Klicka på **Ändra**, välj **Windows Server 2016 Datacenter** med en 128 GB SSD persistent disk och klicka sedan på **Välj**.
    6. **Identitet och API-åtkomst:** Använd standardinställningen.
    7. **Brandvägg:** Välj **Tillåt HTTP-trafik** och **Tillåt HTTPS-trafik**.
6. När du avslutat inställningarna granskar du valen och klickar därefter på **Skapa**.

## Steg 2: Anslut till din virtuella Google Compute Engine-maskin

När du har skapat din virtuella Google Compute Engine (GCE)-dator (VM) måste du ansluta till den och förbereda den för installation Tableau Server.

1. I konsolen **Compute-motor** klickar du på **VM-instanser**.
2. I listan med VM-instanser väljer du din instans.
3. Klicka på popup-menyn **RDP** i kolumnen **Anslut** och klicka sedan på **Ange Windows-lösenord**.
4. I dialogrutan **Ange nytt lösenord för Windows** anger du ett användarnamn i fältet **Användarnamn** (eller låter det förvalda stå kvar). Spara användarnamnet på en säker plats.
5. Klicka på **Ange** för att generera ett lösenord. Det kan ta flera sekunder innan dialogrutan **Nytt Windows-lösenord** visas. Spara lösenordet på en säker plats.
    
    **Viktigt:** Detta är din enda chans att kopiera lösenordet.
6. På sidan **VM-instanser**, i kolumnen **Anslut**, klickar du på popup-menyn för **RDP** och väljer sedan **Ladda ner RDP-filen**. Spara .rdp-filen på datorn.
7. Anslut till din VM med hjälp av .rdp-filen du sparade. Ange användarnamn och lösenord som du genererade ovan för din virtuella Google Compute Engine-maskin. (Om du redan är inloggad på ett Windows-nätverk, till exempel organisationens nätverk, väljer du **Annan användare** och anger sedan dina inloggningsuppgifter i dessa rutor.)
    
    Du kommer att se ett eller flera meddelanden som talar om för dig att fjärranslutningen inte kan identifieras. Detta är normalt.
    
    **Obs!** RDP-filen refererar till instansen genom att använda en extern IP-adress. Som standard är detta en tillfällig IP-adress, som kan förnyas när du stoppar eller startar om servern. I så fall måste du skaffa en ny kopia av RDP-filen. För längre användning tillhandahåller GCP statiska IP-adresser till en extra kostnad.
    
    Remote Desktop loggar in dig på Google Compute Engine VM.

Mer information om hur du ansluter till virtuella Google Compute Engine-maskiner finns i [Ansluta till instanser](https://cloud.google.com/compute/docs/instances/connecting-to-instance) på Googles webbplats.

## Steg 3: Installera Tableau Server på din virtuella Google Compute Engine-maskin

Att installera Tableau Server på en virtuell Google Compute Engine (GCE)-dator (VM) påminner om att installera det på vilken annan server som helst.

**Obs!**

- Du kan endast välja lokal autentisering eller Active Directory (AD)-autentisering under den första installationen. AD krävs endast för konfigurationer för flera arbetare. Mer information finns i [Konfigurera Active Directory på Google Compute Engine](https://cloud.google.com/compute/docs/tutorials/setup-active-directory) på Googles webbplats.
- Kör som-användaren måste vara en lokal användare på serverinstansen.

1. Kopiera Tableau Server-installationsprogrammet till din VM genom att göra ett av följande:
    
    - **Ladda ner installationsprogrammet direkt**. När du är inloggad på din VM öppnar du en webbläsare, går till [Tableau Server-nedladdningssidan](http://www.tableau.com/sv-se/products/server/download) och laddar ner den version av Tableau Server som passar just ditt operativsystem.
        
        **OBS!** Standardkonfigurationen för förbättrad säkerhet på Windows Server dikterar att Internet Explorer alltid är angiven som Hög för Internetzonen och inte kan ändras för den zonen. När du går till offentliga webbplatser med Internet Explorer måste du därför lägga till de sidorna till listan med betrodda webbplatser.
    - **Kopiera installationsprogrammet till VM**. Om du redan har en kopia av Tableau Server\-installationsprogrammet på din dator så kopierar du det till din VM. Skapa en mapp på din VM där du vill lägga installationsprogrammet. Ladda upp Tableau Server\-installationsfilen från din dator (till exempel tableau-Server-2020-2-3.x86\_64.rpm) till den virtuella maskinen. Mer information om hur du kopierar filer till en virtuell Google Compute Engine-maskin finns i [Överföra filer till instanser](https://cloud.google.com/compute/docs/instances/transfer-files) på Googles webbplats.
2. Kör Tableau Server\-installationsprogrammet på din VM för att starta serverinstallationsprocessen. Installationsprocessen fungerar på samma sätt som på vilken annan server som helst. Du hittar mer information i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server/sv-se/install_config_top.htm).

## Steg 4: Öppna Tableau Server från en fjärrwebbläsare

Se till att endast behöriga användare kan komma åt den virtuella Google Compute Platform-maskinen (VM) där du har installerat Tableau Server.

1. I Google Compute Platform-konsolen, under **Beräkna**, klickar du på **Beräkna motor** och sedan på **VM-instanser**. Hitta den externa IP-adressen som är associerad med VM.
2. På en annan dator (inte på den virtuella datorn) öppnar du en webbläsare.
3. I webbläsaren skriver du in den externa IP-adressen för den Tableau Server du installerade på den virtuella maskinen. Till exempel `http://13.64.47.61`.
    
    **Obs!** Den externa IP-adressen är en flyktig adress. Den släpps när du stoppar instansen, och en ny extern IP tilldelas vid omstart. Om du stoppar din instans kan du komma att behöva hämta den nya externa IP-adressen för att komma åt servern via din webbläsare. GCP tillhandahåller ihållande statiska IP-adresser. Den här gången fungerar webbadressen korrekt och du når inloggningssidan för din instans av Tableau Server.
4. Logga in med de inloggningsuppgifter för administratörsanvändare som du skapade i slutet av installationsprocessen. När du loggat in ser du Tableau Server-innehållssidan.

För mer information om hur du kontrollerar åtkomst till din Tableau Server, se hur du konfigurerar ett [identitetsregister](https://help.tableau.com/current/server-linux/sv-se/plan_identity_store.htm).

## Steg 5: Publicera data till Tableau Server på din virtuella Google Compute Engine-maskin

När du har konfigurerat Tableau Server på en virtuell Google Compute Engine (GCE)-dator (VM) kan auktoriserade användare i din organisation publicera arbetsböcker och datakällor på servern. Processen fungerar på samma sätt som den gör om Tableau Server finns installerat på plats, förutom att användarna måste logga in på servern som körs på VM.

Innan du låter användare publicera bör du se till att varje användare har skapats med webbplatsrollen Publicerare i Tableau Server och att användarna har Publicera-behörigheter. Mer information finns i [Lägga till användare på Tableau Server](https://help.tableau.com/current/server/sv-se/users_add.htm).

Om de vill publicera arbetsböcker och datakällor till Tableau Server så måste användare logga in på servern med molnserver-IP-adressen med de inloggningsuppgifter de tilldelats. Mer information finns i [Så här publicerar du arbetsböcker till en Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/help.htm).

## Steg 6: Hantera Tableau Server-licenser

Du behöver inte hantera din Tableau Server-licens om du stänger av din virtuella Google Compute Engine (GCE)-dator (VM) med hjälp av Google Cloud Platform-konsolen eller inifrån själva den virtuella maskinen. När du [stoppar en virtuell Google Compute Engine-maskin](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) med persistent SSD-disk med hjälp av GCP Compute Engine-konsolen [debiteras VM inte](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance), men resurser som är kopplade till VM kommer fortfarande att debiteras.

När du tar bort en virtuell dator avallokeras alla dess resurser, inklusive extern lagring. Du kan ta bort din virtuella dator när du inte längre behöver den. Avaktivera alltid din Tableau Server\-licens innan du stänger av och tar bort din VM.

Gör följande innan du tar bort den virtuella datorn:

1. Logga in på den virtuella datorn.
2. Skapa en säkerhetskopia av Tableau Server och kopiera därefter `.tsbak`\-filen till en annan plats som [Google Cloud Storage](https://cloud.google.com/compute/docs/instances/transfer-files) som kommer att finnas tillgänglig efter att den virtuella datorn inte längre är tillgänglig. Du hittar mer information i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server/sv-se/backup_restore.htm).
3. Använd kommandot [tsm licenses deactivate](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMDeactivate) för att inaktivera din Tableau Server\-produktnyckel. Du kan nu stänga av och ta bort din VM.