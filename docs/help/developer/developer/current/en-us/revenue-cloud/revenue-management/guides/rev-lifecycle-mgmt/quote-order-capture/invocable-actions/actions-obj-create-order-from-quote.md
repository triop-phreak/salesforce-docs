---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e2a691e9318974b06eff266138efb39e5165cdc9800a66055235b84d82bf32b
title: Create Order From Quote Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-create-order-from-quote.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-order-from-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d37d513f477ea91f70d79fcce454dd06dedcdc845cba691eda733c52c343fa7c
products:
  - Revenue Cloud
---

# Create Order From Quote Action

Create a draft order from a quote record.

This action is available in API version 60.0 and later.

**note:** This API has been deprecated as of API version 65.0. In API version 65.0 and later, use the [Create Orders From Quote Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_create_orders_from_quote.htm).

## Special Access Rules

The Create Order From Quote action is available in Enterprise, Unlimited, and Developer Editions of Revenue Management.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createOrderFromQuote`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`quoteRecordId`|id|Required. ID of the quote record.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`orderId`|string|ID of the created draft order.|
|`orderNumber`|string|Unique order number of the created draft order.|
|`requestId`|string|ID of the request.|

## Example

**POST**

This sample request is for the Create Order From Quote action.


```nolang
{
    "inputs": [
        {
        "quoteRecordId": "0Q0D200000000DhKAI"
        }
    ]
}
```

This sample response is for the Create Order From Quote action.


```nolang
[
  {
    "actionName": "createOrderFromQuote",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "orderNumber": "00000122",
      "orderId": "801oB000000DCrNQAW"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

