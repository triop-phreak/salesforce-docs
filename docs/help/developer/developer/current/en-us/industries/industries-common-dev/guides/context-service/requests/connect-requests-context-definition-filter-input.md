---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dbd1aafdcecd64e112083413eb29dc10569fd4a2ee8ba85ea4cab9b08ee89bd
title: Context Definition Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-definition-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definition-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2da1b109735633d023c6f7e9eb2d9372ef34a3e13eabf6690ce22eb86669952e
products:
  - Industry Solutions
---

# Context Definition Filter Input

Input representation details of context definition filter.

## Properties

| Name                         | Type   | Description                                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| ---------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `contextDefinitionVersionId` | String | Unique identifier of the specific context definition version to which this filter belongs.                                                                                                                                                                                                                               | Required             | 65.0              |
| `description`                | String | Details of the context definition filter such as the purpose of the filter. Use this field to document the filter's business logic, intended use case, or any important implementation details for future reference.                                                                                                     | Optional             | 65.0              |
| `filterApiName`              | String | Unique API name identifier for the context definition filter.                                                                                                                                                                                                                                                            | Required             | 65.0              |
| `filterName`                 | String | Display name for the context definition filter.                                                                                                                                                                                                                                                                          | Required             | 65.0              |
| `filtersPerNode`             | String | A JSON string representation of the filter condition logic that defines the filter criteria. This field contains the structured query conditions that's evaluated to determine which records match the filter. The JSON structure typically includes field names, operators, and values that form the filter expression. | Required             | 65.0              |
| `inheritedFrom`              | String | Source context definition if filter is inherited in the GET request. This field is not applicable for POST request.                                                                                                                                                                                                      | Optional             | 65.0              |

## JSON Example

This example shows a sample request to create, get, or update a context definition filter.



```nolang
{
      "description": "Updated",
      "filterApiName": "FilterAccount",
      "filterName":"FilterAccount",
      "filtersPerNode": "{\"Account\":{\"filterCondition\":{\"attribute\":\"City\",\"operator\":\"EQUALS\",\"operands\":[{\"value\":\"Bengaluru\",\"type\":\"STRING\"}],\"composite\":false},\"orderByConditions\":[{\"orderByAttribute\":\"Name\",\"ascending\":false,\"nullsFirst\":false}],\"limit\":5}}",
      "contextDefinitionVersionId": "11pxx0000004VmmAAE"
    }
```
