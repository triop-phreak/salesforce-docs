---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f889f728a460fdb81865f879d9196ccb67b0f38836354acf30ff0e203abcc2da
title: Tableau Server installeren en configureren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cad27dc7621bced0ad22e54f0f93f8bacba5fdd4727d98de6508f0031f76d7a6
description: Install and configure Tableau Server, including the initial node setup.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren en configureren

De onderwerpen waarnaar onder aan deze pagina wordt verwezen, beschrijven de stappen voor installeren en configureren Tableau Server. Als u een gedistribueerde implementatie (cluster) installeert, gebruikt u de stappen in dit onderwerp om het eerste knooppunt te installeren. Raadpleeg vervolgens [Gedistribueerde Tableau Server-installaties met een hoge beschikbaarheid](https://help.tableau.com/v0.0/server-linux/nl-nl/distrib_ha.htm) om meer knooppunten te installeren.

Nadat u de installatie hebt uitgevoerd, gaat u door met de installatie door een licentie te activeren, Tableau Server te registreren en verschillende instellingen te configureren, waaronder verificatie.

## Andere installatiemethoden

Er zijn een paar alternatieve methoden om Tableau Server te installeren.

- Als u een snelle startprocedure voor de installatie wilt gebruiken om Tableau Server te installeren in een niet-productieomgeving, raadpleegt u [Snelstartinstallatie](https://help.tableau.com/v0.0/server-linux/nl-nl/jumpstart.htm).
- Zie [Gids voor bedrijfsbrede implementatie van Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_intro.htm) voor een end-to-end procedure waarin wordt beschreven hoe u een bedrijfsklare referentiearchitectuur met vier knooppunten implementeert in een gelaagd datacenter.
- Als u Tableau Server installeert in een omgeving zonder internetverbinding, raadpleegt u [Tableau Server installeren in een niet-verbonden omgeving (Air-Gapped)](https://help.tableau.com/v0.0/server-linux/nl-nl/install_air_gapped.htm).
- U kunt Tableau Server ook op diverse cloudplatforms installeren. Zie [Zelf Tableau Server hosten in een openbare cloudservice](https://help.tableau.com/v0.0/server-linux/nl-nl/ts_tableau_server_cloud_overview.htm).

## Uw serverimplementatieplan valideren

Voordat u besluit een nieuwe Tableau Server-implementatie in uw organisatie te installeren, moet u uw opties zorgvuldig evalueren. Voor de meeste organisaties, biedt Tableau Cloud een betrouwbaardere, beter presterende en kosteneffectievere analyseoplossing vergeleken met zelf gehoste Tableau Server. Raadpleeg de blogpost [Moet ik mijn Analytics naar de cloud verplaatsen?](https://www.tableau.com/nl-nl/blog/should-i-move-my-analytics-cloud) voor informatie over hoe haalbaar Tableau Cloud voor uw organisatie is.

Gebruikt u Tableau Server al en wilt u migreren naar Tableau Cloud? Raadpleeg [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm).

## Voordat u begint

Als u Tableau Server wilt installeren, hebt u een computer nodig die voldoet aan de hardwarevereisten. Als uw computer wel aan de minimale vereisten voldoet, maar niet aan de aanbevolen minimale vereisten, ontvangt u een informatiebericht. In dit geval kan uw computerhardware een proefinstallatie van Tableau aan, maar is deze niet geschikt voor een productieomgeving. Zie [Voor de installatie...](https://help.tableau.com/v0.0/server-linux/nl-nl/requ.htm) voor meer informatie.

## Installatiestappen

In de volgende stappen wordt beschreven hoe u Tableau Server op één computer installeert. Volg de stappen om Tableau Server te installeren in een implementatie met één server. Volg de stappen om het eerste knooppunt te installeren in een Tableau Server-implementatie met meerdere knooppunten. Voer de stappen in volgorde uit.

1. [TSM installeren en initialiseren](https://help.tableau.com/v0.0/server-linux/nl-nl/setup.htm)
2. [Tableau Server activeren en registreren](https://help.tableau.com/v0.0/server-linux/nl-nl/activate.htm)
3. [Initiële knooppuntinstellingen configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/config_general.htm)
4. [Een beheerdersaccount toevoegen](https://help.tableau.com/v0.0/server-linux/nl-nl/startup.htm)
5. [Installatie valideren](https://help.tableau.com/v0.0/server-linux/nl-nl/validate_install_linux.htm)

## Andere artikelen in deze sectie