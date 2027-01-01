---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dc78ff68e0548bcc6e3f8454c0a6c58def6c6dbb8a59eeeccf4ab1cf7bb2cae
title: Add Inbound Flows to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_publish_inbound_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_publish_inbound_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55f77cc958c0910ab0fa461fe83e710e3aa70ff0570b3051c4a37e3624dfb844
description: Add one or more inbound flows to your site to let your authenticated site users schedule, modify, or cancel appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Inbound Flows to an Experience Cloud Site

Add one or more inbound flows to your site to let your authenticated site users schedule, modify, or cancel appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From your inbound scheduling site, click Experience Builder in the profile menu.
2. In Experience Builder, select the **Components** icon.
3. Enter Flow into the search box.
4. Drag the Flow component onto the canvas.
5. From the Flow list, select a standard flow template, such as Inbound New Appointment, Inbound Modify Appointment, Inbound Cancel Appointment, or a custom inbound scheduling flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note
    
    - If the Event Management setting is enabled, you must perform certain extra steps for the Inbound Modify Appointment flow. For information, see [Additional Configuration for Inbound Modify Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_inbound_modify_additional_config.htm&release=264.0.0&type=5 "If the Event Management setting is enabled in your org, you must perform extra steps to make the Inbound Modify Appointment flow work.").
    - To modify and cancel appointments, you must also add the Service Appointment object to the Navigation Menu. For more information, see [Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US).
6. Repeat steps 4 and 5 to add more flows.
7. Click **Publish** to save and publish your changes.