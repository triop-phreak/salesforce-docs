---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 671fba68f9c9c22a9e2d770957e031b30872dc22d4ab54db5bf8e91065b782f1
title: Update Order or Quote Line Item Attribute Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invocable_action_update_order_or_quote_line_item_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invocable_action_update_order_or_quote_line_item_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d850cb9966a4ef2c8108c00fd8fa180ab2f4d24ee4c752d894a4d8b36743e9f
description: Use this action to update an attribute of either quote line item or order product, and configure ‌product bundles or specialized attributes, such as speed, device color, feature, etc. For example, you’ve a customer with an enterprise fiber product and wants to set the bandwidth to 500 Mbps. Then, a sales rep can use this action to update the bandwidth limit.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Order or Quote Line Item Attribute Invocable Action

Use this action to update an attribute of either quote line item or order product, and configure ‌product bundles or specialized attributes, such as speed, device color, feature, etc. For example, you’ve a customer with an enterprise fiber product and wants to set the bandwidth to 500 Mbps. Then, a sales rep can use this action to update the bandwidth limit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Industries CPQ API Used to Invoke Update Order or Quote Line Item Attribute Invocable Action

- getCartsItemsById
- putCartsItems

## Input Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the quote or order record whose line item that you want to update. | String |
| itemId | The ID of the quote line item or order product that you want to update. | String |
| parentLineItemId | Optional. The ID of the bundle quote line item or order product that you want to update. | String |
| attributeCode | The code of the product attribute that you want to update. | String |
| attributeValue | The updated value for the specified attribute. | String |
| validate | Optional. A Boolean value that indicates whether to validate the configuration of the line item before updating the line item. The default value is **true**. | Boolean |
| price | Optional. A Boolean value that indicates whether to update the price of the line item based on the updated attribute value. The default value is **true**. | Boolean |
| fields | Optional. The list of extra fields that you want to retrieve, separated by commas. | List of String |
| noFilteredResponse | Optional. A Boolean value that indicates whether to provide the response without filtering. The default value is **false**. | String |

## Output Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the cart record that's updated. | String |
| item | A JSON string representing the updated quote line item or order product. | String |
| error | An error that's encountered during the execution of the action. | String |

## Limitations

To configure a product attribute for line items that have more than one required attributes, the attribute must be passed manually.

## Example

JSON Request

```json
{
lineItemattributeCode: 'VEPC_ATTR_CONTACT_E_MAIL_ADDRESS',
lineItemattributeValue: 'k@sarkar.com'
cartId: '0Q0Dn000000wgxuKAA',
lineItemId: '0QLDn000001iJoNOAU'
}  
```

JSON Response Body

```json
{
"attributeCategories": {
"records": [
{
"productAttributes": {
"records": [
{
"userValues": 10,
"label": "TestAttribute",
"code": "Test_Price_Attribute"
}
],
"messages": [],
"totalSize": 1
},
"Code__c": "B2CCmex_ATC_INTERNET_DETAILS",
"Name": "ATC_INTERNET_DETAILS"
},
{
"productAttributes": {
"records": [
{
"userValues": "250 Mbps",
"label": "Download Speed",
"code": "VEPC_ATTR_DOWNLOAD_SPEED"
},
{
"userValues": "250 Mbps",
"label": "Upload Speed",
"code": "VEPC_ATTR_UPLOAD_SPEED"
},
{
"userValues": "1 TB",
"label": "Monthly Data Cap",
"code": "VEPC_ATTR_MONTHLY_DATA_CAP"
}
],
"messages": [],
"totalSize": 3
},
"Code__c": "VEPC_ATTRIBUTE_CATEGORY_INTERNET_DETAILS",
"Name": "Internet Details"
},
{
"productAttributes": {
"records": [
{
"userValues": "Month-to-Month",
"label": "Contract Term",
"code": "VEPC_ATTR_CONTRACT_TERM"
}
],
"messages": [],
"totalSize": 1
},
"Code__c": "VEPC_ATTRIBUTE_CATEGORY_CONTRACT_DETAILS",
"Name": "Contract Details"
}
],
"messages": [],
"totalSize": 3
},
"Name": "Business Internet Enhanced"
}
```