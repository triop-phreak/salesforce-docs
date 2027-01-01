---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15ac3a77f1060804d8c236c233060af556102a7ebd494437c6a0006264438d2b
title: Get Line Items of Order or Quote Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invocable_action_get_line_items_of_order_or_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invocable_action_get_line_items_of_order_or_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37c336aab517bea5da2f86fb23af0d2a231949c9c1c60dcdb58094cd76f3d3d1
description: Use this action to get the line item details such as price and discount for a quote or an order, retrieve cart details, and display the content for review. For example, a sales rep can use this action to retrieve the details of an order or a quote for a customer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Line Items of Order or Quote Invocable Action

Use this action to get the line item details such as price and discount for a quote or an order, retrieve cart details, and display the content for review. For example, a sales rep can use this action to retrieve the details of an order or a quote for a customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Industries CPQ API Used to Invoke Get Line Items of Order or Quote Invocable Action

- getCartsItems

## Input Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the quote or order record whose line item you want to retrieve. | String |
| validate | Optional. A Boolean value that indicates whether to validate the configuration of the line item before adding the line item. The default value is **true**. | Boolean |
| price | Optional. A Boolean value that indicates whether to retrieve the line item price. The default value is **true**. | Boolean |
| pagesize | Optional. The number of line items that you want to retrieve. | Integer |
| offsetSize | Optional. The offset from which you want to start reading products for pagination. | Integer |
| noFilteredResponse | Optional. A Boolean value that indicates whether to provide the response without filtering. The default value is **false**. | String |

## Output Values

| Parameter | description | data type |
| --- | --- | --- |
| error | An error that's encountered during the execution of the action. | String |
| cartMessage | A message related to the cart, such as status. | String |
| items | A JSON string of the retrieved quote line items or order products in the cart. | List of String |

## Example

JSON Request

```json
{
  "cartId": "0Q0Dn000000wgxuKAA"
}  
```

JSON Response Body

```json
{
  "items": [
    {
      "lineitems": [],
      "attributeCategories": {
        "records": [
          {
            "productAttributes": {
              "records": [
                {
                  "userValues": "Samsung",
                  "label": "Handset Make",
                  "code": "VPL_ATTR_HANDSET_MAKE"
                },
              ],
              "messages": [],
              "totalSize": 4
            },
            "Code__c": "VEPC_ATTRIBUTE_CATEGORY_OTHER_DETAILS",
            "Name": "Other Details"
          }
        ],
        "messages": [],
        "totalSize": 1
      },
      "UsageQuantity__c": {
        "value": 0
      },
      "UsagePriceTotal__c": {
        "value": 0
      },
      "ServiceAccountId__c": {
        "value": "001Dn00001DKmOYIA1"
      },
      "ProvisioningStatus__c": {
        "value": "New"
      },
      "OneTimeTotal__c": {
        "value": 290
      },
      "OneTimeManualDiscount__c": {
        "value": 0
      },
      "OneTimeCharge__c": {
        "value": 290
      },
      "OneTimeCalculatedPrice__c": {
        "value": 290
      },
      "EffectiveRecurringTotal__c": {
        "value": 0
      },
      "EffectiveOneTimeTotal__c": {
        "value": 290
      },
      "RecurringTotal__c": {
        "value": 0
      },
      "RecurringManualDiscount__c": {
        "value": 0
      },
      "PricebookEntryId": {
        "fieldName": "PricebookEntryId",
        "label": "Price Book Entry ID",
        "value": "01uDn000001Af7OIAS"
      },
      "Quantity": {
        "value": 1
      },
      "Id": {
        "value": "0QLDn000001iJpQOAU"
      },
      "defaultQuantity": 1,
      "UnitPrice": {
        "value": 0,
        "label": "Sales Price",
        "fieldName": "UnitPrice"
      },
      "Product2": {
        "Description": "New phone",
        "Name": "Galaxy J2 Core",
        "Id": "01tDn000000YJOvIAO"
      },
      "Name": "Galaxy J2 Core"
    }
  ]
}
```