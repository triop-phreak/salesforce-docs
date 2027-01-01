---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe159e05d75e4db3692c403f56215ed545809adc521272554032ed8eeef8e74d
title: Customize the Thank You Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_customize_thank_you_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_customize_thank_you_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bf3518aa566ca2964804951315e4e0663464a3309587212e7dce4d43e7f9866
description: Customize the message that participants see when they finish the survey. Write multiple messages and then create the logic that determines which message participants view.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Customize the Thank You Message

Customize the message that participants see when they finish the survey. Write multiple messages and then create the logic that determines which message participants view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13250e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e73 ">To customize the Thank You page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Survey Builder, on the Thank You page, turn on Customize Page.
2. Using the rich-text editor, enter a default thank you message of up to 1,000 characters and, optionally, additional details. Or,
3. Click **Add Custom Message** to create a message.
4. When you have two or more messages, define which message participants see based on a response to a survey question or based on merge field criteria.
    1. Click **Display Logic** for a custom message.
    2. Select whether the custom message appears for any or all conditions that you define.
    3. For Logic Type, select **Response to Question** to show participants a thank you message based on an earlier response. Otherwise, select a merge field variable to show a message based on merge field criteria.
    4. Select the question or merge field for the condition.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note You can't define conditions based on ranking questions.
    5. Select an operator.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note Selecting **equals** as the operator for multiple selection questions doesn’t work as expected. Select **contains** as the operator instead.
    6. Select or enter a response or field value that determines when the custom message shows.
    7. To define another condition, click **Add Condition**.
5. Save the logic, and then to apply it, save the survey.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

A survey has three pages.

- The first page contains a New Promoter Score (NPS) question: How likely are you to recommend our service to a friend or colleague?
- The second page contains a text question: Let us know what you didn't like.
- The third page is the Thank You page with a default message and a custom message.

Add display logic to the custom thank you message. When the participant’s response to the NPS question is 7 or more, go directly to the Thank You page with the custom message.