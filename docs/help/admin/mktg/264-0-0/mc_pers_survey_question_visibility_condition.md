---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a46b8a3ab9747b610d5215c099ebc52a82d508d5c6c1392eb24bb995d9006535
title: Add Question Visibility Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_survey_question_visibility_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_question_visibility_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d032478145b94ccc15559a8c84b750484d932c17c7327a22c50e8a95b0bbab95
description: All survey questions are visible to all visitors who qualify to see the survey campaign. You can use the visibility setting to make a question invisible or apply visibility conditions. Visibility conditions always take priority over the visibility setting. With visibility conditions, you can make questions appear only if respondents answer in a certain way. For example, only show a follow-up question if the respondent gave a specific answer to the initial question.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add Question Visibility Conditions

All survey questions are visible to all visitors who qualify to see the survey campaign. You can use the visibility setting to make a question invisible or apply visibility conditions. Visibility conditions always take priority over the visibility setting. With visibility conditions, you can make questions appear only if respondents answer in a certain way. For example, only show a follow-up question if the respondent gave a specific answer to the initial question.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21131e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21131e54 ">To edit or create surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21131e54 ">A role with Configure Dataset and Campaign View or higher permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Surveys.**
2. Create or edit a survey.
3. On the Survey Designer tab, click the pencil icon for the question.
4. To make a question invisible, deselect **Is visible ?**, and then click **OK**.
5. To make a question invisible when a condition is met, from the **Visible If** dropdown:
    1. Click **Select question** and choose the question.
    2. Select the conditions and enter a value.
    3. Click **ADD**.
    4. Repeat the process to add more conditions.
    5. Click **OK**.
6. To confirm the survey is configured correctly and the question is no longer visible, select the **Test Survey** tab. You can enter responses to each survey question.
7. To make additional changes, click the **Survey Designer** tab.
8. To hide question text only, click the eye icon. Respondents only see answer options. To show the hidden question text, click the blank space where the icon was.