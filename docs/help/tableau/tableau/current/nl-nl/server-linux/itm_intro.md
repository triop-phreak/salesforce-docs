---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e762827160fc940a6827698314fea553c6e46cedbd89ed509e2dc907a8eb24e
title: Over Advanced Management
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f30f5768f287158d99ca3ad29dfebe29c004353bbe0070c85190bfe274244bd6
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Tableau Advanced Management in Tableau Server

**Belangrijk:** vanaf 16 september 2024 is Advanced Management niet langer beschikbaar als onafhankelijke add-on. Advanced Management-functies zijn alleen beschikbaar als u Advanced Management eerder hebt aangeschaft of als u bepaalde licentie-edities aanschaft: Tableau Enterprise, Tableau Cloud+ of Tableau+ Bundle (beschikbaar voor Tableau Cloud), of Tableau Enterprise of Tableau Server+ (beschikbaar voor Tableau Server).

Tableau Advanced Management is een verzameling functies voor Tableau Server die verbeterde beveiliging, beheerbaarheid en schaalbaarheid bieden. De Advanced Management-mogelijkheden zijn beschikbaar als u Tableau Enterprise hebt.

**Opmerking:** Tableau Advanced Management bevat diverse Tableau Server-functies en twee afzonderlijk geïnstalleerde tools: Content Migration Tool van Tableau en de Resource Monitoring Tool van Tableau. Zie de [functietabel](#feature_table) verderop in dit onderwerp voor meer informatie.

## Vereisten voor licentieverlening voor Advanced Management

Advanced Management wordt in Tableau Server in licentie gegeven per implementatie, op basis van kernen of gebruikers. Een implementatie omvat een productie-installatie van Tableau Server met licentie en twee niet-productie-installaties van Tableau Server met licentie die de productie-installatie ondersteunen. Zie de [EULA-documentatie](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172) voor meer informatie over implementaties.

- Advanced Management kan alleen worden geactiveerd in een Tableau Server\-implementatie met een licentie. Dit betekent dat uw Tableau Server eerst moet worden geactiveerd met een geldige sleutel op gebruikers- of corebasis voordat u de Advanced Management\-productcode kunt toepassen. Voor meer informatie over hoe u de Advanced Management\-mogelijkheden kunt kopen en de productcode kunt krijgen, neemt u contact op met uw accountmanager.
- Wanneer de productcode actief en ingeschakeld is, kunt u alle functies gebruiken die in de productcode zijn opgenomen. Advanced Management.
- Wanneer de Advanced Management\-productcode wordt verwijderd of gedeactiveerd, kunt u de functies waarvoor een geldige Advanced Management\-licentie vereist is, niet meer gebruiken. Eventuele gekoppelde data worden niet verwijderd. Voor elke functie kunnen er kleine verschillen zijn in wat er gebeurt als de licentie verloopt. Voor meer informatie over de afzonderlijke functies kunt u de links in de onderstaande tabel gebruiken.

In de volgende tabel staan de functies die zijn inbegrepen en waarvoor een geldige Advanced Management\-licentie vereist is:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Functie</th><th>Beschrijving</th><th>Vereisten om de functie te gebruiken</th><th>Versie</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-intro.htm" class="xref">Over Resource Monitoring Tool van Tableau</a></td><td>Biedt een uitgebreid overzicht van de situatie van <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. Met de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> kunt u problemen identificeren die de oorzaak zijn van traag laden, extractiefouten en andere kritieke problemen. Ook kunt u proactief de problemen aanpakken die invloed hebben op de eindgebruikerservaring.</td><td>Voor de installatie van <span class="mc-variable Variables.ProductName variable">Tableau Server</span> die u bewaakt, is een <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie vereist.</td><td><p>Beschikbaar in versie 2019.3 en hoger.</p><p>Linux-ondersteuning werd geïntroduceerd in versie 2020.4.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/cmt-intro.htm" class="xref">Over Content Migration Tool van Tableau</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> biedt een eenvoudige manier om inhoud tussen Tableau-Server-projecten, -sites en -implementaties te kopiëren of te migreren. U kunt dit doen tussen projecten op afzonderlijke Tableau Server-installaties (bijvoorbeeld tussen een ontwikkelingsinstantie van Tableau Server en een productinstallatie van Tableau Server), of tussen projecten op één Tableau Server-installatie.</td><td><ul><li>Zowel de bron-Tableau Server (de server waarvan u de inhoud verplaatst) als de doel-Tableau Server (de server waarnaar u de inhoud verplaatst) hebben een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</li><li>De Content Migration Tool moet worden geïnstalleerd op een versie van Microsoft Windows die .NET 4.6.1 ondersteunt (Windows 7 of hoger, Windows Server 2008R2 of hoger).</li></ul></td><td>Beschikbaar in versie 2019.3 en hoger.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/activity_log_overview.htm" class="xref">Activiteitenlogboek</a></td><td>Het Activiteitenlogboek schrijft logboekgebeurtenissen naar de map met Vizportal-logboeken op de lokale harde schijf voor verdere analyse en controle.</td><td><p>De Tableau Server heeft een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</p></td><td>Beschikbaar in versie 2022.3 en hoger.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/server_external_repo.htm" class="xref">Externe opslagplaats Tableau Server</a></td><td>Hiermee kunt u de Tableau Server-opslagplaats buiten Tableau Server implementeren. De Tableau Server-opslagplaats is een PostgreSQL-database waarin data worden opgeslagen over alle gebruikersinteracties, zoals bijvoorbeeld extractvernieuwingen.</td><td>De Tableau Server die een externe opslagplaats gebruikt, heeft een <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</td><td><p>Beschikbaar in versie 2019.3 en hoger.</p><p>- door AWS ondersteund op Tableau Server versie 2019.3 en hoger.</p><p>- door Azure ondersteund op Tableau Server versie 2020.4 en hoger.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/server_node_roles.htm" class="xref">Workloadbeheer via knooppuntrollen</a></td><td>Met behulp van knooppuntrollen kunt u configureren waar bepaalde typen workloads worden verwerkt in uw Tableau Server-installatie. Met de functies voor knooppuntrollen kunt u resources aan specifieke workloads toewijzen en schalen (zoals extractvernieuwingen, abonnementen).</td><td>De Tableau Server heeft een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</td><td>Beschikbaar in versie 2019.3 en hoger.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/security_kms.htm" class="xref">Tableau Server-sleutelbeheersysteem</a></td><td>Biedt extra functionaliteit om Tableau Server te configureren voor het gebruik van AWS als KMS voor extractversleuteling.</td><td>Tableau Server heeft een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</td><td><p>Beschikbaar in versie 2019.3 en hoger.</p><p>- door AWS ondersteund op Tableau Server versie 2019.3 en hoger.</p><p>- door Azure ondersteund op Tableau Server versie 2021.1 en hoger.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm" class="xref">Extern bestandsarchief Tableau Server</a></td><td>Hiermee kunt u NAS (Network Attached Storage) gebruiken als uw bestandsarchief. Hierdoor hoeft u Bestandsarchief niet meer lokaal op uw Tableau Server uit te voeren</td><td>Tableau Server heeft een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</td><td>Beschikbaar in versie 2020.1 en hoger.</td></tr><tr><td>Tableau Backgrounder-resourcelimieten</td><td>Met Resourcelimietenbeheer van Tableau Server wordt het resourcegebruik van Backgrounder bijgehouden in relatie tot de ingestelde resourcelimieten. Zo weet u zeker dat de resourcelimieten correct worden toegepast.</td><td>Tableau Server heeft een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</td><td>Beschikbaar in versie 2022.1 en hoger.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/server_tsig_overview.htm" class="xref">Onafhankelijke gateway van Tableau Server</a></td><td>Met de Onafhankelijke gateway van Tableau Server kunt u een door Tableau Server beheerde omgekeerde proxyserver op een aparte computer installeren. Installeer Onafhankelijke gateway in uw DMZ om de beveiliging van uw serverinstallatie en al uw data te waarborgen. De Onafhankelijke gateway kan in verschillende configuraties worden gebruikt en kan worden geschaald om aan de verbindingsvereisten van uw client te voldoen.</td><td>Tableau Server heeft een geldige <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licentie nodig.</td><td>Beschikbaar in versie 2022.1 en hoger.</td></tr></tbody></table>

## De Advanced Management\-productsleutel activeren

De Advanced Management\-licentie wordt toegepast op een Tableau Server-installatie en kan worden gebruikt voor zowel gebruikersgebaseerde als coregebaseerde installaties.

Hier is een kort overzicht van hoe u Advanced Management kunt activeren op uw Tableau Server-installatie.

De TSM-webinterface gebruiken

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
2. Klik op het tabblad **Configuratie** op **Licentieverlening**. Klik op **Licentie activeren**.
3. Voer de Advanced Management\-productcode in of kopieer en plak deze en klik op **Activeren**.
4. Voer op de pagina **Registreren** uw registratiegegevens in de velden in en klik op **Registreren**.
5. Volg de aanwijzingen en start Tableau Server opnieuw nadat de registratie is voltooid.
    
    **Opmerking:** als dit een nieuwe Tableau Server-installatie is en u een Advanced Management\-sleutel toepast voordat de productcode van Tableau Server toepast, ziet u een foutmelding. U kunt de installatie echter voortzetten en de Tableau Server-productcode toepassen met behulp van dezelfde stappen als hierboven beschreven.

De TSM CLI gebruiken

1. Open een opdrachtprompt als beheerder op een knooppunt in het Tableau Server-cluster.
2. Voer de volgende opdracht uit met uw Advanced Management\-productcode om de licentie te activeren:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Opmerking:** als dit een nieuwe Tableau Server-installatie is, voert u de opdracht twee keer uit, eerst met de Tableau Server-productcode en vervolgens met een Advanced Management\-productcode.
3. Pas de wijzigingen toe en start Server opnieuw:
    
    `tsm pending-changes apply`

### Wie kan dit doen?

Alleen serverbeheerders kunnen Advanced Management\-licentiesleutels activeren.

## Andere artikelen in deze sectie