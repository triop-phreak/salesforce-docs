---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36fc84b2abd1a6353033f1044e71c8fe86f342eca4601b34cee0c8a3e4aef951
title: ColumnField_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/columnfield_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/columnfield_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a16aeaa37d690ac88c15eab63256701dd4815be1d37a7b37d25e96df6675afad
---
_menu_ Types

INPUT\_OBJECT

# ColumnField\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input ColumnField_Filter {  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)]  - # True if the field is hidden - isHidden: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if the field is hidden - isHiddenWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Filter the output based on text query. - text: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")