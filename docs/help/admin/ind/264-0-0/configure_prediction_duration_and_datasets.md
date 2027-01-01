---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6928ede565b84c9c7a47891886e13b6772b40592fa82becd97476a4e00a4246c
title: Select a Prediction Duration and Historical Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_prediction_duration_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_prediction_duration_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25a9c6e69bc5aea1b7432e1718a6e5cfeaf70ffbe81479647b5cc148c08926f
description: You can generate prediction of an event happening during a specific time period. The model determines historical trends based on the datasets that you provide.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Select a Prediction Duration and Historical Datasets

You can generate prediction of an event happening during a specific time period. The model determines historical trends based on the datasets that you provide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1647e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1647e54 ">To set up a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1647e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

Selecting the prediction duration and datasets is optional and dependent on the template configuration type.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Select Prediction Duration & CRM Analytics Datasets, click **Set Up**.
4. Select the number of days for which you want to generate predictions.
5. Select the CRM Analytics datasets that contain the data for determining historical trends between the target variable and input features.
    
    The dataset must contain data for the selected number of days in the past.
6. To continue defining the template configuration, click **Save & Continue**.
    
    You can also save your changes and return to the Scoring Framework Setup page.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A financial institution uses Scoring Framework to get predictions about accounts that sales representatives can focus on for the next 30 days to maximize revenue. The financial institution’s Salesforce admin selects 30 as the prediction duration. The admin then selects the CRM Analytics datasets that contain historical data to use to determine the trend of revenue generated from accounts in the past 30 days.