---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 413d10b597ba416c7ed765516b26cbf962ae5ffb5952b2d16e470b8dc2b51160
title: Create an App to Predict Due Dates of Prospective Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_app_to_predict_due_dates_of_prospective_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_app_to_predict_due_dates_of_prospective_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46d639f721d8054be5f5510efc2e47d749cff12012c589eddaf1b19989e46cdf
description: Use the Due Date Predictions for Quote Line Items template to create an app that generates predictions about predicted due dates for prospective order line items during the quote creation process.
products:
  - Communications
release: "264"
---
# Create an App to Predict Due Dates of Prospective Orders

Use the Due Date Predictions for Quote Line Items template to create an app that generates predictions about predicted due dates for prospective order line items during the quote creation process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence and CRM for Comms Admin licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note The Einstein Discovery model that gets the predictions runs only when:

- A minimum of 400 rows are available in the example dataset.
- Each value of the target variable is available for at least 50 times.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d106680e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106680e80 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106680e80 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **Due Date Predictions for Quote Line Items**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics performs a compatibility check of the data in Salesforce.
    
    - If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    - If the compatibility check completes successfully, click **Looks Good, Next**.
6. If you have imported and synced external quote line item data, select the dataset containing this data, and then click **Looks Good, Next**.
7. Enter a name for your app, and then click **Create**.
    
    The creation of the app takes a few minutes. When the process is complete, refresh the page to view your app.

The app now runs preconfigured recipes to create example and prediction datasets, and a dashboard. The app also installs the Einstein Discovery model that generates the predictions.

**See Also**

[Create Apps from CRM Analytics Templates](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&type=5&language=en_US)

[Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)