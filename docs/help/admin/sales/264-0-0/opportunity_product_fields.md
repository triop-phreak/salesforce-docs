---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79d1d72511b6922ca698e952082456de52f3f87f1af98eb2e56645d7d2c958d9
title: Opportunity Product Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opportunity_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opportunity_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 479f3ef2eb72768d73da78ded2d03dcba81501443c71184011b52e5c5cc09106
description: The fields for opportunity products contain information to help you track what’s selling. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.
products:
  - Sales Cloud
release: "264"
---
# Opportunity Product Fields

The fields for opportunity products contain information to help you track what’s selling. Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available fields vary according to your Salesforce Edition</td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| Active | Whether the price book entry (product and list price) is active and available to add to an opportunity or quote. |
| Created By | The user who created the product. |
| Date | Close date of a particular opportunity product. |
| Discount | Discount for the product as a percentage. |
| Last Modified By | User who last changed the opportunity product fields. Read-only. |
| Line Description | Text to distinguish this opportunity product from another. |
| List Price | The price of the product within the price book, including currency. Read-only. |
| Opportunity | Name of the opportunity for this opportunity product. |
| Product | Item listed in the Products related list on an opportunity. |
| Quantity | Number of units for the opportunity product. |
| Sales Price | Price for the products in the opportunity product. On an opportunity product without a related schedule, the sales price is editable. When a schedule is related to an opportunity product, the sales price becomes read-only. |
| Subtotal | Difference between standard and discounted pricing. Converted currency amounts when the opportunity's currency is different from the user's currency. The Subtotal field on an opportunity product isn't available in the Salesforce mobile app. |
| Total Price | Sum of all the product amounts for an opportunity product. |

#### See Also

- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&language=en_US)
- [Edit Multi-Line Layouts for Opportunity Products](https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline.htm&language=en_US)