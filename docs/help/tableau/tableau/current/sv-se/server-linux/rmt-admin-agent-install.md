---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07276a53ca2b5ee6e3be927e88fc54bad49602ed486c08bd9265964d9c397ee5
title: Installera agenten med hjälp av webbgränssnittet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4040c477ad0a2ac2b6e432aaae5c4aec3cbba0156097cc83dd7d020ef2ca0e44
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Installera agenten med hjälp av webbgränssnittet

Agenten är en lätt process som förbrukar minimala serverresurser och skickar data till Resource Monitoring Tool Server (RMT-server). Installera Resource Monitoring Tool agenten på var och en av dina Tableau-servernoder. Om du vill installera och registrera en agent hämtar du konfigurationsstartfilen för agenten och sparar den på en plats som är tillgänglig från Resource Monitoring Tool agentnoderna.

Installation via webbgränssnittet stöds för närvarande endast för Windows-installationer. Gå till [Installera Agent med kommandoraden](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-agent-install-cli.htm) om du vill installera på Linux.

**Obs!** Från och med version 2026.3.4 har installationsarbetsflödet ändrats något på grund av en uppdatering av installationsprogrammet för Windows.

## Innan du installerar

- Hämta startfilen. **Startfiler är endast giltiga i 24 timmar efter de laddas ner. Du måste återskapa startfilen om den du använder är mer än 24 timmar gammal.**
- Agentregistreringen måste kommunicera både via en https-slutpunkt och RabbitMQ för att slutföras. Se till att både port 443 och 5672 är öppna för denna kommunikation.

## Steg för att ladda ner startfilen för agenten

Gör följande om du inte har laddat ner startfilen från RMT-servern ännu.

1. Använd webbgränssnittet (_https://<hostname>_) på RMT-servern och välj EnvironmentsfrånAdmin-menyn.
2. Startfilen kan laddas ner direkt från fliken miljööversikt på hemsidan.
    
    **Obs!** Om du inte skapade en miljö när du installerade RMT-servern följer du steg 12–15 som beskrivs i ämnet [Installera RMT-servern med webbgränssnittet](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-master-install.htm).
3. Spara startkonfigurationsfilen på en plats som är tillgänglig från Tableau Server-noderna där du kommer att installera Resource Monitoring Tool\-agenten.

## Steg för att installera agenten

Installation via webbgränssnitt stöds för närvarande endast för [Windows-installationer](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-agent-install.htm#steps-to-install-agent). Gå till [Installera Agent med kommandoraden](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-agent-install-cli.htm) om du vill installera på Linux.

## Vem kan göra detta?

För att kunna installera Resource Monitoring Tool måste du ha följande:

- Administratörsbehörigheter på den dator du installerar Resource Monitoring Tool på.
- Administratörsroll på Tableau Server.

## Nästa steg

[Resource Monitoring Tool Serverkonfiguration](https://help.tableau.com/current/server-linux/sv-se/rmt-config-configGui.htm#post-install-config)