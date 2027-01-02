---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2d5dfe6381a4eb5333cc01f683ac6f6267ed16b6fce4d078ce9e6b8e991b1f9
title: AskDataExtension
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/askdataextension.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextension.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c65947fa053f455576a9f87ead0ed05fb334e1c899264d9a7286b4e80e585cec
---
_menu_ Types

OBJECT

# AskDataExtension

AskDataExtensions to base Tableau functionality.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type AskDataExtension {  - # Unique identifier used by the metadata API - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)!  - # Lens configured for the askData extension - lens: [Lens](https://help.tableau.com/current/api/metadata_api/en-us/reference/lens.doc.html)  - # The dashboard that contains this askData extension - dashboard: [Dashboard](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboard.doc.html) - }   `

## [_link_](#require-by) Require by

- [AskDataExtensionsConnection_Connection Type for AskDataExtension_](https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextensionsconnection.doc.html "AskDataExtensionsConnection - Connection Type for AskDataExtension")

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Lens_Lenses are curated, embeddable Ask Data experiences. \*Introduced in Tableau Cloud June 2022 / Server 2022.3.\* \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lens.doc.html "Lens - Lenses are curated, embeddable Ask Data experiences.  
    *Introduced in Tableau Cloud June 2022 / Server 2022.3.*  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")