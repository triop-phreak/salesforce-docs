---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7db51152a4efff2b1395f6bde59678edfae2184759d953e76ed793b29173fc
title: Point of Sale Features Released Monthly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comm_pos_monthly.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_pos_monthly.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df22d5b626ec64b9ee598c591324960d7a656a791f555712b109c790feddf2f2
description: The Spring ’26 release includes updates happening from January through April 2026.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Point of Sale Features Released Monthly

The Spring ’26 release includes updates happening from January through April 2026.

## March 2026

The 11.8 release occurs between March 23 and March 30, 2026.

  
| Product Area | Feature | Release Note |
| --- | --- | --- |
| Core Platform | Added Franchise Support in CMS | [Manage Mixed Ownership Stores with Franchise Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_franchise_management.htm&release=260&type=5 "Link your stores to franchise groups for organized corporate and franchise store management. This setup helps you support mixed ownership models and manage both store types within the same retail environment.") |
| Core Platform | Enhanced Store Closure Operations in POS | [Prevent Store Closure Failures with Time Zone Checks](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_timezone_checks.htm&release=260&type=5 "Keep your store operations running smoothly by requiring time zone consistency between your POS devices and store location. If the device time zone doesn’t match your store’s time zone you can now block device logins. Previously, cross-time zone logins created business date mismatches that permanently blocked daily store closures and disrupted operations.") |
| Omnichannel | Added Wave Picking Support in POS | [Process Fulfillment Orders in Bulk with Wave Picking](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_fulfillment_wave_picking.htm&release=260&type=5 "Process up to 10 orders in a single trip by grouping product quantities across multiple orders into one picklist. Instead of picking items order by order, you can pick everything at once, reduce store travel time, and help high-volume stores stay on schedule.") |
| Payments | Enhanced Currency Rounding in POS | [Simplify Transactions with Calculation-Driven Rounding for All Currencies](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_currency_rounding.htm&release=260&type=5 "Process cash payments and international orders compliantly. Salesforce POS supports calculation-driven rounding for zero and two-decimal currencies recognized by the International Organization for Standardization 4217. Rounding rules apply at the final sales calculation step, ensuring precise transaction totals and consistent sales and tax reports.") |

## February 2026

The 11.7 release occurs between February 23 and March 2, 2026.

  
| Product Area | Feature | Release Note |
| --- | --- | --- |
| Cart | Enhanced Cash Tender Limits in POS | [Enforce Regional Cash Limits at Checkout](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_max_cash.htm&release=260&type=5 "Restrict the amount of cash accepted during a sale. Updated CMS settings help your stores comply with local regulations by blocking cash tenders that exceed your defined threshold. The Point of Sale app, formerly Retail Cloud Modern POS, prompts associates to collect the balances that exceed the threshold via other payment methods and prohibits manager overrides to ensure strict compliance.") |
| Cart | Enhanced Sales Attribution in POS | [Improve Commission Accuracy with Advanced Attribution Settings](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_sales_attribution.htm&release=260&type=5 "Control multiassociate tagging policies for sales attribution with updated CMS settings. Your associates can now manually distribute sales credit in different percentages to any sales associate. These settings replace rigid equal-split defaults, giving you more control over tracking and reporting sales performance.") |
| Payments | Enhanced Tendering for In-Store Pay by Link in POS | [Support Multitender Flows for In-Store Pay by Link](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_multitender_pbl.htm&release=260&type=5 "The in-store pay by link workflow now supports multitender scenarios. The workflow also verifies that the entire order amount is paid before returning an approved status to store associates. The system now validates that the sum of all payments equals the full order total before finalizing the sale. Previously, the POS app incorrectly treated a partial payment as a completed transaction and immediately showed the confirmation page.") |
| Receipts | Enhanced Language Support for E-Receipts | [Offer Consistent Language Across Receipt Types](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_ereceipt_language.htm&release=260&type=5 "Make sure that your customers receive email receipts in the same language that’s on their printed receipts. The Point of Sale app, formerly Retail Cloud Modern POS, now passes the language code selected at checkout by using the e-receipt webhook. Previously, e-receipts defaulted to English regardless of the selection made at the point of sale, causing inconsistencies for non-English speakers.") |
| Receipts | Enhanced Gift Receipt Refunds in POS | [Offer Flexible Refund Options for Gift Receipts](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_gift_receipt_refunds.htm&release=260&type=5 "Configure your return policies so customers can receive refunds to a different credit card when presenting a gift receipt. Previously, gift receipt returns were restricted to gift cards or the original purchaser’s credit card, causing friction at the point of sale. Now, your associates can refund to the recipient's preferred tender and prevent refunds to the original purchaser's payment method.") |
| Taxes | Added Global Blue Support in POS | [Make Tax-Free Shopping Easier with Global Blue Integration](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_pos_global_blue_integration.htm&release=260&type=5 "The Point of Sale, formerly Retail Cloud Modern POS, now includes Global Blue. Automate VAT refunds for eligible international shoppers at checkout.") |

## January 2026

To review the January release notes, see [Modern POS Release Details](https://help.salesforce.com/s/articleView?id=commerce.rt_releases.htm&language=en_US) on Salesforce Help.