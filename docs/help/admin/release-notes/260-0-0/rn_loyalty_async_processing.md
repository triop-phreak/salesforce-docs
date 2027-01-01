---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6632adcb0ba18e39b239a3caa2251e6171f65d0728a6242d85b88e8603bef3ac
title: Boost Performance with Asynchronous Processing of High-Volume Redemption Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_loyalty_async_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_async_processing.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a625d79961af82e452c30555d6b759fb972a8dfd5d2142f7ebad5c72277f096
description: Process traceable redemption transactions asynchronously to handle high redemption volumes more effectively. You can enable a setting that processes redemptions in real-time, while the traceability record creation shifts to asynchronous processing.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Boost Performance with Asynchronous Processing of High-Volume Redemption Transactions

Process traceable redemption transactions asynchronously to handle high redemption volumes more effectively. You can enable a setting that processes redemptions in real-time, while the traceability record creation shifts to asynchronous processing.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**How:** On the Loyalty Management Settings page, turn on **Processes traceable redemption transactions asynchronously to handle a high volume of data**. Use the Map Traceable Points for Redemption Transactions invocable action to process the pending traceability records.

#### See Also

- [_Salesforce Help_: Enable Asynchronous Processing for Traceable Redemptions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_async_processing_trace_redemption.htm&type=5&language=en_US)