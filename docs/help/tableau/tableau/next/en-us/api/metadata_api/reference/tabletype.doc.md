---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1737710be3cccd9aa3724b88abe77ff8bdd47aaf4756830575ab5857bbff20e7
title: TableType
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tabletype.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tabletype.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2f3193199950dbca35b248b6f5676a7f34f4b1e0e2b3ce305d315099b7698340
---
_menu_ Types

ENUM

# TableType

Possible types of table.

TableType is DATABASETABLE unless the object is a Salesforce Data Cloud object. A Salesforce Data Cloud object's TableType is DATAMODEL, DATALAKE, or CALCULATED INSIGHT.

_Available in Tableau Cloud February 2024 / Server 2024.2 and later._

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TableType {  - DATABASETABLE  - DATAMODEL  - DATALAKE  - CALCULATEDINSIGHT - }   `

## [_link_](#require-by) Require by

- [DatabaseTable_A table that is contained in a database_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databasetable.doc.html "DatabaseTable - A table that is contained in a database")