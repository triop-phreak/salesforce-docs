---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abd2b91384d44249888c179a4b1a8cb28f80164c0c83b52b50833f18af6331b9
title: Start Model Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_open.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_open.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a7d92e5426a70f76a01ed7332bf9b45f30b5d729e24ed9b54d38de237d5cf8c
description: Launch Model Manager from the Analytics panel in CRM Analytics Studio.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Start Model Manager

Launch Model Manager from the Analytics panel in CRM Analytics Studio.

1. In the Analytics panel, click the **Model Manager** tab.
2. Review the statistics that summarize all deployed predictions definitions within your org.
    
    ![Model Manager page, showing summary statistics for deployed predictions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_open_summary.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207517e61">Column</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207517e64">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e61 ">
                  <strong class="uicontrol">Active/Total Models</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e64 ">
                  <ul>
                    <li>Total number of deployed models that are active within the org. An active
                      model is a valid model that can be used to get predictions.</li>

                    <li>Total number of deployed models (active + inactive) within the org. A
                      model becomes inactive manually (see <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_deactivate.htm&amp;release=264.0.0&amp;type=5" title="Deployed models are enabled by default. You can disable a model if you want to hide it from Salesforce but still keep it for future use. A disabled model no longer provides scores to Salesforce objects. You can later enable it as needed.">Enable or Disable a Model</a>) or if an internal error occurred during model
                      deployment.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e61 ">
                  <strong class="uicontrol">Total Predictions</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e64 ">Total number of predictions made within the org. Applies only to models
                  that use automated prediction fields. The chart shows the daily number of
                  predictions made within the past ten days.</td>

              </tr>
            </tbody>
          </table>
3. Scroll the list of prediction definitions. Each row represents a prediction definition that contains one or more models.
    
    ![Model Manager page, showing list of prediction definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_open_predictions.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207517e144">Column</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d207517e147">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Prediction Definition</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Name of the prediction definition.</td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Goal</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Outcome variable for the prediction definition, and whether to minimize or
                  maximize the outcome.</td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Active Models</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Number of active models associated with the prediction definition.</td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Type</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">
                  <ul>
                    <li><strong class="uicontrol">Regression</strong> predictions are associated with number
                      fields (numeric use cases).</li>

                    <li><strong class="uicontrol">Binary Classification</strong> predictions are associated
                      with text fields (classification use cases) with two possible outcomes.</li>

                    <li><strong class="uicontrol">Multi-class Classification</strong> predictions are
                      associated with text fields with 3–10 possible outcomes.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Object</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Salesforce object associated with the prediction definition.</td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Alerts</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Number of data alerts associated with the prediction definition.</td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Data Refresh</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Indicates whether scheduled automatic refresh is enabled for the prediction
                  definition.</td>

              </tr>
              <tr class="">
                <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e144 ">
                  <strong class="uicontrol">Last Update</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d207517e147 ">Timestamp of the last update to the prediction definition.</td>

              </tr>
            </tbody>
          </table>