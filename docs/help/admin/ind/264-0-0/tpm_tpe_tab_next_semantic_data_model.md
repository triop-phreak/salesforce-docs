---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7791bc6c59a7d8f38bc035dbc31e7371e6fce83f17dbb569c02d2a4bb43bbe1b
title: Trade Promotion Effectiveness Semantic Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tpe_tab_next_semantic_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_semantic_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90019c1048234f6a1b85d628fb3dfda01d52999b40c6e660c5c6cc395bbbf285
description: The Trade Promotion Effectiveness (TPE) Analytics app installs a semantic data model (SDM) on top of the Customer 360 (C360) base model. The SDM uses Consumer Goods-specific Data Model Objects (DMOs) and adds calculated measures that help you dynamically analyze trade promotion performance. The model powers the Promotion Analysis and Tactic Analysis dashboards.
products:
  - Consumer Goods
release: "264"
---
# Trade Promotion Effectiveness Semantic Data Model

The Trade Promotion Effectiveness (TPE) Analytics app installs a semantic data model (SDM) on top of the Customer 360 (C360) base model. The SDM uses Consumer Goods-specific Data Model Objects (DMOs) and adds calculated measures that help you dynamically analyze trade promotion performance. The model powers the Promotion Analysis and Tactic Analysis dashboards.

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

## Overview

The Trade Promotion Effectiveness (TPE) Analytics app uses an SDM hierarchy to model trade promotion data from Salesforce Data 360:

   
| Layer | sdm name | base model | what it holds |
| --- | --- | --- | --- |
| Base | Trade\_Promotion\_Management\_Analytics | C360SemanticModel\_c360 | Contains the TPE-specific DMOs, joins, one logical view for the promotion dimension, KPI parameters, and KPI calculated measures. Salesforce upgrades this model on app releases. |
| Extended | Extended\_Trade\_Promotion\_Management\_Analytics | Trade\_Promotion\_Management\_Analytics | Inherits everything from the base model. Serves as the customization surface. Salesforce ships this model as a starting point but doesn't upgrade it on app releases, so parameters and calculated measures you add here are preserved. |

## Base Semantic Data Model

The base model is where the app adds all its TPE-specific content on top of the C360 Semantic Model. The base model contains:

- DMOs from Data 360, including two fact tables; one for promotion-level KPIs and one for tactic-level KPIs along with supporting dimensions. The model also inherits Product semantic object from the C360 Semantic Model base.
- One logical view, Promotion\_Dimension\_lv, that pre-joins the promotion dimension across Promotion, PromotionAccount, Account, and PromotionTemplate. Query this view to get promotion-level attributes such as account name and template name without walking the joins yourself.
- The KPI parameters and KPI calculated measures that drive dashboard interactivity. The extended model inherits these and exposes them to the dashboards.

For the full list of DMOs, the logical view details, and the promotion dimension diagram, see [TPE Analytics DMOs, Parameters, and Calculated Measures](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_dmo_parameter_calculated_measure.htm&type=5&language=en_US).

## Extended Semantic Data Model

The included dashboards bind to the extended model. This is also where you add your customizations.

The extended model inherits every DMO, relationship, logical view, parameter, and calculated measure from the base model without redefining any of them. Salesforce creates the extended model when you install the app and doesn't update it afterward, so any parameters or calculated measures you add here are preserved.

For the full parameter list with allowed-value scope and defaults and the full calculated measure list with expressions, see [TPE Analytics DMOs, Parameters, and Calculated Measures](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_dmo_parameter_calculated_measure.htm&type=5&language=en_US).

To add a custom KPI to the extended model, see [Extend the TPE Analytics Semantic Data Model](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_semantic_data_model_extend.htm&language=en_US&type=5).

## How a KPI Selection Becomes a Chart Value

Each dashboard has selector widgets bound to parameters in the model. When a user picks a KPI from a selector, a calculated measure resolves that selection to a value from the fact table. Here's the flow for the Primary Measure selector on the Promotion Analysis dashboard:

