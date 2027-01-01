---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4855e05cb13573aa7bc67ea21691cfaa10d4e68723dbceb0fbd155317db3a43
title: Configure User Permissions for Industries Customer Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_ind_cust_engagement_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_ind_cust_engagement_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1d16eba8e813c2a7a8b1be5aba17bedb6515226840f31be580b9e83aec887ae
description: Assign the required permissions to users for enabling the Industries Customer Engagement agent.
products:
  - Automotive
release: "264"
---
# Configure User Permissions for Industries Customer Engagement

Assign the required permissions to users for enabling the Industries Customer Engagement agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127658e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127658e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127658e75 ">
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
4. Under Available Permission Sets, select **Automotive Foundation User, Einstein for Automotive, Automotive Scheduler, Criteria-Based Search and Filter, Omnistudio Admin, Vehicle and Asset Finance Foundation** permission sets, and then click **Add**.
5. Save your changes.