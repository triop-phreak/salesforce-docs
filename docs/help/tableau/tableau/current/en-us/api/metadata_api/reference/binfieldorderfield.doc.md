---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d25d0e29b5b9481464d6556bb35c9123302aa52a2ef756e1c2e5efca44bad0de
title: BinFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/binfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/binfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5a4682d1dc50e97c3772ad9fe1979738295106d1702d8f769696b2bf2e97fe91
---
_menu_ Types

ENUM

# BinFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum BinFieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by fields count - FIELDS_COUNT  - # Sort by dataCategory - DATA_CATEGORY  - # Sort by dataType - DATA_TYPE  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME  - # Sort by role - ROLE - }   `

## [_link_](#require-by) Require by

- [BinFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/binfieldsortorder.doc.html "BinFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")