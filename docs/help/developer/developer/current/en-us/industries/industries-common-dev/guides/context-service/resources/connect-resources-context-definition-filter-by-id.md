---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3709adb6dcf9357a3d41b4b6158fd48a0cdda6147a942a13921e4ec35d344e7a
title: Context Definition Filter By ID (DELETE, GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/resources/connect-resources-context-definition-filter-by-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-definition-filter-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5477e7ebe7723134a051328862a21e51fdb7aa9530b7f4eb867e2697503bf07
products:
  - Industry Solutions
---

# Context Definition Filter By ID (DELETE, GET, PATCH)

Get, update, or delete a context definition filter for a specified context definition filter ID.

## Resource



```nolang
/connect/context-definitions/${contextDefinitionId}/context-filters/${contextDefinitionFilterId}
```

The {contextDefinitionId} parameter is the ID of the context definition.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/context-definitions/SimpleDef/context-filters/1Tlxx0000004DUuCAM
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

DELETE, GET, PATCH

## Response Body for GET

[Context Definition Filter](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-context-definition-filter.md)

## Request Body for PATCH

### JSON Example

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

### Properties

| Name                         | Type   | Description                                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| ---------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `contextDefinitionVersionId` | String | Unique identifier of the specific context definition version to which this filter belongs.                                                                                                                                                                                                                               | Required             | 65.0              |
| `description`                | String | Details of the context definition filter such as the purpose of the filter. Use this field to document the filter's business logic, intended use case, or any important implementation details for future reference.                                                                                                     | Optional             | 65.0              |
| `filterApiName`              | String | Unique API name identifier for the context definition filter.                                                                                                                                                                                                                                                            | Required             | 65.0              |
| `filterName`                 | String | Display name for the context definition filter.                                                                                                                                                                                                                                                                          | Required             | 65.0              |
| `filtersPerNode`             | String | A JSON string representation of the filter condition logic that defines the filter criteria. This field contains the structured query conditions that's evaluated to determine which records match the filter. The JSON structure typically includes field names, operators, and values that form the filter expression. | Required             | 65.0              |
| `inheritedFrom`              | String | Source context definition if filter is inherited in the GET request. This field is not applicable for POST request.                                                                                                                                                                                                      | Optional             | 65.0              |

## Response Body for PATCH

[Context Definition Filter](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-context-definition-filter.md)
