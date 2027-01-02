---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 284717928c1ed8690290574bf56a4a82349ad5e8eed31fb916f4ac9e46e190ee
title: "Uitgaande privéverbinding instellen: Tableau Cloud"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 580de1201eecf9d0a1d3dd73f00627668abbfb6f4975e4300f2f6c7e57167ae8
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding instellen: Tableau Cloud

Cloudbeheerders kunnen privéverbindingen maken, bewerken en verwijderen in Tableau Cloud Manager (TCM). Ze kunnen ook privéverbindingen toewijzen aan sites, en verbindingsinformatie verstrekken aan Creators en de groepen die hen ondersteunen.

## Vereisten

- **De AWS-eindpuntservice en de AWS-gehoste dataprovider zijn ingesteld.** Zie de onderwerpen voor [Uitgaande privéverbinding instellen: AWS](https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws.htm) voor informatie over het instellen van AWS en de AWS-gehoste dataprovider.
- **U bent een cloudbeheerder** en kunt Tableau Cloud Manager (TCM) gebruiken.
- **U ziet het tabblad Privéverbinding in de TCM-instellingen.** Het tabblad Privéverbinding wordt weergegeven wanneer u Tableau Cloud gebruikt met een Enterprise- of Tableau+-licentieversie en wanneer u ten minste één uitbreidingslicentie voor Privéverbinding-eindpunten hebt.
- **TCM toont de beschikbare capaciteit van de privéverbinding.** Boven de tabel met privéverbindingen wordt de capaciteit weergegeven als X/Y, waarbij X het huidige aantal privéverbindingen is en Y het maximale aantal. Als er geen capaciteit beschikbaar is, verwijder dan een privéverbinding of neem contact op met uw Tableau-accountmanager om meer capaciteit te bespreken.
- **U kent de naam van de AWS-eindpuntservice.** De naam van de eindpuntservice begint met 'com.amazonaws.vpce' en ziet er ongeveer zo uit: `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. Mogelijk kunt u zelf de naam van de eindpuntservice achterhalen. Het kan ook zijn dat u hiervoor een externe partij moet inschakelen. Dat hangt af van de dataprovider. Zie de onderwerpen onder [Uitgaande privéverbinding instellen: AWS](https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws.htm) voor meer informatie.
- **U bent op de hoogte van de voorwaarden en beperkingen rondom het verbinden met een aangepast adres.** Zie de onderwerpen onder [Uitgaande privéverbinding instellen: AWS](https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws.htm) voor meer informatie.

### Een privéverbinding maken

1. Log in bij Tableau Cloud Manager (TCM).
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.
4. Selecteer Maken.

In het dialoogvenster Privéverbinding maken:

1. Voer een naam in. Cloudbeheerders en sitebeheerders kunnen de naam van de privéverbinding zien. Dit heeft geen functioneel effect op de privéverbinding, maar kan beheerders helpen deze privéverbinding van andere te onderscheiden.
2. U kunt desgewenst een beschrijving invoeren. Cloudbeheerders en sitebeheerders kunnen de beschrijving van de privéverbinding zien. Dit heeft geen functioneel effect op de privéverbinding, maar kan beheerders helpen om privéverbindingen van elkaar te onderscheiden.
3. Selecteer een regio. Selecteer de regio voor uw Tableau Cloud-site. De regio komt ook overeen met de IAM ARN die is toegestaan als principal op de AWS-eindpuntservice. Voor privéverbindingen met Athena, Heroku Postgres of Teradata Vantage Cloud moeten uw Tableau Cloud-site en door AWS gehoste dataprovider zich in dezelfde AWS-regio bevinden. Zie [IP-adressen voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud) voor een tabel met Tableau Cloud-pods en bijbehorende regio's.
4. Ga naar de Eindpuntservicenaam vanuit AWS. De naam van de eindpuntservice begint met 'com.amazonaws.vpce'.
5. Indien vereist of toegestaan door de eindpuntservice voert u het aangepaste adres van de eindpuntservice in. De groep die de AWS-eindpuntservice beheert, kan u helpen bepalen of u over deze optie beschikt of dat u een aangepast adres in dit veld nodig hebt.
6. Selecteer Maken om de privéverbinding te maken.

![Het dialoogvenster Privéverbinding maken](/tableau/current/nl-nl/online/nl-nl/Img/private_connect_create_private_connection.png)

De nieuwe privéverbinding wordt toegevoegd aan de tabel met privéverbindingen en begint in de status Allocating (wordt toegewezen).

## Status van privéverbinding

Selecteer Synchroniseren in het menu Acties (...) van de privéverbinding om te controleren op updates in de status van de privéverbinding.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Status</strong></td><td><strong>Beschrijving</strong></td><td><strong>Volgende stappen</strong></td></tr><tr><td>Allocating</td><td>De privéverbinding wordt ingericht. Deze status geeft aan dat de bewerking in behandeling is en kan worden afgerond als succesvol of mislukt.</td><td>Selecteer <span class="uicontrol">Synchroniseren</span> in de het menu <span class="uicontrol">Acties</span> (...) om de status elke paar minuten te controleren totdat deze verandert. Als de status niet verandert en blijft staan op Allocating (wordt toegewezen), controleer dan of uw Tableau Cloud-site en de eindpuntservice zich in hetzelfde AWS-gebied bevinden.</td></tr><tr><td>PendingAcceptance</td><td>Er wordt gewacht met inrichten omdat de privéverbinding moet worden geaccepteerd door de eindpuntservice in AWS.</td><td>Accepteer de verbinding in AWS. Desgewenst kunt u de eindpuntservice in AWS zo configureren dat er geen acceptatie nodig is.</td></tr><tr><td>RejectedRemotely</td><td>De privéverbinding werd afgewezen door de eindpuntservice in AWS. Dit is een foutstatus.</td><td>Zorg ervoor dat de eindpuntservice zo is geconfigureerd dat verbindingen vanuit Tableau Cloud zijn toegestaan. Controleer of de IAM ARN een toegestane principal is op de AWS-eindpuntservice.</td></tr><tr><td>Ready</td><td>De inrichting is voltooid en de privéverbinding kan aan sites worden toegewezen.</td><td>Selecteer <span class="uicontrol">Toewijzen aan sites</span> in de het menu <span class="uicontrol">Acties</span> (...) om de privéverbinding aan sites toe te wijzen. Nadat een privéverbinding aan een site is toegewezen, kunnen sitebeheerders deze zien op het tabblad <span class="uicontrol">Privéverbinding</span> van in de site-instellingen, en kunnen Creators de verbinding gebruiken om inhoud te maken.</td></tr><tr><td>Inactive</td><td>De privéverbinding is geconfigureerd, maar is inactief. Als de status 30 dagen Inactive (Inactief) is, wordt de privéverbinding verwijderd.</td><td>Verwijder de privéverbinding als deze niet wordt gebruikt of verhelp de oorzaak voor de status Inactive.</td></tr></tbody></table>

![Een tabel met privéverbindingen van een cloudbeheerder](/tableau/current/nl-nl/online/nl-nl/Img/private_connect_cloud_admin_private_connection_table.png)

## Een privéverbinding toewijzen aan sites

Zodra de status van een privéverbinding Ready (Gereed) is, kan de verbinding aan sites worden toegewezen. Nadat een privéverbinding aan een site is toegewezen, kunnen sitebeheerders deze zien op het tabblad Privéverbinding van in de site-instellingen, en kunnen Creators de verbinding gebruiken om werkmappen en databronnen te maken. Dataverkeer dat een privéverbinding gebruikt, verloopt nooit via het openbare internet.

Een privéverbinding aan sites toewijzen:

1. Zoek de privéverbinding in de lijst met privéverbindingen.
2. Selecteer Toewijzen aan sites in het menu Acties (...).
3. Selecteer of deselecteer sites om de toewijzing van de privéverbinding te wijzigen. U kunt naar sites zoeken met behulp van de zoekbalk. U kunt ook het selectievakje in de tabelkop aanvinken om alle sites te selecteren of juist te deselecteren. Het nummer op de knop Toewijzing opslaan geeft het totale aantal sites aan waaraan de privéverbinding wordt toegewezen.
4. Selecteer Toewijzing opslaan.

## De beschrijving van de privéverbinding bewerken

De beschrijving van een privéverbinding bewerken:

1. Zoek de privéverbinding in de lijst met privéverbindingen.
2. Selecteer Beschrijving bewerken in het menu Acties (...).
3. Bewerk de beschrijving.
4. Selecteer Opslaan.

De beschrijving heeft geen functioneel effect op de privéverbinding, maar kan beheerders helpen om twee privéverbindingen van elkaar te onderscheiden.

## Een privéverbinding verwijderen

Een privéverbinding verwijderen:

1. Zoek de privéverbinding in de lijst met privéverbindingen.
2. Selecteer Verwijderen in het menu Acties (...).
3. Selecteer Verwijderen in het dialoogvenster **Privéverbinding verwijderen**.

U kunt deze verwijdering niet ongedaan maken. Nadat de privéverbinding is verwijderd, werken de werkmappen en databronnen die de verbinding gebruiken, niet meer. Bovendien worden de verbroken werkmappen en databronnen niet hersteld als u de privéverbinding opnieuw aanmaakt. Dit is omdat aan elke privéverbinding bij het aanmaken een uniek verbindingsadres wordt toegewezen. Als echter zowel de verwijderde privéverbinding als de opnieuw gemaakte privéverbinding, een aangepast adres gebruiken en die adressen hetzelfde zijn, dan blijven de werkmappen en databronnen wel werken nadat de privéverbinding is verwijderd en opnieuw aangemaakt.