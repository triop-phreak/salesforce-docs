---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7061718faefcf4b2bf86df2bedda64b00cbd0c1a501694a24c6472ddeb4a89af
title: CloudFile_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/cloudfile_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfile_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c01d7dcf55216d69877c691b1e0f2b4e2b4281983bf2e20a3eaf9e5a573ef98a
---
_menu_ Types

INPUT\_OBJECT

# CloudFile\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CloudFile_Filter {  - # True if the database has an active data quality warning - hasActiveWarning: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if the database has an active data quality warning - hasActiveWarningWithin: [[Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server - luidWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # True if this database contains an active data quality certification - isCertified: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if this database contains an active data quality certification - isCertifiedWithin: [[Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # True if this file is embedded in Tableau content, e.g., a packaged workbook - isEmbedded: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if this file is embedded in Tableau content, e.g., a packaged workbook - isEmbeddedWithin: [[Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Unique identifier used by the Metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the Metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)]  - # The name of the project in which the database is visible. Will be empty if the - # database is not in a project. - projectName: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # The name of the project in which the database is visible. Will be empty if the - # database is not in a project. - projectNameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Connection type shortname - connectionType: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Connection type shortname - connectionTypeWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Filter the output based on text query. - text: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")