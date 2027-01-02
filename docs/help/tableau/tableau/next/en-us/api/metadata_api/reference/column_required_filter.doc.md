---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1ed512540e535ce3ad3926e0bf3ab4c528f8f9fb8d0828751c78d5be77e3517
title: Column_Required_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/column_required_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column_required_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ecaebfa68b8a6b31dbebb21f26cf4d0ced94cbd38bbb51893cd392c52c300e02
---
_menu_ Types

INPUT\_OBJECT

# Column\_Required\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input Column_Required_Filter {  - # Name of column - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Name of column - nameWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone