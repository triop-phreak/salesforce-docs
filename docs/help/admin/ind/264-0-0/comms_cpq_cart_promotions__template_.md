---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd433343c3b77dfcfc416cb9d75f793f9d30d91d20316301ffb4f99908704128
title: cpq-cart-promotions (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_cart_promotions__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c93a9c5d5bd9bafff6edc6fb446ec7676b7d45dd9aec18e335d506a23454bc9f
description: The cpq-cart-promotions template retrieves the list of applied promotions in the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-cart-promotions (template)

The cpq-cart-promotions template retrieves the list of applied promotions in the cart.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-cart-promotions has been changed to provide multi-language support to translate Promotion Name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In ​Salesforce Industries Communications, Media, and Energy Summer '17, Major release, Version 100.0.900.60, the template is cpq-cart-applied-promotions-view. In ​Salesforce Industries Communications, Media, and Energy Summer '17, Minor release, 100.1.900.72-73 and later, the template is cpq-cart-promotions.

**Template Type**

Containers

**Code**

HTML, CSS/SCSS

**Image**

![On the Promotions tab, three promotions are listed in table form.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_promotions.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

```
<div ng-show="record[field.fieldName].dataType != 'DATETIME'">
{{record[field.fieldName].value}}

<div ng-show="record[field.fieldName].dataType != 'DATETIME'">
{{record[field.fieldName].value | CPQTranslateFilter:'Promotion.Name'}}"
```