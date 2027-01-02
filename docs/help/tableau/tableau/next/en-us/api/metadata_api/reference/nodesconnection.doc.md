---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a3d76fe6b584429ffe2b29991ab3d0103ae5e195e89475007ab16a6981d4986
title: NodesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/nodesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/nodesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6d3724ff3acb403747a1ab01a6d724005255f3bcf2dcfd14e7963f875d2d4e41
---
_menu_ Types

OBJECT

# NodesConnection

Connection Type for Node

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type NodesConnection {  - # List of nodes - nodes: [[Node](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/node.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone