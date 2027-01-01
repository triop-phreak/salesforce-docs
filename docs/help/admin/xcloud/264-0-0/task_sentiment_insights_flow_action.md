---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e020e49b22ae2ad8574f03b81488569681b46a93f13dea775bfbb7e6c4644001
title: Use a Flow Action to Get Sentiment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_sentiment_insights_flow_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_sentiment_insights_flow_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6766faab24083ba011712358be50309cc22b08381f0cc12503d9786b1bb186ce
description: Use the Perform Survey Sentiment Analysis action in Flows to trigger the Amazon Comprehend API. The Amazon Comprehend API uses your survey data map to process survey responses, and creates or updates AI Sentiment Result records with insights about the sentiment of the responses.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Use a Flow Action to Get Sentiment Insights

Use the Perform Survey Sentiment Analysis action in Flows to trigger the Amazon Comprehend API. The Amazon Comprehend API uses your survey data map to process survey responses, and creates or updates AI Sentiment Result records with insights about the sentiment of the responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses, and the Sentiment Insights license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25471e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25471e73 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25471e73 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select a flow type, and then click **Create**.
4. Select a layout.
5. Add the **Action** element.
6. From the Category section, select **Surveys**.
7. Search and select the **Perform Survey Sentiment Analysis** action.
8. Provide a name, API name, and description for the action.
9. Specify the input values and click **Done**.
10. Save your changes, and then activate the flow.