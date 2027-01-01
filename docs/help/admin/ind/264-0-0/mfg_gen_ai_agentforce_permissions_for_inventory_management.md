---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de7f0f4a30265befe20f6a404dfb62743eadafcd04fd57e9cd14742b621876e
title: Configure User Permissions for Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_permissions_for_inventory_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_permissions_for_inventory_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 524e4b6ddfa53f68786d788b6a8d6637b493b6778c0c6c44d543058e2fb6859a
description: Assign the required permissions to users for enabling Agentforce for Inventory Management.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Inventory Management

Assign the required permissions to users for enabling Agentforce for Inventory Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55003e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55003e70 ">To assign permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55003e70 ">
            <p dir="ltr">Assign Permission Sets</p>
            <p>OR</p>
            <p style="margin-bottom:0;">View Setup and Configuration</p>
          </td>

        </tr>
      </tbody>
    </table>

Assign permission set licenses:

- From Setup, in the Quick Find box, enter `Users`, and then select Users.
- Select a user.
- On the Permission Set License Assignments section, click **Edit Assignments**.
- Under Available Permission Sets, select **Agentforce Default Admin**, **Access Agentforce Default Agent**, **Prompt Template Manager**, **Prompt Template User**, **Einstein for Manufacturing**, **Inventory Search and Transfer** , **Inventory Replenishment**, **Criteria-Based Search and Filter** , AND **Data Pipelines Add On** user permission sets, and then click **Add**.
- Save your changes.