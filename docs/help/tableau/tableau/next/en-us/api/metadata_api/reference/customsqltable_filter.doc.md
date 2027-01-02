---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7e1adb3a3e9936f2c3ebc124846ffe59099bf8d0dbe4e9c86a712fe62093ee9
title: CustomSQLTable_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/customsqltable_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/customsqltable_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: dc67615029038c7e7008c0f6912db948e051cf211d9cc2cdda73cc613294e1e3
---
_menu_ Types

INPUT\_OBJECT

# CustomSQLTable\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CustomSQLTable_Filter {  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)]  - # True if the query is unsupported by Tableau Catalog, in which case lineage may - # be incomplete - isUnsupportedCustomSql: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)  - # True if the query is unsupported by Tableau Catalog, in which case lineage may - # be incomplete - isUnsupportedCustomSqlWithin: [[Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)]  - # Filter the output based on text query. - text: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [CloudFile_A cloud file connection_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/cloudfile.doc.html "CloudFile - A cloud file connection")

- [Database_A database containing tables_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/database.doc.html "Database - A database containing tables")

- [DatabaseServer_A database server connection_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databaseserver.doc.html "DatabaseServer - A database server connection")

- [DatabaseTable_A table that is contained in a database_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databasetable.doc.html "DatabaseTable - A table that is contained in a database")

- [DataCloud_A Data Cloud connection \*Available in Tableau Cloud February 2024 / Server 2024.2 and later.\*_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datacloud.doc.html "DataCloud - A Data Cloud connection  
    *Available in Tableau Cloud February 2024 / Server 2024.2 and later.*")

- [File_A file connection_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/file.doc.html "File - A file connection")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [WebDataConnector_A web data connector_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/webdataconnector.doc.html "WebDataConnector - A web data connector")