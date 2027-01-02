---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f27224eaf49df6d02bb9e420504cec4e06d771cf67f6a9b3ecd0c5c0636d95f
title: Zichtbaarheid van gebruikers beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a2b49ff40a1f611e6e23e0d3e037bc35d03d3c27386c61ab129bcbbd6811484
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zichtbaarheid van sitegebruikers beheren

Standaard kunnen alle sitegebruikers aliassen, projecteigendom en opmerkingen van andere gebruikers zien als de machtigingen dit toestaan. Met de instelling Gebruikerszichtbaarheid kunnen beheerders bepalen of gebruikers met de siterollen Viewer en Explorer andere gebruikers en groepen op de site kunnen zien. Dit kan belangrijk zijn voor sites die door meerdere clients worden gebruikt. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie over siterollen.

## Zichtbaarheid van gebruikers beperken

Zichtbaarheid van gebruikers instellen op **Beperkt** heeft invloed op bepaalde samenwerkingshulpmiddelen en verbergt gebruikersinformatie in Tableau Cloud en Tableau Server. Met Beperkte zichtbaarheid van gebruikers wordt de functie uitgeschakeld voor Viewers en Explorers (met uitzondering van Sitebeheerder Explorers) of wordt gebruikersinformatie uit andere gebieden verwijderd. Houd er rekening mee dat Creators en beheerders nog steeds gebruikersinformatie zien wanneer Zichtbaarheid van gebruikers is ingesteld op Beperkt.

De zichtbaarheid van gebruikers voor Explorers en Viewers te beperken (met uitzondering van Sitebeheerder Explorers):

- Navigeer naar de pagina Instellingen van de site.
- Selecteer Beperkt in de instelling Zichtbaarheid van gebruikers

Hieronder vindt u een lijst met de sitegebieden die worden beïnvloed wanneer Zichtbaarheid van gebruikers is ingesteld op Beperkt. Tenzij anders vermeld, is de functie voor alle gebruikers uitgeschakeld. Dit heeft alleen gevolgen voor Explorers of Viewers die geen beheerder zijn.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Gebied</td><td style="font-weight: bold;">Invloed</td></tr><tr><td>Zoeken</td><td>Gebruikersinformatie wordt niet weergegeven</td></tr><tr><td>Inhoudseigenaren</td><td>Gebruikersinformatie wordt niet weergegeven (Explorers en Viewers kunnen zichzelf niet zien, maar kunnen hun inhoud wel zien in Mijn inhoud)</td></tr><tr><td>Profielfoto's</td><td>Gebruikersinformatie wordt niet weergegeven</td></tr><tr><td>Abonnementen</td><td><p>Gebruikersinformatie wordt niet weergegeven</p><p>&nbsp;</p></td></tr><tr><td>Aanbevelingen</td><td>Vergelijkbare gebruikers worden niet weergegeven (alle gebruikers)</td></tr><tr><td>Tags toevoegen/bewerken</td><td>Explorers en Viewers kunnen tags zien, maar ze niet verwijderen of wijzigen</td></tr><tr><td>'Wie heeft deze weergave bekeken?'</td><td>Uitgeschakeld</td></tr><tr><td>Gebruiksanalyse Data opvragen</td><td>Uitgeschakeld</td></tr><tr><td>Dialoogvensters Machtigingen</td><td>Uitgeschakeld</td></tr><tr><td>Genoemd delen</td><td>Uitgeschakeld (alle gebruikers)</td></tr><tr><td>Meldingen</td><td><p>Uitgeschakeld (alle gebruikers)</p><p>Bestaande waarschuwingen gepauzeerd</p></td></tr><tr><td>Opmerkingen</td><td>Uitgeschakeld (alle gebruikers)</td></tr><tr><td>Openbare aangepaste weergaven</td><td><p>Uitgeschakeld (alle gebruikers)</p><p>Bestaande openbare aangepaste weergaven worden als privé weergegeven</p></td></tr><tr><td>Toegang aanvragen</td><td>Uitgeschakeld (alle gebruikers)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>Werkmappen uitgeschakeld op Desktop publiceren</p><p>Gebruikersinformatie wordt niet weergegeven op gebruikersfilters</p></td></tr><tr><td>Tableau Pulse</td><td>De knop om volgers te bekijken en te beheren verschijnt niet in de statistieken</td></tr><tr><td>Tableau Catalog (met <span class="mc-variable Variables.DM_sku variable">Databeheer</span>)</td><td><p>Gebruikersinformatie wordt niet weergegeven</p></td></tr></tbody></table>

Wanneer Zichtbaarheid van gebruikers is ingesteld op Beperkt, gedragen Tableau Server REST API- en Metadata API-aanroepen zich zoals beschreven in de bovenstaande tabel. Het blijft mogelijk om API-aanroepen te doen die verwijzen naar een bekende gebruikers-ID.

Gebruikers op een site kunnen interacties hebben met weergaven en deze wijzigen, bijvoorbeeld door filters toe te passen. Als die gebruiker zijn of haar aangepaste weergave met anderen deelt, of als de gebruiker iets maakt op basis van die aangepaste weergave (zoals een statistiek of een persoonlijke aangepaste weergave), dan wordt de naam van die gebruiker weergegeven in de URL. Zorg ervoor dat de URL voor deze aangepaste weergave alleen wordt verspreid naar gebruikers die de naam van die persoon mogen zien.

**Opmerking**: als een gebruiker lid is van meerdere sites, worden bij het invoeren van een e-mailadres op de aanmeldpagina voor Tableau Cloud de namen van alle sites waarvan de gebruiker lid is, geretourneerd.

### Best practices voor het beperken van de zichtbaarheid van gebruikers

Beheerders kunnen ook op de volgende manieren controleren of gebruikers- en groepsinformatie niet zichtbaar is:

- Configureer machtigingen om inhoud alleen aan de juiste partijen te verstrekken. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.
    - Met Beperkte zichtbaarheid van gebruikers worden gebruikersidentificatiegegevens verborgen in de zoekresultaten, maar kan er wel inhoud worden geretourneerd die de gebruiker heeft gepubliceerd, ook bij het zoeken op de naam van de eigenaar, als de zoeker toestemming heeft om die inhoud te bekijken.
    - Een gebruiker die een werkmap met een dubbele titel in hetzelfde project publiceert, krijgt mogelijk een waarschuwing te zien dat er al een werkmap met die titel bestaat.
- Pas indien nodig beveiliging op rijniveau toe.
- Controleer of de metadata in dashboards geen gebruikersinformatie bevatten.
- Controleer of de berekeningen die toegankelijk zijn voor gebruikers, geen gebruikersmetadata bevatten (bijvoorbeeld gebruikersfilters).

## Volledige zichtbaarheid van gebruikers herstellen

Wanneer beheerders de zichtbaarheid van gebruikers weer op Volledig zetten, blijven functies die voor alle gebruikers zijn uitgeschakeld door de beperkte zichtbaarheid van gebruikers (zoals opmerkingen en waarschuwingen), uitgeschakeld. Beheerders kunnen deze functies opnieuw inschakelen via de pagina Instellingen van de site.

Wanneer Zichtbaarheid van gebruikers is ingesteld op Volledig, blijven eerdere functie-instellingen niet behouden en worden de betreffende functies niet automatisch ingeschakeld.