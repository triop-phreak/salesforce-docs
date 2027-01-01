---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ac364507de1f61ff1be91463d555b06c90793f785cf7d976d899cf030bd8024
title: Measure Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_measure_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_measure_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7639d42acebbb0478d511033b8e0e09fbb4f1d6abb53495ba350d3edcf7bbc77
description: To generate emissions forecasts, you must enter some measures, while others are automatically calculated.
products:
  - Net Zero
release: "264"
---
# Measure Types

To generate emissions forecasts, you must enter some measures, while others are automatically calculated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A measure can logically belong to one of these measure types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Measure Types">
      <caption>Measure Types</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36850e76">Measure Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36850e79">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Measure Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e76 ">Business metric</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e79 ">
            <p dir="ltr">Enter the values for these measures to form the basis of forecasting; for
              example, revenue or headcount.</p>
            <p style="margin-bottom:0;" dir="ltr">An emissions activity is associated with a business metric that acts as a factor
              for its forecast. For example, revenue is a factor used to calculate business travel related
              emissions forecasts. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Measure Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e76 ">Target</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e79 ">These are automatically populated values for science-based targets. For
            example, Target Emissions, which takes the total emissions from the target record where the
            Activity level is All Emissions.</td>

        </tr>
        <tr class="">
          <td data-label="Measure Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e76 ">Actual</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e79 ">These are automatically populated values from the actual emissions inventory
            record for the inventory year. For example, Actual Emissions, which takes the total emissions
            from the inventory record.</td>

        </tr>
        <tr class="">
          <td data-label="Measure Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e76 ">Forecast</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e79 ">These are automatically populated values that are calculated by the
            forecasting process using other factors you entered. For example, Forecasted
            Emissions.</td>

        </tr>
        <tr class="">
          <td data-label="Measure Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e76 ">Carbon credit calculations related</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d36850e79 ">These are automatically populated values for the required carbon credits that
            you can select. For example, Required Carbon Credits.</td>

        </tr>
      </tbody>
    </table>

Here’s the list of measures, measure types, and their calculation method:

Measures, Types, and Their Calculation Methods    
| Measure | Type | Data Type | Calculation Method |
| --- | --- | --- | --- |
| Revenue | Business Metric | Currency | User input |
| Headcount | Business Metric | Number | User input |
| Total Floor Area (sqft) | Business Metric | Number | User input |
| Procurement Spend | Business Metric | Currency | User input |
| Target Emissions (tCO2e) | Target | Number | Calculated |
| Target Compensated Emissions (tCO2e) | Target | Number | Calculated |
| Target Renewable Energy Percentage | Target | Number | Calculated |
| Actual Emissions (tCO2e) | Actual | Number | Calculated |
| Actual Market-Based Emissions (tCO2e) | Actual | Number | Calculated |
| Actual Location-Based Emissions (tCO2e) | Actual | Number | Calculated |
| Actual Energy Consumption (kWh) | Actual | Number | Calculated |
| Actual Renewable Energy Consumption Percentage | Actual | Number | Calculated |
| Actual Emissions Intensity | Actual | Number | Calculated |
| Forecasted Renewable Energy Consumption Percentage | Forecast | Percentage | User input |
| Forecasted Energy Consumption (kWh) | Forecast | Number | Calculated |
| Forecasted Market-Based Emissions (tCO2e) | Forecast | Number | Calculated |
| Forecasted Location-Based Emissions (tCO2e) | Forecast | Number | Calculated |
| Forecasted Emissions Intensity Reduction Percentage | Forecast | Percentage | User input |
| Forecasted Emissions (tCO2e) | Forecast | Number | Calculated |
| Forecasted Emissions Override (tCO2e) | Forecast | Number | User input |
| Planned Operational Emissions Reduction (tCO2e) | Forecast | Number | User input |
| Planned Supplier Emissions Reduction (tCO2e) | Forecast | Number | User input |
| Final Forecasted Emissions (tCO2e) | Forecast | Number | Calculated |
| Forecasted Emissions Intensity | Forecast | Number | Calculated |
| Required Carbon Credits (tCO2e) | Carbon Credit Related | Number | Calculated |
| Planned Carbon Credits (tCO2e) | Carbon Credit Related | Number | User Input |
| Net Emissions Forecast (tCO2e) | Carbon Credit Related | Number | Calculated |
| Carbon Credits Cost (USD per tCO2e) | Carbon Credit Related | Number | User input |
| Required Carbon Credits Investment | Carbon Credit Related | Currency | Calculated |
| Planned Carbon Credits Investment | Carbon Credit Related | Currency | Calculated |

Here's a list of emissions activities and their related business metrics:

Emissions Activity and Business Metrics   
| Emissions Activity | Emissions Scope Category | Business Metric for Forecasting Emissions |
| --- | --- | --- |
| All Emissions |   | Sum of underlying activities (Scope 1 + Scope 2 + Scope 3) |
| Scope 1 | All Emissions | Sum of underlying Scope 1 emissions activities |
| Scope 2 | All Emissions | Sum of underlying Scope 2 emissions activities |
| Scope 3 | All Emissions | Sum of underlying Scope 3 emissions activities |
| Scope 1 and Scope 2 | All Emissions | Sum of Scope 1 and Scope 2 emissions activities |
| Scope 1 Stationary Assets - Commercial Building | Scope1 | Total Floor Area (sqft) |
| Scope 1 Stationary Assets - Data Center | Scope1 | Revenue |
| Scope 1 Vehicle Assets - Fleet Vehicles | Scope1 | Revenue |
| Scope 1 Vehicle Assets - Private Jet | Scope1 | Revenue |
| Scope 2 Stationary Assets - Commercial Building | Scope2 | Total Floor Area (sqft) |
| Scope 2 Stationary Assets - Data Center | Scope2 | Revenue |
| Scope 2 Vehicle Assets - Fleet Vehicles | Scope2 | Revenue |
| Scope 2 Vehicle Assets - Private Jet | Scope2 | Revenue |
| Scope 3 Stationary Assets - Commercial Building | Scope3 | Total Floor Area (sqft) |
| Scope 3 Stationary Assets - Data Center | Scope3 | Revenue |
| Scope 3 Vehicle Assets - Fleet Vehicles | Scope3 | Revenue |
| Scope 3 Vehicle Assets - Private Jet | Scope3 | Revenue |
| Scope 3 Business Travel | Scope3 | Revenue |
| Scope 3 Business Travel Procurement | Scope3 | Revenue |
| Scope 3 Capital Goods | Scope3 | Revenue |
| Scope 3 Downstream Leased Assets | Scope3 | Revenue |
| Scope 3 Downstream Transportation Distribution | Scope3 | Revenue |
| Scope 3 End-Life Treatment of Sold Product | Scope3 | Revenue |
| Scope 3 Franchising | Scope3 | Revenue |
| Scope 3 Fuel and Energy-Related Activity | Scope3 | Revenue |
| Scope 3 Investments | Scope3 | Revenue |
| Scope 3 Processing Sold Products | Scope3 | Revenue |
| Scope 3 Purchased Goods Services | Scope3 | Procurement Spend |
| Scope 3 Upstream Leased Assets | Scope3 | Revenue |
| Scope 3 Upstream Transportation Distribution | Scope3 | Revenue |
| Scope 3 Use of Sold Products | Scope3 | Revenue |
| Scope 3 Uncategorized Emissions | Scope3 | Revenue |
| Scope 3 Waste Generated in Operations | Scope3 | Revenue |
| Scope 3 Employee Commuting | Scope3 | Headcount |