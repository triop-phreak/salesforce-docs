---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c7b076cdc3e51da8f716385474655bfec96d6b362508c8512ef930dcd869bf9
title: Submit a Transaction Dispute Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_submit_a_transaction_dispute_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_submit_a_transaction_dispute_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1fb9f027ee8c880c8579e88b70dac0933f88e0d8feeb912b0cd881a825c0918
description: Your service agents can capture and submit a transaction dispute request through the dispute intake Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit a Transaction Dispute Request

Your service agents can capture and submit a transaction dispute request through the dispute intake Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d363907e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d363907e69 ">To submit a transaction dispute request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d363907e69 ">
              <p>OmniStudio User</p>
              <p>AND</p>
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p>Read and View All Records permissions for Omni Processes object</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR Financial Services Cloud Extension OR FSC
                Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in the action launcher, click **Raise Transaction Dispute**.
2. Select a financial account.
3. Select the transactions to be disputed.
    
    A maximum of 100 recent transactions are shown. You can use filters to narrow down the results or find the transactions that aren’t shown in the list.
4. If you can’t find the transaction for which you want to raise a dispute, you can add the transaction manually.
    1. To add a transaction manually, click **Add Transaction**.
    2. Enter the details of the transaction that you want to add. The transaction amount, transaction type, and transaction code or payment network details are mandatory.
    3. Click **Add**.
    4. Repeat these steps for adding another transaction.
    5. Select the transactions that you added manually and click **Next**.
5. Review the selected transactions, edit the disputed amount, if necessary, and identify the transactions that your customers can recognize.
    
    If transaction enrichment is configured, then the selected transactions are enriched with additional merchant-related information, such as merchant name, logo, and URL. You can use this information to help your customers recall the details of the transactions they’re disputing. See [Transaction Enrichment](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_enrichment.htm&type=5&language=en_US).
6. Select the transactions that your customers can recognize.
    
    If all the transactions are marked as recognized, you can close the dispute request.
7. If any of the transactions weren’t marked as recognized in the previous step, and if transaction deflection is configured, then based on pre-defined thresholds, the transactions can be eligible for dispute, or cleared for automatic write-off, or marked as invalid. See [Set Up Deflection for Disputed Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_deflection_for_disputed_transactions.htm&type=5&language=en_US).
8. Select a reason code and a reason subcode for the transactions that are eligible for dispute and cleared for automatic write-off.
    
    Transactions are grouped based on the reason codes and subcodes.
9. Complete the assessment for each group of transactions.
    
    1. To fill an assessment for a transaction group, click **\+ Fill Dispute Questionnaire**.
        
        Only the questions associated with the dispute are shown. Additionally, if any of the selected transactions were made using a debit or credit card, specific card-related questions are shown.
    2. Provide your responses to the assessment questions and click **Next**.
    3. After you fill the dispute assessment questionnaire for all the transaction groups, click **Next**.
    
    An assessment record is created for every transaction in the group. Your users can update each transaction’s assessment separately after intake.
10. Review the details of the transaction dispute request and submit.
    
    A case is created in Salesforce for the submitted transaction dispute request. Additionally, Dispute, Dispute Item, Dispute Item Merchant Alert, Assessment, and Document Checklist Items records are created to store the details captured during the intake. The Dispute processing team can use these records to monitor the dispute workflow.