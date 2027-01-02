---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95d0edeb104c92e7b21f5223ae165f3fa95d297bfb5776ba0585fd499a457cb7
title: EmbeddedDatasourcesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/embeddeddatasourcesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/embeddeddatasourcesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 69582ef2e0418d2b51588e176ef82a74933f1f637bb6680d0dfb2c360297b487
---
_menu_ Types

OBJECT

# EmbeddedDatasourcesConnection

Connection Type for EmbeddedDatasource

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type EmbeddedDatasourcesConnection {  - # List of nodes - nodes: [[EmbeddedDatasource](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/embeddeddatasource.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")

- [Workbook_Workbooks are used to package up Tableau visualizations (which are called "sheets" in the Metadata API) and data models (which are called "embedded data sources" when they are owned by a workbook)._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/workbook.doc.html "Workbook - Workbooks are used to package up Tableau visualizations (which are called \"sheets\" in the Metadata API) and data models (which are called \"embedded data sources\" when they are owned by a workbook).")