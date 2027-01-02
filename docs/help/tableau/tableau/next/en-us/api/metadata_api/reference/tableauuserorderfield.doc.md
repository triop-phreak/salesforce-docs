---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b40616650f595636fdf7160c635fba330412e2845f4e5d229d00b51bfb7645db
title: TableauUserOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tableauuserorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableauuserorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c2abaae3c8824b1457c62974df346f1f49b1e5ad09a9ac693ed5b46fa57d7e51
---
_menu_ Types

ENUM

# TableauUserOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TableauUserOrderField {  - # Sort by domain - DOMAIN  - # Sort by email - EMAIL  - # Sort by id - ID  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by username - USERNAME - }   `

## [_link_](#require-by) Require by

- [TableauUserSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableauusersortorder.doc.html "TableauUserSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")