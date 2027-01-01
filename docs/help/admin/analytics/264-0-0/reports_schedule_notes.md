---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e226f4c23bd6d7736486c28092ef5a6379f40e0f6a4624d3eba21df4ea9b0575
title: Tips on Scheduling Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_schedule_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cde8ebbc73a57cdbfeb6074398ed6b55695d953d85fbb3af9f373b639f415f9
description: Some tips to keep in mind about timings, limits, and email notifications when scheduling a report.
products:
  - Cross Cloud
release: "264"
---
# Tips on Scheduling Reports

Some tips to keep in mind about timings, limits, and email notifications when scheduling a report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

## Scheduling Report Runs

- On the Reports tab, hover over ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_dashboards_scheduled_icon.png) in the schedule column (![Schedule column icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/reports_schedule_icon.gif)) to [view](https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_view.htm&release=264.0.0&type=5 "View a report's schedule on the Schedule Report page or from the Reports tab. View all report schedules for the organization under Setup.") a report’s schedule. To see the icon and information, users must have Schedule Reports permission.
- You can’t create schedules for [joined reports](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_format_concepts.htm&release=264.0.0&type=5 "A joined report can contain data from multiple standard or custom report types. You can add report types to a joined report if they have relationships with the same object or objects. For example, if you have a joined report that contains the Opportunities report type, you can add the Cases report type as well because both have a relationship with the Accounts object.").
- Your org can schedule up to 200 reports. If your org has the maximum number of reports scheduled, you can’t edit the schedule or add or remove recipients for currently scheduled reports. Instead, unschedule the report and then schedule it again with the changes. Daily and hourly limits differ by edition. See [Reports and Dashboards Limits, Limitations, and Allocations](https://help.salesforce.com/articleView?id=analytics.rd_reports_dashboards_limits.htm&type=5&language=en_US). Additional scheduled reports are sometimes available for purchase.
- Scheduled reports run in the time zone of the user who set up the schedule. For example, if the Time Zone field on your user record is set to Pacific Standard Time (PST), and you schedule a report to run every day at 2:00 PM, the report runs every day between 2:00 PM and 2:29 PM PST.
- If you view and save a schedule in a time zone different from the one in which it was previously scheduled, the time slot could potentially change.
- If you schedule a report to run on a specific day of every month, the report runs only on months that have that specific day. For example, if you schedule a report to run on the 31st day of every month, then the report runs only on months that have 31 days. To schedule a report on the last day of every month, select from the On day of every month dropdown list.
- The report runs within 30 minutes of the time you select for Preferred Start Time. For example, if you select 2:00 PM as your preferred start time, the report runs anytime between 2:00 PM and 2:29 PM, depending on how many other reports are scheduled at that time.
- Scheduling reports isn’t tracked in the audit trail history.

## Emailing Scheduled Reports

- You can't email scheduled reports to Chatter Free users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note Previously, Chatter Free users could receive scheduled reports by email, even though they can’t access the report in Salesforce. Scheduled reports that were set up to email Chatter Free users continue to email to Chatter Free users.
- Emailed reports don’t include report charts. To email a chart of the report, create a dashboard and schedule a dashboard refresh.
- Reports display only the first 2,000 records (same as in a browser).
- Outlook 2007 limitation: Report emails containing tables more than 22 inches (56 cm) wide or with more than 63 columns don’t always display properly.
- The maximum size for emailed reports is 10 MB. Try the following techniques to reduce the amount of data in your report:
    - Filter for your own records, rather than all records.
    - Limit the scope of the data to a specific date range.
    - Exclude unnecessary columns from your report.
    - Hide the report details.

#### See Also

- [Schedule a Dashboard Refresh in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboards_schedule_refresh.htm&release=264.0.0&type=5 "Schedule dashboards to refresh them on a schedule that you set (daily, weekly, or monthly), and receive refreshed dashboards results by email.")
- [Manage a Report’s Schedule](https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_manage.htm&release=264.0.0&type=5 "Create, change, view, or delete a scheduled report from the Schedule Report page.")