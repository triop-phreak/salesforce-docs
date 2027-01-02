---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 269fa660ed9eb8ffcd7bcad2f446c38b985a7a7b61819ccc3fa49aea55f60ca2
title: LinkedFlowsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/linkedflowsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflowsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3ad79a21a0a803f0d398d9c61d7564fc6fe2a811f0fa0145ce463492f4739176
---
_menu_ Types

OBJECT

# LinkedFlowsConnection

Connection Type for LinkedFlow

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type LinkedFlowsConnection {  - # List of nodes - nodes: [[LinkedFlow](https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflow.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")