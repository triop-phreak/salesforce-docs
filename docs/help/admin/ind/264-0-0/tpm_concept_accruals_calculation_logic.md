---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f383dbff2cf10ba948e11e3f76332d3342479f5b7a8cf6e3aa96efb231a274c2
title: Accrual Engine Calculation Logics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_accruals_calculation_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals_calculation_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f654d8be03b911318c4e430e62c47e851be04069cb53947ef06d951ee8271bab
description: The accrual calculation logic is independent from the business case.
products:
  - Consumer Goods
release: "264"
---
# Accrual Engine Calculation Logics

The accrual calculation logic is independent from the business case.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The Liability Accrual Engine calculates promotion accruals incrementally on each scheduled accrual run. When you deactivate a promotion, the engine treats its accrual entries as closed and freezes those entries. The engine doesn't carry further changes into later accrual runs. If you reactivate the promotion afterward, the engine doesn't recalculate or restore accruals for the period when the promotion was inactive. To adjust an in-flight promotion, use promotion phases. Don't deactivate and reactivate the promotion.

- **[Rule Types](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals_type.htm&release=264.0.0&type=5)**  
    You can calculate accruals using rules that you configure. The method you choose depends on your business scenario.
- **[Tier Types](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals_tier_types.htm&release=264.0.0&type=5)**  
    The tier type and values defined for each tier decides how the engine calculates accruals. The output for the same volume can differ based on the tier type you select for the calculation.