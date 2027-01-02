---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c241d235b3ba3892ed70b970ca86a51f58ec555d84fc8aa97960ef967deba668
title: WebDataConnectorOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/webdataconnectororderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectororderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: b306afd77656a5c6178104d58b0f885e1553dcc0f33660f26fa68fa226cfc72f
---
_menu_ Types

ENUM

# WebDataConnectorOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum WebDataConnectorOrderField {  - # Sort by downstreamDatasources count - DOWNSTREAM_DATASOURCES_COUNT  - # Sort by downstreamVirtualConnections count - DOWNSTREAM_VIRTUAL_CONNECTIONS_COUNT  - # Sort by downstreamWorkbooks count - DOWNSTREAM_WORKBOOKS_COUNT  - # Sort by connectionType - CONNECTION_TYPE  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by isCertified - IS_CERTIFIED  - # Sort by isEmbedded - IS_EMBEDDED  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by projectName - PROJECT_NAME - }   `

## [_link_](#require-by) Require by

- [WebDataConnectorSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectorsortorder.doc.html "WebDataConnectorSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")