---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c840b296f18a5628ace738bceaf116f18cd1bd8a5bee42fcf46a606cb0fdbad6
title: Copy with Live Paste Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_live_paste.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_live_paste.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9783c461dc96b026ca67ebc662e2717be3389b52c2c044c9d8ee477a929a6266
description: Copy content from a source Quip document and paste it to a new document with Live Paste. When the source content is updated, Quip documents with the live pasted content also update.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Copy with Live Paste Action

Copy content from a source Quip document and paste it to a new document with Live Paste. When the source content is updated, Quip documents with the live pasted content also update.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Copy with Live Paste**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114022e73">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114022e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Source Section Anchor Links</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">URLs of the sections in the source document that you want to copy content from. Anchor
              links must be from the same document and separated with commas. Valid only if
              <strong class="uicontrol">Content Type</strong> is set to anchor link.
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Content Location</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">
              <p>Optional. Location in the document where you want to live paste your copied content.
                Valid values are:</p>
              <ul>
                <li><kbd>append</kbd>–To live paste content to the end of the document,
                  enter this value.</li>
                <li><kbd>prepend</kbd>–To live paste content to the beginning of the
                  document, enter this value.</li>
                <li><kbd>after_section</kbd>–To live paste content after a designated
                  section, enter this value. Valid only if <strong class="uicontrol">Target Section Anchor Link</strong>
                  is specified.</li>
                <li><kbd>before_section</kbd>–To live paste content before a designated
                  section, enter this value. Valid only if <strong class="uicontrol">Target Section Anchor Link</strong>
                  is specified.</li>
                <li><kbd>replace_section</kbd>–To replace an existing section with live
                  pasted content, enter this value. Valid only if <strong class="uicontrol">Target Section Anchor
                    Link</strong> is specified.</li>
                <li><kbd>after_document_range</kbd>–To live paste content after a named
                  document range, enter this value. Valid only if <strong class="uicontrol"> Target Document Range Heading
                    Text</strong> is specified.</li>
                <li><kbd>before_document_range</kbd>–To live paste content before a
                  named document range, enter this value. Valid only if <strong class="uicontrol"> Target Document Range
                    Heading Text</strong> is specified.</li>
                <li><kbd>replace_document_range</kbd>–To replace a named document range
                  with live pasted content, enter this value. Valid only if <strong class="uicontrol"> Target Document Range
                    Heading Text</strong> is specified.</li>
              </ul>
              <p style="margin-bottom:0;">By default, <strong class="uicontrol">Content Location</strong> is set to
                <kbd>append</kbd>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Content Type</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">
              <p>Type of content that you want to copy. Valid values are:</p>
              <ul>
                <li><kbd>anchor_link</kbd>–To copy content based on a section anchor
                  link URL, enter this value.</li>
                <li><kbd>document_range</kbd>–To copy content from a template based on a
                  document range name, enter this value.</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Source Document Range Heading</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">Heading text from the document range that you want to copy. Valid only if
              <strong class="uicontrol">Content Type</strong> is set to <kbd>document_range</kbd>.
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Target Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">URL of the document that you want to copy live pasted content to.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Target Section Anchor Link</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">Optional. URL of the section in the target document where you want to copy live pasted
              content to.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Target Document Range Heading Text</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">Heading text from the document range where you want to live paste your copied
              content.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e73 "><strong class="uicontrol">Update Automatically</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114022e75 ">
              <p>Optional. Automatically update the target document when the source content is updated
                and Live Paste is on. Valid values are:</p>
              <ul>
                <li><kbd>true</kbd></li>
                <li><kbd>false</kbd></li>
              </ul>
              <p style="margin-bottom:0;">By default, <strong class="uicontrol">Update Automatically</strong> is set to
                <kbd>false</kbd>.
              </p>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Document ID** | ID of the document where live pasted content was added. |
| **Document Link** | URL of the document where live pasted content was added. |
| **Document Title** | Title of the document where live pasted content was added. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example A sales manager wants to add instructions to all Account Plans to teach their sales reps what to do next. But the sales manager doesn’t want to update each one individually. You can create a flow that uses the Copy with Live Paste core action to add the updated instructions to the end of the Account Plan.

![Copy with Live Paste flow with selected fields highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_quip_live_paste.png)

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")