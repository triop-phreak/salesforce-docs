---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 587dd68ba3285dd0f3f9ed6aed8fd292a574094b21d9b02a1bb331ab13ee7f96
title: Overzicht Tableau Server-upgrade
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13766b7b8997cbdfe693590e505362730b2fc5f471c322fa514f3174ca2ebbf3
description: Overview of upgrading Tableau Server on Windows.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Overzicht Tableau Server-upgrade

De onderwerpen in deze sectie helpen u bij het upgraden van een bestaande installatie van Tableau Server op Linux. Ze beschrijven de aanbevolen stappen voor planning en testen _voordat_ de upgrade daadwerkelijk wordt uitgevoerd. Hier vindt u informatie over best practices en de stappen voor het upgraden van een server met één knooppunt en een installatie met meerdere knooppunten wanneer u klaar bent om de upgrade daadwerkelijk uit te voeren. Waar mogelijk signaleren wij mogelijke valkuilen en helpen wij u deze te vermijden.

**Opmerking:** gebruik [Tableau-releasenavigator](https://public.tableau.com/shared/YCWC8D3Q2?:display_count=n&:origin=viz_share_link) om te zoeken naar functies in Tableau Desktop, Server en Prep, of om een volledige lijst met functies te bekijken wanneer u uw huidige versie van Tableau vergelijkt met een hogere versie.

Zoekt u naar Tableau Server in Windows? Zie [Overzicht Tableau Server-upgrade](https://help.tableau.com/current/server/nl-nl/upgrade.htm "Opent een onderwerp in een nieuw browsertabblad").

### Computerbesturingssystemen upgraden

**Belangrijk:** grote upgrades van elke belangrijke versie van het besturingssysteem of de kernel van het Linux-systeem (bijvoorbeeld: van RHEL 7.x naar RHEL 8.x) moeten worden uitgevoerd volgens de blauwe/groene richtlijnen. **Voer geen grote versie-upgrade rechtstreeks uit op een computer waarop Tableau Server al wordt uitgevoerd.** Zelfs als u de onderstaande stappen volgt, komt Tableau Server in een onstabiele staat, als de server al kan worden gestart.  
  
**Als u een grote versie-upgrade van het besturingssysteem rechtstreeks uitvoert op een computer waarop Tableau Server wordt uitgevoerd, wordt uw Tableau Server-installatie niet meer ondersteund.**  
  
Zie [Een Blauw/Groen-benadering gebruiken bij het upgraden van Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-blue-green.htm) (in het Engels) voor informatie over blauwe/groene upgrades.

Als u het besturingssysteem van de Tableau Server-computer of knooppunten in een cluster wilt upgraden, moet u de aanbevolen upgradeprocedures raadplegen en volgen. **Grote upgrades (bijvoorbeeld: **van RHEL 7.x naar RHEL 8.x**) moet worden uitgevoerd volgens de blauwe/groene richtlijnen****.** Zie [Best practices voor het bijwerken van uw Tableau Server-computer](https://help.tableau.com/current/server-linux/nl-nl/upgrade_best_practices_server.htm) en [Een Blauw/Groen-benadering gebruiken bij het upgraden van Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-blue-green.htm) voor meer informatie.

**Belangrijk:** vanaf versie 2026.3 installeert Tableau Server services waarvoor de pgvector-uitbreiding in de PostgreSQL-database (opslagplaats) vereist is. Deze is vanaf Tableau Server versie 2026.2 al geïnstalleerd, maar als u een externe opslagplaats gebruikt, moet u de pgvector-uitbreiding mogelijk afzonderlijk installeren en configureren. Zie [Over Tableau Server en de pgvector-uitbreiding in PostgreSQL](https://help.tableau.com/current/server-linux/nl-nl/server_repository_pgvector.htm) voor meer informatie.

## Kies uw upgradepad

### Blauwe/groene upgrades

Blauwe/groene upgrades zijn een speciaal type upgrade-aanpak die minimale uitvaltijd opleveren, maar voor de implementatie ervan zijn een deskundig IT-team en middelen nodig. Deze oplossingen zijn niet voor elke organisatie geschikt, maar kunnen de juiste upgrade-oplossing zijn voor organisaties met de juiste technische kennis en personeel. Voor meer informatie raadpleegt u [Een Blauw/Groen-benadering gebruiken bij het upgraden van Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-blue-green.htm).

### Upgraden ter plaatse

Zie [Tableau Server upgraden (Linux)](https://help.tableau.com/current/server-linux/nl-nl/sug_plan.htm) voor stappen om Tableau Server op Linux te upgraden.

## Andere artikelen in deze sectie