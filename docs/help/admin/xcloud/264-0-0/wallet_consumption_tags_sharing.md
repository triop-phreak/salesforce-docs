---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8655e20c941e82aa013aceb2bf28d35b55bf1181913c53d36e9091436d62eade
title: Share Consumption Tags for Enhanced Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_tags_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tags_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6da3fec2e12256a3cf88e5f8f70a9477b80bbb93eb51d5bcbe9be269883127a4
description: Share your consumption tags data to receive enhanced support and maximize your Salesforce investment. By default, your Digital Wallet consumption tags are private. You can opt to share this data to unlock enhanced support, tailored recommendations, and strategic guidance based on your specific usage patterns.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Share Consumption Tags for Enhanced Support

Share your consumption tags data to receive enhanced support and maximize your Salesforce investment. By default, your Digital Wallet consumption tags are private. You can opt to share this data to unlock enhanced support, tailored recommendations, and strategic guidance based on your specific usage patterns.

## What Data Is Shared

When you turn on sharing, you provide access to these consumption insights, including:

- Usage data broken down by custom tags.
- Standard usage tag data (such as agent names, action types, and Data 360 reportable resources).

For more information about the fields that are shared (Resource Id Or Api Name, Resource Tags, Root Resource Id Or Api Name, Root Resource Tags), see [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.").

## Benefits of Sharing

Sharing your consumption data unlocks enhanced support to help you:

- Identify potential issues, such as bottlenecks or under utilization, before they impact your operations.
- Provide tailored advice to optimize your spending strategy, based on your specific usage trends.
- Maximize your investment.

## Turn On Consumption Tags Sharing

Sharing your consumption tags data is completely optional and can be disabled or re-enabled at any time.

From Setup, find and select **Digital Wallet**. In the Consumption Tags Data Sharing section, enable the **Sharing Preference**.

![Digital Wallet setup page showing the Consumption Tags Data Sharing section with a toggle switch currently set to Disabled, along with a description explaining that sharing consumption tag names allows Salesforce to provide enhanced support and help optimize spending strategy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-setup-sharing-prefs.png)

If you turn off sharing, Salesforce stops sharing new consumption data. Previously shared data is retained and can’t be deleted.

#### See Also

- [_Salesforce Help_: Data 360 Reportable Resource References](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm&language=en_US)