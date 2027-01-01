---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae9b9e22a3f42107c77a5d54abe57e7bd1650e5ce3fa901dfbfec190c4d051a1
title: Configure Release Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e54fc61eb6db089440e2ad9e0a26e36c4a08febbd6ce6eaaad018ce0520e7e2
description: Configure scheduled Apex jobs to create alerts for inventory slots nearing their expiration and to get notifications after those slots are automatically released.
products:
  - Media
release: "264"
---
# Configure Release Notifications

Configure scheduled Apex jobs to create alerts for inventory slots nearing their expiration and to get notifications after those slots are automatically released.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

Here's an example of the Apex job that you can use to configure notifications on the slots that are set to expire:

```java
// Create the action
Invocable.Action action = Invocable.Action.createStandardAction('sendInvSlotReleaseWarningNotfy');
action.setInvocationParameter('validityRangeStartDateTime', '2025-08-03T23:59:59.000Z');
action.setInvocationParameter('validityRangeEndDateTime','2025-10-03T23:59:59.000Z');
action.setInvocationParameter('currentAllocationStatus', 'On Hold');

// Invoke the action
List<Invocable.Action.Result> results = action.invoke();

// Optionally, handle results or errors
for (Invocable.Action.Result result : results) {
     if (!result.isSuccess()) {
          System.debug('Failed to send warning notif: ' + result.getErrors());
            }
}
```

#### See Also

- [_Salesforce Help_: Schedule Apex Jobs](https://help.salesforce.com/s/articleView?id=platform.code_schedule_batch_apex.htm&language=en_US)