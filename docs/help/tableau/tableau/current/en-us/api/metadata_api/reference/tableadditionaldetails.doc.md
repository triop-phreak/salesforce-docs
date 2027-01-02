---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 456fdec9c6e14f6264c686e1eb8c3898b5564724a09bf73915a27a98bf7dc187
title: TableAdditionalDetails
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tableadditionaldetails.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetails.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3a3b38f1099c65b3bd77df4abb43a05aded1100bb3530f104783ae9fda012b2a
---
_menu_ Types

OBJECT

# TableAdditionalDetails

Additional details for the DatabaseTable type

_Available in Tableau Cloud February 2024 / Server 2024.2 and later._

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TableAdditionalDetails {  - # Unique identifier used with the Metadata API. Not the same as the locally - # unique identifier used with the REST API. - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)!  - # API name of the Data Cloud object - dataCloudApiName: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Internal ID of the Data Cloud object - cdpInternalId: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Category of the Data Cloud object - category: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # The Data Cloud user who created this object - createdBy: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # The tables that this additional detail is for - # - # Arguments - # **filter**: Filter by GraphQL field and given value - # **orderBy**: Sort by given fields. The sort orders defined first in - # the list will take priority. If there are no given sort orders or a tie on the - # final sorted field then the resulting set will be sorted by ID in ascending - # order. - # **permissionMode**: Results filtering mode. - table( - filter: [DatabaseTable_Filter](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable_filter.doc.html), - orderBy: [DatabaseTableSortOrder](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetablesortorder.doc.html), - permissionMode: [PermissionMode](https://help.tableau.com/current/api/metadata_api/en-us/reference/permissionmode.doc.html) - ): [[DatabaseTable](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable.doc.html)]  - # The tables that this additional detail is for - # - # Arguments - # **after**: The cursor to receive the next page of objects. If no - # cursor is supplied it will start at the beginning of the list. Offset can not be - # set at the same time. This is the preferred API to use if possible as it is - # faster. - # **first**: Maximum number of objects to be returned in a page. The - # default is 100 - # **offset**: The number of entries to offset the start of the page - # by. If no offset is supplied it will start at the beginning of the list. After - # can not be set at the same time. - # **filter**: Filter by GraphQL field and given value - # **orderBy**: Sort by given fields. The sort orders defined first in - # the list will take priority. If there are no given sort orders or a tie on the - # final sorted field then the resulting set will be sorted by ID in ascending - # order. - # **permissionMode**: Results filtering mode. - tableConnection( - after: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html), - first: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html), - offset: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html), - filter: [DatabaseTable_Filter](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable_filter.doc.html), - orderBy: [DatabaseTableSortOrder](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetablesortorder.doc.html), - permissionMode: [PermissionMode](https://help.tableau.com/current/api/metadata_api/en-us/reference/permissionmode.doc.html) - ): [DatabaseTablesConnection](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetablesconnection.doc.html) - }   `

## [_link_](#require-by) Require by

- [DatabaseTable_A table that is contained in a database_](https://help.tableau.com/current/api/metadata_api/en-us/reference/databasetable.doc.html "DatabaseTable - A table that is contained in a database")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [TableAdditionalDetailsesConnection_Connection Type for TableAdditionalDetails_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetailsesconnection.doc.html "TableAdditionalDetailsesConnection - Connection Type for TableAdditionalDetails")