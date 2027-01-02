---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a066b5a63feb376b02c6ec2ecdec5d400155d144273958b117a7f32384f412eb
title: EmbeddedDatasourcesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/embeddeddatasourcesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/embeddeddatasourcesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 51ddbc4bbf887ea9cfc067f7b660666a340c417435bd7eb3e81cfde3f7d76c71
---
_menu_ Types

OBJECT

# EmbeddedDatasourcesConnection

Connection Type for EmbeddedDatasource

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type EmbeddedDatasourcesConnection {  - # List of nodes - nodes: [[EmbeddedDatasource](https://help.tableau.com/current/api/metadata_api/en-us/reference/embeddeddatasource.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")

- [Workbook_Workbooks are used to package up Tableau visualizations (which are called "sheets" in the Metadata API) and data models (which are called "embedded data sources" when they are owned by a workbook)._](https://help.tableau.com/current/api/metadata_api/en-us/reference/workbook.doc.html "Workbook - Workbooks are used to package up Tableau visualizations (which are called \"sheets\" in the Metadata API) and data models (which are called \"embedded data sources\" when they are owned by a workbook).")