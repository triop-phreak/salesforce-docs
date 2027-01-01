---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0118d2bebe80a0923f32988738c4dd37c9ec597e11560644e14ec4de93f974b9
title: Send Message in Quip Chat Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_send_message_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_send_message_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb8459118a135ac7d370bd490b451e9dfc3df966e46f407ffb252b3f04f117d6
description: Send a message to a Quip chat room.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Message in Quip Chat Action

Send a message to a Quip chat room.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Send Message in Quip Chat**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197963e70">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197963e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197963e70 "><strong class="uicontrol">Chat URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197963e72 ">URL of the chat room where you want your message to appear.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197963e70 "><strong class="uicontrol">Message</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197963e72 ">
              <p>Chat message sent to the chat room. Valid values are:</p>
              <ul>
                <li>String values</li>
                <li><kbd>@[Salesforce user ID]</kbd>–To @mention a Salesforce
                  user in the chat room, enter the Salesforce ID. If the user’s Salesforce email
                  is connected to Quip, the user ID is replaced with a Quip user @mention. If not,
                  the Salesforce ID is replaced with the user’s Salesforce email.</li>
                <li><kbd>@[person1@quip.com]</kbd>–To @mention a user by email,
                  enter this value.</li>
                <li><kbd>@Everyone</kbd>–To send a notification to all chat
                  room members, enter this value.</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")