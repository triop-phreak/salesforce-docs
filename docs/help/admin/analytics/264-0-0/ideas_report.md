---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e083b04ccb03cbd7fdc992e3d5e1e626c62fcab387e59f8c4c080ec7b9b6e41
title: Idea Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/ideas_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.ideas_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2cfdf08407e59319cc1012bf7bf021bc69a84597cbe284e24cf301cc7bf5df
description: Create custom report types so users can create reports about ideas, idea comments, and votes.
products:
  - Cross Cloud
release: "264"
---
# Idea Reports

Create custom report types so users can create reports about ideas, idea comments, and votes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35234e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35234e75 ">To create, update, and delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35234e75 ">Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

As an administrator, you can create custom report types so users can analyze what happens to ideas. Custom report types are the only way to make idea reports available for your users—Salesforce does not provide sample idea reports or a standard report folder for ideas.

To create a folder of idea reports for your users:

1. Create a custom report type for ideas. If you create a custom report type that uses Ideas as the primary object and Votes as the secondary object, child (merged) ideas will not appear in the report unless you select "A" records may or may not have related "B" records. Child ideas have no votes because their votes are transferred to the master idea. This means child ideas do not appear in a report if the Votes object is required.
2. Create a new public folder for idea reports. This step requires the “Manage Public Reports” permission.
3. Using your custom report type, create one or more new custom reports for ideas. Assign the reports to the new idea reports folder you created.

After completing these steps, a folder of idea reports will be available to your users on the Reports home page.