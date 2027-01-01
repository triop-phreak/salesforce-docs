---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e4d583ee0fce62a2a5f7c7fcedd3a8d780a63aecaa36d5c544d3ef3273d5d52
title: Understanding How BOM Scope is Considered For Calculating KPI Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_considering_bom_scope_during_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_during_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ae2c120e6a3050208d4b762efbad82f1c5d16f5f0c6b0f6b860c9c2afd6ec0
description: BOM scope is considered to determine the levels at which KPI values are calculated during promotion calculations.
products:
  - Consumer Goods
release: "264"
---
# Understanding How BOM Scope is Considered For Calculating KPI Values

BOM scope is considered to determine the levels at which KPI values are calculated during promotion calculations.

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

Here are the possible combinations for BOM scope.

- Only Header: H
- Only Product: P
- Only Component: C
- Header and Product: H,P
- Product and Component: P,C

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note You can’t select a combination that includes Header and Component—(H,C) and (H,P,C).

- **[BOM Scope for Calculated KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_for_calculated_kpis.htm&release=264.0.0&type=5)**  
    Understand how the BOM scope impacts the calculation of a calculated KPI.
- **[BOM Scope for Read KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_for_read_kpis.htm&release=264.0.0&type=5)**  
    Here’s an example to explain how the BOM scope impacts the computations of read KPIs and uses these KPIs to compute values of a calculated KPI.
- **[BOM Scope for Editable KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_for_editable_kpis.htm&release=264.0.0&type=5)**  
    Understand how BOM scope of editable KPIs influences the distribution of manual inputs.