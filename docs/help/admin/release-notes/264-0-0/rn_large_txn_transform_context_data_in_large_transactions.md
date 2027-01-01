---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c418f6ef9786fd62101829e35f1a0d6af8b9a2c73d1db635f30685547246ed0b
title: Transform Context Data in Large Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_large_txn_transform_context_data_in_large_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_large_txn_transform_context_data_in_large_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54e67851760b33c58082b8b1079217e35e6f23d8538c50f6c42908df36dbd2be
description: Apply Data Processing Engine (DPE) transforms to context data in large transactions, so you can shape and localize high-volume data before it's merged into documents. Transformation definitions run against Revenue Cloud transactions, such as quotes and orders with thousands of line items. Previously, DPE-based transforms in the Context Service were available only for standard transactions.
products:
  - Cross Cloud
release: "264"
---
# Transform Context Data in Large Transactions

Apply Data Processing Engine (DPE) transforms to context data in large transactions, so you can shape and localize high-volume data before it's merged into documents. Transformation definitions run against Revenue Cloud transactions, such as quotes and orders with thousands of line items. Previously, DPE-based transforms in the Context Service were available only for standard transactions.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**How:** On the Transform tab of a context definition, create a transformation definition in the Data Processing Engine. You can then use the definition in Salesforce Document Generation for standard and large transactions.