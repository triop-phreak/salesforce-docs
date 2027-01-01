---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50d887b6773ab46e36080782f29a0c27b75e0a9bce17ae66102df770ba63ab10
title: Update Order or Quote Line Item Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invocable_action_update_order_or_quote_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invocable_action_update_order_or_quote_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 904e8967e59d06be7e631d0e2e8093b19a9d9b0ad8c2a16974bc6fd26ba76d36
description: Use this action to update fields for either quote line item or order product. For example, a sales rep can use this action to change the quantity of ‌fiber broadband for your customer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Order or Quote Line Item Invocable Action

Use this action to update fields for either quote line item or order product. For example, a sales rep can use this action to change the quantity of ‌fiber broadband for your customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Industries CPQ API Used to Invoke Update Order or Quote Line Item Invocable Action

- getCartsItemsById
- putCartsItems

## Input Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the quote or order record whose line item that you want to update. | String |
| itemId | The ID of the quote line item or order product that you want to update. | String |
| parentLineItemId | Optional. The ID of the bundle quote line item or order product that you want to update the child items quantity of a parentLineItemId. | String |
| fieldName | The API name of the line item field that you want to update. | String |
| fieldValue | The value that you want to update in the line item field. | String |
| validate | Optional. A Boolean value that indicates whether to validate the configuration of the line item before updating the line item. The default value is **true**. | Boolean |
| price | Optional. A Boolean value that indicates whether to update the price of the line item before updating the item. The default value is **true**. | Boolean |
| noFilteredResponse | Optional. A Boolean value that indicates whether to provide the response without filtering. The default value is **false**. | String |

## Output Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the cart record that's updated. | String |
| item | The updated values of items in the cart. | String |
| error | An error that's encountered during the execution of the action. | String |

## Example

JSON Request

```json
cartId: <Order or Quote Id>,
    itemId: <line item Id>,
     fieldName: Quantity
     fieldValue: 2
   
```

JSON Response Body

```json
cartId: <Order or Quote Id>
    item: {
    "lineItems": [],
    "UsageQuantity__c": {
    "value": 1
    },
    "UsagePriceTotal__c": {
    "value": 0
    },
    "ServiceAccountId__c": {
    "value": "001Dn00000BeDH0IAN"
    },
    "ProvisioningStatus__c": {
    "value": "New"
    },
    "OneTimeTotal__c": {
    "value": 10
    },
    "OneTimeManualDiscount__c": {
    "value": 0
    },
    "OneTimeCharge__c": {
    "value": 10
    },
    "OneTimeCalculatedPrice__c": {
    "value": 10
    },
    "EffectiveRecurringTotal__c": {
    "value": 0
    },
    "EffectiveOneTimeTotal__c": {
    "value": 10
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
    "value": "01uDn000001Af8qIAC"
    },
    "Quantity": {
    "value": 1
    },
    "Id": {
    "value": "0QLDn000001iJkQOAU"
    },
    "defaultQuantity": 1,
    "UnitPrice": {
    "value": 0,
    "label": "Sales Price",
    "fieldName": "UnitPrice"
    },
    "Product2": {
    "Description": "Add On 500 Minutes & 500 Texts 30 Days",
    "Name": "500 Minutes & 500 Texts 30 Days",
    "Id": "01tDn000000YJQIIA4"
    },
    "Name": "500 Minutes & 500 Texts 30 Days"
    }
```