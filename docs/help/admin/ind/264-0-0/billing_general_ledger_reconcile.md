---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78aba4d5411c23f573a274b741160d6c083090e0e7192b9529cbc55d18107e9d
title: Reconcile Failed Transaction Journals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_general_ledger_reconcile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconcile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6bc2cbb3460cf6943d5c616079560be913034ce316ca58785ccbb50f02eccff
description: When Billing fails to create transaction journals, generate them from the details saved in Revenue Transaction Error Log (RTEL) records by running a custom Apex class.
products:
  - Revenue Cloud
release: "264"
---
# Reconcile Failed Transaction Journals

When Billing fails to create transaction journals, generate them from the details saved in Revenue Transaction Error Log (RTEL) records by running a custom Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with<a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211254e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211254e75 ">To reconcile transaction journals by using Apex class:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211254e75 ">
              <p>Accounts Receivables Admin permission set</p>
              <p>And</p>
              <p style="margin-bottom:0;">Author Apex </p>
            </td>

          </tr>
        </tbody>
      </table>

If the transaction journals generation fails for the billing transactions based on the general ledger account assignment rule, it creates RTEL records for each failed transaction journal. Billing captures the entire failed transaction journal's details, including all the field values needed to rebuild the transaction journal, as a serialized JSON payload in the RTEL's Request field.

To reconcile the failed transaction journals, run the sample TransactionJournalReconciler and TransactionJournalBatchReconciler Apex classes with the RTEL IDs for the debit entry and the credit entry as input parameters. After successful execution of the Apex class, the system creates the transaction journals.

- **[TransactionJournalReconciler Apex Class](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_apex_class.htm&release=264.0.0&type=5)**  
    TransactionJournalReconciler Apex class is used to generate failed transaction journals from the payloads saved in Request field on the Revenue Transaction Error Log records.
- **[TransactionJournalBatchReconciler Apex Class](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_batch_apex_class.htm&release=264.0.0&type=5)**  
    Runs TransactionJournalReconciler in batches so you can reconcile large numbers of RTELs across batches.

#### See Also

- [Executing Anonymous Apex Code](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_execute_anonymous.htm&language=en_US)

## Implementation Steps

1. Save the [TransactionJournalReconciler](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_apex_class.htm&release=264.0.0&type=5 "TransactionJournalReconciler Apex class is used to generate failed transaction journals from the payloads saved in Request field on the Revenue Transaction Error Log records.") Apex class. See [Define Apex Classes](https://help.salesforce.com/s/articleView?id=platform.code_define_package.htm&language=en_US).
    
    This Apex class reconciles failed transaction journals by using the RTELs.
2. Save the [TransactionJournalBatchReconciler](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_batch_apex_class.htm&release=264.0.0&type=5 "Runs TransactionJournalReconciler in batches so you can reconcile large numbers of RTELs across batches.") Apex class. See [Define Apex Classes](https://help.salesforce.com/s/articleView?id=platform.code_define_package.htm&language=en_US) and [Use Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html).
    
    This Apex class implements the batchable interface and processes RTELs in batches. Make sure to save TransactionJournalReconciler before you save TransactionJournalBatchReconciler Apex class.
3. In the Developer Console, run the sample Apex code.
    
    The code automatically selects RTEL IDs from the Transaction Journal Generation category and have a non-empty Request field.
4. View the generated transaction journals.

## Run the Apex Code in Developer Console

1. From the Setup menu, select **Developer Console**.
2. From the Debug tab, select **Open Execute Anonymous Window**.
3. In the Enter Apex Code dialog box, enter this code.
    
    ```
    Set<Id> ids = new Set<Id>();
      for (RevenueTransactionErrorLog r : [
              SELECT Id, Request FROM RevenueTransactionErrorLog
              WHERE Category = 'Transaction Journal Generation'
              ORDER BY CreatedDate DESC]) {
          if (String.isNotBlank(r.Request)) ids.add(r.Id);
      }         
      System.debug('RTELs to reconcile: ' + ids.size());
      Id jobId = Database.executeBatch(new TransactionJournalBatchReconciler(ids), batchSize);
    ```
    
    The Apex class is idempotent, so reprocessing the same SOQL doesn't create duplicate transaction journals. Because each journal has a unique identifier, the Apex class skips previously reconciled journals and they're reported as failed in the execution log. RTELs remain unchanged after transaction journal reconciliation. The code orders RTEL IDs by latest created date, and the batch class skips RTELs without a request payload and any credit or debit transaction journals that don’t form a pair.
4. Replace batchSize with the number of revenue transaction error logs to process in each batch. For example, enter 10 to process 10 revenue transaction error logs per batch.
    
    Specifying the batchSize parameter is optional.
5. Click **Execute**.
6. To check the status of execution, click the **Logs** tab.
7. Select **Debug Only**.
8. Double-click the most recent log.

The execution log details show the number of RTELs considered, the number of transaction journals parsed, created, and failed, and the number of unpaired transaction journals skipped. For failed transaction journals, the log shows error messages. When the Apex class runs successfully, it creates the transaction journals by using the Transaction Journal payload on the RTELs.

## View Transaction Journals

1. From App Launcher, find and select **Transaction Journals**.
2. Refresh the page.

The list shows the newly created transaction journal records.