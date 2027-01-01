---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2446079254490a806ff47977c4a9e48332413d3e0cba6b27b5546ed43543d038
title: "Example: Values for Custom Periods"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_example_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_example_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75621810ffdd10e6a6fdad3eb65e23bc99532e29d001e7ce4ae0a45806db3c93
description: Here’s an example to explain how values are read from weekly measure tables for custom periods with time scopes.
products:
  - Consumer Goods
release: "264"
---
# Example: Values for Custom Periods

Here’s an example to explain how values are read from weekly measure tables for custom periods with time scopes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

The relevant tables are:

- Weekly Measure Real
- Weekly Measure Int
- Promotion Tactic Weekly Measure Real

Here’s a set of data.

![Sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/example2_data.png)

The promotion timeframe spans from Wed, Nov 11 to Sat, Nov 28 and the in-store timeframe spans from Tue, Nov 17 to Mon, Nov 23. The promotion timeframe spans across three periods, and the value of each period is determined based on the week day share profile. Here’s how the values are calculated:The resultant value of the promotion timeframe is the sum of the values of P1, P2, and P3 = 50 + 340 + 160 = 450.

- Value of P1 = (50% of 100) = 50
- Value of P2 = (20% of 100) + (80% of 400) = 340
- Value of P3 = (20% of 400) + (80% of 100) = 160

The in-store timeframe is determined based on the week day share profiles and the values stored in the relevant database table. So, value of the in-store timeframe = (70% of 400) + ((20% of 400) + (10% of 100)) = 280 + 90 = 370.