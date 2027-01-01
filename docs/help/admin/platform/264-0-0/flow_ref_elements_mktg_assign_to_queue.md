---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97599942665bbc633ae249ac936469a8056727b869295d7635475c93f4c094f6
title: Assign to Queue Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_assign_to_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_assign_to_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8385f1182d7f3eea60eced02523602af82802a8af6f94dbebfc976775adbd8d3
description: The Assign to Queue element is a marketing completion action that automatically assigns a lead to a queue that you select.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Assign to Queue Element

The Assign to Queue element is a marketing completion action that automatically assigns a lead to a queue that you select.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Considerations

- This action is available for audience flows only.
- This action overrides previous assignments. Notes, attachments, and open activities related to the lead aren't reassigned.

## Set Input Values

Select the queue from the element settings in Flow Builder.

 
| Input Parameter | Description |
| --- | --- |
| **Queue** | Represents a routing location where records are assigned for processing by a designated group of users. |

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153910e153">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153910e156">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d153910e153 "><strong class="uicontrol">Failed Individual IDs</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153910e156 ">
              <p style="margin-bottom:0;">Provides a comma-separated list of IDs of individuals who failed to trigger this action.
                Use this information with a fault connector to log, notify, or try again.</p>
            </td>

          </tr>
        </tbody>
      </table>