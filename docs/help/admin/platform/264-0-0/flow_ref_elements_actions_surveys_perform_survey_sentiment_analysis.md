---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3db853c88248fcb88fbae2f02a8ae3366265a23030e853f6e70ff1bbd183bd44
title: Perform Survey Sentiment Analysis Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_surveys_perform_survey_sentiment_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_surveys_perform_survey_sentiment_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 785502520c8cb25bfa48f4ad3f8b9d206a434a0dcff237bed58c7fccf13c3df8
description: Get insights into the sentiments that underlie survey responses.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Perform Survey Sentiment Analysis Action

Get insights into the sentiments that underlie survey responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Sentiment, and select **Perform Survey Sentiment Analysis**. Or, in the left navigation, click **Survey**, enter Sentiment in the Action field, and select **Perform Survey Sentiment Analysis**. Define the name of the action and the survey recipients.

To access this action from the API, use the name `performSurveySentimentAnalysis`.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102881e92">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102881e95">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e92 ">
              <strong class="uicontrol">End Date</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e95 ">Required. The date until when participant responses are processed to get sentiment
              insights.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e92 ">
              <strong class="uicontrol">Operation</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e95 ">
              <p>Required. The action performed on the AI Sentiment Result records.</p>
              <ul>
                <li><strong class="uicontrol">Create</strong>: Use the create operation when sentiment
                  analysis is yet to be done on survey responses and there are no associated AI
                  Sentiment Result records, or to analyze the sentiment again. After the
                  processing is completed, AI Sentiment Result records are created with the
                  sentiment of the survey responses and with the Submitted status.</li>

                <li><strong class="uicontrol">Update</strong>: Use the update operation to bulk process survey
                  responses that have associated AI Sentiment Result records in Draft status.
                  After the processing is completed, the AI Sentiment Result records are updated
                  with the sentiment of the survey responses and their status is changed to
                  Submitted.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e92 ">
              <strong class="uicontrol">Question IDs</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e95 ">Required. The IDs of the questions for whose responses you want to get sentiment
              insights.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e92 ">
              <strong class="uicontrol">Start Date</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e95 ">Required. The date from when participant responses are processed to get sentiment
              insights.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e92 ">
              <strong class="uicontrol">Survey ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102881e95 ">Required. The ID of the survey containing the questions for whose responses you want
              to get sentiment insights.</td>

          </tr>
        </tbody>
      </table>

## Usage

At run time, the AI Sentiment Result record isn’t created until the interview’s transaction is completed. After the transactions are completed, AI Sentiment Result records are created with Completed status.