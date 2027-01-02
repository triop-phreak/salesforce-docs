---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50a492d67ab20056b39b250b83c6c14c7da573a51b30e0d199686e469a42aeb7
title: Flexible Hierarchy Delete Nodes (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-delete-nodes.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-delete-nodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 470aa28c767382e75405125d0a8a9f0b65fa2ba8d77dc188f0ce04245f8a4ffa
products:
  - Financial Services
---

# Flexible Hierarchy Delete Nodes (PATCH)

Delete nodes from an existing flexible hierarchy.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/nodes/actions/delete
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWxx0000004FH1EAM/nodes/actions/delete
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

PATCH

## Path Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy from which you want to delete nodes.|Required|68.0|

## Request Body for PATCH

[Flexible Hierarchy Delete Nodes Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-delete-flexible-hierarchy-nodes-input.md)

## Response Body for PATCH

[Flexible Hierarchy Delete Nodes Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-delete-flexible-hierarchy-nodes.md)
