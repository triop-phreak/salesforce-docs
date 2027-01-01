---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adcf89dc0cc0629c1718804b7d0c468cae5673a4f5d27b3701138dc360af665f
title: Define Objects to Save the Computed Features and Prediction Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_primary_secondary_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_primary_secondary_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf0feecd4fa2e3d09efc8c3cb075c3a7f1ea9e97f35dee46cad989aa74a0a896
description: Select the objects that you want to save the computed features, the prediction score, insights about the prediction score, and suggestions to improve the prediction score in.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Objects to Save the Computed Features and Prediction Results

Select the objects that you want to save the computed features, the prediction score, insights about the prediction score, and suggestions to improve the prediction score in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4754e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4754e57 ">To define response objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4754e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **Edit** for your use case, and then go to the Use Case Field Mappings section.
3. In the Primary Response Object field, select the object onto which the model is deployed.
    
    The primary response object contains the fields that you want to save the values in.
4. If you don’t want to save extracted features and prediction results in a standard object’s required fields, select a secondary object that contains the fields that you want to save these values in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note You can save extracted features and prediction results either to the primary response object or to the secondary response object, or both.
    
    - Saving extracted features and prediction results in only the primary response object updates the same record on which the model is deployed based on the defined field mapping.
    - Saving extracted features and prediction results in only the secondary response object creates a row for each prediction request.
5. Select a field from the primary response object to store the ID of the secondary response object record in.
    
    This field relates the secondary response object record to the primary response object record.