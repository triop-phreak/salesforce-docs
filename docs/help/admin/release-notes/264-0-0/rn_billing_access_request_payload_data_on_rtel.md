---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dcb781bc479c99359a8aa9ca8da06bfa0af4ecb61d21d0abcaf051c04ffcfc1
title: Recover Failed Transaction Journals Using Payload from Revenue Transaction Error Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_access_request_payload_data_on_rtel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_access_request_payload_data_on_rtel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe60fafa04ccf59c3c187260ad5f2ac016e8514bb7c5fc85f9899dc845cfe6e
description: If transaction journal generation fails for a posted billing transaction, you can view the transaction journal payload on related Revenue Transaction Error Log records. Use the JSON payload with custom TransactionJournalReconciler and TransactionJournalBatchReconciler Apex classes to simplify the recovery of dual transaction journal records automatically.
products:
  - Cross Cloud
release: "264"
---
# Recover Failed Transaction Journals Using Payload from Revenue Transaction Error Logs

If transaction journal generation fails for a posted billing transaction, you can view the transaction journal payload on related Revenue Transaction Error Log records. Use the JSON payload with custom TransactionJournalReconciler and TransactionJournalBatchReconciler Apex classes to simplify the recovery of dual transaction journal records automatically.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** Your users need the Accounts Receivables Admin permission set to view revenue transaction error log records.

**How:** To view the revenue transaction error logs, from the App Launcher, find and select **Revenue Transaction Error Logs**. Open a revenue transaction error log record with category Transaction Journal Generation and view the Request field.

To reconcile the failed transaction journals, specify the Revenue Transaction Error Log IDs for the failed transaction journals as input to the [TransactionJournalReconciler](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_apex_class.htm&language=en_US) and [TransactionJournalBatchReconciler](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconciler_batch_apex_class.htm&language=en_US) Apex classes and execute them.

#### See Also

- [_Salesforce Help_: Reconcile Failed Transaction Journals](https://help.salesforce.com/s/articleView?id=ind.billing_general_ledger_reconcile.htm&language=en_US)