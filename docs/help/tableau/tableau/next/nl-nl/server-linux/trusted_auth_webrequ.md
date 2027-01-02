---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f0753ddba97315a9e8d49728a1134826ebb956c19e683cd49908842d9747c71
title: Ticket ophalen van Tableau Server
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trusted_auth_webrequ.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_webrequ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b63bb8d55c316a190e0a0bfb2c3c1abbf63c4444a2bd007f73f7469b046c249
description: Configure your web server to get tickets from Tableau Server via POST.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ticket ophalen van Tableau Server

Nadat u [vertrouwde IP-adressen hebt toegevoegd](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_trustIP.htm) aan Tableau Server, bent u klaar om uw webserver te configureren om tickets van Tableau Server te ontvangen via POST-verzoeken ([Stap 2 in het diagram](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth.htm)). Het POST-verzoek moet naar `http://<server_name>/trusted` worden verzonden. Het POST-verzoek moet bijvoorbeeld naar `http://tabserv/trusted` worden verzonden, niet naar `http://tabserv`.

**Opmerking:** Als SSL is ingeschakeld, moet u https gebruiken in plaats van http. Bijvoorbeeld: `https://tabserv/trusted`.

Dit zijn de data die u kunt gebruiken in een POST-verzoek aan Tableau Server:

- **`username=<username>`** (vereist): De gebruikersnaam voor een gelicentieerde Tableau Server-gebruiker. Als u lokale verificatie gebruikt, kan de gebruikersnaam een eenvoudige tekenreeks zijn (bijvoorbeeld `username=jsmith`). Als u Active Directory met meerdere domeinen gebruikt, moet u de domeinnaam bij de gebruikersnaam opnemen (bijvoorbeeld `username=MyCo\jsmith`).
- **`target_site=<site id>`** (vereist als de weergave zich niet op de standaardsite bevindt): Geeft de site op die de weergave bevat als Tableau Server [meerdere sites](https://help.tableau.com/v0.0/server-linux/nl-nl/sites.htm) uitvoert en de weergave zich op een andere site bevindt dan de standaardsite (bijvoorbeeld `target_site=Sales`). De waarde die u gebruikt voor `<site id>`, moet de [Site-ID](https://help.tableau.com/v0.0/server-linux/nl-nl/sites_add.htm) zijn die werd verstrekt toen de site werd gemaakt. Deze waarde is hoofdlettergevoelig. Als de Site-ID `SAles` is, dan is `target_site=SAles`.
- **`client_ip=<IP address>`** (optioneel): Wordt gebruikt om het IP-adres op te geven van de computer waarvan de webbrowser toegang heeft tot de weergave (bijvoorbeeld `client_ip=123.45.67.891`). Het is niet het IP-adres van de webserver die het POST-verzoek van Tableau Server doet. Als u besluit deze parameter te gebruiken, raadpleegt u [Optioneel: Client IP-overeenkomst configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_optional.htm) voor meer informatie.

Het antwoord van Tableau Server op het POST-verzoek is een unieke tekenreeks (het ticket). Als Tableau Server het verzoek niet kan verwerken, wordt `-1` geretourneerd. Zie [Ticketwaarde -1 geretourneerd door Tableau Server](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_trouble_1return.htm) voor tips over hoe u dit kunt verhelpen. Om er bovendien voor te zorgen dat gebruikers zich succesvol kunnen verifiëren wanneer ze op een ingesloten weergave klikken, moeten hun browsers worden geconfigureerd om [cookies van derden toe te staan](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_trouble_cookie.htm).

De ticketopmaak is gewijzigd in Tableau Server 10.2. De ticketopmaak bestaat nu uit een tekenreeks die uit twee delen bestaat. Elk onderdeel is een 128-bits tekenreeks die gecodeerd wordt voordat deze naar de client wordt geretourneerd. Het eerste deel is een universeel unieke ID (UUID v4) die Base64-gecodeerd is. Het tweede deel is een beveiligde, willekeurige tekenreeks van 24 tekens. De samenvoeging van deze onderdelen kan worden uitgedrukt als Base64(UUIDv4):SecureRandomString. Een voorbeeld van een ticket zou er als volgt kunnen uitzien: `9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5`.

Vervolgens moet u code toevoegen waarmee de webserver [een URL kan maken](https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_webURL.htm) voor de weergave, inclusief de locatie van de weergave en het ticket.