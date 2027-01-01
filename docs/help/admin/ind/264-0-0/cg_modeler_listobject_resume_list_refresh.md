---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8994ee25ee48c8ddb0ac5d980d83db1c2ec5cbc85ad95a85cc9dc71b4b3bfca
title: resumeListRefresh()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_resume_list_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_resume_list_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f3ab4d1dcf7908ff2532b717bb8a70d19d4ce51291abd85460faf95150d4198
description: Resumes sending events after calling suspendListRefresh().
products:
  - Consumer Goods
release: "264"
---
# resumeListRefresh()

Resumes sending events after calling suspendListRefresh().

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- discardQueuedEvents: Boolean. If the value is set to true, it discards the queued events.
- returnEventsAsBatch: Boolean. Handles events in a batch. Optional. If the value is set to true and the parameter discardQuededEvents is set to false, the event handler that is registered by the addItemChangedBatchEventListener function returns the array of suppressed events. The event handler registered by the addItemChangedEventListener function isn’t called.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note If the returnEventsAsBatch parameter is set to true and the event handler isn’t registered by the addItemChangedBatchEventListener function, then a Framework Error is logged and the list of events are discarded.

## Returns

True or false.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
loNotes.resumeListRefresh();
List.prototype.resumeListRefresh = function(discardQueuedEvents,returnEventsAsBatch){...}
```