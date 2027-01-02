---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa0560e970f808a4c387692e75d8a48cb7ac409717a4db63b81c9ac24b9dd247
title: Hoe wederkerige SSL-verificatie werkt
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e607a35e94b8780ccdc633ecdc2e9c3f943edbd441238396d98d7e86b604c74
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hoe wederkerige SSL-verificatie werkt

Wederkerige (of tweerichtings-) SSL-verificatie biedt een combinatie van een gecodeerde datastroom, wederkerige verificatie van zowel server als client en het gemak van directe toegang. Om wederkerige SSL te gebruiken met Tableau Server, hebt u het volgende nodig:

- Externe SSL geconfigureerd op Tableau Server.
- Een vertrouwd, door een CA uitgegeven SSL-certificaat voor Tableau Server. Het bestand is een aaneenschakeling van CA-certificaatbestanden. Een ’CA’is een _certificaatautoriteit_ die certificaten uitgeeft aan de clientcomputers die verbinding maken met Tableau Server. Door het uploaden van het CA-certificaatbestand wordt een vertrouwensrelatie tot stand gebracht. Hierdoor kan Tableau Server de afzonderlijke certificaten verifiëren die door de clientcomputers worden gepresenteerd.
- Een certificaat op elke client waarmee verbinding wordt gemaakt met Tableau Server.
- Een Tableau Server die is geconfigureerd om wederkerige SSL te gebruiken.

Tableau Server en de cliënt verifiëren dat de ander een geldig certificaat heeft, en Tableau Server verifieert de gebruiker op basis van de gebruikersnaam in het clientcertificaat.

De onderstaande afbeelding toont wat meer details over de volgorde van gebeurtenissen die plaatsvinden bij wederkerige SSL.

![Een diagram dat het communicatieproces tussen een Tableau Server-gebruiker en Tableau Server weergeeft.](/tableau/next/nl-nl/server-linux/nl-nl/Img/ssl_mutual02.png)

1. De gebruiker gaat naar Tableau Server.
2. Tableau Server stuurt diens SSL-certificaat naar de clientcomputer.
3. De clientcomputer verifieert het Tableau Server\-certificaat.
4. De clientcomputer stuurt diens certificaat naar Tableau Server.
5. Tableau Server verifieert het clientcertificaat.
6. Tableau Server verwijst naar de gebruikersnaam in het clientcertificaat om de gebruiker te verifiëren.