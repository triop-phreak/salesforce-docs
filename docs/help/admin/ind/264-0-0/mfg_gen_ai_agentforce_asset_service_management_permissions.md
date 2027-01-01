---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc7a5c7f35e6eff6bd53df1598d619171b2e90a8480785737bd3fa0e6a7b20d
title: Configure User Permissions for Asset Service Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_asset_service_management_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ab4aa835b26816c272a3f22ba02534c5d68f295b2895fd1aa90a56ddd73c54
description: Configure user permissions for Asset Service Management.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Asset Service Management

Configure user permissions for Asset Service Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27376e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27376e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27376e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign permission set licenses.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Under Available Permission Sets, select **Agentforce Default Admin**, **Manufacturing Foundation User**, **Manufacturing Sales Agreements** (For Sales Agreement), **Service Console for Manufacturing** (For Manufactuirng Service), **Industry Service Excellence**, **Prompt Template Manager**, **Prompt Template User**, **Work Order Estimation**, **Industries Field Service** (For FSI features), **Data Cloud Marketing Admin** (Optional), **Automated Actions User** (Optional), and **Sales Engagement Cadence Creator** (Optional) permission sets, and then click **Add**.
5. Save your changes.