---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d3ab0c7b9ea80238b5d7742f22dfee910bf08788737fa4a2b37fad6a7c9878e
title: CanHaveLabels_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/canhavelabels_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/canhavelabels_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: dbd80429d6f9783a6b576f7ac714098a6afad7052bd8cd916834ae39211997cb
---
_menu_ Types

INPUT\_OBJECT

# CanHaveLabels\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CanHaveLabels_Filter {  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone