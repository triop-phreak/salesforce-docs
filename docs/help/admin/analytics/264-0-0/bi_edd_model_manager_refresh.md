---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c43fe2263a4f6f8e2f113d2628b2ebbc75e523e7a2be6640b180be4d993352c9
title: Configure Automatic Model Refresh for a Prediction Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2197ddb4cde071eb82583350c1510e8f6c4f9b6527ec4dcd502fff7b82e5f666
description: Use automatic refresh to schedule regular, unattended model updates on a weekly or monthly basis.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure Automatic Model Refresh for a Prediction Definition

Use automatic refresh to schedule regular, unattended model updates on a weekly or monthly basis.

Over time, a deployed model's performance can drift. The model becomes less accurate in predicting outcomes due to changes in the business environment, data, or requirements. To combat drift, refresh your model periodically.

1. [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5 "Manage a prediction definition and its associated models.") in Model Manager.
2. In the settings panel, click **Schedule** next to **Automated Model Refresh**, or click the **Model Refresh** subtab and then click **Schedule**.
    
    ![Model Manager page, showing the Enable Automatic Refresh button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_refresh.png)
3. Select **Automatically refresh model data** and configure the refresh schedule settings.
    
    ![Settings to schedule automatic refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_refresh_settings.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:80%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183876e97">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183876e100">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Models to Refresh</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">Select one or more models to refresh.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Refresh Frequency</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">Monthly or Weekly.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Day of the Week / Month</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">Day of the week or month, depending on the refresh frequency.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Start Time</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">Start time for the refresh job.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Use relative / calendar date</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">
                  <ul>
                    <li>Use calendar date to specify a specific day of the week or month.</li>

                    <li>Use relative date to specify a pattern, such as the first Monday of the
                      month.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Deployment Interruption Threshold</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">Specify a threshold for out of bounds values. Einstein does not deploy
                  automatically if the percentage of out of bounds values exceeds this
                  threshold.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e97 ">
                  <strong class="uicontrol">Re-score records after refresh</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183876e100 ">Enable to rescore records and write back predictions after refresh.</td>

              </tr>
            </tbody>
          </table>
4. Configure the recipients of refresh notification. Click **Edit Recipients**, add or update recipients in the subscribers list, and close the window when finished.
    
    ![Settings for notification recipients](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_refresh_recipients.png)
5. Click **Save**.
    
    ![Model Manager page, showing the scheduled time for the next refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_refresh_ready.png)
    
    After you schedule a refresh job, click the **Model Refresh** subtab to view status and edit settings.
    
    - To refresh the model on demand, click **Refresh Now** and click **Continue** to confirm that you want to run the refresh job.
    - To configure refresh job settings, click the dropdown and choose **Edit Refresh Sheetings**.
    - To disable a refresh job, click the dropdown and choose **Disable Automatic Refresh**.
    
    Whenever the refresh job completes, subscribed recipients receive an email notification, and the Model Refresh page displays the job history. In the following example, the refresh jobs did not run because the dataset was unchanged.
    
    ![The Model Refresh tab in Model Manager, showing the history of automatic refreshes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_refresh_history.png)