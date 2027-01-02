---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 873252bdff58de906f21d1134e7db6cff55660e927bd517986caffd635181377
title: Självdriftsätt en enskild Tableau Server i Microsoft Azure
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b878168afed8ca45d1c96d65f72a4b6c6783f5ec6c5a1fc0483212ef6f1f6e3
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdriftsätt en enskild Tableau Server i Microsoft Azure

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan installera och köra Tableau Server på en virtuell Microsoft Azure-dator (VM). Tableau Server är en onlinelösning för att dela, distribuera och samarbeta om innehåll som skapats i Tableau.

Utför följande uppgifter för att installera och köra Tableau Server på en virtuell Microsoft Azure-dator (VM):

## Steg 1: Konfigurera en virtuell Azure-dator

Skapa en virtuell Microsoft Azure-dator (VM) där du installerar Tableau Server.

1. Logga in på [Microsoft Azure-portalen](https://portal.azure.com/) (https://portal.azure.com).
2. I Microsoft Azure-instrumentpanelen klickar du på **Ny**.
3. Under **Azure Marketplace** väljer du **Compute** och därefter i **Ny**\-bladet klickar du på **Visa alla.**
4. På bladet **Beräkna** ska du välja en av de Linuxdistributioner som stöds, till exempel **Ubuntu Server**, och på **Ubuntu Server**\-bladet väljer du sedan **Ubuntu Server 18.04 LTS** eller **Ubuntu Server 20.04 LTS**.
5. Granska informationen på **Ubuntu Server**\-bladet. I listmenyn **Välj en distributionsmodell** väljer du **Resource Manager** och klickar därefter på **Skapa**.
6. På bladet **Skapa virtuell dator** – **Grundläggande** anger du följande information:
    
    1. **Namn:** Ge beräkningen ett namn. Detta måste vara 15 eller färre tecken.
    2. **VM-disktyp:** välj SSD.
    3. **Användarnamn:** Ange ditt användarnamn. Du använder det här användarnamnet för att logga in på den virtuella datorn med hjälp av Remote Desktop Protocol (RDP).
    4. **SSH öppen nyckel | Lösenord:** Ange din öppna SSH-nyckel eller ditt lösenord. Du kommer att använda den här öppna SSH-nyckeln eller lösenordet för att logga in på VM.
    5. **Prenumeration:** Den Azure-prenumeration den här virtuella datorn ska vara associerad med.
    6. **Resursgrupp:** Välj **Skapa ny** och ange namnet på en ny resursgrupp att vara värd för den virtuella datorns resurser.
    7. **Plats:** Platsen för den nya resursgruppen.
7. Längst ned på **Grundläggande**\-bladet klickar du på **OK**.
8. På bladet **Skapa en virtuell dator** – **Välj en storlek** klickar du på **Visa alla** för att se alla tillgängliga storlekar av virtuell dator.
9. Välj en virtuell dator som uppfyller [systemkraven](https://help.tableau.com/current/server-linux/sv-se/ts_azure_virtual_machine_selection.htm) för Tableau Server. Välj till exempel storleken **DS13\_V2** och klicka därefter på **Välj**.
10. I bladet **Skapa virtuell dator** - **Inställningar**, under **Lagring**, ställer du in **Använd hanterade diskar** på **Ja**.
11. På bladet **Skapa virtuell dator** – **Inställningar** under **Nätverk**, klickar du på **Nätverkssäkerhetsgrupp (brandvägg)**.
12. Därefter skapar du inkommande regler som låter specifika typer av internettrafik nå din virtuella dator. På bladet **Skapa nätverkssäkerhetsgrupp** klickar du på **Lägg till en inkommande regel**.
13. I bladet **Lägg till inkommande säkerhetsregel** och sedan i listrutan **Tjänst** väljer du **HTTP**.
14. I rutan **Prioritet** ger du regeln en prioritet, till exempel 100. Lägre siffror bearbetas först. En regelprioritet på 100 bearbetas till exempel innan en regelprioritet på 110.
15. I **Namn**\-rutan anger du ett namn för den inkommande regeln, till exempel HTTP Port-80 och därefter klickar du på **OK**.
16. Upprepa steg 11–14 för att skapa en andra regel för HTTPS-tjänsten med prioritet 101.
17. När du är klar ska dialogrutan **Skapa nätverkssäkerhetsgrupp** inkludera tre regler för att tillåta SSH-, HTTP- och HTTPS-åtkomst. Klicka på **OK**.
18. På bladet **Skapa virtuell dator** - **Inställningar** granskar du inställningarna, gör önskade ändringar och klickar sedan på **OK**.
19. På bladet **Skapa virtuell dator** – **Skapa** under **Sammanfattning** granskar du inställningarna och klickar på **Skapa**.
    
    Efter att VM-distributionsprocessen har slutförts och den virtuella datorn körs kan du klicka på den virtuella datorns panel i Azure-instrumentpanelen.
20. Under **Inställningar** klickar du på **Diskar**.
    
    **OBS!** Din virtuella dator etablerades med endast en disk. Vi rekommenderar att du lägger till en andra disk och installerar Tableau Server på sin egen disk.
21. På bladet **Diskar** under **Datadiskar** klickar du på **Lägg till en datadisk**. I **Namn**\-kolumnen i listmenyn **Inga hanterade diskar tillgängliga** väljer du **Skapa disk**.
22. På bladet **Skapa hanterad disk** i **Namn**\-fältet anger du ett namn för disken.
23. Ange **Storlek (Gb)**\-fältet till **128**, **512** eller **1024** och klicka på **Skapa**.
    
    **Obs!** Även om fältet **Storlek** tillåter valfritt antal kommer Azure att avrunda det tillhandahållna lagringsutrymmet till ett av dessa värden enligt nuvarande 3 alternativ för Premium Storage-diskstorlek. Vi rekommenderar att du väljer minst **512** Gb vilket ger en minimalt godtagbar mängd IOPS och dataflöde.
24. I kolumnen **Värdcachelagring** väljer du **Ingen** och klickar därefter på **Spara**.

## Steg 2: Anslut till din virtuella Azure-dator (Azure VM).

Använd Secure Shell (SSH) från en dator som kör Linux för att ansluta till din Azure VM som kör Linux. Om du ansluter från en dator som kör Microsoft Windows behöver du installera en SSH-klient som exempelvis [PuTTY](http://www.putty.org/) eller en Remote Desktop Protocol-klient (RDP) som [xrdp](http://www.xrdp.org/) för att ansluta till din Azure VM som kör Linux. Mer information finns i [Installera och konfigurera fjärrskrivbordet att ansluta till en virtuell Linux-dator i Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop) på Microsoft Azure-webbplatsen.

## Steg 3: Lägg till en andra disk till din Azure VM

Du måste konfigurera datadisken du lade till innan Linux hittar den. Du kommer att installera Tableau Server på denna disk i [Självdriftsätt en enskild Tableau Server i Microsoft Azure](#Step4).

1. Öppna en kommandoprompt på din Azure VM som kör Linux.
2. Visa alla anslutna diskar. Skriv in `sudo fdisk -ls`.
3. Skapa en partition. Skriv in `sudo fdisk /dev/sdc`.
4. Vid fdisk-prompten skriver du `n`och trycker sedan på `Enter`.
5. Om du vill skapa en ny primär partition skriver du `p` och trycker sedan på `Enter`.
6. Ange ett värde för att ange partitionsnumret. I annat fall trycker du på `Enter` för att acceptera standardinställningen.
7. Om du vill ange den första sektorn för partitionen anger du ett värde. I annat fall trycker du på `Enter` för att acceptera standardinställningen, som är den första fria sektorn på disken.
8. Om du vill ange den sista sektorn i partitionen anger du ett värde. I annat fall trycker du på `Enter` så att partitionen upptar hela disken.
9. Om du vill spara dina ändringar på disken skriver du `w`.
10. För att formatera disken, skriv `sudo mkfs.ext4 /dev/sdc`.
11. För att skapa en katalog för disken, skriv `sudo mkdir /data`
12. För att lista alla diskar och deras UUID, skriv `sudo ls -l /dev/disk/by-uuid`.
    
    Notera UUID för disken du just lagt till. Du behöver detta i steg 12.
13. Om du vill mounta disken permanent redigerar du fstab-filen. Skriv in `sudo nano /etc/fstab`.
14. Lägg till följande rad i slutet av fstab-filen:
    
    `UUID=_<uuid of the disk you're adding>_ /data ext4 defaults 0 1`
    
    där:
    
    `/data` är mountingpunkten som skapades i steg 11 ovan.
    
    `defaults` anger standardalternativen för `rw`, `suid`, `dev`, `exec` `auto`, `nouser`, och `async`. För mer information, se [Alternativ för montering av Linux-filsystem](http://man7.org/linux/man-pages/man8/mount.8.html#FILESYSTEM-INDEPENDENT_MOUNT_OPTIONS).
    
    `0` inaktiverar säkerhetskopiering av enheten/partitionen (kommandotömning).
    
    `2` anger att fsck kontrollerar rotvolymen för fel vid start innan den här datavolymen kontrolleras.
15. För att spara och avsluta filen trycker du på `ESC`, på `CTRL + X`, på `Y` och sedan på `Enter`.
16. Starta om din VM.

## Steg 4: Installera Tableau Server på din Azure VM

Att installera Tableau Server på en virtuell Azure-dator (VM) påminner om att installera det på vilken annan server som helst.

**Obs!**

- Du kan välja lokal autentisering eller Active Directory-autentisering. Om du väljer Active Directory-autentisering måste emellertid Active Directory konfigureras på Azure. Mer information finns i [Installera en replika av Active Directory-domänkontrollen i ett virtuellt Azure-nätverk](https://azure.microsoft.com/en-us/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/) i Microsoft Azure-dokumentationen.
- Kör som-användaren måste vara en lokal användare på serverinstansen.

1. Kopiera Tableau Server-installationsprogrammet till den datadisk du lade till din VM genom att göra ett av följande:
    
    - Kopiera Tableau Server-installationsprogrammet till den datadisk du lade till din VM genom att göra ett av följande:
        
        - **Ladda ner installationsprogrammet direkt**. När du är inloggad på din VM öppnar du en webbläsare, går till [Tableau Server-nedladdningssidan](http://www.tableau.com/sv-se/products/server/download) och laddar ner 64-bitarsversionen av Tableau Server.
        - **Kopiera installationsprogrammet till VM**. Om du redan har en kopia av Tableau Server\-installationsprogrammet på din dator så kopierar du det till den disk som du lagt till i din VM. Skapa en mapp på din VM där du vill lägga installationsprogrammet. Ladda upp Tableau Server\-installationsfilen från din dator (till exempel, TableauServer-64bit-10.5.exe) till den virtuella datorn.
            
            **Obs!** Installera Tableau Server i katalogen /data på disken du lade till i [Självdriftsätt en enskild Tableau Server i Microsoft Azure](#Step3).
    - **Kopiera installationsprogrammet till VM**. Om du redan har en kopia av Tableau Server\-installationsprogrammet på din dator så kopierar du det till din VM. Skapa en mapp på din VM där du vill lägga installationsprogrammet. Ladda upp Tableau Server\-installationsfilen från din dator (till exempel, TableauServer-64bit-10.5.exe) till den virtuella datorn.
2. Kör Tableau Server\-installationsprogrammet på din VM för att starta serverinstallationsprocessen. Installationsprocessen fungerar på samma sätt som på vilken annan server som helst. Du hittar mer information i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm).

## Steg 5: Få åtkomst till din Azure VM från en fjärrwebbläsare

Se till att användare kan komma åt den virtuella Azure-datorn (VM) där du har installerat Tableau Server.

1. I Microsoft Azure-portalen navigerar du till **översiktssidan** i din virtuella dator. Notera den externa IP-adressen som är associerad med VM.
2. (valfritt) Om du vill ge din virtuella dator ett offentligt värdnamn klickar du på den offentliga IP-adressen.
3. På en annan dator (inte på den virtuella datorn) öppnar du en webbläsare.
4. I webbläsaren skriver du in IP-adressen eller DNS-namnet för den Tableau Server som du installerade på den virtuella datorn.
    
    Exempel:
    
    `http://13.64.47.61` eller `http://tableauonazure.westus.cloudapp.azure.com`
5. Om du inte kan ansluta till instansen, se [Felsöka Tableau Server på Microsoft Azure](https://help.tableau.com/current/server-linux/sv-se/ts_azure_troubleshooting.htm).

## Steg 6: Publicera data i Tableau Server på din Azure VM

När du har konfigurerat Tableau Server på en virtuell Azure-dator (VM) kan användare i din organisation publicera arbetsböcker och datakällor i Tableau Server på den virtuella datorn. Processen fungerar på samma sätt som den gör om Tableau Server finns installerat lokalt, förutom att användarna måste logga in på servern som körs på VM.

Innan du låter användare publicera bör du se till att varje användare har skapats med webbplatsrollen Publicerare i Tableau Server och att användarna har Publicera-behörigheter. Mer information finns i [Lägga till användare på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/users_add.htm).

För att publicera arbetsböcker och datakällor i Tableau Servermåste användarna logga in på servern med hjälp av IP-adressen (eller valfritt DNS-värdnamn) som du skapat för din virtuella dator (t.ex., `http://13.64.47.61` eller `http://tableauonazure.westus.cloudapp.azure.com`) och använda deras tilldelade användarnamn och lösenord. Mer information finns i [Så här publicerar du arbetsböcker på en Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/help.htm) i Tableau-dokumentationen.

## Steg 7: Hantera Tableau Server-licenser när du stänger av eller tar bort din Microsoft Azure VM

Se till att din virtuella Microsoft Azure-dator (VM) använder en statisk MAC-adress eller ett statiskt VM-ID. Om din Microsoft Azure VM inte använder en statisk MAC-adress eller ett statiskt VM-ID måste du avaktivera din Tableau Server-licens innan du stoppar instansen. Annars kan din Tableau Server bli olicensierad när du stänger av din Microsoft Azure VM, vilket kräver att du återaktiverar din licens när du startar om din VM. När du stoppar din VM med hjälp av Azure-portalen deallokeras dessutom resurserna och du slutar att debiteras avgifter, förutom för lagring. Om du stoppar din VM genom att stänga av operativsystemet kommer resurser inte att deallokeras av Azure, och du kommer att fortsätta debiteras avgifter.

När du tar bort en virtuell dator avallokeras alla dess resurser, inklusive extern lagring. Du kan ta bort din virtuella dator när du inte längre behöver den. Avaktivera alltid din Tableau Server\-licens innan du stänger av och tar bort din VM.

Gör följande innan du tar bort den virtuella datorn:

1. Logga in på den virtuella datorn.
2. Skapa en säkerhetskopia av Tableau Server och kopiera därefter `.tsbak`\-filen till en annan plats som att finnas tillgänglig efter att den virtuella datorn inte längre är tillgänglig. Du hittar mer information i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server-linux/sv-se/backup_restore.htm).
3. Använd kommandot [tsm licenses deactivate](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMDeactivate) för att inaktivera din Tableau Server\-produktnyckel. Du kan nu stänga av och ta bort din VM.