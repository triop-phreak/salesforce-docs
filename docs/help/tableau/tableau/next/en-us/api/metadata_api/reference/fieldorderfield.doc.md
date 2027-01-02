---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 124cc87582639f3f9432463c2d7ae1d2964f5b97f8c8cbd996fef888c01cb216
title: FieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/fieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/fieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 0feba85130ca8de269eba54229c14c786aa64a02d0da629a71a1a5d499b3d357
---
_menu_ Types

ENUM

# FieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/fieldsortorder.doc.html "FieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")