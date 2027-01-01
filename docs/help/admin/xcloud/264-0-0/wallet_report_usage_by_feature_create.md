---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c237f29b8e750bec4935c1afa91e91a39565453ca9a7e8b3d7f45be375b81701
title: Create a Report from the Consumption by Feature Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_report_usage_by_feature_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c193d00ca31f0f5a62cad29bc1f1364bf73e51c80210c2208ee17945437daaa
description: Leverage the existing Consumption by Feature report in the Consumption Insights dashboard to quickly build a custom report to track and monitor specific features of interest. This method is the quickest and easiest way to build a consumption report by feature.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Report from the Consumption by Feature Report

Leverage the existing Consumption by Feature report in the Consumption Insights dashboard to quickly build a custom report to track and monitor specific features of interest. This method is the quickest and easiest way to build a consumption report by feature.

Optionally, you can build a report from scratch based on the TenantEnrichedUsageEvent data lake object (DLO). See [Build Custom Reports for Consumption Insights](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_reports_build.htm&release=264.0.0&type=5 "Beyond the predefined reports, the underlying tagged data in Data 360 provides more tailored insights through the TenantEnrichedUsageEvent data lake object (DLO). You can create your own custom reports and dashboards based on your unique business needs.") for details.

1. From the App Launcher, find and select **Digital Wallet**.
2. From Consumption Cards, click **View Consumption Insights by Tags**.
3. Find the Consumption by Feature report, then click **View Report (Consumption by Feature)** to view report details.
    
    Make a note of developer feature names to include in your report.
4. From the Edit menu, select **Save As**, to save a copy of the report with a new report name.
5. Click **Edit**, then the Filters tab to indicate which specific features to show in your report.

See [Digital Wallet Report by Feature Examples](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_examples.htm&release=264.0.0&type=5 "After you create your own version of a Consumption by Feature report, you can decide which features you want to track consumption for in this report. Here are some example feature reports for some popular Salesforce features.") for example reports for popular Salesforce features, such as Agentforce Coworker and Agentforce Vibes.