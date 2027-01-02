---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3ed143abdf840e82458526c0e1afb0ae1116093456dfee4ef5f8c2b47e61f5f
title: Tableau Server installeren en configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/nl-nl/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17a91139eb2de38a05b6bca36b103a89b6c528e9c2c2b673216d002eb69d60a8
description: Install and configure Tableau Server, including the initial node setup.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren en configureren

De onderwerpen waarnaar onder aan deze pagina wordt verwezen, beschrijven de stappen voor installeren en configureren Tableau Server. Als u een gedistribueerde implementatie (cluster) installeert, gebruikt u de stappen in dit onderwerp om het eerste knooppunt te installeren. Raadpleeg vervolgens [Gedistribueerde Tableau Server-installaties met een hoge beschikbaarheid](https://help.tableau.com/current/server/nl-nl/distrib_ha.htm) om meer knooppunten te installeren.

Nadat u de installatie hebt uitgevoerd, gaat u door met de installatie door een licentie te activeren, Tableau Server te registreren en verschillende instellingen te configureren, waaronder verificatie.

## Welke versie wilt u installeren of naar upgraden?

Vanaf Tableau Server op Windows versie 2019.4.0 wordt een nieuw configuratieprogramma gebruikt om Tableau Server te installeren en te upgraden. Als u een installatie uitvoert van of een upgrade **naar** versie 2019.3.x of lager, raadpleeg dan de Help voor Server 2019.3 voor instructies.

## Andere installatiemethoden

Er zijn een paar alternatieve methoden om Tableau Server te installeren.

- Als u een snelle startprocedure voor de installatie wilt gebruiken om Tableau Server te installeren in een niet-productieomgeving, raadpleegt u [Snelstartinstallatie](https://help.tableau.com/current/server/nl-nl/jumpstart.htm).
- In de onderwerpen in deze installatiesectie wordt beschreven hoe u Tableau Server in Windows installeert met behulp van het interactieve installatieprogramma. Als u Tableau Server wilt installeren via een opdrachtregel, raadpleegt u [Automatische installatie van Tableau Server](https://help.tableau.com/current/server/nl-nl/automated_install_windows.htm).
- Als u Tableau Server installeert in een omgeving zonder internetverbinding, raadpleegt u [Tableau Server installeren in een niet-verbonden omgeving (Air-Gapped)](https://help.tableau.com/current/server/nl-nl/install_air_gapped.htm).
- U kunt Tableau Server ook op diverse cloudplatforms installeren. Zie [Zelf Tableau Server hosten in een openbare cloudservice](https://help.tableau.com/current/server/nl-nl/ts_tableau_server_cloud_overview.htm).

## Uw serverimplementatieplan valideren

Voordat u besluit een nieuwe Tableau Server-implementatie in uw organisatie te installeren, moet u uw opties zorgvuldig evalueren. Voor de meeste organisaties, biedt Tableau Cloud een betrouwbaardere, beter presterende en kosteneffectievere analyseoplossing vergeleken met zelf gehoste Tableau Server. Raadpleeg de blogpost [Moet ik mijn Analytics naar de cloud verplaatsen?](https://www.tableau.com/nl-nl/blog/should-i-move-my-analytics-cloud) voor informatie over hoe haalbaar Tableau Cloud voor uw organisatie is.

Gebruikt u Tableau Server al en wilt u migreren naar Tableau Cloud? Raadpleeg [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm).

## Voordat u begint

Als u Tableau Server wilt installeren, hebt u een computer nodig die voldoet aan de hardwarevereisten. Als uw computer wel aan de minimale vereisten voldoet, maar niet aan de aanbevolen minimale vereisten, ontvangt u een informatiebericht. In dit geval kan uw computerhardware een proefinstallatie van Tableau aan, maar is deze niet geschikt voor een productieomgeving. Zie [Voor de installatie...](https://help.tableau.com/current/server/nl-nl/requ.htm) voor meer informatie.

## Installatiestappen

In de volgende stappen wordt beschreven hoe u Tableau Server op één computer installeert. Volg de stappen om Tableau Server te installeren in een implementatie met één server. Volg de stappen om het eerste knooppunt te installeren in een Tableau Server-implementatie met meerdere knooppunten. Voer de stappen in volgorde uit.

1. [TSM installeren](https://help.tableau.com/current/server/nl-nl/setup.htm)
2. [Tableau Server activeren en registreren](https://help.tableau.com/current/server/nl-nl/activate.htm)
3. [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server/nl-nl/config_general.htm)
4. [Een beheerdersaccount toevoegen](https://help.tableau.com/current/server/nl-nl/startup.htm)

## Andere artikelen in deze sectie