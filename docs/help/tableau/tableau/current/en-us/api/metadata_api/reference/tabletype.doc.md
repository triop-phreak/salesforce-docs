---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e6aa555b6c5e67a056fc3707e95cf116c5a698290ddd38cf9fb86a57ad63e87
title: TableType
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tabletype.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tabletype.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f116715f2098361f5c00b101cfc047cf59edd3e367f530bd33dd47fda922c50a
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

- [DatabaseTable_A table that is contained in a database_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable.doc.html "DatabaseTable - A table that is contained in a database")