1. **User selects a KPI**: A user opens Primary Measure and selects "Actual Gross Profit" from the list.
2. **Selector writes to parameter**: The selector writes the measure code `PATP` into the Promotion\_Measure\_1\_prm parameter.
3. **Calculated measure evaluates**: The Promotion\_Measure\_1\_value calculated measure runs this expression against the Promotion\_Product\_Measure fact table:
    
    ```
    IF [Parameters].[Promotion_Measure_1_prm] == [Measure_Definition].[Measure_Code]
    THEN [Promotion_Product_Measure].[Measure_Value]
    ELSE null
    END
    ```
    
    It keeps only the rows where Measure\_Code matches the code held by the parameter.
4. **Chart displays the result**: The chart aggregates the non-null values, that is all rows where Measure\_Code = `PATP`.

The same pattern applies to the other selectors; Compare Measure and Measure For Bubble Plot on Promotion Analysis, and the two selectors on Tactic Analysis.

## Key Design Patterns

Three patterns shape how the model works.

Pattern 1: Measure-Code Architecture: All KPI values are stored as rows in a single Measure\_Value column on a fact table tagged with a Measure\_Code. A Measure\_Code field distinguishes between metrics like revenue, profit, spend, and volume. Adding a new KPI never changes the schema. You add a row to MeasureDefinition\_std\_\_dlm and load values into the fact table. Dashboard selectors let users choose which measure code to display.

Traditional approach (separate columns):

```
Product | Total_Profit | Total_Promo_Spend | Profit_Margin
ABC     | 100,000     | 25,000           | 15
```

TPE Analytics approach (rows with codes):

```
Product | Measure_Code | Measure_Value
ABC     | PATP        | 100,000    (Actual Gross Profit)
ABC     | PAPS        | 25,000     (Actual Total Promo Spend)
ABC     | PAPM        | 15         (Actual Profit Margin %)
```

Benefits:

- New KPIs can be added without changing the data structure
- All KPIs use the same query pattern
- Custom measures follow the same approach as shipped measures

Pattern 2: Two-Level Fact Tables

Promotion-level KPIs and tactic-level KPIs each have their own fact table with the same structure. Both tables include product, period, measure code, and measure value columns. You can analyze each grain independently without forced aggregation.

   
| Fact Table | Data Object | Level | contains |
| --- | --- | --- | --- |
| Promotion-level | PromotionProductMeasure\_std\_\_dlm | Promotion | KPIs rolled up to the promotion level, such as gross revenue, gross profit, and total promo spend per promotion |
| Tactic-level | PromotionOfferProductMeasure\_std\_\_dlm | Tactic | KPIs at the tactic level, that is spend by tactic type and tactic performance |

This design lets you analyze performance at either level without mixing different levels of detail in the same query.

Pattern 3: Actual vs. Planned Comparison

The parameter design specifically supports variance analysis between what actually happened and what was planned.

  
| parameter scope | contains | used for |
| --- | --- | --- |
| Measure 1 parameters | Actual and Latest Estimate (LE) codes | Primary Measure selector shows what happened |
| Measure 2 parameters | Planned codes | Compare Measure selector shows what was planned |
| Percentage difference measures | Calculated from Measure 1 and Measure 2 | Variance charts showing % over or under plan |

How it works:

- Users select an Actual or Latest Estimate KPI in the Primary Measure selector
- Users select a Planned KPI in the Compare Measure selector
- Charts display both values and calculate the percentage difference: `(Actual − Planned) ÷ Planned × 100`

These patterns work together with the promotion dimension logical view described in the base model to keep dashboards fast and the model easy to extend.

- **[TPE Analytics DMOs, Parameters, and Calculated Measures](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_dmo_parameter_calculated_measure.htm&release=264.0.0&type=5)**  
    Use this reference when you configure Data Cloud mappings, validate KPI values, or plan a semantic model extension. This topic lists only the artifacts that are unique to the Trade Promotion Effectiveness Analytics semantic data model such as data model objects, KPI parameters, and KPI calculated measures.
- **[Extend the TPE Analytics Semantic Data Model](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_semantic_data_model_extend.htm&release=264.0.0&type=5)**  
    To add a KPI that isn't in the included selector lists, add your own parameter and calculated measure directly to the Extended\_Trade\_Promotion\_Management\_Analytics model. Salesforce doesn't upgrade this model on app releases, so your additions are preserved. Then clone the included Promotion Analysis or Tactic Analysis dashboard and bind your new parameter to a selector and your calculated measure to a chart. Don't modify the included dashboards, clone them and modify the clone.