---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a78fa81e5eb4e2818563b224ce594718c27966955269239d273df7f90e62111d
title: AskDataExtensionsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/askdataextensionsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextensionsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: bc0bcde4b4bbc2aa73df59141a2847a45d3e3c9d0555be471d64860618ac3b01
---
_menu_ Types

OBJECT

# AskDataExtensionsConnection

Connection Type for AskDataExtension

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type AskDataExtensionsConnection {  - # List of nodes - nodes: [[AskDataExtension](https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextension.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Lens_Lenses are curated, embeddable Ask Data experiences. \*Introduced in Tableau Cloud June 2022 / Server 2022.3.\* \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/lens.doc.html "Lens - Lenses are curated, embeddable Ask Data experiences.  
    *Introduced in Tableau Cloud June 2022 / Server 2022.3.*  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")