---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d42f48178e59e4cc216df513bf0bae16443cb1081b6c9bed96580be305ea04c5
title: Create Campaign Member Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_create_campaign_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_create_campaign_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56993a55c256920ee3a7f97134fd94c243372f17b7e394e2c478968edf363bd6
description: Create a campaign member.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Campaign Member Element

Create a campaign member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Considerations

Supported flow types

- Audience flows
- Activation-triggered flows

## Set Input Values

Select a campaign from the element settings in Flow Builder.

 
| Input Parameter | Description |
| --- | --- |
| **Campaign** | Represents an actionable list in your Salesforce org. |

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131649e156">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131649e159">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d131649e156 "><strong class="uicontrol">Campaign Member ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131649e159 ">
              <p style="margin-bottom:0;">Provides a list of IDs of created campaign members.</p>
            </td>

          </tr>
        </tbody>
      </table>