---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7444e7ae1116810f6e380ad6e879bf4fe6db237c7d5cbec2e19edd1fe433e4d8
title: Group Survey Questions Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_survey_question_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_question_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc0da9c4c6c88ecc9fd2587485872cab9651cdb3c3cef3ad92be561b7ac3a751
description: You can group survey questions together into sections and add visibility rules to each section by creating a panel. For example, you can group similar questions together and title the panel so the respondent understands how they’re related.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Group Survey Questions Together

You can group survey questions together into sections and add visibility rules to each section by creating a panel. For example, you can group similar questions together and title the panel so the respondent understands how they’re related.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46840e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46840e54 ">To create, edit, clone, or delete surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46840e54 ">A role with Configure Dataset and Campaign View or higher permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Surveys.**
2. Create or edit a survey.
3. From the Toolbox, drag a **Panel** to the survey canvas.
4. Drag questions to the panel on the canvas.
5. Enter a title for the panel.
6. Add visibility conditions. For more information, see [Add Question Visibility Conditions](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_question_visibility_condition.htm&release=264.0.0&type=5 "All survey questions are visible to all visitors who qualify to see the survey campaign. You can use the visibility setting to make a question invisible or apply visibility conditions. Visibility conditions always take priority over the visibility setting. With visibility conditions, you can make questions appear only if respondents answer in a certain way. For example, only show a follow-up question if the respondent gave a specific answer to the initial question.").
7. Save your changes.