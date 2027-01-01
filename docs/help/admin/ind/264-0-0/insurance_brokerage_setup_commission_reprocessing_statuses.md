---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89b71b471ecd893ac202bc7634997fa9d6075ec6e4978e56b9464cb2a379d9d7
title: Configure Reprocessing Eligibility for Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_commission_reprocessing_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_commission_reprocessing_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a31177ff9397f5edd330f91c7c42fec69b5241afb9b2bb9e74a2521fc304e814
description: Define which statuses are eligible for reprocessing the commission statement line item when the processing fails.
products:
  - Insurance
release: "264"
---
# Configure Reprocessing Eligibility for Statuses

Define which statuses are eligible for reprocessing the commission statement line item when the processing fails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78836e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78836e71 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78836e71 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Commissions Management**.
2. In the Eligible Statuses field, click the dropdown arrow and select all commission statement line item statuses that you want to define as eligible for reprocessing.
3. Save your changes.