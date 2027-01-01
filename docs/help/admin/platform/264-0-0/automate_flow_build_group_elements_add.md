---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a100d52943cff7c1467589f7d39084ca2eac37384a6ba9fc082b0c746f9a42d4
title: Add an Element to a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_group_elements_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cedcee99226b91babf6413f879c56a414bc95b3f9f945f635f243ea2f2b9197c
description: Add a new element directly inside a group as you build your flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add an Element to a Group

Add a new element directly inside a group as you build your flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d309204e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d309204e62 ">To create and manage flow element groups : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d309204e62 ">Manage Flow </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click an existing flow to open it, or create a flow by clicking **New** or **New Flow.**
3. If the target group is collapsed, expand it so that you can select a location inside it.
4. Inside the group, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png), and then select an [element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.").
    
    The new element shows inside the group and connects to the elements before and after it on the path.
5. Configure the element in the properties panel.
6. Save your flow.

#### See Also

- [Add Elements in Auto-Layout](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_autolayout_add.htm&release=264.0.0&type=5 "Add elements to a flow in auto-layout mode to build your automation.")