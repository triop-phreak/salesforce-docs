---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1370e27fa88cee6d11953e27493b44d8b2e430d22c6465f51adce87640f3a88
title: BOM Scope for Editable KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_considering_bom_scope_for_editable_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_for_editable_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b0a959439fc6d57f0f8f008a4bc1fb3841ae91b0f02198c6d88f0382c5f302e
description: Understand how BOM scope of editable KPIs influences the distribution of manual inputs.
products:
  - Consumer Goods
release: "264"
---
# BOM Scope for Editable KPIs

Understand how BOM scope of editable KPIs influences the distribution of manual inputs.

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

The BOM scope of an editable KPI determines the levels at which the manual inputs are distributed. For KPIs with a complete BOM scope (P and C), manual inputs are distributed at all levels—standard product, BOM header, and BOM component. For the rest of the possible combinations, the system uses the distribution settings of the KPIs to distribute values across only the relevant levels to ensure that the manual input isn’t lost.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If the distribution type is metric and the metric is null, then the system uses equal distribution as a fallback for distribution by metric.

Here are a few examples that provide details on how the BOM scope influences the distribution of manual inputs.

![BOM Scope = (Product, Component) and Distribution Type = Metric](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

BOM Scope = (Product, Component) and Distribution Type = Metric

A promotion ranges from June 01, 2021 - June 10, 2021 with the following data:

![Sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_bom_scope_for_editable_kpis_example1.png)

Brand Upples and Lopples include both standard and BOM products. Here’s how the BOM scope, distribution settings, and values of KPI 1 determine the values of KPI A.

- The BOM scope of the KPI 1 is (Product, Component). So, all the levels are within the scope of manual input distribution.
- The distribution type across the plan and time hierarchy of KPI A is metric and it uses KPI 1 as the metric KPI. The system returns a null value in KPI A for all the cells with a zero value in the KPI 1. The system equally distributes the manual input across all the other cells with values to ensure that the manual input isn’t lost.

Here are the values of KPI A when manual input at the category level is 300:

![KPI A values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_bom_scope_for_editable_kpis_screenshot.png)

![BOM Scope = Header and Distribution Type = Equal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

BOM Scope = Header and Distribution Type = Equal

A promotion ranges from June 01, 2021 - June 10, 2021 with the following data:

![Sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_bom_scope_for_editable_kpis_example2.png)

Brand Upples includes a standard product—Upples Chocolate Coconut—and a BOM product—Snacks Chocolate 6 \* 128. The BOM scope of the KPIs is Header. So, the entire manual input from Brand Upples is distributed only to the BOM Header—Snacks Chocolate 6 \* 128. Standard products are out of scope for the manual distribution of KPIs. The system distributes the manual inputs of the KPI only across the BOM header to ensure that the manual input isn’t lost.

Similarly, for Brand Lopples, the entire manual input from the brand is distributed only to the BOM header—Lopples Chocolate 6/12\*96. Standard products are out of scope for the manual distribution of KPIs.

![BOM Scope = Product and Distribution Type = Equal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

BOM Scope = Product and Distribution Type = Equal

A promotion ranges from June 01, 2021 - June 10, 2021 with the following data:

![Sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_bom_scope_for_editable_kpis_example3.png)

Brand Upples includes a standard product—Upples Chocolate Coconut—and a BOM product—Snacks Chocolate 6 \* 128. The BOM scope of the KPIs is Product. So, the entire manual input from Brand Upples is distributed only to the standard product—Upples Chocolate Coconut. BOM headers are out of scope for the manual distribution of KPIs. The system distributes the manual inputs of the KPI only across the standard product to ensure that the manual input isn’t lost.

Similarly, for Brand Lopples, the entire manual input from the brand is distributed only to the standard product—Upples Cranberry. BOM headers are out of scope for the manual distribution of KPIs.