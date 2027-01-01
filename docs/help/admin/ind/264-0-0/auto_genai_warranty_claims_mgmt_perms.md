---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd4baed414c73cb376ed47357e918829f40348073a6738ec685a62f6549089d3
title: Configure User Permissions for Automotive Warranty Claims Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_mgmt_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b014c9ed16c7c8fafdf9d95ae23095e9ac68a94244cbc40fb42aeda95e098621
description: Assign the required permissions to users for enabling the Automotive Warranty Claims Assistance agent.
products:
  - Automotive
release: "264"
---
# Configure User Permissions for Automotive Warranty Claims Assistance

Assign the required permissions to users for enabling the Automotive Warranty Claims Assistance agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129318e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129318e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129318e75 ">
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
4. Under Available Permission Sets, select **Automotive Foundation User, Claims Management Foundation, Warranty Lifecycle Management Psl, Prompt Template User** permission sets, and then click **Add**.
5. Save your changes.