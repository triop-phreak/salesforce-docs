---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f02e2e620cd5427a5b075a20a696722d62842501afb80129f36fdebe927a8a2
title: Create a Report for Opportunity Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_opportunity_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_opportunity_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa1aa7b30ee0abb6fd7ac1e4239ac196882e5c4747f81b6b78cdb2c95595070e
description: If you have the Salesforce Spiff Commission Admin permission set, create a Salesforce report based on the opportunities with commission data. To help you get started, the Spiff Commission Estimator provides a default custom report type, Opportunities with Spiff Estimated Commission Data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Report for Opportunity Commissions

If you have the Salesforce Spiff Commission Admin permission set, create a Salesforce report based on the opportunities with commission data. To help you get started, the Spiff Commission Estimator provides a default custom report type, Opportunities with Spiff Estimated Commission Data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94882e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94882e76 ">To create Salesforce reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94882e76 ">(Salesforce) Report Builder (Lightning Experience)</td>

          </tr>
        </tbody>
      </table>

Only users with the Spiff Commission Admin permission set can create a report. Users who don't have this permission set can see the custom report type, Opportunities with Spiff Estimated Commission Data, but can't access any of the fields to create a report. Instead, these users can build a commission report in Spiff.

1. From the App Launcher, go to **Reports**.
2. Click **New Report** and get started with these details.
    
    ![Options for creating a report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_oppty_report.png)
    
    1. In the Category column, select **All** (1).
    2. For report type, search for Opportunities with Spiff Estimated Commission Data, and select it (2).
    3. In the Details column, click **Start Report** (3).
3. To show data from more fields on the Spiff Commission Data custom object, add columns.
    
    ![Add columns to the report and refresh the view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_oppty_report_columns.png)
    
    1. On the Outline tab, select a field from the Add column dropdown (4).
    2. Click **Refresh** (5).
4. Optionally, add filters to the report, such as opportunity stage or close date.
5. Click **Save & Run**.

#### See Also

- [Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_overview.htm&type=5&language=en_US)