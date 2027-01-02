---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9468f114d5f6eada0feb70fcaf13d820325c26a5a3391dbecaa93e449c36216
title: WarnableSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/warnablesortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/warnablesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: eb056b4596f9632621797aa3eda1679bb4c2e5b9da7378a1294b0122a307b478
---
_menu_ Types

INPUT\_OBJECT

# WarnableSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input WarnableSortOrder {  - # GraphQL field to sort on - field: [WarnableOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/warnableorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone