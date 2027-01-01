---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbc2d9c4c1dc5781a9b5f9658537ae7ef73f0ec2b919210367cfee886a961a6c
title: Enable Salesforce Scheduler for Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enable_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043127fe1c0a42713ca9b23199cbcc556a134879c5901c25b0ef8525da54c4bc
description: Before you set up the appointment feature, turn on Salesforce Scheduler for Education Cloud.
products:
  - Education
release: "264"
---
# Enable Salesforce Scheduler for Education Cloud

Before you set up the appointment feature, turn on Salesforce Scheduler for Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
2. Find and turn on:
    
    - **Event Management**
    - **Resource Appointment Sharing**
    - **Multiple Topics for Shifts** - If you already use Salesforce Scheduler, complete these [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_topics_for_shifts.htm&type=5&language=en_US) before you turn on this setting.
    - **Schedule Appointments Using Engagement Channels**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note You don't have to turn on the Drop In Appointment setting to configure drop-in availability. This setting is required only for [waitlists](https://help.salesforce.com/s/articleview?id=platform.ls_lobby_management_for_drop_in_appointments.htm&type=5).
3. Click **Enable** in the confirmation window.