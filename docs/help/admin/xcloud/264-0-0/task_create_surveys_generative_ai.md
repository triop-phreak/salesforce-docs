---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dfb62afd84437944190711294909ee6438bf58ddf3bc6dd87f7867b964f7c5c
title: Create Standard Surveys With Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_surveys_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_surveys_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ff0f42eb66ee5568dc825a27199291b7b6258e21404b75a2adc1be367abd815
description: Generate surveys effortlessly using generative AI to gather feedback and insights from customers, employees, or other individuals.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Standard Surveys With Generative AI

Generate surveys effortlessly using generative AI to gather feedback and insights from customers, employees, or other individuals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Einstein for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

To use generative AI to create surveys, first [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

## Enable AI-Generated Surveys

Allow your users to create surveys automatically using Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22618e104">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22618e104 ">To enable AI-Generated Surveys:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22618e104 ">
                <ul>
                  <li>System Administrator profile</li>

                  <li>
                    <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_setup_sfm_profiles.htm&amp;type=5&amp;language=en_US" target="_blank">Assign User
                      Permissions</a>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Survey, and then select **Survey Settings**.
2. Enable **AI-Generated Surveys**.

## Define Configurations for AI-Generated Surveys

Select the settings to activate the preferences for creating surveys with Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22618e188">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22618e188 ">To define configurations for AI-Generated Surveys</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22618e188 ">
                <ul>
                  <li>Scoring Framework Admin</li>

                  <li>Manage Natural Language Process Results</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, search for and select **Industries AI Setup**.
2. Click **New Use Case Configuration**.
3. To create surveys using generative AI, select **AI-Generated Surveys** as the Configuration Type.
4. Enter a configuration label and a description.
5. Save the configuration.
6. Click **Set Up** and accept the terms of use.
7. From the dropdown, select **Agree**.
8. Save and activate the configuration.

## Create a Survey Using Generative AI

Create a survey to collect information and insights from participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22618e310">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22618e310 ">To create a standard survey using generative AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22618e310 ">
                <ul>
                  <li>
                    <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
                  </li>

                  <li>Scoring Framework User</li>

                  <li>Manage Natural Language Process Results</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Surveys**.
2. Click **New**.
3. Enter a name for the survey, and then select **Standard Survey** under AI-Generated Surveys. Acknowledge the disclaimer message for Einstein.
4. Select the survey type, the number of questions, and the primary metric for the survey.
5. Optionally, select the target industry and the target region for the survey.
6. Verify the details that you selected, and then click **Edit** to make any changes. If you edited the details, save your changes.
7. To generate survey questions, click **Generate Questions**.
8. Select the questions that you want in the survey, and then click **Add to Survey**. You can select individual questions or all questions simultaneously. You can also change the question type for each question.
9. To create new questions, click **Create New Questions**.
10. Finish creating the survey in the Survey Builder.

![Survey questions generated using generative AI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/gen_ai_surveys_create.png)

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [_Salesforce Help_: Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Standard Survey](https://help.salesforce.com/s/articleView?id=xcloud.task_create_survey.htm&type=5&language=en_US)