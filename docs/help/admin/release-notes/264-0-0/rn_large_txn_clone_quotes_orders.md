---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d28fcb2ca33d1908b763512c51f3c1419ad2cf27a9b353d710968099c27794b0
title: Clone Large Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_large_txn_clone_quotes_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_clone_quotes_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e1b2337add9109f8ce3a6bc2c5d2b5c97f0935f90e32088be025be3962e8805
description: Sales reps no longer run into a line-item ceiling when cloning their biggest quotes and orders. The Clone API processes these large-scale clones asynchronously, returning a context ID and an async operation tracker ID so you can follow progress. When a clone finishes, reps see a completion alert, and any failures show a specific, actionable error message instead of a generic one.
products:
  - Cross Cloud
release: "264"
---
# Clone Large Quotes and Orders

Sales reps no longer run into a line-item ceiling when cloning their biggest quotes and orders. The Clone API processes these large-scale clones asynchronously, returning a context ID and an async operation tracker ID so you can follow progress. When a clone finishes, reps see a completion alert, and any failures show a specific, actionable error message instead of a generic one.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** From Setup, in the Quick Find box, search for and select **Revenue Settings**. Turn on **Clone Quotes and Orders**.

#### See Also

- [_Salesforce Help_: Clone Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_clone_quotes_and_orders.htm&type=5;&language=en_US)
- [_Salesforce Help_: Clone Behavior for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_clone_behavior.htm&type=5;&language=en_US)