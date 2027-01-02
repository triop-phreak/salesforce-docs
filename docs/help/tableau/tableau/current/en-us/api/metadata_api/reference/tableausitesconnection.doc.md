---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b44b09e8e0249573cb9303f7995edfb56b62250f44f61609d20343088ae0385e
title: TableauSitesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tableausitesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausitesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: d47487c2a8a842a54b3ca7bafa1a3fd2ae5c907be9cbf44c96e78c5612ba382f
---
_menu_ Types

OBJECT

# TableauSitesConnection

Connection Type for TableauSite

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TableauSitesConnection {  - # List of nodes - nodes: [[TableauSite](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausite.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")