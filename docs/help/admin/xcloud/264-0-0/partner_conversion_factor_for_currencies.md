---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301d5096136336594b8f91dff85602f5932406f6cc9ae62bdd416463f8c36cc8
title: Partner’s Conversion Factor for Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/partner_conversion_factor_for_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.partner_conversion_factor_for_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa9d263fb09fb04594339df259dbb19d08ec02067bfb16fdfc8ae3b8a8ff0682
description: A loyalty program can have multiple currencies. Members can accrue or redeem points of multiple currencies for each partner transaction. To calculate the partner’s credited or debited points, the loyalty program and the partner decide the conversion factor for the currencies that are used in partner transactions. The conversion factor applies to both prepaid billing and postpaid billing.
products:
  - Loyalty Management
release: "264"
---
# Partner’s Conversion Factor for Currencies

A loyalty program can have multiple currencies. Members can accrue or redeem points of multiple currencies for each partner transaction. To calculate the partner’s credited or debited points, the loyalty program and the partner decide the conversion factor for the currencies that are used in partner transactions. The conversion factor applies to both prepaid billing and postpaid billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

To calculate the partner’s credited or debited points, both the loyalty program and the partner decide the conversion factor for the currencies involved in partner transactions. Based on partnership type, a partner can be Accrual or Redemption or both. The conversion factor is applicable for both prepaid billing and postpaid billing. When you define the partner currency, based on the partner type, you must provide the conversion factor. For the Accrual partner type, provide the accrual conversion factor. For the Redemption partner type, provide the redemption conversion factor. If the partner type is both accrual and redemption, provide both the accrual and redemption conversion factors.

For prepaid billing, the points balance includes the point packs that partners purchase from the loyalty program. These points aren’t associated with any currency.

## Accrual Conversion Factor

The factor that’s multiplied by the number of points that are accrued by a member for a partner transaction. Accrual Conversion Factor determines the number of points to debit from the partner’s points balance or balance amount. For example, if the accrual conversion factor is 0.5, 50 points are debited from the partner’s points balance or balance amount when a member accrues 100 points for a partner transaction.

## Redemption Conversion Factor

The factor that’s multiplied by the number of points that are redeemed by a member for a partner transaction. Redemption Conversion Factor determines the number of points to be added to the partner’s credited points (prepaid billing) or balance amount (postpaid billing).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

A loyalty program has two non-qualifying currencies and one qualifying currency. A partner who uses prepaid billing offers products and services for both accruals and redemptions. The partner is billed for only one non-qualifying currency named Reward Points. The partner is billed 0.5 points for each point that the member accrues for a partner transaction. For redemptions, the partner is billed 1 point for every point redeemed.

In the partner’s Loyalty Program Partner Currency record, these values are provided:

- Loyalty Program Currency: Reward Points
- Accrual Conversion Factor: 0.5
- Redemption Conversion Factor: 1.00

When a member accrues 50 points for a partner transaction, 25 points are deducted from the partner’s points balance and added to the partner’s debited points.