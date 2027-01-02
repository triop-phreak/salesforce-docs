---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09947051060b7cf7e5b06326bbdc63886eaf7cce0d9e6d4c33aac0ffb5f1849b
title: Självdriftsätt Tableau Server på Google Cloud-plattformen i en distribuerad miljö
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d9435b64e2e4196fa8c14478f5285c7e371c88b352ee3e7be4fc95ad4545b09
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdriftsätt Tableau Server på Google Cloud-plattformen i en distribuerad miljö

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan köra Tableau Server på två virtuella datorer (VM) i en distribuerad miljö, även kallat ett kluster. Om du vill köra Tableau Server i en distribuerad miljö med hög tillgänglighet (HA) så behöver du starta tre eller flera virtuella Google Compute Engine-datorer (GCE) av samma typ och kapacitet och konfigurera dem som ytterligare noder. Det här scenariot förutsätter att du har tre virtuella Google Compute Engine-datorer med Tableau Server installerat på varje instans. En instans är konfigurerad som initial nod och de andra två instanserna är konfigurerade som ytterligare noder.

Använd följande steg för att installera och distribuera Tableau Server på ett kluster med tre virtuella Google Compute Engine-datorer i en högt tillgänglig och skalbar konfiguration.

## Steg 1: Skapa virtuellt privat moln (VPC) på Google Cloud-plattformen

Du måste ha ett befintligt virtuellt privat moln (VPC) i anpassat läge på Google Cloud-plattformen med ett privat och ett offentligt undernät över tre olika zoner. Information om hur du planerar och skapar ett VPC-nätverk i anpassat läge med anpassade undernät finns i [Använda VPC-nätverk](https://cloud.google.com/vpc/docs/using-vpc) på Google-webbsidan.

![Ett diagram över tre tillgänglighetszoner.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_gcp_three_zone.png)

## Steg 1: Skapa ett Google Cloud Platform HIPAA-justerat projekt

Se självstudien [Konfigurera ett HIPAA-justerat Google Cloud-projekt](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) och förlita dig på Cloud Healthcare Data Protection Toolkit. Den här arkitekturen hjälper dig att skapa en Google Cloud-baserad infrastruktur med några få steg genom att behandla konfigurationen som kod. Följande diagram illustrerar hur arkitekturen hjälper dig uppfylla bästa praxis för säkerhet och efterlevnad genom att använda sig av återanvändbara byggstenar: ett Google Cloud driftsättning Manager-konfigurationsskript och parameteriserade konfigurationsmallar.

![Ett diagram över tre tillgänglighetszoner.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_gcp_three_zone.png)

## Steg 2: Distribuera tre virtuella Google Compute Engine-datorer

Distribuera tre Google Compute Engine Virtual Machines (VM:er) av samma typ och kapacitet i det privata undernätet med varje VM i sin egen zon. Välj virtuella datorer som uppfyller [systemkraven](https://help.tableau.com/current/server-linux/sv-se/ts_gcp_virtual_machine_selection.htm) för Tableau Server. Du kommer att installera Tableau Server på var och en av de virtuella Google Compute Engine-datorerna och använda en nod som ursprunglig server och de andra två noderna som ytterligare servrar.

Mer information om att installera Tableau Server i en distribuerad Linux-miljö finns i [Distribuerade och högtillgängliga Tableau Server-installationer](https://help.tableau.com/current/server-linux/sv-se/distrib_ha.htm) och [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server-linux/sv-se/install_additional_nodes.htm).

![Ett arkitekturdiagram med tre primära zoner.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_gcp_three_zone_primary_worker.png)

## Steg 3: Skapa en belastningsutjämnare på Google Cloud-plattformen för Tableau Server-klustret

Läs igenom [Konfigurera en belastningsutjämnare](https://cloud.google.com/iap/docs/load-balancer-howto) på Google-webbplatsen och följ stegen där för att starta en belastningsutjämnare inom ditt virtuella privata moln (VPC) på Google Cloud-plattformen.

1. Skapa och starta antingen en internetriktad belastningsutjämnare eller en internt tillgänglig belastningsutjämnare:
    
    - Starta en offentlig, Internet-riktad belastningsutjämnare genom att följa stegen i [Konfigurera HTTP(S)-belastningsutjämning](https://cloud.google.com/compute/docs/load-balancing/http/) på Google-webbplatsen och välj de två offentliga undernäten. Se till att du konfigurerar belastningsutjämnaren med SSL som det förklaras i [SSL-certifikat](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) på Google-webbplatsen.
    - Starta en internt åtkomlig belastningsutjämnare genom att följa stegen i [Konfigurera intern belastningsutjämning](https://cloud.google.com/compute/docs/load-balancing/internal/) på Google-webbplatsen och välj de två privata undernäten.
2. Se till att brandväggsreglerna för ditt VPC-nätverk använder sig av är konfigurerade att endast tillåta åtkomst på port 80 eller 443 där källan begränsas till värdar eller intervall med värder som ska ha åtkomst till Tableau Server. Mer information om brandväggsregler finns i [Översikt över brandväggsregler](https://cloud.google.com/vpc/docs/firewalls) på Google-webbplatsen.
3. Ange ping-sökväg som /.
4. Välj Tableau Server\-instanserna och följ anvisningarna i [Skapa belastningsutjämning mellan regioner](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) på Google-webbplatsen så att belastningsutjämnaren kan balansera trafiken mellan instanserna i flera zoner.
5. Uppdatera Tableau Server för att använda belastningsutjämnaren. Mer information finns i [Lägga till en belastningsutjämnare](https://help.tableau.com/current/server-linux/sv-se/distrib_lb.htm) i Tableau Server-hjälpen.