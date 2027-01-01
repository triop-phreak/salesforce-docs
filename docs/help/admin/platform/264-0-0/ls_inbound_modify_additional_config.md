---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae56e79fb4ccd4ecd2f4100b589403bde5e793f4a540b88c16ef7ffd731e88c8
title: Additional Configuration for Inbound Modify Appointment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_inbound_modify_additional_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_inbound_modify_additional_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f813a2cda4d7df224aa72ecf2e16bbe8b0e8c8698c64cef461699fedb65419a
description: If the Event Management setting is enabled in your org, you must perform extra steps to make the Inbound Modify Appointment flow work.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Additional Configuration for Inbound Modify Appointment Flow

If the Event Management setting is enabled in your org, you must perform extra steps to make the Inbound Modify Appointment flow work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Give your users edit permission on Account and Contact.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **Edit** next to the profile that you want to assign permissions to.
    3. Under Standard Object Permissions, select Edit for Account and Contact objects.
2. Give your partner users read and write access to partner account records. You can do that in one of the following ways.
    
    - Manually share account records with partner users.
    - Create a sharing set to give read and write access to partner users
    - Use a sharing rule on Account to share account records with partner users.
3. In Sharing Settings, under Organization-Wide Defaults, for Activity, set default internal access to Controlled By Parent.
4. For the Public field on the Event object, set the field-level security to Visible for partner user and admin profiles.
5. Create a workflow rule on the Event object to set 'Public' flag to true when partner users create an event.
    
    ![workflow rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_workflow_rule.png)