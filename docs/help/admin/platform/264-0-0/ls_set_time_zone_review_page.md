---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9dd1b508b1543cfc7b10784969cdec49329b0e0ed6988f8500b7a3607c3ca7c
title: Set a Time Zone for the Review Appointment Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_time_zone_review_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_time_zone_review_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a21ab5189ff2b0d4fcd456abd92cae33185613b1fc465b1c34b12920df6669
description: By default, the appointment review page shows the scheduled appointment time in the same time zone that was selected on the appointment time slot page. However, you can override the default behavior and set a different time zone for the review page using the Time Zone attribute.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set a Time Zone for the Review Appointment Page

By default, the appointment review page shows the scheduled appointment time in the same time zone that was selected on the appointment time slot page. However, you can override the default behavior and set a different time zone for the review page using the Time Zone attribute.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56407e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56407e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56407e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56407e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56407e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Create a flow or edit an existing flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you can edit a flow, you must deactivate it.
3. In Flow Builder, edit the flow screen with the Review Inbound or Outbound Service Appointment flow screen component.
4. Select the flow screen component.
5. Replace the default value of the Time Zone attribute with the time zone you want to set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you don’t set a value for the Time Zone attribute, the appointment time is shown in the scheduler’s time zone.
6. Save your changes, and then activate the flow.