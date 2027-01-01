---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ffdb73dee5003d109fa77cf35cdc5c522f15e9b6d5201b0c9d9188f8a00ade0
title: Configure User Permissions for Agentforce for Sales Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_sales_planning_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_sales_planning_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba5ba28c199d30e0c87462c69ff233924f6d3fe943e0f6ced5611c50c603eed
description: Before you get started with Agentforce for Sales Planning, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Agentforce for Sales Planning

Before you get started with Agentforce for Sales Planning, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113150e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113150e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113150e72 ">
              <p dir="ltr">Assign Permission Sets</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign permission set licenses:

1. From Setup, in the Quick Find box, enter `Users`, and then select Users.
2. Select a user.
3. On the Permission Set License Assignments section, click **Edit Assignments**.
4. Under Available Permission Sets, select **Context Service Base**, **Einstein For Manufacturing**, **Prompt Template User, Einstein for Service Innovations**, **Embedded Service Messaging User PSL**, **Criteria Based Search And Filter**, **Industries Visit, Manufacturing Cloud for Service**, **Manufacturing Program Based Business**, and **Manufacturing Sales Agreements** permission sets, and then click **Add**.
5. Save your changes.