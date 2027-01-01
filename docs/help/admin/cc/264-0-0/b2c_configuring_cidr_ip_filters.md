---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0584cb5d8795c4dd1338bbc5e06575a12056def6e3399ad617d4c3efc40d60
title: Use IP Filters to Improve Report Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_cidr_ip_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_cidr_ip_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c01451ef630c5f4648f3264ba71ebfb22d3868f69c0c24db1ab3149ed9cafcb4
description: Internal performance and load testing tools can contaminate your reports and dashboard data. This contamination makes it difficult to distinguish between generated traffic and actual customer behavior. Specify IP address ranges to filter out traffic from your internal testing tools and make sure that your analytics reflect genuine B2C Commerce customer interactions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use IP Filters to Improve Report Data

Internal performance and load testing tools can contaminate your reports and dashboard data. This contamination makes it difficult to distinguish between generated traffic and actual customer behavior. Specify IP address ranges to filter out traffic from your internal testing tools and make sure that your analytics reflect genuine B2C Commerce customer interactions.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

IP filtering applies to customer-focused analytics that track visitor behavior and business metrics, such as traffic, sales, and conversion reports. IP filtering doesn’t affect technical performance reports that monitor system operations (such as pipeline performance, cache hit ratios, response times, and robot traffic).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note IP filtering applies only to data that’s collected after you configure the IP ranges. Filtering doesn’t affect previously collected data.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **Site Preferences** | **Intelligence Platform Preferences**.
3. Enter one or more comma-separated [IPv4 CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation) blocks (for example, 192.168.1.0/24).
4. Click **Apply**.

#### See Also

- [Do-Not-Track Impact on Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_tracking_preferences.htm&release=264.0.0&type=5 "When a shopper session doesn't allow tracking, Reports & Dashboards still records the visit and the order activity. Reports & Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.")