---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00135136e0a33dc5a48328efa2af24df909e19760df2cc075d0ddd7b63980f0d
title: WarnableSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/warnablesortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/warnablesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: cdc0d5e4ca96dd577c0c7dcc081a1b0d336fc958cbef1c60cc9a93fc49c481ef
---
_menu_ Types

INPUT\_OBJECT

# WarnableSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input WarnableSortOrder {  - # GraphQL field to sort on - field: [WarnableOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/warnableorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone