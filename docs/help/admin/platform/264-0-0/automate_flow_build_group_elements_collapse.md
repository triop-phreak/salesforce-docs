---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1fc6bcd430eeb5e2625ea38e678cbda7527ca7adf7ab4322fd3266365db0a7c
title: Collapse or Expand Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_group_elements_collapse.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_collapse.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70fd6891019acf3c77c86a75b47eb06af576332fd4b5a5eb5fc5fa9e4586fd13
description: Collapse a group of elements in a flow to hide its elements and simplify the canvas, or expand it to work with the elements inside.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Collapse or Expand Groups

Collapse a group of elements in a flow to hide its elements and simplify the canvas, or expand it to work with the elements inside.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d183053e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183053e62 ">To create and manage flow element groups : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183053e62 ">Manage Flow </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Whether you collapse or expand a group is a personal preference. Your choice affects only your view of the flow and doesn't change the flow for other users or the way the flow runs.

## Collapse a Group

Collapse a group of elements. Collapsing a group hides the elements inside it and shows the group as a single card, which makes a complex flow easier to scan.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click an existing flow to open it, or create a flow by clicking **New** or **New Flow.**
3. On the group's card, click ![Collapse](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_chevron_right.png).
    
    The group's elements disappear, and the group appears as a single card on the canvas with basic information about the contents.

## Expand a Group

Expand a group of elements. Expanding a group shows all of its elements again.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click an existing flow to open it, or create a flow by clicking **New** or **New Flow.**
3. On the group's card, click ![Expand](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_chevron_down.png).
    
    The group's elements appear again on the canvas.