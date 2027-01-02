---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a4052abb977ea15ce5369229c8ebc109c3adf39ef02036a1a1cfb4ef6e59959
title: Privéverbinding
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/private_connect.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d0ab13f7339b06f618dbfcdacc37ba828b335df81e919fdcf29de74a0311639
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Privéverbinding

Privéverbinding maakt gebruik van AWS PrivateLink om veilige, privé- en speciale verbindingen te bieden tussen uw netwerkomgevingen en Tableau Cloud. Aangezien het verkeer volledig via een privéadresruimte wordt gerouteerd, verloopt uw dataverkeer nooit via het openbare internet. Dankzij deze netwerkisolatie kunt u voldoen aan strikt beveiligingsbeleid en strikte nalevingsregels zoals AVG, HIPAA en CCPA.

## Uitgaande privéverbinding

Met Uitgaande privéverbinding kunnen gebruikers vanuit Tableau Cloud veilig verbinding maken met in de cloud gehoste dataproviders. Het beperkt het dataverkeer naar privénetwerken en kan de architectuur vereenvoudigen doordat andere tools zoals Tableau Bridge niet meer nodig zijn. Zodra de verbinding tot stand is gebracht, kunnen gebruikers gewoon een speciaal verbindingsadres gebruiken, precies zoals ze dat bij een standaard databaseverbinding zouden doen.

Zie [Uitgaande privéverbinding](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_overview.htm) voor meer informatie.

## Inkomende privéverbinding

Inkomende privéverbinding beveiligt het verkeer dat van het netwerk van uw organisatie naar Tableau Cloud loopt. Dit ondersteunt standaardinteracties via een privéverbinding, inclusief webbrowsertoegang, Tableau Desktop\-publicaties, Tableau Bridge-verbindingen en API-aanroepen. Hiermee worden uw analytische data, gebruikerssessies en inlogpagina's volledig geïsoleerd van het openbare web.

Zie [Inkomende privéverbinding](https://help.tableau.com/v0.0/online/nl-nl/private_connect_inbound.htm) voor meer informatie.

## Andere artikelen in deze sectie