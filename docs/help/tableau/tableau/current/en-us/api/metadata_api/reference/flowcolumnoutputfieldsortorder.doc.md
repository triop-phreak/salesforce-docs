---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea0e58719be3171dd0d3c3270ed6ca364d7559189be6261327215b4d566143d2
title: FlowColumnOutputFieldSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumnoutputfieldsortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 22c47fe46003ca13dbfe6f8b4b1e183cdc20da11b4f6b77ac34dbb74fd0c9e43
---
_menu_ Types

INPUT\_OBJECT

# FlowColumnOutputFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowColumnOutputFieldSortOrder {  - # GraphQL field to sort on - field: [FlowColumnOutputFieldOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Metric_Metrics are time series data constructed from fields contained in views. \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/metric.doc.html "Metric - Metrics are time series data constructed from fields contained in views.  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")