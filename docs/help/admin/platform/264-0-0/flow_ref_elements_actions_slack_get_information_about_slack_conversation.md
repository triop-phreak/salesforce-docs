---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 851ff2b18c2bea44e4932d469f022fc1a173e7acbe36f18bb21946b36b17e669
title: Get Information About Slack Conversation Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_get_information_about_slack_conversation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_get_information_about_slack_conversation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0173a14fd0c021e6973167b60a2d0613ebb6d8aef15f066e57310f487f5fcdc9
description: Retrieve the name of a Slack channel and its archived status. Archived channels are closed to new activity, but users can still view and search an archived channel’s message history.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Information About Slack Conversation Action

Retrieve the name of a Slack channel and its archived status. Archived channels are closed to new activity, but users can still view and search an archived channel’s message history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Before using a core action for Slack, enable Salesforce for Slack integrations.

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Get Information About Slack Conversation**.

## Set Connection Values for Slack

The flow sends the connection values that you provide to Slack to retrieve an access token.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244442e83">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244442e86">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e83 ">
              <strong class="uicontrol">Slack App</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e86 ">
              <p style="margin-bottom:0;">Required. The Slack app that runs the action. Only Slack apps that are
                installed for the org are available. The input value evaluates to the Slack app ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e83 ">
              <strong class="uicontrol">Slack Workspace</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e86 ">
              <p style="margin-bottom:0;">Required. The Slack workspace where the Slack app is installed.
                Select a value or resource. The input value evaluates to the Slack workspace ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e83 ">
              <strong class="uicontrol">Execute Action As</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e86 ">
              <p>The entity that runs the action. Valid values are:</p>
              <ul>
                <li>Slack App—Run the action as the Slack app that you selected in the Slack App field. It’s
                  the default value.</li>

                <li>Run as Current User— Run the action as the user running the Invocable action. The user
                  must be connected to Slack, otherwise the action fails.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Set Slack Conversation

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244442e164">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244442e167">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e164 ">
              <strong class="uicontrol">Slack Conversation ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244442e167 ">
              <p>Required. The ID of the channel to retrieve information about.</p>
              <p id="flow_ref_elements_actions_slack_get_information_about_slack_conversation__slackConversationIdObtain"><a name="flow_ref_elements_actions_slack_get_information_about_slack_conversation__slackConversationIdObtain"><!-- --></a>You can obtain the Slack conversation ID by logging in to
                Slack.com and launching Slack in your browser. The conversation ID is the last parameter in
                the URL. For example, in this URL, the conversation ID is <code>C56789FGHIJ</code>:</p>
              <p style="margin-bottom:0;"><code>https://app.slack.com/client/T01234ABCDE/C56789FGHIJ</code></p>
            </td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Conversation Is Archived** | Indicates whether the conversation is archived. |
| **Conversation Is Shared Externally** | Indicates whether the conversation is shared with people outside of your org that aren't part of your Enterprise Grid in Slack. |
| **Slack Conversation ID** | The ID of the Slack conversation that you retrieved information about. |
| **Slack Conversation Name** | The name of the Slack conversation that you retrieved information about. |

## Usage

To use this action, you must accept the Slack Terms of Service in Setup and install one of the official Salesforce Slack apps in your Slack workspace.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US)
- [_Salesforce Admins_: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)