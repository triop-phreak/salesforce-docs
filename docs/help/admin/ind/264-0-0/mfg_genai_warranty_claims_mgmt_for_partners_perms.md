---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e45a0605077bdcf9486156092c6edfd3c33c82d14fe26c7a782009414edd9c9
title: Configure User Permissions for Warranty Claims Assistance for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_mgmt_for_partners_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_for_partners_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0395aa644579ff6bb3aa62f5e28430e737abdf5d711ff8781b8e8eb28339d3b
description: Assign the required permissions to users for enabling the Warranty Claims Assistance for Partners agent.
products:
  - Manufacturing
release: "264"
---
# Configure User Permissions for Warranty Claims Assistance for Partners

Assign the required permissions to users for enabling the Warranty Claims Assistance for Partners agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the
                Agentforce for Manufacturing add-on or included in Agentforce 1 Manufacturing Edition.
                Requires each user to have the Agentforce for Manufacturing add-on to access the
                action.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51630e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51630e74 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51630e74 ">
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
4. Under Available Permission Sets, select **Manufacturing Foundation User, Warranty Lifecycle for Experience Cloud, Prompt Template User** permission sets, and then click **Add**.
5. Save your changes.