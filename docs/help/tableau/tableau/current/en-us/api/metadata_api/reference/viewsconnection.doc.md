---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90105a5eb4bc8785bd986749c88fabb082ee0f80f83c0e35cd78f49d4d0efef2
title: ViewsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/viewsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/viewsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 77cfed9231fadde4d44d0ed475a36b37d80e5fbfcf930067286d07ad4ae2242a
---
_menu_ Types

OBJECT

# ViewsConnection

Connection Type for View

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type ViewsConnection {  - # List of nodes - nodes: [[View](https://help.tableau.com/current/api/metadata_api/en-us/reference/view.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Tag_A tag associated with content items_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")

- [Workbook_Workbooks are used to package up Tableau visualizations (which are called "sheets" in the Metadata API) and data models (which are called "embedded data sources" when they are owned by a workbook)._](https://help.tableau.com/current/api/metadata_api/en-us/reference/workbook.doc.html "Workbook - Workbooks are used to package up Tableau visualizations (which are called \"sheets\" in the Metadata API) and data models (which are called \"embedded data sources\" when they are owned by a workbook).")