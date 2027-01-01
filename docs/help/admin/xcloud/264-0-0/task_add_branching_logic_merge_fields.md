---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50cfc531d5fbbdbb1a97271673c6b415b2c2f49f059dc8c9935e74bf80b526fb
title: Show Survey Pages Based on Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_add_branching_logic_merge_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_add_branching_logic_merge_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 808a9a661396f4736e3717bb08d2cd4959c19f8f3d12637616f56b8b6bd25f33
description: Use page branching logic that's based on merge field conditions to determine the next page that a participant views.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Show Survey Pages Based on Merge Fields

Use page branching logic that's based on merge field conditions to determine the next page that a participant views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2221e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2221e73 ">To add branching logic to a page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2221e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

When defining merge field conditions for page branching logic, complete these tasks first.

- Set the access level for merge fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note If you don't set the merge field access level, the branching logic condition validates at the User Context - Enforce all user permissions access level. If participants don't have access to a field due to the merge field’s access level, the branching logic condition validates against an empty value.
- Configure the merge field variables.

1. In the Survey Builder, click ![Page branching logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/page_branching_logic_icon.png) for the survey page to which you want to add branching logic.
2. In the Page branching logic window, select how you want participants to go to a particular page.
    
    - If you want participants to always go to a particular page, select **Every time**, and then select the page to view next.
    - If you want to define rules to determine the page that participants go to next, select **Based on conditions**, and then define the conditions.
    
    1. Select the page that participants view when the conditions are met.
    2. Select whether the page appears for all conditions or any conditions that you define.
    3. For Logic Type, select a merge field type.
        - Associated Record: The branching logic condition validates against the value of the merge field in the record that's associated with the survey invitation. If multiple records are associated with a survey invitation, the condition validates against the value from the most recently updated record.
        - Participant Record: The branching logic condition validates against the value of the merge field in the participant record that's associated with the survey invitation.
        - Org Variable: The branching logic condition validates against the value of the company information field.
        - Custom Variable: The branching logic condition validates against the value that you define.
    4. Select a merge field that defines the condition.
    5. Select an operator.
    6. Select or enter a field that validates the condition.
    7. To define another condition, click **Add Condition**.
    8. To save multiple conditions as a collection, click **Create Rule**. You can define multiple rules, each of which determines the page that participants go to next.
3. Save the logic, and then to apply it, save the survey.

Here's an example:

A survey gathers customer feedback after a case closes. The survey contains different questions for high-, medium-, and low-priority cases. The first question asks whether the customer is happy with the case resolution. The next three pages contain questions for each case priority.

Branching logic is added to the first page to determine the page that the participant goes to based on the priority of the participant's case record. The branching logic contains three rules, each of which has one merge field condition that's based on the Priority field. When a participant finishes the first page of the survey, the merge field condition checks the value of the Priority field in the participant's case record. If the Priority value in the related case is High, then participant goes to the survey page that contains questions for high-priority cases.