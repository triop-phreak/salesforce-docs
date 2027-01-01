---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3822e4898b0049687c94905fe5e11c5149a647ac10b6d4a50875313ca76577b5
title: Copy Quip Content Action (Retired)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_copy_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_copy_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 791c41abeeb9d1f4c2c6e689e5a0080343c56f24c30e3e091252e38e9431049c
description: Copy content from a source slide deck, and paste it in a target slide.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Copy Quip Content Action (Retired)

Copy content from a source slide deck, and paste it in a target slide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_warning.png)

Warning Quip is retiring slides on January 31, 2021. After this date, the Copy Content action in Process Builder and Flow Builder no longer works, and Slides isn’t a valid document type for the Edit Document and Create Document actions. [Tell Me More](https://help.salesforce.com/articleView?id=000355252&language=en_US&mode=1&type=1)

Drag a Core Action element onto the canvas. In the Core Action field, enter Quip, and select **Copy Quip Content**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362043e82">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362043e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Document Type</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">
              <p>Type of document you want to copy. Valid values are:</p>
              <ul>
                <li><kbd>slides</kbd>–To copy slides to another slide deck, enter this
                  value.</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Source Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">URL of the slide deck you want to copy content from.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Target Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">URL of the slide deck where you want to add copied content.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Slide Count Range</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">Optional. Number of slides to copy from the source slide deck. By default,
              <strong class="uicontrol">Slide Count Range</strong> is set to <kbd>1</kbd>.
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Source Section Anchor Link</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">URL of a section in the source slide deck that you want to copy content from.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Source Slide Number</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">Optional. The slide index to copy content from. For example, to copy content from the
              first slide of a deck, enter <kbd>1</kbd>.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Target Record ID</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">Optional. ID of the record you want to use in the place of mail merge syntax. For
              example, to replace the copied document’s [[Account.Name] merge field with the record’s
              account name, enter the record ID.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Target Section Anchor Link</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">URL of a section in the target slide deck where you want to paste copied
              content.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e82 "><strong class="uicontrol">Target Slide Number</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362043e84 ">Optional. The slide index to copy content to. For example, to paste copied content to
              the first slide of a deck, enter <kbd>1</kbd>.</td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Document ID** | ID of the target slide deck content was copied to. |
| **Document Link** | URL of the target slide deck content was copied to. |
| **Created Document Title** | The title of the slide deck content was copied to. Only string values are supported. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example A sales rep wants to update a slide deck with the latest sales numbers to prepare for a customer pitch. The sales rep wants to use the slides from another deck that their manager keeps up to date with the latest numbers. You can create a flow that uses the Copy Quip Content core action to copy content slides 1 and 2 from their manager’s slide deck and replace the content in slides 3 and 4 of the customer-facing slide deck.

![Copy Content flow action with example fields selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_quip_copy_content.png)