---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54b29973274d792b1085d09c8fecb7252c94c03a0d8e51b84021ded2660818d0
title: Use the Perform Survey Sentiment Analysis for User-Selected Question Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_sentiment_insights_perform_survey_sentiment_analysis_for_user_selected_question_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_sentiment_insights_perform_survey_sentiment_analysis_for_user_selected_question_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2d4cc1914bb1cbbcb5ab2e720d61c2f99f07f805e8c6b2e70db5f43301546b
description: Use the Perform Survey Sentiment Analysis for User-Selected Question Flow template to understand the sentiment underlying the responses to text-based survey questions for all surveys that meet the specified criteria.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Use the Perform Survey Sentiment Analysis for User-Selected Question Flow Template

Use the Perform Survey Sentiment Analysis for User-Selected Question Flow template to understand the sentiment underlying the responses to text-based survey questions for all surveys that meet the specified criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses, and the Sentiment Insights license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12957e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12957e73 ">To use the template flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12957e73 "> System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the Perform Survey Sentiment Analysis for User-Selected Question template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note This Flow template is a Screen Flow.
3. In the Specify Survey Criteria Screen element, specify the criteria for the surveys for which you want to get sentiment insights.
    
    1. Specify the survey containing the questions for whose responses you want to get sentiment insights.
    2. Specify the action performed on the AI Sentiment Result records.
        - Use the create operation when sentiment analysis is yet to be done on survey responses and there are no associated AI Sentiment Result records, or to analyze the sentiment again. After the processing is completed, AI Sentiment Result records are created with the sentiment of the survey responses and with the Submitted status.
        - Use the update operation to bulk process survey responses that have associated AI Sentiment Result records in Draft status. After the processing is completed, the AI Sentiment Result records are updated with the sentiment of the survey responses and their status is changed to Submitted.
    3. Select the start and end dates of the participant responses for which you want to get sentiment insights.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note The flow gets survey version records of all the surveys that meet the criteria.
4. In the Select questions Criteria Screen element, select the survey questions for whose responses you want to get sentiment insights.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note The selected questions are queued for processing.
5. In the Confirm Analysis Screen element, confirm the list of survey questions, and submit them for processing to get sentiment insights.
6. To save it as a new flow, click **Save As**.
7. Activate and use the flow.

The flow uses the Perform Survey Sentiment Analysis action to call the Amazon Comprehend API, which analyzes survey responses and creates or updates AI Sentiment Result records with insights about the sentiment of the responses.

The user running the flow is notified when the sentiment analysis is completed or if it fails.