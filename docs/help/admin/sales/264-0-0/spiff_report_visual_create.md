---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd534cb565e2247330458b20477cadb3577dc28cc34cb57e0bc59cdb648c9cf8
title: Create a Custom Visual Report in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_report_visual_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_report_visual_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 833bd4f4d88372456bc7b8a14c41764adfb847966e261599d51132daeaaeedba
description: You can create your own line or bar graph for any calculation you want to explain visually in Salesforce Spiff. For example, create a visual report in the Leaderboard format for a worksheet calculation that's shown as a metric card on a rep statement.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Custom Visual Report in Salesforce Spiff

You can create your own line or bar graph for any calculation you want to explain visually in Salesforce Spiff. For example, create a visual report in the Leaderboard format for a worksheet calculation that's shown as a metric card on a rep statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97913e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97913e76 ">To create a custom report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97913e76 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Custom Reports: Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

This example uses the YTD Attainment calculated field from the statement, but you can choose any statement calculation or line-by-line calculation from any payout rule.

1. On the Reporting tab, go to Custom Reports and select **Create Report**.
2. Enter a name and optional description.
3. Select the **Bar Chart** option and click **Create Report**.
4. In the left panel, select the period, plan, and teams that you want to include.
5. From the dropdown menu under Calculated Field, select **YTD Attainment**.
6. Change the Calculated Field to Average, and then click **Run & Save**.