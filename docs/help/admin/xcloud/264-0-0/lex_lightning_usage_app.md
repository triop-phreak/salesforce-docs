---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b673b3248e6390d54e59eb3cf768ed64168ea153827797e98ebb795d000c3e80
title: Get Lightning Experience Adoption Insights with the Lightning Usage App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lex_lightning_usage_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lex_lightning_usage_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c811604e5b08d6d90b5bba781d06a6d5fb29ddff9b4f10ad20cfdde5f49c199b
description: After moving users to Lightning Experience, make sure that they’re committed to working in the new interface. The Lightning Usage App lets you monitor adoption metrics, such as daily active users and the most visited pages in Lightning Experience. You can also track the number of your active licenses. These insights help you understand your users’ needs so that you can focus on the issues that really matter.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Lightning Experience Adoption Insights with the Lightning Usage App

After moving users to Lightning Experience, make sure that they’re committed to working in the new interface. The Lightning Usage App lets you monitor adoption metrics, such as daily active users and the most visited pages in Lightning Experience. You can also track the number of your active licenses. These insights help you understand your users’ needs so that you can focus on the issues that really matter.

To access the Lightning Usage App, from the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/app_launcher_icon.png)), find and open **Lightning Usage**. From the app, click a tab in the ACTIVITY or USAGE section on the left side of the page to view the associated data (1).

You can also open the Salesforce Optimizer from the link at the top of any page in the Lightning Usage App to find ways to optimize your Salesforce implementation (2).

![Lighning Usage App user interface](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/LUA-ui.png)

The metrics available in the Lightning Usage App include:

- Daily and monthly active users in Lightning Experience and the Salesforce mobile app
- Daily and monthly switches to Salesforce Classic by total number of switches and the number of unique users that switched
- Profiles and users that switched to Salesforce Classic the most
- Types of browsers used to access Lightning Experience and the Salesforce mobile app
- Slowest desktop record pages
- Pages viewed most often in Lightning Experience
- Number of active user, feature, and permission set licenses

You can’t export data in the Lightning Usage App to reports from the UI. Use the Lightning Usage App API to export this data.

#### See Also

- [Measure Performance for Your Salesforce Org](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&release=264.0.0&type=5 "Set up your test org and test client, and accurately measure performance.")
- [Get Lightning Experience Adoption Insights from Custom Reports](https://help.salesforce.com/s/articleView?id=xcloud.lex_usage_reports.htm&release=264.0.0&type=5 "Lightning Usage App objects are available for custom reports. To build your own custom reports, first create a custom report type.")
- [Monitor Logins with the Lightning Usage App](https://help.salesforce.com/s/articleView?id=xcloud.mfa_monitor_usage_app.htm&language=en_US)