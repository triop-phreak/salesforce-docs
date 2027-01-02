---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a157223997fa07b7d5e25a25f04100b8632e2284c9c0e1a68957a0448768665
title: NodesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/nodesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/nodesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: bb72479af2fa18046726c470c084e540d0e04679870e14320a4cfa908ac9b7c9
---
_menu_ Types

OBJECT

# NodesConnection

Connection Type for Node

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type NodesConnection {  - # List of nodes - nodes: [[Node](https://help.tableau.com/current/api/metadata_api/en-us/reference/node.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone