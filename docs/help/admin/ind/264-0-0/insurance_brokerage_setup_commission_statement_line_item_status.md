---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7073ca7f4284e0d5c3c7f9934d04cf172384a5424ae42269b6e06aa0a4ed2138
title: Configure Commission Statement Line Item Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_commission_statement_line_item_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_commission_statement_line_item_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78c07e7778f9e301544acd8a990869e7325a13861f510a40c489ec7558907bbe
description: Map the system status of the commission statement line item to the customer-facing status of the commission statement line item.
products:
  - Insurance
release: "264"
---
# Configure Commission Statement Line Item Status

Map the system status of the commission statement line item to the customer-facing status of the commission statement line item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d388210e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d388210e71 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d388210e71 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Commissions Management**.
2. In the Commission Statement Line Item Status Mapping section, from the dropdown menu for Customer-Facing Status, select a status to map it with the system status value.
    
    The customer-facing status values are inherited from the Status field in the Commission Statement Line Item object.
3. Save your changes.