---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cf3a2081147d8f1e0d7bfc66be3821d4a72aa88b7d99197ea60ef88cf415b55
title: Achtergrondtaken voor niet-extracten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68b3f988a1e7f3e0c7200a292a486a5f105ba2f482bb1b93a9647a4ad8f19de3
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Achtergrondtaken voor niet-extracten

In de weergave Achtergrondtaken voor niet-extracten worden taken weergegeven die door de server worden uitgevoerd en die geen verband houden met extractvernieuwingen. Bijvoorbeeld, bewerkte OAuth-verbindingen, abonnementsmeldingen, enzovoort.

![Een tijdreeksdiagram toont het totaal aan voltooide en afgebroken achtergrondtaken in de afgelopen 24 uur, terwijl een uitgebreide tabel elke taak en de uitvoeringsfrequentie ervan specificeert.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_nonextract.png)

In een tabel worden de taken weergegeven die binnen het opgegeven tijdsbereik zijn uitgevoerd. Klik op Gelukt of Fout om de tabel te filteren op basis van status. Selecteer een specifieke taak in de tabel Hoeveel taken zijn geslaagd of mislukt op deze site om de grafiek Welke achtergrondtaken zijn op deze site uitgevoerd voor de geselecteerde taak bij te werken.

Taken kunnen de status Gelukt of Fout hebben. Gebruik de muis om over het pictogram Gelukt of Fout te bewegen voor meer informatie over de taak.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Pictogram</th><th>Beschrijving</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/icon_adminview_error.png" alt="Foutpictogram in de beheerdersweergave."></td><td><b>Fout</b> - De server kon de taak niet voltooien.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/icon_adminview_success.png" alt="Succespictogram in de beheerdersweergave."></td><td><b>Gelukt</b> - De server heeft de taak voltooid.</td></tr></tbody></table>

Details die u over de taak kunt zien, zijn de ID, status en prioriteit en wanneer deze is gemaakt, gestart en voltooid. U kunt ook de looptijd ervan zien: de totale looptijd van de achtergrondjob, inclusief de looptijd van de job plus overhead van de achtergrondjob, zoals initialisatie en opschoning. U kunt ook zien op welk achtergrondproces de job wordt uitgevoerd.

## Andere artikelen in deze sectie