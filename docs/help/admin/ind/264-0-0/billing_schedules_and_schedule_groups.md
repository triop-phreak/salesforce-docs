---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c196c10ae79467e071ebe9289167cea5b6f652eb4d77c121777d026859fa6ce3
title: Manage Billing Schedules and Billing Schedule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedules_and_schedule_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedules_and_schedule_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d79441a35512ecc5a18aa4c0dbf1c492fd800b39908a2144420d491b7feaa63
description: Billing schedules define when and how an order product is invoiced. Billing schedule groups contain one or more billing schedules. Both of these are created and updated as a result of creating, amending, and canceling orders. You can generate billing schedules directly from transactions in external systems, or from any Salesforce object by using Create Standalone Billing Schedules API. To generate billing schedules from orders, use the Order to Billing Schedule flow, Create Billing Schedules for Orders API, or Create Standalone Billing Schedules API.
products:
  - Revenue Cloud
release: "264"
---
# Manage Billing Schedules and Billing Schedule Groups

Billing schedules define when and how an order product is invoiced. Billing schedule groups contain one or more billing schedules. Both of these are created and updated as a result of creating, amending, and canceling orders. You can generate billing schedules directly from transactions in external systems, or from any Salesforce object by using Create Standalone Billing Schedules API. To generate billing schedules from orders, use the Order to Billing Schedule flow, Create Billing Schedules for Orders API, or Create Standalone Billing Schedules API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For details about how billing schedules are triggered and how invoices are grouped, see [Understanding Billing Schedule Creation and Invoice Generation](https://help.salesforce.com/s/articleView?id=005239227&type=1&language=en_US).

- **[Generate Billing Schedules from External Transactions or Salesforce Objects](https://help.salesforce.com/s/articleView?id=ind.billing_schedules_standalone_api.htm&release=264.0.0&type=5)**  
    Use the Create Standalone Billing Schedules API to generate billing schedules directly from transactions in external systems, or from any Salesforce object.
- **[Generate Billing Schedules from Orders](https://help.salesforce.com/s/articleView?id=ind.billing_schedules_from_orders.htm&release=264.0.0&type=5)**  
    Generate billing schedules from orders by using a flow or an API. To automatically trigger the generation of billing schedules when the order is activated, use the Order to Billing Schedule flow. To generate billing schedules for orders by using API, use Create Billing Schedules for Orders API or Create Standalone Billing Schedules API.
- **[Generated Billing Schedule Details](https://help.salesforce.com/s/articleView?id=ind.billing_view_billing_sched_group.htm&release=264.0.0&type=5)**  
    View all the key billing schedule and invoice details in the Billing Schedule Group records.
- **[Manage Billing Frequencies](https://help.salesforce.com/s/articleView?id=ind.billing_frequency_change_flow_impact.htm&release=264.0.0&type=5)**  
    You can set a product’s billing frequency to be different from its pricing frequency. For example, you can bill a customer on an annual basis even if the order or subscription is priced monthly.
- **[Bill for Multiple Terms in a Billing Period](https://help.salesforce.com/s/articleView?id=ind.billing_multiple_term_billing.htm&release=264.0.0&type=5)**  
    Your sales reps can now set up flexible terms for billing subscriptions whether it’s every three weeks, every five months, or every two years. For example, to bill a subscription every three months, your sales reps can set the billing frequency to monthly and billing term to 3 on the order product. Billing automatically calculates the correct amount for the combined period and sets the next billing date accordingly.
- **[Update Billing Schedule Groups](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update.htm&release=264.0.0&type=5)**  
    Update billing schedule group fields at any time. You can update the billing day of month, next billing date override, billing and shipping addresses, tax treatment, and the payment term of a billing schedule group.
- **[Define Invoice Grouping on a Billing Schedule](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_invoice_grouping.htm&release=264.0.0&type=5)**  
    Generate grouped or split invoices by configuring default, custom, or billing schedule group types on billing schedules.
- **[Add the Billing Schedule Details Component to a Group Page](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_details_component.htm&release=264.0.0&type=5)**  
    Give billing operations and sales teams a timeline and summary metrics on the Billing Schedule Group page. In Lightning App Builder, drag Billing Schedule Details onto the page, then save and activate the page.