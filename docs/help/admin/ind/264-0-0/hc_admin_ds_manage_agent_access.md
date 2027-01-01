---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d610173fc92ff55f9861ec201ad5697c5289966643becb96de3032d84523e284
title: Create a Permission Set for Public Health Agent Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_ds_manage_agent_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_manage_agent_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b35f2adc54fe520d5848e47fb249a505626a3c3940e18e1dfaf935e1a167458
description: Create a permission set and add access for using the agent that you created for Public Health. Assign this permission set to case investigators, case intake specialists, or admin managers to help them use the agent effectively.
products:
  - Health
release: "264"
---
# Create a Permission Set for Public Health Agent Access

Create a permission set and add access for using the agent that you created for Public Health. Assign this permission set to case investigators, case intake specialists, or admin managers to help them use the agent effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111293e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111293e71 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111293e71 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111293e71 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111293e71 ">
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
7. Select the agent that you created for Public Health and move it to the Enabled Agents section.
8. Save your changes.
9. On the permission set page, click **Manage Assignments**.
10. Click **Add Assignments**.
11. Select the users you want to assign to the permission set, and click **Next**.
12. Click **Assign**.
13. Save your changes.

Case investigators, case intake specialists, or admin managers can now access the Agentforce for Public Health from the Home page.