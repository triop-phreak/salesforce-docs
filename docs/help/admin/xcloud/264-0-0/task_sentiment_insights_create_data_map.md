---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0174f82d363400bdb632dd29fa88bf982ccaabd100aaa04a947c4d6ea77395d8
title: Create Survey Data Maps for Sentiment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_sentiment_insights_create_data_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_sentiment_insights_create_data_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39f4d2bd22255559a6fa2f4b3c621c38c000d07cb5090193d000cfe6068fd363
description: Create a data map to use to analyze the sentiment of survey responses.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Survey Data Maps for Sentiment Insights

Create a data map to use to analyze the sentiment of survey responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses, and the Sentiment Insights license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4782e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4782e73 ">To create or update data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4782e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Create and send survey permissions</a>
                </li>

                <li>Read and Create permission for the objects whose records the data map creates or
                  updates</li>

                <li>Read and Create permission for fields that the data map creates or updates</li>

                <li>Read permission for records with mapped ID</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4782e73 ">To view data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4782e73 ">Read permission for the Survey object</td>

          </tr>
        </tbody>
      </table>

1. Open the survey whose responses you want to analyze for sentiment insights.
2. In the Survey Builder, click **Advanced Settings**, and then select **Survey Data Mapping**.
3. Click **New Mapping**.
4. Name the mapping.
5. Select how you want to process responses.
    - To process survey responses in real time, select **Create record**.
    - To process survey responses in bulk at a later time, select **Update record**.
6. For Target Object, select **AI Sentiment Result**.
7. Select the Condition Type.
    1. To always create records from responses, select **Every time**.
    2. To define rules that determine when to create records, select **Based on conditions**, and then define the conditions.
8. Specify values for the predefined AI Sentiment Result fields.
    1. For Name, enter a name for the AI Sentiment Result record.
    2. For Service Type, select **Amazon Comprehend DetectSentiment**.
    3. For Source Text Field, select **Response Value** .
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note The value in the Source Text Field is analyzed for its sentiment. Selecting Response Value ensures that participants’ responses to text questions are analyzed.
    4. For Source Text Language, select the language in which participants respond to the survey.
        - If all the participants can respond to the survey in a single language, select that language as the value.
        - If participants can respond to the survey in multiple languages, select the language of the related survey responses. To do so, for Information Type, select **Response Fields**, and for Value, select **Language**.
9. Specify the field and value for the AI Sentiment Result object’s Source Object ID.
    1. Click **Add Row**.
    2. For Target Object Field, select **Source Object ID**.
    3. Select the text question whose responses you want to analyze.
10. Specify the field and value for the AI Sentiment Result’s Status.
    1. Click **Add Row**.
    2. For Target Object Field, select **Status**.
    3. To process survey responses in real time, select **Submitted** as the target object field’s value. To process survey responses in bulk at a later time, select **Draft**.
11. Save the mapping and the survey.

Use the Flow action or a template to process survey responses.