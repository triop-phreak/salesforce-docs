---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9fc0259f0833027582ce5cdc3fcfd1af060c5a76b69b79d8d655f6447e2b4f
title: Save Insights About the Prediction Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_save_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_save_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25502ad9b68a85da5d6be61ac1bd1f7571d011ca733c6eff7ad8f3c7ef3a305
description: Save the insights that the predictive model generates about the prediction score. Select the object and field that store the insights.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Save Insights About the Prediction Score

Save the insights that the predictive model generates about the prediction score. Select the object and field that store the insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1427e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1427e54 ">To define settings for saving insights about the prediction score:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1427e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)

Note You can save insights about the prediction score only if you save the prediction score.

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **Edit** for your use case, and then go to the Use Case Field Mappings section.
3. To save the insights, select **Save insights.**
4. To select the object and field that store the insights, go to the Insights Field Mappings area of the Use Case Field Mappings section.
5. In the Response Object field, select the object with the field that you want to save the insights in.
6. In the Response Field field, select a field from the response object to save the insights in.
7. To map fields for all the other insights that you want to save, click **Add Mapping**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note To save insights, map fields for the maximum number of insights. For example, if the Maximum Insights value is 3, map fields for the names and values of three insights.
8. Save your changes.