---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44780dbf054e225778bf0f409ccc914320221a26b5cad11a88ba651ae4a3ee71
title: TableauSite_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tableausite_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableausite_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 247510e84bedd58f9492d65ca8a5034ba39bb7e7eea1c880e99889070d220878
---
_menu_ Types

INPUT\_OBJECT

# TableauSite\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input TableauSite_Filter {  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Name shown in server - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server - nameWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")