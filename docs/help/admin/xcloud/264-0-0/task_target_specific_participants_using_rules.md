---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96d4e89712d0641fdb31004143ebb5ab716fdb6f826dc7bff157498c9cb99e2
title: Use Rules to Target Survey Participants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_target_specific_participants_using_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_target_specific_participants_using_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03aa6e9b8291d9da51cfad64377d05ec05c36d08076ce23e1e3ed69a9af76ae7
description: Survey Invitation Rules allow you to send rule-based surveys when a record is created or updated for a Survey Subject supported object. Add a customer engagement context to the rule to collect information about the groups that are targeted.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Use Rules to Target Survey Participants

Survey Invitation Rules allow you to send rule-based surveys when a record is created or updated for a Survey Subject supported object. Add a customer engagement context to the rule to collect information about the groups that are targeted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10388e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10388e73 ">To create survey invitation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10388e73 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10388e73 ">To generate survey invitations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10388e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Profile that allows the user to create and send
                surveys</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10388e73 ">To associate a record with a survey invitation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10388e73 ">Read, Create, Edit, and Delete permissions on SurveySubject records</td>

          </tr>
        </tbody>
      </table>

Make sure to select an Experience Cloud site in Survey Settings before creating a survey invitation rule.

Survey invitation rules can be created with or without the customer engagement context. But to add a customer engagement context, you must create a Custom Metadata Type and define the required parameters of the engagement context. Then, [enable the engagement context](https://help.salesforce.com/s/articleView?id=xcloud.task_default_settings.htm&release=264.0.0&type=5 "Define the default for email, language, engagement context, and invitation settings for your surveys.") in the survey. Next, create a survey invitation rule with the trigger conditions and map the engagement context, if necessary.

1. From Setup, in the Quick Find box, enter Survey Invitation Rules, and then click **Survey Invitation Rules**.
2. Click **New Rule**.
3. In the Configure a survey trigger window, define the required settings.
    
     
    | Setting Name | Description |
    | --- | --- |
    | Name | Give a name to the rule. |
    | API Name | The API name that is auto generated based on the rule name. |
    | Description | Optional. Provide a brief description of the purpose of the rule. |
    | Action | Select an action that results in the trigger of the survey to the participants. |
    | Object | Select a SurveySubject object that you want to associate with the rule. |
    | Record Type | Optional. Select the type of record that gets created or updated for the object. The field is enabled only when a type is associated with the object. |
    | Field | Select a field associated with the SurveySubject object that you choose. |
    | Value | Select a value associated with the selected field. |
    | Survey | Select a survey that you want to send to the participants when the conditions are met. |
    | Recipient | Choose a survey recipient. |
    | Survey Invitation Engagement Context | Optional. If there’s an [engagement context configured](https://help.salesforce.com/s/articleView?id=xcloud.task_default_settings.htm&release=264.0.0&type=5 "Define the default for email, language, engagement context, and invitation settings for your surveys.") for the survey, then you can select the parameters that you want to focus on with the survey. |
4. Click **Preview Survey** for a temporary execution of the survey.
5. Save your changes, and then click **Activate**.
    
    To update the rule, deactivate it.