---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 712aa03ac40483de494c89ec86fd98c213fcde99682e193c1246e4fc64a5f5e2
title: Show Appointments with Before and After Buffer Time on Salesforce Calender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_turn_on_block_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_block_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88d6bb5c4111fee4213b99021ffd56e2da4d471e3519933c32a06c460bcce280
description: Turn on Block Resource Availability to show the before and after appointment buffers on a service resource’s Salesforce calendar.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Show Appointments with Before and After Buffer Time on Salesforce Calender

Turn on Block Resource Availability to show the before and after appointment buffers on a service resource’s Salesforce calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

When creating a work type, you can specify meeting preparation and wrap-up time by specifying values in the Block Time Before Appointment and Block Time After Appointment fields. In Salesforce Scheduler, during appointment scheduling, the number of available time slots is automatically adjusted to accommodate the before and after buffer time. However, if the Block Resource Availability setting is disabled, the before and after appointment buffers aren’t reflected on the service resource’s Salesforce calendar. Enable the Block Resource Availability setting to reflect the before and after time blocks on the Salesforce calendar.

1. From Setup, in the Quick Find box, enter Salesforce Scheduler, and then select **Salesforce Scheduler Settings**.
2. Enable **Block Resource Availability**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Enable the [Event Management setting](https://help.salesforce.com/s/articleView?id=platform.ls_enable_event_mgmt.htm&release=264.0.0&type=5 "Use the Event Management setting to write appointments to Salesforce calendar. Service resources see their scheduled appointments as events on their Salesforce calendar. When you add the Service Appointment field to the Event page layout, the event details page shows a link to the corresponding service appointment in Salesforce Scheduler. Service resources can use the link to open the service appointment directly from the event on their Salesforce calendar. The Assigned Resources related list on the service appointment page also shows a link back to the event on the Salesforce calendar.") before you can enable Block Resource Availability.

#### See Also

- [Create Work Types in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_work_types.htm&release=264.0.0&type=5 "Work types are templates that are included in a work type group —appointment topic— and service territory —branch location, saving you time and making standardizing your appointment scheduling easier. You can set parameters such as the default appointment duration, buffers before and after your appointment, and the appointment availability horizon.")