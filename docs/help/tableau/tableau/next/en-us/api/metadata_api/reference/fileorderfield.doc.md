---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91281e83859e05b5726e9e151963702814d5a3893d5d176e54ac127a4dc5da88
title: FileOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/fileorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/fileorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c365aa794669db725f0015e29c076bc677c7bc734388364b4c47eeeb45f7c8a5
---
_menu_ Types

ENUM

# FileOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FileOrderField {  - # Sort by downstreamDatasources count - DOWNSTREAM_DATASOURCES_COUNT  - # Sort by downstreamVirtualConnections count - DOWNSTREAM_VIRTUAL_CONNECTIONS_COUNT  - # Sort by downstreamWorkbooks count - DOWNSTREAM_WORKBOOKS_COUNT  - # Sort by connectionType - CONNECTION_TYPE  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by isCertified - IS_CERTIFIED  - # Sort by isEmbedded - IS_EMBEDDED  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by projectName - PROJECT_NAME - }   `

## [_link_](#require-by) Require by

- [FileSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/filesortorder.doc.html "FileSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")