---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95854986905d0f7abd3787d2ba3c2820d4b153b9806c364bac05d4bde1a15fa0
title: TableAdditionalDetailsSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tableadditionaldetailssortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableadditionaldetailssortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3dcca48d61cd8214d9f6249d7772b8431cbf69f7b1e54646f1b52efbdfea0ce1
---
_menu_ Types

INPUT\_OBJECT

# TableAdditionalDetailsSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input TableAdditionalDetailsSortOrder {  - # GraphQL field to sort on - field: [TableAdditionalDetailsOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableadditionaldetailsorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")