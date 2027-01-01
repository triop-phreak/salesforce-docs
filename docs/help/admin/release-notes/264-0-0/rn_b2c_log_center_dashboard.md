---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8fab93fc03226ff5b85a6413091d84c4388d2638b0882d08163637ae83814db
title: Investigate Traffic and Recurring Errors in Log Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_log_center_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_log_center_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 952973197a89d8726282a2caecbeaa32d6a3f8f57f258dba24ecffd1f72a2bde
description: Get information about the request volume, peak sessions, response time, system workload, and orders for a selected realm, instance, and time range on the Log Center dashboard. The Requests table highlights the top controllers, OCAPI categories, and SCAPI API families by volume, duration, and errors. Top Stack Traces shows the stack traces that occur most often, so you can investigate recurring application failures. Previously, the dashboard showed a histogram of the top stack traces from the past 10 days.
products:
  - Cross Cloud
release: "264"
---
# Investigate Traffic and Recurring Errors in Log Center

Get information about the request volume, peak sessions, response time, system workload, and orders for a selected realm, instance, and time range on the Log Center dashboard. The Requests table highlights the top controllers, OCAPI categories, and SCAPI API families by volume, duration, and errors. Top Stack Traces shows the stack traces that occur most often, so you can investigate recurring application failures. Previously, the dashboard showed a histogram of the top stack traces from the past 10 days.

**Where:** This change applies to Log Center in B2C Commerce.

**How:** In Log Center, select a realm, instance, and time range. Under **Traffic**, select **Explore** on a summary card to open the related detail. In **Top Stack Traces**, select a label to inspect its message, and then search Log Center to investigate the related requests and logs.

#### See Also

- [_Salesforce Help_: Log Center Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center_dashboard.htm&language=en_US)