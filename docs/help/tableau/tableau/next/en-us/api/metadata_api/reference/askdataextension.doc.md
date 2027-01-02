---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d187833eb9bff8925e942962578aa2674836597a58a233ab90044f38683707a0
title: AskDataExtension
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/askdataextension.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/askdataextension.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: baad7fd8bb9961bfdb1ce097701f411382379a6869777b781a103c802c056e1f
---
_menu_ Types

OBJECT

# AskDataExtension

AskDataExtensions to base Tableau functionality.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type AskDataExtension {  - # Unique identifier used by the metadata API - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)!  - # Lens configured for the askData extension - lens: [Lens](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/lens.doc.html)  - # The dashboard that contains this askData extension - dashboard: [Dashboard](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboard.doc.html) - }   `

## [_link_](#require-by) Require by

- [AskDataExtensionsConnection_Connection Type for AskDataExtension_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/askdataextensionsconnection.doc.html "AskDataExtensionsConnection - Connection Type for AskDataExtension")

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Lens_Lenses are curated, embeddable Ask Data experiences. \*Introduced in Tableau Cloud June 2022 / Server 2022.3.\* \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/lens.doc.html "Lens - Lenses are curated, embeddable Ask Data experiences.  
    *Introduced in Tableau Cloud June 2022 / Server 2022.3.*  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")