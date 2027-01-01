---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92822a6af90f4e1347241f6e7977517c20e51e7e8e1f1de166ae16c551d88144
title: Check If Users Are Connected to Slack Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack_check_if_users_are_connected.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_check_if_users_are_connected.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: facbc1b6e1652f718211d577685826f6182112ef643065b74b26ffb3b9101487
description: Determine whether a collection of Salesforce users is connected to a given Slack workspace.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Check If Users Are Connected to Slack Action

Determine whether a collection of Salesforce users is connected to a given Slack workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Before using a core action for Slack, enable Salesforce for Slack integrations.

In Flow Builder, add an Action element to your flow. In the New Action window, select **Slack**, and then select **Check If Users Are Connected to Slack**.

## Set Connection Values for Slack

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54754e80">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54754e83">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d54754e80 ">
              <strong class="uicontrol">Slack App</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54754e83 ">
              <p style="margin-bottom:0;">Required. The Slack app that runs the action. Only Slack apps that are
                installed for the org are available. The input value evaluates to the Slack app ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d54754e80 ">
              <strong class="uicontrol">Slack Workspace</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54754e83 ">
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
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d54754e80 ">
              <strong class="uicontrol">Salesforce User ID Collection Resource</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54754e83 ">Required. The collection resource that contains the Salesforce user IDs to check. The
              maximum number of user IDs is 1,000.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Collection of Salesforce User IDs Connected to Slack** | A collection resource that contains the Salesforce user IDs connected to Slack. |
| **Collection of Salesforce User IDs Not Connected to Slack** | A collection resource that contains the Salesforce user IDs not connected to Slack. |

## Usage

This action is available only if you enable the connection to Slack in Setup. Otherwise, the action fails. Additionally, the user that initiates the flow and any users impacted by the action must have logged in to a Salesforce Slack app at least once.

#### See Also

- [Enable Salesforce for Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&language=en_US)
- [_Salesforce Admins_: How Admins Can Connect Salesforce and Slack](https://admin.salesforce.com/blog/2021/how-admins-can-connect-salesforce-and-slack)