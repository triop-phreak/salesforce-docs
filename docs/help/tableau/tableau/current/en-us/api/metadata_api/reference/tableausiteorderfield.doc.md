---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98b2d3131d430326b3dbb37243fb5cb35568bbc405c7200d16e9b1ec986a4874
title: TableauSiteOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tableausiteorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausiteorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: baf51eabfbb0f9514b3566e4c4d9d8611af43a4c717e5f6e4d4943a726fee09d
---
_menu_ Types

ENUM

# TableauSiteOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TableauSiteOrderField {  - # Sort by id - ID  - # Sort by luid - LUID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [TableauSiteSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausitesortorder.doc.html "TableauSiteSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")