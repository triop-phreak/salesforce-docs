---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f502b48901fc07b1bbdccaeb5f83c8288eb3d02432d158426781333fad7eedbb
title: Create a Permission Set for Payer Contact Center Agent Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_agent_access_create_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_access_create_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dfdb99f33260b49c383faacaece0896d5637c1ba163e94010678b95b65dd344
description: Create a permission set and add access for using the agent that you created for Payer Contact Center. Assign this permission set to the contact center reps to help them use the agent effectively.
products:
  - Health
release: "264"
---
# Create a Permission Set for Payer Contact Center Agent Access

Create a permission set and add access for using the agent that you created for Payer Contact Center. Assign this permission set to the contact center reps to help them use the agent effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160803e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160803e71 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160803e71 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160803e71 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160803e71 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter a name, API name, and description for the permission set.
4. Save your changes.
5. In the Apps section, click **Agent Access**.
6. Click **Edit**.
7. Select the agent that you created for Contact Center and move it to the Enabled Agents section.
8. Save your changes.
9. On the permission set page, click **Manage Assignments**.
10. Click **Add Assignments**.
11. Select the contact center reps you want to assign to the permission set, and click **Next**.
12. Click **Assign**.
13. Save your changes.

Contact center reps can now access the Agentforce for Payer Contact Center from the Home page.