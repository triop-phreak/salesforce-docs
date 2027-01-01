---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54b185e9926266b798b36945e25693deecc9f8fca658cbf27901b7e4a174b60
title: Promotions for Customer Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_promotions_for_customer_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_promotions_for_customer_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e37b17a488a5a979b2d187695f50314095945b3daa6378397f36b3916cba33f
description: When you sign up a new customer in the Point of Sale (POS) app, the value entered in the Customer Group field saves to Point of Sale's backend. Customers can only be assigned to one group at a time. They cannot be part of multiple groups at the same time. For example, a customer can belong to the Teacher group or the Veteran group, but not both.
products:
  - Commerce
release: "264"
---
# Promotions for Customer Groups

When you sign up a new customer in the Point of Sale (POS) app, the value entered in the Customer Group field saves to Point of Sale's backend. Customers can only be assigned to one group at a time. They cannot be part of multiple groups at the same time. For example, a customer can belong to the Teacher group or the Veteran group, but not both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

After a customer profile is created and signed in, promotions eligible for the specific customer group can be applied, adhering to the same rules as other promotions, for example, use of codes, stackability, Best Price Wins. The customer group specified in the promotion must match the customer group recorded in the customer profile for the promotion to be valid.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If the customer profile is logged out before checking out, the cart is voided, removing all items and promotions.