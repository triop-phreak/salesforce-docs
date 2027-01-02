---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c442e00c5f318fdf8ce12e7f42d230abb740ed24d824968283122e4ba706962f
title: Over Advanced Management
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/nl-nl/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b60b23920aedae537c78e6b477da5a9a6c4d085cdc6bc9971db3d326c45ab82
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Tableau Advanced Management in Tableau Cloud

**Belangrijk:** vanaf 16 september 2024 is Advanced Management niet langer beschikbaar als onafhankelijke add-on. Advanced Management-functies zijn alleen beschikbaar als u Advanced Management eerder hebt aangeschaft of als u bepaalde licentie-edities aanschaft: Tableau Enterprise, Tableau Cloud+ of Tableau+ Bundle (beschikbaar voor Tableau Cloud), of Tableau Enterprise of Tableau Server+ (beschikbaar voor Tableau Server).

Tableau Advanced Management is een verzameling van functies die zijn ontworpen om verbeterde beveiligings-, beheer- en schaalbaarheidsmogelijkheden te bieden voor uw Tableau Cloud\-implementatie.

## Licenties voor Advanced Management

Advanced Management wordt in Tableau Cloud per implementatie in licentie gegeven als onderdeel van Tableau Enterprise, Tableau+ of Tableau+ Bundle.

- Advanced Management kan alleen worden gebruikt met een Tableau Cloud\-implementatie. Voor meer informatie over hoe u Advanced Management kunt kopen voor een bestaande Tableau Cloud\-implementatie, neemt u contact op met uw accountmanager.
- Als Advanced Management voor uw implementatie is verwijderd of gedeactiveerd, kunt u de functies die aan Advanced Management zijn gekoppeld, niet meer gebruiken.

## Functietabel

In de volgende tabel staan de functies die bij Advanced Management zijn inbegrepen:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Functie</th><th>Beschrijving</th><th>Vereisten om de functie te gebruiken</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> biedt een eenvoudige manier om inhoud tussen Tableau-projecten in uw <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-implementatie te kopiëren of te migreren.<p>Zie <a href="https://help.tableau.com/current/online/nl-nl/cmt-intro.htm" class="xref">Over Content Migration Tool van Tableau</a> voor meer informatie.</p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> moet worden geïnstalleerd op een versie van Microsoft Windows die .NET 4.6.1 ondersteunt (Windows 7 of hoger, Windows Server 2008R2 of hoger).</li></ul></td></tr><tr><td>Activiteitenlogboek</td><td>In het activiteitenlogboek worden gebeurtenissen op tenant- en siteniveau vastgelegd voor verdere controle en analyse. Afhankelijk van de gebeurtenis die u wilt bekijken, worden logboekdata geopend via de REST API van Tableau Cloud Manager (TCM) of Amazon Simple Storage Service (S3). De data worden in minder dan 15 minuten bijgewerkt en blijven tot 365 dagen bewaard.<p>Zie <a href="https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm" class="xref">Activiteitenlogboek</a> voor meer informatie.</p></td><td><ul><li><p>TCM REST API: vereist een Tableau-gebruiker met de rol Cloudbeheerder en een client die API-aanroepen kan doen. Zie <a href="https://help.tableau.com/current/api/cloud-manager/nl-nl/index.html" target="_blank">Overzicht van de TCM REST API</a> voor meer informatie.</p></li><li><p>Amazon S3: vereist een Amazon Web Services (AWS)-account, een Amazon S3-bucket om data te ontvangen en een AWS KMS-sleutel (Key Management Service). Zie <a href="https://help.tableau.com/current/online/nl-nl/activity_log_setup.htm" class="xref">Activiteitenlogboek instellen</a> voor meer informatie.</p></li></ul></td></tr><tr><td>Databehoud van Beheerdersinzichten</td><td>Databronnen van Beheerdersinzichten bewaren maximaal 365 dagen aan sitedata.<p>Zie <a href="https://help.tableau.com/current/online/nl-nl/adminview_insights.htm" class="xref">Beheerdersinzichten gebruiken om aangepaste weergaven te maken</a> voor meer informatie.</p></td><td>&nbsp;</td></tr><tr><td>Door de klant beheerde versleutelingssleutels</td><td>Met door de klant beheerde versleutelingssleutels krijgt u een extra beveiligingsniveau doordat u de data-extracten van uw site kunt versleutelen met een door de klant beheerde sitespecifieke sleutel. Zie <a href="https://help.tableau.com/current/online/nl-nl/to_customer_managed_encryption_keys.htm" class="xref">Door de klant beheerde versleutelingssleutels</a> voor meer informatie.</td><td>&nbsp;</td></tr><tr><td>Verhoogde sitecapaciteit</td><td>Met <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> krijgt u de volgende capaciteitsvergrotingen voor uw sites met licentie:<ul><li>Opslag tot 5 terabyte (TB)</li><li>Voorgestelde bestandsgrootte van 25 gigabyte (GB)</li></ul><p>Zie <a href="https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm" class="xref">Tableau Cloud-capaciteit</a> voor meer informatie over de capaciteit van de site.</p></td><td>&nbsp;</td></tr></tbody></table>

## Andere artikelen in deze sectie