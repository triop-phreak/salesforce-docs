---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 152426e88959648a596db613ed0bdea70bf989eaa97d57842d9c771fb0f1df0d
title: Delete Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/mutation-deleteci.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-deleteci.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a09096f9f4ac92571964b1b096627d19bd296ab30302dd05716491f3c9f9577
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
mutation DeleteCI {
  deleteCI(id: "123333") {
    id
    status
    message
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|Integer|The unique identifier of the configuration item to delete.|Required|66.0|

## Response

### JSON example

```nolang
{
  "data": {
    "deleteCI": {
      "id": "9666801",
      "status": "success",
      "message": "CI Deleted Successfully"
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique integer identifier of the deleted configuration item.|66.0|
|`status`|String|The status of the delete operation.|66.0|
|`message`|String|A message providing details about the delete operation result.|66.0|

