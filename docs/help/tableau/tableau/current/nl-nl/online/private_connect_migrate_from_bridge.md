---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5dd1fc52cd2f25876bc25798e8ebd8ea1c9db1e6eb4fa06648318eb34d9de76
title: Migreren van Tableau Bridge naar Uitgaande privéverbinding
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6919a8868a89aa6bcaaf4b8fb9071890e42eef1a61281cde72ad70cf671a4033
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migreren van Tableau Bridge naar Uitgaande privéverbinding

Tableau Bridge, Data Connect en Privéverbinding voldoen alle aan de beveiligings- en netwerkvereisten die gangbaar zijn bij het werken met Tableau Cloud en privédata. In sommige gevallen biedt Privéverbinding een eenvoudigere oplossing die minder onderhoud vereist dan Tableau Bridge of Data Connect, en wellicht wilt u een werkmap of databron bijwerken zodat Privéverbinding wordt gebruikt in plaats van Tableau Bridge of Data Connect. U kunt een werkmap of databron bijwerken voor gebruik van Privéverbinding door de naam van de verbindingsserver (en indien nodig de poort) te wijzigen.

## Een databron of werkmap bijwerken om een privéverbinding te gebruiken

### Vereisten

U hebt de volgende informatie nodig:

- Het verbindingsadres voor de privéverbinding. De sitebeheerder en de cloudbeheerder hebben toegang tot het verbindingsadres.
- Het poortnummer voor de database, als dit verschilt van het huidige poortnummer. Het poortnummer is afhankelijk van de configuratie van de eindpuntservice in AWS. De persoon die de service heeft geconfigureerd (of die contact heeft gehad met de partij die dat heeft gedaan) moet weten of er een ander poortnummer nodig is. De sitebeheerder en de cloudbeheerder moeten dit ook weten.

### De verbindingsinformatie bijwerken

1. Selecteer Verkennen in het linkernavigatiedeelvenster.
2. Ga naar de gepubliceerde databron of werkmap.
3. Ga bij een databron naar het tabblad Verbindingen. Ga bij een werkboek naar het tabblad Databronnen.
4. Selecteer het menu Acties (...) voor de verbinding of databron en selecteer vervolgens Verbinding bewerken.
5. Wijzig Servernaam in het Verbindingsadres van de privéverbinding.
6. Wijzig Serverpoort in de nieuwe poort (indien een wijziging nodig is).
7. Wijzig Netwerktype in Tableau Cloud.
8. Selecteer Opslaan.

### Overwegingen voor assets met geplande extractvernieuwingen

- Wanneer u het Netwerktype wijzigt van Privénetwerk in Tableau Cloud, verandert het netwerktype dat wordt gebruikt door bestaande extractvernieuwingsschema's niet. Als u het netwerktype wijzigt voor een asset waaraan een bestaand extractvernieuwingsschema is gekoppeld, moet u een nieuw extractvernieuwingsschema maken.
- Extractvernieuwingen via privéverbindingen tellen mee voor [gelijktijdige vernieuwingen](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm#site-extract-refresh-capacity), terwijl dat niet het geval is voor bepaalde extractvernieuwingen met behulp van Tableau Bridge.