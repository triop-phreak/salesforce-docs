---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4eeede57e5c2c4b84977dda8692a6e5a54ef49ad51a56db4a516476c17dd7ea
title: Show Survey Pages Based on Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_add_branching_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_add_branching_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e47b87389c238274798065051a941cb8b42d63fb6a07fa77f1094eade9ee91e0
description: Use page branching logic that's based on a participant's responses to determine the next page that the participant views.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Show Survey Pages Based on Responses

Use page branching logic that's based on a participant's responses to determine the next page that the participant views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5182e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5182e73 ">To add branching logic to a page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5182e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Survey Builder, click ![Page branching logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/page_branching_logic_icon.png) for the survey page to which you want to add branching logic.
2. In the Page branching logic window, select how you want participants to go to a particular page.
    - If you want participants to always go to a particular page, select **Every time**, and then select the page to view next.
    - If you want to define rules to determine the page that participants go to next, select **Based on conditions**, and then define the conditions.
        1. Select the page that participants view when the conditions are met.
        2. Select whether the page appears for all conditions or any conditions that you define.
        3. For logic type, select **Response to Question** or one of the merge field variables.
        4. Select the question or merge field that defines the condition.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
            
            Note You can't define conditions based on ranking questions.
        5. Select an operator.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
            
            Note Selecting **equals** as the operator for multiple selection questions doesn’t work as expected. Select **contains** as the operator instead.
        6. Select or enter a response or field value that determines whether the page is displayed.
        7. To define another condition, click **Add Condition**.
        8. To save multiple conditions as a collection, click **Create Rule**.
            
            You can define multiple rules, each of which determines the page that participants go to next.
3. Save the logic, and then to apply it, save the survey.

Here's an example.

A survey has four pages.

- The first page contains a New Promoter Score (NPS) question: How likely are you to recommend our service to a friend or colleague?
- The second page contains a text question: Let us know what you didn't like.
- The third page also contains a text question: Let us know how we can improve.
- The fourth page is the Thank You page.

Add branching logic with these rules to the first page. Then add branching logic to the second and third pages to always send participants directly to the Thank You page.

1. When the participant’s response is 9 or more, go directly to the Thank You page.
2. When the participant’s response is 7 or 8, go to the third page.
3. When the participant’s response is 6 or less, go to the second page.