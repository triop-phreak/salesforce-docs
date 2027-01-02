---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f5e84b41b1a8fc5101af2f6731e29bab4c85c023d7e18f03c13a903ac21a23f
title: FlowOutputStepsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowoutputstepsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputstepsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 53a861cbb022a627b989f160acbb989db91d7eac52100df6f272e36599baaf37
---
_menu_ Types

OBJECT

# FlowOutputStepsConnection

Connection Type for FlowOutputStep

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowOutputStepsConnection {  - # List of nodes - nodes: [[FlowOutputStep](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputstep.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")