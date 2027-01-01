---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d0ecf18757fe1d3aa96b02b826b7f37df4e4e92d9570ebbfaf82bc5ef54cbf9
title: Map Commission Statement Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_commission_statement_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_commission_statement_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9318b9cf957427062a16d4d2e23feab7875a6a4d67b02f7df4c42cd47cb9d4a5
description: Map the system status of the commission statement to the customer-facing status of the commission statement.
products:
  - Insurance
release: "264"
---
# Map Commission Statement Status

Map the system status of the commission statement to the customer-facing status of the commission statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d284455e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d284455e71 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d284455e71 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Commissions Management**.
2. In the Commission Statement Status Mapping section, from the dropdown menu for Customer-Facing Status, select a status to map it with the relevant system status value.
    
    The Customer-Facing Status values are inherited from the Commission Statement object. You can modify these values by updating the Status field in the Commission Statement object.
3. Save your changes.