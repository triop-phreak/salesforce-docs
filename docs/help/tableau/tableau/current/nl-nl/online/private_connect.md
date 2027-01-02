---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d3f65eb1d87347f69b2cc6e40b92aeb1b75da28eb1ddd2da88095016515f05b
title: Privéverbinding
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b6753e435d7ccd9cacf4cefd64160e00d6517e99b09b33815a111d39ef5f6a0
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Privéverbinding

Privéverbinding maakt gebruik van AWS PrivateLink om veilige, privé- en speciale verbindingen te bieden tussen uw netwerkomgevingen en Tableau Cloud. Aangezien het verkeer volledig via een privéadresruimte wordt gerouteerd, verloopt uw dataverkeer nooit via het openbare internet. Dankzij deze netwerkisolatie kunt u voldoen aan strikt beveiligingsbeleid en strikte nalevingsregels zoals AVG, HIPAA en CCPA.

## Uitgaande privéverbinding

Met Uitgaande privéverbinding kunnen gebruikers vanuit Tableau Cloud veilig verbinding maken met in de cloud gehoste dataproviders. Het beperkt het dataverkeer naar privénetwerken en kan de architectuur vereenvoudigen doordat andere tools zoals Tableau Bridge niet meer nodig zijn. Zodra de verbinding tot stand is gebracht, kunnen gebruikers gewoon een speciaal verbindingsadres gebruiken, precies zoals ze dat bij een standaard databaseverbinding zouden doen.

Zie [Uitgaande privéverbinding](https://help.tableau.com/current/online/nl-nl/private_connect_setup_overview.htm) voor meer informatie.

## Inkomende privéverbinding

Inkomende privéverbinding beveiligt het verkeer dat van het netwerk van uw organisatie naar Tableau Cloud loopt. Dit ondersteunt standaardinteracties via een privéverbinding, inclusief webbrowsertoegang, Tableau Desktop\-publicaties, Tableau Bridge-verbindingen en API-aanroepen. Hiermee worden uw analytische data, gebruikerssessies en inlogpagina's volledig geïsoleerd van het openbare web.

Zie [Inkomende privéverbinding](https://help.tableau.com/current/online/nl-nl/private_connect_inbound.htm) voor meer informatie.

## Andere artikelen in deze sectie