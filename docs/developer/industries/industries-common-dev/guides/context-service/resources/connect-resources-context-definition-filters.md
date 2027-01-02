---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1495bfc6381a0a5c4e61a97296da6a849cfa716fd215fe24728302af216351b4
title: Context Definition Filters (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/resources/connect-resources-context-definition-filters.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-definition-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5b7f4eb891ba3c69b3bcf0dbe6a5198599a7f68805caf8498cbdd3af666a062
products:
  - Industry Solutions
---

# Context Definition Filters (GET, POST)

Create or get context filters associated with a specific context definition. Context filters are criteria or conditions that refine or limit data operations based on specific parameters.

## Resource



```nolang
/connect/context-definitions/${contextDefinitionId}/context-filters
```

The `contextDefinitionId` property value is the unique identifier for the context definition whose filters you want to retrieve.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/context-definitions/SimpleDef/context-filters
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

GET, POST

## Response Body for GET

[Context Definition Filter List](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-context-definition-filter-list.md)

## Request Body for POST

### JSON Example



```nolang
{
  "filters": [
    {
      "filterApiName": "FilterAccount",
      "filterName":"FilterAccount",
      "filtersPerNode": "{\"Account\":{\"filterCondition\":{\"attribute\":\"City\",\"operator\":\"EQUALS\",\"operands\":[{\"value\":\"Bengaluru\",\"type\":\"STRING\"}],\"composite\":false},\"orderByConditions\":[{\"orderByAttribute\":\"Name\",\"ascending\":false,\"nullsFirst\":false}],\"limit\":5}}",
      "contextDefinitionVersionId": "11pxx0000004VmmAAE"
    }
  ]
}
```

### Properties

| Name      | Type                                                                                                 | Description                               | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------- | ----------------- |
| `filters` | [Context Definition Filter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-context-definition-filter-input.md)[] | List of context definition filter inputs. | Required             | 65.0              |

## Response Body for POST

[Context Definition Filter List](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-context-definition-filter-list.md)
