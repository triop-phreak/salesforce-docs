---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f84f3ea09ab1045afd33a7d328f3b30292d5c766e325eb33ba2ba705e063789
title: Configure User Permissions for Automotive Sales Concierge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_ind_sales_assistance_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_ind_sales_assistance_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f5f8f81a31ac7c21b376bb52285b2a0e44f1ecae2afba42dc3bdaaa52279616
description: Assign the required permissions to users for enabling the Automotive Sales Concierge agent.
products:
  - Automotive
release: "264"
---
# Configure User Permissions for Automotive Sales Concierge

Assign the required permissions to users for enabling the Automotive Sales Concierge agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9900e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9900e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9900e75 ">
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
4. Under Available Permission Sets, select **Automotive Foundation User, Automotive Scheduler, Criteria-Based Search and Filter, Partner Lead Management, Prompt Template User** permission sets, and then click **Add**.
5. Save your changes.