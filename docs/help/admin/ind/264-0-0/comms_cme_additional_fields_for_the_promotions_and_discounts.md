---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9edfb05cb311499468c20ae698c0007f566601e44c680f9a23c5e6325bd6b66b
title: Additional Fields for Promotions and Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_additional_fields_for_the_promotions_and_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_additional_fields_for_the_promotions_and_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70bac8bebb478bd6039cf7442b78002f2fb69fc92e268b0129e535cea2b9df34
description: You can add your own custom fields to the promotions and discounts which are displayed.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Additional Fields for Promotions and Discounts

You can add your own custom fields to the promotions and discounts which are displayed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

These JSON scripts explain the configuration to add two extra custom fields to the promotions and discounts section in your CPQ cart.

```javascript
 
      {
    "promotionCustomFields": [
      {
        "label": "PField 1",
        "field": "vlocity_cmt__AppliesTo__c.dataType"
      },
      {
        "label": "PField 2",
        "field": "vlocity_cmt__PricingEndDate__c.dataType"
      }
    ]
  };
```

 
      `{     "discountCustomFields": [       {         "label": "PField 1",         "field": "Status.value"       },       {         "label": "PField 2",         "field": "vlocity_cmt__DiscountTemplateId__c.value"       }     ]   };`