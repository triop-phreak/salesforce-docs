---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38ffdd39cbe34643d81f957d24ff0f6af29b95e33597116c1191b08afad4339a
title: Configure Automatic Release of Inventory Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_autorelease.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_autorelease.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183c4c0f503f835248e7e315794e6fcf43e4ec5287a2ae7dedcdb652fd07c3a2
description: Set a configuration to automatically release reserved inventory slots, which are in On Hold status, after a defined period. This process makes the slots available for other opportunities. After the slots are released, your users get a notification.
products:
  - Media
release: "264"
---
# Configure Automatic Release of Inventory Slots

Set a configuration to automatically release reserved inventory slots, which are in On Hold status, after a defined period. This process makes the slots available for other opportunities. After the slots are released, your users get a notification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

Here's a format of the Apex job that you can use to configure automatic release of reserved slots to other opportunities:

```java
Datetime now = System.now();
// Format in ISO 8601 UTC (GMT) format with milliseconds and 'Z' suffix
String iso8601String = now.formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
System.debug('iso8601String: ' + iso8601String);

// Create the action
Invocable.Action action = Invocable.Action.createStandardAction('releaseInventorySlots');

// action.setInvocationParameter('adSpaceCapacityAllocationIds', allocationIds);
action.setInvocationParameter('releaseBeforeDateTime', iso8601String);
action.setInvocationParameter('releaseAfterDateTime', '2025-10-03T23:59:59.000Z');
action.setInvocationParameter('currentAllocationStatus', 'On Hold');
action.setInvocationParameter('updatedAllocationStatus', 'Released');
action.setInvocationParameter('shouldSendNotification', true);

// Invoke the action
List<Invocable.Action.Result> results = action.invoke();

// Optionally, handle results or errors
for (Invocable.Action.Result result : results) {
     if (!result.isSuccess()) {
          System.debug('Failed to release inventory slot: ' + result.getErrors());
            }
}
```