---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeeaec0540b686c59c509e1bdd0ec691edbdac5b0270d68a62e31750fd609616
title: Gain More Flexibility with Order Item Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_generate_bs_from_order_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_bs_from_order_item.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3632d706c4c3072cd60fa57f9197811736df6ff86daf65c2c6b4137526c6884f
description: Improve billing accuracy and cash flow by billing order items and creating separate billing schedules for each item. Generate invoices for delivered goods or services immediately, instead of waiting until the entire order is billed.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Gain More Flexibility with Order Item Billing

Improve billing accuracy and cash flow by billing order items and creating separate billing schedules for each item. Generate invoices for delivered goods or services immediately, instead of waiting until the entire order is billed.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To generate billing schedules from order items, you need the Billing Admin or the Billing Operations User permission set.

**How:** Specify the BillingContext standard context definition as the `contextDefinitionName` property value in the request body of the Create Standalone Billing Schedules API.

#### See Also

- [_Revenue Cloud Developer Guide_: Create Standalone Billing Schedules API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules_from_any_transaction.htm)