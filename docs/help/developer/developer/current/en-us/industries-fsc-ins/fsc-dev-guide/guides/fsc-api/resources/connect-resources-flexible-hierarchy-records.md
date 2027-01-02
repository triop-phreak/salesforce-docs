---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2093b0c8d8c3ba943643b076605fc16cafecca7c63e5cdc7c4c216badc6ce9ab
title: Flexible Hierarchy Records (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-records.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4af6916447b54704f9737f952dd7b76158a6095bcd512f35ec51052e6337336
products:
  - Financial Services
---

# Flexible Hierarchy Records (GET)

Search the org for records of a specified object type whose name matches your search text, scoped to the configuration of a relationship graph definition. Use this API to find any record that you can add as a node to a flexible hierarchy. Unlike the node search, this API searches all records of the specified object and works in orgs that have probabilistic encryption enabled on the name field.

## Resource


```nolang
/connect/flexible-hierarchies/relationship-graph-definitions/${graphDefinitionId}/records
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/relationship-graph-definitions/06JRG000000001AMA2/records
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`graphDefinitionId`|String|ID of the relationship graph definition whose configuration scopes the search.|Required|68.0|
|`entityType`|String|API name of the object whose records to search.|Required|68.0|
|`searchQuery`|String|Text that matches the name of the field records of the specified object.|Required|68.0|

## Response Body for GET

[Flexible Hierarchy Record Search Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-record-search.md)

