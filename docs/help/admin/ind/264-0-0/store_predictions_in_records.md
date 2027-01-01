---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1e956264ea5524a451f4791716648570f7ed7a30f2d7ef8e9b5763673e8eb35
title: Store Predictions in Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/store_predictions_in_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.store_predictions_in_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b7393a34c44db86e5cfdc46da4a6a335975459df8463e33aaba252e69c30448
description: View your generated predictions contextually by storing them in records. To write back a prediction, select a preconfigured output connector and then select an object and field to store the prediction in. You can write back predictions only if you’ve trained and deployed the model for a template configuration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Store Predictions in Records

View your generated predictions contextually by storing them in records. To write back a prediction, select a preconfigured output connector and then select an object and field to store the prediction in. You can write back predictions only if you’ve trained and deployed the model for a template configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4859e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4859e54 ">To set up a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4859e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

Before you configure the write-back of predictions, configure an output connection in Analytics Studio to write the prediction.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Configure Write Back of Predictions, click **Set Up**.
4. Select the output connection to write the prediction.
5. Select the object and field that you want to store the prediction in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note You can purchase more licenses to increase the base limits. See [Data Pipelines Limits](https://help.salesforce.com/s/articleView?id=xcloud.sdp_limits.htm&type=5&language=en_US).
6. If the writeback object isn’t the object selected for training and scoring, specify join keys from the writeback object and the object used for training and scoring.
    
    The join keys define the relationship between the two objects.
7. To continue to define the template configuration, click **Save & Continue**.
    
    To return to the Scoring Framework Setup page, save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example An insurance company uses Scoring Framework to get predictions about the customers who aren’t likely to renew their insurance policy. In Salesforce, customer details are stored in Account records. The insurance company’s Salesforce admin creates a custom field on the Account object to store the predicted non-renewal likelihood score. The admin then selects Account and its custom field as the object and field to store the predictions in. So, financial analysts can take the right steps by viewing this prediction score within the context of the customers’ details.