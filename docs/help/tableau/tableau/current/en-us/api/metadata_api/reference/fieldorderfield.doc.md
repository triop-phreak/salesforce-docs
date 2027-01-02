---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca443299d717efde2ee37889dbf442496a54ef5ab498628c2dc18fc1b0fb6294
title: FieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/fieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3c3e8efd9fec7f95c9e1150af178c57235595809d26c0a63eb94d4db6c2a5a14
---
_menu_ Types

ENUM

# FieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/fieldsortorder.doc.html "FieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")