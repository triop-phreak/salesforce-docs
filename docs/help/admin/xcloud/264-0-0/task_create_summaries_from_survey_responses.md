---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d8caaaa6c2fbf6f559a681cee6cda325d4f024ce0237193b4e38fa683b5fef5
title: Create Summaries from Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_summaries_from_survey_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_summaries_from_survey_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11289e9f1d26973af9b98cd60567f07a7de4710d6c5689556e436b300a584ce3
description: Generate summaries of survey responses using generative AI to gather feedback and valuable insights. Use data maps to automatically create or update records, or send custom notifications whenever a summary is generated.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Summaries from Survey Responses

Generate summaries of survey responses using generative AI to gather feedback and valuable insights. Use data maps to automatically create or update records, or send custom notifications whenever a summary is generated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Einstein for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

To use generative AI to create survey response summaries, first [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

## Enable AI-Generated Surveys

Allow your users to create survey response summaries automatically using Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8437e104">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e104 ">To enable AI-Generated Surveys:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e104 ">
                <p>System Administrator profile</p>
                <p>AND</p>
                <p style="margin-bottom:0;">
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_setup_sfm_profiles.htm&amp;type=5&amp;language=en_US" target="_blank">Assign User
                    Permissions</a>
                </p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Survey, and then select **Survey Settings**.
2. Turn on **AI-Generated Surveys**.

## Define Configurations for Survey Response Summaries

Select the settings to activate the preferences for creating survey response summaries with Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8437e188">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e188 ">To define configurations for survey response summaries:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e188 ">
                <p>Scoring Framework Admin</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Natural Language Process Results</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, search for and select **Industries AI Setup**.
2. Click **New Use Case Configuration**.
3. Select **Survey Response Summaries** as the Configuration Type.
4. Enter a configuration label and a description.
5. Save the configuration.
6. Click **Set Up** and accept the terms of use.
7. From the dropdown, select **Agree**.
8. Save and activate the configuration.

## Create Survey Response Summaries with Generative AI

Create summaries of survey responses to gather valuable insights from your target audience.

1. In the Survey Builder, click **Advanced Settings**, and then select **Survey Data Mapping**.
2. Click **Create Response Summary**.
3. Select the questions for which you want to create response summaries. You can select up to 10 questions.
    
    The question types that response summaries support are Long Text, Short Text, Net Promoter Score (NPS), Rating, Multiple Selection, Single Selection, and Picklist.
4. Select whether you want to create a long summary and a short summary.
    
    A long summary extends up to 4,000 characters, whereas a short summary is limited to 255 characters.
5. Select the condition type.
    
    | Option | What It Does |
    | --- | --- |
    | Every time | Creates a summary every time a response occurs. |
    | Based on conditions | Defines rules about when to create a summary. |
6. If you selected Based on conditions as the condition type, define the conditions.
    1. Select one of the values from the picklist.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col>
                    <col>
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8437e404">Option</th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8437e407">When It Applies</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e404 ">All conditions are met</td>

                      <td data-label="When It Applies" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e407 ">
                        <p style="margin-bottom:0;">All the conditions must be met</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e404 ">Any condition is met</td>

                      <td data-label="When It Applies" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e407 ">
                        <p style="margin-bottom:0;">Any one condition must be met</p>
                      </td>

                    </tr>
                  </tbody>
                </table>
    2. Select a logic type.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col>
                    <col>
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8437e460">Option</th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8437e463">What It Defines</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Response to Question</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">
                        <p style="margin-bottom:0;">The condition based on responses to questions in the survey</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Response Field</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">The condition based on the value of the response field</td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Invitation Field</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">The condition based on the value of the invitation field</td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Associated Record</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">
                        <p style="margin-bottom:0;">The condition based on the value of the related object merge field</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Participant Record</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">
                        <p style="margin-bottom:0;">The condition based on the value of the participant object merge field</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Custom Variable</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">
                        <p style="margin-bottom:0;">The condition based on the value of the custom variable merge field</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e460 ">Org Variable</td>

                      <td data-label="What It Defines" class="slds-cell-wrap" style="vertical-align:top;" headers="d8437e463 ">
                        <p style="margin-bottom:0;">The condition based on the value of the org variable merge field</p>
                      </td>

                    </tr>
                  </tbody>
                </table>
    3. Select a question, response field, invitation field, field, or variable based on the logic type that you selected.
    4. Select an operator.
    5. Select a response or enter a value that validates the condition. The values of merge fields appear as API names. For example, the value of an owner name field appears as OwnerId.
    6. To define more conditions, click **Add Condition**.
7. Save the mapping and the survey.
    
    You can create a data map and use response summaries to define the fields and values of the target object.

![A survey data map configured to create response summaries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_response_summaries.png)

![A survey data map configured with response summary data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_summary_data_map.png)

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [_Salesforce Help_: Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)