---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1104673e15e9cfe6cabd71dd382119d71c67fb0c3ea76c16a54e34682efdfb7a
title: LinkedFlowSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/linkedflowsortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflowsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 708bad4df1b7b679f31d6231946a51ae430fd9bad49f20265e0337ec32f38cfb
---
_menu_ Types

INPUT\_OBJECT

# LinkedFlowSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input LinkedFlowSortOrder {  - # GraphQL field to sort on - field: [LinkedFlowOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedfloworderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")