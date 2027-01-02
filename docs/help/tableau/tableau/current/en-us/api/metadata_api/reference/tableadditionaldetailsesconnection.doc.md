---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c86589b9c7fdf4a48c13872c454bb48050913949507bdef764e68b2da4b61742
title: TableAdditionalDetailsesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tableadditionaldetailsesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetailsesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8f880667065da62adcb58ba26ab44c61593a75622aaf038dcb2b67242fa53eb8
---
_menu_ Types

OBJECT

# TableAdditionalDetailsesConnection

Connection Type for TableAdditionalDetails

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TableAdditionalDetailsesConnection {  - # List of nodes - nodes: [[TableAdditionalDetails](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetails.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")