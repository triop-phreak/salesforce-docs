---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8af02b31555777ed51c5aac00c02b4abd896af9f7b9ec4a671cbb651289c30b
title: Calculations in a Customer Business Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_cbp_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_cbp_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38fa7d44ab5bc25b8b89beb02634bec85d36530637665a00660516c53667e7a
description: To ensure the accuracy of the customer business plan, click the Save and Calculate button after adjusting a KPI.
products:
  - Consumer Goods
release: "264"
---
# Calculations in a Customer Business Plan

To ensure the accuracy of the customer business plan, click the Save and Calculate button after adjusting a KPI.

### Required Editions

Typically, KPIs, such as baseline volumes, are fetched from the processing services. If a KAM wants to change these KPIs, they can modify the values from a customer business plan (CBP). For example, if new stores are opening or a holiday season is approaching, the KAM expects an increase in baseline volume for some products. The KAM can change the baseline volume of these products in the relevant CBP, and these changes appear in the account plan view. When a KAM adjusts the baseline volume or percentage, the system uses the adjusted base volume to calculate the effective base volume. The effective base volume is then used in relevant promotions and account plan view calculations. If the baseline volume is adjusted from 100 to 120, the adjusted base volume becomes 120. However, this adjustment can indirectly affect promotions and account plans.

To calculate the effective base volume use the Save and Calculate button. When you click the Save & Calculate button in a customer business plan, all interconnected KPIs—including those combining baseline and promotional volumes—are recalculated systematically and precisely.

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