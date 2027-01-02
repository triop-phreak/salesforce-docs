---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 517b123000c2e4e7fe7976f81cd1fc7e96d1b86cc480f82ce35f32d8d88c836b
title: CombinedSetFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/combinedsetfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/combinedsetfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 30dea8edbd0a7607e58ddd38b54b100a75d38067429fa3da8ec46da43a834690
---
_menu_ Types

ENUM

# CombinedSetFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum CombinedSetFieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by fields count - FIELDS_COUNT  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [CombinedSetFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/combinedsetfieldsortorder.doc.html "CombinedSetFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")