---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb9e74dfe3956be805833e74206e0fa4b0fef5dee77f1a4859f59aa759851b8
title: Submit a Fee Reversal Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_submit_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_submit_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce14a7f782ba721ec092051e3bc2baad704d28d8aa8f06a28744214cf60917d2
description: Use the fee reversal process to reverse fees on client financial accounts.
products:
  - Financial Services
release: "264"
---
# Submit a Fee Reversal Request

Use the fee reversal process to reverse fees on client financial accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230334e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230334e60 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230334e60 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230334e60 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230334e60 ">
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

1. On the Person Account record page for the client, in the action launcher, click **FSCFeeReversal**.
2. Select a financial account, then click **Next**.
    
    Only the financial accounts where client is a primary owner or joint owner are shown. You can select only one financial account per fee reversal request. Only checking, saving, and credit card type financial accounts are shown.
    
    ![Fee reversal select financial account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_select_fa.png)
3. To view a list of transactions, select a fee type, then click **Next**.
    
    The available fee types depend on your company.
    
    ![Fee reversal select fee type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_select_fee_type.png)
4. Select a transaction, then click **Next**.
    
    The available transactions depend on the company’s validation rules.
    
    - ID: The core banking system ID.
    - Type: The fee type of the transaction.
    - Code: The code of the transaction.
    - Posted Date: The posted date and time of the original transaction.
    - Description: The description of the original transaction.
    - Amount: The original transaction amount that was charged to the customer.
        
        ![Fee reversal select transaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_select_transaction.png)
5. Review the fee reversal summary.
    1. Transactions with status non-reversible are removed from the fee reversal request.
        
        The Reason field provides details when a transaction isn’t eligible for reversal. It's blank if the transaction is reversible.
    2. Click **Create a Case**.
        
        ![Fee reversal summary screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_summary.png)
6. Review the fee reversal summary.
    1. Click the case number to review the case associated with the fee reversal.
        
        ![Fee reversal confirmation screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_confirmation.png)