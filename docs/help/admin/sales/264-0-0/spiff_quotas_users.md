---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b511419650b74856261f0f1d8ecb06b2d4d14034fde0fa8caabfe36b8da16c67
title: Assign Users to a Quota Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_quotas_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_quotas_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351ecf45845a9e941d0e2944c2efe3db4e8edf7eb758c6e4575eafa6617dde01
description: After you've created a quota table in Salesforce Spiff, start assigning users to the quota table.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Assign Users to a Quota Table

After you've created a quota table in Salesforce Spiff, start assigning users to the quota table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13727e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13727e78 ">To assign users to a quota table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13727e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Quotas: Edit</li>

                <li>Users: Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Use the Quotas tab for quota assignments. You can also update individual quota assignments in the user profile. If you're using quota automation in conjunction with teams, this step will be completed once users are assigned to the paired team.

1. In the Quotas tab, select the Quota table to which you want to add users. The list displays a list of all users, with the users currently assigned to the quota type selected.
2. Click **Edit**, and then click the **Add / Remove Members** icon.
    
    ![Selected users view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_quotas_selected_users.png)
3. From the list of users, select the representatives you want to add to this quota type. You can filter the list by defined teams or plans. Spiff hides archived plans by default.
    
    You can also deselect users so they’ll no longer be assigned to this quota table. However, we don’t recommend removing users from the quota table, as this completely wipes out any historical values and they can’t be recovered.
4. Save your edits.

Add values to the quota table.