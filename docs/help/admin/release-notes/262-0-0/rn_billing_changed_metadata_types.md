---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20e2a8960113a7d594f9be1b37604028146803c4a67bd1ebbdaa1aec5460425c
title: Changed Metadata Types in Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_changed_metadata_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_metadata_types.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e270d80b4beedb45958d5f6bf5c9f20f846ad026a275d2ba493cab7377e26503
description: Reconcile any remaining balances to reflect the latest transaction state, especially when your customers change or cancel an order.
products:
  - Cross Cloud
release: "262"
---
# Changed Metadata Types in Billing

Reconcile any remaining balances to reflect the latest transaction state, especially when your customers change or cancel an order.

## Metadata Type

Issue refunds and settle invoice balances

Use the new enableRefundIssuingAndBalanceSettlement field on the existing BillingSettings metadata type.

## Salesforce Flow

Initiate dunning email notifications for overdue invoices

Use the new `blng_dunning_sendEmail` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Automate refunds and settle invoice balances

Use the new `automateRefund` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

#### See Also

- [_Revenue Cloud Developer Guide_: Billing Metadata API Types](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/billing_metadata_api_parent.htm)