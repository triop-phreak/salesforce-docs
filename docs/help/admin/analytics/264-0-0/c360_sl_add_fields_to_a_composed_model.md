---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5c39d488a5c0015a08ce8e8e71cfbd8891d4a1e0035e57de3a135b981860b59
title: Add Fields to an Extended Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_sl_add_fields_to_a_composed_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_sl_add_fields_to_a_composed_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ec2bb813b9fea7f5ca83a8523afc75f5394560aa53f5e458de0e7604bc0b679
description: In an extended model, you can add standard or custom fields that weren’t originally selected in the base model. You can edit these fields only in the extended model. They aren’t included in the base model.
products:
  - Data 360
release: "264"
---
# Add Fields to an Extended Model

In an extended model, you can add standard or custom fields that weren’t originally selected in the base model. You can edit these fields only in the extended model. They aren’t included in the base model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

1. Use the **Select Data Objects for Semantic Model**, or click **Manage Fields** from the left pane for a specific data object.
2. Select the fields that you want to add and confirm.
3. This field is added to the extended model only and can be deleted if needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note

Within the extended model, you can’t delete fields originally defined in the base model. Also, you can’t add a field to a calculated insight defined in the base model.