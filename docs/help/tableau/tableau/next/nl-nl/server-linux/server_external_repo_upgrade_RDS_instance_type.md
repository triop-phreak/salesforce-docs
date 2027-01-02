---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d53e735cfb09530d75a91ffc4e8eafb62be777f1751cb198700f6817fb68b9d5
title: De RDS-instantie upgraden
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5790c3bec56bbfbd5e42a2710b33104baa15918dad31b9ad8da925538ea31cba
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De RDS-instantie upgraden

Als u merkt dat de huidige RDS-instantie die u gebruikt om de Tableau-opslagplaats te hosten een prestatieknelpunt vormt, kunt u uw RDS-instantie upgraden naar een groter formaat. In dit onderwerp worden de stappen beschreven die u kunt gebruiken om uw RDS-instantie te upgraden.

1. [Back-up maken van Tableau Server-data](https://help.tableau.com/v0.0/server-linux/nl-nl/db_backup.htm).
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