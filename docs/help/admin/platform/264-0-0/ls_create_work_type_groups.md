---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adbad503e78f3db1da6ee5897595ce77fea08a2db8d4ffe10fdbc0f0d4db8fb0
title: Create Work Type Groups in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_work_type_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_work_type_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 927a0a369afb8c91789db1d64f08ca2c5eb14ac73d4648b228ba2576d16b8704
description: A work type group represents an appointment topic, such as home loan or investment. Create appointment topics that are relevant for your users.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Work Type Groups in Salesforce Scheduler

A work type group represents an appointment topic, such as home loan or investment. Create appointment topics that are relevant for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43765e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">To view the Work Type Groups tab and work type groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">Read on work type groups</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">To create work type groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">Create on work type groups</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">To edit or deactivate work type groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">Edit on work type groups</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">To delete work type groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">Delete on work type groups</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">To view work type group members (work types):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">Read on work type groups</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">To create, edit, or delete work type group members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43765e66 ">Edit on work type groups</td>

          </tr>
        </tbody>
      </table>

1. On the Work Type Groups tab, click **New**.
2. Enter a Work Type Group name, such as General Banking.
3. Enter a description for the work type group.
    
    Salesforce Scheduler shows this description in flow screens when a user is selecting a work type group.
4. Set group type to **Default**.
    
    Salesforce Scheduler supports only the Default value.
5. Select **Active**.
6. Under Additional Information, select one or more values. For information about how to add, modify, or delete these values, see [Customize Appointment Subtopics in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_add_picklist_work_type_group.htm&release=264.0.0&type=5 "Customize the appointment subtopics that users see below an appointment topic when creating appointments in Salesforce Scheduler.").
    
    ![Image showing the New Work Type Group window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_new_work_type_group.png)
    
    The selected additional information values appear when users select this work type group during appointment scheduling.
    
    ![Image showing the Select Work Type Group page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_additional_info_work_type_group.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note The Other value is automatically added to each work type group for which you select one or more additional information values.
7. Save your changes.