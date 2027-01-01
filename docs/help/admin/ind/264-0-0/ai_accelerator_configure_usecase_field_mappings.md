---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a650022dbda1132222278060d465c6cc00fd252187a2cec7c18b643bddbefa62
title: Save Computed Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_configure_usecase_field_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_configure_usecase_field_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735225b50408595470e0558e9b674f633df4608b271c170d2045791f1e59dfa8
description: Save features that are computed by the feature extractor in records. Identify and select the objects and object fields that you want to save the computed features in.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Save Computed Features

Save features that are computed by the feature extractor in records. Identify and select the objects and object fields that you want to save the computed features in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4010e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4010e54 ">To define settings for saving computed features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4010e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)

Note You can save only those features that are computed in real time or that are passed as rawData in the AI Accelerator Predictions API input. For information about, see [AI Accelerator Predictions API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_get_predictions.htm).

1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
2. Click **Edit** for your use case, and then go to the Use Case Field Mappings section.
3. To save the features computed by the feature extractor, select **Save features**.
4. To map the fields that currently store computed features to the fields of the response objects, go to the Feature Field Mappings area of the Use Case Field Mappings section.
5. Select a model that a feature extractor is configured for.
6. Select a computed feature.
7. Select the response object to save the computed feature in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note You can configure response objects in these combinations:
    
    - Only the primary response object.
    - Only the secondary response object.
    - Both the primary and secondary response objects.
8. Select a field of the response object to save the computed feature in.
9. To map fields for the other computed features that you want to save, click **Add Mapping**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_important.png)
    
    Important Map all the required fields of standard and custom objects. If all the required fields aren’t mapped, computed features and prediction results aren’t saved.
10. Save your changes.