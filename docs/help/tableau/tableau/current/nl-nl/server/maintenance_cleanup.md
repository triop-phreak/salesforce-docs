---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c86b449c8b33e85f0f6024bf73de807b56dadfd768066eb4af433dc021704e2
title: Overbodige bestanden verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/maintenance_cleanup.md
canonical_url: https://help.tableau.com/current/server/nl-nl/maintenance_cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fff7966661aee0b5f0aba6c4a7466551fa96130261ec7dcd219d2a0a7e89f75
description: Monitor disk space and remove unneeded files on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Overbodige bestanden verwijderen

Het is raadzaam om regelmatig het schijfruimtegebruik op uw server te controleren. Als de Tableau Server-computer weinig schijfruimte heeft, kan dit grote gevolgen hebben en uiteindelijk zelfs een storing veroorzaken. Als u merkt dat er weinig ruimte is, kunt u de bestanden die u wilt bewaren archiveren en overbodige bestanden verwijderen. Zo maakt u ruimte vrij voor Tableau.

## Schijfruimtegebruik monitoren

Er zijn verschillende dingen die u kunt doen om het schijfruimtegebruik te monitoren:

- Meldingen: u kunt Tableau Server configureren om meldingen te verzenden wanneer de schijfruimte een vooraf bepaald niveau bereikt. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/current/server/nl-nl/email.htm) voor meer informatie.
- Beheerweergaven: u kunt een vooraf gebouwde beheerweergave gebruiken om het schijfruimtegebruik te monitoren. Zie [Schijfruimte op server](https://help.tableau.com/current/server/nl-nl/adminview_space_all_nodes.htm) voor meer informatie.

## Verminderen van schijfruimtegebruik

Om meer schijfruimte beschikbaar te maken, kunt u de volgende stappen ondernemen:

- Logboekbestanden archiveren: tijdens het uitvoeren, genereert Tableau Server logboekbestanden. Deze kunnen handig zijn bij het oplossen van problemen en wanneer u met de Tableau-ondersteuning samenwerkt, maar u hoeft ze niet onbeperkt te laten staan. Om schijfruimte te besparen zonder logboeken te verliezen, kunt u ze archiveren met de opdracht `tsm maintenance ziplogs`. Kopieer vervolgens het ziplogs-archief naar een computer die geen deel uitmaakt van de Tableau-installatie, zodat u het veilig kunt bewaren. Zie [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server/nl-nl/logs_archive.htm) voor meer informatie.
- Schoon ongewenste bestanden op: nadat u de logboeken die u wilt bewaren hebt gearchiveerd, gebruikt u de opdracht `tsm maintenance cleanup` om logboekbestanden ouder dan zeven dagen, tijdelijke bestanden en eventueel rijen uit de tabel `http_requests` in de Tableau Server-opslagplaats te verwijderen. U moet de opschoonopdracht regelmatig uitvoeren. Zie [tsm maintenance cleanup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#cleanup) voor meer informatie over welke bestanden zijn verwijderd.
- Andere bestanden verwijderen: na verloop van tijd kan Tableau Server bestanden genereren die niet op hun plaats hoeven te blijven. Naast de hierboven genoemde bestanden, moet u ook letten op bestanden als oude back-ups van eerdere versies. Back-upbestanden van Tableau Server hebben de extensie `.tsbak`. Wij raden u ten zeerste aan om regelmatig een back-up te maken van Tableau en de back-upbestanden op te slaan op een computer die geen deel uitmaakt van de Tableau Server-installatie. Zo bewaart u ze veilig. Zodra u het bestand op een andere locatie hebt opgeslagen, kunt u het van de Tableau-computer verwijderen. Zie [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server/nl-nl/db_backup.htm) voor meer informatie over back-upbestanden, inclusief hoe u ze maakt en waar ze worden opgeslagen.