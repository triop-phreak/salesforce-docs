---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a90fcdbc49a8f394539260724f575f97132d6a3b8b114e4c09b2d39343cf88b
title: Send a Message in a Document Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_send_message_doc.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_send_message_doc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb0cec68dce59306906feaf4703c1f08ee52a5325fd2265481969a7d2c566732
description: Add a message to the conversations pane of a Quip document.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send a Message in a Document Action

Add a message to the conversations pane of a Quip document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Send Message in Document**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187534e70">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187534e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d187534e70 "><strong class="uicontrol">Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d187534e72 ">URL of the document where you want to add a comment.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d187534e70 "><strong class="uicontrol">Message</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d187534e72 ">
              <p>Message added to the document. Valid values are:</p>
              <ul>
                <li>String values</li>
                <li><kbd>@[Salesforce user ID]</kbd>–To @mention a Salesforce
                  user in the document, enter the Salesforce ID. If the user’s Salesforce email is
                  connected to Quip, the user ID is replaced with a Quip user @mention. If not,
                  the Salesforce ID is replaced with the user’s Salesforce email.</li>
                <li><kbd>@[person1@quip.com]</kbd>–To @mention a user by email,
                  enter this value.</li>
                <li><kbd>@Everyone</kbd>–To send a notification to everyone in
                  the document, enter this value.</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d187534e70 "><strong class="uicontrol">Section Anchor Link</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d187534e72 ">Optional. URL of a section in the document where you want the message to
              appear.</td>
          </tr>
        </tbody>
      </table>

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")