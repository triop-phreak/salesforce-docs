---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eae0ebfb328932508d21905b870fc9c9284ad78e99679e42055d686273815d5
title: Create Quip Chat Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_create_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_create_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8d05f87ec2e3c60528fd9a6b7a5db6c798d304191494763d74cbd53613715d3
description: Create a chat room, and send a message to its members.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Quip Chat Action

Create a chat room, and send a message to its members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Create Quip Chat**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238096e70">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238096e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d238096e70 "><strong class="uicontrol">Message</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238096e72 ">
              <p>Chat message to get the chat room started. Valid values are:</p>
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
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d238096e70 "><strong class="uicontrol">Add Members by Email Address</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238096e72 ">
              <p>Optional. A list of user emails separated by commas to add to the new chat
                room. Valid values are:</p>
              <ul>
                <li><kbd>person1@quip.com, person2@quip.com,
                    person3@quip.com</kbd></li>
                <li><kbd>person1@quip.com</kbd></li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d238096e70 "><strong class="uicontrol">Chat Title</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238096e72 ">The title of the chat room. Only string values are supported.</td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Chat ID** | ID of the new chat room |
| **Chat Link** | URL of the new chat room |
| **Chat Title** | Title of the new chat room |

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")