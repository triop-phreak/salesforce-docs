---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e051240ea2f839a58ef016c3e187a455711bea0d9c8cf772eff0fcca93f2667
title: Use the Perform Survey Sentiment Analysis Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_sentiment_insights_perform_survey_sentiment_analysis_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_sentiment_insights_perform_survey_sentiment_analysis_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9105dcfc8c38616dc6d001553782e8e116c6983716d48d1b3e02ed90a67809c
description: Use the Perform Survey Sentiment Analysis Flow template to understand the sentiment underlying the responses to text-based survey questions for all the survey version records in your org.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Use the Perform Survey Sentiment Analysis Flow Template

Use the Perform Survey Sentiment Analysis Flow template to understand the sentiment underlying the responses to text-based survey questions for all the survey version records in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses, and the Sentiment Insights license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18307e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18307e73 ">To use the template flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18307e73 "> System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select a flow type, and then click **Create**.
4. Select a layout.
5. Add the **Subflow** element.
6. Search and select the **Perform Survey Sentiment Analysis** flow.
7. Provide a name, API name, and description for the subflow.
8. Turn on the toggle to include input values and provide the values.
    1. For End Date, select the date until when participant responses are processed to get sentiment insights.
    2. For Operation Type, select the action performed on the AI Sentiment Result records.
        - Use the create operation when sentiment analysis is yet to be done on survey responses and there are no associated AI Sentiment Result records, or to analyze the sentiment again. After the processing is completed, AI Sentiment Result records are created with the sentiment of the survey responses and with the Submitted status.
        - Use the update operation to bulk process survey responses that have associated AI Sentiment Result records in Draft status. After the processing is completed, the AI Sentiment Result records are updated with the sentiment of the survey responses and their status is changed to Submitted.
    3. For Start Date, select the date from when participant responses are processed to get sentiment insights.
    4. For Survey ID, provide the IDs of the survey containing questions for whose responses you want to get sentiment insights.
9. Click **Done**.
10. Save and activate the flow.

The flow uses the Perform Survey Sentiment Analysis action to call the Amazon Comprehend API, which analyzes survey responses and creates or updates AI Sentiment Result records with insights about the sentiment of the responses.