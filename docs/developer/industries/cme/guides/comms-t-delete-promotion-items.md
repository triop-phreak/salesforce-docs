---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38d545509320e0d70d487e6783225458152f86160b404a23503aed5aa5904498
title: Delete Promotion Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-delete-promotion-items.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-delete-promotion-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afd87a8b05c1839daf9c3f11501dc8b7e513d164a06449a5933b8bca81d2d7b9
products:
  - Industry Solutions
---
# Delete Promotion Items

Delete promotion items in Vlocity Product Console by specifying them in the URI.

```nolang
DEL /v2/epc/promotions/{promotion_ID}/items/{item_ID}
```

## Remote Method

```nolang
deletePromotionItem
```

## REST Handler

```nolang
APIPromotionItemRestHandler
```

## Apex Remote Service

```nolang
PCAppHandler
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see the [Swagger (OpenAPI) reference documentation for Industries EPC REST APIs](https://developer.salesforce.com/docs/industries/cme/references/epc?meta=Summary).

## Resource Information

| Response Format | JSON                                                                              |
| --------------- | --------------------------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/promotions/{promotion_ID}/items/{item_ID}` |


## Example Request

```nolang
DELETE /v2/epc/promotions/a3K3h0000006Ae0EAE/items/a3J3h000000I4KKEA0
```

## Example Result

```
{
    "epcResponse": {
        "entities": [
            {
                "entity": {
                    "attributes": {
                        "type": "vlocity_cmt__PromotionItem__c",
                        "url": "/services/data/v52.0/sobjects/vlocity_cmt__PromotionItem__c/a3J3h000000I4KKEA0"
                    },
                    "Id": "a3J3h000000I4KKEA0"
                }
            }
        ],
        "overallResult": "success"
    }
}
```
