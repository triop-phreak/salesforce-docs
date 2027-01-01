---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e1caa5ff8b236b15b440b9f2976e64e57e48ca957b4bf525f094d20273bb6e9
title: "FAQ: Digital Wallet Billing and Account Discrepancies"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_faq_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_faq_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93ecafc598d9157f9b4710a9b4ab8b55f7e9e70b0d33152f90e561226e3fd5ad
description: Understand the discrepancies that can occur between Digital Wallet data and official account and billing documentation.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# FAQ: Digital Wallet Billing and Account Discrepancies

Understand the discrepancies that can occur between Digital Wallet data and official account and billing documentation.

## Why do my Digital Wallet numbers differ from my monthly account summary or invoice?

It’s expected to see differences between your official invoices and Digital Wallet data. Digital Wallet and your monthly account summary serve different purposes and operate on different timelines.

  
| What’s Different? | Digital Wallet | Monthly Billing Statement |
| --- | --- | --- |
| Purpose | Near-real-time consumption monitoring | Official billing record |
| Refresh rate | Multiple times per day | Once per billing cycle |
| Adjustments | Doesn’t immediately reflect credit adjustments, refunds, or corrections | Includes all finalized adjustments |
| Time boundary | Cumulative from contract start date | Scoped to one billing period |

Key guidance:

- Use Digital Wallet for daily trend monitoring, overage early-warning, and usage attribution.
- Use your billing statement/invoice as the authoritative record for payments and financial planning.
- Minor discrepancies (typically due to rounding, in-flight processing, or adjustment timing) are normal.

For more information:

[Consumption Overviews in the Monthly Account Summary](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monthly_account_summary.htm&release=264.0.0&type=5 "The Monthly Account Summary email is a monthly usage statement you can use to get an overview of your org’s consumption. Learn more about it on this page.")

## My contract end date in Digital Wallet doesn't match my order form

Digital Wallet displays the contract term dates from the Salesforce billing system. Occasionally, these dates don’t align with what appears on your signed order form due to:

- Processing delays—contract amendments or renewals can take time to sync into Digital Wallet.
- Billing system alignment—the billing engine can use slightly different effective dates than the order form (billing period start vs. contract signature date).
- Multi-contract pooling—if credits are pooled across contracts, the displayed dates reflect the pooling window, not individual contract terms.

If you notice a significant date mismatch, contact your Account Executive or Salesforce Customer Support to investigate the contract-to-entitlement mapping.