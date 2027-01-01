---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c4382f9f52ba1c122e44ff6c1429ed851ffa4fd0af43978043d73faebead177
title: Add to Actionable List Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_add_actionable_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_add_actionable_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1dee065826e1774aeedefc27a3f0be3eb83ae4b9d2d1bffb5585f0d78b312d9
description: Add an individual to an actionable list.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add to Actionable List Element

Add an individual to an actionable list.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243506e137">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243506e140">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d243506e137 "><strong class="uicontrol">Records Not Added to List</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243506e140 ">
              <p style="margin-bottom:0;">Provides a comma-separated list of IDs of individuals not added to the actionable
                list.</p>
            </td>

          </tr>
        </tbody>
      </table>