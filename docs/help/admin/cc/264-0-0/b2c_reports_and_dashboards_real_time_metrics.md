---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9644c0a9bf50c105f4160a29275ec0221d734eccdf3d54d09e92b8bccc3097b
title: "Reports & Dashboards: Real-Time Performance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_reports_and_dashboards_real_time_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards_real_time_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0f04cf44d98326f26237a80376e9188f3d1c77d13920017b79cb09154f14bbe
description: This topic applies to B2C Commerce Reports & Dashboards. All users can view live sales metrics, such as the number of orders and baskets created.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Reports & Dashboards: Real-Time Performance

This topic applies to B2C Commerce Reports & Dashboards. All users can view live sales metrics, such as the number of orders and baskets created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Real-Time Performance dashboard is available only for production instances. It is not available for non-production instances such as on-demand sandboxes (ODS), Development instances, or Staging instances.

Sales Metrics

| Metric | Description |
| --- | --- |
| Basket Creations | The number of baskets created across all sites per minute. |
| Basket Updates | The number of basket updates (products added or removed) across all sites per minute. |
| Orders | The number of orders created across all sites per minute. The report doesn’t update for failed or canceled orders. |

Performance Metrics

| Metric | Description |
| --- | --- |
| Sessions | The number of active sessions across all sites per minute. |
| Requests | The number of main page requests made across all sites per minute. The report doesn’t track Includes or Open Commerce API (OCAPI) requests. |
| System Workload | The percentage of realm resources utilization per minute. |