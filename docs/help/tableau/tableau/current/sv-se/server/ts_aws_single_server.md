---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20052beb2f9dcea73a05027ef8fbcb0e6a8e64d55804126f2adb58295a5112d3
title: Självdriftsätta en enskild Tableau Server på AWS
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_aws_single_server.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_aws_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deb88ee06cca554909126862b54cd87eb3dc53022f6f6c32f71a8e869047e630
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdriftsätta en enskild Tableau Server på AWS

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

För största möjliga flexibilitet inom säkerhet, skalning och kapacitet kan du utföra en självdistribution av Tableau Server på AWS. Det finns många fördelar med att skapa en molnbaserad lösning jämfört med en lokal installation. Den totala ägandekostnaden för att skapa en Tableau Server-lösning i molnet är normalt sett mycket lägre än en liknande lokal lösning eftersom du inte behöver köpa all dyr maskinvara. Dessutom kan molnet ge bättre drifttid, tillförlitlighet och feltolerans, särskilt om du distribuerar din lösning över olika regioner och tillgänglighetszoner.

När du distribuerar Tableau Server i ett kluster i AWS rekommenderar vi att du använder Amazon Elastic Block Store (EBS)-volymer med Amazon EC2. EBS ger beständiga lagringsvolymer på blocknivå för användning med Amazon EC2-instanser. Du bör bifoga en separat EBS General Purpose (SSD) -volym med en volymstorlek på minst 100 GB för att ge utrymme för installation av Tableau Server. Denna volymstorlek stöder en basprestanda på 300 in-/utmatningsoperationer per sekund (IOPS) med möjlighet att explodera ända upp till 3 000 IOPS. Mer information finns i [SSD-volymer för allmänt bruk (gp2)](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EBSVolumeTypes.html#EBSVolumeTypes_gp2) i _Amazon EC2-användarguiden för Windows-instanser_ på AWS-webbplatsen.

För tunga arbetsbelastningar där lagringsdelsystemet måste ange ett absolut minsta antal IOPS för prestanda så kan du antingen skapa en större EBS-volym (SSD) för allmänt bruk för att komma upp i 10 000 IOPS med kvoten 3 IOPS per Gb, eller använda en EBS-etablerad IOPS-volym (SSD) med den IOPS du behöver. Hur som helst rekommenderar vi att du använder EBS-optimerade instanser om du planerar att köra tunga extrakt och utföra mycket databearbetning. Mer information om Tableau Server-prestanda finns i [Prestandaöversikt för Tableau Server](https://help.tableau.com/current/server/sv-se/perf.htm).

Utför följande uppgifter för att installera och konfigurera Tableau Server i AWS-molnet.

## Steg 1: Skapa ett virtuellt privat moln (VPC)

Ditt första steg är att skapa ett virtuellt privat moln (VPC) och lägga till ett [Elastiskt nätverksgränssnitt för Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) i syfte att tillhandahålla en statisk MAC-adress för din Amazon EC2 instans.

1. Logga in på AWS och navigera sedan till [Amazon VPC-konsolen](https://console.aws.amazon.com/vpc/) (https://console.aws.amazon.com/vpc/)
2. Använd regionväljaren för att välja den plats där dina andra AWS-resurser finns. Ofta är detta den region som ligger närmast dig.
3. Under **Resurser** klickar du på **Starta VPC-guiden**. För **Steg 1: Välj en VPC-konfigurationsskärm** klickar du på **VPC med ett enskilt offentligt undernät** och klickar sedan på **Välj**.
4. På **Steg 2: VPC med ett enskilt offentligt undernät** ger du din VPC ett namn och klickar sedan på **Skapa VPC**. Du kan lämna alla andra inställningar på deras standardvärden.

## Steg 2: Konfigurera nätverk och säkerhet

För att tillåta inkommande trafik att nå din VPC bör du begränsa trafiken till tre standardportar (HTTP, HTTPS och RDP). Mer information finns i Rekommenderade ACL-nätverksregler för din VPC i Amazon Virtual Private Cloud User Guide på AWS-webbplatsen.

1. Gå till [Amazon EC2-konsolen](https://console.aws.amazon.com/ec2/) (https://console.aws.amazon.com/ec2/).
2. Använd regionväljaren för att välja den plats där du skapade din VPC.
3. I navigeringsrutan klickar du på **Säkerhetsgrupper och** sedan på **Skapa säkerhetsgrupp**.
4. På skärmen **Skapa säkerhetsgrupp** anger du ett namn för din säkerhetsgrupp i fältet **Namn för säkerhetsgrupp**.
5. I fältet **Beskrivning** anger du en beskrivning för säkerhetsgruppen.
6. I fältet **VPC** väljer du din VPC i listan.
7. Klicka på fliken **Ingående**, klicka på **Lägg till regel**, innan du i listan **Typ** väljer **HTTP (80)** och i kolumnen **Källa** väljer **Mitt IP** för respektive regel. Det här begränsar inkommande trafik till din dator. Om du i stället vill ange ett IP-adressintervall väljer du **Anpassat** och anger därefter intervallet i CIDR-notering.
    
    Mer information finns i [Lägga till regler till en säkerhetsgrupp](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule) i _Amazon EC2 användarguide för Windows-instanser_ på AWS-webbplatsen.
    
    **Obs!** Denna port krävs för att ta emot inkommande okrypterad webbtrafik.
8. Klicka på **Lägg till regel** i listan **Typ**, välj **HTTPS (443)** och i kolumnen **Källa** väljer du **Min IP** för varje regel. Det här begränsar inkommande trafik till din dator. Om du i stället vill ange ett IP-adressintervall väljer du **Anpassat** och anger därefter intervallet i CIDR-notering.
    
    Mer information finns i [Lägga till regler till en säkerhetsgrupp](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule) i _Amazon EC2 användarguide för Windows-instanser_ på AWS-webbplatsen.
    
    **Obs!** Denna port krävs för att ta emot krypterad webbtrafik.
9. Klicka på **Lägg till regel** i listan **Typ**, välj **RDP (3389)** och i kolumnen **Källa** väljer du **Min IP** för varje regel. Det här begränsar inkommande trafik till din dator. Om du i stället vill ange ett IP-adressintervall väljer du **Anpassat** och anger därefter intervallet i CIDR-notering.
    
    Mer information finns i [Lägga till regler till en säkerhetsgrupp](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule) i _Amazon EC2 användarguide för Windows-instanser_ på AWS-webbplatsen.
    
    **Obs!** Denna port krävs för att acceptera begäran om fjärrskrivbordsprotokoll (RDP) så att du kan ansluta till EC2-instansen.
10. Klicka på **Skapa**.

## Steg 3: Köra en Amazon EC2-instans

När du har skapat din VPC, kan du starta en Amazon EC2-instans i den.

Mer information om hur du startar och ansluter till en Windows-instans finns i [Komma igång med Amazon EC2 Windows-instanser](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EC2Win_GetStarted.html) i _Amazon EC2-användarguide för Windows-instanser_ på AWS-webbplatsen.

1. Gå till [Amazon EC2-konsolen](https://console.aws.amazon.com/ec2/) (https://console.aws.amazon.com/ec2/).
2. Använd regionväljaren för att välja den plats där du skapade din VPC.
3. Under **Skapa instans** klickar du på **Kör instans**.
4. Välj en Amazon-datorbild (Amazon Machine Image, AMI) som uppfyller [systemkraven](https://help.tableau.com/current/server/sv-se/ts_aws_virtual_machine_selection.htm) för Tableau Server.
5. På skärmen **Steg 2: Välj Instanstyp** väljer du den instansstorlek du vill ha (till exempel m4.2xlarge).
    
    **Obs!** För Tableau Server v10 på en 64-bitars virtuell dator behöver du minst 4 fysiska kärnor. På AWS innebär detta 8 vCPU:er. För mer information, se [Amazon EC2-instanstyper](https://aws.amazon.com/ec2/instance-types/) på AWS webbplats.
6. Klicka på **Nästa: Konfigurera instansdetaljer**.
7. På skärmen **Steg 3: Konfigurera instansdetaljer** väljer du din VPC i listan **Nätverk**.
8. Klicka igenom stegen i guiden tills du kommer till **steg 6: Konfigurera säkerhetsgrupp**.
9. På skärmen **Steg 6: Konfigurera säkerhetsgrupp** klickar du på **Välj en befintlig säkerhetsgrupp** och väljer sedan den säkerhetsgrupp som du skapade tidigare.
10. Klicka på **Granska och kör**, granska din konfiguration och klicka sedan på **Kör**.
11. När du blir tillfrågad, skapa ett nytt nyckelpar, ladda ner det som en .pem-fil och förvara det på en säker plats. Du behöver nyckelparet för att skapa ett lösenord som du kan använda för att logga in på Amazon EC2-instansen.
12. När du är klar med att skapa och ladda ner ditt nyckelpar klickar du på **Kör instanser**.
13. Klicka på **Visa instanser** och hitta din instans i listan.
14. Kopiera instans-ID. Du behöver detta i nästa steg.

## Steg 4: Skapa en elastisk IP-adress för VPC:n

När du har startat din Amazon EC2-instans kan du skapa och tilldela en statisk offentlig IP-adress till din VPC.

1. Gå till [Amazon VPC-konsolen](https://console.aws.amazon.com/vpc/) (https://console.aws.amazon.com/vpc/).
2. Använd regionväljaren för att välja den plats där du skapade din VPC.
3. Klicka på **Elastiska IP-adresser** i navigeringsrutan.
4. Klicka på **Tilldela ny adress** och klicka sedan på **Tilldela**.
5. Klicka på Elastisk IP-adress i dialogrutan **Begäran om ny adress**.
6. Klicka på **Koppla adress** i menyn **Åtgärd**.
7. I **Resurstyp** väljer du **Instans**.
8. I listan med **instanser** väljer du din instans och klickar på **Anslut**.
9. Kopiera den nya privata IP-adressen. Du behöver den senare.

## Steg 5: Logga in på Amazon EC2

För att köra Tableau Server på AWS installerar du det på den/de Amazon EC2-instans(er) som du just har konfigurerat. Till att börja med loggar du in på Amazon EC2-instansen där du vill installera Tableau Server.

Använd Remote Desktop Protocol (RDP) från en dator som kör Microsoft Windows för att ansluta till din Amazon EC2-instans som kör Microsoft Windows. Om du ansluter från en dator som kör Linux kan du använda [rdesktop](http://www.rdesktop.org/) för att ansluta till din Amazon EC2-instans som kör Microsoft Windows. Mer information finns i [Ansluta till din Windows-instans](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/connecting_to_windows_instance.html) i _Amazon EC2-användarguiden för Windows-instanser_ på AWS-webbplatsen.

1. Gå till [Amazon EC2-konsolen](https://console.aws.amazon.com/ec2/) (https://console.aws.amazon.com/ec2/).
2. Använd regionväljaren för att välja den plats där du körde din instans.
3. Klicka på **Instanser** på EC2-kontrollpanelen.
4. Markera kryssrutan bredvid din instans och klicka sedan på **Anslut** i menyn **Åtgärder**.
5. I dialogrutan **Anslut till din instans** klickar du på **Hämta fjärrskrivbordsfil** för att skapa en .rdp-fil som är konfigurerad att ansluta till instansen. .rdp-filen är konfigurerad för att ansluta till den offentliga IP-adress för din VPC som du angav i den elastiska IP-adress som du skapade.
6. Klicka på **Hämta lösenord** och välj sedan .pem-filen för nyckelparet som du skapade tidigare. Detta fyller i den privata nyckeln från ditt nyckelpar.
7. Klicka på **Dekryptera lösenord**. När lösenordet visas, anteckna då den offentliga DNS-adressen, användarnamnet (t.ex. Administratör) och lösenordet.
8. Dubbelklicka på .rdp-filen som du laddade ner tidigare.
9. Klicka på **Anslut**. (Du kan ignorera meddelanden som indikerar att utgivaren är okänd.)
10. Ange det användarnamn och lösenord som du registrerade för några steg sedan och klicka sedan på **OK**.
11. Du kan tryggt ignorera alla varningar om att utgivaren av fjärranslutningen är okänd. Klicka på **Ja** för att ansluta.

## Steg 6: Installera Tableau Server

Nu när du är inloggad på din EC2-instans så kan du installera Tableau Server. Installationsstegen på en EC2-instans är samma som de är för vilken annan dator som helst. För instruktioner, se [Installera och konfigurera](https://help.tableau.com/current/server/sv-se/install.htm).

När du har installerat Tableau Server, skapat ett Tableau Server-administratörskonto och loggat in, kan du [lägga till användare](https://help.tableau.com/current/server/sv-se/users_add.htm).

Om du vill köra ett Tableau Server-kluster, installera då ytterligare Tableau-servrar i ytterligare Amazon EC2-instanser. För mer information, se [Självdriftsätta Tableau Server på AWS i en distribuerad miljö](https://help.tableau.com/current/server/sv-se/ts_aws_multiple_server.htm).