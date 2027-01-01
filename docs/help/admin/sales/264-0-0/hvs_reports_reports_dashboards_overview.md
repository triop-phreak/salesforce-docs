---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56fbd64f42d43d8ce15499b828e1122f3b568ed042fdfcc710992be2ff7aece5
title: Sales Engagement Reporting and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_reports_reports_dashboards_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_reports_reports_dashboards_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1605bc7f94510ed1603a2f60e92445d24f6c12e819d167552b4d0bf6c95e7e2a
description: Sales Engagement dashboards and reports provide insight into cadence adoption and usage, along with statistics about sales outcomes and ROI. They also offer details on cadence and email success and opportunities to enhance sales rep coaching.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Sales Engagement Reporting and Dashboards

Sales Engagement dashboards and reports provide insight into cadence adoption and usage, along with statistics about sales outcomes and ROI. They also offer details on cadence and email success and opportunities to enhance sales rep coaching.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Sales Engagement stores some of your data using a public cloud provider located in the United States. [Tell Me More](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/einstein-platform-infrastructure-and-subprocessors.pdf).

When you use the dashboards and reports included with Sales Engagement, you can:

- Measure cadence, email template, and call script effectiveness.
- Understand sales rep engagement behavior and coach for success.
- Measure buyer engagements for each of your leads, contacts, accounts, and opportunities.
- Analyze prospect behavior to optimize your sales playbooks.

## Sales Engagement Dashboard

The Sales Engagement Sample Dashboard, a dynamic dashboard powered by standard and custom report types, measures productivity and effectiveness of cadence activities and sales reps.

Metrics

- Provides pre-aggregation of Sales Engagement metrics.
- Easily filters and joins cadence and engagement data with standard objects, such as users, leads, contacts, accounts, and opportunity contact roles.

Timing

- Shows Engagement counts (sends and opens) in near real-time.
- Updates Cadence tracker-based aggregations (manual completes and skips) once a day.

Export

- Supports export to CSV.

View

- Retains filter selections until you change them.
- Aggregates data for all Cadence, Email Template, and Call Script Engagement reports. (Other datasets are based on sharing privileges.)

## Sales Engagement Reports

The standard reports included with Sales Engagement give you information about cadence activities. Use the information to measure outcomes, refine best practices, and improve actions. Report types let you customize reports for your specific business needs.

Sales Engagement reports provide each role on the sales team with insight into their performance with various measures and KPIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d178425e198">Role</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d178425e201">Question</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d178425e204">Typical Measures/KPIs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e198 ">Sales Rep</td>

            <td data-label="Question" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e201 ">How am I doing?</td>

            <td data-label="Typical Measures/KPIs" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e204 ">
              <ul>
                <li>Overdue Tasks</li>

                <li>Leads Converted</li>

                <li>Active Cadences</li>

                <li>Completed Cadences</li>

                <li>Emails Sent per Day</li>

                <li>Email Replies by Account &amp; Contact</li>

                <li>Calls by Account &amp; Contact</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e198 ">Sales Leader</td>

            <td data-label="Question" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e201 ">How is my team doing?</td>

            <td data-label="Typical Measures/KPIs" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e204 ">
              <ul>
                <li>Number of Active Leads/Contacts in a Cadence by Rep</li>

                <li>Number of Active Leads NOT in a Cadence by Rep</li>

                <li>Email Messages Sent per Month</li>

                <li>List Emails Sent per Month</li>

                <li>Calls Made per Month</li>

                <li>Target Disposition by Cadence &amp; Rep</li>

                <li>Leads Converted by rep</li>

                <li>Leads Converted by Cadence</li>

                <li>Pipeline Generation </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e198 ">Sales Ops</td>

            <td data-label="Question" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e201 ">What’s working?</td>

            <td data-label="Typical Measures/KPIs" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d178425e204 ">
              <ul>
                <li>Overdue tasks</li>

                <li>Disposition by Cadence</li>

                <li>Most Replied/Engaged Email Templates</li>

                <li>Email Messages Replies by Account and Contact</li>

                <li>List Emails Replies by Account and Contact</li>

                <li>Calls by Account and Contact</li>

                <li>Pipeline Generation</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Key Terms and Objects

Sales Engagement introduces several new terms and objects. Understanding these objects helps you make the most effective use of Sales Engagement reporting.

Cadence

A structured sequence of actions that reps take to engage with targets.

Cadence Step

Each step in a cadence has its own record that includes the step name, the step type, any templates used, step comments, and other details.

Cadence Tracker

This tracks a target as it moves through a cadence. The tracker follows which step the target is on in the cadence and the outcome. The cadence tracker record is created when the target is added to a cadence.

Cadence Step Tracker

Cadence step trackers follow a target’s progress through a specific cadence step. In reports, only the current step and last completed step are available. However, you can query all cadence step tracker data for more details.

Engagement

Engagement is the interaction between a rep and a lead, contact, or person account. Sales Engagement tracks interactions like call results and, when enabled, emails engagement statistics like opens, sends, and link clicks.

Target

A lead, contact, or person account that’s been added to a cadence.

For more information about querying Sales Engagement objects, see the [Trailhead: Write SOQL Queries](https://trailhead.salesforce.com/content/learn/modules/apex_database/apex_database_soql).

- **[Sales Engagement Sample Dashboard](https://help.salesforce.com/s/articleView?id=sales.hvs_reports_sample_dashboard.htm&release=264.0.0&type=5)**  
    The Sales Engagement Sample dashboard shows key metrics to sales managers, such as email and call volume, engagement, and pipeline generation, all in one place. Managers can drill into each dashboard component for details.
- **[Standard Reports and Folders](https://help.salesforce.com/s/articleView?id=sales.hvs_reports_standard_reports_folders.htm&release=264.0.0&type=5)**  
    The standard reports included in Sales Engagement reports give you information about your cadence activities. As your reps work through cadences, you can evaluate how your prospects become qualified leads and which cadence step is most effective. You can also see phone call and email statistics for your reps, which reps are converting the most prospects, and more.
- **[Build Your Own Custom Reports for Sales Engagement](https://help.salesforce.com/s/articleView?id=sales.hvs_reports_custom.htm&release=264.0.0&type=5)**  
    In addition to standard Sales Engagement reports you can create custom report types to link cadence trackers with leads, contacts, accounts, and other objects. Cadence trackers represent the targets that you add to cadences.