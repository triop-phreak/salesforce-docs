---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e982db90b8b4ebb79d1b0f0101bdf2277cad4b80479c1a4de39f8ec7d2ea8348
title: Automatische clientverificatie uitschakelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fc3419e0ed5d92899020cf7f0b2c5d698c8c76c391a3109abd1e957e0f0ab13
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Automatische clientverificatie uitschakelen

Nadat met Tableau verbonden clients (bijvoorbeeld Tableau Desktop, Tableau Mobile, Tableau Prep Builder, enz.) en persoonlijke toegangstokens (PAT's) bij Tableau Server zijn aangemeld, worden ze voortaan automatisch geverifieerd. Zowel verbonden clientsessies als PAT's worden beheerd door vernieuwingstokens.

Standaard worden vernieuwingstokens van na een jaar opnieuw ingesteld. Als een vernieuwingstoken veertien dagen niet is gebruikt, vervalt deze. Als serverbeheerder kunt u deze waarden met de opties `refresh_token.absolute_expiry_in_seconds` En `refresh_token.idle_expiry_in_seconds` wijzigen. Zie [tsm configuration set-opties](https://help.tableau.com/v0.0/server/nl-nl/cli_configuration-set_tsm.htm).

Als Tableau Server-beheerder kunt u ook de automatische -verificatie voor verbonden clients uitschakelen. Het verlopen van de sessie wordt in een dergelijk geval uitsluitend bepaald door het sessiegedrag van Tableau Server, dat webauthoringsessies beheert. Zie [10.Configuratie voor levensduur van de sessie verifiëren](https://help.tableau.com/v0.0/server/nl-nl/security_harden.htm#10.). Webauthoringsessies worden niet beschouwd als een 'verbonden client' en er wordt geen gebruik van gemaakt -vernieuwingstokens.

Zo kunt u ervoor zorgen dat verbonden clients onmiddellijk van Tableau Server worden losgekoppeld en dat gebruikers zich elke keer moeten aanmelden als ze verbinding maken:

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Klik in het sitemenu op Alle sites beheren en vervolgens op Instellingen > Algemeen.
3. Deselecteer onder Verbonden clients het selectievakje Clients mogen automatisch verbinding maken met Tableau Server.
4. Klik op Opslaan boven- of onderaan de pagina.

**Opmerking:** De hierboven beschreven instelling is alleen van toepassing op verbonden clients en heeft geen invloed op het aanmaken en inwisselen van PAT's.