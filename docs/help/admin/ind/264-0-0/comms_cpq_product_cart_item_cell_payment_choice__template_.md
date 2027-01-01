---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb2ed26326c416b52f95f019b2df8bb56981464d25005b237a78b47324d2d2a6
title: cpq-product-cart-item-cell-payment-choice (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_cart_item_cell_payment_choice__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_payment_choice__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62322c467be643480d2bba27373d1fef31c4b9d8fa2a46509df10584ebbb0d98
description: The cpq-product-cart-item-cell-payment-choice template renders the Payment Choice drop-down list for a single line item in Industries Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-cart-item-cell-payment-choice (template)

The cpq-product-cart-item-cell-payment-choice template renders the **Payment Choice** drop-down list for a single line item in Industries Cart.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-product-cart-item-cell-payment choice provides multi-language support to translate Product Name.

**Template Type**

Cards

**Code**

HTML

**Images**

Payment Choice Icon

![A line item in the cart with the Payment Choice icon highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_paymentchoiceicon.png)

**Payment Choice Dialog Box**

![The Payment Choice dialog displays Currency and Loyalty options and lists the amount of each.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_paymentchoice.png)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

```
<div class="slds-form-element__control">
  <span class="slds-form-element__static slds-text-heading_small">
    <strong>{{parent.Product2.Name}}</strong>
  </span>
</div>
<div class="slds-form-element__control">
  <span class="slds-form-element__static slds-text-heading_small">
    <strong cpq-translate="Product2.Name">{{parent.Product2.Name}}</strong>
  </span>
</div>
```