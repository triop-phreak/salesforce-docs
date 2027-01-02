---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 213c62e03fc382edb47de4da2780a1bcbb91cf66c5b9df70b1fe8b543802c904
title: Certifiable_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/certifiable_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiable_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: be59718a9b6c9e28994264ea12da84ecba1d950d3c3212a8d3046cc1f50ee2e4
---
_menu_ Types

INPUT\_OBJECT

# Certifiable\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input Certifiable_Filter {  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # True if this content item contains an active data quality certification - isCertified: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if this content item contains an active data quality certification - isCertifiedWithin: [[Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone