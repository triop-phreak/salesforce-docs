---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cbff5551c48c8330e1631b18b6c9880e2c420b7f0ab3c2ea3a0751c58e1d2ad
title: Flexible Hierarchy Add Nodes (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-add-nodes.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-add-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 056cc1ebe2c8d2108dbf2f1e9e6d38120e7affdb8969ea653d8203c4cadfc173
products:
  - Financial Services
---

# Flexible Hierarchy Add Nodes (PATCH)

Add new nodes and their parent-child relations to an existing flexible hierarchy.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/nodes/actions/add
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWxx0000004FH1EAM/nodes/actions/add
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

PATCH

## Path Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy to which you want to add new nodes.|Required|68.0|

## Request Body for PATCH

[Flexible Hierarchy Add Nodes Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-flexible-hierarchy-add-nodes-input.md)

## Response Body for PATCH

[Flexible Hierarchy Add Nodes Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-add-nodes.md)
