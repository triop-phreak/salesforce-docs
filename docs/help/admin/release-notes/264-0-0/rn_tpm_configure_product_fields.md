---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88e525123674f1a424cea364ae55b076333f833e5e84397f840d8adacf68c790
title: Configure Product Fields in Account Plan P&L Downloads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_configure_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_configure_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908e1f20e96b7ceac0da64ac57ba6023b39a2720089993d5456628a4530447e8
description: Add the custom product attributes your planners need, such as product code or category, to Account Plan P&L CSV downloads, so planners can analyze key product metrics without manual data manipulation. You can choose which Product2 fields appear with the product name in the Account Plan P&L grid and CSV download. Column headers property includes default values, so after install or upgrade, the grid and download work as before until you change the configuration.
products:
  - Cross Cloud
release: "264"
---
# Configure Product Fields in Account Plan P&L Downloads

Add the custom product attributes your planners need, such as product code or category, to Account Plan P&L CSV downloads, so planners can analyze key product metrics without manual data manipulation. You can choose which Product2 fields appear with the product name in the Account Plan P&L grid and CSV download. Column headers property includes default values, so after install or upgrade, the grid and download work as before until you change the configuration.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management.

**Who:** To configure product fields for the download, you need the Customize Application permission and access to Lightning App Builder.

**How:** In Lightning App Builder, open the Trade Planning page and select the **Trade Planning** component. In Account Plan - Product Fields in CSV Download, enter a JSON array of Product2 field API names, and then save and activate the page.

#### See Also

- [Configure Product Fields for the Account Plan P&L Download](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_configure_product_fields.htm&type=5&language=en_US)