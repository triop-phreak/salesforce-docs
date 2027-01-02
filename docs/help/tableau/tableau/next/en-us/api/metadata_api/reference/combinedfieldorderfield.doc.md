---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c78a57f2193bd1fd110392245733bbecb67a294c3afb86dc9d02147fb4d9c2ee
title: CombinedFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/combinedfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/combinedfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a97d515bb93ade2293eabb8509ee0ae9942060d4d492511728540fab7b8360ad
---
_menu_ Types

ENUM

# CombinedFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum CombinedFieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by fields count - FIELDS_COUNT  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [CombinedFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/combinedfieldsortorder.doc.html "CombinedFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")