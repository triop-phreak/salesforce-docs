---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa544be9437c6839fc6757359b17decefad8480927b21e54ee681ba51942b297
title: CanHaveLabels_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/canhavelabels_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/canhavelabels_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1d62a6ab0fb12bbbcd0040b81f25bea1216cce43e71c6c66e24653813aa96381
---
_menu_ Types

INPUT\_OBJECT

# CanHaveLabels\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CanHaveLabels_Filter {  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone