---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d029eddf7769f32eee39a8b392a84ba81b8716ea6eb9a50f186cfbe8e630bd7d
title: Create a Permission Set for Home Health Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d6aa45900894bec6a2329a7c65020c2cc529eec8a38a5bcb6d3383239f864f7
description: Create a permission set and add permissions for using the agent that you created for Home Health. Assign this permission set to the care coordinators to help them use the agent for home healthcare services.
products:
  - Health
release: "264"
---
# Create a Permission Set for Home Health Agent

Create a permission set and add permissions for using the agent that you created for Home Health. Assign this permission set to the care coordinators to help them use the agent for home healthcare services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, Salesforce Voice, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138971e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138971e66 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138971e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138971e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138971e66 ">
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
7. Select the agent that you created for Home Health and move it to the Enabled Agents section.
8. Save your changes.
9. On the permission set page, click **Manage Assignments**.
10. Click **Add Assignments**.
11. Select the care coordinators you want to assign to the permission set, and click **Next**.
12. Click **Assign**.
13. Save your changes.