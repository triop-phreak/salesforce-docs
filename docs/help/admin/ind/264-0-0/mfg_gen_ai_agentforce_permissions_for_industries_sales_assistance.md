---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f688e950e2fff7b2f4d2b2166c4184a4fd0c86c1214a5f8437aa9c2457662f9b
title: Configure User Permissions for Industries Sales Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_permissions_for_industries_sales_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_permissions_for_industries_sales_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8195948d6e491f61dd396d67260c4c0900ad385b2ea672df67bcd3bdc82f3d0b
description: Assign the required permissions to users for enabling the Industries Sales Assistance agent.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Industries Sales Assistance

Assign the required permissions to users for enabling the Industries Sales Assistance agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99315e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99315e70 ">To assign permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99315e70 ">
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
- Under Available Permission Sets, select **Manufacturing Foundation** (Includes ‘Use Industries Manufacturing’ and ‘Manage Appraisals and Valuations’ user permissions), **Criteria-Based Search and Filter**, **Inventory Search And Transfer**, **Prompt Template User**, and **Partner Lead Management** permission sets, and then click **Add**.
- Save your changes.