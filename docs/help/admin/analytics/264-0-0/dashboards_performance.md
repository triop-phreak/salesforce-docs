---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bdd918ab1262ae866e798a316b1d7c3be4cfbb52ab2d515d013a65a751a7c54
title: Improve Dashboard Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acd988fb82e6628f4bd45ac62d5fd3feefc8d0edb7ac717f9c44f1f7eeee56fb
description: Dashboard refresh times can vary based on available resources. Since Salesforce is built on a multi-tenant structure, dashboard refreshes are processed in a queue. Refreshes tend to complete faster off peak hours, when more resources are available. Other factors like caching can also affect dashboard refresh times.
products:
  - Cross Cloud
release: "264"
---
# Improve Dashboard Performance

Dashboard refresh times can vary based on available resources. Since Salesforce is built on a multi-tenant structure, dashboard refreshes are processed in a queue. Refreshes tend to complete faster off peak hours, when more resources are available. Other factors like caching can also affect dashboard refresh times.

In Salesforce Classic, widgets are called components.

Dashboard performance depends mainly on the performance of its source reports. If a dashboard is refreshing slowly, examine each report to find the ones that are running slowly.

A performance degradation can also affect the Dashboard performance. These degradations are instance-specific and can be checked at [status.salesforce.com/status](http://status.salesforce.com/status).

Dashboard widgets that include Visualforce pages can cause performance issues. To identify widgets that use Visualforce pages, edit them. Widgets using Visualforce pages have Visualforce Page as the chart type.