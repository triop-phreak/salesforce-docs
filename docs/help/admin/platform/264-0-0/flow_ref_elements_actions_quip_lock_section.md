---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b91932926055ffc543d333823f0aa115cc09e723224a58c4d12a7029411c403
title: Lock Quip Section Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_lock_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_lock_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3771ad70881faafd778f329dd5e6946515156ec2ee75d82ea89d9be5fb586c51
description: Lock sections of a Quip document to mark them as complete or to keep them safe from accidental edits.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Lock Quip Section Action

Lock sections of a Quip document to mark them as complete or to keep them safe from accidental edits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, enter Quip, and select **Lock Quip Section**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237436e73">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237436e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d237436e73 "><strong class="uicontrol">Section Anchor Link</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237436e75 ">Anchor link URL of the document section that you want to lock.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d237436e73 "><strong class="uicontrol">Lock Operation</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d237436e75 ">
              <p>The action of locking or unlocking a document section. Only a user with full access to
                the document can lock or unlock its sections. Valid values are:</p>
              <ul>
                <li><kbd>lock</kbd>—To lock edits to the document, enter this
                  value.</li>
                <li><kbd>unlock</kbd>—To let users edit a locked document, enter this
                  value.</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Section Lock Operation Result** | Success marker of whether the section was locked or unlocked. Possible results are **true** or **false**. |

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")