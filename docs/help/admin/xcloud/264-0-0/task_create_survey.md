---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 123f70fc09c9996fed3e2340af1b6b0d568cf204303960a75b7f2db729c546d6
title: Create a Standard Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff392778ac7e28118f2a5dd8d72a73af925c307e0741b4fec56e44cbf02a55f4
description: Create a standard survey to collect data from customers, employees, or other people whose feedback you need.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Standard Survey

Create a standard survey to collect data from customers, employees, or other people whose feedback you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1966e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1966e73 ">To create a standard survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1966e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Surveys**.
2. Click **New**.
3. Enter a name for the survey and then select **Standard Survey**.
4. To use the survey as a template, select **Create survey as a template**.
    
    Survey templates are automatically shared with Read access for all users in your Salesforce org.
5. Edit the survey’s Welcome page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note If you want the survey to open on a question page, disable the Welcome page by clicking ![Button to disbale the wlecome page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/disable_welcome_page.png).
6. To add a question page, in the sidebar, click **Add Page**.
7. To add a question to the page, click **Add Question**.
    
    To reorder questions on a survey page, click ![reorder questions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/reorder_question.png) above the rich text editor of the questions.
8. To change the question’s properties, click ![A screenshot of the question properties menu, shown as a gear icon with a dropdown arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/question_properties_icon.png).
9. Edit the survey’s Thank You page.
10. To pause working on the survey and continue working on it later, click **Save**.
11. To see how the survey looks while you're working on it, click **Preview**.
12. To finish the survey so that you can send it, click **Activate**.