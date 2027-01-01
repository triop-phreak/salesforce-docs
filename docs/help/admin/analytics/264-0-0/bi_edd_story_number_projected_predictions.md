---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36e8c049294c7717c881b0319d17f2b7068d6a8931b8782394ef0072ad89f114
title: Configure Projected Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_number_projected_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_number_projected_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96aa7308d6f2079830d2ca7920ae91f8ef9ffb0129428f68b296658f12654a66
description: Einstein Discovery allows you to provide trending data for numeric variables that factor into your predictions to make them more accurate. For example, you predict opportunity win/loss based on expected price fluctuations for raw materials. To factor price into your predicted outcome, use the Projected Predictions transformation and provide a dataset that projects the expected price for raw materials on the close date.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure Projected Predictions

Einstein Discovery allows you to provide trending data for numeric variables that factor into your predictions to make them more accurate. For example, you predict opportunity win/loss based on expected price fluctuations for raw materials. To factor price into your predicted outcome, use the Projected Predictions transformation and provide a dataset that projects the expected price for raw materials on the close date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139707e30">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139707e30 ">To configure number fields in a model:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139707e30 ">Create
                and Update Einstein Discovery Models</td>
            </tr>
          </tbody>
        </table>

1. In Model Setup, select a number variable, and click the **Settings** tab in the right panel.
2. Click the **Transform** dropdown menu and select **Projected Predictions**.
    
    ![Configure projected predictions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_number_projected_predictions.png)
3. Select the dataset that contains the trend data.
    
    ![Select the dataset for projected predictions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_number_projected_predictions_dataset.png)
4. Configure the projected prediction settings.
    
    ![Select the dataset for projected predictions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_number_projected_predictions_settings.png)
    
     
    | Setting | Description |
    | --- | --- |
    | **Unique Identifier Column** | Select the unique identifier column in the trend dataset. |
    | **Variable Column** | Select the column in the trend dataset that maps to the selected variable in the model. |
    | **Time Interval Column** | Select the column in the trend dataset that represents the time interval. |
    | **Time Interval** | Select the time interval. |
    | **Number of Intervals to Project Ahead** | Select the number of time intervals to project ahead. |
    | **Seasonality** | Select the seasonality: **Auto** (default), **None**, or a number. |