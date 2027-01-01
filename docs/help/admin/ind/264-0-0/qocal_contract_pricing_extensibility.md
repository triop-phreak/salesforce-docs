---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd03882b54d33c28173c5ad5cd73631788bc10cc086d4b848c9f641ae56fad63
title: Set Up Contract Pricing Extensibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_contract_pricing_extensibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_contract_pricing_extensibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5177ead311789b299edcbed7e3efc5fd089008403a468ff4a9f23597811d27ad
description: Define unique Contract Item Price (CIP) records by using custom fields to bypass default uniqueness checks and record validations. This extensibility helps your business to set flexible contract pricing based on custom parameters that match your specific organizational needs.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Contract Pricing Extensibility

Define unique Contract Item Price (CIP) records by using custom fields to bypass default uniqueness checks and record validations. This extensibility helps your business to set flexible contract pricing based on custom parameters that match your specific organizational needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53523e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53523e71 ">To set up contract pricing extensibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53523e71 ">Salesforce admin</td>

          </tr>
        </tbody>
      </table>

By default, Revenue Cloud provides one negotiated contract price per unique product and Product Selling Model (PSM) combination for a specific date range. This restriction prevents you from defining multiple Contract Item Price (CIP) records for the same product and PSM during overlapping effective dates.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
    1. Turn on Advanced Order Creation From Quote to generate multiple orders from a single quote.
    2. Turn on Customize Contract Pricing to define unique contract item prices based on custom fields.
2. To apply contract item prices with custom fields at run time, complete these additional setup steps.
    1. Add a custom field, such as Location\_\_c, to the Contract Item Price (CIP), Order Item, and Quote Line Item (QLI) objects.
    2. Add the custom field to the Contract Pricing Entries decision table.
    3. Update your default pricing procedure to include the new custom field.
    4. Update context definition mappings for QuoteEntitiesMapping and OrderEntitiesMapping to map STI.ItemCustomFieldId to both QuoteLineItem.CustomFieldId and OrderLineItem.CustomFieldId.
3. Save your changes.