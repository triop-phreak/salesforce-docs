---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e74166421be3d24e20eaf9cf702585af382b4d4021827cf0a8a7f60a254e35b
title: Warnable_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/warnable_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/warnable_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: b952d5eec5f7d3c0c552042ff91947c6b077c07c040f9b447b09238745a400f6
---
_menu_ Types

INPUT\_OBJECT

# Warnable\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input Warnable_Filter {  - # True if the content has an active data quality warning - hasActiveWarning: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if the content has an active data quality warning - hasActiveWarningWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone