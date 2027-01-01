---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e01924f4d985b032aeacb5a9649800438b3231a39ea196fccc1a7abfa70b2d63
title: Delete or Disconnect Line Item from Cart Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_delete_or_disconnect_line_item_from_cart_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_delete_or_disconnect_line_item_from_cart_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28afc08bfc244964e402b24369e649b5109942ff647e83779a0af91f2803667d
description: Use this flow to delete a line item from a quote or an order based on specified inputs. Also, the flow disconnects an existing asset item from a quote or an order. For example, a sales rep can use this action to discontinue the internet package service for a customer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Delete or Disconnect Line Item from Cart Flow

Use this flow to delete a line item from a quote or an order based on specified inputs. Also, the flow disconnects an existing asset item from a quote or an order. For example, a sales rep can use this action to discontinue the internet package service for a customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Industries CPQ API Used to Invoke Delete Line Items from Cart Flow

- deleteCartsItems - Deletes or disconnects a line item from a cart.

## Input Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the quote or order record from which a line item must be deleted or disconnected. | String |
| itemId | The ID of the line item record to delete or disconnect from a line item. | String |

## Output Values

| Parameter | description | data type |
| --- | --- | --- |
| error | An error due to which the line item or product wasn’t deleted or disconnected. | String |
| successMessage | A message indicating whether the line item or product is deleted or disconnected. | String |

## Example

JSON Request

```json
assetId = 02iDn000008r1GqIAI
cartId = 801Dn000000vROCIA2
   
```

JSON Response Body

```json
cartIdOutput = "801Dn000000vROCIA2"
successMessageOutput = "Successfully deleted."
errorMessageOutput = "null"
```