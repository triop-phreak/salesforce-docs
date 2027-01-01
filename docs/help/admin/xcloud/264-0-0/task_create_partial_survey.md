---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0244c690b6f5bc3636cdb6b3df1c9d747d8995edc4f8ce3b957678a41ef71a5
title: Capture Responses from Partially Completed Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_partial_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_partial_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b58d5497c67fdc09384da2fdeb0d2239b7df5ee9a861ec2cc359ec1204a2a9e
description: Participants sometimes exit before they complete the survey. Let participants pick up right where they left off by saving their in-progress work. The response status changes from Started to Partially Completed after the partial save window period, and the partial responses are stored in survey objects. Responses are saved when the participant clicks the Next button on a page. For surveys with auto-progress enabled, responses are saved up to the second-to-last page visited. Partial save isn't available for surveys with all questions on a single page.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Capture Responses from Partially Completed Surveys

Participants sometimes exit before they complete the survey. Let participants pick up right where they left off by saving their in-progress work. The response status changes from Started to Partially Completed after the partial save window period, and the partial responses are stored in survey objects. Responses are saved when the participant clicks the Next button on a page. For surveys with auto-progress enabled, responses are saved up to the second-to-last page visited. Partial save isn't available for surveys with all questions on a single page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, and Developer Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_feedback_management_starter.htm&amp;type=5&amp;language=en_US" target="_blank">Feedback Management - Starter</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_feedback_management_growth.htm&amp;type=5&amp;language=en_US" target="_blank">Feedback Management - Growth </a>licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14020e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14020e74 ">To capture responses from partially completed surveys </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14020e74 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;language=en_US" target="_blank"> Permissions to create surveys</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Surveys**.
2. Start a new survey.
3. Enter a name for the survey and then select a survey type.
4. Select **Save partially completed survey responses** after a specified time window and set a time window between 1 and 999 days.
5. Edit the welcome page, add questions, and include a thank-you message.
6. Save your work.
7. To see how the survey looks, click **Preview**.
8. To finish the survey so that you can send it to participants, click **Activate**.
9. To view responses for partially completed surveys, from the Related tab, click the dropdown next to a survey invitation, and select **View Responses**.

![Partial Survey Settings while creating a new survey.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_partial_survey_settings_999_days.png)

Partially completed survey responses aren't saved for survey invitations created before you enabled the setting. You can select or deselect the option to save partially completed surveys even after the survey has been activated. After you create the survey, you can update the partial survey settings from Default Settings in the Survey Builder.

![Partial Survey Settings in the Default Settings for a survey.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_default_setting_with_partial_survey_settings.png)

Partially completed survey responses are automatically saved for unauthenticated guest users. Guest users can’t resume a survey. Previously, responses were saved only for authenticated users.

Partial survey responses aren't the same as paused responses. Unlike partial responses, paused responses aren't stored in survey objects.