---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18a79d01dc10b4c7fbd016dcc0242053112b5beb35fe6a5c1df029c951b329b9
title: CRM Analytics App Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_baseline_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_baseline_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14dd28bfcc60d9d46531b61b14c58253b5c94872b477156d27e97edf197186e4
description: The CRM Analytics app that you create to forecast baseline sales volume contains preconfigured recipes that generate datasets and a model. Use the dashboard to get insights into the forecasted baseline sales.
products:
  - Consumer Goods
release: "264"
---
# CRM Analytics App Assets

The CRM Analytics app that you create to forecast baseline sales volume contains preconfigured recipes that generate datasets and a model. Use the dashboard to get insights into the forecasted baseline sales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the TPM Revenue Prediction and Trade Promotion Management</td></tr></tbody></table>

## Recipes and Datasets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102843e74">RECIPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102843e77">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102843e80">OUTPUT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e74 ">Get Feature Dataset</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e77 ">This recipe integrates customer, product, and sales data and creates a
              comprehensive dataset that contains promotional and non-promotional features. The
              recipe calculates various metrics such as sales units and discounts, and groups them
              by week, accounts, and products.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e80 ">Promotional and Non-Promotional Feature Dataset</td>

          </tr>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e74 ">Get Seasonal Products</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e77 ">This recipe processes promotional and non-promotional feature data, and
              identifies seasonal products based on the user-selected seasonal threshold and
              seasonal week input.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e80 ">Seasonal Product Dataset</td>

          </tr>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e74 ">Get Feature and Example Datasets</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e77 ">This recipe involves cleaning, filtering, and aggregating sales data, which
              results in three datasets. The recipe calculates weekly sales trends and discount
              percentages, and consolidates information to offer insights into promotional and
              non-promotional sales. When you select seasonality inputs, this recipe&nbsp;also&nbsp;filters
              seasonal sales data and generates datasets for promotional and non-promotional
              seasonal products.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e80 ">
              <ul>
                <li>Non-Promotional Example Dataset</li>

                <li>Promotional and Non-Promotional Feature Dataset</li>

                <li>Promotional Example Dataset</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e74 ">Get Seasonal Forecasted Sales Units</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e77 ">This recipe forecasts seasonal sales data based on historical data of both
              promotional and non-promotional seasonal product sales, generating forecasted
              baseline sales units for the season. (Applicable only when seasonality inputs are
              selected)</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e80 ">Seasonal Forecasted Baseline Sales Unit Dataset</td>

          </tr>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e74 ">Get Forecasted Baseline Sales Units</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e77 ">This recipe creates datasets for Einstein's predictions on baseline sales units
              during promotions. The recipe maps, labels, and filters data for precise
              forecasting, then generates and labels forecasted baseline units, writing to
              datasets for analysis and application.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e80 ">
              <ul>
                <li>Promotional Example Dataset</li>

                <li>Required Forecasted Sales Units Dataset</li>

                <li>Forecasted Baseline Sales Units Dataset</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e74 ">Get Average Forecasted Baseline Sales</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e77 ">This recipe processes forecasted sales data by aggregating sales units and
              calculating averages for the previous 3 weeks. The recipe creates a dataset with
              grouped, sorted, and labeled information for further analysis and reporting.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d102843e80 ">Forecasted Baseline Sales Units Dataset</td>

          </tr>
        </tbody>
      </table>

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Baseline Sales Predictions model. The Predict Baseline Sales Units node of the Get Forecasted Baseline Sales Units recipe uses this model to generate predictions on the number of sales units.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If necessary, you can update the forecasted baseline sales units into TPM (Trade Promotion Management), by using the Writeback Forecasted Baseline Sales Units app.

## Forecasted Baseline Sales Dashboard

Use the Forecasted Baseline Sales dashboard to view the forecasted baseline sales values for your promotional products.

- **[Forecasted Baseline Sales Dashboard](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_baseline_dashboard.htm&release=264.0.0&type=5)**  
    Use the Forecasted Baseline Sales dashboard to view the forecasted baseline sales values for your promotional products.

#### See Also

- [Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5 "Create a CRM Analytics app using the Writeback Forecasted Baseline Sales Units template.")