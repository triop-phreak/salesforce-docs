---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6383d2c55bf550ae1bdc6f406523f9d793c023f8c5be56bf45891f826a0dbef6
title: CRM Analytics App Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_assets_writeback_forecasted_baseline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_assets_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ee8ffda160533112867c6494ffe0ab6a81ee640b34f18580ebf6d909e6eab75
description: The CRM Analytics app that you created to write back forecasted baseline sales units contains preconfigured recipes that generate datasets.
products:
  - Consumer Goods
release: "264"
---
# CRM Analytics App Assets

The CRM Analytics app that you created to write back forecasted baseline sales units contains preconfigured recipes that generate datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

## Recipes and Datasets

The CRM Analytics app installed based on the template configuration that you created contains these preconfigured recipes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101275e77">RECIPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101275e80">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101275e83">OUTPUT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d101275e77 ">Get Latest Forecasted Baseline Sales Units</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d101275e80 ">This recipe processes forecasted baseline sales unit data by appending,
              filtering, sorting, and aggregating. It creates a dataset that contains the latest
              forecast baseline sales units. Additionally, it generates another dataset to capture
              forecasted dates and weeks associated with these baseline sales units. The recipe
              writes both datasets to specified S3 object locations.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d101275e83 ">
              <ul>
                <li>Latest Forecasted Baseline Sales Units Dataset</li>

                <li>Forecasted Baseline Sales Units Dates and Weeks Dataset</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d101275e77 ">Get Latest Model and Dataset Details</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d101275e80 ">This recipe creates a dataset that consolidates the latest information about
              the model used for baseline sales predictions. The dataset includes the forecasted
              baseline sales values for various accounts and product categories.</td>

            <td data-label="OUTPUT" class="slds-cell-wrap" style="vertical-align:top;" headers="d101275e83 ">Latest Model and Dataset</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Select a preconfigured output connector to write back the latest forecasted baseline sales units. For the Latest Forecasted Baseline Sales Units Dataset node, provide the connection details, such as the connection name, and select Forecasted Sales as the object name. Similarly, for the Forecasted Baseline Sales Units Dates and Weeks Dataset node, select Forecast Week as the object name.

Keep the data in your analytics app current by scheduling a recipe to update it regularly.

#### See Also

- [Schedule a Recipe](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_schedule.htm&type=5&language=en_US)