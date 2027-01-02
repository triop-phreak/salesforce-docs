---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d4a4582fcf6e051c93c54225e688d2309e5530f51b51e01dce9c0fbd0f66ae3
title: Delete Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/mutation-deleteci-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-deleteci-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20e5ba78b4c88053150f4b4b6a3d6930dfe629cd77d52e7b6e2164a40b2256c0
products:
  - Agentforce IT Service
---

# Delete Configuration Item

Delete a configuration item from the Configuration Management Database using its unique identifier.

## Special Access Rules

To delete a configuration item, you must have the IT Service Configuration Item Type Manager user permission.

## Request

### JSON example

```nolang
mutation DeleteConfigurationItem {
  deleteConfigurationItem(id: "123333") {
    id
    status
    message
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|Integer|The unique identifier of the configuration item to delete.|Required|67.0|

## Response

### JSON example

This example is a sample response from the `deleteConfigurationItem` mutation.

```nolang
{
  "data": {
    "deleteConfigurationItem": {
      "id": "9666801",
      "status": "Success",
      "message": "Configuration item deleted successfully."
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique integer identifier of the deleted configuration item.|67.0|
|`status`|String|The status of the delete operation.|67.0|
|`message`|String|A message providing details about the delete operation result.|67.0|

