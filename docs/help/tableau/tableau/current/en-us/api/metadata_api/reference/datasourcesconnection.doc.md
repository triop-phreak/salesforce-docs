---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71bd53ef3bd8ea7c5b86635cdce772ebf70e125fc5749078be18044224c6b942
title: DatasourcesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/datasourcesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a53c3fdb495e4137a82d9aa5f23dc45b9abe34823df33dd0b9ed656a9893d5fa
---
_menu_ Types

OBJECT

# DatasourcesConnection

Connection Type for Datasource

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DatasourcesConnection {  - # List of nodes - nodes: [[Datasource](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasource.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")