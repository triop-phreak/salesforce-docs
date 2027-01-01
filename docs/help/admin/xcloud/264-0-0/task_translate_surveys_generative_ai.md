---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7298750b37c3299773b2f69e5596322f662cb014fb7618b69d6a459b97686e7
title: Translate Surveys With Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_translate_surveys_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_translate_surveys_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f8768414db783c48571bf2f0e7963f3c49a09e86f83b147aa5abd61dbaefed9
description: Unlock insights from a global audience by using generative AI to translate surveys into different languages.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Translate Surveys With Generative AI

Unlock insights from a global audience by using generative AI to translate surveys into different languages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Einstein for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

To use generative AI to translate surveys, first [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

## Enable AI-Generated Surveys

Allow your users to translate surveys using Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12536e104">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12536e104 ">To enable AI-Generated Surveys:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12536e104 ">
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

## Define Configurations for AI-Translated Surveys

Select the settings to activate the preferences for translating surveys with Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12536e188">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12536e188 ">To define configurations for AI-Translated Surveys</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12536e188 ">
                <ul>
                  <li>Scoring Framework Admin</li>

                  <li>Manage Natural Language Process Results</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, search for and select **Industries AI Setup** in the Quick Find box.
2. Click **New Use Case Configuration**.
3. To translate surveys using generative AI, select **Translation AI** as the Configuration Type.
4. Enter a configuration label and a description.
5. Save the configuration.
6. Click **Set Up** and accept the terms of use.
7. From the dropdown, select **Agree**.
8. Save and activate the configuration.

## Translate a Survey Using Generative AI

Translate surveys into different languages using generative AI, ensuring broader accessibility among diverse audiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12536e310">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12536e310 ">To translate a survey using generative AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12536e310 ">
                <ul>
                  <li>
                    <a href="https://help.salesforce.com/s/articleView?id=platform.adding_and_editing_translated_languages.htm&amp;type=5&amp;language=en_US" target="_blank">Permissions to translate languages in
                      the Translation Workbench</a>
                  </li>

                  <li>Read permission for the Survey object</li>

                  <li>Scoring Framework User</li>

                  <li>Manage Natural Language Process Results</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

1. On the record page for the activated survey that you want to translate, click the **Languages** tab.
2. Next to your chosen language, click **Translate**. Acknowledge the disclaimer message for Einstein.
3. To translate the text of an individual field, click ![Translate text icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_gen_ai_translate_icon.png) next to the field. To translate all texts simultaneously, click **Translate Page**. You can edit the translated text if you want.
4. Translate the survey name, pause message, survey questions, answer choices, and thank you page messages. You can translate only the text provided by the survey creator and the static merge field text.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)
    
    Important Merge field content that’s inserted based on field values from Salesforce records can’t be translated.
5. Save your work.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [_Salesforce Help_: Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)