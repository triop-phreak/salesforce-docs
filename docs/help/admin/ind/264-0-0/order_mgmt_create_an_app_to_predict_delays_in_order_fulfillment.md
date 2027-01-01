---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ba8b56662d105e63f79d8d629ed6f10da92909070bad678f1e7f599ae0910a1
title: Create an App to Predict Delays in Order Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_create_an_app_to_predict_delays_in_order_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_an_app_to_predict_delays_in_order_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b876f53c69255e1e7e8d5f63279dc05c39f12027c2b06ebfa21489380943c243
description: Use the Order Delay Predictions template to create an app that generates predictions about in-progress orders that are at risk of delay. The delay prediction is refreshed as the order progresses through the orchestration plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an App to Predict Delays in Order Fulfillment

Use the Order Delay Predictions template to create an app that generates predictions about in-progress orders that are at risk of delay. The delay prediction is refreshed as the order progresses through the orchestration plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence, CRM for Comms Admin, and Order Management licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The Einstein Discovery model that gets the predictions runs only when:

- The Requested Completion Date field in the Order records contains the due date for completing the order.
- The Item Length field in the Orchestration Item records contains the expected time for completing the orchestration tasks.
- A minimum of 400 Order records with the requested completion dates and item lengths are available.
- A minimum of 400 rows are available in the example dataset.
- Each value of the target variable is available for at least 50 times. The value of the target variable can either be 1 for delayed orders or 0 for orders that are completed on time.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d17576e109">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17576e109 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17576e109 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **Order Delay Predictions**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose whether you want to create an app or to use the settings from an existing app, and then click **Continue**.
    
    Analytics performs a compatibility check of the data in Salesforce.
    
    - If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    - If the compatibility check completes successfully, click **Looks Good, Next**.
6. Select your definition of order delay, and click **Looks Good, Next**.![Order Delay Definition screen when creating the app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/einstein/om-einstein_od-active.png)
7. If you have imported and synced external order data, select the dataset containing this data, and then click **Looks Good, Next**.
8. Select the orchestration items that you want to use as features for the model, and click **Looks Good, Next**.![Screen to select orchestration items when creating the app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/einstein/om-einstein_od-personalize.png)
9. Enter a name for your app, and then click **Create**.
    
    The creation of the app takes a few minutes. When the process is complete, refresh the page to view your app.

The app now runs preconfigured recipes to create example and prediction datasets, and a dashboard. The app also installs the Einstein Discovery model that generates the predictions.