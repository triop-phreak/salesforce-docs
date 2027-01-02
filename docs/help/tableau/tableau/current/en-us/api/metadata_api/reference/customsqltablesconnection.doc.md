---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d44ceac67aa8157a782ed1330c6b9dcea18cb2f1fe7ff0209f2b600f5d39a1
title: CustomSQLTablesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/customsqltablesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltablesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 449789a9bdd1515de04dd72582a230d5359488edf5584b04637350806481f341
---
_menu_ Types

OBJECT

# CustomSQLTablesConnection

Connection Type for CustomSQLTable

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type CustomSQLTablesConnection {  - # List of nodes - nodes: [[CustomSQLTable](https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltable.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [CloudFile_A cloud file connection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfile.doc.html "CloudFile - A cloud file connection")

- [Database_A database containing tables_](https://help.tableau.com/current/api/metadata_api/en-us/reference/database.doc.html "Database - A database containing tables")

- [DatabaseServer_A database server connection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserver.doc.html "DatabaseServer - A database server connection")

- [DatabaseTable_A table that is contained in a database_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable.doc.html "DatabaseTable - A table that is contained in a database")

- [DataCloud_A Data Cloud connection \*Available in Tableau Cloud February 2024 / Server 2024.2 and later.\*_](https://help.tableau.com/current/api/metadata_api/en-us/reference/datacloud.doc.html "DataCloud - A Data Cloud connection  
    *Available in Tableau Cloud February 2024 / Server 2024.2 and later.*")

- [File_A file connection_](https://help.tableau.com/current/api/metadata_api/en-us/reference/file.doc.html "File - A file connection")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [WebDataConnector_A web data connector_](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnector.doc.html "WebDataConnector - A web data connector")