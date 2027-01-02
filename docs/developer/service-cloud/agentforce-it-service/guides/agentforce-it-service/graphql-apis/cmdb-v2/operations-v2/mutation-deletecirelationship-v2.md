---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0dd43101721729194d8a8978f9ed2a078311e8af03ee0bf5890c3693b080806
title: Delete Configuration Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/mutation-deletecirelationship-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-deletecirelationship-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282833bfab80eb95c432873f1068344fa21fc03e377b8eae89a2414cbb8df259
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
mutation DeleteCnfgItemRelationship {
  deleteCnfgItemRelationship(id: "8") {
    id
    status
    message
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|ID|The unique identifier of the CI relationship to delete.|Required|67.0|

## Response

### JSON example

This example is a sample response from the `deleteCnfgItemRelationship` mutation.

```nolang
{
  "data": {
    "deleteCnfgItemRelationship": {
      "id": "8",
      "status": "Success",
      "message": "Configuration item relationship deleted successfully."
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The relationship identifier.|67.0|
|`status`|String|Indicates the success or failure of the operation.|67.0|
|`message`|String|A message providing details about the delete operation result.|67.0|

