---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffeaf8f48bf4c5c0db19dea9c335845d37ce1d70bea73d42ee5b016644f1ba36
title: Save the Prediction Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_define_saving_preferences_extracted_features_and_scoring_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_define_saving_preferences_extracted_features_and_scoring_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e64ef919799e92e03f378e045eca4f67f2e8630890a715bb14bfc8f309d305f8
description: Save the prediction score that the predictive model generates. Select the object and field that store the prediction score.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Save the Prediction Score

Save the prediction score that the predictive model generates. Select the object and field that store the prediction score.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5107e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">To define settings for saving the prediction score:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **Edit** for your use case, and then go to the Use Case Field Mappings section.
3. To save the prediction score, select **Save score**.
4. To select the object and field that store the prediction score, go to the Score Field Mappings area of the Use Case Field Mappings section.
5. In the Score Response Object field, select the object with the field that you want to save the prediction score in.
6. In the Score Response Field field, select a field from the response object that you want to save the prediction score in.
7. Save your changes.