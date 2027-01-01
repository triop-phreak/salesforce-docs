---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f24cdd0ef1146a439e6216d13bab7158acf19087598f35ce467c889fe7508fb4
title: Remove Members from Quip Chat Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_remove_from_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_remove_from_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 199d45cfa8362cc70a8ce0fbafb6b8631b0cb3c120f64bec095c86f731d6e9b2
description: Remove users from a Quip chat room.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Remove Members from Quip Chat Action

Remove users from a Quip chat room.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Remove Members from Quip Chat**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342536e73">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342536e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d342536e73 "><strong class="uicontrol">Remove Members by Email Address</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342536e75 ">
              <p>A list of user emails separated by commas to remove from the chat room. Valid values are:</p>
              <ul>
                <li><kbd>person1@quip.com, person2@quip.com, person3@quip.com</kbd></li>
                <li><kbd>person1@quip.com</kbd></li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d342536e73 "><strong class="uicontrol">Chat URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342536e75 ">URL of the chat room that you want to remove members from.</td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Chat ID** | ID of the chat room |
| **Chat Link** | URL of the chat room |
| **Chat Title** | Title of the chat room |

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")