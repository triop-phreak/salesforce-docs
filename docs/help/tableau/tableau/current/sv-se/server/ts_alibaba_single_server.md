---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 052e0a2eb12a7a62749be191576cdf6f06b7595eb9baa3a78906cf3e6508432f
title: Självdriftsätt en enda Tableau Server på Alibaba Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08352b94d392179f5db9a59eb7d3de7c2b2a081c081d2dffd22c860dbf856809
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdriftsätt en enda Tableau Server på Alibaba Cloud

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan installera och köra Tableau Server på en instans för Alibaba Cloud elastisk compute-tjänst (ECS). Utför följande uppgifter för att installera och konfigurera Tableau Server på en ECS-instans.

## Steg 1: Skapa ett VPC

Skapa ett virtuellt privat moln (VPC) där du startar din ECS-instans och installerar Tableau Server. Du skapar även en virtuell växel (VSwitch) som underlättar kommunikationen mellan dina ECS-instanser.

1. Logga in på [Alibaba Cloud Console](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm).
2. På Alibaba Cloud-instrumentpanelen under **Nätverk** klickar du på **Virtuellt privat moln**.
3. Från listrutan med regioner väljer du den region du vill skapa resurser i.
4. Klicka på **Skapa VPC** i **VPC**\-konsolen.
5. På sidan **Skapa VPC** anger du följande:
    
    1. **Namn:** Ange ett namn (upp till 128 tecken) för din VPC.
    2. **IPv4 CIDR-block:** Välj ett privat IPv4 CIDR-intervall.
        
        **Obs!** IPv4 CIDR-blocket kan inte ändras efter att VPC har skapats.
    3. **Beskrivning:** Ange en beskrivning (upp till 256 tecken) för ditt VPC.
6. Under VSwitch anger du följande:
    
    1. **Namn:** Ange ett namn (upp till 128 tecken) för den virtuella växeln (VSwitch).
    2. **Zon:** Välj en tillgänglighetszon.
    3. **IPv4 CIDR-block**: Välj ett privat IPV4 CIDR-intervall.
    4. **Beskrivning:** Ange en beskrivning (upp till 256 tecken) för din VSwitch.
7. När du är klar granskar du valen och klickar på **OK**.

## Steg 2: Skapa en säkerhetsgrupp

Skapa en säkerhetsgrupp som ska användas med din ECS-instans. Säkerhetsgruppen är en virtuell brandvägg som tillåter eller nekar åtkomst från internet till din ECS-instans.

1. På Alibaba Cloud-instrumentpanelen under **Produkter och tjänster** klickar du på **Elastisk compute-tjänst**.
2. På sidan **Elastisk compute-tjänst** under Nätverk och säkerhet klickar du på **Säkerhetsgrupper**.
3. På sidan Säkerhetsgrupper klickar du på Skapa säkerhetsgrupp.
4. På sidan **Skapa säkerhetsgrupp** anger du följande:
    
    1. **Mall:** Välj Windows webbserver.
    2. **Säkerhetsgruppnamn** Ange ett namn (upp till 128 tecken) för din säkerhetsgrupp.
    3. **Beskrivning:** Ange en beskrivning (upp till 256 tecken) för din säkerhetsgrupp.
    4. **Nätverkstyp:** Välj VPC.
    5. **VPC:** Välj den VPC du skapade tidigare.
    6. **Tagg:** Ange ett nyckel/värde-par att tagga säkerhetsgruppen med för att tillåta enklare sökning/filtrering senare.
5. Klicka på **OK** och därefter i dialogrutan Anteckningar klickar du på Skapa regler nu.
6. För var och en av de portar som listas i Inkommande\-fliken klickar du på Ändra och därefter ändrar du IP-adressintervallet till att motsvara ditt nätverk i fältet Auktoriseringsobjekt för att endast tillåta trafik från ditt nätverk att ansluta till ECS-instansen.

## Steg 3: Skapa en ECS-instans

Skapa en ECS-instans där du installerar Tableau Server.

1. På Alibaba Cloud-instrumentpanelen under **Produkter och tjänster** klickar du på **Elastisk compute-tjänst**.
2. På sidan **Elastisk compute-tjänst** klickar du på **Instanser**.
3. På sidan **Instanser** klickar du på Skapa instans.
4. På sidan Elastisk compute-tjänst (ECS) klickar du på Anpassad.
5. I Faktureringsmetod klickar du på Prenumeration.
6. I Region väljer du region och tillgänglighetszon där du skapade din VPC.
7. I Instanstyp väljer du Aktuell generation, X86-arkitektur och därefter väljer du ecs.g5.4xlarge i instanslistan.
    
    **OBS!** Vissa instanstyper kanske inte finns tillgängliga i alla regioner.
8. I Bildväljer du Offentlig bild och i listan över operativsystem väljer du Windows Server och en av de versioner som stöds, till exempel 2012 R2 Datacenter Edition 64-bit English Edition.
9. I Lagring, under Systemdisk, väljer du SSD-molndisk och anger därefter storleken till 50 Gb.
10. Under Datadisk klickar du på Lägg till disk, väljer SSD-molndisk och anger därefter storleken till 100 Gb.
11. I Varaktighet väljer du den tid du vill hyra instansen och klickar därefter på Nästa: Nätverk.
12. I Nätverk väljer du den VPC och VSwitch du skapade tidigare.
13. I Säkerhetsgrupp, väljer du den säkerhetsgrupp du skapade tidigare.
14. Klicka på Nästa: Systemkonfigurationer och ange administratörens lösenord och instansens namn.
15. Klicka på Nästa: gruppering, ange eventuella taggar eller distributionsuppsättningar och klicka på Nästa: Förhandsgranskning.
16. Granska dina val, granska Tjänstvillkoren och klicka på **Skapa beställning**.

