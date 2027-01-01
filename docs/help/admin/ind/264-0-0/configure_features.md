---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d37ad379bcadd62f445dce76c9891b825adb468fba14dab32bed89d6ac621fde
title: Select Input Features to Get Accurate Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b51d8d84ce1eb850fb906c015da10f85dff336c0b8a1b7d1bc7dc2d33be7209d
description: An input feature is a field value that can influence prediction. You can select input features from a CRM Analytics dataset, a predefined set of fields, or from the object that you selected for training and scoring.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Select Input Features to Get Accurate Predictions

An input feature is a field value that can influence prediction. You can select input features from a CRM Analytics dataset, a predefined set of fields, or from the object that you selected for training and scoring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5959e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5959e54 ">To set up a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5959e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Select Features, click **Set Up**.
4. Select the features to use as inputs for your model.
5. To continue defining the template configuration, click **Save & Continue**.
    
    You can also save your changes and return to the Scoring Framework Setup page.