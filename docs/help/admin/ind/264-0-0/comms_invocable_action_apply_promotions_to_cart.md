---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44cbfcdf23f8dcf497b48b078de1f1d3efcbcacd6143d160b3cef4235311f866
title: Apply Promotions to Cart Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invocable_action_apply_promotions_to_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invocable_action_apply_promotions_to_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1977b58b00cc0ce4950f1b4d3dca0bb65e26851ff3eae05a852a1cb4fe9aad97
description: Use this action to apply promotions to a cart based on specified inputs. For example, a sales rep can use this action to apply the promotions applicable to internet packages to a customer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Apply Promotions to Cart Invocable Action

Use this action to apply promotions to a cart based on specified inputs. For example, a sales rep can use this action to apply the promotions applicable to internet packages to a customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Industries CPQ API Used to Invoke Apply Promotions to Cart Invocable Action

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note When a promotion is applied, promotion-level attribute overrides take precedence over bundle-level overrides for child products. If both exist, the system applies only the promotion-level overrides and ignores those at the bundle level. However, if no promotion-level overrides are present, the bundle-level overrides will apply as expected.

- postCartsPromoItems

## Input Values

| Parameter | description | data type |
| --- | --- | --- |
| cartId | The ID of the quote or order record for which a promotion must be applied. | String |
| promotionId | The ID of the promotion to apply to a quote or an order. | String |
| price | Optional: A Boolean value that indicates whether to update the price of the cart after applying the promotion. The default value is true. | Boolean |
| validate | Optional: A Boolean value that indicates whether to validate the configuration of the cart after applying the promotion. The default value is true. | Boolean |

## Output Values

| Parameter | description | data type |
| --- | --- | --- |
| error | An error due to which the promotions weren't applied. | String |
| messages | A message indicating whether the promotions were applied. | String |

## Example

JSON Request

```json
cartId =  (801Dn000000vRSOIA2)
promotionId =  (a3XDn000000dE4NMAU)
   
```

JSON Response Body

```json
error (null)
message (Promotion added successfully)
```