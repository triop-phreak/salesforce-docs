---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6c5ed59fa30f7d297cdc07955e0624cee746930e2aeb3e350814e337a9a92e7
title: Customize Trade Promotion Effectiveness Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpe_tpm_tab_next_dashboard_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpe_tpm_tab_next_dashboard_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9960db1e77dcf3c5c46764db9f56e1ee221e3549862fa312778bb97be9172b2
description: The standard dashboards and semantic data model (SDM) are immediately usable and generic by design. You can customize them to fit your specific business requirements.
products:
  - Consumer Goods
release: "264"
---
# Customize Trade Promotion Effectiveness Analytics Dashboards

The standard dashboards and semantic data model (SDM) are immediately usable and generic by design. You can customize them to fit your specific business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong class="uicontrol">Enterprise</strong>,
              <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited Editions</strong> where
              Trade Promotion Management and Data 360 is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Understanding the Standard Dashboard Design

KPI definitions and profit and loss (P&L) frameworks are specific to your business. The standard dashboards and Semantic Data Model (SDM) are designed to be generic. Customize the standard components to display your custom KPIs, or build fully custom dashboards tailored to your reporting requirements.

The standard extended SDM provides generic calculated fields instead of dedicated metrics for individual KPIs.

- **Promotion Analysis Dashboard**: Three generic calculated fields (Promotion Measure 1–3)
- **Tactic Analysis Dashboard**: Two generic calculated fields (Tactic Measure 1–2)

The dashboards dynamically map the KPIs that you select to these generic calculated fields by using a parameter-based approach. The same dashboard components and visualizations can display different KPI values without requiring dedicated metrics.

For more information, see [Semantic Data Models, Calculated Fields, and Parameters](https://help.salesforce.com/s/articleView?id=data.c360_a_sl.htm&type=5&language=en_US).

## Customization Scenario 1: Use Custom KPIs with Standard Dashboards

To display your own custom KPIs on dashboards, follow these steps.

1. Use the Extended Trade Promotion Management Analytics Semantic Data Model (SDM) to create your custom parameters and measures. Refer to the parameters and measures in Trade Promotion Management Analytics SDM to create your own.
2. In the new parameters, add all your required KPIs.
3. Clone the visualizations, and then replace the existing measures with your new measures.
4. Clone the dashboards, and then replace the existing visualizations with your new visualizations.

## Customization Scenario 2: Build Fully Custom Dashboards

If you need advanced analytics, many KPI-specific visualizations, or more measures than the standard dashboards provide, build fully custom dashboards.

Extend your SDM by creating dedicated metrics or calculated fields for each KPI that you want to use. Represent each KPI explicitly within the extended SDM instead of using the generic parameter-based mapping from the standard dashboards. You can then design custom dashboards directly on this model and use all your custom KPIs with full flexibility.