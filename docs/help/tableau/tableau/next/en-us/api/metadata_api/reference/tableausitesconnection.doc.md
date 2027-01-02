---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9beecaeb1d99df51e27ecde70ec23810ca757946e5880b16cefcdd3b712c6ae
title: TableauSitesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tableausitesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableausitesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5e0937dca91d6456a2b39713f436e8ada839530a07b14308e0aa80ac8804f724
---
_menu_ Types

OBJECT

# TableauSitesConnection

Connection Type for TableauSite

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TableauSitesConnection {  - # List of nodes - nodes: [[TableauSite](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableausite.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")