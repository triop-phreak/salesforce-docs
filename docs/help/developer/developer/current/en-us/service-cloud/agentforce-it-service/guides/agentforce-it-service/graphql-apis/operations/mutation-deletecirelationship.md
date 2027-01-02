---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7acffad4f4bfe91e5472c0c6cc2f246c1f7ecaffde2f7f2ed4fcb9bc8cd32519
title: Delete Configuration Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/mutation-deletecirelationship.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-deletecirelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73b79bc91d175b2ad9875d82781ed6b10ab9fb048db900594b1c801aafeac228
products:
  - Agentforce IT Service
---

# Delete Configuration Item Relationship

Submit an operation to delete relationships between configuration items (CIs). This is a synchronous request.

## Special Access Rules

To delete a configuration item relationship, you must have the IT Service Configuration Item Type Manager user permission.

## Request

### JSON example

```nolang
mutation DeleteCIRelationship {
  deleteCIRelationship(id: "8") {
    id
    status
    message
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|Integer|The unique identifier of the CI relationship to delete.|Required|66.0|

## Response

### JSON example

This example is a sample response from the `deleteCIRelationship` mutation.

```nolang
{
  "data": {
    "deleteCIRelationship": {
      "id": "8",
      "status": "success",
      "message": "Relationship deleted successfully"
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The relationship identifier.|66.0|
|`status`|String|Indicates the success or failure of the operation.|66.0|
|`message`|String|A message providing details about the delete operation result.|66.0|

