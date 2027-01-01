---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e097a49cfe424b2f282f5f40adfc163e3600c2b57db7db30b97d7ebe96abfd81
title: View and Compare Org Performance Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_center_view_org_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_center_view_org_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec13d93d8ab30faff8fce19b29d701967000461842dd712e99f2d9dec04e234
description: Monitor and analyze your org's performance in Scale Center.
products:
  - Cross Cloud
release: "264"
---
# View and Compare Org Performance Metrics

Monitor and analyze your org's performance in Scale Center.

View a snapshot of your org's performance metrics over a defined time range, or compare two time ranges. Ranges longer than 12 hours can take several minutes to load.

1. From Setup, enter Scale Center in the Quick Find box, then click **Org Performance**.
2. Select a time range.
3. To compare two time ranges from the last 30 days, select **Compare**. The first range is the baseline. The second is the comparison.
4. Click **Submit** to load time series charts for each metric.
5. Click to toggle a metric, or double-click to isolate it.
6. Click and drag any chart to select a time range and open an analysis.
    
    When Concurrent Apex Errors are elevated, drag a spike in its chart to open the Concurrent Apex report. The report surfaces potential causes (throttling, schema, or deployment invalidation) and shows time distribution for long-running transactions. If significant time is at the database layer, focus on SOQL and DML optimization. The report lists the top five contributing operations by type (Insert, Update, and Delete). Apply indexed fields and appropriate filters first. Entry points display as **Critical**, **Major**, or **Minor**. Columns in red mark the dominant layer. For deeper investigation, turn on Debug Logs with **Finest Mode** and reproduce the triggering use case. Then, open the **Apex Log Analyzer** and check the Analysis tab. To resolve row lock contention, review your data model, audit `FOR UPDATE` usage, and batch large transactions.

![Metric Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Metric Definitions

 
| Metric | Definition |
| --- | --- |
| Successful Logins | Total successful logins. |
| Failed Logins | Total unsuccessful logins. An unusually high count can indicate network problems. |
| Concurrent Apex Errors | Synchronous Apex requests that exceeded 5 seconds and the concurrent request governor limit. The limit is based on license type and count (minimum 10, cap of 50) and exists to prevent service disruptions and prolonged page load times. Exceeding it causes unrecoverable runtime exceptions. Common causes include inefficient SOQL, excessive concurrent DML, high-CPU Apex code, and schema or metadata changes that invalidate caches. |
| Concurrent UI Errors | UI requests that exceeded 10 seconds and governor limits. Common causes include multiple dashboard refreshes and long-running reports. To learn more, see [Proactive Alert Monitoring: Concurrent UI Errors](https://help.salesforce.com/s/articleView?id=000380304&type=1&language=en_US). |
| Row Lock Errors | Exceptions from simultaneous attempts to update the same record. Common causes: parent-child data skew, failed API or Apex triggers, and Email-to-Case timeouts. To learn more, see [Proactive Alert Monitoring: Rowlock Timeout Errors](https://help.salesforce.com/s/articleView?id=000384162&type=1&language=en_US). |
| Total Callout Errors | Errors from callouts to external or managed packages. |