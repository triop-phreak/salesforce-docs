---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4235639c97cd63f54bd49cfcd393c4171aaab1d4323fb6e5be3e51d6dd30a0ed
title: Identify Scalability Issues with Multi-Order Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_9_multi_order_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_9_multi_order_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b8b1042a0a691ab80fc7a30767d62c83235dcefad06516d923f2bf9a909630
description: An alert now appears in Business Manager to inform you if a custom job is changing multiple orders per transaction. The alert helps you proactively identify the issue and appears hourly until you resolve the issue. Review the source code in your custom job script to make sure that the custom job only changes one order per transaction. After you resolve the issue, the alert disappears within a day.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Identify Scalability Issues with Multi-Order Transactions

An alert now appears in Business Manager to inform you if a custom job is changing multiple orders per transaction. The alert helps you proactively identify the issue and appears hourly until you resolve the issue. Review the source code in your custom job script to make sure that the custom job only changes one order per transaction. After you resolve the issue, the alert disappears within a day.

**Where:** This change applies to B2C Commerce.

#### See Also

- [_Salesforce Help_: Troubleshooting Custom Jobs for B2C Stores](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_custom_jobs.htm&language=en_US)