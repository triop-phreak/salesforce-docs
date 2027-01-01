---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45cdfc32ce5982ac4387f8dbfc0440c9828d9867b729b6c01ea5394e97bb5b87
title: Unified Reporting Tools in Marketing Cloud Engagement+
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_unified_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 112b2b6258ef786d3ae198f24e966021a7c44ceada717381b27d2870116a0b27
description: Marketing Cloud Engagement+ includes two reporting tools that give you deep insights into your sending and engagement data. These reports include data from Marketing Cloud Engagement and Marketing Cloud Next.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Unified Reporting Tools in Marketing Cloud Engagement+

Marketing Cloud Engagement+ includes two reporting tools that give you deep insights into your sending and engagement data. These reports include data from Marketing Cloud Engagement and Marketing Cloud Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note If you connected Marketing Cloud Engagement to Data 360 before November 11, 2025 and want to use the Unified Data Model, visit [Marketing Cloud Next - Migration for Legacy Data Model for Unified Reporting Tools in Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=005465803&type=1&language=en_US).

Because these tools are built on the Salesforce Platform, your reports can include not only marketing data, but also data from other Salesforce products such Sales Cloud, Service Cloud, and Data 360. Best of all, marketers can create in-depth reports and dashboards by using the drag-and-drop Tableau Next interface, without writing any code.

- **[Unified Reporting Concepts and Terminology](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_terms.htm&release=264.0.0&type=5)**  
    The unified reporting suite in Marketing Cloud Engagement+ is built on the Salesforce Platform. It uses some concepts and terms that might be unfamiliar to existing Marketing Cloud Engagement users.
- **[Historical Data in the Unified Reporting System](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_historical_data.htm&release=264.0.0&type=5)**  
    When you set up Marketing Cloud Engagement+, an automated process imports historical send and engagement data from Marketing Cloud Engagement. Use this historical data to create segments and add flow logic in Marketing Cloud Next.
- **[Differences Between Unified Reporting System Reports and Other Reports](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_differences.htm&release=264.0.0&type=5)**  
    Get to know the differences between the unified reporting system and other Marketing Cloud Engagement reporting tools.
- **[View Engagement and Delivery Data with the Marketing Performance Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_marketing_performance_overview.htm&release=264.0.0&type=5)**  
    The Marketing Performance Dashboard gives you real-time send, engagement, and deliverability data for the messages you send by using Marketing Cloud Engagement and Marketing Cloud Next.
- **[Create Custom Analytics Reports in Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_custom_reports_create.htm&release=264.0.0&type=5)**  
    The unified reporting system in Marketing Cloud Engagement+ includes powerful analytics tools that you can use to create custom reports anytime you need them. In these reports, you can select the data you want to report on, filter it to meet your needs, and create visualizations, without writing a single line of code.
- **[Report Types for Custom Analytics Reports in Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_custom_reports_types.htm&release=264.0.0&type=5)**  
    Learn more about the types of data that you can use to create custom reports in the Analytics section of Marketing Cloud Engagement+.
- **[Key Data Model Object Fields for Unified Reporting](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_key_dmo_fields.htm&release=264.0.0&type=5)**  
    The unified reporting system for Marketing Cloud Next for Engagement uses a unified data model that’s shared across the Salesforce Platform. Some of the terms, fields, and values in the unified system are unfamiliar to Marketing Cloud Engagement customers. As a marketer, it’s helpful to understand the Data Model Objects (DMOs) that you’re most likely to encounter when you build reports using the unified reporting system.
- **[Customizing the Marketing Semantic Data Model](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_sdm.htm&release=264.0.0&type=5)**  
    Extend or customize the semantic data model (SDM) that’s included with Marketing Cloud Next. You can associate objects from Data 360, such as data from Sales or Service Cloud. The SDM can also include other data, such as data from your data extensions in Marketing Cloud Engagement.
- **[Troubleshoot Unified Reporting Issues](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_troubleshoot.htm&release=264.0.0&type=5)**  
    Troubleshoot common reporting issues to resolve discrepancies and ensure accurate marketing performance data in Marketing Cloud Engagement+.

## Marketing Performance

The Marketing Performance reports give you an at-a-glance view of your sending and engagement trends. You can filter these reports by channel, so you can dive deep into the metrics for your email, SMS, WhatsApp, and push notification campaigns.

You can access Marketing Performance in Marketing Cloud Next.

1. Log in to Salesforce.
2. On the App Launcher, search for marketing, and then select **Marketing**.
3. Click the **Marketing Performance** tab.

You can also access Marketing Performance directly from Marketing Cloud Engagement.

- From the Next menu, select **Marketing Performance**.

For more information about Marketing Performance reports, see [View Engagement and Delivery Data with the Marketing Performance Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_marketing_performance_overview.htm&release=264.0.0&type=5 "The Marketing Performance Dashboard gives you real-time send, engagement, and deliverability data for the messages you send by using Marketing Cloud Engagement and Marketing Cloud Next.").

## Analytics

The Analytics suite provides a drag-and-drop interface powered by Tableau Next. Use the Analytics suite to build custom reports, pivot tables, and dashboards. Your custom reports can be a powerful tool for auditing, troubleshooting, and improving the performance of your campaigns.

In Marketing Cloud Engagement, marketers previously had to work with their IT teams and business analysts to write SQL to extract engagement data for channels such as SMS. With the Marketing Analytics reports, marketers can self-serve, creating powerful reports and dashboards with clicks, not code.

You can access Analytics in Marketing Cloud Next.

1. Log in to Salesforce.
2. On the App Launcher, search for marketing, and then select **Marketing**.
3. Click the **Analytics** tab.

You can also access Analytics directly from Marketing Cloud Engagement.

- From the Next menu, select **Analytics**.