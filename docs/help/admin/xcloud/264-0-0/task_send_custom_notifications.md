---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af194596c7905324f93a130a650728398b976716a5b719d74320b8a79b25b674
title: Create Data Maps to Send Custom Notifications Based on Survey Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_send_custom_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_send_custom_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6acc45ece0da0c01deed0cb6aa530f48679dcda224897f08556e842feadbb5f3
description: Send custom notifications to alert your agents about survey responses. You can send custom notifications for every response or define response conditions to send notifications.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Data Maps to Send Custom Notifications Based on Survey Responses

Send custom notifications to alert your agents about survey responses. You can send custom notifications for every response or define response conditions to send notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses. The Salesforce org must also have the Industry Service Excellence or the Industry Sales Excellence license&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17430e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">To create or update data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Create and send survey permissions</a>
                </li>

                <li>Read and Create permission for the objects whose records the data map creates or
                  updates</li>

                <li>Read and Create permission for fields that the data map creates or updates</li>

                <li>Read permission for records with mapped ID</li>

                <li>Read permission for Account, Opportunity, User, and Group objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">To view data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">Read permission for the Survey object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">To view notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17430e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Custom notification for survey data maps isn't available in managed packages.

1. In Survey Builder, click **Advanced Settings**, and then select **Survey Data Mapping**.
2. Click **Add Data Map**.
    
    You can create up to 20 data maps for a survey.
3. Name the mapping.
4. For Action Type, select **Send Custom Notification**.
5. Select a notification type.
    
    You can see the list of existing custom notifications in your org. To learn how to create custom notifications in Salesforce, see [Create a Desktop or Mobile Notification.](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&type=5&language=en_US)
6. Enter a notification title.
7. Add a notification body.
8. Select a recipient.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record</td><td class="slds-cell-wrap" style="vertical-align:top;">Select a value from Users, Opportunities, Accounts, or Public Group.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Invitation Field</td><td class="slds-cell-wrap" style="vertical-align:top;">Select a field from the Survey Invitation object whose value maps to a user, account, or group.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Participant Record</td><td class="slds-cell-wrap" style="vertical-align:top;">Select a field value from the participant record configured as merge field.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Associated Record</td><td class="slds-cell-wrap" style="vertical-align:top;">Select a field value from the associated record configured as merge field.</td></tr></tbody></table>
    
    ![A window displaying the associated object and participant object merge fields used in the data map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_merge_fields.png)
9. Add more recipients if necessary.
    
    You can add up to 5 recipients in a map.
10. Select the condition type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Every time</td><td class="slds-cell-wrap" style="vertical-align:top;">Send a custom notification</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Based on conditions</td><td class="slds-cell-wrap" style="vertical-align:top;">Define rules about when to send a custom notification</td></tr></tbody></table>
11. If you selected Based on conditions as the condition type, then define the conditions.
    1. Select whether to send notifications for all or specific conditions that you define.
    2. Select a logic type.
        - Response to Question: Define the condition based on responses to questions in the survey
        - Response Field: Define the condition based on the value of the response field
        - Invitation Field: Define the condition based on the value of the invitation field
        - Associated Record: Define the condition based on the value of the related object merge field
        - Participant Record: Define the condition based on the value of the participant object merge field
        - Custom Variable: Define the condition based on the value of the custom variable merge field
        - Org Variable: Define the condition based on the value of the org variable merge field
    3. Select a question, response field, invitation field, field, or variable based on the logic type that you selected.
    4. Select an operator.
    5. Select a response or enter a value that validates the condition.
        
        The values of merge fields appear as API names. For example, the value of an owner name field appears as OwnerId.
    6. To define more conditions, click **Add Condition**.
12. Save the mapping and the survey.
13. Activate the survey.
14. In the Survey Builder, click **Send**, and then click **Get Invitation**.
15. Copy the survey link, and send it to your participants.
16. From the App Launcher, find and select **Surveys**.
17. Open the survey record that you created.
18. In the Related tab, open the survey invitation link.
19. Select **Sharing**.
20. Select the custom notification recipient that you added in the data map.
21. Select **Read/Write** as the access level, and then save it.

![A survey data map configured to send custom notifications.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/custom_notys.png)

![A custom notification about a CSAT alert.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/actual_notification.png)