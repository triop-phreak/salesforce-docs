---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 982e4a63c9e725fec971372338e12411fc61f21698ea3eedecd3dd497153c026
title: FlowOutputStepsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowoutputstepsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstepsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: cc8518b569d8858d4bec02b543ad2f396c4bad01097d60f8d4129e1d0f998a43
---
_menu_ Types

OBJECT

# FlowOutputStepsConnection

Connection Type for FlowOutputStep

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowOutputStepsConnection {  - # List of nodes - nodes: [[FlowOutputStep](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstep.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")