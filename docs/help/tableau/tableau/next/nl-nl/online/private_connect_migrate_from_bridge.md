---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fbba972de12cae863e276649178c7b0738356d47509f7dcbd448ae278fb229d
title: Migreren van Tableau Bridge naar Uitgaande privéverbinding
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ea7e83a0f04b59292d27669396f05b6f33bad6ddff27506d83808f75e32275e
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
- Extractvernieuwingen via privéverbindingen tellen mee voor [gelijktijdige vernieuwingen](https://help.tableau.com/v0.0/online/nl-nl/to_site_capacity.htm#site-extract-refresh-capacity), terwijl dat niet het geval is voor bepaalde extractvernieuwingen met behulp van Tableau Bridge.