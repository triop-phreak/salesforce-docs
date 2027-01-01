---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74833971c102166100c8b5adf5a91681a14df7c08e3344b11e9d42c0a4807e7b
title: View Consumption Insights for a Data Cloud One Companion Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_ootb_reports_dc1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_dc1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d51a5560089eeb7ff0500e2d7703373b0b2d45a73a0e30f0152704205b357ab
description: By default, the predefined (out-of-the-box) Consumption Insights reports provide you with granular insights for consumption billed to your home org. To view reporting for consumption billed to a companion org, you simply save a copy of a relevant report and add a filter to narrow consumption details to just the companion org.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# View Consumption Insights for a Data Cloud One Companion Org

By default, the predefined (out-of-the-box) Consumption Insights reports provide you with granular insights for consumption billed to your home org. To view reporting for consumption billed to a companion org, you simply save a copy of a relevant report and add a filter to narrow consumption details to just the companion org.

Creating a copy of a Digital Wallet predefined report and viewing it doesn't incur any costs.

1. From the Digital Wallet Consumption Cards home page, click **View Consumption Insights by Tags**.
2. Select a report and click the **View Report** link to open it.
3. From the Edit menu, select **Save As**, to save a copy of the report with a new report name.
4. In the saved copy of the report, click **Edit**, then click **Filters**.
5. Add a filter for `Usage Reporting Org ID`, and indicate the org ID of the companion org.
6. (Optional) Repeat these steps for any of the other predefined reports.

You can now see consumption specific to a companion org.

#### See Also

- [Understand Entitlement Pooling for Data Cloud One](https://help.salesforce.com/s/articleView?id=xcloud.wallet_entitlement_pooling.htm&release=264.0.0&type=5 "In a Data Cloud One configuration, Data 360 pools your entitlements in the home org, while all other products, such as Flex Credits, keep separate entitlements in the org in which usage is generated.")