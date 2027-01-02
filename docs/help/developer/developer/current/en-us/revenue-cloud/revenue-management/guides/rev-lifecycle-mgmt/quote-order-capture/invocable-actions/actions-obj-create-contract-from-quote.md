---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0443e5195fb321bd42a96e8b2c05b2c1e1eb2d5f5036c03119605f3c949853c
title: Create Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-create-contract-from-quote.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-create-contract-from-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4282e7f54389f77ddf2b2a1b7d405e5a6d927b641b9386715d62b4bf0ba169a9
products:
  - Revenue Cloud
---

# Create Contract Action

Create a contract from a specific quote record.

This action is available in API version 60.0 and later.

## Special Access Rules

The Create Contract action is available in Developer, Enterprise, and Unlimited Editions of Revenue Management.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createContract`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contractPriceOption`|string|Optional. Determines how the contract price is set for quote line items based on the selected value. Valid values are `CONTRACT_HEADER_ONLY`—Creates a contract with only the header information, without using net prices or discounts, `NET_UNIT_PRICE_ONLY`—Creates a contract specifically for quote line items with a net unit price, saving all net unit prices of the quote as contract prices, or `DISCOUNT_ONLY`—Creates contract prices specifically for quote line items with discounts, saving all discounts of the quote as contract prices. The default value is `CONTRACT_HEADER_ONLY`.|
|`sourceId`|string|Required. ID of the quote or order that you want to create a contract from.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`contractId`|string|ID of the contract created for the specified order or quote.|

## Example

**POST**

This sample request is for the Create Contract action.


```nolang
{
  "inputs": [
    {
      "sourceId": "0Q0RO0000003LyU",
      "contractPriceOption": "NET_UNIT_PRICE_ONLY"
    }
  ]
}
```

This sample response is for the Create Contract action.


```nolang
[
  {
    "actionName": "createContract",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "contractId": "800XXX123456789"
    }
  }
]
```

**See Also**  


-   [*Salesforce Help*: Use a Custom Flow to Create Contracts](https://help.salesforce.com/s/articleView?id=ind.qocal_create_contracts_using_a_flow.htm&type=5)

