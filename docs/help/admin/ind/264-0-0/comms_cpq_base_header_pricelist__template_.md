---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1d4c247ae882f90230f1a50d95e7d9e6fababcb14d86514289237159d15484e
title: cpq-base-header-pricelist (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_base_header_pricelist__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b91975301541a7330c0a66f6152dfdeaf29c624d2aa555a85f1a95258172cbfa
description: The cpq-base-header-pricelist template calls changePricelist to assign the price list the agent selects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-base-header-pricelist (template)

The cpq-base-header-pricelist template calls `changePricelist` to assign the price list the agent selects.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-base-header-pricelist supports multi-language translation for the Price List Name.

**Template Type**

Containers

**Code**

HTML

**Image**

![The price list picklist is set to YS2 Price List.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_pricelistdropdown.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following change to the HTML in the Card Designer.

**First Change**

```
<div class="slds-text-body_small">{{::importedScope.customLabels.CPQPriceList}}</div>
<div class="slds-text-body_small">{{::importedScope.customLabels.CPQPriceList | CPQTranslateFilter:'PriceList.Name'}}</div>
```

**Second Change**

```
{{importedScope.currentPricelist.Name || importedScope.customLabels.CPQSelectPriceList}}
<span>{{importedScope.currentPricelist.Name || importedScope.customLabels.CPQSelectPriceList | CPQTranslateFilter:'PriceList.Name'}}</span>
```

**Third Change**

```
<span class="slds-truncate">{{pricelist.Name}}</span>
<span class="slds-truncate">{{pricelist.Name | CPQTranslateFilter:'PriceList.Name'}}</span>
```