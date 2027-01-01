---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f53f487377cfcd50bd44a7f9aaac66613862db5f575fa7bf580e2006185d0e5
title: Configure User Permissions for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_adj_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_adj_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8409ce6815b68a289a9bf491d1d3c2d56ee55e4c85f6f7369dcc2b2fab3e34c8
description: Assign permission set licenses to claim adjudicators so they can work with the Warranty Claims Adjudication agent.
products:
  - Automotive
release: "264"
---
# Configure User Permissions for Warranty Claims Adjudication

Assign permission set licenses to claim adjudicators so they can work with the Warranty Claims Adjudication agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100021e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100021e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100021e75 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign permission set licenses to employee users who adjudicate claims.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set License Assignments related list, click **Edit Assignments**.
4. Under Available Permission Set Licenses, select **Automotive Foundation User, Claims Management Foundation, Warranty Lifecycle Management Psl, Einstein Prompt Templates, Einstein for Automotive, and Agentforce (Default)**, and then click **Add**.
5. Save your changes.