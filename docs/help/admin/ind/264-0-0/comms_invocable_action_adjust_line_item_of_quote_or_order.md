---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b15751f34b775d08f4fab28a9036a4a37c7b98547dd9a506d9e61464bdd176
title: Adjust Line Item of Quote or Order Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invocable_action_adjust_line_item_of_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invocable_action_adjust_line_item_of_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7a6b2b84d9a01d7d66692bbe4618968e160d3ad68f6c3f5bf511eb47a7f0d87
description: Use this action to adjust a line item of a quote or an order such as applying a discount. For example, a sales rep can use this action to apply a discount to the broadband line item for a customer during the negotiation stage.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adjust Line Item of Quote or Order Invocable Action

Use this action to adjust a line item of a quote or an order such as applying a discount. For example, a sales rep can use this action to apply a discount to the broadband line item for a customer during the negotiation stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Industries CPQ API Used to Invoke Adjust Line Item of Quote or Order Invocable Action

- applyAdjustment

## Input Values

| Parameter | description | data type |
| --- | --- | --- |
| Field | The type of adjustment that you want for the quote line item or order product. | String |
| AdjustmentValue | The value by which you want the quote line item or order product to adjust. A negative value indicates a discount and a positive value indicates an upcharge. | Integer |
| PricingVariableCode | The code of a specific pricing variable that you want to use to retrieve its associated price book. | String |
| cartId | The ID of the quote or order with the line item that you want to adjust. | String |
| id | The ID of the quote line item or order product that you want to adjust. | String |
| AdjustmentMethod | The type of adjustment value that you want for the quote line item or order product. Valid values are **Percent** and **Absolute**. | String |
| pagesize | Optional. The number of line items that you want to retrieve. | Integer |
| offsetSize | Optional. The offset from which to start reading products for pagination. | Integer |

## Output Values

| Parameter | description | data type |
| --- | --- | --- |
| messages | A JSON string that includes messages from the CPQ API response. | List of String |
| records | A JSON string that includes the record from the CPQ API response. | List of String |
| error | An error that's encountered during the execution of the action. | String |

## Example

JSON Request

```json
{
  AdjustmentMethod : "Absolute",
  AdjustmentValue : "-1.00",
  cartId: "0Q0Dn000000wgxuKAA",
  Field :"vlocity_arvk__OneTimeCharge__c",
  id : "0QLDn000001iJpQOAU"
  PricingVariableCode : "REC_MNTH_STD_PRC"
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