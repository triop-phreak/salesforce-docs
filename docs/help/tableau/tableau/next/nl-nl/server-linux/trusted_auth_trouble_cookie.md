---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e6a37fde730dd4748f5516c4ae4119b8b4dbf3060d94f06579a91f4e4686672
title: Fout met cookies van derden
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c766c756730d2a80b710f35574b4a831a1a23bc2673080455134c9f79d2dcddb
description: Resolve third-party and first-party cookie restriction errors.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Cookiebeperkingsfout

Wanneer een gebruiker zich aanmeldt bij Tableau Server, wordt er een sessiecookie opgeslagen in de lokale browser. Met behulp van de opgeslagen cookie weet Tableau Server zeker dat de aangemelde gebruiker is geverifieerd en toegang heeft tot de server. Omdat de cookie wordt ingesteld met hetzelfde domein of subdomein als de adresbalk van de browser, wordt deze beschouwd als een directe cookie. Als de browser van een gebruiker is geconfigureerd om directe cookies te blokkeren, kan hij of zij zich niet aanmelden bij Tableau Server.

Wanneer een gebruiker zich via een ingesloten weergave aanmeldt bij Tableau Server, of in een omgeving waarin vertrouwde verificatie is geconfigureerd, gebeurt hetzelfde: er wordt een cookie opgeslagen. In dit geval behandelt de browser de cookie echter als een cookie van een derde partij. Dit komt doordat de cookie wordt ingesteld met een domein dat verschilt van het domein dat in de adresbalk van de browser wordt weergegeven. Als de webbrowser van een gebruiker is ingesteld om cookies van derden te blokkeren, mislukt de verificatie bij Tableau Server. Om dit te voorkomen, moeten webbrowsers zo worden geconfigureerd dat cookies van derden worden toegestaan.