## Steg 4: Anslut till din ECS-instans

När du har skapat din ECS-instans måste du ansluta till den och förbereda den för att installera Tableau Server. Mer information om hur du ansluter till en ECS-instans finns i [Anslut till instanser](https://www.alibabacloud.com/help/doc-detail/71529.htm) på Alibabas webbplats.

1. På Alibaba Cloud-instrumentpanelen under **Produkter och tjänster** klickar du på **Elastisk compute-tjänst**.
2. På sidan **Elastisk compute-tjänst** klickar du på **Instanser**.
3. I listan med instanser väljer du din instans och klickar på **Anslut**.
4. Ange ditt VNC-lösenord vid uppmaning.
5. Ange inloggningsnamn och lösenord för Microsoft Windows och tryck sedan på Retur.

## Steg 5: Installera Tableau Server på din ECS-instans

Att installera Tableau Server på en ECS-instans liknar installationen på alla andra servrar.

1. Kopiera Tableau Server-installationsprogrammet till din VM genom att göra ett av följande:
    
    - **Ladda ner installationsprogrammet direkt**. När du är inloggad på din VM öppnar du en webbläsare, går till [Tableau Server-nedladdningssidan](http://www.tableau.com/sv-se/products/server/download) och laddar ner 64-bitarsversionen av Tableau Server.
        
        **OBS!** Standardkonfigurationen för förbättrad säkerhet på Windows Server dikterar att Internet Explorer alltid är angiven som Hög för Internetzonen och inte kan ändras för den zonen. När du går till offentliga webbplatser med Internet Explorer måste du därför lägga till de sidorna till listan med betrodda webbplatser.
    - **Kopiera installationsprogrammet till VM**. Om du redan har en kopia av Tableau Server\-installationsprogrammet på din dator så kopierar du det till din VM. Skapa en mapp på din VM där du vill lägga installationsprogrammet. Ladda upp Tableau Server\-installationsfilen från din dator (till exempel, TableauServer-64bit-10.5.exe) till den virtuella datorn.
2. Kör Tableau Server\-installationsprogrammet på din VM för att starta serverinstallationsprocessen. Installationsprocessen fungerar på samma sätt som på vilken annan server som helst. Du hittar mer information i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server/sv-se/install_config_top.htm).

## Steg 6: Öppna Tableau Server från en fjärrwebbläsare

Se till att användarna har åtkomst till den Alibaba Cloud ECS-instans där du har installerat Tableau Server.

1. I konsolen för Elastisk compute-tjänst klickar du på **Instanser**, markerar din instans i listan och söker sedan efter den externa IP-adressen.
2. På en annan dator (inte på instansen) öppnar du en webbläsare.
3. I webbläsaren skriver du in den externa IP-adressen för den Tableau Server du installerade på instansen. Till exempel `http://13.64.47.61`.
4. Logga in med de inloggningsuppgifter för administratörsanvändare som du skapade i slutet av installationsprocessen. När du loggat in ser du Tableau Server-innehållssidan.

## Steg 7: Publicera data till Tableau Server på din ECS-instans

När du har konfigurerat Tableau Server på en ECS-instans kan användare i din organisation publicera arbetsböcker och datakällor till servern. Processen fungerar på samma sätt som om den Tableau Server är installerad lokalt, förutom att användarna måste logga in på servern som körs på ECS-instansen.

Innan du låter användare publicera bör du se till att varje användare har skapats med webbplatsrollen Publicerare i Tableau Server och att användarna har Publicera-behörigheter. Mer information finns i [Lägga till användare på Tableau Server](https://help.tableau.com/current/server/sv-se/users_add.htm).

Om de vill publicera arbetsböcker och datakällor till Tableau Server så måste användare logga in på servern med molnserver-IP-adressen med de inloggningsuppgifter de tilldelats. Mer information finns i [Så här publicerar du arbetsböcker till en Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/help.htm).

## Steg 8: Hantera Tableau Server-licenser

Du behöver inte hantera din Tableau Server-licens om du stänger av din ECS-instans med Alibaba Cloud Console eller från själva instansen. När du [stoppar en instans](https://www.alibabacloud.com/help/doc-detail/25441.htm) som använder ECS-konsolen kan instansen fortfarande medföra avgifter.

När du tar bort en instans avallokeras alla dess resurser, inklusive extern lagring. Du kan ta bort din instans när du inte längre behöver den. Avaktivera alltid din Tableau Server\-licens innan du stänger av och tar bort instansen.

Gör följande innan du tar bort instansen:

1. Logga in på instansen.
2. Skapa en säkerhetskopia av Tableau Server och kopiera därefter `.tsbak`\-filen till en annan plats som [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm) som kommer att finnas tillgänglig efter att instansen inte längre är tillgänglig. Du hittar mer information i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server/sv-se/backup_restore.htm).
3. Använd kommandot [tsm licenses deactivate](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMDeactivate) för att inaktivera din Tableau Server\-produktnyckel. Du kan nu stänga av och ta bort din VM.