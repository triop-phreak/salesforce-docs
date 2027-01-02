---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76a1c11f89743afa08d76ed7838e52b830e8252b31331c713312b5cfda84dfa3
title: Gebruikers toestaan de revisiegeschiedenis op te slaan
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/revision_history_maintain.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/revision_history_maintain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ff0b2816652e7a1dc0afee365b6dc051514f7fa08d8e24cffba9b3a0639d01d
description: Allow users to save revision history and configure the number of revisions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers toestaan de revisiegeschiedenis op te slaan

Met de revisiegeschiedenis kunnen uw gebruikers zien hoe werkmappen en databronnen (inhoudsbronnen) in de loop van de tijd zijn gewijzigd. Elke keer dat iemand een inhoudsbron opslaat (publiceert), maakt Tableau Server een nieuwe versie aan die dan de huidige versie wordt. Hiermee wordt de eerdere versie de meest recente revisie in de lijst met revisiegeschiedenis. Dankzij de revisiegeschiedenis kunnen gebruikers met een gerust hart experimenteren met hun inhoud, wetende dat oudere versies beschikbaar zijn.

## Opmerkingen

- Deze informatie is van toepassing op Tableau Server en is bedoeld voor serverbeheerders die uitgevers willen toestaan met revisies te werken.
- In Tableau Cloud zijn de revisiegeschiedenis van werkmappen en databronnen op alle sites ingeschakeld. Gebruikers kunnen maximaal 10 revisies opslaan.
- Zie [Werken met inhoudsrevisies](https://help.tableau.com/current/pro/desktop/nl-nl/qs_revision_history.htm "Opent een gekoppeld onderwerp in een nieuw browsertabblad.") in de sectie Gebruiker/Analist van de hulpsectie van Tableau voor informatie over het werken met de inhoudsrevisies zelf, inclusief mogelijke problemen.

## Machtigingen die gebruikers nodig hebben om met revisiegeschiedenis te werken

Om toegang te krijgen tot de revisiegeschiedenis moet een gebruiker de siterol Creator of Explorer (kan publiceren) hebben, plus de volgende machtigingen, afhankelijk van het inhoudstype:

- Project: Weergave en Opslaan
- Werkmappen in het project: Weergave, Opslaan en Werkmap downloaden/opslaan als
- Flows in het project: Weergave, Opslaan en Flow downloaden/publiceren als
- Databronnen in het project: Weergave, Opslaan en Databron downloaden

Voor virtuele verbindingen in het project moet u de siterol Creator hebben en de machtigingen Weergave en Overschrijven. (Voor virtuele verbindingen is databeheer vereist. Zie [Over Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm) voor meer informatie.)

## Revisiegeschiedenis inschakelen en het aantal toegestane revisies instellen

De revisiegeschiedenis wordt op siteniveau ingesteld en is standaard ingeschakeld met een limiet van 25 revisies voor elke inhoudsbron.

1. Meld u aan bij de site als serverbeheerder en klik op Instellingen.
2. Selecteer onder Revisiegeschiedenis de optie Een geschiedenis van revisies opslaan en voer het maximale aantal revisies in dat u voor elke inhoudsbron wilt toestaan.
3. Klik op Opslaan.

Wanneer u het aantal revisies verlaagt, worden de meest recente revisies opgeslagen. Als u de limiet bijvoorbeeld instelt op 15, worden de 15 meest recente versies van de werkmap of databron opgeslagen.

**Opmerking**: De revisiegeschiedenis van een inhoudsbron geeft de wijzigingen in de limiet mogelijk pas weer als er een opschoningsproces op de achtergrond op de server wordt uitgevoerd.

## Alle revisies wissen

Serverbeheerders kunnen alle eerdere revisies van gepubliceerde werkmappen en databronnen verwijderen van een site. Van elke gepubliceerde werkmap en databron wordt altijd de meest recente versie bewaard.

1. Meld u aan bij de site als serverbeheerder en klik op Instellingen.
2. Klik onder Revisiegeschiedenis op Revisiegeschiedenis wissen.
3. Klik op Opslaan.

## Beveiliging voor een voorbeeldweergave en herstellen van werkmappen

Wanneer gebruikers Herstellen of Voorbeeldweergave selecteren voor revisies van werkmappen, worden gebruikerswachtwoorden uitgewisseld tussen de browser van de gebruiker en de server. Tableau Server versleutelt deze wachtwoorden met behulp van openbare/privé-sleutelversleuteling. Om ervoor te zorgen dat deze openbare sleutels worden verstrekt door Tableau Server, moet u de server configureren om SSL (HTTPS) te gebruiken. Zie [SSL (Secure Sockets Layer)](https://help.tableau.com/current/server-linux/nl-nl/ssl.htm) voor meer informatie.

## Zie ook

[Mogelijke problemen met de revisiegeschiedenis](https://help.tableau.com/current/pro/desktop/nl-nl/qs_revision_history.htm#more-notes) in de sectie Gebruiker/Analist van de hulpsectie van Tableau.