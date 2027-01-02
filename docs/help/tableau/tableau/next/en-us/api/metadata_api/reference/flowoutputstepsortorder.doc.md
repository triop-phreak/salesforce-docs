---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06ac68f2c65765bfdac5b3ce04946115040965758fc257f2855c5de646d10e3e
title: FlowOutputStepSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowoutputstepsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputstepsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1957941155fbc7bf83f980b672003e5161eb2c1305b6a3fbcadf0b02c3b28237
---
_menu_ Types

INPUT\_OBJECT

# FlowOutputStepSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowOutputStepSortOrder {  - # GraphQL field to sort on - field: [FlowOutputStepOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputsteporderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")