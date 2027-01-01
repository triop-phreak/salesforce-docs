---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ef3673cfaae53be99571c72d8fa4f0d358cfe73c6ef8498afefb3c26d37b210
title: Preselect an Option on the Select Service Resources Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_preselect_resource_selection_method.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_preselect_resource_selection_method.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df3679d272f1df51eb744bab7f26968abbda9fefb5aa3e1b35bdb5fbbf507b41
description: Save a click when scheduling an appointment by preselecting an option on the Select Service Resources page. Enter an appropriate value in the Selected Option attribute, depending on the option you want preselected on the page. Or use the selectedTriageOption variable to set the value of the attribute.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Preselect an Option on the Select Service Resources Page

Save a click when scheduling an appointment by preselecting an option on the Select Service Resources page. Enter an appropriate value in the Selected Option attribute, depending on the option you want preselected on the page. Or use the selectedTriageOption variable to set the value of the attribute.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45073e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45073e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45073e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45073e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45073e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Create a flow or edit an existing flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you can edit a flow, you must deactivate it.
3. In Flow Builder, edit the flow screen with the Select Service Resources flow screen component.
4. Select the Select Service Resources flow screen component.
5. In the Selected Option attribute, enter one of these values.
    
    - To preselect the By work type group, appointment type, or service territory option, enter findResource.
    - To preselect the By name option, enter specific.
    - To preselect the By previously scheduled service appointments option, enter previousServiceResource.
6. Save your changes, and then activate the flow.