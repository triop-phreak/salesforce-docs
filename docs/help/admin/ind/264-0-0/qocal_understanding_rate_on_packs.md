---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bccf30b7b9848da05fd507bffe7c2e8de120db97cea48db95471987d33ae5436
title: Anchor Product with Packs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_understanding_rate_on_packs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_understanding_rate_on_packs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 852b11336dddf22b33a156c0776efb3dbe36ba453e03574cc9aa2d21393f0a67
description: An anchor product represents the primary usage-based product, such as QuantumBit Database Service. A pack is an add-on product that provides additional quantities of resources or offers different rates for the resources, such as a top-up or booster pack. For a pack to function as a top-up for the anchor, you must either bind the pack to an anchor or bind both the anchor and the pack to the same binding target, such as the same account.
products:
  - Revenue Cloud
release: "264"
---
# Anchor Product with Packs

An anchor product represents the primary usage-based product, such as QuantumBit Database Service. A pack is an add-on product that provides additional quantities of resources or offers different rates for the resources, such as a top-up or booster pack. For a pack to function as a top-up for the anchor, you must either bind the pack to an anchor or bind both the anchor and the pack to the same binding target, such as the same account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Usage Entitlement Buckets

After the pack is bought and assetized, Consumption Management creates a parent usage entitlement bucket for the resource, such as SMS. This bucket represents the total available balance. The anchor creates the first child bucket containing the base grant, for example, 100 SMS. The pack creates a second child bucket containing the add-on grant, for example, 50 SMS. The parent bucket shows the total age of balance, which is the sum of all active child buckets (100 + 50 = 150 SMS).

## Drawdown Logic

When consumption occurs, the system looks at the usage entitlement buckets. It draws down based on the drawdown order, for example, by drawing the grants that are expiring sooner. If the pack expires sooner than the anchor, the system uses the pack's grants first.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A customer buys a Standard Mobile Plan (anchor) that grants 4,000 SMS messages per month. Mid-month, the customer realizes that they need more capacity and buys a Holiday Booster Pack (pack) that grants an extra 2,000 SMS messages for 15 days. This purchase results in these changes.

- The wallet shows a total balance of 6,000 SMS messages.
- Consumption Management creates two child buckets—one with 4,000 messages that are valid for 30 days and one with 2,000 messages, which are valid for 15 days.
- Consumption Management deducts usage from the 2,000 SMS bucket first because it expires sooner.

## Rate Applicability on Pack Products

When a pack product is bound to an anchor product, to ensure the most favorable pricing throughout the contract period, Usage Management determines the applicable rate by using certain rules.

- **Latest**—assigns priority to the rate from the most recently purchased started asset that's currently active.
- **Cheapest**—selects the lowest rate if multiple assets share the same start date.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Imagine a streaming service, Streamverse, that offers a base subscription and various promotional packs. A customer, Alex, buys a Standard subscription for the entire year (Jan 1 - Dec 31) at the rate of $10 per month. Over the year, the sales rep adds several new promotional packs to Alex's subscription.

   
| Pack Name | Start Date | Expiry Date | Rate |
| --- | --- | --- | --- |
| Welcome Pack | Jan 15 | Mar 15 | $8 |
| New Year Promo | Jan 15 | Mar 31 | $9 |
| Spring Fling Promo | Feb 1 | Apr 30 | $7 |
| Summer Blockbuster Pack | Jun 1 | Aug 31 | $6 |

Here's a breakdown of Alex's monthly bill based on the latest and cheapest rules:

![Infographic explaining how rate are applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_rate_applicability.png)

  
| DATE RANGE | APPLICABLE RATE | REASON |
| --- | --- | --- |
| Jan 1 - Jan 14 | $10 | Standard subscription is the only active anchor. |
| Jan 15 - Jan 31 | $8 | Welcome Pack and New Year Promo both start on Jan 15. Welcome Pack has the cheapest rate ($8). |
| Feb 1 - Mar 15 | $7 | Spring Fling Promo starts on Feb 1. Its rate of $7 is the latest and cheapest among all active packs. |
| Mar 16 - Mar 31 | $7 | Welcome Pack expires. Spring Fling Promo is still the latest and cheapest of the remaining active packs. |
| Apr 1 - Apr 30 | $7 | New Year Promo expires. Spring Fling Promo is still the latest and cheapest. |
| May 1 - May 31 | $10 | Spring Fling Promo expires. The rate reverts to the Standard Subscription rate. |
| Jun 1 - Aug 31 | $6 | Summer Blockbuster Pack starts on Jun 1. Its rate is the latest and cheapest. |
| Sep 1 - Dec 31 | $10 | Summer Blockbuster Pack expires. The rate returns to the Standard Subscription rate. |