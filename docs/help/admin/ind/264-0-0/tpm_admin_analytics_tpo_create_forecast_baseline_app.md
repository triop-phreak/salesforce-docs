---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37dd21d98369d4841875004a1e9a2b08c6f731141083b751b69b65657c92103b
title: Create a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_create_forecast_baseline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_forecast_baseline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c101ee4b5e789775207da87797a0db611b119a3e8c116f3e643323be678df661
description: To get the forecast volume of baseline sales, create a CRM Analytics template configuration in Scoring Framework with Forecast Baseline Sales Volume (Trade Promotion Optimization) template configuration type.
products:
  - Consumer Goods
release: "264"
---
# Create a CRM Analytics Template Configuration

To get the forecast volume of baseline sales, create a CRM Analytics template configuration in Scoring Framework with Forecast Baseline Sales Volume (Trade Promotion Optimization) template configuration type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the TPM Revenue Prediction and Trade Promotion Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14583e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14583e66 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14583e66 ">AI Accelerator User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Make sure that you have the TPM Revenue Prediction add-on license to configure and use the Forecast Baseline Sales Volume app.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. In the Scoring Framework, create a CRM Analytics template configuration that uses Forecast Baseline Sales Volume (Trade Promotion Optimization) as the template configuration type.
3. Select **Train and Deploy**, and if necessary, enter a description.
4. Select **Customer Extensions** as the object to train your model and get predictions for baseline sales.
5. Select a **Date Configuration** to align your baseline sales predictions with your custom fiscal calendar or to enforce continuous, weekly time-series intervals across year-end boundaries. You can skip this step if Fiscal Year settings are already enabled in your Salesforce org. For details on setting up custom date schemas, see [Data Prep Date Configuration](https://help.salesforce.com/s/articleView?language=en_US&id=sf.bi_integrate_dataPrep_dateConfiguration.htm&type=5).
6. To set up the baseline sales forecast, select the forecast delay in weeks and the required Trade Promotion Optimization (TPO) calendar and promotional dataset.
7. Select the sales organization that you want to forecast the baseline sales for.
8. Select the accounts of the sales organization that you want to forecast baseline sales for.
9. Select the product categories for the selected accounts.
10. To identify seasonal products, select the seasonal sales period in weeks.
11. To identify seasonal patterns, select the seasonal threshold value.
    
    Select both the seasonal week and seasonal threshold to identify the seasonal products.
12. To include the impact of forward buy when predicting sales uplift, select the forward buy adjust type option.
    
    If selected, the forward buy effect in post-weeks is added to the baseline sales data, which is then used to train the uplift model. As forward buying leads to a decline in post-promotion sales, including it in the baseline results in a lower predicted uplift.
13. Define the predefined target variable for your model. Select **Sales Volume**.
14. Select input features from the CRM Analytics dataset or from the Customer Extensions object that you selected for training and scoring.
    
    For more information, see [Input Features](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_baseline_app_input_features.htm&release=264.0.0&type=5 "Select input features from a set of calculated values when you create the Forecast Baseline Sales Volume app.").
15. To focus your predictions on a specific subset of the customer extensions data, define filter conditions.
    
    When configuring the baseline custom filter, select only the fields that you selected from the Customer Extensions object.
16. Click **Activate** to create a CRM Analytics app for baseline sales volume forecast.

Users can create Forecast Baseline Sales Volume apps for multiple sales organizations by following the same steps, using different datasets and calendars as needed.

- **[Input Features](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_baseline_app_input_features.htm&release=264.0.0&type=5)**  
    Select input features from a set of calculated values when you create the Forecast Baseline Sales Volume app.

#### See Also

- [Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&type=5&language=en_US)