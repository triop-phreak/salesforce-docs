---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 115d6ed2dd95f6b119ac51b16903b4c7aa2244ed43e64c52d80ce8ae65877f91
title: Flexible Hierarchy Edit Node Relations (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-edit-node-relations.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-edit-node-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29a7479a805d2f832f3e7602c034ed892985bb6937ecd8113a2378e131a7f88e
products:
  - Financial Services
---

# Flexible Hierarchy Edit Node Relations (PATCH)

Edit the reference relations of the node relations in a flexible hierarchy.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/node-relations/actions/edit
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWfiP0000006DVEBY/node-relations/actions/edit
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

PATCH

## Path Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy whose node relations you want to edit.|Required|68.0|

## Request Body for PATCH

[Flexible Hierarchy Edit Relations Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-flexible-hierarchy-edit-relations-input.md)

## Response Body for PATCH

[Flexible Hierarchy Edit Relations Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-edit-relations.md)
