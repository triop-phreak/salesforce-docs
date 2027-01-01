---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3df5e79a1b6152f487d3225ea1bd74f02870ab0107b056a3d096b0c9608a88
title: Manage Access to Salesforce Scheduler Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_provide_flow_access_to_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_provide_flow_access_to_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46fe11eb09798c65da70e8e07fb46564d93147599a85e4f48567be58e2b412b5
description: Use flow access to limit users who can edit and run flows, with the Salesforce Scheduler Flow process type, based on their user records, profiles, or permission sets. To apply more granular security to an individual flow, override the default behavior of the flow. And then grant access to the flow based on user profiles or permission sets.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Manage Access to Salesforce Scheduler Flows

Use flow access to limit users who can edit and run flows, with the Salesforce Scheduler Flow process type, based on their user records, profiles, or permission sets. To apply more granular security to an individual flow, override the default behavior of the flow. And then grant access to the flow based on user profiles or permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click ![flow\_edit\_access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_flow_edit_access_dropdown.png) for the flow that you want to edit, and then click **Edit Access**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The Edit Access option is available only for a cloned or customized flow
3. Select **Override default behavior and restrict access to enabled profiles or permission sets**.
4. From the Available Profiles list, select the profiles to which you want to provide edit and run flow permissions.
5. To move the selected profiles to the Enabled Profiles list, click **Add**.
6. Save your changes.