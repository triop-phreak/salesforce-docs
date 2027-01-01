---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3383a07a697620ad1734b214c67fa4f4e16f2a32f9106ae0f690273c00ba46e0
title: Changed Metadata Types in Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_changed_metadata_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_metadata_types.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 370f79c1aa4729117fc5fea4964239f1be2a9e5eb2fc2e913c454975f3e9a8d0
description: The updated BillingSettings metadata settings type enhances billing operations. It provides compliant sequential numbering for credit memos and automatic retry attempts for failed payments. You can track and resolve billing disputes, and settle invoices automatically by applying rule-based payments and credits.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Metadata Types in Billing

The updated BillingSettings metadata settings type enhances billing operations. It provides compliant sequential numbering for credit memos and automatic retry attempts for failed payments. You can track and resolve billing disputes, and settle invoices automatically by applying rule-based payments and credits.

## Metadata Types

Apply unique sequence numbers to credit memo records

Use the new enableCreditMemoSequenceService field on the existing BillingSettings metadata type.

Retry payments that failed due to errors

Use the new enableFailedPaymentsRetry field on the existing BillingSettings metadata type.

Track and resolve billing inquiries, service requests, and invoice-related disputes

Use the new enableBillingDisputeManagement field on the existing BillingSettings metadata type.

Settle posted invoices automatically by applying rule-based payments and credits

Use the new ruleBasedCrAndPymtAppln field on the existing BillingSettings metadata type.

## Salesforce Flow

Issue credit memos for disputed invoices

Use the new `blngDsptIssueCreditMemo` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Update the due date on an invoice

Use the new `blngSvcExtendInvoiceDueDate` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Suspend or resume the billing of an account

Use the new `blngSvcSuspendBilling` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Update the Bill to Contact detail on an invoice

Use the new `blngSvcUpdateBillToContact` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

#### See Also

- [_Revenue Cloud Developer Guide_: Billing Metadata API Types](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_metadata_api_parent.htm)