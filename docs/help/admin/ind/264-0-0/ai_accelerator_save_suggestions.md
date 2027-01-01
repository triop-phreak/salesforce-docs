---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6870f1f983fe31ca90e96d1581d61b7d7e1e0683a9ab2bf98334ce434e9595b4
title: Save Suggestions to Improve the Prediction Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_save_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_save_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a83a8b31776453477e695c08e60e632fb9864823945a091e952fc028f31d44ec
description: Save the suggestions that the predictive model generates for improving prediction scores. Select the object and field that store the suggestions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Save Suggestions to Improve the Prediction Score

Save the suggestions that the predictive model generates for improving prediction scores. Select the object and field that store the suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d979e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d979e54 ">To define settings for saving suggestions to improve the prediction score:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d979e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)

Note You can save suggestions to improve the prediction score only if you save the prediction score.

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **Edit** for your use case, and then go to the Use Case Field Mappings section.
3. To save the suggestions, select **Save suggestions.**
4. To select the object and field that store the suggestions, go to the Suggestions Field Mappings area of the Use Case Field Mappings section.
5. Click **Add Mapping**.
6. In the Response Object field for the suggestion name, select the object with the field that you want to save the suggestion’s name in.
7. In the Response Field field for the suggestion name, select a field from the response object to save the suggestion’s name in.
8. In the Response Object field for the suggestion value, select the object with the field that you want to save the suggestion’s value in.
9. In the Response Field field for the suggestion value, select a field from the response object to save the suggestion’s value in.
10. To map fields for all the other suggestions that you want to save, click **Add Mapping**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note To save suggestions, map fields for the maximum number of suggestions. For example, if the Maximum Suggestions value is 3, map fields for the names and values of three suggestions.
11. Save your changes.