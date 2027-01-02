---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59d50357bed1a80509b7d9df36c12be6e4e0bdeb8b625590ba24b63a6bc0df98
title: FlowColumnOutputFieldsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumnoutputfieldsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 90724d324598b7a002f24ce2a7a3bfd0cd7d31aa7c4e689d951eec457a453f98
---
_menu_ Types

OBJECT

# FlowColumnOutputFieldsConnection

Connection Type for FlowColumnOutputField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowColumnOutputFieldsConnection {  - # List of nodes - nodes: [[FlowColumnOutputField](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Metric_Metrics are time series data constructed from fields contained in views. \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metric.doc.html "Metric - Metrics are time series data constructed from fields contained in views.  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")