---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf466d277db8c2e0d763506951740b9d090985b4829c8be8fe51e049cba1a2b2
title: FlowColumnInputField_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumninputfield_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfield_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 488a7edbe09b178dd8847ac44a797a285865574308c4186a5a2778b3dd6ac680
---
_menu_ Types

INPUT\_OBJECT

# FlowColumnInputField\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowColumnInputField_Filter {  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")