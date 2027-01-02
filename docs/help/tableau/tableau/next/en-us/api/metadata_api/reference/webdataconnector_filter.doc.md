---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c413c396bf5a849f25cb52734bbd9f09e8d6d6fe6760d4b0a0c7ec2bdf1bd65d
title: WebDataConnector_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/webdataconnector_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/webdataconnector_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6492fa9c8f5b185c204d381ee71e3a595ab4210f22c86ce2943ce2f628cad237
---
_menu_ Types

INPUT\_OBJECT

# WebDataConnector\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input WebDataConnector_Filter {  - # True if the database has an active data quality warning - hasActiveWarning: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if the database has an active data quality warning - hasActiveWarningWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # True if this database contains an active data quality certification - isCertified: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if this database contains an active data quality certification - isCertifiedWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # A web data connector is always embedded in Tableau content - isEmbedded: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # A web data connector is always embedded in Tableau content - isEmbeddedWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Unique identifier used by the Metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the Metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)]  - # The name of the project in which the database is visible. Will be empty if the - # database is not in a project. - projectName: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # The name of the project in which the database is visible. Will be empty if the - # database is not in a project. - projectNameWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # The type of web data connector - connectionType: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # The type of web data connector - connectionTypeWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Filter the output based on text query. - text: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")