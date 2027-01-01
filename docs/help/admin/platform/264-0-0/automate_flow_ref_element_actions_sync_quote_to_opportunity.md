---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0a389ceba58f2b2ec51ac2bcb1cd439d10aea681a110dd4b44f6f4c2ce64ab0
title: Sync Quote to Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_element_actions_sync_quote_to_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_element_actions_sync_quote_to_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36006487d7256b97ad6b8413eff54525328b1cbc06d2bd4f2664d85e20d1c179
description: This action syncs quote line items to opportunity line items. This action is available in flow running API version 68.0 and later
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Sync Quote to Opportunity

This action syncs quote line items to opportunity line items. This action is available in flow running API version 68.0 and later

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the field to search actions, enter Sync Quote to Opportunity, and then select **Sync Quote to Opportunity**.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25474e78">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25474e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d25474e78 ">
              <strong class="uicontrol">Quote ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25474e81 ">
              <p style="margin-bottom:0;">Required. The ID of the quote record to sync with an opportunity. Specify only
                one quote ID.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25474e121">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25474e124">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d25474e121 ">
              <strong class="uicontrol">Async Operation Tracker ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25474e124 ">
              <p style="margin-bottom:0;">The asynchronous operation tracker ID for monitoring the sync process.</p>
            </td>

          </tr>
        </tbody>
      </table>