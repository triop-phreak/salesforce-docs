---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed323190cd9e085b163bfc76d898fa6889a8842d9456502239ae1cb3d121b81a
title: Accelerate Collections by Converting Debit Memos to Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_convert_debit_memos.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_convert_debit_memos.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf758d5a2861a5f2739b2327e9a05379a19cffd054cee2b6616f087ad730d67
description: Bring any outstanding amount into your accounts receivables workflow by generating invoices from debit memos. Convert standalone debit memos to invoices by using Invoice Ingestion API. This feature helps to simplify and accelerate payment collections.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Accelerate Collections by Converting Debit Memos to Invoices

Bring any outstanding amount into your accounts receivables workflow by generating invoices from debit memos. Convert standalone debit memos to invoices by using Invoice Ingestion API. This feature helps to simplify and accelerate payment collections.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**How:** To generate invoices from debit memos, specify the debit memo ID as the `referenceEntityId` property value in the request body of the Invoice Ingestion API.

#### See Also

- [_Revenue Cloud Developer Guide_: Invoice Ingestion API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_invoices_ingestion.htm)