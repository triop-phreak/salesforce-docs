---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f931277d08f18736d65354643d1f67e18a173c427c23656a1b7dda64edb274ae
title: Anchor-Based Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_anchor_based_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_anchor_based_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbcfb1f14e044b29462de3124ec9513d59d174f3f336be95eb4ae0eca97512d8
description: The accrual engine uses field values in the referenced anchor, such as Account, Product, and Anchor1-3, to filter which inputs are used to calculate accrual rules.
products:
  - Consumer Goods
release: "264"
---
# Anchor-Based Filtering

The accrual engine uses field values in the referenced anchor, such as Account, Product, and Anchor1-3, to filter which inputs are used to calculate accrual rules.

### Required Editions

Accrual engine calculates the debt that you owe based on the rules you set.

Define the rules by using the accrualrulemeta data lake object (DLO). This DLO references an accrual input anchor.

Depending on whether you set the values for Account, Product, Anchor1, Anchor2, and Anchor3 fields as true or false in the referenced anchor, the engine filters the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

You can define multiple rules for the engine. The engine processes each rule independently, and therefore generates a separate output. For example, if you set two rules for two different tactics, you get separate accrual output records for each rule.

The engine uses the values defined in the accrualclaimanchor DLO to match whether the claims match the accrued amount. To select which claims are considered for matching, you can set values for the Source1 and Source2 fields as true or false in addition to the other fields for accrualruleanchor. Based on these field values, the engine filters the claims for matching. For Trade Promotion Management, use Source1 for Promotion, and Source2 for Tactics.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s an example of how the engine filters inputs.

You defined these values in the accrualinputanchor.

- Account: true
- Product: true
- Anchor1: false
- Anchor2: false
- Anchor3: false
- TimeRange: true

For inputs to the accrual engine, you provided these values in the accrualrule\_ingest.

- Account: A001
- Product: P100
- Anchor1: AN001
- Anchor2: None
- Anchor3: None

Because the values for Account and Product are true in the accrualinputanchor, the engine calculates accruals for product P100 for the A001 account. Though you’ve gave a value for Anchor1 in accrualrule\_ingest, the engine doesn’t use the value while filtering inputs. The engine ignores the Anchor1 field because you've set the value for the field in the accrualinputanchor as false.