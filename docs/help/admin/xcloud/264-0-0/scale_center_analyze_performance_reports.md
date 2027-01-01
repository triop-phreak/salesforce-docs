---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00d84306e0ec2fb820526178561382220bd885c2fd06f366dcc9c0e9874b9462
title: Analyze Performance Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_center_analyze_performance_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_center_analyze_performance_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e50b5445cf04476b304864b6c18e1e627b585cc6efa6fe07f081ac15e0b2bb
description: To troubleshoot errors or spikes in Scale Center, create a performance analysis report.
products:
  - Cross Cloud
release: "264"
---
# Analyze Performance Reports

To troubleshoot errors or spikes in Scale Center, create a performance analysis report.

Start a new analysis report, see report status, and view the last 100 reports for your org. You can create 15 analysis reports per week. Reports expire after 30 days. To request increased limits, contact Salesforce.

To share an analysis report with other users in the same org, copy and send them the report URL.

1. From Setup, in the Quick Find box, enter Scale Center, and then click **Performance Analysis**.
2. Click **New Analysis**.
3. Select the type, time zone, start date, and end date.
4. Enter a name for the report.
5. Click **Submit**.

![Performance Analysis Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Performance Analysis Types

- Apex Summary
- Concurrent Apex
- Consolidated Report (including Failed Logins)
- Database Performance
- Flow Performance
- Governor Limits
- Integrations Performance
- List View and Reports
- Platform Events
- Row Lock

- **[Apex Investigations FAQ](https://help.salesforce.com/s/articleView?id=xcloud.apex_investigations_faq.htm&release=264.0.0&type=5)**  
    Get answers to common questions about Apex investigations in Scale Center.