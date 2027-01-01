---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 772e4f1e61ff252e55473ce9f5c69198592129c4f8ccd3609da91d065ea6b210
title: Send a Flow to Run in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_send_flow_to_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_send_flow_to_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 236f53aece96c38e2f398f8570e53d2bce9809d4b605f3535ebd9021e67ee797
description: An active screen flow with the Make Available in Slack advanced setting can run in the flow default environment. To send a Slack message that contains a button to run that flow to a Slack channel or group direct message, create another flow that contains an action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send a Flow to Run in Slack

An active screen flow with the Make Available in Slack advanced setting can run in the flow default environment. To send a Slack message that contains a button to run that flow to a Slack channel or group direct message, create another flow that contains an action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d113458e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113458e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113458e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

The Slack Send Message to Launch Flow action work with only official Salesforce Slack apps.

1. Edit or create a flow that supports Slack Send Message to Launch Flow, and add an Action element.
    
    These flow types don’t support the Slack Send Message to Launch Flow action: CMS Orchestrator, EvaluationFlow, Journey, Orchestrator, Survey, SurveyEnrich, and TransactionSecurityFlow.
2. In the Action element dialog box, select **Slack** in the Categories panel.
3. In the Action field, select the version of the slackSendMessageToLaunchFlow action that has the name of the active flow that you created.
    
    The Slack Send Message to Launch Flow action shows versions for only active screen flows that have the Make Available in Slack advanced option selected.
    
    The version of slackSendMessageToLaunchFlow to select for the Get Pet Name flow is Get Pet Name. The API name is slackSendMessageToLaunchFlow - Get\_Pet\_Name.
    
    ![Action element dialog box displaying the list of available Slack actions and the Get Pet Name action highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_slack_send_message_to_launch_flow_action.png)
4. In the New Action dialog, fill in the fields, and then click **Done**.
    
    You can select only an official Salesforce Slack app for the Slack app field.
    
    The Get Pet Name version of the Slack Send Message to Launch Flow action has one input value specific to Get Pet Name: petOwner. All other inputs are standard to the Slack Send Message to Launch Flow action.
    
    ![Action element dialog box with version of slackSendMessageToLaunchFlow action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_slack_send_message_to_launch_flow_action_fields.png)
5. Save and activate the flow.

#### See Also

- [Send Message to Launch Flow Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message_to_launch_flow.htm&release=264.0.0&type=5 "Send a message to a Slack channel, direct message, or the Messages tab of a Slack app that includes a button that a recipient can use to launch a screen flow.")
- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US)
- [_Salesforce Admins_: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)