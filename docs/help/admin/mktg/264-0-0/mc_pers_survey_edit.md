---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3593597d651e34ee51ce0dc796a6e69913b253d533be75a05b17fa8da7a9168a
title: Edit a Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_survey_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3eb00d7350eb180a7c42ef510894c92d03a161111b37130209d88481977a4941
description: You can edit a survey to add questions, change answers, and make configuration and layout changes.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Edit a Survey

You can edit a survey to add questions, change answers, and make configuration and layout changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13744e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13744e54 ">To edit a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13744e54 ">A role with Configure Dataset and Campaign View permissions</td>

          </tr>
        </tbody>
      </table>

1. Select **Surveys** from the main navigation.
2. In the survey folder, select the survey you want to edit.
3. To edit the entire survey, in the question header, click the pencil icon and make your changes.
    1. Edit the question name in the **Question** field.
    2. Edit answers in the **Answers** section.
    3. Enter each answer choice in the **Label** field, which displays to respondents. The **Value** field is captured as a survey attribute on the user profile and doesn’t display to respondents.
    4. To copy answers from another source, toggle from **Form Entry** to **Fast Entry**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
        
        Note For **Fast Entry**, use a pipe-delimited format for question **Values** and **Labels**.
    5. To add more answers, click **Add New.**
    6. To add an "Other" answer option with space for additional detail to Checkbox, Radiogroup, or Dropdown questions, expand the **Answers** section and select the **Has other item** checkbox.
    7. Click **OK** and save your changes.