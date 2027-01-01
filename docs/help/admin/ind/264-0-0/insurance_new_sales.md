---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e70271e800f8d7e46ad33ab584b0aca1825fa89b231c4c5ede176a41050f78ef
title: New Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_new_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_new_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbc449b0383536075eb3a34381e9bc6cd7e9ab2f03e3286dd10887d09b5fedb2
description: Use the New Sales Data Processing Engine template to get a list of new sales that are pending quote to policy conversion.
products:
  - Insurance
release: "264"
---
# New Sales

Use the New Sales Data Processing Engine template to get a list of new sales that are pending quote to policy conversion.

Here are the key nodes used in the New Sales Data Processing Engine template:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Quotes | Data Source | The data source for quotes. |
| Status | Filter | Filters sourced quotes that are in Approved and Accepted status. |
| Days to Expire | Formula | Calculates the number of days between the quote expiration date and the current date. |
| Expiration Date | Filter | Filters quote based on the Days to Expire formula. |
| New Sales | Writeback Object | The dataset containing accepted or approved quotes that are expiring in 15 days. |