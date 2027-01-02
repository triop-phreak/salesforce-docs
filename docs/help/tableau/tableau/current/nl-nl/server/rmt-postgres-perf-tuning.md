---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 960cad52470acab60c3a64d13e238dbc5f8eb0bcd78e29191ee89c62017e2594
title: "Hardwarewijzigingen aan RMT-server: PostgreSQL-database afstemmen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e99d754b9c2ac7f005aef1ee47037b205842a6b00f7ee0380ebd3139bffc4fd7
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hardwarewijzigingen aan RMT-server: PostgreSQL-database afstemmen

Soms moet u de hardware upgraden of wijzigen op de computer waarop RMT Server is geïnstalleerd. Wanneer u hardwarewijzigingen doorvoert, met name in het geheugen en de CPU, is het nuttig om de onderliggende PostgreSQL-database af te stemmen die met de RMT-server is geïnstalleerd.

Wanneer u RMTr Server installeert, configureert het installatieprogramma de PostgreSQL-database om het gebruik van de beschikbare hardware op de computer te optimaliseren. Voorbeelden van optimalisaties zijn het beheren van de buffer- en cachegrootte. Wanneer u de hardware op uw computer wijzigt, kan dit van invloed zijn op de prestaties.

Volg de volgende stappen om te zorgen dat de configuratie wordt bijgewerkt met de hardwarewijziging:

1. Open de PowerShell-opdrachtprompt. Voer als beheerder uit.
2. Ga naar de map met vereisten onder Tableau Resource Monitoring Tool. Standaard bevindt deze zich op: _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Voer de volgende opdracht uit:
    
    `.\tunePostgres.psl`
    
    U zou een bericht moeten zien dat aangeeft dat het configuratiebestand is bijgewerkt. Er wordt ook aangegeven dat de PostgreSQL-service opnieuw moet worden opgestart om de wijzigingen door te voeren. De updates van het configuratiebestand vereisen geen uitvaltijd van de server.
4. Start de PostgreSQL-database opnieuw. U kunt dit doen buiten werktijd wanneer de Resource Monitoring Tool niet in gebruik is.