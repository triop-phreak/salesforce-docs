---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32f68a905206f02cf5700c0c60c5728655fdf3aa24f42bc0704d6067a5e71046
title: Tableau Mobile-data op apparaten beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df2aef746a4dde8609533960a19dbebcca959ac881168b4499c9107acf55e9c4
description: Wanneer mobiele gebruikers interactie hebben met inhoud op Tableau Server of Tableau Cloud, verwerkt de server de onderliggende bedrijfsdata en rendert de Tableau Mobile-app deze voor weergave
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Mobile-data op apparaten beheren

## In de cache opgeslagen voorbeelden en metadata begrijpen

Wanneer mobiele gebruikers interactie hebben met inhoud op Tableau Server of Tableau Cloud, verwerkt de server de onderliggende bedrijfsdata en rendert de Tableau Mobile-app deze voor weergave. Om inhoud sneller weer te geven, slaat Tableau Mobile de volgende inhoud op in het cachegeheugen van het apparaat van een gebruiker:

- Voorbeelden van werkmappen en weergaven die zijn ingesteld als startpagina's, favoriete werkmappen en weergaven, evenals de werkmappen en weergaven die zich in favoriete verzamelingen bevinden
- Metadata over favoriete werkmappen en weergaven, zoals de naam en het tijdstip van de laatste synchronisatie met de server

Deze inhoud wordt samen met andere gevoelige data gecodeerd door Tableau Mobile. Zie [Dataversleuteling op mobiele apparaten](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_secure_communication.htm#encryption-at-rest) voor meer informatie.

Voor verdere bescherming worden lokaal opgeslagen data volledig verwijderd wanneer:

- Een gebruiker zich afmeldt bij de server of de Tableau Mobile-app verwijdert.
- U een gebruikersaccount van Tableau Server of Tableau Cloud verwijdert en de gebruiker zich probeert aan te melden met Tableau Mobile.

Voor maximale controle raden we u aan apparaten met een MDM- of MAM-systeem te beheren, waarmee u de Tableau Mobile-app samen met alle offline inhoud kunt verwijderen.

## Offline voorbeelden voor een site uitschakelen

Standaard zijn offline voorbeelden ingeschakeld voor alle sites. Tableau-beheerders kunnen offline voorbeelden voor specifieke sites uitschakelen, waardoor wordt voorkomen dat werkmappen en weergaven worden opgeslagen op de apparaten van gebruikers. Wanneer offline voorbeelden zijn uitgeschakeld, geeft Tableau Mobile voorbeelden weer als miniatuurafbeeldingen met een lage resolutie, waardoor details over data onzichtbaar worden.

1. Meld u in een webbrowser aan bij uw server en site als beheerder.
2. Selecteer in het navigatiedeelvenster de optie Instellingen.
3. Schakel onder de instellingen voor Tableau Mobile de optie Offline previews inschakelen uit.

**Opmerking:** individuele gebruikers kunnen offline voorbeelden ook uitschakelen in de [appinstellingen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_get_started.htm#Change).

## Rendering op de client optimaliseren met Tableau Server

Als u een Tableau Server-beheerder bent, kunt u de prestaties optimaliseren door te bepalen wanneer weergaven op de server worden gerenderd in plaats van op mobiele apparaten. De keuze hangt af van de complexiteit van een weergave, die wordt bepaald door het aantal markeringen, rijen, kolommen en meer. Als een weergave minder complex is, kunnen mobiele apparaten de weergave sneller renderen. Als een weergave complexer is, is het sneller om een verzoek naar Tableau Server te sturen en gebruik te maken van het grotere berekeningsvermogen van de server.

Als serverbeheerder kunt u configureren wanneer rendering op de client plaatsvindt op mobiele apparaten door de complexiteitsdrempel aan te passen. U kunt bijvoorbeeld de drempel voor mobiele apparaten verlagen als u merkt dat de weergaven hierop langzaam verlopen. Of u kunt de drempel verhogen om het aantal verzoeken aan Tableau Server te verminderen.

De complexiteitsdrempel voor mobiele apparaten is standaard ingesteld op 60. Om de complexiteitsdrempel aan te passen, voert u het volgende in de opdrachtregelinterface voor Tableau Services Manager in:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

Om de drempel voor mobiele apparaten bijvoorbeeld te wijzigen in 40, voert u de volgende opdracht in:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

Zie deze onderwerpen in Tableau Server Help voor meer informatie:

- [Rendering op de client configureren](https://help.tableau.com/current/server/nl-nl/browser_rendering.htm)
- [TSM configuration set-opties](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm)