---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71c43a495e54fcb1d69aba602b71a14da3307b61b0c6e3ee789728f89a8b73c0
title: Simplify Transactions with Calculation-Driven Rounding for All Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_pos_currency_rounding.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_currency_rounding.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c58567fee70a2939b4331a14e87670e3c1277d841530b8271ae2f7b60ec0f81f
description: Process cash payments and international orders compliantly. Salesforce POS supports calculation-driven rounding for zero and two-decimal currencies recognized by the International Organization for Standardization 4217. Rounding rules apply at the final sales calculation step, ensuring precise transaction totals and consistent sales and tax reports.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Simplify Transactions with Calculation-Driven Rounding for All Currencies

Process cash payments and international orders compliantly. Salesforce POS supports calculation-driven rounding for zero and two-decimal currencies recognized by the International Organization for Standardization 4217. Rounding rules apply at the final sales calculation step, ensuring precise transaction totals and consistent sales and tax reports.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management** | **Store Settings** | **System** and set the Number of Decimals Supported by Currency. Save your changes.

![POS CMS settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/rn_pos_11.8_currency.png)

#### See Also

- [_Salesforce Help_: Currency Rounding in Retail Cloud POS (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_cash_rounding_in_retail_pos.htm&language=en_US)