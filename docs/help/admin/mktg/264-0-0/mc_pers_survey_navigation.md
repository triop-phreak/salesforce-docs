---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dd5ce58242c20f3af914803da4c9573a7ee7dca0e0a415798400ffb36cd3ecf
title: Change Survey Navigation Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_survey_navigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_navigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d3fa849f3dd67c97018243b8581a0b8bb5ee43e4db25c587714121d3981ca65
description: You can control how survey navigation buttons appear and behave. You can also change how the survey behaves when respondents click a navigation button.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Change Survey Navigation Behavior

You can control how survey navigation buttons appear and behave. You can also change how the survey behaves when respondents click a navigation button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88454e54">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88454e54 ">To create a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88454e54 ">A role with Configure Dataset and Campaign View or higher
              permissions</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88454e54 ">To edit a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88454e54 ">A role with Configure Dataset and Campaign View or higher
              permissions</td>

          </tr>
        </tbody>
      </table>

1. Create or edit a survey.
2. Click **Setup**.
3. In the Navigation section, select the options to control survey navigation and behavior.
4. To edit survey navigation button text, enter button text for:
    
     
    | Item | Description |
    | --- | --- |
    | **Page previous button text** | The default text is “Previous.” |
    | **Page next button text** | The default text is “Next.” |
    | **Complete button text** | The default text is “Complete.” |
    | **Start button text** | (The default text for this button is “Start.”) |
5. Select additional navigation options as needed:
    
     
    | Item | Description |
    | --- | --- |
    | **Show navigation buttons** | To show navigation buttons. |
    | **Show previous button** | To allow survey respondent to return to a previous page, select this checkbox; to remove the previous button, deselect this checkbox. |
    | **The first page in the survey is a started page** | To show a welcome page as the start page instead of the first survey question, select this checkbox. A developer can provide configurable options for the start page in the web campaign template. For more information, see the developer documentation for [Web Surveys](https://developer.salesforce.com/docs/marketing/personalization/guide/web-surveys.html). |
    | **Show the completed page at the end (completedHtml)** | To show the completion page at the end of the survey, select this checkbox. A developer can provide configurable options for the completed page in the web campaign template. For more information, see [Web Surveys](https://developer.salesforce.com/docs/marketing/personalization/guide/web-surveys.html). |
    | **On answering all questions, go to the next page automatically** | Proceed to the next page automatically when all questions are answered. |
    | **Show progress bar** | To add a progress bar for surveys with multiple pages, select either **top** or **bottom** of the survey as the progress bar location. |
    | **Show all elements on one page** | If your survey has multiple pages, this option shows all questions (elements) on a single page. |
6. Save your survey.

#### See Also

- [_Developer Documentation_: Web Surveys](https://developer.salesforce.com/docs/marketing/personalization/guide/web-surveys.html)