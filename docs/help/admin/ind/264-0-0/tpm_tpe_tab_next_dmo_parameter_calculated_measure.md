---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857010ca9c3d424f3baed73075e95ffb5bc90d08e821583a2f1c71a7b5839398
title: TPE Analytics DMOs, Parameters, and Calculated Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tpe_tab_next_dmo_parameter_calculated_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_dmo_parameter_calculated_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c50f0f92b2ca3248ffa8815ce098d279c4f67d2c25c8c3817ff976996e723a
description: Use this reference when you configure Data Cloud mappings, validate KPI values, or plan a semantic model extension. This topic lists only the artifacts that are unique to the Trade Promotion Effectiveness Analytics semantic data model such as data model objects, KPI parameters, and KPI calculated measures.
products:
  - Consumer Goods
release: "264"
---
# TPE Analytics DMOs, Parameters, and Calculated Measures

Use this reference when you configure Data Cloud mappings, validate KPI values, or plan a semantic model extension. This topic lists only the artifacts that are unique to the Trade Promotion Effectiveness Analytics semantic data model such as data model objects, KPI parameters, and KPI calculated measures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in:
              <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and
              <strong class="uicontrol">Unlimited Editions</strong> where Trade Promotion Management and
              Data 360 is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Data Objects

The model registers these six DMOs from Data 360. Each one is required for the app to work. The install-time readiness check verifies each one.

   
| Semantic Name | Data Cloud Object API Name | Table Type | purpose |
| --- | --- | --- | --- |
| Business\_Period | ssot\_\_BusinessPeriod\_\_dlm | Shared | Fiscal week period dimension |
| Measure\_Definition | MeasureDefinition\_std\_\_dlm | Shared | Lookup of KPI codes and display names |
| Promotion\_Product\_Measure | PromotionProductMeasure\_std\_\_dlm | Standard | Fact table with promotion-level KPI values by product and period |
| Promotion\_Offer2 | ssot\_\_PromotionOffer\_\_dlm | Standard | Tactic header dimension |
| Promotion\_Offer\_Product\_Measure2 | PromotionOfferProductMeasure\_std\_\_dlm | Standard | Fact table with tactic-level KPI values by product and period |
| Product\_Category3 | ssot\_\_ProductCategory\_\_dlm | Shared | Product-category dimension |

The model also uses these DMOs, which aren't defined at the top level of the base SDM.

Inherited from C360 Semantic Model: Product.

Brought in through the Promotion\_Dimension\_lv logical view (defined in this base SDM):

- Promotion (ssot\_\_Promotion\_\_dlm): Promotion header records
- Account (ssot\_\_Account\_\_dlm): Customer accounts
- PromotionAccount (ssot\_\_PromotionAccount\_\_dlm): Promotion-account junction
- PromotionTemplate (ssot\_\_PromotionTemplate\_\_dlm): Promotion templates

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The PromotionAccount and ProductCategory DMOs don't have dedicated source objects in the Trade Promotion Management (TPM) package. The TPM\_PROMOTION\_MEASURE Data Cloud transform populates them.

## Promotion Dimension Logical View

The Promotion\_Dimension\_lv logical view combines four objects into a single flat promotion dimension:

- Promotion → PromotionAccount → Account
- Promotion → PromotionTemplate

Use this view to get promotion attributes without creating joins in your dashboards.

Available attributes from the view:

- Promotion attributes (ID, name, key dates, status)
- Account attributes (ID, name, hierarchy)
- Template attributes (ID, name)

## Relationships

The base model defines 11 relationships between the data objects.

Promotion-level relationships:

- Promotion\_Product\_Measure → Business\_Period
- Promotion\_Product\_Measure → Measure\_Definition
- Promotion\_Product\_Measure → Product
- Promotion\_Product\_Measure → Product\_Category3
- Promotion\_Product\_Measure → Promotion\_Dimension\_lv

Tactic-side relationships:

