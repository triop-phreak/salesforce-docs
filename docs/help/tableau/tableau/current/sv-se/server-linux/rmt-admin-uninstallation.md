---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f6a764e206e3d9437b0f749afeea30d3ec50e41e45c3cdd6f44208a117ef9e5
title: Avinstallation Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d43c259f9d5007b9f97753d283f8967d4d44651955b8a69002ca95c5bcca32b
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Avinstallation Resource Monitoring Tool

Resource Monitoring Tool har stöd för två huvudsakliga avinstallationsscenarier:

- **AvinstalleraResource Monitoring Tool:** Resource Monitoring Tool kan avinstalleras med kommandot `remove` som tar bort alla Tableau Resource Monitoring Tool\-tjänster från den dator som kommandot körs från. Det tar också bort data samt användarkonton och grupper för Resource Monitoring Tool, men bevarar konfigurationsfiler, loggar och säkerhetskopior genom att flytta dem till en tillfällig katalog i mappen `/opt/tableau/tabrmt/data`.
- **Ta bort Resource Monitoring Tool:** Om du vill ta bort Resource Monitoring Tool helt från en dator kan du använda ett skript från Tableau för att ta bort Resource Monitoring Tool och alla relaterade filer. _Skriptet tar bort alla data såväl som Resource Monitoring Tool\-komponenter. Det bör endast köras om du vet att du vill återställa datorn till det tillstånd den hade innan Tableau installerades._ Du kan behöva göra detta om teknisk support rekommenderar steget vid felsökning av ett installationsproblem. Ta bort Resource Monitoring Tool helt och hållet utan att först avinstallera någon version. Skriptet avinstallerar alla befintliga versioner som finns på datorn. Om du redan har avinstallerat den befintliga versionen och nu vill ta bort Tableau helt kan du hitta skriptet för att göra det, på en tillfällig plats.

## Avinstallera Resource Monitoring Tool med `remove`:

- För RHEL-liknande distributioner, bland annat CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- För Ubuntu-distributioner:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## Ta bort Resource Monitoring Tool med skriptet `tableau-rmt-obliterate`:

Om du stöter på problem när du avinstallerar med kommandot `remove` kan du använda obliterate-skriptet från Tableau för att ta bort alla installationsfiler från datorn. Som standard finns obliterate-skriptet i `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` på datorn med RMT-servern och i `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` på agentdatorerna.

Om du redan försökt avinstallera Resource Monitoring Tool med kommandot `remove` kopieras obliterate-skriptet automatiskt till:`/var/tmp/tableau-rmt-obliterate`

Informationen för att köra skriptet beskrivs nedan:

1. Kör följande kommando som rotanvändare på datorn med RMT-servern för att avinstallera RMT-servern helt:
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. Kör följande kommando som rotanvändare på alla agentdatorer för att avinstallera agenterna helt:
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

Du kan tvinga fram borttagning av alla filer, inklusive loggar och säkerhetskopior, med följande parametrar:

`-y`

Obligatoriskt.

Tar bort Resource Monitoring Tool från den här datorn. Måste anges tre gånger (`-y-y-y`) för att bekräfta.

`-m`

Krävs för att avinstallera RMT-servern.

Tar bort RMT-servern.

`-a`

Krävs för att avinstallera agenten.

Tar bort Resource Monitoring Tool\-agenten om den är installerad.

`-k`

Valfritt.

Kopierar inte säkerhetskopior till `logs-temp`\-katalogen.

`-g`

Valfritt.

Kopierar inte loggar till `logs-temp`\-katalogen.

## Vem kan göra detta?

För att kunna avinstallera Resource Monitoring Tool måste du ha följande:

- Administratörsbehörigheter på den dator du installerar Resource Monitoring Tool på.
- Administratörsroll på Tableau Server.
- Resource Monitoring Tool\-administratörskonto.