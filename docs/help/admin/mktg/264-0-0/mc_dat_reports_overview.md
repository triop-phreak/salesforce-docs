---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12398b2156e74d7b14a4d971d627f28e2f5191b9651e00f560b3b833ce3b64ed
title: Reports Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_reports_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_reports_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c836152c30c55adbd3bce966c86e893de1859734e0c0102d10bd5c70ee0d0a63
description: Reports are an easy way to retrieve, view, and share a detailed analysis of your data. You can create the report from scratch by going to the Reports tab and clicking Create New Report. Or you can create the same report by using the Schedule Export option when in a dashboard page or in a pivot table. For example, to create a flat table report, create the report from scratch in Excel, or go to a predefined pivot table and use the Schedule Export Flat Table option.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Reports Overview

Reports are an easy way to retrieve, view, and share a detailed analysis of your data. You can create the report from scratch by going to the Reports tab and clicking Create New Report. Or you can create the same report by using the Schedule Export option when in a dashboard page or in a pivot table. For example, to create a flat table report, create the report from scratch in Excel, or go to a predefined pivot table and use the Schedule Export Flat Table option.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

Emails configured to Suppress from Send Reports aren't included in Intelligence Reports. For a detailed explanation of the metrics featured in each report, see [Dimensions and Measurements](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dimensions_and_measurements.htm&release=264.0.0&type=5 "Dimensions and measurements are included when viewing dashboards, pivot tables, and reports. Use categories to find the data that’s most relevant to you.").

If a report fails after more than 7 consecutive times, the report is disabled. It’s advised that you check out why the report failed. Go to the Report’s history to see what caused the report to fail. After you fix the report, re-enable it so that it runs again. For more information, see [View Report History](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_view_report_history.htm&release=264.0.0&type=5 "You can use the report history to monitor your reports. The report history log displays a list of all the times the report ran. And it provides information about each report execution, such as whether the run was successful and the start and end dates of the execution. You can also download report outputs.").

You can also schedule how and when you want the report to run. For example, you can run the report every day at a specific hour. While configuring your report’s scheduling, you can define the frequency and delivery time of the report, and the delivery method.

These delivery methods are supported:

- AzureBlob
- Email
- FTPS
- Google Drive
- HDFS
- SFTP
- AWS - S3
- Google Cloud Storage

- **[Create a Report](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_create_reports.htm&release=264.0.0&type=5)**  
    You can create a report when you want to retrieve, view, and share a detailed analysis of your data. You can create a report from scratch or export an entity like a pivot table or dashboard page to a scheduled report.
- **[Set Report Schedule and Delivery Method](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_set_report_schedule_and_delivery_method.htm&release=264.0.0&type=5)**  
    You define scheduling and delivery methods for a report to decide how you want to run and share it. As a result, you decide when the report is sent. For example, if you want the report to go out every day at a specific time, you can set a daily frequency and the time, say, 10:00 PM. You can also define how you want the report to be executed and shared.
- **[Manage Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_manage_reports.htm&release=264.0.0&type=5)**  
    After you create a report, it appears in your reports list. From your reports list, you can view all your reports, edit, delete, and create a copy.
- **[View Report History](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_view_report_history.htm&release=264.0.0&type=5)**  
    You can use the report history to monitor your reports. The report history log displays a list of all the times the report ran. And it provides information about each report execution, such as whether the run was successful and the start and end dates of the execution. You can also download report outputs.
- **[Report Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_report.htm&release=264.0.0&type=5)**  
    You can set your report settings to allow or prevent users from receiving a download link for large attachments. In Intelligence Reports for Engagement, large files—over 7 MB—are shared via a download link. Any user with the download link can download the report.
- **[Apply Filters to a Report](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_use_filters.htm&release=264.0.0&type=5)**  
    Add filters to a report to narrow down the data that you see in reports and focus on what’s relevant to your use case. You can filter by a standard or custom dimension, such as a campaign, email domain, or country, or by a custom measurement, such as an email bounce rate over 60%.