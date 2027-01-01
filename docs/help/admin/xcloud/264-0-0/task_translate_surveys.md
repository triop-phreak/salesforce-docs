---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a476de31d67eb691ddcb6571a3ff15b4d398fd576a7c473a3d5fbef8e80bd639
title: Translate Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_translate_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_translate_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f04be6febc6ab2c4d221e0f33555a6596be460b06f0c4953d1b1c95cf9f62085
description: Gather insight from your global audience by translating your surveys into other languages.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Translate Surveys

Gather insight from your global audience by translating your surveys into other languages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2766e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2766e73 ">To translate surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2766e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=platform.adding_and_editing_translated_languages.htm&amp;type=5&amp;language=en_US" target="_blank">Permissions to translate languages in
                    the Translation Workbench</a>
                </li>

                <li>Read permission for the Survey object</li>

                <li>Read AND Create permissions for the Asset object</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the record page for the survey that you want to translate, go to the Languages tab.
2. Next to the language, click **Translate**.
3. Enter translations for the survey name, pause message, custom button labels, survey questions, answer choices, thank you page messages, and URL button labels on the Thank You page. You can translate only the text provided by the survey creator and the static merge field text. Salesforce translates the remaining text in the languages that it fully supports.
    
    While translating survey questions, click ![Insert image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/rn_surveys_insert_image.png) to insert images.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Merge field content that’s inserted based on field values from Salesforce records can’t be translated.
4. When you’re done, save your work.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_tip.png)
    
    Tip When you make a copy of an already translated survey, the translations are also copied to the new survey.

Keep in mind these considerations when translating surveys.

- On the Languages tab, you can only see languages that are active in the Translation Workbench, and you can translate surveys only in languages to which you're assigned as a translator. If you aren't assigned as a translator to any language, Salesforce doesn't show the Languages tab.
- If the survey contains merge fields with associated record variables, participant record variables, or org variables, copy the merge fields to the translated question, thank you message or welcome message. The merge field automatically resolves when participants open the translated survey.
- If a previous question’s response is added to a question, the translated version of the previous question appears in a merge field in the current question. As a result, you have to copy the merge field that contains the previous question to the translated version of the current question. The merge field automatically resolves when participants view the current question.

- **[Survey Language for Participants](https://help.salesforce.com/s/articleView?id=xcloud.concept_participants_view_translated_surveys.htm&release=264.0.0&type=5)**  
    Understand how participants inside and outside your Salesforce org see and respond to translated surveys.
- **[Specify the Survey Language for External Participants](https://help.salesforce.com/s/articleView?id=xcloud.task_unauthenticated_language_choosen.htm&release=264.0.0&type=5)**  
    When participants outside your Salesforce org open a survey invitation, they select the language in which they want to view the survey. However, you can edit the survey invitation link for external participants to ensure that they view the survey in a particular language.