---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde5221b37c9d45fc418533046131481753691c1493a775e6cb7130f4f26c32f
title: Add Pages to a Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_survey_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c54145e3ed768dd6307ee595bf73320621fe6eaab5ef28c813191c645165d4db
description: You can add pages to a survey.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add Pages to a Survey

You can add pages to a survey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34596e54">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34596e54 ">To edit a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34596e54 ">A role with Configure Dataset and Campaign View permissions</td>

          </tr>
        </tbody>
      </table>

1. Select **Surveys** from the main navigation.
2. In the survey folder, select the survey you want to edit.
3. Click **\+ Page.**
4. Drag questions from the **Toolbox** to the canvas.
5. If you have existing questions you want to move to a different page, click the diskette icon, which saves the question to the Toolbox. You can then drag it to the canvas.
6. To change the page order, drag the page buttons.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can’t drag questions directly between pages, but you can save a question to the Toolbox to reuse it by clicking the diskette icon.
7. To change a page name or title, click the page button and then click **Edit**.
    1. Page name: enter a new name in the **Question** field. This name only appears in the Survey Designer.
    2. Page title: Enter a new name in the **Title** field. This name appears to respondents as a header on the page.
    3. Click **OK**.
8. To change order of questions on the page from the default order, click the page button and then click **Edit**:
    - **Default**— Keep the existing order of questions.
    - **Initial**—order questions in the way they were added in the survey editor.
    - **Random**—Randomly change the order of questions each time the survey loads.
9. To add page visibility conditions, click the page button and then click **Edit**.
    1. To make the page invisible to all respondents, uncheck **Is visible?**.
    2. To add visibility conditions, expand the Visible If section and add visibility expressions. For more information, see [Add Question Visibility Conditions](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_question_visibility_condition.htm&release=264.0.0&type=5 "All survey questions are visible to all visitors who qualify to see the survey campaign. You can use the visibility setting to make a question invisible or apply visibility conditions. Visibility conditions always take priority over the visibility setting. With visibility conditions, you can make questions appear only if respondents answer in a certain way. For example, only show a follow-up question if the respondent gave a specific answer to the initial question.").
    3. Click **OK**.
10. To delete the page, click the trash can icon.
11. To adjust when survey responses are sent to Personalization, click **Setup.**
    1. To send survey results to Personalization after each page is complete, select this checkbox, in the General section select **Send survey results on page next**
    2. To send survey results to Personalization at completion of the survey, uncheck **Send survey results on page next**.
12. Save your changes.