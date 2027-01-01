---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc8d1722d7fa3de86c840f35d03353c2b6f6c80f15c9a25943a186eb41a911d
title: Understand Entitlement Pooling for Data Cloud One
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_entitlement_pooling.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_entitlement_pooling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c04c30db6eed9b8067c6408505423faab8a9edea9bee75eba7fcd4bd3d84b42
description: In a Data Cloud One configuration, Data 360 pools your entitlements in the home org, while all other products, such as Flex Credits, keep separate entitlements in the org in which usage is generated.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Understand Entitlement Pooling for Data Cloud One

In a Data Cloud One configuration, Data 360 pools your entitlements in the home org, while all other products, such as Flex Credits, keep separate entitlements in the org in which usage is generated.

## Where Usage Is Drawn Down for Data 360 Credits

All Data 360 credits consumption, regardless of whether it happens in a home or companion org, is drawn down from the home org’s entitlements.

To view usage for just a companion org for a Data 360 consumption card, you can click **View Consumption Details**, then you can filter by the companion org ID (View By), or you can create a Data 360 report based on the TenantEnrichedUsageEvent data lake object’s `Usage Reporting Org Id` field.

## Where Usage Is Drawn Down for Flex Credits and All Other Products

For all other entitlements, such as Flex Credits or Einstein Requests, each org has its own entitlements and usage. The org where the usage occurred—home or companion—is the org where entitlements are drawn down.

## What If I Consume Both Data 360 Credits and Flex Credits in a Companion Org?

For a companion org that uses both Data 360 credits and Agentforce (Flex Credits), the Data 360 usage draws down from the home org’s entitlement, while the Agentforce usage draws down from the companion org’s entitlement.

## How Do I View Entitlements for a Companion Org?

You can view entitlements for a companion org in the consumption card’s detail page, or by creating a Data 360 report.

- From the Digital Wallet Consumption Cards tab, find the relevant consumption card, then click **View Consumption Details**. In View By, click the org ID of the companion org to filter results.
- To create a custom report on companion org consumption, see [View Consumption Insights for a Data Cloud One Companion Org](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_dc1.htm&release=264.0.0&type=5 "By default, the predefined (out-of-the-box) Consumption Insights reports provide you with granular insights for consumption billed to your home org. To view reporting for consumption billed to a companion org, you simply save a copy of a relevant report and add a filter to narrow consumption details to just the companion org.").

#### See Also

- [_Salesforce Help_: Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US)
- [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.")