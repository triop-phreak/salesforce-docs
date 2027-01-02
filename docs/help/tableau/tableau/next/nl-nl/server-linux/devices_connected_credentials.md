---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fe36c0798e407a8a90ee9035570aa041d0a6269bb102b4065b6afc59a6fcfc6
title: Automatische clientverificatie uitschakelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ca5f8e0380230db42d73df2c40bb1679eddf3e998ead28fb2b535295dcca816
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Automatische clientverificatie uitschakelen

Nadat met Tableau verbonden clients (bijvoorbeeld Tableau Desktop, Tableau Mobile, Tableau Prep Builder, enz.) en persoonlijke toegangstokens (PAT's) bij Tableau Server zijn aangemeld, worden ze voortaan automatisch geverifieerd. Zowel verbonden clientsessies als PAT's worden beheerd door vernieuwingstokens.

Standaard worden vernieuwingstokens van na een jaar opnieuw ingesteld. Als een vernieuwingstoken veertien dagen niet is gebruikt, vervalt deze. Als serverbeheerder kunt u deze waarden met de opties `refresh_token.absolute_expiry_in_seconds` En `refresh_token.idle_expiry_in_seconds` wijzigen. Zie [tsm configuration set-opties](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration-set_tsm.htm).

Als Tableau Server-beheerder kunt u ook de automatische -verificatie voor verbonden clients uitschakelen. Het verlopen van de sessie wordt in een dergelijk geval uitsluitend bepaald door het sessiegedrag van Tableau Server, dat webauthoringsessies beheert. Zie [9.Configuratie voor levensduur van de sessie verifiëren](https://help.tableau.com/v0.0/server-linux/nl-nl/security_harden.htm#9.). Webauthoringsessies worden niet beschouwd als een 'verbonden client' en er wordt geen gebruik van gemaakt -vernieuwingstokens.

Zo kunt u ervoor zorgen dat verbonden clients onmiddellijk van Tableau Server worden losgekoppeld en dat gebruikers zich elke keer moeten aanmelden als ze verbinding maken:

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Klik in het sitemenu op Alle sites beheren en vervolgens op Instellingen > Algemeen.
3. Deselecteer onder Verbonden clients het selectievakje Clients mogen automatisch verbinding maken met Tableau Server.
4. Klik op Opslaan boven- of onderaan de pagina.

**Opmerking:** De hierboven beschreven instelling is alleen van toepassing op verbonden clients en heeft geen invloed op het aanmaken en inwisselen van PAT's.