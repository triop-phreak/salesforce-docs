---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a1fbf1168ae0b5497bf1ad4196ff513a98948fac2c378eaa0523a8e9d6fa3a4
title: Over Tableau Server en de pgvector-uitbreiding in PostgreSQL
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 422cf4c5647808c29997ff345f4c751223d482cab078ab41c9ef1f269f714a77
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Tableau Server en de pgvector-uitbreiding in PostgreSQL

Vanaf versie 2026.3.0 installeert Tableau Server services die een open source PostgreSQL-uitbreiding genaamd de pgvector-uitbreiding vereisen.Deze uitbreiding moet worden geïnstalleerd op het niveau van het besturingssysteem van de computer waarop PostgreSQL wordt uitgevoerd. Indien aanwezig moet de uitbreiding tijdens de installatie of upgrade door de Tableau-beheerservice worden ingeschakeld in PostgreSQ.In dit onderwerp leest u of en welke stappen u moet ondernemen bij het installeren of upgraden van Tableau Server.

## Algemene richtlijnen voor het installeren of upgraden van Tableau Server

In de meeste installatie- of upgradescenario's zijn geen extra stappen of acties vereist.Alleen in de volgende gevallen dient u speciale acties te ondernemen:

- Nieuwe installaties of upgrades met externe opslagplaatsen die Azure of een standalone PostgreSQL-installatie gebruiken voor de externe opslagplaats:
    
    - Azure gebruiken voor de externe opslagplaats
        
        Als u Azure gebruikt, moet u ervoor zorgen dat de pgvector-uitbreiding beschikbaar is op besturingssysteemniveau en dat deze toegankelijk is voor de toelatingslijst van de PostgreSQL-server voordat u Tableau Server installeert.Zie de documentatie in de [pgvector open source GitHub-opslagplaats](https://github.com/pgvector/pgvector) en de Azure-documentatie voor meer informatie.
        
        of
    - Een standalone instantie van PostgreSQL gebruiken voor de externe opslagplaats
        
        Als u een standalone externe opslagplaats gebruikt, hangen de stappen af van uw PostgreSQL-type en -versie.Raadpleeg de documentatie voor uw specifieke PostgreSQL-variant en de documentatie in de [pgvector open source GitHub-opslagplaats](https://github.com/pgvector/pgvector).

Voor alle andere installatie- en upgradescenario's zijn geen extra stappen nodig.Volg de gebruikelijke stappen voor uw onderneming:

- [Tableau Server installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_config_top.htm)
- [Tableau Server installeren met externe PostgreSQL-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_new_install.htm)
- [Overzicht Tableau Server-upgrade](https://help.tableau.com/current/server-linux/nl-nl/upgrade.htm)
- [Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_upgrade_postgres.htm)

## Productcompatibiliteit

In de onderstaande tabel staat welke versie van PostgreSQL wordt ondersteund door Tableau Server.Gebruik deze tabel om te bepalen welke versie van PostgreSQL u voor uw externe opslagplaats moet installeren.

**Opmerking:** de maximale compatibiliteitsversie voor elke Tableau Server-versie is de minimale hoofdversie of een kleine update daarvan. Als de minimale compatibele versie van PostgreSQL bijvoorbeeld 17.7 is, is de maximale compatibele versie 17.x, waarbij <x> gelijk is aan of hoger is dan 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-versies</th><th>Minimaal compatibele versies van PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## Wie kan dit doen?

Tableau Server-beheerders kunnen Tableau Server upgraden en configureren.