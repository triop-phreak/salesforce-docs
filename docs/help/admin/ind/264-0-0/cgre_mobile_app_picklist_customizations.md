---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 103d9dbdf3028e15f2bd53d8719b029b3040adc1109aa42c9cc6f5810a665860
title: Per-Value Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_picklist_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_picklist_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9605bd85fe87340d35e0ae264514fbe24b208075985930228d6fc68e68cb3ff
description: Apply UI icons, translations, and validation logic to specific picklist values.
products:
  - Consumer Goods
release: "264"
---
# Per-Value Customizations

Apply UI icons, translations, and validation logic to specific picklist values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

```
<Value picklist="Planned" code="PLN" imageId="icon_calendar" validationCode="1"
  textLabelId="LBL_STATUS_PLANNED" shortTextLabelId="LBL_STATUS_PLANNED_SHORT"/>
```

**Attributes:**

 
| Attribute | Description |
| --- | --- |
| picklist | Stored value (required). |
| code | Business logic code. |
| imageId | UI icon reference. |
| validationCode | Validation code identifier. |
| textLabelId | Full translated label ID. |
| shortTextLabelId | Short translated label ID. |