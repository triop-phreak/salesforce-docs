---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18fcbcc40789f36d69ed0576196d5034009a0148812f0db5fe967ff1bf71c86b
title: Certifiable_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/certifiable_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/certifiable_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 76b2f2648a23a324245b4efa0b9e968f4f1c471847a5b3d00cf7a72744821d32
---
_menu_ Types

INPUT\_OBJECT

# Certifiable\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input Certifiable_Filter {  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # True if this content item contains an active data quality certification - isCertified: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if this content item contains an active data quality certification - isCertifiedWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone