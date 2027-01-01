---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e2542842df558c64ea9991b1d2553a31da8c61609a2bf2d50f64b8a8dcb9591
title: Invite Users to Slack Channel Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_invite_users_to_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_invite_users_to_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46daa13e87051c86ab25355e33304483a1c19311222137c991ef1af9faa2a51e
description: Add users connected to a given Slack app to a Slack channel or direct message.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Invite Users to Slack Channel Action

Add users connected to a given Slack app to a Slack channel or direct message.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Before using a core action for Slack, enable Salesforce for Slack integrations.

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Invite Users to Slack Channel**.

## Set Connection Values for Slack

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72881e80">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72881e83">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e80 ">
              <strong class="uicontrol">Slack App</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e83 ">
              <p style="margin-bottom:0;">Required. The Slack app that runs the action. Only Slack apps that are
                installed for the org are available. The input value evaluates to the Slack app ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e80 ">
              <strong class="uicontrol">Slack Workspace</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e83 ">
              <p style="margin-bottom:0;">Required. The Slack workspace where the Slack app is installed.
                Select a value or resource. The input value evaluates to the Slack workspace ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e80 ">
              <strong class="uicontrol">Execute Action As</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e83 ">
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

## Set Slack Channel Details

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72881e154">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72881e156">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e154 "><strong class="uicontrol">Slack Channel ID</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e156 ">
              <p>Required. The ID of the channel or direct message to invite users to.</p>
              <p>You can
                obtain the Slack channel ID by logging in to Slack.com and launching Slack in your
                browser. The channel ID is the last parameter in the URL. For example, in this
                URL, the channel ID is <code>C56789FGHIJ</code>:</p>
              <p style="margin-bottom:0;"><code>https://app.slack.com/client/T01234ABCDE/C56789FGHIJ</code></p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e154 "><strong class="uicontrol">Slack Workspace ID for Channel</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e156 ">
              <p>Required. The Slack workspace that contains the channel. Select a value or
                resource. The input value evaluates to the Slack workspace ID.</p>
              <p>You can obtain the Slack workspace ID by logging in to
                Slack.com and launching Slack in your browser. The workspace ID is the penultimate parameter
                in the URL. For example, in this URL, the workspace ID is <code>T01234ABCDE</code>:</p>
              <p style="margin-bottom:0;"><code>https://app.slack.com/client/T01234ABCDE/C56789FGHIJ</code></p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e154 "><strong class="uicontrol">Salesforce User ID Collection Resource</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72881e156 ">The collection resource that contains the Salesforce user IDs to invite to the
              channel. The maximum number of user IDs is 1,000.</td>
          </tr>
        </tbody>
      </table>

## Usage

This action is available only if you enable the connection to Slack in Setup and the user who runs the flow is connected to Slack. Otherwise, the action fails. Additionally, the user that initiates the flow and any users impacted by the action needs to have logged in to a Salesforce Slack app at least one time.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US)
- [_Salesforce Admins_: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)