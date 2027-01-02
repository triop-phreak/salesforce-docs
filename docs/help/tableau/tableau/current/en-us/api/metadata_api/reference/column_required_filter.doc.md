---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd17b7acab047500d98e77f8bedf702bdf0d4cd64699db3a016596a9823c3a2b
title: Column_Required_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/column_required_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/column_required_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3ae4248a58c94a24728e4651178acd9ff7ca5fadfa5b150648a791678718a0dc
---
_menu_ Types

INPUT\_OBJECT

# Column\_Required\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input Column_Required_Filter {  - # Name of column - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name of column - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone