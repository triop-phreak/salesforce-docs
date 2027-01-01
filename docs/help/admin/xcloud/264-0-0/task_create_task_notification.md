---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcbed5f72f22245a502eb8f980ea152ac257487dd87f00a2bbd79a76e5d22e65
title: Create a Data Map for Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_task_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_task_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc3063a4f50b0d9ec613fdbbc75b5fc5a9c0531e9ddba8bbfc76c68b1f9215d
description: Create a data map that creates a Task record based on survey responses. You can show the details of the record in a timeline. For example, you can create a standard survey to collect feedback and then create a data map that automatically creates a Task record based on a participant's response. You can then view the responses in a timeline.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Data Map for Survey Responses

Create a data map that creates a Task record based on survey responses. You can show the details of the record in a timeline. For example, you can create a standard survey to collect feedback and then create a data map that automatically creates a Task record based on a participant's response. You can then view the responses in a timeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5371e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5371e73 ">To create or update data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5371e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Create and send survey permissions</a>
                </li>

                <li>Read and Create permissions for objects whose records the data map creates or
                  updates</li>

                <li>Read and Create permissions for fields that the data map creates or updates</li>

                <li>Read permission for records with mapped ID</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5371e73 ">To view data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5371e73 ">Read permission for the Survey object</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Surveys**.
2. Click **New**.
3. Enter a name for the survey, and then select **Standard Survey**.
4. Edit the Welcome page.
5. Add a page, and then as Net Promoter Score type question, enter Rate your experience!.
6. Edit the survey’s Thank You page, and then save the survey.
7. Click **Advanced Settings**.
8. Click **Merge Field Variables**, and then **Object Variables for Merge Fields**.
9. In Participant Object, for Variable Name, enter ContactName.
10. For Object, select **Contact**, and then save your changes.
11. Click **Back to Builder**, and save the survey.
12. Click **Advanced Settings**, and then click **Survey Data Mapping**.
13. Click **Add Data Map**, and then name the mapping.
14. In Action Type, select **Create Record**.
15. From the Target Object dropdown, select **Task**.
16. Define your target objects and values.
    
      
    | Field | Information Type | Value |
    | --- | --- | --- |
    | Description | String | Detractor Alert: Unhappy Customer (Low NPS) |
    | Survey NPS Score | Response to Question | Rate your experience! |
    | Priority | Picklist | High |
    | Status | Picklist | Not Started |
    | Task Details | String | The customer has given a low NPS score (< 7) in the recently concluded survey. We need to speak to the customer to understand his concern. |
    | Response | Response Fields | Response ID |
    | Name ID | Participant Record | Contact ID |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note In this example, Survey NPS Score, Task Details, and Response are custom fields.
17. Select **Based on conditions**, and specify these values.
    - Select Conditions: All conditions are met
    - Logic Type: Response to Question
    - Question: Rate your experience!
    - Operator: is less than
    - Response: 7
18. Save the mapping and the survey.
    
    ![A data map with create record as the action type and task as the target object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/data_map_for_timeline.png)