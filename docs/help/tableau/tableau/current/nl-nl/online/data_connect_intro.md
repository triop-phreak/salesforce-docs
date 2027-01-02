---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3f7bb883534c170768b8becd630afa2fed42bf2fc0c3b23ff068f5f68372c68
title: Data Connect voor data in privénetwerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/nl-nl/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 427e7e844c17756767a511ff4f1f1b1234ad2eec9f14f02ad786cfcd83a3b202
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data Connect voor data in privénetwerken

Vanaf september 2025 is Tableau Data Connect niet langer beschikbaar voor nieuwe implementaties. We raden bestaande klanten aan hun Data Connect-implementatie te migreren naar [Private Connect](https://help.tableau.com/current/online/nl-nl/private_connect_migrate_from_bridge.htm) of [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/data_fresh_sync_section.htm). Data Connect wordt in de toekomst buiten gebruik gesteld.

Data Connect is een betaalde abonnementsservice die beschikbaar is voor Tableau Cloud Enterprise- en Tableau+-klanten. Nadat u Data Connect hebt aangeschaft, kan de sitebeheerder de service configureren op de instellingenpagina van Tableau Cloud.

Tableau Bridge biedt een manier om toegang te krijgen tot privénetwerkdata die zich achter een bedrijfsfirewall bevindt of is vergrendeld in een virtuele privécloud. Nadat er een verbinding met Tableau Cloud tot stand is gebracht, vraagt Bridge uw lokale data op zodra er verzoeken binnenkomen en stuurt Bridge de privéresultaten terug naar Tableau Cloud.

Net als Tableau Bridge biedt Data Connect toegang tot privénetwerkdata, maar levert een op afstand beheerde, bewaakte en gestroomlijnde oplossing voor verbindingen met uw data op locatie.

![Verschillende componenten van de Data Connect-omgeving en de verantwoordelijkheid voor het beheer van deze componenten.](/tableau/current/nl-nl/online/nl-nl/Img/data_connect-security_656x447.png)

Data Connect werkt als een model met gedeelde verantwoordelijkheid. Met dit model levert u de rekenbronnen aan, die bestaan uit een Data Connect Kubernetes-cluster die in uw omgeving wordt gehost. Tableau is verantwoordelijk voor het beheer van de cluster. Tableau vermindert de overhead van het beheer door de Kubernetes-cluster op afstand te beheren, monitoren en onderhouden. Met de mogelijkheid om herstelacties uit te voeren om continue beschikbaarheid mogelijk te maken, elimineert Tableau de noodzaak om het verkeer en de verbindingsstatus te monitoren. Om de latentie te verminderen en de netwerkopstopping te verminderen, kunt u met Data Connect bovendien het datacenter en de randlocaties en -omgevingen bepalen die het beste voldoen aan uw prestatievereisten.

## Andere artikelen in deze sectie