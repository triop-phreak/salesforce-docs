---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 356b4748415411b4509292ebcd6dac8177cbebf79fd3d25995f5d05edbe27842
title: Remove from Actionable List Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_remove_actionable_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_remove_actionable_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dfc95b9f708313d3b909b16b3d29e921467879900df6e662df9b4019a5ad28d
description: Remove someone from an actionable list.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Remove from Actionable List Element

Remove someone from an actionable list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Set Input Values

Select the list from the element settings in Flow Builder.

 
| Input Parameter | Description |
| --- | --- |
| **List** | Represents an actionable list in your Salesforce org. |

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351456e137">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d351456e140">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d351456e137 "><strong class="uicontrol">Records Not Added to List</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d351456e140 ">
              <p style="margin-bottom:0;">Provides a comma-separated list of IDs of individuals who weren't removed from the
                actionable list.</p>
            </td>

          </tr>
        </tbody>
      </table>