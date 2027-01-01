---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2836c4a8dbbca9add12bb66eec042bddcfa61c4a389df7327dbabfb0642d1e0
title: Review and Complete a Fee Reversal Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_review_complete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_review_complete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 634b0382247d28c4392a0444ea4231a3197f799fd7dbb50c145c27d16960187f
description: Review a request to reverse a fee on a client’s account. To complete the request, select a fulfillment type and reversal reason.
products:
  - Financial Services
release: "264"
---
# Review and Complete a Fee Reversal Request

Review a request to reverse a fee on a client’s account. To complete the request, select a fulfillment type and reversal reason.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d371485e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d371485e60 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d371485e60 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d371485e60 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d371485e60 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Cases list view, select the case number for a new fee reversal service request.
    
    ![Fee reversal list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_select_case.png)
2. Review and select a fulfillment type for the fee reversal service request.
    
    1. Click the **Service Request** tab.
    2. Review the service request details.
    3. Select a Fulfillment Type.
        
        - Reverse Fee: Reverse the fee and close the case.
        - Escalate Case: Escalate the case to a manager.
        - Close Case: Close the case without reversing the fee.
    4. Select a Reversal Reason.
    5. Click **Next**
        
        ![Fee reversal service request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_review_case.png)
        
        .
    
    Fee Reversal Service Request Screen
    
     
    | Field Label | Description |
    | --- | --- |
    | Financial Account Name | The name of the financial account. |
    | Financial Account Number | ID that uniquely identifies the financial account in an external data source. |
    | Fee Type | The fee type of the transaction. |
    | Transaction Description | The description of the original transaction. |
    | Transaction ID | The ID of the original transaction. |
    | Transaction Posted Date | The posted date and time of the original transaction. |
    | Transaction Amount | The original transaction amount that was charged to the customer. |
    | Reversal Amount | The amount that is eligible to be reversed. |
    | Reversal Percentage | The percentage of the original amount that is eligible to be reversed. |
    | Override Amount | The overridden reversal amount. |
    | Override Percentage | The percentage of the original amount that is overridden. |
    | Reversal Result | The result of the fee reversal. |
    | Total Reversal Result | The amount that is reversed. |
    | Fulfillment Type | The next step for the fee reversal request. |
    | Reversal Reason | The reason to reverse the fee. |