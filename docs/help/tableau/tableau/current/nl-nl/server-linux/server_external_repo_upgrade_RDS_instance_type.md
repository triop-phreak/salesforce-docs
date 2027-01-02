---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c54cff336d96deabbbf17d892dc6750e08d50d89a2a83b8c746e1e8341e633f
title: De RDS-instantie upgraden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 803455e05b63cae707352a88345c1329fc90a8c70faf41dad348cdf9cdbf8ea4
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De RDS-instantie upgraden

Als u merkt dat de huidige RDS-instantie die u gebruikt om de Tableau-opslagplaats te hosten een prestatieknelpunt vormt, kunt u uw RDS-instantie upgraden naar een groter formaat. In dit onderwerp worden de stappen beschreven die u kunt gebruiken om uw RDS-instantie te upgraden.

1. [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm).
2. Tableau Server stoppen:
    
    `tsm stop`
3. Nadat u hebt bevestigd dat de server is afgesloten, meldt u zich aan bij de AWS Management Console en opent u de Amazon RDS-console op
    
    https://console.aws.amazon.com/rds/.
4. Kies **Databases** in het navigatiedeelvenster en kies vervolgens de DB-instantie die u wilt wijzigen.
5. Kies **Bewerken**. De pagina DB-instantie wijzigen wordt weergegeven.
6. Wijzig uw RDS-instantie door de DB-instantieklasse in te stellen op de gewenste klasse.
7. Kiezen **Onmiddellijk toepassen** om ervoor te zorgen dat de wijzigingen meteen worden toegepast. Zie [Een DB-instantie wijzigen met behulp van de PostgreSQL-database-engine](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) (in het Engels) op de AWS-documentatiesite voor meer gedetailleerde informatie.
8. Controleer de status van de RDS-instantie in de AWS-console. Het kan even duren, maar wanneer de status Beschikbaar is, kunt u Tableau Server starten en de normale werkzaamheden hervatten:
    
    `tsm start`

## Wie kan dit doen?

Een Tableau Server-beheerder met toegang tot het Amazon RDS-account kan alle benodigde stappen uitvoeren om de Amazon RDS-instantie te upgraden.