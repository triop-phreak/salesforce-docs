---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 905aa159f036e3c76205bed813946f0317db684af4a80372c02f7d6888e82335
title: Felsöka avbrott i RMT Server-tjänsten
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea5f7e7773233513ea59a2c355756072b75cc544478fc1576fc8edfeb82acb53
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka avbrott i RMT Server-tjänsten

Du kan uppleva avbrott i tjänsten på grund av att RMT-servern stannar regelbundet. Detta beror mest troligt på att Resource Monitoring Tool har konfigurerats med tjänstekonton som inte överensstämmer med företagets interna IT-policyer. Många IT-avdelningar använder automationsverktyg som återkallar behörigheter för konton som inte anses överensstämma med standarderna och som orsakar avbrott i tjänster.

**Tillfällig lösning:** Starta om RMT-servern genom att köra `rmtadmin start -master`.

**Långsiktig lösning:** Du kan antingen konfigurera Resource Monitoring Tool att köras med ett konto som är kompatibelt med era interna styrningspolicyer (rekommenderas) eller samarbeta med IT-avdelningen för att få ett undantag från policyn.

## Vem kan göra detta?

Du måste vara både administratör på datorn och Resource Monitoring Tool\-administratör för att göra konfigurations- och databasändringar.