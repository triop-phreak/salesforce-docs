---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 712aa9296b41e14cdfec4be6e433711d1110ce50f77674b0e0f23e3eae3b48c9
title: TableAdditionalDetailsesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tableadditionaldetailsesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableadditionaldetailsesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: b47cd97d3a072c9a1d69f0d6dcbd1fe4f67a2435b5beff1578887730f2ae3c6f
---
_menu_ Types

OBJECT

# TableAdditionalDetailsesConnection

Connection Type for TableAdditionalDetails

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TableAdditionalDetailsesConnection {  - # List of nodes - nodes: [[TableAdditionalDetails](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableadditionaldetails.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")