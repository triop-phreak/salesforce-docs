---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca99cd9c790aeca46787a2e3a9830a25e8d6b11576ed393dcc56990d34bc4512
title: cpq-promotion-item (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_promotion_item__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee8c3d37c755d22f44c49a500758f357f2a35d8a429bc6f8f0221e132a103c41
description: The cpq-promotion-item template provides the structure for an individual promotion line item in Industries Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-promotion-item (template)

The cpq-promotion-item template provides the structure for an individual promotion line item in Industries Cart.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-promotion-item has been changed to provide multi-language support to translate Promotion Name, Promotion Code, and Promotion Description.

**Template Type**

Cards

**Code**

HTML, CSS/SCSS

**Image**

![The 'Enjoy Sports free for 3 Months' promotion is in a table row, with the description, start and end dates, and Add and Delete buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_promotionitem.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

**First Change**

```
<div class="slds-col slds-small-size_10-of-12 slds-medium-size_10-of-12 slds-large-size_10-of-12">
  <p class="slds-tile__title slds-truncate cpq-promotion-name">{{::obj.Name}}</p>
</div>
<div class="slds-col slds-small-size_10-of-12 slds-medium-size_10-of-12 slds-large-size_10-of-12">
  <p class="slds-tile__title slds-truncate cpq-promotion-name" cpq-translate="Promotion.Name">{{::obj.Name}}</p>
</div>
```

**Second Change**

```
<div>
  <span class="cpq-promotion-label">{{::importedScope.customLabels.CPQPromoCode | uppercase}}: </span>
  <span class="slds-text-body_small"> {{::obj[$root.nsPrefix+'Code__c']}}</span>
</div>
<div>
  <span class="cpq-promotion-label">{{::importedScope.customLabels.CPQPromoCode | uppercase}}: </span>
  <span class="slds-text-body_small" cpq-translate="Promotion.Code"> {{::obj[$root.nsPrefix+'Code__c']}}</span>
</div>
```

**Third Change**

```
<div>{{::obj.Description__c}}</div>
<div cpq-translate="Promotion.Description">{{::obj.description}}</div>
```

**Fourth Change**

```
<li ng-repeat="msg in obj.messages" class="slds-p-vertical_xx-small">
  <span class="cpq-error-msg" ng-if="msg.severity === 'ERROR'"> {{msg.message}}</span>
  <span class="cpq-warning-msg" ng-if="msg.severity !== 'ERROR'"> {{msg.message}}</span>
</li>
<li ng-repeat="msg in obj.messages" class="slds-p-vertical_xx-small">
  <span class="cpq-error-msg" ng-if="msg.severity === 'ERROR'" cpq-translate="Promotion.Name"> {{msg.message}}</span>
  <span class="cpq-warning-msg" ng-if="msg.severity !== 'ERROR'" cpq-translate="Promotion.Name"> {{msg.message}}</span>
</li>
```