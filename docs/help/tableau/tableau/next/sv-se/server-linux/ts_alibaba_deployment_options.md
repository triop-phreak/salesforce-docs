---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d07c884746dc28dd9730dc7846826a33c19f33526d69310aa9c08f931b3659f8
title: Driftsättningsalternativ för Tableau Server på Alibaba Cloud
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f45ad13c1e027b820814940495e0e73d5f05e4c5ff4fac364adff76b1a50186d
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Driftsättningsalternativ för Tableau Server på Alibaba Cloud

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan driftsätta Tableau Server på en Alibaba Cloud Elastic Compute Service (ECS)-instans. En Tableau Server driftsättning på Alibaba Cloud stöder följande::

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Alibaba Cloud ECS självdriftsättning</th></tr><tr><td>Produktionsklar</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Uppgradera Tableau utan att byta ut instansen</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Installera på Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Installera i Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Uppskalning</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Utskalning (lägg till noder)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>Active Directory-stöd</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr><tr><td>BYOL-licens</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td></tr></tbody></table>

Alternativet självdriftsättning beskrivs mer utförligt nedan:

- **Självdriftsätt Alibaba ECS (Elastic Compute Service)-instansen** - Ger den största flexibiliteten och alternativen för att anpassa Tableau Server till din miljö.
    
    Självdriftsättning av Tableau Server på en ECS-instans rekommenderas för utvecklings-, test- och produktionsmiljöer som börjar på en enkel nivå men som kan behöva skalas upp senare.
    
    Mer information om självdriftsättning finns på [Självdriftsätt en enskild Tableau Server på Alibaba Cloud](https://help.tableau.com/v0.0/server-linux/sv-se/ts_alibaba_single_server.htm). Mer information om distribution i en distribuerad miljö finns i [Självdriftsättning av Tableau Server på Alibaba Cloud i en distribuerad miljö](https://help.tableau.com/v0.0/server-linux/sv-se/ts_alibaba_multiple_server.htm).

Mer information om licensieringsalternativ för Tableau Server finns i [Licensieringsöversikt](https://help.tableau.com/v0.0/server-linux/sv-se/license_server_overview.htm).