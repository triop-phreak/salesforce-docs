---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad9dac9d046d0892ed96ce50e6e01b9532af468176907b197b21ea48ecde3c26
title: Show Toast Message Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_show_toast.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_show_toast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428171cd08db2463a1816b3bc678ffe2e1f371751ef61107aebdabde298894f3
description: Shows a brief message window on the user's page. The message can include links to external content.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Show Toast Message Action

Shows a brief message window on the user's page. The message can include links to external content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an action element to your flow. In the New Action window, search for Toast, and then select **Show Toast Message**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210680e81">Input Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210680e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e81 ">
              <strong class="uicontrol">Dismissal Method</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e84 ">
              <p>Required. Specifies how the user can remove the toast message after reading it.
                Valid values are:</p>
              <ul>
                <li><code>Manual</code>—The message remains on the page until the user
                  dismisses it. </li>

                <li><code>Automatic</code>—The message remains on the page for 5 seconds, and
                  then disappears. The user can also dismiss it earlier. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e81 ">
              <strong class="uicontrol">Toast Message Style</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e84 ">
              <p>Required. Specifies the type of message to show. Valid values are:</p>
              <ul>
                <li><code>Success</code>—Shows a green message with a checkmark. </li>

                <li><code>Information</code>—Shows a gray message with an info symbol. </li>

                <li><code>Warning</code>—Shows an orange message with a triangle warning
                  symbol.</li>

                <li><code>Error</code>—Shows a red message with a prohibition (no)
                  symbol.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e81 ">
              <strong class="uicontrol">Toast Message Title</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e84 ">Required. The title of the message.</td>

          </tr>
          <tr class="">
            <td data-label="Input Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e81 ">
              <strong class="uicontrol">Toast Message Body</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e84 ">Optional. The body of the message. Use the resource picker to insert values
              from earlier in the flow into the body.</td>

          </tr>
        </tbody>
      </table>

## Add Links

To use a link in the toast message body, enter {key}, where key is an identifier of your choosing. The configuration panel shows a link configuration for each unique key.

You're only required to fill in the fields listed in this section if you're using one or more link keys.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210680e217">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210680e220">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e217 ">
              <strong class="uicontrol">Display Text</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e220 ">
              <p style="margin-bottom:0;">Required. Specifies the text to show in the message body.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e217 ">
              <strong class="uicontrol">URL</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210680e220 ">
              <p style="margin-bottom:0;">Required. Specifies the URL to open in a new window.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- A single action element can show only one toast message. To show multiple messages, create multiple elements.
- A maximum of three toast messages can show on the screen at any one time. If your flow can potentially show four or more messages at one time, later messages don't show up until the user dismisses earlier messages.