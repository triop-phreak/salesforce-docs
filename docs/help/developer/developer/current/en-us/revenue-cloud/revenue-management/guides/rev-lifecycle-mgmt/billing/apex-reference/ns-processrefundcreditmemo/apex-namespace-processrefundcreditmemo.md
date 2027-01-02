---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 578e98fbb943edf73fbaffb29784fe029ae07ff9a387ffc0269ffb757ee27d9e
title: ProcessRefundCreditMemo Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-processrefundcreditmemo/apex-namespace-processrefundcreditmemo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-processrefundcreditmemo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e45ba3b8ce6a18264d69d82ac81242c68eb91c59e70369d56223499daf2f892
products:
  - Revenue Cloud
---

# ProcessRefundCreditMemo Namespace

The `ProcessRefundCreditMemo` namespace provides classes that contain the result of a refund that's processed against a posted credit memo.

The `ProcessRefundCreditMemo` namespace includes these classes.

- **[ProcessRefundCreditMemoApplicationResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/processrefundcreditmemoapplicationresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoapplicationresponse.md#processrefundcreditmemoapplicationresponse-class)**


    Contains details about an application record that links a refund to a credit memo or a credit memo line.

- **[ProcessRefundCreditMemoErrorResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/processrefundcreditmemoerrorresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoerrorresponse.md#processrefundcreditmemoerrorresponse-class)**


    Contains details about an error that occurred when a refund was processed against a credit memo.

- **[ProcessRefundCreditMemoResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/guide/processrefundcreditmemoresponse/apex-class-processrefundcreditmemo-processrefundcreditmemoresponse.md#processrefundcreditmemoresponse-class)**


    Contains the result of a refund that's processed against a posted credit memo, including the refund ID, the application records that the refund created, and any errors.

## Usage

Use the classes in the `ProcessRefundCreditMemo` namespace to work with the output of the Process Refund Credit Memo action. See [Process Refund Credit Memo Action](https://developer.salesforce.com/docs/revenue/invocable-actions/actions-obj-process-refund-credit-memo.md).

You can access the `ProcessRefundCreditMemo` classes if Billing is enabled and your org has the Payment Run Advance permission.
