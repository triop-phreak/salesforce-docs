---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a1eafc5d36c6555ecc7bfaa3b63b2a0236b87ae5a81d5de5adbbdc58f03038
title: cpq-product-cart (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_cart__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbed5d2f5bdd3127012c2abb83a035b8c9c9b3e18ba717618ecede32dc474e7c
description: The cpq-product-cart template provides the structure for the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-cart (template)

The cpq-product-cart template provides the structure for the cart.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-product-cart has been changed to use a custom label that matches the custom view name.

**Template Type**

Containers

**Code**

HTML, CSS/SCSS

**Image**

![A cart with a 'Required attribute missing...' error.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_cartwitherrors.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

```
<a ng-show=""$root.customViews.currentCustomView !== $index"" href=""javascript:void(0);"" role=""menuitemcheckbox"" tabindex=""0"">
<span class=""slds-truncate"">{{importedScope.customLabels[customView.viewName]}}</span>
</a>
<a ng-show=""$root.customViews.currentCustomView !== $index"" href=""javascript:void(0);"" role=""menuitemcheckbox"" tabindex=""0"">
<span class=""slds-truncate"">
{{importedScope.customLabels[customView.viewName]}}
</span>
</a>
```