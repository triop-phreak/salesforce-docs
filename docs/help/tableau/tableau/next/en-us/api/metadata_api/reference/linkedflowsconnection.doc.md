---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 312f323e7a46f6de8a85b602554e4a2f6918e712c8200d987fc072e387962a55
title: LinkedFlowsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/linkedflowsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/linkedflowsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a3ead704b3934a760194e3114a70788c199faf075384c6a20fdf4be0c7bb7c57
---
_menu_ Types

OBJECT

# LinkedFlowsConnection

Connection Type for LinkedFlow

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type LinkedFlowsConnection {  - # List of nodes - nodes: [[LinkedFlow](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/linkedflow.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")