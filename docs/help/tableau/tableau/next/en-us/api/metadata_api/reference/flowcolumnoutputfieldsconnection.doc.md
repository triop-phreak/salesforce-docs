---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aad32bc6e765b01c0d4c9c8407a04421c8449da271df0ba56bdd9d822c426217
title: FlowColumnOutputFieldsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowcolumnoutputfieldsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: dd74601a797f1035722fda4628632ef6ffc1cb748caaaa7665197d5524330b22
---
_menu_ Types

OBJECT

# FlowColumnOutputFieldsConnection

Connection Type for FlowColumnOutputField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowColumnOutputFieldsConnection {  - # List of nodes - nodes: [[FlowColumnOutputField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Metric_Metrics are time series data constructed from fields contained in views. \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/metric.doc.html "Metric - Metrics are time series data constructed from fields contained in views.  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")