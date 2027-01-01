---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857bad7c613a7e5fffe97e23ef2c0189a69a34359cd6e2018cf92074956f76a3
title: Import a Fulfillment Step Definition Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_import_a_fulfillment_step_definition_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_import_a_fulfillment_step_definition_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fdb953a06932b676831b3a11e86b6568cd463130320d68aad88af1d4f9f680a
description: To help scale your fulfillment plans, and ensure consistency across plans, you can import your existing fulfillment step definition groups directly from a fulfillment workspace.
products:
  - Revenue Cloud
release: "264"
---
# Import a Fulfillment Step Definition Group

To help scale your fulfillment plans, and ensure consistency across plans, you can import your existing fulfillment step definition groups directly from a fulfillment workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92824e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92824e63 ">To import a fulfillment step definition group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92824e63 ">
              <p>Fulfillment Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

From the Fulfillment Workspace, import groups that contain fulfillment step definitions. You can either import a group based on its name, or import the group based on its associated fulfillment scenario.

1. From the App Launcher, find and select **Fulfillment Workspaces**.
2. Click the workspace that you want to import a group to.
3. Click **Import Step Group**.
    
    The Import Step Group pane opens.
    
    ![The Import Step Group pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_import_step_grp_pane.png)
4. From the Import Step Group pane, click one of these options and click **Next**:
    
    - **Step Definition Group List**: Search from a list of step definition groups, select the step definition goups that you want to add to the workspace, then save your work.
    - **Step Definition Scenario**: Search from a list of product fulfillment scenarios. Each scenario is associated with a step definition group. Select the scenarios that are associated with the groups that you want to add to the workspace, then save your work.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Regardless of the option that you choose, one or more step definitions groups are added to the workspace. If the group is associated with a product fulfillment scenario, then that relationship is maintained.