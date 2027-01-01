---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af91d116c9d0e9e9eaa74fe8dadba7e87eb08192e109ebec70bea71a71d23c6
title: Combined Buyer and Rep Reports for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_reports_combined_buyer_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_reports_combined_buyer_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdd3c0be197b69008efd45ca15e8ba537080dd8bf610a1ba4ca07de15a99368b
description: These standard reports measure cadence activity for each of your sales reps, leads, and contacts. These reports don’t contain information on engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Combined Buyer and Rep Reports for Sales Engagement

These standard reports measure cadence activity for each of your sales reps, leads, and contacts. These reports don’t contain information on engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

## Cadences and Completed Trackers

This report shows how many targets (lead, contact, person accounts) each rep has taken to completion in the last 30 days and the resulting dispositions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Folder</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Sample Sales Reports &gt; Sales Engagement Dashboard Reports</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Report Type</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Cadences and Trackers (Inner join)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Insights</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <ul>
                <li>How many targets is each sales rep taking to completion, and with what
                  dispositions?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Key Data Points</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <ul>
                <li>Cadence assignee and target disposition</li>

                <li>Insights into all cadences and across all target objects (lead, contact, person
                  accounts)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Notes</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>To include the last completed step and current step fields, clone this report type and edit the
                layout to add the fields. Then build a report based on the new report type. This new report
                provides more insights into the last completed step for cadences in a Complete state, and
                the current step for cadences in a Running state.</p>
              <p>You can also expose additional insights about the cadence assignee, such as
                manager.</p>
              <p style="margin-bottom:0;">Change the filter from State = Complete to State = Running to show all
                active cadences.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Leads with Cadence Trackers

This report combines leads with cadence trackers to let sales managers see which of their leads are in a cadence and how each completed it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Folder</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Sample Sales Reports &gt; Sales Engagement Dashboard Reports</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Report Type</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Leads and Cadence Trackers</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Insights</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <ul>
                <li>Which leads are in cadences?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Key Data Points</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <ul>
                <li>Cadence name, assignee, and target disposition</li>

                <li>Lead name, owner, source</li>

                <li>Converted opportunity name</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Notes</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>To include additional fields (e.g., related account, opportunity, or contact fields; user
                (assignee) manager), clone this report type and edit the layout to add the fields. Then
                build a report based on the new report type.</p>
              <p>You can expose additional fields for the the last completed step and current
                step fields, like Due Date.</p>
              <p style="margin-bottom:0;">Change the filter from State = Running to State =
                Complete to show all completed cadences.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Contacts with Cadence Trackers

This report combines contacts with cadence trackers to let sales managers see which of their contacts are in a cadence and how each completed it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Folder</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Sample Sales Reports &gt; Sales Engagement Dashboard Reports</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Report Type</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Contacts and Cadence Trackers</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Insights</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <ul>
                <li>Which contacts are in cadences?</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Key Data Points</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <ul>
                <li>Cadence name, assignee, and target disposition</li>

                <li>Contact name, title, account name</li>

                <li>Opportunity attribution type and related opportunity name, amount and closed
                  status</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Notes</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>To include additional fields (e.g., related account, opportunity, or contact fields; user
                (assignee) manager), clone this report type and edit the layout to add the fields. Then
                build a report based on the new report type.</p>
              <p>You can expose additional fields for the the last completed step and current
                step fields, like Due Date.</p>
              <p style="margin-bottom:0;">Change the filter from State = Running to State =
                Complete to show all completed cadences.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Task Reports

The fields available in task object reports let you see the cadences, cadence states, cadence steps, and target dispositions related to each task. Create a task report to include these fields.

There are differences to consider when choosing between the Tasks and Events standard report type, an Activities with Object standard report type, or an Object with Activities custom report type.

- The Task and Events report type returns Activities across multiple objects (such as Cases, Accounts, Contacts, Leads, Campaigns, and Opportunities). As a result, these reports can be more susceptible to time outs because they typically query several objects.
- The Activities with Object and Object with Activities report types improve activity report performance by using separate report types that are more specific to a single object, like the Activities with Leads report type. Though this limits the Activities in the report to those related to the selected object, the performance on these reports is much faster since they query fewer objects.
- When creating reports using the Activities with Object report type, custom fields from the object aren’t available. As an alternative, [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US) for the object and add Activities as the secondary object.

To see related sales cadences in task reports, use the Report Builder to add the Sales Cadence Name, State, Sales Cadence Step Title, and Target Disposition fields to task reports.