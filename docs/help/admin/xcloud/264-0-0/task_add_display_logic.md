---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1981407cf23731afa4d3ccab87da5b33d04458147b96a70c00ce47496c07d023
title: Show Questions Based on Responses to Questions on the Same Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_add_display_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_add_display_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04b2ffa54050fd6018ede116287c4d990edbc3fbfd3954b184bbba21a7c7558a
description: Use display logic to show questions based on responses to other questions on the page.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Show Questions Based on Responses to Questions on the Same Page

Use display logic to show questions based on responses to other questions on the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4459e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4459e73 ">To add display logic to a question:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4459e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. On a survey question page in the Survey Builder, click **Display Logic** for the question that you want to conditionally show.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can't add display logic to the first question of a page.
2. In the Question display logic window, select whether the question appears for all conditions or any conditions that you define.
3. Define a condition.
    
    1. Select the question that defines the condition.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note You can't define conditions based on ranking questions.
    2. Select an operator.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note Selecting **equals** as the operator for multiple selection questions doesn’t work as expected. Select **contains** as the operator instead.
    3. Select or enter a response that determines whether the question is displayed.
    4. To define another condition, click **Add Condition**. Otherwise, save the question display logic.
4. To apply the logic, save the survey.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

A page has two questions. Add display logic to the second question to show it only when the participant’s response to the first question is less than 7.

- The first question is a New Promoter Score (NPS) question: How likely are you to recommend our service to a friend or colleague?
- The second question is a text question: Let us know how we can improve.