---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eceab0bcdc1f1f9403874fe6cfd2a83830d897417cfa8549a85ffac9e393f23a
title: Order Display Fields and Define Rule Filters with Multi-Select Picklist Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_hierarchy_display_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_hierarchy_display_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e99a3fe30b86442c7adc50538210a5c36a499ef6e4e8be1b4b61c6efca58a7d
description: Set the order of display fields in the Flexible Hierarchies Graph view and filter rule-based hierarchies by multi-select picklist fields to match your record selection criteria. Previously, display fields appeared in a fixed order and rules didn't support multi-select picklist fields. Show record details in the order that you choose and select records by multi-select picklist values.
products:
  - Cross Cloud
release: "264"
---
# Order Display Fields and Define Rule Filters with Multi-Select Picklist Fields

Set the order of display fields in the Flexible Hierarchies Graph view and filter rule-based hierarchies by multi-select picklist fields to match your record selection criteria. Previously, display fields appeared in a fixed order and rules didn't support multi-select picklist fields. Show record details in the order that you choose and select records by multi-select picklist values.

**Where:** This change applies to Lightning Experience in Unlimited and Agentforce editions with Financial Services Cloud.

**How:** From Setup, enter **Flexible Hierarchy Settings** in the Quick Find box, and select Flexible Hierarchy Settings. In **Configure Display Field Order**, select Graph View or Grid View, drag the display field groups into your preferred order, and save your changes. To use multi-select picklist fields in a rule, open the hierarchy type, select the **Hierarchy Rules** tab, and add a filter that uses the multi-select picklist field.