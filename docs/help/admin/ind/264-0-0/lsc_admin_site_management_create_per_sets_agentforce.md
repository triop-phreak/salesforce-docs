---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98abed58f9ff2354f4f466cd522d00bdccc1eff1357190481e08c2683755a9a8
title: Create Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_create_per_sets_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_create_per_sets_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05957026a91b73e85b88d404b3f2497844a3acef7af12538ed420a48b28e78bb
description: Create permission sets for the Site Selection Assistance agent that you created, and assign those permission sets to your users.
products:
  - Life Sciences
release: "264"
---
# Create Permission Sets

Create permission sets for the Site Selection Assistance agent that you created, and assign those permission sets to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203159e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203159e66 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203159e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets and select it.
2. Click **New**, and enter a label and description for the permission set. The API name for the permission set is created automatically.
3. Save your changes.
4. In the setup page for the permission set, click **Agent Access**.
5. Click **Edit**, and move your agent from the Available Agents to Enabled Agents.
6. Save your changes.
7. Assign the permission set that you created to your users.