- Promotion\_Offer\_Product\_Measure2 → Business\_Period
- Promotion\_Offer\_Product\_Measure2 → Measure\_Definition
- Promotion\_Offer\_Product\_Measure2 → Product
- Promotion\_Offer\_Product\_Measure2 → Product\_Category3
- Promotion\_Offer\_Product\_Measure2 → Promotion\_Offer2
- Promotion\_Offer2 → Promotion\_Dimension\_lv

## Parameters

The model defines five parameters. Each parameter drives one selector on one dashboard. When a user makes a selection, the parameter holds a measure code that a calculated measure resolves to a value.

      
| Parameter api name | Model label | dashboard | selector label | scope of allowed values | count | default |
| --- | --- | --- | --- | --- | --- | --- |
| Promotion\_Measure\_1\_prm | Promotion Measure 1 | Promotion Analysis | Primary Measure | Actuals and LE promotion-level KPIs | 12 | Actual Total Promo Spend |
| Promotion\_Measure\_2\_prm | Promotion Measure 2 | Promotion Analysis | Compare Measure | Planned promotion-level KPIs | 13 | Planned Total Promo Spend |
| Promotion\_Measure\_3\_prm | Promotion Measure 3 | Promotion Analysis | Measure For Bubble Plot | Actuals-only promotion-level KPIs | 6 | Actual Gross Profit |
| Tactic\_Measure\_1\_prm | Tactic Measure 1 | Tactic Analysis | Primary Measure | Actuals and funding tactic-level KPIs | 11 | Actual Total Promo Spend |
| Tactic\_Measure\_2\_prm | Tactic Measure 2 | Tactic Analysis | Compare Measure | Planned tactic-level KPIs | 4 | Planned Total Promo Spend |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note LE in the table means Latest Estimate.

For the complete list of KPIs available in each selector, including display names, measure codes, and per-KPI descriptions or calculations, see:

- [Promotion Performance Analysis Dashboard](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_promotion_analysis_dashboard.htm&type=5&language=en_US) for Promotion Analysis selectors.
- [Tactic and Spend Analysis Dashboard](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_tactic_analysis_dashboard.htm&type=5&language=en_US) for Tactic Analysis selectors.

To see the current allowed values for a parameter in your org, open the parameter in the semantic model builder.

## Calculated Measures

The model defines seven KPI calculated measures. Every dashboard chart binds to a calculated measure. No chart binds to a raw fact table.

   
| API name | label in the m odel | source | returns |
| --- | --- | --- | --- |
| Promotion\_Measure\_1\_value | Promotion Measure 1 | `[Promotion Product Measure].[Measure Value]` | Sum of values where Measure\_Code matches Promotion\_Measure\_1\_prm |
| Promotion\_Measure\_2\_value | Promotion Measure 2 | `[Promotion Product Measure].[Measure Value]` | Sum of values where Measure\_Code matches Promotion\_Measure\_2\_prm |
| Promotion\_Measure\_3\_value | Promotion Measure 3 | `[Promotion Product Measure].[Measure Value]` | Sum of values where Measure\_Code matches Promotion\_Measure\_3\_prm |
| Pct\_diff\_of\_promo\_meas\_1and2 | % Difference Between Promotion Measure 1 and 2 | Derived | `Percent difference: (SUM(Promotion_Measure_1_value) − SUM(Promotion_Measure_2_value)) ÷ SUM(Promotion_Measure_2_value) × 100. Returns null when the denominator is 0.` |
| Tactic\_Measure\_1\_clc | Tactic Measure 1 | `[Promotion Offer Product Measure].[Measure Value]` | Sum of values where Measure\_Code matches Tactic\_Measure\_1\_prm |
| Tactic\_Measure\_2\_clc | Tactic Measure 2 | `[Promotion Offer Product Measure].[Measure Value]` | Sum of values where Measure\_Code matches Tactic\_Measure\_2\_prm |
| Pct\_diff\_of\_tactic\_meas\_1and2 | % Difference Between Tactic Measure 1 and 2 | Derived | `Percent difference: (SUM(Tactic_Measure_1_clc) − SUM(Tactic_Measure_2_clc)) ÷ SUM(Tactic_Measure_2_clc) × 100. Returns null when the denominator is 0.` |