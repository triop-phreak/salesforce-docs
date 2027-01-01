---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41419b2cc04cbb7418981cc842d005d1e81c785bc13a853a31c882b1796a915b
title: Send Message to Launch Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_send_message_to_launch_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message_to_launch_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90bc230ee3f6a88083a35ec2aab00aa1b977b89fff24c5747da38262891ed6ec
description: Send a message to a Slack channel, direct message, or the Messages tab of a Slack app that includes a button that a recipient can use to launch a screen flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Message to Launch Flow Action

Send a message to a Slack channel, direct message, or the Messages tab of a Slack app that includes a button that a recipient can use to launch a screen flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select the name of the flow to send.

## Set Connection Values for Slack

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370305e74">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370305e77">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e74 ">
              <strong class="uicontrol">Slack App</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e77 ">
              <p style="margin-bottom:0;">Required. The Slack app that runs the action. Only Slack apps that are
                installed for the org are available. The input value evaluates to the Slack app ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e74 ">
              <strong class="uicontrol">Slack Workspace</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e77 ">
              <p>Required. The Slack workspace where the Slack app is installed.
                Select a value or resource. The input value evaluates to the Slack workspace ID.</p>
              <p>You can obtain the Slack workspace ID by logging in to
                Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter
                in the URL. For example, in this URL, the workspace ID is <code>T01234ABCDE</code>:</p>
              <p style="margin-bottom:0;">
                <code>https://app.slack.com/client/T01234ABCDE/C56789FGHIJ</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e74 ">
              <strong class="uicontrol">Execute Action As</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e77 ">
              <p>The entity that runs the action. Valid values are: </p>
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

## Set Slack Message Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370305e167">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370305e170">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e167 ">
              <strong class="uicontrol">Slack Conversation ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e170 ">
              <p>Required. The ID of the channel or the direct message to send the message to.
                Alternatively, specify a Slack user ID to send the message to the user via the Messages tab
                of the Slack app. Enter a value or select a resource.</p>
              <p id="flow_ref_elements_actions_slack_send_message_to_launch_flow__slackConversationIdObtain"><a name="flow_ref_elements_actions_slack_send_message_to_launch_flow__slackConversationIdObtain"><!-- --></a>You
                can obtain the Slack conversation ID by logging in to Slack.com and launching Slack in your
                browser. The conversation ID is the last parameter in the URL. For example, in this URL,
                the conversation ID is <code>C56789FGHIJ</code>:</p>
              <p style="margin-bottom:0;"><code>https://app.slack.com/client/T01234ABCDE/C56789FGHIJ</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e167 ">
              <strong class="uicontrol">Slack Message</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e170 ">
              <p>Required. The message to send. For best results, include no more than 4,000
                characters. Slack truncates messages containing more than 40,000 characters. Enter a value
                or select a resource. The message to send can’t be edited. Using the Edit Message action or
                manual editing results in process failures.</p>
              <p>Slack supports text formatting with Slack
                <code>mrkdown</code>. To disable formatting for a plain text message that contains
                Slack <code>mrkdown</code>, use an escape sequence.
              </p>
              <p style="margin-bottom:0;">Slack doesn’t support text formatting with HTML and renders
                rich text messages as plain text.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e167 ">
              <strong class="uicontrol">Button Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e170 ">
              <p>Required. The label for the button that appears below the message. The user clicks the
                button to launch the flow from Slack.</p>
              <p>Slack supports text formatting with Slack
                <code>mrkdown</code>. To disable formatting for a plain text message that contains
                Slack <code>mrkdown</code>, use an escape sequence.
              </p>
              <p style="margin-bottom:0;">Slack doesn’t support text formatting with HTML and renders
                rich text messages as plain text.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e167 ">
              <strong class="uicontrol">Slack Bot Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e170 ">The name of the bot that sends the message in Slack. Enter a value or select a
              resource.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e167 ">
              <strong class="uicontrol">Slack Message Timestamp</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370305e170 ">
              <p>The timestamp of the Slack message. Specify a timestamp to start a Slack thread. Enter
                a value or select a resource. For example, enter
                <kbd>1234567890.123456</kbd>.
              </p>
              <p>The numerals before the period character (.)
                specify a Unix timestamp. The numerals after the period character specify
                microseconds.</p>
              <p style="margin-bottom:0;">You can store the Slack Message Timestamp output parameter of the Send
                Slack Message, Edit Slack Message, or Send Message To Launch Flow action as a resource to
                use later.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Input Parameter | Description |
| --- | --- |
| **Slack Message Timestamp** | The timestamp of the message sent. |

## Usage

To use this action, you must accept the Slack Terms of Service in Setup and install one of the official Salesforce Slack apps in your Slack workspace.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US)
- [_Salesforce Admins_: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)