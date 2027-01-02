---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e9a4ba9f4d9c7dcfd2b22b8403315a3bd9eca79b5128a60f5f4c72fee85722a
title: Datasource_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/datasource_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/datasource_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 49f88a33f1e2634be88a5897a823a03281000109fa63dadf06a97bdfcfaf679b
---
_menu_ Types

INPUT\_OBJECT

# Datasource\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input Datasource_Filter {  - # True if the datasource contains unsupported custom SQL, in which case lineage - # may be incomplete - containsUnsupportedCustomSql: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if the datasource contains unsupported custom SQL, in which case lineage - # may be incomplete - containsUnsupportedCustomSqlWithin: [[Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/current/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")