---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 419621644ec5c5d55b7d53a3e3d1c96b695883b1520de304131953371a0281a6
title: Assign Permission Sets to the Einstein Agent User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agent_patient_services_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_patient_services_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ccbb11b46727f8ac78eba8fec680fda82b9ba267a71723c4df56ca31e6b3693
description: Assign the required permissions to the user record that was created when you set up the Provider Matching agent.
products:
  - Health
release: "264"
---
# Assign Permission Sets to the Einstein Agent User

Assign the required permissions to the user record that was created when you set up the Provider Matching agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67215e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67215e68 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67215e68 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Users**.
2. Find and select the **EinsteinServiceAgent User** record.
3. Confirm the assigned user license is **Einstein Agent** and that the assigned profile is **Einstein Agent User**.
4. Scroll to the **Permission Set Assignments** related list and click **Edit Assignments**.
5. Under Available Permission Sets, select the **Provider Matching Access for AI Autonomous Agents (ASA)** permission set, and then click **Add**.
6. Save your changes.