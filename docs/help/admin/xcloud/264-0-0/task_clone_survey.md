---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4744e07815c585dd24d1739123f1052068905b84f70cd3cfbe0f2299351be35d
title: Create a Survey from a Copy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_clone_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_clone_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 568a07a878b6c57bb2a62b658e844e6dec823814868f0f8a3e48b063ff9799db
description: Make a copy of a survey to duplicate its questions and logic. When you copy a survey, it’s not related to the original survey record. The copied survey becomes a new survey record.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Survey from a Copy

Make a copy of a survey to duplicate its questions and logic. When you copy a survey, it’s not related to the original survey record. The copied survey becomes a new survey record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6463e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6463e73 ">To copy a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6463e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Surveys tab, click **![The dropdown menu icon on the surveys list view page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_list_page_dropdown_menu_icon.png)** for the survey record that you want to copy, and select **Open Latest Version**.
2. If prompted, click **Open**.
3. Click **![Dropdown menu in the Survey Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_builder_menu.png)**, and then select **Make a Copy**.
4. Enter a name for your new survey.
5. To use the new survey as a template, select **Create survey as a template**.
    
    Surveys templates are automatically shared with Read access for all the users in your Salesforce org.
6. Make the required changes to the survey and save it.
7. To finish the survey so that you can send it, click **Activate**.

If you copy a survey that's translated in one or more languages, the translations are copied over to the new survey.