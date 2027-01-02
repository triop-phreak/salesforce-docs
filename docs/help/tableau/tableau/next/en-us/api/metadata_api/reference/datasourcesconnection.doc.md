---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56114acd78b3019e912ca84be1f6280e03507a8e3011552cf5fd5aa32f8b1ecf
title: DatasourcesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datasourcesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourcesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: faf798b0bdb8e93e68fe0dd10bac73e1cc716bdd2a2cd1abb28b7fb16cb8963f
---
_menu_ Types

OBJECT

# DatasourcesConnection

Connection Type for Datasource

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DatasourcesConnection {  - # List of nodes - nodes: [[Datasource](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasource.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")