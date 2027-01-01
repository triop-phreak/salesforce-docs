---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a313a7f100b09cdeafab981919a6280ee4d0fa5fe6be31206004ae5fe8e16537
title: Create a Data Map to Get Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_record_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_record_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83fdd4535534153e360d479d910de30cabab28b1c937d45d2a8f872dc16bad7b
description: Create a data map to receive record alerts for survey responses when defined conditions are met. For example, service agents can view alerts related to survey responses with negative customer feedback.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Data Map to Get Alerts

Create a data map to receive record alerts for survey responses when defined conditions are met. For example, service agents can view alerts related to survey responses with negative customer feedback.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter or Feedback Management - Growth licenses, and IndustriesServiceExcellenceAddOn and FSCAlertFramework</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21682e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21682e73 ">To create or update data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21682e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Create and send survey permissions</a>
                </li>

                <li>Read and Create permissions for the objects whose records the data map creates or
                  updates</li>

                <li>Read and Create permissions for fields that the data map creates or updates</li>

                <li>Read permission for records with mapped ID</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21682e73 ">To view data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21682e73 ">Read permission for the Survey object</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Surveys**.
2. Click **New**.
3. Enter a name for the survey, and then select **Standard Survey**.
4. Edit the Welcome page.
5. Add a page, and then enter the Rating type question as Rate your recent experience with our support team.
6. Edit the survey’s Thank You page, and then save the survey.
7. In the Survey Builder, click **Advanced Settings**, and then select **Merge Field Variables**.
8. Click **Object Variables for Merge Fields**.
9. In Participant Object, enter the Variable Name as ContactName.
10. For Object, select **Contact**, and then save your changes.
11. Click **Back to Builder**, and then click **Advanced Settings**.
12. Click **Survey Data Mapping**, and then click **New Mapping**.
13. Name the mapping.
14. In Action Type, select **Create Record**.
15. From the Target Object dropdown, select **Record Alert**.
16. Define these target objects and values.
    
      
    | Field | Information Type | Value |
    | --- | --- | --- |
    | Effective Start Date | Date/Time | 14 April 2023 |
    | Valid Until Date | Date/Time | 30 April 2023 |
    | What Record ID | Participant Record | Contact ID |
    | Active | Boolean | True |
    | Parent Record ID | Associated Record ID | Case |
    | Subject | String | Low CSAT Score |
17. Select **Based on conditions**, and then specify these values.
    - Select Conditions: All conditions are met
    - Logic Type: Response to Question
    - Question: Rate your recent experience with our support team
    - Operator: is less than
    - Response: 4
18. Save the mapping and the survey.
    
    ![A data map with create record as the action type and record alert as the target object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/record_alerts.png)