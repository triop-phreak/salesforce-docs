---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28027a5235f984359df0fe4ded5cc205dafe7d01de47b60e34386fea60a5d64f
title: Get Predictions With Bulk Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7992fb046cf0c1d53b0557243a6779e29d8d58f2609a52c9d00b182dffbf8b2b
description: You can score predictions on multiple records at a time. For example, use bulk scoring to refresh all prediction scores after you deploy an updated model. You can also run bulk scoring on historical data to see how well your model performs. With bulk scoring, you can score all records, a segment of the records, or records that have not reached the completed state.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Predictions With Bulk Scoring

You can score predictions on multiple records at a time. For example, use bulk scoring to refresh all prediction scores after you deploy an updated model. You can also run bulk scoring on historical data to see how well your model performs. With bulk scoring, you can score all records, a segment of the records, or records that have not reached the completed state.

To view a model:

1. [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5 "Manage a prediction definition and its associated models.") in Model Manager.
2. Click the **Scoring** tab.
    
    ![Model Manager Scoring tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_score.png)
3. Click **Enable**.
    
    ![Score Records window, showing the options for scoring data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_score_select.png)
4. Select the scope of the records you want to score.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165547e102">Column</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165547e105">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d165547e102 ">
                    <strong class="uicontrol">Score all <samp class="parmname">ObjectName</samp> records</strong>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165547e105 ">Score all records.</td>

                </tr>
                <tr class="">
                  <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d165547e102 ">
                    <strong class="uicontrol">Score any <samp class="parmname">ObjectName</samp> records that haven't reached a
                      terminal state</strong>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165547e105 ">Score any records that have not yet reached a terminal state.</td>

                </tr>
                <tr class="">
                  <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d165547e102 ">
                    <strong class="uicontrol">Score a subset of <samp class="parmname">ObjectName</samp>
                      records</strong>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165547e105 ">
                    <p>Select a subset of records (segment). Specify one or more filter
                      conditions for the records you want score.</p>
                    <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png" alt="Note"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                          <ul>
                            <li>Filter expressions are case-sensitive. The value you specify must be
                              an exact match. For example, "software" and "Software" are different
                              matches. If your data contains variations in capitalization, consider
                              cleansing your data during data prep to standardize patterns of
                              uppercase and lowercase characters. For instructions on preparing data
                              and data integration options, see <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_integration.htm&amp;release=264.0.0&amp;type=5" title="You can use CRM Analytics lenses and dashboards to analyze your data. To prepare the data for analysis and increase performance when processing large amounts of data, first load, clean, and transform the data into datasets.">Integrate and Prepare Data for Analysis</a>.</li>
                            <li>Einstein displays object fields to which you have access. If you don't see an
                              object field you expect, check the field-level security settings for your user
                              account to ensure that you have at least read access to that field in the Salesforce
                              object.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </td>

                </tr>
              </tbody>
            </table>
5. Click **Start Scoring**.
6. To verify that you want to proceed, click **Continue**.
    
    Model Manager creates a new scoring job and displays scoring progress. When finished, Model Manager displays the results of the scoring job.
    
     
    | Column | Description |
    | --- | --- |
    | **Created Date** | Date when the scoring job was created. |
    | **Created By** | User who created the scoring job. |
    | **Status** | Status of the scoring job. |
    | **Total Records Selected** | Number of records selected for scoring. |
    | **Scored Successfully** | Number of records that were scored successfully. |
    | **With Errors** | Number of records with scoring errors. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If the daily predictions limit is reached in your org, active scoring jobs are paused, then resumed the next day.
    
    To manage scoring jobs:
    
    - Click **Cancel** to cancel a scoring job in progress.
    - Click **Run Again** to run a scoring job again.
    - Click **Delete** to delete a scoring job.

#### See Also

- [Manage Prediction Definitions](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_prediction.htm&release=264.0.0&type=5 "Use the Model Manager to manage prediction definitions in your org.")