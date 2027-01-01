---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2dba7cfab0cd8f67c179d1ba2990590e4915a902d3edbbac0b51f1bfdbb6c9
title: Automatically Assign Plans and Quotas to Team Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_teams_assign_plans_and_quotas.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_teams_assign_plans_and_quotas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83772231c4f95fbf4111f2ffe5792e8caa64e846b6ba1fe2122fc97d21359b6f
description: If teams in Salesforce Spiff share plans or if you want to add teams to the same quotas, turn on Automation for teams. Users are assigned to plans and quotas automatically when they're assigned to a team.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Automatically Assign Plans and Quotas to Team Members

If teams in Salesforce Spiff share plans or if you want to add teams to the same quotas, turn on Automation for teams. Users are assigned to plans and quotas automatically when they're assigned to a team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61347e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61347e78 ">To turn on team automation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61347e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Teams: Manage</li>

                <li>Users: Edit</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Team members automation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_teams_pairing_automation.png)

1. Select a team from the Teams page, and click **Automation** (1).
2. Select **Pair Your First Plan** or **Pair Plans** (2) to choose the plan you want the team to be paired with. This allows you to automate the addition of team members and the team leads, team members only, or team leads only. Save your selection.
    
    If there are users already assigned to the team, you’re prompted to apply the plan assignment to these users. If users on the team have already been assigned to the paired plan at a previous date, choose **Don't Apply**. Otherwise, duplication can occur.
    
    Once you add team members with effective start dates to the team, these team members are reflected on the plan effective dates automatically. Any changes made to plan effective dates on the Plans page reset to the team effective dates during the nightly sync.
3. In the Quotas section in Automation, click **Pair Quotas** (3) and select whether paired quotas apply to team members or team leads.
    
    Only the quota assignment is automated. Quota values must be inputted for each user manually.
4. To remove paired plans or quotas, hover over the three dots on the far right of the visible plan or quota and select **Remove** (4).