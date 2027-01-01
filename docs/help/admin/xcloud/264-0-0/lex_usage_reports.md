---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee87cc83130aa7864cdeec0202d3c147f1f96f311afb541f561b935596b49cd6
title: Get Lightning Experience Adoption Insights from Custom Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lex_usage_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lex_usage_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e186417427be373f7cfaf313ae324dbbbf5149b25929f2571b64df716aee233
description: Lightning Usage App objects are available for custom reports. To build your own custom reports, first create a custom report type.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Lightning Experience Adoption Insights from Custom Reports

Lightning Usage App objects are available for custom reports. To build your own custom reports, first create a custom report type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note No Lightning Usage App object is available for login metrics.

Here are sample use cases for each Lightning Usage App object, along with the sample custom report type required to support it.

   
| Use Case | Object | Description | Custom Report Type |
| --- | --- | --- | --- |
| Users That Most Frequently Switch Back to Salesforce Classic, Grouped by Manager, Role, or Profile | LightningToggleMetrics | Represents users who switched between Lightning Experience and Salesforce Classic. | Users with Lightning Toggle Metrics |
| Users Not in Lightning Experience, Grouped by Manager, Role, or Profile | LightningUsageByAppTypeMetrics | Represents number of users on Lightning Experience and Salesforce Mobile. | Users with or without Lightning Usage by App Type Metrics |
| Performance of Pages with Highest Traffic, Grouped by Browser | LightningUsageByBrowserMetrics | Represents Lightning Experience usage grouped by user’s browser. | Lightning Usage By Browser Metrics |
| Standard Lightning Pages Most Frequently Viewed, Grouped by User, Role, or Profile | LightningUsageByPageMetrics | Represents standard pages users viewed most frequently in Lightning Experience. | Users with Lightning Usage by Page Metrics |
| Pages from which Users Most Frequently Switch Back to Salesforce Classic, Grouped by Date | LightningExitByPageMetrics | Represents standard pages users switched from Lightning Experience to Salesforce most frequently. | Lightning Exit By Page Metrics |

#### See Also

- [Measure Performance for Your Salesforce Org](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&release=264.0.0&type=5 "Set up your test org and test client, and accurately measure performance.")
- [Get Lightning Experience Adoption Insights with the Lightning Usage App](https://help.salesforce.com/s/articleView?id=xcloud.lex_lightning_usage_app.htm&release=264.0.0&type=5 "After moving users to Lightning Experience, make sure that they’re committed to working in the new interface. The Lightning Usage App lets you monitor adoption metrics, such as daily active users and the most visited pages in Lightning Experience. You can also track the number of your active licenses. These insights help you understand your users’ needs so that you can focus on the issues that really matter.")
- [Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&release=264.0.0&type=5 "A report type defines the set of records and fields available to a report based on the relationships between a primary object and its related objects. Salesforce provides standard report types for objects. You can also create custom report types to include additional objects and fields that your users need to see in a report.")
- [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&language=en_US)