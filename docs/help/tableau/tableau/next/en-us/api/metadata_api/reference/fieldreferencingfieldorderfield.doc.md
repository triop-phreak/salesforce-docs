---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e5f3ecfd755403e8293aba9dd16c39ba5e14418e758e3cb053a44e1b251f9f3
title: FieldReferencingFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/fieldreferencingfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/fieldreferencingfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 08e84224b13d1aa9928e5c0b164474d266ad456119c50c525d7011dea4145c42
---
_menu_ Types

ENUM

# FieldReferencingFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FieldReferencingFieldOrderField {  - # Sort by fields count - FIELDS_COUNT  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [FieldReferencingFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/fieldreferencingfieldsortorder.doc.html "FieldReferencingFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")