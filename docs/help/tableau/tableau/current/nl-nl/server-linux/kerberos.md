---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d08eea98a330264af3c8e96a22bb2e9df841c9c6efe98e7c51f17a7a51f3f76
title: Kerberos
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ea48a2b13b21e06307ac44b4aa7f70ebfed1b922b12bda6aba94e5701192a8f
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kerberos

Kerberos is een verificatieprotocol in drie richtingen dat gebruikmaakt van een vertrouwde externe netwerkservice, het Key Distribution Center (KDC), om de identiteit van computers te verifiëren en veilige verbindingen tussen de computers te bieden via de uitwisseling van _tickets_. Deze tickets zorgen voor wederzijdse verificatie tussen computers of diensten, waarmee wordt gecontroleerd of de ene computer of dienst toestemming heeft om toegang te krijgen tot de andere.

Tableau Server ondersteunt Kerberos-verificatie in een Active Directory Kerberos-omgeving, waarbij de verificatie voor Tableau Server door Kerberos wordt afgehandeld.

**Opmerkingen**: 

- De Kerberos-ondersteuning in Tableau Server is bedoeld voor gebruikersverificatie. Het verwerkt geen interne machtigingen en verificatie met betrekking tot Tableau Server-inhoud, zoals werkmappen.
- Identiteitspools zijn een methode die is ontworpen ter aanvulling en ondersteuning van aanvullende opties voor gebruikersinrichting en verificatie die u mogelijk nodig hebt in uw organisatie. Deze methode ondersteunt alleen OpenID Connect (OIDC)-verificatie. Zie [Gebruikers inrichten en verifiëren met identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm) voor meer informatie.

## Hoe Kerberos werkt

Wanneer u Tableau Server voor Kerberos configureert in een Active Directory (AD)-omgeving, fungeert de AD-domeincontroller ook als Kerberos Key Distribution Center (KDC) en geeft deze Ticket Granting Tickets uit aan de andere knooppunten in het domein. Gebruikers die door het KDC zijn geverifieerd, hoeven zich niet verder te verifiëren wanneer ze verbinding maken met Tableau Server.

Hieronder ziet u een diagram van de verificatieworkflow.

![Een diagram dat het verificatieproces voor een Tableau Server-gebruiker illustreert.](/tableau/current/nl-nl/server-linux/nl-nl/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/1ball.png" alt="Een blauwe cirkel met een witte 1 in het midden."></td><td>De gebruiker logt in op zijn Active Directory-domein.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="Een blauwe cirkel met een witte 2 in het midden."></td><td>Het Kerberos KDC verifieert de gebruiker en stuurt een Ticket Granting Ticket (TGT) naar de computer van de gebruiker.</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/3ball.png" alt="Een blauwe cirkel met een witte 3 in het midden."></td><td>De gebruiker maakt verbinding met Tableau Server in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> of in een webbrowser.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/4ball.png" alt="Een blauwe cirkel met een witte 4 in het midden."></td><td><p>Tableau Server verifieert de gebruiker.</p></td></tr></tbody></table>

## Andere artikelen in deze sectie