---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e1727e9cf673d99ca49b25128f6905e61970013f2c26516b60f6a7b69f4dce9
title: Create a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_create_writeback_forecasted_baseline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b9b7799dd58590b2e3912dfd6b5655f8fbbdb83e7c1cdeb3dec711c1bb386fe
description: Create a CRM Analytics app using the Writeback Forecasted Baseline Sales Units template.
products:
  - Consumer Goods
release: "264"
---
# Create a CRM Analytics Template Configuration

Create a CRM Analytics app using the Writeback Forecasted Baseline Sales Units template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14038e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14038e66 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14038e66 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **Writeback Forecasted Baseline Sales Units**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose to create an app or use settings from an existing app, and then click **Continue**.
6. Select the Amazon S3 output connection that you configured to write back the forecasted baseline sales units. Make this selection only when S3 Writeback is required.
7. Select Forecast Dataset 1 and Forecast Dataset 2 containing details of the forecasted baseline sales units. Make this selection only if you've opted for the Amazon S3 output Connection.
8. Select Model and Dataset 1 and Model and Dataset 2 containing details of the model that predicted the baseline sales and the dataset that has the forecasted baseline sales value for accounts and products.
9. Enter a name for your app, and then click **Create**.

- Creating the app takes a few minutes. To view your app after the process is complete, refresh the page.
- Users can create multiple Writeback Forecasted Baseline Sales Units apps for different sales organizations. However, the recipe considers only two apps for writing back. If additional apps are required, users can [edit the recipe](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_edit.htm&type=5&language=en_US) to meet their unique business requirements.
- The recipes currently support two datasets for both baseline and uplift calculations. If any additional datasets are required, the user needs to edit the respective recipes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note To write the datasets back to S3, ensure that the corresponding recipes are updated. Edit the recipes to reflect the necessary dataset configurations.

#### See Also

- [Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)