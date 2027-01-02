---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8425bdd516ea0c8c5b29a94bbbef552f75dafa347a34a27ae0b6bfe51c6aea17
title: Context Service (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-create-context.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-create-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e7128e56dae04a95ce00a6772dc2f3ad34de6b67aeea212ff287073161ea91a
products:
  - Industry Solutions
---

# Context Service (POST)

Create new context records by submitting metadata and associated JSON data. After validating the data, the system generates a new context ID. Context objects created using this API apply only to a single request. They cannot be used to pass data across multiple requests.

## Resource



```nolang
/connect/contexts
```

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "metadata": {
    "contextDefinitionId": "11Oxx0000006VjNEAU",
    "mappingId": "11jxx0000004Q83AAE"
  },
  "data": "{\"Order\":[{\"id\":\"TestOrder123\",\"businessObjectType\":\"Order\",\"Name\":\"Test Order\",\"Status\":\"SHIPPED\",\"AccountName\":\"Kroger\",\"OrderItems\":[{\"id\":\"TestOrderItem1\",\"businessObjectType\":\"OrderItem\",\"ProductName\":\"Coke\"},{\"id\":\"TestOrderItem2\",\"businessObjectType\":\"OrderItem\",\"ProductName\":\"Pepsi\"}]}]}"
}
```

### Properties

| Name       | Type                                                                  | Description                                      | Required or Optional | Available Version |
| ---------- | --------------------------------------------------------------------- | ------------------------------------------------ | -------------------- | ----------------- |
| `data`     | String                                                                | Payload containing context-specific information. | Required             | 59.0              |
| `metadata` | [Context MetaData Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-meta-data-input.md) | Metadata information about context.              | Required             | 59.0              |

## Response Body for POST

[Context Info](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-info.md)
