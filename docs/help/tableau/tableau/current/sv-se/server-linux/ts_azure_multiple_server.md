---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64c86d3b73369fac7237e67a0930ba833510c45c6d77f85a7a68f87828f0470c
title: Självdriftsätt Tableau Server i Microsoft Azure i en distribuerad miljö
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf1a12c2fac506d09134a42366199217567a6c48f1fc4af5eb23632160e7e206
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdriftsätt Tableau Server i Microsoft Azure i en distribuerad miljö

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan köra Tableau Server på två virtuella datorer (VM) i en distribuerad miljö, även kallat ett kluster. Men om du vill köra Tableau Server i en mycket tillgänglig (HA) distribuerad miljö, måste du starta tre eller fler Microsoft Azure-virtuella datorer (VMS) av samma typ och kapacitet och konfigurera dem som arbetsnoder. Detta scenario förutsätter att du har tre Microsoft Azure virtuella datorer med Tableau Server installerat på varje instans. En instans är konfigurerad som primär nod och de andra två instanserna är konfigurerade som ytterligare noder.

Använd följande steg för att installera och driftsätta Tableau Server på ett kluster av tre Microsoft Azure virtuella datorer i en mycket tillgänglig och skalbar konfiguration.

## Steg 1: Skapa ett virtuellt Azure-nätverk (VNet)

Du måste ha ett befintligt virtuellt Azure-nätverk (VNet) med ett privat subnät som spänner över tre Tillgänglighetszoner. För information om hur du planerar och skapar ett VNet med offentliga och privata subnät, se [Azure Virtual Network](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), [Planera och designa virtuellt Azure-nätverk](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-vnet-plan-design-arm)och [Skapa ett virtuellt nätverk med flera subnät](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-create-vnet-arm-pportal) på Microsoft Azures webbplats.

## (Valfritt) Steg 2: Skapa en Azure Active Directory-tjänst för VNet

Följ stegen i [Aktivera Azure Active Directory domäntjänster med Azure-portalen](https://docs.microsoft.com/en-us/azure/active-directory-domain-services/active-directory-ds-getting-started), på Microsoft Azure webbplats, för att skapa en fullständigt hanterad Samba-baserad katalog i Microsoft Azure. När du skapar en katalog med Microsoft AD skapar Azure Active Directory-tjänsten två katalogservrar och DNS-servrar. Katalogservrarna skapas i olika subnät i ditt virtuella nätverk för redundans, så att din katalog förblir tillgänglig även om ett fel uppstår.

Använd det privata subnätet i Azure VNet för att skapa Microsoft AD så att du kan köra Tableau Server över Tillgänglighetszoner.

**Obs!** Om du vill använda SSL med din driftsättning använder du Microsoft Azure program-gateway istället för Microsoft Azure belastningsutjämnare.

![Ett diagram över en flerzonsdriftsättning för Tableau Server i Microsoft Azure.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_azure_three_zone_primary_worker.png)

## Steg 3: Distribuera tre virtuella Azure datorer

Distribuera tre virtuella Microsoft Azure-datorer över tre [Tillgänglighetszoner](https://docs.microsoft.com/en-us/azure/availability-zones/az-overview#regions-that-support-availability-zones). Var noga med att välja en region som stöder Tillgänglighetszoner. Välj en virtuell dator som uppfyller [systemkraven](https://help.tableau.com/current/server-linux/sv-se/ts_azure_virtual_machine_selection.htm) för Tableau Server. Du kommer att använda en nod som den initiala servern och två nya noder som ytterligare servrar. Alla instanser ska vara av samma typ och kapacitet.

När du har startat virtuella Microsoft Azure-datorer ska du ansluta till dem från en av de Remote Desktop Gateway-instanserna ((RDGW) genom att använda de inloggningsuppgifter som du dekrypterat för det lokala administratörskontot.

## Steg 4: Installera och konfigurera Tableau Server

Du installerar Tableau Server på de virtuella Microsoft Azure-datorer du startade i [Självdriftsätt Tableau Server i Microsoft Azure i en distribuerad miljö](#Step3) och konfigurerar instanserna som en initial server och resten som ytterligare servrar. Mer information om hur du installerar och konfigurerar Tableau Server på en initial server och på ytterligare servrar finns i [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server-linux/sv-se/install_additional_nodes.htm).

Använd en bastionvärd för att hantera åtkomst till virtuella datorer i det virtuella nätverket. Mer information finns i [Planera en bastionmiljö](https://docs.microsoft.com/en-us/microsoft-identity-manager/pam/planning-bastion-environment) på Microsoft Azure-webbplatsen.

## Steg 5: Skapa en Azure belastningsutjämnare för Tableau Server-kluster

Läs [Azure belastningsutjämnare-Översikt](https://docs.microsoft.com/en-us/azure/active-directory-domain-services/active-directory-ds-getting-started) på Microsoft Azure-webbplatsen och följ stegen för att starta en belastningsutjämnare i ditt virtuella Azure-nätverk (VNet).

1. Skapa och starta antingen en internetriktad belastningsutjämnare eller en internt tillgänglig belastningsutjämnare:
    
    - Om du vill starta en offentlig, internetvänd belastningsutjämnare följer du stegen i [Belastningsutjämning av virtuella datorer över tillgänglighetszoner med en Standard Load Balancer med Azure-portalen](https://docs.microsoft.com/en-us/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal) på Microsoft Azure-webbplatsen och väljer de två offentliga subnäten. Se till att du konfigurerar belastningsutjämnaren med SSL, som förklaras i [Konfigurera en program-gateway för SSL-avlastning genom att använda Azure-portalen](https://docs.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-portal) på Microsoft Azures webbplats.
    - Om du vill starta en intern belastningsutjämnare följer du stegen i [Skapa en intern belastningsutjämnare i Azure-portalen](https://docs.microsoft.com/en-us/azure/load-balancer/load-balancer-get-started-ilb-arm-portal) på Microsoft Azure-webbplatsen och väljer de två offentliga subnäten.
2. Se till att din säkerhetsgrupp är konfigurerad för att endast tillåta åtkomst på port 80 eller 443, med källan begränsad till värdar eller intervall av värdar som kommer att komma åt Tableau Server.
3. Ange ping-sökväg som /.
4. Välj Tableau Server-instanser och se till att **Aktivera CrossZone belastningsutjämning** är valt så att belastningsutjämnaren kan belasta-jämna ut trafiken över instanserna i flera tillgänglighetszoner.
5. Uppdatera Tableau Server för att använda belastningsutjämnaren. Mer information finns i [Lägga till en belastningsutjämnare](https://help.tableau.com/current/server-linux/sv-se/distrib_lb.htm) i Tableau Server-hjälpen.