---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc9ec244f1a9eef53adaa1e1af49ac20fb9df3fc8433e206813b4688fe96d24d
title: Avinstallation Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3b3e6390163cf0c639447c97617c5bf164f6c1aeea59ed92687f481f022ca44
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Avinstallation Resource Monitoring Tool

Installationsprogrammen för Resource Monitoring Tool inkluderar avinstallationsprogram. Om du är en Windows-användare bör du kunna köra avinstallation från **Lägg till/ta bort program**.

**Obs!** Om du stöter på problem när du försöker avinstallera Resource Monitoring Tool, gå till [Felsökning vid avinstallation av RMT](https://help.tableau.com/current/server/sv-se/rmt-troubleshoot-uninstall.htm).

Använd följande steg för att avinstallera Resource Monitoring Tool.

1. Ta bort följande program för att säkerställa att du får en ren avinstallation:
    
    Program installerade på RMT-servern:
    
    - Tableau Resource Monitoring Tool
    - Tableau Resource Monitoring Tool Erlang Configuration
    - Tableau Resource Monitoring Tool PostgreSQL Configuration
    - Tableau Resource Monitoring Tool Förutsättningar
    - Tableau Resource Monitoring Tool Konfiguration av Förutsättningar
    - Tableau Resource Monitoring Tool RabbitMQ Configuration
    
    Avinstallera Tableau Resource Monitoring Tool\-agenten på alla agentdatorer.
2. När du har avinstallerat alla program som listas ovan tar du bort Tableau Resource Monitoring Tool-katalogen på RMT-servern och agentdatorerna. Standardplatsen för datakatalogen är `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Obs!** Om du inte tar bort Tableau Resource Monitoring Tool-katalogen bevaras viss information, som konfigurationsinställningar, användarnamn och lösenord, och återanvänds om du gör en senare ominstallation av Resource Monitoring Tool.

## Vem kan göra detta?

För att kunna avinstallera Resource Monitoring Tool måste du ha följande:

- Administratörsbehörigheter på den dator du installerar Resource Monitoring Tool på.
- Administratörsroll på Tableau Server.
- Resource Monitoring Tool\-administratörskonto.