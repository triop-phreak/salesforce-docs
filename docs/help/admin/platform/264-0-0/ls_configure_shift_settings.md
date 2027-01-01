---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bf260e3a6a085c4b1f8983e217fab1dbcb9b0a04701e4c46eff92ac5eb332f1
title: Configure Shift Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_configure_shift_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_configure_shift_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 218280bd7bb8cf9fcf2a598751903dce05b834b7eef4d49cf17a64d596e2b955
description: Add engagement channel types and topics to a shift. You can also define maximum appointments that customers can schedule for each of these associated topics.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure Shift Settings

Add engagement channel types and topics to a shift. You can also define maximum appointments that customers can schedule for each of these associated topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Here are some things to keep in mind before you configure shift settings.

- To view options to select both topics and channels, enable both the Multiple Topics for Shifts and Schedule Appointments Using Engagement Channels settings.
- To add concurrency for topics, enable Concurrent Scheduling.
- Salesforce Scheduler considers a shift to determine resource availability only if the shift has at least one associated topic or an engagement channel type.
- Salesforce Scheduler doesn’t support adding topics to a shift for Experience Cloud sites on mobile browsers.

1. From the App Launcher, click **Shifts**.
2. Perform an action:
    - Click ![add\_topics\_dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flow_edit_access_dropdown.png) next to a shift, and then click **Configure**.
    - From the schedule view, hover over a shift, and then click **Configure**.
3. Select and add channels individually, or simultaneously select all the channels by clicking **Select all**.
    
    If you manually select all available channels and add them, Salesforce Scheduler automatically selects Select all.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you select Select all and then add another channel to the shift by using Shift Engagement Channel from the Shift’s Related tab, Salesforce Scheduler considers only the Select all option for the shift.
4. Select and add topics individually, or simultaneously select all topics by clicking **Select all**.
    
    If you manually select all available topics and add them, Salesforce Scheduler automatically selects Select all.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you select Select all and then add another topic to the shift by using Shift Work Topic from the shift’s Related tab, Salesforce Scheduler considers only the Select all option for the shift.
5. To set concurrency for the topics associated with the shift, perform these steps.
    1. Select **Maximum Appointments**.
    2. Enter a value for the maximum number of appointments that can be booked for each time slot available for the topic within the associated shift.
        
        You can enter a value from 1 through 99 in the Maximum Appointments column.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note You can set concurrency only for the topics that you associate with the shift. If you select Select all in the Topics field, then Salesforce Scheduler shows the Default Maximum Appointments field. You can define a value that’s applicable to all topics. You can update the default value for one or more topics by updating the value in the Maximum Appointments column.
6. If necessary, use the table to add or update the values for attendee limit and maximum appointments for the selected work topics.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note You can add or update attendee limits only for the work types that support the group appointment category.
7. Save your changes.