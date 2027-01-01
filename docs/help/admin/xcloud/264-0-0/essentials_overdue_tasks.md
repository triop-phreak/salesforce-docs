---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c34add577c070343625a1da0f3848a31ba0e321a834a46ff128e4ced667f333
title: Build an "All Overdue Tasks" Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/essentials_overdue_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.essentials_overdue_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49c913bbe76d56d7a2d8580e478d306e09b5e19c8dd1ef50c69f00e22557d1ff
description: Create an All Overdue Tasks report to see the volume of past due tasks. You can compare these numbers week over week to see improvements or declines in productivity.
products:
  - Cross Cloud
release: "264"
---
# Build an "All Overdue Tasks" Report

Create an All Overdue Tasks report to see the volume of past due tasks. You can compare these numbers week over week to see improvements or declines in productivity.

1. Navigate to the **Reports** tab.
2. Click **New Report**.
3. Select **Tasks & Event**for the report type.
4. Click **Filters**.
5. Apply these filters:
    1. Change the Show Me filter to **All Activities** to see all the activities created.
    2. Change the Date filter to **Last 30 Days** to see the open tasks that were due within the last 30 days. You can filter the report to see tasks that were due yesterday, today, or within the last 30, 60, 90, 120 days.
    3. Change the Show filter to **Tasks** to see only the open tasks.
6. Save your changes.
7. Give your report a name and choose whether to make it public or private.
    
    If you select **Private Reports**, only you can see the report. If you select **Public Reports**, everyone with access to reports in Salesforce can see the report.
8. Save your changes.

You can subscribe to a report to receive it by email.

#### See Also

- [Schedule and Subscribe to Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_subscribe_overview.htm&type=5&language=en_US)