---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4392e443841fcbd5f2e56f420d8beb8b796d141ad8ef85729c20346629c5e72
title: Bulk Update Mode for Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bulk_update_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bulk_update_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea4df2d214c04a45f92d3e82eae0d8dff4ac5aa786bc3c3f26a27e18b7e3afe
description: Whenever a change of value is made to a list item, an event is triggered to the business logic, to inform about the change which contains information about the old value and the updated value of the item.
products:
  - Consumer Goods
release: "264"
---
# Bulk Update Mode for Lists

Whenever a change of value is made to a list item, an event is triggered to the business logic, to inform about the change which contains information about the old value and the updated value of the item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

If the value of multiple items in a list are changed, then, for each change, an event is triggered. If the events are suspended through suspendListRefresh(), then the events are buffered in an array. Upon invoking resumeListRefresh(), the queued events are executed sequentially.

Consumer Goods Cloud Mobile App Framework is enhanced to return the array of suspended events by the function resumeListRefresh() without their sequential execution. This feature is only supported for list objects. The following functions support the feature:

- addItemChangedBatchEventListener()
- resumeListRefresh()