---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e79bf33f591bda1c5e14be9fa4ee11d55d7746008f3be2757d9c8daeead5f79f
title: "Hardwarewijzigingen aan RMT-server: PostgreSQL-database afstemmen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a95354e2dec77a95286ab994ab72e3dda1261e26f2a4dd4995b256f78bcb8cd
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hardwarewijzigingen aan RMT-server: PostgreSQL-database afstemmen

Soms moet u de hardware upgraden of wijzigen op de computer waarop RMT Server is geïnstalleerd. Wanneer u hardwarewijzigingen doorvoert, met name in het geheugen en de CPU, is het nuttig om de onderliggende PostgreSQL-database af te stemmen die met de RMT-server is geïnstalleerd.

Wanneer u RMTr Server installeert, configureert het installatieprogramma de PostgreSQL-database om het gebruik van de beschikbare hardware op de computer te optimaliseren. Voorbeelden van optimalisaties zijn het beheren van de buffer- en cachegrootte. Wanneer u de hardware op uw computer wijzigt, kan dit van invloed zijn op de prestaties.

Volg de volgende stappen om te zorgen dat de configuratie wordt bijgewerkt met de hardwarewijziging:

1. Maak verbinding met de RMT-server als gebruiker met volledige sudo-toegang.
2. Ga naar de directory ‘master’ en voer de volgende opdracht uit:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    U zou een bericht moeten zien dat aangeeft dat het configuratiebestand is bijgewerkt. Er wordt ook aangegeven dat de PostgreSQL-service opnieuw moet worden opgestart om de wijzigingen door te voeren. De updates van het configuratiebestand vereisen geen uitvaltijd van de server.
3. Start de PostgreSQL-database opnieuw. U kunt dit doen buiten werktijd wanneer de Resource Monitoring Tool niet in gebruik is.