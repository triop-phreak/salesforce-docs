---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18d4f60746dfe7d57970a914f8a9e5754218e55d6d948be4d30d318a7984ea7e
title: Uppgradera RDS-instansen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 583ea7e072b2b1acd05fe48848686430f6277e25191dfb301a9484f5db9f9292
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradera RDS-instansen

Om du tycker att den aktuella RDS-instansen du använder för Tableau-lagringsplatsen sinkar prestanda, kan du uppgradera RDS-instansen till en större storlek. I det här avsnittet beskrivs stegen du kan ta för att uppgradera RDS-instansen.

1. [Säkerhetskopiera Tableau Server-data](https://help.tableau.com/current/server-linux/sv-se/db_backup.htm).
2. Stoppa Tableau Server:
    
    `tsm stop`
3. När du har bekräftat att servern har stängts av loggar du in på AWS Management Console och öppnar Amazon RDS-konsolen på
    
    https://console.aws.amazon.com/rds/.
4. I navigeringsrutan väljer du **Databaser** och sedan den DB-instans som du vill ändra.
5. Välj **Ändra**. Sidan Ändra DB-instans visas.
6. Ändra RDS-instansen genom att ställa in DB-instansen på den klass du vill ha.
7. Välj **Tillämpa omedelbart** för att säkerställa att ändringarna tillämpas direkt. Mer information finns i [Modifying a DB Instance Running the PostgreSQL Database Engine](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) på AWS webbplats med dokumentation.
8. Övervaka statusen för RDS-instansen i AWS-konsolen. Det kan ta en stund, men när statusen är Tillgänglig kan du starta Tableau Server och återuppta den normala driften:
    
    `tsm start`

## Vem kan göra detta?

Tableau-serveradministratörer som har åtkomst till Amazon RDS-kontot kan utföra alla steg som krävs för att uppgradera Amazon RDS-instansen.