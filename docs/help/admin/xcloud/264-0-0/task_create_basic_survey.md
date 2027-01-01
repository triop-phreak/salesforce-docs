---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f53d35536ab8c7b6615f3d77b852e44e123c48f6a104cc44413f72eabc740c0a
title: Create a Basic Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_basic_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_basic_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00ea85f879603c862fc59122767038e50f7ae200e61cfa44f81b49956b6bec8f
description: Create a basic survey that you can use to embed in a custom app or on an external website.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Basic Survey

Create a basic survey that you can use to embed in a custom app or on an external website.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13445e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13445e73 ">To create a basic survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13445e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Keep in mind these limitations about basic surveys.

- You can only add like or dislike, long text, multiple selection, NPS, rating, short text, and single selection questions.
- You can’t use display logic to show questions based on responses to other questions on the page.

1. From the App Launcher, find and select **Surveys**.
2. Click **New**.
3. Enter a name for the survey and then select **Basic Survey**.
4. To use the survey as a template, select **Create survey as a template**.
    
    Survey templates are automatically shared with Read access for all users in your Salesforce org.
5. To add a question to the page, click **Add Question**.
    
    To reorder questions on a survey page, click ![reorder questions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/reorder_question.png) above the rich text editor of the questions.
6. To change the question’s properties, click ![A screenshot of the question properties menu, shown as a gear icon with a dropdown arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/question_properties_icon.png).
7. Edit the survey’s Thank You page.
8. To pause working on the survey and continue working on it later, click **Save**.
9. To see how the survey looks while you're working on it, click **Preview**.
10. To activate the survey so that you can send it, click **Activate**.

Now that you've created a basic survey, you can embed it on a custom app or publish it on an external website by using the Survey Response Connect API (Surveys Business APIs).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)

Important Only basic surveys support the Survey Response Connect API.