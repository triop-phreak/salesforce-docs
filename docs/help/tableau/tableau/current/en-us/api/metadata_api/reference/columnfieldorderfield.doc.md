---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e9f2837513c7ff848ecdee06edb175c425029320f1c1b73184b5f2329854e04
title: ColumnFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/columnfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f77373eae2f86d58b790f40a688b02ddc718bf0e4eea84d9327e31f105500113
---
_menu_ Types

ENUM

# ColumnFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum ColumnFieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by dataCategory - DATA_CATEGORY  - # Sort by dataType - DATA_TYPE  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME  - # Sort by role - ROLE - }   `

## [_link_](#require-by) Require by

- [ColumnFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfieldsortorder.doc.html "ColumnFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")