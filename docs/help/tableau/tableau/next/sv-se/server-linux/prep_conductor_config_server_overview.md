---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1106f649bf99aa508cbc574f8a4a47de3423a88da3e822844b4d85e2213df8f5
title: Aktivera och konfigurera Tableau Prep Conductor på Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1f5b70378413cc3cb7ac446fd19b816153999969f153f33e1f9f58be898dd29
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera och konfigurera Tableau Prep Conductor på Tableau Server

_Stöds i Tableau Server version 2019.1 och senare._

Tableau Prep Conductor licensieras genom Data Management eller på driftsättningsbasis, vilken är användar- eller kärnbaserad. En driftsättning inkluderar en licensierad Tableau Server-installation för produktionsmiljön och licensierade Tableau Server-installationer för användning utanför produktionsmiljön, som stödjer produktionsinstallationen. Mer information om driftsättning finns i [Tableau-driftsättningsguiden](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_welcome.htm).

Mer information om hur licensieringen för Tableau Prep Conductor fungerar finns i [Licens för Data Management](https://help.tableau.com/v0.0/server-linux/sv-se/dm_license.htm).

### Servertopologi

När du installerar Tableau Server och aktiverar Tableau Prep Conductor med produktnyckeln för Data Management så aktiveras Tableau Prep Conductor automatiskt som standard av installationsprogrammet.

För installationer på flera noder aktiveras som standard en instans av Tableau Prep Conductor på alla noder som har backgrounder installerad. I exemplet nedan aktiveras Tableau Prep Conductor på nod 2 och 3 där backgrounders också är aktiverade, men inte på nod 1, 4 och 5.

![Sidan Status för Tableau Server som visar att Tableau Prep Conductor är aktiverat på nod 2 och 3, där bakgrundsprocessorer också är aktiverade, men inte på nod 1, 4 och 5.](/tableau/next/sv-se/server-linux/sv-se/Img/prep_conductor_multinode.png)

Nedan följer en visuell representering av det arbetsflödet:

![Ett flödesschema som leder dig genom processen att installera och konfigurera en ny Tableau Server samt uppgradera en befintlig.](/tableau/next/sv-se/server-linux/sv-se/Img/prep_conductor_config_server_workflow.png)

## Nästa steg:

Nya Tableau Server-installationer: [Steg 1 (ny installation): Installera Tableau Server med Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/sv-se/prep_conductor_new_install.htm)

Befintliga Tableau Server-installationer: [Steg 1 (befintlig installation): Aktivera Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/sv-se/prep_conductor_add_to_existing_install.htm)

### Vem kan göra detta?

Serveradministratörer kan installera Tableau Server och aktivera Tableau Prep Conductor.

Inställningar på servernivå kan konfigureras av Tableau Server-administratörer och inställningar på platsnivå kan konfigureras av Tableau Server och platsadministratörer.

## Andra artiklar i det här avsnittet