---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e5c45731a43179f4e7e3c2ea475789aac4cbc2950c19650eb2c5bbbd1c69ffb
title: Create a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_create_predict_uplift_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_predict_uplift_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70463b12ba82a16e1fd17b990ddf3ceb0d911646c6e0f83fe4d9e4093c87c985
description: Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions on the sales uplift volume.
products:
  - Consumer Goods
release: "264"
---
# Create a CRM Analytics Template Configuration

Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions on the sales uplift volume.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107883e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107883e66 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107883e66 ">AI Accelerator User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. In the Scoring Framework, create a CRM Analytics template configuration that uses **Predict Sales Uplift Volume (Trade Promotion Optimization)** as the template configuration type.
3. Select **Train and Deploy**, and optionally, enter a description.
4. Select the uplift dataset (Promotional Example dataset) from the baseline template.
5. Select the forecasted baseline sales units dataset from the baseline template.
6. Select the Promotional and Non-promotional feature dataset.
7. Select input features from a CRM Analytics dataset, a predefined set of fields. For more information, see [Input Features](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_input_features_predict_uplift_app.htm&release=264.0.0&type=5 "Select input features from a set of calculated values when creating the Predict Sales Uplift Volume app.").
8. Click **Activate** to create a CRM Analytics app for sales uplift volume predictions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note You can configure models for single or multiple accounts, for single or multiple product categories within an account, or for all accounts and categories together. However, modeling and forecasting are applicable only to accounts and product combinations with sufficient historical data.

- **[Input Features](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_input_features_predict_uplift_app.htm&release=264.0.0&type=5)**  
    Select input features from a set of calculated values when creating the Predict Sales Uplift Volume app.

#### See Also

- [Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&type=5&language=en_US)