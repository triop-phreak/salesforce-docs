---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e491e07429113e2f9fe5cbdbd2b8f51ddbb956576eba649431540d99d92717e
title: Installera och konfigurera Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5682c3415e37dad0a1dd336948443272f378006bfb203dad0f3be033c03fc0ce
description: Install and configure Tableau Server, including the initial node setup.
---
[Hoppa till huvudinnehåll](#main-content)

# Installera och konfigurera Tableau Server

I avsnitten längst ned på den här sidan beskrivs hur du installerar och konfigurerar Tableau Server. Om du installerar en distribuerad driftsättning (kluster) använder du stegen i det här avsnittet för att installera den ursprungliga noden. Mer information om hur du installerar ytterligare noder finns i [Distribuerade och högtillgängliga Tableau Server-installationer](https://help.tableau.com/current/server-linux/sv-se/distrib_ha.htm).

När du har kört installationen måste du fortsätta installationen genom att aktivera en licens, registrera Tableau Server och konfigurera olika inställningar, inklusive autentisering.

## Andra installeringsmetoder

Det finns några alternativa metoder som du kan använda för att installera Tableau Server.

- En snabbstartsprocedur för att installera Tableau Server i en icke-produktionsmiljö finns i [Snabbinstallation](https://help.tableau.com/current/server-linux/sv-se/jumpstart.htm).
- Om du vill få en komplett beskrivning från start till slut av hur du driftsätter en företagsförberedd referensarkitektur med fyra noder i ett nivåindelat datacenter ska du läsa[guiden för företagsdriftsättning för Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/sv-se/edg_intro.htm).
- Om du installerar Tableau Server i en miljö utan anslutning till internet läser du [Installera Tableau Server i en frånkopplad miljö](https://help.tableau.com/current/server-linux/sv-se/install_air_gapped.htm).
- Du kan även installera Tableau Server på olika molnplattformar. Läs mer i [Installera Tableau Server lokalt i en offentlig molntjänst](https://help.tableau.com/current/server-linux/sv-se/ts_tableau_server_cloud_overview.htm).

## Validera driftsättningsplanen för servern

Innan du ger dig in på att installera en ny Tableau Server-driftsättning i organisationen bör du överväga alternativen noga. I de flesta organisationer är Tableau Cloud en mer tillförlitlig och kostnadseffektiv analyslösning jämfört med en lokal installation av Tableau Server. Om du vill veta mer om hur väl Tableau Cloud passar er organisation kan du läsa det här blogginlägget, [Should I move my analytics to the cloud?](https://www.tableau.com/sv-se/blog/should-i-move-my-analytics-cloud) (på engelska).

Kör du redan Tableau Server och vill migrera till Tableau Cloud? Se [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm).

## Innan du börjar

För att installera Tableau Server måste du ha en dator som uppfyller maskinvarukraven. Du får ett informationsmeddelande om datorn uppfyller minimikraven men inte de rekommenderade minimikraven. I det här fallet kan datorns maskinvara hantera en provinstallation av Tableau, men den räcker inte till för en produktionsmiljö. Mer information finns i [Innan du installerar …](https://help.tableau.com/current/server-linux/sv-se/requ.htm).

## Installationssteg

Följande steg beskriver hur du installerar Tableau Server på en enda dator. Följ stegen för att installera Tableau Server i en enda serverdistribution. Installera den ursprungliga noden i en Tableau Server-driftsättning med flera noder. Kör stegen i sekvens.

1. [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm)
2. [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm)
3. [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm)
4. [Lägg till ett administratörskonto](https://help.tableau.com/current/server-linux/sv-se/startup.htm)
5. [Validera installationen](https://help.tableau.com/current/server-linux/sv-se/validate_install_linux.htm)

## Andra artiklar i det här avsnittet