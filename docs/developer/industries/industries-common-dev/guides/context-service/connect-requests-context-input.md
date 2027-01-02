---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a467a9b1e6d4deaa5c066c5b041e1b488c3a924645d8adfcb1a187892a60b48
title: Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67436912536f30ed1e38218f442d478127869c5c3e12adf75c2dc247f3b7d2d9
products:
  - Industry Solutions
---

# Context Input

Input representation for defining a context.

## JSON Example



```nolang
{
  "metadata": {
    "contextDefinitionId": "11Oxx0000006VjNEAU",
    "mappingId": "11jxx0000004Q83AAE"
  },
  "data": "{\"Order\":[{\"id\":\"TestOrder123\",\"businessObjectType\":\"Order\",\"Name\":\"Test Order\",\"Status\":\"SHIPPED\",\"AccountName\":\"Kroger\",\"OrderItems\":[{\"id\":\"TestOrderItem1\",\"businessObjectType\":\"OrderItem\",\"ProductName\":\"Coke\"},{\"id\":\"TestOrderItem2\",\"businessObjectType\":\"OrderItem\",\"ProductName\":\"Pepsi\"}]}]}"
}
```

## Properties

| Name       | Type                                                                  | Description                                      | Required or Optional | Available Version |
| ---------- | --------------------------------------------------------------------- | ------------------------------------------------ | -------------------- | ----------------- |
| `data`     | String                                                                | Payload containing context-specific information. | Required             | 59.0              |
| `metadata` | [Context MetaData Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-meta-data-input.md) | Metadata information about context.              | Required             | 59.0              |
