---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5922950187614f1ea04aaeb5904885602344007b1033ede1d261132ebad9abfb
title: Rule Closure and Reconciliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rule_closure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rule_closure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1a1810152955543b09c7ae81dc549a30bf8e298e3a2b939c4c13e7003dae646
description: After the engine processes a rule, the status of the rule changes Committed to Closed.
products:
  - Consumer Goods
release: "264"
---
# Rule Closure and Reconciliation

After the engine processes a rule, the status of the rule changes Committed to Closed.

### Required Editions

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

Here’s what happens when a rule's status changes.

- Status of all accrual outputs including the historical ones changes to Closed.
- All claims are aggregated by dimensions specified in accrualclaimanchor.
- All accruals are aggregated by the same dimensions.
- Aggregated claims vs aggregated accruals are compared.
- Adjustments are generated:
    - If the claim amount is more than the calculated accrual amount: An AutoAdjustment record is generated.
    - If the claim amount is less than the calculated accruals amount: A writeback is generated.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here's an example for how the engine processes rule closure.

You've defined these values in accrualclaimanchor.

- Source1: true
- Source2: true
- Account: true
- Product: false

You've defined this rule.

- Source1=PROMO\_A
- Source2=TACTIC\_X
- Account=ACC1

Here's are the claim amounts.

- c1: PROMO\_A/TACTIC\_X/ACC1, Value=1000
- c2: PROMO\_A/TACTIC\_X/ACC1, Value=800
- c3: PROMO\_A/TACTIC\_X/ACC1, Value=1800

Therefore, the aggregated claim amount = 1000+800+1800 = 3600.

The calculated accrual amount by using PROMO\_A, TACTIC\_X, and ACC1) is 1268.

Because the claim amount is more than the accrued amount, the account is overspent. The overspent amount = 3600-1268 = 2332. Therefore, an AutoAdjustment record for 2332 is generated.

Here’s the format of an adjustment record with sample values.

- EffectiveDate: {reference\_date}
- InputDate: {reference\_date}
- Reason: AutoAdjustment
- Status: Closed
- Active: true
- Value: 2332
- Code: ACCR