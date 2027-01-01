---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72de82c1b733fd2fbea303b2d459fb9ef236732a4615b251feb31b1ae0bac01d
title: Report on Historical Data with Reporting Snapshots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/data_about_analytic_snap.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.data_about_analytic_snap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff72fb196289b3ef4cd1b35339c205a40383987370bb669d9be0f7d4c26ee7b6
description: A reporting snapshot lets you report on historical data. Authorized users can save tabular or summary report results to fields on a custom object, then map those fields to corresponding fields on a target object. They can then schedule when to run the report to load the custom object's fields with the report's data. Reporting snapshots enable you to work with report data similarly to how you work with other records in Salesforce.
products:
  - Cross Cloud
release: "264"
---
# Report on Historical Data with Reporting Snapshots

A reporting snapshot lets you report on historical data. Authorized users can save tabular or summary report results to fields on a custom object, then map those fields to corresponding fields on a target object. They can then schedule when to run the report to load the custom object's fields with the report's data. Reporting snapshots enable you to work with report data similarly to how you work with other records in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

After you set up a reporting snapshot, users can:

- Create and run custom reports from the target object.
- Create dashboards from the source report.
- Define list views on the target object, if it's included on a custom object tab.

For example, a customer support manager could set up a reporting snapshot that reports on the open cases assigned to his or her team everyday at 5:00 PM, and store that data in a custom object to build a history on open cases from which he or she could spot trends via reports. Then the customer support manager could report on point-in-time or trend data stored in the custom object and use the report as a source for a dashboard widget. For the total number of reporting snapshots you can create, see Salesforce Limits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Reporting snapshots don't support row-level formula fields.

1. **[Prepare Reporting Snapshots](https://help.salesforce.com/s/articleView?id=analytics.data_setting_up_analytic_snap.htm&release=264.0.0&type=5)**  
    To set up a reporting snapshot, you need a source report and a target object with fields to contain the data in the source report.
2. **[Define a Reporting Snapshot](https://help.salesforce.com/s/articleView?id=analytics.data_defining_analytic_snap.htm&release=264.0.0&type=5)**  
    After you create a source report, target object, and target object fields, you can define your reporting snapshot. You define a reporting snapshot by naming it and choosing the source report that will load report results into the target object you specify when the reporting snapshot runs.
3. **[Map Reporting Snapshot Fields](https://help.salesforce.com/s/articleView?id=analytics.data_mapping_analytic_snap.htm&release=264.0.0&type=5)**  
    After you create a source report, target object, target object fields, and define your reporting snapshot, you can map the fields on your source report to the fields on your target object. You map source report fields to target object fields so that when the report runs, it automatically loads specific target object fields with data from specific source report fields.
4. **[Schedule and Run a Reporting Snapshot](https://help.salesforce.com/s/articleView?id=analytics.data_scheduling_analytic_snap.htm&release=264.0.0&type=5)**  
    After you create a source report, target object, target object fields, define your reporting snapshot, and map its fields, you can schedule when it runs. You can schedule a reporting snapshot to run daily, weekly, or monthly so that data from the source report is loaded into the target object when you need it.
5. **[Manage Reporting Snapshots](https://help.salesforce.com/s/articleView?id=analytics.data_managing_analytic_snap.htm&release=264.0.0&type=5)**  
    After you set up a reporting snapshot, you can view details about it and edit and delete it. From Setup, enter Reporting Snapshots in the Quick Find box, then select **Reporting Snapshots** to display the Reporting Snapshots page, which shows the list of reporting snapshots defined for your organization.
6. **[Troubleshooting Tips for Reporting Snapshots](https://help.salesforce.com/s/articleView?id=analytics.data_troubleshooting_snapshots.htm&release=264.0.0&type=5)**  
    The Run History section of a reporting snapshot detail page displays if a reporting snapshot ran successfully or not. When a reporting snapshot fails during a scheduled run, the failure is noted in the Result column. To view the details of a run, click the date and time of the run in the Run Start Time column.

#### See Also

- [Build a Salesforce Classic Dashboard](https://help.salesforce.com/s/articleView?id=analytics.dashboards_create.htm&release=264.0.0&type=5 "Build a dashboard to provide a graphical view of the data in your reports.")
- [Create a Custom Report in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.creating_a_new_custom_report.htm&release=264.0.0&type=5 "You can create a custom report using the custom report wizard.")