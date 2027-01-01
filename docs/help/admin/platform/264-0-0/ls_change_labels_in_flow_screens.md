---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2ffe51572456ee88bae445af16df941a5b10beb17157f7f7861a1286233410b
title: Change Labels in Flow Screens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_change_labels_in_flow_screens.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_change_labels_in_flow_screens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e836431d030d6464277001010ca62dfc734ef9139d30ebfe6f40dfed56c49c8
description: To use your company's terminology, change the tab names and field names of Service Resource, Service Territory, Service Appointments, Work Type Group, and Work Type.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Change Labels in Flow Screens

To use your company's terminology, change the tab names and field names of Service Resource, Service Territory, Service Appointments, Work Type Group, and Work Type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63233e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63233e58 ">To rename tabs and fields:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63233e58 ">Customize Application or Manage Translation</td>
          </tr>
        </tbody>
      </table>

When you rename tabs and labels, the changes appear in all the applications that use these objects. For example, the Service Appointment object is also used by Salesforce Field Service. When you change the Service Appointment object's tab name and labels, Field Service users also see the new tab name and labels.

1. From Setup, in the Quick Find box, enter Rename Tabs and Labels, and then select **Rename Tabs and Labels**.
2. From the Select Language dropdown list, select the language for which you want to change the labels.
3. Click the **Edit** button next to the entity, such as Service Appointments, that you want to rename.
4. Enter the singular and plural forms of the new name, and then select **Starts with vowel sound** if applicable.
5. Click **Next**.
6. Change the field labels if necessary, and then specify whether the new name starts with a vowel.
    
    For example, change Appointment Type to Category, and then deselect **Starts with vowel sound**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note To revert to the original tab names and field names, click the **Reset** button for the tab name.
7. Save your changes.