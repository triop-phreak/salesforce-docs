---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a84fb57d935c0bb711ddb5dae9b014060ac7d4a4192c514cf21f5fa1345f9fb8
title: Hardware Changes to RMT Server - Tuning PostgreSQL Database
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/en-gb/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 621ace1c32cce769f7d8c4555fbde21acb613f7cc245868ff627d3d97210ff03
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Hardware Changes to RMT Server - Tuning PostgreSQL Database

Sometimes you may need to upgrade or change hardware on the machine where RMT Server is installed. Whenever you make any hardware changes, specifically to memory and CPU, it would be beneficial to tune the underlying PostgreSQL database that is installed with the RMT Server.

When you install RMT Server, the setup program configures the PostgreSQL database to optimise the use of available hardware on the machine. Example optimisations include managing the buffer and cache size. When you change the hardware on your machine, it may affect the performance.

Use the following steps to make sure the configuration is updated to reflect the change in hardware:

1. Open PowerShell command prompt. Run as an administrator.
2. Navigate to the prerequisites directory under Tableau Resource Monitoring Tool. By default it is located at: _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Run the following command:
    
    `.\tunePostgres.psl`
    
    You should see a message that indicates that the configuration file has been updated. It will also state that a restart of the PostgreSQL service is required for the changes to take effect. The updates to the configuration file does not require downtime of the server.
4. Restart the PostgreSQL database. You can do this outside of working hours when the Resource Monitoring Tool is not in use.