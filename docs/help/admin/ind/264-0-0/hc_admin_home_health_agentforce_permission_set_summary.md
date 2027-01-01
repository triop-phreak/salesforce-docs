---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9ccbdd7928e406a597ae22c0c69b7f0f212d75fb692dd4b0cfbb0b4b07cc06f
title: Create a Permission Set for Home Healthcare Post-Visit Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_permission_set_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_permission_set_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 227227c5b62a10d1995cea82e49ecb3327973dd5591698758cb7bc3817580177
description: Create a permission set and add permissions for using the agent that you created for Home Health post-visit summary. Assign this permission set to the care resources to help them use the agent for generating the post-visit summary.
products:
  - Health
release: "264"
---
# Create a Permission Set for Home Healthcare Post-Visit Summary

Create a permission set and add permissions for using the agent that you created for Home Health post-visit summary. Assign this permission set to the care resources to help them use the agent for generating the post-visit summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d185827e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185827e66 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185827e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185827e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185827e66 ">
              <p>Manage AI Agents</p>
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
7. Select the agent that you created for Home Health post-visit summary and move it to the Enabled Agents section.
8. Save your changes.
9. On the permission set page, click **Manage Assignments**.
10. Click **Add Assignments**.
11. Select the care resources you want to assign to the permission set, and click **Next**.
12. Click **Assign**.
13. Save your changes.