---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab318533ea75d6811efed1af0a6bc96beee4a8402d5acc5345fd77e9c4634ff7
title: Notify User Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_notify_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_notify_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4b07203a8bd813d670e31f77bf5dbc846c0ed30768d8d5e50d157df322243a8
description: Sends an email notification to a specific user.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Notify User Element

Sends an email notification to a specific user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Considerations

Supported flow types

- Audience flows

## Set Input Values

Select the user from the element settings in Flow Builder.

 
| Input Parameter | Description |
| --- | --- |
| **User** | Represents a user in your Salesforce org. |

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66718e153">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66718e156">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d66718e153 "><strong class="uicontrol">Failed Individual IDs</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66718e156 ">
              <p style="margin-bottom:0;">Provides a comma-separated list of IDs of individuals who failed to trigger this action.
                Use this information with a fault connector to log, notify, or retry.</p>
            </td>

          </tr>
        </tbody>
      </table>